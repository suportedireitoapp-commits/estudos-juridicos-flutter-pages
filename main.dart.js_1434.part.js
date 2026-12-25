((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,S,F,E,Ab,Ac,M,Ad,Ae,Af,T,Ag,Ah,Ai,Aj,Ak,Al,A_,Am,An,A0,Ao,O,Ap,A1,P,U,G,N,A={
eyR(d,e){var w,v,u=$.vi(),t=d.length,s=4-t%4
if(s===4)s=0
for(w=0,v=0;v<t;++v){w=w*10+d.charCodeAt(v)-48;++s
if(s===4){u=u.aW(0,$.dXx()).ag(0,A.a0b(w))
w=0
s=0}}if(e)return u.mT(0)
return u},
e6_(d){if(48<=d&&d<=57)return d-48
return(d|32)-97+10},
eyS(d,e,f){var w,v,u,t,s,r,q,p=d.length,o=p-e,n=D.l.fA(o/4),m=new Uint16Array(n),l=n-1,k=o-l*4
for(w=e,v=0,u=0;u<k;++u,w=t){t=w+1
s=A.e6_(d.charCodeAt(w))
if(s>=16)return null
v=v*16+s}r=l-1
m[l]=v
for(;w<p;r=q){for(v=0,u=0;u<4;++u,w=t){t=w+1
s=A.e6_(d.charCodeAt(w))
if(s>=16)return null
v=v*16+s}q=r-1
m[r]=v}if(n===1&&m[0]===0)return $.vi()
p=A.tj(n,m)
return new A.mJ(p===0?!1:f,m,p)},
eyU(d,e){var w,v,u,t,s
if(d==="")return null
w=$.ehh().br(d)
if(w==null)return null
v=w.b
u=v[1]==="-"
t=v[4]
s=v[3]
if(t!=null)return A.eyR(t,u)
if(s!=null)return A.eyS(s,2,u)
return null},
tj(d,e){for(;;){if(!(d>0&&e[d-1]===0))break;--d}return d},
dSn(d,e,f,g){var w,v=new Uint16Array(g),u=f-e
for(w=0;w<u;++w)v[w]=d[e+w]
return v},
e5Z(d){var w
if(d===0)return $.vi()
if(d===1)return $.Ui()
if(d===2)return $.ehi()
if(Math.abs(d)<4294967296)return A.a0b(D.m.a8(d))
w=A.eyO(d)
return w},
a0b(d){var w,v,u,t,s=d<0
if(s){if(d===-9223372036854776e3){w=new Uint16Array(4)
w[3]=32768
v=A.tj(4,w)
return new A.mJ(v!==0,w,v)}d=-d}if(d<65536){w=new Uint16Array(1)
w[0]=d
v=A.tj(1,w)
return new A.mJ(v===0?!1:s,w,v)}if(d<=4294967295){w=new Uint16Array(2)
w[0]=d&65535
w[1]=D.m.hX(d,16)
v=A.tj(2,w)
return new A.mJ(v===0?!1:s,w,v)}v=D.m.ah(D.m.gDt(d)-1,16)+1
w=new Uint16Array(v)
for(u=0;d!==0;u=t){t=u+1
w[u]=d&65535
d=D.m.ah(d,65536)}v=A.tj(v,w)
return new A.mJ(v===0?!1:s,w,v)},
eyO(d){var w,v,u,t,s,r,q,p
if(isNaN(d)||d==1/0||d==-1/0)throw C.y(C.d1("Value must be finite: "+d,null))
d=Math.floor(d)
if(d===0)return $.vi()
w=$.ehg()
for(v=w.$flags|0,u=0;u<8;++u){v&2&&C.bL(w)
w[u]=0}v=J.ob(D.bm.gd4(w))
v.$flags&2&&C.bL(v,13)
v.setFloat64(0,d,!0)
v=w[7]
t=w[6]
s=(v<<4>>>0)+(t>>>4)-1075
r=new Uint16Array(4)
r[0]=(w[1]<<8>>>0)+w[0]
r[1]=(w[3]<<8>>>0)+w[2]
r[2]=(w[5]<<8>>>0)+w[4]
r[3]=t&15|16
q=new A.mJ(!1,r,4)
if(s<0)p=q.XQ(0,-s)
else p=s>0?q.oK(0,s):q
return p},
dSo(d,e,f,g){var w,v,u
if(e===0)return 0
if(f===0&&g===d)return e
for(w=e-1,v=g.$flags|0;w>=0;--w){u=d[w]
v&2&&C.bL(g)
g[w+f]=u}for(w=f-1;w>=0;--w){v&2&&C.bL(g)
g[w]=0}return e+f},
e65(d,e,f,g){var w,v,u,t,s,r=D.m.ah(f,16),q=D.m.a4(f,16),p=16-q,o=D.m.oK(1,p)-1
for(w=e-1,v=g.$flags|0,u=0;w>=0;--w){t=d[w]
s=D.m.a3E(t,p)
v&2&&C.bL(g)
g[w+r+1]=(s|u)>>>0
u=D.m.oK(t&o,q)}v&2&&C.bL(g)
g[r]=u},
e60(d,e,f,g){var w,v,u,t,s=D.m.ah(f,16)
if(D.m.a4(f,16)===0)return A.dSo(d,e,s,g)
w=e+s+1
A.e65(d,e,f,g)
for(v=g.$flags|0,u=s;--u,u>=0;){v&2&&C.bL(g)
g[u]=0}t=w-1
return g[t]===0?t:w},
eyT(d,e,f,g){var w,v,u,t,s=D.m.ah(f,16),r=D.m.a4(f,16),q=16-r,p=D.m.oK(1,r)-1,o=D.m.a3E(d[s],r),n=e-s-1
for(w=g.$flags|0,v=0;v<n;++v){u=d[v+s+1]
t=D.m.oK(u&p,q)
w&2&&C.bL(g)
g[v]=(t|o)>>>0
o=D.m.a3E(u,r)}w&2&&C.bL(g)
g[n]=o},
bW_(d,e,f,g){var w,v=e-g
if(v===0)for(w=e-1;w>=0;--w){v=d[w]-f[w]
if(v!==0)return v}return v},
eyP(d,e,f,g,h){var w,v,u
for(w=h.$flags|0,v=0,u=0;u<g;++u){v+=d[u]+f[u]
w&2&&C.bL(h)
h[u]=v&65535
v=v>>>16}for(u=g;u<e;++u){v+=d[u]
w&2&&C.bL(h)
h[u]=v&65535
v=v>>>16}w&2&&C.bL(h)
h[e]=v},
aGL(d,e,f,g,h){var w,v,u
for(w=h.$flags|0,v=0,u=0;u<g;++u){v+=d[u]-f[u]
w&2&&C.bL(h)
h[u]=v&65535
v=0-(D.m.hX(v,16)&1)}for(u=g;u<e;++u){v+=d[u]
w&2&&C.bL(h)
h[u]=v&65535
v=0-(D.m.hX(v,16)&1)}},
e66(d,e,f,g,h,i){var w,v,u,t,s,r
if(d===0)return
for(w=g.$flags|0,v=0;--i,i>=0;h=s,f=u){u=f+1
t=d*e[f]+g[h]+v
s=h+1
w&2&&C.bL(g)
g[h]=t&65535
v=D.m.ah(t,65536)}for(;v!==0;h=s){r=g[h]+v
s=h+1
w&2&&C.bL(g)
g[h]=r&65535
v=D.m.ah(r,65536)}},
eyQ(d,e,f){var w,v=e[f]
if(v===d)return 65535
w=D.m.jX((v<<16|e[f-1])>>>0,d)
if(w>65535)return 65535
return w},
eoJ(d,e){var w,v,u=C.H(x.N,e)
for(w=0;w<6;++w){v=d[w]
u.m(0,v.b,v)}return u},
eP5(d){var w=D.b.q(d),v=C.b7(w,null)
if(v==null)v=C.uA(w)
if(v!=null)return v
throw C.y(C.eC(d,null,null))},
mJ:function mJ(d,e,f){this.a=d
this.b=e
this.c=f},
bW0:function bW0(){},
bW1:function bW1(){},
bW2:function bW2(d,e){this.a=d
this.b=e},
bW3:function bW3(d){this.a=d},
eoT(d,e){var w=C.oU()
return d.apX(null).a7s(new A.bcP(e,w))},
bcP:function bcP(d,e){this.a=d
this.b=e},
bjR:function bjR(){},
bjQ:function bjQ(){},
eaL(d,e){var w=A.dV6(e)
if(w.length!==0)d.push(new A.FF(w))},
eTs(d,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=D.b.Z(a0,a1,a2),e=$.arh()
if(!e.b.test(f))return g
e=$.dXZ().i_(0,f)
w=C.G(e,C.N(e).i("J.E"))
for(v=0;v<w.length;v+=2){u=w[v]
e=u.gcN(u)
t=new A.UY(e,e).pZ(f).a
if(t==null)continue
s=D.b.Z(f,u.gcN(u),t)
e=$.ei3()
r=C.h3(s,e,"",0)
e=$.dXZ()
if(e.b.test(r))continue
e=D.b.q(r)
q=$.dOc()
e=C.h3(e,q,"",0)
p=$.dOi()
o=D.b.q(C.h3(e,p,"",0))
e=$.dOp().b
n=e.test(o)?"":o
m=$.ard()
l=D.b.q(C.a6(n,m,""))
if(l.length===0)continue
n=D.b.q(D.b.Z(f,0,u.gdB(u)))
q=C.h3(n,q,"",0)
o=D.b.q(C.h3(q,p,"",0))
if(e.test(o))o=""
if(o.length!==0)d.push(new A.FF(o))
d.push(new A.Ja(l,!0))
e=$.arh()
if(t<0||t>f.length)C.aF(C.fy(t,0,f.length,g,g))
e=e.a_Y(f,t).b
return a1+(e.index+e[0].length)}for(k=0,j=0;e=j+1,e<w.length;k=i){e=w[e]
i=e.gcN(e)
if(new A.UY(i,i).pZ(f).a==null)break
j+=2}h=C.eQ($.eiy().Dn(0,f,k))
if(h==null)return g
e=h.b.index
t=new A.UY(e,e).pZ(f).a
if(t==null)return g
q=A.dV6(D.b.Z(f,e,t))
p=$.ard()
l=D.b.q(C.a6(q,p,""))
if(l.length===0)return g
A.eaL(d,D.b.Z(f,0,e))
d.push(new A.Ja(l,!0))
return a1+$.arh().wy(0,f,t).gcN(0)},
dV6(d){var w=D.b.q(D.b.cI(D.b.cI(D.b.q(d),$.dOc(),""),$.dOi(),"")),v=$.dOp()
return v.b.test(w)?"":w},
a54:function a54(d){this.a=d},
UY:function UY(d,e){this.a=d
this.b=e
this.c=!1},
b9X:function b9X(){},
b9W:function b9W(d,e,f){this.a=d
this.b=e
this.c=f},
eQh(d){var w,v,u
try{v=A.e7d(d,null).aQu(0)
return v}catch(u){if(x.lW.b(C.a1(u))){v=C.a6(d,"\u201c",'"')
v=C.a6(v,"\u201d",'"')
v=C.a6(v,"\u2018","'")
w=C.a6(v,"\u2019","'")
if(J.A(w,d))throw u
return A.e7d(w,null).aQu(0)}else throw u}},
e7d(d,e){return new A.cxi(d,e,d.length)},
eFE(d){return D.b.ab(d,"0")>=0&&D.b.ab(d,"9")<=0},
duV:function duV(){},
cxi:function cxi(d,e,f){var _=this
_.a=d
_.b=e
_.e=0
_.f=f
_.w=_.r=!1},
cxk:function cxk(d,e){this.a=d
this.b=e},
cxj:function cxj(d,e,f){this.a=d
this.b=e
this.c=f},
cxl:function cxl(d,e,f){this.a=d
this.b=e
this.c=f},
boW:function boW(d){this.a=d},
b9Y:function b9Y(d){this.a=d
this.d=$},
eHA(d){var w=C.a(["---BEGIN A2UI JSON SCHEMA---"],x.s)
D.c.v(w,d)
w.push("---END A2UI JSON SCHEMA---")
return D.c.a3(w,"\n\n")},
eEv(d){var w,v,u,t,s,r,q="createSurface",p=d.aE()
if(d instanceof A.pn&&!d.e){w=p.h(0,q)
if(x.f.b(w)){v=x.N
u=x.X
t=C.c9(p,v,u)
s=C.H(v,u)
for(v=J.cY(w,v,u),v=v.gbV(v),v=v.gS(v);v.t();){u=v.gC(v)
r=u.a
if(r!=="sendDataModel")s.m(0,r,u.b)}t.m(0,q,s)
return t}}return p},
dya(d){var w,v,u,t=C.au(x.N)
if(x.f.b(d))for(w=J.dj(d),w=w.gS(w);w.t();){v=w.gC(w)
u=J.A(v.a,"$ref")&&typeof v.b=="string"
v=v.b
if(u){v.toString
t.E(0,C.be(v))}else t.v(0,A.dya(v))}else if(x.j.b(d))for(w=J.aj(d);w.t();)t.v(0,A.dya(w.gC(w)))
return t},
eHe(d,e){var w,v,u,t,s,r=x.N,q=C.au(r),p=C.vZ(null,r)
p.v(0,e)
for(w=J.P(d);!p.gad(0);){v=p.uj()
if(w.V(d,v)&&q.E(0,v))for(u=A.dya(w.h(d,v)),t=C.N(u),s=new C.q2(u,u.r,t.i("q2<1>")),s.c=u.e,t=t.c;s.t();){u=s.d
if(u==null)u=t.a(u)
if(D.b.O(u,"#/$defs/"))p.iJ(0,D.b.az(u,8))}}r=C.H(r,x.X)
for(w=w.gbV(d),w=w.gS(w);w.t();){u=w.gC(w)
t=u.a
if(q.k(0,t))r.m(0,t,u.b)}return r},
eH3(d,e){var w,v,u,t,s,r,q,p="#/$defs/",o=J.w(d,"$defs")
if(!x.f.b(o))return d
w=x.N
v=C.au(w)
for(u=e.length,t=0;t<e.length;e.length===u||(0,C.I)(e),++t)for(s=A.dya(e[t]),r=C.N(s),q=new C.q2(s,s.r,r.i("q2<1>")),q.c=s.e,r=r.c;q.t();){s=q.d
if(s==null)s=r.a(s)
if(C.ds(s,"common_types.json#/$defs/",0)||D.b.O(s,p))v.E(0,D.c.gal(s.split(p)))}u=x.X
s=C.c9(d,w,u)
s.m(0,"$defs",A.eHe(J.cY(o,w,u),v))
return s},
b9Z:function b9Z(d,e,f){this.a=d
this.b=e
this.c=f},
bd3:function bd3(){},
bsJ:function bsJ(){},
bsL:function bsL(d,e,f){this.a=d
this.b=e
this.c=f},
bsK:function bsK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bHs:function bHs(){},
En:function En(){},
PR:function PR(){},
FF:function FF(d){this.a=d},
Ja:function Ja(d,e){this.a=d
this.b=e},
a4_:function a4_(d){this.a=d},
Hx:function Hx(d){this.a=d},
b6d:function b6d(){},
b09:function b09(d,e){this.a=d
this.c=e},
b0a:function b0a(){},
b0b:function b0b(d){this.a=d},
b0c:function b0c(d,e){this.a=d
this.b=e},
b0i:function b0i(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=null
_.r=$},
eaY(d){var w,v,u,t=d.gtB(),s=A.eHw(t,t),r=C.a([d.arp()],x.s),q=C.au(x.N)
if(s){r.push(d.arq())
q.E(0,d.arr())}else for(w=t.length,v=0;v<w;++v){u=t[v]
r.push(d.WI(u))
q.E(0,d.WJ(u))}q.H(0,"")
if(q.a!==0)r.push("### Examples:\n\n"+q.a3(0,"\n\n"))
return new C.R(r,new A.dE4(),x.cF).a3(0,"\n\n")},
eHw(d,e){var w,v=d.length
if(v!==e.length)return!1
for(w=0;w<v;++w)if(d[w]!==e[w])return!1
return!0},
bwh:function bwh(){},
dE4:function dE4(){},
eQA(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=A.eDg(d),k=x.s,j=C.a([],k)
for(w=new C.bt(l,C.N(l).i("bt<1,2>")).gS(0);w.t();){v=w.d
u=v.a
t=v.b
s=u
r=e.c0U(s)
if(r==null)continue
q=A.eCM(t,r,!1,s)
if(q.length!==0)return q
v=s.c
p=C.n(r.a)
o=C.a([],k)
for(n=J.aj(t);n.t();)o.push(n.gC(n).a.a)
j.push(v+": renderer "+p+", agent "+C.n(o))}if(j.length===0){k=l.gbW(0).dJ(0,new A.dM1(),x.N).a3(0," or ")
w=l.a===1?"version":"versions"
throw C.y(A.cG("Renderer capabilities declare nothing for "+k+", the "+w+" of the registered catalogs.",m,"VALIDATION_FAILED",B.aE,m,m,m))}throw C.y(A.kI("The renderer supports none of the catalogs registered with this agent. "+D.c.a3(j,"; ")+".",m,m,"CATALOG_ERROR",m,m))},
eDg(d){var w,v,u,t,s,r,q,p,o=new A.dxG(),n=new A.dxF(),m=C.a([],x.mu),l=new C.aa(d,o,C.a0(d).i("aa<1,jZ>")).dc(0)
l=C.G(l,C.N(l).c)
D.c.ew(l)
w=l.length
v=0
for(;v<l.length;l.length===w||(0,C.I)(l),++v){u=l[v]
if(!D.c.aO(m,new A.dxE(n,u)))m.push(u)}l=C.H(x.e,x.ew)
for(w=x.av,t=new C.ee(m,w),t=new C.bi(t,t.gD(0),w.i("bi<at.E>")),s=x.fO,w=w.i("at.E");t.t();){r=t.d
if(r==null)r=w.a(r)
q=C.a([],s)
for(v=0;v<1;++v){p=d[v]
if(n.$2(o.$1(p),r))q.push(p)}l.m(0,r,q)}return l},
eCM(d,e,f,g){var w,v,u,t,s,r,q,p
for(w=e.b,v=x.G,u=0;!1;++u){t=w[u]
s=A.pi(t.gBP())
s.toString
v.a(s)
A.eTB(s,t.a,t.f)}w=x.a4
v=C.H(x.N,w)
for(s=J.aj(d);s.t();){r=s.gC(s)
v.m(0,r.a.a,r)}s=C.a([],x.Q)
w=C.au(w)
for(r=e.a,q=r.length,u=0;u<r.length;r.length===q||(0,C.I)(r),++u){p=v.h(0,r[u])
if(p!=null)w.E(0,p)}w=C.dc(w,w.r,w.$ti.c)
v=w.$ti.c
while(w.t()){r=w.d
s.push((r==null?v.a(r):r).gcba())}return s},
dM1:function dM1(){},
dxG:function dxG(){},
dxF:function dxF(){},
dxE:function dxE(d,e){this.a=d
this.b=e},
aqp(d){var w,v,u,t,s,r=null,q="CATALOG_ERROR",p=d.length
if(p===0)throw C.y(A.kI("No catalog states a protocol version.",r,r,q,r,r))
w=C.au(x.e)
for(v=0;v<d.length;d.length===p||(0,C.I)(d),++v){u=d[v]
w.E(0,u.f)}t=C.G(w,w.$ti.c)
D.c.ew(t)
s=D.c.gN(t)
if(!D.c.cG(t,new A.dG1(s)))throw C.y(A.kI("The catalogs target different protocol versions: "+C.n(D.c.dJ(t,new A.dG2(),x.N).bo(0))+".",r,r,q,r,r))
return s},
eKv(d){var w,v,u,t=C.au(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v){u=d[v].a
if(!t.E(0,u))throw C.y(A.kI("Catalog '"+u+"' is bound twice, so its id cannot say which of the two it names.",u,null,"CATALOG_ERROR",null,null))}},
eEG(d,e){var w,v,u,t,s,r,q,p
for(w=e.length,v=x.j,u=x.f,t=d,s=0;s<e.length;e.length===w||(0,C.I)(e),++s){r=e[s]
if(u.b(t)&&J.eH(t,r))t=J.w(t,r)
else{if(v.b(t)){q=$.ehS()
q=q.b.test(r)}else q=!1
if(q){p=C.b7(r,null)
if(p==null||p<0||p>=J.aq(t))return null
t=J.w(t,p)}else return null}}return t},
eFS(d,e,f){var w,v,u,t,s,r
if(e==="#")return!0
if(!D.b.O(e,"#/"))return!1
w=x.s
v=C.a(D.b.az(e,2).split("/"),w)
if(D.c.aO(v,$.eit().gc2b()))return!1
w=C.a([],w)
for(u=v.length,t=0;t<v.length;v.length===u||(0,C.I)(v),++t){s=v[t]
r=C.a6(s,"~1","/")
w.push(C.a6(r,"~0","~"))}if(x.f.b(A.eEG(d,w)))return!0
return w.length===2&&w[0]==="$defs"&&f.k(0,w[1])},
eFF(d){var w,v=J.P(d)
if(typeof v.h(d,"$ref")=="string")return!1
w=v.h(d,"type")
if(typeof w=="string"||x.j.b(w))return!1
if(x.f.b(v.h(d,"properties")))return!1
return!D.c.aO(B.cnZ,v.gjm(d))},
eFT(d,e,f,g){if(!x.f.b(g)||typeof f!="string")return!1
if(B.dLs.k(0,f))return!0
return d===e&&f==="theme"&&A.eFF(g)},
eEn(d,e,f,g){var w,v,u,t,s
if(f){for(w=J.kb(J.hm(d)),v=C.a0(w).i("ee<1>"),w=new C.ee(w,v),w=new C.bi(w,w.gD(0),v.i("bi<at.E>")),v=v.i("at.E");w.t();){u=w.d
g.push(new C.Y(u==null?v.a(u):u,!1))}return}for(w=J.dj(d),w=w.bo(w),v=C.a0(w).i("ee<1>"),w=new C.ee(w,v),w=new C.bi(w,w.gD(0),v.i("bi<at.E>")),v=v.i("at.E");w.t();){t=w.d
if(t==null)t=v.a(t)
s=t.a
if(typeof s!="string"||!B.dLx.k(0,s)){t=t.b
g.push(new C.Y(t,A.eFT(d,e,s,t)))}}},
eTB(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=f.ab(0,B.bR),l=m>=0?B.dLD:B.dKv,k=C.a([new C.Y(d,!1)],x.oh)
for(m=x.f,w=x.j;k.length!==0;){v=k.pop()
u=v.a
t=n
s=v.b
t=s
if(w.b(u)){for(r=J.dOt(u),q=r.$ti,r=new C.bi(r,r.gD(0),q.i("bi<at.E>")),q=q.i("at.E");r.t();){p=r.d
k.push(new C.Y(p==null?q.a(p):p,!1))}continue}if(!m.b(u))continue
if(!t){o=J.w(u,"$ref")
if(typeof o=="string"&&D.b.O(o,"#")&&!A.eFS(d,o,l))throw C.y(A.kI("Inline catalog '"+e+"' contains an unresolvable local $ref '"+o+"'.",e,n,"CATALOG_ERROR",n,n))}A.eEn(u,d,t,k)}},
dG1:function dG1(d){this.a=d},
dG2:function dG2(){},
e36(d,e){var w,v=null,u=C.a([],x.fo),t=x.N,s=C.a([],x.u),r=C.fH(d,x.e_),q=C.k_(D.cx,t,t)
if(d.length===0)C.aF(A.kI("A renderer state requires at least one catalog.",v,v,"CATALOG_ERROR",v,v))
w=A.aqp(d)
s=new A.abw(r,w,e,q,!1,u,C.au(t),C.au(t),C.H(t,x.C),C.H(t,x.gd),s,new C.v0(x.b0))
u=A.ers(r,w,B.ayf,x.mc)
s.e=u
return s},
eu8(d,e){var w,v,u="@catalogId",t="catalogId",s=J.P(d),r=s.h(d,"component"),q=r==null
if(!q&&!J.A(r,e.b))return!0
if(!s.V(d,u)&&s.V(d,t)&&e.c!=null)return!0
w=s.h(d,u)
v=w==null?s.h(d,t):w
if(v==null)v=q?e.c:null
return!J.A(v,e.c)},
dTk(d){var w,v,u
try{v=d.$0()
return v}catch(u){v=C.a1(u)
if(v instanceof A.lY)throw u
else if(v instanceof A.hT){w=v
throw C.y(A.cG(w.a,w,"VALIDATION_FAILED",B.aE,null,null,null))}else throw u}},
eaE(d){var w
try{d.$0()}catch(w){}},
dCd(d){var w,v,u,t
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
break A}if(d instanceof A.Lh){if(w)u=v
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
e8m(d){var w,v,u,t
A:{w=d instanceof A.C0
if(w)v=d.c
else v=null
if(w){u=v
t=u
break A}w=d instanceof A.pn
if(w)v=d.f
if(w){t=v==null?B.Fq:v
break A}t=B.Fq
break A}return t},
e8j(d){var w,v,u,t,s=C.au(x.N)
for(w=A.e8m(d),v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){t=J.w(w[u],"id")
if(typeof t=="string")s.E(0,t)}return s},
eHW(d,e,f){var w,v,u,t,s=C.a([],x.k)
for(w=C.c3(e,f,null,C.a0(e).c),v=w.$ti,w=new C.bi(w,w.gD(0),v.i("bi<at.E>")),v=v.i("at.E");w.t();){u=w.d
if(u==null)u=v.a(u)
if(A.dCd(u)!==d)continue
if(s.length!==0)t=u instanceof A.pn||u instanceof A.Ah
else t=!1
if(t)break
s.push(u)}return s},
eDL(d){var w,v,u,t,s,r,q,p,o=C.au(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v)for(u=A.e8m(d[v]),t=u.length,s=0;s<u.length;u.length===t||(0,C.I)(u),++s){r=u[s]
q=J.d3(r)
if(!q.V(r,"@catalogId")&&!q.V(r,"catalogId")){p=q.h(r,"component")
if(typeof p=="string")o.E(0,p)}}return o},
eGY(d){var w,v,u,t,s,r=C.a([],x.s)
for(w=d.split("/"),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length!==0){s=C.a6(t,"~1","/")
r.push(C.a6(s,"~0","~"))}}return r},
eaB(d){return d.length===0?"/":"/"+new C.aa(d,new A.dCm(),C.a0(d).i("aa<1,c>")).a3(0,"/")},
eDC(d,e){var w,v
if(x.j.b(d)){w=$.eip()
if(!w.b.test(e))return D.Hd
v=C.b7(e,null)
if(v==null||v>=J.aq(d))return D.Hd
return new C.Y(!0,J.w(d,v))}if(x.G.b(d)&&J.eH(d,e))return new C.Y(!0,J.w(d,e))
return D.Hd},
eGt(d,e,f){var w,v,u,t,s,r=C.a([],x.s)
for(w=J.d3(d),v=J.CM(w.gbW(d),f),v=v.gS(v);v.t();){u=v.gC(v)
if(u!==e)r.push(u)}for(v=r.length,t=0;t<r.length;r.length===v||(0,C.I)(r),++t){s=r[t]
w.m(d,s,w.H(d,s))}},
a2R(d){var w,v,u,t,s
A:{w=x.f.b(d)
if(w){v=J.CL(J.iE(d),new A.dyD())
u=d}else{u=null
v=!1}if(v){w=C.H(x.N,x.z)
for(v=J.dj(u),v=v.gS(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.m(0,C.be(s),A.a2R(t.b))}break A}if(w){w=x.X
w=C.H(w,w)
for(v=J.dj(d),v=v.gS(v);v.t();){t=v.gC(v)
w.m(0,t.a,A.a2R(t.b))}break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.a2R(v.gC(v)))
break A}w=d
break A}return w},
e9j(d){var w
if(x.f.b(d)){w=J.P(d)
w=typeof w.h(d,"componentId")=="string"&&typeof w.h(d,"path")=="string"}else w=!1
return w},
eao(d,e){return new C.ja(A.eHR(d,e),x.E)},
eHR(d,e){return function(){var w=d,v=e
var u=0,t=1,s=[],r,q,p,o
return function $async$eao(f,g,h){if(g===1){s.push(h)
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
return f.vG(A.eaq(q.b,o))
case 8:case 7:case 5:u=2
break
case 3:return 0
case 1:return f.c=s.at(-1),3}}}},
ean(d){return new C.ja(A.eHQ(d),x.E)},
eHQ(d){return function(){var w=d
var v=0,u=2,t=[],s,r,q,p
return function $async$ean(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:if(typeof w=="string"){s=w.length!==0
r=w}else{r=null
s=!1}v=s?3:4
break
case 3:v=5
return e.b=r,1
case 5:v=1
break
case 4:if(A.e9j(w)||!x.j.b(w)){v=1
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
eap(d,e,f){return new C.ja(A.eHS(d,e,f),x.E)},
eHS(d,e,f){return function(){var w=d,v=e,u=f
var t=0,s=2,r=[],q,p,o,n,m
return function $async$eap(g,h,i){if(h===1){r.push(i)
t=s}for(;;)switch(t){case 0:if(A.e9j(w)||!x.j.b(w)){t=1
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
return g.vG(A.eao(o,v))
case 11:case 10:case 6:t=3
break
case 4:case 1:return 0
case 2:return g.c=r.at(-1),3}}}},
eaq(d,e){var w,v,u,t,s,r,q,p=null
A:{if(e instanceof A.wp){w=typeof d=="string"&&d.length!==0?C.a([d],x.s):D.t
break A}v=e instanceof A.w_
u=p
if(v){u=e.a
w=u
w=!0===w}else w=!1
if(w){w=D.t
break A}if(v)w=!1===u
else w=!1
if(w){w=A.ean(d)
break A}t=e instanceof A.DU
s=p
r=p
if(t){q=e.a
s=e.b
r=q}if(t){w=A.eap(d,r,s)
break A}w=p}return w},
eam(d,e){return new C.ja(A.eHP(d,e),x.E)},
eHP(d,e){return function(){var w=d,v=e
var u=0,t=2,s=[],r,q,p,o,n,m,l
return function $async$eam(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:l=null
try{l=w.re(v.c)}catch(k){if(C.a1(k) instanceof A.hT){u=1
break}else throw k}q=l.gaq3().aRa(v.b)
p=J.P(q)
if(p.gad(q)){u=1
break}o=v.e,o=new C.bt(o,C.N(o).i("bt<1,2>")).gS(0)
case 3:if(!o.t()){u=4
break}n=o.d
m=p.h(q,n.a)
u=m instanceof A.uD?5:6
break
case 5:u=7
return f.vG(A.eaq(n.b,m))
case 7:case 6:u=3
break
case 4:case 1:return 0
case 2:return f.c=s.at(-1),3}}}},
e8o(d){var w,v,u
A:{w=!1
if(x.j.b(d)){w=J.je(d,A.edB())
break A}v=x.f.b(d)
if(v)u=J.eH(d,"@path")
else u=!1
if(u)break A
if(v)u=J.A(J.w(d,"@call"),"@index")
else u=!1
if(u){w=!0
break A}if(v){w=J.je(J.hm(d),A.edB())
break A}break A}return w},
eDA(d,e,f){var w,v,u,t,s,r,q,p,o=null,n=A.dOx(d.x)
if((n==null?e:n).ab(0,B.bR)<0)return
w=C.au(x.N)
v=C.a([f],x.s)
for(u=d.Q.a;v.length!==0;){t=v.pop()
if(!w.E(0,t))continue
s=u.h(0,t)
if(s==null)continue
if(A.e8o(s.e))throw C.y(A.cG("Component '"+t+"' calls '@index' outside a list template.",o,"VALIDATION_FAILED",B.aE,o,o,o))
r=A.eam(d,s)
q=C.G(r,r.$ti.i("J.E"))
for(p=q.length-1;p>=0;--p)v.push(q[p])}},
abw:function abw(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bAm:function bAm(d,e,f){this.a=d
this.b=e
this.c=f},
bAn:function bAn(d,e){this.a=d
this.b=e},
bAo:function bAo(d){this.a=d},
bA0:function bA0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bA1:function bA1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bAh:function bAh(d,e){this.a=d
this.b=e},
bAi:function bAi(d,e){this.a=d
this.b=e},
bAj:function bAj(d,e){this.a=d
this.b=e},
bAk:function bAk(d,e){this.a=d
this.b=e},
bAc:function bAc(d,e){this.a=d
this.b=e},
bAd:function bAd(d,e){this.a=d
this.b=e},
bAe:function bAe(d,e){this.a=d
this.b=e},
bAf:function bAf(d,e){this.a=d
this.b=e},
bAa:function bAa(d,e,f){this.a=d
this.b=e
this.c=f},
bAb:function bAb(d,e,f){this.a=d
this.b=e
this.c=f},
bAg:function bAg(d,e){this.a=d
this.b=e},
bAl:function bAl(d,e){this.a=d
this.b=e},
bA6:function bA6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bA5:function bA5(){},
bA7:function bA7(d,e,f){this.a=d
this.b=e
this.c=f},
bA8:function bA8(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bA9:function bA9(d,e,f){this.a=d
this.b=e
this.c=f},
bA2:function bA2(d){this.a=d},
bA3:function bA3(){},
bA_:function bA_(d){this.a=d},
bA4:function bA4(){},
aHZ:function aHZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dCm:function dCm(){},
dyD:function dyD(){},
dIX(d){var w
A:{if(d==null||!1===d||""===d){w=!1
break A}if(typeof d=="number"){w=d!==0&&!isNaN(d)
break A}w=!0
break A}return w},
eO_(d){return A.dV9(d)},
MD(d){var w
A:{if(typeof d=="number"){w=d
break A}if(C.hA(d)){w=d?1:0
break A}if(typeof d=="string"){w=A.eGK(d)
break A}w=0/0
break A}return w},
eGK(d){var w=D.b.q(d),v=$.eib()
if(!v.b.test(w))return 0/0
v=C.uA(w)
return v==null?0/0:v},
x1(d){if(d==null)return""
if(typeof d=="string")return d
if(typeof d=="number")return A.eGC(d)
if(x.f.b(d)||x.j.b(d))return D.S.bi(A.dUi(d),new A.dGa())
return J.a3(d)},
eGC(d){var w,v=!1
if(isFinite(d))v=d===(d<0?Math.ceil(d):Math.floor(d))&&d>=-9223372036854776e3&&d<9223372036854776e3
if(v)return D.m.n(D.l.a8(d))
w=D.l.n(d)
return D.b.cK(w,".0")?D.b.Z(w,0,w.length-2):w},
dUi(d){var w,v,u,t
A:{w=!1
if(typeof d=="number"){if(isFinite(d))w=d===(d<0?Math.ceil(d):Math.floor(d))&&d>=-9223372036854776e3&&d<9223372036854776e3
v=d}else v=null
if(w){w=J.bH(v)
break A}if(x.f.b(d)){w=C.H(x.N,x.X)
for(u=J.dj(d),u=u.gS(u);u.t();){t=u.gC(u)
w.m(0,J.a3(t.a),A.dUi(t.b))}break A}if(x.j.b(d)){w=[]
for(u=J.aj(d);u.t();)w.push(A.dUi(u.gC(u)))
break A}w=d
break A}return w},
eTF(d,e){var w=null,v="Value does not match required pattern.",u=A.eKH(A.x1(e)),t=A.x1(d)
if(new C.t1(t).gD(0)>4096)return new A.ib(!1,v,w,w)
return u.b.test(t)?B.wF:new A.ib(!1,v,w,w)},
eTC(d,e,f){var w,v,u,t=null
A:{if(typeof d=="string"){w=d.length
break A}if(x.j.b(d)){w=J.aq(d)
break A}w=0
break A}v=A.MD(e)
u=A.MD(f)
if(e!=null&&!isNaN(v)&&w<v)return new A.ib(!1,"Minimum length is "+A.x1(v)+".",t,t)
if(f!=null&&!isNaN(u)&&w>u)return new A.ib(!1,"Maximum length is "+A.x1(u)+".",t,t)
return B.wF},
eTD(d,e,f){var w,v,u=null,t=A.MD(d)
if(!isFinite(t))return new A.ib(!1,"Value must be a valid number.",u,u)
w=A.MD(e)
v=A.MD(f)
if(e!=null&&!isNaN(w)&&t<w)return new A.ib(!1,"Minimum value is "+A.x1(w)+".",u,u)
if(f!=null&&!isNaN(v)&&t>v)return new A.ib(!1,"Maximum value is "+A.x1(v)+".",u,u)
return B.wF},
e9w(d,e){var w=null
if(x.j.b(e)&&J.aq(e)>=2)return e
throw C.y(A.iY(d+" requires at least 2 values",w,"EXPRESSION_ERROR",w,d,w,w))},
eMr(d,e){var w,v,u,t,s,r,q,p=new A.bd4().apu(0,A.x1(d))
if(!D.c.aO(p,new A.dHD()))return new C.aa(p,A.eMF(),C.a0(p).i("aa<1,c>")).hN(0)
w=x.N
v=A.a6o(e.a,e.b,e.x,new A.aeD(256,null,C.H(w,x.dI)),null,e.as,e.at,e.Q,e.c,e.ch,e.ay,e.d,e.e,e.z,e.CW,e.y,e.f)
u=[]
for(t=p.length,s=x.f,r=0;r<p.length;p.length===t||(0,C.I)(p),++r){q=p[r]
if(s.b(q))u.push(v.a36(v.SK(q),0))
else u.push(q)}return A.zn(new A.dHE(u),w)},
ePd(d,e){var w,v,u,t=null,s="openUrl",r="EXPRESSION_ERROR"
if(typeof d!="string"||D.b.q(d).length===0)return t
w=C.jA(D.b.q(d))
if(w==null)throw C.y(A.iY("Invalid URL specified: "+d,t,r,t,s,t,t))
v=w.gee().toLowerCase()
if(!B.dKw.k(0,v))throw C.y(A.iY(D.b.gad(v)?"URL must be absolute: "+d:"Unsupported URL scheme: "+v+":",t,r,t,s,t,t))
u=A.iY("openUrl has no handler; pass an OpenUrlCallback when building the basic catalog.",t,r,t,s,t,t)
throw C.y(u)},
eJg(d,e,f,g,h,i,j){var w=new A.dEv(j),v=new A.dEt()
return C.a5(["required",w.$1(new A.dEj()),"regex",w.$1(new A.dEk()),"length",w.$1(new A.dEl()),"numeric",w.$1(new A.dEm()),"email",w.$1(new A.dEn()),"formatString",new A.dEo(),"formatNumber",v.$1(f),"formatCurrency",v.$1(d),"formatDate",v.$1(e),"pluralize",v.$1(h),"openUrl",new A.dEp(g),"and",new A.dEq(i),"or",new A.dEr(i),"not",new A.dEs(i)],x.N,x.jZ)},
asv:function asv(d,e,f,g,h,i,j,k){var _=this
_.ax=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.r=k},
dGa:function dGa(){},
dHD:function dHD(){},
dHE:function dHE(d){this.a=d},
dHC:function dHC(){},
dEv:function dEv(d){this.a=d},
dEw:function dEw(d,e){this.a=d
this.b=e},
dEt:function dEt(){},
dEu:function dEu(d){this.a=d},
dEj:function dEj(){},
dEk:function dEk(){},
dEl:function dEl(){},
dEm:function dEm(){},
dEn:function dEn(){},
dEo:function dEo(){},
dEp:function dEp(d){this.a=d},
dEq:function dEq(d){this.a=d},
dEr:function dEr(d){this.a=d},
dEs:function dEs(d){this.a=d},
eQB(d){var w,v,u="en_US"
if(d.length===0)return u
try{w=A.dWR(A.dV0(d),A.ed0(),new A.dM2())
if(w==null)w=u
return w}catch(v){return u}},
e8H(d){var w
if(d==null)return null
w=A.MD(d)
if(isNaN(w)||w==1/0||w==-1/0)return null
return D.m.U(D.l.a8(w),0,20)},
eMq(d,e,f,g){var w,v,u=A.MD(d)
if(!isFinite(u))return""
w=A.es8(g)
v=A.e8H(e)
if(v!=null){w.db=!1
w.ax=!0
w.ay=v
w.at=Math.max(w.at,v)
w.as=!0
w.at=v
w.ay=Math.min(v,v)}if(f!=null&&!A.dIX(f))w.f=w.e=0
return w.Ek(u)},
eMo(d,e,f,g,h){var w,v,u,t=A.MD(d)
if(!isFinite(t))return""
w=A.x1(e)
v=A.e8H(f)
if(v==null)v=2
u=A.es9(v,h,w.toUpperCase())
if(g!=null&&!A.dIX(g))u.f=u.e=0
return u.Ek(t)},
eGT(d){var w=A.eGP(d)
if(w==null||!A.eEF(d,w.b))return null
return w},
eEF(d,e){var w,v,u,t=$.ejT().br(d)
if(t==null)return!1
w=new A.dyU(t)
v=!1
if(J.A(w.$1(1),C.cH(e)))if(J.A(w.$1(2),C.cA(e)))if(J.A(w.$1(3),C.d9(e))){u=w.$1(4)
if(u==null)u=C.j4(e)
if(J.A(u,C.j4(e))){u=w.$1(5)
if(u==null)u=C.kx(e)
if(J.A(u,C.kx(e))){w=w.$1(6)
if(w==null)w=C.Bd(e)
w=J.A(w,C.Bd(e))}else w=v}else w=v}else w=v
else w=v
else w=v
return w},
eGP(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=C.en(d)
if(l==null)return m
w=$.ejI().br(d)
if(w!=null){v=w.b
u=v[1]!=null||v[2]!=null}else u=!1
if(!u){t=C.b9r(C.cH(l),C.cA(l),C.d9(l),C.j4(l),C.kx(l),C.Bd(l),C.aAo(l),l.b)
return new C.ajQ(t,t)}s=l.cS()
v=w.b
r=v[2]
if(r!=null){q=r==="-"?-1:1
r=v[3]
r.toString
p=C.eX(r,m,m)
v=v[4]
if(v==null)o=0
else{v=v
v.toString
o=C.eX(v,m,m)}n=q*(p*60+o)}else n=0
return new C.ajQ(s,s.eE(C.cy(0,0,0,n,0).a))},
eI4(d){var w=new A.dCl()
return C.n(w.$2(C.cH(d),4))+"-"+C.n(w.$1(C.cA(d)))+"-"+C.n(w.$1(C.d9(d)))+"T"+C.n(w.$1(C.j4(d)))+":"+C.n(w.$1(C.kx(d)))+":"+C.n(w.$1(C.Bd(d)))+"."+C.n(w.$2(C.aAo(d),3))+"Z"},
eMp(d,e,f){var w,v,u,t,s,r,q,p,o=null
if(!A.dIX(d))return""
w=A.eGT(A.x1(d))
if(w==null)return""
v=A.dIX(f)?A.x1(f):""
if(v==="ISO")return A.eI4(w.a)
u=w.b
t=$.e8x
if(t==null)t=$.e8x=C.a5(["en_ISO",A.cn(B.dg,B.cii,B.car,B.jp,B.fw,0,3,D.ec,"en_ISO",B.br,D.dj,B.kJ,D.ml,B.dh,B.eD,D.ec,B.br,D.dj,D.ml,B.eD,B.eC,B.cv3,B.eC,B.aP,o),"af",A.cn(B.cfa,B.crk,B.cm,B.c4k,B.cgC,6,5,B.ae6,"af",B.br,B.a8B,B.cgr,B.a5P,B.lv,B.ady,B.ae6,B.br,B.a8B,B.a5P,B.ady,B.a9M,B.c3,B.a9M,B.aP,o),"am",A.cn(B.cgT,B.Fj,B.cm,B.c0_,B.cwe,6,5,B.aci,"am",B.acG,B.a5f,B.c4G,B.a7o,B.cdo,B.acK,B.aci,B.acG,B.a5f,B.a7o,B.acK,B.a53,B.jo,B.a53,B.aP,o),"ar",A.cn(B.Pl,B.PI,B.Pi,B.Pg,B.Pz,5,4,B.pl,"ar",B.FK,B.vc,B.va,B.pl,B.va,B.kH,B.pl,B.FK,B.vc,B.pl,B.kH,B.kH,B.jo,B.kH,B.yL,o),"ar_DZ",A.cn(B.Pl,B.PI,B.Pi,B.Pg,B.Pz,5,4,B.FM,"ar_DZ",B.ab1,B.vc,B.va,B.FM,B.va,B.kH,B.FM,B.ab1,B.vc,B.FM,B.kH,B.kH,B.jo,B.kH,B.yL,o),"ar_EG",A.cn(B.Pl,B.PI,B.Pi,B.Pg,B.Pz,5,4,B.pl,"ar_EG",B.FK,B.vc,B.va,B.pl,B.va,B.kH,B.pl,B.FK,B.vc,B.pl,B.kH,B.kH,B.jo,B.kH,B.yL,"\u0660"),"as",A.cn(B.cz7,B.cxc,B.cm,B.cpc,B.cy4,6,5,B.a6w,"as",B.a4L,B.aa8,B.cQX,B.ab8,B.cL4,B.a9i,B.a6w,B.a4L,B.aa8,B.ab8,B.a9i,B.aaK,B.c1J,B.aaK,B.lu,"\u09e6"),"az",A.cn(B.mp,B.cBb,B.cm,B.cKK,B.cON,0,6,B.a8a,"az",B.eE,B.acC,B.cm1,B.acZ,B.cfh,B.c6v,B.a8a,B.eE,B.acC,B.acZ,B.cPd,B.acH,B.c3,B.acH,B.aP,o),"be",A.cn(B.jn,B.cC3,B.cc,B.cbm,B.ccK,0,6,B.cOI,"be",B.aer,B.a5O,B.cfK,B.ckp,B.cBm,B.a6G,B.clI,B.aer,B.a5O,B.c3M,B.a6G,B.aal,B.ce1,B.aal,B.aP,o),"bg",A.cn(B.jn,B.c3K,B.cc,B.cJx,B.coB,0,3,B.a79,"bg",B.acx,B.FQ,B.cBL,B.aaQ,B.cd9,B.G3,B.a79,B.acx,B.FQ,B.aaQ,B.G3,B.aaJ,B.cmz,B.aaJ,B.aP,o),"bm",A.cn(B.dg,B.c8j,B.cm,B.c6l,B.cdK,0,6,B.ae3,"bm",B.a7l,B.af2,B.cIE,B.a8e,B.ccv,B.aco,B.ae3,B.a7l,B.af2,B.a8e,B.aco,B.a8s,B.c3,B.a8s,B.aP,o),"bn",A.cn(B.dg,B.yZ,B.cm,B.cx8,B.c10,6,5,B.acT,"bn",B.acA,B.a77,B.aeR,B.cHy,B.aeR,B.a6U,B.acT,B.acA,B.a77,B.c3c,B.a6U,B.acz,B.jo,B.acz,B.aP,"\u09e6"),"br",A.cn(B.c5E,B.Fj,B.vj,B.ckF,B.cy_,0,6,B.a8F,"br",B.a6P,B.a6F,B.c3Y,B.a7T,B.cl2,B.a8o,B.a8F,B.a6P,B.a6F,B.a7T,B.a8o,B.adZ,B.c3,B.adZ,B.aP,o),"bs",A.cn(B.yN,B.crb,B.ad1,B.c59,B.a6t,0,6,B.afb,"bs",B.cne,B.a4J,B.cQ8,B.acQ,B.ccx,B.EJ,B.afb,B.rd,B.F5,B.acQ,B.EJ,B.F6,B.c3,B.F6,B.aP,o),"ca",A.cn(B.yN,B.c77,B.vj,B.cBd,B.cnl,0,3,B.c3H,"ca",B.aaE,B.F1,B.cyZ,B.bZP,B.cvS,B.F1,B.cA_,B.aaE,B.F1,B.c7r,B.F1,B.acb,B.Q9,B.acb,B.aP,o),"chr",A.cn(B.cKO,B.rr,B.cc,B.c_i,B.fw,0,6,B.a5Y,"chr",B.aao,B.a4U,B.cm4,B.a8Y,B.dh,B.afB,B.a5Y,B.aao,B.a4U,B.a8Y,B.afB,B.acg,B.jo,B.acg,B.aP,o),"cs",A.cn(B.cwn,B.cgb,B.cm,B.cbg,B.cB6,0,3,B.cH9,"cs",B.eE,B.adq,B.ca_,B.aeb,B.dh,B.a4R,B.c5j,B.eE,B.adq,B.aeb,B.a4R,B.abn,B.c30,B.abn,B.aP,o),"cy",A.cn(B.coS,B.a9H,B.ad1,B.czW,B.c7a,0,3,B.a8r,"cy",B.acw,B.ad7,B.cwL,B.c2q,B.c7p,B.clP,B.a8r,B.acw,B.ad7,B.c9V,B.crQ,B.a5y,B.c3,B.a5y,B.aP,o),"da",A.cn(B.mp,B.c7N,B.cm,B.c5p,B.vb,0,3,B.a5N,"da",B.br,B.mm,B.vf,B.a9I,B.cmE,B.a7N,B.a5N,B.br,B.mm,B.a9I,B.a7N,B.pa,B.FL,B.pa,B.aP,o),"de",A.cn(B.dg,B.Fe,B.cc,B.pg,B.pg,0,3,B.EP,"de",B.br,B.pe,B.G0,B.acV,B.dh,B.OY,B.EP,B.br,B.pe,B.EX,B.Qa,B.vx,B.c3,B.vx,B.aP,o),"de_AT",A.cn(B.dg,B.Fe,B.cc,B.pg,B.pg,0,3,B.af9,"de_AT",B.br,B.pe,B.G0,B.cgN,B.dh,B.OY,B.af9,B.br,B.pe,B.c3B,B.Qa,B.vx,B.c3,B.vx,B.aP,o),"de_CH",A.cn(B.dg,B.Fe,B.cc,B.pg,B.pg,0,3,B.EP,"de_CH",B.br,B.pe,B.G0,B.acV,B.dh,B.OY,B.EP,B.br,B.pe,B.EX,B.Qa,B.vx,B.c3,B.vx,B.aP,o),"el",A.cn(B.cni,B.Pj,B.cuV,B.cGj,B.ckb,0,3,B.cmK,"el",B.afm,B.abj,B.cwT,B.c0r,B.cMP,B.a67,B.cEu,B.afm,B.abj,B.ckN,B.a67,B.a5j,B.ii,B.a5j,B.aP,o),"en",A.cn(B.dg,B.rr,B.cc,B.jp,B.fw,6,5,D.ec,"en",B.br,D.dj,B.kJ,D.ml,B.dh,B.eD,D.ec,B.br,D.dj,D.ml,B.eD,B.eC,B.ii,B.eC,B.aP,o),"en_AU",A.cn(B.jn,B.z3,B.cc,B.jp,B.fw,0,6,D.ec,"en_AU",B.br,B.clH,B.kJ,B.cdw,B.dh,B.eD,D.ec,B.br,D.dj,B.iN,B.eD,B.eC,B.ii,B.eC,B.aP,o),"en_CA",A.cn(B.kG,B.cgy,B.cc,B.jp,B.fw,6,5,D.ec,"en_CA",B.br,D.dj,B.kJ,D.ml,B.dh,B.eD,D.ec,B.br,D.dj,D.ml,B.eD,B.eC,B.ii,B.eC,B.aP,o),"en_GB",A.cn(B.jn,B.yQ,B.cc,B.jp,B.fw,0,3,D.ec,"en_GB",B.br,D.dj,B.kJ,B.iN,B.dh,B.eD,D.ec,B.br,D.dj,B.iN,B.eD,B.eC,B.c3,B.eC,B.aP,o),"en_IE",A.cn(B.kG,B.Fj,B.cc,B.jp,B.fw,0,3,D.ec,"en_IE",B.br,D.dj,B.kJ,B.iN,B.dh,B.eD,D.ec,B.br,D.dj,B.iN,B.eD,B.eC,B.c3,B.eC,B.aP,o),"en_IN",A.cn(B.jn,B.a9H,B.cc,B.jp,B.fw,6,5,D.ec,"en_IN",B.br,D.dj,B.kJ,B.iN,B.dh,B.eD,D.ec,B.br,D.dj,B.iN,B.eD,B.eC,B.ii,B.eC,B.lu,o),"en_MY",A.cn(B.jn,B.yQ,B.cc,B.jp,B.fw,0,6,D.ec,"en_MY",B.br,D.dj,B.kJ,B.iN,B.dh,B.eD,D.ec,B.br,D.dj,B.iN,B.eD,B.eC,B.ii,B.eC,B.aP,o),"en_NZ",A.cn(B.jn,B.yQ,B.cc,B.jp,B.fw,0,6,D.ec,"en_NZ",B.br,D.dj,B.kJ,B.iN,B.dh,B.eD,D.ec,B.br,D.dj,B.iN,B.eD,B.eC,B.ii,B.eC,B.aP,o),"en_SG",A.cn(B.jn,B.z3,B.cc,B.jp,B.fw,6,5,D.ec,"en_SG",B.br,D.dj,B.kJ,B.iN,B.dh,B.eD,D.ec,B.br,D.dj,B.iN,B.eD,B.eC,B.ii,B.eC,B.aP,o),"en_US",A.cn(B.dg,B.rr,B.cc,B.jp,B.fw,6,5,D.ec,"en_US",B.br,D.dj,B.kJ,D.ml,B.dh,B.eD,D.ec,B.br,D.dj,D.ml,B.eD,B.eC,B.ii,B.eC,B.aP,o),"en_ZA",A.cn(B.jn,B.ca5,B.cc,B.jp,B.fw,6,5,D.ec,"en_ZA",B.br,D.dj,B.kJ,B.iN,B.dh,B.eD,D.ec,B.br,D.dj,B.iN,B.eD,B.eC,B.c3,B.eC,B.aP,o),"es",A.cn(B.yN,B.Pu,B.cc,B.z2,B.aaz,0,3,B.mv,"es",B.mn,B.FT,B.a7x,B.pi,B.ih,B.mq,B.mv,B.mn,B.FT,B.pi,B.mq,B.mt,B.Q9,B.mt,B.aP,o),"es_419",A.cn(B.kG,B.Pu,B.cc,B.z2,B.nC,0,3,B.mv,"es_419",B.mn,B.ig,B.F_,B.pi,B.ih,B.mq,B.mv,B.mn,B.ig,B.pi,B.mq,B.mt,B.ii,B.mt,B.aP,o),"es_ES",A.cn(B.yN,B.Pu,B.cc,B.z2,B.aaz,0,3,B.mv,"es_ES",B.mn,B.FT,B.a7x,B.pi,B.ih,B.mq,B.mv,B.mn,B.FT,B.pi,B.mq,B.mt,B.Q9,B.mt,B.aP,o),"es_MX",A.cn(B.yN,B.c8F,B.cc,B.z2,B.nC,6,5,B.mv,"es_MX",B.mn,B.ig,B.F_,B.a8d,B.ih,B.mq,B.mv,B.mn,B.ig,B.a8d,B.mq,B.mt,B.ii,B.mt,B.aP,o),"es_US",A.cn(B.kG,B.csO,B.cc,B.z2,B.nC,6,5,B.mv,"es_US",B.mn,B.ig,B.cGR,B.pi,B.ih,B.mq,B.mv,B.mn,B.ig,B.pi,B.mq,B.mt,B.ii,B.mt,B.aP,o),"et",A.cn(B.dg,B.ct6,B.cm,B.cpy,B.csM,0,3,B.a6K,"et",B.a9n,B.Gd,B.vf,B.afr,B.lv,B.Gd,B.a6K,B.a9n,B.Gd,B.afr,B.Gd,B.a4N,B.c3,B.a4N,B.aP,o),"eu",A.cn(B.cvY,B.c_J,B.c4x,B.cLP,B.cbB,0,3,B.a6D,"eu",B.a94,B.afh,B.c83,B.a7d,B.ccH,B.a7L,B.a6D,B.a94,B.afh,B.a7d,B.a7L,B.a9U,B.a9D,B.a9U,B.aP,o),"fa",A.cn(B.cvr,B.cFD,B.cba,B.c4I,B.cke,5,4,B.cfN,"fa",B.aaC,B.a4G,B.cxS,B.Pa,B.cN1,B.Fo,B.Pa,B.aaC,B.a4G,B.Pa,B.Fo,B.Fo,B.adE,B.Fo,B.c1V,"\u06f0"),"fi",A.cn(B.c7R,B.cL_,B.cm,B.cPS,B.cpH,0,3,B.cbq,"fi",B.a50,B.adw,B.cgu,B.a5m,B.ckn,B.a5i,B.c71,B.a50,B.adw,B.a5m,B.a5i,B.csS,B.cac,B.cDv,B.aP,o),"fil",A.cn(B.jn,B.rr,B.cc,B.jp,B.fw,6,5,B.Ge,"fil",B.vi,B.pf,B.a7m,B.vi,B.dh,B.pf,B.Ge,B.aet,B.pf,B.vi,B.pf,B.Fa,B.ii,B.Fa,B.aP,o),"fr",A.cn(B.dg,B.Fj,B.vj,B.Q8,B.Ph,0,3,B.vg,"fr",B.br,B.ig,B.Qf,B.EZ,B.ih,B.vt,B.vg,B.br,B.ig,B.EZ,B.vt,B.vk,B.c3,B.vk,B.aP,o),"fr_CA",A.cn(B.kG,B.ack,B.vj,B.Q8,B.Ph,6,5,B.vg,"fr_CA",B.br,B.ig,B.Qf,B.a6J,B.ih,B.vt,B.vg,B.br,B.ig,B.a6J,B.vt,B.vk,B.c1U,B.vk,B.aP,o),"fr_CH",A.cn(B.dg,B.a62,B.vj,B.Q8,B.Ph,0,3,B.vg,"fr_CH",B.br,B.ig,B.Qf,B.EZ,B.ih,B.vt,B.vg,B.br,B.ig,B.EZ,B.vt,B.vk,B.caI,B.vk,B.aP,o),"fur",A.cn(B.c6R,B.caK,B.cm,B.adV,B.adV,0,6,B.a86,"fur",B.a6q,B.ig,B.c12,B.a9m,B.ih,B.aad,B.a86,B.a6q,B.ig,B.a9m,B.aad,B.aed,B.c3,B.aed,B.aP,o),"ga",A.cn(B.cfM,B.Pj,B.cm,B.cFq,B.chk,0,3,B.a7w,"ga",B.afp,B.afa,B.c1H,B.a6o,B.chd,B.aft,B.a7w,B.afp,B.afa,B.a6o,B.aft,B.adp,B.c3,B.adp,B.aP,o),"gl",A.cn(B.kG,B.c3s,B.cc,B.cfn,B.nC,0,3,B.a5r,"gl",B.clA,B.cLU,B.F_,B.a8w,B.ih,B.aah,B.a5r,B.cbh,B.cfZ,B.a8w,B.aah,B.ae_,B.c3,B.ae_,B.aP,o),"gsw",A.cn(B.c4b,B.Fe,B.cm,B.pg,B.pg,0,3,B.acf,"gsw",B.br,B.pe,B.G0,B.EX,B.dh,B.a5R,B.acf,B.br,B.pe,B.EX,B.a5R,B.acW,B.c3,B.acW,B.aP,o),"gu",A.cn(B.dg,B.yZ,B.cm,B.ciJ,B.cmj,6,5,B.a7n,"gu",B.a7P,B.adA,B.cbD,B.adh,B.dh,B.acF,B.a7n,B.a7P,B.adA,B.adh,B.acF,B.a6B,B.aaL,B.a6B,B.lu,o),"haw",A.cn(B.dg,B.z3,B.cm,B.a6E,B.a6E,6,5,B.a6N,"haw",B.eE,D.dj,B.dh,B.abs,B.dh,B.a9X,B.a6N,B.eE,D.dj,B.abs,B.a9X,B.aew,B.ii,B.aew,B.aP,o),"he",A.cn(B.dg,B.adb,B.cc,B.a7i,B.a8V,6,5,B.Fn,"he",B.eE,B.EV,B.a5U,B.F8,B.dh,B.FP,B.Fn,B.eE,B.EV,B.F8,B.FP,B.Fk,B.G9,B.Fk,B.yL,o),"hi",A.cn(B.jn,B.z3,B.cc,B.cFG,B.c2P,6,5,B.a5B,"hi",B.a9d,B.Fl,B.cAa,B.a7H,B.czi,B.a6R,B.a5B,B.a9d,B.Fl,B.a7H,B.a6R,B.a7M,B.jo,B.a7M,B.lu,o),"hr",A.cn(B.dg,B.c6B,B.cm,B.c22,B.clO,0,6,B.cDq,"hr",B.a5V,B.a4J,B.vf,B.adR,B.cM0,B.EJ,B.czm,B.a5V,B.F5,B.adR,B.EJ,B.F6,B.coX,B.F6,B.aP,o),"hu",A.cn(B.cbS,B.chP,B.cm,B.cFi,B.cbW,0,3,B.a4S,"hu",B.aaH,B.a4Y,B.c1h,B.a89,B.c2l,B.a9q,B.a4S,B.aaH,B.a4Y,B.a89,B.a9q,B.aeV,B.G9,B.aeV,B.aP,o),"hy",A.cn(B.c4S,B.czC,B.cc,B.cfH,B.ceT,0,6,B.c7j,"hy",B.a9_,B.a71,B.c3R,B.a9G,B.cg1,B.aa7,B.cxf,B.a9_,B.a71,B.a9G,B.aa7,B.a76,B.c3,B.a76,B.aP,o),"id",A.cn(B.dg,B.adN,B.cm,B.af7,B.a9A,6,5,B.FS,"id",B.br,B.F0,B.aak,B.ER,B.lv,B.G7,B.FS,B.br,B.F0,B.ER,B.G7,B.Fg,B.FL,B.Fg,B.aP,o),"in",A.cn(B.dg,B.adN,B.cm,B.af7,B.a9A,6,5,B.FS,"in",B.br,B.F0,B.aak,B.ER,B.lv,B.G7,B.FS,B.br,B.F0,B.ER,B.G7,B.Fg,B.FL,B.Fg,B.aP,o),"is",A.cn(B.caW,B.cAp,B.cc,B.cgF,B.vb,0,3,B.ad2,"is",B.a9C,B.abt,B.cQ_,B.afC,B.c8X,B.acj,B.ad2,B.a9C,B.abt,B.afC,B.acj,B.a7R,B.c3,B.a7R,B.aP,o),"it",A.cn(B.a80,B.ceS,B.rm,B.a6T,B.nC,0,3,B.Gb,"it",B.F4,B.FY,B.Ga,B.EU,B.ih,B.EO,B.Gb,B.F4,B.FY,B.EU,B.EO,B.Fh,B.c3,B.Fh,B.aP,o),"it_CH",A.cn(B.a80,B.a62,B.rm,B.a6T,B.nC,0,3,B.Gb,"it_CH",B.F4,B.FY,B.Ga,B.EU,B.ih,B.EO,B.Gb,B.F4,B.FY,B.EU,B.EO,B.Fh,B.c3,B.Fh,B.aP,o),"iw",A.cn(B.dg,B.adb,B.cc,B.a7i,B.a8V,6,5,B.Fn,"iw",B.eE,B.EV,B.a5U,B.F8,B.dh,B.FP,B.Fn,B.eE,B.EV,B.F8,B.FP,B.Fk,B.G9,B.Fk,B.yL,o),"ja",A.cn(B.c_z,B.cxb,B.cm,B.a7O,B.a7O,6,5,B.ij,"ja",B.eE,B.Fp,B.ckP,B.ij,B.dh,B.Fp,B.ij,B.eE,B.Fp,B.ij,B.Fp,B.a7z,B.cp0,B.a7z,B.aP,o),"ka",A.cn(B.mp,B.cht,B.cc,B.cDe,B.cx5,0,6,B.a6p,"ka",B.aaY,B.a5k,B.c55,B.a99,B.c9L,B.adg,B.a6p,B.aaY,B.a5k,B.a99,B.adg,B.aff,B.c3,B.aff,B.aP,o),"kk",A.cn(B.dg,B.c0R,B.cc,B.c6i,B.c1d,0,6,B.cdu,"kk",B.adB,B.a4B,B.cBE,B.a4W,B.cuy,B.a74,B.c_V,B.adB,B.a4B,B.a4W,B.a74,B.a7E,B.c3,B.a7E,B.aP,o),"km",A.cn(B.mp,B.Pj,B.cc,B.c5C,B.ckv,6,5,B.EY,"km",B.afq,B.a7_,B.a5c,B.EY,B.a5c,B.a82,B.EY,B.afq,B.a7_,B.EY,B.a82,B.cb6,B.jo,B.cyH,B.aP,o),"kn",A.cn(B.mp,B.cDu,B.cm,B.cLl,B.cbx,6,5,B.aar,"kn",B.a61,B.a6h,B.c9Q,B.acd,B.cbc,B.acD,B.aar,B.a61,B.a6h,B.acd,B.acD,B.a8z,B.aaL,B.a8z,B.lu,o),"ko",A.cn(B.c5e,B.cKU,B.cm,B.czz,B.fw,6,5,B.vo,"ko",B.vo,B.G5,B.c2T,B.vo,B.cN8,B.G5,B.vo,B.vo,B.G5,B.vo,B.G5,B.a8X,B.clx,B.a8X,B.aP,o),"ky",A.cn(B.cgX,B.cwE,B.cm,B.cz5,B.cef,0,6,B.a7A,"ky",B.Fc,B.a63,B.czG,B.c8D,B.cjV,B.af_,B.cEy,B.Fc,B.a63,B.cd1,B.af_,B.a9x,B.c3,B.a9x,B.aP,o),"ln",A.cn(B.c_x,B.cuD,B.cm,B.cbJ,B.cjn,0,6,B.a7G,"ln",B.afc,B.aa_,B.cAY,B.ach,B.cic,B.a6f,B.a7G,B.afc,B.aa_,B.ach,B.a6f,B.a6a,B.c3,B.a6a,B.aP,o),"lo",A.cn(B.cdr,B.cnh,B.cc,B.cx4,B.c8u,6,5,B.a5z,"lo",B.eE,B.a6y,B.cNw,B.a4M,B.chI,B.a7F,B.a5z,B.eE,B.a6y,B.a4M,B.a7F,B.a5D,B.cyU,B.a5D,B.aP,o),"lt",A.cn(B.cbz,B.c0m,B.cm,B.c6S,B.a6d,0,3,B.cH0,"lt",B.ae5,B.a5E,B.c92,B.ad0,B.cwY,B.afy,B.cfW,B.ae5,B.a5E,B.ad0,B.afy,B.acl,B.c3,B.acl,B.aP,o),"lv",A.cn(B.chq,B.ce5,B.cm,B.cuI,B.cDt,0,6,B.a5t,"lv",B.br,B.a9k,B.c73,B.adn,B.cND,B.ced,B.a5t,B.br,B.a9k,B.adn,B.c9t,B.czp,B.c3,B.c6q,B.aP,o),"mg",A.cn(B.dg,B.c2A,B.cm,B.cgH,B.fw,0,6,B.a7j,"mg",B.br,B.ad9,B.cf_,B.a9B,B.ih,B.adC,B.a7j,B.br,B.ad9,B.a9B,B.adC,B.ae7,B.c3,B.ae7,B.aP,o),"mk",A.cn(B.cz9,B.c7J,B.cc,B.c6b,B.cQA,0,6,B.a9Y,"mk",B.Ff,B.FQ,B.c19,B.a4A,B.c04,B.a7D,B.a9Y,B.Ff,B.FQ,B.a4A,B.a7D,B.a9y,B.c3,B.a9y,B.aP,o),"ml",A.cn(B.dg,B.cNg,B.cc,B.cpl,B.cft,6,5,B.ae1,"ml",B.ab4,B.cdn,B.ad4,B.a91,B.ad4,B.a8n,B.ae1,B.ab4,B.c8k,B.a91,B.a8n,B.cnR,B.cxe,B.cQr,B.lu,o),"mn",A.cn(B.cDB,B.ciM,B.cm,B.cny,B.c3T,0,6,B.caf,"mn",B.a6c,B.F9,B.cah,B.a7e,B.c6I,B.F9,B.cCl,B.a6c,B.F9,B.a7e,B.F9,B.cQb,B.a9D,B.cG8,B.aP,o),"mr",A.cn(B.mp,B.yZ,B.cc,B.cMM,B.c9J,6,5,B.aeP,"mr",B.a9s,B.Fl,B.cwZ,B.acS,B.c0i,B.ace,B.aeP,B.a9s,B.Fl,B.acS,B.ace,B.a9J,B.jo,B.a9J,B.lu,"\u0966"),"ms",A.cn(B.cfV,B.cm9,B.rm,B.af3,B.af3,0,6,B.aaq,"ms",B.a6x,B.aeU,B.c9Z,B.a6V,B.chW,B.abm,B.aaq,B.a6x,B.aeU,B.a6V,B.abm,B.a7Q,B.ii,B.a7Q,B.aP,o),"mt",A.cn(B.jn,B.c50,B.cm,B.c2u,B.cgR,6,5,B.adU,"mt",B.cjY,B.cc3,B.ciw,B.adX,B.lv,B.aeK,B.adU,B.clK,B.cCW,B.adX,B.aeK,B.a7u,B.c3,B.a7u,B.aP,o),"my",A.cn(B.cjm,B.cxQ,B.cm,B.c49,B.cCI,6,5,B.a7U,"my",B.aa4,B.a9a,B.chb,B.a68,B.dh,B.FZ,B.a7U,B.aa4,B.a9a,B.a68,B.FZ,B.FZ,B.c2a,B.FZ,B.aP,"\u1040"),"nb",A.cn(B.kG,B.OW,B.cc,B.Pn,B.vb,0,3,B.vm,"nb",B.br,B.mm,B.vf,B.Q7,B.lv,B.vl,B.vm,B.br,B.mm,B.OZ,B.vl,B.pa,B.c3,B.pa,B.aP,o),"ne",A.cn(B.cR7,B.c1Q,B.rm,B.aaW,B.aaW,6,5,B.Gc,"ne",B.ckX,B.af6,B.aaw,B.Gc,B.aaw,B.a4K,B.Gc,B.c2Y,B.af6,B.Gc,B.a4K,B.a5g,B.c3,B.a5g,B.aP,"\u0966"),"nl",A.cn(B.kG,B.cgm,B.cc,B.cDA,B.c5y,0,3,B.aeA,"nl",B.br,B.aaF,B.cbP,B.a9F,B.lv,B.a73,B.aeA,B.br,B.aaF,B.a9F,B.a73,B.aai,B.c3,B.aai,B.aP,o),"no",A.cn(B.kG,B.OW,B.cc,B.Pn,B.vb,0,3,B.vm,"no",B.br,B.mm,B.vf,B.Q7,B.lv,B.vl,B.vm,B.br,B.mm,B.OZ,B.vl,B.pa,B.c3,B.pa,B.aP,o),"no_NO",A.cn(B.kG,B.OW,B.cc,B.Pn,B.vb,0,3,B.vm,"no_NO",B.br,B.mm,B.vf,B.Q7,B.lv,B.vl,B.vm,B.br,B.mm,B.OZ,B.vl,B.pa,B.c3,B.pa,B.aP,o),"nyn",A.cn(B.dg,B.yQ,B.cm,B.cc0,B.fw,0,6,B.aek,"nyn",B.br,B.adY,B.cqr,B.a8W,B.lv,B.adF,B.aek,B.br,B.adY,B.a8W,B.adF,B.aaI,B.c3,B.aaI,B.aP,o),"or",A.cn(B.dg,B.rr,B.cc,B.cs7,B.fw,6,5,B.FJ,"or",B.a7s,B.a6_,B.cdz,B.FJ,B.dh,B.ab9,B.FJ,B.a7s,B.a6_,B.FJ,B.ab9,B.adG,B.jo,B.adG,B.lu,o),"pa",A.cn(B.dg,B.z3,B.rm,B.c4E,B.coy,6,5,B.aaa,"pa",B.acN,B.a8D,B.ceZ,B.aag,B.cM8,B.a6n,B.aaa,B.acN,B.a8D,B.aag,B.a6n,B.abf,B.jo,B.abf,B.lu,o),"pl",A.cn(B.mp,B.crd,B.rm,B.cux,B.cx1,0,3,B.c5k,"pl",B.czw,B.cMY,B.cz2,B.a9h,B.ckM,B.adm,B.clp,B.c7d,B.cg0,B.a9h,B.adm,B.a6I,B.c3,B.a6I,B.aP,o),"ps",A.cn(B.cFK,B.cfI,B.cm,B.cm8,B.ckI,5,4,B.a5F,"ps",B.c5i,D.dj,B.aaR,B.a5F,B.aaR,B.EI,B.chS,B.c3g,D.dj,B.c4J,B.EI,B.EI,B.adE,B.EI,B.c0Z,"\u06f0"),"pt",A.cn(B.dg,B.a5G,B.cm,B.Qh,B.nC,6,5,D.jm,"pt",B.br,P.ph,B.Ga,N.ro,B.ih,M.z0,D.jm,B.br,P.ph,N.ro,M.z0,O.rq,B.c3,O.rq,B.aP,o),"pt_BR",A.cn(B.dg,B.a5G,B.cm,B.Qh,B.nC,6,5,D.jm,"pt_BR",B.br,P.ph,B.Ga,N.ro,B.ih,M.z0,D.jm,B.br,P.ph,N.ro,M.z0,O.rq,B.c3,O.rq,B.aP,o),"pt_PT",A.cn(B.kG,B.cOQ,B.cc,B.Qh,B.nC,6,2,D.jm,"pt_PT",B.br,P.ph,B.F_,N.ro,B.ih,B.aax,D.jm,B.br,P.ph,N.ro,B.aax,O.rq,B.c3,O.rq,B.aP,o),"ro",A.cn(B.kG,B.cjQ,B.cc,B.ccM,B.c5X,0,6,B.acX,"ro",B.a8L,B.ig,B.cBn,B.a6i,B.cHT,B.a96,B.acX,B.a8L,B.ig,B.a6i,B.a96,B.aaO,B.c3,B.aaO,B.aP,o),"ru",A.cn(B.dg,B.ciV,B.cc,B.cO5,B.bZZ,0,3,B.cQ0,"ru",B.Fc,B.ab2,B.a8v,B.cM6,B.aeG,B.aan,B.a7A,B.Fc,B.ab2,B.cOW,B.aan,B.adz,B.c3,B.adz,B.aP,o),"si",A.cn(B.cKF,B.cHG,B.cm,B.c_7,B.cFB,0,6,B.FR,"si",B.a9f,B.aeu,B.cBZ,B.FR,B.ck_,B.a78,B.FR,B.a9f,B.aeu,B.FR,B.a78,B.a9T,B.FL,B.a9T,B.aP,o),"sk",A.cn(B.dg,B.cn8,B.vj,B.c8q,B.c6X,0,3,B.cFZ,"sk",B.rd,B.a6s,B.cLW,B.afj,B.dh,B.adH,B.c6u,B.rd,B.a6s,B.afj,B.adH,B.abl,B.G9,B.abl,B.aP,o),"sl",A.cn(B.ckm,B.c3a,B.rm,B.cyd,B.a6d,0,6,B.afz,"sl",B.rd,B.adv,B.c8Y,B.a7p,B.cez,B.adi,B.afz,B.rd,B.adv,B.a7p,B.adi,B.aau,B.c3,B.aau,B.aP,o),"sq",A.cn(B.cbj,B.cy8,B.cc,B.cfU,B.ceJ,0,6,B.aeO,"sq",B.acJ,B.a59,B.ceV,B.aex,B.clD,B.acc,B.aeO,B.acJ,B.a59,B.aex,B.acc,B.a7b,B.cvu,B.a7b,B.aP,o),"sr",A.cn(B.dg,B.a8I,B.cm,B.cQz,B.cuK,0,6,B.acn,"sr",B.Ff,B.adQ,B.c7Z,B.adI,B.c4y,B.aeI,B.acn,B.Ff,B.adQ,B.adI,B.aeI,B.act,B.c3,B.act,B.aP,o),"sr_Latn",A.cn(B.dg,B.a8I,B.cm,B.cej,B.a6t,0,6,B.a70,"sr_Latn",B.rd,B.F5,B.cz_,B.a6e,B.cjP,B.a5T,B.a70,B.rd,B.F5,B.a6e,B.a5T,B.a9V,B.c3,B.a9V,B.aP,o),"sv",A.cn(B.cvc,B.ack,B.cm,B.cG6,B.vb,0,3,B.aaZ,"sv",B.br,B.mm,B.c94,B.adl,B.lv,B.a88,B.aaZ,B.br,B.mm,B.adl,B.a88,B.afk,B.c3,B.afk,B.aP,o),"sw",A.cn(B.jn,B.yQ,B.cm,B.cKD,B.ccr,0,6,B.a8q,"sw",B.br,D.dj,B.a8R,B.a8H,B.a8R,B.EK,B.a8q,B.br,D.dj,B.a8H,B.EK,B.EK,B.c3,B.EK,B.aP,o),"ta",A.cn(B.dg,B.yZ,B.cc,B.c_Q,B.c5A,6,5,B.a83,"ta",B.a9S,B.a60,B.cQp,B.a6S,B.c11,B.ad_,B.a83,B.a9S,B.a60,B.a6S,B.ad_,B.a8Q,B.jo,B.a8Q,B.lu,o),"te",A.cn(B.dg,B.c_I,B.cm,B.c62,B.c_M,6,5,B.acI,"te",B.a9E,B.adO,B.cdy,B.aem,B.cfg,B.a90,B.acI,B.a9E,B.adO,B.aem,B.a90,B.a9p,B.jo,B.a9p,B.lu,o),"th",A.cn(B.mp,B.cby,B.cm,B.caE,B.cKQ,6,5,B.a7h,"th",B.G_,B.a92,B.a6z,B.G_,B.a6z,B.a6A,B.a7h,B.G_,B.a92,B.G_,B.a6A,B.a6M,B.cuj,B.a6M,B.aP,o),"tl",A.cn(B.jn,B.rr,B.cc,B.jp,B.fw,6,5,B.Ge,"tl",B.vi,B.pf,B.a7m,B.vi,B.dh,B.pf,B.Ge,B.aet,B.pf,B.vi,B.pf,B.Fa,B.ii,B.Fa,B.aP,o),"tr",A.cn(B.cbw,B.cg9,B.cm,B.c0o,B.ckz,0,6,B.ael,"tr",B.aaP,B.a9g,B.c2K,B.a7g,B.c7l,B.a5A,B.ael,B.aaP,B.a9g,B.a7g,B.a5A,B.ab0,B.c3,B.ab0,B.aP,o),"uk",A.cn(B.coK,B.cMW,B.cc,B.cCH,B.c74,0,6,B.c9s,"uk",B.clV,B.adc,B.a8v,B.a87,B.aeG,B.G3,B.c2I,B.ceG,B.adc,B.a87,B.G3,B.acM,B.c3,B.acM,B.aP,o),"ur",A.cn(B.mp,B.c5x,B.cm,B.a9l,B.a9l,6,5,B.EL,"ur",B.br,D.dj,B.aas,B.EL,B.aas,B.F7,B.EL,B.br,D.dj,B.EL,B.F7,B.F7,B.jo,B.F7,B.aP,o),"uz",A.cn(B.ciP,B.cl1,B.cc,B.cH6,B.cd0,0,6,B.cxF,"uz",B.a8T,B.abe,B.caB,B.cOP,B.cOV,B.a8x,B.cHV,B.a8T,B.abe,B.clm,B.a8x,B.aeT,B.csG,B.aeT,B.aP,o),"vi",A.cn(B.ci2,B.yZ,B.bZV,B.cwS,B.ciF,0,6,B.cfq,"vi",B.eE,B.a95,B.cQ4,B.cei,B.dh,B.a7V,B.afo,B.eE,B.a95,B.afo,B.a7V,B.a69,B.c3,B.a69,B.aP,o),"zh",A.cn(B.G8,B.a4F,B.cm,B.vu,B.vu,0,6,B.G1,"zh",B.eE,B.pk,B.abh,B.ij,B.a54,B.Fd,B.G1,B.eE,B.pk,B.ij,B.Fd,B.pc,B.a8u,B.pc,B.aP,o),"zh_CN",A.cn(B.G8,B.a4F,B.cm,B.vu,B.vu,0,6,B.G1,"zh_CN",B.eE,B.pk,B.abh,B.ij,B.a54,B.Fd,B.G1,B.eE,B.pk,B.ij,B.Fd,B.pc,B.a8u,B.pc,B.aP,o),"zh_HK",A.cn(B.G8,B.cfl,B.a8p,B.vu,B.vu,6,5,B.ij,"zh_HK",B.eE,B.pk,B.Pd,B.ij,B.dh,B.F3,B.ij,B.eE,B.pk,B.ij,B.F3,B.pc,B.cQ1,B.pc,B.aP,o),"zh_TW",A.cn(B.G8,B.cFH,B.a8p,B.a9t,B.a9t,6,5,B.ij,"zh_TW",B.eE,B.pk,B.Pd,B.ij,B.Pd,B.F3,B.ij,B.eE,B.pk,B.ij,B.F3,B.pc,B.clv,B.pc,B.aP,o),"zu",A.cn(B.mp,B.rr,B.cm,B.fw,B.fw,6,5,B.a5x,"zu",B.cfF,B.aeE,B.cbl,B.a5e,B.dh,B.acO,B.a5x,B.br,B.aeE,B.a5e,B.acO,B.aa2,B.c3,B.aa2,B.aP,o)],x.N,x.fY)
s=t.h(0,e)
if(s==null)s=t.h(0,D.c.gN(e.split("_")))
r=s==null?t.h(0,"en_US"):s
if(r==null){s=t.h(0,"en")
s.toString
r=s}q=D.m.a4(C.ng(u),7)
p=D.m.a4(C.j4(u),12)===0?12:D.m.a4(C.j4(u),12)
s=v.length===0?"yyyy-MM-dd":v
return C.fX(s,$.eia(),new A.dHA(u,new A.dHB(),r,q,p),o)},
dM2:function dM2(){},
dyU:function dyU(d){this.a=d},
dCl:function dCl(){},
dHB:function dHB(){},
dHA:function dHA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eJh(d,e){var w=A.eQB(d)
return A.eJg(new A.dEe(w),new A.dEf(w),new A.dEg(w),e,new A.dEh(w),A.eMG(),new A.dEi())},
dEi:function dEi(){},
dEg:function dEg(d){this.a=d},
dEe:function dEe(d){this.a=d},
dEf:function dEf(d){this.a=d},
dEh:function dEh(d){this.a=d},
ol(d,e,f,g){return new A.l8(f,g,e,d)},
ekV(d){var w,v
if(d==="void")return B.ob
for(w=0;w<8;++w){v=B.cgl[w]
if(v.b===d)return v}return B.Vl},
ub(d,e,f,g,h,i,j){return new A.lE(h,j,e,g,d,i,f)},
dZC(d,e,f,g,h,i,j,k,l,m,n){var w,v=j.gXn(),u=A.eml(h,j,null),t=A.dZG(h,d,m),s=A.dZH(h,g,j,e,n),r=A.apS(e)
r.toString
w=x.G
w.a(r)
u=A.apS(u)
u.toString
return new A.i4(h,y.l,k,l,f,j,v,i,t,s,null,r,w.a(u),B.aNu,new C.qC(x.kz),m.i("@<0>").cp(n).i("i4<1,2>"))},
eml(d,e,f){return B.my},
emc(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0){var w,v,u=A.dZG(i,d,r),t=A.dZH(i,h,m,f,a0),s=A.apS(f)
s.toString
w=x.G
w.a(s)
v=A.apS(l)
v.toString
return new A.i4(i,n,o,q,g,m,e,j,u,t,p,s,w.a(v),k,new C.qC(x.kz),r.i("@<0>").cp(a0).i("i4<1,2>"))},
dZG(d,e,f){var w,v,u,t,s,r,q=null,p="CATALOG_ERROR",o=x.N,n=C.H(o,f)
for(w=e.length,v="Catalog '"+d,u=v+"' declares more than one component named '",t=0;t<e.length;e.length===w||(0,C.I)(e),++t){s=e[t]
r=s.a
if(r==="Surface")throw C.y(A.kI(v+"' declares a component named 'Surface', which is reserved.",d,q,p,q,q))
if(n.V(0,r))C.aF(A.kI(u+r+"'.",d,q,p,q,q))
n.m(0,r,s)}return C.k_(n,o,f)},
dZH(d,e,f,g,h){var w,v,u,t,s,r,q=null,p="CATALOG_ERROR",o=f.ab(0,B.bR),n=x.N,m=C.H(n,h)
for(v=e.length,o=o<0,u="Catalog '"+d,t=u+"' declares more than one function named '",s=0;s<e.length;e.length===v||(0,C.I)(e),++s){w=e[s]
if(D.b.O(w.a,"@"))throw C.y(A.kI(u+"' declares a function named '"+w.a+"'; names starting with '@' are reserved.",d,q,p,q,q))
if(o&&w.b===B.pZ){o=w.a
n=f.gXn()
throw C.y(A.kI("Function '"+o+"' declares returnType 'validationResult', which protocol "+n+" does not define; declare protocolVersion 1.0 or later.",d,q,p,q,q))}r=w.a
if(m.V(0,r))C.aF(A.kI(t+r+"'.",d,q,p,q,q))
m.m(0,r,w)}return C.k_(m,n,h)},
emn(d,e){var w={},v=x.N,u=C.au(v)
w.a=!1
new A.b6o(w,C.au(v),e,u).$1(d)
return new C.aPZ(u,w.a)},
emp(d,e,f){var w,v,u,t,s
if(D.b.O(d,"@"))return!0
w=x.f
if(!w.b(e))return!1
v=J.P(e)
u=v.h(e,"commonTypesRef")
if(u==null)u=v.h(e,"$ref")
if(d==="catalogId")return f&&J.A(v.h(e,"type"),"string")
if(d==="accessibility")return typeof u=="string"&&D.b.cK(u,"/AccessibilityAttributes")
if(d==="metadata"){if(typeof u=="string"&&D.b.cK(u,"/ComponentCommonMetadata"))return!0
t=v.h(e,"properties")
s=!1
if(f)if(J.A(v.h(e,"type"),"object"))if(w.b(t)){w=J.P(t)
w=w.gD(t)===1&&w.V(t,"extensions")}else w=s
else w=s
else w=s
return w}if(d==="checks")return A.emo(e,u)
return!1},
emo(d,e){var w,v,u,t,s="/CheckRule"
if(typeof e=="string")w=D.b.cK(e,"/Checkable/properties/checks")||D.b.cK(e,s)
else w=!1
if(w)return!0
v=J.w(d,"items")
if(!x.f.b(v))return!1
w=J.P(v)
u=w.h(v,"commonTypesRef")
if(u==null)u=w.h(v,"$ref")
if(typeof u=="string"&&D.b.cK(u,s))return!0
t=w.h(v,"properties")
if(x.F.b(t)){w=J.d3(t)
return w.V(t,"condition")&&w.V(t,"message")}return!1},
b6p(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k="$defs",j=e.h(0,k),i=x.f,h=i.b(j)
if(h){w=C.au(x.N)
for(v=J.aj(J.iE(j));v.t();){u=v.gC(v)
if(typeof u=="string"&&!B.asP.k(0,u)&&!B.Hu.k(0,u))w.E(0,u)}t=w}else t=D.r
s=i.b(d)?J.w(d,k):null
i=i.b(s)
r=i?J.fn(J.iE(s),x.N).dc(0):D.r
if(i){w=x.N
v=x.X
q=C.c9(e,w,v)
p=C.H(w,v)
if(h)p.v(0,J.cY(j,w,v))
p.v(0,J.cY(s,w,v))
q.m(0,k,p)
o=q}else o=e
n=new A.b6q(r,t,o).$2(d,D.r)
if(i&&x.G.b(n)){i=x.N
m=C.c9(n,i,x.X)
m.H(0,k)
l=C.au(i)
A.a5E(m,l)
if(!r.aO(0,l.gdM(l))){i=$.zA()
C.h5(n)
h=i.a.get(n)
if(h==null?!1:h)i.m(0,m,!0)
return m}}return n},
b6h(a9,b0,b1,b2,b3,b4,b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1="properties",a2="description",a3=null,a4="common_types.json#/$defs/ComponentId",a5=y.w,a6="common_types.json#/$defs/CheckRule",a7=J.d3(a9),a8=a7.V(a9,a1)||a7.V(a9,a2)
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
if(J.je(i.gbW(k),new A.b6i()))throw C.y(A.kI("Subschema keys in 'allOf' must be strings.",a3,a3,"CATALOG_ERROR",a3,a3))
j=i.ms(k,s,r)}h=J.w(j,"$ref")
if(typeof h=="string"){if(D.b.cK(h,"/ComponentCommon")){i=C.H(s,q)
i.m(0,"id",C.a5(["$ref",a4,"commonTypesRef",a4],s,s))
g=b3?"@accessibility":"accessibility"
i.m(0,g,C.a5(["$ref",a5,"commonTypesRef",a5],s,s))
if(b3)i.m(0,"@metadata",A.emj())
t.push(C.a5(["properties",i,"required",C.a(["id"],m)],s,r))}else if(D.b.cK(h,"/Checkable")){i=b3?"@checks":"checks"
if(b3){g=J.w($.dWY(),"Checkable")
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
C.be(g)}else g="A list of checks to perform. These are function calls that must return a boolean indicating validity."
t.push(C.a5(["properties",C.a5([i,C.a5(["type","array","description",g,"items",C.a5(["$ref",a6,"commonTypesRef",a6],s,s)],s,o)],s,n)],s,r))}else if(D.b.O(h,"#/")){d=A.dZI(b0,h)
if(p.b(d)){if(b2.E(0,h)){a0=J.cY(d,s,r)
A.b6h(a0,b0,b4?v:u,b2,b3,b4,b5)
A.dP9(a0,b5)}}else{if(!l)b5.push(j)
continue}}else{if(!l)b5.push(j)
continue}A.dP9(j,b5)
continue}A.b6h(j,b0,v,b2,b3,b4,b5)
A.dP9(j,b5)}if(b4){D.c.v(b1,v)
D.c.v(b1,t)}else{D.c.v(b1,t)
D.c.v(b1,u)
D.c.v(b1,v)}}if(a8&&!b4)b1.push(a9)},
dP9(d,e){var w,v,u,t
if(e==null)return
w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
t=u.a
if(B.dL2.k(0,t))w.m(0,t,u.b)}if(w.a!==0)e.push(w)},
emj(){var w,v,u=J.w($.dWY(),"ComponentCommon")
u.toString
w=x.f
u=J.w(w.a(u),"properties")
u.toString
w.a(u)
w=J.P(u)
v=w.h(u,"@metadata")
if(v==null)v=w.h(u,"metadata")
u=new A.b6j().$1(v)
u.toString
return x.G.a(u)},
dZI(d,e){var w,v,u,t,s,r
if(!D.b.O(e,"#/"))return null
w=x.gQ
v=new C.aa(C.a(D.b.az(e,2).split("/"),x.s),new A.b6t(),w)
for(u=new C.bi(v,v.gD(0),w.i("bi<at.E>")),t=x.f,w=w.i("at.E"),s=d;u.t();){r=u.d
if(r==null)r=w.a(r)
if(t.b(s)&&J.eH(s,r))s=J.w(s,r)
else return null}return s},
dPa(d,e,f){var w,v,u,t,s,r,q="catalogDefRef"
if(!e)return d
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.dPa(v.gC(v),!0,!1))
return w}if(!x.f.b(d))return d
w=!f
u=!1
if(w)if(typeof J.w(d,q)=="string"){v=$.zA()
C.h5(d)
v=v.a.get(d)
if(v==null)v=!1
u=v}v=C.H(x.N,x.X)
for(t=J.dj(d),t=t.gS(t);t.t();){s=t.gC(t)
if(!(u&&J.A(s.a,q))){r=s.a
r.toString
C.be(r)
s=s.b
v.m(0,r,A.dPa(s,!0,w&&r==="properties"))}}return v},
at3(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="catalogDefRef"
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.at3(v.gC(v),e,!1,g,h))
return w}if(!x.f.b(d))return d
w=!f
u=!1
if(w)if(typeof J.w(d,i)=="string"){if(g){v=$.zA()
C.h5(d)
v=v.a.get(d)
if(v==null)v=!1}else v=!0
u=v}v=x.G.b(d)?d:J.cY(d,x.N,x.X)
t=x.N
s=x.X
r=C.bQ(v,t,s)
if(u){v=r.h(0,i)
v.toString
q=A.at2(C.be(v),e,null)
if(q!=null){v=C.H(t,s)
for(p=q.gbV(q),p=p.gS(p);p.t();){o=p.gC(p)
n=o.a
if(n!=="$ref")v.m(0,n,A.pi(o.b))}v.v(0,r)
r=v}if(h)r.H(0,i)}if(w){m=A.dP8(r.h(0,"$ref"))
if(m!=null){l="common_types.json#/$defs/"+m
r.m(0,"commonTypesRef",l)
r.m(0,"$ref",l)}}k=C.H(t,s)
for(v=new C.bt(r,C.N(r).i("bt<1,2>")).gS(0);v.t();){j=v.d
t=j.a
s=j.b
k.m(0,t,A.at3(s,e,w&&t==="properties",g,h))}w=!1
if(u)if(!h){w=$.zA()
C.h5(d)
w=w.a.get(d)
if(w==null)w=!1}if(w)$.zA().m(0,k,!0)
return k},
at2(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l="#/$defs/",k=null
if(!D.b.O(d,l))return k
w=D.b.az(d,8)
if(D.b.k(w,"/"))return k
v=C.a6(w,"~1","/")
u=C.a6(v,"~0","~")
t=f==null?C.au(x.N):f
if(!t.E(0,u))return k
s=J.w(e,u)
if(!x.f.b(s))return k
v=x.N
r=x.X
q=J.cY(s,v,r)
p=q.h(0,"$ref")
if(typeof p=="string"&&D.b.O(p,l)){o=A.at2(p,e,t)
if(o!=null){v=C.H(v,r)
for(r=o.gbV(o),r=r.gS(r);r.t();){n=r.gC(r)
m=n.a
if(m!=="$ref")v.m(0,m,n.b)}for(r=q.gbV(q),r=r.gS(r);r.t();){n=r.gC(r)
m=n.a
if(m!=="$ref")v.m(0,m,n.b)}return v}}return q},
dP8(d){var w,v=null,u="#/$defs/"
if(typeof d!="string")return v
if(D.b.k(d,"common_types.json#/$defs/"))w=D.b.az(d,D.b.cb(d,u)+8)
else if(D.b.O(d,u))w=D.b.az(d,8)
else return v
if(w.length===0)return v
return B.Hu.k(0,D.c.gN(w.split("/")))?w:v},
emk(d){var w,v,u,t=J.P(d)
if(t.gad(d)){t=x.N
w=x.X
w=C.a5(["not",C.H(t,w)],t,w)
t=w}else{w=C.a([],x.hq)
for(t=t.gS(d),v=x.N;t.t();){u=t.gC(t)
u=C.a6(u,"~","~0")
w.push(C.a5(["$ref","#/components/"+C.a6(u,"/","~1")],v,v))}t=C.a5(["oneOf",w,"discriminator",C.a5(["propertyName","component"],v,v)],v,x.X)}return t},
emm(d){var w,v,u,t=J.P(d)
if(t.gad(d)){t=x.N
w=x.X
w=C.a5(["not",C.H(t,w)],t,w)
t=w}else{w=C.a([],x.hq)
for(t=t.gS(d),v=x.N;t.t();){u=t.gC(t)
u=C.a6(u,"~","~0")
w.push(C.a5(["$ref","#/functions/"+C.a6(u,"/","~1")],v,v))}t=C.a5(["oneOf",w],v,x.X)}return t},
dP7(d){var w=C.H(x.N,x.X),v=d.f
if(C.hA(v))w.m(0,"requiresUserActivation",v)
return w},
a5E(d,e){var w,v,u
if(x.j.b(d))for(w=J.aj(d);w.t();)A.a5E(w.gC(w),e)
else if(x.f.b(d)){w=J.P(d)
v=w.h(d,"$ref")
if(typeof v=="string"&&D.b.O(v,"#/$defs/")){u=D.c.gN(D.b.az(v,8).split("/"))
u=C.a6(u,"~1","/")
e.E(0,C.a6(u,"~0","~"))}for(w=J.aj(w.gev(d));w.t();)A.a5E(w.gC(w),e)}},
emq(d){var w={}
w.a=!1
new A.b6r(w).$1(d)
return w.a},
dZF(d,e){var w=x.N,v=x.X,u=C.c9(e,w,v),t=J.P(d),s=t.h(d,"$defs")
if(s==null)t=t.V(d,"$defs")
else t=!0
if(t)t=x.f.b(s)
else t=!1
if(t)u.v(0,J.cY(s,w,v))
return new A.b6n(C.au(w),u).$1(d)},
pi(d){var w,v,u,t
if(x.f.b(d)){w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.m(0,C.be(t),A.pi(u.b))}v=$.zA()
C.h5(d)
u=v.a.get(d)
if(u==null?!1:u)v.m(0,w,!0)
return w}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.pi(v.gC(v)))
return w}return d},
at1(d,e){var w,v,u,t,s=x.f
if(s.b(d)&&s.b(e)){s=J.P(d)
w=J.P(e)
if(s.gD(d)!==w.gD(e))return!1
for(s=s.gbV(d),s=s.gS(s);s.t();){v=s.gC(s)
u=v.a
if(!w.V(e,u)||!A.at1(v.b,w.h(e,u)))return!1}return!0}s=x.j
if(s.b(d)&&s.b(e)){s=J.P(d)
w=J.P(e)
if(s.gD(d)!==w.gD(e))return!1
for(t=0;t<s.gD(d);++t)if(!A.at1(s.h(d,t),w.h(e,t)))return!1
return!0}return J.A(d,e)},
apS(d){var w,v,u,t,s
if(x.f.b(d)){w=x.z
w=C.H(w,w)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.m(0,C.be(t),A.apS(u.b))}s=C.k_(w,x.N,x.X)
w=$.zA()
C.h5(d)
v=w.a.get(d)
if(v==null?!1:v)w.m(0,s,!0)
return s}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.apS(v.gC(v)))
return C.fH(w,x.X)}return d},
l8:function l8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
xb:function xb(d,e){this.a=d
this.b=e},
arF:function arF(d,e,f){this.c=d
this.a=e
this.b=f},
lE:function lE(d,e,f,g,h,i,j){var _=this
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
b6l:function b6l(){},
b6m:function b6m(d){this.a=d},
b6o:function b6o(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b6q:function b6q(d,e,f){this.a=d
this.b=e
this.c=f},
b6i:function b6i(){},
b6j:function b6j(){},
b6t:function b6t(){},
b6s:function b6s(){},
b6r:function b6r(d){this.a=d},
b6u:function b6u(){},
b6v:function b6v(d){this.a=d},
b6k:function b6k(d){this.a=d},
b6n:function b6n(d,e){this.a=d
this.b=e},
aKQ:function aKQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c2z:function c2z(){},
dPr(d){var w,v,u=null,t="VALIDATION_FAILED",s=J.d3(d),r=s.V(d,"@path"),q=s.V(d,"path")
if(!r&&!q)throw C.y(A.cG('DataBinding is missing a "path" or "@path" field.',u,t,B.aE,u,u,u))
w=r?"@path":"path"
v=s.h(d,w)
if(typeof v!="string")throw C.y(A.cG('DataBinding "'+w+'" must be a String, got '+J.b8(v).n(0)+".",u,t,B.aE,u,u,u))
return new A.b8C(v,r)},
WB(d){var w,v,u,t,s,r,q,p=null,o="VALIDATION_FAILED",n=J.d3(d),m=n.V(d,"@call"),l=n.V(d,"call")
if(!m&&!l)throw C.y(A.cG('FunctionCall is missing a "call" or "@call" field.',p,o,B.aE,p,p,p))
w=m?"@call":"call"
v=n.h(d,w)
if(typeof v!="string")throw C.y(A.cG('FunctionCall "'+w+'" must be a String, got '+J.b8(v).n(0)+".",p,o,B.aE,p,p,p))
if(n.V(d,"args")){u=n.h(d,"args")
if(!x.f.b(u)||J.je(J.iE(u),new A.bga()))throw C.y(A.cG('FunctionCall "args" must be a string-keyed Map, got '+J.b8(u).n(0)+".",p,o,B.aE,p,p,p))
t=C.bQ(u,x.N,x.z)}else t=C.H(x.N,x.z)
s=n.h(d,"returnType")
r=s==null
if(!r&&typeof s!="string")throw C.y(A.cG('FunctionCall "returnType" must be a String, got '+J.b8(s).n(0)+".",p,o,B.aE,p,p,p))
q=n.h(d,"catalogId")
if(q!=null&&typeof q!="string")throw C.y(A.cG('FunctionCall "catalogId" must be a String, got '+J.b8(q).n(0)+".",p,o,B.aE,p,p,p))
C.bh(s)
n=A.ekV(r?"any":s)
return new A.On(v,t,n,m?C.bh(q):p,m)},
b8C:function b8C(d,e){this.a=d
this.b=e},
On:function On(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bga:function bga(){},
b6M:function b6M(d,e){this.a=d
this.b=e},
emV(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=x.N,a0=C.H(d,x.bF),a1=x.S,a2=C.H(d,a1)
a1=C.H(d,a1)
w=new A.atx(a0,C.H(d,x.C),C.H(d,x.dV),a2,a1,C.H(d,x.mw))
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
w.aJK(o,t,s,a4)}for(d=new C.ik(a3,a3.r,a3.e),v=x.nY;d.t();){r=d.d
if(a2.V(0,r))continue
n=C.a([new C.a1U([0,1,0,r])],v)
while(n.length!==0){r=D.c.gal(n).a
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
if(g==null){n[n.length-1]=new C.a1U([l-1,j,k,r[3]])
n.push(new C.a1U([0,1,0,h]))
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
atx:function atx(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=0
_.f=h
_.r=0
_.w=!1
_.x=i},
b7s:function b7s(d,e){this.a=d
this.b=e},
b7q:function b7q(d){this.a=d},
b7r:function b7r(d){this.a=d},
e_3(d,e,f,g,h){var w=C.a([],x.mD),v=C.a([],x.dz)
v=new A.pm(d,e,g,C.bQ(f,x.N,x.z),new A.lC(w,x.iT),new A.lC(v,x.oO))
A.Ug(h)
v.d=A.r_(A.aZI(h),null,x.b)
return v},
pm:function pm(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.e=g
_.f=h
_.r=i},
bBf:function bBf(d){this.a=d},
aDZ:function aDZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=0
_.e=null
_.f=-1
_.w=_.r=null
_.x=g
_.y=null},
bJO:function bJO(d){this.a=d},
bJP:function bJP(d,e){this.a=d
this.b=e},
e_k(){var w=x.N,v=A.au3(null)
if(v==null)v=C.H(w,x.X)
return new A.b9h(v,C.H(w,x.cG),C.H(x.d6,x.he),C.au(x.aV))},
au3(d){var w,v,u
if(x.f.b(d)){if(x.G.b(d)||J.CL(J.iE(d),new A.b9j())){w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,C.be(u.a),A.au3(u.b))}return w}w=x.X
w=C.H(w,w)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,A.au3(u.b))}return w}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.au3(v.gC(v)))
return w}return d},
b9k(d){var w,v,u,t=null,s="DATA_ERROR",r=$.efg()
if(r.b.test(d))throw C.y(A.Uo("Invalid escape sequence in path '"+d+"': '~' must be followed by '0' or '1'.",t,s,t,d,t))
if(d.length===0||d==="/")return D.t
r=x.ca
r=C.G(new C.eL(new C.R(C.a(d.split("/"),x.s),new A.b9l(),x.cF),new A.b9m(),r),r.i("J.E"))
r.$flags=1
w=r
for(r=w.length,v=0;v<w.length;w.length===r||(0,C.I)(w),++v){u=w[v]
if(B.dLH.k(0,u))throw C.y(A.Uo("Forbidden path segment '"+u+"' in path '"+d+"'.",t,s,t,d,t))}return w},
e_l(d){if(d.length===0)return"/"
return"/"+new C.aa(d,new A.b9i(),C.a0(d).i("aa<1,c>")).a3(0,"/")},
e_m(d,e){var w=null,v="DATA_ERROR",u=$.a3L(),t=u.b.test(d)?C.b7(d,w):w
if(t==null)throw C.y(A.Uo("Cannot use non-numeric segment '"+d+"' on a list.",w,v,w,e,w))
if(t<0||t>1e4)throw C.y(A.Uo("List index out of bounds: "+C.n(t)+" (max 10000)",w,v,w,e,w))
return t},
enr(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="Cannot set path '",j="DATA_ERROR"
if(!x.f.b(d)&&!x.j.b(d))throw C.y(A.Uo(k+f+"': the data model root is a primitive value.",l,j,l,f,l))
for(w=x.j,v=x.G,u=d,t=0;t<e.length-1;){s=e[t];++t
r=e[t]
q=$.a3L()
p=(q.b.test(r)?C.b7(r,l):l)!=null
if(v.b(u)){u=J.w(u,s)
if(u==null)u=p?D.kI:B.my}else if(w.b(u)){o=A.e_m(s,f)
q=J.P(u)
n=o<q.gD(u)?q.h(u,o):l
if(n==null)u=p?D.kI:B.my
else u=n}else throw C.y(A.Uo(k+f+"': intermediate segment '"+s+"' is a primitive.",l,j,l,f,l))}m=D.c.gal(e)
if(v.b(u))return
if(w.b(u)){A.e_m(m,f)
return}throw C.y(A.Uo(k+f+"': '"+m+"' is a property of a primitive value.",l,j,l,f,l))},
b9h:function b9h(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b9j:function b9j(){},
b9l:function b9l(){},
b9m:function b9m(){},
b9i:function b9i(){},
b9p:function b9p(d,e,f){this.a=d
this.b=e
this.c=f},
b9q:function b9q(d,e){this.a=d
this.b=e},
b9n:function b9n(){},
b9o:function b9o(){},
el1(d,e){var w,v,u,t,s,r,q=null,p=C.a([],x.k)
for(w=J.aj(d),v=x.N,u=x.z,t=e.c;w.t();){s=w.gC(w)
r=A.a40(J.w(s,"version")).c
if(!A.GI(r,t))C.aF(A.cG("Payload declares version '"+r+"' but this parser accepts only versions compatible with '"+t+"'.",q,"VALIDATION_FAILED",B.aE,q,q,q))
p.push(A.dYM(C.bQ(s,v,u)))}return new A.a4a(C.fH(p,x.i))},
dYM(d){var w,v,u,t,s,r,q,p=null,o="surfaceId",n="catalogId",m="dataModel",l="value",k="VALIDATION_FAILED",j=A.eHg(d,B.dLq,B.dLz),i=j.c,h=i.c,g=i.ab(0,B.bR)>=0,f=j.a,e=j.b
switch(e){case"createSurface":A.TL(f,g?B.dKQ:B.dLZ,e)
i=x.N
w=A.Cu(f,o,e,i)
i=g?A.dBm(f,n,e,i):A.Cu(f,n,e,i)
v=f.h(0,"theme")==null?p:A.a30(f,"theme",e)
u=A.dBm(f,"sendDataModel",e,x.y)
if(u==null)u=!1
t=f.h(0,"components")==null?p:A.e8l(f,e)
s=f.h(0,m)==null?p:A.a30(f,m,e)
return new A.pn(w,i,v,u,t,s,A.eGp(f,e),h)
case"updateComponents":A.TL(f,B.dKU,e)
return new A.C0(A.Cu(f,o,e,x.N),A.e8l(f,e),h)
case"updateDataModel":A.TL(f,B.dKR,e)
if(g&&!f.V(0,l))throw C.y(A.cG("Message '"+e+"' is missing required field 'value'; from v1.0 a deletion sets it to null explicitly.",p,k,B.aE,p,p,p))
i=x.N
w=A.Cu(f,o,e,i)
i=A.dBm(f,"path",e,i)
v=f.h(0,l)
u=f.V(0,l)
if(!u&&v!=null)C.aF(A.cG("UpdateDataModelMessage cannot have a non-null 'value' when 'hasValue' is false.",p,k,B.aE,p,p,p))
return new A.Lh(w,i,v,u,h)
case"deleteSurface":A.TL(f,B.dLG,e)
return new A.Ah(A.Cu(f,o,e,x.N),h)
case"callRendererFunction":A.TL(f,B.dKZ,e)
i=x.N
w=A.dBm(f,o,e,i)
v=A.Cu(f,"functionCallId",e,i)
r=e+".callFunction"
q=A.a30(f,"callFunction",e)
A.Cu(q,"@call",r,i)
A.Cu(q,n,r,i)
if(q.h(0,"args")!=null)A.a30(q,"args",r)
return new A.zZ(w,v,q,h)
default:return new A.MP(A.eEM(f,e),h)}},
el2(d){var w
switch(d.a){case 0:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9/server_to_client.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the client to create a new surface and begin rendering it. It is an error to send \'createSurface\' for a surfaceId that already exists without first deleting it. When this message is sent, the client will expect \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId that define the component tree.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies this catalog. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. mycompany.com:somecatalog\'."\n            },\n            "theme": {\n              "$ref": "catalog.json#/$defs/theme",\n              "description": "Theme parameters for the surface (e.g., {\'primaryColor\': \'#FF0000\'}). These must validate against the \'theme\' schema defined in the catalog."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the client will send the full data model of this surface in the metadata of every A2A message sent to the server that created the surface. Defaults to false."\n            }\n          },\n          "required": ["surfaceId", "catalogId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n\n            "components": {\n              "type": "array",\n              "description": "A list containing all UI components for the surface.",\n              "minItems": 1,\n              "items": {\n                "$ref": "catalog.json#/$defs/anyComponent"\n              }\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. If present, the value at \'path\' is replaced (or created). If omitted, the key at \'path\' is removed.",\n              "additionalProperties": true\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the client to delete the surface identified by \'surfaceId\'. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
case 1:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9_1/server_to_client.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the client to create a new surface and begin rendering it. It is an error to send \'createSurface\' for a surfaceId that already exists without first deleting it. When this message is sent, the client will expect \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId that define the component tree.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies this catalog. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. mycompany.com:somecatalog\'."\n            },\n            "theme": {\n              "$ref": "catalog.json#/$defs/theme",\n              "description": "Theme parameters for the surface (e.g., {\'primaryColor\': \'#FF0000\'}). These must validate against the \'theme\' schema defined in the catalog."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the client will send the full data model of this surface in the metadata of every A2A message sent to the server that created the surface. Defaults to false."\n            }\n          },\n          "required": ["surfaceId", "catalogId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n\n            "components": {\n              "type": "array",\n              "description": "A list containing all UI components for the surface.",\n              "minItems": 1,\n              "items": {\n                "$ref": "catalog.json#/$defs/anyComponent"\n              }\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. If present, the value at \'path\' is replaced (or created). If omitted, the key at \'path\' is removed.",\n              "additionalProperties": true\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the client to delete the surface identified by \'surfaceId\'. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
case 2:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v1_0/agent_to_renderer.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"},\n    {"$ref": "#/$defs/CallRendererFunctionMessage"},\n    {"$ref": "#/$defs/AgentFunctionResponseMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the renderer to create a new surface and begin rendering it. Creating a surface implicitly instantiates the canonical \'Surface\' container component (\'common_types.json#/$defs/Surface\') with \'child\': \'root\'. It is an error to create a surface with a surfaceId that is currently active without first deleting it; a surfaceId may be reused after deleteSurface. The component tree and initial data model may be provided inline via \'components\' and \'dataModel\', or sent later in \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered. It must be unique among active surfaces on the renderer."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies the default catalog for this surface. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. \'mycompany.com:somecatalog\'. Components that do not explicitly specify @catalogId and function calls that do not explicitly specify catalogId will use this surface-level default catalogId."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the renderer will send the full data model of this surface in the metadata of every A2A message sent to the agent that created the surface. Defaults to false."\n            },\n            "components": {\n              "$ref": "#/$defs/ComponentsList"\n            },\n            "dataModel": {\n              "type": "object",\n              "description": "The initial root data model object for the surface.",\n              "additionalProperties": true\n            },\n            "metadata": {\n              "type": "object",\n              "description": "Optional surface-level metadata.",\n              "properties": {\n                "extensions": {\n                  "$ref": "common_types.json#/$defs/Extensions"\n                }\n              },\n              "additionalProperties": false\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "Component": {\n      "description": "A UI component for the surface, combining baseline envelope properties with a component definition validated against its resolved catalog (via @catalogId or the surface default catalogId).",\n      "allOf": [\n        {\n          "$ref": "common_types.json#/$defs/ComponentCommon"\n        },\n        {\n          "type": "object",\n          "properties": {\n            "component": {\n              "type": "string",\n              "not": {\n                "const": "Surface"\n              }\n            }\n          },\n          "required": ["component"]\n        }\n      ]\n    },\n    "ComponentsList": {\n      "type": "array",\n      "description": "A list containing UI components for the surface.",\n      "minItems": 1,\n      "items": {\n        "$ref": "#/$defs/Component"\n      }\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. The createSurface message MUST have been previously sent for this surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n            "components": {\n              "$ref": "#/$defs/ComponentsList"\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. The createSurface message MUST have been previously sent for this surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. To delete the key/value at \'path\', set \'value\' explicitly to null."\n            }\n          },\n          "required": ["surfaceId", "value"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the renderer to delete the surface identified by \'surfaceId\'. Deleting an unknown or already-deleted surfaceId is a no-op.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    },\n    "CallRendererFunctionMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "callRendererFunction": {\n          "type": "object",\n          "description": "Signals the renderer to execute a function locally on behalf of the agent.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "Optional ID of the surface whose data model provides the evaluation context for this call. If omitted, the function executes in a surface-independent root context with an empty data model."\n            },\n            "functionCallId": {\n              "$ref": "common_types.json#/$defs/CallId",\n              "description": "Unique ID for this instance of the function call. The renderer MUST copy this ID into the return response."\n            },\n            "callFunction": {\n              "allOf": [\n                {\n                  "$ref": "common_types.json#/$defs/FunctionCall"\n                },\n                {\n                  "required": ["catalogId"]\n                }\n              ]\n            }\n          },\n          "required": ["functionCallId", "callFunction"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["callRendererFunction", "version"],\n      "additionalProperties": false\n    },\n    "AgentFunctionResponseMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "agentFunctionResponse": {\n          "$ref": "common_types.json#/$defs/FunctionResponse"\n        }\n      },\n      "required": ["agentFunctionResponse", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
default:w=null}return x.G.a(D.S.bx(0,w,null))},
eHg(d,e,f){var w,v,u,t,s=null,r="VALIDATION_FAILED",q=", ",p=A.a40(d.h(0,"version")),o=p.ab(0,B.bR),n=x.N,m=C.cl(e,n)
if(o>=0)m.v(0,f)
w=C.a([],x.s)
for(o=new C.ik(d,d.r,d.e);o.t();){v=o.d
if(v==="version")continue
if(m.k(0,v))w.push(v)
else if(f.k(0,v))throw C.y(A.cG("Message type '"+v+"' requires protocol version '1.0'; this message declares '"+p.c+"'.",s,r,B.aE,s,s,s))
else if(v==="beginRendering")throw C.y(A.cG("Unknown A2UI message type: action 'beginRendering' is not supported in protocol version "+p.c+".",s,r,B.aE,s,s,s))
else throw C.y(A.cG("Unknown A2UI message type or envelope key '"+v+"'. Expected 'version' and one of: "+m.a3(0,q)+".",s,r,B.aE,s,"/"+D.b.aVx(D.b.aVx(v,"~","~0"),"/","~1"),s))}o=w.length
if(o===0)throw C.y(A.cG("Unknown A2UI message type. Expected one of: "+m.a3(0,q)+".",s,r,B.aE,s,s,s))
if(o>1)throw C.y(A.cG("Message contains multiple conflicting update actions: A2UI message must contain exactly one of "+m.a3(0,q)+"; got "+D.c.a3(w,q)+".",s,r,B.aE,s,s,s))
u=D.c.gd3(w)
t=d.h(0,u)
if(!x.f.b(t))C.aF(A.cG("Message body '"+u+"' must be an object.",s,r,B.aE,s,s,s))
return new C.aQo(J.cY(t,n,x.z),u,p)},
TL(d,e,f){var w,v,u=null
for(w=J.aj(d.gbW(d));w.t();){v=w.gC(w)
if(!e.k(0,v))throw C.y(A.cG("Unknown field '"+f+"."+v+"'. Expected only: "+e.a3(0,", ")+".",u,"VALIDATION_FAILED",B.aE,u,u,u))}},
Cu(d,e,f,g){var w,v=null,u="VALIDATION_FAILED",t=d.h(0,e)
if(t==null)throw C.y(A.cG("Message '"+f+"' is missing required field '"+e+"'.",v,u,B.aE,v,v,v))
if(!g.b(t)){w=C.ez(g)===D.UH?" ("+e+" must be a string)":""
throw C.y(A.cG("Field '"+f+"."+e+"' must be a "+C.ez(g).n(0)+", got "+J.b8(t).n(0)+w+".",v,u,B.aE,v,v,v))}return t},
dBm(d,e,f,g){var w,v=null,u=d.h(0,e)
if(u==null)return v
if(!g.b(u)){w=C.ez(g)===D.UH?" ("+e+" must be a string)":""
throw C.y(A.cG("Field '"+f+"."+e+"' must be a "+C.ez(g).n(0)+", got "+J.b8(u).n(0)+w+".",v,"VALIDATION_FAILED",B.aE,v,v,v))}return u},
a30(d,e,f){var w,v=null,u="VALIDATION_FAILED",t=d.h(0,e)
if(!x.f.b(t))throw C.y(A.cG("Field '"+f+"."+e+"' must be an object, got "+J.b8(t).n(0)+".",v,u,B.aE,v,v,v))
w=J.d3(t)
if(J.je(w.gbW(t),new A.dBl()))throw C.y(A.cG("Field '"+f+"."+e+"' must have string keys.",v,u,B.aE,v,v,v))
return w.ms(t,x.N,x.z)},
eGp(d,e){var w,v,u,t="metadata",s=null,r="extensions",q=d.h(0,t)==null?s:A.a30(d,t,e)
if(q==null)return s
w=e+".metadata"
A.TL(q,B.dLb,w)
v=q.h(0,r)==null?s:A.a30(q,r,w)
if(v!=null)for(w=J.aj(v.gbW(v));w.t();){u=w.gC(w)
if(!A.x3(u,!1))throw C.y(A.cG("Extension key '"+u+"' in '"+e+".metadata.extensions' is not a valid UAX #31 identifier.",s,"VALIDATION_FAILED",B.aE,s,s,s))}return q},
e8l(d,e){var w,v,u,t,s,r,q,p=null,o="VALIDATION_FAILED",n=d.h(0,"components")
if(!x.j.b(n))throw C.y(A.cG("Field '"+e+".components' must be a list.",p,o,B.aE,p,p,p))
w=J.P(n)
if(w.gad(n))throw C.y(A.cG("Field '"+e+".components' must hold at least one component.",p,o,B.aE,p,p,p))
v=C.a([],x.bV)
for(w=w.gS(n),u="Field '"+e+".components' must hold objects with string keys, got ",t=x.f,s=x.N,r=x.z;w.t();){q=w.gC(w)
if(t.b(q)&&J.CL(J.iE(q),new A.dyg()))v.push(J.cY(q,s,r))
else v.push(C.aF(A.cG(u+J.b8(q).n(0)+".",p,o,B.aE,p,p,p)))}return v},
eEM(d,e){var w,v,u,t,s,r=null
A.TL(d,B.dKK,e)
w=x.N
v=A.Cu(d,"functionCallId",e,w)
u=d.V(0,"value")
if(u===d.V(0,"error"))throw C.y(A.cG("Message '"+e+"' must carry exactly one of 'value' and 'error'.",r,"VALIDATION_FAILED",B.aE,r,r,r))
if(u)return new A.H2(v,d.h(0,"value"),r)
t=e+".error"
s=A.a30(d,"error",e)
A.TL(s,B.dL0,t)
return new A.H2(v,r,new A.Up(A.Cu(s,"code",t,w),A.Cu(s,"message",t,w)))},
CO(d,e,f,g,h,i){var w=new A.a43(d,i,g,h,f,e,C.k_(B.my,x.N,x.X))
w.b6Y(null,d,e,f,g,h,i)
return w},
mn:function mn(){},
dBl:function dBl(){},
dyg:function dyg(){},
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
Lh:function Lh(d,e,f,g,h){var _=this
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
MP:function MP(d,e){this.b=d
this.a=e},
H2:function H2(d,e,f){this.a=d
this.b=e
this.c=f},
Up:function Up(d,e){this.a=d
this.b=e},
a4a:function a4a(d){this.a=d},
a42:function a42(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
a43:function a43(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bAp:function bAp(){},
Wf:function Wf(d,e){this.b=d
this.a=e},
aBq:function aBq(d,e){this.b=d
this.a=e},
Ug(d){var w,v,u,t,s,r=null,q="VALIDATION_FAILED",p="extensions"
if(d==null)return
w=x.f
if(!w.b(d))throw C.y(A.cG("Invalid metadata: expected a JSON object.",r,q,B.aE,r,r,r))
for(v=J.d3(d),u=J.aj(v.gbW(d));u.t();){t=u.gC(u)
if(typeof t!="string")throw C.y(A.cG("Invalid metadata: expected string keys, got "+J.b8(t).n(0)+".",r,q,B.aE,r,r,r))
if(t!=="extensions")throw C.y(A.cG("Unexpected property '"+t+"' in metadata; only 'extensions' is allowed.",r,q,B.aE,r,r,r))}if(!v.V(d,p))return
s=v.h(d,p)
if(!w.b(s))throw C.y(A.cG("Invalid metadata.extensions: expected a JSON object.",r,q,B.aE,r,r,r))
for(w=J.aj(J.iE(s));w.t();){t=w.gC(w)
if(typeof t!="string"||!A.x3(t,!1))throw C.y(A.cG("Invalid metadata extension key '"+C.n(t)+"': must be a valid UAX #31 identifier.",r,q,B.aE,r,r,r))}},
aZI(d){var w,v,u,t,s=null,r="extensions"
if(d==null)return s
w=x.f
if(w.b(d)){v=J.P(d)
if(v.gad(d))return s
if(v.gD(d)===1&&v.V(d,r)){u=v.h(d,r)
if(u!=null)w=w.b(u)&&J.bF(u)
else w=!0
if(w)return s}}t=A.dz8(d)
return x.G.b(t)?t:s},
eOM(d,e){var w
A.Ug(d)
A.Ug(e)
if(d==null)return null
w=A.aZI(d)
return w},
dz8(d){var w,v,u
if(x.f.b(d)){w=J.d3(d)
if(J.CL(w.gbW(d),new A.dz9())){v=x.z
v=C.H(v,v)
for(w=w.gbV(d),w=w.gS(w);w.t();){u=w.gC(w)
v.m(0,C.be(u.a),A.dz8(u.b))}return C.k_(v,x.N,x.X)}v=x.z
v=C.H(v,v)
for(w=w.gbV(d),w=w.gS(w);w.t();){u=w.gC(w)
v.m(0,u.a,A.dz8(u.b))}w=x.X
return C.k_(v,w,w)}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.dz8(v.gC(v)))
return C.fH(w,x.X)}return d},
dz9:function dz9(){},
arp:function arp(d,e){this.a=d
this.b=e},
b0h:function b0h(d){this.a=d},
aE_:function aE_(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.$ti=k},
evz(d,e,f,g){var w,v,u=C.H(x.N,g.i("i4<0,j1>"))
for(w=f.length,v=0;v<f.length;f.length===w||(0,C.I)(f),++v)A.evA(u,d,e,f[v])
return u},
evA(d,e,f,g){var w,v,u=null,t="CATALOG_ERROR",s=g.a,r=d.h(0,s)
if(r!=null){if(r===g)return
throw C.y(A.kI("Surface '"+e+"' was given two catalogs with id '"+s+"'.",s,u,t,u,u))}w=g.f.c
v=A.GI(w,f)
if(!v)throw C.y(A.kI("Protocol version mismatch: cannot mix "+("catalog '"+s+"' ("+w+")")+" with surface version "+f+".",s,u,t,u,u))
d.m(0,s,g)},
aYk(d){var w,v,u
A:{w=x.f.b(d)
if(w&&J.CL(J.iE(d),new A.dyI())){w=C.H(x.N,x.z)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,C.be(u.a),A.aYk(u.b))}break A}if(w){w=x.X
w=C.H(w,w)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,A.aYk(u.b))}break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.aYk(v.gC(v)))
break A}w=d
break A}return w},
Us:function Us(d,e,f){this.a=d
this.b=e
this.c=f},
ta:function ta(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
bJQ:function bJQ(d,e){this.a=d
this.b=e},
bJR:function bJR(d,e){this.a=d
this.b=e},
bJS:function bJS(d,e){this.a=d
this.b=e},
bJT:function bJT(d){this.a=d},
dyI:function dyI(){},
aFg(d){var w,v,u,t,s,r=null
A:{w=d instanceof A.ib
v=r
if(w){v=d.a
u=v
u=C.hA(u)}else u=!1
if(u){t=w?v:d.a
u=t
break A}if(x.f.b(d)){u=J.eH(d,"valid")
s=d}else{s=r
u=!1}if(u){u=J.A(J.w(s,"valid"),!0)
break A}u=r
break A}return u},
eye(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="error",j=e!=null&&e.length!==0
if(d instanceof A.ib){w=A.aFg(d)
w.toString
v=d.b
u=v!=null&&v.length!==0
if(w)t=u?v:l
else if(j)t=e
else{v=u?v:f
t=v}v=d.d
if(v==="warning"||v==="info"){v.toString
s=v}else s=w?l:k
return new A.ib(w,t,d.c,s)}if(x.f.b(d)&&J.eH(d,"valid")){w=A.aFg(d)
w.toString
v=J.P(d)
r=v.h(d,"message")
q=r==null?l:J.a3(r)
u=q!=null&&q.length!==0
if(w)t=u?q:l
else if(j)t=e
else{p=u?q:f
t=p}o=typeof v.h(d,"code")=="string"?C.be(v.h(d,"code")):l
n=v.h(d,"severity")
v=J.fF(n)
if(v.u(n,"warning")||v.u(n,"info")){n.toString
C.be(n)
s=n}else s=w?l:k
return new A.ib(w,t,o,s)}m=J.A(d,!0)
if(m)w=l
else w=j?e:f
return new A.ib(m,w,l,m?l:k)},
dV9(d){var w,v,u,t,s
A:{if(C.hA(d)){w=d
break A}v=d instanceof A.ib
u=null
if(v){u=d.a
w=u
w=C.hA(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}if(x.f.b(d)){w=C.hA(J.w(d,"valid"))
s=d}else{s=null
w=!1}if(w){w=J.w(s,"valid")
w.toString
C.kk(w)
break A}if(typeof d=="string"){w=d.toLowerCase()==="true"
break A}if(typeof d=="number"){w=d!==0&&!isNaN(d)
break A}w=!1
break A}return w},
ib:function ib(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dU6(d){var w
if(new C.t1(d).gD(0)!==1)return!1
w=$.ejU()
return w.b.test(d)},
bd4:function bd4(){},
bd5:function bd5(){},
aRW:function aRW(d){this.a=d
this.b=0},
MK(d,e,f,g){return new A.l6(f,d,e,g)},
cG(d,e,f,g,h,i,j){return new A.lY(i,C.fH(g,x.v),d,f,e,j,h)},
Uo(d,e,f,g,h,i){return new A.Un(h,d,f,e,i,g)},
iY(d,e,f,g,h,i,j){return new A.mm(h,g,d,f,e,j,i)},
b0j(d,e,f,g,h){return new A.Ur(d,f,e,h,g)},
dYH(d,e,f,g,h,i){return new A.a3Z(h,d,f,e,i,g)},
kI(d,e,f,g,h,i){return new A.zG(e,d,g,f,i,h)},
arm(d,e,f,g,h,i,j){return new A.H1(i,e,d,g,f,j,h)},
eug(d){var w,v
for(w=0;w<10;++w){v=B.cIo[w]
if(v.c===d)return v}return null},
pb(d,e,f,g,h,i,j){return new A.pa(e,h,d,g==null?e.c:g,f,j,i)},
CN(d,e,f,g,h,i,j,k){return new A.Uq(C.fH(g,x.N),j,C.fH(h,x.v),d,f,e,k,i)},
aro(d,e,f,g,h,i,j,k){return new A.a41(C.fH(g,x.N),j,C.fH(h,x.v),d,f,e,k,i)},
l6:function l6(d,e,f,g){var _=this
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
lY:function lY(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
b0k:function b0k(d){this.a=d},
Un:function Un(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
mm:function mm(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
Ur:function Ur(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a3Z:function a3Z(d,e,f,g,h,i){var _=this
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
H1:function H1(d,e,f,g,h,i,j){var _=this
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
Uq:function Uq(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.f=e
_.r=f
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k},
b0d:function b0d(d){this.a=d},
a41:function a41(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.f=e
_.r=f
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k},
b0g:function b0g(d){this.a=d},
rd:function rd(d,e,f){this.a=d
this.b=e
this.$ti=f},
lC:function lC(d,e){this.a=d
this.b=!1
this.$ti=e},
a40(d){var w=null,v="VALIDATION_FAILED"
if(d==null)throw C.y(A.cG("Missing required version field: A2UI payloads must declare a 'version' field; this SDK supports only "+A.dYI()+".",w,v,B.aE,w,w,w))
if(typeof d!="string")throw C.y(A.cG("A2UI payloads must have a string 'version' field (got "+J.b8(d).n(0)+").",w,v,B.aE,w,w,w))
return A.ekU(d)},
ekU(d){var w=null,v=A.dOx(d)
if(v!=null)return v
throw C.y(A.cG("Unsupported A2UI protocol version (Unsupported protocol version '"+d+"'); this SDK supports only "+A.dYI()+".",w,"VALIDATION_FAILED",B.aE,w,w,w))},
dOx(d){var w,v
for(w=0;w<3;++w){v=B.P_[w]
if(v.c===d)return v}return null},
b0f(d){var w,v,u,t,s,r,q,p,o=null,n=A.eQw(d)
if(n==null)return o
w=n.a
v=o
u=o
t=n.b
s=n.c
u=s
v=t
r=w
for(q=0;q<3;++q){p=B.P_[q]
if(p.d===r&&p.e===v&&p.f===u)return p}return o},
dYI(){return new C.aa(B.P_,new A.b0e(),x.hV).a3(0,", ")},
jZ:function jZ(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
b0e:function b0e(){},
en1(d,e,f){var w,v,u,t,s=x.z
s=C.H(s,s)
for(w=new C.bt(d,C.N(d).i("bt<1,2>")).gS(0);w.t();){v=w.d
u=v.a
t=v.b
s.m(0,u,new A.aAK(t,f,e).c0F())}return new A.b7t(C.k_(s,x.N,x.pk))},
etV(d,e,f){return new A.aAK(d,f,e)},
q9(d,e){var w,v,u,t,s,r
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v){u=d[v]
t=J.P(u)
s=t.h(u,"commonTypesRef")
if(s==null)s=t.h(u,"$ref")
if(typeof s=="string"&&D.b.cK(s,e))return!0
r=t.h(u,"description")
if(typeof r=="string"&&D.b.O(r,"REF:"))if(D.b.cK(D.c.gN(D.b.az(r,4).split("|")),e))return!0}return!1},
eDI(d){var w,v,u=D.b.cb(d,"#")
if(u<=0)return null
w=D.b.Z(d,0,u)
v=D.b.az(d,u)
if(!D.b.cK(w,"common_types.json"))return null
if(v!=="#"&&!D.b.O(v,"#/"))return null
return v},
eFB(d){var w,v=J.w(d,"properties")
if(x.f.b(v)){w=J.P(v)
w=w.h(v,"condition")!=null&&w.h(v,"message")!=null}else w=!1
return w},
eFC(d){var w,v=J.w(d,"properties")
if(x.f.b(v)){w=J.P(v)
w=w.h(v,"componentId")!=null&&w.h(v,"path")!=null}else w=!1
return w},
dyZ(d,e){var w,v,u,t,s,r,q,p,o,n,m=null
if(e==="#")return d
if(!D.b.O(e,"#/"))return m
for(w=D.b.az(e,2).split("/"),v=w.length,u=x.j,t=x.f,s=d,r=0;r<v;++r){q=w[r]
p=C.a6(q,"~1","/")
o=C.a6(p,"~0","~")
if(t.b(s)){p=J.d3(s)
if(!p.V(s,o))return m
s=p.h(s,o)}else if(u.b(s)){n=C.b7(o,m)
if(n==null||n<0||n>=J.aq(s)||D.m.n(n)!==o)return m
s=J.w(s,n)}else return m}return s},
uD:function uD(){},
wp:function wp(){},
w_:function w_(d){this.a=d},
DU:function DU(d,e){this.a=d
this.b=e},
b7t:function b7t(d){this.a=d},
aAK:function aAK(d,e,f){this.a=d
this.b=e
this.c=f},
byq:function byq(d,e,f){this.a=d
this.b=e
this.c=f},
hw(d,e){return new A.ab0(d,e)},
dTO(d){var w,v=Math.max(0,d.a),u=Math.min(1114111,d.b)
if(v>u)return B.mr
if(u<55296||v>57343)return C.a([new A.fJ(v,u)],x.I)
w=C.a([],x.I)
if(v<55296)w.push(new A.fJ(v,55295))
if(u>57343)w.push(new A.fJ(57344,u))
return w},
a3_(d){var w,v,u,t,s,r,q=x.I,p=C.a([],q)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v)D.c.v(p,A.dTO(d[v]))
if(p.length===0)return B.mr
D.c.b9(p,new A.dBk())
u=C.a([D.c.gN(p)],q)
for(t=1;t<p.length;++t){s=p[t]
r=D.c.gal(u)
q=r.b
if(s.a<=q+1){w=s.b
if(w>q)u[u.length-1]=new A.fJ(r.a,w)}else u.push(s)}return u},
dye(d){var w,v,u,t,s,r,q=C.G(d,x.T)
q.push(B.aR7)
w=A.a3_(q)
v=C.a([],x.I)
for(q=w.length,u=0,t=0;t<w.length;w.length===q||(0,C.I)(w),++t){s=w[t]
r=s.a
if(r>u)D.c.v(v,A.dTO(new A.fJ(u,r-1)))
u=s.b+1
if(u>1114111)break}if(u<=1114111)D.c.v(v,A.dTO(new A.fJ(u,1114111)))
return v},
dCu(d,e){var w
if(J.bF(d))return e
if(J.bF(e))return d
w=C.G(d,x.T)
D.c.v(w,e)
return A.a3_(w)},
e9X(d,e){var w,v,u,t=J.P(d),s=J.P(e),r=0,q=0
for(;;){if(!(r<t.gD(d)&&q<s.gD(e)))break
w=t.h(d,r)
v=s.h(e,q)
u=v.b
if(w.a<=u&&v.a<=w.b)return!0
if(w.b<u)++r
else ++q}return!1},
e9f(d){var w=d.charCodeAt(0),v=!0
if(!(w>=48&&w<=57))if(!(w>=65&&w<=70))v=w>=97&&w<=102
return v},
eFz(d){var w=d.charCodeAt(0)
return w>=48&&w<=57},
ezz(d){var w,v,u=C.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v)u.push(C.f4(d[v]))
return new A.cpQ(u)},
b_4(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.xx||d instanceof A.qg||d instanceof A.w3){w=!0
break A}if(d instanceof A.qk){w=!1
break A}v=d instanceof A.ud
u=m
if(v){u=d.b
w=u
w=w instanceof A.j5}else w=!1
if(w){w=A.b_4(v?u:d.b)
break A}t=d instanceof A.xr
s=m
if(t){s=d.a
w=s
w=x.j.b(w)}else w=!1
if(w){w=D.c.cG(t?s:d.a,A.edA())
break A}r=d instanceof A.vn
q=m
if(r){q=d.a
w=q
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(r?q:d.a,A.edA())
break A}p=m
w=!1
if(d instanceof A.uE){o=d.b
if(v)w=u
else{u=d.a
w=u
v=!0}w=w instanceof A.j5
p=o}if(w){n=v?u:d.a
w=p===0||A.b_4(n)
break A}w=m}return w},
aZW(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
A:{if(d instanceof A.xx||d instanceof A.qg||d instanceof A.w3){w=B.mr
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
w=w instanceof A.j5}else w=!1
if(w){w=A.aZW(s?r:d.b)
break A}q=d instanceof A.vn
p=i
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){o=q?p:d.a
w=D.c.cg(o,B.mr,new A.dHy())
break A}w=!1
if(d instanceof A.uE){n=d.c
if(s)w=r
else{r=d.a
w=r
s=!0}w=w instanceof A.j5
m=n}else m=i
if(w){l=s?r:d.a
w=m===0?B.mr:A.aZW(l)
break A}k=d instanceof A.xr
j=i
if(k){j=d.a
w=j
w=x.j.b(w)}else w=!1
if(w){w=A.eDT(k?j:d.a)
break A}w=i}return w},
eDT(d){var w,v,u,t
for(w=d.length,v=B.mr,u=0;u<w;++u){t=d[u]
v=A.dCu(v,A.aZW(t))
if(!A.b_4(t))break}return v},
aqq(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
A:{if(d instanceof A.xx||d instanceof A.qg||d instanceof A.w3){w=B.mr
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
w=w instanceof A.j5}else w=!1
if(w){w=A.aqq(s?r:d.b)
break A}q=d instanceof A.xr
p=h
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){o=q?p:d.a
w=D.c.cg(o,B.mr,new A.dG3())
break A}n=d instanceof A.vn
m=h
if(n){m=d.a
w=m
w=x.j.b(w)}else w=!1
if(w){l=n?m:d.a
w=D.c.cg(l,B.mr,new A.dG4())
break A}w=!1
if(d instanceof A.uE){k=d.c
if(s)w=r
else{r=d.a
w=r
s=!0}w=w instanceof A.j5
j=k}else j=h
if(w){i=s?r:d.a
w=j===0?B.mr:A.aqq(i)
break A}w=h}return w},
dzX(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.xx||d instanceof A.qk||d instanceof A.qg){w=!1
break A}v=d instanceof A.ud
u=m
if(v){t=d.b
u=t}else t=m
if(!v){v=d instanceof A.w3
if(v){t=d.b
w=t
w=w instanceof A.j5
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dzX(u)
break A}s=d instanceof A.xr
r=m
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(s?r:d.a,A.edz())
break A}q=d instanceof A.vn
p=m
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(q?p:d.a,A.edz())
break A}w=!1
if(d instanceof A.uE){o=d.c
if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.j5
n=o}else n=m
if(w){u=v?t:d.a
w=n==null||A.dzX(u)
break A}w=m}return w},
dzU(d){var w,v,u,t,s,r,q,p,o=null
A:{if(d instanceof A.xx||d instanceof A.qk||d instanceof A.qg){w=!1
break A}v=d instanceof A.ud
u=o
if(v){t=d.b
u=t}else t=o
if(!v){v=d instanceof A.w3
if(v){t=d.b
w=t
w=w instanceof A.j5
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dzU(u)
break A}s=d instanceof A.xr
r=o
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(s?r:d.a,A.edx())
break A}q=d instanceof A.vn
p=o
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(q?p:d.a,A.edx())
break A}if(d instanceof A.uE){if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.j5}else w=!1
if(w){u=v?t:d.a
w=d.c
w=(w==null||w>1)&&A.dzX(u)||A.dzU(u)
break A}w=o}return w},
dCv(d){var w
for(w=d;w instanceof A.ud;)w=w.b
return w},
eD8(d){var w,v,u,t,s,r=C.a([],x.dX)
for(w=d.length,v=0;v<w;++v)r.push(A.aZW(A.dCv(d[v])))
for(u=0;u<r.length;u=t)for(t=u+1,s=t;s<r.length;++s)if(A.e9X(r[u],r[s]))return!0
return!1},
dzV(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.xx||d instanceof A.qk||d instanceof A.qg){w=!1
break A}v=d instanceof A.ud
u=m
if(v){t=d.b
u=t}else t=m
if(!v){v=d instanceof A.w3
if(v){t=d.b
w=t
w=w instanceof A.j5
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dzV(u)
break A}s=d instanceof A.xr
r=m
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(s?r:d.a,A.edy())
break A}q=d instanceof A.vn
p=m
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(q?p:d.a,A.edy())
break A}w={}
o=w.a=w.b=null
n=!1
if(d instanceof A.uE){w.b=d.c
if(v)n=t
else{t=d.a
n=t
v=!0}n=n instanceof A.j5}if(n){w.a=v?t:d.a
w=new A.dzW(w).$0()
break A}w=o}return w},
eDU(d){var w,v,u,t,s,r
for(w=d.length,v=0;v<w;++v){u=A.dCv(d[v])
if(!(u instanceof A.uE)||u.c!=null)continue
t=A.aqq(u.a)
for(s=v+1;s<w;++s){r=A.dCv(d[s])
if(r instanceof A.uE&&r.c==null)if(A.e9X(t,A.aqq(r.a)))return!0
if(!A.b_4(d[s]))break}}return!1},
dTX(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.xx||d instanceof A.qk||d instanceof A.qg){w=!1
break A}v=d instanceof A.ud
u=m
if(v){t=d.b
u=t}else t=m
w=!0
if(!v){v=d instanceof A.w3
if(v){t=d.b
s=t
s=s instanceof A.j5
if(s)u=t}else s=!1
if(!s)if(d instanceof A.uE){if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.j5
if(w)u=v?t:d.a}else w=!1}if(w){w=A.dTX(u)
break A}r=d instanceof A.vn
q=m
if(r){q=d.a
w=q
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(r?q:d.a,A.edw())
break A}p=d instanceof A.xr
o=m
if(p){o=d.a
w=o
w=x.j.b(w)}else w=!1
if(w){n=p?o:d.a
w=A.eDU(n)||D.c.aO(n,A.edw())
break A}w=m}return w},
eKy(d,e){if(new C.t1(d).gD(0)>256)return B.arH
if(A.dzU(e))return B.dG6
if(A.dzV(e))return B.dG3
if(A.dTX(e))return B.dG5
return null},
eIO(d){var w,v,u,t,s,r,q
if(new C.t1(d).gD(0)>256)return new A.YD(!1,B.arH,"Pattern length ("+new C.t1(d).gD(0)+" code points) exceeds maximum of 256")
w=null
try{u=C.G(new C.t1(d),x.mO.i("J.E"))
t=A.ezz(u)
s=t.a2e()
if(t.b<t.a.length)C.aF(A.hw("Unexpected token '"+C.n(t.cm())+"'",t.b))
w=s}catch(r){u=C.a1(r)
if(u instanceof A.ab0){v=u
return new A.YD(!1,B.dG4,v.a)}else throw r}q=A.eKy(d,w)
if(q!=null)return new A.YD(!1,q,null)
return new A.YD(!0,null,null)},
eKH(d){var w,v,u,t,s,r,q,p=null,o="EXPRESSION_ERROR",n=$.ei7(),m=n.H(0,d)
if(m!=null){n.m(0,d,m)
return m}u=A.eIO(d)
if(!u.a){t=u.c.c
n=u.d
s=n==null
r=!s?": "+n:""
if(s)n=t
throw C.y(A.iY("Invalid or unsafe regex pattern ["+t+"]"+r,p,o,n,"regex",p,p))}w=null
try{w=C.S(d,!0,!1,!1,!0)}catch(q){n=C.a1(q)
if(x.lW.b(n)){v=n
throw C.y(A.iY("Invalid or unsafe regex pattern [UNSUPPORTED_SYNTAX]: "+J.Ul(v),p,o,J.Ul(v),"regex",p,p))}else throw q}if(n.a>=256)n.H(0,new C.bs(n,C.N(n).i("bs<1>")).gN(0))
n.m(0,d,w)
return w},
fJ:function fJ(d,e){this.a=d
this.b=e},
Uy:function Uy(d,e){this.a=d
this.b=e},
j5:function j5(){},
xx:function xx(){},
qk:function qk(d){this.a=d},
ud:function ud(d){this.b=d},
w3:function w3(d){this.b=d},
qg:function qg(){},
xr:function xr(d){this.a=d},
vn:function vn(d){this.a=d},
uE:function uE(d,e,f){this.a=d
this.b=e
this.c=f},
PV:function PV(d,e,f){this.c=d
this.a=e
this.b=f},
YD:function YD(d,e,f){this.a=d
this.c=e
this.d=f},
ab0:function ab0(d,e){this.a=d
this.b=e},
dBk:function dBk(){},
cpQ:function cpQ(d){this.a=d
this.b=0},
dHy:function dHy(){},
dG3:function dG3(){},
dG4:function dG4(){},
dzW:function dzW(d){this.a=d},
dUh(d){var w=D.b.cI(D.b.q(d),C.S("^[vV]",!0,!1,!1,!1),""),v=D.b.cb(w,C.S("[-+]",!0,!1,!1,!1)),u=v===-1?w.length:v,t=D.b.Z(w,0,u)
return C.a6(t,"_",".")+D.b.az(w,u)},
a31(d){var w,v,u,t,s,r=null,q=$.ejp().br(A.dUh(d))
if(q==null)return r
w=q.b
v=w[1]
v.toString
v=C.eX(v,r,r)
u=w[2]
u.toString
u=C.eX(u,r,r)
t=w[3]
if(t==null)t=0
else{t=t
t.toString
t=C.eX(t,r,r)}s=w[4]
s=s==null?r:C.a(s.split("."),x.s)
if(s==null)s=D.t
w=w[5]
w=w==null?r:C.a(w.split("."),x.s)
return new A.cAD(v,u,t,s,w==null?D.t:w)},
e8b(d){var w,v,u,t,s=A.a31(d)
if(s==null)return null
w=s.c
if(w===0&&s.d.length===0&&s.e.length===0)return""+s.a+"."+s.b
v=s.d
u=v.length===0?"":"-"+D.c.a3(v,".")
v=s.e
t=v.length===0?"":"+"+D.c.a3(v,".")
return""+s.a+"."+s.b+"."+w+u+t},
GI(d,e){var w,v,u,t,s,r
if(e.length===0)return!1
if(d==null){w=A.a31(e)
return w!=null&&w.a<1}if(d.length===0)return!1
v=A.e8b(d)
u=A.e8b(e)
if(v!=null&&u!=null){if(v===u)return!0
t=B.cTP.h(0,u)
t=t==null?null:t.k(0,v)
if(t===!0)return!0
t=A.a31(d)
t.toString
s=A.a31(e)
s.toString
t=t.a
return t>=1&&t===s.a}r=A.dUh(d)
return r.length!==0&&r===A.dUh(e)},
dVd(d,e){var w,v,u=A.a31(d),t=A.a31(e)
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
return A.eDJ(u.d,t.d)},
eQw(d){var w=A.a31(d)
if(w==null)return null
return new C.aG(w.a,w.b,w.c)},
eDJ(d,e){var w,v,u,t=d.length,s=t===0
if(s||e.length===0){s=s?1:0
return s-(e.length===0?1:0)}w=e.length
t=t<w?t:w
for(v=0;v<t;++v){u=A.eDK(d[v],e[v])
if(u!==0)return u}return d.length-e.length},
eDK(d,e){var w,v=$.ejc().b,u=v.test(d),t=v.test(e)
if(u&&t){v=d.length
w=e.length
if(v!==w)return v-w
return D.b.ab(d,e)}if(u)return-1
if(t)return 1
return D.b.ab(d,e)},
cAD:function cAD(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aFb:function aFb(){},
aFc:function aFc(){},
eyf(d){var w,v,u,t,s=C.H(x.e,x.op)
for(w=0;w<2;++w){v=d[w]
for(u=v.gar_(),u=u.gS(u);u.t();){t=u.gC(u)
if(s.V(0,t))throw C.y(C.he(v,"adapters","More than one adapter serves "+t.c+"."))
s.m(0,t,v)}}return s},
RG:function RG(){},
bTf:function bTf(d){this.a=d},
bTg:function bTg(){},
xK:function xK(){},
VN:function VN(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
a_I:function a_I(d,e,f){this.b=d
this.c=e
this.a=f},
a_J:function a_J(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
VY:function VY(d,e){this.b=d
this.a=e},
V7:function V7(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a49:function a49(d,e){this.b=d
this.a=e},
e1L(d,e,f,g,h,i,j,k){var w=x.N,v=C.G(e,k.i("i4<0,j1>")),u=A.eyf(B.cka),t=x.it,s=C.a([],k.i("q<rd<ta<0>>>")),r=C.a([],x.eE),q=C.a([],x.ow),p=C.a([],x.ec)
return new A.ayk(new A.aE_(C.H(w,k.i("ta<0>")),C.H(w,t),C.H(w,t),new A.lC(s,k.i("lC<ta<0>>")),new A.lC(r,x.cj),new A.lC(q,x.aK),new A.lC(p,x.bo),k.i("aE_<0>")),v,f,new A.bTf(u),j,C.H(x.gA,k.i("XV<0,j1>")),C.H(w,x.au),C.H(w,x.co),h,!1,k.i("ayk<0>"))},
ers(d,e,f,g){var w,v,u,t,s,r,q,p=C.a([],g.i("q<i4<0,j1>>"))
for(w=d.length,v=x.h,u=0;u<w;++u){t=d[u]
s=t.y
r=J.bB(s.gev(s),A.eQ0(),v).bo(0)
s=t.x
q=t.z
p.push(A.emc(J.kb(s.gev(s)),t.r,t.bm7(s.gev(s),r,q),t.e,r,t.a,t.w,t.ay,t.ax,t.f,t.b,t.c,q,t.d,t.$ti.c,v))}p=A.e1L(null,p,e,null,null,!1,f,g)
p.cx=!0
return p},
e1M(d,e,f){var w,v,u,t,s=A.boH(e,"surfaceId"),r=A.boH(e,"functionCallId")
if(!(d instanceof A.lY))return d.jS(r,s)
w=null
v=null
if(d.r.length===0){u=A.erw(d,e,f,s)
if(u!=null){w=C.a([u.a],x.w)
v=u.b}}t=d.f
return d.pV(w,r,t==null?v:t,s)},
erw(d,e,f,g){var w,v,u,t,s,r,q,p,o="invalid_value",n="missing_field",m=d.f,l=x.f.b(e)
if(l&&m!=null&&D.b.O(m,"/")&&!D.b.k(D.b.az(m,1),"/")){w=D.b.az(m,1)
w=C.a6(w,"~1","/")
v=C.a6(w,"~0","~")
if(J.eH(e,v))return new C.Y(new A.l6("messages."+f+"."+v,o,d.a,g),m)}if(l&&D.b.k(d.a,"version")){l=J.eH(e,"version")?o:n
return new C.Y(new A.l6("messages."+f+".version",l,d.a,g),"/version")}l=d.a
u=$.egj().br(l)
if(u!=null){w=u.b
t=w[2]
t.toString
w=w[1]
return new C.Y(new A.l6("messages."+f+"."+C.n(w)+"."+t,n,l,g),"/"+C.a6(t,".","/"))}s=$.egi().br(l)
if(s!=null){r=s.b[1]
q=C.a(r.split("."),x.s)
p=q.length>1?"/"+C.c3(q,1,null,x.N).a3(0,"/"):"/"+r
return new C.Y(new A.l6("messages."+f+"."+r,"type_mismatch",l,g),p)}return null},
boH(d,e){var w,v,u,t=x.f
if(!t.b(d))return null
for(w=J.aj(J.hm(d));w.t();){v=w.gC(w)
if(t.b(v)){u=J.w(v,e)
if(typeof u=="string"&&u.length!==0)return u}}return null},
e1O(d){var w,v=null
A:{if(d instanceof A.a4a){w=d.a
break A}if(x.j.b(d)){w=d
break A}w=C.aF(A.cG("Invalid JSON: Payload must be an envelope, a list of envelopes, or a {messages: [...]} wrapper; got "+J.b8(d).n(0)+".",v,"VALIDATION_FAILED",B.aE,v,v,v))}return w},
e1P(d,e,f){var w,v,u,t=A.eru(d),s="/components/"+e,r=d.r,q=r.length
if(q!==0){w=C.a([],x.w)
for(v=0;v<q;++v)w.push(r[v].ab0(f))
u=w}else{r=t.length===0?s:t
u=C.a([new A.l6(r,"invalid_value",d.a,f)],x.w)}return d.arh(u,s+t,f)},
eru(d){var w,v,u,t,s,r=C.au(x.N)
for(w=d.r,v=w.length,u=0;u<v;++u){t=w[u].a
if(t!=="/"&&D.b.O(t,"/"))r.E(0,t)}if(r.a===1)return r.gd3(0)
s=d.f
if(s!=null&&s!=="/"&&D.b.O(s,"/"))return s
return""},
erv(d,e,f){var w,v="metadata",u="@metadata",t=!e.k(0,v)
if(t){w=J.d3(d)
w=w.V(d,u)&&w.V(d,v)}else w=!1
if(w)throw C.y(A.cG("Component '"+f+"' cannot specify both '@metadata' and legacy 'metadata'.",null,"VALIDATION_FAILED",B.aE,null,"/@metadata",null))
w=J.d3(d)
if(w.V(d,u))return new C.Y(u,w.h(d,u))
if(t&&w.V(d,v))return new C.Y(v,w.h(d,v))
return D.aro},
erx(d,e,f,g,h,i){var w,v,u,t,s,r,q="@accessibility",p="accessibility",o="@checks",n="checks",m="catalogId",l="metadata",k=J.d3(d)
if(k.V(d,q))w=k.h(d,q)
else w=!e.k(0,p)?k.h(d,p):null
if(k.V(d,o))v=k.h(d,o)
else v=!e.k(0,n)&&h?k.h(d,n):null
u=x.N
t=C.dT(["@catalogId","@metadata","@accessibility","@checks"],u)
if(!e.k(0,m))t.E(0,m)
if(!e.k(0,l))t.E(0,l)
if(!e.k(0,p))t.E(0,p)
if(!e.k(0,n)&&h)t.E(0,n)
u=C.H(u,x.X)
for(k=k.gbV(d),k=k.gS(k);k.t();){s=k.gC(k)
r=s.a
if(!t.k(0,r))u.m(0,r,s.b)}u.m(0,"component",i)
if(f!=null)u.m(0,"@catalogId",f)
if(g!=null)u.m(0,"@metadata",g)
if(w!=null)u.m(0,q,w)
if(v!=null)u.m(0,o,v)
return u},
ert(d,e,f){var w,v="The data binding ",u=null,t="VALIDATION_FAILED",s=J.P(d)
if(typeof s.h(d,"@path")!="string")throw C.y(A.cG(v+e+" has a non-string '@path'.",u,t,B.aE,u,f+"/@path",u))
for(s=J.aj(s.gbW(d));s.t();){w=s.gC(s)
if(J.A(w,"@path"))continue
s=C.n(w)
throw C.y(A.cG(v+e+" has a field '"+s+"', and a data binding holds only '@path'.",u,t,B.aE,u,f+"/"+C.n(typeof w=="string"?A.e1N(w):w),u))}},
e1N(d){var w=C.a6(d,"~","~0")
return C.a6(w,"/","~1")},
ery(d,e,f,g,h){var w,v,u=null,t="VALIDATION_FAILED"
if(d!=="@index")throw C.y(A.cG(g+y.u,u,t,B.aE,u,h,u))
if(J.eH(f,"catalogId"))throw C.y(A.cG(g+y.N,u,t,B.aE,u,h+"/catalogId",u))
for(w=J.aj(e.gbW(e));w.t();){v=w.gC(w)
if(v!=="offset"){w=A.e1N(v)
throw C.y(A.cG(g+" has unknown argument '"+v+"'; '@index' takes only 'offset'.",u,t,B.aE,u,h+"/args/"+w,u))}}},
ezb(d){return new A.a12(d.a,d.b,d.c,d.d,d.e,d.f,d.r)},
ayk:function ayk(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
boV:function boV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
boS:function boS(d){this.a=d},
boU:function boU(d,e,f){this.a=d
this.b=e
this.c=f},
boT:function boT(d,e,f){this.a=d
this.b=e
this.c=f},
boI:function boI(d){this.a=d},
boG:function boG(){},
boO:function boO(){},
boR:function boR(){},
boz:function boz(d,e){this.a=d
this.b=e},
boB:function boB(d,e){this.a=d
this.b=e},
boC:function boC(d,e,f){this.a=d
this.b=e
this.c=f},
boA:function boA(d){this.a=d},
boK:function boK(d){this.a=d},
boL:function boL(d){this.a=d},
boJ:function boJ(d){this.a=d},
boF:function boF(d){this.a=d},
boE:function boE(d){this.a=d},
boP:function boP(d){this.a=d},
bow:function bow(d,e){this.a=d
this.b=e},
box:function box(d,e){this.a=d
this.b=e},
boy:function boy(d){this.a=d},
bov:function bov(d,e,f){this.a=d
this.b=e
this.c=f},
bou:function bou(d,e,f){this.a=d
this.b=e
this.c=f},
boM:function boM(){},
boN:function boN(d,e){this.a=d
this.b=e},
boQ:function boQ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
boD:function boD(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
a12:function a12(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
emU(d){return new A.b7n(d)},
e_2(d,e){var w,v,u=null,t=e.c,s=e.b
if(t instanceof A.pa){w=t.e
v=w==null?d.a:u
v=A.CO(s,e.r,w,e.a,u,v)
s=v}else s=A.CO(s,e.r,u,e.a,u,d.a)
return s},
b7m:function b7m(d,e,f){this.a=d
this.b=e
this.c=f},
b7n:function b7n(d){this.a=d},
e1Y(d,e,f,g,h,i,j,k,l){var w=C.a([],x.lL),v=C.a([],x.u),u=A.r_(h,null,x.G),t=k==null?A.r_(null,null,x.b):k
return new A.j2(d,e,f,g,i,j,u,t,new A.c05(w),v,l.i("j2<0>"))},
dMo(d,e){if(d==null?e==null:d===e)return!0
if(typeof d=="string"&&typeof e=="string")return!1
if(typeof d=="number"&&typeof e=="number")return!1
if(C.hA(d)&&C.hA(e))return!1
if(d instanceof A.lI&&e instanceof A.lI)return d.u(0,e)
if(d instanceof A.nK&&e instanceof A.nK)return d.u(0,e)
return!1},
dBW(d){var w,v,u
if(d instanceof A.j2)return d.aE()
if(d instanceof A.nK)return d.aE()
if(d instanceof A.lI)return A.dBW(d.a)
if(x.gY.b(d))return"<Action>"
if(x.j.b(d)){w=J.bB(d,A.eKJ(),x.X)
w=C.G(w,w.$ti.i("at.E"))
return w}if(x.f.b(d)){w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,C.be(u.a),A.dBW(u.b))}return w}return d},
eHG(d,e){var w,v,u,t,s
if(d===e)return!0
w=J.P(d)
v=e.a
u=J.P(v)
if(w.gD(d)!==u.gD(v))return!1
for(w=w.gbV(d),w=w.gS(w);w.t();){t=w.gC(w)
s=t.a
if(!u.V(v,s)||!A.dMo(t.b,u.h(v,s)))return!1}return!0},
XE:function XE(d,e,f){this.c=d
this.a=e
this.b=f},
j2:function j2(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
c05:function c05(d){this.a=d},
e_g(d,e,f,g,h,i,j){var w=null,v=x.N
return new A.la(d,e,g,i,w,C.au(v),w,new A.aeD(256,w,C.H(v,x.dI)),f,j,w,w,w,w,!1,!1,w)},
a6o(d,e,f,g,h,i,j,k,l,m,n,o,p,q,a0,a1,a2){var w,v,u,t,s,r=null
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
return new A.la(d,e,l,o,t,s==null?C.au(x.N):s,h,g,f,a1,q,k,u,v,n,m,w)},
rE(d){var w,v,u,t,s=null
if(x.P.b(d))return d
w=C.H(x.N,x.z)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
t=u.a
if(typeof t!="string")throw C.y(A.cG("Dynamic map keys must be Strings, got "+J.b8(t).n(0)+".",s,"VALIDATION_FAILED",B.aE,s,s,s))
w.m(0,t,u.b)}return w},
e_h(d,e){var w=d.d,v=w.lJ()
if(v!=null)v.r=w.x
w.w===$&&C.f()
if(d.e)return e?B.o7:null
if(d.f)return e?B.fn:null
w=d.c
v=w.lJ()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.f()
return w},
e_j(d,e,f){var w=d.b,v=w.lJ()
if(v!=null)v.r=w.x
w.w===$&&C.f()
if(d.c)return f?B.o7:null
if(d.d)return e?B.fn:null
w=d.a
v=w.lJ()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.f()
if(x.a.b(w))return w.gB(w)
return w},
dPt(d,e){var w,v,u,t,s
if(d==null?e==null:d===e)return!0
if(typeof d=="number"&&typeof e=="number"&&isNaN(d)&&isNaN(e))return!0
w=x.j
if(w.b(d)&&w.b(e)){w=J.P(d)
v=J.P(e)
if(w.gD(d)!==v.gD(e))return!1
for(u=0;u<w.gD(d);++u)if(!A.dPt(w.h(d,u),v.h(e,u)))return!1
return!0}w=x.f
if(w.b(d)&&w.b(e)){w=J.P(d)
v=J.P(e)
if(w.gD(d)!==v.gD(e))return!1
for(w=w.gbV(d),w=w.gS(w);w.t();){t=w.gC(w)
s=t.a
if(!v.V(e,s)||!A.dPt(t.b,v.h(e,s)))return!1}return!0}return J.A(d,e)},
dPu(d){var w,v,u,t,s,r
if(x.f.b(d)){w=J.d3(d)
v=x.N
u=J.bB(w.gbW(d),new A.b8I(),v).bo(0)
D.c.ew(u)
v=C.H(v,x.X)
for(t=u.length,s=0;s<u.length;u.length===t||(0,C.I)(u),++s){r=u[s]
v.m(0,r,A.dPu(w.h(d,r)))}return v}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.dPu(v.gC(v)))
return w}return d},
dPs(d,e,f){return D.S.bi(C.a5(["name",d,"catalogId",e,"args",A.dPu(f)],x.N,x.X),null)},
e_i(d,e){var w=null
if(A.dPv(e))return
throw C.y(A.iY("Arguments to '"+d+"' are not valid JSON, so the call cannot be sent to the agent.",w,"EXPRESSION_ERROR",w,d,w,w))},
dPv(d){var w
try{D.S.bi(d,null)
return!0}catch(w){if(C.a1(w) instanceof C.X_)return!1
else throw w}},
au2(d){var w,v
A:{if(x.j.b(d)){w=C.fH(J.bB(d,A.eLm(),x.z),x.X)
break A}if(x.G.b(d)){w=x.z
w=C.k_(J.ml(d,new A.b8M(),w,w),x.N,x.X)
break A}if(x.f.b(d)){w=x.z
v=x.X
v=C.k_(J.ml(d,new A.b8N(),w,w),v,v)
w=v
break A}w=d
break A}return w},
eDV(d){return A.zd(d,B.fn)},
zd(d,e){if(d===e)return!0
if(x.j.b(d))return J.je(d,new A.dyo(e))
if(x.f.b(d))return J.je(J.hm(d),new A.dyp(e))
return!1},
dCF(d){var w,v,u
if(d===B.fn||d===B.o7)return null
if(!A.zd(d,B.fn)&&!A.zd(d,B.o7))return d
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.dCF(v.gC(v)))
return w}if(x.G.b(d)){w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,A.dCF(u.b))}return w}if(x.f.b(d)){w=x.X
w=C.H(w,w)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,A.dCF(u.b))}return w}return d},
ez2(d,e){return new A.a0N(d,e)},
dWN(d){var w=d
for(;;){if(!(w instanceof A.Qo))break
w=w.a}return w},
dIW(d){var w=A.dWN(d)
return w instanceof A.mm&&w.r===B.QM},
eLg(d,e,f,g,h,i,j){var w,v=null,u=A.b0f(d.x),t=j==null?v:j.ch,s=d.gbVz(),r=$.dY8()
C.h5(d)
w=r.a.get(d)
if(w==null){w=d.b
w=w==null?v:w.a
w=new A.aeD(d.at,w,C.H(x.N,x.dI))
r.m(0,d,w)
r=w}else r=w
return A.a6o(d.z,new A.dGG(d),e,r,s,"\x00inherit",v,g,new A.dGH(d),t===!0,!1,h,i,j,v,u,v)},
eaZ(d,e,f){var w,v=null,u="EXPRESSION_ERROR"
if(!D.b.O(e,"@"))if(f.ch){w=A.iY("Function '"+e+y.Y,v,u,B.QM,e,v,v)
throw C.y(w)}if(d.f===!0&&!f.ay){w=f.ch?B.QM:v
throw C.y(A.iY("Function '"+e+"' requires user activation context to execute.",v,u,w,e,v,v))}},
Vj(d){return new A.b6f(d)},
dP6(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=null,m=d.y.h(0,e)
if(m==null)throw C.y(A.arm("Function not found: "+e,d.a,n,"CATALOG_ERROR",n,e,n))
A.eaZ(m,e,g)
s=A.dVa(m.c,f)
w=x.G.b(s)&&s!==f?C.bQ(s,x.N,x.z):f
r=A.dZD(d,m,w)
q=J.P(r)
if(q.gbz(r))throw C.y(A.iY("Validation failed for function '"+e+"' in catalog '"+d.a+"': "+q.dJ(r,new A.b6g(),x.N).a3(0,"; "),n,"EXPRESSION_ERROR",w,e,n,n))
p=g.ax
g.ax=!1
q=g.y
v=q!=null&&q.ab(0,B.bR)>=0&&!D.b.O(e,"@")?g.SF(d.a,A.Vj(d)):g
if(!p)return m.a6Z(w,v)
try{q=m.a6Z(w,v)
return q}catch(o){u=C.a1(o)
t=C.ak(o)
q=A.ez2(u,t)
throw C.y(q)}},
emh(d,e){var w,v,u=$.ejk()
C.h5(d)
w=u.a.get(d)
if(w==null){w=new C.qC(x.gq)
u.m(0,d,w)}u=J.P(w)
v=u.h(w,e)
if(v==null){v=A.emg(d,e)
u.m(w,e,v)
u=v}else u=v
return u},
eme(d,e){var w,v,u=$.ehR()
C.h5(d)
w=u.a.get(d)
if(w==null){w=new C.qC(x.gq)
u.m(0,d,w)}u=J.P(w)
v=u.h(w,e)
if(v==null){v=A.dM5(e.c,d.gaaW(),d.gJV(),null)
u.m(w,e,v)
u=v}else u=v
return u},
emg(d,e){var w,v=A.eme(d,e),u=$.dY7()
C.h5(e)
w=u.a.get(e)
if(w!=null&&w.gbz(w))v=A.emi(v,w)
u=d.f.ab(0,B.bR)
if(u<0)return v
return x.G.a(A.dP5(v))},
emi(d,e){var w,v,u,t,s,r,q,p,o="properties",n=J.w(d,o)
if(!x.G.b(n))return d
w=x.N
v=x.X
u=C.c9(d,w,v)
t=C.H(w,v)
for(s=J.dj(n),s=s.gS(s);s.t();){r=s.gC(s)
q=r.a
p=e.k(0,q)
r=r.b
t.m(0,q,p?C.a5(["anyOf",[r,B.QJ]],w,v):r)}u.m(0,o,t)
return u},
dZD(d,e,f){var w,v,u=C.H(x.N,x.X)
for(w=J.dj(f),w=w.gS(w);w.t();){v=w.gC(w)
u.m(0,v.a,A.dP4(v.b))}return A.emf(d,e,u)},
emf(d,e,f){var w,v,u,t,s,r,q,p,o,n="required",m=x.N,l=C.au(m)
for(w=C.N(f).i("bt<1,2>"),v=new C.bt(f,w).gS(0);v.t();){u=v.d
if(u.b==null)l.E(0,u.a)}t=A.emh(d,e)
if(l.a===0)return A.aBQ(t,f,!1)
s=J.w(t,n)
v=x.X
r=C.c9(t,m,v)
if(x.j.b(s)){q=[]
for(p=J.aj(s);p.t();){o=p.gC(p)
if(!l.k(0,o))q.push(o)}r.m(0,n,q)}m=C.H(m,v)
for(l=new C.bt(f,w).gS(0);l.t();){u=l.d
w=u.b
if(w!=null)m.m(0,u.a,w)}return A.aBQ(r,m,!1)},
dP4(d){var w,v,u
A:{if(d instanceof A.ib){w=d.aE()
break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.dP4(v.gC(v)))
break A}if(x.G.b(d)){w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,A.dP4(u.b))}break A}w=d
break A}return w},
dP5(d){var w,v,u,t,s,r,q
A:{w=!1
if(x.f.b(d)){v=J.P(d)
u=v.h(d,"type")
if(u==null)v=v.V(d,"type")
else v=!0
if(v)w="boolean"===u}if(w){w=C.a5(["anyOf",C.a([d,B.cUI],x.hd)],x.N,x.j7)
break A}if(x.G.b(d)){w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v),t=x.j;v.t();){s=v.gC(v)
r=s.a
if(r==="oneOf"){q=s.b
q=t.b(q)&&A.emd(q)}else q=!1
s=s.b
w.m(0,r,q?s:A.dP5(s))}break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.dP5(v.gC(v)))
break A}w=d
break A}return w},
emd(d){return J.je(d,new A.b6e())},
la:function la(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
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
b9d:function b9d(){},
b9e:function b9e(){},
b8J:function b8J(d,e){this.a=d
this.b=e},
b8K:function b8K(){},
b8L:function b8L(d,e){this.a=d
this.b=e},
b95:function b95(d,e,f){this.a=d
this.b=e
this.c=f},
b96:function b96(d){this.a=d},
b97:function b97(d){this.a=d},
b98:function b98(d){this.a=d},
b94:function b94(d){this.a=d},
b93:function b93(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
b91:function b91(d){this.a=d},
b92:function b92(d){this.a=d},
b9b:function b9b(d){this.a=d},
b9a:function b9a(d,e){this.a=d
this.b=e},
b9c:function b9c(d,e,f){this.a=d
this.b=e
this.c=f},
b99:function b99(d){this.a=d},
b8H:function b8H(d,e,f){this.a=d
this.b=e
this.c=f},
b8F:function b8F(d,e,f){this.a=d
this.b=e
this.c=f},
b8E:function b8E(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b8G:function b8G(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b8D:function b8D(d,e){this.a=d
this.b=e},
b8I:function b8I(){},
b8M:function b8M(){},
b8N:function b8N(){},
b9g:function b9g(d){this.a=d},
b8O:function b8O(){},
b8Q:function b8Q(d,e){this.a=d
this.b=e},
b90:function b90(d,e,f){this.a=d
this.b=e
this.c=f},
b8X:function b8X(d,e){this.a=d
this.b=e},
b8Y:function b8Y(d,e){this.a=d
this.b=e},
b8Z:function b8Z(d){this.a=d},
b9_:function b9_(d){this.a=d},
b8R:function b8R(d,e){this.a=d
this.b=e},
b8T:function b8T(d,e,f){this.a=d
this.b=e
this.c=f},
b8U:function b8U(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b8V:function b8V(){},
b8W:function b8W(d,e){this.a=d
this.b=e},
b8S:function b8S(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b9f:function b9f(d){this.a=d},
b8P:function b8P(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aNa:function aNa(d){this.a=d},
dyo:function dyo(d){this.a=d},
dyp:function dyp(d){this.a=d},
a0N:function a0N(d,e){this.a=d
this.b=e},
bUy:function bUy(d){this.a=d
this.b=!1},
ciI:function ciI(d,e){var _=this
_.a=d
_.b=e
_.c=!0
_.e=_.d=!1},
a01:function a01(d,e,f){var _=this
_.a=d
_.c=e
_.d=f
_.e=!0
_.r=_.f=!1},
aeD:function aeD(d,e,f){var _=this
_.a=d
_.b=!1
_.c=e
_.d=f},
dGG:function dGG(d){this.a=d},
dGH:function dGH(d){this.a=d},
aRX:function aRX(){},
b6f:function b6f(d){this.a=d},
b6g:function b6g(){},
b6e:function b6e(){},
eDG(d){var w,v,u
if(C.hA(d))return d?"true":"false"
if(typeof d=="number"){if(d===0)return"0"
w=D.l.n(d)
return D.b.cK(w,".0")?D.b.Z(w,0,w.length-2):w}if(typeof d=="number")return D.l.n(d)
if(x.f.b(d)||x.j.b(d))try{v=D.S.bi(d,null)
return v}catch(u){return d}return d},
epT(d,e){var w,v,u,t,s,r=null,q="checks",p="accessibility",o=d.b
if(d.a!==B.Bk||o==null)return d
w=x.N
v=x.o
u=new A.kn(B.Bk,C.a5(["label",new A.kn(B.lV,r,r,!1,!0),"description",new A.kn(B.lV,r,r,!1,!0),"hidden",new A.kn(B.lV,r,r,!0,!1)],w,v),r,!1,!1)
t=!0
if(!e){s=o.h(0,q)
if((s==null?r:s.a)!==B.tv){s=o.h(0,"@checks")
s=(s==null?r:s.a)===B.tv
t=s}}w=C.c9(o,w,v)
w.m(0,"@accessibility",u)
if(!o.V(0,p))w.m(0,p,u)
if(t)w.m(0,"@checks",new A.kn(B.tv,r,r,!1,!1))
if(t&&!o.V(0,q))w.m(0,q,new A.kn(B.tv,r,r,!1,!1))
return new A.kn(B.Bk,w,r,!1,!1)},
dC0(d){if(x.j.b(d))return C.fH(J.bB(d,A.eMO(),x.z),x.X)
if(x.G.b(d))return new C.ma(J.ml(d,new A.dC1(),x.N,x.X),x.bj)
if(x.f.b(d))return new C.ma(J.ml(d,new A.dC2(),x.z,x.X),x.cq)
return d},
eFN(d){var w=J.w(d,"type")
return typeof w=="string"&&w!=="boolean"&&w!=="null"},
eFW(d){var w=J.w(d,"type"),v=J.fF(w)
if(!v.u(w,"string"))v=x.j.b(w)&&v.k(w,"string")
else v=!0
return v},
eFO(d){var w=J.w(d,"type")
if(typeof w=="string")return w!=="string"&&w!=="null"
if(x.j.b(w))return J.je(w,new A.dA9())
return!1},
eFI(d){var w,v=J.w(d,"properties"),u=!1
if(x.f.b(v)){w=J.P(v)
if(w.gD(v)===1)u=w.V(v,"event")||w.V(v,"functionCall")}return u},
D_:function D_(d,e){this.a=d
this.b=e},
kn:function kn(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
nK:function nK(d,e,f){this.a=d
this.b=e
this.c=f},
awd:function awd(d,e,f,g){var _=this
_.a=d
_.b=e
_.e=_.d=_.c=$
_.f=f
_.r=null
_.x=_.w=!1
_.y=g},
bgw:function bgw(d){this.a=d},
bh_:function bh_(d,e,f){this.a=d
this.b=e
this.c=f},
bgO:function bgO(d,e,f){this.a=d
this.b=e
this.c=f},
bgz:function bgz(d,e,f){this.a=d
this.b=e
this.c=f},
bgA:function bgA(d,e){this.a=d
this.b=e},
bgI:function bgI(d){this.a=d},
bgB:function bgB(){},
bgJ:function bgJ(d,e){this.a=d
this.b=e},
bgC:function bgC(d,e,f){this.a=d
this.b=e
this.c=f},
bgD:function bgD(d){this.a=d},
bgx:function bgx(d){this.a=d},
bgy:function bgy(){},
bgL:function bgL(d,e,f){this.a=d
this.b=e
this.c=f},
bgN:function bgN(d,e,f){this.a=d
this.b=e
this.c=f},
bgM:function bgM(d,e){this.a=d
this.b=e},
bgE:function bgE(){},
bgK:function bgK(d,e){this.a=d
this.b=e},
bgF:function bgF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bgG:function bgG(d){this.a=d},
bgH:function bgH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bgQ:function bgQ(d){this.a=d},
bgR:function bgR(d,e){this.a=d
this.b=e},
bgS:function bgS(d,e){this.a=d
this.b=e},
bgT:function bgT(d,e){this.a=d
this.b=e},
bgU:function bgU(d,e){this.a=d
this.b=e},
bgV:function bgV(d,e){this.a=d
this.b=e},
bgP:function bgP(){},
bgW:function bgW(d,e){this.a=d
this.b=e},
bgX:function bgX(d,e){this.a=d
this.b=e},
bgY:function bgY(d,e){this.a=d
this.b=e},
bgZ:function bgZ(){},
bgv:function bgv(d,e,f){this.a=d
this.b=e
this.c=f},
bgu:function bgu(d,e,f){this.a=d
this.b=e
this.c=f},
dC1:function dC1(){},
dC2:function dC2(){},
dA9:function dA9(){},
es2(d,e){var w=null,v=A.r_(w,w,e.i("mZ<0>?")),u=e.i("j2<0>"),t=x.N,s=e.i("cj<j2<0>>")
v=new A.a9J(d,1e4,v,C.H(u,e.i("aiK<0>")),C.H(x.U,u),C.H(t,s),C.au(u),C.H(t,s),C.au(u),C.H(x.ot,x.C),C.au(t),C.au(t),e.i("a9J<0>"))
v.b7o(d,w,w,e)
return v},
dTM(d){return C.fX(d,C.S("[~#\\[\\]>@]",!0,!1,!1,!1),new A.dyM(),null)},
e99(d,e,f){var w,v=C.S("/+$",!0,!1,!1,!1),u=C.a6(e,v,"")
if(u.length===0)u="/"
w=e==="/"?A.dTM(d):A.dTM(d)+"-["+A.dTM(u)+"]"
return f>1?w+"#"+f:w},
dUz(d,e){var w,v,u,t,s,r,q,p,o,n
if(A.dMo(d,e))return d
w=x.j
if(w.b(e)){v={}
u=w.b(d)?d:null
v.a=u!=null&&J.aq(u)===J.aq(e)
t=C.a8V(J.aq(e),new A.dC5(v,u,e),!0,x.X)
return v.a?d:new I.lM(t,x.fk)}w=x.f
if(w.b(e)){u=w.b(d)?d:null
w=u==null
v=!w
s=v&&J.aq(u)===J.aq(e)
t=C.H(x.N,x.X)
for(r=J.dj(e),r=r.gS(r);r.t();){q=r.gC(r)
p=C.be(q.a)
o=w?null:J.w(u,p)
n=A.dUz(o,q.b)
t.m(0,p,n)
if(!v||!J.eH(u,p)||!A.dMo(n,o))s=!1}return s?d:new C.ma(t,x.bj)}return e},
aiK:function aiK(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a9J:function a9J(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
br6:function br6(d){this.a=d},
bqQ:function bqQ(d,e){this.a=d
this.b=e},
br7:function br7(d){this.a=d},
bqP:function bqP(d,e){this.a=d
this.b=e},
br8:function br8(d){this.a=d},
br4:function br4(){},
br5:function br5(d){this.a=d},
br9:function br9(d){this.a=d},
br2:function br2(d){this.a=d},
bqT:function bqT(d){this.a=d},
bqU:function bqU(d){this.a=d},
bqV:function bqV(d){this.a=d},
bqW:function bqW(d){this.a=d},
bqX:function bqX(d,e){this.a=d
this.b=e},
bqS:function bqS(d,e){this.a=d
this.b=e},
br3:function br3(d){this.a=d},
bqM:function bqM(d){this.a=d},
bqN:function bqN(d){this.a=d},
bqO:function bqO(d){this.a=d},
bqR:function bqR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
br_:function br_(d,e,f){this.a=d
this.b=e
this.c=f},
br1:function br1(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
br0:function br0(d,e){this.a=d
this.b=e},
bqZ:function bqZ(d){this.a=d},
bqY:function bqY(d,e){this.a=d
this.b=e},
dyM:function dyM(){},
dC5:function dC5(d,e,f){this.a=d
this.b=e
this.c=f},
dUK(d,e){var w,v,u,t,s
if(d==null?e==null:d===e)return!0
w=x.j
if(w.b(d)&&w.b(e)){w=J.P(d)
v=J.P(e)
if(w.gD(d)!==v.gD(e))return!1
for(u=0;u<w.gD(d);++u)if(!A.dUK(w.h(d,u),v.h(e,u)))return!1
return!0}w=x.f
if(w.b(d)&&w.b(e)){w=J.P(d)
v=J.P(e)
if(w.gD(d)!==v.gD(e))return!1
for(w=w.gbV(d),w=w.gS(w);w.t();){t=w.gC(w)
s=t.a
if(!v.V(e,s)||!A.dUK(t.b,v.h(e,s)))return!1}return!0}return J.A(d,e)},
dUL(d){var w
if(x.j.b(d))return C.e1(J.bB(d,A.eQC(),x.X))
if(x.f.b(d)){w=J.dj(d)
return C.e26(w.dJ(w,new A.dCy(),x.X))}return J.aK(d)},
lI:function lI(d){this.a=d},
a0_:function a0_(d,e){this.c=d
this.a=e},
dCy:function dCy(){},
bcT:function bcT(d){this.a=d},
bB1:function bB1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=0
_.r=!1},
bB5:function bB5(d){this.a=d},
bBa:function bBa(d,e){this.a=d
this.b=e},
bB7:function bB7(d){this.a=d},
bB6:function bB6(d){this.a=d},
bB8:function bB8(){},
bB9:function bB9(d){this.a=d},
bB2:function bB2(d){this.a=d},
bB3:function bB3(d,e){this.a=d
this.b=e},
bB4:function bB4(d){this.a=d},
eM0(d){var w
for(w=d.x,w=w.gbV(w),w=w.gS(w);w.t();)w.gC(w)
return C.H(x.N,x.dx)},
eQk(d){var w,v,u,t,s,r=C.a([],x.s)
for(w=C.fX(d,C.S("\\[(\\d+)\\]",!0,!1,!1,!1),new A.dLW(),null).split("."),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length!==0){s=C.a6(t,"~","~0")
r.push("/"+C.a6(s,"/","~1"))}}return D.c.hN(r)},
eKu(d,e,f,g,h,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i
if(f.a===0)return
w=x.N
v=C.H(w,w)
for(u=C.dQd(d,g,C.a0(d).c),u=new C.Wv(J.aj(u.a),u.b);u.t();){t=u.a
t=t.gC(t)
s=J.P(t)
r=s.h(t,"id")
q=s.h(t,"component")
p=typeof r=="string"
t=!1
if(p){t=typeof q=="string"
o=r
n=q}else{n=null
o=null}if(t)v.m(0,o,C.be(p?n:q))}w=C.H(w,w)
for(m=0;m<d.length;++m){l=J.w(d[m],"id")
if(typeof l=="string")w.m(0,l,"/components/"+m)}k=new A.dG6(e,f,v,h,w,a0)
for(j=0;j<d.length;++j)k.$2(d[j],"/components/"+j)
for(w=g.length,i=0;i<g.length;g.length===w||(0,C.I)(g),++i)k.$2(g[i],null)},
eKL(d,e,f,g,h,i){var w,v,u,t,s,r,q,p,o,n,m=null
if(J.bF(f))return!0
w=C.au(x.N)
for(v=d.length,u=0;t=d.length,u<t;d.length===v||(0,C.I)(d),++u){s=J.w(d[u],"id")
if(typeof s=="string")w.E(0,s)}for(u=0;u<d.length;d.length===t||(0,C.I)(d),++u)if(A.e8k(d[u],e,f,i,m,m,h,m)!=null)return!1
for(v=C.dc(w,w.r,w.$ti.c),t=v.$ti.c;v.t();){r=v.d
if(r==null)r=t.a(r)
q=i.$1(r)
if(q==null)continue
for(p=J.aj(g.$1(r));p.t();){o=p.gC(p)
if(w.k(0,o))continue
n=i.$1(o)
if(n==null)continue
if(A.e8K(o,n,r,q,f,m,m,m)!=null)return!1}}return!0},
dUH(d){return"["+J.bB(d,new A.dCs(),x.N).a3(0,", ")+"]"},
e8k(d,e,f,g,h,i,a0,a1){var w,v,u,t,s,r,q,p,o,n=null,m="UNALLOWED_PARENT",l=J.P(d),k=l.h(d,"id"),j=l.h(d,"component")
if(typeof k!="string"||typeof j!="string")return n
l=J.w(f,j)
w=l==null?n:l.b
if(k===a0&&w!=null&&!J.mk(w,"Surface")){v="Component '"+k+"' ("+j+") cannot be placed under parent 'Surface' (Surface). Allowed parents: "+A.dUH(w)+"."
l=C.a([],x.w)
if(i!=null)l.push(new A.l6(i,m,v,a1))
return new A.lY(i,C.fH(l,x.v),v,m,n,a1,n)}for(l=J.aj(A.eHj(d,e)),u=h==null,t=i==null;l.t();){s=l.gC(l)
r=s.a
q=g.$1(r)
if(q==null)continue
p=t?n:i+A.eQk(s.b)
o=A.e8K(k,j,r,q,f,u?n:h.$1(r),p,a1)
if(o instanceof A.lY)return o}return n},
e8K(d,e,f,g,h,i,j,k){var w,v,u,t=null,s="UNALLOWED_CHILD",r="UNALLOWED_PARENT",q=J.P(h),p=q.h(h,e),o=p==null?t:p.a
if(o!=null&&!J.mk(o,g)){w="Container '"+d+"' ("+e+") cannot contain child '"+f+"' ("+g+"). Allowed children: "+A.dUH(o)+"."
q=C.a([],x.w)
if(j!=null)q.push(new A.l6(j,s,w,k))
return new A.lY(j,C.fH(q,x.v),w,s,t,k,t)}q=q.h(h,g)
v=q==null?t:q.b
if(v!=null&&!J.mk(v,e)){u=i==null?j:i
w="Component '"+f+"' ("+g+") cannot be placed under parent '"+d+"' ("+e+"). Allowed parents: "+A.dUH(v)+"."
q=C.a([],x.w)
if(u!=null)q.push(new A.l6(u,r,w,k))
return new A.lY(u,C.fH(q,x.v),w,r,t,k,t)}return t},
eKw(d){var w,v,u,t=null,s=C.au(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v){u=J.w(d[v],"id")
if(typeof u!="string")continue
if(D.r.k(0,u)||!s.E(0,u))throw C.y(A.CN("Duplicate component ID: "+u,t,"INTEGRITY_ERROR",C.a([u],x.s),B.aE,t,t,t))}},
ebG(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(w=C.N(d),v=C.dc(d,d.r,w.c),u=v.$ti.c;v.t();){t=v.d
if(t==null)t=u.a(t)
for(s=J.aj(e.$1(t));s.t();){r=s.gC(s)
if(r.a===t)throw C.y(A.CN("Self-reference detected: Component '"+t+"' references itself in field '"+r.b+"'",k,"INTEGRITY_ERROR",C.a([t],x.s),B.aE,k,k,k))}}v=x.N
q=C.au(v)
p=new A.dGU(50,C.au(v),q,e,d)
o=C.G(d,w.c)
D.c.ew(o)
if(f){for(w=o.length,n=0;n<o.length;o.length===w||(0,C.I)(o),++n){m=o[n]
if(!q.k(0,m))p.$2(m,0)}return q}if(d.k(0,h))p.$2(h,0)
l=C.cl(q,v)
for(w=o.length,n=0;n<o.length;o.length===w||(0,C.I)(o),++n){m=o[n]
if(!q.k(0,m))p.$2(m,0)}return l},
ebf(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="INTEGRITY_ERROR"
if(d.a===0)return
w=f.r
if(w==null)w=g
v=f.c
u=!v
if(u&&!d.k(0,w))throw C.y(A.CN("Missing root component: No component has id='"+w+"'",k,j,D.t,B.aE,k,k,k))
if(!f.b){t=C.G(d,C.N(d).c)
D.c.ew(t)
s=t.length
r=0
for(;r<t.length;t.length===s||(0,C.I)(t),++r){q=t[r]
for(p=J.aj(e.$1(q));p.t();){o=p.gC(p)
n=o.a
if(!d.k(0,n))throw C.y(A.CN("Component '"+q+"' references non-existent component '"+n+"' in field '"+o.b+"'",k,j,C.a([q,n],x.s),B.aE,k,k,k))}}}m=A.ebG(d,e,v,k,w)
if(!f.a&&u){u=d.d1(m)
l=C.G(u,C.N(u).c)
D.c.ew(l)
if(l.length!==0)throw C.y(A.CN("Component '"+D.c.gN(l)+"' is not reachable from '"+w+"'",k,j,l,B.aE,k,k,k))}A.eDz(d,e,v,1e4,w)},
eDz(d,e,f,g,h){var w,v,u,t=new A.dy4(C.H(x.N,x.S),e,d,g)
if(f)for(w=C.dc(d,d.r,C.N(d).c),v=w.$ti.c;w.t();){u=w.d
t.$1(u==null?v.a(u):u)}else if(d.k(0,h))t.$1(h)},
ebg(d){var w=A.eFq(d)
new A.dG9(w).$4$inDataValue(d,null,0,!1)},
eFq(d){var w
A:{w=J.w(d,"version")
break A}if(typeof w!="string")return!1
w=A.b0f(w)
w=w==null?null:w.ab(0,B.bR)>=0
return w===!0},
eHj(d,e){var w=J.w(d,"component")
if(typeof w!="string")return B.abw
return A.aqr(d,e.h(0,w))},
dLW:function dLW(){},
dG6:function dG6(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dG7:function dG7(d){this.a=d},
dG8:function dG8(d){this.a=d},
dCs:function dCs(){},
dGU:function dGU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dy4:function dy4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dG9:function dG9(d){this.a=d},
dVt(d){var w,v=d.gaq3(),u=$.ejQ()
C.h5(v)
w=u.a.get(v)
if(w==null){w=A.eIj(v)
u.m(0,v,w)
u=w}else u=w
return u},
eIj(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=x.N,g=x.ht,f=C.H(h,g)
for(w=d.a,w=w.gbV(w),w=w.gS(w),v=x.C,u=x.lH;w.t();){t=w.gC(w)
s=C.H(h,u)
for(r=J.dj(t.b),r=r.gS(r);r.t();){q=r.gC(r)
p=q.b
if(A.dTy(p))s.m(0,q.a,p)}if(s.a===0)continue
t=t.a
r=C.au(h)
for(q=s.$ti.i("pz<1,2>"),p=new C.pz(s,s.r,s.e,q);p.t();){o=p.d
if(o.b instanceof A.wp)r.E(0,o.a)}p=C.au(h)
for(n=new C.pz(s,s.r,s.e,q);n.t();){o=n.d
if(!(o.b instanceof A.wp))p.E(0,o.a)}n=C.H(h,v)
for(s=new C.pz(s,s.r,s.e,q);s.t();){o=s.d
m=o.b
if(m instanceof A.DU){l=m.a
q=o.a
k=C.au(h)
for(j=l.gbV(l),j=j.gS(j);j.t();){i=j.gC(j)
if(A.dTy(i.b))k.E(0,i.a)}n.m(0,q,k)}}f.m(0,t,new A.tW(r,p,n))}return C.k_(f,h,g)},
dTy(d){var w,v,u,t,s,r,q=null
A:{w=d instanceof A.w_
v=q
if(w){v=d.a
u=v
u=C.hA(u)}else u=!1
if(u){u=!(w?v:d.a)
break A}t=d instanceof A.DU
s=q
if(t){s=d.a
u=s
u=x.f.b(u)}else u=!1
if(u){r=t?s:d.a
u=J.je(r.gev(r),A.eKK())
break A}if(d instanceof A.wp){u=!0
break A}u=q}return u},
aqr(d,e){return new C.ja(A.eKI(d,e),x.gN)},
eKI(d,e){return function(){var w=d,v=e
var u=0,t=2,s=[],r,q,p,o,n
return function $async$aqr(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:if(v==null){u=1
break}r=J.dj(w),r=r.gS(r),q=v.a,p=v.b
case 3:if(!r.t()){u=4
break}o=r.gC(r)
n=o.a
if(!q.k(0,n)&&!p.k(0,n)){u=3
break}u=5
return f.vG(A.dBr(o.b,n,v))
case 5:u=3
break
case 4:case 1:return 0
case 2:return f.c=s.at(-1),3}}}},
dBr(d,e,f){return new C.ja(A.eGZ(d,e,f),x.gN)},
eGZ(d,e,f){return function(){var w=d,v=e,u=f
var t=0,s=2,r=[],q,p,o,n,m,l,k,j,i
return function $async$dBr(g,h,a0){if(h===1){r.push(a0)
t=s}for(;;)switch(t){case 0:t=typeof w=="string"?3:4
break
case 3:t=5
return g.b=new A.Dg(w,v),1
case 5:t=1
break
case 4:t=x.j.b(w)?6:7
break
case 6:q=J.P(w),p=v+"[",o=0
case 8:if(!(o<q.gD(w))){t=10
break}t=11
return g.vG(A.dBr(q.h(w,o),p+o+"]",u))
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
return g.b=new A.Dg(l,v+".componentId"),1
case 16:t=1
break
case 15:k=u.c.h(0,D.c.gN(D.c.gN(v.split("[")).split(".")))
t=k!=null&&!D.b.k(v,".")?17:18
break
case 17:q=n.gbV(n),q=q.gS(q),p=v+"."
case 19:if(!q.t()){t=20
break}j=q.gC(q)
i=j.a
t=k.k(0,i)?21:22
break
case 21:t=23
return g.vG(A.dBr(j.b,p+i,u))
case 23:case 22:t=19
break
case 20:case 18:case 13:case 1:return 0
case 2:return g.c=r.at(-1),3}}}},
tW:function tW(d,e,f){this.a=d
this.b=e
this.c=f},
Dg:function Dg(d,e){this.a=d
this.b=e},
dM5(d,e,f,g){var w,v,u,t,s,r,q,p="$defs",o=J.w(d,p),n=x.f
if(n.b(o)){w=x.N
v=x.X
u=C.c9(e,w,v)
t=C.H(w,v)
s=J.w(e,p)
if(n.b(s))t.v(0,J.cY(s,w,v))
t.v(0,J.cY(o,w,v))
u.m(0,p,t)
r=u}else r=e
n=x.N
w=x.X
v=C.H(n,w)
q=x.G.a(new A.cxv(r,f,g,v,C.H(n,n)).a4x(d,new A.Sb(r,"catalog")))
if(v.a===0)return q
u=C.c9(q,n,w)
w=C.H(n,w)
n=x.b.a(J.w(q,p))
if(n!=null)w.v(0,n)
w.v(0,v)
u.m(0,p,w)
return u},
b_2(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=f==null?C.au(x.N):f
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.b_2(v.gC(v),e,m))
return w}w=x.f
if(!w.b(d))return d
v=x.N
u=x.X
t=J.cY(d,v,u)
s=t.h(0,"$ref")
if(typeof s=="string"&&D.b.O(s,"#/")){r=D.b.O(s,"#/$defs/")
if(r&&B.Hu.k(0,D.c.gN(D.b.az(s,8).split("/"))))return t
if(m.k(0,s))return t
q=A.a3k(e,D.b.az(s,1))
if(!w.b(q)){if(r)return t
throw C.y(A.kI("Unresolvable schema reference: '"+s+"'",n,n,"CATALOG_ERROR",n,n))}r=J.cY(q,v,u)
p=C.cl(m,v)
p.E(0,s)
o=A.b_2(r,e,p)
if(!w.b(o))return t
w=C.c9(J.cY(o,v,u),v,u)
for(v=t.gbV(t),v=v.gS(v);v.t();){u=v.gC(v)
r=u.a
if(r!=="$ref")w.m(0,r,A.b_2(u.b,e,m))}return w}w=C.H(v,u)
for(v=t.gbV(t),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,A.b_2(u.b,e,m))}return w},
a3k(d,e){var w,v,u,t,s,r,q,p,o=null
if(e.length===0)return d
if(!D.b.O(e,"/"))return o
for(w=C.c3(C.a(e.split("/"),x.s),1,o,x.N),v=w.$ti,w=new C.bi(w,w.gD(0),v.i("bi<at.E>")),u=x.j,t=x.f,v=v.i("at.E"),s=d;w.t();){r=w.d
if(r==null)r=v.a(r)
r=C.a6(r,"~1","/")
q=C.a6(r,"~0","~")
if(t.b(s)){r=J.d3(s)
if(!r.V(s,q))return o
s=r.h(s,q)}else if(u.b(s)){p=C.b7(q,o)
if(p==null||p<0||p>=J.aq(s))return o
s=J.w(s,p)}else return o}return s},
Sb:function Sb(d,e){this.a=d
this.b=e},
cxv:function cxv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e5I(d,e,f){return new A.a_L(d,!1,!1,e,f)},
a_L:function a_L(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=h},
eso(d,e,f,g,h,i){var w=g==null,v=(w?d.f:g).ab(0,B.bR),u=(w?d.f:g).ab(0,B.bR),t=A.aZL(u>=0?B.tl:B.bR)
u=t
t=A.aZL(w?d.f:g)
w=t
return new A.XV(d,w,f,v>=0,u,h.i("@<0>").cp(i).i("XV<1,2>"))},
est(d,e,f){var w,v,u,t,s,r,q
for(w=J.d3(d),v=0;v<4;++v){u=B.cfJ[v]
t=u.a
s=null
r=u.b
s=r
q=t
if(!e.k(0,s)&&w.V(d,q)&&w.V(d,s)){u=C.n(q)
A.B1("/"+u,"invalid_value","Component '"+C.n(f)+"' cannot specify both '"+u+"' and legacy '"+C.n(s)+"'.")}}},
esq(d,e,f){var w,v,u,t
for(w=J.dj(d),w=w.gS(w);w.t();){v=w.gC(w)
u=v.a
if(u!=="@metadata")t=u==="metadata"&&!e.k(0,"metadata")
else t=!0
if(t)continue
v=v.b
u=C.a6(u,"~","~0")
A.dR5(v,f,"/"+C.a6(u,"/","~1"))}},
esy(d,e,f){var w,v,u,t=null,s="extensions",r=x.f,q=r.b(d),p=!1
if(q){w=J.P(d)
v=w.h(d,s)
if(v==null)w=w.V(d,s)
else w=!0
if(w)r=r.b(v)
else r=p}else{r=p
v=t}if(r){r=q?v:J.w(d,s)
for(r=J.aj(J.iE(x.F.a(r)));r.t();){u=r.gC(r)
if(typeof u!="string"||!A.x3(u,!1))throw C.y(A.cG("Component '"+C.n(f)+"' has a metadata extension key '"+C.n(u)+"' that is not a valid UAX #31 identifier",t,"VALIDATION_FAILED",B.aE,t,"/"+e+"/extensions/"+A.azu(C.n(u)),t))}}},
B1(d,e,f){var w=null
return C.aF(A.cG(f,w,"VALIDATION_FAILED",C.a([A.MK(e,f,d,w)],x.w),w,d,w))},
dR5(d,e,f){var w,v,u,t,s,r,q
if(x.j.b(d)){for(w=J.P(d),v=f+"/",u=0;u<w.gD(d);++u)A.dR5(w.h(d,u),e,v+u)
return}if(!x.f.b(d))return
w=J.P(d)
t=w.h(d,"@call")
if(typeof t=="string")A.esr(d,t,e,f)
for(w=w.gbV(d),w=w.gS(w),v=f+"/";w.t();){s=w.gC(w)
r=s.a
if(typeof r=="string"){r=C.a6(r,"~","~0")
q=v+C.a6(r,"/","~1")}else q=f
A.dR5(s.b,e,q)}},
esr(d,e,f,g){var w,v,u=null,t="VALIDATION_FAILED",s="Function call '"+e,r=f==null?s+"'":s+"' in component '"+C.n(f)+"'"
s=J.P(d)
w=s.h(d,"args")
if(w!=null&&!x.f.b(w))throw C.y(A.cG(r+" has non-object 'args'.",u,t,B.aE,u,A.XW(g,"/args"),u))
if(D.b.O(e,"@")){A.ess(d,e,w,r,g)
return}if(!A.x3(e,!1))throw C.y(A.cG(r+" does not name a valid UAX #31 identifier.",u,t,B.aE,u,A.XW(g,""),u))
v=s.h(d,"catalogId")
if(v!=null&&typeof v!="string")throw C.y(A.cG(r+" has a non-string 'catalogId'.",u,t,B.aE,u,A.XW(g,"/catalogId"),u))
if(x.f.b(w))A.esp(w,r,g)},
esp(d,e,f){var w,v
for(w=J.aj(J.iE(d));w.t();){v=w.gC(w)
if(typeof v!="string"||!A.x3(v,!1))throw C.y(A.cG(e+" has argument '"+C.n(v)+"', which is not a valid UAX #31 identifier.",null,"VALIDATION_FAILED",B.aE,null,A.XW(f,"/args/"+A.azu(C.n(v))),null))}},
ess(d,e,f,g,h){var w,v,u=null,t="VALIDATION_FAILED"
if(e!=="@index")throw C.y(A.cG(g+y.u,u,t,B.aE,u,A.XW(h,""),u))
if(J.eH(d,"catalogId"))throw C.y(A.cG(g+y.N,u,t,B.aE,u,A.XW(h,"/catalogId"),u))
if(!x.f.b(f))return
for(w=J.aj(J.iE(f));w.t();){v=w.gC(w)
if(!J.A(v,"offset"))throw C.y(A.cG(g+" has unknown argument '"+C.n(v)+"'; '@index' takes only 'offset'.",u,t,B.aE,u,A.XW(h,"/args/"+A.azu(C.n(v))),u))}},
XW(d,e){return d.length===0?null:d+e},
esw(d,e){var w,v,u=A.e5J(d),t=e+new C.aa(u,new A.bsS(),C.N(u).i("aa<b0.E,c>")).hN(0)
if(A.aFe(d)===B.J0){u=$.egq()
w=C.bh(J.w(d,"details"))
v=u.br(w==null?"":w)
if(v!=null){u=v.b[1]
u.toString
u=C.a6(u,"~","~0")
return t+"/"+C.a6(u,"/","~1")}}return t.length===0?"/":t},
e2k(d,e){var w,v,u,t,s,r,q=C.a([],x.d)
for(w=J.cV(d),v=w.gS(d);v.t();){u=v.gC(v)
t=A.aFe(u)
if(!(t===B.J2||t===B.J1||t===B.UN))q.push(u)}for(w=w.gS(d);w.t();){v=w.gC(w)
u=A.aFe(v)
if(u===B.J2||u===B.J1||u===B.UN)q.push(v)}w=C.a([],x.w)
for(v=q.length,s=0;s<q.length;q.length===v||(0,C.I)(q),++s){r=q[s]
u=A.esw(r,e)
t=A.aFe(r)===B.J0?"missing_field":"invalid_value"
w.push(new A.l6(u,t,A.aFf(r),null))}return w},
e2l(d,e,f){var w,v,u,t,s,r,q,p=J.P(d)
if(p.gad(d))return
w=A.e2k(d,f)
v=x.N
u=C.au(v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,C.I)(w),++s){r=w[s].a
if(r!=="/"&&r!==f)u.E(0,r)}if(u.a===1)q=u.gd3(0)
else q=f.length===0?"/":f
throw C.y(A.cG(e+": "+p.dJ(d,new A.bsV(),v).a3(0,"; "),null,"VALIDATION_FAILED",w,null,q,null))},
azu(d){var w=C.a6(d,"~","~0")
return C.a6(w,"/","~1")},
esv(d){var w=x.N,v=C.au(w),u=J.w(d,"$defs")
A:{if(x.f.b(u)){w=J.cY(u,w,x.X)
break A}w=B.my
break A}new A.bsR(C.au(x.X),v,w).$1(d)
return v},
esB(d,e,f){var w,v,u,t,s=x.N,r=C.au(s)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.I)(e),++v){u=e[v]
if(!f.V(0,u))r.E(0,u)}t=J.w(d,"$defs")
A:{if(x.f.b(t)){w=x.X
w=C.c9(J.cY(t,s,w),s,w)
break A}w=C.H(s,x.X)
break A}r=new A.bsW(C.au(s),w,r).$1(d)
r.toString
x.G.a(r)
if(w.a===0)return r
s=C.c9(r,s,x.X)
s.m(0,"$defs",w)
return s},
esu(d){var w,v,u,t="unevaluatedProperties"
if(!J.A(J.w(d,"type"),"object"))return d
w=C.c9(d,x.N,x.X)
v=w.H(0,"additionalProperties")
u=w.h(0,t)
if(u==null)u=v
w.m(0,t,u==null?!1:u)
return w},
esA(d,e){var w,v,u,t,s,r
if(!x.f.b(d))return null
w=J.P(d)
v=w.h(d,"oneOf")
if(!x.j.b(v))return null
u=x.N
t=x.X
t=C.c9(w.ms(d,u,t),u,t)
u=[]
for(w=J.aj(v);w.t();){s=w.gC(w)
r=A.esx(s,e)
r=A.esz(r==null?s:r)
u.push(r==null?s:r)}t.m(0,"oneOf",u)
return t},
esz(d){var w,v,u,t="properties",s=x.f
if(!s.b(d))return null
w=J.P(d)
v=w.h(d,t)
if(!s.b(v)||!s.b(J.w(v,"args")))return null
s=x.N
u=x.X
w=C.c9(w.ms(d,s,u),s,u)
u=C.c9(J.cY(v,s,u),s,u)
u.m(0,"args",C.a5(["type","object"],s,s))
w.m(0,t,u)
return w},
esx(d,e){var w
if(!x.f.b(d)||J.aq(d)!==1)return null
w=J.w(d,"$ref")
if(typeof w!="string"||!D.b.O(w,"#/"))return null
return A.a3k(e,D.b.az(w,1))},
azt(d){var w,v,u,t,s,r="pattern"
A:{if(x.f.b(d)){w=C.H(x.N,x.X)
for(v=J.d3(d),u=v.gbV(d),u=u.gS(u);u.t();){t=u.gC(u)
s=t.a
if(!(J.A(s,r)&&J.A(t.b,"^[\\p{XID_Start}_][\\p{XID_Continue}]*$")))w.m(0,C.n(s),A.azt(t.b))}if(J.A(v.h(d,"format"),"uri")&&!v.V(d,r))w.m(0,r,"^[A-Za-z][A-Za-z0-9+.-]*:\\S*$")
break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.azt(v.gC(v)))
break A}w=d
break A}return w},
bsT(d){var w,v,u
A:{if(x.f.b(d)){w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,C.n(u.a),A.bsT(u.b))}break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.bsT(v.gC(v)))
break A}w=d
break A}return w},
XV:function XV(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.x=_.w=_.r=null
_.y=$
_.$ti=i},
bsQ:function bsQ(){},
bsS:function bsS(){},
bsV:function bsV(){},
bsR:function bsR(d,e,f){this.a=d
this.b=e
this.c=f},
bsW:function bsW(d,e,f){this.a=d
this.b=e
this.c=f},
bsU:function bsU(d){this.a=d},
a44:function a44(d,e){this.c=d
this.a=e},
aFI:function aFI(){var _=this
_.e=_.d=$
_.c=_.a=null},
bUp:function bUp(d){this.a=d},
aRK:function aRK(d,e){this.c=d
this.a=e},
aWu:function aWu(){},
eIL(d){var w
switch(d){case"start":w=D.n
break
case"center":w=D.j
break
case"end":w=D.d3
break
default:w=D.av
break}return w},
ec_(d,e){var w=J.P(e),v=A.Nz(w.h(e,"justify"))
v=A.eoJ(B.c9p,x.b7).h(0,v)
if(v==null)v=D.d
return new A.agX(d,v,A.eIL(A.Nz(w.h(e,"align"))),A.en_(e,"children"),null)},
eGE(d,e){var w
A:{if("Icon"===d||"Button"===d||"CheckBox"===d){w=!0
break A}if("Image"===d){w=B.dKs.k(0,A.Nz(J.w(e,"variant")))
break A}w=!1
break A}return w},
eHL(d){var w,v,u
if(d.f!==B.nG)return B.dtB
w=d.r.cm()
v=A.emZ(J.w(w,"weight"))
if(v==null)v=0
u=v>0?Math.max(1,D.l.ac(Math.min(v,1e4)*100)):0
return new C.Y(u,A.eGE(d.c,w))},
agX:function agX(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aKR:function aKR(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
c87:function c87(d){this.a=d},
c89:function c89(){},
c88:function c88(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
c8a:function c8a(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aWJ:function aWJ(){},
eSD(d,e,f){var w,v,u,t,s,r,q=A.eGm(C.fX(A.eEt(d),$.eiU(),new A.dN2(),null),e)
for(w=$.eir(),v=0;v<6;++v){u={}
t=w[v]
u.a=null
s=t.a
u.a=t.b
r=s
q=C.fX(q,r,new A.dN3(u),null)}return A.eHM(q,f)},
eGm(d,e){var w,v,u,t,s,r,q,p,o=C.a(d.split("\n"),x.s)
for(w=0;w<o.length;++w){v=o[w]
u=$.ejf()
t=C.h3(v,u,"",0)
s=$.eil().br(t)
if(s instanceof C.SP){v=s.b
r=A.eIq(D.b.az(t,v.index+v[0].length))
q=v[1].length
t=e?C.f4(57360+q)+r+C.f4(57360):r}else if(e){v=$.eiT()
t=C.dWB(t,v,new A.dB4(),0)}o[w]=t}if(!e)return D.c.a3(o,"\n")
p=D.c.kJ(o,new A.dB5())
if(p<0)return""
return D.c.a3(D.c.dV(o,p,D.c.aTm(o,new A.dB6())+1),"\n")},
eIq(d){var w,v=D.b.Fj(d),u=v.length,t=u
for(;;){if(!(t>0&&v.charCodeAt(t-1)===35))break;--t}if(t===u)return D.b.q(v)
if(t===0)return""
w=v.charCodeAt(t-1)
return w===32||w===9?D.b.q(D.b.Z(v,0,t)):D.b.q(v)},
eHM(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l={},k=C.a([],x.mH),j=new C.es("")
l.a=l.b=l.c=0
l.d=!1
l.e=0
w=new A.dC3(j,k,new A.dC4(l,e))
for(v=d.length,u=0;u<v;++u){t=d.charCodeAt(u)
if(t===57344&&u+1<v){++u
s=C.f4(d.charCodeAt(u)-256)
j.a+=s}else if(t>=57377&&t<=57470){s=C.f4(t-57344)
j.a+=s}else if(t>=57360&&t<=57366){w.$0()
l.e=t-57360}else if(t===57352){w.$0()
k.push(B.dT4)}else{s=t===57346
if(s||t===57347){w.$0()
r=l.c
l.c=r+(s?1:-1)}else{s=t===57348
if(s||t===57349){w.$0()
r=l.b
l.b=r+(s?1:-1)}else{s=t===57350
if(s||t===57351){w.$0()
r=l.a
l.a=r+(s?1:-1)}else if(t===57345){w.$0()
l.d=!l.d}else{s=C.f4(t)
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
d=p}return C.bz(m,m,m,m,m,m,m,m,m,m,d==null?C.be(d):d)}return v===0?B.dT7:C.bz(k,m,m,m,m,m,m,m,m,m,m)},
aYV(d,e){return new C.Y(C.f4(d),C.f4(e))},
eFe(d){return C.fX(d,$.eje(),new A.dzY(),null)},
eEt(d){return C.fX(d,$.ej0(),new A.dyN(),null)},
dN2:function dN2(){},
dN3:function dN3(d){this.a=d},
dB4:function dB4(){},
dB5:function dB5(){},
dB6:function dB6(){},
dC4:function dC4(d,e){this.a=d
this.b=e},
dC3:function dC3(d,e,f){this.a=d
this.b=e
this.c=f},
dzY:function dzY(){},
dyN:function dyN(){},
eJy(d,e,f,g){var w,v,u,t,s=null,r=J.P(f),q=A.Nz(r.h(f,"text"))
if(q==null)q=""
w=new A.dEI(C.aB(d).ok)
v=new A.dEH()
u=w.$1(A.Nz(r.h(f,"variant")))
r=u==null
if(r)d.a_(x.bI)
t=A.eSD(q,r,new A.dEG(v,w))
if(t.c==null){r=t.b
r.toString
v=C.d(r,s,s,s,s,s,v.$1(u),s,s,s)
r=v}else r=C.eF(t,s,s,s,v.$1(u),s)
return r},
dEI:function dEI(d){this.a=d},
dEH:function dEH(){},
dEG:function dEG(d,e){this.a=d
this.b=e},
Vq:function Vq(d,e,f){this.f=d
this.b=e
this.a=f},
a9H:function a9H(d){this.a=d},
jJ:function jJ(d,e,f,g,h){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h},
arn:function arn(d,e){this.a=d
this.b=e},
e05(d){var w=d.a_(x.oP)
return w==null?null:w.f},
a7m:function a7m(d,e,f){this.f=d
this.b=e
this.a=f},
dQY(d,e,f){return new A.Pf(d,f,e,new A.a9H(d.a))},
eb5(d,e,f){A.e05(d)
return null},
eDa(d,e,f){if(e.f===B.nG)return A.dQY(e,null,f)
A.eb5(d,e,f)
return null},
eSg(d,e,f){return null},
eDc(d,e){var w,v,u,t=null,s=e.r.cm(),r=d.a_(x.lY),q=A.e9Y(e,s,r==null?t:r.f),p=A.dUs(e,q,"label"),o=A.dUs(e,q,"description"),n=A.dUs(e,q,"live")
A:{if("polite"===n||"assertive"===n){r=!0
break A}r=t
break A}w=A.eHf(e,q,"hidden")
v=p!=null||o!=null||r!=null||w
u=w?!0:t
return new C.fp(w,C.bA(t,t,t,new C.h6(new A.Vq(new A.dxw(e),new A.afG(e,s,t),t),new A.IM(e.e)),v,t,t,t,!1,t,!1,t,t,t,u,o,t,t,t,t,t,t,p,t,t,r,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,D.a7,t),t)},
eFA(d,e){var w,v,u
if(e==null){w=d.y
v=w==null?null:w.a}else v=e
if(v!=null){u=v.x
w=A.dVd(u,"1.0")
return w>=0}return!1},
e9Y(d,e,f){var w=J.P(e),v=w.h(e,"@accessibility")
if(v instanceof A.lI)v=v.a
if(v!=null)return v
if(A.eFA(d,f))return null
w=w.h(e,"accessibility")
return w instanceof A.lI?w.a:w},
ea1(d,e){var w=e instanceof A.lI?e.a:e,v=d.y
if(x.f.b(w)&&v!=null)return v.c.RK(w,0)
return w},
dUs(d,e,f){var w
if(!x.f.b(e))return null
w=A.Nz(A.ea1(d,J.w(e,f)))
return w==null||w.length===0?null:w},
eHf(d,e,f){var w
if(!x.f.b(e))return!1
w=A.emY(A.ea1(d,J.w(e,f)))
return w===!0},
Pf:function Pf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aNJ:function aNJ(d){var _=this
_.d=$
_.e=d
_.c=_.a=null},
ckg:function ckg(d){this.a=d},
ckf:function ckf(d){this.a=d},
dxw:function dxw(d){this.a=d},
afG:function afG(d,e,f){this.c=d
this.d=e
this.a=f},
aHY:function aHY(){this.c=this.a=this.d=null},
bZy:function bZy(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bZx:function bZx(d){this.a=d},
aWA:function aWA(){},
aWV:function aWV(){},
dJz(d,e,f){var w,v={}
v.a=!1
w=d.kZ(0,new A.dJA(v,e,f))
v.a=!0
return w},
dJA:function dJA(d,e,f){this.a=d
this.b=e
this.c=f},
Qp:function Qp(){},
bGq:function bGq(d){this.a=d},
bGp:function bGp(){},
bGr:function bGr(){},
ad1:function ad1(d,e,f){this.f=d
this.b=e
this.a=f},
enz(d,e){return new A.po(d,e)},
e_q(d){var w,v,u,t,s,r,q=null,p=$.efi().br(d)
if(p==null)throw C.y(C.eC(d+" is not a valid format",q,q))
w=p.b
v=w[1]
u=w[2]
if(u==null)u=""
t=w[3]
w=C.n(v)+u
s=A.eyU(w,q)
if(s==null)C.aF(C.eC("Could not parse BigInt",w,q))
r=t==null?0:-C.eX(t,q,q)
return new A.po(s,r+u.length)},
dPx(d,e){var w,v=d.b,u=e.b
A:{if(v>u){w=new C.Y(d,new A.po(e.a.aW(0,$.dO9().aUH(v-u)),v))
break A}if(v<u){w=new C.Y(new A.po(d.a.aW(0,$.dO9().aUH(u-v)),u),e)
break A}w=new C.Y(d,e)
break A}return w},
po:function po(d,e){var _=this
_.a=d
_.b=e
_.d=_.c=$},
b9z:function b9z(d){this.a=d},
e_T(d){return d.charCodeAt(0)>=48&&d.charCodeAt(0)<=57},
dPQ(d){var w
if(!(d.charCodeAt(0)>=65&&d.charCodeAt(0)<=90))w=d.charCodeAt(0)>=97&&d.charCodeAt(0)<=122
else w=!0
return w},
eow(d,e){if(d.charCodeAt(0)<128){if(A.dPQ(d)||d==="-"){$.NV=B.HX
return!0}if(A.e_T(d)){$.NV=B.SZ
return!0}return!1}$.NV=B.HX
return!0},
eox(d,e){if(d.charCodeAt(0)<128){if(A.dPQ(d)){$.NV=B.HX
return!0}if(A.e_T(d)){$.NV=B.SZ
return!0}$.NV=B.atW
return!1}$.NV=B.HX
return!0},
e_U(d,e){var w,v,u=$.hW,t=d.length,s=u
for(;;){if(s<t){s=d[s]
w=!0
if(s.charCodeAt(0)<128){if(!A.dPQ(s))v=s.charCodeAt(0)>=48&&s.charCodeAt(0)<=57
else v=!0
if(!v)s=C.ds("!#$%&'*+-/=?^_`{|}~",s,0)
else s=w}else s=w}else s=!1
if(!s)break
s=$.hW+1
$.hW=s}return $.hW>u},
e_W(d,e){var w,v,u=$.hW
if(!A.eox(d[u],!0))return!1
w=$.hW=$.hW+1
v=d.length
for(;;){if(!(w<v&&A.eow(d[w],!0)))break
w=$.hW+1
$.hW=w}w=$.hW
if(w===v&&w-u===1)return!1
return w-u<64&&d[w-1]!=="-"},
eoy(d,e,f){var w,v
if(!A.e_W(d,!0))return!1
w=$.hW
v=d.length
if(w<v&&d[w]==="."){do{++w
$.hW=w
if(w===v)return!1
if(!A.e_W(d,!0))return!1
w=$.hW}while(w<v&&d[w]===".")}else return!1
if($.NV===B.SZ)return!1
return!0},
eoA(d,e){var w,v,u,t=$.hW=$.hW+1
for(w=d.length,v=!1;t<w;){u=d[t]
if(u==="\\")v=!v
else if(!v){if(u==='"')break}else v=!1;++t
$.hW=t}if(t>=w||d[t]!=='"')return!1
$.hW=t+1
return!0},
e_V(d){var w,v,u,t,s,r=d.length,q=0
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
eoz(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=!1,u=0;t=$.hW,t<w;){s=t
for(;;){if(s<w){r=d[s].charCodeAt(0)
q=!0
if(!(r>=65&&r<=70))if(!(r>=97&&r<=102))q=r>=48&&r<=57}else q=!1
if(!q)break;++s
$.hW=s}if(s>=w)break
if(s>t&&u>2&&d[s]==="."){$.hW=t
if(!A.e_V(d))return!1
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
dPR(d,e,f){var w,v,u,t
$.hW=0
w=d.length
if(w===0||w>=255)return!1
if(d[0]==='"'){if(!A.eoA(d,!0)||$.hW>=w)return!1}else{if(!A.e_U(d,!0)||$.hW>=w)return!1
while(v=$.hW,d[v]==="."){++v
$.hW=v
if(v>=w)return!1
if(!A.e_U(d,!0))return!1
if($.hW>=w)return!1}}v=$.hW
u=v+1
t=!0
if(u<w)if(v<=64){$.hW=u
v=d[v]!=="@"}else{u=v
v=t}else{u=v
v=t}if(v)return!1
if(d[u]!=="["){if(!A.eoy(d,!1,!0))return!1
return $.hW===w}v=$.hW=u+1
if(v+8>=w)return!1
if(D.b.k(D.b.az(d,v-1).toLowerCase(),"ipv6:")){$.hW=v+5
if(!A.eoz(d))return!1}else if(!A.e_V(d))return!1
v=$.hW
if(v<w){u=$.hW=v+1
v=d[v]!=="]"}else{u=v
v=!0}if(v)return!1
return u===w},
acY:function acY(d,e){this.a=d
this.b=e},
en8(d){var w,v,u,t,s,r,q,p,o=null,n=x.f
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
w.push(new F.kP(q,p,r==null?0:r))}}if(w.length===0)return o
n=v.h(d,"id")
n=C.n(n==null?"":n)
t=v.h(d,"titulo")
t=C.n(t==null?"Conversa com o Professor":t)
v=C.c7(v.h(d,"atualizadaEm"))
v=v==null?o:D.l.a8(v)
return new A.rB(n,t,w,v==null?0:v)},
eOK(d,e){var w=e.length===0?"":", "+e
if(d===404)return"A fun\xe7\xe3o do Professor ao vivo ainda n\xe3o est\xe1 publicada no servidor. Tente de novo mais tarde."
if(d===403)return"O Professor ao vivo \xe9 um recurso Premium."
if(d===429)return"Voc\xea atingiu o limite de conversas de hoje. Tente de novo amanh\xe3."
if(d===401)return"Sua sess\xe3o n\xe3o foi autorizada para o Professor ao vivo. Saia e entre de novo na sua conta."
if(d===503)return"A cota do Professor ainda n\xe3o est\xe1 ativa no servidor. Tente de novo mais tarde. (503"+w+")"
if(d===502)return"O servi\xe7o de voz recusou a sess\xe3o agora. Tente de novo em instantes. (502"+w+")"
if(d===500)return"O servidor do Professor est\xe1 sem configura\xe7\xe3o completa. Tente de novo mais tarde. (500"+w+")"
return"N\xe3o foi poss\xedvel autorizar a sess\xe3o ao vivo agora. Tente de novo em instantes. ("+d+")"},
dKZ(){var w=0,v=C.l(x.in),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$dKZ=C.h(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:f=$.b_().b
f===$&&C.f()
r=f
q=r.gaM().e.a
if(q==null)throw C.y(B.dsF)
t=4
f=r.ax
f===$&&C.f()
j=x.N
i=C.a5(["Authorization","Bearer "+q.c],j,j)
w=7
return C.b(f.kc("me-explique-token",C.a5(["acao","token"],j,j),i).aF(0,D.lh),$async$dKZ)
case 7:p=a0
o=F.e5q(p.a)
if(!A.eSy(o.c))throw C.y(B.dsG)
u=o
w=1
break
t=2
w=6
break
case 4:t=3
e=s.pop()
f=C.a1(e)
if(f instanceof C.vM){n=f
m=C.ak(e)
l=n.b
if(x.f.b(l)){f=J.w(l,"codigo")
g=C.n(f==null?"":f)}else g=""
k=g
throw C.y(F.bwd(A.eOK(n.a,k)))}else throw e
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$dKZ,v)},
e4U(d,e,f,g){return new A.KT(g,f,e,d,null)},
rB:function rB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
KT:function KT(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.y=g
_.a=h},
amQ:function amQ(d,e,f,g,h,i,j){var _=this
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
dlx:function dlx(d){this.a=d},
dlc:function dlc(d,e,f){this.a=d
this.b=e
this.c=f},
dkz:function dkz(){},
dkA:function dkA(d,e){this.a=d
this.b=e},
dl7:function dl7(){},
dl8:function dl8(d){this.a=d},
dl9:function dl9(){},
dla:function dla(){},
dl6:function dl6(d){this.a=d},
dk_:function dk_(d,e){this.a=d
this.b=e},
dkI:function dkI(d,e){this.a=d
this.b=e},
dkH:function dkH(d){this.a=d},
dkJ:function dkJ(){},
dl4:function dl4(d,e){this.a=d
this.b=e},
dl5:function dl5(d,e){this.a=d
this.b=e},
dl3:function dl3(d,e){this.a=d
this.b=e},
dl2:function dl2(d,e,f){this.a=d
this.b=e
this.c=f},
dk5:function dk5(){},
dk4:function dk4(d){this.a=d},
dk3:function dk3(d){this.a=d},
dkR:function dkR(d){this.a=d},
dkQ:function dkQ(d){this.a=d},
dkD:function dkD(d){this.a=d},
dke:function dke(d,e){this.a=d
this.b=e},
dkF:function dkF(d,e){this.a=d
this.b=e},
dkG:function dkG(d){this.a=d},
dk6:function dk6(){},
dk7:function dk7(d){this.a=d},
dk8:function dk8(d){this.a=d},
dk9:function dk9(d,e){this.a=d
this.b=e},
dka:function dka(d,e){this.a=d
this.b=e},
dls:function dls(d,e){this.a=d
this.b=e},
dlt:function dlt(d){this.a=d},
dkE:function dkE(d){this.a=d},
dlb:function dlb(d){this.a=d},
dkU:function dkU(d,e){this.a=d
this.b=e},
dkV:function dkV(d,e){this.a=d
this.b=e},
dkW:function dkW(d){this.a=d},
dkY:function dkY(d){this.a=d},
dkS:function dkS(d,e){this.a=d
this.b=e},
dkZ:function dkZ(d){this.a=d},
dkX:function dkX(d){this.a=d},
dkT:function dkT(d,e){this.a=d
this.b=e},
dl_:function dl_(d){this.a=d},
dl0:function dl0(d,e,f){this.a=d
this.b=e
this.c=f},
dl1:function dl1(d){this.a=d},
dkP:function dkP(d){this.a=d},
dkb:function dkb(d){this.a=d},
dkc:function dkc(d,e){this.a=d
this.b=e},
dk2:function dk2(d){this.a=d},
dk0:function dk0(d,e){this.a=d
this.b=e},
dk1:function dk1(d){this.a=d},
dkd:function dkd(d){this.a=d},
dlw:function dlw(d){this.a=d},
dlv:function dlv(d){this.a=d},
dlu:function dlu(d){this.a=d},
dlh:function dlh(){},
dli:function dli(d,e){this.a=d
this.b=e},
dlj:function dlj(d){this.a=d},
dll:function dll(){},
dlk:function dlk(d){this.a=d},
dlm:function dlm(d){this.a=d},
dkN:function dkN(d,e){this.a=d
this.b=e},
dkL:function dkL(d){this.a=d},
dkM:function dkM(d,e){this.a=d
this.b=e},
dkK:function dkK(){},
dkO:function dkO(){},
dlo:function dlo(d,e){this.a=d
this.b=e},
dlp:function dlp(){},
dlq:function dlq(){},
dlr:function dlr(d){this.a=d},
dln:function dln(d){this.a=d},
dks:function dks(d){this.a=d},
dkt:function dkt(d){this.a=d},
dku:function dku(d,e){this.a=d
this.b=e},
dkv:function dkv(d){this.a=d},
dkr:function dkr(d){this.a=d},
dkw:function dkw(d){this.a=d},
dkx:function dkx(d){this.a=d},
dkp:function dkp(d){this.a=d},
dkq:function dkq(d){this.a=d},
dky:function dky(d){this.a=d},
dkC:function dkC(d){this.a=d},
dkB:function dkB(d){this.a=d},
dki:function dki(d){this.a=d},
dkj:function dkj(d){this.a=d},
dkh:function dkh(d){this.a=d},
dkk:function dkk(d){this.a=d},
dkl:function dkl(d){this.a=d},
dkm:function dkm(d){this.a=d},
dkg:function dkg(d){this.a=d},
dko:function dko(){},
dkn:function dkn(d,e){this.a=d
this.b=e},
dkf:function dkf(d,e,f){this.a=d
this.b=e
this.c=f},
dle:function dle(d){this.a=d},
dld:function dld(d,e){this.a=d
this.b=e},
dlf:function dlf(d){this.a=d},
dlg:function dlg(d){this.a=d},
aeV:function aeV(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a1J:function a1J(d,e){this.c=d
this.a=e},
aPn:function aPn(d,e){var _=this
_.d=$
_.cl$=d
_.au$=e
_.c=_.a=null},
a1w:function a1w(d,e){this.c=d
this.a=e},
aNU:function aNU(d,e){var _=this
_.d=$
_.cl$=d
_.au$=e
_.c=_.a=null},
ckv:function ckv(d,e){this.a=d
this.b=e},
T9:function T9(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aSm:function aSm(d){var _=this
_.e=_.d=$
_.f=d
_.r=""
_.w=!1
_.x=0
_.c=_.a=null},
cAp:function cAp(d){this.a=d},
cAq:function cAq(d,e){this.a=d
this.b=e},
cAs:function cAs(d){this.a=d},
cAr:function cAr(d){this.a=d},
cAx:function cAx(d){this.a=d},
cAy:function cAy(d){this.a=d},
cAw:function cAw(){},
cAz:function cAz(d,e){this.a=d
this.b=e},
cAv:function cAv(d,e){this.a=d
this.b=e},
cAA:function cAA(d){this.a=d},
cAu:function cAu(){},
cAB:function cAB(d,e){this.a=d
this.b=e},
cAt:function cAt(d,e){this.a=d
this.b=e},
cAC:function cAC(d,e){this.a=d
this.b=e},
a0Y:function a0Y(d,e){this.c=d
this.a=e},
cdP:function cdP(){},
cdQ:function cdQ(d){this.a=d},
cdS:function cdS(){},
cdR:function cdR(d){this.a=d},
cdT:function cdT(d,e){this.a=d
this.b=e},
cdU:function cdU(d,e){this.a=d
this.b=e},
cdV:function cdV(d,e){this.a=d
this.b=e},
ap_:function ap_(){},
ap7:function ap7(){},
aXF:function aXF(){},
dUb(d,e){var w=C.S("\\s+",!0,!1,!1,!1),v=D.b.q(C.a6(d,w," "))
if(v.length<=e)return v
return D.b.q(D.b.Z(v,0,e-1))+"\u2026"},
eOL(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j="_acao",i="professor-genui-local",h=A.dUb(D.b.q(a2).length===0?"Tema do Professor":a2,90),g=A.dUb(a1,420),f=g.length===0?"Comece separando a regra, a excecao e a consequencia de "+h+".":g,e=new A.dK2(),d=[e.$3("cardIdeia","Ideia central",f),e.$5$acao$rotuloAcao("cardExemplo","Exemplo pratico","Troque os nomes por pessoas comuns e pergunte: quem fez, o que fez, qual regra entra e o que acontece depois.","exemplo","Ver caminho do exemplo"),e.$3("cardPegadinha","Pegadinha","Nao confunda a regra geral com a excecao. Em prova, uma palavra como sempre, nunca ou somente pode mudar a resposta."),e.$5$acao$rotuloAcao("cardQuestao","Questao rapida","Explique "+h+" em uma frase, depois diga uma excecao e uma consequencia.","questao_rapida","Responder mentalmente"),e.$5$acao$rotuloAcao("cardPasso","Proximo passo","Volte ao texto da lei, marque os verbos principais e compare com uma questao comentada.","proximo_passo","Marcar caminho")],a0=[]
for(w=0;w<5;++w)a0.push(d[w].h(0,"id"))
v=x.N
u=x.X
t=x.d
s=C.a([C.a5(["id","root","component","Column","children",a0],v,u)],t)
for(a0=d.length,r=x.s,q=x.G,w=0;w<a0;++w){p=d[w]
o=p.h(0,"id")
o.toString
C.be(o)
n=o+"Titulo"
m=o+"Texto"
l=C.a([n,m],r)
if(p.h(0,j)!=null)l.push(o+"Botao")
k=o+"Coluna"
m=C.a([C.a5(["id",o,"component","Card","child",k],v,u),C.a5(["id",k,"component","Column","children",l],v,u),C.a5(["id",n,"component","Text","text","## "+C.n(p.h(0,"_titulo")),"variant","body"],v,u),C.a5(["id",m,"component","Text","text",p.h(0,"_texto")],v,u)],t)
if(p.h(0,j)!=null){n=o+"BotaoTexto"
D.c.v(m,C.a([C.a5(["id",o+"Botao","component","Button","child",n,"action",C.a5(["event",C.a5(["name",p.h(0,j)],v,u)],v,q)],v,u),C.a5(["id",n,"component","Text","text",p.h(0,"_rotuloAcao")],v,u)],t))}D.c.v(s,m)}return C.a([C.a5(["version","1.0","createSurface",C.a5(["surfaceId",i,"catalogId",y.a],v,v)],v,u),C.a5(["version","1.0","updateComponents",C.a5(["surfaceId",i,"components",s],v,x.K)],v,u)],t)},
eJp(d,e,f,g,h){if(!f)return"Firebase AI desligado no Remote Config. Padrao seguro: desligado para nao gastar quota."
return"Firebase ainda nao configurado nesta build. Falta google-services.json no Android ou GoogleService-Info.plist no iOS."},
aZH(d){var w=0,v=C.l(x.S),u,t,s,r,q
var $async$aZH=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:w=3
return C.b(C.bm(),$async$aZH)
case 3:s=f
r=Date.now()
q=A.e8G(new C.aL(r,0,!1))
r=s.a
t=J.P(r)
if(C.bh(t.h(r,"firebase_ai_professor_chamadas_dia_dia"))!==q){u=0
w=1
break}r=C.ew(t.h(r,"firebase_ai_professor_chamadas_dia"))
u=r==null?0:r
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$aZH,v)},
a3B(){var w=0,v=C.l(x.H),u,t,s,r
var $async$a3B=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=2
return C.b(C.bm(),$async$a3B)
case 2:u=e
t=Date.now()
s=A.e8G(new C.aL(t,0,!1))
w=3
return C.b(A.aZH(null),$async$a3B)
case 3:r=e
w=4
return C.b(u.aQ("String","firebase_ai_professor_chamadas_dia_dia",s),$async$a3B)
case 4:w=5
return C.b(u.aQ("Int","firebase_ai_professor_chamadas_dia",r+1),$async$a3B)
case 5:return C.j(null,v)}})
return C.k($async$a3B,v)},
e8G(d){return""+C.cH(d)+"-"+D.b.aN(D.m.n(C.cA(d)),2,"0")+"-"+D.b.aN(D.m.n(C.d9(d)),2,"0")},
eIy(d,e,f){var w=null
return C.dl(D.L,w,new A.dD9(f,e),w,d,!0,!0,!0,w,w,w,!1,!1,x.H)},
dK2:function dK2(){},
a9X:function a9X(d,e,f){this.c=d
this.d=e
this.a=f},
aj4:function aj4(d){var _=this
_.f=_.e=_.d=$
_.r=d
_.w=$
_.x="Cards locais prontos. Nenhuma quota foi gasta para montar esta tela."
_.y=!1
_.z=0
_.c=_.a=null},
cpH:function cpH(d){this.a=d},
cpG:function cpG(d,e){this.a=d
this.b=e},
cpE:function cpE(d){this.a=d},
cpI:function cpI(d){this.a=d},
cpF:function cpF(d,e){this.a=d
this.b=e},
cpD:function cpD(d){this.a=d},
cpt:function cpt(d,e){this.a=d
this.b=e},
cps:function cps(d,e){this.a=d
this.b=e},
cpw:function cpw(d,e){this.a=d
this.b=e},
cpx:function cpx(d,e,f){this.a=d
this.b=e
this.c=f},
cpu:function cpu(d){this.a=d},
cpv:function cpv(d){this.a=d},
cpy:function cpy(d){this.a=d},
cpz:function cpz(d,e,f){this.a=d
this.b=e
this.c=f},
cpA:function cpA(d,e){this.a=d
this.b=e},
cpB:function cpB(d){this.a=d},
cpC:function cpC(d){this.a=d},
dD9:function dD9(d,e){this.a=d
this.b=e},
dF4(d,e){return A.eJP(d,e)},
eJP(d,e){var w=0,v=C.l(x.N),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$dF4=C.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)A:switch(w){case 0:k=d.e
if(k.length===0){u=""
w=1
break}t=4
m=$.b_().b
m===$&&C.f()
w=7
return C.b(m.a0(k).aD(0,"*").bB(400).aF(0,D.dX),$async$dF4)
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
if(J.aq(n)!==0&&!J.A(n,"null")){u=n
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
return C.k($async$dF4,v)},
ecQ(d){var w=new C.aa(d,new A.dKv(new A.dKw()),C.a0(d).i("aa<1,c>")).a3(0,"\n\n")
return"ME EXPLIQUE \xb7 Direito Prime\nExplica\xe7\xe3o registrada em "+new C.aL(Date.now(),0,!1).hR().n(0)+"\n\n"+w+"\n"},
ePw(a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2={},a3=new C.aL(Date.now(),0,!1),a4=new A.dLl(),a5=new A.dLo(a4),a6=new A.dLs(),a7=x.s,a8=C.a([C.a([],a7)],x.l0)
a2.a=48
w=new A.dLq(a2,a8)
v=new A.dLp(a2,a8,new A.dLm())
v.$4$cinza$negrito$tamanho("Me Explique",0,!0,18)
a2.a+=20
v.$3$cinza$tamanho("Direito Prime, registrado em "+C.n(a4.$1(C.d9(a3)))+"/"+C.n(a4.$1(C.cA(a3)))+"/"+C.cH(a3)+", "+C.n(a4.$1(C.j4(a3)))+":"+C.n(a4.$1(C.kx(a3))),120,10)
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
k=new A.dLr(l)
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
k.$1("<< /Length "+D.fv.bF(g).length+" >>\nstream\n"+g+"\nendstream")}f=new C.Cc($.x8())
e=new A.dLn(f)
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
return f.aVX()},
aCl:function aCl(d,e,f){this.a=d
this.b=e
this.c=f},
dKw:function dKw(){},
dKv:function dKv(d){this.a=d},
dLl:function dLl(){},
dLo:function dLo(d){this.a=d},
dLm:function dLm(){},
dLs:function dLs(){},
dLq:function dLq(d,e){this.a=d
this.b=e},
dLp:function dLp(d,e,f){this.a=d
this.b=e
this.c=f},
dLr:function dLr(d){this.a=d},
dLn:function dLn(d){this.a=d},
eya(d){var w
switch(d){case"URL_RETRIEVAL_STATUS_UNSPECIFIED":w=B.aye
break
case"URL_RETRIEVAL_STATUS_SUCCESS":w=B.f3M
break
case"URL_RETRIEVAL_STATUS_ERROR":w=B.f3P
break
case"URL_RETRIEVAL_STATUS_PAYWALL":w=B.f3N
break
case"URL_RETRIEVAL_STATUS_UNSAFE":w=B.f3O
break
default:w=B.aye
break}return w},
elH(d){var w
switch(d){case"BLOCK_REASON_UNSPECIFIED":w=B.VX
break
case"SAFETY":w=B.aFP
break
case"BLOCKLIST":w=B.aFM
break
case"PROHIBITED_CONTENT":w=B.aFQ
break
case"IMAGE_SAFETY":w=B.aFN
break
case"OTHER":w=B.aFO
break
default:w=B.VX
break}return w},
epc(d){var w
switch(d){case"UNSPECIFIED":w=B.NG
break
case"STOP":w=B.b9c
break
case"MAX_TOKENS":w=B.b98
break
case"SAFETY":w=B.a1i
break
case"RECITATION":w=B.a1h
break
case"OTHER":w=B.b9a
break
case"MALFORMED_FUNCTION_CALL":w=B.b9d
break
case"BLOCKLIST":w=B.b92
break
case"PROHIBITED_CONTENT":w=B.b9i
break
case"SPII":w=B.b9b
break
case"IMAGE_SAFETY":w=B.b95
break
case"IMAGE_PROHIBITED_CONTENT":w=B.b9e
break
case"IMAGE_OTHER":w=B.b94
break
case"NO_IMAGE":w=B.b99
break
case"IMAGE_RECITATION":w=B.b9g
break
case"LANGUAGE":w=B.b97
break
case"UNEXPECTED_TOOL_CALL":w=B.b96
break
case"TOO_MANY_TOOL_CALLS":w=B.b93
break
case"MISSING_THOUGHT_SIGNATURE":w=B.b9h
break
case"MALFORMED_RESPONSE":w=B.b9f
break
case"UNKNOWN":w=B.NG
break
default:w=B.NG
break}return w},
en4(d){var w
switch(d){case"MODALITY_UNSPECIFIED":w=B.Zx
break
case"TEXT":w=B.aZE
break
case"IMAGE":w=B.aZD
break
case"VIDEO":w=B.aZF
break
case"AUDIO":w=B.aZB
break
case"DOCUMENT":w=B.aZC
break
default:w=B.Zx
break}return w},
erj(d){var w
switch(d){case"MEDIA_RESOLUTION_LOW":w=B.d4Z
break
case"MEDIA_RESOLUTION_MEDIUM":w=B.d5_
break
case"MEDIA_RESOLUTION_HIGH":w=B.d4Y
break
case"MEDIA_RESOLUTION_ULTRA_HIGH":w=B.d50
break
default:w=B.d4X
break}return w},
ePt(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="promptTokenCount",g="candidatesTokenCount",f="responseTokenCount",e="totalTokenCount",d="thoughtsTokenCount",a0="toolUsePromptTokenCount",a1="promptTokensDetails",a2="candidatesTokensDetails",a3="responseTokensDetails",a4="toolUsePromptTokensDetails",a5="cachedContentTokenCount",a6="cacheTokensDetails"
if(!x.G.b(a7))throw C.y(A.l3("UsageMetadata",a7))
A:{w=J.P(a7)
v=w.h(a7,h)
if(v==null)w.V(a7,h)
break A}B:{u=w.h(a7,g)
if(u==null)t=w.V(a7,g)
else t=!0
if(t)t=C.l0(u)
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
if(t){t=J.bB(o,A.dDE(),x.D)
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
if(t){t=J.bB(m,A.dDE(),x.D)
C.G(t,t.$ti.i("at.E"))
break G}break G}H:{k=w.h(a7,a4)
if(k==null)t=w.V(a7,a4)
else t=!0
if(t)t=x.j.b(k)
else t=!1
if(t){t=J.bB(k,A.dDE(),x.D)
C.G(t,t.$ti.i("at.E"))
break H}break H}I:{j=w.h(a7,a5)
if(j==null)w.V(a7,a5)
break I}J:{i=w.h(a7,a6)
if(i==null)w=w.V(a7,a6)
else w=!0
if(w)w=x.j.b(i)
else w=!1
if(w){w=J.bB(i,A.dDE(),x.D)
C.G(w,w.$ti.i("at.E"))
break J}break J}return new A.bSX()},
eGQ(d){var w,v="tokenCount"
if(!x.f.b(d))throw C.y(A.l3("ModalityTokenCount",d))
w=J.P(d)
A.en4(w.h(d,"modality"))
if(w.V(d,v)){C.e8(w.h(d,v))
return new A.P9()}else return new A.P9()},
ePn(d){var w,v,u,t,s,r="citationSources",q="citations"
A:{w=x.f.b(d)
v=!1
if(w){u=J.P(d)
t=u.h(d,r)
if(t==null)u=u.V(d,r)
else u=!0
if(u)v=x.j.b(t)}else t=null
if(v){v=w?t:J.w(d,r)
v=J.bB(x.W.a(v),A.eaP(),x.hm)
C.G(v,v.$ti.i("at.E"))
v=new A.at7()
break A}v=!1
if(w){u=J.P(d)
s=u.h(d,q)
if(s==null)u=u.V(d,q)
else u=!0
if(u)v=x.j.b(s)}else s=null
if(v){v=w?s:J.w(d,q)
v=J.bB(x.W.a(v),A.eaP(),x.hm)
C.G(v,v.$ti.i("at.E"))
v=new A.at7()
break A}v=C.aF(A.l3("CitationMetadata",d))}return v},
eGJ(d){var w,v
if(!x.f.b(d))throw C.y(A.l3("CitationSource",d))
w=J.P(d)
v=C.bh(w.h(d,"uri"))
C.ew(w.h(d,"startIndex"))
C.ew(w.h(d,"endIndex"))
if(v!=null)C.d6(v,0,null)
C.bh(w.h(d,"license"))
return new A.Vs()},
ePq(d){var w,v,u,t,s,r,q="searchEntryPoint",p="SearchEntryPoint",o="groundingChunks",n="groundingSupports",m="webSearchQueries",l=x.f
if(!l.b(d))throw C.y(A.l3("GroundingMetadata",d))
A:{w=J.P(d)
v=w.h(d,q)
if(v==null)u=w.V(d,q)
else u=!0
if(u){if(!l.b(v))C.aF(A.l3(p,v))
if(C.bh(J.w(v,"renderedContent"))==null)C.aF(A.l3(p,v))
break A}break A}B:{t=w.h(d,o)
if(t==null)l=w.V(d,o)
else l=!0
if(l)l=x.W.b(t)
else l=!1
if(l){l=J.bB(t,A.eIR(),x.kh)
C.G(l,l.$ti.i("at.E"))
break B}break B}C:{s=w.h(d,n)
if(s==null)l=w.V(d,n)
else l=!0
if(l)l=x.W.b(s)
else l=!1
if(l){l=x.mB
C.G(new C.e2(J.bB(s,A.eIS(),x.dN),l),l.i("J.E"))
break C}break C}D:{r=w.h(d,m)
if(r==null)l=w.V(d,m)
else l=!0
if(l)l=x.W.b(r)
else l=!1
if(l){l=J.fn(r,x.N)
C.G(l,l.$ti.i("J.E"))
break D}break D}return new A.bi6()},
eGL(d){var w,v,u,t=x.f
if(!t.b(d))throw C.y(A.l3("GroundingChunk",d))
w=J.P(d)
if(w.h(d,"web")!=null){v=w.h(d,"web")
if(!t.b(v))C.aF(A.l3("WebGroundingChunk",v))
u=J.P(v)
C.bh(u.h(v,"uri"))
C.bh(u.h(v,"title"))
C.bh(u.h(v,"domain"))}if(w.h(d,"maps")!=null){w=w.h(d,"maps")
if(!t.b(w))C.aF(A.l3("GoogleMapsGroundingChunk",w))
t=J.P(w)
C.bh(t.h(w,"uri"))
C.bh(t.h(w,"title"))
C.bh(t.h(w,"placeId"))}return new A.WG()},
eGM(d){var w,v,u,t=x.f
if(!t.b(d))throw C.y(A.l3("GroundingSupport",d))
A:{w=J.P(d)
v=w.h(d,"segment")
if(v==null)u=w.V(d,"segment")
else u=!0
if(u){if(!t.b(v))C.aF(A.l3("Segment",v))
t=J.P(v)
C.ew(t.h(v,"partIndex"))
C.ew(t.h(v,"startIndex"))
C.ew(t.h(v,"endIndex"))
C.bh(t.h(v,"text"))
t=new A.bCS()
break A}t=null
break A}if(t==null)return null
t=x.g.a(w.h(d,"groundingChunkIndices"))
if(t!=null)J.dw(t,x.S)
return new A.Ov()},
eGU(d){var w,v
if(!x.f.b(d))throw C.y(A.l3("UrlMetadata",d))
w=J.P(d)
v=C.bh(w.h(d,"retrievedUrl"))
if(v!=null)C.d6(v,0,null)
A.eya(w.h(d,"urlRetrievalStatus"))
return new A.a_K()},
ePs(d){var w
if(!x.f.b(d))throw C.y(A.l3("UrlContextMetadata",d))
w=x.A.a(J.w(d,"urlMetadata"))
if(w==null)w=[]
w=J.bB(w,A.eIT(),x.j2)
C.G(w,w.$ti.i("at.E"))
return new A.bSS()},
emL(d){var w
switch(d){case"LANGUAGE_UNSPECIFIED":w=B.XB
break
case"PYTHON":w=B.aR0
break
default:w=B.XB
break}return w},
esh(d){var w
switch(d){case"OUTCOME_UNSPECIFIED":w=B.amv
break
case"OUTCOME_OK":w=B.deb
break
case"OUTCOME_FAILED":w=B.dea
break
case"OUTCOME_DEADLINE_EXCEEDED":w=B.de9
break
default:w=B.amv
break}return w},
WC:function WC(d,e){this.a=d
this.b=e},
bgq:function bgq(){},
bgr:function bgr(){},
bgs:function bgs(){},
aaF:function aaF(d,e){this.a=d
this.b=e},
bSX:function bSX(){},
Ni:function Ni(d,e,f){this.a=d
this.d=e
this.e=f},
bCS:function bCS(){},
WG:function WG(){},
Ov:function Ov(){},
bi6:function bi6(){},
RF:function RF(d,e,f){this.c=d
this.a=e
this.b=f},
a_K:function a_K(){},
bSS:function bSS(){},
Q7:function Q7(){},
Ho:function Ho(d,e,f){this.c=d
this.a=e
this.b=f},
xH:function xH(d,e,f){this.c=d
this.a=e
this.b=f},
Ow:function Ow(d,e,f){this.c=d
this.a=e
this.b=f},
at7:function at7(){},
Vs:function Vs(){},
lD:function lD(d,e,f){this.c=d
this.a=e
this.b=f},
P9:function P9(){},
HE:function HE(d,e,f){this.c=d
this.a=e
this.b=f},
P4:function P4(d,e,f){this.c=d
this.a=e
this.b=f},
ass:function ass(){},
bgt:function bgt(d,e,f,g,h,i,j,k,l,m){var _=this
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
att:function att(d,e,f){this.c=d
this.a=e
this.b=f},
XI:function XI(d,e,f){this.c=d
this.a=e
this.b=f},
ezd(d){var w,v
if(!D.b.k(d,"/"))return new C.ajT(d,"models")
w=C.a(d.split("/"),x.s)
v=D.c.gN(w)
return new C.ajT(C.c3(w,1,null,x.N).a3(0,"/"),v)},
elB(d,e,f,g){return new A.b3Q(d,f,e,g)},
bKw:function bKw(d,e){this.a=d
this.b=e},
dSi:function dSi(d,e){this.a=d
this.b=e},
cfa:function cfa(d,e){this.a=d
this.b=e},
b3P:function b3P(){},
b3Q:function b3Q(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b3N:function b3N(){},
dQl:function dQl(d,e,f,g,h,i,j,k){var _=this
_.f=d
_.r=e
_.w=f
_.x=g
_.y=h
_.c=i
_.a=j
_.b=k},
bj8:function bj8(d,e,f){this.a=d
this.b=e
this.c=f},
ePo(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="role",h="parts"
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
p=J.bB(x.W.a(p),A.ebl(),x.j9)
p=C.G(p,p.$ti.i("at.E"))
p=new A.xs(q,p)
break A}p=!1
if(w){if(n==null)o=m?v:J.eH(d,i)
else o=!0
if(o)p=typeof n=="string"}if(p){p=new A.xs(C.be(w?n:J.w(d,i)),C.a([],x.ce))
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
p=J.bB(x.W.a(p),A.ebl(),x.j9)
p=C.G(p,p.$ti.i("at.E"))
p=new A.xs(j,p)
break A}p=C.aF(A.l3("Content",d))}return p},
ePr(b9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6="thoughtSignature",a7="level",a8="functionCall",a9="executableCode",b0="language",b1="codeExecutionResult",b2="inlineData",b3="mimeType",b4="fileData",b5="file_data",b6="file_uri",b7="mime_type",b8=x.G
if(!b8.b(b9)){C.n(b9)
return new A.RC(C.a5(["unhandled",b9],x.N,x.X),!1,a5)}w=J.d3(b9)
if(w.V(b9,"thought")){v=w.h(b9,"thought")
v.toString
C.kk(v)
u=v}else u=!1
if(w.V(b9,a6)){v=w.h(b9,a6)
v.toString
C.be(v)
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
if(q){q=A.erj(C.be(r?o:J.w(s,a7)))
break A}q=a5
break A}if(w.V(b9,a8)){n=w.h(b9,a8)
if(v.b(n)&&J.eH(n,"name")){w=J.P(n)
v=C.be(w.h(n,"name"))
b8=w.V(n,"args")?b8.a(w.h(n,"args")):C.H(x.N,x.X)
return new A.aw8(v,b8,C.bh(w.h(n,"id")),u,t)}else throw C.y(A.l3(a8,n))}if(w.V(b9,a9)){m=w.h(b9,a9)
if(v.b(m)){b8=J.d3(m)
b8=b8.V(m,b0)&&b8.V(m,"code")}else b8=!1
if(b8){b8=J.P(m)
return new A.avb(A.emL(C.be(b8.h(m,b0))),C.be(b8.h(m,"code")),u,t)}else throw C.y(A.l3(a9,m))}if(w.V(b9,b1)){l=w.h(b9,b1)
if(v.b(l)){b8=J.P(l)
k=b8.h(l,"outcome")
j=b8.h(l,"output")
if(typeof k=="string"&&x.x.b(j)){b8=A.esh(k)
return new A.ats(b8,j==null?"":j,u,t)}}throw C.y(A.l3(b1,l))}if(w.V(b9,b2)){i=w.h(b9,b2)
if(v.b(i)){b8=J.d3(i)
b8=b8.V(i,b3)&&b8.V(i,"data")}else b8=!1
if(b8){b8=J.P(i)
return new A.axc(C.be(b8.h(i,b3)),D.mZ.bF(C.be(b8.h(i,"data"))),C.iV(b8.h(i,"willContinue")),q,u,t)}else throw C.y(A.l3(b2,i))}B:{h=w.h(b9,"text")
if(h==null)b8=w.V(b9,"text")
else b8=!0
if(b8)b8=typeof h=="string"
else b8=!1
if(b8){g=w.h(b9,"speechMetadata")
C:{if(v.b(g)){b8=J.P(g)
b8=new A.bH1(C.bh(b8.h(g,"speaker")),C.bh(b8.h(g,"style")))
break C}b8=a5
break C}b8=new A.uP(h,b8,u,t)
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
if(b8){b8=new A.avn(d,e,q,u,t)
break B}b8=new A.dLe(b9).$0()
break B}return b8},
e5h(d){return new A.uP(d,null,null,null)},
xs:function xs(d,e){this.a=d
this.b=e},
b7V:function b7V(){},
dLe:function dLe(d){this.a=d},
nd:function nd(){},
RC:function RC(d,e,f){this.c=d
this.a=e
this.b=f},
uP:function uP(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
axc:function axc(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
aw8:function aw8(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
avn:function avn(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
avb:function avb(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
ats:function ats(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
eGI(d){var w,v,u,t,s,r,q,p,o,n,m,l="safetyRatings",k="citationMetadata",j="finishReason",i="finishMessage",h="groundingMetadata",g="urlContextMetadata"
if(!x.f.b(d))throw C.y(A.l3("Candidate",d))
w=J.d3(d)
if(w.V(d,"content")){v=w.h(d,"content")
v=A.ePo(v==null?C.TI(v):v)}else v=new A.xs(null,C.a([],x.ce))
A:{u=w.h(d,l)
if(u==null)t=w.V(d,l)
else t=!0
if(t)t=x.W.b(u)
else t=!1
if(t){t=J.bB(u,A.eaQ(),x.ev)
C.G(t,t.$ti.i("at.E"))
break A}break A}B:{s=w.h(d,k)
if(s==null)t=w.V(d,k)
else t=!0
if(t)t=s!=null
else t=!1
if(t){A.ePn(s)
break B}break B}C:{r=w.h(d,j)
if(r==null)t=w.V(d,j)
else t=!0
if(t)t=r!=null
else t=!1
if(t){t=A.epc(r)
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
if(n){A.ePq(o)
break E}break E}F:{m=w.h(d,g)
if(m==null)w=w.V(d,g)
else w=!0
if(w)w=m!=null
else w=!1
if(w){A.ePs(m)
break F}break F}return new A.Ni(v,t,p)},
eGR(d){var w,v,u,t,s,r="PromptFeedback",q=null,p="blockReason",o="blockReasonMessage"
if(!x.f.b(d))throw C.y(A.l3(r,d))
w=J.P(d)
if(w.gad(d))return new A.aaF(q,q)
v=w.h(d,"safetyRatings")
if(v!=null&&!x.W.b(v))throw C.y(A.l3(r,d))
if(x.W.b(v)){u=J.bB(v,A.eaQ(),x.ev)
C.G(u,u.$ti.i("at.E"))}A:{t=w.h(d,p)
if(t==null)u=w.V(d,p)
else u=!0
if(u)u=typeof t=="string"
else u=!1
if(u){u=A.elH(t)
break A}u=q
break A}B:{s=w.h(d,o)
if(s==null)w=w.V(d,o)
else w=!0
if(w)w=typeof s=="string"
else w=!1
if(w){w=s
break B}w=q
break B}return new A.aaF(u,w)},
eGS(d){var w,v,u,t,s="SafetyRating"
if(!x.f.b(d))throw C.y(A.l3(s,d))
w=J.P(d)
if(w.gad(d))return new A.Q7()
v=w.h(d,"blocked")
if(v!=null&&!C.hA(v))throw C.y(A.l3(s,d))
u=w.h(d,"category")
t=w.h(d,"probability")
if(u!=null)A.eGN(u)
if(t!=null)A.eGO(t)
C.iV(v)
return new A.Q7()},
eGO(d){var w
A:{if("UNSPECIFIED"===d||"HARM_PROBABILITY_UNSPECIFIED"===d){w=B.a1z
break A}if("NEGLIGIBLE"===d){w=B.bmh
break A}if("LOW"===d){w=B.bmf
break A}if("MEDIUM"===d){w=B.bmg
break A}if("HIGH"===d){w=B.bme
break A}w=B.a1z
break A}return w},
eGN(d){var w
switch(d){case"HARM_CATEGORY_UNSPECIFIED":w=B.a1y
break
case"HARM_CATEGORY_HARASSMENT":w=B.bm9
break
case"HARM_CATEGORY_HATE_SPEECH":w=B.bm7
break
case"HARM_CATEGORY_SEXUALLY_EXPLICIT":w=B.bmc
break
case"HARM_CATEGORY_DANGEROUS_CONTENT":w=B.bmb
break
case"HARM_CATEGORY_IMAGE_HATE":w=B.bm8
break
case"HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT":w=B.bma
break
case"HARM_CATEGORY_IMAGE_HARASSMENT":w=B.bm6
break
case"HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT":w=B.bmd
break
default:w=B.a1y
break}return w},
aup:function aup(){},
b9S:function b9S(){},
dQ2(d){return new A.avw(d)},
ePp(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=null,b1="message",b2="details",b3="metadata",b4="consumer"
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
h=!1}if(k){w=new A.axk(l)
break A}k=!1
if(v){if(i==null)if(h)j=u
else{u=J.eH(b5,b1)
j=u
h=!0}else j=!0
if(j)k="User location is not supported for the API use."===i}if(k){w=new A.aEY()
break A}l=b0
k=!1
if(v){if(i==null)if(h)j=u
else{u=J.eH(b5,b1)
j=u
h=!0}else j=!0
if(j)if(typeof i=="string"){C.be(i)
k=D.b.k(i.toLowerCase(),"quota")
l=i}}if(k){w=new A.aAv(l)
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
w=a3}w=new A.aCJ(C.be(w))
break A}w=!1
if(v){if(i==null)k=h?u:J.eH(b5,b1)
else k=!0
if(k)w=typeof i=="string"}if(w){w=new A.aCI(C.be(v?i:J.w(b5,b1)))
break A}w=C.aF(A.l3("server error",b5))}return w},
l3(d,e){return new A.avx("Unhandled format for "+d+": "+C.n(e))},
avw:function avw(d){this.a=d},
axk:function axk(d){this.a=d},
aEY:function aEY(){},
aCJ:function aCJ(d){this.a=d},
aAv:function aAv(d){this.a=d},
aCI:function aCI(d){this.a=d},
avx:function avx(d){this.a=d},
epd(d){var w,v,u=$.oq,t=(u==null?$.oq=$.GT():u).tt("[DEFAULT]"),s=new C.u5(t)
C.iA(t,$.GS(),!0)
t=s
u=t.a.a
w=u+"::googleai::true"
if($.dQ3.V(0,w)){u=$.dQ3.h(0,w)
u.toString
return u}v=new A.avv(t,t.X0(x.r),t.X0(x.kL),"global",!0,!1,u,"plugins.flutter.io/firebase_vertexai")
A.eQo("flutter-fire-ai","5.3.0")
$.dQ3.m(0,w,v)
return v},
avv:function avv(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j
_.b=k},
bH1:function bH1(d,e){this.a=d
this.b=e},
e0g(d){return $.e0f.bm(0,d.a.a,new A.be8(d))},
I_:function I_(d,e,f){var _=this
_.c=d
_.d=null
_.a=e
_.b=f},
be8:function be8(d){this.a=d},
be7:function be7(){},
b0Q:function b0Q(){},
b0V:function b0V(){},
b1i:function b1i(){},
b1j:function b1j(){},
erA(d){var w=$.b_F(),v=new A.P6(new A.avz(""),d)
$.lX().m(0,v,w)
v.b7k(d)
return v},
eF0(d,e,f){var w=null
switch(C.cg().a){case 0:return w
case 2:case 4:return w
case 5:return w
case 1:case 3:return w}},
eF7(d,e){switch(C.cg().a){case 0:return null
case 2:case 4:return null
case 5:case 1:case 3:return null}},
a2M:function a2M(d){this.a=d},
P6:function P6(d,e){var _=this
_.b=d
_.c=$
_.d=null
_.e=!1
_.a=e},
bpb:function bpb(d){this.a=d},
bpa:function bpa(d,e){this.a=d
this.b=e},
bpc:function bpc(d){this.a=d},
dyQ(d,e,f){var w,v,u,t=null
if(d==null)throw C.y(C.jO("channel-error",t,'Unable to establish connection on channel: "'+e+'".',t))
else{w=J.P(d)
if(w.gD(d)>1){v=w.h(d,0)
v.toString
C.be(v)
u=C.bh(w.h(d,1))
throw C.y(C.jO(v,w.h(d,2),u,t))}else if(!f&&w.gbz(d)&&w.h(d,0)==null)throw C.y(C.jO("null-error",t,"Host platform returned null value for non-null return value.",t))}return C.eQ(d)},
dWT(d,e){if(d==null)return[e]
return[d.a,d.b,d.c]},
dyE(d,e){if(d==null?e==null:d===e)return!0
if(typeof d=="number"&&typeof e=="number"){if(isNaN(d)&&isNaN(e))return!0
return!1}return J.A(d,e)},
aYj(d){var w,v,u
if(x.j.b(d))return C.e1(J.bB(d,A.eOQ(),x.X))
if(x.f.b(d)){for(w=J.dj(d),w=w.gS(w),v=0;w.t();){u=w.gC(w)
v+=(A.aYj(u.a)*31^A.aYj(u.b))>>>0}return v}w=typeof d=="number"
if(w&&isNaN(d))return D.m.gG(9221120237041091e3)
if(w&&d===0)return D.m.gG(0)
return J.aK(d)},
e0d(d,e){var w=new C.m_("dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckFlutterApi.getCustomToken"+(e.length!==0?"."+e:""),B.xb,null,x.q)
if(d==null)w.FL(null)
else w.FL(new A.be_(d))},
a8s:function a8s(d,e){this.a=d
this.b=e},
VT:function VT(d,e){this.a=d
this.b=e},
csM:function csM(){},
avz:function avz(d){this.b=d},
bdZ:function bdZ(){},
be_:function be_(d){this.a=d},
bTY:function bTY(){},
bTZ:function bTZ(){},
IM:function IM(d){this.a=d},
cn(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4){return new A.au7(l,s,v,a0,w)},
au7:function au7(d,e,f,g,h){var _=this
_.a=d
_.r=e
_.x=f
_.z=g
_.as=h},
equ(d,e,f,g,h,i,j,k,l){var w
C.xg(i,"other")
C.xg(d,"howMany")
w=D.l.a8(d)
if(w===d)d=w
switch(A.eqt(f,d,null).$0().a){case 0:return l
case 1:return h
case 2:return j
case 3:return e
case 4:return g
case 5:return i}},
eqt(d,e,f){var w,v,u,t,s
$.jC=e
w=$.eH0=f
$.k6=D.l.ac(e)
v=C.n(e)
u=D.b.cb(v,".")
w=u===-1?0:v.length-u-1
w=Math.min(w,3)
$.l1=w
t=C.e8(Math.pow(10,w))
w=D.m.a4(D.l.eN(e*t),t)
$.Gx=w
A.eIg($.l1,w)
s=A.dWR(d,A.ePQ(),new A.bk8())
if($.e0X==s){w=$.e0Y
w.toString
return w}else{w=$.dYk().h(0,s)
$.e0Y=w
$.e0X=s
w.toString
return w}},
bk8:function bk8(){},
cq(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new A.XF(l,f,i,n,s,q,k,h,p,j,m,e,d,g)},
XF:function XF(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
es8(d){return A.e23(d,new A.brh(),null,!1,!1,null)},
es9(d,e,f){return A.e23(e,new A.bri(),d,!0,!0,f)},
e23(a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=A.dWR(a2,A.ed0(),null)
a1.toString
w=$.dYj().h(0,a1)
v=w.e
u=$.dYd()
if(a7==null)a7=w.ay
t=a6?$.ek6().h(0,a7):null
if(t==null)t=a7
s=a3.$1(w)
r=w.r
if(s==null)r=new A.ayI(r,a4)
else{r=new A.ayI(r,a4)
new A.brg(w,new A.bI2(s),a5,t,a7,r).bFX()}q=r.b
p=r.a
o=r.d
n=r.c
m=r.e
l=D.l.ac(Math.log(m)/$.eiV())
k=r.ax
j=r.f
i=r.r
h=r.w
g=r.x
f=r.y
e=r.z
d=r.Q
a0=r.at
return new A.brf(p,q,n,o,e,d,r.as,a0,k,a5,i,h,g,f,j,m,l,s,a1,w,r.ay,new C.es(""),v.charCodeAt(0)-u)},
esa(d){return $.dYj().V(0,d)},
e24(d){var w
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
brf:function brf(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2){var _=this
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
brh:function brh(){},
bri:function bri(){},
brj:function brj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ayI:function ayI(d,e){var _=this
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
brg:function brg(d,e,f,g,h,i){var _=this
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
bI2:function bI2(d){this.a=d
this.b=0},
dU8(d){var w,v=d.length
if(v<3)return-1
w=d[2]
if(w==="-"||w==="_")return 2
if(v<4)return-1
v=d[3]
if(v==="-"||v==="_")return 3
return-1},
eHB(d){var w
if(d.length<5)return-1
w=d[4]
if(w==="-"||w==="_")return 4
return-1},
dV0(d){var w,v,u,t
if(d==null){if(A.ebE()==null)$.e8E="en_US"
w=A.ebE()
w.toString
return w}if(d==="C")return"en_ISO"
if(d.length<5)return d
v=A.dU8(d)
if(v===-1)return d
u=D.b.Z(d,0,v)
t=D.b.az(d,v+1)
if(t.length<=3)t=t.toUpperCase()
return u+"_"+t},
dWR(d,e,f){var w,v,u
if(e.$1(d))return d
w=[A.eNN(),A.eNQ(),A.eNP(),A.eNO(),new A.dNH(),new A.dNI(),new A.dNJ()]
for(v=0;v<7;++v){u=w[v].$1(d)
if(e.$1(u))return u}return(f==null?A.eNM():f).$1(d)},
eI2(d){throw C.y(C.d1('Invalid locale "'+d+'"',null))},
dVm(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
ecC(d){var w,v
if(d==="invalid")return"in"
w=d.length
if(w<2)return d
v=A.dU8(d)
if(v===-1)if(w<4)return d.toLowerCase()
else return d
return D.b.Z(d,0,v).toLowerCase()},
eO7(d){var w,v,u,t
if(d.length<10)return d
w=A.dU8(d)
if(w===-1)return d
v=D.b.Z(d,0,w)
u=D.b.az(d,w+1)
t=D.b.az(u,A.eHB(u)+1)
if(t.length<=3)t=t.toUpperCase()
return v+"_"+t},
dNH:function dNH(){},
dNI:function dNI(){},
dNJ:function dNJ(){},
eEe(){return B.dz},
eIg(d,e){if(e===0){$.dCb=0
return}while(D.m.a4(e,10)===0){e=D.l.eN(e/10);--d}$.dCb=e},
eCW(){if($.k6===1&&$.l1===0)return B.dF
return B.dz},
eCO(){if($.jC===1)return B.dF
return B.dz},
eCR(){if($.k6===0||$.jC===1)return B.dF
return B.dz},
eCS(){var w,v,u=$.jC
if(u===0)return B.RJ
if(u===1)return B.dF
if(u===2)return B.rK
if(D.c.k(C.a([3,4,5,6,7,8,9,10],x.t),D.l.a4($.jC,100)))return B.jT
w=J.iw(89,x.S)
for(v=0;v<89;++v)w[v]=v+11
if(D.c.k(w,D.l.a4($.jC,100)))return B.jt
return B.dz},
eD1(){var w,v=$.jC,u=D.l.a4(v,10)
if(u===1&&D.l.a4(v,100)!==11)return B.dF
if(u===2||u===3||u===4){w=D.l.a4(v,100)
w=!(w===12||w===13||w===14)}else w=!1
if(w)return B.jT
w=!0
if(u!==0)if(u!==5)if(u!==6)if(u!==7)if(u!==8)if(u!==9){v=D.l.a4(v,100)
v=v===11||v===12||v===13||v===14}else v=w
else v=w
else v=w
else v=w
else v=w
else v=w
if(v)return B.jt
return B.dz},
eD7(){var w,v=$.jC,u=D.l.a4(v,10)
if(u===1){w=D.l.a4(v,100)
w=!(w===11||w===71||w===91)}else w=!1
if(w)return B.dF
if(u===2){v=D.l.a4(v,100)
v=!(v===12||v===72||v===92)}else v=!1
if(v)return B.rK
if(u===3||u===4||u===9){v=x.t
v=!(D.c.k(C.a([10,11,12,13,14,15,16,17,18,19],v),D.l.a4($.jC,100))||D.c.k(C.a([70,71,72,73,74,75,76,77,78,79],v),D.l.a4($.jC,100))||D.c.k(C.a([90,91,92,93,94,95,96,97,98,99],v),D.l.a4($.jC,100)))}else v=!1
if(v)return B.jT
v=$.jC
if(v!==0&&D.l.a4(v,1e6)===0)return B.jt
return B.dz},
eD9(){var w,v,u=$.l1===0
if(u){w=$.k6
w=D.m.a4(w,10)===1&&D.m.a4(w,100)!==11}else w=!1
if(!w){w=$.Gx
w=D.m.a4(w,10)===1&&D.m.a4(w,100)!==11}else w=!0
if(w)return B.dF
w=!1
if(u){u=$.k6
v=D.m.a4(u,10)
if(v===2||v===3||v===4){u=D.m.a4(u,100)
u=!(u===12||u===13||u===14)}else u=w}else u=w
if(!u){u=$.Gx
w=D.m.a4(u,10)
if(w===2||w===3||w===4){u=D.m.a4(u,100)
u=!(u===12||u===13||u===14)}else u=!1}else u=!0
if(u)return B.jT
return B.dz},
eDh(){var w=$.k6
if(w===1&&$.l1===0)return B.dF
if(w!==0&&D.m.a4(w,1e6)===0&&$.l1===0)return B.jt
return B.dz},
eE0(){var w=$.k6
if(w===1&&$.l1===0)return B.dF
if((w===2||w===3||w===4)&&$.l1===0)return B.jT
if($.l1!==0)return B.jt
return B.dz},
eE1(){var w=$.jC
if(w===0)return B.RJ
if(w===1)return B.dF
if(w===2)return B.rK
if(w===3)return B.jT
if(w===6)return B.jt
return B.dz},
eE2(){if($.jC!==1)if($.dCb!==0){var w=$.k6
w=w===0||w===1}else w=!1
else w=!0
if(w)return B.dF
return B.dz},
eEr(){if($.jC===1)return B.dF
var w=$.k6
if(w!==0&&D.m.a4(w,1e6)===0&&$.l1===0)return B.jt
return B.dz},
eDw(){var w,v,u=$.l1===0
if(u){w=$.k6
w=w===1||w===2||w===3}else w=!1
v=!0
if(!w){if(u){w=D.m.a4($.k6,10)
w=!(w===4||w===6||w===9)}else w=!1
if(!w)if(!u){u=D.m.a4($.Gx,10)
u=!(u===4||u===6||u===9)}else u=!1
else u=v}else u=v
if(u)return B.dF
return B.dz},
eEK(){var w=$.k6,v=w!==0
if(!v||w===1)return B.dF
if(v&&D.m.a4(w,1e6)===0&&$.l1===0)return B.jt
return B.dz},
eEN(){var w=$.jC
if(w===1)return B.dF
if(w===2)return B.rK
if(w===3||w===4||w===5||w===6)return B.jT
if(w===7||w===8||w===9||w===10)return B.jt
return B.dz},
eFd(){var w,v=$.k6
if(!(v===1&&$.l1===0))w=v===0&&$.l1!==0
else w=!0
if(w)return B.dF
if(v===2&&$.l1===0)return B.rK
return B.dz},
eEE(){var w=$.k6
if(w===0||w===1)return B.dF
return B.dz},
eG0(){var w,v=$.dCb
if(v===0){w=$.k6
w=D.m.a4(w,10)===1&&D.m.a4(w,100)!==11}else w=!1
if(!w)v=D.m.a4(v,10)===1&&D.m.a4(v,100)!==11
else v=!0
if(v)return B.dF
return B.dz},
eCP(){var w=$.jC
if(w===0||w===1)return B.dF
return B.dz},
eGi(){if(D.l.a4($.jC,10)===1&&!D.c.k(C.a([11,12,13,14,15,16,17,18,19],x.t),D.l.a4($.jC,100)))return B.dF
var w=x.t
if(D.c.k(C.a([2,3,4,5,6,7,8,9],w),D.l.a4($.jC,10))&&!D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.l.a4($.jC,100)))return B.jT
if($.Gx!==0)return B.jt
return B.dz},
eGj(){var w,v,u=!0
if(D.l.a4($.jC,10)!==0){w=x.t
if(!D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.l.a4($.jC,100)))u=$.l1===2&&D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.m.a4($.Gx,100))}if(u)return B.RJ
u=$.jC
w=!0
if(!(D.l.a4(u,10)===1&&D.l.a4(u,100)!==11)){u=$.l1===2
if(u){v=$.Gx
v=D.m.a4(v,10)===1&&D.m.a4(v,100)!==11}else v=!1
if(!v)u=!u&&D.m.a4($.Gx,10)===1
else u=w}else u=w
if(u)return B.dF
return B.dz},
eGr(){if($.l1===0){var w=$.k6
w=D.m.a4(w,10)===1&&D.m.a4(w,100)!==11}else w=!1
if(!w){w=$.Gx
w=D.m.a4(w,10)===1&&D.m.a4(w,100)!==11}else w=!0
if(w)return B.dF
return B.dz},
eGv(){var w=$.jC
if(w===1)return B.dF
if(w===2)return B.rK
if(w===0||D.c.k(C.a([3,4,5,6,7,8,9,10],x.t),D.l.a4($.jC,100)))return B.jT
if(D.c.k(C.a([11,12,13,14,15,16,17,18,19],x.t),D.l.a4($.jC,100)))return B.jt
return B.dz},
eGW(){var w,v,u,t=$.k6,s=t===1
if(s&&$.l1===0)return B.dF
w=$.l1===0
v=!1
if(w){u=D.m.a4(t,10)
if(u===2||u===3||u===4){v=D.m.a4(t,100)
v=!(v===12||v===13||v===14)}}if(v)return B.jT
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
if(t)return B.jt
return B.dz},
eH4(){var w=$.k6,v=w!==0
if(!v||w===1)return B.dF
if(v&&D.m.a4(w,1e6)===0&&$.l1===0)return B.jt
return B.dz},
eGs(){var w,v,u,t,s
if($.k6===1&&$.l1===0)return B.dF
w=!0
if($.l1===0){v=$.jC
if(v!==0)if(v!==1){u=J.iw(19,x.S)
for(t=0;t<19;t=s){s=t+1
u[t]=s}w=D.c.k(u,D.l.a4($.jC,100))}else w=!1}if(w)return B.jT
return B.dz},
eHs(){var w,v,u,t=$.l1===0
if(t){w=$.k6
w=D.m.a4(w,10)===1&&D.m.a4(w,100)!==11}else w=!1
if(w)return B.dF
w=!1
if(t){v=$.k6
u=D.m.a4(v,10)
if(u===2||u===3||u===4){w=D.m.a4(v,100)
w=!(w===12||w===13||w===14)}}if(w)return B.jT
w=!0
if(!(t&&D.m.a4($.k6,10)===0)){if(t){v=D.m.a4($.k6,10)
v=v===5||v===6||v===7||v===8||v===9}else v=!1
if(!v)if(t){t=D.m.a4($.k6,100)
t=t===11||t===12||t===13||t===14}else t=!1
else t=w}else t=w
if(t)return B.jt
return B.dz},
eHI(){var w=$.jC,v=!0
if(w!==0)if(w!==1)w=$.k6===0&&$.Gx===1
else w=v
else w=v
if(w)return B.dF
return B.dz},
eHK(){var w,v=$.l1===0
if(v&&D.m.a4($.k6,100)===1)return B.dF
if(v&&D.m.a4($.k6,100)===2)return B.rK
if(v){w=D.m.a4($.k6,100)
w=w===3||w===4}else w=!1
if(w||!v)return B.jT
return B.dz},
eOn(d){return $.dYk().V(0,d)},
y5:function y5(d,e){this.a=d
this.b=e},
aBP:function aBP(d){this.a=d},
eFY(d){return C.en("0000-01-01T"+d)!=null},
eFD(d){return C.en(d+"T00:00:00Z")!=null},
dHG:function dHG(){},
dHH:function dHH(){},
dHF:function dHF(){},
dHI:function dHI(){},
oA:function oA(d,e,f){this.c=d
this.a=e
this.b=f},
e1q(d){var w,v=x.g.a(J.w(d,"prefixItems"))
if(v==null)return null
w=J.bB(v,new A.bl7(),x.X)
w=C.G(w,w.$ti.i("at.E"))
return w},
dQI(d){var w=C.c7(J.w(d,"minContains"))
return w==null?null:D.l.a8(w)},
bl7:function bl7(){},
esb(d){var w=J.w(d,"dependentRequired")
if(x.f.b(w))return J.ml(w,new A.brm(),x.N,x.bF)
return null},
brm:function brm(){},
j6(d){return d},
bBU(d,e){var w,v,u,t=J.w(d,e)
if(t==null)return null
if(C.hA(t)){w=x.N
v=x.X
if(t)d=C.H(w,v)
else{u=x.z
d=C.a5(["not",C.H(u,u)],w,v)}return d}return x.G.a(t)},
dRr(d,e){var w=J.w(d,e)
if(x.f.b(w))return J.ml(w,new A.bBT(),x.N,x.G)
return null},
bBT:function bBT(){},
bBI:function bBI(d,e){this.c=d
this.e=e},
bBJ:function bBJ(){},
eaH(d,e,f){var w,v,u,t,s,r,q,p,o,n,m={},l=J.P(d),k=C.bh(l.h(d,"$id"))
m.a=e
if(k!=null)if(!(D.b.cK(k,"/")&&D.b.cK(e.geJ(e),"/"+k))){w=e.aj(k)
m.a=w
v=w}else v=e
else v=e
f.$2(d,v)
u=new A.dCE(m,f)
t=new A.dCD(u)
for(v=x.G,s=0;s<4;++s){r=l.h(d,B.cp3[s])
if(r!=null&&v.b(r))for(q=J.aj(J.hm(r));q.t();){p=q.gC(q)
if(v.b(p))u.$1(p)}}for(s=0;s<10;++s){o=l.h(d,B.c_E[s])
if(v.b(o))u.$1(o)}for(v=x.j,s=0;s<4;++s){n=l.h(d,B.co_[s])
if(v.b(n))t.$1(n)}},
bBK:function bBK(d,e){this.a=d
this.b=e},
bBM:function bBM(d){this.a=d},
bBL:function bBL(d,e,f){this.a=d
this.b=e
this.c=f},
dCE:function dCE(d,e){this.a=d
this.b=e},
dCD:function dCD(d){this.a=d},
wX(d,e,f,g,h){if(C.hA(d)){if(!d)return new A.ti(!1,new I.lM(C.a([A.jR(B.ayg,"Schema is false",f)],x.d),x.Y),new A.mp(C.au(x.N),C.au(x.S)))
return new A.ti(!0,B.Fq,new A.mp(C.au(x.N),C.au(x.S)))}if(x.f.b(d))return A.Es(J.cY(d,x.N,x.X),e,f,g,h,null)
return new A.ti(!0,B.Fq,new A.mp(C.au(x.N),C.au(x.S)))},
aBQ(d,e,f){var w,v,u,t,s,r=null,q=null,p=null,o=q
if(o==null){u=x.G
o=new A.bBK(new A.bBI(C.H(x.N,u),new A.bBJ()),C.H(x.jJ,u))}w=o
try{u=w
t=p
if(t==null)t=C.d6("local://schema",0,null)
s=t.F0()
u.b.m(0,s,d)
u.bJe(d,s)
v=new A.ae7(d,f,t,u,B.akO,r,C.H(x.jJ,x.l7))
u=A.Es(d,e,C.a([],x.s),v,C.a([d],x.d),null)
return u.b}finally{if(q==null)w.toString}},
Es(c6,c7,c8,c9,d0,d1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=null,c2="$id",c3="$dynamicRef",c4=c9,c5=J.P(c6)
if(C.bh(c5.h(c6,c2))!=null){s=C.bh(c5.h(c6,c2))
s.toString
if(D.b.cK(s,"/")){s=c9.c
s=D.b.cK(s.geJ(s),"/"+C.n(C.bh(c5.h(c6,c2))))}else s=!1
if(!s){s=C.bh(c5.h(c6,c2))
s.toString
c4=c9.ali(c9.c.aj(s))}}s=x.G
r=C.G(d0,s)
r.push(c6)
q=x.d
w=C.a([],q)
p=d1==null?new A.mp(C.au(x.N),C.au(x.S)):d1
if(C.bh(c5.h(c6,"$schema"))!=null)try{o=C.bh(c5.h(c6,"$schema"))
o.toString
v=C.d6(o,0,c1)
u=c4.aIo(v)
if(u!=null){t=J.w(u,"$vocabulary")
if(x.f.b(t))c4=c4.aNl(J.cY(t,x.N,x.y))
else c4=c4.aNl(B.akO)}}catch(n){throw n}m=C.bh(c5.h(c6,c3))
if(m!=null){l=A.eun(c6,m,r,c4)
c5=x.N
if(l!=null){k=l.a
j=l.b
i=A.Es(k,c7,c8,c4.ali(j),r,c1)
J.e9(w,i.b)
p=p.cj(i.c)
c5=C.c9(c6,c5,x.X)
c5.H(0,c3)
if(c5.a!==0){h=A.Es(c5,c7,c8,c4,r,p)
J.e9(w,h.b)
p=p.cj(h.c)}c5=w
return new A.ti(J.aq(c5)===0,new I.lM(c5,x.Y),p)}else return new A.ti(!1,new I.lM(C.a([A.jR(B.UM,"Failed to resolve dynamic reference: "+m,c8)],q),x.Y),new A.mp(C.au(c5),C.au(x.S)))}g=C.bh(c5.h(c6,"$ref"))
if(g!=null){l=A.e3c(c6,g,c4.a,c4)
if(l!=null){k=l.a
j=l.b
i=A.Es(k,c7,c8,c4.ali(j),r,c1)
J.e9(w,i.b)
p=p.cj(i.c)
c5=C.c9(c6,x.N,x.X)
c5.H(0,"$ref")
if(c5.a!==0){h=A.Es(c5,c7,c8,c4,r,p)
J.e9(w,h.b)
p=p.cj(h.c)}c5=w
return new A.ti(J.aq(c5)===0,new I.lM(c5,x.Y),p)}else return new A.ti(!1,new I.lM(C.a([A.jR(B.UM,"Failed to resolve reference: "+g,c8)],q),x.Y),new A.mp(C.au(x.N),C.au(x.S)))}f=c5.h(c6,"if")
if(f!=null){e=A.wX(f,c7,c8,c4,r)
if(e.a){p=p.cj(e.c)
d=c5.h(c6,"then")
if(d!=null){a0=A.wX(d,c7,c8,c4,r)
J.e9(w,a0.b)
if(a0.a)p=p.cj(a0.c)}}else{a1=c5.h(c6,"else")
if(a1!=null){a2=A.wX(a1,c7,c8,c4,r)
J.e9(w,a2.b)
if(a2.a)p=p.cj(a2.c)}}}o=x.g
a3=o.a(c5.h(c6,"allOf"))
a3=a3==null?c1:J.dw(a3,x.X)
a4=x.j
if(a4.b(a3)){a5=C.a([],x.kb)
for(a6=C.N(a3),a3=new C.bi(a3,a3.gD(a3),a6.i("bi<b0.E>")),a6=a6.i("b0.E");a3.t();){a7=a3.d
if(a7==null)a7=a6.a(a7)
a8=A.wX(a7,c7,c8,c4,r)
J.e9(w,a8.b)
if(a8.a)a5.push(a8.c)}p=p.aTM(a5)}a3=o.a(c5.h(c6,"anyOf"))
a3=a3==null?c1:J.dw(a3,x.X)
if(a4.b(a3)){a9=C.a([],x.kb)
b0=C.a([],q)
for(q=C.N(a3),a3=new C.bi(a3,a3.gD(a3),q.i("bi<b0.E>")),q=q.i("b0.E"),b1=0;a3.t();){a7=a3.d
if(a7==null)a7=q.a(a7)
a8=A.wX(a7,c7,c8,c4,r)
if(a8.a){++b1
a9.push(a8.c)}else D.c.v(b0,a8.b)}if(b1===0)J.bf(w,A.jR(B.J1,c1,c8))
p=p.aTM(a9)}q=o.a(c5.h(c6,"oneOf"))
q=q==null?c1:J.dw(q,x.X)
if(a4.b(q)){for(a3=C.N(q),q=new C.bi(q,q.gD(q),a3.i("bi<b0.E>")),a3=a3.i("b0.E"),b2=c1,b1=0;q.t();){a7=q.d
if(a7==null)a7=a3.a(a7)
a8=A.wX(a7,c7,c8,c4,r)
if(a8.a){++b1
b2=a8.c}}if(b1!==1)J.bf(w,A.jR(B.J2,"Expected to match exactly one schema, but matched "+b1,c8))
else if(b2!=null)p=p.cj(b2)}b3=c5.h(c6,"not")
if(b3!=null)if(A.wX(b3,c7,c8,c4,r).a)J.bf(w,A.jR(B.ayD,c1,c8))
if(c5.V(c6,"const")){b4=c5.h(c6,"const")
if(!$.b0_().$2(c7,b4))J.bf(w,A.jR(B.ayn,"Value does not match const value "+C.n(b4),c8))}q=o.a(c5.h(c6,"enum"))
q=q==null?c1:J.dw(q,x.X)
if(q!=null)if(!q.aO(q,new A.bBO(c7)))J.bf(w,A.jR(B.ayv,"Value is not one of the allowed enum values",c8))
b5=A.euq(c6,c7,c8,c4,r)
J.e9(w,b5.b)
p=p.cj(b5.c)
if(s.b(c7)){b6=c5.h(c6,"unevaluatedProperties")
if(b6!=null){c5=x.N
b7=C.au(c5)
for(s=J.d3(c7),q=J.aj(s.gbW(c7));q.t();){o=q.gC(q)
a3=p.a
if(!a3.k(0,o)){a4=C.G(c8,c5)
a4.push(o)
a8=A.wX(b6,s.h(c7,o),a4,c4,r)
J.e9(w,a8.b)
if(a8.a){a4=a8.c
a3=a3.kR(a4.a)
a4=p.b.kR(a4.b)
p=new A.mp(a3,a4)}b7.E(0,o)}}p.a.v(0,b7)}}else if(a4.b(c7)){b8=c5.h(c6,"unevaluatedItems")
if(b8!=null){b9=C.au(x.S)
for(c5=J.P(c7),s=x.N,c0=0;c0<c5.gD(c7);++c0){q=p.b
if(!q.k(0,c0)){o=C.G(c8,s)
o.push(D.m.n(c0))
a8=A.wX(b8,c5.h(c7,c0),o,c4,r)
J.e9(w,a8.b)
if(a8.a){o=a8.c
a3=p.a.kR(o.a)
o=q.kR(o.b)
p=new A.mp(a3,o)}b9.E(0,c0)}}p.b.v(0,b9)}}c5=w
return new A.ti(J.aq(c5)===0,new I.lM(c5,x.Y),p)},
euq(a8,a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=y.H,a3=" is less than minimum of ",a4=A.eur(a8,a9),a5=C.a([],x.d),a6=J.P(a8),a7=a6.h(a8,"type")
if(a7!=null){A:{if(typeof a7=="string"){w=C.a([D.c.h9(B.af4,new A.bBQ(a7))],x.jf)
break A}if(x.j.b(a7)){w=J.bB(a7,new A.bBR(),x.h1).bo(0)
break A}w=C.a([],x.jf)
break A}if(w.length!==0)if(!(D.c.k(w,B.OR)&&a4===B.ED))if(!D.c.k(w,a4)){a6=new C.aa(w,new A.bBS(),C.a0(w).i("aa<1,c>")).a3(0," or ")
a5.push(A.jR(B.ayh,"Value `"+C.n(a9)+"` is not of type `"+a6+"`",b0))
return new A.ti(!1,new I.lM(a5,x.Y),new A.mp(C.au(x.N),C.au(x.S)))}}switch(a4.a){case 0:return A.eup(a8,x.G.a(a9),b0,b1,b2)
case 1:return A.euo(a8,x.W.a(a9),b0,b1,b2)
case 2:if(b1.e.h(0,a2)===!0){w=C.c7(a6.h(a8,"maxLength"))
v=w==null?a1:D.l.a8(w)
w=!1
if(v!=null){C.be(a9)
w=(a9.length===0?D.hc:new C.jz(a9)).gD(0)>v
u=v}else u=a1
if(w)a5.push(A.jR(B.ayu,"String length "+(a9.length===0?D.hc:new C.jz(a9)).gD(0)+" exceeds maximum length of "+C.n(u),b0))
w=C.c7(a6.h(a8,"minLength"))
t=w==null?a1:D.l.a8(w)
w=!1
if(t!=null){C.be(a9)
w=(a9.length===0?D.hc:new C.jz(a9)).gD(0)<t
s=t}else s=a1
if(w)a5.push(A.jR(B.ayt,"String length "+(a9.length===0?D.hc:new C.jz(a9)).gD(0)+a3+C.n(s),b0))
r=C.bh(a6.h(a8,"pattern"))
if(r!=null){w=C.S(r,!0,!1,!1,!1)
C.be(a9)
if(!w.b.test(a9))a5.push(A.jR(B.ayw,'String does not match pattern "'+r+'"',b0))}}q=C.bh(a6.h(a8,"format"))
if(q!=null){a6=b1.b
p=q}else{p=a1
a6=!1}if(a6){o=$.ejZ().h(0,p)
if(o!=null&&!o.$1(C.be(a9)))a5.push(A.jR(B.ayC,'String does not match format "'+C.n(p)+'"',b0))}break
case 3:case 4:if(b1.e.h(0,a2)===!0){C.hI(a9)
n=C.c7(a6.h(a8,"multipleOf"))
w=!1
if(n!=null){m=A.dPx(A.e_q(D.l.n(a9)),A.e_q(D.l.n(n)))
l=m.a
k=l.a.a4(0,m.b.a)
j=$.dX_()
w=new A.po(k,l.b).ab(0,j)
w=w!==0
i=n}else i=a1
if(w)a5.push(A.jR(B.ayB,C.n(a9)+" is not a multiple of "+C.n(i),b0))
h=C.c7(a6.h(a8,"maximum"))
if(h!=null){w=a9>h
u=h}else{u=a1
w=!1}if(w)a5.push(A.jR(B.ayy,C.n(a9)+" exceeds maximum of "+C.n(u),b0))
g=C.c7(a6.h(a8,"exclusiveMaximum"))
if(g!=null){w=a9>=g
f=g}else{f=a1
w=!1}if(w)a5.push(A.jR(B.ayA,C.n(a9)+" exceeds exclusive maximum of "+C.n(f),b0))
e=C.c7(a6.h(a8,"minimum"))
if(e!=null){w=a9<e
s=e}else{s=a1
w=!1}if(w)a5.push(A.jR(B.ayx,C.n(a9)+a3+C.n(s),b0))
d=C.c7(a6.h(a8,"exclusiveMinimum"))
if(d!=null){a6=a9<=d
a0=d}else{a0=a1
a6=!1}if(a6)a5.push(A.jR(B.ayz,C.n(a9)+" is less than exclusive minimum of "+C.n(a0),b0))}break
case 5:case 6:break}return new A.ti(a5.length===0,new I.lM(a5,x.Y),new A.mp(C.au(x.N),C.au(x.S)))},
eup(a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=C.a([],x.d),a3=x.N,a4=new A.mp(C.au(a3),C.au(x.S))
if(a8.e.h(0,y.H)===!0){w=J.P(a5)
v=C.c7(w.h(a5,"minProperties"))
u=v==null?a1:D.l.a8(v)
if(u!=null){v=J.aq(J.iE(a6))<u
t=u}else{t=a1
v=!1}if(v)a2.push(A.jR(B.ayk,"There should be at least "+C.n(t)+" properties. Only "+J.aq(J.iE(a6))+" were found",a7))
v=C.c7(w.h(a5,"maxProperties"))
s=v==null?a1:D.l.a8(v)
if(s!=null){v=J.aq(J.iE(a6))>s
r=s}else{r=a1
v=!1}if(v)a2.push(A.jR(B.ayl,"Exceeded maxProperties limit of "+C.n(r)+" ("+J.aq(J.iE(a6))+")",a7))
w=x.g.a(w.h(a5,"required"))
w=w==null?a1:J.dw(w,a3)
w=J.aj(w==null?D.t:w)
v=J.d3(a6)
while(w.t()){q=w.gC(w)
if(!v.V(a6,q))a2.push(A.jR(B.J0,'Required property "'+q+'" is missing',a7))}p=A.esb(a5)
if(p!=null)for(w=new C.bt(p,C.N(p).i("bt<1,2>")).gS(0);w.t();){o=w.d
q=o.a
if(v.V(a6,q))for(n=J.aj(o.b);n.t();){m=n.gC(n)
if(!v.V(a6,m))a2.push(A.jR(B.ayi,'Property "'+m+'" is required because property "'+q+'" is present.',a7))}}}l=A.dRr(a5,"dependentSchemas")
if(l!=null)for(w=new C.bt(l,C.N(l).i("bt<1,2>")).gS(0),v=J.d3(a6);w.t();){o=w.d
if(v.V(a6,o.a)){k=A.wX(o.b,a6,a7,a8,a9)
D.c.v(a2,k.b)
q=k.c
n=a4.a.kR(q.a)
q=a4.b.kR(q.b)
a4=new A.mp(n,q)}}j=C.au(a3)
i=A.dRr(a5,"properties")
if(i!=null)for(w=new C.bt(i,C.N(i).i("bt<1,2>")).gS(0),v=J.d3(a6);w.t();){o=w.d
q=o.a
if(v.V(a6,q)){n=C.G(a7,a3)
n.push(q)
j.E(0,q)
k=A.Es(o.b,v.h(a6,q),n,a8,a9,a1)
D.c.v(a2,k.b)
q=k.c
n=a4.a.kR(q.a)
q=a4.b.kR(q.b)
a4=new A.mp(n,q)}}h=A.dRr(a5,"patternProperties")
if(h!=null)for(w=new C.bt(h,C.N(h).i("bt<1,2>")).gS(0),v=J.d3(a6);w.t();){o=w.d
g=C.S(o.a,!0,!1,!1,!1)
for(q=J.aj(v.gbW(a6)),n=g.b,m=o.b;q.t();){f=q.gC(q)
if(n.test(f)){e=C.G(a7,a3)
e.push(f)
j.E(0,f)
k=A.Es(m,v.h(a6,f),e,a8,a9,a1)
D.c.v(a2,k.b)
f=k.c
e=a4.a.kR(f.a)
f=a4.b.kR(f.b)
a4=new A.mp(e,f)}}}d=A.bBU(a5,"propertyNames")
if(d!=null)for(w=J.aj(J.iE(a6));w.t();){k=A.Es(d,w.gC(w),a7,a8,a9,a1)
D.c.v(a2,k.b)
v=k.c
q=a4.a.kR(v.a)
v=a4.b.kR(v.b)
a4=new A.mp(q,v)}for(w=J.d3(a6),v=J.aj(w.gbW(a6));v.t();){q=v.gC(v)
if(j.k(0,q))continue
a0=A.bBU(a5,"additionalProperties")
if(a0!=null){n=C.G(a7,a3)
n.push(q)
k=A.Es(a0,w.h(a6,q),n,a8,a9,a1)
if(!k.a)a2.push(A.jR(B.ayj,'Additional property "'+q+'" is not allowed.',n))
D.c.v(a2,k.b)
n=k.c
m=a4.a.kR(n.a)
n=a4.b.kR(n.b)
a4=new A.mp(m,n)
j.E(0,q)}}a4.a.v(0,j)
return new A.ti(a2.length===0,new I.lM(a2,x.Y),a4)},
euo(a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=y.H,e=null,d=" valid items, but found ",a0=C.a([],x.d),a1=C.au(x.S),a2=a6.e
if(a2.h(0,f)===!0){w=J.P(a3)
v=C.c7(w.h(a3,"minItems"))
u=v==null?e:D.l.a8(v)
if(u!=null){v=J.aq(a4)<u
t=u}else{t=e
v=!1}if(v)a0.push(A.jR(B.aym,"List has "+J.aq(a4)+" items, but must have at least "+C.n(t),a5))
v=C.c7(w.h(a3,"maxItems"))
s=v==null?e:D.l.a8(v)
if(s!=null){v=J.aq(a4)>s
r=s}else{r=e
v=!1}if(v)a0.push(A.jR(B.ayo,"List has "+J.aq(a4)+" items, but must have less than "+C.n(r),a5))
if(C.iV(w.h(a3,"uniqueItems"))===!0){q=C.jk($.b0_(),$.ejX(),x.X)
for(w=J.aj(a4);w.t();)if(!q.E(0,w.gC(w))){a0.push(A.jR(B.ayp,"List contains duplicate items",a5))
break}}}p=A.bBU(a3,"contains")
if(p!=null){o=C.a([],x.t)
for(w=J.P(a4),n=0;n<w.gD(a4);++n)if(A.wX(p,w.h(a4,n),a5,a6,a7).a)o.push(n)
for(w=o.length,m=0;m<o.length;o.length===w||(0,C.I)(o),++m)a1.E(0,o[m])
if(a2.h(0,f)===!0){l=o.length
if(l===0)if(A.dQI(a3)!=null){a2=A.dQI(a3)
a2.toString
a2=a2>0}else a2=!0
else a2=!1
if(a2)a0.push(A.jR(B.ayq,"Array does not contain a valid item",a5))
k=A.dQI(a3)
if(k!=null){a2=l<k
t=k}else{t=e
a2=!1}if(a2)a0.push(A.jR(B.ayr,"Array must contain at least "+C.n(t)+d+l,a5))
a2=C.c7(J.w(a3,"maxContains"))
j=a2==null?e:D.l.a8(a2)
if(j!=null){a2=l>j
r=j}else{r=e
a2=!1}if(a2)a0.push(A.jR(B.ays,"Array must contain at most "+C.n(r)+d+l,a5))}}i=A.e1q(a3)
if(i!=null){a2=J.P(a4)
w=x.N
n=0
for(;;){if(!(n<i.length&&n<a2.gD(a4)))break
a1.E(0,n)
v=C.G(a5,w)
v.push(D.m.n(n))
D.c.v(a0,A.wX(i[n],a2.h(a4,n),v,a6,a7).b);++n}}h=A.bBU(a3,"items")
if(h!=null){a2=A.e1q(a3)
g=a2==null?e:a2.length
if(g==null)g=0
for(a2=J.P(a4),w=x.N,n=g;n<a2.gD(a4);++n){a1.E(0,n)
v=C.G(a5,w)
v.push(D.m.n(n))
D.c.v(a0,A.wX(h,a2.h(a4,n),v,a6,a7).b)}}a2=A.dOH(a1,e)
return new A.ti(a0.length===0,new I.lM(a0,x.Y),a2)},
eur(d,e){if(x.f.b(e))return B.a4g
if(x.j.b(e))return B.a4d
if(typeof e=="string")return B.a4h
if(C.l0(e))return B.ED
if(typeof e=="number"){if(e%1===0)return B.ED
return B.OR}if(C.hA(e))return B.a4e
if(e==null)return B.a4f
throw C.y(C.aS("Unknown JSON type for value: "+C.n(e)))},
e3c(d,e,f,g){var w,v,u=g.c.aj(e)
try{w=g.aIo(u)
if(w==null)return null
return new C.Y(w,u)}catch(v){throw v}},
eun(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=A.e3c(d,e,D.c.gal(f),g)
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
if(C.bh(J.w(s,"$dynamicAnchor"))!==r)return l
for(v=f.length,q=g.d,p=0;p<f.length;f.length===v||(0,C.I)(f),++p){o=f[p]
if(C.bh(J.w(o,"$id"))!=null){n=A.eum(d,r,o)
if(n!=null){m=q.aYK(o)
if(m!=null)return new C.Y(n,m.aVu(0,r))}}}return l},
eum(d,e,f){var w={}
w.a=null
new A.bBN(w,C.au(x.G),e).$2$isRootOfResource(f,!0)
return w.a},
ae7:function ae7(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bBO:function bBO(d){this.a=d},
bBQ:function bBQ(d){this.a=d},
bBR:function bBR(){},
bBP:function bBP(d){this.a=d},
bBS:function bBS(){},
bBN:function bBN(d,e,f){this.a=d
this.b=e
this.c=f},
jR(d,e,f){var w,v=C.H(x.N,x.X)
v.m(0,"error",d.b)
w=C.a(f.slice(0),C.a0(f))
v.m(0,"path",w)
if(e!=null)v.m(0,"details",e)
return v},
aFe(d){return D.c.h9(B.c3m,new A.bTb(d))},
e5J(d){return J.dw(x.j.a(J.w(d,"path")),x.N)},
aFf(d){var w,v=J.P(d)
v=C.bh(v.h(d,"details"))!=null?C.n(C.bh(v.h(d,"details"))):A.aFe(d).b
w=A.e5J(d)
return v+" at path #root"+new C.aa(w,new A.bTc(),C.N(w).i("aa<b0.E,c>")).a3(0,"")},
hb:function hb(d,e){this.a=d
this.b=e},
bTb:function bTb(d){this.a=d},
bTc:function bTc(){},
dOH(d,e){var w=e==null?C.au(x.N):e
return new A.mp(w,d)},
mp:function mp(d,e){this.a=d
this.b=e},
ti:function ti(d,e,f){this.a=d
this.b=e
this.c=f},
eQj(d){var w,v
if($.x_===0||$.aZ9!==0)return
w=d.r
v=$.ebz
if(w!==v){d.r=v
w=d.w
w===$&&C.f()
$.dEx=new A.b42(d,w,d.x,$.dEx)}},
eQi(){var w,v,u=$.dEx
$.dEx=null
while(u!=null){w=u.a
v=w.w
v===$&&C.f()
if(J.A(v,u.b))w.x=u.c
u=u.d}},
dH5(){var w,v,u,t,s,r,q,p=$.x_
if(p>1){$.x_=p-1
return}w=null
v=!1
A.eQi()
while(p=$.dEy,p!=null){u=p
$.dEy=null
$.aZ9=$.aZ9+1
while(u!=null){r=u.d
u.d=null
u.e&=4294967293
if((u.e&8)===0&&u.aTV())try{u.alT()}catch(q){t=C.a1(q)
s=C.ak(q)
if(!v){w=new A.Qo(t,s)
v=!0}}u=r}}$.aZ9=0
$.x_=$.x_-1
if(v){p=w
p.toString
A.dWF(p)}},
Cw(d){var w=$.x_
if(w>0)return d.$0()
$.ebz=$.eb2=$.eb2+1
$.x_=w+1
try{w=d.$0()
return w}finally{A.dH5()}},
Qo:function Qo(d,e){this.a=d
this.b=e},
zn(d,e){var w=null,v=$.dIk
$.aqC=$.aqC+1
return new A.a62(d,w,w,w,v-1,w,w,B.au0,w,e.i("a62<0>"))},
a62:function a62(d,e,f,g,h,i,j,k,l,m){var _=this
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
_.Kx$=i
_.tT$=j
_.c0E$=k
_.nq$=l
_.$ti=m},
aI0:function aI0(){},
afK:function afK(){},
e_R(d,e){$.aqC=$.aqC+1
return new A.auO(d,null,null)},
auO:function auO(d,e,f){var _=this
_.a=d
_.d=_.c=null
_.e=32
_.f=e
_.nq$=f},
bbO:function bbO(d,e){this.a=d
this.b=e},
aJT:function aJT(){},
aCV:function aCV(){},
aCW:function aCW(){},
dNu(){throw C.y(C.hX("Cycle detected"))},
eTa(){throw C.y(C.hX("Out-of-order effect"))},
dWF(d){throw C.y(d)},
b42:function b42(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
axV:function axV(){},
bqL:function bqL(){var _=this
_.a=$
_.c=_.b=null
_.d=$
_.f=_.e=null
_.r=$
_.w=null},
qU:function qU(){},
bwU:function bwU(d){this.a=d},
bwV:function bwV(d,e){this.a=d
this.b=e},
bwW:function bwW(d){this.a=d},
r_(d,e,f){var w=null
$.aqC=$.aqC+1
return new A.Ez(w,w,w,B.aN3,d,w,w,B.au0,f.i("Ez<0>"))},
Ez:function Ez(d,e,f,g,h,i,j,k,l){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=!0
_.r=0
_.w=h
_.x=0
_.Kx$=i
_.tT$=j
_.c0E$=k
_.$ti=l},
alf:function alf(){},
eTE(d,e){var w=A.e36(d,!0)
try{w.aOO(w.cW(e))}finally{w.p()}},
elC(d,e,f){var w,v,u,t,s,r,q,p=C.au(x.N)
for(w=0;w<14;++w)p.E(0,e[w].a)
v=C.N(f).i("bs<1>")
u=v.i("J.E")
t=p.d1(C.cl(new C.bs(f,v),u))
s=C.cl(new C.bs(f,v),u).d1(p)
if(t.gbz(t)||s.gbz(s))throw C.y(C.aS("Basic catalog "+d+": functions without an implementation "+t.n(0)+", implementations the document does not declare "+s.n(0)+"."))
p=C.a([],x.hL)
for(w=0;w<14;++w){r=e[w]
v=r.a
u=f.h(0,v)
u.toString
q=new A.asv(u,v,r.b,r.c,r.d,r.e,r.f,null)
if(B.dM_.k(0,v)){v=$.dY7()
v.a.set(q,B.dLw)}p.push(q)}return p},
aZL(d){var w=d.ab(0,B.bR)
return x.G.a(D.S.bx(0,w>=0?'{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v1_0/common_types.json",\n  "title": "A2UI Common Types",\n  "description": "Common type definitions used across A2UI schemas.",\n  "$defs": {\n    "ComponentId": {\n      "type": "string",\n      "description": "The unique identifier for a component, used for both definitions and references within the same surface.",\n      "pattern": "^[\\\\p{XID_Start}_][\\\\p{XID_Continue}]*$"\n    },\n    "CallId": {\n      "type": "string",\n      "description": "The unique identifier for a function call."\n    },\n    "AccessibilityAttributes": {\n      "type": "object",\n      "description": "Attributes to enhance accessibility when using assistive technologies like screen readers or model understanding.",\n      "properties": {\n        "label": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of \'User ID\' or a button might be labeled \'Submit\'."\n        },\n        "description": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of \'Mute\' and a description of \'Silences notifications about this conversation\'."\n        },\n        "live": {\n          "type": "string",\n          "description": "Controls screen reader announcements for dynamic updates (WAI-ARIA aria-live). \'polite\' waits for user pause; \'assertive\' interrupts immediately for alerts.",\n          "enum": ["off", "polite", "assertive"],\n          "default": "off"\n        },\n        "hidden": {\n          "$ref": "#/$defs/DynamicBoolean",\n          "description": "Hides the element and its children from assistive technologies when true. Default is false."\n        }\n      },\n      "additionalProperties": false\n    },\n    "Extensions": {\n      "type": "object",\n      "description": "Optional extension metadata. Keys MUST be Unicode identifiers (UAX #31). Keys starting with \'a2ui_\' are reserved for official extensions.",\n      "patternProperties": {\n        "^[\\\\p{XID_Start}_][\\\\p{XID_Continue}]*$": {}\n      },\n      "additionalProperties": false\n    },\n    "ComponentCommon": {\n      "type": "object",\n      "properties": {\n        "id": {\n          "$ref": "#/$defs/ComponentId"\n        },\n        "@catalogId": {\n          "type": "string",\n          "description": "The catalog ID for this component, overriding any surface-level default catalogId."\n        },\n        "@accessibility": {\n          "$ref": "#/$defs/AccessibilityAttributes"\n        },\n        "@metadata": {\n          "type": "object",\n          "description": "Optional component-level metadata for vendor extensions.",\n          "properties": {\n            "extensions": {\n              "$ref": "#/$defs/Extensions"\n            }\n          },\n          "additionalProperties": false\n        }\n      },\n      "required": ["id"]\n    },\n    "Child": {\n      "$ref": "#/$defs/ComponentId",\n      "description": "A reference to a single child component ID."\n    },\n    "ChildList": {\n      "oneOf": [\n        {\n          "type": "array",\n          "description": "A static list of child component IDs.",\n          "items": {\n            "$ref": "#/$defs/ComponentId"\n          }\n        },\n        {\n          "type": "object",\n          "description": "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",\n          "properties": {\n            "componentId": {\n              "$ref": "#/$defs/ComponentId"\n            },\n            "path": {\n              "type": "string",\n              "description": "The path to the list of component property objects in the data model."\n            }\n          },\n          "required": ["componentId", "path"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "DataBinding": {\n      "type": "object",\n      "properties": {\n        "@path": {\n          "type": "string",\n          "description": "A JSON Pointer path to a value in the data model."\n        }\n      },\n      "required": ["@path"],\n      "additionalProperties": false\n    },\n    "DynamicValue": {\n      "description": "A value that can be a literal, a path, or a function call returning any type.",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "type": "number"\n        },\n        {\n          "type": "boolean"\n        },\n        {\n          "type": "array"\n        },\n        {\n          "type": "object",\n          "propertyNames": {\n            "not": {\n              "pattern": "^@([^@]|$)"\n            }\n          },\n          "not": {\n            "anyOf": [\n              {\n                "required": ["@path"]\n              },\n              {\n                "required": ["@call"]\n              }\n            ]\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicString": {\n      "description": "Represents a string",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicNumber": {\n      "description": "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",\n      "oneOf": [\n        {\n          "type": "number"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicBoolean": {\n      "description": "A boolean value that can be a literal, a path, or a function call returning a boolean or a validation result object (coerced to its \'valid\' boolean).",\n      "oneOf": [\n        {\n          "type": "boolean"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicStringList": {\n      "description": "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",\n      "oneOf": [\n        {\n          "type": "array",\n          "items": {\n            "type": "string"\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "FunctionCommon": {\n      "type": "object",\n      "description": "Baseline envelope properties common to all function calls. Function-specific argument schemas (\'args\') are defined individually by each function in the active catalog.",\n      "properties": {\n        "@call": {\n          "type": "string",\n          "description": "The name of the function to call."\n        },\n        "catalogId": {\n          "type": "string",\n          "description": "The catalog ID for this function, overriding any surface-level default catalogId."\n        }\n      },\n      "required": ["@call"]\n    },\n    "IndexSystemFunction": {\n      "type": "object",\n      "description": "Returns the 0-based index of the current item when rendering a dynamic list from a template. This function MUST ONLY be available when evaluating template items within a list context.",\n      "properties": {\n        "@call": {\n          "const": "@index"\n        },\n        "args": {\n          "type": "object",\n          "properties": {\n            "offset": {\n              "$ref": "#/$defs/DynamicNumber",\n              "description": "Optional. An offset to add to the 0-based index (e.g., 1 for 1-based indexing). Defaults to 0.",\n              "default": 0\n            }\n          },\n          "unevaluatedProperties": false\n        }\n      },\n      "required": ["@call"],\n      "unevaluatedProperties": false,\n      "returnType": "number"\n    },\n    "FunctionCall": {\n      "type": "object",\n      "description": "Invokes a named function, either a reserved system function (such as @index) or a catalog/agent function validated against its resolved catalog.",\n      "allOf": [\n        {\n          "$ref": "#/$defs/FunctionCommon"\n        },\n        {\n          "oneOf": [\n            {\n              "$ref": "#/$defs/IndexSystemFunction"\n            },\n            {\n              "type": "object",\n              "properties": {\n                "@call": {\n                  "type": "string",\n                  "pattern": "^[^@]"\n                },\n                "catalogId": {\n                  "type": "string"\n                },\n                "args": {\n                  "type": "object",\n                  "description": "Arguments passed to the function, validated against the resolved catalog\'s function schema when declared.",\n                  "additionalProperties": true\n                }\n              },\n              "required": ["@call"],\n              "additionalProperties": false\n            }\n          ]\n        }\n      ]\n    },\n    "CheckRule": {\n      "type": "object",\n      "description": "A single validation check rule applied to an input component. The condition function or path evaluates to a structured validation result object or a boolean (which is coerced to a validation result object).",\n      "properties": {\n        "condition": {\n          "description": "Path or function call evaluating to a structured validation result object or a boolean.",\n          "oneOf": [{"$ref": "#/$defs/DataBinding"}, {"$ref": "#/$defs/FunctionCall"}]\n        },\n        "message": {\n          "type": "string",\n          "description": "Optional error message. Overrides the default message returned by a condition function call; used as a fallback when a @path-bound ValidationResult omits message."\n        }\n      },\n      "required": ["condition"],\n      "additionalProperties": false\n    },\n    "Checkable": {\n      "type": "object",\n      "description": "Properties for components that support renderer-side checks.",\n      "properties": {\n        "@checks": {\n          "type": "array",\n          "description": "A list of validation check rules to perform on the component.",\n          "items": {\n            "$ref": "#/$defs/CheckRule"\n          }\n        }\n      }\n    },\n    "Action": {\n      "description": "Defines an interaction handler that can either trigger an agent-side event or execute a local renderer-side function.",\n      "oneOf": [\n        {\n          "type": "object",\n          "description": "Triggers an agent-side event.",\n          "properties": {\n            "event": {\n              "type": "object",\n              "description": "The event to dispatch to the agent.",\n              "properties": {\n                "name": {\n                  "type": "string",\n                  "description": "The name of the action to be dispatched to the agent."\n                },\n                "userMessage": {\n                  "$ref": "#/$defs/DynamicString",\n                  "description": "An optional human-readable message describing the action performed by the user, resolved by the renderer and included in the outbound action message."\n                },\n                "context": {\n                  "type": "object",\n                  "description": "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",\n                  "additionalProperties": {\n                    "$ref": "#/$defs/DynamicValue"\n                  }\n                }\n              },\n              "required": ["name"],\n              "additionalProperties": false\n            }\n          },\n          "required": ["event"],\n          "additionalProperties": false\n        },\n        {\n          "type": "object",\n          "description": "Executes a renderer or agent-side function.",\n          "properties": {\n            "functionCall": {\n              "$ref": "#/$defs/FunctionCall"\n            }\n          },\n          "required": ["functionCall"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "Surface": {\n      "title": "Surface Container Component",\n      "description": "The reserved canonical container component representing an A2UI surface. The Surface component is immutable and always has \'child\': \'root\'.",\n      "type": "object",\n      "allowedParents": [],\n      "properties": {\n        "component": {\n          "const": "Surface"\n        },\n        "child": {\n          "const": "root"\n        }\n      },\n      "additionalProperties": false\n    },\n    "FunctionResponse": {\n      "type": "object",\n      "description": "The return response matching a callAgentFunction or callRendererFunction invocation.",\n      "properties": {\n        "functionCallId": {\n          "$ref": "#/$defs/CallId",\n          "description": "The unique ID matching the initiating function call."\n        },\n        "value": {\n          "description": "The return value of the function. For functions with returnType \'void\', set value to null."\n        },\n        "error": {\n          "type": "object",\n          "description": "An error object indicating failure of the function execution.",\n          "properties": {\n            "code": {"type": "string"},\n            "message": {"type": "string"}\n          },\n          "required": ["code", "message"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["functionCallId"],\n      "oneOf": [{"required": ["value"]}, {"required": ["error"]}],\n      "additionalProperties": false\n    }\n  }\n}\n':'{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9/common_types.json",\n  "title": "A2UI Common Types",\n  "description": "Common type definitions used across A2UI schemas.",\n  "$defs": {\n    "ComponentId": {\n      "type": "string",\n      "description": "The unique identifier for a component, used for both definitions and references within the same surface."\n    },\n    "AccessibilityAttributes": {\n      "type": "object",\n      "description": "Attributes to enhance accessibility when using assistive technologies like screen readers.",\n      "properties": {\n        "label": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of \'User ID\' or a button might be labeled \'Submit\'."\n        },\n        "description": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of \'Mute\' and a description of \'Silences notifications about this conversation\'."\n        }\n      }\n    },\n    "ComponentCommon": {\n      "type": "object",\n      "properties": {\n        "id": {\n          "$ref": "#/$defs/ComponentId"\n        },\n        "accessibility": {\n          "$ref": "#/$defs/AccessibilityAttributes"\n        }\n      },\n      "required": ["id"]\n    },\n    "ChildList": {\n      "oneOf": [\n        {\n          "type": "array",\n          "description": "A static list of child component IDs.",\n          "items": {\n            "$ref": "#/$defs/ComponentId"\n          }\n        },\n        {\n          "type": "object",\n          "description": "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",\n          "properties": {\n            "componentId": {\n              "$ref": "#/$defs/ComponentId"\n            },\n            "path": {\n              "type": "string",\n              "description": "The path to the list of component property objects in the data model."\n            }\n          },\n          "required": ["componentId", "path"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "DataBinding": {\n      "type": "object",\n      "properties": {\n        "path": {\n          "type": "string",\n          "description": "A JSON Pointer path to a value in the data model."\n        }\n      },\n      "required": ["path"],\n      "additionalProperties": false\n    },\n    "DynamicValue": {\n      "description": "A value that can be a literal, a path, or a function call returning any type.",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "type": "number"\n        },\n        {\n          "type": "boolean"\n        },\n        {\n          "type": "array"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicString": {\n      "description": "Represents a string",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "string"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicNumber": {\n      "description": "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",\n      "oneOf": [\n        {\n          "type": "number"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "number"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicBoolean": {\n      "description": "A boolean value that can be a literal, a path, or a function call returning a boolean.",\n      "oneOf": [\n        {\n          "type": "boolean"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "boolean"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicStringList": {\n      "description": "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",\n      "oneOf": [\n        {\n          "type": "array",\n          "items": {\n            "type": "string"\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "array"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "FunctionCall": {\n      "type": "object",\n      "description": "Invokes a named function on the client.",\n      "properties": {\n        "call": {\n          "type": "string",\n          "description": "The name of the function to call."\n        },\n        "args": {\n          "type": "object",\n          "description": "Arguments passed to the function.",\n          "additionalProperties": {\n            "anyOf": [\n              {\n                "$ref": "#/$defs/DynamicValue"\n              },\n              {\n                "type": "object",\n                "description": "A literal object argument (e.g. configuration)."\n              }\n            ]\n          }\n        },\n        "returnType": {\n          "type": "string",\n          "description": "The expected return type of the function call.",\n          "enum": ["string", "number", "boolean", "array", "object", "any", "void"],\n          "default": "boolean"\n        }\n      },\n      "required": ["call"],\n      "oneOf": [{"$ref": "catalog.json#/$defs/anyFunction"}]\n    },\n    "CheckRule": {\n      "type": "object",\n      "description": "A single validation rule applied to an input component.",\n      "properties": {\n        "condition": {\n          "$ref": "#/$defs/DynamicBoolean"\n        },\n        "message": {\n          "type": "string",\n          "description": "The error message to display if the check fails."\n        }\n      },\n      "required": ["condition", "message"],\n      "additionalProperties": false\n    },\n    "Checkable": {\n      "type": "object",\n      "description": "Properties for components that support client-side checks.",\n      "properties": {\n        "checks": {\n          "type": "array",\n          "description": "A list of checks to perform. These are function calls that must return a boolean indicating validity.",\n          "items": {\n            "$ref": "#/$defs/CheckRule"\n          }\n        }\n      }\n    },\n    "Action": {\n      "description": "Defines an interaction handler that can either trigger a server-side event or execute a local client-side function.",\n      "oneOf": [\n        {\n          "type": "object",\n          "description": "Triggers a server-side event.",\n          "properties": {\n            "event": {\n              "type": "object",\n              "description": "The event to dispatch to the server.",\n              "properties": {\n                "name": {\n                  "type": "string",\n                  "description": "The name of the action to be dispatched to the server."\n                },\n                "context": {\n                  "type": "object",\n                  "description": "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",\n                  "additionalProperties": {\n                    "$ref": "#/$defs/DynamicValue"\n                  }\n                }\n              },\n              "required": ["name"],\n              "additionalProperties": false\n            }\n          },\n          "required": ["event"],\n          "additionalProperties": false\n        },\n        {\n          "type": "object",\n          "description": "Executes a local client-side function.",\n          "properties": {\n            "functionCall": {\n              "$ref": "#/$defs/FunctionCall"\n            }\n          },\n          "required": ["functionCall"],\n          "additionalProperties": false\n        }\n      ]\n    }\n  }\n}\n',null))},
x3(d,e){var w,v
if(d.length===0)return!1
w=e&&D.b.O(d,"@")?D.b.az(d,1):d
if(w.length===0)return!1
v=$.ejN()
return v.b.test(w)},
err(d,e){var w
if(x.f.b(d)){w=J.w(d,"version")
if(typeof w=="string"){if(w==="1.0"||w==="v1.0")return"1.0"
if(B.dL6.k(0,w))return w}}return e==="1.0"||e==="v1.0"?"1.0":e},
e1K(d,e){var w,v,u,t,s=x.f
if(!s.b(d))return null
for(w=J.P(d),v=0;v<6;++v){u=w.h(d,B.ccE[v])
if(s.b(u)){t=J.w(u,e)
if(typeof t=="string"&&t.length!==0)return t}}return null},
ero(d,e,f){var w
if(f)return d instanceof A.pa?d.b:"INVALID_FUNCTION_CALL"
if(d instanceof A.zG)return"CATALOG_NOT_FOUND"
if(!(d instanceof A.a41))if(d instanceof A.Uq){w=d.a
w=D.b.k(w,"Circular reference")||D.b.k(w,"Self-reference")}else w=!1
else w=!0
if(w)return"RECURSION_LIMIT_EXCEEDED"
if(d instanceof A.Uq)return"INTEGRITY_ERROR"
if(d instanceof A.Ur)return"STATE_ERROR"
if(d instanceof A.mm)return"EXECUTION_ERROR"
if(d instanceof A.lY)return A.erp(d,e)
return d.b},
erp(d,e){var w,v="VALIDATION_FAILED",u=d.b
if(u==="UNALLOWED_PARENT"||u==="UNALLOWED_CHILD"){w=!0
if(e!=="1.0")if(e!=="v1.0")w=A.dVd(e,"1.0")>=0
return w?u:v}u=d.f
return(u!=null&&u.length!==0?u:null)!=null?v:"SCHEMA_VALIDATION_FAILED"},
erq(d,e){var w
if(!B.dKO.k(0,e))return null
if(d instanceof A.lY){w=d.f
w=w!=null&&w.length!==0?w:null
return w==null?"/":w}if(d instanceof A.Un){w=d.f
w=w.length!==0?w:null
return w==null?"/":w}return"/"},
eNU(d){var w=J.w(d,"$ref")
return typeof w=="string"&&D.b.cK(w,"/$defs/DynamicBoolean")},
dVa(d,e){var w,v,u,t,s,r,q,p,o,n,m=x.f
if(!m.b(d))return e
if(A.eNU(d))return A.dV9(e)
if(e==null)return e
w=J.P(d)
v=w.h(d,"items")
if(m.b(v)&&x.j.b(e)){u=[]
for(m=J.aj(e),t=!1;m.t();){s=m.gC(m)
r=A.dVa(v,s)
if(r==null?s!=null:r!==s)t=!0
u.push(r)}return t?u:e}q=w.h(d,"properties")
if(m.b(q)&&m.b(e)){u=C.H(x.N,x.X)
for(m=J.dj(e),m=m.gS(m),w=J.P(q),t=!1;m.t();){p=m.gC(m)
o=p.a
n=w.h(q,o)
p=p.b
r=A.dVa(n,p)
if(r==null?p!=null:r!==p)t=!0
u.m(0,J.a3(o),r)}return t?u:e}return e},
ecT(d,e,f){if(d==null)return f
return J.A(d,e)},
a52(d,e){var w=$.dWW().x.h(0,d)
return new A.jJ(e,d,w.b,w.c,w.d)},
eJt(d,e,f,g){var w,v,u=null,t=A.e_4(f,"child"),s=t==null?D.b7:g.$1(t),r=J.P(f),q=!J.A(r.h(f,"isValid"),!1)?A.emX(f,"action"):u
switch(A.Nz(r.h(f,"variant"))){case"primary":w=C.cp(s,u,q,u)
break
case"borderless":w=C.dq(s,u,u,u,q,u,u)
break
default:w=C.fr(s,u,q,u)
break}v=!J.A(r.h(f,"isValid"),!1)?u:C.eQ(A.en0(f))
return v==null?w:C.o3(w,v)},
eJu(d,e,f,g){var w=null,v=A.e_4(f,"child")
return C.qj(new C.B(D.dN,v==null?w:g.$1(v),w),w,w,w,w)},
eJv(d,e,f,g){return A.ec_(D.B,f)},
eJw(d,e,f,g){return A.Nz(J.w(f,"axis"))==="vertical"?B.bXO:N.M6},
eJx(d,e,f,g){return A.ec_(D.F,f)},
Nz(d){var w,v=d instanceof A.lI?d.a:d
A:{if(typeof v=="string"){w=v
break A}if(typeof v=="number"){w=A.emW(v)
break A}if(C.hA(v)){w=C.n(v)
break A}w=null
break A}return w},
emZ(d){var w,v=d instanceof A.lI?d.a:d
A:{if(typeof v=="number"){w=v
break A}w=null
break A}return w},
emY(d){var w,v=d instanceof A.lI?d.a:d
A:{if(C.hA(v)){w=v
break A}w=A.aFg(v)
break A}return w},
emW(d){var w
if(C.l0(d))return C.n(d)
if(d===0)return"0"
w=D.l.n(d)
return D.b.cK(w,".0")?D.b.Z(w,0,w.length-2):w},
emX(d,e){var w,v=J.w(d,e)
A:{if(x.hC.b(v)){w=v
break A}w=null
break A}return w},
e_4(d,e){var w,v=J.w(d,e)
A:{if(x.jn.b(v)){w=v
break A}w=null
break A}return w},
en_(d,e){var w,v=J.w(d,e)
A:{if(x.j.b(v)){w=J.fn(v,x.jn)
w=C.G(w,w.$ti.i("J.E"))
w.$flags=1
w=w
break A}w=B.abx
break A}return w},
en0(d){var w,v=J.w(d,"validationErrors")
A:{if(x.j.b(v)){w=J.fn(v,x.N)
w=C.G(w,w.$ti.i("J.E"))
w.$flags=1
w=w
break A}w=D.t
break A}return w},
eTv(d,e){var w,v,u=C.jA(e),t=u==null,s=t?null:u.geJ(u)
if(s==null)s=D.c.gN(e.split("?"))
if(!B.dLN.k(0,s))return null
w=d.aj(s)
v=C.H(x.N,x.z)
t=t?null:u.giT()
if(t!=null)v.v(0,t)
v.m(0,"janela","1")
return w.ul(0,v)},
dUN(d){var w=0,v=C.l(x.y),u,t
var $async$dUN=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:t=A.eTv(C.FO(),d)
if(t==null){u=!1
w=1
break}u=C.iX(t,D.eb,null)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$dUN,v)},
eSy(d){var w,v,u,t,s,r,q,p,o,n,m,l,k="responseModalities"
if(d==null)return!1
w=d.h(0,"generationConfig")
if(!J.A(d.h(0,"model"),"models/gemini-live-1")||!x.f.b(w))return!1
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
return l.b(v.h(w,k))&&J.mk(l.a(v.h(w,k)),"AUDIO")&&s&&J.A(J.w(u,"languageCode"),"pt-BR")&&t.b(q)&&J.A(J.w(q,"voiceName"),"Charon")&&t.b(p)&&J.A(J.w(p,"thinkingLevel"),"MINIMAL")&&t.b(o)&&J.A(J.w(o,"turnCoverage"),"TURN_INCLUDES_ONLY_ACTIVITY")&&t.b(n)&&t.b(m)&&t.b(d.h(0,"inputAudioTranscription"))&&t.b(d.h(0,"outputAudioTranscription"))},
b_B(){var w=0,v=C.l(x.oo),u,t=2,s=[],r,q,p,o,n
var $async$b_B=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(D.bB.hW(D.bB,C.dWi(),x.B),$async$b_B)
case 7:C.cm("chat_juridico")
w=8
return C.b(AG.ME(),$async$b_B)
case 8:r=e
q=r.a
p=r.b
u=new C.ajS(q,p)
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=B.dyz
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$b_B,v)},
dVC(){var w=0,v=C.l(x.R),u
var $async$dVC=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:u=D.cx
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$dVC,v)},
eQo(d,e){var w,v,u,t,s
if($.ea_)return
try{t=b.G
w=C.aY6(t.firebase_core)
if(w!=null&&"registerVersion" in w){v=C.aY6(t.sessionStorage)
u="flutterfire-"+d+"-"+e
t=v
if((t==null?null:C.axp(t,"getItem",u,null,x.X))==null){t=v
if(t!=null)C.axp(t,"setItem",u,e,x.X)
C.axp(w,"registerVersion",d,e,x.X)}$.ea_=!0}}catch(s){}},
dGv(d,e){C.dVg(d,e,"firebase_app_check")},
ebE(){var w=C.bh($.b9.h(0,B.dQV))
return w==null?$.e8E:w},
eeC(d){var w,v=$.nv
$.nv=null
try{w=d.$0()
return w}finally{$.nv=v}}},B,Aq,Ar,As,A2,A3,At,Au,Q,A4,I,Av,H,Aw,Ax,Ay,Az,AA,AB,AC,A5,A6,AD,V,AE,AF,AG,AH,W,X,AI,AJ,AK,R,AL,AM,AN,A7,AO,AP,A8,AQ,AR,AS,AT,A9,Y,Aa,AU,AV,AW,AX,AY,AZ,B_,K,L,Z,B0
J=c[1]
C=c[0]
D=c[2]
S=c[675]
F=c[123]
E=c[868]
Ab=c[843]
Ac=c[640]
M=c[780]
Ad=c[567]
Ae=c[354]
Af=c[365]
T=c[679]
Ag=c[356]
Ah=c[497]
Ai=c[789]
Aj=c[147]
Ak=c[388]
Al=c[456]
A_=c[711]
Am=c[473]
An=c[145]
A0=c[875]
Ao=c[371]
O=c[653]
Ap=c[849]
A1=c[869]
P=c[637]
U=c[844]
G=c[608]
N=c[851]
A=a.updateHolder(c[33],A)
B=c[34]
Aq=c[270]
Ar=c[414]
As=c[364]
A2=c[325]
A3=c[384]
At=c[829]
Au=c[495]
Q=c[246]
A4=c[739]
I=c[106]
Av=c[874]
H=c[202]
Aw=c[238]
Ax=c[680]
Ay=c[568]
Az=c[547]
AA=c[599]
AB=c[413]
AC=c[578]
A5=c[279]
A6=c[685]
AD=c[475]
V=c[229]
AE=c[234]
AF=c[178]
AG=c[28]
AH=c[203]
W=c[88]
X=c[536]
AI=c[542]
AJ=c[156]
AK=c[571]
R=c[506]
AL=c[565]
AM=c[537]
AN=c[221]
A7=c[546]
AO=c[319]
AP=c[746]
A8=c[383]
AQ=c[351]
AR=c[231]
AS=c[876]
AT=c[472]
A9=c[244]
Y=c[873]
Aa=c[708]
AU=c[513]
AV=c[782]
AW=c[871]
AX=c[167]
AY=c[183]
AZ=c[870]
B_=c[174]
K=c[347]
L=c[872]
Z=c[750]
B0=c[572]
A.mJ.prototype={
mT(d){var w,v,u=this,t=u.c
if(t===0)return u
w=!u.a
v=u.b
t=A.tj(t,v)
return new A.mJ(t===0?!1:w,v,t)},
bna(d){var w,v,u,t,s,r,q=this.c
if(q===0)return $.vi()
w=q+d
v=this.b
u=new Uint16Array(w)
for(t=q-1;t>=0;--t)u[t+d]=v[t]
s=this.a
r=A.tj(w,u)
return new A.mJ(r===0?!1:s,u,r)},
bnn(d){var w,v,u,t,s,r,q,p=this,o=p.c
if(o===0)return $.vi()
w=o-d
if(w<=0)return p.a?$.dXy():$.vi()
v=p.b
u=new Uint16Array(w)
for(t=d;t<o;++t)u[t-d]=v[t]
s=p.a
r=A.tj(w,u)
q=new A.mJ(r===0?!1:s,u,r)
if(s)for(t=0;t<d;++t)if(v[t]!==0)return q.am(0,$.Ui())
return q},
oK(d,e){var w,v,u,t,s,r=this
if(e<0)throw C.y(C.d1("shift-amount must be posititve "+e,null))
w=r.c
if(w===0)return r
v=D.m.ah(e,16)
if(D.m.a4(e,16)===0)return r.bna(v)
u=w+v+1
t=new Uint16Array(u)
A.e65(r.b,w,e,t)
w=r.a
s=A.tj(u,t)
return new A.mJ(s===0?!1:w,t,s)},
XQ(d,e){var w,v,u,t,s,r,q,p,o,n=this
if(e<0)throw C.y(C.d1("shift-amount must be posititve "+e,null))
w=n.c
if(w===0)return n
v=D.m.ah(e,16)
u=D.m.a4(e,16)
if(u===0)return n.bnn(v)
t=w-v
if(t<=0)return n.a?$.dXy():$.vi()
s=n.b
r=new Uint16Array(t)
A.eyT(s,w,e,r)
w=n.a
q=A.tj(t,r)
p=new A.mJ(q===0?!1:w,r,q)
if(w){if((s[v]&D.m.oK(1,u)-1)!==0)return p.am(0,$.Ui())
for(o=0;o<v;++o)if(s[o]!==0)return p.am(0,$.Ui())}return p},
ab(d,e){var w,v=this.a
if(v===e.a){w=A.bW_(this.b,this.c,e.b,e.c)
return v?0-w:w}return v?-1:1},
acC(d,e){var w,v,u,t=this,s=t.c,r=d.c
if(s<r)return d.acC(t,e)
if(s===0)return $.vi()
if(r===0)return t.a===e?t:t.mT(0)
w=s+1
v=new Uint16Array(w)
A.eyP(t.b,s,d.b,r,v)
u=A.tj(w,v)
return new A.mJ(u===0?!1:e,v,u)},
Yv(d,e){var w,v,u,t=this,s=t.c
if(s===0)return $.vi()
w=d.c
if(w===0)return t.a===e?t:t.mT(0)
v=new Uint16Array(s)
A.aGL(t.b,s,d.b,w,v)
u=A.tj(s,v)
return new A.mJ(u===0?!1:e,v,u)},
ag(d,e){var w,v,u=this,t=u.c
if(t===0)return e
w=e.c
if(w===0)return u
v=u.a
if(v===e.a)return u.acC(e,v)
if(A.bW_(u.b,t,e.b,w)>=0)return u.Yv(e,v)
return e.Yv(u,!v)},
am(d,e){var w,v,u=this,t=u.c
if(t===0)return e.mT(0)
w=e.c
if(w===0)return u
v=u.a
if(v!==e.a)return u.acC(e,v)
if(A.bW_(u.b,t,e.b,w)>=0)return u.Yv(e,v)
return e.Yv(u,!v)},
aW(d,e){var w,v,u,t,s,r,q,p=this.c,o=e.c
if(p===0||o===0)return $.vi()
w=p+o
v=this.b
u=e.b
t=new Uint16Array(w)
for(s=0;s<o;){A.e66(u[s],v,0,t,s,p);++s}r=this.a!==e.a
q=A.tj(w,t)
return new A.mJ(q===0?!1:r,t,q)},
aA9(d){var w,v,u,t
if(this.c<d.c)return $.vi()
this.aAa(d)
w=$.dSl.bS()-$.aeP.bS()
v=A.dSn($.dSk.bS(),$.aeP.bS(),$.dSl.bS(),w)
u=A.tj(w,v)
t=new A.mJ(!1,v,u)
return this.a!==d.a&&u>0?t.mT(0):t},
aHU(d){var w,v,u,t=this
if(t.c<d.c)return t
t.aAa(d)
w=A.dSn($.dSk.bS(),0,$.aeP.bS(),$.aeP.bS())
v=A.tj($.aeP.bS(),w)
u=new A.mJ(!1,w,v)
if($.dSm.bS()>0)u=u.XQ(0,$.dSm.bS())
return t.a&&u.c>0?u.mT(0):u},
aAa(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.c
if(f===$.e62&&d.c===$.e64&&g.b===$.e61&&d.b===$.e63)return
w=d.b
v=d.c
u=16-D.m.gDt(w[v-1])
if(u>0){t=new Uint16Array(v+5)
s=A.e60(w,v,u,t)
r=new Uint16Array(f+5)
q=A.e60(g.b,f,u,r)}else{r=A.dSn(g.b,0,f,f+2)
s=v
t=w
q=f}p=t[s-1]
o=q-s
n=new Uint16Array(q)
m=A.dSo(t,s,o,n)
l=q+1
k=r.$flags|0
if(A.bW_(r,q,n,m)>=0){k&2&&C.bL(r)
r[q]=1
A.aGL(r,l,n,m,r)}else{k&2&&C.bL(r)
r[q]=0}j=new Uint16Array(s+2)
j[s]=1
A.aGL(j,s+1,t,s,j)
i=q-1
while(o>0){h=A.eyQ(p,r,i);--o
A.e66(h,j,0,r,o,s)
if(r[i]<h){m=A.dSo(j,s,o,n)
A.aGL(r,l,n,m,r)
while(--h,r[i]<h)A.aGL(r,l,n,m,r)}--i}$.e61=g.b
$.e62=f
$.e63=w
$.e64=v
$.dSk.b=r
$.dSl.b=l
$.aeP.b=s
$.dSm.b=u},
gG(d){var w,v,u,t=new A.bW0(),s=this.c
if(s===0)return 6707
w=this.a?83585:429689
for(v=this.b,u=0;u<s;++u)w=t.$2(w,v[u])
return new A.bW1().$1(w)},
u(d,e){if(e==null)return!1
return e instanceof A.mJ&&this.ab(0,e)===0},
gDt(d){var w,v,u,t,s,r=this.c
if(r===0)return 0
w=this.b
v=r-1
u=w[v]
t=16*v+D.m.gDt(u)
if(!this.a)return t
if((u&u-1)!==0)return t
for(s=r-2;s>=0;--s)if(w[s]!==0)return t
return t-1},
a4(d,e){var w
if(e.c===0)throw C.y(B.Kh)
w=this.aHU(e)
if(w.a)w=e.a?w.am(0,e):w.ag(0,e)
return w},
aUH(d){var w,v
if(d<0)throw C.y(C.d1("Exponent must not be negative: "+d,null))
if(d===0)return $.Ui()
w=$.Ui()
for(v=this;d!==0;){if((d&1)===1)w=w.aW(0,v)
d=D.m.hX(d,1)
if(d!==0)v=v.aW(0,v)}return w},
gc3M(){var w,v
if(this.c<=3)return!0
w=this.a8(0)
if(!isFinite(w))return!1
v=this.ab(0,A.a0b(w))
return v===0},
a8(d){var w,v,u
for(w=this.c-1,v=this.b,u=0;w>=0;--w)u=u*65536+v[w]
return this.a?-u:u},
Fc(d){var w,v,u,t,s,r,q,p=this,o={},n=p.c
if(n===0)return 0
w=new Uint8Array(8);--n
v=p.b
u=16*n+D.m.gDt(v[n])
if(u>1024)return p.a?-1/0:1/0
if(p.a)w[7]=128
t=u-53+1075
w[6]=(t&15)<<4
w[7]=(w[7]|D.m.hX(t,4))>>>0
o.a=o.b=0
o.c=n
s=new A.bW2(o,p)
n=s.$1(5)
w[6]=w[6]|n&15
for(r=5;r>=0;--r)w[r]=s.$1(8)
q=new A.bW3(w)
if(J.A(s.$1(1),1))if((w[0]&1)===1)q.$0()
else if(o.b!==0)q.$0()
else for(r=o.c;r>=0;--r)if(v[r]!==0){q.$0()
break}return J.ob(D.bm.gd4(w)).getFloat64(0,!0)},
n(d){var w,v,u,t,s,r=this,q=r.c
if(q===0)return"0"
if(q===1){if(r.a)return D.m.n(-r.b[0])
return D.m.n(r.b[0])}w=C.a([],x.s)
q=r.a
v=q?r.mT(0):r
while(v.c>1){u=$.dXx()
if(u.c===0)C.aF(B.Kh)
t=v.aHU(u).n(0)
w.push(t)
s=t.length
if(s===1)w.push("000")
if(s===2)w.push("00")
if(s===3)w.push("0")
v=v.aA9(u)}w.push(D.m.n(v.b[0]))
if(q)w.push("-")
return new C.ee(w,x.hF).hN(0)},
$if9:1}
A.bjR.prototype={}
A.bjQ.prototype={}
A.a54.prototype={}
A.UY.prototype={
pZ(d){var w,v,u,t,s,r=this,q=null
for(w=d.length;v=r.b,v<w;){u=d[v]
if(r.c){if(u==="\\"){r.b=v+2
continue}if(u==='"')r.c=!1}else if(u==='"')r.c=!0
else if(u==="<"){t=$.arh()
if(v<0||v>w)C.aF(C.fy(v,0,w,q,q))
if(t.a_Y(d,v)!=null)return new A.a54(r.b)
s=D.b.az(d,r.b).toLowerCase()
if(!D.b.O("</a2ui-json>",s)){v=$.ei2()
v=v.b.test(s)}else v=!0
if(v)return new A.a54(q)}++r.b}return new A.a54(q)}}
A.b9X.prototype={}
A.b9W.prototype={}
A.duV.prototype={}
A.cxi.prototype={
aQu(d){var w,v=this
v.yY()
w=v.bzh(!1)
v.yY()
if(v.e<v.f)v.qm("unexpected text after the JSON value")
return w},
a1m(d,e){var w,v,u,t,s,r,q,p,o=this,n=o.f
if(o.e>=n)o.HX()
w=o.a
v=o.e
u=w[v]
if(u==="{")return o.bCR()
if(u==="[")return o.bd9()
if(u==='"')return o.aKL(!1,e)
if(u==="-"||A.eFE(u))return o.bCP()
for(t=0;t<3;++t){s=B.ckj[t]
r=s.a
q=null
p=s.b
q=p
s=v+r.length
if(s<=n&&D.b.e_(w,r,v)){o.e=s
return q}}o.qm("unexpected character '"+u+"'")},
bzh(d){return this.a1m(d,!1)},
aFJ(d){return this.ayA(new A.cxk(this,d),x.G)},
bCR(){return this.aFJ(null)},
ayA(d,e){var w=d.$0()
return w},
bIE(d){var w,v,u,t,s,r,q,p,o,n,m=this;++m.e
w=C.H(x.N,x.X)
for(t=m.a,s=m.f,r=d==="updateDataModel",q=d==="createSurface";;){m.yY()
p=m.e
if(p>=s){m.HX()
m.r=!0
return w}o=t[p]
if(o==="}"){m.e=p+1
return w}if(o!=='"')m.qm("expected a key")
v=m.aKL(!1,!m.w)
m.yY()
if(m.e>=s)m.HX()
if(t[m.e]!==":")m.qm("expected ':' after key '"+C.n(v)+"'");++m.e
m.yY()
if(!m.w)if(!(r&&J.A(v,"value"))){p=q&&J.A(v,"dataModel")
n=p}else n=!0
else n=!1
u=n
if(u)m.w=!0
try{p=m.e
o=p<s
if(o&&t[p]==="[")p=m.aw_(J.A(v,"children")&&!m.w,!1)
else if(o&&t[p]==="{")p=m.aFJ(v)
else p=m.a1m(!1,B.dLn.k(0,v)&&!m.w)
J.bo(w,v,p)}finally{if(u)m.w=!1}m.yY()
p=m.e
if(p>=s){m.HX()
m.r=!0
return w}o=t[p]
if(o===",")m.e=p+1
else if(o!=="}")m.qm("expected ',' or '}'")}},
aw_(d,e){return this.ayA(new A.cxj(this,e,d),x.W)},
bd9(){return this.aw_(!1,!1)},
bID(d,e){var w,v,u,t,s,r,q,p,o=this,n={},m=o.e,l=m+1
o.e=l
n.a=[]
n.b=0
n.c=l
w=new A.cxl(n,o,m)
for(l=o.a,u=o.f,t=!1;;t=!0){if(t){o.yY()
s=o.e
if(s>=u)return w.$0()
r=l[s]
if(r===",")o.e=s+1
else if(r!=="]")o.qm("expected ',' or ']'")}o.yY()
s=o.e
if(s>=u)return w.$0()
if(l[s]==="]"){o.e=s+1
return n.a}q=o.r
o.r=!1
v=null
if(e){try{v=o.a1m(!1,d)}catch(p){if(C.a1(p) instanceof A.duV)return w.$0()
else throw p}if(o.r)return w.$0()}else v=o.a1m(!1,d)
n.a.push(v)
if(o.r)continue
o.r=q
n.b=n.a.length
n.c=o.e}},
bxe(d){this.HX()
this.r=!0
return d},
bxd(d){return this.bxe(d,x.z)},
aKL(d,e){var w,v,u,t,s,r,q=this,p=++q.e,o=new C.es("")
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
continue}r=C.b7(D.b.Z(v,p+2,t),16)
if(r==null)q.qm("invalid unicode escape")
p=!1
if(r>=55296)if(r<=56319){p=$.ehw()
t=D.b.Z(v,q.e+6,w)
p=p.b.test(t)}if(p){q.e=w
p=w
continue}p=C.f4(r)
o.a+=p
q.e+=4
break A}q.qm("invalid escape '\\"+s+"'")}p=q.e+=2}q.HX()},
bCP(){var w,v,u,t,s,r=this,q=r.e,p=r.a
if(p[q]==="-"){w=q+1
r.e=w}else w=q
v=r.f
for(;;){if(w<v){w=p[w]
if(w==="0")u=0
else u=w<"0"?-1:1
if(u>=0){if(w==="9")u=0
else u=w<"9"?-1:1
u=u<=0}else u=!1
if(!u)w=C.ds("+-.eE",w,0)
else w=!0}else w=!1
if(!w)break
w=++r.e}t=D.b.Z(p,q,r.e)
s=C.b7(t,null)
if(s==null)s=C.uA(t)
if(s!=null){p=$.ej9()
p=!p.b.test(t)}else p=!0
if(p)r.qm("invalid number '"+t+"'")
if(!isFinite(s))r.qm("number '"+t+"' is out of range")
return s},
yY(){var w,v=this,u=v.f,t=v.a
for(;;){w=v.e
if(w<u){w=t[w]
w=C.ds(" \t\n\r",w,0)}else w=!1
if(!w)break;++v.e}},
HX(){this.qm("unexpected end of the JSON text")},
qm(d){return C.aF(C.eC("Invalid JSON: "+d,this.a,this.e))}}
A.boW.prototype={}
A.b9Y.prototype={
cbi(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=C.a([],x.ei)
for(w=d.length,v=0,u=!1;v<w;){t=C.eQ($.ek3().Dn(0,d,v))
s=t==null
r=s?null:t.b.index
if(r==null)r=w
if(!u&&r>v){q=A.eTs(i,d,v,r)
if(q!=null){v=q
u=!0
continue}}if(s)break
s=t.b
p=s.index
o=D.b.Z(d,v,p)
if(D.b.cK(o,"`")){n=C.S("`+$",!0,!1,!1,!1)
o=C.a6(o,n,"")}n=D.b.q(o)
m=$.dOc()
n=C.h3(n,m,"",0)
l=$.dOi()
k=D.b.q(C.h3(n,l,"",0))
n=$.dOp().b
if(n.test(k))k=""
if(k.length!==0)i.push(new A.FF(k))
s=p+s[0].length
j=new A.UY(s,s).pZ(d).a
if(j==null){s=D.b.q(D.b.az(d,s))
s=C.h3(s,m,"",0)
k=D.b.q(C.h3(s,l,"",0))
s=n.test(k)?"":k
p=$.ard()
i.push(new A.Ja(D.b.q(C.a6(s,p,"")),!1))
return i}s=D.b.q(D.b.Z(d,s,j))
s=C.h3(s,m,"",0)
k=D.b.q(C.h3(s,l,"",0))
s=n.test(k)?"":k
p=$.ard()
i.push(new A.Ja(D.b.q(C.a6(s,p,"")),!0))
s=$.arh()
if(j<0||j>w)C.aF(C.fy(j,0,w,null,null))
s=s.a_Y(d,j).b
v=s.index+s[0].length
for(;;){if(!(v<w&&d[v]==="`"))break;++v}}A.eaL(i,D.b.az(d,v))
return i},
bWs(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="PARSE_ERROR",l=A.dV6(d),k=$.ard(),j=D.b.q(C.a6(l,k,""))
if(J.aq(j)===0)throw C.y(A.dYH("The direct JSON block is empty.",n,m,n,d,n))
w=null
try{w=A.eQh(j)}catch(u){l=C.a1(u)
if(x.lW.b(l)){v=l
throw C.y(A.dYH("The direct JSON block is not JSON: "+J.Ul(v)+" at offset "+C.n(J.dYv(v))+".",n,m,n,d,n))}else throw u}l=o.a
if(l.length===0)C.aF(A.kI("Compiling direct JSON needs at least one catalog.",n,n,"CATALOG_ERROR",n,n))
t=o.d
if(t===$){l=A.aqp(l)
o.d!==$&&C.ba()
t=o.d=new A.boW(l)}l=C.a([],x.k)
k=J.aj(x.j.b(w)?w:[w])
s=x.d
r=t.a
q=x.G
while(k.t()){p=k.gC(k)
if(!q.b(p))C.aF(A.cG("A direct JSON payload must be a list of message objects, got "+J.b8(p).n(0)+".",n,"VALIDATION_FAILED",B.aE,n,n,n))
l.push(D.c.gd3(A.el1(C.a([p],s),r).a))}return l},
gtB(){return this.a}}
A.b9Z.prototype={
arp(){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.a,j=k.length
if(j===0)throw C.y(A.kI("A direct JSON prompt needs at least one catalog.",l,l,"CATALOG_ERROR",l,l))
w=A.aqp(k)
v=A.el2(w)
u=A.aZL(w)
t=C.a([],x.d)
for(s=x.G,r=0;r<j;++r){q=A.pi(k[r].gBP())
q.toString
t.push(s.a(q))}t.push(v)
p=A.eH3(u,t)
o=C.a(["### Agent to Renderer Schema:\n"+D.S.bi(v,l)],x.s)
n=J.w(p,"$defs")
if(x.f.b(n)&&J.cf(n))o.push("### Common Types Schema:\n"+D.S.bi(p,l))
m=w.ab(0,B.bR)>=0?"\nThe generated response MUST follow these rules:\n- The response can contain one or more A2UI JSON blocks.\n- Each A2UI JSON block MUST be wrapped in literal `<a2ui-json>` and `</a2ui-json>` tags (always include both the opening and closing tags; do NOT wrap the tags in backticks or replace the opening tag with a markdown code fence such as ```json).\n- Between or around these blocks, you can provide conversational text.\n- The JSON part MUST be a JSON array of A2UI messages, each following the provided A2UI JSON SCHEMA.\n- Top-Down Component Ordering: Within the `components` list of a message:\n    - The 'root' component MUST be the FIRST element.\n    - Parent components MUST appear before their child components.\n    This specific ordering allows the streaming parser to yield and render the UI incrementally as it arrives.\n- Component IDs MUST be identifiers made of letters, digits and underscores, not starting with a digit (UAX #31): `price_label` or `priceLabel` are valid, `price-label` and `1st_item` are NOT.\n":"\nThe generated response MUST follow these rules:\n- The response can contain one or more A2UI JSON blocks.\n- Each A2UI JSON block MUST be wrapped in literal `<a2ui-json>` and `</a2ui-json>` tags (always include both the opening and closing tags; do NOT wrap the tags in backticks or replace the opening tag with a markdown code fence such as ```json).\n- Between or around these blocks, you can provide conversational text.\n- The JSON part MUST be a JSON array of A2UI messages, each following the provided A2UI JSON SCHEMA.\n- Top-Down Component Ordering: Within the `components` list of a message:\n    - The 'root' component MUST be the FIRST element.\n    - Parent components MUST appear before their child components.\n    This specific ordering allows the streaming parser to yield and render the UI incrementally as it arrives.\n"
return m+"\n\n"+A.eHA(o)},
WI(d){var w,v,u=x.s,t=C.a([],u),s=d==null?this.a:C.a([d],x.Q),r=s.length,q=x.G,p=0
for(;p<s.length;s.length===r||(0,C.I)(s),++p){w=A.pi(s[p].gBP())
w.toString
w=C.a(["### Catalog Schema:\n"+D.S.bi(q.a(w),null)],u)
v=C.a(["---BEGIN A2UI JSON SCHEMA---"],u)
D.c.v(v,w)
v.push("---END A2UI JSON SCHEMA---")
t.push(D.c.a3(v,"\n\n"))}return D.c.a3(t,"\n\n")},
arq(){return this.WI(null)},
WJ(d){var w,v,u,t,s,r,q,p=C.a([],x.s)
for(w=this.b,v=w.length,u=x.G,t=0;t<v;++t){s=J.bB(w[t],A.eQ2(),u)
s=C.G(s,s.$ti.i("at.E"))
r=new C.es("")
q=new C.aMr("  ",0,r,[],C.aZM())
q.x5(s)
s=r.a
p.push("<a2ui-json>\n"+(s.charCodeAt(0)==0?s:s)+"\n</a2ui-json>")}return D.c.a3(p,"\n\n")},
arr(){return this.WJ(null)},
gtB(){return this.a}}
A.bd3.prototype={}
A.bsJ.prototype={
c7m(d,e,f){var w,v,u={}
u.a=null
w=new A.bsK(this,!0,d,new A.bsL(u,this,e))
try{v=w.$0()
return v}finally{u=u.a
if(u!=null)u.p()}}}
A.bHs.prototype={}
A.En.prototype={}
A.PR.prototype={}
A.FF.prototype={$iPR:1}
A.Ja.prototype={}
A.a4_.prototype={}
A.Hx.prototype={
gcba(){var w,v=this,u=$.ejL()
C.h5(v)
w=u.a.get(v)
if(w==null){w=D.c.cg(B.ctn,v.a,new A.b6d())
u.m(0,v,w)
u=w}else u=w
return u}}
A.b09.prototype={
boC(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=new A.b0a(),j=C.au(x.e)
for(w=this.a,v=x.Q,u=0;u<1;++u)j.E(0,A.aqp(C.a([w[u].a],v)))
t=C.a([],x.iK)
for(w=C.qx(B.ctm,0,x.lj),v=J.aj(w.a),w=w.b,s=new C.n7(v,w);s.t();){r={}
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
else if(!j.aO(0,new A.b0c(r,k))){j=C.au(x.N)
for(w=J.aj(r.a);w.t();)j.E(0,w.gC(w).a)
throw C.y(A.cG(j.a===1?"Example turn "+(m+1)+" is written in "+j.gd3(0)+", which no registered catalog targets.":"Example turn "+(m+1)+" mixes "+j.a3(0," and ")+", which no catalog accepts together.",l,"VALIDATION_FAILED",B.aE,l,l,l))}}return t}}
A.b0i.prototype={
b6Z(d,e,f,g){var w,v,u,t,s,r=this
r.bHN(r.d)
for(w=r.b,v=w.length,u=r.a,t=0;s=w.length,t<s;w.length===v||(0,C.I)(w),++t)A.eTE(u,w[t])
if(s!==0)r.f=A.eaY(r.e.c)},
bKa(d){return this.d},
bHN(d){return}}
A.bwh.prototype={
arp(){return""},
WI(d){return""},
arq(){return this.WI(null)},
WJ(d){return""},
arr(){return this.WJ(null)}}
A.abw.prototype={
cW(d){var w,v,u,t,s,r,q,p,o,n=J.kb(d)
if(n.length===0)return C.a([],x.s)
for(w=C.qx(n,0,x.i),v=J.aj(w.a),w=w.b,u=new C.n7(v,w);u.t();){t=u.c
t=t>=0?new C.Y(w+t,v.gC(v)):C.aF(C.eu())
s=t.a
r=null
q=t.b
r=q
p=s
this.biL(r,p)}o=C.au(x.N)
this.bqC(new A.bAm(this,n,o))
w=C.G(o,o.$ti.c)
return w},
aOO(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=C.cl(d,x.N),f=C.G(g,C.N(g).c)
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
m=A.dTk(new A.bAn(o,n))
l=C.a([],u)
k=v.h(0,r)
if(k==null)k=D.r
k=k.gS(k)
while(k.t()){j=k.gC(k)
if(q.V(0,j)&&!m.k(0,j))l.push(j)}D.c.ew(l)
if(l.length!==0)throw C.y(A.CN("Component '"+D.c.gN(l)+"' is not reachable from '"+n+"'",h,"INTEGRITY_ERROR",l,B.aE,h,h,h))
A.eDA(p,w,n)}i.aTH(new C.R(f,new A.bAo(i),C.a0(f).i("R<1>")))},
aTH(d){var w,v,u
for(w=C.cl(d,x.N),w=C.dc(w,w.r,C.N(w).c),v=w.$ti.c;w.t();){u=w.d
this.aBA(u==null?v.a(u):u)}},
p(){if(!this.f){var w=this.e
w===$&&C.f()
w.a.p()}this.aA6()},
bqD(d){var w,v,u=this,t=u.Q,s=t.length;++u.at
w=null
try{w=d.$0()}catch(v){u.bKL(s)
throw v}finally{if(--u.at===0){D.c.a6(t)
u.aA6()}}if(u.at===0)u.bLh()
return w},
bqC(d){return this.bqD(d,x.z)},
bLh(){var w,v=this.r
if(v.length===0)return
w=C.G(v,x.m4)
D.c.a6(v)
v=this.e
v===$&&C.f()
v.c8m(w)},
axZ(d,e){var w,v,u,t,s=this,r=null,q=d.b,p=!1
if(q!=null)if(!e){p=s.e
p===$&&C.f()
p=p.a.a.h(0,q)==null}if(p)throw C.y(A.cG("Function call '"+d.c+"' names surface '"+q+"', which does not exist.",r,"VALIDATION_FAILED",B.aE,r,r,r))
v=e||s.w.k(0,q)
u=q!=null&&v?s.aCs(q):r
w=new A.bA0(s,d,v,u)
if(u!=null){p=q
p.toString
t=s.e
t===$&&C.f()
p=t.a.a.h(0,p)!=null}else p=!0
if(p)return w.$0()
s.a2C(C.a([new A.pn(q,u.a,r,!1,r,r,r,d.a)],x.k))
try{w.$0()}finally{p=s.e
p===$&&C.f()
p.a.a6p(q)}},
biv(d){return this.axZ(d,!1)},
bdm(d,e,f){var w,v=d.b
A:{if(typeof v=="string"){if(!this.w.k(0,v)){w=this.e
w===$&&C.f()
w=w.a.a.h(0,v)==null&&this.aw5(v,e,f)}else w=!0
break A}if(v==null){w=!1
break A}w=null}return w},
bKL(d){var w
for(w=this.Q;w.length>d;)A.eaE(w.pop())},
o1(d){if(this.at>0)this.Q.push(d)},
aJJ(d,e){var w=this,v=w.w
if(v.k(0,d)===e)return
if(e){v.E(0,d)
w.o1(new A.bAh(w,d))}else{v.H(0,d)
w.o1(new A.bAi(w,d))}},
aJM(d,e){var w,v=this
if(!v.c||v.x.k(0,d)===e)return
w=v.x
if(e){w.E(0,d)
v.o1(new A.bAj(v,d))}else{w.H(0,d)
v.o1(new A.bAk(v,d))}},
bCv(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.G(a5,C.N(a5).c)
if(a3.length===0)return
w=a1.z
v=w.h(0,a4)
if(v==null){v=C.H(x.N,x.c1)
w.m(0,a4,v)
a1.o1(new A.bAc(a1,a4))}w=C.a([],x.s)
for(u=a3.length,t=J.cV(v),s=0;s<a3.length;a3.length===u||(0,C.I)(a3),++s){r=a3[s]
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
if(k.V(0,r))m.E(0,r)}if(m.a!==0)for(u=C.qx(new C.bs(k,C.N(k).i("bs<1>")),0,u),l=J.aj(u.a),u=u.b,k=new C.n7(l,u);k.t();){j=k.c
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
e=A.a2R(f.e)
e.toString
m.a(e)
d=f.c
a0=f.d
a0===$&&C.f()
t.m(v,r,new C.aQO([d,l.a(A.a2R(a0.cm())),k,e,j]))}}a1.o1(new A.bAd(w,v))},
bCw(d,e){var w,v,u,t=this,s=t.y,r=s.h(0,d)
if(r==null){r=C.au(x.N)
s.m(0,d,r)
t.o1(new A.bAe(t,d))}s=C.a([],x.s)
for(w=C.dc(e,e.r,C.N(e).c),v=w.$ti.c;w.t();){u=w.d
if(u==null)u=v.a(u)
if(r.E(0,u))s.push(u)}if(s.length!==0)t.o1(new A.bAf(r,s))},
aBA(d){var w,v=this,u=v.y.H(0,d)
if(u!=null)v.o1(new A.bAa(v,d,u))
w=v.z.H(0,d)
if(w!=null)v.o1(new A.bAb(v,d,w))},
RH(d){var w,v=this,u=v.at>0?v.bQS(d):null
try{v.a2C(C.a([d],x.k))}catch(w){if(u!=null)A.eaE(u)
throw w}if(u!=null)v.o1(u)},
a2C(d){return A.dTk(new A.bAg(this,d))},
bQS(d){var w,v,u,t,s=this.e
s===$&&C.f()
w=s.a
s={}
s.a=null
v=d instanceof A.pn
u=null
if(v){t=d.b
s.a=t
u=t}if(v){if(w.a.h(0,u)!=null)return null
return new A.bAl(s,w)}if(d instanceof A.C0)return this.bjL(d)
if(d instanceof A.Lh)return this.blD(d)
return null},
bjL(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=a4.b,a3=this.e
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
if(!j&&A.eu8(m,k))t.E(0,l)
i=j?a1:k.e
if(j)h=D.bH
else{h=A.a2R(k.e)
h.toString
p.a(h)}if(j)j=a1
else{j=k.d
j===$&&C.f()
j=j.cm()}u.push(new A.aHZ(l,k,i,h,q.a(A.a2R(j))))}}if(u.length===0)return a1
s=v.y
g=C.H(a3,x.S)
if(t.a!==0)for(a3=C.qx(new C.bs(o,C.N(o).i("bs<1>")),0,a3),r=J.aj(a3.a),a3=a3.b,q=new C.n7(r,a3);q.t();){p=q.c
p=p>=0?new C.Y(a3+p,r.gC(r)):C.aF(C.eu())
f=p.a
e=a1
d=p.b
e=d
a0=f
if(!t.k(0,e))continue
g.m(0,e,a0)
if(g.a===t.a)break}return new A.bA6(this,a2,u,g,new A.bBf(s))},
blD(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="Pattern matching error",a2=a4.b,a3=this.e
a3===$&&C.f()
w=a3.a.a.h(0,a2)
if(w==null)return a0
a3=a4.c
v=A.eGY(a3==null?"/":a3)
u=w.z.fR(0,"/")
if(v.length===0)return new A.bA7(this,a2,u)
for(a3=x.G,t=x.j,s=u,r=0;r<v.length;++r,s=j){q={}
p=a3.b(s)
if(!p&&!t.b(s))return a0
o=v[r]
q.a=q.b=null
s.toString
n=A.eDC(s,o)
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
i=D.c.dV(v,0,r)
h=t.b(s)?J.aq(s):0
q.c=null
if(m&&a4.d==null&&p)for(a3=C.qx(J.iE(s),0,x.N),t=J.aj(a3.a),a3=a3.b,p=new C.n7(t,a3);p.t();){m=p.c
m=m>=0?new C.Y(a3+m,t.gC(t)):C.aF(C.eu())
g=m.a
f=a0
e=m.b
f=e
d=g
if(f===o){q.c=d
break}}return new A.bA8(q,this,a2,i,o,h)}return a0},
bm9(d){var w,v,u,t,s,r=this,q=r.e
q===$&&C.f()
w=q.a
if(r.at>0){q=w
u=d.b
t=J.ekf(q,u)
if(t!=null)q.e.lQ(u)}else t=null
v=t
try{r.a2C(C.a([d],x.k))}catch(s){if(v!=null)w.alv(v)
throw s}if(v==null)return
r.as.E(0,v)
r.o1(new A.bA9(r,w,v))},
aA6(){var w,v,u,t
for(w=this.as,v=C.dc(w,w.r,w.$ti.c),u=v.$ti.c;v.t();){t=v.d;(t==null?u.a(t):t).p()}w.a6(0)},
bcZ(d,e){var w,v=this,u=d[e],t=A.dCd(u)
if(t==null){w=u instanceof A.zZ
if(w&&v.f){v.biv(u)
w=v.r
w.push(u)
v.o1(D.c.gc9z(w))}else if(w&&v.bdm(u,d,e))v.axZ(u,!0)
else v.RH(u)
return null}w=u instanceof A.Ah
if(!w)v.bCv(t,A.e8j(u))
A:{if(u instanceof A.pn){v.bix(u)
v.RH(u)
v.aJM(t,!1)
break A}if(w){v.bm9(u)
v.aJJ(t,!1)
v.aJM(t,!0)
v.aBA(t)
return t}w=v.e
w===$&&C.f()
w=w.a.a.h(0,t)==null&&v.aw5(t,d,e)
if(w){v.bdl(t,d,e)
break A}v.RH(u)}v.bCw(t,A.e8j(u))
return t},
bix(d){var w=null,v=d.c
if(v==null||D.c.aO(this.a,new A.bA2(v)))return
throw C.y(A.cG("Surface '"+d.b+"' names catalog '"+v+"', which is not active. Active catalogs: "+D.c.dJ(this.a,new A.bA3(),x.N).a3(0,", ")+".",w,"VALIDATION_FAILED",B.aE,w,w,w))},
aw5(d,e,f){var w,v,u
if(!this.c||this.x.k(0,d))return!1
w=C.a0(e).c
if(C.c3(e,0,C.cx(f,"count",x.S),w).aO(0,new A.bA_(d)))return!1
for(w=C.c3(e,f+1,null,w),v=w.$ti,w=new C.bi(w,w.gD(0),v.i("bi<at.E>")),v=v.i("at.E");w.t();){u=w.d
if(u==null)u=v.a(u)
if(A.dCd(u)!==d)continue
if(u instanceof A.pn)return!1
if(u instanceof A.Ah)break}return!0},
bdl(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a1[a2],g=A.eHW(a0,a1,a2),f=A.eDL(g),e=j.aCs(a0),d=x.Q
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
J.e9(u,g)
j.a2C(u)}catch(l){m=C.a1(l)
if(m instanceof A.lY){t=m
J.bf(w,t)
continue}else throw l}finally{u=j.e
u===$&&C.f()
u=u.a
k=u.a3U(0,a0)
if(k!=null){k.p()
u.e.lQ(a0)}}j.RH(v)
j.RH(h)
j.aJJ(a0,!0)
return}throw C.y(J.eK(w))},
aCs(d){var w,v,u,t,s=null,r=this.d.h(0,d)
if(r==null)return s
for(w=this.a,v=w.length,u=0;u<v;++u){t=w[u]
if(t.a===r)return t}throw C.y(A.cG("Surface '"+d+"' uses catalog '"+r+"', which isn't one of the active catalogs.",s,"VALIDATION_FAILED",B.aE,s,s,s))},
biL(d,e){var w=null,v="VALIDATION_FAILED",u=this.b,t=B.cTH.h(0,u),s=d.a
if(!t.k(0,s))throw C.y(A.cG("Message "+e+" states version '"+s+"', but the catalogs target "+u.c+", whose messages state "+t.dJ(0,new A.bA4(),x.N).a3(0," or ")+".",w,v,B.aE,w,w,w))
if(d instanceof A.pn){u=d.f
u=u!=null&&u.length===0}else u=!1
if(u)throw C.y(A.cG("Message "+e+" (createSurface) has an empty 'components' list.",w,v,B.aE,w,w,w))
if(d instanceof A.C0&&d.c.length===0)throw C.y(A.cG("Message "+e+" (updateComponents) has an empty 'components' list.",w,v,B.aE,w,w,w))}}
A.aHZ.prototype={}
A.asv.prototype={
a6Z(d,e){return this.ax.$2(d,e)}}
A.l8.prototype={
gbK(d){return this.a}}
A.xb.prototype={
R(){return"A2uiReturnType."+this.b}}
A.arF.prototype={
R(){return"AllowedCallers."+this.b}}
A.lE.prototype={
gbK(d){return this.a}}
A.j1.prototype={}
A.i4.prototype={
gJV(){var w,v=this,u=v.ch
if(u===$){w=A.aZL(v.f)
v.ch!==$&&C.ba()
v.ch=w
u=w}return u},
gaq3(){var w,v,u,t,s=this,r=s.CW
if(r===$){w=C.H(x.N,x.G)
for(v=s.x,v=v.gbV(v),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,s.HA(u.b).a)}v=s.gaaW()
t=A.en1(w,s.gJV(),v)
s.CW!==$&&C.ba()
s.CW=t
r=t}return r},
gcac(){var w,v,u=x.z
u=C.H(u,u)
for(w=this.x,w=w.gbV(w),w=w.gS(w);w.t();){v=w.gC(w)
u.m(0,v.a,this.HA(v.b).a)}return C.k_(u,x.N,x.G)},
cab(d){var w,v=this.x.h(0,d)
A:{w=null
if(this.$ti.c.b(v)){w=this.HA(v).a
break A}if(v==null)break A}return w},
a6i(d){var w,v=this.x.h(0,d)
A:{if(this.$ti.c.b(v)){w=this.HA(v).c
break A}if(v==null){w=D.r
break A}w=null}return w},
aou(d){var w,v=this.x.h(0,d)
A:{if(this.$ti.c.b(v)){w=this.HA(v).d
break A}if(v==null){w=!1
break A}w=null}return w},
HA(d){var w=this.cx,v=w.h(0,d)
if(v==null){v=this.bqe(d.a,d.b)
w.m(0,d,v)
w=v}else w=v
return w},
bqe(c3,c4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="description",b2="' description must be a string.",b3="CATALOG_ERROR",b4="properties",b5="required",b6="catalogId",b7=a9.gBP(),b8=a9.grW(),b9=A.emn(c4,b7),c0=b9.a,c1=b0,c2=b9.b
c1=c2
w=c0
v=x.d
u=C.a([],v)
t=C.a([],v)
s=x.N
A.b6h(c4,b7,u,C.au(s),b8,!1,t)
r=x.X
q=C.H(s,r)
p=C.au(s)
o=J.P(c4)
n=o.h(c4,b1)
m=n==null
if(!m&&typeof n!="string")throw C.y(A.kI("Component '"+c3+b2,a9.a,b0,b3,b0,b0))
for(l=u.length,k=x.j,j=x.f,i=x.G,h=b0,g=0;g<u.length;u.length===l||(0,C.I)(u),++g){f=u[g]
e=J.P(f)
d=e.h(f,b1)
a0=d!=null
if(a0&&typeof d!="string")throw C.y(A.kI("Component '"+c3+b2,a9.a,b0,b3,b0,b0))
if(a0&&e.h(f,"commonTypesRef")==null)h=C.be(d)
a1=e.h(f,b4)
if(i.b(a1))q.v(0,a1)
else if(j.b(a1)){a0=J.d3(a1)
if(J.je(a0.gbW(a1),new A.b6l()))throw C.y(A.kI("Component '"+c3+"' property keys must be strings.",a9.a,b0,b3,b0,b0))
q.v(0,a0.ms(a1,s,r))}a2=e.h(f,b5)
if(k.b(a2))for(e=J.aj(a2);e.t();){a3=e.gC(e)
if(typeof a3=="string")p.E(0,a3)}}a4=C.a([],v)
A.b6h(c4,b7,a4,C.au(s),b8,!0,b0)
v=C.H(s,r)
for(l=a4.length,g=0;g<a4.length;a4.length===l||(0,C.I)(a4),++g){a5=J.w(a4[g],b4)
if(j.b(a5))for(k=J.fn(J.iE(a5),s),k=k.gS(k);k.t();){i=k.gC(k)
if(q.V(0,i))v.m(0,i,q.h(0,i))}}C.bh(n)
a6=m?h:n
m=C.dT(["id","component","@catalogId"],s)
if(!w.k(0,b6))m.E(0,b6)
v.cY(v,new A.b6m(m))
p.kN(m)
m=$.b_C()
C.h5(c4)
a7=m.a.get(c4)
if(a7==null)a7=!1
m=C.H(s,r)
for(o=o.gbV(c4),o=o.gS(o);o.t();){l=o.gC(o)
k=l.a
if(!B.dL4.k(0,k))m.m(0,k,l.b)}if(a6!=null)m.m(0,b1,a6)
o=C.H(s,r)
for(l=v.$ti.i("bt<1,2>"),k=new C.bt(v,l).gS(0),j=a9.at;k.t();){a8=k.d
o.m(0,a8.a,A.at3(A.b_2(A.at3(A.dPa(a8.b,a7,!1),j,!1,a7,!0),b7,b0),j,!1,a7,!0))}m.m(0,b4,o)
if(p.a!==0){o=C.G(p,p.$ti.c)
D.c.ew(o)
m.m(0,b5,o)}if(t.length!==0)m.m(0,"allOf",t)
r=C.H(s,r)
for(v=new C.bt(v,l).gS(0);v.t();){a8=v.d
r.m(0,a8.a,A.at3(A.b6p(a8.b,b7),j,!1,a7,!1))}return new A.aKQ(m,r,C.aCQ(w,s),c1)},
gaaW(){var w=this.cy
return w==null?this.cy=this.bfA():w},
grW(){var w=this.f.ab(0,B.bR)
return w>=0},
gBP(){var w,v=this,u=v.db
if(u===$){w=v.bf6()
v.db!==$&&C.ba()
v.db=w
u=w}return u},
aE(){var w=A.pi(this.gBP())
w.toString
return x.G.a(w)},
bf6(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k="anyFunction"
l.grW()
w=x.N
v=x.X
u=C.H(w,v)
for(t=l.at,s=J.d3(t),r=s.gbV(t),r=r.gS(r),q=l.f;r.t();){p=r.gC(r)
o=p.a
if(o!=="anyFunction"){n=q.ab(0,B.bR)
m=!(n>=0&&o==="theme")
n=m}else n=!1
if(n)u.m(0,o,A.pi(p.b))}r=l.x
u.m(0,"anyComponent",A.emk(r.gbW(r)))
if(s.V(t,k))u.m(0,k,A.pi(s.h(t,k)))
t=l.y
t=t.gbz(t)||l.grW()
if(t){t=l.y
u.m(0,k,A.emm(t.gbW(t)))}t=C.H(w,v)
t.m(0,"$schema",l.b)
t.m(0,"$id",l.c)
s=l.r
if(s!=null)t.m(0,"protocolVersion",s)
t.m(0,"title",l.d)
t.m(0,"description",l.e)
t.m(0,"catalogId",l.a)
t.m(0,"instructions",l.w)
s=C.H(w,v)
for(r=r.gbV(r),r=r.gS(r),p=x.G;r.t();){o=r.gC(r)
n=o.a
o=l.adh(o.b.b)
o.toString
p.a(o)
m=C.um(null,null,w,v)
m.v(0,o)
s.m(0,n,m)}t.m(0,"components",s)
s=l.y
r=s.gbz(s)
if(r){w=C.H(w,v)
for(v=s.gbV(s),v=v.gS(v);v.t();){s=v.gC(v)
r=s.a
w.m(0,r,l.bqG(r,s.b))}t.m(0,"functions",w)}w=u.a
if(w!==0)t.m(0,"$defs",u)
for(w=J.dj(l.ax),w=w.gS(w);w.t();){v=w.gC(w)
u=q.ab(0,B.bR)
if(!(u>=0&&B.dLQ.k(0,v.a)))t.m(0,v.a,A.pi(v.b))}return t},
bqG(d,e){var w,v,u,t,s,r,q,p,o=this,n="properties",m="description",l="required",k=o.grW()?"@call":"call"
o.grW()
w=e.c
v=$.b_C()
C.h5(w)
v=v.a.get(w)
u=!(v==null?!1:v)&&J.eH(w,"$defs")?o.adh(A.b6p(w,C.a5(["$defs",o.at],x.N,x.X))):o.adh(w)
v=C.a([k],x.s)
if(A.dZF(w,o.at))v.push("args")
if(o.grW()){t=x.N
s=x.X
r=C.H(t,s)
r.m(0,"type","object")
r.m(0,m,e.d)
q=e.b
r.m(0,"returnType",q===B.ob?"void":q.b)
r.v(0,A.dP7(e))
r.m(0,n,C.a5([k,C.a5(["const",d],t,s),"args",u],t,s))
r.m(0,l,v)
return r}t=x.N
s=x.X
r=C.H(t,s)
r.m(0,"type","object")
r.m(0,m,e.d)
r.v(0,A.dP7(e))
q=C.a5(["const",d],t,s)
p=e.b
r.m(0,n,C.a5([k,q,"args",u,"returnType",C.a5(["const",p===B.ob?"void":p.b],t,s)],t,s))
r.m(0,l,v)
r.m(0,"unevaluatedProperties",!1)
return r},
adh(d){var w
if(x.f.b(d)){w=$.b_C()
C.h5(d)
w=w.a.get(d)
if(w==null)w=!1}else w=!1
return w?this.akG(d):this.aLQ(d)},
akG(d){var w,v,u,t,s,r,q,p="catalogDefRef"
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(this.akG(v.gC(v)))
return w}if(!x.f.b(d))return d
w=$.zA()
C.h5(d)
w=w.a.get(d)
if((w==null?!1:w)&&typeof J.w(d,p)=="string"){w=J.P(d)
v=w.h(d,p)
v.toString
C.be(v)
u=A.at2(v,this.at,null)
t=C.H(x.N,x.X)
t.m(0,"$ref",v)
for(w=w.gbV(d),w=w.gS(w),v=u!=null;w.t();){s=w.gC(w)
r=s.a
if(B.zJ.k(0,r))q=!v||!A.at1(s.b,u.h(0,r))
else q=!1
if(q){r.toString
t.m(0,C.be(r),A.pi(s.b))}}return t}w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.m(0,C.be(s),this.akG(t.b))}return w},
aLR(d,e){var w,v,u,t,s,r,q,p,o,n
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(this.aLQ(v.gC(v)))
return w}if(!x.f.b(d))return d
w=!e
if(w){v=J.P(d)
u=v.h(d,"commonTypesRef")
if(typeof u=="string"){w=C.H(x.N,x.X)
t=D.b.cb(u,"#")
w.m(0,"$ref",t===-1?u:"common_types.json"+D.b.az(u,t))
for(v=v.gbV(d),v=v.gS(v);v.t();){s=v.gC(v)
r=s.a
if(B.zJ.k(0,r)){r.toString
w.m(0,C.be(r),A.pi(s.b))}}return w}q=v.h(d,"catalogDefRef")
if(typeof q=="string"){p=A.at2(q,this.at,null)
w=C.H(x.N,x.X)
w.m(0,"$ref",q)
for(v=v.gbV(d),v=v.gS(v),s=p!=null;v.t();){r=v.gC(v)
o=r.a
if(B.zJ.k(0,o))n=!s||!A.at1(r.b,p.h(0,o))
else n=!1
if(n){o.toString
w.m(0,C.be(o),A.pi(r.b))}}return w}}v=C.H(x.N,x.X)
for(s=J.dj(d),s=s.gS(s);s.t();){r=s.gC(s)
o=r.a
o.toString
C.be(o)
r=r.b
v.m(0,o,this.aLR(r,w&&o==="properties"))}return v},
aLQ(d){return this.aLR(d,!1)},
bfA(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="anyFunction",h=x.N,g=x.X,f=C.H(h,g)
for(w=j.x,v=w.gbV(w),v=v.gS(v);v.t();){u=v.gC(v)
t=u.a
f.m(0,t,j.bN2(t,u.b))}v=C.H(h,g)
for(u=j.y,t=u.gbV(u),t=t.gS(t);t.t();){s=t.gC(t)
r=s.a
v.m(0,r,j.bN4(r,s.b))}t=C.H(h,g)
j.grW()
s=x.hq
r=C.a([],s)
for(w=J.aj(w.gbW(w));w.t();)r.push(C.a5(["$ref","#/components/"+w.gC(w)],h,h))
t.m(0,"anyComponent",C.a5(["oneOf",r,"discriminator",C.a5(["propertyName","component"],h,h)],h,x.K))
if(u.gbz(u)){w=C.a([],s)
for(u=J.aj(u.gbW(u));u.t();)w.push(C.a5(["$ref","#/functions/"+u.gC(u)],h,h))
t.m(0,i,C.a5(["oneOf",w],h,x.l_))}w=J.w(j.gJV(),"$defs")
w.toString
x.G.a(w)
if(j.r==null)q=null
else q=j.f.gXn()
p=j.at
u=J.d3(p)
s=J.d3(w)
do{o=t.a
n=C.au(h)
A.a5E(f,n)
A.a5E(v,n)
A.a5E(t,n)
for(r=C.dc(n,n.r,n.$ti.c),m=r.$ti.c;r.t();){l=r.d
if(l==null)l=m.a(l)
if(t.V(0,l))continue
if(s.V(w,l))t.m(0,l,A.pi(s.h(w,l)))
else if(u.V(p,l)&&!B.asP.k(0,l)){k=A.pi(A.b6p(u.h(p,l),j.gBP()))
j.aIs(k)
t.m(0,l,k)}}}while(t.a>o)
if(A.emq(t)&&!t.V(0,i))t.m(0,i,C.a5(["not",C.H(h,g)],h,g))
h=C.H(h,g)
h.m(0,"$schema",y.l)
if(q!=null)h.m(0,"protocolVersion",q)
h.m(0,"catalogId",j.a)
h.m(0,"instructions",j.w)
h.m(0,"components",f)
if(v.a!==0)h.m(0,"functions",v)
h.m(0,"$defs",t)
return h},
bN4(d,e){var w,v,u,t,s,r,q=this,p="type",o="object",n="unevaluatedProperties",m="description",l="properties",k="required",j=q.grW()?"@call":"call",i=e.c,h=A.pi(A.b6p(i,q.gBP()))
q.aIs(h)
if(x.G.b(h)&&J.A(J.w(h,p),o)){w=J.cV(h)
v=w.H(h,"additionalProperties")
u=w.h(h,n)
if(u==null)u=v
w.m(h,n,u==null?!1:u)}w=[j]
if(A.dZF(i,q.at))w.push("args")
if(q.grW()){i=x.N
u=x.X
t=C.H(i,u)
t.m(0,p,o)
t.m(0,m,e.d)
s=e.b
t.m(0,"returnType",s===B.ob?"void":s.b)
t.v(0,A.dP7(e))
t.m(0,l,C.a5([j,C.a5(["const",d],i,u),"args",h],i,u))
t.m(0,k,w)
return t}i=x.N
u=x.X
t=C.H(i,u)
t.m(0,p,o)
t.m(0,m,e.d)
s=C.a5(["const",d],i,u)
r=e.b
t.m(0,l,C.a5([j,s,"args",h,"returnType",C.a5(["const",r===B.ob?"void":r.b],i,u)],i,u))
t.m(0,k,w)
t.m(0,n,!1)
return t},
bN2(d,e){var w,v,u,t,s,r,q,p,o=this,n="component",m="unevaluatedProperties",l="required",k="description",j=o.HA(e),i=j.a,h=$.b_C(),g=e.b
C.h5(g)
w=h.a.get(g)
if(w==null)w=!1
h=A.pi(j.b)
h.toString
x.G.a(h)
o.a39(h,!0,w)
g=J.cV(h)
g.H(h,"id")
g.H(h,n)
g=x.N
v=x.X
u=C.H(g,v)
o.ahl(u,"ComponentId")
t=J.P(i)
s=t.h(i,m)
if(s==null)s=t.h(i,"additionalProperties")
r=C.H(g,v)
r.m(0,"id",u)
r.m(0,n,C.a5(["const",d],g,v))
r.v(0,h)
h=C.a(["id"],x.s)
q=x.g.a(t.h(i,l))
q=J.aj(q==null?D.kI:q)
while(q.t()){p=q.gC(q)
if(typeof p=="string"&&p!=="id"&&p!=="component")h.push(p)}h.push(n)
g=C.H(g,v)
g.m(0,"type","object")
if(t.V(i,k))g.m(0,k,t.h(i,k))
g.m(0,"properties",r)
g.m(0,l,h)
h=s==null
if(!h||!o.grW())g.m(0,m,h?!1:s)
return g},
a39(d,e,f){var w,v,u,t,s,r,q=this,p="commonTypesRef",o="catalogDefRef"
if(x.j.b(d))for(w=J.aj(d);w.t();)q.bKp(w.gC(w),f)
else if(x.f.b(d)){w=!e
if(w){v=J.P(d)
if(typeof v.h(d,p)=="string"){u=C.be(v.h(d,p))
v.cY(d,new A.b6u())
w=A.dP8(u)
q.ahl(d,w==null?D.c.gal(u.split("/")):w)
return}if(typeof v.h(d,o)=="string")if(f){t=$.zA()
C.h5(d)
t=t.a.get(d)
if(t==null)t=!1}else t=!0
else t=!1
if(t){u=C.be(v.h(d,o))
v.cY(d,new A.b6v(A.at2(u,q.at,null)))
v.m(d,"$ref",u)
return}s=A.dP8(v.h(d,"$ref"))
if(s!=null){v=J.w(q.gJV(),"$defs")
v.toString
v=J.eH(x.G.a(v),D.c.gN(s.split("/")))}else v=!1
if(v)q.ahl(d,s)}for(v=J.dj(d),v=v.gS(v);v.t();){t=v.gC(v)
r=t.b
q.a39(r,w&&J.A(t.a,"properties"),f)}}},
aIs(d){return this.a39(d,!1,!1)},
bKp(d,e){return this.a39(d,!1,e)},
ahl(d,e){var w,v,u="description",t=J.cV(d)
t.m(d,"$ref","#/$defs/"+e)
if(t.V(d,u)||D.b.k(e,"/"))return
w=J.w(this.gJV(),"$defs")
w.toString
v=J.w(x.G.a(w),e)
if(x.f.b(v)&&typeof J.w(v,u)=="string")t.m(d,u,J.w(v,u))},
bm7(d,e,f){var w,v,u,t,s,r=this,q=r.at,p=J.P(q)
if(p.gad(q))return q
w=new A.b6k(r)
v=r.x
u=r.y
t=w.$3(v.gev(v),u.gev(u),r.z)
s=w.$3(d,e,f)
u=C.H(x.N,x.X)
for(q=p.gbV(q),q=q.gS(q);q.t();){p=q.gC(q)
v=p.a
if(!t.k(0,v)||s.k(0,v))u.m(0,v,p.b)}return u},
bJ5(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this.c,j=C.au(x.N),i=C.G(d,x.X)
for(w=x.f,v=x.j,u=k+"#/",t=k.length,s=this.at,r=J.P(s);i.length!==0;){q=i.pop()
if(v.b(q))D.c.v(i,q)
else if(w.b(q)){p=J.P(q)
o=p.h(q,"$ref")
if(o==null)o=p.h(q,"catalogDefRef")
if(typeof o=="string"){if(D.b.O(o,"#/"))n=o
else{m=D.b.O(o,u)
n=m?D.b.az(o,t):null}if(n!=null&&D.b.O(n,"#/$defs/")){m=D.c.gN(D.b.az(n,8).split("/"))
m=C.a6(m,"~1","/")
l=C.a6(m,"~0","~")
if(j.E(0,l)&&r.V(s,l))i.push(r.h(s,l))}}D.c.v(i,p.gev(q))}}return j}}
A.aKQ.prototype={}
A.c2z.prototype={}
A.b8C.prototype={
aE(){var w=this.b?"@path":"path"
return C.a5([w,this.a],x.N,x.z)}}
A.On.prototype={
caS(d){var w=this,v=d==null?w.e:d,u=C.H(x.N,x.z),t=v?"@call":"call"
u.m(0,t,w.a)
u.m(0,"args",w.b)
if(!v){t=w.c
u.m(0,"returnType",t===B.ob?"void":t.b)}if(v&&w.d!=null)u.m(0,"catalogId",w.d)
return u},
aE(){return this.caS(null)},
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
$2$onTapCard(d,e){return this.a.$2$onTapCard(d,e)},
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
A.b6M.prototype={
aE(){return C.a5(["componentId",this.a,"path",this.b],x.N,x.z)}}
A.atx.prototype={
c7e(d){var w=this.b.h(0,d)
return w==null?D.r:w},
aJK(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=this,m=n.a,l=m.h(0,d)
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
for(l=new C.o8(A.aqr(f,g.h(0,e)).a()),w=x.N,r=x.S;l.t();){s=l.b.a
q.push(s)
p=u.h(0,s)
if(p==null){p=C.au(w)
u.m(0,s,p)}p.E(0,d)
o=v.h(0,s)
if(o==null){o=C.H(w,r)
v.m(0,s,o)}p=o.h(0,d)
o.m(0,d,(p==null?0:p)+1)}m.m(0,d,q)
n.x.m(0,e,g.h(0,e))},
bU2(a4,a5,a6,a7,a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="Pattern matching error"
if(a1.e>a6)return!1
for(w=a1.x,w=new C.bt(w,C.N(w).i("bt<1,2>")).gS(0);w.t();){v=w.d
u=v.a
t=a2
s=v.b
t=s
r=u
if(a5.h(0,r)!=t)return!1}q=new A.b7s(a4,a7)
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
a1.aJK(j,r,n,a5)
p=v.h(0,j)
if(D.c.k(p==null?D.t:p,j))return!1}i=C.vZ(a2,x.N)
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
i.iJ(0,m)}for(w=a1.b;!i.gad(0);){j=i.uj()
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
i.iJ(0,h)}}}return a1.bb_(a4,q,a8)},
auX(d,e,f,g,h){var w,v
if(f>D.m.jX(h,g))return!1
w=f*g
v=d.h(0,e)
if(v==null)v=0
if(w>h-v)return!1
d.m(0,e,v+w)
return!0},
bb_(b4,b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3="Pattern matching error"
if(b6<1)return!1
if(b1.w||b1.r>b6)return!1
w=C.N(b4).i("bs<1>")
v=C.G(new C.bs(b4,w),w.i("J.E"))
D.c.b9(v,new A.b7q(b1))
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
if(!b4.V(0,a2)&&!b1.auX(u,a2,f,a0,b6))return!1}}}if(u.a===0)return!0
t=u.$ti.i("bs<1>")
a3=C.cl(new C.bs(u,t),w)
a4=C.G(new C.bs(u,t),w)
for(w=b1.b,a5=0;a5<a4.length;++a5){t=w.h(0,a4[a5])
if(t==null)t=D.r
t=t.gS(t)
while(t.t()){r=t.gC(t)
if(a3.E(0,r))a4.push(r)}}a6=C.G(a3,C.N(a3).c)
D.c.b9(a6,new A.b7r(b1))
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
if(!b1.auX(u,a2,f,a0,b6))return!1}}return!0}}
A.pm.prototype={
sc52(d,e){var w,v
A.Ug(e)
w=A.aZI(e)
v=this.d
v===$&&C.f()
if(D.kl.jn(v.cm(),w))return
v.m9(0,w)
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
A.bBf.prototype={}
A.aDZ.prototype={
caf(d){var w=d.a,v=this.y
if(w==null?v==null:w===v)return
this.y=w;++this.d},
c27(d,e){return this.a.V(0,e)},
gbVR(){var w,v=this.w
if(v==null){v=C.au(x.x)
for(w=this.a,w=new C.fa(w,w.r,w.e);w.t();)v.E(0,w.d.c)
v=C.G(v,v.$ti.c)
this.w=v}return v},
aNC(d){var w,v,u,t=this
t.biO(d)
t.a.m(0,d.a,d)
w=t.w
if(x.j.b(w)){v=!D.c.k(w,d.c)
u=w}else{u=null
v=!1}if(v)(u&&D.c).E(u,d.c)
t.av0(d)},
c33(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7="Pattern matching error",a8="Component with id '",a9="STATE_ERROR",b0=C.a(b1.slice(0),C.a0(b1))
if(b0.length===0)return
w=C.au(x.N)
for(v=C.qx(b0,0,x.eq),u=J.aj(v.a),v=v.b,t=new C.n7(u,v),s=this.a,r=-1;t.t();r=o){q=t.c
q=q>=0?new C.Y(v+q,u.gC(u)):C.aF(C.eu())
p=q.a
o=a6
n=a6
m=!1
l=q.b
k=l.a
q=k
if(C.l0(q)){j=l.b
q=j
q=q instanceof A.pm
if(q)n=j
o=k}else q=m
i=p
if(!q)throw C.y(C.aS(a7))
q=n.a
if(s.V(0,q))C.aF(A.b0j(a8+q+"' already exists.",a6,a9,a6,a6))
if(!w.E(0,q))throw C.y(A.b0j(a8+q+"' is added twice.",a6,a9,a6,a6))
q=r+1
m=s.a+i
if(o<q||o>m)C.aF(C.fy(o,q,m,"index",a6))}h=D.c.gN(b0).a
v=C.N(s).i("bt<1,2>")
v=C.dRH(new C.bt(s,v),h,v.i("J.E"))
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
s.m(0,a3.a,a3.b);++e}s.m(0,n.a,n);++e}s.SL(s,C.c3(g,d,a6,C.a0(g).c))
n=this.w=null
for(v=b0.length,f=0;f<b0.length;b0.length===v||(0,C.I)(b0),++f){a4=b0[f].b
a5=a4
this.av0(a5)}},
biO(d){var w=d.a
if(this.a.V(0,w))throw C.y(A.b0j("Component with id '"+w+"' already exists.",null,"STATE_ERROR",null,null))},
av0(d){++this.d
d.f.kZ(0,new A.bJO(this))
this.b.lQ(d)},
aaf(d){var w=this,v=w.a.H(0,d)
if(v!=null){++w.d
w.w=null
v.f.p()
v.r.p()
w.c.lQ(d)}},
bJ7(d){var w,v,u=this,t=u.a.h(0,d)
if(t==null)return B.abw
w=t.e
v=u.y
if(v==null){v=u.x
if(v==null)v=B.cZm
else v=A.dVt(v)
v=u.y=v}return A.aqr(w,J.w(v,t.b))},
bVW(a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="VALIDATION_FAILED"
A.eKw(a0)
w=x.N
v=x.hN
u=C.H(w,v)
for(t=a0.length,s=f.a,r=0;r<a0.length;a0.length===t||(0,C.I)(a0),++r){q=a0[r]
p=J.P(q)
o=p.h(q,"id")
if(typeof o!="string")throw C.y(A.cG("Component missing an 'id'.",e,d,B.aE,e,e,e))
n=p.h(q,"component")
m=s.h(0,o)
if(typeof n=="string")u.m(0,o,new C.Y(n,q))
else if(m!=null)u.m(0,o,new C.Y(m.b,q))
else throw C.y(A.cG("Cannot create component "+o+" without a 'component' type.",e,d,B.aE,e,e,e))}if(a1.b)l=a1.a||a1.c
else l=!1
k=f.e
j=k!=null&&f.f===f.d
f.e=null
f.f=-1
t=!1
if(l)if(j){p=!0
if(!a1.c){i=a1.r
h=i==null
if(!u.V(0,h?a3:i))p=s.V(0,h?a3:i)}if(p)t=k.bU2(u,a2,50,f.gc26(f),1e4)}if(t){f.e=k
f.r=a0
return k}w=C.H(w,v)
for(v=new C.bt(s,C.N(s).i("bt<1,2>")).gS(0);v.t();){g=v.d
t=g.a
s=g.b
w.m(0,t,new C.Y(s.b,s.e))}w.v(0,u)
v=w.$ti.i("bs<1>")
A.ebf(C.cl(new C.bs(w,v),v.i("J.E")),new A.bJP(w,a2),a1,a3)
if(l){f.e=A.emV(w,a2)
f.r=a0}return e},
p(){var w,v=this,u=v.a,t=C.N(u).i("bs<1>")
u=C.G(new C.bs(u,t),t.i("J.E"))
t=u.length
w=0
for(;w<u.length;u.length===t||(0,C.I)(u),++w)v.aaf(u[w])
v.e=null
v.b.p()
v.c.p()}}
A.b9h.prototype={
fR(d,e){var w,v,u,t,s,r,q,p=null,o=A.b9k(e),n=o.length
if(n===0)return this.a
w=this.a
for(v=x.j,u=x.G,t=0;t<o.length;o.length===n||(0,C.I)(o),++t){s=o[t]
if(w==null)return p
if(u.b(w))w=J.w(w,s)
else if(v.b(w)){r=$.a3L()
q=r.b.test(s)?C.b7(s,p):p
if(q==null||q<0||q>=J.aq(w))return p
w=J.w(w,q)}else return p}return w},
aDq(d){var w,v,u,t,s,r,q,p=d.length
if(p===0)return!0
w=this.a
for(v=x.j,u=x.G,t=0;t<d.length;d.length===p||(0,C.I)(d),++t){s=d[t]
if(u.b(w)){r=J.d3(w)
if(!r.V(w,s))return!1
w=r.h(w,s)}else if(v.b(w)){r=$.a3L()
q=r.b.test(s)?C.b7(s,null):null
if(q==null||q<0||q>=J.aq(w))return!1
w=J.w(w,q)}else return!1}return!0},
AQ(d,e,f){var w=A.b9k(e)
if(w.length!==0&&f==null&&!this.aDq(w))return
if(w.length!==0)A.enr(this.a,w,e)
A.Cw(new A.b9p(this,w,f==null?null:A.au3(f)))},
cbP(d,e){var w,v,u,t,s,r,q,p,o=this,n={},m=A.e_l(A.b9k(d))
n.a=null
w=o.b
v=w.h(0,m)
if(v!=null){u=v.a.deref()
n.a=u
t=u}else t=null
if(t==null){u=n.a=A.r_(o.fR(0,m),null,x.X)
w.m(0,m,new C.o9(new ($.GV())(u),x.oZ))
o.bI0()
w=u}else w=t
if(C.ez(e)===D.ay2||C.ez(e)===B.f3v||e.i("L<0>").b([]))return e.i("qU<0?>").a(w)
s=new C.Y(m,C.ez(e))
w=o.c
r=w.h(0,s)
if(r!=null){q=r.a.deref()
if(q!=null)return e.i("qU<0?>").a(q)}p=A.zn(new A.b9q(n,e),e.i("0?"))
w.m(0,s,new C.o9(new ($.GV())(p),x.nR))
return p},
bCD(d){var w,v,u,t=A.e_l(d),s=t==="/"?"/":t+"/",r=this.b,q=C.N(r).i("bs<1>")
r=C.G(new C.bs(r,q),q.i("J.E"))
q=r.length
w=0
for(;w<r.length;r.length===q||(0,C.I)(r),++w){v=r[w]
u=!0
if(t!==v)if(!D.b.O(v,s))u=D.b.O(t,v==="/"?"/":v+"/")
if(u)this.br1(v)}},
br1(d){var w,v,u=this.b,t=u.h(0,d)
if(t==null)return
w=t.a.deref()
if(w==null){u.H(0,d)
return}v=this.fR(0,d)
A:{if(x.G.b(v)){u=C.c9(v,x.N,x.X)
break A}if(x.f.b(v)){u=x.X
u=C.c9(v,u,u)
break A}if(x.j.b(v)){u=C.G(v,x.X)
break A}u=v
break A}w.m9(0,u)},
bI0(){var w=this.b
w.cY(w,new A.b9n())
w=this.c
w.cY(w,new A.b9o())},
p(){var w=this.d,v=C.G(w,x.aV),u=v.length,t=0
for(;t<v.length;v.length===u||(0,C.I)(v),++t)v[t].uv(0)
w.a6(0)
this.b.a6(0)
this.c.a6(0)}}
A.mn.prototype={}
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
A.Lh.prototype={
aE(){var w,v=this,u=v.a,t=x.N,s=C.H(t,x.X)
s.m(0,"surfaceId",v.b)
w=v.c
if(w!=null)s.m(0,"path",w)
if(v.e||A.dVd(u,"v1.0")>=0)s.m(0,"value",v.d)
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
A.MP.prototype={
aE(){return C.a5(["version",this.a,"agentFunctionResponse",this.b.aE()],x.N,x.z)}}
A.H2.prototype={
aE(){var w,v=C.H(x.N,x.X)
v.m(0,"functionCallId",this.a)
w=this.c
if(w instanceof A.Up)v.m(0,"error",w.aE())
else v.m(0,"value",this.b)
return v}}
A.Up.prototype={
aE(){return C.a5(["code",this.a,"message",this.b],x.N,x.X)}}
A.a4a.prototype={
aE(){return C.a5(["messages",this.caU()],x.N,x.X)},
caU(){var w,v,u,t=C.a([],x.bV)
for(w=this.a,v=w.length,u=0;u<v;++u)t.push(w[u].aE())
return t}}
A.a42.prototype={
aE(){var w,v=this,u=C.H(x.N,x.z)
u.m(0,"name",v.a)
u.m(0,"surfaceId",v.b)
u.m(0,"sourceComponentId",v.c)
u.m(0,"timestamp",v.d.cS().c4())
u.m(0,"context",v.e)
w=v.f
if(w!=null&&w.length!==0)u.m(0,"userMessage",w)
w=v.r
if(w!=null)u.m(0,"catalogId",w)
w=v.w
if(w!=null)u.m(0,"metadata",w)
return u},
gbK(d){return this.a}}
A.a43.prototype={
b6Y(d,e,f,g,h,i,j){var w,v=this,u="VALIDATION_FAILED",t=null
if(v.a!==u)return
i=v.d
if(i==null||i.length===0)throw C.y(A.cG("Field 'error.path' is required of a 'VALIDATION_FAILED' error.",t,u,B.aE,t,t,t))
w=!0
if(v.b!=null)if(v.f==null){w=v.r
w=w.gbz(w)}if(w)throw C.y(A.cG("A 'VALIDATION_FAILED' error must name the 'surfaceId' and 'path' that failed, and carry no other fields.",t,u,B.aE,t,t,t))},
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
A.bAp.prototype={}
A.Wf.prototype={
aE(){return C.a5(["version",this.a,"error",this.b.aE()],x.N,x.z)}}
A.aBq.prototype={
aE(){return C.a5(["version",this.a,"rendererFunctionResponse",this.b.aE()],x.N,x.z)}}
A.arp.prototype={
caT(d){var w=C.H(x.N,x.X)
w.m(0,"supportedCatalogIds",this.a)
return w}}
A.b0h.prototype={
c0U(d){var w,v,u=this.a,t=u.h(0,d)
if(t!=null)return t
for(u=new C.bt(u,C.N(u).i("bt<1,2>")).gS(0),w=d.c;u.t();){v=u.d
if(A.GI(v.a.c,w))return v.b}return null},
aE(){var w,v,u,t=C.H(x.N,x.X)
for(w=this.a,w=new C.bt(w,C.N(w).i("bt<1,2>")).gS(0);w.t();){v=w.d
u=v.a
t.m(0,u.c,v.b.caT(u))}return t}}
A.aE_.prototype={
alv(d){var w=this,v=w.a,u=d.a
if(v.V(0,u))throw C.y(A.b0j("Surface '"+u+"' already exists in this group.",null,"STATE_ERROR",null,u))
v.m(0,u,d)
w.b.m(0,u,d.ax.kZ(0,w.f.gaQG()))
w.c.m(0,u,d.ay.kZ(0,w.r.gaQG()))
w.d.lQ(d)},
a6p(d){var w=this.a3U(0,d)
if(w!=null){w.p()
this.e.lQ(d)}},
a3U(d,e){var w,v=this.a.H(0,e)
if(v!=null){w=this.b.H(0,e)
if(w!=null)w.uv(0)
w=this.c.H(0,e)
if(w!=null)w.uv(0)}return v},
p(){var w,v,u,t,s,r,q=this
for(w=q.a,w=C.iM(new C.bs(w,C.N(w).i("bs<1>")),!0,x.N),v=w.length,u=q.e,t=0;t<v;++t){s=w[t]
r=q.a3U(0,s)
if(r!=null){r.p()
u.lQ(s)}}q.d.p()
u.p()
q.f.p()
q.r.p()}}
A.Us.prototype={
n(d){return"A2uiWarning("+this.a+": "+this.b+")"}}
A.ta.prototype={
gbUZ(){return new C.ma(this.c,x.mr.cp(this.$ti.i("i4<1,j1>")).i("ma<1,2>"))},
gbVz(){var w=this.as
if(w==null)return null
return new A.bJQ(this,w)},
LF(d,e){var w,v=this,u=null,t="CATALOG_ERROR"
if(d!=null){w=v.c.h(0,d)
return w==null?C.aF(A.arm("Catalog not found: "+d+". "+e+" names a catalog surface '"+v.a+"' does not have. Available: "+J.MI(v.gbUZ().gbW(0),", ")+".",d,u,t,u,u,u)):w}w=v.b
return w==null?C.aF(A.arm(e+" names no catalogId and surface '"+v.a+"' has no default catalogId.",u,u,t,u,u,u)):w},
re(d){return this.LF(d,"Item")},
U3(d,e,f,g){return this.c_l(d,e,f,g)},
c_l(d,e,f,g){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$U3=C.h(function(h,a0){if(h===1)return C.i(a0,v)
for(;;)switch(w){case 0:A.Ug(f)
w=d.V(0,"event")&&x.f.b(d.h(0,"event"))?3:5
break
case 3:s=C.bQ(x.f.a(d.h(0,"event")),x.N,x.z)
w=4
break
case 5:w=!d.V(0,"name")?6:7
break
case 6:w=8
return C.b(t.pw(A.CO("INVALID_ACTION",d,null,"Invalid action payload in component '"+e+"': missing event or action name.",null,t.a)),$async$U3)
case 8:w=1
break
case 7:s=d
case 4:r=A.eOM(s.V(0,"metadata")?s.h(0,"metadata"):d.h(0,"metadata"),f)
q=s.h(0,"name")
w=typeof q!="string"||q.length===0?9:10
break
case 9:w=11
return C.b(t.pw(A.CO("INVALID_ACTION",d,null,"Invalid action payload in component '"+e+"': action name must be a non-empty string.",null,t.a)),$async$U3)
case 11:w=1
break
case 10:p=s.h(0,"context")
if(x.f.b(p)){o=A.aYk(p)
if(x.P.b(o))n=o
else{m=C.H(x.N,x.z)
for(l=J.dj(p),l=l.gS(l);l.t();){k=l.gC(l)
m.m(0,J.a3(k.a),A.aYk(k.b))}n=m}}else n=D.bH
if(g==null){m=t.Q.a.h(0,e)
j=m==null?null:m.c}else j=g
m=!1
if(j!=null)if(j.length!==0){m=t.b
m=j!==(m==null?null:m.a)}i=m?j:null
m=new C.aL(Date.now(),0,!1).cS()
l=typeof s.h(0,"userMessage")=="string"?C.be(s.h(0,"userMessage")):null
t.ax.lQ(new A.a42(q,t.a,e,m,n,l,i,r))
case 1:return C.j(u,v)}})
return C.k($async$U3,v)},
pw(d){return this.c_m(d)},
c_m(d){var w=0,v=C.l(x.H),u,t=this
var $async$pw=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:if(t.CW){w=1
break}C.jF(new A.bJR(t,d))
case 1:return C.j(u,v)}})
return C.k($async$pw,v)},
ane(d){return this.c_r(d)},
c_r(d){var w=0,v=C.l(x.H),u,t=this
var $async$ane=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:if(t.CW){w=1
break}C.jF(new A.bJS(t,new A.Us(d.a,d.b,d.c)))
case 1:return C.j(u,v)}})
return C.k($async$ane,v)},
p(){var w,v,u=this
u.CW=!0
w=$.dY8()
C.h5(u)
v=w.a.get(u)
if(v!=null){v.b=!0
v.d.a6(0)}w.m(0,u,null)
u.z.p()
u.Q.p()
u.f.p()
u.ax.p()
C.jF(new A.bJT(u))}}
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
A.bd4.prototype={
apu(d,e){var w,v,u,t,s,r,q,p=null,o="EXPRESSION_ERROR",n=e.length
if(n>1e4)throw C.y(A.iY("Expression template length ("+n+") exceeds maximum limit (10000)",p,o,p,p,p,p))
if(!D.b.k(e,"${"))return[e]
w=[]
v=new A.aRW(e)
while(u=v.b,u<n){if(w.length>=1000)throw C.y(A.iY("Expression parts count exceeds maximum limit (1000)",p,o,p,p,p,p))
if(D.b.e_(e,"${",u)){v.Dm(0,2)
t=this.aUv(this.aAT(v),1)
if(t!=null)w.push(t)}else if(D.b.e_(e,"\\${",u)){v.Dm(0,1)
s=v.b
v.Dm(0,2)
r=D.b.Z(e,s,v.b)
if(w.length!==0&&typeof D.c.gal(w)=="string")w[w.length-1]=C.be(D.c.gal(w))+r
else w.push(r)}else{while(q=v.b,q<n){if(D.b.e_(e,"${",q)||D.b.e_(e,"\\${",q))break
v.jJ(0)}r=D.b.Z(e,u,q)
if(w.length!==0&&typeof D.c.gal(w)=="string")w[w.length-1]=C.be(D.c.gal(w))+r
else w.push(r)}}n=C.a0(w).i("R<1>")
n=C.G(new C.R(w,new A.bd5(),n),n.i("J.E"))
return n},
aAT(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.b,p=d.a,o=p.length,n=1
for(;;){w=d.b
if(!(w<o&&n>0))break
v=d.jJ(0)
if(v==="{")++n
else if(v==="}")--n
else if(v==="'"||v==='"'){for(;;){if(!(d.b<o)){u=!1
break}t=d.jJ(0)
if(t==="\\"){if(d.b>=o)throw C.y(A.iY("Unclosed string literal in unclosed interpolation: trailing backslash before end of input",s,r,s,s,s,s))
d.jJ(0)}else if(t===v){u=!0
break}}if(!u)throw C.y(A.iY("Unclosed string literal in unclosed interpolation: missing "+v,s,r,s,s,s,s))}}if(n>0)throw C.y(A.iY("Unclosed interpolation: missing '}'",s,r,s,s,s,s))
return D.b.Z(p,q,w-1)},
aUv(d,e){var w,v,u,t=null,s=D.b.q(d),r=s.length
if(r===0)return""
w=new A.aRW(s)
v=this.aGy(w,e)
w.xo()
u=w.b
if(u<r)throw C.y(A.iY("Unexpected characters at end of expression: '"+D.b.az(s,u)+"'",t,"EXPRESSION_ERROR",t,t,t,t))
return v},
aGy(d,e){var w,v,u,t=this,s=null,r="EXPRESSION_ERROR"
if(e>100)throw C.y(A.iY("Max recursion depth reached in parse",s,r,s,s,s,s))
d.xo()
w=d.b
v=d.a
if(w>=v.length)return""
if(D.b.e_(v,"${",w)){d.Dm(0,2)
return t.aUv(t.aAT(d),e+1)}if(d.cm()==="'"||d.cm()==='"')return t.bG6(d)
if(t.byV(d))return t.bG2(d)
if(d.aoU("true"))return!0
if(d.aoU("false"))return!1
if(d.aoU("null"))return s
u=t.bLN(d)
d.xo()
if(d.cm()==="(")return t.bG0(u,d,e)
else{if(D.b.O(u,"@"))throw C.y(A.iY("Expected '(' after function name '"+u+"'",s,r,s,s,s,s))
if(u.length===0)return""
w=x.N
return C.a5(["path",u],w,w)}},
bLN(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.b
if(d.cm()==="@"){w=d.ln(1)
if(!this.byI(w)&&w!=="_")throw C.y(A.iY("Invalid identifier starting with '@' in expression",s,r,s,s,s,s))
d.jJ(0)
for(v=d.a,u=v.length;d.b<u;){t=d.cm()
if(this.byH(t)||t==="_")d.jJ(0)
else break}return D.b.Z(v,q,d.b)}for(v=d.a,u=v.length;d.b<u;){t=d.cm()
if(A.dU6(t)||t==="/"||t==="."||t==="-")d.jJ(0)
else if(t==="~"){w=d.ln(1)
if(w!=="0"&&w!=="1")throw C.y(A.iY("Invalid escape sequence '~"+(D.b.gad(w)?"":w)+"' in path: expected '~0' or '~1'",s,r,s,s,s,s))
d.Dm(0,2)}else break}return D.b.Z(v,q,d.b)},
bG0(d,e,f){var w,v,u,t,s,r=null,q="EXPRESSION_ERROR"
if(d.length!==0&&!D.b.O(d,"@")&&!A.x3(d,!1))throw C.y(A.iY("Invalid function name '"+d+"'",r,q,r,r,r,r))
e.aoS(0,"(")
e.xo()
w=x.N
v=C.H(w,x.z)
u=f+1
t=e.a.length
for(;;){if(!(e.b<t&&e.cm()!==")"))break
s=this.bLM(e)
e.xo()
if(!e.aoS(0,":"))throw C.y(A.iY("Expected ':' after argument name '"+s+"' in function '"+d+"'",r,q,r,r,r,r))
if(s.length===0)throw C.y(A.iY("Expected argument name before ':' in function '"+d+"'",r,q,r,r,r,r))
e.xo()
v.m(0,s,this.aGy(e,u))
e.xo()
if(e.cm()===","){e.jJ(0)
e.xo()}}if(!e.aoS(0,")"))throw C.y(A.iY("Expected ')' after function arguments for '"+d+"'",r,q,r,r,r,r))
return C.a5(["call",d,"args",v,"returnType","any"],w,x.K)},
bLM(d){var w,v=d.a,u=v.length
if(d.b>=u||!A.x3(d.cm(),!1))return""
w=d.b
d.jJ(0)
for(;;){if(!(d.b<u&&A.dU6(d.cm())))break
d.jJ(0)}return D.b.Z(v,w,d.b)},
bG6(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.jJ(0)
for(w=d.a.length,v="";d.b<w;){u=d.jJ(0)
if(u==="\\"){if(d.b>=w)throw C.y(A.iY("Unclosed string literal: trailing backslash before end of input",s,r,s,s,s,s))
t=d.jJ(0)
if(t==="n")v+="\n"
else if(t==="t")v+="\t"
else v=t==="r"?v+"\r":v+t}else if(u===q)return v.charCodeAt(0)==0?v:v
else v+=u}throw C.y(A.iY("Unclosed string literal: missing "+q,s,r,s,s,s,s))},
byV(d){var w=d.cm(),v=w==="-"||w==="+"?1:0
if(this.a1f(d.ln(v)))return!0
return d.ln(v)==="."&&this.a1f(d.ln(v+1))},
bG2(d){var w,v,u,t=null,s="EXPRESSION_ERROR",r=d.b
if(d.cm()==="-"||d.cm()==="+")d.jJ(0)
for(;;){if(!(this.a1f(d.cm())||d.cm()==="."))break
d.jJ(0)}this.bNG(d)
w=D.b.Z(d.a,r,d.b)
v=$.ej8()
if(!v.b.test(w))throw C.y(A.iY("Invalid number literal: '"+w+"'",t,s,t,t,t,t))
u=A.eP5(w)
if(!isFinite(u))throw C.y(A.iY("Number literal is out of range: '"+w+"'",t,s,t,t,t,t))
return u},
bNG(d){if(d.cm()!=="e"&&d.cm()!=="E")return
d.jJ(0)
if(d.cm()==="+"||d.cm()==="-")d.jJ(0)
while(this.a1f(d.cm()))d.jJ(0)},
byI(d){var w,v
if(d.length===0)return!1
w=d.charCodeAt(0)
if(!(w>=65&&w<=90))v=w>=97&&w<=122
else v=!0
return v},
byH(d){var w,v
if(d.length===0)return!1
w=d.charCodeAt(0)
v=!0
if(!(w>=48&&w<=57))if(!(w>=65&&w<=90))v=w>=97&&w<=122
return v},
a1f(d){var w
if(d.length===0)return!1
w=d.charCodeAt(0)
return w>=48&&w<=57}}
A.aRW.prototype={
ln(d){var w,v=this.b+d,u=this.a,t=u.length
if(v>=t)return""
w=v+2
return C.f4(new C.t1(D.b.Z(u,v,w<=t?w:t)).gN(0))},
cm(){return this.ln(0)},
Dm(d,e){var w,v,u,t,s,r,q=this
if(e==null)w=q.cm().length===0?1:q.cm().length
else w=e
v=q.b
u=q.a
t=u.length
s=Math.min(v,t)
r=Math.min(v+w,t)
q.b=r
return D.b.Z(u,s,r)},
jJ(d){return this.Dm(0,null)},
aoS(d,e){if(this.cm()===e){this.jJ(0)
return!0}return!1},
aoU(d){var w,v,u=this
if(D.b.e_(u.a,d,u.b)){w=d.length
v=u.ln(w)
if(v.length===0||!A.dU6(v)){u.Dm(0,w)
return!0}}return!1},
xo(){var w,v=this,u=v.a.length
for(;;){if(v.b<u){w=v.cm().charCodeAt(0)
w=w===32||w===9||w===10||w===13}else w=!1
if(!w)break
v.jJ(0)}}}
A.l6.prototype={
ab0(d){var w=this
if(w.d!=null||d==null)return w
return new A.l6(w.a,w.b,w.c,d)},
aE(){var w,v=this,u=C.H(x.N,x.X)
u.m(0,"path",v.a)
u.m(0,"code",v.b)
u.m(0,"message",v.c)
w=v.d
if(w!=null)u.m(0,"surfaceId",w)
return u},
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.l6&&e.a===v.a&&e.b===v.b&&e.c===v.c&&e.d==v.d
else w=!0
return w},
gG(d){var w=this
return C.aP(w.a,w.b,w.c,w.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"A2uiErrorDetail("+this.a+" ["+this.b+"]: "+this.c+")"}}
A.hT.prototype={
jS(d,e){var w=this,v=w.d,u=v==null?e:v,t=w.e,s=t==null?d:t
if(u==v&&s==t)return w
return new A.hT(w.a,w.b,w.c,u,s)},
rk(d){return this.jS(null,d)},
n(d){var w=this,v=w.c,u=v!=null?" (cause: "+C.n(v)+")":""
return C.ax(w).n(0)+" ["+w.b+"]: "+w.a+u},
$ibv:1}
A.lY.prototype={
pV(d,e,f,g){var w,v,u,t,s,r=this,q=r.d
if(q==null)q=g
w=r.e
if(w==null)w=e
v=f==null?r.f:f
u=d==null?r.r:d
t=C.a0(u).i("aa<1,l6>")
s=C.G(new C.aa(u,new A.b0k(q),t),t.i("at.E"))
return new A.lY(v,C.fH(s,x.v),r.a,r.b,r.c,q,w)},
jS(d,e){return this.pV(null,d,null,e)},
rk(d){return this.pV(null,null,null,d)},
arh(d,e,f){return this.pV(d,null,e,f)},
n(d){var w,v=this,u=v.f,t=u!=null&&u.length!==0?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.ax(v).n(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.Un.prototype={
jS(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.Un(v.f,v.a,v.b,v.c,u,w)},
rk(d){return this.jS(null,d)},
n(d){var w,v=this,u=v.f,t=u.length!==0?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.ax(v).n(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.mm.prototype={
jS(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.mm(v.f,v.r,v.a,v.b,v.c,u,w)},
rk(d){return this.jS(null,d)}}
A.Ur.prototype={
jS(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.Ur(v.a,v.b,v.c,u,w)},
rk(d){return this.jS(null,d)}}
A.a3Z.prototype={
jS(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.a3Z(v.f,v.a,v.b,v.c,u,w)},
rk(d){return this.jS(null,d)}}
A.zG.prototype={
jS(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.zG(v.f,v.a,v.b,v.c,u,w)},
rk(d){return this.jS(null,d)}}
A.H1.prototype={
jS(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return A.arm(v.a,v.f,v.c,v.b,w,v.Q,u)},
rk(d){return this.jS(null,d)}}
A.uH.prototype={
R(){return"RpcErrorCode."+this.b}}
A.pa.prototype={
jS(d,e){var w,v=this,u=v.e
if(u==null)u=d
w=v.d
if(w==null)w=e
return A.pb(v.a,v.f,v.c,v.b,v.r,u,w)},
rk(d){return this.jS(null,d)},
n(d){var w,v=this,u=v.e,t=u!=null?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.ax(v).n(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.Uq.prototype={
pV(d,e,f,g){var w,v,u,t,s=this,r=s.d
if(r==null)r=g
w=s.e
if(w==null)w=e
v=f==null?s.f:f
u=d==null?s.r:d
t=C.a0(u).i("aa<1,l6>")
u=C.G(new C.aa(u,new A.b0d(r),t),t.i("at.E"))
return A.CN(s.a,s.c,s.b,s.as,u,w,v,r)},
jS(d,e){return this.pV(null,d,null,e)},
rk(d){return this.pV(null,null,null,d)},
arh(d,e,f){return this.pV(d,null,e,f)}}
A.a41.prototype={
pV(d,e,f,g){var w,v,u,t,s=this,r=s.d
if(r==null)r=g
w=s.e
if(w==null)w=e
v=f==null?s.f:f
u=d==null?s.r:d
t=C.a0(u).i("aa<1,l6>")
u=C.G(new C.aa(u,new A.b0g(r),t),t.i("at.E"))
return A.aro(s.a,s.c,s.b,s.as,u,w,v,r)},
jS(d,e){return this.pV(null,d,null,e)},
rk(d){return this.pV(null,null,null,d)},
arh(d,e,f){return this.pV(d,null,e,f)}}
A.rd.prototype={
uv(d){var w=this
if(w.b==null)return
w.b=null
D.c.H(w.a.a,w)},
$ibI6:1}
A.lC.prototype={
lQ(d){var w,v,u,t,s,r,q,p,o=this.a
if(o.length===0)return
o=C.G(o,this.$ti.i("rd<1>"))
s=o.length
r=0
for(;r<o.length;o.length===s||(0,C.I)(o),++r){w=o[r]
try{v=w.b
if(v!=null)v.$1(d)}catch(q){u=C.a1(q)
t=C.ak(q)
p=$.eiY()
p.co(D.OU,"Error in EventNotifier listener",u,t)}}},
kZ(d,e){var w,v=this
if(v.b)return new A.rd(v,null,v.$ti.i("rd<1>"))
w=new A.rd(v,e,v.$ti.i("rd<1>"))
v.a.push(w)
return w},
p(){var w,v,u
this.b=!0
for(w=this.a,v=w.length,u=0;u<v;++u)w[u].b=null
D.c.a6(w)}}
A.jZ.prototype={
R(){return"A2uiProtocolVersion."+this.b},
gXn(){var w=this.c
return D.b.O(w,"v")?D.b.az(w,1):w},
ab(d,e){var w=this.d,v=e.d
if(w!==v)return w-v
w=this.e
v=e.e
if(w!==v)return w-v
return this.f-e.f},
$if9:1}
A.uD.prototype={}
A.wp.prototype={}
A.w_.prototype={}
A.DU.prototype={
gbW(d){var w,v,u=C.au(x.N)
for(w=this.a,w=w.gbV(w),w=w.gS(w);w.t();){v=w.gC(w)
if(v.b instanceof A.wp)u.E(0,v.a)}return u}}
A.b7t.prototype={
aRa(d){var w=this.a.h(0,d)
return w==null?B.zh:w}}
A.aAK.prototype={
kV(d){var w=C.a([],x.d)
new A.byq(this,new C.wI(x.bX),w).$1(d)
return w},
Lp(d){var w,v,u,t,s,r,q,p,o=x.N,n=x.X,m=C.H(o,n)
for(w=d.length,v=x.f,u=0;u<d.length;d.length===w||(0,C.I)(d),++u){t=J.w(d[u],"properties")
if(!v.b(t))continue
for(s=J.dj(t),s=s.gS(s);s.t();){r=s.gC(s)
q=r.a
q.toString
C.be(q)
p=m.V(0,q)
r=r.b
m.m(0,q,p?C.a5(["allOf",[m.h(0,q),r]],o,n):r)}}return m},
a8b(d,e){var w,v,u,t,s,r=[]
for(w=e.length,v=x.f,u=0;u<e.length;e.length===w||(0,C.I)(e),++u){t=e[u]
s=J.P(t)
if(v.b(s.h(t,"items")))r.push(s.h(t,"items"))}switch(r.length){case 0:r=null
break
case 1:r=D.c.gd3(r)
break
default:r=C.a5(["allOf",r],x.N,x.X)
break}return r},
c3w(d){var w,v,u=this,t="/$defs/CheckRule"
if(A.q9(d,t))return!0
if(A.q9(d,"/$defs/Checkable")&&!u.Lp(d).V(0,"@checks")&&!u.Lp(d).V(0,"checks"))return!0
w=u.a8b(0,d)
if(w==null)return!1
v=u.kV(w)
return A.q9(v,t)||D.c.aO(v,A.eQl())},
aa6(d){var w,v,u="/$defs/ComponentId",t="/$defs/Child"
if(A.q9(d,"/$defs/ChildList"))return B.a4u
w=D.c.aO(d,A.eQm())
if(w){v=this.kV(this.a8b(0,d))
return new A.w_(!A.q9(v,u)&&!A.q9(v,t))}if(A.q9(d,u)||A.q9(d,t))return B.X0
return null},
c0F(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=x.N,j=x.lH,i=C.H(k,j)
for(w=l.Lp(l.kV(l.a)),w=new C.bt(w,C.N(w).i("bt<1,2>")).gS(0);w.t();){v=w.d
u=v.a
if(u==="id"||u==="component")continue
t=l.kV(v.b)
s=l.aa6(t)
if(s!=null){i.m(0,u,s)
continue}r=l.kV(l.a8b(0,t))
q=l.aa6(r)
p=C.H(k,j)
for(o=l.Lp(r),o=new C.pz(o,o.r,o.e,C.N(o).i("pz<1,2>"));o.t();){n=o.d
m=l.aa6(l.kV(n.b))
if(m!=null)p.m(0,n.a,m)}if(p.a!==0)i.m(0,u,new A.DU(C.k_(p,k,j),q instanceof A.wp))
else if(q!=null)i.m(0,u,new A.w_(q instanceof A.w_&&q.a))}l.baD(i)
return C.k_(i,k,j)},
baD(d){var w,v,u,t,s,r,q,p,o,n=this,m="child",l=null,k="type",j="children"
for(w=n.kV(n.a),v=w.length,u=x.f,t=0;t<w.length;w.length===v||(0,C.I)(w),++t){s=J.w(w[t],"properties")
if(!u.b(s))continue
r=J.P(s)
q=n.akc(r.h(s,m))
if(!d.V(0,m))p=J.A(q==null?l:q.h(0,k),"string")
else p=!1
if(p)d.m(0,m,B.X0)
o=n.akc(r.h(s,j))
r=!1
if(!d.V(0,j)){p=o==null
if(J.A(p?l:o.h(0,k),"array")){r=n.akc(p?l:o.h(0,"items"))
r=J.A(r==null?l:r.h(0,k),"string")}}if(r)d.m(0,j,B.a4u)}},
akc(d){var w,v,u,t=new C.wI(x.bX),s=x.N,r=x.f,q=d
for(;;){if(!(r.b(q)&&t.E(0,q)))break
w=J.P(q)
v=w.h(q,"$ref")
if(typeof v!="string")return w.ms(q,s,x.X)
u=this.kV(C.a5(["$ref",v],s,s))
if(u.length<2)return w.ms(q,s,x.X)
q=u[1]}return null}}
A.fJ.prototype={
u(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.fJ&&e.a===this.a&&e.b===this.b
else w=!0
return w},
gG(d){return C.aP(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"CodePointRange("+this.a+", "+this.b+")"}}
A.Uy.prototype={
R(){return"AnchorKind."+this.b}}
A.j5.prototype={}
A.xx.prototype={}
A.qk.prototype={}
A.ud.prototype={}
A.w3.prototype={}
A.qg.prototype={}
A.xr.prototype={}
A.vn.prototype={}
A.uE.prototype={}
A.PV.prototype={
R(){return"RegexRejection."+this.b}}
A.YD.prototype={}
A.ab0.prototype={
n(d){return"RegexSyntaxError at "+this.b+": "+this.a},
$ibv:1}
A.cpQ.prototype={
ln(d){var w=this.b+d,v=this.a,u=v.length
return w<u?v[w]:null},
cm(){return this.ln(0)},
hm(d){var w=this.b,v=this.a
if(w>=v.length)throw C.y(A.hw("Unexpected end of pattern",w))
this.b=w+1
return v[w]},
a2e(){var w=this,v=C.a([w.aGv()],x.n6)
while(w.cm()==="|"){w.hm(0)
v.push(w.aGv())}return v.length===1?D.c.gN(v):new A.vn(C.fH(v,x.iW))},
aGv(){var w,v,u=this,t=C.a([],x.n6)
for(w=u.a;u.b<w.length;){v=u.cm()
if(v==="|"||v===")")break
t.push(u.bG3())}w=t.length
if(w===0)return B.aMe
if(w===1)return D.c.gN(t)
return new A.xr(C.fH(t,x.iW))},
bG3(){var w,v,u,t,s,r,q=this,p=q.bFY(),o=q.cm()
if(o==="*"||o==="+"||o==="?"||o==="{"){if(p instanceof A.qg||p instanceof A.w3)throw C.y(A.hw("Zero-width assertion cannot be quantified",q.b))
w=q.bG4()
v=w.b
u=null
t=w.a
u=t
s=v
if(q.cm()==="?")q.hm(0)
r=q.cm()
if(r==="*"||r==="+"||r==="?"||r==="{")throw C.y(A.hw("Possessive or chained quantifiers are not supported",q.b))
return new A.uE(p,s,u)}return p},
bG4(){var w,v,u,t,s=this,r=s.hm(0)
if(r==="*")return new C.T0(null,0)
if(r==="+")return new C.T0(null,1)
if(r==="?")return new C.T0(1,0)
w=s.b-1
v=s.aHp()
if(v==null)throw C.y(A.hw("Malformed quantifier: expected digits after '{'",w))
if(s.cm()===","){s.hm(0)
if(s.cm()==="}")u=null
else{t=s.aHp()
if(t==null)throw C.y(A.hw("Malformed quantifier: expected digits or '}' after ','",w))
u=t}}else u=v
if(s.cm()!=="}")throw C.y(A.hw("Unclosed or malformed '{m,n}' quantifier",w))
s.hm(0)
if(v>65535)throw C.y(A.hw("Quantifier lower bound "+C.n(v)+" exceeds 65535",w))
if(u!=null){if(u>65535)throw C.y(A.hw("Quantifier upper bound "+C.n(u)+" exceeds 65535",w))
if(u<v)throw C.y(A.hw("Quantifier range {"+C.n(v)+","+C.n(u)+"} is out of order",w))}return new C.T0(u,v)},
aHp(){var w,v,u=this,t=u.b,s=u.a,r=0
for(;;){if(u.b<s.length){w=u.cm()
w.toString
v=w.charCodeAt(0)
w=v>=48&&v<=57}else w=!1
if(!w)break
r=r*10+(u.hm(0).charCodeAt(0)-48)
if(r>2147483647)throw C.y(A.hw("Quantifier bound overflow",t))}return u.b===t?null:r},
bFY(){var w,v=this,u=v.cm()
if(u==null)throw C.y(A.hw("Unexpected end of pattern",v.b))
switch(u){case"^":v.hm(0)
return B.aLQ
case"$":v.hm(0)
return B.aLR
case".":v.hm(0)
return new A.qk(C.fH($.eid(),x.T))
case"(":return v.bG1()
case"[":return v.bG_()
case"\\":return v.bFZ()
case"*":case"+":case"?":case"{":throw C.y(A.hw("Unexpected quantifier '"+u+"' without preceding atom",v.b))
case"}":throw C.y(A.hw("Unescaped '}' outside quantifier; escape as '\\}'",v.b))
case"]":throw C.y(A.hw("Unescaped ']' outside character class; escape as '\\]'",v.b))
case")":throw C.y(A.hw("Unmatched ')'",v.b))
default:v.hm(0)
w=new C.t1(u).gN(0)
return new A.qk(C.fH(C.a([new A.fJ(w,w)],x.I),x.T))}},
bG1(){var w,v,u=this,t="Unclosed group '('",s=u.b
u.hm(0)
if(u.cm()==="?"){u.hm(0)
w=u.cm()
if(w===":"){u.hm(0)
v=u.a2e()
if(u.cm()!==")")throw C.y(A.hw(t,s))
u.hm(0)
return new A.ud(v)}if(w==="="||w==="!"){u.hm(0)
v=u.a2e()
if(u.cm()!==")")throw C.y(A.hw("Unclosed lookahead '('",s))
u.hm(0)
return new A.w3(v)}throw C.y(A.hw("Unsupported group construct '(?"+(w==null?"":w)+"'",s))}v=u.a2e()
if(u.cm()!==")")throw C.y(A.hw(t,s))
u.hm(0)
return new A.ud(v)},
bFZ(){var w,v,u,t=this,s=t.b
t.hm(0)
if(t.b>=t.a.length)throw C.y(A.hw("Trailing '\\' at end of pattern",s))
w=t.hm(0)
if(w==="b")return B.aLS
if(w==="B")return B.aLT
v=$.dXI().h(0,w)
if(v!=null)return new A.qk(C.fH(v,x.T))
u=t.aGD(w,s)
if(u!=null)return new A.qk(C.fH(C.a([new A.fJ(u,u)],x.I),x.T))
throw C.y(A.hw("Unsupported escape sequence '\\"+w+"'",s))},
aGD(d,e){var w,v,u,t,s=this,r="Unicode escape out of scalar range: 0x",q=B.d0u.h(0,d)
if(q!=null)return q
if(d==="0"){if(s.cm()!=null){w=s.cm()
w.toString
w=A.eFz(w)}else w=!1
if(w)throw C.y(A.hw("Octal escape sequences are not supported",e))
return 0}if(B.dLT.k(0,d))return new C.t1(d).gN(0)
if(d==="x")return s.aHq(2,e,"\\xHH")
if(d==="u"){if(s.cm()==="{"){s.hm(0)
w=s.a
v=0
u=0
for(;;){if(!(s.b<w.length&&s.cm()!=="}"))break
t=s.hm(0)
if(!A.e9f(t))throw C.y(A.hw("Invalid hex digit in '\\u{...}' escape",e));++v
u=(u<<4|C.eX(t,null,16))>>>0
if(u>1114111)throw C.y(A.hw(r+D.m.mM(u,16),e))}if(s.cm()!=="}"||v===0)throw C.y(A.hw("Malformed '\\u{...}' Unicode escape",e))
s.hm(0)
if(u>=55296&&u<=57343)throw C.y(A.hw(r+D.m.mM(u,16),e))
return u}u=s.aHq(4,e,"\\uHHHH")
if(u>=55296&&u<=57343)throw C.y(A.hw("Lone surrogate code point in \\uHHHH escape is not supported",e))
return u}return null},
aHq(d,e,f){var w,v,u
for(w="",v=0;v<d;++v){u=this.cm()
if(u==null||!A.e9f(u))throw C.y(A.hw("Malformed '"+f+"' escape",e))
w+=this.hm(0)}return C.eX(w,null,16)},
bG_(){var w,v,u,t,s,r,q,p,o,n=this,m="Unclosed character class '['",l=n.b
n.hm(0)
w=n.cm()==="^"
if(w)n.hm(0)
if(n.cm()==="]")throw C.y(A.hw("Empty character class is not allowed",l))
v=C.a([],x.I)
u=n.a
for(;;){if(!(n.b<u.length&&n.cm()!=="]"))break
if(n.cm()==="[")t=n.ln(1)===":"||n.ln(1)==="."||n.ln(1)==="="
else t=!1
if(t)throw C.y(A.hw("POSIX character classes are not supported",n.b))
s=n.aGu()
if(n.cm()==="-"&&n.ln(1)!=="]"){r=n.b
n.hm(0)
if(n.cm()==="-")throw C.y(A.hw("Character class subtraction is not supported",r))
if(n.b>=u.length)throw C.y(A.hw(m,l))
q=n.aGu()
t=s.a
if(t[1]||q.a[1])throw C.y(A.hw("Character class range endpoint cannot be a multi-character shorthand",r))
t=t[0]
t.toString
p=q.a[0]
p.toString
if(t>p)throw C.y(A.hw("Character class range out of order ("+t+" > "+p+")",r))
v.push(new A.fJ(t,p))}else{t=s.a
if(t[1]){t=t[3]
t.toString
D.c.v(v,t)}else{t=t[0]
t.toString
v.push(new A.fJ(t,t))}}}if(n.cm()!=="]")throw C.y(A.hw(m,l))
n.hm(0)
o=w?A.dye(v):A.a3_(v)
return new A.qk(C.fH(o,x.T))},
aGu(){var w,v,u,t=this,s=t.b,r=t.hm(0)
if(r==="[")throw C.y(A.hw("Unescaped '[' inside character class is not supported",s))
if(r==="&"&&t.cm()==="&")throw C.y(A.hw("Character class intersection is not supported",s))
if(r==="\\"){if(t.b>=t.a.length)throw C.y(A.hw("Trailing '\\' inside character class",s))
w=t.hm(0)
if(w==="b")return new C.LT([8,!1,s,null])
if(w==="-")return new C.LT([45,!1,s,null])
v=$.dXI().h(0,w)
if(v!=null)return new C.LT([null,!0,s,v])
u=t.aGD(w,s)
if(u!=null)return new C.LT([u,!1,s,null])
throw C.y(A.hw("Unsupported escape '\\"+w+"' inside character class",s))}return new C.LT([new C.t1(r).gN(0),!1,s,null])}}
A.cAD.prototype={}
A.aFb.prototype={
gx3(d){return B.tl},
gar_(){return B.dL3},
apn(d){var w,v,u,t,s,r,q=this,p=null,o=q.ask(d)
A:{if(d instanceof A.pn){w=C.a([new A.VN(d.b,d.c,d.d,d.e,p,p,p,o)],x.L)
break A}if(d instanceof A.C0){w=C.a([],x.d)
for(v=d.c,u=v.length,t=x.N,s=x.X,r=0;r<v.length;v.length===u||(0,C.I)(v),++r)w.push(J.cY(v[r],t,s))
w=C.a([new A.a_I(d.b,w,o)],x.L)
break A}if(d instanceof A.Lh){w=C.a([new A.a_J(d.b,d.c,d.d,o)],x.L)
break A}if(d instanceof A.Ah){w=C.a([new A.VY(d.b,o)],x.L)
break A}if(d instanceof A.zZ)q.aab("callRendererFunction")
if(d instanceof A.MP)q.aab("agentFunctionResponse")
w=q.aab(C.rl(C.ax(d).a,p))}return w}}
A.aFc.prototype={
gx3(d){return B.bR},
apn(d){var w,v,u,t,s,r,q=this.ask(d)
A:{if(d instanceof A.pn){w=C.a([new A.VN(d.b,d.c,null,d.e,d.f,d.r,d.w,q)],x.L)
break A}if(d instanceof A.C0){w=C.a([],x.d)
for(v=d.c,u=v.length,t=x.N,s=x.X,r=0;r<v.length;v.length===u||(0,C.I)(v),++r)w.push(J.cY(v[r],t,s))
w=C.a([new A.a_I(d.b,w,q)],x.L)
break A}if(d instanceof A.Lh){w=C.a([new A.a_J(d.b,d.c,d.d,q)],x.L)
break A}if(d instanceof A.Ah){w=C.a([new A.VY(d.b,q)],x.L)
break A}if(d instanceof A.zZ){w=C.a([new A.V7(d.b,d.c,d.d,q)],x.L)
break A}if(d instanceof A.MP){w=C.a([new A.a49(d.b,q)],x.L)
break A}w=this.aab(C.rl(C.ax(d).a,null))}return w}}
A.RG.prototype={
gar_(){return C.dT([this.gx3(this)],x.e)},
aON(d){var w=null
if(this.gar_().k(0,d))return
throw C.y(A.cG("Invalid "+this.gx3(this).c+" message: it declares version '"+d.c+"', which this adapter does not serve.",w,"VALIDATION_FAILED",B.aE,w,w,w))},
ask(d){var w=A.a40(d.a)
this.aON(w)
return w},
aab(d){var w=null
return C.aF(A.cG("Invalid "+this.gx3(this).c+" message: '"+d+"' is not defined in this version.",w,"VALIDATION_FAILED",B.aE,w,w,w))}}
A.bTf.prototype={
aNB(d){var w=null,v=this.a,u=v.h(0,d)
return u==null?C.aF(A.cG("Unsupported protocol version '"+d.c+"'. Supported versions: "+v.gbW(0).dJ(0,new A.bTg(),x.N).a3(0,", ")+".",w,"VALIDATION_FAILED",B.aE,w,w,w)):u}}
A.xK.prototype={}
A.VN.prototype={}
A.a_I.prototype={}
A.a_J.prototype={}
A.VY.prototype={}
A.V7.prototype={}
A.a49.prototype={}
A.ayk.prototype={
gtB(){var w=this,v=w.b
return v===$?w.b=new I.lM(w.c,w.$ti.i("lM<i4<1,j1>>")):v},
gaat(){var w,v=this,u=v.Q
if(u===$){w=v.gtB()
v.Q!==$&&C.ba()
u=v.Q=new A.bB1(w,D.lh,v.as,C.H(x.N,x.eu),D.eV)}return u},
Wy(d,e){var w=this,v=w.r,u=(v==null?w.f:v).d
return w.x.bm(0,new C.aG(d.a,e,u),new A.boV(w,d,e,u))},
cbH(d){return this.Wy(d,B.tl)},
bVQ(d){var w,v,u,t
for(w=this.gtB(),v=w.$ti,u=new C.bi(w,w.gD(0),v.i("bi<b0.E>")),v=v.i("b0.E");u.t();){t=u.d
if(t==null)t=v.a(t)
if(t.a===d)return t}throw C.y(A.kI("Catalog '"+d+"' is not supported by this processor. Supported: "+w.dJ(w,new A.boS(this),x.N).a3(0,", ")+".",d,null,"CATALOG_ERROR",null,null))},
aUP(d,e){this.aNk(e,new A.boU(this,d,!1))},
aUO(d){return this.aUP(d,null)},
c8n(d,e,f){return this.aNk(f,new A.boT(this,d,!1))},
c8m(d){return this.c8n(d,!1,null)},
bTb(d,e){var w,v
if(d==null)return e.$0()
w=this.r
this.r=d
try{v=e.$0()
return v}finally{this.r=w}},
aNk(d,e){return this.bTb(d,e,x.z)},
bR3(d){var w,v,u
try{v=A.e1O(d)
return v}catch(u){v=C.a1(u)
if(v instanceof A.hT){w=v
this.Pc(w,d)
throw u}else throw u}},
bLb(d,e){var w,v,u,t
try{u=this.aji(d)
return u}catch(t){u=C.a1(t)
if(u instanceof A.hT){w=u
v=A.e1M(w,d,e)
this.Pc(v,d)
throw C.y(v)}else throw t}},
bd0(d,e){var w,v,u,t,s
try{u=this.avV(d,!1)
return u}catch(t){u=C.a1(t)
if(u instanceof A.hT){w=u
u=d.a
s=A.boH(u,"surfaceId")
v=w.jS(A.boH(u,"functionCallId"),s)
this.Pc(v,u)
throw C.y(v)}else throw t}},
bp5(){var w,v=this.d.c
if(v!=null)return v
w=this.gtB()
return!w.gad(w)&&w.cG(w,new A.boI(this))?"1.0":"v0.9"},
Pc(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.err(e,k.bp5()),h=x.f.b(e)&&J.eH(e,"callRendererFunction"),g=d.d
g=g!=null&&g.length!==0?g:j
if(g==null)t=j
else t=g
if(t==null)t=A.e1K(e,"surfaceId")
g=d.e
g=g!=null&&g.length!==0?g:j
if(g==null)s=j
else s=g
if(s==null)s=A.e1K(e,"functionCallId")
r=A.ero(d,i,h)
q=A.erq(d,r)
p=h&&s!=null
if(p)g=j
else g=t==null?"":t
o=p?s:j
w=new A.Wf(A.CO(r,j,o,d.a,q,g),i)
n=w.b.b
m=n!=null&&n.length!==0?k.a.a.h(0,n):j
if(m!=null)m.pw(w.b)
else k.a.r.lQ(w.b)
v=k.as
if(!k.ax&&v!=null)try{u=v.$1(w)
if(x._.b(u))u.bZ(new A.boG())}catch(l){}return w},
aji(d){var w,v,u,t=null,s=d instanceof A.mn,r=s?d:t
if(s)return new C.ajR(r.aE(),this.e.aNB(A.a40(r.a)).apn(r))
if(x.f.b(d)){s=J.CL(J.iE(d),new A.boO())
w=d}else{w=t
s=!1}if(s){s=x.N
v=this.bTc(J.cY(w,s,x.X))
u=this.e.aNB(A.a40(v.h(0,"version")))
u.aON(A.a40(v.h(0,"version")))
return new C.ajR(v,u.apn(A.dYM(C.bQ(v,s,x.z))))}throw C.y(A.cG("Invalid JSON: Each message must be a JSON object with string keys; got "+J.b8(d).n(0)+".",t,"VALIDATION_FAILED",B.aE,t,t,t))},
bTc(d){var w,v,u,t,s,r="createSurface",q=this.r
if(q==null)q=this.f
if(!q.d)return d
w=d.h(0,r)
if(x.f.b(w)){q=J.d3(w)
q=!q.V(w,"theme")||!J.CL(q.gbW(w),new A.boR())}else q=!0
if(q)return d
v=d.h(0,"version")
u=typeof v=="string"?A.dOx(v):null
if(u==null||u.ab(0,B.bR)<0)return d
q=x.N
t=x.X
s=C.c9(d,q,t)
t=C.bQ(w,q,t)
t.H(0,"theme")
s.m(0,r,t)
return s},
avV(d,e){var w,v
A.ebg(d.a)
w=C.a([],x.o0)
for(v=J.aj(d.b);v.t();)w.push(this.bHM(v.gC(v),!1))
return w},
bHM(d,e){var w,v,u,t,s,r=this,q=null
A:{if(d instanceof A.VN){r.blq(d)
break A}if(d instanceof A.a_I){w=r.aKS(d.b)
r.avW(w,r.ay0(w,d.c,d.a))
break A}if(d instanceof A.a_J){v=d.b
w=r.aKS(v)
u=d.c
if(u!=null&&u.length!==0&&!D.b.O(u,"/")){t="Invalid path syntax: '"+u+"'"
throw C.y(A.cG(t,q,"VALIDATION_FAILED",C.a([A.MK("invalid_value",t,"/path",v)],x.w),q,"/path",v))}v=u==null?"/":u
w.z.AQ(0,v,d.d)
break A}if(d instanceof A.VY){v=d.b
r.a.a6p(v)
r.gaat().bVG(v)
break A}if(d instanceof A.V7){if(r.cx){r.ayc(d,!1)
return q}r.ayc(d,!1)
v=d.b
s=v!=null?r.a.a.h(0,v):q
return r.gaat().Uv(new A.zZ(v,d.c,d.d,d.a.c),new A.bcT(!1),s)}if(d instanceof A.a49)r.gaat().c1_(new A.MP(d.b,d.a.c))}return q},
bVX(d,e){var w,v,u,t,s,r,q=d.b
A:{if(typeof q=="string"){w=!e
v=q}else{v=null
w=!1}if(w){w=this.a.a.h(0,v)
break A}w=null
break A}for(u=this.aji(d).b,t=u.length,s=0;s<u.length;u.length===t||(0,C.I)(u),++s){r=u[s]
if(r instanceof A.V7)this.ay8(r,!1,w)}},
ayc(d,e){var w,v=null,u=d.b
if(typeof u=="string"){w=this.a.a.h(0,u)
if(w==null)w=C.aF(A.cG("Function call '"+d.c+"' names surface '"+u+"', which does not exist.",v,"VALIDATION_FAILED",B.aE,v,v,v))}else w=v
this.ay8(d,!1,w)},
ay8(d,e,f){var w,v=null,u="VALIDATION_FAILED",t="Function call '"+d.c+"'",s=A.WB(d.d),r=s.a,q=s.d
if(q==null)q=C.aF(A.cG(t+" names no catalogId, which a callRendererFunction requires.",v,u,B.aE,v,v,v))
if(new A.boz(this,d).$2(q,t).y.h(0,r)==null)C.aF(A.cG(t+" names '"+r+"', which catalog '"+q+"' does not declare.",v,u,B.aE,v,v,v))
w=A.cG(t+" names '"+r+"', which only the renderer may call (allowedCallers is rendererOnly).",v,u,B.aE,v,v,v)
throw C.y(w)},
blq(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.bOL(a6),a5=a4!=null
if(a5)a2.biy(a4,a6)
o=a2.a
n=a6.b
if(o.a.h(0,n)!=null)throw C.y(A.CN("Surface "+n+" already exists.",a3,"INTEGRITY_ERROR",D.t,B.aE,a3,a3,a3))
if(a5&&a6.a.ab(0,B.bR)<0)a2.cbH(a4).cbF(a6.d)
w=C.eh()
m=a2.$ti
l=m.i("q<i4<1,j1>>")
k=C.a([],l)
for(j=a2.gtB(),i=j.$ti,j=new C.bi(j,j.gD(0),i.i("bi<b0.E>")),h=a6.a,g=h.c,i=i.i("b0.E");j.t();){f=j.d
if(f==null)f=i.a(f)
e=f.f
if(A.GI(e.c,g))k.push(f)}j=a2.r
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
m=new A.ta(n,a4,A.evz(n,g,l,m.c),new A.lC(f,x.oO),g,j,A.e_k(),new A.aDZ(C.H(a5,x.fQ),new A.lC(C.a([],x.mD),x.iT),new A.lC(C.a([],x.eE),x.cj),a4),a3,256,new A.lC(e,x.aK),new A.lC(d,x.bo),new A.lC(a0,x.du),m.i("ta<1>"))
A.Ug(i)
m.e=A.r_(A.aZI(i),a3,x.b)
w.sf9(m)
v=null
u=a6.f
if(u!=null&&J.aq(u)!==0)try{v=a2.ay0(w.bk(),u,h)}catch(a1){w.bk().p()
throw a1}o.alv(w.bk())
try{t=a6.r
s=null
if(x.f.b(t)){s=t
for(m=J.dj(s),m=m.gS(m),l=x.X,k=x.eO;m.t();){r=m.gC(m)
if(r.a.length===0){j=w
i=j.b
if(i==null?j==null:i===j)C.aF(C.xP(j.a))
j=k.a(i.z.fR(0,"/"))
j=j==null?a3:J.cY(j,a5,l)
q=C.bQ(j==null?D.zg:j,a5,l)
if(r.b==null)J.l5(q,"")
else J.bo(q,"",r.b)
j=w
i=j.b
if(i==null?j==null:i===j)C.aF(C.xP(j.a))
i.z.AQ(0,"/",q)}else{j=r.a
j=C.a6(j,"~","~0")
p=C.a6(j,"/","~1")
j=w
i=j.b
if(i==null?j==null:i===j)C.aF(C.xP(j.a))
i.z.AQ(0,"/"+C.n(p),r.b)}}}if(v!=null)a2.avW(w.bk(),v)}catch(a1){o.a6p(n)
throw a1}},
bOL(d){var w=null,v=d.c
if(typeof v=="string")return this.bVQ(v)
if(d.a.ab(0,B.bR)<0)throw C.y(A.cG("Message 'createSurface' for surface '"+d.b+"' names no catalogId.",w,"VALIDATION_FAILED",B.aE,w,w,w))
return w},
biy(d,e){var w,v,u=e.a.c,t=d.f.c
if(A.GI(t,u))return
w="targets protocol version '"+t+"',"
v=d.a
throw C.y(A.kI("Catalog '"+v+"' "+w+" which is incompatible with the '"+u+"' message creating surface '"+e.b+"'.",v,null,"CATALOG_ERROR",null,null))},
bJ2(d,e){var w,v,u,t,s,r=x.N,q=C.au(r),p=d.b
if(p!=null)q.E(0,p.a)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.I)(e),++v){u=e[v]
if(u!=null)q.E(0,u)}w=q.$ti.i("@<1>").cp(this.$ti.i("i4<1,j1>")).i("kr<1,2>")
t=C.H(r,x.ht)
for(r=new C.AS(q.gS(0),d.gaVF(),w.i("AS<1,2>")),q=this.y,w=w.y[1];r.t();){s=r.a
if(s==null)s=w.a(s)
J.ka(q.bm(0,s.a,new A.boK(s)),new A.boL(t))}return t},
bjP(d,e){var w,v,u,t,s=x.N,r=C.au(s),q=d.b
if(q!=null)r.E(0,q.a)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.I)(e),++v){u=J.w(e[v],"@catalogId")
if(typeof u=="string")r.E(0,u)}w=r.$ti.i("@<1>").cp(this.$ti.i("i4<1,j1>")).i("kr<1,2>")
t=C.H(s,x.dx)
for(s=new C.AS(r.gS(0),d.gaVF(),w.i("AS<1,2>")),w=w.y[1];s.t();){r=s.a
J.ka(this.ajl(r==null?w.a(r):r),new A.boF(t))}return t},
ajl(d){return this.z.bm(0,d.a,new A.boP(d))},
aKS(d){var w=this.a.a.h(0,d)
if(w==null)throw C.y(A.CN("Surface not found for message: "+d,null,"INTEGRITY_ERROR",D.t,B.aE,null,null,d))
return w},
ay0(a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=null,a5="@catalogId",a6=a7.Q
if(a9.ab(0,B.bR)>=0)for(w=0;w<a8.length;++w){v=J.w(a8[w],"id")
if(typeof v=="string"&&!A.x3(v,!1)){u="Component id '"+v+"' must be a valid UAX #31 identifier"
throw C.y(A.e1P(A.cG(u,a4,"VALIDATION_FAILED",C.a([A.MK("invalid_value",u,"/id",a4)],x.w),a4,"/id",a4),w,a7.a))}}t=x.d
s=C.a([],t)
for(w=0;w<a8.length;++w)s.push(a3.bK2(a8[w],w,a7,a9))
r=C.G(a6.gbVR(),x.x)
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.I)(s),++p)r.push(C.bh(J.w(s[p],a5)))
o=a3.bJ2(a7,r)
n=a3.r
if(n==null)n=a3.f
q=a7.y
m=a6.bVW(s,n,o,q)
l=a7.b
k=x.N
j=C.au(k)
i=l!=null
if(i)j.E(0,l.a)
for(h=r.length,p=0;p<r.length;r.length===h||(0,C.I)(r),++p){v=r[p]
if(v!=null)j.E(0,v)}r=j.$ti.i("R<1>")
g=C.cl(new C.R(j,new A.bow(a3,a7),r),r.i("J.E"))
r=g.a
if(r===0)return new C.a1T(o,s,a9)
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
a1=v}if(i)r.m(0,v,C.be(a0?a1:d))}if(A.eKL(s,o,a3.ajl(l),m.gc7d(),q,new A.box(r,a6)))return new C.a1T(o,s,a9)}t=C.a([],t)
for(r=a6.a,r=new C.fa(r,r.r,r.e),j=x.X;r.t();){i=r.d
if(!D.c.aO(s,new A.boy(i))){h=i.aE()
a2=C.um(a4,a4,k,j)
a2.v(0,h)
i=i.c
if(i!=null)a2.m(0,a5,i)
t.push(a2)}}r=C.G(s,x.G)
D.c.v(r,t)
A.eKu(s,o,a3.bjP(a7,r),t,q,a7.a)
return new C.a1T(o,s,a9)},
avW(d,e){var w
A.Cw(new A.bov(this,d,e))
w=d.Q
if(w.e!=null&&e.b===w.r)w.f=w.d
w.r=null},
bcW(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a3.Q
a2.y=a4.a
w=a4.c.ab(0,B.bR)>=0
v=w?B.dKz:B.dKF
for(u=a4.b,t=u.length,s=a2.a,r=x.N,q=x.z,p=x.f,o=x.X,n=0;n<u.length;u.length===t||(0,C.I)(u),++n){m=u[n]
l=J.P(m)
k=l.h(m,"id")
k.toString
C.be(k)
j=l.h(m,"component")
j.toString
C.be(j)
i=w?C.bh(l.h(m,"@catalogId")):null
h=null
if(w){g=l.h(m,"@metadata")
A:{if(p.b(g)){f=C.bQ(g,r,o)
break A}f=h
break A}h=f}f=C.H(r,q)
for(l=l.gbV(m),l=l.gS(l);l.t();){e=l.gC(l)
d=e.a
if(!v.k(0,d))f.m(0,d,e.b)}a0=a3.LF(i,"Component '"+k+"'")
a1=s.h(0,k)
l=a1!=null
if(l&&a1.b===j&&a3.re(a1.c)===a0){A.Cw(new A.bou(a1,f,h))
continue}if(l)a2.aaf(k)
a2.aNC(A.e_3(k,j,f,i,h))}},
bK2(d,e,f,g){var w,v,u,t
try{u=this.bK1(d,f,g)
return u}catch(t){u=C.a1(t)
if(u instanceof A.lY){w=u
throw C.y(A.e1P(w,e,f.a))}else if(u instanceof A.hT){v=u
throw C.y(v.rk(f.a))}else throw t}},
bK1(d,e,f){var w,v,u,t,s=null,r="VALIDATION_FAILED",q="component",p="/component",o=J.P(d),n=o.h(d,"id")
if(typeof n!="string")throw C.y(A.cG("Component missing an 'id'.",s,r,B.aE,s,"/id",s))
w=o.h(d,q)
v=f.ab(0,B.bR)>=0
o=w==null
if(!o&&typeof w!="string")throw C.y(A.cG("Component '"+n+"' has a 'component' type that is not a string.",s,r,B.aE,s,p,s))
u=e.Q.a.h(0,n)
C.bh(w)
if(o)t=u==null?s:u.b
else t=w
if(t==null)throw C.y(A.cG("Cannot create component "+n+" without a 'component' type.",s,r,B.aE,s,p,s))
if(v&&o)throw C.y(A.cG("Component "+n+" names no 'component' type. From v1.0 every component in updateComponents must name its type.",s,r,B.aE,s,p,s))
if(!v){o=C.c9(d,x.N,x.X)
o.m(0,q,t)
this.Wy(e.LF(s,"Component '"+n+"'"),f).aWy(o)
return o}return this.bKb(d,n,t,e,f)},
bKb(d,e,f,g,a0){var w,v,u,t,s,r,q,p,o=this,n=null,m="catalogId",l="metadata",k=o.bp_(d,e,f,g),j="Component '"+e,i=g.LF(k,j+"'"),h=i.a6i(f)
if(k!=null&&!J.eH(d,"@catalogId")&&h.k(0,m)){w=C.cl(h,x.N)
w.H(0,m)
h=w}v=i.aou(f)
u=A.erv(d,h,e)
t=n
s=u.b
t=s
if(t!=null){if(!x.f.b(t)||J.je(J.iE(t),new A.boM())){w=C.n(u.a)
throw C.y(A.cG(j+"' has '"+w+"' that is not an object with string keys.",n,"VALIDATION_FAILED",B.aE,n,"/"+w,n))}A.Ug(t)}o.Wy(i,a0).aWy(o.bjK(d,i,g,h))
j=x.N
w=C.dT(["id","component","@catalogId","@metadata"],j)
if(!h.k(0,m))w.E(0,m)
if(!h.k(0,l))w.E(0,l)
j=C.H(j,x.X)
for(r=J.dj(d),r=r.gS(r);r.t();){q=r.gC(r)
p=q.a
if(!w.k(0,p))j.m(0,p,q.b)}o.bSk(j,e,i,i===g.b,new A.boN(o,g),a0,"in component '"+e+"'")
return A.erx(d,h,k,t,v,f)},
bp_(d,e,f,g){var w,v,u="@catalogId",t=null,s="VALIDATION_FAILED",r="catalogId",q=J.d3(d)
if(q.V(d,u)){w=q.h(d,u)
if(typeof w!="string"||w.length===0)throw C.y(A.cG("Component '"+e+"' has an invalid '@catalogId'.",t,s,B.aE,t,"/@catalogId",t))
return w}v=g.b
v=v==null?t:v.a6i(f).k(0,r)
if(v!==!0&&q.V(d,r)){w=q.h(d,r)
if(typeof w!="string")throw C.y(A.cG("Component '"+e+"' has a non-string 'catalogId'.",t,s,B.aE,t,"/catalogId",t))
return w}return t},
bjK(d,e,f,g){var w,v,u,t,s,r,q,p,o="catalogId",n="@catalogId"
if(!g.k(0,o)){w=J.d3(d)
v=w.V(d,n)&&w.V(d,o)}else v=!1
u=g.k(0,o)||v
w=C.H(x.N,x.X)
for(t=J.d3(d),s=t.gbV(d),s=s.gS(s);s.t();){r=s.gC(s)
q=r.a
if(q!=="@catalogId")p=q!=="catalogId"||u
else p=!1
if(p)w.m(0,q,r.b)}if(v)w.m(0,n,t.h(d,n))
else if(e!==f.b)w.m(0,n,e.a)
return w},
aN0(d,e,f,g,h,i,j,k,l,m,n,o,p){var w,v,u,t,s,r,q=new A.boQ(this,j,k,m,e,o,p,h,g,f,i,n)
if(x.j.b(d)){for(w=J.P(d),v=l+"/",u=0;u<w.gD(d);++u)q.$2(w.h(d,u),v+u)
return}if(!x.f.b(d))return
if(n&&l.length!==0&&J.eH(d,"@path"))A.ert(d,p+" at "+l,l)
t=l.length===0?null:J.w(d,"@call")
if(typeof t=="string")this.biN(d,t,e,f,g,h,i,j,k,l,m,n,o,p)
for(w=J.dj(d),w=w.gS(w),v=l+"/";w.t();){s=w.gC(w)
r=s.b
s=s.a
if(typeof s=="string"){s=C.a6(s,"~","~0")
s=v+C.a6(s,"/","~1")}else s=l
q.$2(r,s)}},
bSk(d,e,f,g,h,i,j){return this.aN0(d,B.ctH,!1,!1,e,!1,f,g,"",h,!1,i,j)},
bCk(d,e,f,g){var w,v,u
A:{w=d instanceof A.j1
if(w){v=f
u=B.Vy}else{u=null
v=!1}if(v){v="Function '"+e+y.Y
break A}if(w)v=B.Vx===u&&!f
else v=!1
if(v){v="Function '"+e+y.P
break A}if(w){v=d.f
v=v===!0&&g}else v=!1
if(v){v="Function '"+e+"' requires a user activation, and a call from the agent has none."
break A}v=null
break A}return v},
biN(d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j="catalogId",i=null,h="VALIDATION_FAILED",g="Function call '"+a0+"' "+b2,f=J.P(d),e=f.h(d,j)
if(f.V(d,j)&&typeof e!="string"){f=e==null?g+" has a null 'catalogId', and 'catalogId' must be a string.":g+" has a non-string 'catalogId'."
throw C.y(A.cG(f,i,h,B.aE,i,a8+"/catalogId",i))}s=f.h(d,"args")
A:{r=s==null
if(r&&!f.V(d,"args")){f=B.my
break A}if(x.f.b(s)){f=J.cY(s,x.N,x.X)
break A}if(r)C.aF(A.cG(g+" has null 'args', and 'args' must be an object.",i,h,B.aE,i,a8+"/args",i))
f=C.aF(A.cG(g+" has non-object 'args'.",i,h,B.aE,i,a8+"/args",i))}if(a0==="@index"&&b0)throw C.y(A.cG(g+" calls '@index', which has no list item here: the arguments of a callRendererFunction are resolved at the root, outside any list template.",i,h,B.aE,i,a8,i))
if(D.b.O(a0,"@")){A.ery(a0,f,d,g,a8)
if(a3)this.Wy(a6,b1).aWz(d)
return}w=new A.boD(this,a0,a2,a5,g,a8,b1,a3,d,e,a6,a7,f,a4)
q=a9.$2(C.bh(e),g)
if(q!=null){w.$1(q)
return}f=C.a([],this.$ti.i("q<i4<1,j1>>"))
for(p=a1.length,o=0;o<a1.length;a1.length===p||(0,C.I)(a1),++o){n=a1[o]
if(n.y.V(0,a0))f.push(n)}p=f.length
if(p===0){m="Unrecognized function '"+a0+"': "+g+" names no catalogId, and no catalog this processor holds declares it."
throw C.y(A.cG(m,i,h,C.a([A.MK("unrecognized_function",m,a8,i)],x.w),i,a8,i))}v=null
for(o=0;o<f.length;f.length===p||(0,C.I)(f),++o){u=f[o]
try{w.$1(u)
return}catch(l){k=C.a1(l)
if(k instanceof A.lY){t=k
if(v==null)v=t}else throw l}}f=v
f.toString
throw C.y(f)}}
A.a12.prototype={
a6Z(d,e){return C.aF(C.bM("Function '"+this.a+"' is a signature only and cannot be invoked."))}}
A.b7m.prototype={}
A.XE.prototype={
R(){return"NodeState."+this.b}}
A.j2.prototype={
b_r(d){var w
if(this.Q)return
w=this.r
if(!A.eHG(w.cm(),d))w.m9(0,d)},
p(){var w,v,u=this
if(u.Q)return
u.Q=!0
w=u.z
w.toString
for(v=0;!1;++v)u.bLi(w[v])
u.z=null
u.x.wD(u.a)},
bLi(d){var w,v,u,t
try{d.$0()}catch(u){w=C.a1(u)
v=C.ak(u)
t=$.dXW()
t.co(D.OU,"ComponentNode cleanup error ("+this.a+")",w,v)}},
aE(){var w,v,u,t=this,s=t.f
if(s!==B.nG)return C.a5(["id",t.b,"type",t.c,"state",s.c],x.N,x.X)
w=C.a5(["id",t.b,"type",t.c],x.N,x.X)
v=t.w.cm()
if(v!=null)w.m(0,"metadata",v)
for(s=J.dj(t.r.cm()),s=s.gS(s);s.t();){u=s.gC(s)
w.m(0,u.a,A.dBW(u.b))}return w},
$imZ:1}
A.c05.prototype={
wD(d){var w,v,u,t,s,r,q,p,o=this.a,n=C.G(o,x.kH)
D.c.a6(o)
for(o=n.length,t="ComponentNode destruction listener error ("+d+")",s=0;s<n.length;n.length===o||(0,C.I)(n),++s){r=n[s]
w=r.b
if(w!=null){r.b=null
try{w.$1(null)}catch(q){v=C.a1(q)
u=C.ak(q)
p=$.dXW()
p.co(D.OU,t,v,u)}}}}}
A.la.prototype={
auR(d){return this.as===d?this.at:null},
gwm(d){var w,v,u,t,s,r
for(w=x.s,v=this;v!=null;v=v.z){u=v.Q
if(u!=null)return u
t=D.c.V9(C.a(v.x.split("/"),w),new A.b9d(),new A.b9e())
s=$.eff()
r=s.b.test(t)?C.b7(t,null):null
if(r!=null)return r}return null},
aOo(d){var w,v,u=this.y
u=u!=null&&u.ab(0,B.bR)>=0
w=x.N
v=x.X
return u?C.a5(["@path",d],w,v):C.a5(["path",d],w,v)},
V_(d){var w
if(!x.f.b(d))return!1
w=this.y
if(w!=null&&w.ab(0,B.bR)>=0)w=typeof J.w(d,"@path")=="string"
else{w=J.P(d)
w=typeof w.h(d,"path")=="string"&&!w.V(d,"componentId")}return w},
V0(d){var w,v
if(!x.f.b(d))return!1
w=this.y
w=w!=null&&w.ab(0,B.bR)>=0
v=J.P(d)
return w?typeof v.h(d,"@call")=="string":typeof v.h(d,"call")=="string"},
SK(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k="args",j="catalogId",i=l.y
if(!(i!=null&&i.ab(0,B.bR)>=0))return d
if(x.j.b(d)){i=[]
for(w=J.aj(d);w.t();)i.push(l.SK(w.gC(w)))
return i}i=x.f
if(!i.b(d))return d
w=J.P(d)
if(typeof w.h(d,"path")=="string"&&!w.V(d,"componentId")&&!w.V(d,"@path"))return l.aOo(C.be(w.h(d,"path")))
v=w.h(d,"call")
if(typeof w.h(d,"@call")=="string"){u=w.h(d,k)
v=x.N
t=x.X
s=C.H(v,t)
for(w=w.gbV(d),w=w.gS(w);w.t();){r=w.gC(w)
q=r.a
p=J.fF(q)
if(!p.u(q,k))s.m(0,p.n(q),r.b)}w=C.H(v,t)
if(i.b(u))for(i=J.dj(u),i=i.gS(i);i.t();){v=i.gC(i)
w.m(0,J.a3(v.a),l.SK(v.b))}s.m(0,k,w)
return s}if(typeof v=="string"){o=C.be(w.h(d,"call"))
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
w.m(0,J.a3(v.a),l.SK(v.b))}t.m(0,k,w)
return t}i=C.H(x.N,x.X)
for(w=w.gbV(d),w=w.gS(w);w.t();){v=w.gC(w)
i.m(0,J.a3(v.a),l.SK(v.b))}return i},
al7(d){var w,v,u,t=null
for(w=J.aj(d);w.t();){v=w.gC(w)
if(typeof v=="string")u=D.b.O(v,"@")&&!D.b.O(v,"@@")&&!B.Hv.k(0,v)
else u=!1
if(u)throw C.y(A.cG(y.J+v+y.R+B.Hv.a3(0,", ")+y.C+v+"').",t,"VALIDATION_FAILED",B.aE,t,t,t))}},
Af(d){var w,v,u
if(D.b.O(d,"/"))return d
w=this.x
v=w.length
if(v>1&&D.b.cK(w,"/"))u=D.b.Z(w,0,v-1)
else u=v===0?"/":w
if(d.length===0||d===".")return u
return(u==="/"?"":u)+"/"+d},
a35(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(e>1000){l.a30()
return f?B.fn:k}w=l.y
if(w!=null&&w.ab(0,B.bR)>=0){w=x.f.b(d)
if(w&&J.eH(d,"@path")){w=l.Af(A.dPr(A.rE(d)).a)
l.Ot(w)
return l.a.fR(0,w)}if(w&&J.eH(d,"@call")){v=l.aka(d)
if(v instanceof A.mm){l.aiW(v)
return f?B.fn:k}u=A.WB(A.rE(d))
if(l.ch&&!D.b.O(u.a,"@")){w=l.CW
if(w!=null){t=u.d
if(t==null)t=l.as
w.$3(u.a,t,l)}}s=C.H(x.N,x.z)
for(w=u.b,w=new C.bt(w,C.N(w).i("bt<1,2>")).gS(0),t=e+1;w.t();){r=w.d
s.m(0,r.a,l.a35(r.b,t,!0))}if(A.zd(s,B.fn))return f?B.fn:k
if(A.zd(s,B.o7))return f?B.o7:k
q=l.boA(u,s,f)
if(x.a.b(q))return q.gB(q)
return q}if(w){p=A.rE(d)
w=J.d3(p)
l.al7(w.gbW(p))
if(!l.qc(d,e))return d
q=C.H(x.N,x.z)
for(w=w.gbV(p),w=w.gS(w),t=e+1;w.t();){o=w.gC(w)
n=o.a
m=D.b.O(n,"@@")?D.b.az(n,1):n
q.m(0,m,l.a35(o.b,t,f))}return q}}else{if(l.V_(d)){w=l.Af(C.be(J.w(x.f.a(d),"path")))
l.Ot(w)
return l.a.fR(0,w)}if(l.V0(d)){u=A.WB(A.rE(x.f.a(d)))
s=C.H(x.N,x.z)
for(w=u.b,w=new C.bt(w,C.N(w).i("bt<1,2>")).gS(0),t=e+1;w.t();){r=w.d
s.m(0,r.a,l.RK(r.b,t))}q=l.aAN(u,s)
if(x.a.b(q))return q.gB(q)
return q}if(x.f.b(d)){p=A.rE(d)
if(!l.qc(d,e))return d
q=C.H(x.N,x.z)
for(w=J.dj(p),w=w.gS(w),t=e+1;w.t();){o=w.gC(w)
q.m(0,o.a,l.RK(o.b,t))}return q}}if(x.j.b(d)){if(!l.qc(d,e))return d
w=[]
for(t=J.aj(d),o=e+1;t.t();)w.push(l.a35(t.gC(t),o,f))
return w}return d},
RK(d,e){return this.a35(d,e,!1)},
qc(d,e){var w,v=this
if(e>1000)return!0
if(x.j.b(d))return J.je(d,new A.b8J(v,e))
if(x.f.b(d)){if(v.V_(d)||v.V0(d))return!0
w=v.y
if(w!=null&&w.ab(0,B.bR)>=0&&J.je(J.iE(d),new A.b8K()))return!0
return J.je(J.hm(d),new A.b8L(v,e))}return!1},
IV(d,e,f,g){var w,v,u,t,s,r,q,p=this,o=null,n=g||f
if(e>1000){p.a30()
w=f?B.fn:o
return A.r_(w,o,x.X)}w=p.y
if(w!=null&&w.ab(0,B.bR)>=0){w=x.f.b(d)
if(w&&J.eH(d,"@path"))return p.aNg(p.Af(A.dPr(A.rE(d)).a))
if(w&&J.eH(d,"@call")){v=p.aka(d)
w={}
w.a=null
if(v instanceof A.mm){w.a=v
return A.zn(new A.b95(w,p,f),x.X)}return p.aIk(A.WB(A.rE(d)),e,f,n)}if(w){u=A.rE(d)
w=J.d3(u)
p.al7(w.gbW(u))
if(!p.qc(d,e))return A.r_(d,o,x.X)
t=C.H(x.N,x.kr)
for(w=w.gbV(u),w=w.gS(w),s=e+1;w.t();){r=w.gC(w)
q=r.a
if(D.b.O(q,"@@"))q=D.b.az(q,1)
t.m(0,q,p.IV(r.b,s,f,n))}return A.zn(new A.b96(t),x.X)}}else{if(p.V_(d))return p.aNg(p.Af(C.be(J.w(x.f.a(d),"path"))))
if(p.V0(d))return p.aIk(A.WB(A.rE(x.f.a(d))),e,f,n)
if(x.f.b(d)){u=A.rE(d)
if(!p.qc(d,e))return A.r_(d,o,x.X)
w=C.H(x.N,x.kr)
for(t=J.dj(u),t=t.gS(t),s=e+1;t.t();){r=t.gC(t)
w.m(0,r.a,p.bK9(r.b,s,n))}return A.zn(new A.b97(w),x.X)}}if(x.j.b(d)){if(!p.qc(d,e))return A.r_(d,o,x.X)
w=C.a([],x.j4)
for(t=J.aj(d),s=e+1;t.t();)w.push(p.IV(t.gC(t),s,f,n))
return A.zn(new A.b98(w),x.X)}return A.r_(d,o,x.X)},
a36(d,e){return this.IV(d,e,!1,!1)},
bK8(d,e,f){return this.IV(d,e,f,!1)},
bK9(d,e,f){return this.IV(d,e,!1,f)},
aIk(d,e,f,g){var w,v,u,t,s,r,q,p={},o=C.H(x.N,x.kr)
for(w=d.b,w=new C.bt(w,C.N(w).i("bt<1,2>")).gS(0),v=this.y,u=v!=null,t=e+1;w.t();){s=w.d
r=s.a
q=s.b
o.m(0,r,this.IV(q,t,u&&v.ab(0,B.bR)>=0,!0))}p.a=p.b=p.c=p.d=null
w=x.X
return A.zn(new A.b92(A.zn(new A.b93(p,this,d,o,new A.b94(p),f,g),w)),w)},
aka(d){var w=null,v=J.P(d),u=v.h(d,"@call"),t=this.y
if(!(t!=null&&t.ab(0,B.bR)>=0)||typeof u!="string"||!D.b.O(u,"@")||!v.V(d,"catalogId"))return w
return new A.mm(u,w,"System function '"+u+"' belongs to no catalog and must not name a catalogId.","EXPRESSION_ERROR",w,w,w)},
aiW(d){this.d.$1(d)
return null},
afk(d,e,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=d.a,f=g
try{o=i.y
n=o!=null
if(n&&o.ab(0,B.bR)>=0&&J.zF(f,"@")&&!J.A(f,"@index")){o=A.iY("System function '"+C.n(f)+"' is not supported by this renderer.",h,"EXPRESSION_ERROR",h,f,h,h)
throw C.y(o)}try{m=i.aE1(d,e)
return m}catch(l){m=C.a1(l)
if(m instanceof A.H1){w=m
v=i.aIO(w,f)
if(v==null)throw l
if(a0)k=n&&o.ab(0,B.bR)>=0?i.r:h
else k=h
u=k
if(!A.dPv(e)){if(u==null)throw l
A.e_i(g,e)}t=A.dPs(g,v,e)
o=t
s=(a3==null?o==null:a3===o)&&a2!=null&&!a2.r?a2:h
j=s
r=j==null?i.w.aTC(d,v,e):j
if(r!=null){if(a4!=null)a4.$2(t,r)
o=A.e_h(r,a1)
return o}if(u==null)throw l
o=w
o=o instanceof A.aRX?o.cx:e
q=i.bb6(d,v,e,u,o)
if(a4!=null)a4.$2(t,q)
o=A.e_h(q,a1)
return o}else throw l}}catch(l){p=C.a1(l)
if(i.ch&&A.dIW(p))throw l
i.IS(p,g)
o=a1?B.fn:h
return o}},
aAN(d,e){return this.afk(d,e,!1,!1,null,null,null)},
boA(d,e,f){return this.afk(d,e,!1,f,null,null,null)},
bOl(d,e){var w=new A.ciI(A.r_(null,null,x.X),A.r_(0,null,x.S))
d.cZ(new A.b9b(w),new A.b9c(this,w,e),x.H)
return w},
a30(){var w=null,v=new A.mm(w,w,y.o,"EXPRESSION_ERROR",w,w,w)
this.d.$1(v)},
aNg(d){this.Ot(d)
return this.a.cbP(d,x.K)},
Ot(d){var w=this.e
if(w==null||this.a.aDq(A.b9k(d))||!this.f.E(0,d))return
w.$1(d)},
aE1(d,e){var w,v,u,t,s,r,q=this,p=null,o="EXPRESSION_ERROR",n=d.a,m=q.y,l=m!=null
if(l&&m.ab(0,B.bR)>=0&&n==="@index"){w=e.h(0,"offset")
m=w==null
if(!m)l=typeof w!="number"||!isFinite(w)
else l=!1
if(l)C.aF(A.iY("Argument 'offset' of '@index' must be a finite number, got "+C.n(w)+".",p,o,p,"@index",p,p))
v=q.gwm(0)
if(v==null)C.aF(A.cG("@index function can only be evaluated inside a collection template iteration scope.",p,"VALIDATION_FAILED",B.aE,p,p,p))
return m?v:v+C.hI(w)}if(e.a>1000)throw C.y(A.iY("Function call '"+n+y.W,p,o,p,n,p,p))
u=l&&m.ab(0,B.bR)>=0?d.d:p
if(u==null){if(l&&m.ab(0,B.bR)>=0&&q.as!=null){t=q.bTa(p)
t.ax=q.ax}else t=q
if(t!==q)q.ax=!1
return q.b.$3(n,e,t)}s=q.auR(u)
if(s!=null){t=q.SF(u,s)
t.ax=q.ax
q.ax=!1
return s.$3(n,e,t)}r=q.c.$1(u)
t=q.SF(u,r)
t.ax=q.ax
q.ax=!1
m=r.$3(n,e,t)
return m},
aIO(d,e){var w=this.y
if(!(w!=null&&w.ab(0,B.bR)>=0)||D.b.O(e,"@"))return null
if(d.Q!==e)return null
return d.f},
IS(d,e){var w,v,u,t,s=null,r="EXPRESSION_ERROR"
A:{w=d instanceof A.a0N
v=s
if(w){v=d.a
u=v
u=u!=null}else u=!1
if(u){t=w?v:d.a
u=new A.mm(e,s,"Function '"+e+"' failed: "+C.n(t instanceof A.hT?t.a:t),"EXECUTION_ERROR",t,s,s)
break A}if(d instanceof A.mm){u=d
break A}if(d instanceof A.zG){u=d instanceof A.H1&&d.Q!=null?r:"CATALOG_ERROR"
u=new A.mm(e,s,d.a,u,d,s,s)
break A}if(d instanceof A.hT){u=new A.mm(e,s,d.a,r,d,s,s)
break A}u=new A.mm(e,s,J.a3(d),r,d,s,s)
break A}this.d.$1(u)},
bb6(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=n.w,l=m.aTC(d,e,f)
if(l!=null)return l
if(d.d==null)if(m.c==null)m.c=e
s=d.a
r=A.dPs(s,e,f)
q=new A.a01(s,A.r_(null,null,x.X),A.r_(0,null,x.S))
m.d.m(0,r,q)
w=new A.On(s,h,d.c,e,!0)
v=null
try{v=g.$1(w)}catch(p){u=C.a1(p)
t=C.ak(p)
m=C.zg(u,t)
o=new C.aT($.b9,x.ny)
o.n2(m)
v=o}v.cZ(new A.b8F(n,q,r),new A.b8G(n,new A.b8H(n,r,q),q,d),x.H)
return q},
ca9(d){return A.zn(new A.b9g(this.bK8(d,0,!0)),x.i2)},
BY(d,e,f,g){return this.boy(d,e,f,g)},
box(d,e,f){return this.BY(d,e,null,f)},
boy(b6,b7,b8,b9){var w=0,v=C.l(x.X),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$BY=C.h(function(c1,c2){if(c1===1){s.push(c2)
w=t}for(;;)switch(w){case 0:b3=b9?B.fn:null
if(b7>1000){q.a30()
u=b3
w=1
break}a4=q.aka(b6)
if(a4 instanceof A.mm){q.aiW(a4)
u=b3
w=1
break}p=A.WB(A.rE(b6))
a5=p.b
a6=C.N(a5).i("bt<1,2>")
a7=C.G(new C.bt(a5,a6),a6.i("J.E"))
o=a7
n=null
t=4
m=[]
for(a5=o,a6=a5.length,a8=0;a8<a5.length;a5.length===a6||(0,C.I)(a5),++a8){l=a5[a8]
J.bf(m,l.b)}a5=q.y
a5=a5!=null&&a5.ab(0,B.bR)>=0
k=q.aj3(m,b7+1,b8,a5)
w=x.e7.b(k)?7:9
break
case 7:w=10
return C.b(k,$async$BY)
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
q.IS(j,p.a)
u=b3
w=1
break
w=6
break
case 3:w=2
break
case 6:m=q.y
a5=m!=null
if(a5&&m.ab(0,B.bR)>=0)if(!J.je(n,A.ebA())){a6=b8==null?null:b8.ga4H()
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
try{if(a5&&m.ab(0,B.bR)>=0&&D.b.O(p.a,"@")&&p.a!=="@index"){m=A.iY("System function '"+p.a+"' is not supported by this renderer.",null,"EXPRESSION_ERROR",null,p.a,null,null)
throw C.y(m)}try{q.ax=!0
h=q.aE1(p,i)}catch(c0){a6=C.a1(c0)
if(a6 instanceof A.H1){d=a6
f=q.aIO(d,p.a)
if(f==null)b1=null
else b1=a5&&m.ab(0,B.bR)>=0?q.r:null
g=b1
if(g==null)throw c0
A.e_i(p.a,i)
m=d
b2=i
e=m instanceof A.aRX?m.cx:b2}else throw c0}finally{q.ax=!1}}catch(c0){a0=C.a1(c0)
a1=C.ak(c0)
q.IS(a0,p.a)
u=b3
w=1
break}t=12
w=g!=null?15:17
break
case 15:w=18
return C.b(g.$1(new A.On(p.a,e,p.c,f,!0)),$async$BY)
case 18:h=c2
w=16
break
case 17:w=x._.b(h)?19:20
break
case 19:w=21
return C.b(h,$async$BY)
case 21:h=c2
case 20:case 16:t=2
w=14
break
case 12:t=11
b5=s.pop()
a2=C.a1(b5)
a3=C.ak(b5)
if(!b9)throw b5
m=a2
if(!(m instanceof A.pa&&m.f===B.rP)){m=b8==null?null:b8.ga4H()
m=m===!0}else m=!0
if(m){u=B.fn
w=1
break}m=g!=null?a2:new A.a0N(a2,a3)
q.IS(m,p.a)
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
return C.k($async$BY,v)},
aIe(d,e,f,g){var w,v,u=this
if(e>1000){u.a30()
return g?B.fn:null}w=u.y
if(w!=null&&w.ab(0,B.bR)>=0){w=x.f.b(d)
if(w&&J.eH(d,"@path")){w=u.Af(A.dPr(A.rE(d)).a)
u.Ot(w)
return u.a.fR(0,w)}if(w&&J.eH(d,"@call"))return u.aIb(d,e,f,g)
if(w){v=A.rE(d)
u.al7(J.iE(v))
if(!u.qc(d,e))return d
return u.aId(v,e,f,g,!0)}}else{if(u.V_(d)){w=u.Af(C.be(J.w(x.f.a(d),"path")))
u.Ot(w)
return u.a.fR(0,w)}if(u.V0(d))return u.bJV(x.f.a(d),e,!1)
if(x.f.b(d)){v=A.rE(d)
if(!u.qc(d,e))return d
return u.bJW(v,e,!1,!1)}}if(x.j.b(d)){if(!u.qc(d,e))return d
return u.aj3(d,e+1,f,g)}return d},
bJX(d,e,f){return this.aIe(d,e,null,f)},
aIb(d,e,f,g){var w=this.BY(A.rE(d),e,f,!0)
if(g)return w
return w.b3(new A.b8O(),x.X)},
bJV(d,e,f){return this.aIb(d,e,null,f)},
aId(d,e,f,g,h){var w=J.d3(d),v=new A.b8Q(h,J.kb(w.gbW(d))),u=this.aj3(J.kb(w.gev(d)),e+1,f,g)
return x.e7.b(u)?u.b3(v,x.P):v.$1(u)},
bJW(d,e,f,g){return this.aId(d,e,null,f,g)},
aj3(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=new A.bUy(f),m=J.P(d),l=C.dh(m.gD(d),null,!1,x.X),k=C.a([],x.iw),j=new A.b90(l,g,n)
for(w=0,s=x._,r=x.H;w<m.gD(d);++w){if(g){q=n
if(!q.b){q=q.a
q=q==null?null:q.ga4H()
q=q===!0}else q=!0}else q=!1
if(q)break
v=null
try{v=this.aIe(m.h(d,w),e,n,g)}catch(p){u=C.a1(p)
t=C.ak(p)
n.b=!0
if(J.aq(k)===0)throw p
return C.eD(k,!1,r).b3(new A.b8X(u,t),x.W)}if(s.b(v)){o=w
J.bf(k,v.cZ(new A.b8Y(j,o),new A.b8Z(n),r))}else j.$2(w,v)}if(J.aq(k)===0)return l
return C.eD(k,!1,r).b3(new A.b9_(l),x.W)},
bJY(d,e,f,g){var w,v,u,t=[],s=new A.b8R(t,f),r=new A.b8U(this,d,e,f,new A.b8T(this,g,f))
for(w=x._,v=0;v<d.length;++v){u=r.$1(v)
if(w.b(u))return new A.b8S(s,u,t,v,d,r).$0()
if(s.$1(u))break}return t},
aWG(){var w=this
return A.a6o(w.a,w.b,w.x,w.w,w.r,w.as,w.at,w.Q,w.c,w.ch,!0,w.d,w.e,w.z,w.CW,w.y,w.f)},
SF(d,e){var w,v=this
if(d==null)w=null
else if(e==null)w=d===v.as?v.auR(d):null
else w=e
return A.a6o(v.a,v.b,v.x,v.w,v.r,d,w,v.Q,v.c,v.ch,v.ay,v.d,v.e,v.z,v.CW,v.y,v.f)},
bTa(d){return this.SF(d,null)},
aVE(d,e){var w,v,u,t,s,r,q,p=null,o="name"
if(d==null)return p
if(typeof d=="string"){if(d.length===0)return p
w=x.N
return C.a5(["event",C.a5(["name",d,"context",C.H(w,x.X)],w,x.K)],w,x.z)}w=x.f
if(!w.b(d))return p
v=x.N
u=x.z
t=C.bQ(d,v,u)
s=t.h(0,"event")
if(w.b(s)){r=J.w(s,o)
if(typeof r!="string"||r.length===0)return p
q=this.aIc(C.bQ(s,v,u),e)
if(x.c4.b(q))return q.b3(new A.b9f(t),x.dZ)
if(q==null)return p
w=C.c9(t,v,u)
w.m(0,"event",q)
return w}if(t.V(0,o)){r=t.h(0,o)
if(typeof r!="string"||r.length===0)return p
return this.aIc(t,e)}return p},
aIc(d,e){var w,v,u,t,s,r,q,p,o="userMessage",n=C.bQ(d,x.N,x.z),m=n.h(0,"context"),l=x.f.b(m)
if(l){w=C.a([],x.s)
for(v=J.aj(J.iE(m));v.t();)w.push(J.a3(v.gC(v)))
u=w}else u=D.t
t=n.V(0,o)
s=new A.b8P(this,e,n,u,t)
w=[]
if(l)D.c.v(w,J.hm(m))
if(t)w.push(n.h(0,o))
l=this.y
l=l!=null&&l.ab(0,B.bR)>=0
v=C.a([],x.s)
for(r=u.length,q=0;q<u.length;u.length===r||(0,C.I)(u),++q)v.push("Action event context entry '"+u[q]+"'")
if(t)v.push("Action event userMessage")
p=this.bJY(w,0,l,v)
return x.e7.b(p)?p.b3(s,x.dZ):s.$1(p)}}
A.aNa.prototype={
n(d){return"<"+this.a+">"},
gbK(d){return this.a}}
A.a0N.prototype={$ibv:1}
A.bUy.prototype={
ga4H(){if(!this.b){var w=this.a
w=w==null?null:w.ga4H()
w=w===!0}else w=!0
return w}}
A.ciI.prototype={}
A.a01.prototype={}
A.aeD.prototype={
aTC(d,e,f){var w
if(!A.dPv(f))return null
w=e==null?d.d:e
if(w==null)w=this.c
return this.d.h(0,A.dPs(d.a,w,f))},
b_Z(d,e){var w,v,u,t,s,r,q,p=this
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
A.aRX.prototype={}
A.D_.prototype={
R(){return"Behavior."+this.b}}
A.kn.prototype={}
A.nK.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.nK&&this.a===e.a&&this.b===e.b&&this.c==e.c},
gG(d){return C.aP(this.a,this.b,this.c,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
aE(){return C.a5(["id",this.a,"basePath",this.b],x.N,x.z)}}
A.awd.prototype={
w2(){var w=this
if(w.w||w.x)return
w.w=!0
w.r=w.a.b.f.kZ(0,w.gbD6())
w.aHu()},
bD7(d){return this.aHu()},
aHu(){if(this.x)return
A.Cw(new A.bgw(this))},
aA8(){var w,v=this.f,u=C.G(v,x.lD)
D.c.a6(v)
for(v=u.length,w=0;w<u.length;u.length===v||(0,C.I)(u),++w)u[w].$0()},
afS(d,e){var w,v=this,u={}
if(v.x)return null
u.a=null
u.b=!0
w=d.kZ(0,new A.bh_(u,v,e))
if(v.x){w.$0()
return null}v.f.push(w)
return u.a},
aIg(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=this,c0=null,c1="@path",c2="path",c3="componentId",c4="VALIDATION_FAILED",c5="condition"
if(b9.x)return c0
if(c6==null)w=!(c7.a===B.lV&&c7.d)
else w=!1
if(w)return c7.a===B.lV?B.arL:c0
switch(c7.a.a){case 0:w=b9.a.c
v=w.y
u=v!=null&&v.ab(0,B.bR)>=0
t=w.a36(c6,0)
if(x.f.b(c6))if(u)w=J.eH(c6,c1)
else{w=J.d3(c6)
w=w.V(c6,c2)&&!w.V(c6,c3)}else w=!1
if(w)s=C.be(J.w(c6,u?c1:c2))
else s=c0
w=new A.bgO(b9,c7,s)
r=b9.afS(t,new A.bgz(b9,c8,w))
return b9.x?c0:w.$1(r)
case 1:q=D.c.a3(c8,"/")
w=b9.y
p=w.h(0,q)
if(p!=null&&D.kl.jn(p.b,c6))return p.a
v=new A.bgA(b9,c6)
w.m(0,q,new C.aPY(v,c6))
return v
case 2:if(x.f.b(c6)){w=J.P(c6)
w=typeof w.h(c6,c2)=="string"&&typeof w.h(c6,c3)=="string"&&J.CL(w.gbW(c6),new A.bgB())}else w=!1
if(w){w=C.bQ(c6,x.N,x.z)
o=w.h(0,c3)
if(typeof o!="string")C.aF(A.cG('ChildListTemplate "componentId" must be a String, got '+J.b8(o).n(0)+".",c0,c4,B.aE,c0,c0,c0))
n=w.h(0,c2)
if(typeof n!="string")C.aF(A.cG('ChildListTemplate "path" must be a String, got '+J.b8(n).n(0)+".",c0,c4,B.aE,c0,c0,c0))
w=b9.a.c
v=new A.bgJ(b9,new A.b6M(o,n))
r=b9.afS(w.a36(w.aOo(n),0),new A.bgC(b9,c8,v))
return b9.x?c0:v.$1(r)}if(x.j.b(c6)){w=J.od(c6,1e4)
v=w.$ti.i("aa<at.E,nK>")
w=C.G(new C.aa(w,new A.bgD(b9),v),v.i("at.E"))
return w}return c6
case 3:m=x.j.b(c6)?J.dw(c6,x.X):D.kI
l=C.a([],x.kc)
k=new A.bgx(l)
j=new A.bgL(b9,c8,k)
for(w=J.P(m),v=x.i2,i=b9.a,h=i.c,g=x.f,f=i.b.a,i=i.a,e=i.a,d=x.N,a0=0;a0<w.gD(m);++a0){if(b9.x)return c0
a1=w.h(m,a0)
if(!g.b(a1)||J.je(J.iE(a1),new A.bgE())){a2=C.G(c8,d)
a2.push(D.m.n(a0))
a2=D.c.a3(a2,"/")
i.pw(A.CO(c4,c0,c0,"Check rule at index "+a0+" in component '"+f+"' must be an object, got "+J.b8(a1).n(0)+".","/"+a2,e))
continue}a2=J.d3(a1)
a3=a2.V(a1,c5)?a2.h(a1,c5):a1
if(g.b(a3)){a4=J.d3(a3)
if(!(a4.V(a3,c1)&&!a4.V(a3,"@call"))){a4=a4.V(a3,c2)&&!a4.V(a3,"call")
a5=a4}else a5=!0}else a5=!1
a6=a2.h(a1,"message")
a7=a6!=null&&J.a3(a6).length!==0?J.a3(a6):c0
a8=a7==null?"Validation failed":a7
a9=a5?c0:a7
b0=l.length
l.push(B.wF)
a2=new A.bgK(a9,a8)
b1=b9.afS(h.ca9(a3),new A.bgF(l,b0,a2,j))
if(b9.x)return c0
b1.toString
l[b0]=a2.$1(v.a(b1))}if(!b9.x&&d0!=null)k.$1(new A.bgG(d0))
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
if(b5==null)b5=new A.kn(B.wZ,c0,c0,!1,!1)
i=i.b
h=C.G(c8,w)
h.push(b4)
b6=b9.aIg(i,b5,h,!1,b2)
if(b5.a!==B.tv)b2.m(0,b4,b6)}for(w=new C.bt(b3,C.N(b3).i("bt<1,2>")).gS(0);w.t();){b7=w.d
if(b7.b.a===B.lV&&!b2.V(0,b7.a))b2.m(0,b7.a,B.arL)}return b2
case 6:if(!x.j.b(c6))return c6
b8=c7.c
if(b8==null)b8=new A.kn(B.wZ,c0,c0,!1,!1)
w=J.ekk(c6)
return w.gbV(w).dJ(0,new A.bgH(b9,b8,c8,!1),x.X).bo(0)
case 4:return c6}},
aIf(d,e,f,g){return this.aIg(d,e,f,g,null)},
akM(d,e){var w,v,u
if(this.x)return
w=this.e
w===$&&C.f()
v=w.lJ()
if(v!=null)v.r=w.x
u=w.w
u===$&&C.f()
w.m9(0,this.bjj(u,d,e))},
bjj(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
if(e.length===0)return x.P.a(f)
w=x.N
v=x.z
u=C.bQ(d,w,v)
for(t=x.j,s=x.f,r=x.fg,q=x.X,p=u,o=0;o<e.length-1;++o){n=e[o]
if(s.b(p)){m=J.P(p)
if(s.b(m.h(p,n)))l=C.bQ(s.a(m.h(p,n)),w,v)
else l=t.b(m.h(p,n))?C.iM(r.a(m.h(p,n)),!0,q):C.H(w,v)
m.m(p,n,l)
p=m.h(p,n)}else if(t.b(p)){k=C.eX(n,i,i)
m=J.P(p)
if(s.b(m.h(p,k)))l=C.bQ(s.a(m.h(p,k)),w,v)
else l=t.b(m.h(p,k))?C.iM(r.a(m.h(p,k)),!0,q):C.H(w,v)
m.m(p,k,l)
p=m.h(p,k)}}j=D.c.gal(e)
if(s.b(p))J.bo(p,j,f)
else if(t.b(p))J.bo(p,C.eX(j,i,i),f)
return u},
a3p(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=new C.v0(x.gF),g=f==null
h.v(0,g?C.au(x.K):f)
if(d==null||!h.E(0,d))return new A.kn(B.wZ,i,i,!1,!1)
w=j.d
w===$&&C.f()
v=w.kV(d)
if(w.aa6(v) instanceof A.w_)return new A.kn(B.aFG,i,i,!1,!1)
if(D.c.aO(v,new A.bgQ(f)))return new A.kn(B.wZ,i,i,!1,!1)
h.v(0,v)
if(w.c3w(v))return new A.kn(B.tv,i,i,!1,!1)
if(A.q9(v,"/$defs/Action"))return new A.kn(B.VU,i,i,!1,!1)
u=j.a.c.y
t=u!=null&&u.ab(0,B.bR)>=0
s=j.bjr(d)
if(A.q9(v,"/$defs/DynamicBoolean"))return new A.kn(B.lV,i,i,!0,!1)
if(A.q9(v,"/$defs/DynamicString")&&!D.c.aO(B.a5Z,new A.bgR(j,v))&&!D.c.aO(s,new A.bgS(j,t)))return new A.kn(B.lV,i,i,!1,!0)
if(D.c.aO(B.a5Z,new A.bgT(j,v)))return new A.kn(B.lV,i,i,!1,j.byG(d,e,f))
if(!g&&D.c.aO(v,A.eML()))return new A.kn(B.VU,i,i,!1,!1)
if(D.c.aO(s,new A.bgU(j,t))){r=D.c.aO(s,new A.bgV(j,t))
q=D.c.aO(s,new A.bgW(j,t))
p=D.c.aO(s,new A.bgX(j,t))
o=D.c.aO(s,new A.bgY(j,t))
g=r&&!q
return new A.kn(B.lV,i,i,g,!r&&p&&!o)}n=w.Lp(v)
if(D.c.aO(v,new A.bgZ())||n.a!==0){m=C.H(x.N,x.o)
for(g=new C.bt(n,C.N(n).i("bt<1,2>")).gS(0);g.t();){l=g.d
w=l.a
m.m(0,w,j.a3p(l.b,w,h))}return new A.kn(B.Bk,m,i,!1,!1)}k=w.a8b(0,v)
if(k!=null)return new A.kn(B.aFH,i,j.a3p(k,i,h),!1,!1)
return new A.kn(B.wZ,i,i,!1,!1)},
bM_(d){return this.a3p(d,null,null)},
byG(d,e,f){var w,v,u,t,s,r,q,p,o=new C.v0(x.gF)
o.v(0,f==null?B.dLl:f)
w=x.N
v=x.j
u=x.f
t=d
for(;;){if(!(u.b(t)&&o.E(0,t)))break
s=J.P(t)
r=s.h(t,"allOf")
if(v.b(r)&&J.je(r,new A.bgv(this,e,o)))return!0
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
v=s.Lp(w)
if(v.a===0)return!1
if(v.h(0,"componentId")==null)u=e?v.h(0,"@path")!=null:v.h(0,"path")!=null
else u=!1
t=e?v.h(0,"@call")!=null:v.h(0,"call")!=null
return u||t},
bjr(d){var w=C.a([],x.d)
new A.bgu(this,new C.v0(x.gF),w).$1(d)
return w},
bQX(d){var w,v,u=J.P(d),t=u.h(d,"oneOf"),s=u.h(d,"anyOf")
u=x.j
w=u.b(t)
if(!w&&!u.b(s))return null
v=[]
if(w)D.c.v(v,t)
if(u.b(s))D.c.v(v,s)
return v},
bKh(d){var w,v,u,t,s=J.w(d,"$ref")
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
RR(d){return this.bLk(d)},
bLk(d){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$RR=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.a.c.aWG().box(d,0,!1),$async$RR)
case 7:t=2
w=6
break
case 4:t=3
h=s.pop()
q=C.a1(h)
if(q instanceof A.pa&&q.f===B.rP){w=1
break}m=d.h(0,"@call")
p=m==null?d.h(0,"call"):m
o=q instanceof A.pa?q.e:null
l=r.a
k=l.a
j=q instanceof A.pa?"EXPRESSION_ERROR":"EXECUTION_ERROR"
i=o==null?k.a:null
w=8
return C.b(k.pw(A.CO(j,null,o,"Function '"+C.n(p)+"' failed in component '"+l.b.a+"': "+C.n(q),null,i)),$async$RR)
case 8:w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$RR,v)},
bK3(d,e,f){var w=d.aVE(e,f)
if(x.c4.b(w))return w
if(w!=null)return w
if(d.V_(e))return d.aVE(d.RK(e,0),f)
return null},
p(){var w,v=this
if(v.x)return
v.x=!0
w=v.r
if(w!=null)w.uv(0)
v.r=null
v.aA8()}}
A.aiK.prototype={}
A.a9J.prototype={
b7o(d,e,f,g){var w,v=this,u=v.b
if(u<1)throw C.y(C.Yx(u,"maxNodes","must be a positive integer"))
u=v.a.Q
w=u.b.kZ(0,new A.br6(v))
v.y!==$&&C.c_()
v.y=w
u=u.c.kZ(0,new A.br7(v))
v.z!==$&&C.c_()
v.z=u
v.a3m(new A.br8(v))},
a3m(d){var w=this
if(w.as)return;++w.CW
try{A.Cw(d)}finally{if(--w.CW===0&&w.at)w.p()}},
aiV(d,e,f,g){var w
if(!this.cx.bm(0,new C.Y(e,f),new A.br4()).E(0,d))return
w=this.a
w.pw(A.CO(d,null,null,g,null,w.a))},
bJH(d){var w
if(this.as)return
w=this.a
w.pw(A.e_2(w,d))},
bJJ(d){if(this.as||!this.db.E(0,d))return
this.a.ane(new A.Us("MISSING_DATA_BINDING","Data binding path '"+d+"' does not exist in the data model; it resolves to null.",d))},
bJK(){var w,v=this
if(v.ax)return
v.ax=!0
w=v.a
w.pw(A.CO("MAX_NODES_EXCEEDED",null,null,"NodeResolver exceeded maximum active node count of "+v.b+".",null,w.a))},
afz(){var w=this
if(w.ch!==0||w.ay||w.as||w.at)return
w.bIX()
w.bOU()},
bIX(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
if(h.a===0||i.ay||i.as)return
i.ay=!0
try{q=i.d
p=i.b
o=i.$ti.i("j2<1>")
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
i.a1P(s)
if(!h.k(0,t)||q.a!==r)u=!0}if(!u&&q.a===w)break}}finally{i.ay=!1}},
bOU(){var w,v=this
if(v.ch!==0||v.ay||v.as||v.at)return
w=v.x
w.Hx(new A.br5(v),!0)
if(w.a===0)v.ax=!1
else if(!v.ax)v.bJK()},
a_4(d){var w,v,u,t=this.$ti.i("q<j2<1>>"),s=C.a([],t),r=C.a([d],t)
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
A.Cw(new A.br9(w))},
adE(){var w,v=this
if(v.Q!=null||v.as||v.at)return
w=v.bCr(v.a.y,"/",B.dE4,null)
if(w.Q||!v.d.V(0,w))return
v.Q=v.d.h(0,w)
v.c.m9(0,w)},
bD4(d){var w,v,u,t,s,r=this
if(r.as)return
t=r.a
s=d.a
if(t.Q.a.h(0,s)==null)return;++r.ch
try{if(s===t.y)r.adE()
w=r.w.H(0,s)
if(w!=null)for(t=w,t=t.gS(t),s=r.d;t.t();){v=t.gC(t)
u=s.h(0,v)
if(u!=null&&!v.Q)r.a1P(u)}}finally{--r.ch
r.afz()}},
bD5(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
if(j.as)return
q=j.cx
q.cY(q,new A.br2(d))
p=j.f.h(0,d)
if(p==null)return
q=j.$ti.i("j2<1>")
w=C.au(q)
v=!1
q=C.G(p,q)
o=q.length
n=j.d
m=0
for(;m<q.length;q.length===o||(0,C.I)(q),++m){l=n.h(0,q[m])
if(l==null)continue
k=l.d
if(k!=null)J.bf(w,k)
else v=!0}++j.ch
try{if(v&&j.Q!=null){q=j.a
o=q.Q.a
u=o.h(0,d)
if(u==null||j.Q.f!==u){t=j.Q.a
j.Q=null
j.c.m9(0,null)
j.P5(t)
if(o.h(0,q.y)!=null)j.adE()}}for(q=w,q=C.dc(q,q.r,C.N(q).c),o=q.$ti.c;q.t();){k=q.d
s=k==null?o.a(k):k
r=n.h(0,s)
if(r!=null&&!s.Q)j.a1P(r)}}finally{--j.ch
j.afz()}},
aFw(d,e,f,g,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.a,h=i.Q.a.h(0,d)
if(h==null){s=j.aHL(j.aGP(d,e,B.R9,a1),f,a1,g,B.zh)
if(g!=null){j.w.bm(0,d,new A.bqT(j)).E(0,g)
i=j.d.h(0,g)
if(i!=null)i.Q.E(0,d)}return s.a}w=null
try{w=i.re(h.c)}catch(p){i=C.a1(p)
if(i instanceof A.zG){v=i
j.aiV("UNKNOWN_CATALOG",d,e,v.a)
i=h.b
return j.aHM(j.aip(d,e,B.Ra,A.zn(new A.bqU(h),x.b),a1,i),h,f,a1,g,B.zh).a}else throw p}o=w.x.h(0,h.b)
if(o==null){j.aiV("UNKNOWN_COMPONENT_TYPE",d,e,"Component '"+d+"' has type '"+h.b+"', which is not in catalog '"+w.a+"'.")
i=h.b
return j.aHM(j.aip(d,e,B.Ra,A.zn(new A.bqV(h),x.b),a1,i),h,f,a1,g,B.zh).a}j.cx.H(0,new C.Y(d,e))
n=w.cab(h.b)
n.toString
u=n
if(g==null)n=null
else{n=g.y
n=n==null?null:n.c}t=new A.b7m(i,h,A.eLg(i,e,A.emU(i),a0,j.gbJG(),j.gbJI(),n))
n=A.e1Y(A.e99(d,e,a1),d,h.b,e,B.my,o,B.nG,A.zn(new A.bqW(h),x.b),j.$ti.c)
n.y=t
s=j.aiK(n,h,f,a0,a1,g,w.gaq3().aRa(h.b))
r=null
try{i=t
n=u
m=x.N
l=new A.awd(i,n,C.a([],x.u),C.H(m,x.lQ))
k=i.a
i=i.b
w=k.re(i.c)
k=w.gaaW()
l.d=A.etV(n,w.gJV(),k)
i=A.epT(l.bM_(n),w.aou(i.b))
l.c!==$&&C.c_()
l.c=i
m=A.r_(C.H(m,x.z),null,x.P)
l.e!==$&&C.c_()
l.e=m
l.w2()
r=l}catch(p){j.P5(s.a)
throw p}if(!j.as){i=j.d.h(0,s.a)
n=s
n=i==null?n!=null:i!==n
i=n}else i=!0
if(i){r.p()
return s.a}s.x=r
q=null
try{i=r.e
i===$&&C.f()
q=i.abR(new A.bqX(j,s))}catch(p){r.p()
j.P5(s.a)
throw p}if(!j.as){i=j.d.h(0,s.a)
n=s
n=i==null?n!=null:i!==n
i=n}else i=!0
if(i){q.$0()
r.p()}else s.y=q
return s.a},
bCr(d,e,f,g){return this.aFw(d,e,f,g,null,1)},
bjJ(d){var w,v
try{w=this.a.re(d.c).x.h(0,d.b)
return w}catch(v){if(C.a1(v) instanceof A.zG)return null
else throw v}},
aip(d,e,f,g,h,i){return A.e1Y(A.e99(d,e,h),d,i,e,B.my,null,f,g,this.$ti.c)},
aGP(d,e,f,g){return this.aip(d,e,f,null,g,"Placeholder")},
aiK(d,e,f,g,h,i,j){var w=this,v=d.f===B.GJ?w.cx.h(0,new C.Y(d.b,d.d)):null,u=w.$ti,t=new A.aiK(d,f,h,i,j,e,g,v,C.H(x.U,u.i("j2<1>")),C.au(x.N),u.i("aiK<1>"))
w.d.m(0,d,t)
w.e.m(0,f,d)
w.f.bm(0,d.b,new A.br3(w)).E(0,d)
return t},
aHL(d,e,f,g,h){return this.aiK(d,null,e,null,f,g,h)},
aHM(d,e,f,g,h,i){return this.aiK(d,e,f,null,g,h,i)},
biV(d,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.e.h(0,a1)
if(g.byK(d,a0,a2)){u=e!=null
t=!1
if(u)if(!e.Q)if(!g.r.k(0,e))if(e.f!==B.nG){t=g.d.h(0,e)
t=(t==null?f:t.c)===a3}if(t)return e
s=u&&!e.Q?g.a_4(e):B.abv
r=new C.R(s,new A.bqM(g),C.a0(s).i("R<1>")).gD(0)
u=g.r
if(g.d.a-u.a-r>=g.b)return f
t=C.a([],g.$ti.i("q<j2<1>>"))
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.I)(s),++p){o=s[p]
if(u.E(0,o))t.push(o)}w=t
try{g.aiV("CYCLIC_REFERENCE",d,a0,"Component '"+d+"' at '"+a0+"' is referenced by one of its own descendants; rendering a placeholder instead.")
t=g.aHL(g.aGP(d,a0,B.GJ,a3),a1,a3,a2,B.zh)
return t.a}catch(n){u.kN(w)
throw n}}u=e!=null
if(u&&!e.Q&&!g.r.k(0,e)){m=g.a.Q.a.h(0,d)
t=m==null
l=t?f:g.bjJ(m)
k=!1
if(e.b===d)if(e.d===a0){q=g.d
j=q.h(0,e)
if((j==null?f:j.c)===a3){j=e.f
i=j===B.nG
if(i){h=q.h(0,e)
h=(h==null?f:h.r)==a4}else h=!0
if(h)if(!i)if(!(t&&j===B.R9))if(!t)if(l==null)if(j===B.Ra){t=q.h(0,e)
t=(t==null?f:t.f)===m}else t=k
else t=k
else t=k
else t=!0
else if(!t)if(e.c===m.b){t=q.h(0,e)
t=(t==null?f:t.f)===m}else t=k
else t=k
else t=k}else t=k
k=t}if(k){if(e.f===B.R9){g.w.bm(0,d,new A.bqN(g)).E(0,a2)
u=g.d.h(0,a2)
if(u!=null)u.Q.E(0,d)}return e}}s=u&&!e.Q?g.a_4(e):B.abv
r=new C.R(s,new A.bqO(g),C.a0(s).i("R<1>")).gD(0)
u=g.r
if(g.d.a-u.a-r>=g.b)return f
t=C.a([],g.$ti.i("q<j2<1>>"))
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.I)(s),++p){o=s[p]
if(u.E(0,o))t.push(o)}v=t
try{t=g.aFw(d,a0,a1,a2,a4,a3)
return t}catch(n){u.kN(v)
throw n}},
byK(d,e,f){var w,v=this.d,u=f
while(u!=null){if(u.b===d&&u.d===e)return!0
w=v.h(0,u)
u=w==null?null:w.d}return!1},
bjq(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=a5.z,a3=a2.a,a4=C.au(x.U)
if(a3===0)return a4
w=new A.bqR(C.H(x.ot,x.S),a5,a2,a4,a3)
for(v=J.dj(a5.e),v=v.gS(v),u=a5.a.d,t=x.f,s=x.j;v.t();){r=v.gC(v)
q=r.a
p=a6.h(0,q)
o=r.b
if(o instanceof A.wp){if(typeof p=="string"&&p.length!==0)if(w.$3(new C.aG(q,a1,a1),p,u))return a4
continue}if(o instanceof A.w_){if(!s.b(p))continue
r=J.P(p)
n=r.gD(p)>1e4?1e4:r.gD(p)
for(m=0;m<n;++m){l=r.h(p,m)
if(l instanceof A.nK){if(w.$3(new C.aG(q,l.c,a1),l.a,l.b))return a4}else if(typeof l=="string"&&l.length!==0)if(w.$3(new C.aG(q,a1,a1),l,u))return a4}continue}r=o instanceof A.DU
k=a1
j=a1
if(r){i=o.gbW(0)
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
a1P(d){var w=this,v=d.a
if(v.Q||w.d.h(0,v)!==d)return;++w.ch
try{w.bBt(d)}finally{--w.ch
w.afz()}},
bBt(c8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=null,c6={},c7=c8.x
if(c7==null)w=c5
else{c7=c7.e
c7===$&&C.f()
c7=c7.cm()
w=c7}if(w==null)w=B.my
c7=x.N
v=x.X
u=C.bQ(w,c7,v)
t=C.au(c7)
s=c4.$ti
r=s.i("q<j2<1>>")
q=C.a([],r)
c6.a=null
if(c8.z.a!==0&&c4.d.a>=c4.b){p=c4.bjq(c8,u)
o=C.H(c7,x.S)
for(n=c8.z,n=new C.bt(n,C.N(n).i("bt<1,2>")).gS(0),m=c4.r;n.t();){l=n.d
k=l.a
if(p.k(0,k)){j=k.a[1].a
k=o.h(0,j)
o.m(0,j,(k==null?0:k)+1)}else for(k=c4.a_4(l.b),i=k.length,h=0;h<k.length;k.length===i||(0,C.I)(k),++h){g=k[h]
if(m.E(0,g))q.push(g)}}c6.a=o}f=C.H(x.U,s.i("j2<1>"))
s=x.S
e=C.H(c7,s)
c6.b=!1
d=new A.br_(c6,c8,e)
a0=new A.br1(c6,c4,C.H(x.ot,s),c8,f,q,e)
for(s=J.dj(c8.e),s=s.gS(s),n=c8.a,m=n.d,k=x.f,i=x.j;s.t();){a1=s.gC(s)
a2=a1.a
a3=u.h(0,a2)
a4=a1.b
if(a4 instanceof A.wp){if(typeof a3=="string"&&a3.length!==0){a5=a0.$3(new C.aG(a2,c5,c5),a3,m)
if(a5!=null)u.m(0,a2,a5)
else u.H(0,a2)}continue}if(a4 instanceof A.w_){if(!i.b(a3))continue
a1=J.P(a3)
a6=a1.gD(a3)>1e4?1e4:a1.gD(a3)
a7=[]
for(a8=0;a8<a6;++a8){a9=a1.h(a3,a8)
if(a9 instanceof A.nK){b0=a9.c
a5=a0.$4$index(new C.aG(a2,b0,c5),a9.a,a9.b,b0)
if(a5==null){if(d.$1(a2))break
continue}a7.push(a5)}else if(typeof a9=="string"&&a9.length!==0){a5=a0.$3(new C.aG(a2,c5,c5),a9,m)
if(a5==null){if(d.$1(a2))break
continue}a7.push(a5)}else a7.push(a9)}u.m(0,a2,a7)
continue}a1=a4 instanceof A.DU
b1=c5
if(a1){b2=a4.gbW(0)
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
if(typeof b9=="string"&&b9.length!==0){if(a7==null)a7=C.bQ(a9,c7,v)
a5=a0.$3(new C.aG(a2,a8,b8),b9,m)
if(a5!=null)a7.m(0,b8,a5)
else a7.H(0,b8)}}b5.push(a7==null?a9:a7)}u.m(0,a2,b5)}}if(c4.d.h(0,n)!==c8){c4.r.kN(q)
return}v=c4.x
if(c6.b)v.E(0,n)
else v.H(0,n)
c0=C.a([],r)
for(v=c8.z,v=new C.bt(v,C.N(v).i("bt<1,2>")).gS(0);v.t();){c1=v.d
s=f.h(0,c1.a)
r=c1.b
if(s===r)continue
c0.push(r)
if(r.f!==B.nG)t.E(0,r.b)}for(v=C.dc(t,t.r,t.$ti.c),s=f.$ti.i("bp<2>"),r=v.$ti.c,m=c8.Q,k=c4.w;v.t();){i=v.d
if(i==null)i=r.a(i)
if(!new C.bp(f,s).aO(0,new A.br0(c4,i))){c2=k.h(0,i)
if(c2!=null){c2.H(0,n)
if(c2.gad(c2))k.H(0,i)}m.H(0,i)}}c8.z=f
c3=n.r.cm()
c7=C.G(new C.bs(u,C.N(u).i("bs<1>")),c7)
v=c7.length
s=J.P(c3)
h=0
for(;h<c7.length;c7.length===v||(0,C.I)(c7),++h){a2=c7[h]
u.m(0,a2,A.dUz(s.h(c3,a2),u.h(0,a2)))}n.b_r(new C.ma(u,x.bj))
if(!n.Q)c4.bAV(u)
for(c7=c0.length,h=0;h<c0.length;c0.length===c7||(0,C.I)(c0),++h)c4.P5(c0[h])},
bAV(d){new A.bqZ(this).$2(d,"")},
aeW(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
if(d.Q)return
w=l.d.H(0,d)
l.r.H(0,d)
l.x.H(0,d)
if(w==null)return
v=w.z
u=C.G(new C.bp(v,C.N(v).i("bp<2>")),l.$ti.i("j2<1>"))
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
if(s.gad(s))v.H(0,t)}for(v=w.Q,v=C.dc(v,v.r,C.N(v).c),q=l.w,p=v.$ti.c;v.t();){o=v.d
if(o==null)o=p.a(o)
n=q.h(0,o)
if(n!=null){n.H(0,d)
if(n.gad(n))q.H(0,o)}}if(e&&d.f===B.GJ)if(!(r&&s.aO(0,new A.bqY(l,d)))&&l.cx.h(0,new C.Y(t,d.d))==w.w)l.cx.H(0,new C.Y(t,d.d))
for(v=u.length,m=0;m<u.length;u.length===v||(0,C.I)(u),++m)l.aeW(u[m],e)
d.p()},
P5(d){return this.aeW(d,!0)}}
A.lI.prototype={
ga_R(){return B.f3a},
u(d,e){if(e==null)return!1
if(!(e instanceof A.lI))return!1
if(this.ga_R()!==e.ga_R())return!1
return A.dUK(this.a,e.a)},
gG(d){return C.aP(this.ga_R(),A.dUL(this.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"ResolvedBinding("+C.n(this.a)+")"}}
A.a0_.prototype={
ga_R(){return B.f3o},
u(d,e){if(e==null)return!1
if(!(e instanceof A.a0_))return!1
if(this.c!==e.c)return!1
return this.b2O(0,e)},
gG(d){return C.aP(A.lI.prototype.gG.call(this,0),this.c,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"WritableBinding("+C.n(this.a)+", path: "+this.c+")"}}
A.bcT.prototype={}
A.bB1.prototype={
c1_(d){var w,v,u,t=d.b,s=t.a
if(!this.d.V(0,s))return
w=t.c
if(w!=null){v=w.b
u=A.eug(w.a)
if(u==null)u=B.arV
this.ajk(s,A.pb(v,u,null,null,w.aE(),s,null))
return}this.bLf(s,t.b)},
Uv(d,e,f){return this.c12(d,e,f)},
c12(d,e,f){var w=0,v=C.l(x.j5),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Uv=C.h(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:k=e
j=d.c
i=null
t=4
w=7
return C.b(r.ajj(d,f,k),$async$Uv)
case 7:i=a0
t=2
w=6
break
case 4:t=3
h=s.pop()
m=C.a1(h)
if(m instanceof A.pa){q=m
i=new A.H2(j,null,new A.Up(q.f.c,q.a))}else{p=m
o=p instanceof A.hT?p.a:J.a3(p)
m=J.aq(o)===0?y.X:o
i=new A.H2(j,null,new A.Up("EXECUTION_ERROR",m))}w=6
break
case 3:w=2
break
case 6:l=new A.aBq(i,d.a)
w=8
return C.b(r.a_N(l),$async$Uv)
case 8:u=l
w=1
break
case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$Uv,v)},
ajj(d,e,f){return this.boM(d,e,f)},
boM(d,e,f){var w=0,v=C.l(x.p6),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h
var $async$ajj=C.h(function(a0,a1){if(a0===1)return C.i(a1,v)
for(;;)switch(w){case 0:h={}
if(t.r)throw C.y(A.pb("RpcHandler is disposed.",B.arU,null,null,null,null,null))
q=d.b
if(q!=null)p=e==null||e.a!==q
else p=!1
if(p)throw C.y(A.pb("Surface not found: "+q,B.jU,null,null,null,null,null))
s=null
try{s=A.WB(d.d)}catch(g){h=C.a1(g)
if(h instanceof A.hT){r=h
throw C.y(A.pb(r.a,B.jU,null,null,null,null,null))}else throw g}n=s.a
m=t.bK0(s.d,n,e)
q=m.f.c
p=d.a
if(!A.GI(q,p)){h=q
throw C.y(A.pb("Catalog '"+m.a+"' protocol version '"+h+"' does not match message protocol version '"+p+"'.",B.jU,null,null,null,null,null))}l=m.y.h(0,n)
if(l==null)throw C.y(A.pb("Function not found: "+n,B.jU,null,null,null,null,null))
t.ay6(l,n,f)
t.biM(s.b,e,m,f)
h.a=h.b=null
q=t.blz(e,m,p,f,new A.bB5(h))
k=A.a6o(q.a,q.b,q.x,q.w,q.r,q.as,q.at,q.Q,q.c,!0,q.ay,q.d,q.e,q.z,new A.bBa(m,e),q.y,q.f).SF(m.a,A.Vj(m))
j=t.bK_(s.b,k,new A.bB6(h),new A.bB7(h))
i=A.dZD(m,l,j)
q=J.P(i)
if(q.gbz(i))throw C.y(A.pb("Invalid function arguments for '"+n+"': "+q.dJ(i,new A.bB8(),x.N).a3(0,"; "),B.jU,null,null,null,null,null))
h.a=h.b=null
u=t.a1c(d.c,l,j,k,new A.bB9(h))
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$ajj,v)},
ay6(d,e,f){var w=null,v=A.pb("Function '"+e+y.Y,B.jU,w,w,w,w,w)
throw C.y(v)},
biM(d,e,f,g){var w,v,u,t,s,r,q=null,p=C.a([],x.iR),o=C.N(d).i("bp<2>")
o=C.G(new C.bp(d,o),o.i("J.E"))
w=C.a0(o).i("ee<1>")
o=new C.ee(o,w)
o=new C.bi(o,o.gD(0),w.i("bi<at.E>"))
w=w.i("at.E")
while(o.t()){v=o.d
p.push(new C.ajK(0,v==null?w.a(v):v))}for(u=!1;p.length!==0;){t=p.pop()
o=t.a
if(o>1000){u=!0
continue}s=this.byg(t.b,e,f,g)
for(w=J.P(s),r=w.gD(s)-1,++o;r>=0;--r)p.push(new C.ajK(o,w.h(s,r)))}if(u)throw C.y(A.pb(y.o,B.zy,q,q,q,q,q))},
byg(d,e,f,g){var w,v,u,t,s,r
if(x.j.b(d))return d
w=x.f
if(!w.b(d))return D.kI
v=J.P(d)
u=v.h(d,"@call")
if(typeof u=="string"){if(!D.b.O(u,"@")){t=this.bK7(d,e,f)
s=t==null?null:t.y.h(0,u)
if(s!=null)this.ay6(s,u,g)}r=v.h(d,"args")
if(w.b(r))return J.kb(J.hm(r))
return r!=null?[r]:D.kI}return J.kb(v.gev(d))},
bK7(d,e,f){var w,v="catalogId",u=null,t=J.P(d),s=t.h(d,v)
if(t.V(d,v)&&s!=null&&typeof s!="string")return u
if(typeof s=="string"){if(f.a===s)return f
t=e==null
w=t?u:e.c.h(0,s)
if(w==null){if(t)w=u
else{w=e.b
w=w==null?u:w.a}if(w===s)t=t?u:e.b
else t=u}else t=w
return t}return e!=null?e.b:f},
bK_(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="An argument of the function call could not be resolved."
try{w=C.H(x.N,x.z)
for(p=new C.bt(d,C.N(d).i("bt<1,2>")).gS(0);p.t();){o=p.d
o.toString
v=o
J.bo(w,v.a,e.RK(v.b,0))
if(g.$0()!=null)break}n=g.$0()
u=n==null?f.$0():n
if(u!=null){t=u.a
p=J.bF(t)?j:t
o=g.$0()!=null?B.jU:B.zy
o=A.pb(p,o,u,k,k,k,k)
throw C.y(o)}return w}catch(m){p=C.a1(m)
if(p instanceof A.pa)throw m
else{s=p
l=g.$0()
r=l==null?A.dWN(s):l
q=r instanceof A.hT?r.a:J.a3(r)
p=J.bF(q)?j:q
o=A.dIW(r)?B.jU:B.zy
throw C.y(A.pb(p,o,r,k,k,k,k))}}},
a1c(d,e,f,g,h){return this.byz(d,e,f,g,h)},
byz(d,e,f,g,a0){var w=0,v=C.l(x.p6),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$a1c=C.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
r=e.a6Z(f,g)
w=x._.b(r)?7:8
break
case 7:w=9
return C.b(r,$async$a1c)
case 9:r=a2
case 8:if(x.a.b(r)){l=r
r=l.gB(l)}q=a0.$0()
if(q!=null){p=q.a
l=J.bF(p)?y.X:p
l=A.pb(l,B.jU,q,null,null,null,null)
throw C.y(l)}l=r
u=new A.H2(d,l,null)
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
l=C.a1(h)
if(l instanceof A.pa)throw h
else{o=l
j=a0.$0()
n=j==null?A.dWN(o):j
m=n instanceof A.hT?n.a:J.a3(n)
l=J.bF(m)?y.X:m
i=A.dIW(n)?B.jU:B.zy
throw C.y(A.pb(l,i,n,null,null,null,null))}w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$a1c,v)},
bK0(d,e,f){var w,v,u,t,s,r,q=null
if(d!=null){w=f==null?q:f.c.h(0,d)
v=w==null
u=v?q:w.y.h(0,e)
if(u!=null){w.toString
return w}for(t=this.a,s=t.$ti,t=new C.bi(t,t.gD(0),s.i("bi<b0.E>")),s=s.i("b0.E");t.t();){r=t.d
if(r==null)r=s.a(r)
if(r.a===d)return r}if(!v)return w
throw C.y(A.pb("Catalog not found: "+d,B.jU,q,q,q,q,q))}throw C.y(A.pb("No catalog available for function resolution.",B.jU,q,q,q,q,q))},
blz(d,e,f,g,h){var w,v,u
if(d!=null){w=d.z
v=A.b0f(d.x)
return A.e_g(w,new A.bB2(d),"/",new A.bB3(e,d),!1,h,v)}w=A.e_k()
v=A.Vj(e)
u=A.b0f(f)
if(u==null)u=B.bR
return A.e_g(w,v,"/",new A.bB4(e),!1,h,u)},
a_N(d){return this.bnN(d)},
bnN(d){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$a_N=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
if(o==null){w=1
break}t=4
q=o.$1(d)
w=7
return C.b(x.B.b(q)?q:C.db(q,x.H),$async$a_N)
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
return C.k($async$a_N,v)},
bVG(d){var w,v,u=null,t=this.d,s=C.G(new C.bs(t,C.N(t).i("bs<1>")),x.N),r=s.length,q="Pending calls for surface '"+d+"' were cancelled.",p=0
for(;p<s.length;s.length===r||(0,C.I)(s),++p){w=s[p]
v=t.h(0,w)
if((v==null?u:v.b)===d)this.ajk(w,new A.pa(B.rP,u,q,"CANCELLED",u,u,w))}},
fm(d){var w,v,u,t,s=this
if(s.r)return
s.r=!0
w=s.d
w=C.G(new C.bs(w,C.N(w).i("bs<1>")),x.N)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,C.I)(w),++u){t=w[u]
s.ajk(t,new A.pa(B.rP,null,"Call '"+t+"' was cancelled because the RpcHandler was disposed.","CANCELLED",null,null,t))}s.c=null},
p(){return this.fm(null)},
aIS(d,e,f,g){var w,v=this.d.H(0,d)
if(v==null)return
w=v.d
if(w!=null)w.T(0)
w=v.e
if(w!=null)w.$0()
w=v.c
if(e!=null)w.iL(e,f)
else w.cL(0,g)},
ajk(d,e){return this.aIS(d,e,null,null)},
bLf(d,e){return this.aIS(d,null,null,e)}}
A.tW.prototype={}
A.Dg.prototype={}
A.Sb.prototype={
gbK(d){return this.b}}
A.cxv.prototype={
a4x(d,e){var w,v,u,t,s,r,q,p,o
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(this.a4x(v.gC(v),e))
return w}if(!x.f.b(d))return d
w=x.N
v=x.X
u=J.cY(d,w,v)
t=C.H(w,v)
for(s=u.gbV(u),s=s.gS(s);s.t();){r=s.gC(s)
q=r.a
if(q!=="$ref")t.m(0,q,this.a4x(r.b,e))}p=u.h(0,"$ref")
if(typeof p!="string")return t
o=this.bxn(p,e)
if(o==null)return t
w=C.H(w,v)
w.m(0,"$ref","#/$defs/"+o)
w.v(0,t)
return w},
bxn(d,a0){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Unresolvable schema reference: '",j="CATALOG_ERROR",i=D.b.cb(d,"#"),h=i<0,g=h?d:D.b.Z(d,0,i),f=h?"":D.b.az(d,i+1),e=m.bnh(g,a0)
if(e==null)return l
if(f.length===0||f==="/")throw C.y(A.kI(k+d+"'",l,l,j,l,l))
h=e.b
w=h+f
v=m.e
u=v.h(0,w)
if(u!=null)return u
t=A.a3k(e.a,f)
s=x.f
if(!s.b(t)&&g.length===0&&h==="catalog"&&D.b.O(f,"/$defs/")){r=m.b
h=J.bF(r)
if(h)return l
q=new A.Sb(r,"commonTypes")
t=A.a3k(r,f)}else q=e
h=!s.b(t)
if(h&&B.dLX.k(0,f))return l
p=m.c
if(h&&q.b==="commonTypes"&&p!=null){q=new A.Sb(p,"fallbackCommonTypes")
t=A.a3k(p,f)}if(!s.b(t))throw C.y(A.kI(k+d+"'",l,l,j,l,l))
o=m.blY(w)
v.m(0,w,o)
h=m.d
h.m(0,o,l)
v=x.N
s=x.X
n=C.c9(J.cY(t,v,s),v,s)
n.H(0,"$id")
n.H(0,"$schema")
h.m(0,o,m.a4x(n,q))
return o},
bnh(d,e){var w,v
if(d.length===0)return e
if(D.b.cK(d,"common_types.json")){w=this.b
v=J.bF(w)
return v?null:new A.Sb(w,"commonTypes")}if(D.b.cK(d,"catalog.json"))return new A.Sb(this.a,"catalog")
return null},
blY(d){var w,v,u=C.S("[^A-Za-z0-9]+",!0,!1,!1,!1),t=C.a6(d,u,"_")
u=this.d
if(!u.V(0,t))return t
for(w=2;;++w){v=t+w
if(!u.V(0,v))return v}}}
A.a_L.prototype={
n(d){var w=this
return"ValidationConfig(allowOrphanComponents: "+w.a+", allowDanglingReferences: "+w.b+", allowMissingRoot: "+w.c+", allowUnknownElements: "+w.d+", targetVersion: null, allowedMessages: null, rootId: "+C.n(w.r)+", maxDepth: null, maxExpandedNodes: null)"}}
A.XV.prototype={
aWy(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e="invalid_value",d="' must be a valid UAX #31 identifier",a0="/component",a1="@catalogId",a2="catalogId",a3="metadata",a4="accessibility",a5=A.bsT(a6)
a5.toString
x.G.a(a5)
w=J.P(a5)
v=w.h(a5,"id")
u=f.e
if(u&&typeof v=="string"&&!A.x3(v,!1))A.B1("/id",e,"Component id '"+v+d)
t=w.h(a5,"component")
if(typeof t!="string")A.B1(a0,"missing_field","Component '"+C.n(v)+"' does not name a component type.")
if(u&&!A.x3(t,!1))A.B1(a0,e,"Component type '"+t+d)
if(u){if(w.V(a5,a1)){s=w.h(a5,a1)
if(typeof s!="string"||s.length===0)A.B1("/@catalogId",e,"Component '"+C.n(v)+"' has an invalid '@catalogId'.")}if(!f.a.a6i(t).k(0,a2)&&w.V(a5,a2)&&typeof w.h(a5,a2)!="string")A.B1("/catalogId",e,"Component '"+C.n(v)+"' has a non-string 'catalogId'.")}r=u?f.a.a6i(t):D.r
q=u&&f.a.aou(t)
if(u){A.est(a5,r,v)
A.esq(a5,r,v)}p=f.gbKe().h(0,t)
o=p==null
if(o&&!f.d.d)A.B1(a0,e,"Catalog '"+f.a.a+"' declares no component named '"+t+"'.")
if(u&&!o&&!q&&w.V(a5,"@checks"))A.B1("/@checks","extra_forbidden","Component '"+C.n(v)+"' ("+t+") does not support '@checks' in catalog '"+f.a.a+"'.")
n=o?D.r:A.esv(p)
m=o||q
if(u){l=C.a(["id","component","@catalogId"],x.s)
if(!r.k(0,a2))l.push(a2)
l.push("@metadata")
if(!r.k(0,a3))l.push(a3)
l.push("@accessibility")
if(!r.k(0,a4))l.push(a4)
if(m)l.push("@checks")
if(m&&!r.k(0,"checks"))l.push("checks")
k=l}else k=B.cyj
l=C.H(x.N,x.X)
for(j=w.gbV(a5),j=j.gS(j);j.t();){i=j.gC(j)
h=i.a
if(!D.c.k(k,h))l.m(0,h,i.b)}if(u){j=w.h(a5,a1)
if(j==null){w=r.k(0,a2)?null:w.h(a5,a2)
g=w}else g=j}else g=null
f.Sy(l,"",g,v,!0)
if(o){if(u)f.aN1(a5,r,v,!0,g)
return}w=f.a
A.e2l(A.aBQ(A.esB(p,k,l),l,!0),"Component '"+C.n(v)+"' does not match the '"+t+"' schema in catalog '"+w.a+"'","")
f.biR(l,n,p,v,t)
if(u){for(w=new C.o8(A.aqr(a5,J.w(A.dVt(w),t)).a());w.t();){u=w.b
o=u.a
if(!A.x3(o,!1)){u=u.b
l=C.a6(u,"~","~0")
A.B1("/"+C.a6(l,"/","~1"),e,"Component '"+C.n(v)+"' references invalid component id '"+o+"' at '"+u+"': component ids must be valid UAX #31 identifiers")}}f.aN1(a5,r,v,q,g)}},
biR(d,e,f,g,h){var w,v,u,t,s=this,r="extra_forbidden",q=") has unknown property '"
if(!s.e)for(w=new C.ik(d,d.r,d.e),v=s.a.a;w.t();){u=w.d
if(B.dLM.k(0,u)&&!e.k(0,u)){t=C.a6(u,"~","~0")
A.B1("/"+C.a6(t,"/","~1"),r,"Component '"+C.n(g)+"' ("+h+q+u+"' in catalog '"+v+"'.")}}if(s.d.d||e.gad(e)||J.A(J.w(f,"additionalProperties"),!0))return
for(w=new C.ik(d,d.r,d.e),v=s.a.a;w.t();){u=w.d
if(!e.k(0,u)){t=C.a6(u,"~","~0")
A.B1("/"+C.a6(t,"/","~1"),r,"Component '"+C.n(g)+"' ("+h+q+u+"' in catalog '"+v+"'.")}}},
aN1(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m=C.a([B.arg],x.m_)
if(!e.k(0,"accessibility"))m.push(B.dx3)
m.push(B.ari)
if(!e.k(0,"metadata"))m.push(B.dyH)
if(g)m.push(B.arh)
if(g&&!e.k(0,"checks"))m.push(B.dxs)
for(w=m.length,v=J.d3(d),u=0;u<m.length;m.length===w||(0,C.I)(m),++u){t=m[u]
s=t.a
r=null
q=t.b
r=q
p=s
if(!v.V(d,p))continue
o=v.h(d,p)
if(r==="accessibility"||r==="checks")this.Sy(o,"/"+C.n(p),h,f,!0)
t=this.gbKf().h(0,r)
t.toString
n=C.n(p)
A.e2l(A.aBQ(t,o,!0),"Component '"+C.n(f)+"' has an invalid '"+n+"'","/"+n)
if(r==="metadata")A.esy(o,p,f)}},
cbE(d,e,f,g){var w=A.bsT(e)
w.toString
return this.ae5(d,x.G.a(w),f,g,f!=null)},
aWz(d){var w,v,u=null,t="VALIDATION_FAILED",s=J.P(d),r=s.h(d,"@call")
if(typeof r!="string")throw C.y(A.cG("A function call has no string '@call'.",u,t,B.aE,u,u,u))
this.a.y.h(0,r)
for(s=J.aj(s.gbW(d));s.t();){w=s.gC(s)
v=B.asI.k(0,w)
if(v)continue
throw C.y(A.cG("Function call '"+r+"' has no field '"+C.n(w)+"'. Its fields are: "+B.asI.a3(0,", ")+".",u,t,B.aE,u,u,u))}},
ae5(d,e,f,g,h){var w,v,u,t,s=this,r=null,q="VALIDATION_FAILED",p=f==null?"":"In component '"+C.n(f)+"': ",o=s.gbKg().h(0,d)
if(o==null){if(s.d.d)return
w=p+"Unrecognized function '"+d+"': Catalog '"+s.a.a+"' declares no function named '"+d+"'."
v=C.a([],x.w)
if(g!=null&&D.b.gbz(g))v.push(A.MK("unrecognized_function",w,g,r))
throw C.y(A.cG(w,r,q,v,r,g,r))}v=!1
if(s.e)if(h){if(s.a.y.h(0,d)==null)v=r
else v=B.Vy
v=v===B.Vx}if(v){w=p+("Function '"+d+y.P)
v=C.a([],x.w)
if(g!=null&&D.b.gbz(g))v.push(A.MK("invalid_function_call",w,g,r))
throw C.y(A.cG(w,r,q,v,r,g,r))}u=A.aBQ(o,e,!0)
v=J.P(u)
if(v.gbz(u)){t=A.e2k(u,g!=null&&g.length!==0?g+"/args":"/args")
throw C.y(A.cG(p+"Call to '"+d+"' does not match the argument schema in catalog '"+s.a.a+"': "+v.dJ(u,new A.bsQ(),x.N).a3(0,"; "),r,q,t,r,g,r))}},
cbF(d){return},
biw(d,e,f){var w,v=null,u="VALIDATION_FAILED",t="' must be a valid UAX #31 identifier",s=J.P(e)
if(s.gD(e)>1000)throw C.y(A.cG("Function call '"+d+y.W,v,u,B.aE,v,f,v))
if(!this.e)return
if(!A.x3(d,!0))throw C.y(A.cG("Function name '"+d+t,v,u,B.aE,v,f,v))
for(s=J.aj(s.gbW(e));s.t();){w=s.gC(s)
if(!A.x3(w,!0))throw C.y(A.cG("Function argument '"+w+"' in function '"+d+t,v,u,B.aE,v,f+"/args/"+A.azu(w),v))}},
Sy(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
if(x.j.b(d)){for(w=J.P(d),v=e+"/",u=0;u<w.gD(d);++u)j.Sy(w.h(d,u),v+u,f,g,h)
return}w=x.f
if(!w.b(d))return
v=x.N
t=x.X
s=J.cY(d,v,t)
r=j.e
if(r)for(q=J.aj(s.gbW(s));q.t();){p=q.gC(q)
o=$.ejj()
if(o.b.test(p)&&!B.Hv.k(0,p))throw C.y(A.cG(y.J+p+y.R+B.Hv.a3(0,", ")+y.C+p+"').",i,"INVALID_RESERVED_KEY",B.aE,i,e+"/"+A.azu(p),i))}if(e.length===0)n=i
else n=s.h(0,r?"@call":"call")
if(typeof n=="string"&&n.length!==0){m=s.h(0,"args")
A:{if(m==null){w=B.my
break A}if(w.b(m)){w=J.cY(m,v,t)
break A}w=C.aF(A.cG("Call to '"+n+"' passes 'args' that is not an object (got "+J.b8(m).n(0)+").",i,"VALIDATION_FAILED",B.aE,i,e+"/args",i))}l=s.h(0,"catalogId")
k=!r||A.ecT(l,j.a.a,f==null)
j.biw(n,w,e)
for(v=w.gbV(w),v=v.gS(v),t=e+"/args/";v.t();){q=v.gC(v)
p=q.b
q=q.a
q=C.a6(q,"~","~0")
j.Sy(p,t+C.a6(q,"/","~1"),f,g,h)}if(r){if(k&&!D.b.O(n,"@"))j.ae5(n,w,g,e,h)}else j.ae5(n,w,g,e,h)
return}for(w=s.gbV(s),w=w.gS(w),v=e+"/";w.t();){t=w.gC(w)
r=t.b
t=t.a
t=C.a6(t,"~","~0")
j.Sy(r,v+C.a6(t,"/","~1"),f,g,h)}},
gbKe(){var w,v,u,t,s,r,q=this,p=q.r
if(p==null){p=x.G
w=C.H(x.N,p)
for(v=q.a.gcac(),v=v.gbV(v),v=v.gS(v),u=q.c,t=q.f;v.t();){s=v.gC(v)
r=s.a
s=A.azt(A.dM5(s.b,q.gaj1(),u,t))
s.toString
w.m(0,r,p.a(s))}q.r=w
p=w}return p},
gbKg(){var w,v,u,t,s,r,q,p=this,o=p.w
if(o==null){o=x.G
w=C.H(x.N,o)
for(v=p.a.y,v=v.gbV(v),v=v.gS(v),u=p.c,t=p.f,s=p.e;v.t();){r=v.gC(v)
q=r.a
r=r.b.c
r=s?r:A.esu(r)
r=A.azt(A.dM5(r,p.gaj1(),u,t))
r.toString
w.m(0,q,o.a(r))}p.w=w
o=w}return o},
gbKf(){var w,v,u,t,s,r,q=this,p=q.x
if(p==null){p=x.G
w=C.H(x.N,p)
for(v=B.akF.gbV(B.akF),v=v.gS(v),u=q.c,t=q.f;v.t();){s=v.gC(v)
r=s.a
s=A.azt(A.dM5(s.b,q.gaj1(),u,t))
s.toString
w.m(0,r,p.a(s))}q.x=w
p=w}return p},
gaj1(){var w,v=this,u=v.y
if(u===$){w=new A.bsU(v).$0()
v.y!==$&&C.ba()
v.y=w
u=w}return u}}
A.a44.prototype={
K(){return new A.aFI()}}
A.aFI.prototype={
gb7Z(){var w=this.e
w===$&&C.f()
return w},
auh(){var w=this,v=A.es2(w.a.c,x.bL)
w.d=v
w.e=A.dJz(v.c,new A.bUp(w),x.a7)},
a2(){this.a7()
this.auh()},
b2(d){var w,v=this
v.be(d)
if(d.c!==v.a.c){v.aui()
w=v.d
w===$&&C.f()
w.p()
v.auh()}},
p(){this.aui()
var w=this.d
w===$&&C.f()
w.p()
this.a5()},
A(d){var w,v,u=null,t=this.d
t===$&&C.f()
w=t.c.cm()
t=this.a.c
v=w==null?new A.aRK(t,u):A.dQY(w,u,u)
return new A.ad1(t,new A.a7m(u,new C.h6(v,new A.IM(t)),u),u)},
aui(){return this.gb7Z().$0()}}
A.aRK.prototype={
A(d){A.e05(d)
A.eSg(d,null,new A.arn(this.c.y,null))
return D.b7}}
A.aWu.prototype={}
A.agX.prototype={
K(){return new A.aKR(B.ctp,B.abx,B.ctq)}}
A.aKR.prototype={
aEo(){var w,v,u,t,s=C.a([],x.u)
for(w=this.a.f,v=w.length,u=x.G,t=0;t<w.length;w.length===v||(0,C.I)(w),++t)s.push(A.dJz(w[t].r,new A.c87(this),u))
this.d=s},
aEp(){var w,v,u
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u)w[u].$0()},
a2(){this.a7()
this.aEo()},
b2(d){var w=this
w.be(d)
if(!C.fm(d.f,w.a.f)){w.aEp()
w.aEo()}},
p(){this.aEp()
this.a5()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.a.c,l=C.a([],x.jO),k=C.a([],x.p)
for(w=n.a.f,v=w.length,u=x.mi,t=x.nB,s=0;s<w.length;w.length===v||(0,C.I)(w),++s){r=w[s]
q=d.y
if(q==null)q=null
else{p=C.ez(t)
q=q.a
q=q==null?null:q.mR(0,0,p,p.gG(0))}if(q==null)q=null
else{q=q.e
q.toString}u.a(q)
if(q==null)C.aF(C.os("buildChildOrNull was called outside a component builder.\nCall it with the context a ComponentWidgetBuilder receives, or a context below it in the widgets the builder returns."))
q=q.f.$2(d,r)
if(q instanceof C.m){l.push(r)
k.push(q)}}n.e=l
w=x.bl
o=C.G(new C.aa(l,A.ecD(),w),w.i("at.E"))
n.f=o
return C.dk(new A.c88(n,m===D.F,l,o,D.c.aO(o,new A.c89()),k))}}
A.aWJ.prototype={}
A.Vq.prototype={
dF(d){return!1}}
A.a9H.prototype={}
A.jJ.prototype={}
A.arn.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.arn&&e.a===this.a&&e.b==this.b},
gG(d){return C.aP(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"A2uiPendingInfo(componentId: "+this.a+", parentComponentType: "+C.n(this.b)+")"}}
A.a7m.prototype={
dF(d){return!1}}
A.Pf.prototype={
K(){return new A.aNJ(C.a([],x.u))}}
A.aNJ.prototype={
gbR2(){var w=this.d
w===$&&C.f()
return w},
aFx(){var w=this
w.d=A.dJz(w.a.c.r,new A.ckg(w),x.G)
w.aKN()},
aKN(){var w,v,u,t,s,r,q,p,o,n,m=this
m.akJ()
w=m.a.c
v=w.y
if(v==null)return
u=w.r.cm()
t=A.e9Y(m.a.c,u,null)
w=x.f
if(!w.b(t))return
for(s=J.aj(J.hm(t)),r=m.e,q=v.c,p=x.X;s.t();){o=s.gC(s)
n=o instanceof A.lI?o.a:o
if(w.b(n))r.push(A.dJz(q.a36(n,0),new A.ckf(m),p))}},
akJ(){var w,v,u
for(w=this.e,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u)w[u].$0()
D.c.a6(w)},
a2(){this.a7()
this.aFx()},
b2(d){var w=this
w.be(d)
if(d.c!==w.a.c){w.akJ()
w.aLW()
w.aFx()}},
p(){this.akJ()
this.aLW()
this.a5()},
A(d){var w=this.a,v=w.c
if(v.f!==B.nG){A.eb5(d,v,w.d)
return D.b7}return A.eDc(d,v)},
aLW(){return this.gbR2().$0()}}
A.afG.prototype={
K(){return new A.aHY()}}
A.aHY.prototype={
p(){var w=this.d
if(w!=null)w.$0()
this.a5()},
A(d){var w,v,u=this,t={},s=u.d
if(s!=null)s.$0()
w=u.a.c
v=C.eh()
t.a=!0
u.d=A.e_R(new A.bZy(t,u,v,w,d),null).$0()
return v.bk()}}
A.aWA.prototype={}
A.aWV.prototype={}
A.Qp.prototype={
MJ(){if(this.c==null)return
var w=$.ey
if(w.p4$===D.mG)w.p1$.push(new A.bGq(this))
else this.l(new A.bGr())}}
A.ad1.prototype={
dF(d){return this.f!==d.f}}
A.po.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.po&&this.ab(0,e)===0},
gG(d){var w=this.gaI7()
return C.aP(w.a,w.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){var w=this.gaI7(),v=w.a,u=(v.a?v.mT(0):v).n(0),t=w.b
if(t<=0)u+=D.b.aW("0",-t)
else{v=u.length
if(v<=t)u="0."+D.b.aW("0",t-v)+u
else{v-=t
u=D.b.Z(u,0,v)+"."+D.b.az(u,v)}}return this.a.a?"-"+u:u},
aE(){return this.n(0)},
ab(d,e){var w=A.dPx(this,e)
return w.a.a.ab(0,w.b.a)},
ag(d,e){var w=A.dPx(this,e),v=w.a
return new A.po(v.a.ag(0,w.b.a),v.b)},
am(d,e){return this.ag(0,new A.po(e.a.mT(0),e.b))},
aW(d,e){return new A.po(this.a.aW(0,e.gcc8()),D.m.ag(this.b,e.gcce()))},
Fc(d){var w,v=this.a
if(v.gDt(0)<=53){w=this.b
if(w>=0&&w<=22)return v.Fc(0)/B.a5C[w]
if(w<0&&w>=-22)return v.Fc(0)*B.a5C[-w]}return C.dH_((v.gc3M()?D.m.n(v.a8(0)):v.n(0))+"e"+-this.b)},
gaI7(){var w,v=this,u=v.d
if(u===$){w=new A.b9z(v).$0()
v.d!==$&&C.ba()
v.d=w
u=w}return u},
$if9:1}
A.acY.prototype={
R(){return"SubdomainType."+this.b}}
A.rB.prototype={
aE(){var w,v,u,t,s,r,q=this,p=C.a([],x.ic)
for(w=q.c,v=w.length,u=x.N,t=x.K,s=0;s<w.length;w.length===v||(0,C.I)(w),++s){r=w[s]
p.push(C.a5(["quem",r.a,"texto",r.b,"em",r.c],u,t))}return C.a5(["id",q.a,"titulo",q.b,"atualizadaEm",q.d,"falas",p],u,x.z)},
gaq(){return this.b}}
A.KT.prototype={
K(){var w,v,u=x.oW,t=C.a([],u)
u=C.a([],u)
w=C.a([],x.kC)
v=Date.now()
return new A.amQ(E.A2,t,u,w,""+v,new C.ci(D.aS,$.aD()),D.c.gN(B.P7))},
cbJ(){return A.eS3().$0()},
c5u(){return A.eQ1().$0()},
amN(d,e,f,g,h,i){return F.edr().$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token(d,e,f,g,h,i)},
alS(d,e){return A.eds().$2(d,e)}}
A.amQ.prototype={
ghV(){var w=this.d
if(w===$){w=this.a.e
w=this.d=w===B.GC?D.fy:w}return w},
gGu(){var w=this.e
return w===E.kV||w===E.jX||w===E.pF},
a2(){var w=this
w.a7()
$.aJ.dn$.push(w)
w.ZK()
$.aJ.p1$.push(new A.dlx(w))},
oe(d){var w=this
if(d===D.Bg||d===D.wW||d===D.od){w.y0()
w.a05()}else if(d===D.fp&&w.ghV()===B.iO)w.t5()},
p(){var w,v=this
v.dy=!0
$.aJ.jQ(v)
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
a2E(d){var w,v=this
v.l(new A.dlc(v,d,Date.now()))
w=v.cy
if(w!=null)w.T(0)
v.cy=C.cB(B.b24,v.gbGQ())},
ZK(){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$ZK=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(C.bm(),$async$ZK)
case 7:q=e
p=C.bh(J.w(q.a,"professor_conversas_v1"))
if(p==null||p.length===0){w=1
break}o=D.S.bx(0,p,null)
if(!x.j.b(o)){w=1
break}n=C.a([],x.kC)
for(i=J.aj(o);i.t();){m=i.gC(i)
l=A.en8(m)
if(l!=null)J.bf(n,l)}J.tJ(n,new A.dkz())
if(r.c!=null)r.l(new A.dkA(r,n))
t=2
w=6
break
case 4:t=3
g=s.pop()
k=C.a1(g)
j=C.ak(g)
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$ZK,v)},
R3(){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$R3=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i=r.ch
if(i.length===0){w=1
break}n=C.eQ(new C.R(i,new A.dl7(),C.a0(i).i("R<1>")))
m=D.b.q((n==null?D.c.gN(i):n).b)
l=r.cx
k=m.length>60?D.b.Z(m,0,60):m
i=C.G(i,x.at)
i=C.a([new A.rB(l,k,i,Date.now())],x.kC)
l=r.CW
D.c.v(i,new C.R(l,new A.dl8(r),C.a0(l).i("R<1>")))
r.CW=C.c3(i,0,C.cx(100,"count",x.S),x.dB).bo(0)
if(r.c!=null)r.l(new A.dl9())
t=4
w=7
return C.b(C.bm(),$async$R3)
case 7:q=e
i=r.CW
l=C.a0(i).i("aa<1,V<c,@>>")
i=C.G(new C.aa(i,new A.dla(),l),l.i("at.E"))
w=8
return C.b(q.aQ("String","professor_conversas_v1",D.S.bi(i,null)),$async$R3)
case 8:t=2
w=6
break
case 4:t=3
h=s.pop()
p=C.a1(h)
o=C.ak(h)
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$R3,v)},
bCH(){this.y0()
this.l(new A.dl6(this))},
b8N(d){this.y0()
this.l(new A.dk_(this,d))},
Pl(d){return this.boJ(d)},
boJ(d){var w=0,v=C.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Pl=C.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new A.dkI(s,d))
u=3
w=6
return C.b(C.bm(),$async$Pl)
case 6:r=f
o=s.CW
n=C.a0(o).i("aa<1,V<c,@>>")
o=C.G(new C.aa(o,new A.dkJ(),n),n.i("at.E"))
w=7
return C.b(r.aQ("String","professor_conversas_v1",D.S.bi(o,null)),$async$Pl)
case 7:u=1
w=5
break
case 3:u=2
l=t.pop()
q=C.a1(l)
p=C.ak(l)
w=5
break
case 2:w=1
break
case 5:return C.j(null,v)
case 1:return C.i(t.at(-1),v)}})
return C.k($async$Pl,v)},
aFl(d){var w,v,u=null,t=x.p,s=C.a([B.b86],t)
if(d!=null)s.push(C.b5(u,u,u,u,B.brU,u,u,d,u,u,u,"Fechar conversas",u))
s=C.M(s,D.j,u,D.d,D.e,0,u,u)
w=Q.d_(B.bsu,B.f4V,X.axe,new A.dl4(this,d),C.bP(D.o,u,u,u,u,u,u,AM.jV,u,u,new C.bg(C.p(12),D.A),u,u,u))
v=this.CW.length
return C.r(u,C.ch(!0,C.x(C.a([new C.B(Aq.a_W,s,u),new C.B(D.dE,w,u),B.deu,C.Z(v===0?B.df9:C.ju(!0,u,u,new A.dl5(this,d),v,u,u,u,D.fM,u,u,D.B),1)],t),D.av,u,D.d,D.e,0,D.i),D.W,!0),D.h,u,u,B.aJv,u,u,B.fcu,u,u,u,u,288)},
bBJ(){return this.aFl(null)},
b9B(){var w=this.c
w.toString
AN.GP(D.C.j(0.5),!0,"Fechar conversas",w,new A.dk4(this),new A.dk5(),D.cM,x.H)},
gbCs(){var w,v,u,t,s,r,q,p,o,n
try{q=$.b_().b
q===$&&C.f()
q=q.gaM().e.a
w=q==null?null:q.r
q=w
p=q==null?null:q.c
v=p==null?D.bH:p
q=J.w(v,"full_name")
if(q==null)q=J.w(v,"name")
u=D.b.q(C.n(q==null?"":q))
if(J.aq(u)!==0){q=D.c.gN(J.MJ(u," "))
return q}q=w
o=q==null?null:q.z
t=o==null?"":o
if(J.mk(t,"@")){q=D.c.gN(J.MJ(t,"@"))
return q}}catch(n){s=C.a1(n)
r=C.ak(n)}return"aluno"},
bxQ(d){var w=this,v=w.at
if(v!=null)v.T(0)
w.ax=D.m.U(d,30,300)
w.at=C.ll(D.i7,new A.dkR(w))},
a_z(d){return this.bmp(d)},
azI(){return this.a_z(!1)},
bmp(d){var w=0,v=C.l(x.H),u,t=this
var $async$a_z=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:if(t.z){w=1
break}t.z=!0
t.y0()
t.l(new A.dkD(t))
t.a.c.$0()
case 1:return C.j(u,v)}})
return C.k($async$a_z,v)},
bbO(){var w,v=this,u=v.dx
if(u==null)return
H.ps()
w=!v.y
v.l(new A.dke(v,w))
u.TT(w)},
BU(){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n,m
var $async$BU=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=3
return C.b(AJ.bdM(C.a(["jpg","jpeg","png","webp","pdf"],x.s),D.ND),$async$BU)
case 3:n=e
if(n==null||t.c==null){w=1
break}t.l(new A.dkF(t,n))
w=4
return C.b(C.fK(A8.iE,null,x.H),$async$BU)
case 4:if(t.c==null){w=1
break}t.l(new A.dkG(t))
s=n.gaQY()
r=(s==null?null:s.toLowerCase())==="pdf"
s=n.a
q=r?'Selecionei o PDF "'+s+'", mas o conte\xfado dele n\xe3o foi enviado nesta conversa. Pergunte qual tema ou p\xe1gina eu quero estudar.':'Enviei a imagem "'+s+'". Diga o que viu e explique o conte\xfado jur\xeddico dela.'
w=!t.gGu()?5:7
break
case 5:t.a2E(new F.kP("aluno","\ud83d\udcce "+s,0))
w=8
return C.b(t.aHd(D.fy,q),$async$BU)
case 8:w=6
break
case 7:w=!r?9:10
break
case 9:p=n.gaQY()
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
return C.b(n.mF(),$async$BU)
case 13:m.aQN(e,p)
case 12:case 10:t.a2E(new F.kP("aluno","\ud83d\udcce "+s,0))
s=t.dx
if(s!=null)s.aQO(q)
case 6:case 1:return C.j(u,v)}})
return C.k($async$BU,v)},
t5(){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$t5=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.ghV()!==B.iO||r.id){w=1
break}t=4
w=7
return C.b(W.dEd(),$async$t5)
case 7:q=e
if(J.bF(q))throw C.y(B.dsI)
p=J.ark(q,new A.dk6(),new A.dk7(q))
o=W.dZx(p,D.dGl,!1)
r.go=o
l=o
w=8
return C.b(l.Ce(l.a.CW),$async$t5)
case 8:t=10
w=13
return C.b(o.aYj(),$async$t5)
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
break}r.l(new A.dk8(r))
t=2
w=6
break
case 4:t=3
i=s.pop()
l=C.a1(i)
if(l instanceof C.V9){n=l
if(r.c==null){w=1
break}r.l(new A.dk9(r,n))}else{m=l
if(r.c==null){w=1
break}r.l(new A.dka(r,m))}w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$t5,v)},
a05(){var w,v=this,u=v.p2
if(u!=null)u.T(0)
v.p2=null
w=v.go
v.go=null
v.k1=v.id=!1
if(w!=null)w.p()},
a2F(d){var w=this,v=d===B.GC?D.fy:d
w.y0()
w.l(new A.dls(w,v))
if(v===B.iO)w.t5()
else{w.a05()
w.l(new A.dlt(w))
if(v===D.fy)w.II(D.fy)}},
y0(){var w,v,u=this,t=u.at
if(t!=null)t.T(0)
t=u.y=!1
w=u.p2
if(w!=null)w.T(0)
u.p2=null
v=u.dx
u.dx=null
if(v!=null)v.lc()
if(u.c!=null?!u.dy:t)u.l(new A.dkE(u))},
a2t(){var w=0,v=C.l(x.y),u,t=this,s
var $async$a2t=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=3
return C.b(t.a.cbJ(),$async$a2t)
case 3:s=e
if(t.c==null){u=!1
w=1
break}if(!s.a){t.l(new A.dlb(t))
u=!1
w=1
break}if(s.b===!1){t.b9f()
u=!1
w=1
break}u=!0
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$a2t,v)},
t7(d,e,f){return this.bxK(d,e,f)},
II(d){return this.t7(d,null,null)},
aHd(d,e){return this.t7(d,e,null)},
bHT(d,e){return this.t7(d,null,e)},
bxK(a2,a3,a4){var w=0,v=C.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$t7=C.h(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0={}
if(q.dx!=null||q.x){w=1
break}w=3
return C.b(q.a2t(),$async$t7)
case 3:if(!a6){w=1
break}if(q.c==null){w=1
break}a0.a=q.fr
a0.b=q.fx
a0.c=q.fy
if(a4!=null){a0.a=a4.a
a0.b=a4.b
a0.c=a4.c
q.l(new A.dkU(a0,q))}if(a2===B.rC){i=a0.c
i=i==null||i.length===0}else i=!1
w=i?4:5
break
case 4:w=6
return C.b(q.a.alS(a0.a,a0.b),$async$t7)
case 6:h=a6
a0.c=h
if(q.c==null){w=1
break}if(h.length!==0)q.l(new A.dkV(a0,q))
case 5:q.l(new A.dkW(q))
C.vN()
t=8
i=a2===B.iO
w=i&&!q.id?11:12
break
case 11:w=13
return C.b(q.t5(),$async$t7)
case 13:if(!q.id){o=q.r
o=F.bwd(o==null?"C\xe2mera indispon\xedvel.":o)
throw C.y(o)}case 12:w=14
return C.b(q.a.c5u(),$async$t7)
case 14:p=a6
o=null
switch(a2.a){case 1:o=null
break
case 2:o=a3!=null?'Pergunta do aluno: "'+a3+'". Responda direto, com exemplo curto e impacto em prova ou pr\xe1tica.':"Comece agora falando: 'Ol\xe1, "+q.gbCs()+"! Estou ouvindo voc\xea. O que voc\xea quer estudar agora?'"
break
case 3:g=a0.b
f=a0.a
e=a0.c
if(e==null||e.length===0)e="Artigo selecionado pelo aluno"
o="Explique o Artigo "+g+" da "+f.b+" ("+f.c+'). Texto: "'+e+'". Comece pelo sentido simples, d\xea um exemplo e diga como cai em prova.'
break
case 0:o=null
break}n=o
m=q.a.amN(n,new A.dkX(q),new A.dkY(q),new A.dkZ(q),!i,p)
q.dx=m
w=15
return C.b(m.zN(),$async$t7)
case 15:if(q.c==null||q.dx==null){r=[1]
w=9
break}q.bxQ(p.e)
q.l(new A.dl_(q))
if(i)q.bxP()
r.push(10)
w=9
break
case 8:t=7
a1=s.pop()
l=C.a1(a1)
if(q.c==null){r=[1]
w=9
break}k=l instanceof F.rZ?l.a:"Falha ao iniciar."
q.l(new A.dl0(q,k,a2))
j=q.dx
q.dx=null
o=j
if(o!=null)o.lc()
r.push(10)
w=9
break
case 7:r=[2]
case 9:t=2
if(q.c!=null)q.l(new A.dl1(q))
w=r.pop()
break
case 10:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$t7,v)},
bxP(){var w=this,v=w.p2
if(v!=null)v.T(0)
C.cB(D.CY,w.gbo7())
w.p2=C.ll(D.xY,new A.dkP(w))},
BV(){var w=0,v=C.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$BV=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=q.go
l=q.dx
k=!0
if(m!=null)if(l!=null)if(!q.y){k=q.e
k=!(k===E.kV||k===E.jX)||!q.id||q.p3||m.a.b}if(k){w=1
break}q.p3=!0
t=4
w=7
return C.b(m.um(),$async$BV)
case 7:p=e
w=8
return C.b(p.mF(),$async$BV)
case 8:o=e
l.c06(o)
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
return C.k($async$BV,v)},
aiw(d){var w,v=this,u=D.b.q(d)
if(u.length===0)return
if(!v.gGu()){v.db.cd(0,D.bL)
if(v.ghV()===B.rC)v.II(B.rC)
else if(v.ghV()===B.iO)v.II(B.iO)
else v.aHd(D.fy,u)
return}w=v.dx
if(w!=null)w.aQO(u)
H.ps()
v.a2E(new F.kP("aluno",u,0))
v.db.cd(0,D.bL)},
G9(){var w=0,v=C.l(x.H),u,t=this,s,r
var $async$G9=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return C.b(C.dl(D.J,null,new A.dkb(t),null,r,!0,!0,!0,null,null,null,!1,!1,x.lP),$async$G9)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.y0()
t.a05()
t.l(new A.dkc(t,s))
t.bHT(B.rC,s)
case 1:return C.j(u,v)}})
return C.k($async$G9,v)},
b9f(){var w=null,v=this.c
v.toString
C.dl(D.J,w,new A.dk2(this),w,v,!0,!0,!1,w,w,w,!1,!1,x.H)},
auM(){var w=null,v=this.c
v.toString
C.dl(D.J,w,new A.dkd(this),w,v,!0,!0,!0,w,w,w,!1,!1,x.H)},
A(d){var w=this,v=null,u=w.ghV()===B.GC?A6.xB:D.C
return C.w0(D.iI,C.by(v,u,w.ghV()===B.GC?w.bP7(d):w.bPb(d),v,v,v),v,v,new A.dlw(w),v,v,v,v,v)},
bP7(d){var w,v,u=this,t=null,s=x.l,r=C.ab(d,D.bv,s).w,q=C.ab(d,D.bv,s).w,p=C.cZ(0,C.dQ(y.G,D.w,t,t,D.f.j(0.75),D.JV,new A.dlh(),!1,D.aY,D.aV,!1,t,t,A1.VB,t,t),t,0,0,0),o=x.V,n=C.bd(t,C.aR(C.r(t,t,D.h,t,t,new C.u(t,t,t,t,C.a([new C.bw(40,D.ap,D.o.j(0.15),D.N,90)],o),t,D.ad),t,320,t,t,t,t,t,320),t,t,t),t,t,0,0,40,t),m=D.C.j(0.5),l=x.p
m=C.aR(new C.b4(Z.mY,C.M(C.a([u.bHP(new A.dli(u,d),D.f.j(0.15),m,D.cN,"Voltar para a p\xe1gina anterior"),C.Z(C.x(C.a([C.M(C.a([B.egO,D.aL,C.r(t,t,D.h,t,t,D.hG,t,6,t,t,t,t,t,6)],l),D.j,t,D.al,D.e,0,t,t),D.aD,C.d("Escolha como deseja aprender",t,t,t,t,t,C.af(t,t,D.f.j(0.7),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],l),D.j,t,D.d,D.e,0,D.i),1),B.dO6],l),D.j,t,D.d,D.e,0,t,t),t),t,t,t)
s=Math.max(0,C.ab(d,D.T,s).w.a.b*0.08)
w=D.o.j(0.15)
v=C.p(12)
v=u.axB(new A.dlj(u),"Toque na tela para focar. Depois toque no bot\xe3o abaixo para o professor explicar ao vivo.",B.Ee,"Usar C\xe2mera ao Vivo","Aponte para o livro, slide ou caderno",C.r(t,B.bvQ,D.h,t,t,new C.u(w,t,C.ah(D.o.j(0.3),1),v,t,t,D.k),t,44,t,t,t,t,t,44),!0)
w=C.ah(D.o.j(0.8),2)
o=C.a([new C.bw(0,D.ap,D.o.j(0.2),D.N,12)],o)
return new C.aN(D.V,t,D.Z,D.v,C.a([p,B.dsb,n,C.ch(!1,C.x(C.a([new C.B(new C.O(16,r.r.b+14,16,8),m,t),C.Z(C.dJ(C.aR(new C.b4(D.oi,C.x(C.a([new C.ac(t,s,t,t),v,D.z,u.axB(new A.dlk(u),"Converse livremente com o professor por voz ou texto sobre qualquer tema jur\xeddico.",D.fN,"Conversar com Professor","Modo Livre (Dialogar)",C.r(t,C.b76(C.dQ("assets/images/professor/lady-justice-avatar.webp",D.w,t,240,t,t,new A.dll(),!1,D.aY,D.aV,!1,t,t,t,t,t),t),D.h,t,t,new C.u(D.C,t,w,t,o,t,D.ad),t,48,t,t,AZ.MP,t,t,48),!1),new C.B(new C.O(0,8,0,q.r.d+20),C.mH(B.bsm,t,B.egu,new A.dlm(u),C.hG(t,t,t,t,t,t,t,t,t,t,t,D.f.j(0.6),t,t,t,t,t,t,t,t,t,t,t,t,t,t)),t)],l),D.j,t,D.al,D.e,0,D.i),t),t,t,t),t,D.H,t,D.ac,t,t,!1,D.B),1)],l),D.j,t,D.d,D.e,0,D.i),D.W,!1)],l),t)},
axB(d,e,f,g,h,i,j){var w=null,v=C.d(h,w,w,w,w,w,B.e20,D.I,w,w),u=C.d(e,w,w,w,w,w,C.af(w,w,D.f.j(0.75),w,w,w,w,w,w,w,w,11.5,w,w,w,w,1.35,!0,w,w,w,w,w,w,w,w),D.I,w,w),t=D.o.j(0.2),s=C.p(999),r=C.ah(D.o.j(0.4),1),q=x.p,p=new C.B(D.ac,C.x(C.a([i,D.X,v,D.aa,new C.b4(B.aHW,u,w),D.z,C.r(w,C.M(C.a([C.al(f,D.o,w,w,w,12),D.aL,C.d(g,w,w,w,w,w,A_.AB,w,w,w),D.bA,B.bqM],q),D.j,w,D.d,D.E,0,w,w),D.h,w,w,new C.u(t,w,r,s,w,w,D.k),w,w,w,w,B.b3u,w,w,w)],q),D.j,w,D.d,D.e,0,D.i),w)
q=D.C.j(0.6)
s=C.p(16)
r=C.p(16)
if(j)v=C.eO(p,w,w,new A.aeV(D.f.j(0.35),16,2,w),D.b_)
else{v=C.p(16)
v=C.r(w,p,D.h,w,w,new C.u(w,w,C.ah(D.f.j(0.2),1),v,w,w,D.k),w,w,w,w,w,w,w,w)}return C.aX(!1,D.G,!0,s,C.aA(!1,r,!0,v,w,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,q,0,w,w,w,w,w,D.R)},
Rm(d,e,f,g,h,i,j,k){var w=null,v=g==null?D.f.j(0.15):g,u=e==null?D.J:e
return C.bA(w,!0,w,C.aX(!1,D.G,!0,w,C.aA(!1,w,!0,new C.ac(k,k,C.al(h,f,w,w,w,i),w),D.b1,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,v,0,w,w,new C.hf(0,new C.as(u,1,D.D,-1)),w,w,D.R),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,j,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.a7,w)},
bHQ(d,e,f,g,h,i,j){return this.Rm(d,e,f,g,h,20,i,j)},
a2D(d,e,f,g,h){return this.Rm(d,null,D.f,null,e,f,g,h)},
bHO(d,e,f){return this.Rm(d,null,D.f,null,e,20,f,40)},
bHR(d,e,f,g,h,i,j){return this.Rm(d,null,e,f,g,h,i,j)},
bHP(d,e,f,g,h){return this.Rm(d,e,D.f,f,g,20,h,40)},
bPb(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.l,m=C.ab(d,D.T,n).w.a.a
switch(p.ghV().a){case 3:w=B.cA1
break
case 2:w=B.c9B
break
default:w=B.cpn
break}v=C.cZ(0,p.bqK(d),o,0,0,0)
u=p.bgb(d,m)
t=C.Z(p.bij(d),1)
w=p.bd2(d,w)
n=C.ab(d,D.bv,n).w
s=p.gGu()?p.bKQ():p.bKR(d)
r=x.p
s=C.a([v,B.ds4,C.ch(!1,C.x(C.a([u,t,w,C.aR(new C.b4(D.oj,new C.B(new C.O(16,12,16,n.r.d+16),s,o),o),o,o,o)],r),D.j,o,D.d,D.e,0,D.i),D.W,!1)],r)
if(p.Q!=null)s.push(C.cZ(0,new C.fY(D.C.j(0.55),!0,C.aR(C.x(C.a([D.tP,D.a6,C.d("Analisando "+C.n(p.Q)+"\u2026",o,o,o,o,o,D.he,o,o,o)],r),D.j,o,D.d,D.E,0,D.i),o,o,o),o),o,0,0,0))
if(p.e===E.pF)s.push(B.ds2)
q=new C.aN(D.V,o,D.Z,D.v,s,o)
if(m>=1024)return C.M(C.a([p.bBJ(),C.Z(q,1)],r),D.j,o,D.d,D.e,0,o,o)
return q},
bqK(d){var w,v,u,t,s,r=this,q=null
if(r.ghV()===B.iO){w=r.go
if(r.id&&w!=null&&w.a.a){v=r.e
v=v===E.kV||v===E.jX?D.cQ:D.aV
u=w.a.x
t=u==null
s=t?q:u.b
if(s==null)s=720
u=t?q:u.a
if(u==null)u=1280
v=C.a([C.de(D.w,new C.ac(s,u,new W.a5u(w,q),q),D.v,v)],x.p)
u=r.p1
if(u!=null){t=u.a
u=u.b
v.push(C.bd(q,C.r(q,q,D.h,q,q,new C.u(q,q,C.ah(D.f.j(0.9),2),q,q,q,D.ad),q,80,q,q,q,q,q,80),q,q,t-40,q,u-40,q))}return C.cL(q,new C.aN(D.V,q,D.c0,D.v,v,q),D.H,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.dkL(r),new A.dkM(r,w),q,q,q,q,q,q,q,new A.dkN(r,d),q,q,q,q,q,q,q,!1,D.aJ)}return Ak.LK}if(r.ghV()===D.fy)return new C.aN(D.V,q,D.c0,D.v,C.a([B.aXt,C.dQ(y.G,D.w,q,q,D.f.j(0.25),D.JV,new A.dkO(),!1,D.aY,D.aV,!1,q,q,B.aB5,q,q),B.b_Y,r.ax1(D.o.j(0.1),384)],x.p),q)
return new C.aN(D.V,q,D.c0,D.v,C.a([B.b_F,r.ax1(D.o.j(0.1),384)],x.p),q)},
ax1(d,e){var w=null
return C.bd(w,C.aR(C.r(w,w,D.h,w,w,new C.u(w,w,w,w,C.a([new C.bw(30,D.ap,d,D.N,90)],x.V),w,D.ad),w,e,w,w,w,w,w,e),w,w,w),w,w,0,0,-128,w)},
bQ5(d,e){var w,v,u,t=this,s=t.go
if(!t.id||s==null)return
w=C.ab(e,D.T,x.l).w.a
t.l(new A.dlo(t,d))
H.ps()
v=d.a
u=v.a/w.a
v=v.b/w.b
s.Xz(new C.v(u,v)).bZ(new A.dlp())
s.Xw(new C.v(u,v)).bZ(new A.dlq())
C.cB(D.lk,new A.dlr(t))},
bgb(d,e){var w,v,u,t,s,r,q,p,o=this,n=null,m=C.ab(d,D.bv,x.l).w
if(o.ghV()===B.rC)w=o.fr.c+" \u2022 Art. "+o.fx
else if(o.ghV()===D.fy&&o.e===E.A2)w="Di\xe1logo aberto com o professor"
else{v=B.cZB.h(0,o.e)
v.toString
w=v}v=x.p
u=C.a([],v)
if(e<1024)D.c.v(u,C.a([o.bHO(o.gb9A(),D.yq,"Conversas do Professor"),D.O],v))
u.push(new C.dL(new A.dks(o),"Voltar",n))
u.push(D.ae)
t=D.f.j(0.15)
s=C.p(999)
if(o.ghV()===B.iO)r="C\xc2MERA"
else r=o.ghV()===D.fy?"CONVERSA":"LEIS"
u.push(C.Z(C.x(C.a([C.M(C.a([B.b9P,D.O,new C.bU(1,D.am,C.r(n,C.d(r,n,1,D.y,n,n,C.af(n,n,D.f.j(0.9),n,n,n,n,n,n,n,n,10,n,n,D.Y,n,n,!0,n,0.6,n,n,n,n,n,n),n,n,n),D.h,n,n,new C.u(t,n,n,s,n,n,D.k),n,n,n,n,Al.fd,n,n,n),n)],v),D.j,n,D.d,D.e,0,n,n),C.d(w,n,1,D.y,n,n,C.af(n,n,D.f.j(0.7),n,n,n,n,n,n,n,n,12,n,n,n,n,1.2,!0,n,n,n,n,n,n,n,n),n,n,n)],v),D.n,n,D.d,D.e,0,D.i),1))
u.push(D.O)
u.push(o.a2D(new A.dkt(o),D.cN,16,"Fechar Professor",36))
u=C.M(u,D.j,n,D.d,D.e,0,n,n)
s=C.a([o.ail(new A.dku(o,d),!0,D.dP,"Cards IA")],v)
if(e>=1024)s.push(o.bH_(new A.dkv(o),Ad.hq,"Nova janela"))
if(o.ghV()===B.rC)D.c.v(s,C.a([o.ail(new A.dkw(o),!0,D.c_,"Trocar")],v))
if(o.ghV()===B.iO&&o.k2){t=o.k1
r=t?B.bmI:B.bnN
q=t?"Desligar lanterna":"Ligar lanterna"
p=t?D.f:n
t=t?D.C:D.f
D.c.v(s,C.a([o.bHR(new A.dkx(o),t,p,r,16,q,36)],v))}t=o.ch
if(t.length!==0)D.c.v(s,C.a([new C.aN(D.V,n,D.Z,D.h,C.a([o.a2D(new A.dky(o),D.bW,16,"Ver explica\xe7\xe3o gravada",36),C.bd(n,C.r(D.w,C.d(""+t.length,n,n,n,n,n,A1.avx,n,n,n),D.h,n,B.aHF,D.hG,n,16,n,n,D.cw,n,n,n),n,n,n,-4,-4,n)],v),n)],v))
if(o.gGu()){t=o.y
r=t?D.dO:D.nt
t=t?"Retomar conversa":"Pausar conversa"
t=o.a2D(o.gbbN(),r,16,t,36)
r=D.f.j(0.15)
q=C.p(999)
p=o.ax
D.c.v(s,C.a([t,C.r(n,C.d(""+D.m.ah(p,60)+":"+D.b.aN(D.m.n(D.m.a4(p,60)),2,"0"),n,n,n,n,n,A3.lL,n,n,n),D.h,n,n,new C.u(r,n,n,q,n,n,D.k),n,n,n,n,D.nq,n,n,n)],v))}t=o.e
if(t===E.kV||t===E.jX)D.c.v(s,C.a([C.r(n,B.dIp,D.h,n,n,new C.u(D.ei,n,n,C.p(999),n,n,D.k),n,n,n,n,D.fL,n,n,n)],v))
return new C.B(new C.O(16,m.r.b+14,16,8),C.x(C.a([u,D.M,C.cs(D.az_,s,D.aM,n,6,8)],v),D.av,n,D.d,D.e,0,D.i),n)},
ail(d,e,f,g){var w=null,v=e?D.o.j(0.2):D.f.j(0.15),u=e?D.o.j(0.4):D.f.j(0.1),t=x.p,s=C.a([C.al(f,D.o,w,w,w,14)],t)
D.c.v(s,C.a([D.aL,C.d(g,w,w,w,w,w,C.af(w,w,e?D.o:D.f,w,w,w,w,w,w,w,w,12,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],t))
return C.aX(!1,D.G,!0,w,C.aA(!1,w,!0,C.r(w,C.M(s,D.j,w,D.d,D.E,0,w,w),D.h,w,w,w,w,36,w,w,D.dE,w,w,w),D.b0,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,v,0,w,w,new C.kT(new C.as(u,1,D.D,-1)),w,w,D.R)},
bH_(d,e,f){return this.ail(d,!1,e,f)},
bij(d){return C.dk(new A.dkC(this))},
bih(d){var w,v,u,t,s,r=null
if(this.gGu())return D.b7
w=Math.min(384,C.ab(d,D.T,x.l).w.a.a*0.82)
v=D.f.j(0.4)
u=D.C.j(0.2)
t=C.p(24)
s=this.k4>1?" e use dois dedos para zoom":""
return new C.e0(!0,new C.b4(new C.az(0,w,0,1/0),C.eO(C.r(r,C.x(C.a([B.bua,D.z,B.e9k,D.aa,C.d("Toque na tela para focar"+s+". Depois toque no bot\xe3o abaixo para o professor explicar ao vivo.",r,r,r,r,r,C.af(r,r,D.f.j(0.7),r,r,r,r,r,r,r,r,12,r,r,r,r,1.35,!0,r,r,r,r,r,r,r,r),D.I,r,r)],x.p),D.j,r,D.d,D.E,0,D.i),D.h,r,r,new C.u(u,r,r,t,r,r,D.k),r,r,r,r,D.cb,r,r,r),r,r,new A.aeV(v,24,2,r),D.b_),r),r)},
a0o(d,e,f,g){var w=null
return new C.B(D.bo,C.bA(w,!0,w,C.aX(!1,D.G,!0,w,C.aA(!1,C.p(16),!0,C.x(C.a([this.a2D(g,e,19,f,44),D.cB,new C.ac(56,w,C.d(f,w,2,w,w,w,C.af(w,w,D.f.j(0.75),w,w,w,w,w,w,w,w,9,w,w,w,w,1.1,!0,w,w,w,w,w,w,w,w),D.I,w,w),w)],x.p),D.j,w,D.d,D.E,0,D.i),w,!0,w,w,w,w,new C.z(d,x.O),w,w,w,w,w,w,g,w,w,w,w,w,w,w),D.h,D.J,0,w,w,w,w,w,D.R),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.a7,w),w)},
bii(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=C.ab(d,D.T,x.l).w.a.a
if(j>=640)w=350
else{v=D.l.U(j*0.8,260,320)
u=isFinite(e)?Math.max(170,(e-295)/1.14):320
w=Math.min(v,u)}t=l.ay
v=t.length
if(v>2)t=D.c.ff(t,v-2)
v=x.p
u=C.a([],v)
if(t.length===0){s=G.h1.j(0.94)
r=C.p(14)
q=C.ah(K.ja,1)
u.push(C.r(k,C.d(l.gGu()?"Estou ouvindo voc\xea\u2026":"Toque em Falar agora e fale comigo.",k,k,k,k,k,B.e_5,D.I,k,k),D.h,k,k,new C.u(s,k,q,r,k,k,D.k),k,k,k,k,D.bc,k,k,k))}for(s=t.length,p=0;p<t.length;t.length===s||(0,C.I)(t),++p){o=t[p]
r=o.a==="professor"
q=r?G.h1.j(0.95):D.o.j(0.92)
n=new C.ap(14,14)
if(r){m=new C.as(K.ja,1,D.D,-1)
r=new C.bq(m,m,m,m)}else r=k
u.push(C.r(k,new V.jv(C.d(o.b,k,4,D.y,k,k,B.dXH,D.I,k,k),k),D.h,k,k,new C.u(q,k,r,new C.ay(n,n,n,n),k,k,D.k),k,k,k,D.bP,AW.Dk,k,k,k))}u=C.x(u,D.av,k,D.d,D.E,0,D.i)
s=l.z
r=s?B.ddb:D.N
s=s?0:1
q=l.e
n=q===E.jX&&!l.y
s=AE.MS(C.tL(new C.Y4(n,q===E.kV&&!l.y,w,!0,B.f9q),D.aF,D.ug,s),D.kj,D.ug,r)
r=l.y?B.ek4:l.bOs()
r=C.a([new C.b4(D.q2,u,k),D.aa,s,B.eiE,D.aa,r],v)
u=l.e
if((u===E.kV||u===E.jX)&&!l.y)D.c.v(r,C.a([D.M,B.flI],v))
u=l.as
if(u!=null)D.c.v(r,C.a([D.M,AX.b6N(B.bqV,G.h1,C.d(u,k,k,k,k,k,B0.t8,k,k,k),L.mX,k)],v))
r.push(D.a6)
r.push(C.cs(D.o5,C.a([l.a0o("professor-funcao-camera",B.Ee,"C\xe2mera",new A.dkB(l)),l.a0o("professor-funcao-arquivo",X.DW,"Imagem ou PDF",l.gbo4()),l.a0o("professor-funcao-leis",D.c_,"Leis",l.gauJ()),l.a0o("professor-funcao-transcricao",D.bW,"Transcri\xe7\xe3o",l.gbac())],v),D.aM,k,4,10))
return C.aR(new C.b4(D.Bs,C.x(r,D.j,k,D.d,D.E,0,D.i),k),k,k,k)},
bOs(){var w,v=null
switch(this.e.a){case 3:w=C.M(C.a([U.OF,D.aL,new C.bU(1,D.am,C.d("Explicando em voz alta\u2026",v,1,D.y,v,v,D.lM.pq(D.o,D.q),v,v,v),v)],x.p),D.j,v,D.al,D.E,0,v,v)
break
case 2:w=C.M(C.a([B.d56,D.O,new C.bU(1,D.am,C.d("Ouvindo sua d\xfavida\u2026",v,1,D.y,v,v,D.lM.pq(A5.bC,D.q),v,v,v),v)],x.p),D.j,v,D.al,D.E,0,v,v)
break
case 1:w=C.M(C.a([Am.HR,D.aL,new C.bU(1,D.am,C.d("Conectando com o professor\u2026",v,1,D.y,v,v,D.lM.ck(D.o),v,v,v),v)],x.p),D.j,v,D.al,D.E,0,v,v)
break
default:w=C.d("Converse por voz ou envie sua d\xfavida sobre qualquer tema",v,v,v,v,v,D.lM.ck(D.c6),D.I,v,v)
break}return w},
bd2(d,e){var w,v,u,t,s,r,q,p,o=this,n=null,m="Permitir microfone",l=o.ghV()===D.fy||o.ay.length===0?n:D.c.gal(o.ay),k=o.f
if(k==null)k=o.ghV()===B.iO?o.r:n
w=x.p
v=C.a([],w)
if(l!=null){u=l.a==="professor"
t=u?G.h1.j(0.95):D.o.j(0.9)
s=C.p(16)
r=u?C.ah(K.ja,1):n
q=u?"PROFESSOR":"VOC\xca"
q=C.d(q,n,n,n,n,n,C.af(n,n,D.f.j(0.7),n,n,n,n,n,n,n,n,10,n,n,D.Y,n,n,!0,n,0.8,n,n,n,n,n,n),n,n,n)
p=l.b
D.c.v(v,C.a([C.r(n,C.dJ(C.x(C.a([q,D.aD,new V.jv(C.d(p,n,n,n,n,n,C.af(n,n,u?D.Cx:D.f,n,n,n,n,n,n,n,n,13,n,n,D.q,n,1.5,!0,n,n,n,n,n,n,n,n),n,n,n),n)],w),D.n,n,D.d,D.e,0,D.i),n,D.H,n,n,n,n,!1,D.B),D.h,n,B.aHx,new C.u(t,n,r,s,n,n,D.k),n,n,n,n,AI.jM,n,n,1/0),D.M],w))}if(k!=null){u=D.o.j(0.9)
t=C.p(16)
s=C.ah(D.f.j(0.2),1)
r=C.a([C.d(k,n,n,n,n,n,D.Iq,n,n,n)],w)
q=o.f
p=!1
if(q!=null)if(o.dx==null)q=D.b.k(q,m)||D.b.k(q,"permiss\xe3o do microfone")||D.b.k(q,"c\xe2mera e microfone")
else q=p
else q=p
if(q)D.c.v(r,C.a([D.M,o.Zp(new A.dki(o),D.f,D.f.j(0.2),Y.v_,m)],w))
if(o.f===y.V&&o.dx!=null)D.c.v(r,C.a([D.M,o.Zp(new A.dkj(o),D.f,D.f.j(0.2),Ab.v4,"Ouvir a voz")],w))
if(o.r!=null&&o.f==null&&o.ghV()===B.iO)D.c.v(r,C.a([D.M,C.cs(D.az,C.a([o.Zp(new A.dkk(o),D.f,D.f.j(0.2),A4.hr,"Tentar de novo"),o.Zp(new A.dkl(o),D.f,D.o,D.fN,"Conversar sem c\xe2mera")],w),D.aM,n,8,8)],w))
D.c.v(v,C.a([C.r(n,C.x(r,D.n,n,D.d,D.e,0,D.i),D.h,n,n,new C.u(u,n,s,t,n,n,D.k),n,n,n,n,D.ek,n,n,1/0),D.M],w))}if(o.ghV()===D.fy){u=G.h1.j(0.9)
t=C.p(999)
s=C.ah(K.ja,1)
r=o.db
D.c.v(v,C.a([C.r(n,C.M(C.a([C.Z(C.cT(n,D.t,!1,n,!0,D.v,n,C.cW(),r,n,n,n,n,n,2,B.byG,D.H,!0,n,n,!0,n,!1,n,D.aH,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,o.gbHU(),n,!1,n,n,!1,n,!0,n,D.ak,n,n,n,n,n,n,n,n,n,n,n,D.Ay,!0,D.ag,n,D.aQ,n,D.I8,n,n),1),new C.f5(r,new A.dkm(o),n,n,x.iO)],w),D.j,n,D.d,D.e,0,n,n),D.h,n,n,new C.u(u,n,s,t,n,n,D.k),n,n,n,n,B.b3v,n,n,n),D.M],w))}v.push(new C.ac(n,34,A9.fU(!0,n,n,new A.dkn(o,e),4,n,n,n,n,D.F,new A.dko(),!1),n))
v.push(D.aa)
return C.aR(new C.b4(Z.mY,new C.B(D.cg,C.x(v,D.j,n,D.d,D.E,0,D.i),n),n),n,n,n)},
Zp(d,e,f,g,h){var w=null
return C.aX(!1,D.G,!0,w,C.aA(!1,w,!0,C.r(w,C.M(C.a([C.al(g,e,w,w,w,14),D.aL,new C.bU(1,D.am,C.d(h,w,1,D.y,w,w,C.af(w,w,e,w,w,w,w,w,w,w,w,12,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),D.j,w,D.d,D.E,0,w,w),D.h,w,w,w,w,36,w,w,D.dE,w,w,w),D.b0,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,f,0,w,w,D.b0,w,w,D.R)},
bKQ(){var w,v,u=this,t=null,s=u.w,r=s?Y.v_:B.boa,q=s?"Desligar microfone":"Ligar microfone"
s=s?G.h1.j(0.9):D.f
w=u.w
v=w?D.xO:D.f
w=w?D.f:D.cV
q=u.bHQ(new A.dle(u),v,w,s,r,q,48)
r=C.bP(D.ei,t,t,t,t,D.f,t,t,t,t,new C.bg(C.p(999),D.A),t,t,M.IA)
s=u.e===E.pF?B.arT:B.dHC
return C.M(C.a([q,D.U,C.Z(new C.ac(t,48,C.cp(s,t,new A.dlf(u),r),t),1)],x.p),D.j,t,D.d,D.e,0,t,t)},
bKR(d){var w,v,u=this,t=null,s=C.ab(d,D.T,x.l).w,r=u.e,q=r===E.wi||r===E.rX
r=u.x?t:new A.dlg(u)
s=s.a.a>=640
w=s?32:24
v=C.p(999)
w=C.bP(D.o,t,t,t,t,D.f,t,t,new C.O(w,0,w,0),t,new C.bg(v,D.A),t,t,C.af(t,t,t,t,t,t,t,t,t,t,t,s?16:15,t,t,D.q,t,t,!0,t,t,t,t,t,t,t,t))
if(u.x)s=B.arT
else{if(q)s=A4.hr
else s=u.ghV()===D.fy?Y.v_:D.dP
s=C.al(s,t,t,t,t,16)
if(q)v="Tentar de novo"
else v=u.ghV()===D.fy?"Falar agora":"Me explique"
v=C.M(C.a([s,D.O,new C.bU(1,D.am,C.d(v,t,1,D.y,t,t,t,t,t,t),t)],x.p),D.j,t,D.d,D.E,0,t,t)
s=v}return C.M(C.a([new C.bU(1,D.am,new C.b4(B.aHR,new C.ac(1/0,48,C.cp(s,t,r,w),t),t),t)],x.p),D.j,t,D.al,D.e,0,t,t)}}
A.aeV.prototype={
aL(d,e){var w,v,u,t,s,r,q,p,o,n,m=$.aH(),l=C.b3()
l.r=this.b.gB(0)
l.b=D.b8
w=l.c=this.d
v=x.eh
u=new C.bV(m.r,D.an,null,null,C.a([],v))
m=w/2
t=this.c
u.L(new C.kc(C.d2(new C.ae(m,m,m+(e.a-w),m+(e.b-w)),new C.ap(t,t))))
for(m=C.a76(u),w=C.a([],x.ds),t=new C.a77(m,!1,w),s=m.a;t.t();){r=t.c
if(r===0||t.f)C.aF(C.k2('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--r
q=new C.Wd(t,r)
p=0
for(;;){t.Du()
o=w[r].b
o===$&&C.f()
if(!(p<o.a.length()))break
t.Du()
o=w[r].b
o===$&&C.f()
n=Math.min(p+7,o.a.length())
d.bu(new C.bV(s,m.b,null,new C.d0([q,p,n,!0]),C.a([],v)),l)
p=n+5}}},
cJ(d){return!this.b.u(0,d.b)||this.c!==d.c||this.d!==d.d}}
A.a1J.prototype={
K(){return new A.aPn(null,null)}}
A.aPn.prototype={
gt6(){var w,v=this,u=v.d
if(u===$){w=C.cu(null,D.i7,null,1,null,v)
v.d!==$&&C.ba()
v.d=w
u=w}return u},
b6(){var w,v,u=this
u.bL()
w=u.c
w.toString
if(C.ab(w,D.aw,x.l).w.ax){w=u.gt6()
w.aX(0)
w.sB(0,1)}else{w=u.gt6()
v=w.r
if(!(v!=null&&v.a!=null))w.wS(0,!0)}},
p(){this.gt6().p()
this.b63()},
A(d){var w=null,v=x.bA,u=this.gt6(),t=this.a.c
return new C.e6(new C.b1(u,new C.aZ(0.45,1,v),v.i("b1<bu.T>")),!1,C.r(w,w,D.h,w,w,At.Bv,w,t,w,w,w,w,w,t),w)}}
A.a1w.prototype={
K(){return new A.aNU(null,null)}}
A.aNU.prototype={
gt6(){var w,v=this,u=v.d
if(u===$){w=C.cu(null,A8.iE,null,1,null,v)
v.d!==$&&C.ba()
v.d=w
u=w}return u},
b6(){var w,v,u=this
u.bL()
w=u.c
w.toString
if(C.ab(w,D.aw,x.l).w.ax){w=u.gt6()
w.aX(0)
w.sB(0,0.5)}else{w=u.gt6()
v=w.r
if(!(v!=null&&v.a!=null))w.wS(0,!0)}},
p(){this.gt6().p()
this.b5Y()},
A(d){var w=this.a.c?B.c_t:B.cDC
return C.dm(this.gt6(),new A.ckv(this,w),null,null)}}
A.T9.prototype={
K(){return new A.aSm(new C.ci(D.aS,$.aD()))},
alS(d,e){return this.e.$2(d,e)}}
A.aSm.prototype={
gCg(){var w=this.d
return w===$?this.d=this.a.c:w},
gRl(){var w,v=this.e
if(v===$){w=this.a.d
v=this.e=new C.ci(new C.el(w,D.dB,D.cs),$.aD())}return v},
a2(){this.a7()
this.CA()},
p(){var w=this.gRl(),v=$.aD()
w.a1$=v
w.Y$=0
w=this.f
w.a1$=v
w.Y$=0
this.a5()},
CA(){var w=0,v=C.l(x.H),u,t=this,s,r,q
var $async$CA=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:q=++t.x
t.l(new A.cAp(t))
s=t.a
s.toString
w=3
return C.b(s.alS(t.gCg(),D.b.q(t.gRl().a.a)),$async$CA)
case 3:r=e
if(t.c==null||q!==t.x){w=1
break}t.l(new A.cAq(t,r))
case 1:return C.j(u,v)}})
return C.k($async$CA,v)},
gbHS(){var w,v,u=D.b.q(this.f.a.a).toLowerCase()
if(u.length===0)return B.P7
w=this.a.f
v=C.a0(w).i("R<1>")
v=C.kD(new C.R(w,new A.cAs(u),v),15,v.i("J.E"))
w=C.G(v,C.N(v).i("J.E"))
return w},
A(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7=x.l,a8=C.ab(b0,D.T,a7).w,a9=B.cTE.h(0,a5.gCg().a)
if(a9==null)a9=B.csy
w=C.ab(b0,D.T,a7).w
a8=a8.a.a>=640
v=a8?16:0
u=a8?16:0
t=a8?24:0
t=B_.dZg(new C.ap(t,t),D.w0)
s=C.ah(K.ja,1)
r=a8?24:20
a8=a8?24:20
a7=C.ab(b0,D.bv,a7).w
q=D.o.j(0.2)
p=C.p(12)
o=x.p
p=C.M(C.a([C.r(a6,B.bsY,D.h,a6,a6,new C.u(q,a6,C.ah(D.o.j(0.3),1),p,a6,a6,D.k),a6,32,a6,a6,a6,a6,a6,32),D.ae,B.b7F,C.aX(!1,D.G,!0,a6,C.aA(!1,a6,!0,B.dOI,D.b1,!0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,new A.cAx(b0),a6,a6,a6,a6,a6,a6,a6),D.h,G.h1,0,a6,a6,B.aQD,a6,a6,D.R)],o),D.j,a6,D.d,D.e,0,a6,a6)
q=C.M(C.a([B.b79,new C.bU(1,D.am,C.d(a5.gCg().c+" \xb7 "+a5.gCg().b,a6,1,D.y,a6,a6,A7.wt,D.t1,a6,a6),a6)],o),D.j,a6,D.d,D.e,0,a6,a6)
n=C.cT(a6,D.t,!1,a6,!0,D.v,a6,C.cW(),a5.f,a6,a6,a6,a6,a6,2,a5.blW("Pesquise por nome, sigla ou tema (ex: C\xf3digo Penal, CLT...)",D.cX),D.H,!0,a6,a6,!0,a6,!1,a6,D.aH,a6,a6,a6,B.f8_,a6,a6,a6,a6,a6,1,a6,a6,!1,"\u2022",a6,new A.cAy(a5),a6,a6,a6,!1,a6,a6,!1,a6,!0,a6,D.ak,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,D.kY,!0,D.ag,a6,D.aQ,a6,a6,a6,a6)
m=C.a([],o)
for(l=a5.gbHS(),k=l.length,j=0;j<l.length;l.length===k||(0,C.I)(l),++j){i=l[j]
h=i.a
g=a5.d
if(g===$){g=a5.d=a5.a.c
f=g}else f=g
e=h===g.a?D.o:G.h1
d=h===f.a?D.o:K.ja
a0=C.a([],o)
g=a5.d
if(h===(g===$?a5.d=a5.a.c:g).a)D.c.v(a0,C.a([B.bqz,D.aL],o))
g=a5.d
if(g===$)g=a5.d=a5.a.c
h=h===g.a?D.f:D.j6
a0.push(C.d(i.c,a6,a6,a6,a6,a6,new C.t(!0,h,a6,a6,a6,a6,12,D.q,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6))
m.push(new C.h_(C.aA(!1,a6,!0,new C.B(D.fb,new C.aU(D.F,D.d,D.E,D.j,a6,D.i,a6,0,a0,a6),a6),D.b0,!0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,new A.cAz(a5,i),a6,a6,a6,a6,a6,a6,a6),D.R,!1,0,e,a6,a6,a6,new C.kT(new C.as(d,1,D.D,-1)),!0,D.h,D.G,a6,a6))}m=C.cs(D.az,m,D.aM,a6,6,6)
l=a5.gRl()
k=C.cT(a6,D.t,!1,a6,!0,D.v,a6,C.cW(),l,a6,a6,a6,a6,a6,2,a5.blX(44,"Ex: 5\xba, 121, 157, 186...","Art."),D.H,!0,a6,a6,!0,a6,!1,a6,D.aH,a6,a6,a6,B.fc2,a6,a6,a6,a6,a6,1,a6,a6,!1,"\u2022",a6,new A.cAA(a5),a6,a6,a6,!1,a6,a6,!1,a6,!0,a6,D.ak,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,Ar.e2,!0,D.ag,a6,D.aQ,a6,a6,a6,a6)
h=C.a([],o)
for(e=a9.length,j=0;j<e;++j){a1=a9[j]
d=l.a.a===a1?D.o.j(0.2):G.h1
a0=new C.ap(8,8)
a2=l.a.a===a1?D.o.j(0.4):K.ja
a3=new C.ap(8,8)
a4=l.a
a4=a4.a===a1?D.o:D.c6
h.push(new C.h_(C.aA(!1,new C.ay(a3,a3,a3,a3),!0,new C.B(D.fL,C.d("Art. "+a1,a6,a6,a6,a6,a6,new C.t(!0,a4,a6,a6,a6,a6,12,D.q,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6),a6),a6,!0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,new A.cAB(a5,a1),a6,a6,a6,a6,a6,a6,a6),D.R,!1,0,d,a6,a6,a6,new C.bg(new C.ay(a0,a0,a0,a0),new C.as(a2,1,D.D,-1)),!0,D.h,D.G,a6,a6))}q=C.a([q,D.M,n,D.M,m,B.b0W,B.efc,D.M,k,D.M,B.ebL,D.aa,C.cs(D.az,h,D.aM,a6,6,6)],o)
if(a5.r.length!==0||a5.w){n=G.h1.j(0.7)
m=C.p(16)
k=C.ah(K.ja,1)
h=C.a([C.M(C.a([B.bxv,D.aL,new C.bU(1,D.am,C.d(a5.gCg().c+" \xb7 Artigo "+l.a.a,a6,1,D.y,a6,a6,B.e73,a6,a6,a6),a6)],o),D.j,a6,D.d,D.e,0,a6,a6),D.ah],o)
if(a5.w)h.push(B.dHN)
else h.push(C.d('"'+a5.r+'"',a6,3,D.y,a6,a6,B.e4_,a6,a6,a6))
D.c.v(q,C.a([D.K,C.r(a6,C.x(h,D.n,a6,D.d,D.e,0,D.i),D.h,a6,a6,new C.u(n,a6,k,m,a6,a6,D.k),a6,a6,a6,a6,D.bd,a6,a6,1/0)],o))}q=C.dJ(C.x(q,D.n,a6,D.d,D.e,0,D.i),a6,D.H,a6,a6,a6,a6,!1,D.B)
n=D.b.q(l.a.a).length===0?a6:new A.cAC(a5,b0)
m=C.bP(D.o,a6,a6,a6,a6,D.f,a6,a6,a6,a6,new C.bg(C.p(16),D.A),a6,a6,M.IA)
l=D.b.q(l.a.a)
if(l.length===0)l="..."
return C.aR(new C.b4(new C.az(0,576,0,w.a.b*0.9),C.r(a6,C.x(C.a([p,B.ZR,new C.bU(1,D.am,q,a6),B.ZR,new C.ac(1/0,48,C.cp(C.M(C.a([U.a3C,D.O,new C.bU(1,D.am,C.d("Explicar Art. "+l+" da "+a5.gCg().c,a6,1,D.y,a6,a6,a6,a6,a6,a6),a6)],o),D.j,a6,D.d,D.E,0,a6,a6),a6,n,m),a6)],o),D.j,a6,D.d,D.E,0,D.i),D.h,a6,a6,new C.u(S.ql,a6,s,t,a6,a6,D.k),a6,a6,a6,new C.O(v,16,u,0),new C.O(r,20,a8,20+a7.r.d),a6,a6,a6),a6),a6,a6,a6)},
azy(d,e,f,g){var w=null,v=f==null?w:C.al(f,B.ov,w,w,w,16),u=g==null?w:g+"  ",t=(d-20)/2
return C.eb(w,new C.cb(4,C.p(12),L.mX),w,new C.O(12,t,12,t),w,w,w,w,!0,new C.cb(4,C.p(12),L.mX),w,w,w,w,w,G.h1,!0,w,w,w,w,new C.cb(4,C.p(12),new C.as(D.o.j(0.6),1,D.D,-1)),w,w,w,w,w,w,w,w,B.e_h,e,w,w,w,w,w,!0,w,w,w,w,!0,!0,!1,w,v,w,w,B.dX0,u,w,w,w,w,w,w,w,w,w)},
blW(d,e){return this.azy(40,d,e,null)},
blX(d,e,f){return this.azy(d,e,null,f)}}
A.a0Y.prototype={
gaFy(){var w=new C.aL(Date.now(),0,!1),v=new A.cdP()
return"me-explique-"+C.cH(w)+"-"+C.n(v.$1(C.cA(w)))+"-"+C.n(v.$1(C.d9(w)))},
OB(d,e,f,g){return this.bjB(d,e,f,g)},
bjB(d,e,f,g){var w=0,v=C.l(x.H),u=1,t=[],s,r,q,p
var $async$OB=C.h(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
H.ps()
s=$.rp()
r=C.a([AF.RN(e,g,f)],x.gr)
w=6
return C.b(s.hq(0,AR.t8(C.a([f],x.s),r,"Transcri\xe7\xe3o do Me Explique",null)),$async$OB)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
if(d.e!=null)d.a_(x.aU).f.aJ(B.dQ4)
w=5
break
case 2:w=1
break
case 5:return C.j(null,v)
case 1:return C.i(t.at(-1),v)}})
return C.k($async$OB,v)},
A(d){var w,v,u=this,t=null,s=C.aB(d),r=x.l,q=C.ab(d,D.T,r).w,p=u.c,o=p.length,n=o===1?"fala registrada":"falas registradas",m=x.p
n=C.M(C.a([C.Z(C.x(C.a([B.eeW,C.d(""+o+" "+n,t,t,t,t,t,AA.mL,t,t,t)],m),D.n,t,D.d,D.e,0,D.i),1),C.aX(!1,D.G,!0,t,C.aA(!1,t,!0,B.dOj,D.b1,!0,t,t,t,t,t,t,t,t,t,t,t,new A.cdQ(d),t,t,t,t,t,t,t),D.h,R.ev,0,t,t,D.b1,t,t,D.R)],m),D.j,t,D.d,D.e,0,t,t)
o=p.length
o=o===0?B.dfD:A9.fU(!0,t,t,new A.cdR(u),o,t,D.ac,t,t,D.B,new A.cdS(),!0)
r=C.ab(d,D.bv,r).w
w=p.length===0?t:new A.cdT(u,d)
w=C.Z(Q.d_(B.bwL,t,B.ekM,w,C.bP(D.o,D.o.j(0.6),t,t,t,D.f,t,AT.ip,t,t,new C.bg(C.p(999),D.A),t,t,M.IA)),1)
v=p.length===0?t:new A.cdU(u,d)
v=Q.d_(B.bxg,t,B.ede,v,C.bP(R.ev,t,t,t,t,D.a4,t,D.hT,Ai.MJ,t,new C.bg(C.p(999),D.A),t,t,AV.ir))
return C.r(t,C.x(C.a([new C.B(D.fr,n,t),B.ZP,new C.bU(1,D.am,o,t),B.ZP,new C.B(new C.O(16,12,16,12+r.r.d),C.M(C.a([w,D.O,v,D.O,C.aX(!1,D.G,!0,t,C.aA(!1,t,!0,B.dOZ,D.b1,!0,t,t,t,t,t,t,t,t,t,t,t,p.length===0?t:new A.cdV(u,d),t,t,t,t,t,t,t),D.h,R.ev,0,t,t,D.b1,t,t,D.R)],m),D.j,t,D.d,D.e,0,t,t),t)],m),D.j,t,D.d,D.E,0,D.i),D.h,t,new C.az(0,1/0,0,q.a.b*0.85),new C.u(s.fx,t,t,A2.i1,t,t,D.k),t,t,t,t,t,t,t,t)}}
A.ap_.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
A.ap7.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
A.aXF.prototype={}
A.a9X.prototype={
K(){return new A.aj4(C.a([],x.gJ))}}
A.aj4.prototype={
a2(){var w,v,u,t,s,r,q,p=this,o=null,n=y.a
p.a7()
w=p.a.c
v=$.aD()
p.w!==$&&C.c_()
p.w=new C.ci(new C.el(w,D.dB,D.cs),v)
u=$.dWW()
v=x.bL
w=A.dZC(C.a([$.ef_(),$.ef1(),$.eeZ(),$.ef2(),$.ef0(),$.eeY()],x.f9),u.at,"Cards de estudo do Professor: ideia central, exemplo, pegadinha, questao rapida e proximo passo.",Av.rl,n,"Use somente Column, Row, Card, Text, Divider e Button.\nMonte no maximo 5 cards curtos em portugues simples: Ideia central,\nExemplo pratico, Pegadinha, Questao rapida e Proximo passo.\nBotoes so podem usar as acoes questao_rapida, exemplo e proximo_passo.\nNunca invente artigo, sumula, banca, precedente ou numero de lei.\nSe nao tiver certeza, escreva que precisa conferir na lei.\n",B.bR,u.c,"Professor GenUI Estudos Juridicos",v,x.h)
p.d!==$&&C.c_()
p.d=w
v=A.e1L(o,C.a([w],x.k1),B.bR,o,o,!1,B.f3T,v)
p.e!==$&&C.c_()
p.e=v
w=C.a([new A.Hx(w)],x.fO)
t=A.eQA(w,new A.b0h(C.a5([B.bR,new A.arp(C.a([n],x.s),B.ctl)],x.e,x.aj)))
w=new A.b09(w,B.WK).boC(A.aqp(t))
s=C.fH(t,x.e_)
r=C.fH(w,x.lj)
q=C.aCQ(B.dM0,x.N)
A.eKv(t)
r=new A.b0i(t,w,o,new A.b9W(q,!1,new A.b9Z(s,r,o)))
r.b6Z(t,w,B.WK,o)
p.f!==$&&C.c_()
p.f=r
v.a.d.kZ(0,new A.cpH(p))
v.a.e.kZ(0,new A.cpI(p))
v.a.f.kZ(0,p.gbc2())
r=p.a
w=r.c
v.aUO(A.eOL(r.d,w))
p.Od()},
p(){var w=this.w
w===$&&C.f()
w.a1$=$.aD()
w.Y$=0
w=this.e
w===$&&C.f()
w.ax=!0
w.a.p()
w.gaat().p()
this.a5()},
Od(){var w=0,v=C.l(x.H),u=this,t
var $async$Od=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=2
return C.b(A.aZH(null),$async$Od)
case 2:t=e
if(u.c!=null)u.l(new A.cpt(u,t))
return C.j(null,v)}})
return C.k($async$Od,v)},
bc3(d){var w=J.eku(d),v=w==null?null:w
if(v==null)v=""
switch(v){case"questao_rapida":w="Responda em voz alta: regra, excecao e consequencia. Se travar em uma parte, volte ao card Ideia central."
break
case"exemplo":w="Monte assim: pessoa, conduta, regra aplicavel, excecao possivel e consequencia."
break
case"proximo_passo":w="Proximo passo marcado: reler a lei, sublinhar verbos e fazer uma questao comentada."
break
default:w="Acao recebida dos cards: "+v+"."
break}if(this.c!=null)this.l(new A.cps(this,w))},
gawD(){var w,v,u,t,s
this.a.toString
w=$.GU()
v=w.a
v=v.Uu("firebase_ai_professor")
this.a.toString
u=$.dRz
w=w.a
t=w.r
s=this.z
return A.eJp(s,u,v,w.w,t)},
C5(){var w=0,v=C.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3
var $async$C5=C.h(function(c4,c5){if(c4===1){s.push(c5)
w=t}for(;;)switch(w){case 0:if(q.y){w=1
break}a3=q.gawD()
if(a3.length!==0){q.l(new A.cpw(q,a3))
w=1
break}q.a.toString
a4=$.GU().a
a5=J.xa(a4.r)
a6=a4.w
a4=q.c
a4.toString
w=3
return C.b(C.lV(null,null,!0,null,new A.cpx(q,a5,a6),a4,null,!0,x.y),$async$C5)
case 3:if(c5!==!0||q.c==null){w=1
break}q.l(new A.cpy(q))
t=5
a7={}
a4=q.f
a4===$&&C.f()
a8=a4.f
p="Voc\xea \xe9 o Professor Jur\xeddico do Estudos Jur\xeddicos. Responda em portugu\xeas simples, com acentua\xe7\xe3o completa e correta em todas as palavras, nunca sem acentos.\n"+(a8==null?a4.f=A.eaY(a4.e.c):a8)+"\nCrie uma superficie A2UI nova com surfaceId professor-genui-ia e catalogId https://direitoprime.com.br/catalogos/professor-genui-v1.json.\nUse no m\xe1ximo 5 cards curtos. N\xe3o invente artigo, s\xfamula, banca, precedente ou n\xfamero de lei.\n"
a8=q.w
a8===$&&C.f()
o="Tema: "+D.b.q(a8.a.a)+"\nContexto da conversa: "+A.dUb(q.a.d,900)
q.a.toString
n=q.gbqV()
w=8
return C.b(n.$2$instrucaoSistema$pedido(p,o),$async$C5)
case 8:m=c5
q.a.toString
w=9
return C.b(A.a3B(),$async$C5)
case 9:w=10
return C.b(q.Od(),$async$C5)
case 10:a9=a4.r
if(a9===$){a8=a4.e
b0=C.fH(a8.c.a,x.e_)
C.aCQ(a8.a,x.N)
a4.r!==$&&C.ba()
a9=a4.r=new A.b9Y(b0)}l=a9.c7m(m,a4.bKa(null),!0)
a7.a=0
k=C.a([],x.s)
for(a4=l,a8=a4.length,b0=x.j,b1=x.i,b2=0;b2<a4.length;a4.length===a8||(0,C.I)(a4),++b2){j=a4[b2]
i=j
h=null
g=!1
f=null
e=!1
d=null
if(i instanceof A.FF){if(g)b3=h
else{g=!0
b4=i.a
h=b4
b3=b4}b3=typeof b3=="string"
if(b3){if(g)b5=h
else{g=!0
b4=i.a
h=b4
b5=b4}d=b5}}else b3=!1
if(b3){if(J.xa(d).length!==0)J.bf(k,J.xa(d))
continue}a0=null
if(i instanceof A.a4_){if(e)b3=f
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
c1=C.iM([a1],!1,b1)
c1.$flags=3
c0.aUO(new A.a4a(c1));++a7.a}}if(q.c==null){r=[1]
w=6
break}q.l(new A.cpz(a7,q,k))
r.push(7)
w=6
break
case 5:t=4
c3=s.pop()
a2=C.a1(c3)
if(q.c==null){r=[1]
w=6
break}q.l(new A.cpA(q,a2))
r.push(7)
w=6
break
case 4:r=[2]
case 6:t=2
if(q.c!=null)q.l(new A.cpB(q))
w=r.pop()
break
case 7:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$C5,v)},
HF(d,e){return this.bqW(d,e)},
bqW(d,e){var w=0,v=C.l(x.N),u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$HF=C.h(function(f,g){if(f===1)return C.i(g,v)
for(;;)switch(w){case 0:j=D.b.q($.GU().a.r)
i=$.oq
h=(i==null?$.oq=$.GT():i).tt("[DEFAULT]")
i=$.GS()
C.iA(h,i,!0)
w=3
return C.b(A.e0g(new C.u5(h)).gafA().z9(B.aLW,B.aLY,null,B.aNm),$async$HF)
case 3:t=$.oq
h=(t==null?$.oq=$.GT():t).tt("[DEFAULT]")
C.iA(h,i,!0)
w=4
return C.b(A.e0g(new C.u5(h)).X2(),$async$HF)
case 4:s=g
if(s==null||s.length===0)throw C.y(C.aS("App Check nao entregou token. Configure Play Integrity, DeviceCheck ou reCAPTCHA web e registre o aplicativo no Firebase."))
i=A.epd(!0)
t=x.ce
r=C.a([A.e5h(d)],t)
q=i.c
p=C.a([],x.mG)
o=new A.aup()
n=A.ezd(j)
m=q.a.b
l=Aj.duZ("https","firebasevertexai.googleapis.com","v1beta/projects/"+m.d,null)
i=A.elB(i.d,i.e,q,i.r)
q=C.aqV()
if(q==null)q=new C.zT(C.a([],x.kG))
t=C.a([new A.xs("user",C.a([A.e5h(e)],t))],x.od)
t=o.aXH(t,n,p,new A.bgt(null,1400,0.35,null,null,null,null,null,null,null),null,null,new A.xs("system",r))
w=5
return C.b(new A.bj8(m.a,q,i).Vf(new A.cfa(l,n).caD(B.dRn),t).b3(o.gc7h(),x.io).aF(0,AP.a_0),$async$HF)
case 5:o=g.gd0(0)
k=o==null?null:D.b.q(o)
if(k==null)k=""
if(k.length===0)throw C.y(C.aS("Firebase AI respondeu vazio para o modelo "+j+"."))
u=k
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$HF,v)},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.gawD(),k=x.p,j=C.M(C.a([B.bt3,D.O,B.b7I,C.b5(m,m,m,m,As.ea,m,m,new A.cpC(d),m,m,m,"Fechar cards",m)],k),D.j,m,D.d,D.e,0,m,m),i=n.w
i===$&&C.f()
i=C.cT(m,D.t,!1,m,!0,D.v,m,C.cW(),i,m,m,m,m,m,2,B.byR,D.H,!0,m,m,!0,m,!1,m,D.aH,m,m,m,m,m,m,m,m,m,1,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,D.ak,m,m,m,m,m,m,m,m,m,m,m,D.bz,!0,D.ag,m,D.aQ,m,m,m,m)
w=n.y
v=w?m:n.gbqT()
u=w?B.dOo:B.bwV
v=Q.d_(u,m,C.d(w?"Gerando cards":"Gerar com Firebase AI, com aviso de quota",m,m,m,m,m,m,m,m,m),v,m)
w=C.d(l.length===0?"Firebase AI liberado pelo Remote Config. A chamada ainda pede confirmacao.":l,m,m,m,m,m,B.e3R,m,m,m)
u=C.d(n.x,m,m,m,m,m,B.e_Z,m,m,m)
t=C.aB(d).bYT(D.dJ,B.aOp,C.aB(d).ok.bUF(D.f,D.f))
s=C.a([],k)
for(r=n.r,q=r.length,p=0;p<r.length;r.length===q||(0,C.I)(r),++p){o=r[p]
s.push(new A.a44(o,new A.IM(o)))}return C.aX(!1,D.G,!0,m,C.ch(!0,C.dJ(C.x(C.a([j,D.ah,B.eh_,D.z,i,D.X,v,D.M,w,D.M,u,D.a6,new C.FG(t,C.x(s,D.av,m,D.d,D.e,0,D.i),m)],k),D.av,m,D.d,D.e,0,D.i),m,D.H,m,B.b3V,m,m,!1,D.B),D.W,!1),D.h,D.L,0,m,m,m,m,m,D.R)}}
A.aCl.prototype={}
A.WC.prototype={
gd0(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=this.a
A:{w=a2.length
v=a1
if(w<=0){u=this.b
B:{if(u instanceof A.aaF){t=u.a
s=u.b
r=t!=null?" due to "+t.n(0):""
q=s!=null?": "+s:""
C.aF(A.dQ2("Response was blocked"+r+q))}break B}break A}p=w>=1
r=p
o=a1
n=a1
if(r){n=a2[0]
o=n.d
r=o
if(B.a1h!==r)r=B.a1i===o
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
q=i!=null&&D.b.gbz(i)?": "+i:""
q=C.aF(A.dQ2("Candidate was blocked due to "+r+q))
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
if(g instanceof A.uP){x.ff.a(f)
e=f.c
q=f.a!==!0}else e=v}else e=v
d=!0}else{e=v
d=!1}if(q){v=e
break A}if(p){if(d)a0=h
else{h=(l?n:a2[0]).a.b
a0=h}q=D.c.aO(a0,new A.bgq())}else{a0=a1
q=!1}if(q){v=x.jB
v=new C.eL(new C.R(new C.e2(a0,v),new A.bgr(),v.i("R<J.E>")),new A.bgs(),v.i("eL<J.E,c>")).hN(0)
break A}if(p)break A
v=r}return v}}
A.aaF.prototype={}
A.bSX.prototype={}
A.Ni.prototype={}
A.bCS.prototype={}
A.WG.prototype={}
A.Ov.prototype={}
A.bi6.prototype={}
A.RF.prototype={
R(){return"UrlRetrievalStatus."+this.b},
aE(){return this.c}}
A.a_K.prototype={}
A.bSS.prototype={}
A.Q7.prototype={}
A.Ho.prototype={
R(){return"BlockReason."+this.b},
aE(){return this.c},
n(d){return this.b}}
A.xH.prototype={
R(){return"HarmCategory."+this.b},
n(d){return this.b},
aE(){return this.c}}
A.Ow.prototype={
R(){return"HarmProbability."+this.b},
aE(){return this.c},
n(d){return this.b}}
A.at7.prototype={}
A.Vs.prototype={}
A.lD.prototype={
R(){return"FinishReason."+this.b},
aE(){return this.c},
n(d){return this.b}}
A.P9.prototype={}
A.HE.prototype={
R(){return"ContentModality."+this.b},
n(d){return this.b},
aE(){return this.c}}
A.P4.prototype={
R(){return"MediaResolution."+this.b},
aE(){return this.c}}
A.ass.prototype={
aE(){var w=C.H(x.N,x.X)
w.m(0,"maxOutputTokens",this.b)
w.m(0,"temperature",this.c)
return w}}
A.bgt.prototype={
aE(){var w=C.c9(this.b19(),x.N,x.X)
return w}}
A.att.prototype={
R(){return"CodeLanguage."+this.b},
aE(){return this.c}}
A.XI.prototype={
R(){return"Outcome."+this.b},
aE(){return this.c}}
A.bKw.prototype={
R(){return"Task."+this.b}}
A.dSi.prototype={}
A.cfa.prototype={
caD(d){var w=this.a,v=w.gnD(),u=this.b
return w.aqb(0,C.dQd(v,C.a([u.b,u.a+":"+d.b],x.s),C.a0(v).c))}}
A.b3P.prototype={}
A.b3N.prototype={}
A.dQl.prototype={}
A.bj8.prototype={
a0Z(){var w=0,v=C.l(x.R),u,t=this,s,r,q
var $async$a0Z=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:r=x.N
r=C.H(r,r)
r.m(0,"x-goog-api-key",t.a)
r.m(0,"x-goog-api-client","vertexai-dart/5.3.0")
r.m(0,"Content-Type","application/json")
s=t.c.$0()
q=r
w=3
return C.b(x.dj.b(s)?s:C.db(s,x.R),$async$a0Z)
case 3:q.v(0,e)
u=r
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$a0Z,v)},
Vf(d,e){return this.c4H(d,e)},
c4H(d,e){var w=0,v=C.l(x.G),u,t=this,s,r,q,p
var $async$Vf=C.h(function(f,g){if(f===1)return C.i(g,v)
for(;;)switch(w){case 0:w=3
return C.b(t.a0Z(),$async$Vf)
case 3:s=g
r=$.ejO()
w=4
return C.b(t.b.qs("POST",d,s,r.gjL().bF(e),null),$async$Vf)
case 4:q=g
p=q.b
if(p>=500)throw C.y(A.dQ2("Server Error ["+p+"]: "+q.gvV(0)))
p=q.w
p=r.god().bF(p)
p.toString
u=x.G.a(p)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$Vf,v)}}
A.xs.prototype={
aE(){var w,v,u=C.H(x.N,x.X),t=this.a
if(t!=null)u.m(0,"role",t==="function"?"user":t)
w=this.b
v=C.a0(w).i("aa<1,Q>")
w=C.G(new C.aa(w,new A.b7V(),v),v.i("at.E"))
u.m(0,"parts",w)
return u}}
A.nd.prototype={
aE(){var w,v=C.H(x.N,x.K),u=this.a
if(u!=null)v.m(0,"thought",u)
w=this.b
if(w!=null)v.m(0,"thoughtSignature",w)
return v}}
A.RC.prototype={
aE(){var w=C.c9(x.G.a(this.B9()),x.N,x.X)
w.v(0,this.c)
return w}}
A.uP.prototype={
aE(){var w,v=C.c9(x.G.a(this.B9()),x.N,x.X)
v.m(0,"text",this.c)
w=this.d
if(w!=null)v.m(0,"speechMetadata",w.aE())
return v}}
A.axc.prototype={
aE(){var w,v=this,u=x.N,t=x.X,s=C.c9(x.G.a(v.B9()),u,t)
t=C.H(u,t)
t.m(0,"data",D.lU.gjL().bF(v.d))
t.m(0,"mimeType",v.c)
w=v.e
if(w!=null)t.m(0,"willContinue",w)
s.m(0,"inlineData",t)
t=v.f
if(t!=null)s.m(0,"mediaResolution",C.a5(["level",t.c],u,u))
return s}}
A.aw8.prototype={
aE(){var w=this,v=x.N,u=x.X,t=C.c9(x.G.a(w.B9()),v,u)
u=C.H(v,u)
u.m(0,"name",w.c)
u.m(0,"args",w.d)
v=w.e
if(v!=null)u.m(0,"id",v)
t.m(0,"functionCall",u)
return t},
gbK(d){return this.c}}
A.avn.prototype={
aE(){var w,v=this,u=x.N,t=C.c9(x.G.a(v.B9()),u,x.X)
t.m(0,"file_data",C.a5(["file_uri",v.d,"mime_type",v.c],u,u))
w=v.e
if(w!=null)t.m(0,"mediaResolution",C.a5(["level",w.c],u,u))
return t}}
A.avb.prototype={
aE(){var w=x.N,v=C.c9(x.G.a(this.B9()),w,x.X)
v.m(0,"executableCode",C.a5(["language",this.c.c,"code",this.d],w,w))
return v}}
A.ats.prototype={
aE(){var w=x.N,v=C.c9(x.G.a(this.B9()),w,x.X)
v.m(0,"codeExecutionResult",C.a5(["outcome",this.c.c,"output",this.d],w,w))
return v}}
A.aup.prototype={
c7i(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="error",k="candidates",j="promptFeedback",i="usageMetadata",h=x.f.b(d),g=!1
if(h){w=J.P(d)
v=w.h(d,l)
if(v==null)w=w.V(d,l)
else w=!0
if(w)g=v!=null}else v=m
if(g){u=h?v:J.w(d,l)
throw C.y(A.ePp(u==null?C.TI(u):u))}A:{g=!1
if(h){w=J.P(d)
t=w.h(d,k)
if(t==null)w=w.V(d,k)
else w=!0
if(w)g=x.j.b(t)}else t=m
if(g){g=h?t:J.w(d,k)
g=J.bB(x.W.a(g),A.eIU(),x.ho)
g=C.G(g,g.$ti.i("at.E"))
break A}g=C.a([],x.ko)
break A}B:{w=!1
if(h){s=J.P(d)
r=s.h(d,j)
if(r==null)s=s.V(d,j)
else s=!0
if(s)w=r!=null}else r=m
if(w){q=h?r:J.w(d,j)
w=A.eGR(q==null?C.TI(q):q)
break B}w=m
break B}C:{s=!1
if(h){p=J.P(d)
o=p.h(d,i)
if(o==null)p=p.V(d,i)
else p=!0
if(p)s=o!=null}else o=m
if(s){n=h?o:J.w(d,i)
A.ePt(n==null?C.TI(n):n)
break C}break C}return new A.WC(g,w)},
aXH(d,e,f,g,h,i,j){var w,v=C.H(x.N,x.X)
v.m(0,"model",e.b+"/"+e.a)
w=C.a0(d).i("aa<1,V<c,Q?>>")
w=C.G(new C.aa(d,new A.b9S(),w),w.i("at.E"))
v.m(0,"contents",w)
v.m(0,"generationConfig",g.aE())
v.m(0,"systemInstruction",j.aE())
return v}}
A.avw.prototype={
n(d){return"FirebaseAIException: "+this.a},
$ibv:1}
A.axk.prototype={
n(d){return this.a},
$ibv:1}
A.aEY.prototype={$ibv:1}
A.aCJ.prototype={
n(d){return"Enable Firebase AI Logic in your Firebase project by visiting the Firebase Console at https://console.firebase.google.com/project/"+C.a6(this.a,"projects/","")+'/ailogic and clicking "Get started". If you enabled this API recently, wait a few minutes for the action to propagate to our systems and then retry.'},
$ibv:1}
A.aAv.prototype={
n(d){return this.a},
$ibv:1}
A.aCI.prototype={
n(d){return this.a},
$ibv:1}
A.avx.prototype={
n(d){return this.a+"\nThis indicates a problem with the Firebase AI Logic SDK. Try updating to the latest version (https://pub.dev/packages/firebase_ai/versions), or file an issue at https://github.com/firebase/flutterfire/issues."},
$ibv:1}
A.avv.prototype={}
A.bH1.prototype={
aE(){var w,v=C.H(x.N,x.X),u=this.a
if(u!=null)v.m(0,"speaker",u)
w=this.b
if(w!=null)v.m(0,"style",w)
return v}}
A.I_.prototype={
gafA(){var w,v=this.d
if(v==null){v=$.dQ5
if(v==null){v=$.b_F()
w=new A.P6(new A.avz(""),null)
$.lX().m(0,w,v)
$.dQ5=w
v=w}v=this.d=v.TW(this.c).asw()}return v},
a0f(){var w=0,v=C.l(x.H),u=this,t,s
var $async$a0f=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:$.e0f.H(0,u.c.a.a)
t=u.d
u.d=null
s=t==null?null:t.p()
w=2
return C.b(x.B.b(s)?s:C.db(s,x.H),$async$a0f)
case 2:return C.j(null,v)}})
return C.k($async$a0f,v)},
X2(){var w=0,v=C.l(x.x),u,t=this,s
var $async$X2=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:s=t.gafA()
u=s.xf(!1)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$X2,v)}}
A.b0Q.prototype={}
A.b0V.prototype={}
A.b1i.prototype={}
A.b1j.prototype={}
A.a2M.prototype={
ab8(){var w=0,v=C.l(x.j6),u=this,t
var $async$ab8=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:t=u.a
$.dQQ.h(0,t)
t=C.aS("No WindowsCustomProvider has been activated for app "+t+".")
throw C.y(t)
return C.j(null,v)}})
return C.k($async$ab8,v)}}
A.P6.prototype={
b7k(d){var w=d.a.a
A.e0d($.e1R.bm(0,w,new A.bpb(d)),w)
$.dQP.m(0,w,new C.eW(null,null,x.og))
w=this.a2S(d)
this.c!==$&&C.c_()
this.c=w},
a2S(d){return this.bJf(d)},
bJf(d){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$a2S=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.aa7(d.a.a),$async$a2S)
case 7:q=f
if(r.e){w=1
break}p=new C.HR(q)
r.d=A.eoT(p,A.eLU()).cP(new A.bpa(r,d))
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
return C.k($async$a2S,v)},
TW(d){return $.e1Q.bm(0,d.a.a,new A.bpc(d))},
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
t=$.dQP.H(0,u.gh6().a.a)
t=t==null?null:t.aI(0)
w=4
return C.b(x._.b(t)?t:C.db(t,x.z),$async$p)
case 4:$.dQQ.H(0,u.gh6().a.a)
if($.e1R.H(0,u.gh6().a.a)!=null)A.e0d(null,u.gh6().a.a)
$.e1Q.H(0,u.gh6().a.a)
return C.j(null,v)}})
return C.k($async$p,v)},
asw(){return this},
z9(d,e,f,g){return this.bTA(d,e,f,g)},
bTA(d,e,f,g){var w=0,v=C.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$z9=C.h(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
$.dQQ.H(0,s.gh6().a.a)
p=s.gh6()
o=C.cg()
if(o===D.cH){o=d==null?null:"playIntegrity"
if(o==null)o="playIntegrity"}else o=null
if(C.cg()!==D.bX)n=C.cg()===D.e0
else n=!0
if(n){n=e==null?null:"deviceCheck"
if(n==null)n="deviceCheck"}else n=null
w=6
return C.b(s.b.a4L(p.a.a,o,n,A.eF0(d,e,g),A.eF7(d,e),null),$async$z9)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
p=C.a1(l)
if(p instanceof C.hO){r=p
q=C.ak(l)
A.dGv(r,q)}else throw l
w=5
break
case 2:w=1
break
case 5:return C.j(null,v)
case 1:return C.i(t.at(-1),v)}})
return C.k($async$z9,v)},
xf(d){return this.aYI(!1)},
aYI(d){var w=0,v=C.l(x.x),u,t=2,s=[],r=this,q,p,o,n,m
var $async$xf=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.X3(r.gh6().a.a,!1),$async$xf)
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
if(o instanceof C.hO){q=o
p=C.ak(m)
A.dGv(q,p)}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$xf,v)},
AA(){var w=0,v=C.l(x.N),u,t=2,s=[],r=this,q,p,o,n,m
var $async$AA=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.WW(r.gh6().a.a),$async$AA)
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
if(o instanceof C.hO){q=o
p=C.ak(m)
A.dGv(q,p)}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$AA,v)}}
A.a8s.prototype={
u(d,e){var w=this
if(e==null)return!1
if(!(e instanceof A.a8s)||C.ax(e)!==C.ax(w))return!1
if(w===e)return!0
return A.dyE(w.a,e.a)&&A.dyE(w.b,e.b)},
gG(d){var w=[C.ax(this)]
D.c.v(w,[this.a,this.b])
return A.aYj(w)},
n(d){return"InternalAppCheckTokenResult(token: "+this.a+", expirationTimestamp: "+C.n(this.b)+")"}}
A.VT.prototype={
u(d,e){var w=this
if(e==null)return!1
if(!(e instanceof A.VT)||C.ax(e)!==C.ax(w))return!1
if(w===e)return!0
return A.dyE(w.a,e.a)&&A.dyE(w.b,e.b)},
gG(d){var w=[C.ax(this)]
D.c.v(w,[this.a,this.b])
return A.aYj(w)},
n(d){return"CustomAppCheckToken(token: "+this.a+", expireTimeMillis: "+this.b+")"}}
A.csM.prototype={
hT(d,e,f){if(C.l0(f)){e.iu(0,4)
e.a9O(f)}else if(f instanceof A.a8s){e.iu(0,129)
this.hT(0,e,[f.a,f.b])}else if(f instanceof A.VT){e.iu(0,130)
this.hT(0,e,[f.a,f.b])}else this.ack(0,e,f)},
oy(d,e){var w,v,u
switch(d){case 129:w=this.m1(0,e)
w.toString
x.W.a(w)
v=J.P(w)
u=v.h(w,0)
u.toString
return new A.a8s(C.be(u),C.ew(v.h(w,1)))
case 130:w=this.m1(0,e)
w.toString
x.W.a(w)
v=J.P(w)
u=v.h(w,0)
u.toString
C.be(u)
w=v.h(w,1)
w.toString
return new A.VT(u,C.e8(w))
default:return this.acj(d,e)}}}
A.avz.prototype={
a4L(d,e,f,g,h,i){return this.bTx(d,e,f,g,h,i)},
bTx(d,e,f,g,h,i){var w=0,v=C.l(x.H),u=this,t,s,r
var $async$a4L=C.h(function(j,k){if(j===1)return C.i(k,v)
for(;;)switch(w){case 0:t="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.activate"+u.b
s=A
r=x.A
w=2
return C.b(new C.m_(t,B.xb,null,x.q).f5(0,[d,e,f,g,h,i]),$async$a4L)
case 2:s.dyQ(r.a(k),t,!0)
return C.j(null,v)}})
return C.k($async$a4L,v)},
X3(d,e){return this.aYG(d,!1)},
aYG(d,e){var w=0,v=C.l(x.x),u,t=this,s,r,q,p
var $async$X3=C.h(function(f,g){if(f===1)return C.i(g,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.getToken"+t.b
r=C
q=A
p=x.A
w=3
return C.b(new C.m_(s,B.xb,null,x.q).f5(0,[d,!1]),$async$X3)
case 3:u=r.bh(q.dyQ(p.a(g),s,!0))
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$X3,v)},
aa7(d){return this.c99(d)},
c99(d){var w=0,v=C.l(x.N),u,t=this,s,r,q,p
var $async$aa7=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.registerTokenListener"+t.b
q=A
p=x.A
w=3
return C.b(new C.m_(s,B.xb,null,x.q).f5(0,[d]),$async$aa7)
case 3:r=q.dyQ(p.a(f),s,!1)
r.toString
u=C.be(r)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$aa7,v)},
WW(d){return this.aYe(d)},
aYe(d){var w=0,v=C.l(x.N),u,t=this,s,r,q,p
var $async$WW=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.getLimitedUseAppCheckToken"+t.b
q=A
p=x.A
w=3
return C.b(new C.m_(s,B.xb,null,x.q).f5(0,[d]),$async$WW)
case 3:r=q.dyQ(p.a(f),s,!1)
r.toString
u=C.be(r)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$WW,v)}}
A.bdZ.prototype={}
A.bTY.prototype={}
A.bTZ.prototype={}
A.IM.prototype={
u(d,e){if(e==null)return!1
if(J.b8(e)!==C.ax(this))return!1
return e instanceof A.IM&&e.a==this.a},
gG(d){return C.aP(C.ax(this),C.vh(this.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){var w="<optimized out>#"
if(C.ax(this)===B.f2W)return"["+(w+C.dz(this.a))+"]"
return"[ObjectKey "+(w+C.dz(this.a))+"]"}}
A.au7.prototype={
n(d){return this.a}}
A.XF.prototype={
n(d){return this.a}}
A.brf.prototype={
Ek(d){var w,v,u=this
if(isNaN(d))return u.fy.z
w=d==1/0||d==-1/0
if(w){w=D.l.gu0(d)?u.a:u.b
return w+u.fy.y}w=D.l.gu0(d)?u.a:u.b
v=u.k2
v.a+=w
w=Math.abs(d)
if(u.x)u.bqz(w)
else u.afP(w)
w=D.l.gu0(d)?u.c:u.d
w=v.a+=w
v.a=""
return w.charCodeAt(0)==0?w:w},
bqz(d){var w,v,u,t=this
if(d===0){t.afP(d)
t.aBC(0)
return}w=D.l.eN(Math.log(d)/$.dXV())
v=d/Math.pow(10,w)
u=t.z
if(u>1&&u>t.Q)while(D.m.a4(w,u)!==0){v*=10;--w}else{u=t.Q
if(u<1){++w
v/=10}else{--u
w-=u
v*=Math.pow(10,u)}}t.afP(v)
t.aBC(w)},
aBC(d){var w,v=this,u=v.fy,t=v.k2,s=t.a+=u.w
if(d<0){d=-d
u=t.a=s+u.r}else if(v.w){u=s+u.f
t.a=u}else u=s
s=v.ch
w=D.m.n(d)
if(v.k4===0)t.a=u+D.b.aN(w,s,"0")
else v.bO_(s,w)},
aBq(d){var w
if(D.l.gu0(d)&&!D.l.gu0(Math.abs(d)))throw C.y(C.d1("Internal error: expected positive number, got "+C.n(d),null))
w=D.l.eN(d)
return w},
bL2(d){if(d==1/0||d==-1/0)return $.dNX()
else return D.l.ac(d)},
afP(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0={}
a0.a=null
a0.b=d.at
a0.c=d.ay
w=a1==1/0||a1==-1/0
if(w){a0.a=D.l.a8(a1)
v=0
u=0
t=0}else{w={}
s=d.aBq(a1)
a0.a=s
r=a1-s
w.a=r
if(D.l.a8(r)!==0){a0.a=a1
w.a=0}new A.brj(a0,w,d,a1).$0()
t=C.e8(Math.pow(10,a0.b))
q=t*d.dx
p=D.l.a8(d.bL2(w.a*q))
if(p>=q){a0.a=a0.a+1
p-=q}else if(A.e24(p)>A.e24(D.m.a8(d.aBq(w.a*q))))w.a=p/q
u=D.m.jX(p,t)
v=D.m.a4(p,t)}s=a0.a
if(typeof s=="number"&&s>$.dNX()){o=D.l.fA(Math.log(s)/$.dXV())-$.egm()
n=D.l.ac(Math.pow(10,o))
if(n===0)n=Math.pow(10,o)
m=D.b.aW("0",D.m.a8(o))
s=D.l.a8(s/n)}else m=""
l=u===0?"":D.m.n(u)
k=d.bB2(s)
j=k+(k.length===0?l:D.b.aN(l,d.dy,"0"))+m
i=j.length
if(a0.b>0)h=a0.c>0||v>0
else h=!1
if(i!==0||d.Q>0){j=D.b.aW("0",d.Q-i)+j
i=j.length
for(w=d.k2,g=d.k4,f=0;f<i;++f){e=C.f4(j.charCodeAt(f)+g)
w.a+=e
d.bs5(i,f)}}else if(!h)d.k2.a+=d.fy.e
if(d.r||h)d.k2.a+=d.fy.b
if(h)d.bqA(D.m.n(v+t),a0.c)},
bB2(d){var w
if(d===0)return""
w=J.a3(d)
return D.b.O(w,"-")?D.b.az(w,1):w},
bqA(d,e){var w,v,u,t,s=d.length,r=e+1
for(;;){w=s-1
if(!(d.charCodeAt(w)===$.dYd()&&s>r))break
s=w}for(r=this.k2,v=this.k4,u=1;u<s;++u){t=C.f4(d.charCodeAt(u)+v)
r.a+=t}},
bO_(d,e){var w,v,u,t,s
for(w=e.length,v=d-w,u=this.fy.e,t=this.k2,s=0;s<v;++s)t.a+=u
for(v=this.k4,s=0;s<w;++s){u=C.f4(e.charCodeAt(s)+v)
t.a+=u}},
bs5(d,e){var w,v=this,u=d-e
if(u<=1||v.e<=0)return
w=v.f
if(u===w+1)v.k2.a+=v.fy.c
else if(u>w&&D.m.a4(u-w,v.e)===1)v.k2.a+=v.fy.c},
n(d){return"NumberFormat("+this.fx+", "+C.n(this.fr)+")"}}
A.ayI.prototype={}
A.brg.prototype={
bFX(){var w,v,u,t,s,r,q,p,o,n=this,m=n.f
m.b=n.a2d()
w=n.bG7()
m.d=n.a2d()
v=n.b
if(v.cm()===";"){++v.b
m.a=n.a2d()
for(u=w.length,t=v.a,s=t.length,r=0;r<u;r=q){q=r+1
p=D.b.Z(w,r,Math.min(q,u))
r=v.b
o=r+1
if(D.b.Z(t,r,Math.min(o,s))!==p&&r<s)throw C.y(C.eC("Positive and negative trunks must be the same",w,null))
v.b=o}m.c=n.a2d()}else{m.a=m.a+m.b
m.c=m.d+m.c}if(n.c)if(m.ay==null){v=$.ejV()
u=v.h(0,n.e.toUpperCase())
if(u==null){v=v.h(0,"DEFAULT")
v.toString}else v=u
m.ay=v}v=m.ay
if(v!=null)m.x=m.y=v},
a2d(){var w,v,u,t=new C.es(""),s=this.w=!1,r=this.b,q=r.a,p=q.length
for(;;){if(this.c7f(t)){w=r.b
v=w+1
u=D.b.Z(q,w,Math.min(v,p))
r.b=v
v=u.length!==0
w=v}else w=s
if(!w)break}s=t.a
return s.charCodeAt(0)==0?s:s},
c7f(d){var w,v,u,t=this,s=t.b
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
if(u!==1&&u!==100)throw C.y(B.a1o)
s.e=100
d.a+=t.a.d
break
case"\u2030":s=t.f
u=s.e
if(u!==1&&u!==1000)throw C.y(B.a1o)
s.e=1000
d.a+=t.a.x
break
default:d.a+=w}return!0},
bG7(){var w,v,u,t,s,r=this,q=new C.es(""),p=r.b,o=p.a,n=o.length,m=!0
for(;;){w=p.b
if(!(D.b.Z(o,w,Math.min(w+1,n)).length!==0&&m))break
m=r.c7n(q)}p=r.z
if(p===0&&r.y>0&&r.x>=0){v=r.x
if(v===0)v=1
r.Q=r.y-v
r.y=v-1
p=r.z=1}u=r.x
if(!(u<0&&r.Q>0)){if(u>=0){n=r.y
n=u<n||u>n+p}else n=!1
n=n||r.as===0}else n=!0
if(n)throw C.y(C.eC('Malformed pattern "'+o+'"',null,null))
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
c7n(d){var w,v,u,t,s,r=this,q=null,p=r.b,o=p.cm()
switch(o){case"#":if(r.z>0)++r.Q
else ++r.y
w=r.as
if(w>=0&&r.x<0)r.as=w+1
break
case"0":if(r.Q>0)throw C.y(C.eC('Unexpected "0" in pattern "'+p.a,q,q));++r.z
w=r.as
if(w>=0&&r.x<0)r.as=w+1
break
case",":w=r.as
if(w>0){r.r=!0
r.f.z=w}r.as=0
break
case".":if(r.x>=0)throw C.y(C.eC('Multiple decimal separators in pattern "'+p.n(0)+'"',q,q))
r.x=r.y+r.z+r.Q
break
case"E":d.a+=o
w=r.f
if(w.ax)throw C.y(C.eC('Multiple exponential symbols in pattern "'+p.n(0)+'"',q,q))
w.ax=!0
w.f=0;++p.b
if(p.cm()==="+"){v=p.c8V(0)
d.a+=v
w.at=!0}for(v=p.a,u=v.length;t=p.b,s=t+1,t=D.b.Z(v,t,Math.min(s,u)),t==="0";){p.b=s
d.a+=t;++w.f}if(r.y+r.z<1||w.f<1)throw C.y(C.eC('Malformed exponential pattern "'+p.n(0)+'"',q,q))
return!1
default:return!1}d.a+=o;++p.b
return!0}}
A.bI2.prototype={
c8V(d){var w=this.ln(1);++this.b
return w},
ln(d){var w=this.a,v=this.b
return D.b.Z(w,v,Math.min(v+d,w.length))},
cm(){return this.ln(1)},
n(d){return this.a+" at "+this.b}}
A.y5.prototype={
R(){return"PluralCase."+this.b}}
A.aBP.prototype={
n(d){return"Synchronous validation requires the schema at "+this.a.n(0)+", which is not registered. Add it to the SchemaRegistry, or use the asynchronous Schema.validate to fetch it."},
$ibv:1}
A.oA.prototype={
R(){return"JsonType."+this.b}}
A.bBI.prototype={}
A.bBJ.prototype={}
A.bBK.prototype={
aYK(d){var w,v
for(w=this.b,w=new C.bt(w,C.N(w).i("bt<1,2>")).gS(0);w.t();){v=w.d
v.toString
if($.b0_().$2(v.b,d))return v.a}return null},
bJe(d,e){A.eaH(d,e,new A.bBM(this))},
brJ(d,e){var w
if(!d.gUB()||d.glh().length===0)return e
w=d.glh()
if(D.b.O(w,"/"))return this.bK5(e,w)
else return this.bq_(w,e)},
bK5(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=D.b.az(e,1).split("/")
for(w=k.length,v=x.j,u=x.f,t=x.G,s=d,r=0;r<w;++r){q=k[r]
p=C.kF(q,0,q.length,D.aU,!1)
p=C.a6(p,"~1","/")
o=C.a6(p,"~0","~")
if(t.b(s)){p=J.d3(s)
if(!p.V(s,o))return l
s=p.h(s,o)}else if(u.b(s)&&J.eH(s,o))s=J.w(s,o)
else if(v.b(s)&&C.b7(o,l)!=null){n=C.eX(o,l,l)
p=J.P(s)
if(n<p.gD(s))s=p.h(s,n)
else return l}else return l}if(t.b(s))return s
else if(u.b(s))return t.a(s)
else if(C.hA(s)){w=x.N
v=x.X
if(s)m=C.H(w,v)
else{u=x.z
m=C.a5(["not",C.H(u,u)],w,v)}return m}return l},
bq_(d,e){var w={}
w.a=null
new A.bBL(w,C.au(x.G),d).$2$isRootOfResource(e,!0)
return w.a}}
A.ae7.prototype={
aIo(d){var w,v=d.F0(),u=this.r
if(u.V(0,v)){u.h(0,v)
return null}u=this.d
v=d.F0()
w=u.b.h(0,v)
if(w==null)C.aF(new A.aBP(v))
return u.brJ(d,w)},
ali(d){var w=this
return new A.ae7(w.a,w.b,d,w.d,w.e,w.f,w.r)},
aNl(d){var w=this
return new A.ae7(w.a,w.b,w.c,w.d,d,w.f,w.r)}}
A.hb.prototype={
R(){return"ValidationErrorType."+this.b}}
A.mp.prototype={
cj(d){var w=this.a.kR(d.a)
return A.dOH(this.b.kR(d.b),w)},
aTM(d){var w,v,u,t=C.h7(this.a,x.N),s=C.h7(this.b,x.S)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v){u=d[v]
t.v(0,u.a)
s.v(0,u.b)}return A.dOH(s,t)},
n(d){var w=this.a,v=this.b
return"Annotations(keys: "+w.gD(w)+", items: "+v.gD(v)+")"}}
A.ti.prototype={}
A.Qo.prototype={$ibv:1}
A.a62.prototype={
UW(){var w,v,u,t,s,r,q,p=this,o=p.r&=4294967293
if((o&1)!==0)return!1
if((o&36)===32)return!0
o&=4294967291
p.r=o
t=p.f
s=$.dIk
if(t===s)return!0
p.f=s
p.r=o|1
if(p.z>0&&!p.aTV()){p.r&=4294967294
return!0}r=$.nv
try{p.aUI()
$.nv=p
w=p.a.$0()
o=!0
if(p.x)if((p.r&16)===0){o=p.y
o===$&&C.f()
o=!J.A(o,w)||p.z===0}if(o){p.y=w
p.x=!0
p.r&=4294967279;++p.z}}catch(q){v=C.a1(q)
u=C.ak(q)
p.w=new A.Qo(v,u)
p.r|=16;++p.z}$.nv=r
p.aOT()
p.r&=4294967294
return!0},
XW(d){var w,v,u=this
if(u.tT$==null){u.r|=36
for(w=u.nq$;w!=null;w=w.c){v=w.a
v===$&&C.f()
v.XW(w)}}u.aSO(d)},
Wo(d){var w,v=this
if(v.tT$!=null){v.asN(d)
if(v.tT$==null){v.r&=4294967263
for(d=v.nq$;d!=null;d=d.c){w=d.a
w===$&&C.f()
w.Wo(d)}}}},
ap5(){var w,v=this.r
if((v&2)===0){this.r=v|6
for(w=this.tT$;w!=null;w=w.f){v=w.d
v===$&&C.f()
v.ap5()}}},
gB(d){var w,v,u=this
if((u.r&1)!==0)A.dNu()
w=u.lJ()
u.UW()
if(w!=null)w.r=u.z
if((u.r&16)!==0){v=u.w
v.toString
A.dWF(v)}v=u.y
v===$&&C.f()
return v},
kZ(d,e){return this.abR(e)},
gbK(d){return this.c},
gare(){return this.d},
gaqN(){return this.e},
gaRk(){return this.r},
gx3(d){return this.z}}
A.aI0.prototype={}
A.afK.prototype={}
A.auO.prototype={
alT(){var w,v,u=this,t=u.jW(0)
try{if((u.e&8)!==0)return
v=u.a
if(v==null)return
w=v.$0()
if(x.gY.b(w))u.c=w}finally{t.$0()}},
jW(d){var w,v=this,u=v.e
if((u&1)!==0)A.dNu()
u|=1
v.e=u
v.e=u&4294967287
v.aOS()
v.aUI()
$.x_=$.x_+1
w=$.nv
$.nv=v
return new A.bbO(v,w)},
ap5(){var w=this,v=w.e
if((v&2)===0){w.e=v|2
w.d=$.dEy
$.dEy=w}},
p(){if(((this.e|=8)&1)===0)this.ang()},
$0(){var w
try{this.alT()}catch(w){this.p()
throw w}return this.geg()},
aOS(){var w,v,u=this,t=u.c
u.c=null
if(t!=null){$.x_=$.x_+1
w=$.nv
$.nv=null
try{t.$0()}catch(v){u.e=u.e&4294967294
u.e=u.e|8
u.ang()
throw v}finally{$.nv=w
A.dH5()}}},
ang(){var w,v,u=this
for(w=u.nq$;w!=null;w=w.c){v=w.a
v===$&&C.f()
v.Wo(w)}u.nq$=u.a=null
u.aOS()},
gaRk(){return this.e},
gbK(d){return this.f}}
A.aJT.prototype={}
A.aCV.prototype={}
A.aCW.prototype={}
A.b42.prototype={}
A.axV.prototype={
aTV(){var w,v,u,t
for(w=this.nq$;w!=null;w=w.c){v=w.a
v===$&&C.f()
v=v.gx3(v)
u=w.r
u===$&&C.f()
t=!0
if(v===u)if(w.a.UW()){v=w.a
v=v.gx3(v)!==w.r}else v=t
else v=t
if(v)return!0}return!1},
aUI(){var w,v,u,t
for(w=this.nq$;w!=null;w=t){v=w.a
v===$&&C.f()
u=v.Kx$
if(u!=null)w.w=u
v.Kx$=w
w.r=-1
t=w.c
if(t==null){this.nq$=w
break}}},
aOT(){var w,v,u,t,s=this.nq$
for(w=null;s!=null;s=v){v=s.b
u=s.r
u===$&&C.f()
if(u===-1){u=s.a
u===$&&C.f()
u.Wo(s)
if(v!=null)v.c=s.c
u=s.c
if(u!=null)u.b=v}else w=s
u=s.a
u===$&&C.f()
t=s.w
u.Kx$=t
if(t!=null)s.w=null}this.nq$=w}}
A.bqL.prototype={}
A.qU.prototype={
gB(d){return C.aF(C.eV(null))},
gbK(d){return null},
gare(){return null},
gaqN(){return null},
n(d){return J.a3(this.gB(this))},
aE(){return this.gB(this)},
$0(){return this.gB(this)},
cm(){var w,v=$.nv
$.nv=null
try{w=this.gB(this)
return w}finally{$.nv=v}},
kZ(d,e){return C.aF(C.eV(null))},
XW(d){return C.aF(C.eV(null))},
Wo(d){return C.aF(C.eV(null))},
aSO(d){var w=this.tT$
if(w!==d&&d.e==null){d.f=w
if(w!=null)w.e=d
else A.eeC(new A.bwU(this))
this.tT$=d}},
gx3(d){return C.aF(C.eV(null))},
UW(){return C.aF(C.eV(null))},
lJ(){var w,v,u,t,s=this,r=$.nv
if(r==null)return null
w=s.Kx$
if(w!=null){v=w.d
v===$&&C.f()
v=v!==r}else v=!0
if(v){u=new A.bqL()
u.r=0
u.a=s
v=u.b=r.nq$
u.d=r
u.w=w
if(v!=null)v.c=u
s.Kx$=r.nq$=u
if((r.gaRk()&32)!==0)s.XW(u)
return u}else{v=w.r
v===$&&C.f()
if(v===-1){w.r=0
v=w.c
if(v!=null){v.b=w.b
t=w.b
if(t!=null)t.c=v
v=r.nq$
w.b=v
w.c=null
r.nq$=v.c=w}return w}}return null},
abR(d){return A.e_R(new A.bwV(this,d),null).$0()},
asN(d){var w,v,u,t=this.tT$
if(t!=null){w=d.e
v=d.f
if(w!=null){w.f=v
d.e=null}u=v==null
if(!u){v.e=w
d.f=null}if(d===t){this.tT$=v
if(u)A.eeC(new A.bwW(this))}}}}
A.Ez.prototype={
UW(){return!0},
XW(d){this.aSO(d)},
Wo(d){this.asN(d)},
kZ(d,e){return this.abR(e)},
gB(d){var w,v=this.lJ()
if(v!=null)v.r=this.x
w=this.w
w===$&&C.f()
return w},
m9(d,e){var w=this.w
w===$&&C.f()
w=!J.A(e,w)
if(w){this.c3f(e)
return!0}return!1},
c3f(d){var w,v,u=this
if($.aZ9>100)A.dNu()
A.eQj(u)
u.w=d
u.f=!0;++u.x
$.dIk=$.dIk+1
$.x_=$.x_+1
try{for(w=u.tT$;w!=null;w=w.f){v=w.d
v===$&&C.f()
v.ap5()}}finally{A.dH5()}},
gbK(d){return this.b},
gare(){return this.c},
gaqN(){return this.d},
gx3(d){return this.x}}
A.alf.prototype={}
var z=a.updateTypes(["y5()","C(V<c,Q?>)","m(D,mZ<jJ>,V<c,Q?>,m(mZ<jJ>))","ib(V<c,@>)","a9<~>()","C(j5)","c(jZ)","C(c)","~()","c(c)","C(jZ)","C(V<c,@>,la)","~(pm)","l6(l6)","L<fJ>(L<fJ>,j5)","Q?(c,V<c,@>,la)","Q?(c,V<c,@>,la)(c)","hT?()","C(Q?)","Q?(Q?)","C(mn)","Q?(V<c,@>,la)","J<Dg>(c)","~(mm)","~(c)","C(rB)","V<c,@>(rB)","C(ta<jJ>)","c(XF)","C(oA)","o(Q?)","~(c,a01)","L<Wf>()","V<c,tW>()","~(c,tW)","tW()","Q?(V<c,@>,la)(ib(V<c,@>))","abw()","L<En>()","Q?(V<c,@>,la)(c(Q?,V<c,@>))","lI<Q?>(Q?)","a9<~>([dOy?])","L<nK>(Q?)","nK(@)","C(ib?)","ib?(+pending,value(C,Q?))","c(V<c,@>,la)","~(hT)","~(c,c?,la)","i4<l8,lE>(i4<l8,lE>,dZE)","~(mZ<jJ>?)","m?(D,mZ<jJ>)","Pf(mZ<jJ>)","po()","a9<~>?(V<c,@>,la)","C(jZ,L<mn>)","o(rB,rB)","C(kP)","ib(ib)","cj<c>(J<l8>,J<lE>,V<c,Q?>?)","~(r5)","~(kP)","T9(D)","a0Y(D)","~(@)","a9<c>({instrucaoSistema!c,pedido!c})","~(ta<jJ>)","J<c>(c)","hU(D)","c(kP)","C(nd)","C(uP)","c(uP)","Q(nd)","RC()","0&(Q,dv)","V<c,Q?>(xs)","I_()","a9<~>(I_)","a2M()","P6()","jZ(Hx)","C(jZ,jZ)","oA(@)","c(oA)","C(hb)","V<c,Q?>(mn)","o(+(o,pm),+(o,pm))","c(Q?)","C(c,C3<Ez<Q?>>)","C(+(c,kW),C3<qU<Q?>>)","a12(lE)","a9<Q?>(On)","C(i4<l8,lE>)","C(uD)","+(o,C)(mZ<jJ>)","~(Q?)","C(c[C,C])","a9<yX>()","a9<c>(ld,c)","P9(Q?)","Vs(Q?)","WG(Q?)","Ov?(Q?)","a_K(Q?)","nd(Q?)","Ni(Q?)","Q7(Q?)","C(c?)","c(c?)","o(fJ,fJ)","c(i4<l8,lE>)","a9<+logado,premium(C,C?)>()","WC(Q)"])
A.bW0.prototype={
$2(d,e){d=d+e&536870911
d=d+((d&524287)<<10)&536870911
return d^d>>>6},
$S:58}
A.bW1.prototype={
$1(d){d=d+((d&67108863)<<3)&536870911
d^=d>>>11
return d+((d&16383)<<15)&536870911},
$S:56}
A.bW2.prototype={
$1(d){var w,v,u,t,s,r,q
for(w=this.a,v=this.b,u=v.c-1,v=v.b;t=w.a,t<d;){t=w.c
if(t<0){w.c=t-1
s=0
r=16}else{s=v[t]
r=t===u?D.m.gDt(s):16;--w.c}w.b=D.m.oK(w.b,r)+s
w.a+=r}v=w.b
t-=d
q=D.m.XQ(v,t)
w.b=v-D.m.oK(q,t)
w.a=t
return q},
$S:56}
A.bW3.prototype={
$0(){var w,v,u,t,s
for(w=this.a,v=w.$flags|0,u=1,t=0;t<8;++t){if(u===0)break
s=w[t]+u
v&2&&C.bL(w)
w[t]=s&255
u=s>>>8}},
$S:0}
A.bcP.prototype={
$1(d){return this.a.$2(d,this.b)},
$S:1119}
A.cxk.prototype={
$0(){return this.a.bIE(this.b)},
$S:250}
A.cxj.prototype={
$0(){return this.a.bID(this.c,this.b)},
$S:276}
A.cxl.prototype={
$0(){return this.b.bxd(this.a.a)},
$S:276}
A.bsL.prototype={
$0(){var w,v=this.c,u=this.a,t=u.a
if(t==null){w=A.e36(this.b.gtB(),!1)
u.a=w
v=w}else v=t
return v},
$S:z+37}
A.bsK.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=C.a([],x.fF),a8=x.N,a9=C.au(a8),b0=C.au(a8)
a8=a6.a
i=a8.cbi(a6.c)
w=i
try{for(h=w,g=h.length,f=a6.d,e=0;e<h.length;h.length===g||(0,C.I)(h),++e){v=h[e]
u=v
t=null
s=!1
r=null
q=!1
if(u instanceof A.FF){J.bf(a7,v)
continue}p=null
o=null
d=!1
if(u instanceof A.Ja){if(s)a0=t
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
d=a3}d=C.hA(d)
if(d){if(q)a4=r
else{q=!0
a3=u.b
r=a3
a4=a3}o=a4}}}if(d){n=a8.bWs(p)
m=f.$0().cW(n)
J.e9(a9,m)
if(!o)J.e9(b0,m)
J.bf(a7,new A.a4_(n))}}}catch(a5){l=C.a1(a5)
a8=l
if(a8 instanceof A.hT)$.dY0().m(0,a8,C.fH(a7,x.dR))
throw a5}k=a9.d1(b0)
try{if(J.cf(k))a6.d.$0().aOO(k)}catch(a5){j=C.a1(a5)
a8=j
h=x.bm
h=C.G(new C.e2(a7,h),h.i("J.E"))
if(a8 instanceof A.hT)$.dY0().m(0,a8,C.fH(h,x.dR))
throw a5}if(b0.a!==0)a6.d.$0().aTH(b0)
return a7},
$S:z+38}
A.b6d.prototype={
$2(d,e){return e.ar(0,d)},
$S:z+49}
A.b0a.prototype={
$2(d,e){return J.CL(e,new A.b0b(d))},
$S:z+55}
A.b0b.prototype={
$1(d){return A.GI(this.a.c,d.a)},
$S:z+20}
A.b0c.prototype={
$1(d){return this.b.$2(d,this.a.a)},
$S:z+10}
A.dE4.prototype={
$1(d){return d.length!==0},
$S:1}
A.dM1.prototype={
$1(d){return d.c},
$S:z+6}
A.dxG.prototype={
$1(d){return A.aqp(C.a([d.a],x.Q))},
$S:z+81}
A.dxF.prototype={
$2(d,e){return A.GI(d.c,e.c)},
$S:z+82}
A.dxE.prototype={
$1(d){return this.a.$2(this.b,d)},
$S:z+10}
A.dG1.prototype={
$1(d){return A.GI(d.c,this.a.c)},
$S:z+10}
A.dG2.prototype={
$1(d){return d.gXn()},
$S:z+6}
A.bAm.prototype={
$0(){var w,v,u,t,s
for(w=this.b,v=this.a,u=this.c,t=0;t<w.length;++t){s=v.bcZ(w,t)
if(s!=null)u.E(0,s)}},
$S:11}
A.bAn.prototype={
$0(){var w=this.a,v=this.b,u=A.e5I(!0,!1,v),t=w.a,s=C.N(t).i("bs<1>"),r=s.i("J.E")
w=w.gbJ6()
A.ebf(C.cl(new C.bs(t,s),r),w,u,"root")
return A.ebG(C.cl(new C.bs(t,s),r),w,!1,null,v)},
$S:513}
A.bAo.prototype={
$1(d){return!this.a.w.k(0,d)},
$S:1}
A.bA0.prototype={
$0(){var w=this
return A.dTk(new A.bA1(w.a,w.b,w.c,w.d))},
$S:0}
A.bA1.prototype={
$0(){var w,v=this,u=v.a.e
u===$&&C.f()
w=v.b
u.bVX(w,v.c&&v.d==null)
A.ebg(w.aE())},
$S:0}
A.bAh.prototype={
$0(){return this.a.w.H(0,this.b)},
$S:0}
A.bAi.prototype={
$0(){return this.a.w.E(0,this.b)},
$S:0}
A.bAj.prototype={
$0(){return this.a.x.H(0,this.b)},
$S:0}
A.bAk.prototype={
$0(){return this.a.x.E(0,this.b)},
$S:0}
A.bAc.prototype={
$0(){return this.a.z.H(0,this.b)},
$S:0}
A.bAd.prototype={
$0(){var w,v,u,t,s
for(w=this.a,v=w.length,u=this.b,t=J.cV(u),s=0;s<w.length;w.length===v||(0,C.I)(w),++s)t.H(u,w[s])},
$S:0}
A.bAe.prototype={
$0(){return this.a.y.H(0,this.b)},
$S:0}
A.bAf.prototype={
$0(){return this.a.kN(this.b)},
$S:0}
A.bAa.prototype={
$0(){var w=this.c
this.a.y.m(0,this.b,w)
return w},
$S:0}
A.bAb.prototype={
$0(){var w=this.c
this.a.z.m(0,this.b,w)
return w},
$S:0}
A.bAg.prototype={
$0(){var w=this.a.e
w===$&&C.f()
return w.aUP(this.b,B.ayf)},
$S:0}
A.bAl.prototype={
$0(){return this.b.a6p(this.a.a)},
$S:0}
A.bA6.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="Pattern matching error",e=g.a.e
e===$&&C.f()
e=e.a.a.h(0,g.b)
w=e==null?null:e.Q
if(w==null)return
v=C.a([],x.is)
for(e=g.c,u=C.a0(e).i("ee<1>"),e=new C.ee(e,u),e=new C.bi(e,e.gD(0),u.i("bi<at.E>")),t=g.d,s=w.a,u=u.i("at.E"),r=x.N,q=x.z;e.t();){p=e.d
if(p==null)p=u.a(p)
o=p.b
n=p.a
m=s.h(0,n)
if(o==null)w.aaf(n)
else if(m!=null&&m.b===o.b&&m.c==o.c){if(m===o&&m.e===p.c)continue
m.sc52(0,p.e)
m.e=C.bQ(p.d,r,q)
m.f.lQ(m)}else{w.aaf(n)
v.push(new C.Y(t.h(0,n),A.e_3(n,o.b,p.d,o.c,p.e)))}}e=C.a([],x.c7)
for(u=v.length,l=0;l<v.length;v.length===u||(0,C.I)(v),++l){t=v[l]
k=t.a
j=null
i=t.b
j=i
if(k!=null)e.push(new C.Y(k,j))}D.c.b9(e,new A.bA5())
w.c33(e)
for(e=v.length,l=0;l<v.length;v.length===e||(0,C.I)(v),++l){u=v[l]
j=null
h=u.b
j=h
if(u.a==null)w.aNC(j)}w.caf(g.e)},
$S:0}
A.bA5.prototype={
$2(d,e){return D.m.ab(d.a,e.a)},
$S:z+87}
A.bA7.prototype={
$0(){var w=this.a.e
w===$&&C.f()
w=w.a.a.h(0,this.b)
return w==null?null:w.z.AQ(0,"/",this.c)},
$S:0}
A.bA8.prototype={
$0(){var w,v,u,t,s,r=this,q=r.b.e
q===$&&C.f()
q=q.a.a.h(0,r.c)
w=q==null?null:q.z
if(w==null)return
q=r.d
v=C.G(q,x.N)
u=r.e
v.push(u)
t=A.eaB(v)
s=w.fR(0,A.eaB(q))
if(x.j.b(s)){q=r.a
if(q.b)w.AQ(0,t,q.a)
else{q=J.P(s)
v=r.f
if(q.gD(s)>v){w.AQ(0,t,null)
q.sD(s,v)}}}else if(x.G.b(s)){q=r.a
w.AQ(0,t,q.a)
if(q.b&&q.a==null)J.bo(s,u,null)
q=q.c
if(q!=null)A.eGt(s,u,q)}},
$S:0}
A.bA9.prototype={
$0(){var w=this.c
this.b.alv(w)
this.a.as.H(0,w)},
$S:0}
A.bA2.prototype={
$1(d){return d.a===this.a},
$S:z+93}
A.bA3.prototype={
$1(d){return d.a},
$S:z+111}
A.bA_.prototype={
$1(d){return A.dCd(d)===this.a},
$S:z+20}
A.bA4.prototype={
$1(d){return"'"+d+"'"},
$S:7}
A.dCm.prototype={
$1(d){var w=C.a6(d,"~","~0")
return C.a6(w,"/","~1")},
$S:7}
A.dyD.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.dGa.prototype={
$1(d){return d instanceof A.ib?d.aE():J.a3(d)},
$S:1123}
A.dHD.prototype={
$1(d){return x.f.b(d)},
$S:19}
A.dHE.prototype={
$0(){var w=this.a
return new C.aa(w,new A.dHC(),C.a0(w).i("aa<1,c>")).hN(0)},
$S:41}
A.dHC.prototype={
$1(d){return A.x1(x.a.b(d)?d.gB(d):d)},
$S:101}
A.dEv.prototype={
$1(d){return new A.dEw(this.a,d)},
$S:z+36}
A.dEw.prototype={
$2(d,e){return this.a.$1(this.b.$1(d))},
$S:z+21}
A.dEt.prototype={
$1(d){return new A.dEu(d)},
$S:z+39}
A.dEu.prototype={
$2(d,e){return this.a.$2(J.w(d,"value"),d)},
$S:z+46}
A.dEj.prototype={
$1(d){var w,v=J.w(d,"value"),u=!0
if(v!=null){w=J.fF(v)
if(!w.u(v,"")){v=x.j.b(v)&&w.gad(v)
u=v}}return u?new A.ib(!1,"This field is required.",null,null):B.wF},
$S:z+3}
A.dEk.prototype={
$1(d){var w=J.P(d)
return A.eTF(w.h(d,"value"),w.h(d,"pattern"))},
$S:z+3}
A.dEl.prototype={
$1(d){var w=J.P(d)
return A.eTC(w.h(d,"value"),w.h(d,"min"),w.h(d,"max"))},
$S:z+3}
A.dEm.prototype={
$1(d){var w=J.P(d)
return A.eTD(w.h(d,"value"),w.h(d,"min"),w.h(d,"max"))},
$S:z+3}
A.dEn.prototype={
$1(d){var w,v=J.w(d,"value")
if(typeof v=="string"){w=$.eie()
v=w.b.test(v)}else v=!1
return v?B.wF:B.f40},
$S:z+3}
A.dEo.prototype={
$2(d,e){return A.eMr(J.w(d,"value"),e)},
$S:z+21}
A.dEp.prototype={
$2(d,e){return A.ePd(J.w(d,"url"),this.a)},
$S:z+54}
A.dEq.prototype={
$2(d,e){return J.CL(A.e9w("and",J.w(d,"values")),this.a)},
$S:z+11}
A.dEr.prototype={
$2(d,e){return J.je(A.e9w("or",J.w(d,"values")),this.a)},
$S:z+11}
A.dEs.prototype={
$2(d,e){return!this.a.$1(J.w(d,"value"))},
$S:z+11}
A.dM2.prototype={
$1(d){return"en_US"},
$S:7}
A.dyU.prototype={
$1(d){var w=this.a.b[d]
if(w==null)w=null
else{w=w
w.toString
w=C.eX(w,null,null)}return w},
$S:1124}
A.dCl.prototype={
$2(d,e){return D.b.aN(D.m.n(d),e,"0")},
$1(d){return this.$2(d,2)},
$S:1125}
A.dHB.prototype={
$1(d){return D.b.aN(D.m.n(d),2,"0")},
$S:32}
A.dHA.prototype={
$1(d){var w,v=this,u=d.h(0,0)
A:{if("yyyy"===u){w=""+C.cH(v.a)
break A}if("yy"===u){w=v.b.$1(D.m.a4(C.cH(v.a),100))
break A}if("MMMM"===u){w=v.c.r[C.cA(v.a)-1]
break A}if("MMM"===u){w=v.c.x[C.cA(v.a)-1]
break A}if("MM"===u){w=v.b.$1(C.cA(v.a))
break A}if("M"===u){w=""+C.cA(v.a)
break A}if("EEEE"===u){w=v.c.z[v.d]
break A}if("E"===u){w=v.c.as[v.d]
break A}if("dd"===u){w=v.b.$1(C.d9(v.a))
break A}if("d"===u){w=""+C.d9(v.a)
break A}if("HH"===u){w=v.b.$1(C.j4(v.a))
break A}if("H"===u){w=""+C.j4(v.a)
break A}if("hh"===u){w=v.b.$1(v.e)
break A}if("h"===u){w=""+v.e
break A}if("mm"===u){w=v.b.$1(C.kx(v.a))
break A}if("ss"===u){w=v.b.$1(C.Bd(v.a))
break A}if("a"===u){w=C.j4(v.a)<12?"AM":"PM"
break A}w=u==null?"":u
break A}return w},
$S:14}
A.dEi.prototype={
$1(d){return d},
$S:z+58}
A.dEg.prototype={
$2(d,e){var w="grouping",v=J.P(e),u=v.h(e,"decimals"),t=A.aFg(v.h(e,w))
v=t==null?v.h(e,w):t
return A.eMq(d,u,v,this.a)},
$S:249}
A.dEe.prototype={
$2(d,e){var w="grouping",v=J.P(e),u=v.h(e,"currency"),t=v.h(e,"decimals"),s=A.aFg(v.h(e,w))
v=s==null?v.h(e,w):s
return A.eMo(d,u,t,v,this.a)},
$S:249}
A.dEf.prototype={
$2(d,e){return A.eMp(d,this.a,J.w(e,"format"))},
$S:249}
A.dEh.prototype={
$2(d,e){var w,v,u,t="zero",s="other",r=A.MD(d)
if(r===0&&J.eH(e,t))w=t
else if(r===1&&J.eH(e,"one"))w="one"
else if(r===2&&J.eH(e,"two"))w="two"
else w=isNaN(r)||r==1/0||r==-1/0?s:A.equ(r,"few",this.a,"many","one",s,"two",!1,t)
v=J.P(e)
u=v.h(e,w)
return A.x1(u==null?v.h(e,s):u)},
$S:249}
A.b6l.prototype={
$1(d){return typeof d!="string"},
$S:34}
A.b6m.prototype={
$2(d,e){return this.a.k(0,d)},
$S:1127}
A.b6o.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l=this
if(!x.f.b(d))return
w=J.P(d)
v=w.h(d,"$ref")
if(v==null)v=w.h(d,"commonTypesRef")
if(typeof v=="string"){if(D.b.cK(v,"/ComponentCommon"))return
if(D.b.cK(v,"/Checkable")){l.a.a=!0
return}if(D.b.O(v,"#/")&&l.b.E(0,v))l.$1(A.dZI(l.c,v))
return}u=w.h(d,"properties")
if(x.F.b(u)){t=J.d3(u)
s=t.V(u,"id")
for(t=t.gbV(u),t=t.gS(t),r=l.d,q=l.a;t.t();){p=t.gC(t)
o=p.a
if(typeof o!="string"||o==="id"||o==="component")continue
if(A.emp(o,p.b,s)){if(o==="checks"||o==="@checks")q.a=!0
continue}r.E(0,o)}}for(t=x.W,n=0;n<3;++n){m=w.h(d,B.PD[n])
if(t.b(m))J.ka(m,l)}},
$S:20}
A.b6q.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(n.$2(v.gC(v),e))
return w}w=x.f
if(!w.b(d))return d
v=J.P(d)
u=v.h(d,"$ref")
if(typeof u=="string"&&D.b.O(u,"#/")){t=D.b.O(u,"#/$defs/")
if(t){s=D.c.gN(D.b.az(u,8).split("/"))
s=C.a6(s,"~1","/")
r=C.a6(s,"~0","~")}else r=""
q=!1
if(t)if(!n.a.k(0,r)){s=n.b.k(0,r)||B.Hu.k(0,r)
q=s}if(!q){if(e.k(0,u))return d
p=A.a3k(n.c,D.b.az(u,1))
if(!w.b(p)){if(t)return d
throw C.y(A.kI("Unresolvable schema reference: '"+u+"'",m,m,"CATALOG_ERROR",m,m))}t=x.N
s=C.cl(e,t)
s.E(0,u)
o=n.$2(p,s)
if(!w.b(o))return d
w=x.X
w=C.c9(J.cY(o,t,w),t,w)
for(v=v.gbV(d),v=v.gS(v);v.t();){t=v.gC(v)
s=t.a
if(!J.A(s,"$ref")){s.toString
w.m(0,C.be(s),n.$2(t.b,e))}}v=$.zA()
C.h5(o)
t=v.a
s=t.get(o)
if(!(s==null?!1:s)){C.h5(d)
t=t.get(d)
if(t==null)t=!1}else t=!0
if(t)v.m(0,w,!0)
return w}}w=C.H(x.N,x.X)
for(v=v.gbV(d),v=v.gS(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.m(0,C.be(s),n.$2(t.b,e))}v=$.zA()
C.h5(d)
t=v.a.get(d)
if(t==null?!1:t)v.m(0,w,!0)
return w},
$S:1128}
A.b6i.prototype={
$1(d){return typeof d!="string"},
$S:34}
A.b6j.prototype={
$1(d){var w,v,u,t,s,r
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(this.$1(v.gC(v)))
return w}if(!x.f.b(d))return d
w=C.H(x.N,x.X)
for(v=J.dj(d),v=v.gS(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.m(0,C.be(t),this.$1(u.b))}s=w.h(0,"$ref")
if(typeof s=="string"&&D.b.O(s,"#/$defs/")){r="common_types.json"+s
w.m(0,"$ref",r)
w.m(0,"commonTypesRef",r)}return w},
$S:138}
A.b6t.prototype={
$1(d){return C.fX(d,C.S("~([01])",!0,!1,!1,!1),new A.b6s(),null)},
$S:7}
A.b6s.prototype={
$1(d){return d.h(0,1)==="1"?"/":"~"},
$S:14}
A.b6r.prototype={
$1(d){var w,v,u,t
if(x.j.b(d))J.ka(d,this)
else if(x.f.b(d)){w=J.P(d)
v=w.h(d,"$ref")
if(typeof v=="string"&&!D.b.O(v,"#")){u=D.b.cb(v,"#/$defs/")
if(u>0){t=D.b.az(v,u)
w.m(d,"$ref",t)
if(t==="#/$defs/anyFunction")this.a.a=!0}}J.ka(w.gev(d),this)}},
$S:20}
A.b6u.prototype={
$2(d,e){return!B.zJ.k(0,d)},
$S:514}
A.b6v.prototype={
$2(d,e){var w
if(B.zJ.k(0,d)){w=this.a
w=w!=null&&A.at1(e,w.h(0,d))}else w=!0
return w},
$S:514}
A.b6k.prototype={
$3(d,e,f){var w,v,u=[]
for(w=J.aj(d);w.t();)u.push(w.gC(w).b)
for(w=J.aj(e);w.t();){v=w.gC(w).c
u.push(v)}u.push(null)
return this.a.bJ5(u)},
$S:z+59}
A.b6n.prototype={
$1(d){var w,v,u,t,s,r=this
if(!x.f.b(d))return!1
w=J.P(d)
v=w.h(d,"required")
if(x.j.b(v)&&J.cf(v))return!0
u=w.h(d,"allOf")
if(x.W.b(u))if(J.je(u,r))return!0
t=w.h(d,"$ref")
if(typeof t=="string"){w=D.b.O(t,"#/$defs/")&&r.a.E(0,t)
s=t}else{s=null
w=!1}if(w)if(r.$1(A.a3k(r.b,"/"+J.a3X(s,8))))return!0
return!1},
$S:19}
A.bga.prototype={
$1(d){return typeof d!="string"},
$S:34}
A.b7s.prototype={
$1(d){return this.a.V(0,d)||this.b.$1(d)},
$S:1}
A.b7q.prototype={
$2(d,e){var w=this.a.d,v=w.h(0,d)
if(v==null)v=0
w=w.h(0,e)
return D.m.ab(v,w==null?0:w)},
$S:64}
A.b7r.prototype={
$2(d,e){var w=this.a.d,v=w.h(0,d)
if(v==null)v=0
w=w.h(0,e)
return D.m.ab(v,w==null?0:w)},
$S:64}
A.bJO.prototype={
$1(d){return this.a.d++},
$S:z+12}
A.bJP.prototype={
$1(d){var w,v=this.a.h(0,d),u=v.a,t=null,s=v.b
t=s
w=u
return A.aqr(t,this.b.h(0,w))},
$S:z+22}
A.b9j.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.b9l.prototype={
$1(d){return d.length!==0},
$S:1}
A.b9m.prototype={
$1(d){var w=C.a6(d,"~1","/")
return C.a6(w,"~0","~")},
$S:7}
A.b9i.prototype={
$1(d){var w=C.a6(d,"~","~0")
return C.a6(w,"/","~1")},
$S:7}
A.b9p.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.b
if(i.length===0){w=k.c
if(w==null)w=C.H(x.N,x.X)
k.a.a=w}else{v=k.a.a
for(w=x.W,u=x.G,t=x.N,s=x.X,r=0;r<i.length-1;){q=i[r];++r
p=i[r]
o=$.a3L().b
n=(o.test(p)?C.b7(p,j):j)!=null
if(u.b(v)){o=J.d3(v)
if(!o.V(v,q)||o.h(v,q)==null)o.m(v,q,n?[]:C.H(t,s))
v=o.h(v,q)}else{v.toString
w.a(v)
o=o.test(q)?C.b7(q,j):j
o.toString
for(m=J.P(v);m.gD(v)<=o;)m.E(v,j)
if(m.h(v,o)==null)m.m(v,o,n?[]:C.H(t,s))
v=m.h(v,o)}}l=D.c.gal(i)
if(u.b(v)){w=k.c
u=J.cV(v)
if(w==null)u.H(v,l)
else u.m(v,l,w)}else{v.toString
w.a(v)
w=$.a3L()
w=w.b.test(l)?C.b7(l,j):j
w.toString
u=k.c
if(u!=null){for(t=J.P(v);t.gD(v)<=w;)t.E(v,j)
t.m(v,w,u)}else{u=J.P(v)
if(w<u.gD(v))u.m(v,w,j)}}}k.a.bCD(i)},
$S:11}
A.b9q.prototype={
$0(){var w=this.a.a,v=w.lJ()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.f()
return this.b.i("0?").a(w)},
$S(){return this.b.i("0?()")}}
A.b9n.prototype={
$2(d,e){return e.a.deref()==null},
$S:z+89}
A.b9o.prototype={
$2(d,e){return e.a.deref()==null},
$S:z+90}
A.dBl.prototype={
$1(d){return typeof d!="string"},
$S:34}
A.dyg.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.dz9.prototype={
$1(d){return typeof d=="string"},
$S:34}
A.bJQ.prototype={
$1(d){var w,v=null,u=this.a
if(u.CW){u=C.zg(A.pb("Surface '"+u.a+"' has been disposed.",B.rP,v,v,v,v,v),v)
w=new C.aT($.b9,x.ny)
w.n2(u)
u=w}else u=this.b.$1(d)
return u},
$S:z+92}
A.bJR.prototype={
$0(){return this.a.ay.lQ(this.b)},
$S:0}
A.bJS.prototype={
$0(){return this.a.ch.lQ(this.b)},
$S:0}
A.bJT.prototype={
$0(){var w=this.a
w.ay.p()
w.ch.p()},
$S:0}
A.dyI.prototype={
$1(d){return typeof d=="string"},
$S:34}
A.bd5.prototype={
$1(d){return d!=null&&!J.A(d,"")},
$S:19}
A.b0k.prototype={
$1(d){return d.ab0(this.a)},
$S:z+13}
A.b0d.prototype={
$1(d){return d.ab0(this.a)},
$S:z+13}
A.b0g.prototype={
$1(d){return d.ab0(this.a)},
$S:z+13}
A.b0e.prototype={
$1(d){return"'"+d.c+"'"},
$S:z+6}
A.byq.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this
if(!x.f.b(d)||!o.b.E(0,d))return
w=x.G.b(d)?d:J.cY(d,x.N,x.X)
o.c.push(w)
v=J.P(w)
u=v.h(w,"$ref")
if(typeof u=="string")if(u==="#"||D.b.O(u,"#/")){t=o.a
s=A.dyZ(t.a,u)
if(s==null)s=A.dyZ(t.b,u)
o.$1(s==null?A.dyZ(t.c,u):s)}else{r=A.eDI(u)
if(typeof r=="string")o.$1(A.dyZ(o.a.c,r))}for(t=x.j,q=0;q<3;++q){p=v.h(w,B.PD[q])
if(t.b(p))for(s=J.aj(p);s.t();)o.$1(s.gC(s))}},
$S:20}
A.dBk.prototype={
$2(d,e){var w=d.a,v=e.a
return w!==v?D.m.ab(w,v):D.m.ab(d.b,e.b)},
$S:z+110}
A.dHy.prototype={
$2(d,e){return A.dCu(d,A.aZW(e))},
$S:z+14}
A.dG3.prototype={
$2(d,e){return A.dCu(d,A.aqq(e))},
$S:z+14}
A.dG4.prototype={
$2(d,e){return A.dCu(d,A.aqq(e))},
$S:z+14}
A.dzW.prototype={
$0(){var w=this.a,v=A.dCv(w.a)
if(w.b==null&&v instanceof A.vn&&A.eD8(v.a))return!0
return A.dzV(w.a)},
$S:44}
A.bTg.prototype={
$1(d){return d.c},
$S:z+6}
A.boV.prototype={
$0(){var w=this
return A.eso(w.b,null,A.e5I(!1,w.d,null),w.c,w.a.$ti.c,x.h)},
$S(){return this.a.$ti.i("XV<1,j1>()")}}
A.boS.prototype={
$1(d){return d.a},
$S(){return this.a.$ti.i("c(i4<1,j1>)")}}
A.boU.prototype={
$0(){var w,v,u,t,s,r,q=this.a,p=q.bR3(this.b),o=C.a([],x.oc)
for(w=0;w<p.length;++w)o.push(q.bLb(p[w],w))
for(v=o.length,u=this.c,t=0;t<o.length;o.length===v||(0,C.I)(o),++t)for(s=q.bd0(o[t],u).length,r=0;r<s;++r);},
$S:11}
A.boT.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=C.a([],x.l2),e=null
try{e=A.e1O(g.b)}catch(n){m=C.a1(n)
if(m instanceof A.hT){w=m
J.bf(f,g.a.Pc(w,g.b))
return f}else throw n}for(v=0,m=g.a,l=g.c;v<J.aq(e);++v){u=J.w(e,v)
t=null
try{s=m.aji(u)
t=s.a
for(k=m.avV(s,l),j=k.length,i=0;i<j;++i)r=k[i]}catch(n){k=C.a1(n)
if(k instanceof A.hT){q=k
h=t
p=h==null?u:h
o=A.e1M(q,p,v)
J.bf(f,m.Pc(o,p))}else throw n}}return f},
$S:z+32}
A.boI.prototype={
$1(d){var w=d.f.ab(0,B.bR)
return w>=0},
$S(){return this.a.$ti.i("C(i4<1,j1>)")}}
A.boG.prototype={
$1(d){},
$S:33}
A.boO.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.boR.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.boz.prototype={
$2(d,e){var w=null,v=this.a,u=v.gtB(),t=u.eB(u,new A.boB(v,d),new A.boC(v,e,d)),s=this.b.a.c
if(!A.GI(t.f.c,s))throw C.y(A.cG(e+" names catalog '"+d+"', whose protocol version is not the message's '"+s+"'.",w,"VALIDATION_FAILED",B.aE,w,w,w))
return t},
$S(){return this.a.$ti.i("i4<1,j1>(c,c)")}}
A.boB.prototype={
$1(d){return d.a===this.b},
$S(){return this.a.$ti.i("C(i4<1,j1>)")}}
A.boC.prototype={
$0(){var w=null,v=this.a,u=v.gtB()
return C.aF(A.cG(this.b+" names catalog '"+this.c+"', which this processor does not hold. Held: "+u.dJ(u,new A.boA(v),x.N).a3(0,", ")+".",w,"VALIDATION_FAILED",B.aE,w,w,w))},
$S:185}
A.boA.prototype={
$1(d){return d.a},
$S(){return this.a.$ti.i("c(i4<1,j1>)")}}
A.boK.prototype={
$0(){return A.dVt(this.a)},
$S:z+33}
A.boL.prototype={
$2(d,e){return this.a.bm(0,d,new A.boJ(e))},
$S:z+34}
A.boJ.prototype={
$0(){return this.a},
$S:z+35}
A.boF.prototype={
$2(d,e){return this.a.bm(0,d,new A.boE(e))},
$S:1130}
A.boE.prototype={
$0(){return this.a},
$S:1131}
A.boP.prototype={
$0(){return A.eM0(this.a)},
$S:1132}
A.bow.prototype={
$1(d){return J.cf(this.a.ajl(this.b.re(d)))},
$S:1}
A.box.prototype={
$1(d){var w=this.a.h(0,d)
if(w==null){w=this.b.a.h(0,d)
w=w==null?null:w.b}return w},
$S:163}
A.boy.prototype={
$1(d){return J.A(J.w(d,"id"),this.a.a)},
$S:96}
A.bov.prototype={
$0(){return this.a.bcW(this.b,this.c)},
$S:0}
A.bou.prototype={
$0(){var w,v,u,t=this.a,s=this.b,r=this.c
A.Ug(r)
w=A.aZI(r)
v=!D.kl.jn(t.e,s)
r=t.d
r===$&&C.f()
u=!D.kl.jn(r.cm(),w)
if(v)t.e=C.bQ(s,x.N,x.z)
if(u)r.m9(0,w)
if(v)t.f.lQ(t)
if(u)t.r.lQ(w)},
$S:11}
A.boM.prototype={
$1(d){return typeof d!="string"},
$S:34}
A.boN.prototype={
$2(d,e){return this.b.LF(d,e)},
$S(){return this.a.$ti.i("i4<1,j1>(c?,c)")}}
A.boQ.prototype={
$2(d,e){var w=this
return w.a.aN0(d,w.e,w.y,w.x,w.w,w.z,w.b,w.c,e,w.d,w.Q,w.f,w.r)},
$S:279}
A.boD.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.a,q=t.b,p=t.c,o=r.bCk(d.y.h(0,q),q,p,t.d)
if(o!=null){w=p?"agent":"renderer"
v=t.e+" is a call the "+w+" can't make: "+o
r=t.f
throw C.y(A.cG(v,s,"VALIDATION_FAILED",C.a([A.MK("invalid_function_call",v,r,s)],x.w),s,r,s))}u=r.Wy(d,t.r)
if(t.w)u.aWz(t.x)
if(!A.ecT(t.y,t.z.a,t.Q))u.cbE(q,t.as,t.at,t.f)},
$S(){return this.a.$ti.i("~(i4<1,j1>)")}}
A.b7n.prototype={
$1(d){var w=this.a
return w.pw(A.e_2(w,d))},
$S:z+23}
A.b9d.prototype={
$1(d){return d.length!==0},
$S:1}
A.b9e.prototype={
$0(){return""},
$S:41}
A.b8J.prototype={
$1(d){return this.a.qc(d,this.b+1)},
$S:34}
A.b8K.prototype={
$1(d){return typeof d=="string"&&D.b.O(d,"@")},
$S:34}
A.b8L.prototype={
$1(d){return this.a.qc(d,this.b+1)},
$S:34}
A.b95.prototype={
$0(){this.b.aiW(this.a.a)
return this.c?B.fn:null},
$S:517}
A.b96.prototype={
$0(){var w,v,u,t,s=C.H(x.N,x.X)
for(w=this.a,w=new C.bt(w,C.N(w).i("bt<1,2>")).gS(0);w.t();){v=w.d
u=v.a
t=v.b
s.m(0,u,t.gB(t))}return s},
$S:250}
A.b97.prototype={
$0(){var w,v,u,t,s=C.H(x.N,x.X)
for(w=this.a,w=new C.bt(w,C.N(w).i("bt<1,2>")).gS(0);w.t();){v=w.d
u=v.a
t=v.b
s.m(0,u,t.gB(t))}return s},
$S:250}
A.b98.prototype={
$0(){var w,v,u,t,s=[]
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){t=w[u]
s.push(t.gB(t))}return s},
$S:276}
A.b94.prototype={
$0(){var w=this.a,v=w.a
if(v!=null)v.e=!0
w.b=w.a=null},
$S:0}
A.b93.prototype={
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
if(u&&v.ab(0,B.bR)>=0&&A.zd(w,B.fn)){p.e.$0()
return p.f?B.fn:null}if(A.zd(w,B.o7)){p.e.$0()
return p.r?B.o7:null}s=p.a
if(s.a!=null&&A.dPt(s.b,w)){o=s.a
o.toString
return A.e_j(o,p.f,p.r)}p.e.$0()
r=A.au2(w)
v=u&&v.ab(0,B.bR)>=0
u=p.c
if(v){v=s.d
q=o.afk(u,w,!0,p.f,s.c,v,new A.b91(s))}else q=o.aAN(u,w)
if(x._.b(q)){t=o.bOl(q,u.a)
s.a=t
s.b=r
return A.e_j(t,p.f,p.r)}return q},
$S:517}
A.b91.prototype={
$2(d,e){var w=this.a
w.d=d
w.c=e},
$S:z+31}
A.b92.prototype={
$0(){var w,v,u,t,s,r=null
try{v=this.a
if((v.r&1)!==0)A.dNu()
u=v.lJ()
v.UW()
if(u!=null)u.r=v.z
if((v.r&16)!==0){t=v.w
t.toString
A.dWF(t)}v=v.y
v===$&&C.f()
r=v}catch(s){v=C.a1(s)
if(v instanceof A.Qo){w=v
v=w.a
t=w.b
C.m3(v,t==null?C.oU():t)}else throw s}if(x.a.b(r)){v=r
v=v.gB(v)}else v=r
return v},
$S:268}
A.b9b.prototype={
$1(d){var w=this.a
if(w.e)return
A.Cw(new A.b9a(w,d))},
$S:229}
A.b9a.prototype={
$0(){var w,v,u=this.a
u.c=!1
u.a.m9(0,this.b)
u=u.b
w=u.lJ()
if(w!=null)w.r=u.x
v=u.w
v===$&&C.f()
u.m9(0,v+1)},
$S:11}
A.b9c.prototype={
$1(d){var w=this.b
if(w.e)return
A.Cw(new A.b99(w))
this.a.IS(d,this.c)},
$S:33}
A.b99.prototype={
$0(){var w,v,u=this.a
u.c=!1
u.d=!0
u=u.b
w=u.lJ()
if(w!=null)w.r=u.x
v=u.w
v===$&&C.f()
u.m9(0,v+1)},
$S:11}
A.b8H.prototype={
$0(){var w=this.a.w.d,v=this.b
if(w.h(0,v)===this.c)w.H(0,v)},
$S:0}
A.b8F.prototype={
$1(d){A.Cw(new A.b8E(this.a,this.b,this.c,d))},
$S:229}
A.b8E.prototype={
$0(){var w,v,u=this,t=u.b
t.e=!1
u.a.w.b_Z(u.c,t)
t.c.m9(0,A.au2(u.d))
t=t.d
w=t.lJ()
if(w!=null)w.r=t.x
v=t.w
v===$&&C.f()
t.m9(0,v+1)},
$S:11}
A.b8G.prototype={
$1(d){var w,v=this
if(d instanceof A.pa&&d.f===B.rP){v.b.$0()
w=v.c
w.e=!1
w.r=!0
return}A.Cw(new A.b8D(v.b,v.c))
v.a.IS(d,v.d.a)},
$S:33}
A.b8D.prototype={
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
w.m9(0,u+1)},
$S:11}
A.b8I.prototype={
$1(d){return J.a3(d)},
$S:24}
A.b8M.prototype={
$2(d,e){return new C.aV(d,A.au2(e),x.d7)},
$S:1136}
A.b8N.prototype={
$2(d,e){return new C.aV(d,A.au2(e),x.d7)},
$S:1137}
A.b9g.prototype={
$0(){var w=this.a,v=w.gB(w),u=A.zd(v,B.o7)
return new C.aQg(u,u?null:A.dCF(v))},
$S:1138}
A.b8O.prototype={
$1(d){return d===B.fn?null:d},
$S:138}
A.b8Q.prototype={
$1(d){var w,v,u,t,s,r=C.H(x.N,x.z)
for(w=J.P(d),v=this.b,u=this.a,t=0;t<w.gD(d);++t){s=u&&D.b.O(v[t],"@@")?D.b.az(v[t],1):v[t]
r.m(0,s,w.h(d,t))}return r},
$S:1139}
A.b90.prototype={
$2(d,e){this.a[d]=e
if(this.b&&A.zd(e,B.fn))this.c.b=!0},
$S:1140}
A.b8X.prototype={
$1(d){return C.m3(this.a,this.b)},
$S:1141}
A.b8Y.prototype={
$1(d){return this.a.$2(this.b,d)},
$S:20}
A.b8Z.prototype={
$2(d,e){this.a.b=!0
C.m3(d,e)},
$S:170}
A.b9_.prototype={
$1(d){return this.a},
$S:1142}
A.b8R.prototype={
$1(d){this.a.push(d)
return this.b&&A.zd(d,B.fn)},
$S:19}
A.b8T.prototype={
$3(d,e,f){var w=null,v=this.b[d]
this.a.d.$1(new A.mm(w,w,v+" is invalid: "+C.n(e instanceof A.hT?e.a:e),"EXPRESSION_ERROR",e,w,w))
return this.c?B.fn:w},
$S:1143}
A.b8U.prototype={
$1(d){var w,v,u,t,s=this,r=null
try{r=s.a.bJX(s.b[d],s.c,s.d)}catch(u){w=C.a1(u)
v=C.ak(u)
t=s.e.$3(d,w,v)
return t}if(!x._.b(r))return r
return r.cZ(new A.b8V(),new A.b8W(s.e,d),x.X)},
$S:518}
A.b8V.prototype={
$1(d){return d},
$S:138}
A.b8W.prototype={
$2(d,e){return this.a.$3(this.b,d,e)},
$S:1145}
A.b8S.prototype={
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
$S:1146}
A.b9f.prototype={
$1(d){var w
if(d==null)return null
w=C.c9(this.a,x.N,x.z)
w.m(0,"event",d)
return w},
$S:1147}
A.b8P.prototype={
$1(d){var w,v,u,t,s,r=this,q=r.a.y
if(q!=null&&q.ab(0,B.bR)>=0&&J.je(d,A.ebA())){r.b.$0()
return null}q=r.c
w=C.H(x.N,x.X)
for(v=r.d,u=J.P(d),t=0;t<v.length;++t)w.m(0,v[t],u.h(d,t))
q.m(0,"context",w)
if(r.e){s=u.gal(d)
if(s!=null&&typeof s!="string")return null
q.m(0,"userMessage",s)}return q},
$S:1148}
A.dyo.prototype={
$1(d){return A.zd(d,this.a)},
$S:34}
A.dyp.prototype={
$1(d){return A.zd(d,this.a)},
$S:34}
A.dGG.prototype={
$3(d,e,f){return A.dP6(this.a.re(null),d,e,f)},
$C:"$3",
$R:3,
$S:z+15}
A.dGH.prototype={
$1(d){return A.Vj(this.a.re(d))},
$S:z+16}
A.b6f.prototype={
$3(d,e,f){return A.dP6(this.a,d,e,f)},
$C:"$3",
$R:3,
$S:z+15}
A.b6g.prototype={
$1(d){return A.aFf(d)},
$S:244}
A.b6e.prototype={
$1(d){var w
if(x.f.b(d)){w=J.P(d)
w=J.A(w.h(d,"type"),"object")&&!w.V(d,"properties")&&!w.V(d,"required")}else w=!1
return w},
$S:19}
A.bgw.prototype={
$0(){var w,v,u,t=this.a
t.aA8()
w=t.a.b.e
v=t.c
v===$&&C.f()
u=t.aIf(w,v,C.a([],x.s),!1)
if(!t.x){t=t.e
t===$&&C.f()
t.m9(0,x.P.a(u))}},
$S:11}
A.bh_.prototype={
$1(d){var w=this.a
if(w.b){w.b=!1
w.a=d
return}if(!this.b.x)this.c.$1(d)},
$S:20}
A.bgO.prototype={
$1(d){var w,v,u=this.b
if(u.d)w=A.dV9(d)
else w=u.e?A.eDG(d):d
v=A.dC0(w)
u=this.c
return u==null?new A.lI(v):new A.a0_(u,v)},
$S:z+40}
A.bgz.prototype={
$1(d){this.a.akM(this.b,this.c.$1(d))},
$S:20}
A.bgA.prototype={
aX0(d){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$$1=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:n={}
m=t.b
l=x.f
w=l.b(m)?3:4
break
case 3:s=J.P(m)
r=l.b(s.h(m,"functionCall"))?s.h(m,"functionCall"):m
s=t.a
w=s.a.c.V0(r)?5:6
break
case 5:w=7
return C.b(s.RR(C.bQ(l.a(r),x.N,x.z)),$async$$1)
case 7:w=1
break
case 6:case 4:n.a=!1
s=t.a
q=s.a
p=s.bK3(q.c.aWG(),m,new A.bgI(n))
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
case 12:n=C.bQ(o,x.N,x.z)
l=q.b
w=15
return C.b(q.a.U3(n,l.a,null,l.c),$async$$1)
case 15:w=13
break
case 14:w=!n.a?16:17
break
case 16:n=q.a
w=18
return C.b(n.pw(A.CO("INVALID_ACTION",m,null,"Invalid action payload in component '"+q.b.a+"': "+C.n(m),null,n.a)),$async$$1)
case 18:case 17:case 13:case 1:return C.j(u,v)}})
return C.k($async$$1,v)},
$1(d){return this.aX0(d)},
$0(){return this.$1(null)},
$C:"$1",
$R:0,
$D(){return[null]},
$S:z+41}
A.bgI.prototype={
$0(){return this.a.a=!0},
$S:0}
A.bgB.prototype={
$1(d){return typeof d=="string"},
$S:34}
A.bgJ.prototype={
$1(d){var w,v,u,t=null,s=x.j.b(d)?J.dw(d,x.X):[],r=this.a.a.c,q=this.b,p=A.a6o(r.a,r.b,r.Af(q.b),r.w,r.r,"\x00inherit",t,t,r.c,r.ch,r.ay,r.d,t,r,t,r.y,t)
r=J.P(s)
w=r.gD(s)>1e4?1e4:r.gD(s)
v=J.iw(w,x.gx)
for(r=q.a,u=0;u<w;++u)v[u]=new A.nK(r,p.Af(D.m.n(u)),u)
return v},
$S:z+42}
A.bgC.prototype={
$1(d){this.a.akM(this.b,this.c.$1(d))},
$S:20}
A.bgD.prototype={
$1(d){return new A.nK(J.a3(d),this.a.a.c.x,null)},
$S:z+43}
A.bgx.prototype={
$1(d){var w,v,u,t,s,r,q=C.a([],x.j1)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){t=w[u]
if(t!=null&&!t.a)q.push(t)}v=C.a([],x.s)
for(s=q.length,u=0;u<q.length;q.length===s||(0,C.I)(q),++u){t=q[u]
r=t.d
if((r==null?"error":r)==="error"){r=t.b
v.push(r==null?"Validation failed":r)}}d.$2("isValid",v.length===0)
d.$2("validationErrors",v)
d.$2("validationResults",q)
d.$2("validationPending",D.c.aO(w,new A.bgy()))},
$S:1150}
A.bgy.prototype={
$1(d){return d==null},
$S:z+44}
A.bgL.prototype={
$0(){var w=this.b,v=w.length,u=v===0?D.t:D.c.dV(w,0,v-1)
A.Cw(new A.bgN(this.a,this.c,u))},
$S:0}
A.bgN.prototype={
$0(){this.b.$1(new A.bgM(this.a,this.c))},
$S:11}
A.bgM.prototype={
$2(d,e){var w=C.G(this.b,x.N)
w.push(d)
return this.a.akM(w,e)},
$S:136}
A.bgE.prototype={
$1(d){return typeof d!="string"},
$S:34}
A.bgK.prototype={
$1(d){return d.a?null:A.eye(d.b,this.a,this.b)},
$S:z+45}
A.bgF.prototype={
$1(d){var w=this
d.toString
w.a[w.b]=w.c.$1(x.i2.a(d))
w.d.$0()},
$S:20}
A.bgG.prototype={
$2(d,e){this.a.m(0,d,e)
return e},
$S:136}
A.bgH.prototype={
$1(d){var w=this,v=C.G(w.c,x.N)
v.push(D.m.n(d.a))
return w.a.aIf(d.b,w.b,v,w.d)},
$S:1151}
A.bgQ.prototype={
$1(d){var w=this.a
w=w==null?null:w.k(0,d)
return w===!0},
$S:96}
A.bgR.prototype={
$1(d){this.a.d===$&&C.f()
return A.q9(this.b,"/$defs/"+d)},
$S:1}
A.bgS.prototype={
$1(d){var w=this.a
if(!w.HU(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aO(w.kV(d),A.eca())}else w=!1
return w},
$S:96}
A.bgT.prototype={
$1(d){this.a.d===$&&C.f()
return A.q9(this.b,"/$defs/"+d)},
$S:1}
A.bgU.prototype={
$1(d){return this.a.HU(d,this.b)},
$S:96}
A.bgV.prototype={
$1(d){var w=this.a
if(!w.HU(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aO(w.kV(d),new A.bgP())}else w=!1
return w},
$S:96}
A.bgP.prototype={
$1(d){return J.A(J.w(d,"type"),"boolean")},
$S:96}
A.bgW.prototype={
$1(d){var w=this.a
if(!w.HU(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aO(w.kV(d),A.eMM())}else w=!1
return w},
$S:96}
A.bgX.prototype={
$1(d){var w=this.a
if(!w.HU(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aO(w.kV(d),A.eMN())}else w=!1
return w},
$S:96}
A.bgY.prototype={
$1(d){var w=this.a
if(!w.HU(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aO(w.kV(d),A.eca())}else w=!1
return w},
$S:96}
A.bgZ.prototype={
$1(d){return J.A(J.w(d,"type"),"object")},
$S:96}
A.bgv.prototype={
$1(d){return this.a.a3p(d,this.b,this.c).e},
$S:19}
A.bgu.prototype={
$1(d){var w,v,u,t,s,r=this
if(!x.f.b(d)||!r.b.E(0,d))return
w=x.G.b(d)?d:J.cY(d,x.N,x.X)
v=r.a
v.d===$&&C.f()
u=x.d
if(A.q9(C.a([w],u),"/$defs/DataBinding")||A.q9(C.a([w],u),"/$defs/FunctionCall")){r.c.push(w)
return}t=v.bQX(w)
if(t!=null){D.c.aV(t,r)
return}s=v.bKh(w)
if(s!=null){r.$1(s)
return}r.c.push(w)},
$S:20}
A.dC1.prototype={
$2(d,e){return new C.aV(d,A.dC0(e),x.eB)},
$S:1152}
A.dC2.prototype={
$2(d,e){return new C.aV(d,A.dC0(e),x.kF)},
$S:1153}
A.dA9.prototype={
$1(d){var w=J.fF(d)
return!w.u(d,"string")&&!w.u(d,"null")},
$S:34}
A.br6.prototype={
$1(d){var w=this.a
w.a3m(new A.bqQ(w,d))},
$S:z+12}
A.bqQ.prototype={
$0(){return this.a.bD4(this.b)},
$S:0}
A.br7.prototype={
$1(d){var w=this.a
w.a3m(new A.bqP(w,d))},
$S:3}
A.bqP.prototype={
$0(){return this.a.bD5(this.b)},
$S:0}
A.br8.prototype={
$0(){var w=this.a,v=w.a
if(v.Q.a.h(0,v.y)!=null)w.adE()},
$S:0}
A.br4.prototype={
$0(){return C.au(x.N)},
$S:513}
A.br5.prototype={
$1(d){return d.Q||!this.a.d.V(0,d)},
$S(){return this.a.$ti.i("C(j2<1>)")}}
A.br9.prototype={
$0(){var w,v,u=this.a,t=u.y
t===$&&C.f()
t.uv(0)
t=u.z
t===$&&C.f()
t.uv(0)
u.Q=null
u.c.m9(0,null)
t=u.d
t=C.G(new C.bs(t,C.N(t).i("bs<1>")),u.$ti.i("j2<1>"))
w=t.length
v=0
for(;v<t.length;t.length===w||(0,C.I)(t),++v)u.P5(t[v])
u.w.a6(0)
u.x.a6(0)
u.r.a6(0)
u.cx.a6(0)
u.cy.a6(0)
u.db.a6(0)
u.ax=!1},
$S:11}
A.br2.prototype={
$2(d,e){return d.a===this.a},
$S:1154}
A.bqT.prototype={
$0(){return C.au(this.a.$ti.i("j2<1>"))},
$S(){return this.a.$ti.i("cj<j2<1>>()")}}
A.bqU.prototype={
$0(){var w,v=this.a.d
v===$&&C.f()
w=v.lJ()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.f()
return v},
$S:281}
A.bqV.prototype={
$0(){var w,v=this.a.d
v===$&&C.f()
w=v.lJ()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.f()
return v},
$S:281}
A.bqW.prototype={
$0(){var w,v=this.a.d
v===$&&C.f()
w=v.lJ()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.f()
return v},
$S:281}
A.bqX.prototype={
$1(d){var w=this.a
w.a3m(new A.bqS(w,this.b))},
$S:239}
A.bqS.prototype={
$0(){return this.a.a1P(this.b)},
$S:0}
A.br3.prototype={
$0(){return C.au(this.a.$ti.i("j2<1>"))},
$S(){return this.a.$ti.i("cj<j2<1>>()")}}
A.bqM.prototype={
$1(d){return!this.a.r.k(0,d)},
$S(){return this.a.$ti.i("C(j2<1>)")}}
A.bqN.prototype={
$0(){return C.au(this.a.$ti.i("j2<1>"))},
$S(){return this.a.$ti.i("cj<j2<1>>()")}}
A.bqO.prototype={
$1(d){return!this.a.r.k(0,d)},
$S(){return this.a.$ti.i("C(j2<1>)")}}
A.bqR.prototype={
$3(d,e,f){var w,v=this,u=new C.Y(e,f),t=v.a,s=t.h(0,u),r=(s==null?0:s)+1
t.m(0,u,r)
t=d.b
if(t==null)t=r
w=new C.d0([v.b.a,new C.aG(d.a,t,d.c),e,f])
if(v.c.V(0,w)){t=v.d
t.E(0,w)
if(t.a>=v.e)return!0}return!1},
$S:1156}
A.br_.prototype={
$1(d){var w,v,u,t=this.b.z
if(t.a===0)return!0
w=this.a.a
if(w!=null){v=w.h(0,d)
if(v==null)v=0}else{for(t=new C.ik(t,t.r,t.e),u=0;t.t();)if(t.d.a[1].a===d)++u
v=u}t=this.c.h(0,d)
return(t==null?0:t)>=v},
$S:1}
A.br1.prototype={
$4$index(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=new C.Y(e,f),j=l.c,i=j.h(0,k),h=(i==null?0:i)+1
j.m(0,k,h)
j=l.d
i=j.a
r=d.b
if(r==null)r=h
w=new C.d0([i,new C.aG(d.a,r,d.c),e,f])
v=null
try{v=l.b.biV(e,f,w,i,h,g)}catch(q){for(i=l.e,r=C.N(i),p=new C.bt(i,r.i("bt<1,2>")).gS(0),o=l.b;p.t();){n=p.d
n.toString
u=n
if(j.z.h(0,u.a)!==u.b)o.aeW(u.b,!1)}for(i=new C.bs(i,r.i("bs<1>")).aRt(0,C.a([w],x.mg)),i=new C.Wv(J.aj(i.a),i.b),r=o.e,p=o.r;i.t();){n=i.a
t=n.gC(n)
s=j.z.h(0,t)
if(s!=null&&!s.Q){r.m(0,t,s)
p.kN(o.a_4(s))}}p.kN(l.f)
throw q}if(v!=null){if(j.z.V(0,w)){m=w.a[1].a
j=l.r
i=j.h(0,m)
j.m(0,m,(i==null?0:i)+1)}l.e.m(0,w,v)}else l.a.b=!0
return v},
$3(d,e,f){return this.$4$index(d,e,f,null)},
$S(){return this.b.$ti.i("j2<1>?(+(c,o?,c?),c,c{index:o?})")}}
A.br0.prototype={
$1(d){return d.f!==B.nG&&d.b===this.b},
$S(){return this.a.$ti.i("C(j2<1>)")}}
A.bqZ.prototype={
$2(d,e){var w,v,u,t,s,r,q
if(d instanceof A.nK){if(this.a.cy.E(0,e))$.eiW().co(D.iM,"Unresolved child reference at "+e+": this nested ChildList retains scoped descriptors and is not mounted as nodes.",null,null)}else if(x.j.b(d))for(w=J.aj(d),v=e+"[]";w.t();){u=w.gC(w)
this.$2(u,u instanceof A.nK?e:v)}else if(x.f.b(d))for(w=J.dj(d),w=w.gS(w),v=e.length===0;w.t();){t=w.gC(w)
s=C.be(t.a)
r=$.ejs()
if(r.b.test(s))q=(v?"":".")+s
else q="["+D.S.bi(s,null)+"]"
this.$2(t.b,e+q)}},
$S:279}
A.bqY.prototype={
$1(d){return d.f===B.GJ&&d.d===this.b.d},
$S(){return this.a.$ti.i("C(j2<1>)")}}
A.dyM.prototype={
$1(d){var w=B.cUu.h(0,d.h(0,0))
w.toString
return w},
$S:14}
A.dC5.prototype={
$1(d){var w=this.b,v=w!=null&&d<J.aq(w),u=v?J.w(w,d):null,t=A.dUz(u,J.w(this.c,d))
if(!v||!A.dMo(t,u))this.a.a=!1
return t},
$S:518}
A.dCy.prototype={
$1(d){return C.aP(d.a,A.dUL(d.b),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
$S:1157}
A.bB5.prototype={
$1(d){var w=this.a
if(w.b==null)w.b=d
if(A.dIW(d))if(w.a==null)w.a=d},
$S:z+47}
A.bBa.prototype={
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
if(s!=null)A.eaZ(s,d,f)},
$S:z+48}
A.bB7.prototype={
$0(){return this.a.a},
$S:z+17}
A.bB6.prototype={
$0(){return this.a.b},
$S:z+17}
A.bB8.prototype={
$1(d){return A.aFf(d)},
$S:244}
A.bB9.prototype={
$0(){return this.a.a},
$S:z+17}
A.bB2.prototype={
$3(d,e,f){return A.dP6(this.a.re(null),d,e,f)},
$C:"$3",
$R:3,
$S:z+15}
A.bB3.prototype={
$1(d){var w=this.a
if(d===w.a)return A.Vj(w)
return A.Vj(this.b.re(d))},
$S:z+16}
A.bB4.prototype={
$1(d){var w=null,v=this.a
if(d===v.a)return A.Vj(v)
throw C.y(A.arm("Catalog not found: "+d,d,w,"CATALOG_ERROR",w,w,w))},
$S:z+16}
A.dLW.prototype={
$1(d){return"."+C.n(d.h(0,1))},
$S:14}
A.dG6.prototype={
$2(d,e){var w=this,v=A.e8k(d,w.a,w.b,new A.dG7(w.c),new A.dG8(w.e),e,w.d,w.f)
if(v instanceof A.lY)throw C.y(v)},
$S:1158}
A.dG7.prototype={
$1(d){return this.a.h(0,d)},
$S:163}
A.dG8.prototype={
$1(d){return this.a.h(0,d)},
$S:163}
A.dCs.prototype={
$1(d){return"'"+d+"'"},
$S:7}
A.dGU.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.a
if(e>p)throw C.y(A.aro("Global recursion limit exceeded: logical depth > "+p,q,"RECURSION_ERROR",r.b.bo(0),B.aE,q,q,q))
p=r.c
p.E(0,d)
w=r.b
w.E(0,d)
for(v=J.aj(r.d.$1(d)),u=r.e,t=e+1;v.t();){s=v.gC(v).a
if(!u.k(0,s))continue
if(w.k(0,s)){p=C.eqZ(w,!0,x.N)
p.push(s)
throw C.y(A.CN("Circular reference detected involving component '"+s+"'",q,"INTEGRITY_ERROR",p,B.aE,q,q,q))}if(!p.k(0,s))r.$2(s,t)}w.H(0,d)},
$S:519}
A.dy4.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Expanded component tree limit exceeded: node count > ",g="RECURSION_ERROR",f=j.a
if(f.V(0,d))return
w=j.b
v=C.a([new C.a1V([d,0,J.kb(w.$1(d)),1])],x.eF)
for(u=j.d,t=j.c;v.length!==0;){s=D.c.gal(v).a
r=s[2]
q=s[1]
p=s[3]
for(;;){if(!(q<r.length)){o=!1
break}n=r[q].a;++q
if(t.k(0,n)){m=f.h(0,n)
if(m==null){l=v.length
if(l>=u)throw C.y(A.aro(h+u,i,g,D.t,B.aE,i,i,i))
v[l-1]=new C.a1V([s[0],q-1,r,p])
v.push(new C.a1V([n,0,J.kb(w.$1(n)),1]))
o=!0
break}k=m}else k=1
if(k>u-p)throw C.y(A.aro(h+u,i,g,D.t,B.aE,i,i,i))
p+=k}if(!o){f.m(0,s[0],p)
v.pop()}}},
$S:3}
A.dG9.prototype={
$4$inDataValue(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="path",k="Invalid path syntax: '",j="VALIDATION_FAILED",i="componentId"
if(f>50)throw C.y(A.aro("Global recursion limit exceeded: Depth > 50",m,"RECURSION_ERROR",D.t,B.aE,m,m,m))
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
if(typeof r=="string"){v=$.dY1()
v=!v.b.test(r)}else v=!1
if(v){q=k+r+"'"
throw C.y(A.cG(q,m,j,C.a([A.MK("invalid_value",q,"/path",m)],x.w),m,"/path",m))}for(w=w.gbV(s),w=w.gS(w),v=f+2;w.t();){t=w.gC(w)
p=t.b
n.$4$inDataValue(p,m,v,J.A(t.a,"value"))}return}w=n.a
if(w)t=typeof v.h(d,"@path")=="string"
else t=typeof v.h(d,l)=="string"&&!v.V(d,i)
if(t)o=v.h(d,w?"@path":l)
else o=typeof v.h(d,l)=="string"&&typeof v.h(d,i)=="string"?v.h(d,l):m
if(typeof o=="string"){w=$.dY1()
w=!w.b.test(o)}else w=!1
if(w)throw C.y(A.cG(k+o+"'",m,j,B.aE,m,m,m))
for(w=v.gbV(d),w=w.gS(w),v=f+1;w.t();){t=w.gC(w).b
n.$4$inDataValue(t,m,v,!1)}},
$S:1160}
A.bsQ.prototype={
$1(d){return A.aFf(d)},
$S:244}
A.bsS.prototype={
$1(d){var w=C.a6(d,"~","~0")
return"/"+C.a6(w,"/","~1")},
$S:7}
A.bsV.prototype={
$1(d){return A.aFf(d)},
$S:244}
A.bsR.prototype={
$1(d){var w,v,u,t,s,r,q,p=this
if(!x.f.b(d)||!p.a.E(0,d))return
w=J.P(d)
v=w.h(d,"properties")
if(x.F.b(v))p.b.v(0,J.fn(J.iE(v),x.N))
for(u=x.W,t=0;t<3;++t){s=w.h(d,B.PD[t])
if(u.b(s))J.ka(s,p)}r=w.h(d,"$ref")
if(typeof r=="string"){w=D.b.O(r,"#/$defs/")
q=r}else{q=null
w=!1}if(w)p.$1(p.c.h(0,J.a3X(q,8)))},
$S:20}
A.bsW.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=x.f
if(!g.b(d))return d
w=x.N
v=x.X
u=J.cY(d,w,v)
t=u.h(0,"$ref")
if(typeof t=="string"&&D.b.O(t,"#/$defs/")){s=D.b.az(t,8)
if(h.a.E(0,s)&&h.b.V(0,s)){r=h.b
r.m(0,s,h.$1(r.h(0,s)))}}r=C.H(w,v)
for(q=u.gbV(u),q=q.gS(q),p=x.j,o=h.c;q.t();){n=q.gC(q)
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
l.m(0,C.be(i),j.b)}}n=l
break A}if(("allOf"===m||"anyOf"===m||"oneOf"===m)&&p.b(n.b)){l=[]
n=n.b
n.toString
n=J.aj(p.a(n))
while(n.t())l.push(h.$1(n.gC(n)))
n=l
break A}n=n.b
break A}r.m(0,m,n)}return r},
$S:138}
A.bsU.prototype={
$0(){var w,v,u="anyFunction",t=this.a,s=t.a.gaaW(),r=x.eO.a(s.h(0,"$defs")),q=r==null?null:J.cY(r,x.N,x.X)
if(t.e)w=B.cUJ
else w=A.esA(q==null?null:q.h(0,u),s)
if(w==null)return s
t=x.N
r=x.X
v=C.c9(s,t,r)
r=C.H(t,r)
if(q!=null)r.v(0,q)
r.m(0,u,w)
v.m(0,"$defs",r)
return v},
$S:250}
A.bUp.prototype={
$1(d){return this.a.MJ()},
$S:z+50}
A.c87.prototype={
$1(d){var w=this.a,v=w.e,u=C.a0(v).i("aa<1,+(o,C)>")
v=C.G(new C.aa(v,A.ecD(),u),u.i("at.E"))
if(!C.fm(v,w.f))w.MJ()},
$S:282}
A.c89.prototype={
$1(d){return d.a>0},
$S:1162}
A.c88.prototype={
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
m=new A.c8a(g,i.d,w,i.e,u,n,i.f)
w=i.a.a
v=w.c
t=r&&w.d!==D.d?D.e:D.E
l=w.d
w=w.e
if(w===D.av&&!q)w=D.n
k=C.a([],x.p)
for(j=0;j<u.length;++j)k.push(m.$1(j))
return C.epw(k,w,v,h,l,t,8,h,h,D.i)},
$S:125}
A.c8a.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=r.b[d],o=p.a,n=q,m=p.b
n=m
w=o
if(!r.a.a)v=0
else if(r.c&&!r.d){u=n?0:1
v=u}else v=w
u=r.e[d]
t=w>0?D.P:D.am
s=r.c&&v===0?r.f:1/0
return new C.h6(new C.bU(v,t,new C.b4(new C.az(0,s,0,1/0),r.r[d],q),q),new A.a9H(u.a))},
$S:1164}
A.dN2.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null){v=d.h(0,2)
v.toString}w=A.eFe(v)
if(d.h(0,1)==null)v=w
else{v=$.ei4()
v=v+w+v}return v},
$S:14}
A.dN3.prototype={
$1(d){var w,v=this.a,u=v.a
if(u==null){v=d.h(0,1)
v.toString}else{u=u.a
w=d.h(0,1)
w.toString
v=u+w+v.a.b}return v},
$S:14}
A.dB4.prototype={
$1(d){return C.n(d.b[1])+$.ehZ()},
$S:14}
A.dB5.prototype={
$1(d){return D.b.q(d).length!==0},
$S:1}
A.dB6.prototype={
$1(d){return D.b.q(d).length!==0},
$S:1}
A.dC4.prototype={
$0(){var w,v,u,t,s,r,q=null,p=this.a
if(p.c===0&&p.b===0&&p.a===0&&!p.d&&p.e===0)return q
w=p.e
v=w===0?q:this.b.$1(w)
w=v==null
u=w?q:v.r
if(p.c>0)w=D.ao
else w=w?q:v.w
t=p.b>0?D.bx:q
s=p.a>0?D.t2:q
p=p.d
r=p?"monospace":q
return C.af(q,q,q,q,s,q,q,q,r,p?B.c7x:q,q,u,t,q,w,q,q,!0,q,q,q,q,q,q,q,q)},
$S:1165}
A.dC3.prototype={
$0(){var w=null,v=this.a,u=v.a
if(u.length===0)return
this.b.push(C.bz(w,w,w,w,w,w,w,w,w,this.c.$0(),u.charCodeAt(0)==0?u:u))
v.a=""},
$S:0}
A.dzY.prototype={
$1(d){var w=d.h(0,0)
w.toString
return C.f4(w.charCodeAt(0)+57344)},
$S:14}
A.dyN.prototype={
$1(d){var w=d.h(0,0)
w.toString
return C.oV(C.a([57344,w.charCodeAt(0)+256],x.t),0,null)},
$S:14}
A.dEI.prototype={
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
$S:1166}
A.dEH.prototype={
$1(d){var w=null
return d==null?w:C.af(w,w,w,w,w,w,w,w,w,w,w,d.r,w,w,d.w,w,w,!0,w,w,w,w,w,w,w,w)},
$S:1167}
A.dEG.prototype={
$1(d){return this.a.$1(this.b.$1("h"+C.n(Math.min(d,5))))},
$S:1168}
A.ckg.prototype={
$1(d){var w=this.a
w.aKN()
w.MJ()},
$S:282}
A.ckf.prototype={
$1(d){return this.a.MJ()},
$S:20}
A.dxw.prototype={
$2(d,e){return A.eDa(d,e,this.a.c)},
$S:z+51}
A.bZy.prototype={
$0(){var w,v,u=this,t=u.a,s=u.b
if(t.a){w=u.d
v=w.e
v.toString
u.c.sf9(v.f.$4(u.e,w,s.a.d,new A.bZx(w)))
t.a=!1}else s.MJ()},
$S:11}
A.bZx.prototype={
$1(d){return A.dQY(d,null,this.a.c)},
$S:z+52}
A.dJA.prototype={
$1(d){if(this.a.a)this.b.$1(d)},
$S(){return this.c.i("~(0)")}}
A.bGq.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new A.bGp())},
$S:5}
A.bGp.prototype={
$0(){},
$S:0}
A.bGr.prototype={
$0(){},
$S:0}
A.b9z.prototype={
$0(){var w,v=this.a,u=$.dX_(),t=v.ab(0,u)
if(t===0)return u
for(;;){u=v.a
t=$.dO9()
w=u.a4(0,t).ab(0,$.ein())
if(w===0){if(t.c===0)C.aF(B.Kh)
v=new A.po(u.aA9(t),v.b-1)}else break}return v},
$S:z+53}
A.dlx.prototype={
$1(d){var w=this.a
if(w.c==null)return
if(w.ghV()===B.iO)w.t5()
else if(w.ghV()===D.fy)w.II(D.fy)},
$S:5}
A.dlc.prototype={
$0(){var w,v,u,t,s=this,r=s.a,q=r.ay,p=s.b
q.push(p)
if(q.length>21)D.c.iD(q,0)
r=r.ch
w=r.length===0?null:D.c.gal(r)
q=w!=null&&w.a===p.a&&s.c-w.c<12e3
v=p.b
if(q){q=r.length
p=w.a
u=w.b
t=C.S("\\s+",!0,!1,!1,!1)
r[q-1]=new F.kP(p,D.b.q(C.a6(u+" "+v,t," ")),w.c)}else r.push(new F.kP(p.a,v,s.c))},
$S:0}
A.dkz.prototype={
$2(d,e){return D.m.ab(e.d,d.d)},
$S:z+56}
A.dkA.prototype={
$0(){return this.a.CW=this.b},
$S:0}
A.dl7.prototype={
$1(d){return d.a!=="professor"},
$S:z+57}
A.dl8.prototype={
$1(d){return d.a!==this.a.cx},
$S:z+25}
A.dl9.prototype={
$0(){},
$S:0}
A.dla.prototype={
$1(d){return d.aE()},
$S:z+26}
A.dl6.prototype={
$0(){var w=this.a
w.cx=""+Date.now()
D.c.a6(w.ay)
D.c.a6(w.ch)
w.f=null
w.d=D.fy},
$S:0}
A.dk_.prototype={
$0(){var w,v,u=this.a,t=this.b
u.cx=t.a
w=u.ch
D.c.a6(w)
t=t.c
D.c.v(w,t)
w=u.ay
D.c.a6(w)
v=t.length
D.c.v(w,v>4?D.c.ff(t,v-4):t)
u.f=null
u.d=D.fy},
$S:0}
A.dkI.prototype={
$0(){var w=this.a,v=w.CW,u=C.a0(v).i("R<1>")
v=C.G(new C.R(v,new A.dkH(this.b),u),u.i("J.E"))
return w.CW=v},
$S:0}
A.dkH.prototype={
$1(d){return d.a!==this.a.a},
$S:z+25}
A.dkJ.prototype={
$1(d){return d.aE()},
$S:z+26}
A.dl4.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.bCH()},
$S:0}
A.dl5.prototype={
$2(d,e){var w,v=null,u=this.a,t=u.CW[e],s=u.cx,r=new C.aL(C.iu(t.d,0),0,!1),q=C.p(12)
s=t.a===s?D.o.j(0.16):D.J
w=C.d(t.b,v,1,D.y,v,v,C.af(v,v,D.f,v,v,v,v,v,v,v,v,v,v,v,D.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
return C.hZ(!1,v,!0,v,!0,v,v,v,!0,v,v,v,v,v,v,v,new A.dl2(u,this.b,t),!1,v,v,new C.bg(q,D.A),v,v,C.d(D.b.aN(D.m.n(C.d9(r)),2,"0")+"/"+D.b.aN(D.m.n(C.cA(r)),2,"0")+"/"+C.cH(r),v,v,v,v,v,B.avL,v,v,v),s,w,C.b5(v,v,v,v,B.bwr,v,v,new A.dl3(u,t),v,v,v,"Excluir conversa",v),v)},
$S:237}
A.dl3.prototype={
$0(){return this.a.Pl(this.b)},
$S:0}
A.dl2.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.b8N(this.c)},
$S:0}
A.dk5.prototype={
$4(d,e,f,g){var w=x.eR
return C.hP(g,new C.b1(C.dn(D.aC,e,null),new C.aZ(D.GT,D.N,w),w.i("b1<bu.T>")),null,!0)},
$S:103}
A.dk4.prototype={
$3(d,e,f){var w=null
return new C.bW(D.a8,w,w,C.aX(!1,D.G,!0,w,this.a.aFl(new A.dk3(d)),D.h,D.J,0,w,w,w,w,w,D.R),w)},
$C:"$3",
$R:3,
$S:286}
A.dk3.prototype={
$0(){return C.ad(this.a,!1).bX()},
$S:0}
A.dkR.prototype={
$1(d){var w=this.a
if(w.c==null||w.dx==null)return
w.l(new A.dkQ(w))
if(w.ax<=0)w.a_z(!0)},
$S:37}
A.dkQ.prototype={
$0(){return this.a.ax--},
$S:0}
A.dkD.prototype={
$0(){return this.a.z=!1},
$S:0}
A.dke.prototype={
$0(){return this.a.y=this.b},
$S:0}
A.dkF.prototype={
$0(){var w=this.a
w.as=w.Q=this.b.a},
$S:0}
A.dkG.prototype={
$0(){return this.a.Q=null},
$S:0}
A.dk6.prototype={
$1(d){return d.b===D.tK},
$S:520}
A.dk7.prototype={
$0(){return J.eK(this.a)},
$S:521}
A.dk8.prototype={
$0(){var w=this.a
w.id=!0
w.r=null},
$S:0}
A.dk9.prototype={
$0(){var w,v=this.a
v.id=!1
w=this.b.a
v.r=w==="CameraAccessDenied"||w==="CameraAccessDeniedWithoutPrompt"||w==="CameraAccessRestricted"?F.dVW(!0):"N\xe3o consegui abrir a c\xe2mera. Tente novamente."},
$S:0}
A.dka.prototype={
$0(){var w,v=this.a
v.id=!1
w=this.b
v.r=w instanceof F.rZ?w.a:"N\xe3o consegui abrir a c\xe2mera."},
$S:0}
A.dls.prototype={
$0(){var w=this.a
w.d=this.b
w.f=null
D.c.a6(w.ay)},
$S:0}
A.dlt.prototype={
$0(){return this.a.r=null},
$S:0}
A.dkE.prototype={
$0(){return this.a.e=E.A2},
$S:0}
A.dlb.prototype={
$0(){var w=this.a
w.f=y.K
w.e=E.wi},
$S:0}
A.dkU.prototype={
$0(){var w=this.b,v=this.a
w.fr=v.a
w.fx=v.b
w.fy=v.c},
$S:0}
A.dkV.prototype={
$0(){return this.b.fy=this.a.c},
$S:0}
A.dkW.prototype={
$0(){var w=this.a
w.f=null
D.c.a6(w.ay)
w.x=!0
w.e=E.pF},
$S:0}
A.dkY.prototype={
$1(d){var w,v=this.a
if(v.c==null||v.dy)return
v.l(new A.dkS(v,d))
if(d===E.rX){w=v.at
if(w!=null)w.T(0)
w=v.p2
if(w!=null)w.T(0)
v.dx=v.p2=null
v.y=!1}},
$S:z+60}
A.dkS.prototype={
$0(){return this.a.e=this.b},
$S:0}
A.dkZ.prototype={
$1(d){var w=this.a
if(w.c!=null&&!w.dy)w.a2E(d)},
$S:z+61}
A.dkX.prototype={
$1(d){var w=this.a
if(w.c!=null&&!w.dy)w.l(new A.dkT(w,d))},
$S:3}
A.dkT.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.dl_.prototype={
$0(){return this.a.w=!0},
$S:0}
A.dl0.prototype={
$0(){var w=this.a,v=C.S("permission|notallowed|denied",!1,!1,!1,!1),u=this.b
w.f=v.b.test(u)?F.dVW(this.c===B.iO):u
w.e=E.wi},
$S:0}
A.dl1.prototype={
$0(){return this.a.x=!1},
$S:0}
A.dkP.prototype={
$1(d){return this.a.BV()},
$S:37}
A.dkb.prototype={
$1(d){var w=this.a
return new A.T9(w.fr,w.fx,A.eds(),w.a.y,null)},
$S:z+62}
A.dkc.prototype={
$0(){var w,v=this.a
v.d=B.rC
w=this.b
v.fr=w.a
v.fx=w.b
v.fy=w.c
v.r=v.f=null},
$S:0}
A.dk2.prototype={
$1(d){var w=null,v=C.ab(d,D.bv,x.l).w
return C.r(w,C.x(C.a([C.r(w,B.bt2,D.h,w,w,new C.u(D.o.j(0.15),w,C.ah(D.o.j(0.3),1),w,w,w,D.ad),w,48,w,w,w,w,w,48),D.a6,B.ebG,D.ah,B.ekK,D.bJ,new C.ac(1/0,48,C.cp(B.eaw,w,new A.dk0(this.a,d),C.bP(D.o,w,w,w,w,D.f,w,w,w,w,new C.bg(C.p(999),D.A),w,w,Ap.Ic)),w),C.dq(B.ebb,w,w,w,new A.dk1(d),w,w)],x.p),D.j,w,D.d,D.E,0,D.i),D.h,w,w,B.aIn,w,w,w,w,new C.O(20,20,20,20+v.r.d),w,w,w)},
$S:522}
A.dk0.prototype={
$0(){C.ad(this.b,!1).aH(null)
var w=this.a.a.d
if(w!=null)w.$0()},
$S:0}
A.dk1.prototype={
$0(){C.ad(this.a,!1).aH(null)
return null},
$S:0}
A.dkd.prototype={
$1(d){return new A.a0Y(this.a.ch,null)},
$S:z+63}
A.dlw.prototype={
$1(d){var w=this.a,v=w.dx
if(v==null)F.edo()
else if(w.f===y.V)v.gvF().F7().b3(new A.dlv(w),x.iV)},
$S:87}
A.dlv.prototype={
$1(d){var w
if(d&&this.a.c!=null){w=this.a
w.l(new A.dlu(w))}},
$S:124}
A.dlu.prototype={
$0(){return this.a.f=null},
$S:0}
A.dlh.prototype={
$3(d,e,f){return B.aXp},
$S:63}
A.dli.prototype={
$0(){var w=this.a
w.y0()
w.a.c.$0()},
$S:0}
A.dlj.prototype={
$0(){C.vN()
this.a.a2F(B.iO)},
$S:0}
A.dll.prototype={
$3(d,e,f){return B.bvH},
$S:127}
A.dlk.prototype={
$0(){C.vN()
this.a.a2F(D.fy)},
$S:0}
A.dlm.prototype={
$0(){H.ps()
this.a.G9()},
$S:0}
A.dkN.prototype={
$1(d){return this.a.bQ5(d,this.b)},
$S:85}
A.dkL.prototype={
$1(d){var w=this.a
return w.ok=w.k3},
$S:523}
A.dkM.prototype={
$1(d){var w,v=this.a,u=v.k4
if(u<=1)return
w=D.l.U(v.ok*d.d,1,u)
v.k3=w
this.b.b_W(w).bZ(new A.dkK())},
$S:524}
A.dkK.prototype={
$1(d){},
$S:17}
A.dkO.prototype={
$3(d,e,f){return D.b7},
$S:57}
A.dlo.prototype={
$0(){return this.a.p1=this.b.a},
$S:0}
A.dlp.prototype={
$1(d){},
$S:17}
A.dlq.prototype={
$1(d){},
$S:17}
A.dlr.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new A.dln(w))
w.BV()},
$S:0}
A.dln.prototype={
$0(){return this.a.p1=null},
$S:0}
A.dks.prototype={
$0(){return this.a.azI()},
$S:0}
A.dkt.prototype={
$0(){return this.a.azI()},
$S:0}
A.dku.prototype={
$0(){var w,v,u
H.ps()
w=this.a
v=w.ch
if(v.length!==0)u=D.c.gal(v).b
else{v=w.fy
u=v==null?"":v}A.eIy(this.b,u,w.fr.b+" Art. "+w.fx)},
$S:0}
A.dkv.prototype={
$0(){var w=0,v=C.l(x.H),u=this,t
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:H.ps()
w=2
return C.b(A.dUN("/me-explique"),$async$$0)
case 2:if(!e&&u.a.c!=null){t=u.a
t.l(new A.dkr(t))}return C.j(null,v)}})
return C.k($async$$0,v)},
$S:2}
A.dkr.prototype={
$0(){return this.a.f="O navegador bloqueou a nova janela do Professor. Libere pop-up para este site e tente de novo."},
$S:0}
A.dkw.prototype={
$0(){H.ps()
this.a.G9()},
$S:0}
A.dkx.prototype={
$0(){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$$0=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:H.ps()
p=r.a
q=p.go
if(q==null){w=1
break}t=4
o=p.k1?D.b9v:D.a1k
w=7
return C.b(q.Xx(o),$async$$0)
case 7:if(p.c!=null)p.l(new A.dkp(p))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(p.c!=null)p.l(new A.dkq(p))
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$$0,v)},
$S:2}
A.dkp.prototype={
$0(){var w=this.a
return w.k1=!w.k1},
$S:0}
A.dkq.prototype={
$0(){return this.a.r="A lanterna n\xe3o est\xe1 dispon\xedvel neste aparelho."},
$S:0}
A.dky.prototype={
$0(){H.ps()
this.a.auM()},
$S:0}
A.dkC.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=e.d,n=isFinite(o)?o:Math.max(0,C.ab(d,D.T,x.l).w.a.b-430),m=this.a
switch(m.ghV().a){case 1:o=m.bih(d)
break
case 2:o=m.bii(d,o)
break
case 3:o=C.ab(d,D.T,x.l).w.a.a>=640
w=o?20:16
v=G.h1.j(0.9)
u=C.p(24)
t=C.ah(K.ja,1)
s=D.o.j(0.2)
r=C.p(8)
r=C.r(p,B.brY,D.h,p,p,new C.u(s,p,C.ah(D.o.j(0.3),1),r,p,p,D.k),p,28,p,p,p,p,p,28)
s=m.fr
q=x.p
s=C.M(C.a([r,D.O,C.Z(C.x(C.a([C.d(s.b+" ("+s.c+")",p,1,D.y,p,p,B.dYu,p,p,p),C.d("Artigo "+m.fx,p,p,p,p,p,A_.AB,p,p,p)],q),D.n,p,D.d,D.e,0,D.i),1),C.dq(B.eaG,p,p,p,m.gauJ(),p,C.hG(p,p,K.ja.j(0.8),p,p,p,p,p,p,p,p,D.c6,p,p,p,D.hT,p,D.fL,p,new C.bg(C.p(8),new C.as(D.xO.j(0.6),1,D.D,-1)),p,p,p,D.eG,p,p))],q),D.j,p,D.d,D.e,0,p,p)
r=m.fy
if(r==null||r.length===0)r="Carregando o texto da norma\u2026"
s=C.a([s,B.ZQ,new C.b4(B.aI3,C.dJ(C.d(r,p,p,p,p,p,C.af(p,p,D.eY,p,p,p,p,p,p,p,p,o?13:12,p,p,p,p,1.6,!0,p,p,p,p,p,p,p,p),p,p,p),p,D.H,p,p,p,p,!1,D.B),p)],q)
o=m.e
if(o===E.kV||o===E.jX)D.c.v(s,C.a([B.ZQ,C.M(C.a([U.OF,D.O,C.Z(C.d(o===E.jX?"Professor explicando em voz alta\u2026":"Ouvindo sua d\xfavida\u2026",p,p,p,p,p,A7.wt,p,p,p),1),B.flJ],q),D.j,p,D.d,D.e,0,p,p)],q))
o=new C.b4(Z.mY,C.r(p,C.x(s,D.n,p,D.d,D.E,0,D.i),D.h,p,p,new C.u(v,p,t,u,B.cgJ,p,D.k),p,p,p,p,new C.O(w,w,w,w),p,p,p),p)
break
case 0:o=D.b7
break
default:o=p}return C.dJ(new C.b4(new C.az(0,1/0,n,1/0),C.aR(o,p,p,p),p),p,D.H,p,D.cg,p,p,!1,D.B)},
$S:231}
A.dkB.prototype={
$0(){return this.a.a2F(B.iO)},
$S:0}
A.dki.prototype={
$0(){var w=this.a
return w.II(w.ghV())},
$S:0}
A.dkj.prototype={
$0(){var w=0,v=C.l(x.H),u,t=this,s,r
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.dx
if(r==null){w=1
break}w=3
return C.b(r.gvF().F7(),$async$$0)
case 3:if(e&&s.c!=null)s.l(new A.dkh(s))
case 1:return C.j(u,v)}})
return C.k($async$$0,v)},
$S:2}
A.dkh.prototype={
$0(){return this.a.f=null},
$S:0}
A.dkk.prototype={
$0(){var w=this.a
w.a05()
w.t5()},
$S:0}
A.dkl.prototype={
$0(){return this.a.a2F(D.fy)},
$S:0}
A.dkm.prototype={
$3(d,e,f){var w=null,v=D.b.q(e.a).length===0,u=D.o.j(v?0.4:1)
return C.aX(!1,D.G,!0,w,C.aA(!1,w,!0,B.dOB,D.b1,!0,w,w,w,w,w,w,w,w,w,w,w,v?w:new A.dkg(this.a),w,w,w,w,w,w,w),D.h,u,0,w,w,D.b1,w,w,D.R)},
$S:1179}
A.dkg.prototype={
$0(){var w=this.a
return w.aiw(w.db.a.a)},
$S:0}
A.dko.prototype={
$2(d,e){return D.O},
$S:12}
A.dkn.prototype={
$2(d,e){var w=null,v=G.h1.j(0.9),u=this.b
return C.aX(!1,D.G,!0,w,C.aA(!1,w,!0,new C.B(D.fb,C.M(C.a([B.bsw,D.aL,C.d(u[e],w,w,w,w,w,T.nY,w,w,w)],x.p),D.j,w,D.d,D.E,0,w,w),w),D.b0,!0,w,w,w,w,w,w,w,w,w,w,w,new A.dkf(this.a,u,e),w,w,w,w,w,w,w),D.h,v,0,w,w,new C.kT(L.mX),w,w,D.R)},
$S:73}
A.dkf.prototype={
$0(){return this.a.aiw(this.b[this.c])},
$S:0}
A.dle.prototype={
$0(){var w=this.a,v=w.dx
if(v==null)return
H.ps()
w.l(new A.dld(w,v))},
$S:0}
A.dld.prototype={
$0(){return this.a.w=this.b.aNP()},
$S:0}
A.dlf.prototype={
$0(){C.vN()
this.a.y0()},
$S:0}
A.dlg.prototype={
$0(){H.ps()
var w=this.a
w.II(w.ghV())},
$S:0}
A.ckv.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=C.a([],m)
for(w=this.b,v=w.length,u=this.a,t=0;t<v;++t){s=C.a([],m)
if(t>0)s.push(D.aL)
r=u.a.c?4:6
q=w[t]
p=u.gt6().x
p===$&&C.f()
o=new C.ap(999,999)
s.push(C.r(n,n,D.h,n,n,new C.u(D.o,n,n,new C.ay(o,o,o,o),n,n,D.k),n,q*(0.55+0.45*Math.sin((p+t*0.18)*3.141592653589793)),n,n,n,n,n,r))
D.c.v(l,s)}return C.M(l,D.j,n,D.d,D.E,0,n,n)},
$S:223}
A.cAp.prototype={
$0(){return this.a.w=!0},
$S:0}
A.cAq.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!1},
$S:0}
A.cAs.prototype={
$1(d){var w=this.a
return D.b.k(d.b.toLowerCase(),w)||D.b.k(d.c.toLowerCase(),w)||D.b.k(d.d.toLowerCase(),w)||D.c.aO(d.f,new A.cAr(w))},
$S:1182}
A.cAr.prototype={
$1(d){return D.b.k(d.toLowerCase(),this.a)},
$S:1}
A.cAx.prototype={
$0(){C.ad(this.a,!1).aH(null)
return null},
$S:0}
A.cAy.prototype={
$1(d){return this.a.l(new A.cAw())},
$S:3}
A.cAw.prototype={
$0(){},
$S:0}
A.cAz.prototype={
$0(){C.ue()
var w=this.a
w.l(new A.cAv(w,this.b))
w.CA()},
$S:0}
A.cAv.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.cAA.prototype={
$1(d){var w=this.a
w.l(new A.cAu())
w.CA()},
$S:3}
A.cAu.prototype={
$0(){},
$S:0}
A.cAB.prototype={
$0(){C.ue()
var w=this.a
w.l(new A.cAt(w,this.b))
w.CA()},
$S:0}
A.cAt.prototype={
$0(){var w=this.b
this.a.gRl().sd0(0,w)
return w},
$S:0}
A.cAC.prototype={
$0(){var w,v,u
C.vN()
w=this.a
v=w.gCg()
u=D.b.q(w.gRl().a.a)
w=w.r
if(w.length===0)w=null
C.ad(this.b,!1).aH(new A.aCl(v,u,w))},
$S:0}
A.cdP.prototype={
$1(d){return D.b.aN(D.m.n(d),2,"0")},
$S:32}
A.cdQ.prototype={
$0(){C.ad(this.a,!1).aH(null)
return null},
$S:0}
A.cdS.prototype={
$2(d,e){return D.z},
$S:12}
A.cdR.prototype={
$2(d,e){var w=null,v=this.a.c[e],u=v.a==="professor",t=u?R.ev:D.o.j(0.1),s=C.p(16),r=u?"Professor":"Voc\xea",q=new C.aL(C.iu(v.c,0),0,!1)
return C.r(w,C.x(C.a([C.d((r+" \xb7 "+(D.b.aN(D.m.n(C.j4(q)),2,"0")+":"+D.b.aN(D.m.n(C.kx(q)),2,"0"))).toUpperCase(),w,w,w,w,w,B.dUe,w,w,w),D.aa,new V.jv(C.d(v.b,w,w,w,w,w,B.e3D,w,w,w),w)],x.p),D.n,w,D.d,D.e,0,D.i),D.h,w,w,new C.u(t,w,w,s,w,w,D.k),w,w,w,w,D.ek,w,w,w)},
$S:156}
A.cdT.prototype={
$0(){var w=this.a
return w.OB(this.b,A.ePw(w.c),w.gaFy()+".pdf","application/pdf")},
$S:0}
A.cdU.prototype={
$0(){var w=this.a
return w.OB(this.b,new Uint8Array(C.jb(D.d0.bF(A.ecQ(w.c)))),w.gaFy()+".txt","text/plain")},
$S:0}
A.cdV.prototype={
$0(){var w=0,v=C.l(x.H),u=this,t
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:H.ps()
w=2
return C.b(C.nL(new C.mv(A.ecQ(u.a.c))),$async$$0)
case 2:t=u.b
if(t.e!=null)t.a_(x.aU).f.aJ(B.dQk)
return C.j(null,v)}})
return C.k($async$$0,v)},
$S:2}
A.dK2.prototype={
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
$S:1184}
A.cpH.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new A.cpG(w,d))},
$S:z+66}
A.cpG.prototype={
$0(){var w=this.a.r,v=this.b
D.c.cY(w,new A.cpE(v))
w.push(v)},
$S:0}
A.cpE.prototype={
$1(d){return d.a===this.a.a},
$S:z+27}
A.cpI.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new A.cpF(w,d))},
$S:3}
A.cpF.prototype={
$0(){return D.c.cY(this.a.r,new A.cpD(this.b))},
$S:0}
A.cpD.prototype={
$1(d){return d.a===this.a},
$S:z+27}
A.cpt.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.cps.prototype={
$0(){return this.a.x=this.b},
$S:0}
A.cpw.prototype={
$0(){return this.a.x=this.b},
$S:0}
A.cpx.prototype={
$1(d){var w=null,v=C.d("Isso chama o modelo "+this.b+" pelo Firebase AI Logic e pode gastar quota ou custo do projeto Google. Limite local: "+this.a.z+" de "+this.c+" chamadas hoje neste aparelho. Os cards locais continuam disponiveis sem gastar quota.",w,w,w,w,w,w,w,w,w)
return Aw.nC(C.a([C.dq(Ax.o_,w,w,w,new A.cpu(d),w,w),C.cp(B.elf,w,new A.cpv(d),w)],x.p),w,v,w,w,B.eln)},
$S:z+68}
A.cpu.prototype={
$0(){C.ad(this.a,!1).aH(!1)
return null},
$S:0}
A.cpv.prototype={
$0(){C.ad(this.a,!1).aH(!0)
return null},
$S:0}
A.cpy.prototype={
$0(){var w=this.a
w.y=!0
w.x="Chamando Firebase AI com confirmacao. Aguarde os cards."},
$S:0}
A.cpz.prototype={
$0(){var w=this.a.a===0?"O modelo respondeu sem cards A2UI validos. Mantive os cards locais. "+D.c.a3(this.c," "):"Cards gerados pelo Firebase AI e renderizados pelo A2UI. Confira o conteudo na lei antes de confiar."
this.b.x=w},
$S:0}
A.cpA.prototype={
$0(){this.a.x="Erro detalhado no Firebase AI: "+C.n(this.b)+". Nenhum card local foi apagado. Confira Firebase, App Check, modelo no Remote Config e quota do projeto."},
$S:0}
A.cpB.prototype={
$0(){return this.a.y=!1},
$S:0}
A.cpC.prototype={
$0(){return C.dp(this.a)},
$S:0}
A.dD9.prototype={
$1(d){return C.ua(D.w,new A.a9X(this.a,this.b,null),0.92,null)},
$S:209}
A.dKw.prototype={
$1(d){var w=new C.aL(C.iu(d,0),0,!1)
return D.b.aN(D.m.n(C.j4(w)),2,"0")+":"+D.b.aN(D.m.n(C.kx(w)),2,"0")},
$S:32}
A.dKv.prototype={
$1(d){var w=C.n(this.a.$1(d.c)),v=d.a==="professor"?"Professor":"Voc\xea"
return"["+w+"] "+v+": "+d.b},
$S:z+69}
A.dLl.prototype={
$1(d){return D.b.aN(D.m.n(d),2,"0")},
$S:32}
A.dLo.prototype={
$1(d){var w=new C.aL(C.iu(d,0),0,!1),v=this.a
return C.n(v.$1(C.j4(w)))+":"+C.n(v.$1(C.kx(w)))},
$S:32}
A.dLm.prototype={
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
A.dLs.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=C.a([],x.s)
for(w=d.split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){for(t=D.b.dt(w[u],C.S("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,C.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}while(r.length>e){m.push(D.b.Z(r,0,e))
r=D.b.az(r,e)}}m.push(r)}return m},
$S:526}
A.dLq.prototype={
$0(){this.b.push(C.a([],x.s))
this.a.a=48},
$S:0}
A.dLp.prototype={
$4$cinza$negrito$tamanho(d,e,f,g){var w=D.c.gal(this.b),v=f?"F2":"F1"
w.push("BT /"+v+" "+C.n(g)+" Tf "+C.n(e/255)+" g 48 "+(842-this.a.a)+" Td ("+C.n(this.c.$1(d))+") Tj ET")},
$1(d){return this.$4$cinza$negrito$tamanho(d,25,!1,11.5)},
$2$tamanho(d,e){return this.$4$cinza$negrito$tamanho(d,25,!1,e)},
$3$cinza$tamanho(d,e,f){return this.$4$cinza$negrito$tamanho(d,e,!1,f)},
$S:1187}
A.dLr.prototype={
$1(d){return this.a.push(D.fv.bF(d))},
$S:3}
A.dLn.prototype={
$1(d){return this.a.E(0,D.fv.bF(d))},
$S:3}
A.bgq.prototype={
$1(d){return d instanceof A.uP&&d.a!==!0},
$S:z+70}
A.bgr.prototype={
$1(d){return d.a!==!0},
$S:z+71}
A.bgs.prototype={
$1(d){return d.c},
$S:z+72}
A.b3Q.prototype={
$0(){var w=0,v=C.l(x.R),u,t=this,s,r,q,p,o,n
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:q=x.N
p=C.H(q,q)
o=t.a
if(o==null)o=t.b.X0(x.r)
q=t.b
q.X0(x.kL)
p.m(0,"x-goog-api-client","gl-dart/5.3.0 fire/5.3.0")
w=o!=null?3:4
break
case 3:w=t.d?5:7
break
case 5:w=8
return C.b(o.gafA().AA(),$async$$0)
case 8:w=6
break
case 7:w=9
return C.b(o.X2(),$async$$0)
case 9:case 6:s=e
if(s!=null)p.m(0,"X-Firebase-AppCheck",s)
case 4:q=q.a
r=q.gaST()
if(r)p.m(0,"X-Firebase-AppId",q.b.b)
n=p
w=10
return C.b(A.dVC(),$async$$0)
case 10:n.v(0,e)
u=p
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$$0,v)},
$S:471}
A.b7V.prototype={
$1(d){return d.aE()},
$S:z+73}
A.dLe.prototype={
$0(){var w=this.a
C.n(w)
return new A.RC(w,!1,null)},
$S:z+74}
A.b9S.prototype={
$1(d){return d.aE()},
$S:z+76}
A.be8.prototype={
$0(){var w=this.a,v=new A.I_(w,w.a.a,"plugins.flutter.io/firebase_app_check")
w.c98(v,new A.be7(),x.r)
return v},
$S:z+77}
A.be7.prototype={
$1(d){return d.a0f()},
$S:z+78}
A.bpb.prototype={
$0(){return new A.a2M(this.a.a.a)},
$S:z+79}
A.bpa.prototype={
$1(d){var w,v=$.dQP.h(0,this.b.a.a)
if(!this.a.e&&v!=null){w=d
v.E(0,C.bh(J.w(w,"token")))}},
$S:45}
A.bpc.prototype={
$0(){return A.erA(this.a)},
$S:z+80}
A.be_.prototype={
$1(d){var w=0,v=C.l(x.W),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$$1=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.a.ab8(),$async$$1)
case 7:q=f
n=A.dWT(null,q)
u=n
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
n=C.a1(l)
if(n instanceof C.hO){p=n
u=A.dWT(p,null)
w=1
break}else{o=n
n=A.dWT(new C.hO("error",J.a3(o),null,null),null)
u=n
w=1
break}w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$$1,v)},
$S:1188}
A.bk8.prototype={
$1(d){return"default"},
$S:7}
A.brh.prototype={
$1(d){return d.Q},
$S:z+28}
A.bri.prototype={
$1(d){return d.ax},
$S:z+28}
A.brj.prototype={
$0(){},
$S:0}
A.dNH.prototype={
$1(d){return A.dVm(A.ecC(d))},
$S:24}
A.dNI.prototype={
$1(d){return A.dVm(A.dV0(d))},
$S:24}
A.dNJ.prototype={
$1(d){return"fallback"},
$S:24}
A.dHG.prototype={
$1(d){return C.en(d)!=null&&C.en(d+"T00:00:00Z")==null&&C.en("0000-01-01T"+d)==null},
$S:1}
A.dHH.prototype={
$1(d){var w=C.a(d.split("."),x.s)
if(w.length!==4)return!1
return D.c.cG(w,new A.dHF())},
$S:1}
A.dHF.prototype={
$1(d){var w=C.b7(d,null)
return w!=null&&w>=0&&w<=255},
$S:1}
A.dHI.prototype={
$1(d){var w
try{C.dS5(d,0,null)
return!0}catch(w){return!1}},
$S:1}
A.bl7.prototype={
$1(d){if(C.hA(d))return d
return x.G.a(d)},
$S:1189}
A.brm.prototype={
$2(d,e){return new C.aV(C.be(d),J.dw(x.j.a(e),x.N),x.cW)},
$S:1190}
A.bBT.prototype={
$2(d,e){var w,v,u,t
if(C.hA(e)){C.be(d)
w=x.N
v=x.X
if(e)u=C.H(w,v)
else{t=x.z
u=C.a5(["not",C.H(t,t)],w,v)}return new C.aV(d,u,x.fE)}return new C.aV(C.be(d),x.G.a(e),x.fE)},
$S:1191}
A.bBM.prototype={
$2(d,e){if(C.bh(J.w(d,"$id"))!=null)this.a.b.m(0,e.F0(),d)},
$S:1192}
A.bBL.prototype={
$2$isRootOfResource(d,e){var w,v,u=this,t=u.a
if(t.a!=null)return
if(x.G.b(d)){w=u.b
if(w.k(0,d))return
w.E(0,d)
if(!e&&C.bh(J.w(d,"$id"))!=null)return
w=J.P(d)
v=u.c
if(C.bh(w.h(d,"$anchor"))===v||C.bh(w.h(d,"$dynamicAnchor"))===v){t.a=d
return}for(t=J.aj(w.gev(d));t.t();)u.$2$isRootOfResource(t.gC(t),!1)}else if(x.j.b(d))for(t=J.aj(d);t.t();)u.$2$isRootOfResource(t.gC(t),!1)},
$S:527}
A.dCE.prototype={
$1(d){A.eaH(d,this.a.a,this.b)},
$S:282}
A.dCD.prototype={
$1(d){var w,v,u,t
for(w=J.aj(d),v=x.G,u=this.a;w.t();){t=w.gC(w)
if(v.b(t))u.$1(t)}},
$S:424}
A.bBO.prototype={
$1(d){return $.b0_().$2(this.a,d)},
$S:19}
A.bBQ.prototype={
$1(d){return d.c===this.a},
$S:z+29}
A.bBR.prototype={
$1(d){return D.c.h9(B.af4,new A.bBP(d))},
$S:z+83}
A.bBP.prototype={
$1(d){return d.c===this.a},
$S:z+29}
A.bBS.prototype={
$1(d){return d.c},
$S:z+84}
A.bBN.prototype={
$2$isRootOfResource(d,e){var w,v=this,u=v.a
if(u.a!=null)return
if(x.G.b(d)){w=v.b
if(w.k(0,d))return
w.E(0,d)
if(!e&&C.bh(J.w(d,"$id"))!=null)return
w=J.P(d)
if(C.bh(w.h(d,"$dynamicAnchor"))===v.c){u.a=d
return}for(u=J.aj(w.gev(d));u.t();)v.$2$isRootOfResource(u.gC(u),!1)}else if(x.j.b(d))for(u=J.aj(d);u.t();)v.$2$isRootOfResource(u.gC(u),!1)},
$S:527}
A.bTb.prototype={
$1(d){return d.b===J.w(this.a,"error")},
$S:z+85}
A.bTc.prototype={
$1(d){return'["'+d+'"]'},
$S:7}
A.bbO.prototype={
$0(){var w=this.a
if($.nv!==w)A.eTa()
w.aOT()
$.nv=this.b
if(((w.e&=4294967294)&8)!==0)w.ang()
A.dH5()
return null},
$S:0}
A.bwU.prototype={
$0(){this.a.gare()},
$S:11}
A.bwV.prototype={
$0(){var w=this.a,v=w.gB(w),u=$.nv
$.nv=null
try{this.b.$1(v)}finally{$.nv=u}},
$S:11}
A.bwW.prototype={
$0(){this.a.gaqN()},
$S:11};(function aliases(){var w=A.lI.prototype
w.b2O=w.u
w=A.ap_.prototype
w.b5Y=w.p
w=A.ap7.prototype
w.b63=w.p
w=A.ass.prototype
w.b19=w.aE
w=A.nd.prototype
w.B9=w.aE})();(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_1i,t=a.installInstanceTearOff,s=a.installStaticTearOff,r=a._static_0,q=a._instance_0u,p=a._static_2
w(A,"eQ2","eEv",86)
w(A,"edB","e8o",18)
w(A,"eMG","eO_",18)
w(A,"eMF","x1",88)
v(A.atx.prototype,"gc7d","c7e",67)
var o
u(o=A.aDZ.prototype,"gc26","c27",7)
v(o,"gbJ6","bJ7",22)
t(A.ta.prototype,"gaVF",0,1,function(){return{subject:"Item"}},["$2$subject","$1"],["LF","re"],"i4<1,j1>(c?{subject:c})",0,0)
v(A.lC.prototype,"gaQG","lQ",96)
w(A,"eQl","eFB",1)
w(A,"eQm","eFC",1)
w(A,"edA","b_4",5)
w(A,"edz","dzX",5)
w(A,"edx","dzU",5)
w(A,"edy","dzV",5)
w(A,"edw","dTX",5)
w(A,"eQ0","ezb",91)
w(A,"eKJ","dBW",19)
w(A,"eLm","au2",19)
w(A,"ebA","eDV",18)
w(A,"eMO","dC0",19)
w(A,"eMM","eFN",1)
w(A,"eMN","eFW",1)
w(A,"eca","eFO",1)
w(A,"eML","eFI",1)
v(A.awd.prototype,"gbD6","bD7",12)
v(o=A.a9J.prototype,"gbJG","bJH",23)
v(o,"gbJI","bJJ",24)
w(A,"eQC","dUL",30)
w(A,"eKK","dTy",94)
w(A,"ecD","eHL",95)
s(A,"eT1",4,null,["$4"],["eJy"],2,0)
s(A,"eLK",1,null,["$3","$1","$2"],["dPR",function(d){return A.dPR(d,!1,!0)},function(d,e){return A.dPR(d,e,!0)}],97,0)
r(A,"eQ1","dKZ",98)
q(o=A.amQ.prototype,"gbGQ","R3",4)
q(o,"gb9A","b9B",8)
q(o,"gbbN","bbO",8)
q(o,"gbo4","BU",4)
q(o,"gbo7","BV",4)
v(o,"gbHU","aiw",24)
q(o,"gauJ","G9",4)
q(o,"gbac","auM",8)
v(o=A.aj4.prototype,"gbc2","bc3",64)
q(o,"gbqT","C5",4)
t(o,"gbqV",0,0,null,["$2$instrucaoSistema$pedido"],["HF"],65,0,0)
p(A,"eds","dF4",99)
w(A,"dDE","eGQ",100)
w(A,"eaP","eGJ",101)
w(A,"eIR","eGL",102)
w(A,"eIS","eGM",103)
w(A,"eIT","eGU",104)
w(A,"ebl","ePr",105)
w(A,"eIU","eGI",106)
w(A,"eaQ","eGS",107)
v(A.aup.prototype,"gc7h","c7i",113)
w(A,"eOQ","aYj",30)
w(A,"ed0","esa",108)
w(A,"eNN","dV0",109)
w(A,"eNM","eI2",9)
w(A,"eNO","dVm",9)
w(A,"eNP","ecC",9)
w(A,"eNQ","eO7",9)
r(A,"rn","eEe",0)
r(A,"mj","eCW",0)
r(A,"k8","eCO",0)
r(A,"Uc","eCR",0)
r(A,"dW8","eCS",0)
r(A,"ePB","eD1",0)
r(A,"ePC","eD7",0)
r(A,"dLz","eD9",0)
r(A,"dLA","eDh",0)
r(A,"edi","eE0",0)
r(A,"ePD","eE1",0)
r(A,"ePE","eE2",0)
r(A,"b_f","eEr",0)
r(A,"edh","eDw",0)
r(A,"dW9","eEK",0)
r(A,"ePG","eEN",0)
r(A,"edj","eFd",0)
r(A,"ePF","eEE",0)
r(A,"ePH","eG0",0)
r(A,"dW7","eCP",0)
r(A,"ePI","eGi",0)
r(A,"ePJ","eGj",0)
r(A,"ePK","eGr",0)
r(A,"ePM","eGv",0)
r(A,"ePN","eGW",0)
r(A,"edk","eH4",0)
r(A,"ePL","eGs",0)
r(A,"edl","eHs",0)
r(A,"ePO","eHI",0)
r(A,"ePP","eHK",0)
w(A,"ePQ","eOn",7)
w(A,"eMu","eFY",7)
w(A,"eMt","eFD",7)
q(A.auO.prototype,"geg","p",8)
s(A,"eJU",4,null,["$4"],["eJt"],2,0)
s(A,"eK3",4,null,["$4"],["eJu"],2,0)
s(A,"eKG",4,null,["$4"],["eJv"],2,0)
s(A,"eLG",4,null,["$4"],["eJw"],2,0)
s(A,"eSf",4,null,["$4"],["eJx"],2,0)
r(A,"eS3","b_B",112)
p(A,"eLU","dGv",75)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(C.Q,[A.mJ,A.bjR,A.bjQ,A.a54,A.UY,A.duV,A.cxi,A.boW,A.bsJ,A.bwh,A.bHs,A.PR,A.Hx,A.b09,A.b0i,A.abw,A.aHZ,A.lE,A.l8,A.i4,A.aKQ,A.c2z,A.b8C,A.On,A.b6M,A.atx,A.pm,A.bBf,A.aDZ,A.b9h,A.mn,A.H2,A.Up,A.a4a,A.a42,A.a43,A.bAp,A.arp,A.b0h,A.aE_,A.Us,A.ta,A.ib,A.bd4,A.aRW,A.l6,A.hT,A.rd,A.lC,A.uD,A.b7t,A.aAK,A.fJ,A.j5,A.YD,A.ab0,A.cpQ,A.cAD,A.RG,A.bTf,A.xK,A.ayk,A.b7m,A.j2,A.c05,A.la,A.aNa,A.a0N,A.bUy,A.ciI,A.a01,A.aeD,A.kn,A.nK,A.awd,A.aiK,A.a9J,A.lI,A.bcT,A.bB1,A.tW,A.Dg,A.Sb,A.cxv,A.a_L,A.XV,A.arn,A.Qp,A.po,A.rB,A.aCl,A.WC,A.aaF,A.bSX,A.Ni,A.bCS,A.WG,A.Ov,A.bi6,A.a_K,A.bSS,A.Q7,A.at7,A.Vs,A.P9,A.ass,A.dSi,A.cfa,A.b3P,A.bj8,A.xs,A.nd,A.aup,A.avw,A.axk,A.aEY,A.aCJ,A.aAv,A.aCI,A.avx,A.bH1,A.b0Q,A.b1i,A.bdZ,A.a8s,A.VT,A.avz,A.bTY,A.au7,A.XF,A.brf,A.ayI,A.brg,A.bI2,A.aBP,A.bBI,A.bBJ,A.bBK,A.ae7,A.mp,A.ti,A.Qo,A.aI0,A.aJT,A.aCV,A.b42,A.axV,A.bqL,A.qU,A.alf])
u(C.cK,[A.bW0,A.b6d,A.b0a,A.dxF,A.bA5,A.dEw,A.dEu,A.dEo,A.dEp,A.dEq,A.dEr,A.dEs,A.dEg,A.dEe,A.dEf,A.dEh,A.b6m,A.b6q,A.b6u,A.b6v,A.b7q,A.b7r,A.b9n,A.b9o,A.dBk,A.dHy,A.dG3,A.dG4,A.boz,A.boL,A.boF,A.boN,A.boQ,A.b91,A.b8M,A.b8N,A.b90,A.b8Z,A.b8W,A.bgM,A.bgG,A.dC1,A.dC2,A.br2,A.bqZ,A.dG6,A.dGU,A.c88,A.dxw,A.dkz,A.dl5,A.dkC,A.dko,A.dkn,A.ckv,A.cdS,A.cdR,A.dLs,A.brm,A.bBT,A.bBM])
u(C.c0,[A.bW1,A.bW2,A.bcP,A.b0b,A.b0c,A.dE4,A.dM1,A.dxG,A.dxE,A.dG1,A.dG2,A.bAo,A.bA2,A.bA3,A.bA_,A.bA4,A.dCm,A.dyD,A.dGa,A.dHD,A.dHC,A.dEv,A.dEt,A.dEj,A.dEk,A.dEl,A.dEm,A.dEn,A.dM2,A.dyU,A.dCl,A.dHB,A.dHA,A.dEi,A.b6l,A.b6o,A.b6i,A.b6j,A.b6t,A.b6s,A.b6r,A.b6k,A.b6n,A.bga,A.b7s,A.bJO,A.bJP,A.b9j,A.b9l,A.b9m,A.b9i,A.dBl,A.dyg,A.dz9,A.bJQ,A.dyI,A.bd5,A.b0k,A.b0d,A.b0g,A.b0e,A.byq,A.bTg,A.boS,A.boI,A.boG,A.boO,A.boR,A.boB,A.boA,A.bow,A.box,A.boy,A.boM,A.boD,A.b7n,A.b9d,A.b8J,A.b8K,A.b8L,A.b9b,A.b9c,A.b8F,A.b8G,A.b8I,A.b8O,A.b8Q,A.b8X,A.b8Y,A.b9_,A.b8R,A.b8T,A.b8U,A.b8V,A.b9f,A.b8P,A.dyo,A.dyp,A.dGG,A.dGH,A.b6f,A.b6g,A.b6e,A.bh_,A.bgO,A.bgz,A.bgA,A.bgB,A.bgJ,A.bgC,A.bgD,A.bgx,A.bgy,A.bgE,A.bgK,A.bgF,A.bgH,A.bgQ,A.bgR,A.bgS,A.bgT,A.bgU,A.bgV,A.bgP,A.bgW,A.bgX,A.bgY,A.bgZ,A.bgv,A.bgu,A.dA9,A.br6,A.br7,A.br5,A.bqX,A.bqM,A.bqO,A.bqR,A.br_,A.br1,A.br0,A.bqY,A.dyM,A.dC5,A.dCy,A.bB5,A.bBa,A.bB8,A.bB2,A.bB3,A.bB4,A.dLW,A.dG7,A.dG8,A.dCs,A.dy4,A.dG9,A.bsQ,A.bsS,A.bsV,A.bsR,A.bsW,A.bUp,A.c87,A.c89,A.c8a,A.dN2,A.dN3,A.dB4,A.dB5,A.dB6,A.dzY,A.dyN,A.dEI,A.dEH,A.dEG,A.ckg,A.ckf,A.bZx,A.dJA,A.bGq,A.dlx,A.dl7,A.dl8,A.dla,A.dkH,A.dkJ,A.dk5,A.dk4,A.dkR,A.dk6,A.dkY,A.dkZ,A.dkX,A.dkP,A.dkb,A.dk2,A.dkd,A.dlw,A.dlv,A.dlh,A.dll,A.dkN,A.dkL,A.dkM,A.dkK,A.dkO,A.dlp,A.dlq,A.dkm,A.cAs,A.cAr,A.cAy,A.cAA,A.cdP,A.dK2,A.cpH,A.cpE,A.cpI,A.cpD,A.cpx,A.dD9,A.dKw,A.dKv,A.dLl,A.dLo,A.dLm,A.dLp,A.dLr,A.dLn,A.bgq,A.bgr,A.bgs,A.b7V,A.b9S,A.be7,A.bpa,A.be_,A.bk8,A.brh,A.bri,A.dNH,A.dNI,A.dNJ,A.dHG,A.dHH,A.dHF,A.dHI,A.bl7,A.bBL,A.dCE,A.dCD,A.bBO,A.bBQ,A.bBR,A.bBP,A.bBS,A.bBN,A.bTb,A.bTc])
u(C.ck,[A.bW3,A.cxk,A.cxj,A.cxl,A.bsL,A.bsK,A.bAm,A.bAn,A.bA0,A.bA1,A.bAh,A.bAi,A.bAj,A.bAk,A.bAc,A.bAd,A.bAe,A.bAf,A.bAa,A.bAb,A.bAg,A.bAl,A.bA6,A.bA7,A.bA8,A.bA9,A.dHE,A.b9p,A.b9q,A.bJR,A.bJS,A.bJT,A.dzW,A.boV,A.boU,A.boT,A.boC,A.boK,A.boJ,A.boE,A.boP,A.bov,A.bou,A.b9e,A.b95,A.b96,A.b97,A.b98,A.b94,A.b93,A.b92,A.b9a,A.b99,A.b8H,A.b8E,A.b8D,A.b9g,A.b8S,A.bgw,A.bgI,A.bgL,A.bgN,A.bqQ,A.bqP,A.br8,A.br4,A.br9,A.bqT,A.bqU,A.bqV,A.bqW,A.bqS,A.br3,A.bqN,A.bB7,A.bB6,A.bB9,A.bsU,A.dC4,A.dC3,A.bZy,A.bGp,A.bGr,A.b9z,A.dlc,A.dkA,A.dl9,A.dl6,A.dk_,A.dkI,A.dl4,A.dl3,A.dl2,A.dk3,A.dkQ,A.dkD,A.dke,A.dkF,A.dkG,A.dk7,A.dk8,A.dk9,A.dka,A.dls,A.dlt,A.dkE,A.dlb,A.dkU,A.dkV,A.dkW,A.dkS,A.dkT,A.dl_,A.dl0,A.dl1,A.dkc,A.dk0,A.dk1,A.dlu,A.dli,A.dlj,A.dlk,A.dlm,A.dlo,A.dlr,A.dln,A.dks,A.dkt,A.dku,A.dkv,A.dkr,A.dkw,A.dkx,A.dkp,A.dkq,A.dky,A.dkB,A.dki,A.dkj,A.dkh,A.dkk,A.dkl,A.dkg,A.dkf,A.dle,A.dld,A.dlf,A.dlg,A.cAp,A.cAq,A.cAx,A.cAw,A.cAz,A.cAv,A.cAu,A.cAB,A.cAt,A.cAC,A.cdQ,A.cdT,A.cdU,A.cdV,A.cpG,A.cpF,A.cpt,A.cps,A.cpw,A.cpu,A.cpv,A.cpy,A.cpz,A.cpA,A.cpB,A.cpC,A.dLq,A.b3Q,A.dLe,A.be8,A.bpb,A.bpc,A.brj,A.bbO,A.bwU,A.bwV,A.bwW])
u(A.bjR,[A.b9X,A.bd3])
t(A.b9W,A.bjQ)
t(A.b9Y,A.bsJ)
t(A.b9Z,A.bwh)
t(A.En,A.bHs)
u(A.En,[A.FF,A.a4_])
t(A.Ja,A.PR)
t(A.j1,A.lE)
u(A.j1,[A.asv,A.a12])
u(C.fk,[A.xb,A.arF,A.uH,A.jZ,A.Uy,A.PV,A.XE,A.D_,A.acY,A.RF,A.Ho,A.xH,A.Ow,A.lD,A.HE,A.P4,A.att,A.XI,A.bKw,A.y5,A.oA,A.hb])
u(A.mn,[A.pn,A.C0,A.Lh,A.Ah,A.zZ,A.MP])
u(A.bAp,[A.Wf,A.aBq])
u(A.hT,[A.lY,A.Un,A.mm,A.Ur,A.a3Z,A.zG,A.pa])
t(A.H1,A.zG)
u(A.lY,[A.Uq,A.a41])
u(A.uD,[A.wp,A.w_,A.DU])
u(A.j5,[A.xx,A.qk,A.ud,A.w3,A.qg,A.xr,A.vn,A.uE])
u(A.RG,[A.aFb,A.aFc])
u(A.xK,[A.VN,A.a_I,A.a_J,A.VY,A.V7,A.a49])
t(A.aRX,A.H1)
t(A.a0_,A.lI)
u(C.X,[A.a44,A.agX,A.Pf,A.afG,A.KT,A.a1J,A.a1w,A.T9,A.a9X])
u(C.a7,[A.aWu,A.aWJ,A.aWV,A.aWA,A.aXF,A.ap7,A.ap_,A.aSm,A.aj4])
t(A.aFI,A.aWu)
u(C.a_,[A.aRK,A.a0Y])
t(A.aKR,A.aWJ)
u(C.cN,[A.Vq,A.a7m,A.ad1])
t(A.a9H,C.z)
t(A.jJ,A.l8)
t(A.aNJ,A.aWV)
t(A.aHY,A.aWA)
t(A.amQ,A.aXF)
t(A.aeV,C.kq)
t(A.aPn,A.ap7)
t(A.aNU,A.ap_)
t(A.bgt,A.ass)
t(A.b3N,A.b3P)
t(A.dQl,A.b3N)
u(A.nd,[A.RC,A.uP,A.axc,A.aw8,A.avn,A.avb,A.ats])
u(C.avG,[A.avv,A.I_])
t(A.b0V,A.b0Q)
t(A.b1j,A.b1i)
t(A.a2M,A.bdZ)
t(A.P6,C.avA)
t(A.csM,C.Zu)
t(A.bTZ,A.bTY)
t(A.IM,C.w2)
t(A.afK,A.aI0)
t(A.a62,A.afK)
t(A.auO,A.aJT)
t(A.aCW,A.aCV)
t(A.Ez,A.alf)
w(A.aWu,A.Qp)
w(A.aWJ,A.Qp)
w(A.aWA,A.Qp)
w(A.aWV,A.Qp)
v(A.ap_,C.er)
v(A.ap7,C.er)
w(A.aXF,C.h1)
w(A.aI0,A.axV)
w(A.afK,A.qU)
w(A.aJT,A.axV)
w(A.alf,A.qU)})()
C.bE(b.typeUniverse,JSON.parse('{"dZf":{"f9":["dZf"]},"mJ":{"f9":["dZf"]},"FF":{"En":[],"PR":[]},"Ja":{"PR":[]},"a4_":{"En":[]},"asv":{"j1":[],"lE":[]},"j1":{"lE":[]},"e_n":{"bI6":[]},"zZ":{"mn":[]},"pn":{"mn":[]},"C0":{"mn":[]},"Lh":{"mn":[]},"Ah":{"mn":[]},"MP":{"mn":[]},"hT":{"bv":[]},"lY":{"hT":[],"bv":[]},"mm":{"hT":[],"bv":[]},"Un":{"hT":[],"bv":[]},"Ur":{"hT":[],"bv":[]},"a3Z":{"hT":[],"bv":[]},"zG":{"hT":[],"bv":[]},"H1":{"hT":[],"bv":[]},"pa":{"hT":[],"bv":[]},"Uq":{"lY":[],"hT":[],"bv":[]},"a41":{"lY":[],"hT":[],"bv":[]},"rd":{"bI6":[]},"jZ":{"f9":["jZ"]},"wp":{"uD":[]},"w_":{"uD":[]},"DU":{"uD":[]},"xx":{"j5":[]},"qk":{"j5":[]},"ud":{"j5":[]},"w3":{"j5":[]},"qg":{"j5":[]},"xr":{"j5":[]},"vn":{"j5":[]},"uE":{"j5":[]},"ab0":{"bv":[]},"aFb":{"RG":[]},"aFc":{"RG":[]},"VN":{"xK":[]},"a_I":{"xK":[]},"a_J":{"xK":[]},"VY":{"xK":[]},"V7":{"xK":[]},"a49":{"xK":[]},"a12":{"j1":[],"lE":[]},"j2":{"mZ":["1"]},"e6g":{"bI6":[]},"a0N":{"bv":[]},"a44":{"X":[],"m":[]},"aFI":{"a7":["a44"]},"aRK":{"a_":[],"m":[]},"agX":{"X":[],"m":[]},"aKR":{"a7":["agX"]},"Vq":{"cN":[],"cO":[],"m":[]},"jJ":{"l8":[]},"a9H":{"z":["c"],"w2":[],"c1":[],"z.T":"c"},"a7m":{"cN":[],"cO":[],"m":[]},"Pf":{"X":[],"m":[]},"afG":{"X":[],"m":[]},"aNJ":{"a7":["Pf"]},"aHY":{"a7":["afG"]},"ad1":{"cN":[],"cO":[],"m":[]},"po":{"f9":["po"]},"a1J":{"X":[],"m":[]},"a1w":{"X":[],"m":[]},"T9":{"X":[],"m":[]},"a0Y":{"a_":[],"m":[]},"KT":{"X":[],"m":[]},"amQ":{"a7":["KT"],"h1":[]},"aeV":{"b6":[]},"aPn":{"a7":["a1J"]},"aNU":{"a7":["a1w"]},"aSm":{"a7":["T9"]},"a9X":{"X":[],"m":[]},"aj4":{"a7":["a9X"]},"RC":{"nd":[]},"uP":{"nd":[]},"axc":{"nd":[]},"aw8":{"nd":[]},"avn":{"nd":[]},"avb":{"nd":[]},"ats":{"nd":[]},"avw":{"bv":[]},"axk":{"bv":[]},"aEY":{"bv":[]},"aCJ":{"bv":[]},"aAv":{"bv":[]},"aCI":{"bv":[]},"avx":{"bv":[]},"IM":{"w2":[],"c1":[]},"eul":{"bv":[]},"aBP":{"bv":[]},"Qo":{"bv":[]},"a62":{"qU":["1"]},"Ez":{"qU":["1"]},"ekT":{"cN":[],"cO":[],"m":[]}}'))
C.aVY(b.typeUniverse,JSON.parse('{"e_n":1,"lI":1,"a0_":1,"Qp":1,"afK":1,"aCV":1,"aCW":1,"alf":1}'))
var y={N:" names a catalogId, but '@index' is a system function and belongs to no catalog.",u:" names an unknown system function. The '@' namespace is reserved; only '@index' is defined.",Y:"' cannot be called by agent (allowedCallers is rendererOnly).",P:"' cannot be called by renderer (allowedCallers is agentOnly).",W:"' exceeds maximum allowed arguments count (1000)",R:"' in v1.0 dynamic object. Reserved keys must be in ",C:", or escaped with prefix doubling (e.g. '@",V:"A voz do Professor chegou, mas o aparelho ou navegador bloqueou a reprodu\xe7\xe3o. Toque em Ouvir a voz para liberar o som.",X:"An error occurred during function execution.",K:"Entre na sua conta para conversar com o Professor.",o:"Maximum dynamic value nesting depth exceeded (1000).",v:"The relative weight of this component within a Row or Column. This is similar to the CSS 'flex-grow' property. Note: this may ONLY be set when the component is a direct descendant of a Row or Column.",J:"Unrecognized reserved protocol directive '",F:"^[+-]?(?:[0-9]+\\.?[0-9]*|\\.[0-9]+)(?:[eE][+-]?[0-9]+)?$",G:"assets/images/professor/hero-justice.webp",w:"common_types.json#/$defs/AccessibilityAttributes",a:"https://direitoprime.com.br/catalogos/professor-genui-v1.json",l:"https://json-schema.org/draft/2020-12/schema",H:"https://json-schema.org/draft/2020-12/vocab/validation"}
var x=(function rtii(){var w=C.K
return{mr:w("@<c>"),v:w("l6"),p6:w("H2"),bI:w("ekT"),e:w("jZ"),aj:w("arp"),i:w("mn"),q:w("m_<Q?>"),o:w("kn"),m4:w("zZ"),ho:w("Ni"),a4:w("Hx"),e_:w("i4<l8,lE>"),gx:w("nK"),nB:w("Vq"),hm:w("Vs"),T:w("fJ"),mc:w("l8"),bL:w("jJ"),fQ:w("pm"),jn:w("mZ<jJ>"),ht:w("tW"),m:w("a2<c,c>"),jk:w("a2<c,C>"),g8:w("a2<c,V<c,c>>"),J:w("a2<c,Q?>"),M:w("c5<c>"),dB:w("rB"),j6:w("VT"),aV:w("e_n<Q?>"),fY:w("au7"),aK:w("lC<a42>"),bo:w("lC<a43>"),du:w("lC<Us>"),iT:w("lC<pm>"),cj:w("lC<c>"),oO:w("lC<V<c,Q?>?>"),at:w("kP"),oP:w("a7m"),r:w("I_"),kL:w("eVy"),lW:w("kQ"),gY:w("rM"),h:w("j1"),e7:w("a9<L<Q?>>"),dj:w("a9<V<c,c>>"),_:w("a9<@>"),c4:w("a9<V<c,@>?>"),B:w("a9<~>"),hC:w("a9<~>([dOy?])"),io:w("WC"),kh:w("WG"),fg:w("J<@>"),w:w("q<l6>"),mu:w("q<jZ>"),mz:w("q<lY>"),k:w("q<mn>"),kb:w("q<mp>"),ds:w("q<dOQ>"),V:w("q<bw>"),fo:w("q<zZ>"),ko:w("q<Ni>"),fO:w("q<Hx>"),Q:w("q<i4<l8,lE>>"),k1:w("q<i4<jJ,j1>>"),I:w("q<fJ>"),Z:w("q<F>"),f9:w("q<jJ>"),jO:w("q<mZ<jJ>>"),od:w("q<xs>"),kC:w("q<rB>"),l2:w("q<Wf>"),oW:w("q<kP>"),hL:w("q<j1>"),iw:w("q<a9<~>>"),L:w("q<xK>"),kG:w("q<aQ>"),jf:w("q<oA>"),iK:w("q<L<mn>>"),dX:w("q<L<fJ>>"),l0:w("q<L<c>>"),fC:w("q<L<o>>"),ic:w("q<V<c,Q>>"),hq:w("q<V<c,c>>"),bV:w("q<V<c,@>>"),d:w("q<V<c,Q?>>"),hd:w("q<V<Q?,Q?>>"),ce:w("q<nd>"),eh:w("q<fj>"),ei:w("q<PR>"),j4:w("q<qU<Q?>>"),oc:w("q<+json,operations(V<c,Q?>,L<xK>)>"),m_:w("q<+(c,c)>"),c7:w("q<+(o,pm)>"),iR:w("q<+depth,value(o,Q?)>"),oh:w("q<+(Q?,C)>"),is:w("q<+(o?,pm)>"),eF:w("q<+id,index,refs,total(c,o,L<Dg>,o)>"),nY:w("q<+childIndex,expandedSize,height,id(o,o,o,c)>"),mg:w("q<+(mZ<l8>?,+(c,o?,c?),c,c)>"),n6:w("q<j5>"),fF:w("q<En>"),mG:w("q<eXO>"),s:w("q<c>"),gJ:w("q<ta<jJ>>"),mH:w("q<bl>"),j1:w("q<ib>"),p:w("q<m>"),gr:w("q<pX>"),ow:w("q<rd<a42>>"),ec:w("q<rd<a43>>"),il:w("q<rd<Us>>"),mD:w("q<rd<pm>>"),eE:w("q<rd<c>>"),dz:w("q<rd<V<c,Q?>?>>"),l4:w("q<aHZ>"),lL:w("q<e6g>"),n:w("q<U>"),t:w("q<o>"),o0:w("q<a9<~>?>"),c:w("q<Q?>"),kc:w("q<ib?>"),u:w("q<~()>"),kz:w("qC<l8,aKQ>"),gq:w("qC<j1,V<c,Q?>>"),h1:w("oA"),lj:w("L<mn>"),ew:w("L<Hx>"),l_:w("L<V<c,c>>"),j7:w("L<V<Q?,Q?>>"),bF:w("L<c>"),j:w("L<@>"),W:w("L<Q?>"),b7:w("AQ"),d7:w("aV<@,@>"),cW:w("aV<c,L<c>>"),fE:w("aV<c,V<c,Q?>>"),eB:w("aV<c,Q?>"),kF:w("aV<@,Q?>"),au:w("V<c,tW>"),lK:w("V<c,Q>"),pk:w("V<c,uD>"),R:w("V<c,c>"),P:w("V<c,@>"),dV:w("V<c,o>"),f:w("V<@,@>"),co:w("V<c,+allowedChildren,allowedParents(L<c>?,L<c>?)>"),G:w("V<c,Q?>"),gd:w("V<c,+catalog,metadata,position,properties,type(c?,V<c,Q?>?,o,V<c,@>,c)?>"),F:w("V<Q?,Q?>"),ca:w("eL<c,c>"),hV:w("aa<jZ,c>"),gQ:w("aa<c,c>"),bl:w("aa<mZ<jJ>,+(o,C)>"),l:w("d5"),D:w("P9"),iV:w("bK"),K:w("Q"),j9:w("nd"),a:w("qU<@>"),kr:w("qU<Q?>"),lQ:w("+closure,raw(a9<~>([dOy?]),Q?)"),hN:w("+(c,V<c,Q?>)"),ot:w("+(c,c)"),d6:w("+(c,kW)"),oo:w("+logado,premium(C,C?)"),i2:w("+pending,value(C,Q?)"),eq:w("+(o,pm)"),dx:w("+allowedChildren,allowedParents(L<c>?,L<c>?)"),gA:w("+(c,jZ,C)"),U:w("+(mZ<l8>?,+(c,o?,c?),c,c)"),lH:w("uD"),iW:w("j5"),j5:w("aBq"),dR:w("En"),av:w("ee<jZ>"),hF:w("ee<c>"),mO:w("t1"),ev:w("Q7"),lP:w("aCl"),C:w("cj<c>"),N:w("c"),it:w("bI6"),lY:w("ad1"),ff:w("uP"),in:w("yX"),eR:w("aZ<v>"),bA:w("aZ<U>"),Y:w("lM<V<c,Q?>>"),fk:w("lM<Q?>"),bj:w("ma<c,Q?>"),cq:w("ma<@,Q?>"),jJ:w("th"),j2:w("a_K"),O:w("z<c>"),iO:w("f5<el>"),op:w("RG"),he:w("C3<qU<Q?>>"),cG:w("C3<Ez<Q?>>"),cF:w("R<c>"),mB:w("e2<Ov>"),jB:w("e2<uP>"),bm:w("e2<FF>"),dI:w("a01"),og:w("eW<c?>"),kH:w("e6g"),ny:w("aT<Q?>"),bX:w("wI<Q>"),gF:w("v0<Q>"),b0:w("v0<ta<l8>>"),eu:w("eZm"),aU:w("ff"),gN:w("ja<Dg>"),E:w("ja<c>"),nR:w("o9<qU<Q?>>"),oZ:w("o9<Ez<Q?>>"),y:w("C"),z:w("@"),S:w("o"),mi:w("Vq?"),a7:w("mZ<jJ>?"),mw:w("tW?"),dN:w("Ov?"),g:w("L<@>?"),A:w("L<Q?>?"),dZ:w("V<c,@>?"),eO:w("V<@,@>?"),b:w("V<c,Q?>?"),X:w("Q?"),jZ:w("Q?(V<c,@>,la)"),c1:w("+catalog,metadata,position,properties,type(c?,V<c,Q?>?,o,V<c,@>,c)?"),l7:w("eul?"),x:w("c?"),H:w("~"),lD:w("~()")}})();(function constants(){var w=a.makeConstList
B.tl=new A.jZ("v0.9",0,9,0,0,"v0_9")
B.bR=new A.jZ("1.0",1,0,0,2,"v1_0")
B.tm=new A.xb(0,"string")
B.Bb=new A.xb(2,"boolean")
B.pZ=new A.xb(5,"validationResult")
B.Vl=new A.xb(6,"any")
B.ob=new A.xb(7,"void_")
B.Vx=new A.arF("agentOnly",1,"agentOnly")
B.Vy=new A.arF("rendererOnly",0,"rendererOnly")
B.aB5=new C.fo(0.15,C.K("fo<U>"))
B.lV=new A.D_(0,"dynamic")
B.VU=new A.D_(1,"action")
B.aFG=new A.D_(2,"structural")
B.tv=new A.D_(3,"checkable")
B.wZ=new A.D_(4,"static")
B.Bk=new A.D_(5,"object")
B.aFH=new A.D_(6,"array")
B.aFM=new A.Ho("BLOCKLIST",2,"blocklist")
B.aFN=new A.Ho("IMAGE_SAFETY",4,"imageSafety")
B.aFO=new A.Ho("OTHER",5,"other")
B.aFP=new A.Ho("SAFETY",1,"safety")
B.VX=new A.Ho("UNKNOWN",0,"unknown")
B.aFQ=new A.Ho("PROHIBITED_CONTENT",3,"prohibitedContent")
B.aHx=new C.az(0,1/0,0,128)
B.aHF=new C.az(16,1/0,0,1/0)
B.aHR=new C.az(150,320,0,1/0)
B.aHW=new C.az(0,270,0,1/0)
B.aI3=new C.az(0,1/0,0,144)
B.aH1=new C.bq(L.mX,D.A,D.A,D.A)
B.aIn=new C.u(S.ql,null,B.aH1,A2.i1,null,null,D.k)
B.aH7=new C.bq(D.A,L.mX,D.A,D.A)
B.aJv=new C.u(Ah.YT,null,B.aH7,null,null,null,D.k)
B.fnQ=new A.Uy(0,"caret")
B.aLQ=new A.qg()
B.fnR=new A.Uy(1,"dollar")
B.aLR=new A.qg()
B.fnT=new A.Uy(3,"nonWordBoundary")
B.aLT=new A.qg()
B.fnS=new A.Uy(2,"wordBoundary")
B.aLS=new A.qg()
B.aLW=new A.b0V()
B.aLY=new A.b1j()
B.d8Z={text:0,label:1}
B.dM0=new C.c5(B.d8Z,2,x.M)
B.WK=new A.b9X()
B.aMe=new A.xx()
B.foK=new C.c5(E.alI,1,x.M)
B.fnX=new A.bd3()
B.Kh=new C.a8q()
B.aN3=new A.aCW()
B.X0=new A.wp()
B.aNm=new A.bTZ()
B.aNu=new A.c2z()
B.xb=new A.csM()
B.aOp=new C.Hv(null,D.x,null,null,null,D.bo,null)
B.aQD=new C.hf(0,L.mX)
B.aR0=new A.att("PYTHON",1,"python")
B.XB=new A.att("LANGUAGE_UNSPECIFIED",0,"unspecified")
B.aR7=new A.fJ(55296,57343)
B.ov=new C.F(1,0.44313725490196076,0.44313725490196076,0.47843137254901963,D.p)
B.aXp=new C.fY(A6.xB,!0,null,null)
B.aWK=new C.F(1,0.03137254901960784,0.03137254901960784,0.03137254901960784,D.p)
B.aXt=new C.fY(B.aWK,!0,null,null)
B.aZB=new A.HE("AUDIO",4,"audio")
B.aZC=new A.HE("DOCUMENT",5,"document")
B.aZD=new A.HE("IMAGE",2,"image")
B.Zx=new A.HE("MODALITY_UNSPECIFIED",0,"unspecified")
B.aZE=new A.HE("TEXT",1,"text")
B.aZF=new A.HE("VIDEO",3,"video")
B.ci_=w([S.ql,G.h1,D.C],x.Z)
B.bYk=new C.aY(D.aT,D.b4,D.Q,B.ci_,null,null)
B.aJ2=new C.u(null,null,null,null,null,B.bYk,D.k)
B.b_F=new C.co(B.aJ2,D.aG,null,null)
B.c6N=w([A0.Cg,D.xM,D.qc],x.Z)
B.bYC=new C.aY(D.aT,D.b4,D.Q,B.c6N,null,null)
B.aJr=new C.u(null,null,null,null,null,B.bYC,D.k)
B.b_Y=new C.co(B.aJr,D.aG,null,null)
B.ZP=new C.hV(1,null,null,null,D.k8,null)
B.b0W=new C.hV(25,null,null,null,G.h1,null)
B.XP=new C.F(0.8,0.15294117647058825,0.15294117647058825,0.16470588235294117,D.p)
B.ZQ=new C.hV(21,null,null,null,B.XP,null)
B.ZR=new C.hV(25,null,null,null,B.XP,null)
B.b24=new C.b2(8e5)
B.b3u=new C.O(14,4,14,4)
B.b3v=new C.O(14,6,6,6)
B.b3V=new C.O(16,14,16,24)
B.avm=new C.t(!0,D.c6,null,null,null,null,12,D.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ekS=new C.E("1. ESCOLHA A LEI",null,B.avm,null,null,null,null,null,null,null,null)
B.b79=new C.aO(1,D.P,B.ekS,null)
B.ebl=new C.E("Me Explique de Leis",null,Aa.IH,null,null,null,D.y,null,1,null,null)
B.ehW=new C.E("Selecione a lei e o artigo para ouvir o professor explicar",null,Ae.nV,null,null,null,D.y,null,2,null,null)
B.cwV=w([B.ebl,B.ehW],x.p)
B.aYj=new C.ea(D.B,D.d,D.e,D.n,null,D.i,null,0,B.cwV,null)
B.b7F=new C.aO(1,D.P,B.aYj,null)
B.edp=new C.E("Cards do Professor",null,Ao.cI,null,null,null,null,null,null,null,null)
B.b7I=new C.aO(1,D.P,B.edp,null)
B.ekh=new C.E("Professor",null,Aa.IH,null,null,null,null,null,null,null,null)
B.b86=new C.aO(1,D.P,B.ekh,null)
B.b92=new A.lD("BLOCKLIST",6,"blocklist")
B.b93=new A.lD("TOO_MANY_TOOL_CALLS",16,"tooManyToolCalls")
B.b94=new A.lD("IMAGE_OTHER",11,"imageOther")
B.b95=new A.lD("IMAGE_SAFETY",9,"imageSafety")
B.b96=new A.lD("UNEXPECTED_TOOL_CALL",15,"unexpectedToolCall")
B.b97=new A.lD("LANGUAGE",14,"language")
B.b98=new A.lD("MAX_TOKENS",2,"maxTokens")
B.b99=new A.lD("NO_IMAGE",12,"noImage")
B.b9a=new A.lD("OTHER",19,"other")
B.a1h=new A.lD("RECITATION",4,"recitation")
B.a1i=new A.lD("SAFETY",3,"safety")
B.b9b=new A.lD("SPII",8,"spii")
B.b9c=new A.lD("STOP",1,"stop")
B.b9d=new A.lD("MALFORMED_FUNCTION_CALL",5,"malformedFunctionCall")
B.NG=new A.lD("UNKNOWN",0,"unknown")
B.b9e=new A.lD("IMAGE_PROHIBITED_CONTENT",10,"imageProhibitedContent")
B.b9f=new A.lD("MALFORMED_RESPONSE",18,"malformedResponse")
B.b9g=new A.lD("IMAGE_RECITATION",13,"imageRecitation")
B.b9h=new A.lD("MISSING_THOUGHT_SIGNATURE",17,"missingThoughtSignature")
B.b9i=new A.lD("PROHIBITED_CONTENT",7,"prohibitedContent")
B.e_M=new C.t(!0,D.f,null,"PlusJakartaSans",null,null,16,D.q,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.edY=new C.E("Professor",null,B.e_M,null,null,null,D.y,null,1,null,null)
B.b9P=new C.bU(1,D.am,B.edY,null)
B.a1o=new C.kQ("Too many percent/permill",null,null)
B.bm6=new A.xH("HARM_CATEGORY_IMAGE_HARASSMENT",7,"imageHarassment")
B.a1y=new A.xH("UNKNOWN",0,"unknown")
B.bm7=new A.xH("HARM_CATEGORY_HATE_SPEECH",2,"hateSpeech")
B.bm8=new A.xH("HARM_CATEGORY_IMAGE_HATE",5,"imageHate")
B.bm9=new A.xH("HARM_CATEGORY_HARASSMENT",1,"harassment")
B.bma=new A.xH("HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT",6,"imageDangerousContent")
B.bmb=new A.xH("HARM_CATEGORY_DANGEROUS_CONTENT",4,"dangerousContent")
B.bmc=new A.xH("HARM_CATEGORY_SEXUALLY_EXPLICIT",3,"sexuallyExplicit")
B.bmd=new A.xH("HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT",8,"imageSexuallyExplicit")
B.bme=new A.Ow("HIGH",4,"high")
B.bmf=new A.Ow("LOW",2,"low")
B.bmg=new A.Ow("MEDIUM",3,"medium")
B.bmh=new A.Ow("NEGLIGIBLE",1,"negligible")
B.a1z=new A.Ow("UNKNOWN",0,"unknown")
B.bmI=new C.ag(58005,"MaterialIcons",!1)
B.bnN=new C.ag(61569,"MaterialIcons",!1)
B.boa=new C.ag(61898,"MaterialIcons",!1)
B.Ee=new C.ag(62107,"MaterialIcons",!1)
B.bqz=new C.a4(AD.dp,12,D.f,null,null,null)
B.bqM=new C.a4(D.kw,12,D.o,null,null,null)
B.bqV=new C.a4(X.DW,14,D.f,null,null,null)
B.brU=new C.a4(D.cN,null,D.c6,null,null,null)
B.brY=new C.a4(D.aK,16,D.o,null,null,null)
B.bsm=new C.a4(D.c_,12,null,null,null,null)
B.bsu=new C.a4(AL.O5,18,null,null,null,null)
B.bsw=new C.a4(D.fN,12,D.o,null,null,null)
B.bsY=new C.a4(D.c_,16,D.o,null,null,null)
B.bt2=new C.a4(D.h6,24,D.o,null,null,null)
B.bt3=new C.a4(D.dP,null,D.o,null,null,null)
B.bua=new C.a4(B.Ee,32,D.bb,null,null,null)
B.bvH=new C.a4(D.ch,null,D.o,null,null,null)
B.bvQ=new C.a4(B.Ee,24,D.o,null,null,null)
B.bwr=new C.a4(D.cN,18,B.ov,null,null,null)
B.bwL=new C.a4(D.bW,20,null,null,null,null)
B.bwV=new C.a4(D.fu,null,null,null,null,null)
B.bxg=new C.a4(AQ.r1,20,null,null,null,null)
B.bxv=new C.a4(D.aK,14,D.o,null,null,null)
B.dUK=new C.t(!0,B.ov,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.byG=new C.fN(null,null,null,null,null,null,null,null,null,null,null,"Digite uma d\xfavida para o professor\u2026",null,B.dUK,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,AO.jL,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,D.lS,null,null,D.lS,D.lS,!0,null,null,null,null,null)
B.byR=new C.fN(null,null,null,"Tema dos cards",Af.iZ,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,D.x,null,null,null,null,null,null,null,Ay.vN,!0,null,null,null,null,null)
B.a4d=new A.oA("array",1,"list")
B.a4e=new A.oA("boolean",5,"boolean")
B.ED=new A.oA("integer",4,"int")
B.a4f=new A.oA("null",6,"nil")
B.OR=new A.oA("number",3,"num")
B.a4g=new A.oA("object",0,"object")
B.a4h=new A.oA("string",2,"string")
B.feV=new An.RH(null,null,null)
B.bXO=new C.a8S(1/0,24,B.feV,null)
B.a4u=new A.w_(!1)
B.bZP=w(["de gen.","de febr.","de mar\xe7","d\u2019abr.","de maig","de juny","de jul.","d\u2019ag.","de set.","d\u2019oct.","de nov.","de des."],x.s)
B.a4A=w(["\u0458\u0430\u043d.","\u0444\u0435\u0432.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u0458","\u0458\u0443\u043d.","\u0458\u0443\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043f.","\u043e\u043a\u0442.","\u043d\u043e\u0435.","\u0434\u0435\u043a."],x.s)
B.bZV=w(["{0} {1}","{0} {1}","{0} {1}","{0} {1}"],x.s)
B.a4B=w(["\u0416","\u0414","\u0421","\u0421","\u0411","\u0416","\u0421"],x.s)
B.bZZ=w(["\u0434\u043e \u043d. \u044d.","\u043d. \u044d."],x.s)
B.c_7=w(["\u0d9a\u0dca\u200d\u0dbb\u0dd2\u0dc3\u0dca\u0dad\u0dd4 \u0db4\u0dd6\u0dbb\u0dca\u0dc0","\u0d9a\u0dca\u200d\u0dbb\u0dd2\u0dc3\u0dca\u0dad\u0dd4 \u0dc0\u0dbb\u0dca\u0dc2"],x.s)
B.c_i=w(["\u13e7\u13d3\u13b7\u13b8 \u13a4\u13b7\u13af\u13cd\u13d7 \u13a6\u13b6\u13c1\u13db","\u13a0\u13c3 \u13d9\u13bb\u13c2"],x.s)
B.a4F=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","y/M/d"],x.s)
B.c_t=w([10,16,12,8],x.n)
B.a4G=w(["\u06cc","\u062f","\u0633","\u0686","\u067e","\u062c","\u0634"],x.s)
B.EI=w(["\u064a\u0648\u0646\u06cd","\u062f\u0648\u0646\u06cd","\u062f\u0631\u06d0\u0646\u06cd","\u0685\u0644\u0631\u0646\u06cd","\u067e\u064a\u0646\u0681\u0646\u06cd","\u062c\u0645\u0639\u0647","\u0627\u0648\u0646\u06cd"],x.s)
B.c_x=w(["nt\u0254\u0301ng\u0254\u0301","mp\xf3kwa"],x.s)
B.c_z=w(["\u5348\u524d","\u5348\u5f8c"],x.s)
B.a4J=w(["N","P","U","S","\u010c","P","S"],x.s)
B.c_E=w(["additionalProperties","unevaluatedProperties","items","unevaluatedItems","contains","propertyNames","not","if","then","else"],x.s)
B.c_I=w(["d, MMMM y, EEEE","d MMMM, y","d MMM, y","dd-MM-yy"],x.s)
B.c_J=w(["y('e')'ko' MMMM'ren' d('a'), EEEE","y('e')'ko' MMMM'ren' d('a')","y('e')'ko' MMM d('a')","yy/M/d"],x.s)
B.c_M=w(["\u0c15\u0c4d\u0c30\u0c40\u0c2a\u0c42","\u0c15\u0c4d\u0c30\u0c40\u0c36"],x.s)
B.a4K=w(["\u0906\u0907\u0924","\u0938\u094b\u092e","\u092e\u0919\u094d\u0917\u0932","\u092c\u0941\u0927","\u092c\u093f\u0939\u093f","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.a4L=w(["\u099c","\u09ab","\u09ae","\u098f","\u09ae","\u099c","\u099c","\u0986","\u099b","\u0985","\u09a8","\u09a1"],x.s)
B.a4M=w(["\u0ea1.\u0e81.","\u0e81.\u0e9e.","\u0ea1.\u0e99.","\u0ea1.\u0eaa.","\u0e9e.\u0e9e.","\u0ea1\u0eb4.\u0e96.","\u0e81.\u0ea5.","\u0eaa.\u0eab.","\u0e81.\u0e8d.","\u0e95.\u0ea5.","\u0e9e.\u0e88.","\u0e97.\u0ea7."],x.s)
B.a4N=w(["p\xfchap\xe4ev","esmasp\xe4ev","teisip\xe4ev","kolmap\xe4ev","neljap\xe4ev","reede","laup\xe4ev"],x.s)
B.c_Q=w(["\u0b95\u0bbf\u0bb1\u0bbf\u0bb8\u0bcd\u0ba4\u0bc1\u0bb5\u0bc1\u0b95\u0bcd\u0b95\u0bc1 \u0bae\u0bc1\u0ba9\u0bcd","\u0b85\u0ba9\u0bcd\u0ba9\u0bcb \u0b9f\u0bcb\u0bae\u0bbf\u0ba9\u0bbf"],x.s)
B.va=w(["\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u0623\u0648\u0644","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u062b\u0627\u0646\u064a","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u062b\u0627\u0644\u062b","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u0631\u0627\u0628\u0639"],x.s)
B.c_V=w(["\u049a\u0430\u04a3\u0442\u0430\u0440","\u0410\u049b\u043f\u0430\u043d","\u041d\u0430\u0443\u0440\u044b\u0437","\u0421\u04d9\u0443\u0456\u0440","\u041c\u0430\u043c\u044b\u0440","\u041c\u0430\u0443\u0441\u044b\u043c","\u0428\u0456\u043b\u0434\u0435","\u0422\u0430\u043c\u044b\u0437","\u049a\u044b\u0440\u043a\u04af\u0439\u0435\u043a","\u049a\u0430\u0437\u0430\u043d","\u049a\u0430\u0440\u0430\u0448\u0430","\u0416\u0435\u043b\u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.OW=w(["EEEE d. MMMM y","d. MMMM y","d. MMM y","dd.MM.y"],x.s)
B.c0_=w(["\u12d3\u1218\u1270 \u12d3\u1208\u121d","\u12d3\u1218\u1270 \u121d\u1215\u1228\u1275"],x.s)
B.a4R=w(["ne","po","\xfat","st","\u010dt","p\xe1","so"],x.s)
B.c04=w(["\u0458\u0430\u043d. \u2013 \u043c\u0430\u0440.","\u0430\u043f\u0440. \u2013 \u0458\u0443\u043d.","\u0458\u0443\u043b. \u2013 \u0441\u0435\u043f.","\u043e\u043a\u0442. \u2013 \u0434\u0435\u043a."],x.s)
B.a4S=w(["janu\xe1r","febru\xe1r","m\xe1rcius","\xe1prilis","m\xe1jus","j\xfanius","j\xfalius","augusztus","szeptember","okt\xf3ber","november","december"],x.s)
B.a4U=w(["\u13c6","\u13c9","\u13d4","\u13e6","\u13c5","\u13e7","\u13a4"],x.s)
B.a4W=w(["\u049b\u0430\u04a3.","\u0430\u049b\u043f.","\u043d\u0430\u0443.","\u0441\u04d9\u0443.","\u043c\u0430\u043c.","\u043c\u0430\u0443.","\u0448\u0456\u043b.","\u0442\u0430\u043c.","\u049b\u044b\u0440.","\u049b\u0430\u0437.","\u049b\u0430\u0440.","\u0436\u0435\u043b."],x.s)
B.OY=w(["So.","Mo.","Di.","Mi.","Do.","Fr.","Sa."],x.s)
B.c0i=w(["\u0924\u093f\u0967","\u0924\u093f\u0968","\u0924\u093f\u0969","\u0924\u093f\u096a"],x.s)
B.a4Y=w(["V","H","K","Sz","Cs","P","Sz"],x.s)
B.c0m=w(["y 'm'. MMMM d 'd'., EEEE","y 'm'. MMMM d 'd'.","y-MM-dd","y-MM-dd"],x.s)
B.c0o=w(["Milattan \xd6nce","Milattan Sonra"],x.s)
B.c0r=w(["\u0399\u03b1\u03bd","\u03a6\u03b5\u03b2","\u039c\u03b1\u03c1","\u0391\u03c0\u03c1","\u039c\u03b1\u0390","\u0399\u03bf\u03c5\u03bd","\u0399\u03bf\u03c5\u03bb","\u0391\u03c5\u03b3","\u03a3\u03b5\u03c0","\u039f\u03ba\u03c4","\u039d\u03bf\u03b5","\u0394\u03b5\u03ba"],x.s)
B.a50=w(["T","H","M","H","T","K","H","E","S","L","M","J"],x.s)
B.EJ=w(["ned","pon","uto","sri","\u010det","pet","sub"],x.s)
B.a53=w(["\u12a5\u1211\u12f5","\u1230\u129e","\u121b\u12ad\u1230\u129e","\u1228\u1261\u12d5","\u1210\u1219\u1235","\u12d3\u122d\u1265","\u1245\u12f3\u121c"],x.s)
B.a54=w(["1\u5b63\u5ea6","2\u5b63\u5ea6","3\u5b63\u5ea6","4\u5b63\u5ea6"],x.s)
B.EK=w(["Jumapili","Jumatatu","Jumanne","Jumatano","Alhamisi","Ijumaa","Jumamosi"],x.s)
B.a59=w(["d","h","m","m","e","p","sh"],x.s)
B.a5c=w(["\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 1","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 2","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 3","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 4"],x.s)
B.c0R=w(["y\u202f'\u0436'. d MMMM, EEEE","y\u202f'\u0436'. d MMMM","y\u202f'\u0436'. dd MMM","dd.MM.yy"],x.s)
B.a5e=w(["Jan","Feb","Mas","Eph","Mey","Jun","Jul","Aga","Sep","Okt","Nov","Dis"],x.s)
B.a5f=w(["\u12a5","\u1230","\u121b","\u1228","\u1210","\u12d3","\u1245"],x.s)
B.a5g=w(["\u0906\u0907\u0924\u092c\u093e\u0930","\u0938\u094b\u092e\u092c\u093e\u0930","\u092e\u0919\u094d\u0917\u0932\u092c\u093e\u0930","\u092c\u0941\u0927\u092c\u093e\u0930","\u092c\u093f\u0939\u093f\u092c\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u092c\u093e\u0930","\u0936\u0928\u093f\u092c\u093e\u0930"],x.s)
B.c0Z=w([3,4],x.t)
B.c10=w(["\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09aa\u09c2\u09b0\u09cd\u09ac","\u0996\u09c3\u09b7\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.c11=w(["\u0b95\u0bbe.1","\u0b95\u0bbe.2","\u0b95\u0bbe.3","\u0b95\u0bbe.4"],x.s)
B.c12=w(["Prin trimestri","Secont trimestri","Tier\xe7 trimestri","Cuart trimestri"],x.s)
B.EL=w(["\u062c\u0646\u0648\u0631\u06cc","\u0641\u0631\u0648\u0631\u06cc","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u0626\u06cc","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u0626\u06cc","\u0627\u06af\u0633\u062a","\u0633\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a5i=w(["su","ma","ti","ke","to","pe","la"],x.s)
B.a5j=w(["\u039a\u03c5\u03c1\u03b9\u03b1\u03ba\u03ae","\u0394\u03b5\u03c5\u03c4\u03ad\u03c1\u03b1","\u03a4\u03c1\u03af\u03c4\u03b7","\u03a4\u03b5\u03c4\u03ac\u03c1\u03c4\u03b7","\u03a0\u03ad\u03bc\u03c0\u03c4\u03b7","\u03a0\u03b1\u03c1\u03b1\u03c3\u03ba\u03b5\u03c5\u03ae","\u03a3\u03ac\u03b2\u03b2\u03b1\u03c4\u03bf"],x.s)
B.c19=w(["\u043f\u0440\u0432\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0432\u0442\u043e\u0440\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0442\u0440\u0435\u0442\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0447\u0435\u0442\u0432\u0440\u0442\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435"],x.s)
B.a5k=w(["\u10d9","\u10dd","\u10e1","\u10dd","\u10ee","\u10de","\u10e8"],x.s)
B.c1d=w(["\u0431.\u0437.\u0434.","\u0431.\u0437."],x.s)
B.a5m=w(["tammi","helmi","maalis","huhti","touko","kes\xe4","hein\xe4","elo","syys","loka","marras","joulu"],x.s)
B.c1h=w(["I. negyed\xe9v","II. negyed\xe9v","III. negyed\xe9v","IV. negyed\xe9v"],x.s)
B.c1H=w(["1\xfa r\xe1ithe","2\xfa r\xe1ithe","3\xfa r\xe1ithe","4\xfa r\xe1ithe"],x.s)
B.c1J=w(["a h.mm.ss zzzz","a h.mm.ss z","a h.mm.ss","a h.mm"],x.s)
B.a5r=w(["xaneiro","febreiro","marzo","abril","maio","xu\xf1o","xullo","agosto","setembro","outubro","novembro","decembro"],x.s)
B.c1Q=w(["y MMMM d, EEEE","y MMMM d","y MMM d","yy/M/d"],x.s)
B.c1U=w(["HH 'h' mm 'min' ss 's' zzzz","HH 'h' mm 'min' ss 's' z","HH 'h' mm 'min' ss 's'","HH 'h' mm"],x.s)
B.a5t=w(["janv\u0101ris","febru\u0101ris","marts","apr\u012blis","maijs","j\u016bnijs","j\u016blijs","augusts","septembris","oktobris","novembris","decembris"],x.s)
B.c1V=w([4,4],x.t)
B.yL=w([4,5],x.t)
B.vb=w(["f.Kr.","e.Kr."],x.s)
B.a5x=w(["Januwari","Februwari","Mashi","Ephreli","Meyi","Juni","Julayi","Agasti","Septhemba","Okthoba","Novemba","Disemba"],x.s)
B.cc=w(["{1}, {0}","{1}, {0}","{1}, {0}","{1}, {0}"],x.s)
B.a5y=w(["Dydd Sul","Dydd Llun","Dydd Mawrth","Dydd Mercher","Dydd Iau","Dydd Gwener","Dydd Sadwrn"],x.s)
B.a5z=w(["\u0ea1\u0eb1\u0e87\u0e81\u0ead\u0e99","\u0e81\u0eb8\u0ea1\u0e9e\u0eb2","\u0ea1\u0eb5\u0e99\u0eb2","\u0ec0\u0ea1\u0eaa\u0eb2","\u0e9e\u0eb6\u0e94\u0eaa\u0eb0\u0e9e\u0eb2","\u0ea1\u0eb4\u0e96\u0eb8\u0e99\u0eb2","\u0e81\u0ecd\u0ea5\u0eb0\u0e81\u0ebb\u0e94","\u0eaa\u0eb4\u0e87\u0eab\u0eb2","\u0e81\u0eb1\u0e99\u0e8d\u0eb2","\u0e95\u0eb8\u0ea5\u0eb2","\u0e9e\u0eb0\u0e88\u0eb4\u0e81","\u0e97\u0eb1\u0e99\u0ea7\u0eb2"],x.s)
B.c22=w(["prije Krista","poslije Krista"],x.s)
B.a5A=w(["Paz","Pzt","Sal","\xc7ar","Per","Cum","Cmt"],x.s)
B.a5B=w(["\u091c\u0928\u0935\u0930\u0940","\u092b\u093c\u0930\u0935\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u0948\u0932","\u092e\u0908","\u091c\u0942\u0928","\u091c\u0941\u0932\u093e\u0908","\u0905\u0917\u0938\u094d\u0924","\u0938\u093f\u0924\u0902\u092c\u0930","\u0905\u0915\u094d\u091f\u0942\u092c\u0930","\u0928\u0935\u0902\u092c\u0930","\u0926\u093f\u0938\u0902\u092c\u0930"],x.s)
B.a5C=w([1,10,100,1000,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13,1e14,1e15,1e16,1e17,1e18,1e19,1e20,1e21,1e22],x.n)
B.c2a=w(["zzzz HH:mm:ss","z HH:mm:ss","H:mm:ss","H:mm"],x.s)
B.OZ=w(["jan","feb","mar","apr","mai","jun","jul","aug","sep","okt","nov","des"],x.s)
B.a5D=w(["\u0ea7\u0eb1\u0e99\u0ead\u0eb2\u0e97\u0eb4\u0e94","\u0ea7\u0eb1\u0e99\u0e88\u0eb1\u0e99","\u0ea7\u0eb1\u0e99\u0ead\u0eb1\u0e87\u0e84\u0eb2\u0e99","\u0ea7\u0eb1\u0e99\u0e9e\u0eb8\u0e94","\u0ea7\u0eb1\u0e99\u0e9e\u0eb0\u0eab\u0eb1\u0e94","\u0ea7\u0eb1\u0e99\u0eaa\u0eb8\u0e81","\u0ea7\u0eb1\u0e99\u0ec0\u0eaa\u0ebb\u0eb2"],x.s)
B.c2l=w(["I. n.\xe9v","II. n.\xe9v","III. n.\xe9v","IV. n.\xe9v"],x.s)
B.a5E=w(["S","P","A","T","K","P","\u0160"],x.s)
B.a5F=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u06d0\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a5G=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d 'de' MMM 'de' y","dd/MM/y"],x.s)
B.c2q=w(["Ion","Chwef","Maw","Ebr","Mai","Meh","Gorff","Awst","Medi","Hyd","Tach","Rhag"],x.s)
B.c2u=w(["Qabel Kristu","Wara Kristu"],x.s)
B.c2A=w(["EEEE d MMMM y","d MMMM y","y MMM d","y-MM-dd"],x.s)
B.aP=w([5,6],x.t)
B.c2I=w(["\u0441\u0456\u0447\u0435\u043d\u044c","\u043b\u044e\u0442\u0438\u0439","\u0431\u0435\u0440\u0435\u0437\u0435\u043d\u044c","\u043a\u0432\u0456\u0442\u0435\u043d\u044c","\u0442\u0440\u0430\u0432\u0435\u043d\u044c","\u0447\u0435\u0440\u0432\u0435\u043d\u044c","\u043b\u0438\u043f\u0435\u043d\u044c","\u0441\u0435\u0440\u043f\u0435\u043d\u044c","\u0432\u0435\u0440\u0435\u0441\u0435\u043d\u044c","\u0436\u043e\u0432\u0442\u0435\u043d\u044c","\u043b\u0438\u0441\u0442\u043e\u043f\u0430\u0434","\u0433\u0440\u0443\u0434\u0435\u043d\u044c"],x.s)
B.c2K=w(["1. \xe7eyrek","2. \xe7eyrek","3. \xe7eyrek","4. \xe7eyrek"],x.s)
B.a5N=w(["januar","februar","marts","april","maj","juni","juli","august","september","oktober","november","december"],x.s)
B.a5O=w(["\u043d","\u043f","\u0430","\u0441","\u0447","\u043f","\u0441"],x.s)
B.c2P=w(["\u0908\u0938\u093e-\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u094d\u0935\u0940"],x.s)
B.a5P=w(["Jan.","Feb.","Mrt.","Apr.","Mei","Jun.","Jul.","Aug.","Sep.","Okt.","Nov.","Des."],x.s)
B.c2T=w(["\uc81c 1/4\ubd84\uae30","\uc81c 2/4\ubd84\uae30","\uc81c 3/4\ubd84\uae30","\uc81c 4/4\ubd84\uae30"],x.s)
B.a5R=w(["Su.","M\xe4.","Zi.","Mi.","Du.","Fr.","Sa."],x.s)
B.c2Y=w(["\u091c\u0928","\u092b\u0947\u0947\u092c","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932","\u0905\u0917","\u0938\u0947\u092a","\u0905\u0915\u094d\u091f\u094b","\u0928\u094b\u092d\u0947","\u0921\u093f\u0938\u0947"],x.s)
B.c30=w(["H:mm:ss, zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.c3a=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","d. M. y"],x.s)
B.c3c=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b8\u09cd\u099f","\u09b8\u09c7\u09aa\u09cd\u099f","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","\u09a1\u09bf\u09b8\u09c7"],x.s)
B.a5T=w(["ned","pon","uto","sre","\u010det","pet","sub"],x.s)
B.c3g=w(["\u062c","\u0641","3","4","5","6","7","8","9","10","11","12"],x.s)
B.EO=w(["dom","lun","mar","mer","gio","ven","sab"],x.s)
B.ayg=new A.hb(0,"custom")
B.ayh=new A.hb(1,"typeMismatch")
B.ayn=new A.hb(2,"constMismatch")
B.ayv=new A.hb(3,"enumValueNotAllowed")
B.ayC=new A.hb(4,"formatInvalid")
B.UM=new A.hb(5,"refResolutionError")
B.UN=new A.hb(6,"allOfNotMet")
B.J1=new A.hb(7,"anyOfNotMet")
B.J2=new A.hb(8,"oneOfNotMet")
B.ayD=new A.hb(9,"notConditionViolated")
B.f3U=new A.hb(10,"ifThenElseInvalid")
B.J0=new A.hb(11,"requiredPropertyMissing")
B.ayi=new A.hb(12,"dependentRequiredMissing")
B.ayj=new A.hb(13,"additionalPropertyNotAllowed")
B.ayk=new A.hb(14,"minPropertiesNotMet")
B.ayl=new A.hb(15,"maxPropertiesExceeded")
B.f3V=new A.hb(16,"propertyNamesInvalid")
B.f3W=new A.hb(17,"patternPropertyValueInvalid")
B.f3X=new A.hb(18,"unevaluatedPropertyNotAllowed")
B.aym=new A.hb(19,"minItemsNotMet")
B.ayo=new A.hb(20,"maxItemsExceeded")
B.ayp=new A.hb(21,"uniqueItemsViolated")
B.ayq=new A.hb(22,"containsInvalid")
B.ayr=new A.hb(23,"minContainsNotMet")
B.ays=new A.hb(24,"maxContainsExceeded")
B.f3Y=new A.hb(25,"itemInvalid")
B.f3Z=new A.hb(26,"prefixItemInvalid")
B.f4_=new A.hb(27,"unevaluatedItemNotAllowed")
B.ayt=new A.hb(28,"minLengthNotMet")
B.ayu=new A.hb(29,"maxLengthExceeded")
B.ayw=new A.hb(30,"patternMismatch")
B.ayx=new A.hb(31,"minimumNotMet")
B.ayy=new A.hb(32,"maximumExceeded")
B.ayz=new A.hb(33,"exclusiveMinimumNotMet")
B.ayA=new A.hb(34,"exclusiveMaximumExceeded")
B.ayB=new A.hb(35,"multipleOfInvalid")
B.c3m=w([B.ayg,B.ayh,B.ayn,B.ayv,B.ayC,B.UM,B.UN,B.J1,B.J2,B.ayD,B.f3U,B.J0,B.ayi,B.ayj,B.ayk,B.ayl,B.f3V,B.f3W,B.f3X,B.aym,B.ayo,B.ayp,B.ayq,B.ayr,B.ays,B.f3Y,B.f3Z,B.f4_,B.ayt,B.ayu,B.ayw,B.ayx,B.ayy,B.ayz,B.ayA,B.ayB],C.K("q<hb>"))
B.a5U=w(["\u05e8\u05d1\u05e2\u05d5\u05df 1","\u05e8\u05d1\u05e2\u05d5\u05df 2","\u05e8\u05d1\u05e2\u05d5\u05df 3","\u05e8\u05d1\u05e2\u05d5\u05df 4"],x.s)
B.JE=new A.jZ("v0.9.1",0,9,1,1,"v0_9_1")
B.P_=w([B.tl,B.JE,B.bR],x.mu)
B.a5V=w(["1.","2.","3.","4.","5.","6.","7.","8.","9.","10.","11.","12."],x.s)
B.lu=w([6,6],x.t)
B.c3s=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d 'de' MMM 'de' y","dd/MM/yy"],x.s)
B.EP=w(["Januar","Februar","M\xe4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],x.s)
B.a5Y=w(["\u13a4\u13c3\u13b8\u13d4\u13c5","\u13a7\u13a6\u13b5","\u13a0\u13c5\u13f1","\u13a7\u13ec\u13c2","\u13a0\u13c2\u13cd\u13ac\u13d8","\u13d5\u13ad\u13b7\u13f1","\u13ab\u13f0\u13c9\u13c2","\u13a6\u13b6\u13c2","\u13da\u13b5\u13cd\u13d7","\u13da\u13c2\u13c5\u13d7","\u13c5\u13d3\u13d5\u13c6","\u13a5\u13cd\u13a9\u13f1"],x.s)
B.a5Z=w(["DynamicValue","DynamicNumber","DynamicStringList"],x.s)
B.a6_=w(["\u0b30","\u0b38\u0b4b","\u0b2e","\u0b2c\u0b41","\u0b17\u0b41","\u0b36\u0b41","\u0b36"],x.s)
B.a60=w(["\u0b9e\u0bbe","\u0ba4\u0bbf","\u0b9a\u0bc6","\u0baa\u0bc1","\u0bb5\u0bbf","\u0bb5\u0bc6","\u0b9a"],x.s)
B.a61=w(["\u0c9c","\u0cab\u0cc6","\u0cae\u0cbe","\u0c8f","\u0cae\u0cc7","\u0c9c\u0cc2","\u0c9c\u0cc1","\u0c86","\u0cb8\u0cc6","\u0c85","\u0ca8","\u0ca1\u0cbf"],x.s)
B.c3B=w(["J\xe4n","Feb","M\xe4r","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],x.s)
B.a62=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd.MM.yy"],x.s)
B.vc=w(["\u062d","\u0646","\u062b","\u0631","\u062e","\u062c","\u0633"],x.s)
B.a63=w(["\u0416","\u0414","\u0428","\u0428","\u0411","\u0416","\u0418"],x.s)
B.c3H=w(["de gener","de febrer","de mar\xe7","d\u2019abril","de maig","de juny","de juliol","d\u2019agost","de setembre","d\u2019octubre","de novembre","de desembre"],x.s)
B.c3K=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d.MM.y\u202f'\u0433'.","d.MM.yy\u202f'\u0433'."],x.s)
B.c3M=w(["\u0441\u0442\u0443","\u043b\u044e\u0442","\u0441\u0430\u043a","\u043a\u0440\u0430","\u043c\u0430\u0439","\u0447\u044d\u0440","\u043b\u0456\u043f","\u0436\u043d\u0456","\u0432\u0435\u0440","\u043a\u0430\u0441","\u043b\u0456\u0441","\u0441\u043d\u0435"],x.s)
B.rd=w(["j","f","m","a","m","j","j","a","s","o","n","d"],x.s)
B.c3R=w(["1-\u056b\u0576 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","2-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","3-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","4-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f"],x.s)
B.ER=w(["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"],x.s)
B.a67=w(["\u039a\u03c5\u03c1","\u0394\u03b5\u03c5","\u03a4\u03c1\u03af","\u03a4\u03b5\u03c4","\u03a0\u03ad\u03bc","\u03a0\u03b1\u03c1","\u03a3\u03ac\u03b2"],x.s)
B.c3T=w(["\u041c\u042d\u04e8","\u041c\u042d"],x.s)
B.a68=w(["\u1007\u1014\u103a","\u1016\u1031","\u1019\u1010\u103a","\u1027","\u1019\u1031","\u1007\u103d\u1014\u103a","\u1007\u1030","\u1029","\u1005\u1000\u103a","\u1021\u1031\u102c\u1000\u103a","\u1014\u102d\u102f","\u1012\u102e"],x.s)
B.a69=w(["Ch\u1ee7 Nh\u1eadt","Th\u1ee9 Hai","Th\u1ee9 Ba","Th\u1ee9 T\u01b0","Th\u1ee9 N\u0103m","Th\u1ee9 S\xe1u","Th\u1ee9 B\u1ea3y"],x.s)
B.c3Y=w(["1a\xf1 trimiziad","2l trimiziad","3e trimiziad","4e trimiziad"],x.s)
B.a6a=w(["eyenga","mok\u0254l\u0254 mwa yambo","mok\u0254l\u0254 mwa m\xedbal\xe9","mok\u0254l\u0254 mwa m\xeds\xe1to","mok\u0254l\u0254 ya m\xedn\xe9i","mok\u0254l\u0254 ya m\xedt\xe1no","mp\u0254\u0301s\u0254"],x.s)
B.a6c=w(["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"],x.s)
B.a6d=w(["pr. Kr.","po Kr."],x.s)
B.c49=w(["\u1001\u101b\u1005\u103a\u1010\u1031\u102c\u103a \u1019\u1015\u1031\u102b\u103a\u1019\u102e\u1014\u103e\u1005\u103a","\u1001\u101b\u1005\u103a\u1014\u103e\u1005\u103a"],x.s)
B.a6e=w(["jan","feb","mar","apr","maj","jun","jul","avg","sep","okt","nov","dec"],x.s)
B.a6f=w(["eye","ybo","mbl","mst","min","mtn","mps"],x.s)
B.c4b=w(["vorm.","nam."],x.s)
B.a6h=w(["\u0cad\u0cbe","\u0cb8\u0ccb","\u0cae\u0c82","\u0cac\u0cc1","\u0c97\u0cc1","\u0cb6\u0cc1","\u0cb6"],x.s)
B.a6i=w(["ian.","feb.","mar.","apr.","mai","iun.","iul.","aug.","sept.","oct.","nov.","dec."],x.s)
B.c4k=w(["voor Christus","n\xe1 Christus"],x.s)
B.a6n=w(["\u0a10\u0a24","\u0a38\u0a4b\u0a2e","\u0a2e\u0a70\u0a17\u0a32","\u0a2c\u0a41\u0a71\u0a27","\u0a35\u0a40\u0a30","\u0a38\u0a3c\u0a41\u0a71\u0a15\u0a30","\u0a38\u0a3c\u0a28\u0a40"],x.s)
B.c4x=w(["{1} ({0})","{1} ({0})","{1} ({0})","{1} ({0})"],x.s)
B.a6o=w(["Ean","Feabh","M\xe1rta","Aib","Beal","Meith","I\xfail","L\xfan","MF\xf3mh","DF\xf3mh","Samh","Noll"],x.s)
B.c4y=w(["1. \u043a\u0432.","2. \u043a\u0432.","3. \u043a\u0432.","4. \u043a\u0432."],x.s)
B.a6p=w(["\u10d8\u10d0\u10dc\u10d5\u10d0\u10e0\u10d8","\u10d7\u10d4\u10d1\u10d4\u10e0\u10d5\u10d0\u10da\u10d8","\u10db\u10d0\u10e0\u10e2\u10d8","\u10d0\u10de\u10e0\u10d8\u10da\u10d8","\u10db\u10d0\u10d8\u10e1\u10d8","\u10d8\u10d5\u10dc\u10d8\u10e1\u10d8","\u10d8\u10d5\u10da\u10d8\u10e1\u10d8","\u10d0\u10d2\u10d5\u10d8\u10e1\u10e2\u10dd","\u10e1\u10d4\u10e5\u10e2\u10d4\u10db\u10d1\u10d4\u10e0\u10d8","\u10dd\u10e5\u10e2\u10dd\u10db\u10d1\u10d4\u10e0\u10d8","\u10dc\u10dd\u10d4\u10db\u10d1\u10d4\u10e0\u10d8","\u10d3\u10d4\u10d9\u10d4\u10db\u10d1\u10d4\u10e0\u10d8"],x.s)
B.c4E=w(["\u0a08\u0a38\u0a35\u0a40 \u0a2a\u0a42\u0a30\u0a35","\u0a08\u0a38\u0a35\u0a40 \u0a38\u0a70\u0a28"],x.s)
B.c4G=w(["1\u129b\u12cd \u1229\u1265","2\u129b\u12cd \u1229\u1265","3\u129b\u12cd \u1229\u1265","4\u129b\u12cd \u1229\u1265"],x.s)
B.c4I=w(["\u0642\u0628\u0644 \u0627\u0632 \u0645\u06cc\u0644\u0627\u062f","\u0645\u06cc\u0644\u0627\u062f\u06cc"],x.s)
B.c4J=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a6q=w(["Z","F","M","A","M","J","L","A","S","O","N","D"],x.s)
B.c4S=w(["\u0561","\u0570"],x.s)
B.c50=w(["EEEE, d 'ta'\u2019 MMMM y","d 'ta'\u2019 MMMM y","dd MMM y","dd/MM/y"],x.s)
B.cm=w(["{1} {0}","{1} {0}","{1} {0}","{1} {0}"],x.s)
B.a6s=w(["n","p","u","s","\u0161","p","s"],x.s)
B.c55=w(["I \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","II \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","III \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","IV \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8"],x.s)
B.c59=w(["prije nove ere","nove ere"],x.s)
B.c5e=w(["\uc624\uc804","\uc624\ud6c4"],x.s)
B.c5i=w(["\u062c","\u0641","\u0645","\u0627","\u0645","\u062c","\u062c","\u0627","\u0633","\u0627","\u0646","\u062f"],x.s)
B.c5j=w(["leden","\xfanor","b\u0159ezen","duben","kv\u011bten","\u010derven","\u010dervenec","srpen","z\xe1\u0159\xed","\u0159\xedjen","listopad","prosinec"],x.s)
B.c5k=w(["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","wrze\u015bnia","pa\u017adziernika","listopada","grudnia"],x.s)
B.a6t=w(["p. n. e.","n. e."],x.s)
B.c5p=w(["f\xf8r Kristus","efter Kristus"],x.s)
B.EU=w(["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"],x.s)
B.vf=w(["1. kvartal","2. kvartal","3. kvartal","4. kvartal"],x.s)
B.c5x=w(["EEEE\u060c d MMMM\u060c y","d MMMM\u060c y","d MMM\u060c y","d/M/yy"],x.s)
B.c5y=w(["v.Chr.","n.Chr."],x.s)
B.c5A=w(["\u0b95\u0bbf.\u0bae\u0bc1.","\u0b95\u0bbf.\u0baa\u0bbf."],x.s)
B.c5C=w(["\u1798\u17bb\u1793\u200b\u1782\u17d2\u179a\u17b7\u179f\u17d2\u178f\u179f\u1780\u179a\u17b6\u1787","\u1782\u17d2\u179a\u17b7\u179f\u17d2\u178f\u179f\u1780\u179a\u17b6\u1787"],x.s)
B.a6w=w(["\u099c\u09be\u09a8\u09c1\u09f1\u09be\u09f0\u09c0","\u09ab\u09c7\u09ac\u09cd\u09f0\u09c1\u09f1\u09be\u09f0\u09c0","\u09ae\u09be\u09f0\u09cd\u099a","\u098f\u09aa\u09cd\u09f0\u09bf\u09b2","\u09ae\u09c7\u2019","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b7\u09cd\u099f","\u099b\u09c7\u09aa\u09cd\u09a4\u09c7\u09ae\u09cd\u09ac\u09f0","\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09f0","\u09a8\u09f1\u09c7\u09ae\u09cd\u09ac\u09f0","\u09a1\u09bf\u099a\u09c7\u09ae\u09cd\u09ac\u09f0"],x.s)
B.c5E=w(["A.M.","G.M."],x.s)
B.a6x=w(["J","F","M","A","M","J","J","O","S","O","N","D"],x.s)
B.EV=w(["\u05d0\u05f3","\u05d1\u05f3","\u05d2\u05f3","\u05d3\u05f3","\u05d4\u05f3","\u05d5\u05f3","\u05e9\u05f3"],x.s)
B.a6y=w(["\u0ead\u0eb2","\u0e88","\u0ead","\u0e9e","\u0e9e\u0eab","\u0eaa\u0eb8","\u0eaa"],x.s)
B.dg=w(["AM","PM"],x.s)
B.c5X=w(["\xee.Hr.","d.Hr."],x.s)
B.eC=w(["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],x.s)
B.a6z=w(["\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 1","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 2","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 3","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 4"],x.s)
B.c62=w(["\u0c15\u0c4d\u0c30\u0c40\u0c38\u0c4d\u0c24\u0c41 \u0c2a\u0c42\u0c30\u0c4d\u0c35\u0c02","\u0c15\u0c4d\u0c30\u0c40\u0c38\u0c4d\u0c24\u0c41 \u0c36\u0c15\u0c02"],x.s)
B.a6A=w(["\u0e2d\u0e32\u0e17\u0e34\u0e15\u0e22\u0e4c","\u0e08\u0e31\u0e19\u0e17\u0e23\u0e4c","\u0e2d\u0e31\u0e07\u0e04\u0e32\u0e23","\u0e1e\u0e38\u0e18","\u0e1e\u0e24\u0e2b\u0e31\u0e2a","\u0e28\u0e38\u0e01\u0e23\u0e4c","\u0e40\u0e2a\u0e32\u0e23\u0e4c"],x.s)
B.c6b=w(["\u043f\u0440\u0435\u0434 \u043d\u0430\u0448\u0430\u0442\u0430 \u0435\u0440\u0430","\u043e\u0434 \u043d\u0430\u0448\u0430\u0442\u0430 \u0435\u0440\u0430"],x.s)
B.c6i=w(["\u0411\u0456\u0437\u0434\u0456\u04a3 \u0437\u0430\u043c\u0430\u043d\u044b\u043c\u044b\u0437\u0493\u0430 \u0434\u0435\u0439\u0456\u043d","\u0431\u0456\u0437\u0434\u0456\u04a3 \u0437\u0430\u043c\u0430\u043d\u044b\u043c\u044b\u0437"],x.s)
B.a6B=w(["\u0ab0\u0ab5\u0abf\u0ab5\u0abe\u0ab0","\u0ab8\u0acb\u0aae\u0ab5\u0abe\u0ab0","\u0aae\u0a82\u0a97\u0ab3\u0ab5\u0abe\u0ab0","\u0aac\u0ac1\u0aa7\u0ab5\u0abe\u0ab0","\u0a97\u0ac1\u0ab0\u0ac1\u0ab5\u0abe\u0ab0","\u0ab6\u0ac1\u0a95\u0acd\u0ab0\u0ab5\u0abe\u0ab0","\u0ab6\u0aa8\u0abf\u0ab5\u0abe\u0ab0"],x.s)
B.c6l=w(["jezu krisiti \u0272\u025b","jezu krisiti mink\u025b"],x.s)
B.vg=w(["janvier","f\xe9vrier","mars","avril","mai","juin","juillet","ao\xfbt","septembre","octobre","novembre","d\xe9cembre"],x.s)
B.a6D=w(["urtarrila","otsaila","martxoa","apirila","maiatza","ekaina","uztaila","abuztua","iraila","urria","azaroa","abendua"],x.s)
B.c6q=w(["sv\u0113tdiena","pirmdiena","otrdiena","tre\u0161diena","ceturtdiena","piektdiena","sestdiena"],x.s)
B.c6u=w(["janu\xe1r","febru\xe1r","marec","apr\xedl","m\xe1j","j\xfan","j\xfal","august","september","okt\xf3ber","november","december"],x.s)
B.a6E=w(["BCE","CE"],x.s)
B.fw=w(["BC","AD"],x.s)
B.c6v=w(["B.","B.e.","\xc7.a.","\xc7.","C.a.","C.","\u015e."],x.s)
B.a6F=w(["Su","L","Mz","Mc","Y","G","Sa"],x.s)
B.c6B=w(["EEEE, d. MMMM y.","d. MMMM y.","d. MMM y.","dd. MM. y."],x.s)
B.a6G=w(["\u043d\u0434","\u043f\u043d","\u0430\u045e","\u0441\u0440","\u0447\u0446","\u043f\u0442","\u0441\u0431"],x.s)
B.pa=w(["s\xf8ndag","mandag","tirsdag","onsdag","torsdag","fredag","l\xf8rdag"],x.s)
B.c6I=w(["I \u0443\u043b\u0438\u0440\u0430\u043b","II \u0443\u043b\u0438\u0440\u0430\u043b","III \u0443\u043b\u0438\u0440\u0430\u043b","IV \u0443\u043b\u0438\u0440\u0430\u043b"],x.s)
B.a6I=w(["niedziela","poniedzia\u0142ek","wtorek","\u015broda","czwartek","pi\u0105tek","sobota"],x.s)
B.c6R=w(["a.","p."],x.s)
B.a6J=w(["janv.","f\xe9vr.","mars","avr.","mai","juin","juill.","ao\xfbt","sept.","oct.","nov.","d\xe9c."],x.s)
B.c6S=w(["prie\u0161 Krist\u0173","po Kristaus"],x.s)
B.yN=w(["a.\u202fm.","p.\u202fm."],x.s)
B.a6K=w(["jaanuar","veebruar","m\xe4rts","aprill","mai","juuni","juuli","august","september","oktoober","november","detsember"],x.s)
B.c6X=w(["pred Kr.","po Kr."],x.s)
B.c71=w(["tammikuu","helmikuu","maaliskuu","huhtikuu","toukokuu","kes\xe4kuu","hein\xe4kuu","elokuu","syyskuu","lokakuu","marraskuu","joulukuu"],x.s)
B.c73=w(["1. ceturksnis","2. ceturksnis","3. ceturksnis","4. ceturksnis"],x.s)
B.c74=w(["\u0434\u043e \u043d. \u0435.","\u043d. \u0435."],x.s)
B.c77=w(["EEEE, d MMMM 'del' y","d MMMM 'del' y","d MMM y","d/M/yy"],x.s)
B.a6M=w(["\u0e27\u0e31\u0e19\u0e2d\u0e32\u0e17\u0e34\u0e15\u0e22\u0e4c","\u0e27\u0e31\u0e19\u0e08\u0e31\u0e19\u0e17\u0e23\u0e4c","\u0e27\u0e31\u0e19\u0e2d\u0e31\u0e07\u0e04\u0e32\u0e23","\u0e27\u0e31\u0e19\u0e1e\u0e38\u0e18","\u0e27\u0e31\u0e19\u0e1e\u0e24\u0e2b\u0e31\u0e2a\u0e1a\u0e14\u0e35","\u0e27\u0e31\u0e19\u0e28\u0e38\u0e01\u0e23\u0e4c","\u0e27\u0e31\u0e19\u0e40\u0e2a\u0e32\u0e23\u0e4c"],x.s)
B.a6N=w(["Ianuali","Pepeluali","Malaki","\u02bbApelila","Mei","Iune","Iulai","\u02bbAukake","Kepakemapa","\u02bbOkakopa","Nowemapa","Kekemapa"],x.s)
B.c7a=w(["CC","OC"],x.s)
B.a6P=w(["01","02","03","04","05","06","07","08","09","10","11","12"],x.s)
B.c7d=w(["S","L","M","K","M","C","L","S","W","P","L","G"],x.s)
B.mm=w(["S","M","T","O","T","F","L"],x.s)
B.c7j=w(["\u0570\u0578\u0582\u0576\u057e\u0561\u0580\u056b","\u0583\u0565\u057f\u0580\u057e\u0561\u0580\u056b","\u0574\u0561\u0580\u057f\u056b","\u0561\u057a\u0580\u056b\u056c\u056b","\u0574\u0561\u0575\u056b\u057d\u056b","\u0570\u0578\u0582\u0576\u056b\u057d\u056b","\u0570\u0578\u0582\u056c\u056b\u057d\u056b","\u0585\u0563\u0578\u057d\u057f\u0578\u057d\u056b","\u057d\u0565\u057a\u057f\u0565\u0574\u0562\u0565\u0580\u056b","\u0570\u0578\u056f\u057f\u0565\u0574\u0562\u0565\u0580\u056b","\u0576\u0578\u0575\u0565\u0574\u0562\u0565\u0580\u056b","\u0564\u0565\u056f\u057f\u0565\u0574\u0562\u0565\u0580\u056b"],x.s)
B.c7l=w(["\xc71","\xc72","\xc73","\xc74"],x.s)
B.c7p=w(["Ch1","Ch2","Ch3","Ch4"],x.s)
B.c7r=w(["gen.","febr.","mar\xe7","abr.","maig","juny","jul.","ag.","set.","oct.","nov.","des."],x.s)
B.a6R=w(["\u0930\u0935\u093f","\u0938\u094b\u092e","\u092e\u0902\u0917\u0932","\u092c\u0941\u0927","\u0917\u0941\u0930\u0941","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.XC=new A.fJ(48,57)
B.c7u=w([B.XC],x.I)
B.c7x=w(["Courier"],x.s)
B.ig=w(["D","L","M","M","J","V","S"],x.s)
B.a6S=w(["\u0b9c\u0ba9.","\u0baa\u0bbf\u0baa\u0bcd.","\u0bae\u0bbe\u0bb0\u0bcd.","\u0b8f\u0baa\u0bcd.","\u0bae\u0bc7","\u0b9c\u0bc2\u0ba9\u0bcd","\u0b9c\u0bc2\u0bb2\u0bc8","\u0b86\u0b95.","\u0b9a\u0bc6\u0baa\u0bcd.","\u0b85\u0b95\u0bcd.","\u0ba8\u0bb5.","\u0b9f\u0bbf\u0b9a."],x.s)
B.bVp=new C.ld("cf88","Constitui\xe7\xe3o Federal de 1988","CF/88","Constitui\xe7\xe3o Cidad\xe3 de 1988","cf",D.t)
B.bVj=new C.ld("cp","C\xf3digo Penal","CP","Decreto-Lei n\xba 2.848/1940","CP_CODIGO_PENAL",D.t)
B.bVq=new C.ld("cc","C\xf3digo Civil","CC","Lei n\xba 10.406/2002","CC_CODIGO_CIVIL",D.t)
B.bVr=new C.ld("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT","Decreto-Lei n\xba 5.452/1943","CLT_CONSOLIDACAO_LEIS_TRABALHO",D.t)
B.bVi=new C.ld("cpc","C\xf3digo de Processo Civil","CPC","Lei n\xba 13.105/2015","CPC_CODIGO_PROCESSO_CIVIL",D.t)
B.bVk=new C.ld("cpp","C\xf3digo de Processo Penal","CPP","Decreto-Lei n\xba 3.689/1941","CPP_CODIGO_PROCESSO_PENAL",D.t)
B.bVo=new C.ld("cdc","C\xf3digo de Defesa do Consumidor","CDC","Lei n\xba 8.078/1990","CDC_CODIGO_DEFESA_CONSUMIDOR",D.t)
B.bVn=new C.ld("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Lei n\xba 5.172/1966","CTN_CODIGO_TRIBUTARIO_NACIONAL",D.t)
B.bVl=new C.ld("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Lei n\xba 8.069/1990","ECA_ESTATUTO_CRIANCA_ADOLESCENTE",D.t)
B.bVm=new C.ld("eoab","Estatuto da OAB","EOAB","Estatuto da Advocacia e da OAB \xb7 Lei 8.906/94","EOAB_ESTATUTO_OAB",D.t)
B.P7=w([B.bVp,B.bVj,B.bVq,B.bVr,B.bVi,B.bVk,B.bVo,B.bVn,B.bVl,B.bVm],C.K("q<ld>"))
B.a6T=w(["avanti Cristo","dopo Cristo"],x.s)
B.a6U=w(["\u09b0\u09ac\u09bf","\u09b8\u09cb\u09ae","\u09ae\u0999\u09cd\u0997\u09b2","\u09ac\u09c1\u09a7","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf","\u09b6\u09c1\u0995\u09cd\u09b0","\u09b6\u09a8\u09bf"],x.s)
B.c7J=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","d.M.y\u202f'\u0433'."],x.s)
B.a6V=w(["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ogo","Sep","Okt","Nov","Dis"],x.s)
B.c7N=w(["EEEE 'den' d. MMMM y","d. MMMM y","d. MMM y","dd.MM.y"],x.s)
B.c7R=w(["ap.","ip."],x.s)
B.vi=w(["Ene","Peb","Mar","Abr","May","Hun","Hul","Ago","Set","Okt","Nob","Dis"],x.s)
B.EX=w(["Jan","Feb","M\xe4r","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],x.s)
B.c7Z=w(["\u043f\u0440\u0432\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0434\u0440\u0443\u0433\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0442\u0440\u0435\u045b\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0447\u0435\u0442\u0432\u0440\u0442\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.c83=w(["1. hiruhilekoa","2. hiruhilekoa","3. hiruhilekoa","4. hiruhilekoa"],x.s)
B.vj=w(["{1}, {0}","{1}, {0}","{1}, {0}","{1} {0}"],x.s)
B.a7_=w(["\u17a2","\u1785","\u17a2","\u1796","\u1796","\u179f","\u179f"],x.s)
B.a70=w(["januar","februar","mart","april","maj","jun","jul","avgust","septembar","oktobar","novembar","decembar"],x.s)
B.eD=w(["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],x.s)
B.a71=w(["\u053f","\u0535","\u0535","\u0549","\u0540","\u0548","\u0547"],x.s)
B.pc=w(["\u661f\u671f\u65e5","\u661f\u671f\u4e00","\u661f\u671f\u4e8c","\u661f\u671f\u4e09","\u661f\u671f\u56db","\u661f\u671f\u4e94","\u661f\u671f\u516d"],x.s)
B.c8j=w(["EEEE d MMMM y","d MMMM y","d MMM, y","d/M/y"],x.s)
B.c8k=w(["\u0d1e\u0d3e","\u0d24\u0d3f","\u0d1a\u0d4a","\u0d2c\u0d41","\u0d35\u0d4d\u0d2f\u0d3e","\u0d35\u0d46","\u0d36"],x.s)
B.EY=w(["\u1798\u1780\u179a\u17b6","\u1780\u17bb\u1798\u17d2\u1797\u17c8","\u1798\u17b8\u1793\u17b6","\u1798\u17c1\u179f\u17b6","\u17a7\u179f\u1797\u17b6","\u1798\u17b7\u1790\u17bb\u1793\u17b6","\u1780\u1780\u17d2\u1780\u178a\u17b6","\u179f\u17b8\u17a0\u17b6","\u1780\u1789\u17d2\u1789\u17b6","\u178f\u17bb\u179b\u17b6","\u179c\u17b7\u1785\u17d2\u1786\u17b7\u1780\u17b6","\u1792\u17d2\u1793\u17bc"],x.s)
B.c8q=w(["pred Kristom","po Kristovi"],x.s)
B.c8u=w(["\u0e81\u0ec8\u0ead\u0e99 \u0e84.\u0eaa.","\u0e84.\u0eaa."],x.s)
B.a73=w(["zo","ma","di","wo","do","vr","za"],x.s)
B.c8D=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u0439","\u0438\u044e\u043d.","\u0438\u044e\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043d.","\u043e\u043a\u0442.","\u043d\u043e\u044f.","\u0434\u0435\u043a."],x.s)
B.c8F=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","dd/MM/yy"],x.s)
B.a74=w(["\u0436\u0441","\u0434\u0441","\u0441\u0441","\u0441\u0440","\u0431\u0441","\u0436\u043c","\u0441\u0431"],x.s)
B.a76=w(["\u056f\u056b\u0580\u0561\u056f\u056b","\u0565\u0580\u056f\u0578\u0582\u0577\u0561\u0562\u0569\u056b","\u0565\u0580\u0565\u0584\u0577\u0561\u0562\u0569\u056b","\u0579\u0578\u0580\u0565\u0584\u0577\u0561\u0562\u0569\u056b","\u0570\u056b\u0576\u0563\u0577\u0561\u0562\u0569\u056b","\u0578\u0582\u0580\u0562\u0561\u0569","\u0577\u0561\u0562\u0561\u0569"],x.s)
B.a77=w(["\u09b0","\u09b8\u09cb","\u09ae","\u09ac\u09c1","\u09ac\u09c3","\u09b6\u09c1","\u09b6"],x.s)
B.a78=w(["\u0d89\u0dbb\u0dd2\u0daf\u0dcf","\u0dc3\u0db3\u0dd4\u0daf\u0dcf","\u0d85\u0d9f\u0dc4","\u0db6\u0daf\u0dcf\u0daf\u0dcf","\u0db6\u0dca\u200d\u0dbb\u0dc4\u0dc3\u0dca","\u0dc3\u0dd2\u0d9a\u0dd4","\u0dc3\u0dd9\u0db1"],x.s)
B.c8X=w(["F1","F2","F3","F4"],x.s)
B.c8Y=w(["1. \u010detrtletje","2. \u010detrtletje","3. \u010detrtletje","4. \u010detrtletje"],x.s)
B.c92=w(["I ketvirtis","II ketvirtis","III ketvirtis","IV ketvirtis"],x.s)
B.c94=w(["1:a kvartalet","2:a kvartalet","3:e kvartalet","4:e kvartalet"],x.s)
B.a79=w(["\u044f\u043d\u0443\u0430\u0440\u0438","\u0444\u0435\u0432\u0440\u0443\u0430\u0440\u0438","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0439","\u044e\u043d\u0438","\u044e\u043b\u0438","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0432\u0440\u0438","\u043e\u043a\u0442\u043e\u043c\u0432\u0440\u0438","\u043d\u043e\u0435\u043c\u0432\u0440\u0438","\u0434\u0435\u043a\u0435\u043c\u0432\u0440\u0438"],x.s)
B.Pa=w(["\u0698\u0627\u0646\u0648\u06cc\u0647","\u0641\u0648\u0631\u06cc\u0647","\u0645\u0627\u0631\u0633","\u0622\u0648\u0631\u06cc\u0644","\u0645\u0647","\u0698\u0648\u0626\u0646","\u0698\u0648\u0626\u06cc\u0647","\u0627\u0648\u062a","\u0633\u067e\u062a\u0627\u0645\u0628\u0631","\u0627\u06a9\u062a\u0628\u0631","\u0646\u0648\u0627\u0645\u0628\u0631","\u062f\u0633\u0627\u0645\u0628\u0631"],x.s)
B.a7b=w(["e diel","e h\xebn\xeb","e mart\xeb","e m\xebrkur\xeb","e enjte","e premte","e shtun\xeb"],x.s)
B.aRa=new A.fJ(65,90)
B.aRg=new A.fJ(95,95)
B.aRh=new A.fJ(97,122)
B.c9i=w([B.XC,B.aRa,B.aRg,B.aRh],x.I)
B.c9p=w([D.d,D.jQ,D.al,D.eo,D.Gq,D.ze],C.K("q<AQ>"))
B.c9s=w(["\u0441\u0456\u0447\u043d\u044f","\u043b\u044e\u0442\u043e\u0433\u043e","\u0431\u0435\u0440\u0435\u0437\u043d\u044f","\u043a\u0432\u0456\u0442\u043d\u044f","\u0442\u0440\u0430\u0432\u043d\u044f","\u0447\u0435\u0440\u0432\u043d\u044f","\u043b\u0438\u043f\u043d\u044f","\u0441\u0435\u0440\u043f\u043d\u044f","\u0432\u0435\u0440\u0435\u0441\u043d\u044f","\u0436\u043e\u0432\u0442\u043d\u044f","\u043b\u0438\u0441\u0442\u043e\u043f\u0430\u0434\u0430","\u0433\u0440\u0443\u0434\u043d\u044f"],x.s)
B.c9t=w(["Sv\u0113td.","Pirmd.","Otrd.","Tre\u0161d.","Ceturtd.","Piektd.","Sestd."],x.s)
B.a7d=w(["urt.","ots.","mar.","api.","mai.","eka.","uzt.","abu.","ira.","urr.","aza.","abe."],x.s)
B.a7e=w(["1-\u0440 \u0441\u0430\u0440","2-\u0440 \u0441\u0430\u0440","3-\u0440 \u0441\u0430\u0440","4-\u0440 \u0441\u0430\u0440","5-\u0440 \u0441\u0430\u0440","6-\u0440 \u0441\u0430\u0440","7-\u0440 \u0441\u0430\u0440","8-\u0440 \u0441\u0430\u0440","9-\u0440 \u0441\u0430\u0440","10-\u0440 \u0441\u0430\u0440","11-\u0440 \u0441\u0430\u0440","12-\u0440 \u0441\u0430\u0440"],x.s)
B.c9B=w(["Diferen\xe7a entre dolo eventual e culpa consciente","Como funciona a audi\xeancia de cust\xf3dia?","Explique a tutela de urg\xeancia e evid\xeancia","O que \xe9 controle difuso de constitucionalidade?"],x.s)
B.a7g=w(["Oca","\u015eub","Mar","Nis","May","Haz","Tem","A\u011fu","Eyl","Eki","Kas","Ara"],x.s)
B.a7h=w(["\u0e21\u0e01\u0e23\u0e32\u0e04\u0e21","\u0e01\u0e38\u0e21\u0e20\u0e32\u0e1e\u0e31\u0e19\u0e18\u0e4c","\u0e21\u0e35\u0e19\u0e32\u0e04\u0e21","\u0e40\u0e21\u0e29\u0e32\u0e22\u0e19","\u0e1e\u0e24\u0e29\u0e20\u0e32\u0e04\u0e21","\u0e21\u0e34\u0e16\u0e38\u0e19\u0e32\u0e22\u0e19","\u0e01\u0e23\u0e01\u0e0e\u0e32\u0e04\u0e21","\u0e2a\u0e34\u0e07\u0e2b\u0e32\u0e04\u0e21","\u0e01\u0e31\u0e19\u0e22\u0e32\u0e22\u0e19","\u0e15\u0e38\u0e25\u0e32\u0e04\u0e21","\u0e1e\u0e24\u0e28\u0e08\u0e34\u0e01\u0e32\u0e22\u0e19","\u0e18\u0e31\u0e19\u0e27\u0e32\u0e04\u0e21"],x.s)
B.c9J=w(["\u0908. \u0938. \u092a\u0942.","\u0907. \u0938."],x.s)
B.a7i=w(["\u05dc\u05e4\u05e0\u05d9 \u05d4\u05e1\u05e4\u05d9\u05e8\u05d4","\u05dc\u05e1\u05e4\u05d9\u05e8\u05d4"],x.s)
B.c9L=w(["I \u10d9\u10d5.","II \u10d9\u10d5.","III \u10d9\u10d5.","IV \u10d9\u10d5."],x.s)
B.a7j=w(["Janoary","Febroary","Martsa","Aprily","Mey","Jona","Jolay","Aogositra","Septambra","Oktobra","Novambra","Desambra"],x.s)
B.EZ=w(["janv.","f\xe9vr.","mars","avr.","mai","juin","juil.","ao\xfbt","sept.","oct.","nov.","d\xe9c."],x.s)
B.c9Q=w(["1\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","2\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","3\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","4\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95"],x.s)
B.a7l=w(["Z","F","M","A","M","Z","Z","U","S","\u0186","N","D"],x.s)
B.c9V=w(["Ion","Chw","Maw","Ebr","Mai","Meh","Gor","Awst","Medi","Hyd","Tach","Rhag"],x.s)
B.a7m=w(["ika-1 quarter","ika-2 quarter","ika-3 quarter","ika-4 na quarter"],x.s)
B.c9Z=w(["Suku pertama","Suku Ke-2","Suku Ke-3","Suku Ke-4"],x.s)
B.ca_=w(["1. \u010dtvrtlet\xed","2. \u010dtvrtlet\xed","3. \u010dtvrtlet\xed","4. \u010dtvrtlet\xed"],x.s)
B.a7n=w(["\u0a9c\u0abe\u0aa8\u0acd\u0aaf\u0ac1\u0a86\u0ab0\u0ac0","\u0aab\u0ac7\u0aac\u0acd\u0ab0\u0ac1\u0a86\u0ab0\u0ac0","\u0aae\u0abe\u0ab0\u0acd\u0a9a","\u0a8f\u0aaa\u0acd\u0ab0\u0abf\u0ab2","\u0aae\u0ac7","\u0a9c\u0ac2\u0aa8","\u0a9c\u0ac1\u0ab2\u0abe\u0a88","\u0a91\u0a97\u0ab8\u0acd\u0a9f","\u0ab8\u0aaa\u0acd\u0a9f\u0ac7\u0aae\u0acd\u0aac\u0ab0","\u0a91\u0a95\u0acd\u0a9f\u0acb\u0aac\u0ab0","\u0aa8\u0ab5\u0ac7\u0aae\u0acd\u0aac\u0ab0","\u0aa1\u0abf\u0ab8\u0ac7\u0aae\u0acd\u0aac\u0ab0"],x.s)
B.ca5=w(["EEEE, dd MMMM y","dd MMMM y","dd MMM y","y/MM/dd"],x.s)
B.a7o=w(["\u1303\u1295","\u134c\u1265","\u121b\u122d\u127d","\u12a4\u1355\u122a","\u121c\u12ed","\u1301\u1295","\u1301\u120b\u12ed","\u12a6\u1308\u1235","\u1234\u1355\u1274","\u12a6\u12ad\u1276","\u1296\u126c\u121d","\u12f2\u1234\u121d"],x.s)
B.a7p=w(["jan.","feb.","mar.","apr.","maj","jun.","jul.","avg.","sep.","okt.","nov.","dec."],x.s)
B.vk=w(["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],x.s)
B.F_=w(["1.\xba trimestre","2.\xba trimestre","3.\xba trimestre","4.\xba trimestre"],x.s)
B.cac=w(["H.mm.ss zzzz","H.mm.ss z","H.mm.ss","H.mm"],x.s)
B.caf=w(["\u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0433\u0443\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0434\u04e9\u0440\u04e9\u0432\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0442\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0437\u0443\u0440\u0433\u0430\u0430\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0434\u043e\u043b\u043e\u043e\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u043d\u0430\u0439\u043c\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0435\u0441\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0430\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0430\u0440\u0432\u0430\u043d \u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0430\u0440\u0432\u0430\u043d \u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440"],x.s)
B.cah=w(["1-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","2-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","3-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","4-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b"],x.s)
B.Pd=w(["\u7b2c1\u5b63","\u7b2c2\u5b63","\u7b2c3\u5b63","\u7b2c4\u5b63"],x.s)
B.a7s=w(["\u0b1c\u0b3e","\u0b2b\u0b47","\u0b2e\u0b3e","\u0b05","\u0b2e\u0b07","\u0b1c\u0b41","\u0b1c\u0b41","\u0b05","\u0b38\u0b47","\u0b05","\u0b28","\u0b21\u0b3f"],x.s)
B.car=w(["{1} 'at' {0}","{1} 'at' {0}","{1}, {0}","{1}, {0}"],x.s)
B.a7u=w(["Il-\u0126add","It-Tnejn","It-Tlieta","L-Erbg\u0127a","Il-\u0126amis","Il-\u0120img\u0127a","Is-Sibt"],x.s)
B.mn=w(["E","F","M","A","M","J","J","A","S","O","N","D"],x.s)
B.a7w=w(["Ean\xe1ir","Feabhra","M\xe1rta","Aibre\xe1n","Bealtaine","Meitheamh","I\xfail","L\xfanasa","Me\xe1n F\xf3mhair","Deireadh F\xf3mhair","Samhain","Nollaig"],x.s)
B.a7x=w(["1.er trimestre","2.\xba trimestre","3.er trimestre","4.\xba trimestre"],x.s)
B.caB=w(["1-chorak","2-chorak","3-chorak","4-chorak"],x.s)
B.caE=w(["\u0e1b\u0e35\u0e01\u0e48\u0e2d\u0e19\u0e04\u0e23\u0e34\u0e2a\u0e15\u0e01\u0e32\u0e25","\u0e04\u0e23\u0e34\u0e2a\u0e15\u0e4c\u0e28\u0e31\u0e01\u0e23\u0e32\u0e0a"],x.s)
B.caI=w(["HH.mm:ss 'h' zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.a7z=w(["\u65e5\u66dc\u65e5","\u6708\u66dc\u65e5","\u706b\u66dc\u65e5","\u6c34\u66dc\u65e5","\u6728\u66dc\u65e5","\u91d1\u66dc\u65e5","\u571f\u66dc\u65e5"],x.s)
B.caK=w(["EEEE d 'di' MMMM 'dal' y","d 'di' MMMM 'dal' y","dd/MM/y","dd/MM/yy"],x.s)
B.a7A=w(["\u044f\u043d\u0432\u0430\u0440\u044c","\u0444\u0435\u0432\u0440\u0430\u043b\u044c","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0435\u043b\u044c","\u043c\u0430\u0439","\u0438\u044e\u043d\u044c","\u0438\u044e\u043b\u044c","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043d\u0442\u044f\u0431\u0440\u044c","\u043e\u043a\u0442\u044f\u0431\u0440\u044c","\u043d\u043e\u044f\u0431\u0440\u044c","\u0434\u0435\u043a\u0430\u0431\u0440\u044c"],x.s)
B.F0=w(["M","S","S","R","K","J","S"],x.s)
B.a7D=w(["\u043d\u0435\u0434.","\u043f\u043e\u043d.","\u0432\u0442\u043e.","\u0441\u0440\u0435.","\u0447\u0435\u0442.","\u043f\u0435\u0442.","\u0441\u0430\u0431."],x.s)
B.F1=w(["dg.","dl.","dt.","dc.","dj.","dv.","ds."],x.s)
B.caW=w(["f.h.","e.h."],x.s)
B.a7E=w(["\u0436\u0435\u043a\u0441\u0435\u043d\u0431\u0456","\u0434\u04af\u0439\u0441\u0435\u043d\u0431\u0456","\u0441\u0435\u0439\u0441\u0435\u043d\u0431\u0456","\u0441\u04d9\u0440\u0441\u0435\u043d\u0431\u0456","\u0431\u0435\u0439\u0441\u0435\u043d\u0431\u0456","\u0436\u04b1\u043c\u0430","\u0441\u0435\u043d\u0431\u0456"],x.s)
B.a7F=w(["\u0ead\u0eb2\u0e97\u0eb4\u0e94","\u0e88\u0eb1\u0e99","\u0ead\u0eb1\u0e87\u0e84\u0eb2\u0e99","\u0e9e\u0eb8\u0e94","\u0e9e\u0eb0\u0eab\u0eb1\u0e94","\u0eaa\u0eb8\u0e81","\u0ec0\u0eaa\u0ebb\u0eb2"],x.s)
B.a7G=w(["s\xe1nz\xe1 ya yambo","s\xe1nz\xe1 ya m\xedbal\xe9","s\xe1nz\xe1 ya m\xeds\xe1to","s\xe1nz\xe1 ya m\xednei","s\xe1nz\xe1 ya m\xedt\xe1no","s\xe1nz\xe1 ya mot\xf3b\xe1","s\xe1nz\xe1 ya nsambo","s\xe1nz\xe1 ya mwambe","s\xe1nz\xe1 ya libwa","s\xe1nz\xe1 ya z\xf3mi","s\xe1nz\xe1 ya z\xf3mi na m\u0254\u030ck\u0254\u0301","s\xe1nz\xe1 ya z\xf3mi na m\xedbal\xe9"],x.s)
B.a7H=w(["\u091c\u0928\u0970","\u092b\u093c\u0930\u0970","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u0948\u0932","\u092e\u0908","\u091c\u0942\u0928","\u091c\u0941\u0932\u0970","\u0905\u0917\u0970","\u0938\u093f\u0924\u0970","\u0905\u0915\u094d\u091f\u0942\u0970","\u0928\u0935\u0970","\u0926\u093f\u0938\u0970"],x.s)
B.cb6=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0\u179f\u17d2\u1794\u178f\u17b7\u17cd","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.cba=w(["{1}\u060c \u0633\u0627\u0639\u062a {0}","{1}\u060c \u0633\u0627\u0639\u062a {0}","{1}\u060c\u200f {0}","{1}\u060c\u200f {0}"],x.s)
B.cbc=w(["\u0ca4\u0ccd\u0cb0\u0cc8 1","\u0ca4\u0ccd\u0cb0\u0cc8 2","\u0ca4\u0ccd\u0cb0\u0cc8 3","\u0ca4\u0ccd\u0cb0\u0cc8 4"],x.s)
B.cbg=w(["p\u0159ed na\u0161\xedm letopo\u010dtem","na\u0161eho letopo\u010dtu"],x.s)
B.cbh=w(["X","F","M","A","M","X","X","A","S","O","N","D"],x.s)
B.cbj=w(["p.d.","m.d."],x.s)
B.cbl=w(["ikota yesi-1","ikota yesi-2","ikota yesi-3","ikota yesi-4"],x.s)
B.cbm=w(["\u0434\u0430 \u043d\u0430\u0440\u0430\u0434\u0436\u044d\u043d\u043d\u044f \u0425\u0440\u044b\u0441\u0442\u043e\u0432\u0430","\u0430\u0434 \u043d\u0430\u0440\u0430\u0434\u0436\u044d\u043d\u043d\u044f \u0425\u0440\u044b\u0441\u0442\u043e\u0432\u0430"],x.s)
B.cbq=w(["tammikuuta","helmikuuta","maaliskuuta","huhtikuuta","toukokuuta","kes\xe4kuuta","hein\xe4kuuta","elokuuta","syyskuuta","lokakuuta","marraskuuta","joulukuuta"],x.s)
B.a7L=w(["ig.","al.","ar.","az.","og.","or.","lr."],x.s)
B.aRi=new A.fJ(9,13)
B.aR6=new A.fJ(32,32)
B.aR5=new A.fJ(160,160)
B.aR8=new A.fJ(5760,5760)
B.aRb=new A.fJ(8192,8202)
B.aRc=new A.fJ(8232,8233)
B.aRe=new A.fJ(8239,8239)
B.aRf=new A.fJ(8287,8287)
B.aR3=new A.fJ(12288,12288)
B.aR9=new A.fJ(65279,65279)
B.cbu=w([B.aRi,B.aR6,B.aR5,B.aR8,B.aRb,B.aRc,B.aRe,B.aRf,B.aR3,B.aR9],x.I)
B.a7M=w(["\u0930\u0935\u093f\u0935\u093e\u0930","\u0938\u094b\u092e\u0935\u093e\u0930","\u092e\u0902\u0917\u0932\u0935\u093e\u0930","\u092c\u0941\u0927\u0935\u093e\u0930","\u0917\u0941\u0930\u0941\u0935\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u0935\u093e\u0930","\u0936\u0928\u093f\u0935\u093e\u0930"],x.s)
B.cbw=w(["\xd6\xd6","\xd6S"],x.s)
B.cbx=w(["\u0c95\u0ccd\u0cb0\u0cbf.\u0caa\u0cc2","\u0c95\u0ccd\u0cb0\u0cbf.\u0cb6"],x.s)
B.cby=w(["EEEE\u0e17\u0e35\u0e48 d MMMM G y","d MMMM G y","d MMM y","d/M/yy"],x.s)
B.cbz=w(["prie\u0161piet","popiet"],x.s)
B.cbB=w(["K.a.","K.o."],x.s)
B.cbD=w(["1\u0ab2\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","2\u0a9c\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","3\u0a9c\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","4\u0aa5\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8"],x.s)
B.a7N=w(["s\xf8n.","man.","tirs.","ons.","tors.","fre.","l\xf8r."],x.s)
B.cbJ=w(["Yambo ya Y\xe9zu Kr\xeds","Nsima ya Y\xe9zu Kr\xeds"],x.s)
B.a7O=w(["\u7d00\u5143\u524d","\u897f\u66a6"],x.s)
B.a7P=w(["\u0a9c\u0abe","\u0aab\u0ac7","\u0aae\u0abe","\u0a8f","\u0aae\u0ac7","\u0a9c\u0ac2","\u0a9c\u0ac1","\u0a91","\u0ab8","\u0a91","\u0aa8","\u0aa1\u0abf"],x.s)
B.cbP=w(["1e kwartaal","2e kwartaal","3e kwartaal","4e kwartaal"],x.s)
B.cbS=w(["de.","du."],x.s)
B.cbW=w(["i. e.","i. sz."],x.s)
B.a7Q=w(["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"],x.s)
B.a7R=w(["sunnudagur","m\xe1nudagur","\xferi\xf0judagur","mi\xf0vikudagur","fimmtudagur","f\xf6studagur","laugardagur"],x.s)
B.cc0=w(["Kurisito Atakaijire","Kurisito Yaijire"],x.s)
B.cc3=w(["\u0126d","T","Tl","Er","\u0126m","\u0120m","Sb"],x.s)
B.a7T=w(["Gen.","C\u02bchwe.","Meur.","Ebr.","Mae","Mezh.","Goue.","Eost","Gwen.","Here","Du","Kzu."],x.s)
B.a7U=w(["\u1007\u1014\u103a\u1014\u101d\u102b\u101b\u102e","\u1016\u1031\u1016\u1031\u102c\u103a\u101d\u102b\u101b\u102e","\u1019\u1010\u103a","\u1027\u1015\u103c\u102e","\u1019\u1031","\u1007\u103d\u1014\u103a","\u1007\u1030\u101c\u102d\u102f\u1004\u103a","\u1029\u1002\u102f\u1010\u103a","\u1005\u1000\u103a\u1010\u1004\u103a\u1018\u102c","\u1021\u1031\u102c\u1000\u103a\u1010\u102d\u102f\u1018\u102c","\u1014\u102d\u102f\u101d\u1004\u103a\u1018\u102c","\u1012\u102e\u1007\u1004\u103a\u1018\u102c"],x.s)
B.F3=w(["\u9031\u65e5","\u9031\u4e00","\u9031\u4e8c","\u9031\u4e09","\u9031\u56db","\u9031\u4e94","\u9031\u516d"],x.s)
B.a7V=w(["CN","Th\u1ee9 2","Th\u1ee9 3","Th\u1ee9 4","Th\u1ee9 5","Th\u1ee9 6","Th\u1ee9 7"],x.s)
B.F4=w(["G","F","M","A","M","G","L","A","S","O","N","D"],x.s)
B.lv=w(["K1","K2","K3","K4"],x.s)
B.ccr=w(["KK","BK"],x.s)
B.ccv=w(["KS1","KS2","KS3","KS4"],x.s)
B.vl=w(["s\xf8n.","man.","tir.","ons.","tor.","fre.","l\xf8r."],x.s)
B.a80=w(["m.","p."],x.s)
B.ccx=w(["KV1","KV2","KV3","KV4"],x.s)
B.ccE=w(["createSurface","updateComponents","updateDataModel","deleteSurface","callRendererFunction","agentFunctionResponse"],x.s)
B.F5=w(["n","p","u","s","\u010d","p","s"],x.s)
B.ccH=w(["1Hh","2Hh","3Hh","4Hh"],x.s)
B.a82=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.a83=w(["\u0b9c\u0ba9\u0bb5\u0bb0\u0bbf","\u0baa\u0bbf\u0baa\u0bcd\u0bb0\u0bb5\u0bb0\u0bbf","\u0bae\u0bbe\u0bb0\u0bcd\u0b9a\u0bcd","\u0b8f\u0baa\u0bcd\u0bb0\u0bb2\u0bcd","\u0bae\u0bc7","\u0b9c\u0bc2\u0ba9\u0bcd","\u0b9c\u0bc2\u0bb2\u0bc8","\u0b86\u0b95\u0bb8\u0bcd\u0b9f\u0bcd","\u0b9a\u0bc6\u0baa\u0bcd\u0b9f\u0bae\u0bcd\u0baa\u0bb0\u0bcd","\u0b85\u0b95\u0bcd\u0b9f\u0bcb\u0baa\u0bb0\u0bcd","\u0ba8\u0bb5\u0bae\u0bcd\u0baa\u0bb0\u0bcd","\u0b9f\u0bbf\u0b9a\u0bae\u0bcd\u0baa\u0bb0\u0bcd"],x.s)
B.ccK=w(["\u0434\u0430 \u043d.\u044d.","\u043d.\u044d."],x.s)
B.ccM=w(["\xeenainte de Hristos","dup\u0103 Hristos"],x.s)
B.F6=w(["nedjelja","ponedjeljak","utorak","srijeda","\u010detvrtak","petak","subota"],x.s)
B.F7=w(["\u0627\u062a\u0648\u0627\u0631","\u067e\u06cc\u0631","\u0645\u0646\u06af\u0644","\u0628\u062f\u06be","\u062c\u0645\u0639\u0631\u0627\u062a","\u062c\u0645\u0639\u06c1","\u06c1\u0641\u062a\u06c1"],x.s)
B.a86=w(["Zen\xe2r","Fevr\xe2r","Mar\xe7","Avr\xeel","Mai","Jugn","Lui","Avost","Setembar","Otubar","Novembar","Dicembar"],x.s)
B.a87=w(["\u0441\u0456\u0447.","\u043b\u044e\u0442.","\u0431\u0435\u0440.","\u043a\u0432\u0456\u0442.","\u0442\u0440\u0430\u0432.","\u0447\u0435\u0440\u0432.","\u043b\u0438\u043f.","\u0441\u0435\u0440\u043f.","\u0432\u0435\u0440.","\u0436\u043e\u0432\u0442.","\u043b\u0438\u0441\u0442.","\u0433\u0440\u0443\u0434."],x.s)
B.cd0=w(["m.a.","milodiy"],x.s)
B.cd1=w(["\u042f\u043d\u0432","\u0424\u0435\u0432","\u041c\u0430\u0440","\u0410\u043f\u0440","\u041c\u0430\u0439","\u0418\u044e\u043d","\u0418\u044e\u043b","\u0410\u0432\u0433","\u0421\u0435\u043d","\u041e\u043a\u0442","\u041d\u043e\u044f","\u0414\u0435\u043a"],x.s)
B.cd9=w(["1. \u0442\u0440\u0438\u043c.","2. \u0442\u0440\u0438\u043c.","3. \u0442\u0440\u0438\u043c.","4. \u0442\u0440\u0438\u043c."],x.s)
B.a88=w(["s\xf6n","m\xe5n","tis","ons","tors","fre","l\xf6r"],x.s)
B.nC=w(["a.C.","d.C."],x.s)
B.cdn=w(["\u0d1e","\u0d24\u0d3f","\u0d1a\u0d4a","\u0d2c\u0d41","\u0d35\u0d4d\u0d2f\u0d3e","\u0d35\u0d46","\u0d36"],x.s)
B.kG=w(["a.m.","p.m."],x.s)
B.cdo=w(["\u1229\u12651","\u1229\u12652","\u1229\u12653","\u1229\u12654"],x.s)
B.cdr=w(["\u0e81\u0ec8\u0ead\u0e99\u0e97\u0ec8\u0ebd\u0e87","\u0eab\u0ebc\u0eb1\u0e87\u0e97\u0ec8\u0ebd\u0e87"],x.s)
B.a89=w(["jan.","febr.","m\xe1rc.","\xe1pr.","m\xe1j.","j\xfan.","j\xfal.","aug.","szept.","okt.","nov.","dec."],x.s)
B.a8a=w(["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"],x.s)
B.cdu=w(["\u049b\u0430\u04a3\u0442\u0430\u0440","\u0430\u049b\u043f\u0430\u043d","\u043d\u0430\u0443\u0440\u044b\u0437","\u0441\u04d9\u0443\u0456\u0440","\u043c\u0430\u043c\u044b\u0440","\u043c\u0430\u0443\u0441\u044b\u043c","\u0448\u0456\u043b\u0434\u0435","\u0442\u0430\u043c\u044b\u0437","\u049b\u044b\u0440\u043a\u04af\u0439\u0435\u043a","\u049b\u0430\u0437\u0430\u043d","\u049b\u0430\u0440\u0430\u0448\u0430","\u0436\u0435\u043b\u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.F8=w(["\u05d9\u05e0\u05d5\u05f3","\u05e4\u05d1\u05e8\u05f3","\u05de\u05e8\u05e5","\u05d0\u05e4\u05e8\u05f3","\u05de\u05d0\u05d9","\u05d9\u05d5\u05e0\u05d9","\u05d9\u05d5\u05dc\u05d9","\u05d0\u05d5\u05d2\u05f3","\u05e1\u05e4\u05d8\u05f3","\u05d0\u05d5\u05e7\u05f3","\u05e0\u05d5\u05d1\u05f3","\u05d3\u05e6\u05de\u05f3"],x.s)
B.cdw=w(["Jan","Feb","Mar","Apr","May","June","July","Aug","Sept","Oct","Nov","Dec"],x.s)
B.cdy=w(["1\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","2\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","3\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","4\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02"],x.s)
B.cdz=w(["1\u0b2e \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","2\u0b5f \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","3\u0b5f \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","4\u0b30\u0b4d\u0b25 \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38"],x.s)
B.Pg=w(["\u0642\u0628\u0644 \u0627\u0644\u0645\u064a\u0644\u0627\u062f","\u0645\u064a\u0644\u0627\u062f\u064a"],x.s)
B.cdK=w(["J.-C. \u0272\u025b","ni J.-C."],x.s)
B.a8d=w(["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],x.s)
B.a8e=w(["zan","feb","mar","awi","m\u025b","zuw","zul","uti","s\u025bt","\u0254ku","now","des"],x.s)
B.ce1=w(["HH:mm:ss, zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.F9=w(["\u041d\u044f","\u0414\u0430","\u041c\u044f","\u041b\u0445","\u041f\u04af","\u0411\u0430","\u0411\u044f"],x.s)
B.ce5=w(["EEEE, y. 'gada' d. MMMM","y. 'gada' d. MMMM","y. 'gada' d. MMM","dd.MM.yy"],x.s)
B.a8n=w(["\u0d1e\u0d3e\u0d2f\u0d7c","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d7e","\u0d1a\u0d4a\u0d35\u0d4d\u0d35","\u0d2c\u0d41\u0d27\u0d7b","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d02","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f","\u0d36\u0d28\u0d3f"],x.s)
B.ced=w(["sv\u0113td.","pirmd.","otrd.","tre\u0161d.","ceturtd.","piektd.","sestd."],x.s)
B.cef=w(["\u0431.\u0437.\u0447.","\u0431.\u0437."],x.s)
B.a8o=w(["Sul","Lun","Meu.","Mer.","Yaou","Gwe.","Sad."],x.s)
B.cei=w(["thg 1","thg 2","thg 3","thg 4","thg 5","thg 6","thg 7","thg 8","thg 9","thg 10","thg 11","thg 12"],x.s)
B.cej=w(["pre nove ere","nove ere"],x.s)
B.a8p=w(["{1}{0}","{1}{0}","{1}{0}","{1}{0}"],x.s)
B.a8q=w(["Januari","Februari","Machi","Aprili","Mei","Juni","Julai","Agosti","Septemba","Oktoba","Novemba","Desemba"],x.s)
B.Fa=w(["Linggo","Lunes","Martes","Miyerkules","Huwebes","Biyernes","Sabado"],x.s)
B.a8r=w(["Ionawr","Chwefror","Mawrth","Ebrill","Mai","Mehefin","Gorffennaf","Awst","Medi","Hydref","Tachwedd","Rhagfyr"],x.s)
B.a8s=w(["kari","nt\u025bn\u025b","tarata","araba","alamisa","juma","sibiri"],x.s)
B.cez=w(["1. \u010det.","2. \u010det.","3. \u010det.","4. \u010det."],x.s)
B.Ph=w(["av. J.-C.","ap. J.-C."],x.s)
B.a8u=w(["zzzz HH:mm:ss","z HH:mm:ss","HH:mm:ss","HH:mm"],x.s)
B.Pi=w(["{1}\u060c {0}","{1}\u060c {0}","{1}\u060c {0}","{1}\u060c {0}"],x.s)
B.ceG=w(["\u0421","\u041b","\u0411","\u041a","\u0422","\u0427","\u041b","\u0421","\u0412","\u0416","\u041b","\u0413"],x.s)
B.a8v=w(["1-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","2-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","3-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","4-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.a8w=w(["xan.","feb.","mar.","abr.","maio","xu\xf1o","xul.","ago.","set.","out.","nov.","dec."],x.s)
B.ceJ=w(["p.K.","mb.K."],x.s)
B.a8x=w(["Yak","Dush","Sesh","Chor","Pay","Jum","Shan"],x.s)
B.ceS=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.ceT=w(["\u0574.\u0569.\u0561.","\u0574.\u0569."],x.s)
B.ceV=w(["tremujori i par\xeb","tremujori i dyt\xeb","tremujori i tret\xeb","tremujori i kat\xebrt"],x.s)
B.ceZ=w(["\u0a2a\u0a39\u0a3f\u0a32\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a26\u0a42\u0a1c\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a24\u0a40\u0a1c\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a1a\u0a4c\u0a25\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40"],x.s)
B.cf_=w(["Telovolana voalohany","Telovolana faharoa","Telovolana fahatelo","Telovolana fahefatra"],x.s)
B.a8z=w(["\u0cad\u0cbe\u0ca8\u0cc1\u0cb5\u0cbe\u0cb0","\u0cb8\u0ccb\u0cae\u0cb5\u0cbe\u0cb0","\u0cae\u0c82\u0c97\u0cb3\u0cb5\u0cbe\u0cb0","\u0cac\u0cc1\u0ca7\u0cb5\u0cbe\u0cb0","\u0c97\u0cc1\u0cb0\u0cc1\u0cb5\u0cbe\u0cb0","\u0cb6\u0cc1\u0c95\u0ccd\u0cb0\u0cb5\u0cbe\u0cb0","\u0cb6\u0ca8\u0cbf\u0cb5\u0cbe\u0cb0"],x.s)
B.a8B=w(["S","M","D","W","D","V","S"],x.s)
B.cfa=w(["vm.","nm."],x.s)
B.a8D=w(["\u0a10","\u0a38\u0a4b","\u0a2e\u0a70","\u0a2c\u0a41\u0a71","\u0a35\u0a40","\u0a38\u0a3c\u0a41\u0a71","\u0a38\u0a3c"],x.s)
B.cfg=w(["\u0c24\u0c4d\u0c30\u0c481","\u0c24\u0c4d\u0c30\u0c482","\u0c24\u0c4d\u0c30\u0c483","\u0c24\u0c4d\u0c30\u0c484"],x.s)
B.cfh=w(["1-ci kv.","2-ci kv.","3-c\xfc kv.","4-c\xfc kv."],x.s)
B.cfl=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","d/M/y"],x.s)
B.a8F=w(["Genver","C\u02bchwevrer","Meurzh","Ebrel","Mae","Mezheven","Gouere","Eost","Gwengolo","Here","Du","Kerzu"],x.s)
B.kH=w(["\u0627\u0644\u0623\u062d\u062f","\u0627\u0644\u0627\u062b\u0646\u064a\u0646","\u0627\u0644\u062b\u0644\u0627\u062b\u0627\u0621","\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621","\u0627\u0644\u062e\u0645\u064a\u0633","\u0627\u0644\u062c\u0645\u0639\u0629","\u0627\u0644\u0633\u0628\u062a"],x.s)
B.cfn=w(["antes de Cristo","despois de Cristo"],x.s)
B.Pj=w(["EEEE d MMMM y","d MMMM y","d MMM y","d/M/yy"],x.s)
B.cfq=w(["th\xe1ng 1","th\xe1ng 2","th\xe1ng 3","th\xe1ng 4","th\xe1ng 5","th\xe1ng 6","th\xe1ng 7","th\xe1ng 8","th\xe1ng 9","th\xe1ng 10","th\xe1ng 11","th\xe1ng 12"],x.s)
B.cft=w(["\u0d2c\u0d3f\u0d38\u0d3f","\u0d0e\u0d21\u0d3f"],x.s)
B.a8H=w(["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ago","Sep","Okt","Nov","Des"],x.s)
B.a8I=w(["EEEE, d. MMMM y.","d. MMMM y.","d. M. y.","d. M. y."],x.s)
B.cfF=w(["J","F","M","E","M","J","J","A","S","O","N","D"],x.s)
B.cfH=w(["\u0554\u0580\u056b\u057d\u057f\u0578\u057d\u056b\u0581 \u0561\u057c\u0561\u057b","\u0554\u0580\u056b\u057d\u057f\u0578\u057d\u056b\u0581 \u0570\u0565\u057f\u0578"],x.s)
B.cfI=w(["EEEE \u062f y \u062f MMMM d","y MMMM d","y MMM d","y/M/d"],x.s)
B.dzu=new C.Y("@catalogId","catalogId")
B.ari=new C.Y("@metadata","metadata")
B.arg=new C.Y("@accessibility","accessibility")
B.arh=new C.Y("@checks","checks")
B.cfJ=w([B.dzu,B.ari,B.arg,B.arh],x.m_)
B.cfK=w(["1-\u0448\u044b \u043a\u0432\u0430\u0440\u0442\u0430\u043b","2-\u0433\u0456 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","3-\u0446\u0456 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","4-\u0442\u044b \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.aR1=new A.fJ(0,9)
B.aR2=new A.fJ(11,12)
B.aR4=new A.fJ(14,8231)
B.aRd=new A.fJ(8234,1114111)
B.cfL=w([B.aR1,B.aR2,B.aR4,B.aRd],x.I)
B.cfM=w(["r.n.","i.n."],x.s)
B.a8L=w(["I","F","M","A","M","I","I","A","S","O","N","D"],x.s)
B.cfN=w(["\u0698\u0627\u0646\u0648\u06cc\u0647\u0654","\u0641\u0648\u0631\u06cc\u0647\u0654","\u0645\u0627\u0631\u0633","\u0622\u0648\u0631\u06cc\u0644","\u0645\u0647\u0654","\u0698\u0648\u0626\u0646","\u0698\u0648\u0626\u06cc\u0647\u0654","\u0627\u0648\u062a","\u0633\u067e\u062a\u0627\u0645\u0628\u0631","\u0627\u06a9\u062a\u0628\u0631","\u0646\u0648\u0627\u0645\u0628\u0631","\u062f\u0633\u0627\u0645\u0628\u0631"],x.s)
B.Pl=w(["\u0635","\u0645"],x.s)
B.cfU=w(["para Krishtit","mbas Krishtit"],x.s)
B.cfV=w(["PG","PTG"],x.s)
B.cfW=w(["sausis","vasaris","kovas","balandis","gegu\u017e\u0117","bir\u017eelis","liepa","rugpj\u016btis","rugs\u0117jis","spalis","lapkritis","gruodis"],x.s)
B.cfZ=w(["D","L","M","M","X","V","S"],x.s)
B.cg0=w(["N","P","W","\u015a","C","P","S"],x.s)
B.a8Q=w(["\u0b9e\u0bbe\u0baf\u0bbf\u0bb1\u0bc1","\u0ba4\u0bbf\u0b99\u0bcd\u0b95\u0bb3\u0bcd","\u0b9a\u0bc6\u0bb5\u0bcd\u0bb5\u0bbe\u0baf\u0bcd","\u0baa\u0bc1\u0ba4\u0ba9\u0bcd","\u0bb5\u0bbf\u0baf\u0bbe\u0bb4\u0ba9\u0bcd","\u0bb5\u0bc6\u0bb3\u0bcd\u0bb3\u0bbf","\u0b9a\u0ba9\u0bbf"],x.s)
B.cg1=w(["1-\u056b\u0576 \u0565\u057c\u0574\u057d.","2-\u0580\u0564 \u0565\u057c\u0574\u057d.","3-\u0580\u0564 \u0565\u057c\u0574\u057d.","4-\u0580\u0564 \u0565\u057c\u0574\u057d."],x.s)
B.a8R=w(["Robo ya 1","Robo ya 2","Robo ya 3","Robo ya 4"],x.s)
B.cg9=w(["d MMMM y EEEE","d MMMM y","d MMM y","d.MM.y"],x.s)
B.cgb=w(["EEEE d. MMMM y","d. MMMM y","d. M. y","dd.MM.yy"],x.s)
B.a8T=w(["Y","F","M","A","M","I","I","A","S","O","N","D"],x.s)
B.a8V=w(["\u05dc\u05e4\u05e0\u05d4\u05f4\u05e1","\u05dc\u05e1\u05e4\u05d9\u05e8\u05d4"],x.s)
B.a8W=w(["KBZ","KBR","KST","KKN","KTN","KMK","KMS","KMN","KMW","KKM","KNK","KNB"],x.s)
B.a8X=w(["\uc77c\uc694\uc77c","\uc6d4\uc694\uc77c","\ud654\uc694\uc77c","\uc218\uc694\uc77c","\ubaa9\uc694\uc77c","\uae08\uc694\uc77c","\ud1a0\uc694\uc77c"],x.s)
B.aA3=new A.xb(1,"number")
B.aA4=new A.xb(3,"array")
B.aA5=new A.xb(4,"object")
B.cgl=w([B.tm,B.aA3,B.Bb,B.aA4,B.aA5,B.pZ,B.Vl,B.ob],C.K("q<xb>"))
B.Pn=w(["f\xf8r Kristus","etter Kristus"],x.s)
B.cgm=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd-MM-y"],x.s)
B.a8Y=w(["\u13a4\u13c3","\u13a7\u13a6","\u13a0\u13c5","\u13a7\u13ec","\u13a0\u13c2","\u13d5\u13ad","\u13ab\u13f0","\u13a6\u13b6","\u13da\u13b5","\u13da\u13c2","\u13c5\u13d3","\u13a5\u13cd"],x.s)
B.a9_=w(["\u0540","\u0553","\u0544","\u0531","\u0544","\u0540","\u0540","\u0555","\u054d","\u0540","\u0546","\u0534"],x.s)
B.a90=w(["\u0c06\u0c26\u0c3f","\u0c38\u0c4b\u0c2e","\u0c2e\u0c02\u0c17\u0c33","\u0c2c\u0c41\u0c27","\u0c17\u0c41\u0c30\u0c41","\u0c36\u0c41\u0c15\u0c4d\u0c30","\u0c36\u0c28\u0c3f"],x.s)
B.cgr=w(["1ste kwartaal","2de kwartaal","3de kwartaal","4de kwartaal"],x.s)
B.cgu=w(["1. nelj\xe4nnes","2. nelj\xe4nnes","3. nelj\xe4nnes","4. nelj\xe4nnes"],x.s)
B.cgy=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","y-MM-dd"],x.s)
B.dh=w(["Q1","Q2","Q3","Q4"],x.s)
B.a91=w(["\u0d1c\u0d28\u0d41","\u0d2b\u0d46\u0d2c\u0d4d\u0d30\u0d41","\u0d2e\u0d3e\u0d7c","\u0d0f\u0d2a\u0d4d\u0d30\u0d3f","\u0d2e\u0d47\u0d2f\u0d4d","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42\u0d32\u0d48","\u0d13\u0d17","\u0d38\u0d46\u0d2a\u0d4d\u0d31\u0d4d\u0d31\u0d02","\u0d12\u0d15\u0d4d\u0d1f\u0d4b","\u0d28\u0d35\u0d02","\u0d21\u0d3f\u0d38\u0d02"],x.s)
B.a92=w(["\u0e2d\u0e32","\u0e08","\u0e2d","\u0e1e","\u0e1e\u0e24","\u0e28","\u0e2a"],x.s)
B.cgC=w(["v.C.","n.C."],x.s)
B.cgF=w(["fyrir Krist","eftir Krist"],x.s)
B.cgH=w(["Alohan\u2019i JK","Aorian\u2019i JK"],x.s)
B.aKs=new C.bw(0,D.ap,D.xH,D.GQ,32)
B.cgJ=w([B.aKs],x.V)
B.a94=w(["U","O","M","A","M","E","U","A","I","U","A","A"],x.s)
B.cgN=w(["J\xe4n.","Feb.","M\xe4rz","Apr.","Mai","Juni","Juli","Aug.","Sep.","Okt.","Nov.","Dez."],x.s)
B.cgR=w(["QK","WK"],x.s)
B.a95=w(["CN","T2","T3","T4","T5","T6","T7"],x.s)
B.a96=w(["dum.","lun.","mar.","mie.","joi","vin.","s\xe2m."],x.s)
B.cgT=w(["\u1325\u12cb\u1275","\u12a8\u1230\u12d3\u1275"],x.s)
B.cgX=w(["\u0442\u04a3","\u0442\u043a"],x.s)
B.pe=w(["S","M","D","M","D","F","S"],x.s)
B.chb=w(["\u1015\u1011\u1019 \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1012\u102f\u1010\u102d\u101a \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1010\u1010\u102d\u101a \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1005\u1010\u102f\u1010\u1039\u1011 \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a"],x.s)
B.a99=w(["\u10d8\u10d0\u10dc","\u10d7\u10d4\u10d1","\u10db\u10d0\u10e0","\u10d0\u10de\u10e0","\u10db\u10d0\u10d8","\u10d8\u10d5\u10dc","\u10d8\u10d5\u10da","\u10d0\u10d2\u10d5","\u10e1\u10d4\u10e5","\u10dd\u10e5\u10e2","\u10dc\u10dd\u10d4","\u10d3\u10d4\u10d9"],x.s)
B.vm=w(["januar","februar","mars","april","mai","juni","juli","august","september","oktober","november","desember"],x.s)
B.a9a=w(["\u1010","\u1010","\u1021","\u1017","\u1000","\u101e","\u1005"],x.s)
B.yQ=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd/MM/y"],x.s)
B.chd=w(["R1","R2","R3","R4"],x.s)
B.a9d=w(["\u091c","\u092b\u093c","\u092e\u093e","\u0905","\u092e","\u091c\u0942","\u091c\u0941","\u0905","\u0938\u093f","\u0905","\u0928","\u0926\u093f"],x.s)
B.a9f=w(["\u0daf\u0dd4","\u0db1","\u0db8\u0dd0","\u0db6","\u0dc0\u0dd9","\u0db4\u0ddc","\u0d87","\u0db1\u0dd2","\u0db6\u0dd2","\u0dc0","\u0d89","\u0d8b"],x.s)
B.chk=w(["RC","AD"],x.s)
B.a9g=w(["P","P","S","\xc7","P","C","C"],x.s)
B.chq=w(["priek\u0161p.","p\u0113cp."],x.s)
B.cht=w(["EEEE, dd MMMM, y","d MMMM, y","d MMM. y","dd.MM.yy"],x.s)
B.a9h=w(["sty","lut","mar","kwi","maj","cze","lip","sie","wrz","pa\u017a","lis","gru"],x.s)
B.a9i=w(["\u09a6\u09c7\u0993","\u09b8\u09cb\u09ae","\u09ae\u0999\u09cd\u0997\u09b2","\u09ac\u09c1\u09a7","\u09ac\u09c3\u09b9","\u09b6\u09c1\u0995\u09cd\u09f0","\u09b6\u09a8\u09bf"],x.s)
B.a9k=w(["S","P","O","T","C","P","S"],x.s)
B.a9l=w(["\u0642\u0628\u0644 \u0645\u0633\u06cc\u062d","\u0639\u06cc\u0633\u0648\u06cc"],x.s)
B.a9m=w(["Zen","Fev","Mar","Avr","Mai","Jug","Lui","Avo","Set","Otu","Nov","Dic"],x.s)
B.a9n=w(["J","V","M","A","M","J","J","A","S","O","N","D"],x.s)
B.chI=w(["\u0e95\u0ea11","\u0e95\u0ea12","\u0e95\u0ea13","\u0e95\u0ea14"],x.s)
B.chP=w(["y. MMMM d., EEEE","y. MMMM d.","y. MMM d.","y. MM. dd."],x.s)
B.chS=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u06d0\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a9p=w(["\u0c06\u0c26\u0c3f\u0c35\u0c3e\u0c30\u0c02","\u0c38\u0c4b\u0c2e\u0c35\u0c3e\u0c30\u0c02","\u0c2e\u0c02\u0c17\u0c33\u0c35\u0c3e\u0c30\u0c02","\u0c2c\u0c41\u0c27\u0c35\u0c3e\u0c30\u0c02","\u0c17\u0c41\u0c30\u0c41\u0c35\u0c3e\u0c30\u0c02","\u0c36\u0c41\u0c15\u0c4d\u0c30\u0c35\u0c3e\u0c30\u0c02","\u0c36\u0c28\u0c3f\u0c35\u0c3e\u0c30\u0c02"],x.s)
B.Fc=w(["\u042f","\u0424","\u041c","\u0410","\u041c","\u0418","\u0418","\u0410","\u0421","\u041e","\u041d","\u0414"],x.s)
B.a9q=w(["V","H","K","Sze","Cs","P","Szo"],x.s)
B.chW=w(["S1","S2","S3","S4"],x.s)
B.a9s=w(["\u091c\u093e","\u092b\u0947","\u092e\u093e","\u090f","\u092e\u0947","\u091c\u0942","\u091c\u0941","\u0911","\u0938","\u0911","\u0928\u094b","\u0921\u093f"],x.s)
B.a9t=w(["\u897f\u5143\u524d","\u897f\u5143"],x.s)
B.ci2=w(["SA","CH"],x.s)
B.a9x=w(["\u0436\u0435\u043a\u0448\u0435\u043c\u0431\u0438","\u0434\u04af\u0439\u0448\u04e9\u043c\u0431\u04af","\u0448\u0435\u0439\u0448\u0435\u043c\u0431\u0438","\u0448\u0430\u0440\u0448\u0435\u043c\u0431\u0438","\u0431\u0435\u0439\u0448\u0435\u043c\u0431\u0438","\u0436\u0443\u043c\u0430","\u0438\u0448\u0435\u043c\u0431\u0438"],x.s)
B.a9y=w(["\u043d\u0435\u0434\u0435\u043b\u0430","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0440\u0442\u043e\u043a","\u043f\u0435\u0442\u043e\u043a","\u0441\u0430\u0431\u043e\u0442\u0430"],x.s)
B.cic=w(["SM1","SM2","SM3","SM4"],x.s)
B.a9A=w(["SM","M"],x.s)
B.a9B=w(["Jan","Feb","Mar","Apr","Mey","Jon","Jol","Aog","Sep","Okt","Nov","Des"],x.s)
B.a9C=w(["J","F","M","A","M","J","J","\xc1","S","O","N","D"],x.s)
B.cii=w(["EEEE, y MMMM dd","y MMMM d","y MMM d","yyyy-MM-dd"],x.s)
B.eE=w(["1","2","3","4","5","6","7","8","9","10","11","12"],x.s)
B.a9D=w(["HH:mm:ss (zzzz)","HH:mm:ss (z)","HH:mm:ss","HH:mm"],x.s)
B.a9E=w(["\u0c1c","\u0c2b\u0c3f","\u0c2e\u0c3e","\u0c0f","\u0c2e\u0c47","\u0c1c\u0c42","\u0c1c\u0c41","\u0c06","\u0c38\u0c46","\u0c05","\u0c28","\u0c21\u0c3f"],x.s)
B.Fd=w(["\u5468\u65e5","\u5468\u4e00","\u5468\u4e8c","\u5468\u4e09","\u5468\u56db","\u5468\u4e94","\u5468\u516d"],x.s)
B.a9F=w(["jan","feb","mrt","apr","mei","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.a9G=w(["\u0570\u0576\u057e","\u0583\u057f\u057e","\u0574\u0580\u057f","\u0561\u057a\u0580","\u0574\u0575\u057d","\u0570\u0576\u057d","\u0570\u056c\u057d","\u0585\u0563\u057d","\u057d\u0565\u057a","\u0570\u0578\u056f","\u0576\u0578\u0575","\u0564\u0565\u056f"],x.s)
B.ciw=w(["1el kwart","2ni kwart","3et kwart","4ba\u2019 kwart"],x.s)
B.ih=w(["T1","T2","T3","T4"],x.s)
B.a9H=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.a9I=w(["jan.","feb.","mar.","apr.","maj","jun.","jul.","aug.","sep.","okt.","nov.","dec."],x.s)
B.ciF=w(["TCN","SCN"],x.s)
B.a9J=w(["\u0930\u0935\u093f\u0935\u093e\u0930","\u0938\u094b\u092e\u0935\u093e\u0930","\u092e\u0902\u0917\u0933\u0935\u093e\u0930","\u092c\u0941\u0927\u0935\u093e\u0930","\u0917\u0941\u0930\u0941\u0935\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u0935\u093e\u0930","\u0936\u0928\u093f\u0935\u093e\u0930"],x.s)
B.ciJ=w(["\u0a88\u0ab8\u0ab5\u0ac0\u0ab8\u0aa8 \u0aaa\u0ac2\u0ab0\u0acd\u0ab5\u0ac7","\u0a87\u0ab8\u0ab5\u0ac0\u0ab8\u0aa8"],x.s)
B.ciM=w(["y\u202f'\u043e\u043d\u044b' MMMM'\u044b\u043d' d, EEEE '\u0433\u0430\u0440\u0430\u0433'","y\u202f'\u043e\u043d\u044b' MMMM'\u044b\u043d' d","y\u202f'\u043e\u043d\u044b' MMM'\u044b\u043d' d","y.MM.dd"],x.s)
B.ciP=w(["TO","TK"],x.s)
B.ciV=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","dd.MM.y"],x.s)
B.a9M=w(["Sondag","Maandag","Dinsdag","Woensdag","Donderdag","Vrydag","Saterdag"],x.s)
B.cjm=w(["\u1014\u1036\u1014\u1000\u103a","\u100a\u1014\u1031"],x.s)
B.cjn=w(["lib\xf3so ya","nsima ya Y"],x.s)
B.ii=w(["h:mm:ss\u202fa zzzz","h:mm:ss\u202fa z","h:mm:ss\u202fa","h:mm\u202fa"],x.s)
B.a9S=w(["\u0b9c","\u0baa\u0bbf","\u0bae\u0bbe","\u0b8f","\u0bae\u0bc7","\u0b9c\u0bc2","\u0b9c\u0bc2","\u0b86","\u0b9a\u0bc6","\u0b85","\u0ba8","\u0b9f\u0bbf"],x.s)
B.a9T=w(["\u0d89\u0dbb\u0dd2\u0daf\u0dcf","\u0dc3\u0db3\u0dd4\u0daf\u0dcf","\u0d85\u0d9f\u0dc4\u0dbb\u0dd4\u0dc0\u0dcf\u0daf\u0dcf","\u0db6\u0daf\u0dcf\u0daf\u0dcf","\u0db6\u0dca\u200d\u0dbb\u0dc4\u0dc3\u0dca\u0db4\u0dad\u0dd2\u0db1\u0dca\u0daf\u0dcf","\u0dc3\u0dd2\u0d9a\u0dd4\u0dbb\u0dcf\u0daf\u0dcf","\u0dc3\u0dd9\u0db1\u0dc3\u0dd4\u0dbb\u0dcf\u0daf\u0dcf"],x.s)
B.a9U=w(["igandea","astelehena","asteartea","asteazkena","osteguna","ostirala","larunbata"],x.s)
B.a9V=w(["nedelja","ponedeljak","utorak","sreda","\u010detvrtak","petak","subota"],x.s)
B.Fe=w(["EEEE, d. MMMM y","d. MMMM y","dd.MM.y","dd.MM.yy"],x.s)
B.a9X=w(["LP","P1","P2","P3","P4","P5","P6"],x.s)
B.a9Y=w(["\u0458\u0430\u043d\u0443\u0430\u0440\u0438","\u0444\u0435\u0432\u0440\u0443\u0430\u0440\u0438","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0458","\u0458\u0443\u043d\u0438","\u0458\u0443\u043b\u0438","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0432\u0440\u0438","\u043e\u043a\u0442\u043e\u043c\u0432\u0440\u0438","\u043d\u043e\u0435\u043c\u0432\u0440\u0438","\u0434\u0435\u043a\u0435\u043c\u0432\u0440\u0438"],x.s)
B.aa_=w(["e","y","m","m","m","m","p"],x.s)
B.cjP=w(["1. kv.","2. kv.","3. kv.","4. kv."],x.s)
B.cjQ=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd.MM.y"],x.s)
B.cjV=w(["1-\u0447\u0435\u0439.","2-\u0447\u0435\u0439.","3-\u0447\u0435\u0439.","4-\u0447\u0435\u0439."],x.s)
B.cjY=w(["J","F","M","A","M","\u0120","L","A","S","O","N","D"],x.s)
B.ck_=w(["\u0d9a\u0dcf\u0dbb\u0dca:1","\u0d9a\u0dcf\u0dbb\u0dca:2","\u0d9a\u0dcf\u0dbb\u0dca:3","\u0d9a\u0dcf\u0dbb\u0dca:4"],x.s)
B.aa2=w(["ISonto","UMsombuluko","ULwesibili","ULwesithathu","ULwesine","ULwesihlanu","UMgqibelo"],x.s)
B.aNh=new A.aFb()
B.aNi=new A.aFc()
B.cka=w([B.aNh,B.aNi],C.K("q<RG>"))
B.ckb=w(["\u03c0.\u03a7.","\u03bc.\u03a7."],x.s)
B.cke=w(["\u0642.\u0645.","\u0645."],x.s)
B.aa4=w(["\u1007","\u1016","\u1019","\u1027","\u1019","\u1007","\u1007","\u1029","\u1005","\u1021","\u1014","\u1012"],x.s)
B.Pu=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","d/M/yy"],x.s)
B.dzI=new C.Y("true",!0)
B.dxW=new C.Y("false",!1)
B.dyN=new C.Y("null",null)
B.ckj=w([B.dzI,B.dxW,B.dyN],C.K("q<+(c,Q?)>"))
B.ckm=w(["dop.","pop."],x.s)
B.ckn=w(["1. nelj.","2. nelj.","3. nelj.","4. nelj."],x.s)
B.ckp=w(["\u0441\u0442\u0443","\u043b\u044e\u0442","\u0441\u0430\u043a","\u043a\u0440\u0430","\u043c\u0430\u044f","\u0447\u044d\u0440","\u043b\u0456\u043f","\u0436\u043d\u0456","\u0432\u0435\u0440","\u043a\u0430\u0441","\u043b\u0456\u0441","\u0441\u043d\u0435"],x.s)
B.aa7=w(["\u056f\u056b\u0580","\u0565\u0580\u056f","\u0565\u0580\u0584","\u0579\u0580\u0584","\u0570\u0576\u0563","\u0578\u0582\u0580","\u0577\u0562\u0569"],x.s)
B.aa8=w(["\u09a6","\u09b8","\u09ae","\u09ac","\u09ac","\u09b6","\u09b6"],x.s)
B.ckv=w(["\u1798\u17bb\u1793 \u1782.\u179f.","\u1782.\u179f."],x.s)
B.Ff=w(["\u0458","\u0444","\u043c","\u0430","\u043c","\u0458","\u0458","\u0430","\u0441","\u043e","\u043d","\u0434"],x.s)
B.pf=w(["Lin","Lun","Mar","Miy","Huw","Biy","Sab"],x.s)
B.ckz=w(["M\xd6","MS"],x.s)
B.aaa=w(["\u0a1c\u0a28\u0a35\u0a30\u0a40","\u0a2b\u0a3c\u0a30\u0a35\u0a30\u0a40","\u0a2e\u0a3e\u0a30\u0a1a","\u0a05\u0a2a\u0a4d\u0a30\u0a48\u0a32","\u0a2e\u0a08","\u0a1c\u0a42\u0a28","\u0a1c\u0a41\u0a32\u0a3e\u0a08","\u0a05\u0a17\u0a38\u0a24","\u0a38\u0a24\u0a70\u0a2c\u0a30","\u0a05\u0a15\u0a24\u0a42\u0a2c\u0a30","\u0a28\u0a35\u0a70\u0a2c\u0a30","\u0a26\u0a38\u0a70\u0a2c\u0a30"],x.s)
B.c3=w(["HH:mm:ss zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.aad=w(["dom","lun","mar","mie","joi","vin","sab"],x.s)
B.ckF=w(["a-raok Jezuz-Krist","goude Jezuz-Krist"],x.s)
B.ckI=w(["\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0648\u0693\u0627\u0646\u062f\u06d0","\u0645."],x.s)
B.ckM=w(["I kw.","II kw.","III kw.","IV kw."],x.s)
B.ckN=w(["\u0399\u03b1\u03bd","\u03a6\u03b5\u03b2","\u039c\u03ac\u03c1","\u0391\u03c0\u03c1","\u039c\u03ac\u03b9","\u0399\u03bf\u03cd\u03bd","\u0399\u03bf\u03cd\u03bb","\u0391\u03cd\u03b3","\u03a3\u03b5\u03c0","\u039f\u03ba\u03c4","\u039d\u03bf\u03ad","\u0394\u03b5\u03ba"],x.s)
B.ckP=w(["\u7b2c1\u56db\u534a\u671f","\u7b2c2\u56db\u534a\u671f","\u7b2c3\u56db\u534a\u671f","\u7b2c4\u56db\u534a\u671f"],x.s)
B.Fg=w(["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"],x.s)
B.ckX=w(["\u091c\u0928","\u092b\u0947\u092c","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932","\u0905\u0917","\u0938\u0947\u092a","\u0905\u0915\u094d\u091f\u094b","\u0928\u094b\u092d\u0947","\u0921\u093f\u0938\u0947"],x.s)
B.aag=w(["\u0a1c\u0a28","\u0a2b\u0a3c\u0a30","\u0a2e\u0a3e\u0a30\u0a1a","\u0a05\u0a2a\u0a4d\u0a30\u0a48","\u0a2e\u0a08","\u0a1c\u0a42\u0a28","\u0a1c\u0a41\u0a32\u0a3e","\u0a05\u0a17","\u0a38\u0a24\u0a70","\u0a05\u0a15\u0a24\u0a42","\u0a28\u0a35\u0a70","\u0a26\u0a38\u0a70"],x.s)
B.cl1=w(["EEEE, d-MMMM, y","d-MMMM, y","d-MMM, y","dd/MM/yy"],x.s)
B.cl2=w(["1a\xf1 trim.","2l trim.","3e trim.","4e trim."],x.s)
B.pg=w(["v. Chr.","n. Chr."],x.s)
B.aah=w(["dom.","luns","mar.","m\xe9r.","xov.","ven.","s\xe1b."],x.s)
B.aai=w(["zondag","maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag"],x.s)
B.aak=w(["Kuartal ke-1","Kuartal ke-2","Kuartal ke-3","Kuartal ke-4"],x.s)
B.aal=w(["\u043d\u044f\u0434\u0437\u0435\u043b\u044f","\u043f\u0430\u043d\u044f\u0434\u0437\u0435\u043b\u0430\u043a","\u0430\u045e\u0442\u043e\u0440\u0430\u043a","\u0441\u0435\u0440\u0430\u0434\u0430","\u0447\u0430\u0446\u0432\u0435\u0440","\u043f\u044f\u0442\u043d\u0456\u0446\u0430","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.clm=w(["Yan","Fev","Mar","Apr","May","Iyn","Iyl","Avg","Sen","Okt","Noy","Dek"],x.s)
B.aan=w(["\u0432\u0441","\u043f\u043d","\u0432\u0442","\u0441\u0440","\u0447\u0442","\u043f\u0442","\u0441\u0431"],x.s)
B.aao=w(["\u13a4","\u13a7","\u13a0","\u13a7","\u13a0","\u13d5","\u13ab","\u13a6","\u13da","\u13da","\u13c5","\u13a5"],x.s)
B.clp=w(["stycze\u0144","luty","marzec","kwiecie\u0144","maj","czerwiec","lipiec","sierpie\u0144","wrzesie\u0144","pa\u017adziernik","listopad","grudzie\u0144"],x.s)
B.Fh=w(["domenica","luned\xec","marted\xec","mercoled\xec","gioved\xec","venerd\xec","sabato"],x.s)
B.clv=w(["Bh:mm:ss [zzzz]","Bh:mm:ss [z]","Bh:mm:ss","Bh:mm"],x.s)
B.aaq=w(["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"],x.s)
B.clx=w(["a h\uc2dc m\ubd84 s\ucd08 zzzz","a h\uc2dc m\ubd84 s\ucd08 z","a h:mm:ss","a h:mm"],x.s)
B.aar=w(["\u0c9c\u0ca8\u0cb5\u0cb0\u0cbf","\u0cab\u0cc6\u0cac\u0ccd\u0cb0\u0cb5\u0cb0\u0cbf","\u0cae\u0cbe\u0cb0\u0ccd\u0c9a\u0ccd","\u0c8f\u0caa\u0ccd\u0cb0\u0cbf\u0cb2\u0ccd","\u0cae\u0cc7","\u0c9c\u0cc2\u0ca8\u0ccd","\u0c9c\u0cc1\u0cb2\u0cc8","\u0c86\u0c97\u0cb8\u0ccd\u0c9f\u0ccd","\u0cb8\u0cc6\u0caa\u0ccd\u0c9f\u0cc6\u0c82\u0cac\u0cb0\u0ccd","\u0c85\u0c95\u0ccd\u0c9f\u0ccb\u0cac\u0cb0\u0ccd","\u0ca8\u0cb5\u0cc6\u0c82\u0cac\u0cb0\u0ccd","\u0ca1\u0cbf\u0cb8\u0cc6\u0c82\u0cac\u0cb0\u0ccd"],x.s)
B.aas=w(["\u067e\u06c1\u0644\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u062f\u0648\u0633\u0631\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u062a\u06cc\u0633\u0631\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u0686\u0648\u062a\u0647\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc"],x.s)
B.Pz=w(["\u0642.\u0645","\u0645"],x.s)
B.clA=w(["x.","f.","m.","a.","m.","x.","x.","a.","s.","o.","n.","d."],x.s)
B.clD=w(["tremujori I","tremujori II","tremujori III","tremujori IV"],x.s)
B.clH=w(["Su.","M.","Tu.","W.","Th.","F.","Sa."],x.s)
B.clI=w(["\u0441\u0442\u0443\u0434\u0437\u0435\u043d\u044c","\u043b\u044e\u0442\u044b","\u0441\u0430\u043a\u0430\u0432\u0456\u043a","\u043a\u0440\u0430\u0441\u0430\u0432\u0456\u043a","\u043c\u0430\u0439","\u0447\u044d\u0440\u0432\u0435\u043d\u044c","\u043b\u0456\u043f\u0435\u043d\u044c","\u0436\u043d\u0456\u0432\u0435\u043d\u044c","\u0432\u0435\u0440\u0430\u0441\u0435\u043d\u044c","\u043a\u0430\u0441\u0442\u0440\u044b\u0447\u043d\u0456\u043a","\u043b\u0456\u0441\u0442\u0430\u043f\u0430\u0434","\u0441\u043d\u0435\u0436\u0430\u043d\u044c"],x.s)
B.aau=w(["nedelja","ponedeljek","torek","sreda","\u010detrtek","petek","sobota"],x.s)
B.clK=w(["Jn","Fr","Mz","Ap","Mj","\u0120n","Lj","Aw","St","Ob","Nv","D\u010b"],x.s)
B.aaw=w(["\u092a\u0939\u093f\u0932\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u0926\u094b\u0938\u094d\u0930\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u0924\u0947\u0938\u094d\u0930\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u091a\u094c\u0925\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915"],x.s)
B.aax=w(["domingo","segunda","ter\xe7a","quarta","quinta","sexta","s\xe1bado"],x.s)
B.clO=w(["pr. Kr.","po. Kr."],x.s)
B.clP=w(["Sul","Llun","Maw","Mer","Iau","Gwen","Sad"],x.s)
B.vo=w(["1\uc6d4","2\uc6d4","3\uc6d4","4\uc6d4","5\uc6d4","6\uc6d4","7\uc6d4","8\uc6d4","9\uc6d4","10\uc6d4","11\uc6d4","12\uc6d4"],x.s)
B.clV=w(["\u0441","\u043b","\u0431","\u043a","\u0442","\u0447","\u043b","\u0441","\u0432","\u0436","\u043b","\u0433"],x.s)
B.aaz=w(["a. C.","d. C."],x.s)
B.cm1=w(["1-ci kvartal","2-ci kvartal","3-c\xfc kvartal","4-c\xfc kvartal"],x.s)
B.cm4=w(["1st \u13a9\u13c4\u13d9\u13d7","2nd \u13a9\u13c4\u13d9\u13d7","3rd \u13a9\u13c4\u13d9\u13d7","4th \u13a9\u13c4\u13d9\u13d7"],x.s)
B.cm8=w(["\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0685\u062e\u0647 \u0648\u0693\u0627\u0646\u062f\u06d0","\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0685\u062e\u0647 \u0648\u0631\u0648\u0633\u062a\u0647"],x.s)
B.cm9=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/MM/yy"],x.s)
B.cmj=w(["\u0a88.\u0ab8.\u0aaa\u0ac2\u0ab0\u0acd\u0ab5\u0ac7","\u0a88.\u0ab8."],x.s)
B.aaC=w(["\u0698","\u0641","\u0645","\u0622","\u0645","\u0698","\u0698","\u0627","\u0633","\u0627","\u0646","\u062f"],x.s)
B.aaE=w(["GN","FB","M\xc7","AB","MG","JN","JL","AG","ST","OC","NV","DS"],x.s)
B.cmz=w(["H:mm:ss '\u0447'. zzzz","H:mm:ss '\u0447'. z","H:mm:ss","H:mm"],x.s)
B.aaF=w(["Z","M","D","W","D","V","Z"],x.s)
B.cmE=w(["1. kvt.","2. kvt.","3. kvt.","4. kvt."],x.s)
B.cmK=w(["\u0399\u03b1\u03bd\u03bf\u03c5\u03b1\u03c1\u03af\u03bf\u03c5","\u03a6\u03b5\u03b2\u03c1\u03bf\u03c5\u03b1\u03c1\u03af\u03bf\u03c5","\u039c\u03b1\u03c1\u03c4\u03af\u03bf\u03c5","\u0391\u03c0\u03c1\u03b9\u03bb\u03af\u03bf\u03c5","\u039c\u03b1\u0390\u03bf\u03c5","\u0399\u03bf\u03c5\u03bd\u03af\u03bf\u03c5","\u0399\u03bf\u03c5\u03bb\u03af\u03bf\u03c5","\u0391\u03c5\u03b3\u03bf\u03cd\u03c3\u03c4\u03bf\u03c5","\u03a3\u03b5\u03c0\u03c4\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5","\u039f\u03ba\u03c4\u03c9\u03b2\u03c1\u03af\u03bf\u03c5","\u039d\u03bf\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5","\u0394\u03b5\u03ba\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5"],x.s)
B.Fj=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd/MM/y"],x.s)
B.aaH=w(["J","F","M","\xc1","M","J","J","A","Sz","O","N","D"],x.s)
B.aaI=w(["Sande","Orwokubanza","Orwakabiri","Orwakashatu","Orwakana","Orwakataano","Orwamukaaga"],x.s)
B.aaJ=w(["\u043d\u0435\u0434\u0435\u043b\u044f","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u044f\u0434\u0430","\u0447\u0435\u0442\u0432\u044a\u0440\u0442\u044a\u043a","\u043f\u0435\u0442\u044a\u043a","\u0441\u044a\u0431\u043e\u0442\u0430"],x.s)
B.aaK=w(["\u09a6\u09c7\u0993\u09ac\u09be\u09f0","\u09b8\u09cb\u09ae\u09ac\u09be\u09f0","\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09f0","\u09ac\u09c1\u09a7\u09ac\u09be\u09f0","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09f0","\u09b6\u09c1\u0995\u09cd\u09f0\u09ac\u09be\u09f0","\u09b6\u09a8\u09bf\u09ac\u09be\u09f0"],x.s)
B.aaL=w(["hh:mm:ss a zzzz","hh:mm:ss a z","hh:mm:ss a","hh:mm a"],x.s)
B.cn8=w(["EEEE d. MMMM y","d. MMMM y","d. M. y","d. M. y"],x.s)
B.aaO=w(["duminic\u0103","luni","mar\u021bi","miercuri","joi","vineri","s\xe2mb\u0103t\u0103"],x.s)
B.aaP=w(["O","\u015e","M","N","M","H","T","A","E","E","K","A"],x.s)
B.cne=w(["jan","feb","mar","apr","may","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.aaQ=w(["\u044f\u043d\u0443","\u0444\u0435\u0432","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440","\u043c\u0430\u0439","\u044e\u043d\u0438","\u044e\u043b\u0438","\u0430\u0432\u0433","\u0441\u0435\u043f","\u043e\u043a\u0442","\u043d\u043e\u0435","\u0434\u0435\u043a"],x.s)
B.cnh=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/M/y"],x.s)
B.cni=w(["\u03c0.\u03bc.","\u03bc.\u03bc."],x.s)
B.cnl=w(["aC","dC"],x.s)
B.aaR=w(["\u0644\u0648\u0645\u0693\u06cd \u0631\u0628\u0639\u0647","\u06f2\u0645\u0647 \u0631\u0628\u0639\u0647","\u06f3\u0645\u0647 \u0631\u0628\u0639\u0647","\u06f4\u0645\u0647 \u0631\u0628\u0639\u0647"],x.s)
B.cny=w(["\u043c\u0430\u043d\u0430\u0439 \u044d\u0440\u0438\u043d\u0438\u0439 \u04e9\u043c\u043d\u04e9\u0445","\u043c\u0430\u043d\u0430\u0439 \u044d\u0440\u0438\u043d\u0438\u0439"],x.s)
B.Fk=w(["\u05d9\u05d5\u05dd \u05e8\u05d0\u05e9\u05d5\u05df","\u05d9\u05d5\u05dd \u05e9\u05e0\u05d9","\u05d9\u05d5\u05dd \u05e9\u05dc\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e8\u05d1\u05d9\u05e2\u05d9","\u05d9\u05d5\u05dd \u05d7\u05de\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e9\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e9\u05d1\u05ea"],x.s)
B.mp=w(["a","p"],x.s)
B.Fl=w(["\u0930","\u0938\u094b","\u092e\u0902","\u092c\u0941","\u0917\u0941","\u0936\u0941","\u0936"],x.s)
B.cnR=w(["\u0d1e\u0d3e\u0d2f\u0d31\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d33\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d1a\u0d4a\u0d35\u0d4d\u0d35\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d2c\u0d41\u0d27\u0d28\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d36\u0d28\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a"],x.s)
B.PD=w(["allOf","anyOf","oneOf"],x.s)
B.cnZ=w(["allOf","anyOf","oneOf","not"],x.s)
B.co_=w(["allOf","anyOf","oneOf","prefixItems"],x.s)
B.jn=w(["am","pm"],x.s)
B.pi=w(["ene","feb","mar","abr","may","jun","jul","ago","sept","oct","nov","dic"],x.s)
B.coy=w(["\u0a08. \u0a2a\u0a42.","\u0a38\u0a70\u0a28"],x.s)
B.aaW=w(["\u0908\u0938\u093e \u092a\u0942\u0930\u094d\u0935","\u0938\u0928\u094d"],x.s)
B.coB=w(["\u043f\u0440.\u0425\u0440.","\u0441\u043b.\u0425\u0440."],x.s)
B.aaZ=w(["januari","februari","mars","april","maj","juni","juli","augusti","september","oktober","november","december"],x.s)
B.aaY=w(["\u10d8","\u10d7","\u10db","\u10d0","\u10db","\u10d8","\u10d8","\u10d0","\u10e1","\u10dd","\u10dc","\u10d3"],x.s)
B.coK=w(["\u0434\u043f","\u043f\u043f"],x.s)
B.ab0=w(["Pazar","Pazartesi","Sal\u0131","\xc7ar\u015famba","Per\u015fembe","Cuma","Cumartesi"],x.s)
B.coS=w(["b","h"],x.s)
B.coX=w(["HH:mm:ss (zzzz)","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.cp0=w(["H\u6642mm\u5206ss\u79d2 zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cp3=w(["properties","patternProperties","dependentSchemas","$defs"],x.s)
B.ab1=w(["\u062c","\u0641","\u0645","\u0623","\u0645","\u062c","\u062c","\u0623","\u0633","\u0623","\u0646","\u062f"],x.s)
B.cpc=w(["\u0996\u09cd\u09f0\u09c0\u09b7\u09cd\u099f\u09aa\u09c2\u09f0\u09cd\u09ac","\u0996\u09cd\u09f0\u09c0\u09b7\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.ab2=w(["\u0412","\u041f","\u0412","\u0421","\u0427","\u041f","\u0421"],x.s)
B.cpl=w(["\u0d15\u0d4d\u0d30\u0d3f\u0d38\u0d4d\u200c\u0d24\u0d41\u0d35\u0d3f\u0d28\u0d4d \u0d2e\u0d41\u0d2e\u0d4d\u0d2a\u0d4d","\u0d06\u0d28\u0d4d\u0d28\u0d4b \u0d21\u0d4a\u0d2e\u0d3f\u0d28\u0d3f"],x.s)
B.cpn=w(["Explique isso de forma simples","Isso cai na OAB? Como cobram?","Me d\xea um exemplo pr\xe1tico","Qual a diferen\xe7a entre esses institutos?"],x.s)
B.ab4=w(["\u0d1c","\u0d2b\u0d46","\u0d2e\u0d3e","\u0d0f","\u0d2e\u0d46","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42","\u0d13","\u0d38\u0d46","\u0d12","\u0d28","\u0d21\u0d3f"],x.s)
B.cpy=w(["enne Kristust","p\xe4rast Kristust"],x.s)
B.ab8=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac\u09cd\u09f0\u09c1","\u09ae\u09be\u09f0\u09cd\u099a","\u098f\u09aa\u09cd\u09f0\u09bf\u09b2","\u09ae\u09c7\u2019","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997","\u099b\u09c7\u09aa\u09cd\u09a4\u09c7","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09f1\u09c7","\u09a1\u09bf\u099a\u09c7"],x.s)
B.ab9=w(["\u0b30\u0b2c\u0b3f","\u0b38\u0b4b\u0b2e","\u0b2e\u0b19\u0b4d\u0b17\u0b33","\u0b2c\u0b41\u0b27","\u0b17\u0b41\u0b30\u0b41","\u0b36\u0b41\u0b15\u0b4d\u0b30","\u0b36\u0b28\u0b3f"],x.s)
B.cpH=w(["eKr.","jKr."],x.s)
B.jo=w(["h:mm:ss a zzzz","h:mm:ss a z","h:mm:ss a","h:mm a"],x.s)
B.cqr=w(["KWOTA 1","KWOTA 2","KWOTA 3","KWOTA 4"],x.s)
B.PI=w(["EEEE\u060c d MMMM y","d MMMM y","dd\u200f/MM\u200f/y","d\u200f/M\u200f/y"],x.s)
B.mq=w(["dom","lun","mar","mi\xe9","jue","vie","s\xe1b"],x.s)
B.crb=w(["EEEE, d. MMMM y.","d. MMMM y.","d. MMM y.","d. M. y."],x.s)
B.crd=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d.MM.y"],x.s)
B.crk=w(["EEEE dd MMMM y","dd MMMM y","dd MMM y","y-MM-dd"],x.s)
B.abe=w(["Y","D","S","C","P","J","S"],x.s)
B.abf=w(["\u0a10\u0a24\u0a35\u0a3e\u0a30","\u0a38\u0a4b\u0a2e\u0a35\u0a3e\u0a30","\u0a2e\u0a70\u0a17\u0a32\u0a35\u0a3e\u0a30","\u0a2c\u0a41\u0a71\u0a27\u0a35\u0a3e\u0a30","\u0a35\u0a40\u0a30\u0a35\u0a3e\u0a30","\u0a38\u0a3c\u0a41\u0a71\u0a15\u0a30\u0a35\u0a3e\u0a30","\u0a38\u0a3c\u0a28\u0a40\u0a35\u0a3e\u0a30"],x.s)
B.Fn=w(["\u05d9\u05e0\u05d5\u05d0\u05e8","\u05e4\u05d1\u05e8\u05d5\u05d0\u05e8","\u05de\u05e8\u05e5","\u05d0\u05e4\u05e8\u05d9\u05dc","\u05de\u05d0\u05d9","\u05d9\u05d5\u05e0\u05d9","\u05d9\u05d5\u05dc\u05d9","\u05d0\u05d5\u05d2\u05d5\u05e1\u05d8","\u05e1\u05e4\u05d8\u05de\u05d1\u05e8","\u05d0\u05d5\u05e7\u05d8\u05d5\u05d1\u05e8","\u05e0\u05d5\u05d1\u05de\u05d1\u05e8","\u05d3\u05e6\u05de\u05d1\u05e8"],x.s)
B.abh=w(["\u7b2c\u4e00\u5b63\u5ea6","\u7b2c\u4e8c\u5b63\u5ea6","\u7b2c\u4e09\u5b63\u5ea6","\u7b2c\u56db\u5b63\u5ea6"],x.s)
B.crQ=w(["Sul","Llun","Maw","Mer","Iau","Gwe","Sad"],x.s)
B.Fo=w(["\u06cc\u06a9\u0634\u0646\u0628\u0647","\u062f\u0648\u0634\u0646\u0628\u0647","\u0633\u0647\u200c\u0634\u0646\u0628\u0647","\u0686\u0647\u0627\u0631\u0634\u0646\u0628\u0647","\u067e\u0646\u062c\u0634\u0646\u0628\u0647","\u062c\u0645\u0639\u0647","\u0634\u0646\u0628\u0647"],x.s)
B.cs7=w(["\u0b16\u0b4d\u0b30\u0b40\u0b37\u0b4d\u0b1f\u0b2a\u0b42\u0b30\u0b4d\u0b2c","\u0b16\u0b4d\u0b30\u0b40\u0b37\u0b4d\u0b1f\u0b3e\u0b2c\u0b4d\u0b26"],x.s)
B.abj=w(["\u039a","\u0394","\u03a4","\u03a4","\u03a0","\u03a0","\u03a3"],x.s)
B.csy=w(["1\xba","2\xba","3\xba","4\xba","5\xba"],x.s)
B.abl=w(["nede\u013ea","pondelok","utorok","streda","\u0161tvrtok","piatok","sobota"],x.s)
B.abm=w(["Ahd","Isn","Sel","Rab","Kha","Jum","Sab"],x.s)
B.abn=w(["ned\u011ble","pond\u011bl\xed","\xfater\xfd","st\u0159eda","\u010dtvrtek","p\xe1tek","sobota"],x.s)
B.csG=w(["H:mm:ss (zzzz)","H:mm:ss (z)","HH:mm:ss","HH:mm"],x.s)
B.csM=w(["eKr","pKr"],x.s)
B.csO=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","d/M/y"],x.s)
B.csS=w(["sunnuntai","maanantai","tiistai","keskiviikko","torstai","perjantai","lauantai"],x.s)
B.Fp=w(["\u65e5","\u6708","\u706b","\u6c34","\u6728","\u91d1","\u571f"],x.s)
B.abs=w(["Ian.","Pep.","Mal.","\u02bbAp.","Mei","Iun.","Iul.","\u02bbAu.","Kep.","\u02bbOk.","Now.","Kek."],x.s)
B.ct6=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","dd.MM.yy"],x.s)
B.abt=w(["S","M","\xde","M","F","F","L"],x.s)
B.ctp=w([],x.u)
B.aE=w([],x.w)
B.ctl=w([],x.Q)
B.ctH=w([],C.K("q<i4<0&,j1>>"))
B.ctn=w([],C.K("q<dZE>"))
B.mr=w([],x.I)
B.abx=w([],x.jO)
B.abw=w([],C.K("q<Dg>"))
B.ctm=w([],x.iK)
B.Fq=w([],x.d)
B.abv=w([],C.K("q<j2<0&>>"))
B.ctq=w([],C.K("q<+(o,C)>"))
B.cuj=w(["H \u0e19\u0e32\u0e2c\u0e34\u0e01\u0e32 mm \u0e19\u0e32\u0e17\u0e35 ss \u0e27\u0e34\u0e19\u0e32\u0e17\u0e35 zzzz","H \u0e19\u0e32\u0e2c\u0e34\u0e01\u0e32 mm \u0e19\u0e32\u0e17\u0e35 ss \u0e27\u0e34\u0e19\u0e32\u0e17\u0e35 z","HH:mm:ss","HH:mm"],x.s)
B.yZ=w(["EEEE, d MMMM, y","d MMMM, y","d MMM, y","d/M/yy"],x.s)
B.FJ=w(["\u0b1c\u0b3e\u0b28\u0b41\u0b06\u0b30\u0b40","\u0b2b\u0b47\u0b2c\u0b43\u0b06\u0b30\u0b40","\u0b2e\u0b3e\u0b30\u0b4d\u0b1a\u0b4d\u0b1a","\u0b05\u0b2a\u0b4d\u0b30\u0b47\u0b32","\u0b2e\u0b07","\u0b1c\u0b41\u0b28","\u0b1c\u0b41\u0b32\u0b3e\u0b07","\u0b05\u0b17\u0b37\u0b4d\u0b1f","\u0b38\u0b47\u0b2a\u0b4d\u0b1f\u0b47\u0b2e\u0b4d\u0b2c\u0b30","\u0b05\u0b15\u0b4d\u0b1f\u0b4b\u0b2c\u0b30","\u0b28\u0b2d\u0b47\u0b2e\u0b4d\u0b2c\u0b30","\u0b21\u0b3f\u0b38\u0b47\u0b2e\u0b4d\u0b2c\u0b30"],x.s)
B.acb=w(["diumenge","dilluns","dimarts","dimecres","dijous","divendres","dissabte"],x.s)
B.acc=w(["die","h\xebn","mar","m\xebr","enj","pre","sht"],x.s)
B.cux=w(["przed nasz\u0105 er\u0105","naszej ery"],x.s)
B.cuy=w(["\u0406 \u0442\u049b\u0441.","\u0406\u0406 \u0442\u049b\u0441.","\u0406\u0406\u0406 \u0442\u049b\u0441.","IV \u0442\u049b\u0441."],x.s)
B.acd=w(["\u0c9c\u0ca8","\u0cab\u0cc6\u0cac\u0ccd\u0cb0","\u0cae\u0cbe\u0cb0\u0ccd\u0c9a\u0ccd","\u0c8f\u0caa\u0ccd\u0cb0\u0cbf","\u0cae\u0cc7","\u0c9c\u0cc2\u0ca8\u0ccd","\u0c9c\u0cc1\u0cb2\u0cc8","\u0c86\u0c97","\u0cb8\u0cc6\u0caa\u0ccd\u0c9f\u0cc6\u0c82","\u0c85\u0c95\u0ccd\u0c9f\u0ccb","\u0ca8\u0cb5\u0cc6\u0c82","\u0ca1\u0cbf\u0cb8\u0cc6\u0c82"],x.s)
B.FK=w(["\u064a","\u0641","\u0645","\u0623","\u0648","\u0646","\u0644","\u063a","\u0633","\u0643","\u0628","\u062f"],x.s)
B.Q7=w(["jan.","feb.","mars","apr.","mai","juni","juli","aug.","sep.","okt.","nov.","des."],x.s)
B.ace=w(["\u0930\u0935\u093f","\u0938\u094b\u092e","\u092e\u0902\u0917\u0933","\u092c\u0941\u0927","\u0917\u0941\u0930\u0941","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.Q8=w(["avant J\xe9sus-Christ","apr\xe8s J\xe9sus-Christ"],x.s)
B.cuD=w(["EEEE d MMMM y","d MMMM y","d MMM y","d/M/y"],x.s)
B.acf=w(["Januar","Februar","M\xe4rz","April","Mai","Juni","Juli","Auguscht","Sept\xe4mber","Oktoober","Nov\xe4mber","Dez\xe4mber"],x.s)
B.acg=w(["\u13a4\u13be\u13d9\u13d3\u13c6\u13cd\u13ac","\u13a4\u13be\u13d9\u13d3\u13c9\u13c5\u13af","\u13d4\u13b5\u13c1\u13a2\u13a6","\u13e6\u13a2\u13c1\u13a2\u13a6","\u13c5\u13a9\u13c1\u13a2\u13a6","\u13e7\u13be\u13a9\u13b6\u13cd\u13d7","\u13a4\u13be\u13d9\u13d3\u13c8\u13d5\u13be"],x.s)
B.FL=w(["HH.mm.ss zzzz","HH.mm.ss z","HH.mm.ss","HH.mm"],x.s)
B.cuI=w(["pirms m\u016bsu \u0113ras","m\u016bsu \u0113r\u0101"],x.s)
B.ach=w(["yan","fbl","msi","apl","mai","yun","yul","agt","stb","\u0254tb","nvb","dsb"],x.s)
B.Q9=w(["H:mm:ss (zzzz)","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cuK=w(["\u043f. \u043d. \u0435.","\u043d. \u0435."],x.s)
B.Qa=w(["So","Mo","Di","Mi","Do","Fr","Sa"],x.s)
B.aci=w(["\u1303\u1295\u12cb\u122a","\u134c\u1265\u1229\u12cb\u122a","\u121b\u122d\u127d","\u12a4\u1355\u122a\u120d","\u121c\u12ed","\u1301\u1295","\u1301\u120b\u12ed","\u12a6\u1308\u1235\u1275","\u1234\u1355\u1274\u121d\u1260\u122d","\u12a6\u12ad\u1276\u1260\u122d","\u1296\u126c\u121d\u1260\u122d","\u12f2\u1234\u121d\u1260\u122d"],x.s)
B.acj=w(["sun.","m\xe1n.","\xferi.","mi\xf0.","fim.","f\xf6s.","lau."],x.s)
B.cuV=w(["{1} - {0}","{1} - {0}","{1}, {0}","{1}, {0}"],x.s)
B.ack=w(["EEEE d MMMM y","d MMMM y","d MMM y","y-MM-dd"],x.s)
B.acl=w(["sekmadienis","pirmadienis","antradienis","tre\u010diadienis","ketvirtadienis","penktadienis","\u0161e\u0161tadienis"],x.s)
B.cv3=w(["HH:mm:ss v","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.cvc=w(["fm","em"],x.s)
B.acn=w(["\u0458\u0430\u043d\u0443\u0430\u0440","\u0444\u0435\u0431\u0440\u0443\u0430\u0440","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0458","\u0458\u0443\u043d","\u0458\u0443\u043b","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0431\u0430\u0440","\u043e\u043a\u0442\u043e\u0431\u0430\u0440","\u043d\u043e\u0432\u0435\u043c\u0431\u0430\u0440","\u0434\u0435\u0446\u0435\u043c\u0431\u0430\u0440"],x.s)
B.aco=w(["kar","nt\u025b","tar","ara","ala","jum","sib"],x.s)
B.cvr=w(["\u0642.\u0638.","\u0628.\u0638."],x.s)
B.cvu=w(["h:mm:ss\u202fa, zzzz","h:mm:ss\u202fa, z","h:mm:ss\u202fa","h:mm\u202fa"],x.s)
B.vt=w(["dim.","lun.","mar.","mer.","jeu.","ven.","sam."],x.s)
B.FM=w(["\u062c\u0627\u0646\u0641\u064a","\u0641\u064a\u0641\u0631\u064a","\u0645\u0627\u0631\u0633","\u0623\u0641\u0631\u064a\u0644","\u0645\u0627\u064a","\u062c\u0648\u0627\u0646","\u062c\u0648\u064a\u0644\u064a\u0629","\u0623\u0648\u062a","\u0633\u0628\u062a\u0645\u0628\u0631","\u0623\u0643\u062a\u0648\u0628\u0631","\u0646\u0648\u0641\u0645\u0628\u0631","\u062f\u064a\u0633\u0645\u0628\u0631"],x.s)
B.vu=w(["\u516c\u5143\u524d","\u516c\u5143"],x.s)
B.cvS=w(["1T","2T","3T","4T"],x.s)
B.act=w(["\u043d\u0435\u0434\u0435\u0459\u0430","\u043f\u043e\u043d\u0435\u0434\u0435\u0459\u0430\u043a","\u0443\u0442\u043e\u0440\u0430\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0440\u0442\u0430\u043a","\u043f\u0435\u0442\u0430\u043a","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.cvY=w(["g","a"],x.s)
B.cwe=w(["\u12d3/\u12d3","\u12d3/\u121d"],x.s)
B.cwn=w(["dop.","odp."],x.s)
B.cwE=w(["y-'\u0436'., d-MMMM, EEEE","y-'\u0436'., d-MMMM","y-'\u0436'., d-MMM","d/M/yy"],x.s)
B.acw=w(["I","Ch","M","E","M","M","G","A","M","H","T","Rh"],x.s)
B.acx=w(["\u044f","\u0444","\u043c","\u0430","\u043c","\u044e","\u044e","\u0430","\u0441","\u043e","\u043d","\u0434"],x.s)
B.cwL=w(["chwarter 1af","2il chwarter","3ydd chwarter","4ydd chwarter"],x.s)
B.acz=w(["\u09b0\u09ac\u09bf\u09ac\u09be\u09b0","\u09b8\u09cb\u09ae\u09ac\u09be\u09b0","\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09b0","\u09ac\u09c1\u09a7\u09ac\u09be\u09b0","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09b0","\u09b6\u09c1\u0995\u09cd\u09b0\u09ac\u09be\u09b0","\u09b6\u09a8\u09bf\u09ac\u09be\u09b0"],x.s)
B.acA=w(["\u099c\u09be","\u09ab\u09c7","\u09ae\u09be","\u098f","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1","\u0986","\u09b8\u09c7","\u0985","\u09a8","\u09a1\u09bf"],x.s)
B.cwS=w(["Tr\u01b0\u1edbc Ch\xfaa Gi\xe1ng Sinh","Sau C\xf4ng Nguy\xean"],x.s)
B.cwT=w(["1\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","2\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","3\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","4\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf"],x.s)
B.br=w(["J","F","M","A","M","J","J","A","S","O","N","D"],x.s)
B.cwY=w(["I k.","II k.","III k.","IV k."],x.s)
B.cwZ=w(["\u092a\u094d\u0930\u0925\u092e \u0924\u093f\u092e\u093e\u0939\u0940","\u0926\u094d\u0935\u093f\u0924\u0940\u092f \u0924\u093f\u092e\u093e\u0939\u0940","\u0924\u0943\u0924\u0940\u092f \u0924\u093f\u092e\u093e\u0939\u0940","\u091a\u0924\u0941\u0930\u094d\u0925 \u0924\u093f\u092e\u093e\u0939\u0940"],x.s)
B.acC=w(["7","1","2","3","4","5","6"],x.s)
B.cx1=w(["p.n.e.","n.e."],x.s)
B.cx4=w(["\u0e81\u0ec8\u0ead\u0e99\u0e84\u0ea3\u0eb4\u0e94\u0eaa\u0eb1\u0e81\u0e81\u0eb0\u0ea5\u0eb2\u0e94","\u0e84\u0ea3\u0eb4\u0e94\u0eaa\u0eb1\u0e81\u0e81\u0eb0\u0ea5\u0eb2\u0e94"],x.s)
B.acD=w(["\u0cad\u0cbe\u0ca8\u0cc1","\u0cb8\u0ccb\u0cae","\u0cae\u0c82\u0c97\u0cb3","\u0cac\u0cc1\u0ca7","\u0c97\u0cc1\u0cb0\u0cc1","\u0cb6\u0cc1\u0c95\u0ccd\u0cb0","\u0cb6\u0ca8\u0cbf"],x.s)
B.cx5=w(["\u10eb\u10d5. \u10ec.","\u10d0\u10ee. \u10ec."],x.s)
B.cx8=w(["\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09aa\u09c2\u09b0\u09cd\u09ac","\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.acF=w(["\u0ab0\u0ab5\u0abf","\u0ab8\u0acb\u0aae","\u0aae\u0a82\u0a97\u0ab3","\u0aac\u0ac1\u0aa7","\u0a97\u0ac1\u0ab0\u0ac1","\u0ab6\u0ac1\u0a95\u0acd\u0ab0","\u0ab6\u0aa8\u0abf"],x.s)
B.cxb=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y/MM/dd","y/MM/dd"],x.s)
B.acG=w(["\u1303","\u134c","\u121b","\u12a4","\u121c","\u1301","\u1301","\u12a6","\u1234","\u12a6","\u1296","\u12f2"],x.s)
B.cxc=w(["EEEE, d MMMM, y","d MMMM, y","dd-MM-y","d-M-y"],x.s)
B.cxe=w(["zzzz h:mm:ss a","z h:mm:ss a","h:mm:ss a","h:mm a"],x.s)
B.cxf=w(["\u0570\u0578\u0582\u0576\u057e\u0561\u0580","\u0583\u0565\u057f\u0580\u057e\u0561\u0580","\u0574\u0561\u0580\u057f","\u0561\u057a\u0580\u056b\u056c","\u0574\u0561\u0575\u056b\u057d","\u0570\u0578\u0582\u0576\u056b\u057d","\u0570\u0578\u0582\u056c\u056b\u057d","\u0585\u0563\u0578\u057d\u057f\u0578\u057d","\u057d\u0565\u057a\u057f\u0565\u0574\u0562\u0565\u0580","\u0570\u0578\u056f\u057f\u0565\u0574\u0562\u0565\u0580","\u0576\u0578\u0575\u0565\u0574\u0562\u0565\u0580","\u0564\u0565\u056f\u057f\u0565\u0574\u0562\u0565\u0580"],x.s)
B.acH=w(["bazar","bazar ert\u0259si","\xe7\u0259r\u015f\u0259nb\u0259 ax\u015fam\u0131","\xe7\u0259r\u015f\u0259nb\u0259","c\xfcm\u0259 ax\u015fam\u0131","c\xfcm\u0259","\u015f\u0259nb\u0259"],x.s)
B.cxF=w(["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"],x.s)
B.acI=w(["\u0c1c\u0c28\u0c35\u0c30\u0c3f","\u0c2b\u0c3f\u0c2c\u0c4d\u0c30\u0c35\u0c30\u0c3f","\u0c2e\u0c3e\u0c30\u0c4d\u0c1a\u0c3f","\u0c0f\u0c2a\u0c4d\u0c30\u0c3f\u0c32\u0c4d","\u0c2e\u0c47","\u0c1c\u0c42\u0c28\u0c4d","\u0c1c\u0c41\u0c32\u0c48","\u0c06\u0c17\u0c38\u0c4d\u0c1f\u0c41","\u0c38\u0c46\u0c2a\u0c4d\u0c1f\u0c46\u0c02\u0c2c\u0c30\u0c4d","\u0c05\u0c15\u0c4d\u0c1f\u0c4b\u0c2c\u0c30\u0c4d","\u0c28\u0c35\u0c02\u0c2c\u0c30\u0c4d","\u0c21\u0c3f\u0c38\u0c46\u0c02\u0c2c\u0c30\u0c4d"],x.s)
B.cxQ=w(["y MMMM d EEEE","y MMMM d","y MMM d","d/M/yy"],x.s)
B.acJ=w(["j","sh","m","p","m","q","k","g","sh","t","n","dh"],x.s)
B.cxS=w(["\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0627\u0648\u0644","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u062f\u0648\u0645","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0633\u0648\u0645","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0686\u0647\u0627\u0631\u0645"],x.s)
B.acK=w(["\u12a5\u1211\u12f5","\u1230\u129e","\u121b\u12ad\u1230","\u1228\u1261\u12d5","\u1210\u1219\u1235","\u12d3\u122d\u1265","\u1245\u12f3\u121c"],x.s)
B.acM=w(["\u043d\u0435\u0434\u0456\u043b\u044f","\u043f\u043e\u043d\u0435\u0434\u0456\u043b\u043e\u043a","\u0432\u0456\u0432\u0442\u043e\u0440\u043e\u043a","\u0441\u0435\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0435\u0440","\u043f\u02bc\u044f\u0442\u043d\u0438\u0446\u044f","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.cy_=w(["a-raok J.K.","goude J.K."],x.s)
B.acN=w(["\u0a1c","\u0a2b\u0a3c","\u0a2e\u0a3e","\u0a05","\u0a2e","\u0a1c\u0a42","\u0a1c\u0a41","\u0a05","\u0a38","\u0a05","\u0a28","\u0a26"],x.s)
B.acO=w(["Son","Mso","Bil","Tha","Sin","Hla","Mgq"],x.s)
B.acQ=w(["jan","feb","mar","apr","maj","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.acS=w(["\u091c\u093e\u0928\u0947","\u092b\u0947\u092c\u094d\u0930\u0941","\u092e\u093e\u0930\u094d\u091a","\u090f\u092a\u094d\u0930\u093f","\u092e\u0947","\u091c\u0942\u0928","\u091c\u0941\u0932\u0948","\u0911\u0917","\u0938\u092a\u094d\u091f\u0947\u0902","\u0911\u0915\u094d\u091f\u094b","\u0928\u094b\u0935\u094d\u0939\u0947\u0902","\u0921\u093f\u0938\u0947\u0902"],x.s)
B.acT=w(["\u099c\u09be\u09a8\u09c1\u09af\u09bc\u09be\u09b0\u09bf","\u09ab\u09c7\u09ac\u09cd\u09b0\u09c1\u09af\u09bc\u09be\u09b0\u09bf","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b8\u09cd\u099f","\u09b8\u09c7\u09aa\u09cd\u099f\u09c7\u09ae\u09cd\u09ac\u09b0","\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09b0","\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","\u09a1\u09bf\u09b8\u09c7\u09ae\u09cd\u09ac\u09b0"],x.s)
B.cy4=w(["\u0996\u09cd\u09f0\u09c0\u0983 \u09aa\u09c2\u0983","\u0996\u09cd\u09f0\u09c0\u0983"],x.s)
B.FP=w(["\u05d9\u05d5\u05dd \u05d0\u05f3","\u05d9\u05d5\u05dd \u05d1\u05f3","\u05d9\u05d5\u05dd \u05d2\u05f3","\u05d9\u05d5\u05dd \u05d3\u05f3","\u05d9\u05d5\u05dd \u05d4\u05f3","\u05d9\u05d5\u05dd \u05d5\u05f3","\u05e9\u05d1\u05ea"],x.s)
B.cy8=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d.M.yy"],x.s)
B.acV=w(["Jan.","Feb.","M\xe4rz","Apr.","Mai","Juni","Juli","Aug.","Sept.","Okt.","Nov.","Dez."],x.s)
B.acW=w(["Sunntig","M\xe4\xe4ntig","Ziischtig","Mittwuch","Dunschtig","Friitig","Samschtig"],x.s)
B.cyd=w(["pred Kristusom","po Kristusu"],x.s)
B.cyj=w(["id","component"],x.s)
B.acX=w(["ianuarie","februarie","martie","aprilie","mai","iunie","iulie","august","septembrie","octombrie","noiembrie","decembrie"],x.s)
B.FQ=w(["\u043d","\u043f","\u0432","\u0441","\u0447","\u043f","\u0441"],x.s)
B.cyH=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u17d0\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0\u179f\u17d2\u1794\u178f\u17b7\u17cd","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.acZ=w(["yan","fev","mar","apr","may","iyn","iyl","avq","sen","okt","noy","dek"],x.s)
B.FR=w(["\u0daf\u0dd4\u0dbb\u0dd4\u0dad\u0dd4","\u0db1\u0dc0\u0db8\u0dca","\u0db8\u0dd0\u0daf\u0dd2\u0db1\u0dca","\u0db6\u0d9a\u0dca","\u0dc0\u0dd9\u0dc3\u0d9a\u0dca","\u0db4\u0ddc\u0dc3\u0ddc\u0db1\u0dca","\u0d87\u0dc3\u0dc5","\u0db1\u0dd2\u0d9a\u0dd2\u0dab\u0dd2","\u0db6\u0dd2\u0db1\u0dbb","\u0dc0\u0db4\u0dca","\u0d89\u0dbd\u0dca","\u0d8b\u0db3\u0dd4\u0dc0\u0db4\u0dca"],x.s)
B.cyU=w(["H \u0ec2\u0ea1\u0e87 m \u0e99\u0eb2\u0e97\u0eb5 ss \u0ea7\u0eb4\u0e99\u0eb2\u0e97\u0eb5 zzzz","H \u0ec2\u0ea1\u0e87 m \u0e99\u0eb2\u0e97\u0eb5 ss \u0ea7\u0eb4\u0e99\u0eb2\u0e97\u0eb5 z","H:mm:ss","H:mm"],x.s)
B.ad_=w(["\u0b9e\u0bbe\u0baf\u0bbf.","\u0ba4\u0bbf\u0b99\u0bcd.","\u0b9a\u0bc6\u0bb5\u0bcd.","\u0baa\u0bc1\u0ba4.","\u0bb5\u0bbf\u0baf\u0bbe.","\u0bb5\u0bc6\u0bb3\u0bcd.","\u0b9a\u0ba9\u0bbf"],x.s)
B.cyZ=w(["1r trimestre","2n trimestre","3r trimestre","4t trimestre"],x.s)
B.FS=w(["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],x.s)
B.cz_=w(["prvi kvartal","drugi kvartal","tre\u0107i kvartal","\u010detvrti kvartal"],x.s)
B.ad0=w(["saus.","vas.","kov.","bal.","geg.","bir\u017e.","liep.","rugp.","rugs.","spal.","lapkr.","gruod."],x.s)
B.ad1=w(["{1}, {0}","{1}, {0}","{1} {0}","{1} {0}"],x.s)
B.cz2=w(["I kwarta\u0142","II kwarta\u0142","III kwarta\u0142","IV kwarta\u0142"],x.s)
B.cz5=w(["\u0431\u0438\u0437\u0434\u0438\u043d \u0437\u0430\u043c\u0430\u043d\u0433\u0430 \u0447\u0435\u0439\u0438\u043d","\u0431\u0438\u0437\u0434\u0438\u043d \u0437\u0430\u043c\u0430\u043d"],x.s)
B.cz7=w(["\u09aa\u09c2\u09f0\u09cd\u09ac\u09be\u09b9\u09cd\u09a8","\u0985\u09aa\u09f0\u09be\u09b9\u09cd\u09a8"],x.s)
B.cz9=w(["\u043f\u0440\u0435\u0442\u043f\u043b.","\u043f\u043e\u043f\u043b."],x.s)
B.czi=w(["\u0924\u093f1","\u0924\u093f2","\u0924\u093f3","\u0924\u093f4"],x.s)
B.czm=w(["sije\u010danj","velja\u010da","o\u017eujak","travanj","svibanj","lipanj","srpanj","kolovoz","rujan","listopad","studeni","prosinac"],x.s)
B.czp=w(["Sv\u0113tdiena","Pirmdiena","Otrdiena","Tre\u0161diena","Ceturtdiena","Piektdiena","Sestdiena"],x.s)
B.czw=w(["s","l","m","k","m","c","l","s","w","p","l","g"],x.s)
B.ad2=w(["jan\xfaar","febr\xfaar","mars","apr\xedl","ma\xed","j\xfan\xed","j\xfal\xed","\xe1g\xfast","september","okt\xf3ber","n\xf3vember","desember"],x.s)
B.czz=w(["\uae30\uc6d0\uc804","\uc11c\uae30"],x.s)
B.czC=w(["y \u0569. MMMM d, EEEE","dd MMMM, y \u0569.","dd MMM, y \u0569.","dd.MM.yy"],x.s)
B.ad4=w(["\u0d12\u0d28\u0d4d\u0d28\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d30\u0d23\u0d4d\u0d1f\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d2e\u0d42\u0d28\u0d4d\u0d28\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d28\u0d3e\u0d32\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02"],x.s)
B.czG=w(["1-\u0447\u0435\u0439\u0440\u0435\u043a","2-\u0447\u0435\u0439\u0440\u0435\u043a","3-\u0447\u0435\u0439\u0440\u0435\u043a","4-\u0447\u0435\u0439\u0440\u0435\u043a"],x.s)
B.ad7=w(["S","Ll","M","M","I","G","S"],x.s)
B.czW=w(["Cyn Crist","Oed Crist"],x.s)
B.cA_=w(["gener","febrer","mar\xe7","abril","maig","juny","juliol","agost","setembre","octubre","novembre","desembre"],x.s)
B.cA1=w(["Explique o artigo de forma simples","Como esse artigo cai na OAB?","Me d\xea um exemplo pr\xe1tico do cotidiano","Quais as principais exce\xe7\xf5es dessa norma?"],x.s)
B.ad9=w(["A","A","T","A","A","Z","A"],x.s)
B.cAa=w(["\u092a\u0939\u0932\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u0926\u0942\u0938\u0930\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u0924\u0940\u0938\u0930\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u091a\u094c\u0925\u0940 \u0924\u093f\u092e\u093e\u0939\u0940"],x.s)
B.FT=w(["D","L","M","X","J","V","S"],x.s)
B.adb=w(["EEEE, d \u05d1MMMM y","d \u05d1MMMM y","d \u05d1MMM y","d.M.y"],x.s)
B.adc=w(["\u041d","\u041f","\u0412","\u0421","\u0427","\u041f","\u0421"],x.s)
B.cAp=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","d.M.y"],x.s)
B.rm=w(["{1} {0}","{1} {0}","{1}, {0}","{1}, {0}"],x.s)
B.pk=w(["\u65e5","\u4e00","\u4e8c","\u4e09","\u56db","\u4e94","\u516d"],x.s)
B.adg=w(["\u10d9\u10d5\u10d8","\u10dd\u10e0\u10e8","\u10e1\u10d0\u10db","\u10dd\u10d7\u10ee","\u10ee\u10e3\u10d7","\u10de\u10d0\u10e0","\u10e8\u10d0\u10d1"],x.s)
B.adh=w(["\u0a9c\u0abe\u0aa8\u0acd\u0aaf\u0ac1","\u0aab\u0ac7\u0aac\u0acd\u0ab0\u0ac1","\u0aae\u0abe\u0ab0\u0acd\u0a9a","\u0a8f\u0aaa\u0acd\u0ab0\u0abf\u0ab2","\u0aae\u0ac7","\u0a9c\u0ac2\u0aa8","\u0a9c\u0ac1\u0ab2\u0abe\u0a88","\u0a91\u0a97\u0ab8\u0acd\u0a9f","\u0ab8\u0aaa\u0acd\u0a9f\u0ac7","\u0a91\u0a95\u0acd\u0a9f\u0acb","\u0aa8\u0ab5\u0ac7","\u0aa1\u0abf\u0ab8\u0ac7"],x.s)
B.adi=w(["ned.","pon.","tor.","sre.","\u010det.","pet.","sob."],x.s)
B.cAY=w(["s\xe1nz\xe1 m\xeds\xe1to ya yambo","s\xe1nz\xe1 m\xeds\xe1to ya m\xedbal\xe9","s\xe1nz\xe1 m\xeds\xe1to ya m\xeds\xe1to","s\xe1nz\xe1 m\xeds\xe1to ya m\xednei"],x.s)
B.adl=w(["jan.","feb.","mars","apr.","maj","juni","juli","aug.","sep.","okt.","nov.","dec."],x.s)
B.cB6=w(["p\u0159. n. l.","n. l."],x.s)
B.adm=w(["niedz.","pon.","wt.","\u015br.","czw.","pt.","sob."],x.s)
B.cBb=w(["d MMMM y, EEEE","d MMMM y","d MMM y","dd.MM.yy"],x.s)
B.cBd=w(["abans de Crist","despr\xe9s de Crist"],x.s)
B.adn=w(["janv.","febr.","marts","apr.","maijs","j\u016bn.","j\u016bl.","aug.","sept.","okt.","nov.","dec."],x.s)
B.iN=w(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sept","Oct","Nov","Dec"],x.s)
B.adp=w(["D\xe9 Domhnaigh","D\xe9 Luain","D\xe9 M\xe1irt","D\xe9 C\xe9adaoin","D\xe9ardaoin","D\xe9 hAoine","D\xe9 Sathairn"],x.s)
B.cBm=w(["1-\u0448\u044b \u043a\u0432.","2-\u0433\u0456 \u043a\u0432.","3-\u0446\u0456 \u043a\u0432.","4-\u0442\u044b \u043a\u0432."],x.s)
B.cBn=w(["trimestrul I","trimestrul al II-lea","trimestrul al III-lea","trimestrul al IV-lea"],x.s)
B.FY=w(["D","L","M","M","G","V","S"],x.s)
B.cBE=w(["\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","\u0406\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","\u0406\u0406\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","IV \u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.FZ=w(["\u1010\u1014\u1004\u103a\u1039\u1002\u1014\u103d\u1031","\u1010\u1014\u1004\u103a\u1039\u101c\u102c","\u1021\u1004\u103a\u1039\u1002\u102b","\u1017\u102f\u1012\u1039\u1013\u101f\u1030\u1038","\u1000\u103c\u102c\u101e\u1015\u1010\u1031\u1038","\u101e\u1031\u102c\u1000\u103c\u102c","\u1005\u1014\u1031"],x.s)
B.cBL=w(["1. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","2. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","3. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","4. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435"],x.s)
B.adq=w(["N","P","\xda","S","\u010c","P","S"],x.s)
B.cBZ=w(["1 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","2 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","3 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","4 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0"],x.s)
B.cC3=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","d.MM.yy"],x.s)
B.G_=w(["\u0e21.\u0e04.","\u0e01.\u0e1e.","\u0e21\u0e35.\u0e04.","\u0e40\u0e21.\u0e22.","\u0e1e.\u0e04.","\u0e21\u0e34.\u0e22.","\u0e01.\u0e04.","\u0e2a.\u0e04.","\u0e01.\u0e22.","\u0e15.\u0e04.","\u0e1e.\u0e22.","\u0e18.\u0e04."],x.s)
B.cCl=w(["\u041d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0425\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0413\u0443\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0414\u04e9\u0440\u04e9\u0432\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0422\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0417\u0443\u0440\u0433\u0430\u0430\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0414\u043e\u043b\u043e\u043e\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u041d\u0430\u0439\u043c\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0415\u0441\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0410\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0410\u0440\u0432\u0430\u043d \u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0410\u0440\u0432\u0430\u043d \u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440"],x.s)
B.adv=w(["n","p","t","s","\u010d","p","s"],x.s)
B.cCH=w(["\u0434\u043e \u043d\u0430\u0448\u043e\u0457 \u0435\u0440\u0438","\u043d\u0430\u0448\u043e\u0457 \u0435\u0440\u0438"],x.s)
B.cCI=w(["\u1018\u102e\u1005\u102e","\u1021\u1012\u1031\u102e"],x.s)
B.cCW=w(["\u0126d","Tn","Tl","Er","\u0126m","\u0120m","Sb"],x.s)
B.adw=w(["S","M","T","K","T","P","L"],x.s)
B.ady=w(["So.","Ma.","Di.","Wo.","Do.","Vr.","Sa."],x.s)
B.cDe=w(["\u10eb\u10d5\u10d4\u10da\u10d8 \u10ec\u10d4\u10da\u10d7\u10d0\u10e6\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8\u10d7","\u10d0\u10ee\u10d0\u10da\u10d8 \u10ec\u10d4\u10da\u10d7\u10d0\u10e6\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8\u10d7"],x.s)
B.adz=w(["\u0432\u043e\u0441\u043a\u0440\u0435\u0441\u0435\u043d\u044c\u0435","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u044c\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0435\u0440\u0433","\u043f\u044f\u0442\u043d\u0438\u0446\u0430","\u0441\u0443\u0431\u0431\u043e\u0442\u0430"],x.s)
B.cDq=w(["sije\u010dnja","velja\u010de","o\u017eujka","travnja","svibnja","lipnja","srpnja","kolovoza","rujna","listopada","studenoga","prosinca"],x.s)
B.adA=w(["\u0ab0","\u0ab8\u0acb","\u0aae\u0a82","\u0aac\u0ac1","\u0a97\u0ac1","\u0ab6\u0ac1","\u0ab6"],x.s)
B.adB=w(["\u049a","\u0410","\u041d","\u0421","\u041c","\u041c","\u0428","\u0422","\u049a","\u049a","\u049a","\u0416"],x.s)
B.cDt=w(["p.m.\u0113.","m.\u0113."],x.s)
B.cDu=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","d/M/yy"],x.s)
B.cDv=w(["sunnuntaina","maanantaina","tiistaina","keskiviikkona","torstaina","perjantaina","lauantaina"],x.s)
B.cDA=w(["voor Christus","na Christus"],x.s)
B.adC=w(["Alah","Alats","Tal","Alar","Alak","Zom","Asab"],x.s)
B.cDB=w(["\u04af.\u04e9.","\u04af.\u0445."],x.s)
B.cDC=w([12,24,32,20,12],x.n)
B.adE=w(["H:mm:ss (zzzz)","H:mm:ss (z)","H:mm:ss","H:mm"],x.s)
B.adF=w(["SAN","ORK","OKB","OKS","OKN","OKT","OMK"],x.s)
B.adG=w(["\u0b30\u0b2c\u0b3f\u0b2c\u0b3e\u0b30","\u0b38\u0b4b\u0b2e\u0b2c\u0b3e\u0b30","\u0b2e\u0b19\u0b4d\u0b17\u0b33\u0b2c\u0b3e\u0b30","\u0b2c\u0b41\u0b27\u0b2c\u0b3e\u0b30","\u0b17\u0b41\u0b30\u0b41\u0b2c\u0b3e\u0b30","\u0b36\u0b41\u0b15\u0b4d\u0b30\u0b2c\u0b3e\u0b30","\u0b36\u0b28\u0b3f\u0b2c\u0b3e\u0b30"],x.s)
B.Qf=w(["1er trimestre","2e trimestre","3e trimestre","4e trimestre"],x.s)
B.adH=w(["ne","po","ut","st","\u0161t","pi","so"],x.s)
B.G0=w(["1. Quartal","2. Quartal","3. Quartal","4. Quartal"],x.s)
B.adI=w(["\u0458\u0430\u043d","\u0444\u0435\u0431","\u043c\u0430\u0440","\u0430\u043f\u0440","\u043c\u0430\u0458","\u0458\u0443\u043d","\u0458\u0443\u043b","\u0430\u0432\u0433","\u0441\u0435\u043f","\u043e\u043a\u0442","\u043d\u043e\u0432","\u0434\u0435\u0446"],x.s)
B.mt=w(["domingo","lunes","martes","mi\xe9rcoles","jueves","viernes","s\xe1bado"],x.s)
B.cEu=w(["\u0399\u03b1\u03bd\u03bf\u03c5\u03ac\u03c1\u03b9\u03bf\u03c2","\u03a6\u03b5\u03b2\u03c1\u03bf\u03c5\u03ac\u03c1\u03b9\u03bf\u03c2","\u039c\u03ac\u03c1\u03c4\u03b9\u03bf\u03c2","\u0391\u03c0\u03c1\u03af\u03bb\u03b9\u03bf\u03c2","\u039c\u03ac\u03b9\u03bf\u03c2","\u0399\u03bf\u03cd\u03bd\u03b9\u03bf\u03c2","\u0399\u03bf\u03cd\u03bb\u03b9\u03bf\u03c2","\u0391\u03cd\u03b3\u03bf\u03c5\u03c3\u03c4\u03bf\u03c2","\u03a3\u03b5\u03c0\u03c4\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2","\u039f\u03ba\u03c4\u03ce\u03b2\u03c1\u03b9\u03bf\u03c2","\u039d\u03bf\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2","\u0394\u03b5\u03ba\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2"],x.s)
B.cEy=w(["\u042f\u043d\u0432\u0430\u0440\u044c","\u0424\u0435\u0432\u0440\u0430\u043b\u044c","\u041c\u0430\u0440\u0442","\u0410\u043f\u0440\u0435\u043b\u044c","\u041c\u0430\u0439","\u0418\u044e\u043d\u044c","\u0418\u044e\u043b\u044c","\u0410\u0432\u0433\u0443\u0441\u0442","\u0421\u0435\u043d\u0442\u044f\u0431\u0440\u044c","\u041e\u043a\u0442\u044f\u0431\u0440\u044c","\u041d\u043e\u044f\u0431\u0440\u044c","\u0414\u0435\u043a\u0430\u0431\u0440\u044c"],x.s)
B.cFi=w(["Krisztus el\u0151tt","id\u0151sz\xe1m\xedt\xe1sunk szerint"],x.s)
B.vx=w(["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"],x.s)
B.cFq=w(["Roimh Chr\xedost","Anno Domini"],x.s)
B.G1=w(["\u4e00\u6708","\u4e8c\u6708","\u4e09\u6708","\u56db\u6708","\u4e94\u6708","\u516d\u6708","\u4e03\u6708","\u516b\u6708","\u4e5d\u6708","\u5341\u6708","\u5341\u4e00\u6708","\u5341\u4e8c\u6708"],x.s)
B.adN=w(["EEEE, dd MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.adO=w(["\u0c06","\u0c38\u0c4b","\u0c2e","\u0c2c\u0c41","\u0c17\u0c41","\u0c36\u0c41","\u0c36"],x.s)
B.adQ=w(["\u043d","\u043f","\u0443","\u0441","\u0447","\u043f","\u0441"],x.s)
B.cFB=w(["\u0d9a\u0dca\u200d\u0dbb\u0dd2.\u0db4\u0dd6.","\u0d9a\u0dca\u200d\u0dbb\u0dd2.\u0dc0."],x.s)
B.cFD=w(["EEEE d MMMM y","d MMMM y","d MMM y","y/M/d"],x.s)
B.adR=w(["sij","velj","o\u017eu","tra","svi","lip","srp","kol","ruj","lis","stu","pro"],x.s)
B.cFG=w(["\u0908\u0938\u093e-\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u0935\u0940 \u0938\u0928"],x.s)
B.cFH=w(["y\u5e74M\u6708d\u65e5 EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","y/M/d"],x.s)
B.cFK=w(["\u063a.\u0645.","\u063a.\u0648."],x.s)
B.adU=w(["Jannar","Frar","Marzu","April","Mejju","\u0120unju","Lulju","Awwissu","Settembru","Ottubru","Novembru","Di\u010bembru"],x.s)
B.adV=w(["pdC","ddC"],x.s)
B.cFZ=w(["janu\xe1ra","febru\xe1ra","marca","apr\xedla","m\xe1ja","j\xfana","j\xfala","augusta","septembra","okt\xf3bra","novembra","decembra"],x.s)
B.adX=w(["Jan","Fra","Mar","Apr","Mej","\u0120un","Lul","Aww","Set","Ott","Nov","Di\u010b"],x.s)
B.cG6=w(["f\xf6re Kristus","efter Kristus"],x.s)
B.cG8=w(["\u043d\u044f\u043c","\u0434\u0430\u0432\u0430\u0430","\u043c\u044f\u0433\u043c\u0430\u0440","\u043b\u0445\u0430\u0433\u0432\u0430","\u043f\u04af\u0440\u044d\u0432","\u0431\u0430\u0430\u0441\u0430\u043d","\u0431\u044f\u043c\u0431\u0430"],x.s)
B.adY=w(["S","K","R","S","N","T","M"],x.s)
B.cGj=w(["\u03c0\u03c1\u03bf \u03a7\u03c1\u03b9\u03c3\u03c4\u03bf\u03cd","\u03bc\u03b5\u03c4\u03ac \u03a7\u03c1\u03b9\u03c3\u03c4\u03cc\u03bd"],x.s)
B.adZ=w(["Sul","Lun","Meurzh","Merc\u02bcher","Yaou","Gwener","Sadorn"],x.s)
B.ae_=w(["domingo","luns","martes","m\xe9rcores","xoves","venres","s\xe1bado"],x.s)
B.cGR=w(["1er trimestre","2.\xba trimestre","3er trimestre","4.\xba trimestre"],x.s)
B.ae1=w(["\u0d1c\u0d28\u0d41\u0d35\u0d30\u0d3f","\u0d2b\u0d46\u0d2c\u0d4d\u0d30\u0d41\u0d35\u0d30\u0d3f","\u0d2e\u0d3e\u0d7c\u0d1a\u0d4d\u0d1a\u0d4d","\u0d0f\u0d2a\u0d4d\u0d30\u0d3f\u0d7d","\u0d2e\u0d47\u0d2f\u0d4d","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42\u0d32\u0d48","\u0d13\u0d17\u0d38\u0d4d\u0d31\u0d4d\u0d31\u0d4d","\u0d38\u0d46\u0d2a\u0d4d\u0d31\u0d4d\u0d31\u0d02\u0d2c\u0d7c","\u0d12\u0d15\u0d4d\u200c\u0d1f\u0d4b\u0d2c\u0d7c","\u0d28\u0d35\u0d02\u0d2c\u0d7c","\u0d21\u0d3f\u0d38\u0d02\u0d2c\u0d7c"],x.s)
B.cH0=w(["sausio","vasario","kovo","baland\u017eio","gegu\u017e\u0117s","bir\u017eelio","liepos","rugpj\u016b\u010dio","rugs\u0117jo","spalio","lapkri\u010dio","gruod\u017eio"],x.s)
B.cH6=w(["miloddan avvalgi","milodiy"],x.s)
B.ae3=w(["zanwuye","feburuye","marisi","awirili","m\u025b","zuw\u025bn","zuluye","uti","s\u025btanburu","\u0254kut\u0254buru","nowanburu","desanburu"],x.s)
B.cH9=w(["ledna","\xfanora","b\u0159ezna","dubna","kv\u011btna","\u010dervna","\u010dervence","srpna","z\xe1\u0159\xed","\u0159\xedjna","listopadu","prosince"],x.s)
B.G3=w(["\u043d\u0434","\u043f\u043d","\u0432\u0442","\u0441\u0440","\u0447\u0442","\u043f\u0442","\u0441\u0431"],x.s)
B.ae5=w(["S","V","K","B","G","B","L","R","R","S","L","G"],x.s)
B.ae6=w(["Januarie","Februarie","Maart","April","Mei","Junie","Julie","Augustus","September","Oktober","November","Desember"],x.s)
B.ae7=w(["Alahady","Alatsinainy","Talata","Alarobia","Alakamisy","Zoma","Asabotsy"],x.s)
B.cHy=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2","\u0986\u0997","\u09b8\u09c7\u09aa","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09ad\u09c7","\u09a1\u09bf\u09b8\u09c7"],x.s)
B.cHG=w(["y MMMM d, EEEE","y MMMM d","y MMM d","y-MM-dd"],x.s)
B.aeb=w(["led","\xfano","b\u0159e","dub","kv\u011b","\u010dvn","\u010dvc","srp","z\xe1\u0159","\u0159\xedj","lis","pro"],x.s)
B.Qh=w(["antes de Cristo","depois de Cristo"],x.s)
B.aed=w(["domenie","lunis","martars","miercus","joibe","vinars","sabide"],x.s)
B.cHT=w(["trim. I","trim. II","trim. III","trim. IV"],x.s)
B.cHV=w(["Yanvar","Fevral","Mart","Aprel","May","Iyun","Iyul","Avgust","Sentabr","Oktabr","Noyabr","Dekabr"],x.s)
B.jU=new A.uH("INVALID_FUNCTION_CALL",0,"invalidFunctionCall")
B.zy=new A.uH("EXECUTION_ERROR",1,"executionError")
B.dIN=new A.uH("UNKNOWN_FUNCTION",2,"unknownFunction")
B.arV=new A.uH("UNKNOWN_ERROR",3,"unknownError")
B.dIO=new A.uH("TIMEOUT",4,"timeout")
B.rP=new A.uH("CANCELLED",5,"cancelled")
B.arU=new A.uH("DISPOSED",6,"disposed")
B.dIL=new A.uH("DUPLICATE",7,"duplicate")
B.dIP=new A.uH("TOO_MANY_PENDING",8,"tooManyPending")
B.dIM=new A.uH("NO_LISTENER",9,"noListener")
B.cIo=w([B.jU,B.zy,B.dIN,B.arV,B.dIO,B.rP,B.arU,B.dIL,B.dIP,B.dIM],C.K("q<uH>"))
B.aek=w(["Okwokubanza","Okwakabiri","Okwakashatu","Okwakana","Okwakataana","Okwamukaaga","Okwamushanju","Okwamunaana","Okwamwenda","Okwaikumi","Okwaikumi na kumwe","Okwaikumi na ibiri"],x.s)
B.ael=w(["Ocak","\u015eubat","Mart","Nisan","May\u0131s","Haziran","Temmuz","A\u011fustos","Eyl\xfcl","Ekim","Kas\u0131m","Aral\u0131k"],x.s)
B.aem=w(["\u0c1c\u0c28","\u0c2b\u0c3f\u0c2c\u0c4d\u0c30","\u0c2e\u0c3e\u0c30\u0c4d\u0c1a\u0c3f","\u0c0f\u0c2a\u0c4d\u0c30\u0c3f","\u0c2e\u0c47","\u0c1c\u0c42\u0c28\u0c4d","\u0c1c\u0c41\u0c32\u0c48","\u0c06\u0c17","\u0c38\u0c46\u0c2a\u0c4d\u0c1f\u0c46\u0c02","\u0c05\u0c15\u0c4d\u0c1f\u0c4b","\u0c28\u0c35\u0c02","\u0c21\u0c3f\u0c38\u0c46\u0c02"],x.s)
B.cIE=w(["kalo saba f\u0254l\u0254","kalo saba filanan","kalo saba sabanan","kalo saba naaninan"],x.s)
B.cJx=w(["\u043f\u0440\u0435\u0434\u0438 \u0425\u0440\u0438\u0441\u0442\u0430","\u0441\u043b\u0435\u0434 \u0425\u0440\u0438\u0441\u0442\u0430"],x.s)
B.aer=w(["\u0441","\u043b","\u0441","\u043a","\u043c","\u0447","\u043b","\u0436","\u0432","\u043a","\u043b","\u0441"],x.s)
B.aet=w(["E","P","M","A","M","Hun","Hul","Ago","Set","Okt","Nob","Dis"],x.s)
B.cKD=w(["Kabla ya Kristo","Baada ya Kristo"],x.s)
B.cKF=w(["\u0db4\u0dd9.\u0dc0.","\u0db4.\u0dc0."],x.s)
B.aeu=w(["\u0d89","\u0dc3","\u0d85","\u0db6","\u0db6\u0dca\u200d\u0dbb","\u0dc3\u0dd2","\u0dc3\u0dd9"],x.s)
B.cKK=w(["eram\u0131zdan \u0259vv\u0259l","yeni era"],x.s)
B.cKO=w(["\u13cc\u13be\u13b4","\u13d2\u13af\u13f1\u13a2"],x.s)
B.kJ=w(["1st quarter","2nd quarter","3rd quarter","4th quarter"],x.s)
B.cKQ=w(["\u0e01\u0e48\u0e2d\u0e19 \u0e04.\u0e28.","\u0e04.\u0e28."],x.s)
B.aew=w(["L\u0101pule","Po\u02bbakahi","Po\u02bbalua","Po\u02bbakolu","Po\u02bbah\u0101","Po\u02bbalima","Po\u02bbaono"],x.s)
B.cKU=w(["y\ub144 MMMM d\uc77c EEEE","y\ub144 MMMM d\uc77c","y. M. d.","yy. M. d."],x.s)
B.aex=w(["jan","shk","mar","pri","maj","qer","korr","gush","sht","tet","n\xebn","dhj"],x.s)
B.aeA=w(["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"],x.s)
B.cL_=w(["cccc d. MMMM y","d. MMMM y","d.M.y","d.M.y"],x.s)
B.cL4=w(["\u09e7\u09ae\u0983 \u09a4\u09bf\u0983","\u09e8\u09af\u09bc\u0983 \u09a4\u09bf\u0983","\u09e9\u09af\u09bc\u0983 \u09a4\u09bf\u0983","\u09ea\u09f0\u09cd\u09a5\u0983 \u09a4\u09bf\u0983"],x.s)
B.aeE=w(["S","M","B","T","S","H","M"],x.s)
B.cLl=w(["\u0c95\u0ccd\u0cb0\u0cbf\u0cb8\u0ccd\u0ca4 \u0caa\u0cc2\u0cb0\u0ccd\u0cb5","\u0c95\u0ccd\u0cb0\u0cbf\u0cb8\u0ccd\u0ca4 \u0cb6\u0c95"],x.s)
B.z2=w(["antes de Cristo","despu\xe9s de Cristo"],x.s)
B.G5=w(["\uc77c","\uc6d4","\ud654","\uc218","\ubaa9","\uae08","\ud1a0"],x.s)
B.aeG=w(["1-\u0439 \u043a\u0432.","2-\u0439 \u043a\u0432.","3-\u0439 \u043a\u0432.","4-\u0439 \u043a\u0432."],x.s)
B.ij=w(["1\u6708","2\u6708","3\u6708","4\u6708","5\u6708","6\u6708","7\u6708","8\u6708","9\u6708","10\u6708","11\u6708","12\u6708"],x.s)
B.cLP=w(["Kristo aurretik","Kristo ondoren"],x.s)
B.aeI=w(["\u043d\u0435\u0434","\u043f\u043e\u043d","\u0443\u0442\u043e","\u0441\u0440\u0435","\u0447\u0435\u0442","\u043f\u0435\u0442","\u0441\u0443\u0431"],x.s)
B.aeK=w(["\u0126ad","Tne","Tli","Erb","\u0126am","\u0120im","Sib"],x.s)
B.cLU=w(["d.","l.","m.","m.","x.","v.","s."],x.s)
B.cLW=w(["1. \u0161tvr\u0165rok","2. \u0161tvr\u0165rok","3. \u0161tvr\u0165rok","4. \u0161tvr\u0165rok"],x.s)
B.cM0=w(["1kv","2kv","3kv","4kv"],x.s)
B.cM6=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432\u0440.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u044f","\u0438\u044e\u043d.","\u0438\u044e\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043d\u0442.","\u043e\u043a\u0442.","\u043d\u043e\u044f\u0431.","\u0434\u0435\u043a."],x.s)
B.cM8=w(["\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a401","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a402","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a403","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a404"],x.s)
B.aeO=w(["janar","shkurt","mars","prill","maj","qershor","korrik","gusht","shtator","tetor","n\xebntor","dhjetor"],x.s)
B.G7=w(["Min","Sen","Sel","Rab","Kam","Jum","Sab"],x.s)
B.aeP=w(["\u091c\u093e\u0928\u0947\u0935\u093e\u0930\u0940","\u092b\u0947\u092c\u094d\u0930\u0941\u0935\u093e\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u090f\u092a\u094d\u0930\u093f\u0932","\u092e\u0947","\u091c\u0942\u0928","\u091c\u0941\u0932\u0948","\u0911\u0917\u0938\u094d\u091f","\u0938\u092a\u094d\u091f\u0947\u0902\u092c\u0930","\u0911\u0915\u094d\u091f\u094b\u092c\u0930","\u0928\u094b\u0935\u094d\u0939\u0947\u0902\u092c\u0930","\u0921\u093f\u0938\u0947\u0902\u092c\u0930"],x.s)
B.G8=w(["\u4e0a\u5348","\u4e0b\u5348"],x.s)
B.aeR=w(["\u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u09a6\u09cd\u09ac\u09bf\u09a4\u09c0\u09af\u09bc \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u09a4\u09c3\u09a4\u09c0\u09af\u09bc \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u099a\u09a4\u09c1\u09b0\u09cd\u09a5 \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995"],x.s)
B.cMM=w(["\u0908\u0938\u0935\u0940\u0938\u0928\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u0935\u0940\u0938\u0928"],x.s)
B.cMP=w(["\u03a41","\u03a42","\u03a43","\u03a44"],x.s)
B.cMW=w(["EEEE, d MMMM y\u202f'\u0440'.","d MMMM y\u202f'\u0440'.","d MMM y\u202f'\u0440'.","dd.MM.yy"],x.s)
B.aeT=w(["yakshanba","dushanba","seshanba","chorshanba","payshanba","juma","shanba"],x.s)
B.G9=w(["H:mm:ss zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cMY=w(["n","p","w","\u015b","c","p","s"],x.s)
B.Ga=w(["1\xba trimestre","2\xba trimestre","3\xba trimestre","4\xba trimestre"],x.s)
B.aeU=w(["A","I","S","R","K","J","S"],x.s)
B.aeV=w(["vas\xe1rnap","h\xe9tf\u0151","kedd","szerda","cs\xfct\xf6rt\xf6k","p\xe9ntek","szombat"],x.s)
B.Gb=w(["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"],x.s)
B.rr=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","M/d/yy"],x.s)
B.cN1=w(["\u0633\u200c\u0645\u06f1","\u0633\u200c\u0645\u06f2","\u0633\u200c\u0645\u06f3","\u0633\u200c\u0645\u06f4"],x.s)
B.pl=w(["\u064a\u0646\u0627\u064a\u0631","\u0641\u0628\u0631\u0627\u064a\u0631","\u0645\u0627\u0631\u0633","\u0623\u0628\u0631\u064a\u0644","\u0645\u0627\u064a\u0648","\u064a\u0648\u0646\u064a\u0648","\u064a\u0648\u0644\u064a\u0648","\u0623\u063a\u0633\u0637\u0633","\u0633\u0628\u062a\u0645\u0628\u0631","\u0623\u0643\u062a\u0648\u0628\u0631","\u0646\u0648\u0641\u0645\u0628\u0631","\u062f\u064a\u0633\u0645\u0628\u0631"],x.s)
B.cN8=w(["1\ubd84\uae30","2\ubd84\uae30","3\ubd84\uae30","4\ubd84\uae30"],x.s)
B.mv=w(["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],x.s)
B.cNg=w(["y MMMM d, EEEE","y MMMM d","y MMM d","d/M/yy"],x.s)
B.cNw=w(["\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 1","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 2","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 3","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 4"],x.s)
B.af_=w(["\u0436\u0435\u043a.","\u0434\u04af\u0439.","\u0448\u0435\u0439\u0448.","\u0448\u0430\u0440\u0448.","\u0431\u0435\u0439\u0448.","\u0436\u0443\u043c\u0430","\u0438\u0448\u043c."],x.s)
B.cND=w(["1.\xa0cet.","2.\xa0cet.","3.\xa0cet.","4.\xa0cet."],x.s)
B.af2=w(["K","N","T","A","A","J","S"],x.s)
B.af3=w(["S.M.","TM"],x.s)
B.af4=w([B.a4g,B.a4d,B.a4h,B.OR,B.ED,B.a4e,B.a4f],x.jf)
B.cO5=w(["\u0434\u043e \u0420\u043e\u0436\u0434\u0435\u0441\u0442\u0432\u0430 \u0425\u0440\u0438\u0441\u0442\u043e\u0432\u0430","\u043e\u0442 \u0420\u043e\u0436\u0434\u0435\u0441\u0442\u0432\u0430 \u0425\u0440\u0438\u0441\u0442\u043e\u0432\u0430"],x.s)
B.af6=w(["\u0906","\u0938\u094b","\u092e","\u092c\u0941","\u092c\u093f","\u0936\u0941","\u0936"],x.s)
B.af7=w(["Sebelum Masehi","Masehi"],x.s)
B.Gc=w(["\u091c\u0928\u0935\u0930\u0940","\u092b\u0947\u092c\u094d\u0930\u0941\u0905\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u093f\u0932","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932\u093e\u0908","\u0905\u0917\u0938\u094d\u091f","\u0938\u0947\u092a\u094d\u091f\u0947\u092e\u094d\u092c\u0930","\u0905\u0915\u094d\u091f\u094b\u092c\u0930","\u0928\u094b\u092d\u0947\u092e\u094d\u092c\u0930","\u0921\u093f\u0938\u0947\u092e\u094d\u092c\u0930"],x.s)
B.cOI=w(["\u0441\u0442\u0443\u0434\u0437\u0435\u043d\u044f","\u043b\u044e\u0442\u0430\u0433\u0430","\u0441\u0430\u043a\u0430\u0432\u0456\u043a\u0430","\u043a\u0440\u0430\u0441\u0430\u0432\u0456\u043a\u0430","\u043c\u0430\u044f","\u0447\u044d\u0440\u0432\u0435\u043d\u044f","\u043b\u0456\u043f\u0435\u043d\u044f","\u0436\u043d\u0456\u045e\u043d\u044f","\u0432\u0435\u0440\u0430\u0441\u043d\u044f","\u043a\u0430\u0441\u0442\u0440\u044b\u0447\u043d\u0456\u043a\u0430","\u043b\u0456\u0441\u0442\u0430\u043f\u0430\u0434\u0430","\u0441\u043d\u0435\u0436\u043d\u044f"],x.s)
B.cON=w(["e.\u0259.","y.e."],x.s)
B.Gd=w(["P","E","T","K","N","R","L"],x.s)
B.af9=w(["J\xe4nner","Februar","M\xe4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],x.s)
B.cOP=w(["yan","fev","mar","apr","may","iyn","iyl","avg","sen","okt","noy","dek"],x.s)
B.cOQ=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","dd/MM/y","dd/MM/yy"],x.s)
B.afa=w(["D","L","M","C","D","A","S"],x.s)
B.afb=w(["januar","februar","mart","april","maj","juni","juli","august","septembar","oktobar","novembar","decembar"],x.s)
B.afc=w(["y","f","m","a","m","y","y","a","s","\u0254","n","d"],x.s)
B.cOV=w(["1-ch","2-ch","3-ch","4-ch"],x.s)
B.cOW=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432\u0440.","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440.","\u043c\u0430\u0439","\u0438\u044e\u043d\u044c","\u0438\u044e\u043b\u044c","\u0430\u0432\u0433.","\u0441\u0435\u043d\u0442.","\u043e\u043a\u0442.","\u043d\u043e\u044f\u0431.","\u0434\u0435\u043a."],x.s)
B.Ge=w(["Enero","Pebrero","Marso","Abril","Mayo","Hunyo","Hulyo","Agosto","Setyembre","Oktubre","Nobyembre","Disyembre"],x.s)
B.jp=w(["Before Christ","Anno Domini"],x.s)
B.cPd=w(["B.","B.E.","\xc7.A.","\xc7.","C.A.","C.","\u015e."],x.s)
B.aff=w(["\u10d9\u10d5\u10d8\u10e0\u10d0","\u10dd\u10e0\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10e1\u10d0\u10db\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10dd\u10d7\u10ee\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10ee\u10e3\u10d7\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10de\u10d0\u10e0\u10d0\u10e1\u10d9\u10d4\u10d5\u10d8","\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8"],x.s)
B.afh=w(["I","A","A","A","O","O","L"],x.s)
B.cPS=w(["ennen Kristuksen syntym\xe4\xe4","j\xe4lkeen Kristuksen syntym\xe4n"],x.s)
B.cQ_=w(["1. fj\xf3r\xf0ungur","2. fj\xf3r\xf0ungur","3. fj\xf3r\xf0ungur","4. fj\xf3r\xf0ungur"],x.s)
B.cQ0=w(["\u044f\u043d\u0432\u0430\u0440\u044f","\u0444\u0435\u0432\u0440\u0430\u043b\u044f","\u043c\u0430\u0440\u0442\u0430","\u0430\u043f\u0440\u0435\u043b\u044f","\u043c\u0430\u044f","\u0438\u044e\u043d\u044f","\u0438\u044e\u043b\u044f","\u0430\u0432\u0433\u0443\u0441\u0442\u0430","\u0441\u0435\u043d\u0442\u044f\u0431\u0440\u044f","\u043e\u043a\u0442\u044f\u0431\u0440\u044f","\u043d\u043e\u044f\u0431\u0440\u044f","\u0434\u0435\u043a\u0430\u0431\u0440\u044f"],x.s)
B.afj=w(["jan","feb","mar","apr","m\xe1j","j\xfan","j\xfal","aug","sep","okt","nov","dec"],x.s)
B.afk=w(["s\xf6ndag","m\xe5ndag","tisdag","onsdag","torsdag","fredag","l\xf6rdag"],x.s)
B.cQ1=w(["ah:mm:ss [zzzz]","ah:mm:ss [z]","ah:mm:ss","ah:mm"],x.s)
B.cQ4=w(["Qu\xfd 1","Qu\xfd 2","Qu\xfd 3","Qu\xfd 4"],x.s)
B.cQ8=w(["Prvi kvartal","Drugi kvartal","Tre\u0107i kvartal","\u010cetvrti kvartal"],x.s)
B.cQb=w(["\u041d\u044f\u043c","\u0414\u0430\u0432\u0430\u0430","\u041c\u044f\u0433\u043c\u0430\u0440","\u041b\u0445\u0430\u0433\u0432\u0430","\u041f\u04af\u0440\u044d\u0432","\u0411\u0430\u0430\u0441\u0430\u043d","\u0411\u044f\u043c\u0431\u0430"],x.s)
B.afm=w(["\u0399","\u03a6","\u039c","\u0391","\u039c","\u0399","\u0399","\u0391","\u03a3","\u039f","\u039d","\u0394"],x.s)
B.z3=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/M/yy"],x.s)
B.afo=w(["Th\xe1ng 1","Th\xe1ng 2","Th\xe1ng 3","Th\xe1ng 4","Th\xe1ng 5","Th\xe1ng 6","Th\xe1ng 7","Th\xe1ng 8","Th\xe1ng 9","Th\xe1ng 10","Th\xe1ng 11","Th\xe1ng 12"],x.s)
B.afp=w(["E","F","M","A","B","M","I","L","M","D","S","N"],x.s)
B.cQp=w(["\u0bae\u0bc1\u0ba4\u0bb2\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0b87\u0bb0\u0ba3\u0bcd\u0b9f\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0bae\u0bc2\u0ba9\u0bcd\u0bb1\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0ba8\u0bbe\u0ba9\u0bcd\u0b95\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1"],x.s)
B.cQr=w(["\u0d1e\u0d3e\u0d2f\u0d31\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d33\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d1a\u0d4a\u0d35\u0d4d\u0d35\u0d3e\u0d34\u0d4d\u0d1a","\u0d2c\u0d41\u0d27\u0d28\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d36\u0d28\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a"],x.s)
B.afq=w(["\u1798","\u1780","\u1798","\u1798","\u17a7","\u1798","\u1780","\u179f","\u1780","\u178f","\u179c","\u1792"],x.s)
B.afr=w(["jaan","veebr","m\xe4rts","apr","mai","juuni","juuli","aug","sept","okt","nov","dets"],x.s)
B.cQz=w(["\u043f\u0440\u0435 \u043d\u043e\u0432\u0435 \u0435\u0440\u0435","\u043d\u043e\u0432\u0435 \u0435\u0440\u0435"],x.s)
B.cQA=w(["\u043f\u0440. \u043d. \u0435.","\u043d. \u0435."],x.s)
B.aft=w(["Domh","Luan","M\xe1irt","C\xe9ad","D\xe9ar","Aoine","Sath"],x.s)
B.cQX=w(["\u09aa\u09cd\u09f0\u09a5\u09ae \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u09a6\u09cd\u09ac\u09bf\u09a4\u09c0\u09af\u09bc \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u09a4\u09c3\u09a4\u09c0\u09af\u09bc \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u099a\u09a4\u09c1\u09f0\u09cd\u09a5 \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9"],x.s)
B.afy=w(["sk","pr","an","tr","kt","pn","\u0161t"],x.s)
B.afz=w(["januar","februar","marec","april","maj","junij","julij","avgust","september","oktober","november","december"],x.s)
B.afB=w(["\u13c6\u13cd\u13ac","\u13c9\u13c5\u13af","\u13d4\u13b5\u13c1","\u13e6\u13a2\u13c1","\u13c5\u13a9\u13c1","\u13e7\u13be\u13a9","\u13c8\u13d5\u13be"],x.s)
B.cR7=w(["\u092a\u0942\u0930\u094d\u0935\u093e\u0939\u094d\u0928","\u0905\u092a\u0930\u093e\u0939\u094d\u0928"],x.s)
B.afC=w(["jan.","feb.","mar.","apr.","ma\xed","j\xfan.","j\xfal.","\xe1g\xfa.","sep.","okt.","n\xf3v.","des."],x.s)
B.d7r={cf88:0,cp:1,cc:2,clt:3,cpc:4,cpp:5,cdc:6,ctn:7,eca:8,eoab:9}
B.cJ3=w(["1\xba","5\xba","6\xba","37","60","133","144"],x.s)
B.c90=w(["1\xba","14","20","23","25","121","155","157","171"],x.s)
B.c9u=w(["1\xba","186","421","927","1228","1511"],x.s)
B.ci3=w(["2\xba","3\xba","7\xba","442","468","477","482"],x.s)
B.c_C=w(["1\xba","485","489","994","1015"],x.s)
B.cjv=w(["5\xba","158","310","312","386"],x.s)
B.cNN=w(["2\xba","3\xba","6\xba","12","14","18","26","39"],x.s)
B.cg_=w(["3\xba","97","106","142","150"],x.s)
B.cMo=w(["1\xba","4\xba","18","103","112"],x.s)
B.csJ=w(["1\xba","7\xba","22","34"],x.s)
B.cTE=new C.a2(B.d7r,[B.cJ3,B.c90,B.c9u,B.ci3,B.c_C,B.cjv,B.cNN,B.cg_,B.cMo,B.csJ],C.K("a2<c,L<c>>"))
B.d6W={"v0.9":0,"v0.9.1":1}
B.asE=new C.c5(B.d6W,2,x.M)
B.d8L={"1.0":0}
B.asK=new C.c5(B.d8L,1,x.M)
B.cTH=new C.dy([B.tl,B.asE,B.JE,B.asE,B.bR,B.asK],C.K("dy<jZ,cj<c>>"))
B.d6M={"0.8":0,"0.9":1,"0.9.1":2,"1.0":3}
B.d8O={"0.8":0}
B.dKC=new C.c5(B.d8O,1,x.M)
B.d7C={"0.9":0,"0.9.1":1}
B.dLa=new C.c5(B.d7C,2,x.M)
B.d8p={"0.9.1":0,"0.9":1}
B.dKS=new C.c5(B.d8p,2,x.M)
B.cTP=new C.a2(B.d6M,[B.dKC,B.dLa,B.dKS,B.asK],C.K("a2<c,cj<c>>"))
B.d8X={accessibility:0,metadata:1,checks:2}
B.nH={$ref:0}
B.cVA=new C.a2(B.nH,[y.w],x.J)
B.d6d={type:0,properties:1,additionalProperties:2}
B.alE={extensions:0}
B.akU=new C.a2(D.zl,["object"],x.m)
B.cZd=new C.a2(B.alE,[B.akU],x.g8)
B.cTO=new C.a2(B.d6d,["object",B.cZd,!1],x.J)
B.d95={type:0,items:1}
B.cVz=new C.a2(B.nH,["common_types.json#/$defs/CheckRule"],x.m)
B.d_I=new C.a2(B.d95,["array",B.cVz],x.J)
B.akF=new C.a2(B.d8X,[B.cVA,B.cTO,B.d_I],C.K("a2<c,V<c,Q?>>"))
B.d6k={"~":0,"#":1,"[":2,"]":3,">":4,"@":5}
B.cUu=new C.a2(B.d6k,["~0","~1","~2","~3","~4","~5"],x.m)
B.hx={type:0,properties:1,required:2}
B.d6A={component:0,url:1,description:2,weight:3}
B.h8={const:0}
B.cVW=new C.a2(B.h8,["AudioPlayer"],x.J)
B.GL={$ref:0,description:1,"x-a2ui-url-context":2}
B.d0p=new C.a2(B.GL,["common_types.json#/$defs/DynamicString","The URL of the audio to be played.","media"],x.J)
B.zk={description:0,$ref:1}
B.d_f=new C.a2(B.zk,["A description of the audio, such as a title or summary.","common_types.json#/$defs/DynamicString"],x.J)
B.d79={type:0,description:1,catalogDefRef:2}
B.hu=new C.a2(B.d79,["number",y.v,"#/$defs/Weight"],x.J)
B.cV_=new C.a2(B.d6A,[B.cVW,B.d0p,B.d_f,B.hu],x.J)
B.PH=w(["component","url"],x.c)
B.cUz=new C.a2(B.hx,["object",B.cV_,B.PH],x.J)
B.d7D={component:0,url:1,description:2,fit:3,variant:4,weight:5}
B.cW0=new C.a2(B.h8,["Image"],x.J)
B.d0o=new C.a2(B.GL,["common_types.json#/$defs/DynamicString","The URL of the image to display.","media"],x.J)
B.dk={$ref:0,description:1}
B.cZM=new C.a2(B.dk,["common_types.json#/$defs/DynamicString","Accessibility text for the image."],x.J)
B.js={type:0,description:1,enum:2,default:3}
B.c0P=w(["contain","cover","fill","none","scaleDown"],x.c)
B.cWt=new C.a2(B.js,["string","Specifies how the image should be resized to fit its container. This corresponds to the CSS 'object-fit' property.",B.c0P,"fill"],x.J)
B.cPM=w(["icon","avatar","smallFeature","mediumFeature","largeFeature","header"],x.c)
B.cWq=new C.a2(B.js,["string","A hint for the image size and style.",B.cPM,"mediumFeature"],x.J)
B.cXS=new C.a2(B.d7D,[B.cW0,B.d0o,B.cZM,B.cWt,B.cWq,B.hu],x.J)
B.cUD=new C.a2(B.hx,["object",B.cXS,B.PH],x.J)
B.d8a={component:0,name:1,weight:2}
B.cVZ=new C.a2(B.h8,["Icon"],x.J)
B.Re={description:0,oneOf:1}
B.d93={type:0,enum:1}
B.cHp=w(["accountCircle","add","arrowBack","arrowForward","attachFile","calendarToday","call","camera","check","close","delete","download","edit","event","error","fastForward","favorite","favoriteOff","folder","help","home","info","locationOn","lock","lockOpen","mail","menu","moreVert","moreHoriz","notificationsOff","notifications","pause","payment","person","phone","photo","play","print","refresh","rewind","search","send","settings","share","shoppingCart","skipNext","skipPrevious","star","starHalf","starOff","stop","upload","visibility","visibilityOff","volumeDown","volumeMute","volumeOff","volumeUp","warning"],x.c)
B.cTt=new C.a2(B.d93,["string",B.cHp],x.J)
B.Rd={type:0,properties:1,required:2,additionalProperties:3}
B.d8V={svgPath:0}
B.Gu=new C.a2(B.nH,["common_types.json#/$defs/DynamicString"],x.J)
B.d0x=new C.a2(B.d8V,[B.Gu],x.J)
B.cKi=w(["svgPath"],x.c)
B.cUq=new C.a2(B.Rd,["object",B.d0x,B.cKi,!1],x.J)
B.QF=new C.a2(B.nH,["common_types.json#/$defs/DataBinding"],x.J)
B.cb0=w([B.cTt,B.cUq,B.QF],x.c)
B.cTL=new C.a2(B.Re,["The name of the icon to display.",B.cb0],x.J)
B.cW6=new C.a2(B.d8a,[B.cVZ,B.cTL,B.hu],x.J)
B.cqC=w(["component","name"],x.c)
B.cUE=new C.a2(B.hx,["object",B.cW6,B.cqC],x.J)
B.d7P={component:0,tabs:1,weight:2}
B.cVU=new C.a2(B.h8,["Tabs"],x.J)
B.d5U={type:0,description:1,minItems:2,items:3}
B.d90={title:0,child:1}
B.d_g=new C.a2(B.zk,["The tab title.","common_types.json#/$defs/DynamicString"],x.J)
B.cZT=new C.a2(B.dk,["common_types.json#/$defs/Child","The ID of the child component."],x.J)
B.d0g=new C.a2(B.d90,[B.d_g,B.cZT],x.J)
B.cLj=w(["title","child"],x.c)
B.cUr=new C.a2(B.Rd,["object",B.d0g,B.cLj,!1],x.J)
B.cVr=new C.a2(B.d5U,["array","An array of objects, where each object defines a tab with a title and a child component.",1,B.cUr],x.J)
B.cW8=new C.a2(B.d7P,[B.cVU,B.cVr,B.hu],x.J)
B.cqE=w(["component","tabs"],x.c)
B.cUF=new C.a2(B.hx,["object",B.cW8,B.cqE],x.J)
B.d9g={component:0,children:1,direction:2,align:3,weight:4}
B.cVO=new C.a2(B.h8,["List"],x.J)
B.d_h=new C.a2(B.zk,["Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list.","common_types.json#/$defs/ChildList"],x.J)
B.cNi=w(["vertical","horizontal"],x.c)
B.cWs=new C.a2(B.js,["string","The direction in which the list items are laid out.",B.cNi,"vertical"],x.J)
B.aep=w(["start","center","end","stretch"],x.c)
B.cWl=new C.a2(B.js,["string","Defines the alignment of children along the cross axis.",B.aep,"stretch"],x.J)
B.cUm=new C.a2(B.d9g,[B.cVO,B.d_h,B.cWs,B.cWl,B.hu],x.J)
B.PG=w(["component","children"],x.c)
B.cUG=new C.a2(B.hx,["object",B.cUm,B.PG],x.J)
B.d9j={component:0,text:1,variant:2,weight:3}
B.cVS=new C.a2(B.h8,["Text"],x.J)
B.cZS=new C.a2(B.dk,["common_types.json#/$defs/DynamicString","The text content to display. While simple Markdown formatting is supported (i.e. without HTML, images, or links), utilizing dedicated UI components is generally preferred for a richer and more structured presentation."],x.J)
B.cpN=w(["caption","body"],x.c)
B.cWo=new C.a2(B.js,["string","A hint for the base text style.",B.cpN,"body"],x.J)
B.cVF=new C.a2(B.d9j,[B.cVS,B.cZS,B.cWo,B.hu],x.J)
B.cqF=w(["component","text"],x.c)
B.cUH=new C.a2(B.hx,["object",B.cVF,B.cqF],x.J)
B.d9c={valid:0}
B.cZl=new C.a2(D.zl,["boolean"],x.m)
B.d_z=new C.a2(B.d9c,[B.cZl],x.g8)
B.cN3=w(["valid"],x.s)
B.cUI=new C.a2(B.hx,["object",B.d_z,B.cN3],x.J)
B.d6U={"@call":0,args:1}
B.d96={type:0,not:1}
B.cVX=new C.a2(B.h8,["@index"],x.m)
B.cXs=new C.a2(B.d96,["string",B.cVX],C.K("a2<c,Q>"))
B.cXR=new C.a2(B.d6U,[B.cXs,B.akU],C.K("a2<c,V<c,Q>>"))
B.cnJ=w(["@call"],x.s)
B.cUJ=new C.a2(B.hx,["object",B.cXR,B.cnJ],x.J)
B.d8l={component:0,trigger:1,content:2,weight:3}
B.cVY=new C.a2(B.h8,["Modal"],x.J)
B.cZE=new C.a2(B.dk,["common_types.json#/$defs/Child","The ID of the component that opens the modal when interacted with (e.g., a button)."],x.J)
B.cZL=new C.a2(B.dk,["common_types.json#/$defs/Child","The ID of the component to be displayed inside the modal."],x.J)
B.d0R=new C.a2(B.d8l,[B.cVY,B.cZE,B.cZL,B.hu],x.J)
B.cqG=w(["component","trigger","content"],x.c)
B.cUK=new C.a2(B.hx,["object",B.d0R,B.cqG],x.J)
B.d9v={component:0,url:1,posterUrl:2,weight:3}
B.cW1=new C.a2(B.h8,["Video"],x.J)
B.d0m=new C.a2(B.GL,["common_types.json#/$defs/DynamicString","The URL of the video to display.","media"],x.J)
B.d0n=new C.a2(B.GL,["common_types.json#/$defs/DynamicString","The URL of the poster image to display before the video plays.","media"],x.J)
B.cUR=new C.a2(B.d9v,[B.cW1,B.d0m,B.d0n,B.hu],x.J)
B.cUN=new C.a2(B.hx,["object",B.cUR,B.PH],x.J)
B.d6g={component:0,axis:1,weight:2}
B.cVL=new C.a2(B.h8,["Divider"],x.J)
B.cxA=w(["horizontal","vertical"],x.c)
B.cWm=new C.a2(B.js,["string","The orientation of the divider.",B.cxA,"horizontal"],x.J)
B.cY_=new C.a2(B.d6g,[B.cVL,B.cWm,B.hu],x.J)
B.cqz=w(["component"],x.c)
B.cUP=new C.a2(B.hx,["object",B.cY_,B.cqz],x.J)
B.d66={component:0,child:1,weight:2}
B.cVQ=new C.a2(B.h8,["Card"],x.J)
B.cZH=new C.a2(B.dk,["common_types.json#/$defs/Child","The ID of the single child component to be rendered inside the card. To display multiple elements, you MUST wrap them in a layout component (like Column or Row) and pass that container's ID here. Do NOT pass multiple IDs or a non-existent ID."],x.J)
B.cZi=new C.a2(B.d66,[B.cVQ,B.cZH,B.hu],x.J)
B.cqA=w(["component","child"],x.c)
B.cUQ=new C.a2(B.hx,["object",B.cZi,B.cqA],x.J)
B.d6n={"https://json-schema.org/draft/2020-12/vocab/core":0,"https://json-schema.org/draft/2020-12/vocab/applicator":1,"https://json-schema.org/draft/2020-12/vocab/unevaluated":2,[y.H]:3,"https://json-schema.org/draft/2020-12/vocab/meta-data":4,"https://json-schema.org/draft/2020-12/vocab/format-annotation":5,"https://json-schema.org/draft/2020-12/vocab/content":6}
B.akO=new C.a2(B.d6n,[!0,!0,!0,!0,!0,!0,!0],x.jk)
B.zm={type:0,allOf:1}
B.vD=new C.a2(B.nH,["common_types.json#/$defs/Checkable"],x.J)
B.d6v={component:0,value:1,enableDate:2,enableTime:3,min:4,max:5,label:6,weight:7}
B.cVM=new C.a2(B.h8,["DateTimeInput"],x.J)
B.cZQ=new C.a2(B.dk,["common_types.json#/$defs/DynamicString","The selected date and/or time value in ISO 8601 format. If not yet set, initialize with an empty string."],x.J)
B.GK={type:0,description:1,default:2}
B.cTo=new C.a2(B.GK,["boolean","If true, allows the user to select a date.",!1],x.J)
B.cTq=new C.a2(B.GK,["boolean","If true, allows the user to select a time.",!1],x.J)
B.alD={allOf:0,description:1}
B.d84={if:0,then:1}
B.QJ=new C.a2(D.zl,["string"],x.J)
B.d8A={oneOf:0}
B.Rf={format:0}
B.cTX=new C.a2(B.Rf,["date"],x.J)
B.cTY=new C.a2(B.Rf,["time"],x.J)
B.cTW=new C.a2(B.Rf,["date-time"],x.J)
B.caT=w([B.cTX,B.cTY,B.cTW],x.c)
B.cUS=new C.a2(B.d8A,[B.caT],x.J)
B.cUj=new C.a2(B.d84,[B.QJ,B.cUS],x.J)
B.a8k=w([B.Gu,B.cUj],x.c)
B.d_n=new C.a2(B.alD,[B.a8k,"The minimum allowed date/time in ISO 8601 format."],x.J)
B.d_m=new C.a2(B.alD,[B.a8k,"The maximum allowed date/time in ISO 8601 format."],x.J)
B.al2=new C.a2(B.dk,["common_types.json#/$defs/DynamicString","The text label for the input field."],x.J)
B.d0a=new C.a2(B.d6v,[B.cVM,B.cZQ,B.cTo,B.cTq,B.d_n,B.d_m,B.al2,B.hu],x.J)
B.cqH=w(["component","value"],x.c)
B.cUB=new C.a2(B.hx,["object",B.d0a,B.cqH],x.J)
B.cdW=w([B.vD,B.cUB],x.c)
B.cY2=new C.a2(B.zm,["object",B.cdW],x.J)
B.d6m={component:0,label:1,min:2,max:3,value:4,steps:5,weight:6}
B.cVK=new C.a2(B.h8,["Slider"],x.J)
B.cZX=new C.a2(B.dk,["common_types.json#/$defs/DynamicString","The label for the slider."],x.J)
B.cTn=new C.a2(B.GK,["number","The minimum value of the slider.",0],x.J)
B.vL={type:0,description:1}
B.cWe=new C.a2(B.vL,["number","The maximum value of the slider."],x.J)
B.cZU=new C.a2(B.dk,["common_types.json#/$defs/DynamicNumber","The current value of the slider."],x.J)
B.Rc={type:0,minimum:1,description:2}
B.cXZ=new C.a2(B.Rc,["integer",1,"The number of discrete divisions in the slider range. If specified, the slider will snap to discrete values."],x.J)
B.d0q=new C.a2(B.d6m,[B.cVK,B.cZX,B.cTn,B.cWe,B.cZU,B.cXZ,B.hu],x.J)
B.cqI=w(["component","value","max"],x.c)
B.cUL=new C.a2(B.hx,["object",B.d0q,B.cqI],x.J)
B.cdY=w([B.vD,B.cUL],x.c)
B.cY3=new C.a2(B.zm,["object",B.cdY],x.J)
B.d6D={component:0,child:1,variant:2,action:3,weight:4}
B.cVP=new C.a2(B.h8,["Button"],x.J)
B.cZR=new C.a2(B.dk,["common_types.json#/$defs/Child","The ID of the child component. Use a 'Text' component for a labeled button. Only use an 'Icon' if the requirements explicitly ask for an icon-only button."],x.J)
B.crS=w(["default","primary","borderless"],x.c)
B.cWn=new C.a2(B.js,["string","A hint for the button style. If omitted, a default button style is used. 'primary' indicates this is the main call-to-action button. 'borderless' means the button has no visual border or background, making its child content appear like a clickable link.",B.crS,"default"],x.J)
B.cVB=new C.a2(B.nH,["common_types.json#/$defs/Action"],x.J)
B.cVs=new C.a2(B.d6D,[B.cVP,B.cZR,B.cWn,B.cVB,B.hu],x.J)
B.cqB=w(["component","child","action"],x.c)
B.cUA=new C.a2(B.hx,["object",B.cVs,B.cqB],x.J)
B.cdV=w([B.vD,B.cUA],x.c)
B.cY4=new C.a2(B.zm,["object",B.cdV],x.J)
B.d76={component:0,label:1,value:2,weight:3}
B.cVV=new C.a2(B.h8,["CheckBox"],x.J)
B.cZV=new C.a2(B.dk,["common_types.json#/$defs/DynamicString","The text to display next to the checkbox."],x.J)
B.cZN=new C.a2(B.dk,["common_types.json#/$defs/DynamicBoolean","The current state of the checkbox (true for checked, false for unchecked)."],x.J)
B.cUn=new C.a2(B.d76,[B.cVV,B.cZV,B.cZN,B.hu],x.J)
B.abb=w(["component","label","value"],x.c)
B.cUC=new C.a2(B.hx,["object",B.cUn,B.abb],x.J)
B.cdX=w([B.vD,B.cUC],x.c)
B.cY5=new C.a2(B.zm,["object",B.cdX],x.J)
B.d92={component:0,label:1,value:2,placeholder:3,variant:4,weight:5}
B.cVR=new C.a2(B.h8,["TextField"],x.J)
B.cZW=new C.a2(B.dk,["common_types.json#/$defs/DynamicString","The value of the text field."],x.J)
B.d_3=new C.a2(B.dk,["common_types.json#/$defs/DynamicString","The placeholder text for the input field."],x.J)
B.cBr=w(["longText","number","shortText","obscured"],x.c)
B.cWi=new C.a2(B.js,["string","The type of input field to display.",B.cBr,"shortText"],x.J)
B.cZ9=new C.a2(B.d92,[B.cVR,B.al2,B.cZW,B.d_3,B.cWi,B.hu],x.J)
B.cUM=new C.a2(B.hx,["object",B.cZ9,B.abb],x.J)
B.cdZ=w([B.vD,B.cUM],x.c)
B.cY6=new C.a2(B.zm,["object",B.cdZ],x.J)
B.alH={type:0,properties:1,required:2,anyOf:3,unevaluatedProperties:4}
B.alF={value:0,min:1,max:2}
B.cZj=new C.a2(D.zl,["array"],x.J)
B.akI=new C.a2(B.nH,["common_types.json#/$defs/FunctionCall"],x.J)
B.c7K=w([B.QJ,B.cZj,B.QF,B.akI],x.c)
B.cTJ=new C.a2(B.Re,["The string or array whose length to check.",B.c7K],x.J)
B.cXX=new C.a2(B.Rc,["integer",0,"The minimum allowed length."],x.J)
B.cXY=new C.a2(B.Rc,["integer",0,"The maximum allowed length."],x.J)
B.d_x=new C.a2(B.alF,[B.cTJ,B.cXX,B.cXY],x.J)
B.vy=w(["value"],x.c)
B.alG={required:0}
B.cCs=w(["min"],x.c)
B.d_q=new C.a2(B.alG,[B.cCs],x.J)
B.cC2=w(["max"],x.c)
B.d_r=new C.a2(B.alG,[B.cC2],x.J)
B.a8l=w([B.d_q,B.d_r],x.c)
B.cZ4=new C.a2(B.alH,["object",B.d_x,B.vy,B.a8l,!1],x.J)
B.cVC=new C.a2(B.nH,["common_types.json#/$defs/DynamicNumber"],x.J)
B.cWa=new C.a2(B.vL,["number","The minimum allowed value."],x.J)
B.cWb=new C.a2(B.vL,["number","The maximum allowed value."],x.J)
B.d_w=new C.a2(B.alF,[B.cVC,B.cWa,B.cWb],x.J)
B.cZ5=new C.a2(B.alH,["object",B.d_w,B.vy,B.a8l,!1],x.J)
B.cZm=new C.a2(D.cO,[],C.K("a2<c,tW>"))
B.zh=new C.a2(D.cO,[],C.K("a2<c,uD>"))
B.my=new C.a2(D.cO,[],x.J)
B.cZB=new C.dy([E.A2,"Toque para iniciar",E.pF,"Conectando com o professor\u2026",E.kV,"Ouvindo voc\xea\u2026",E.jX,"Professor explicando\u2026",E.wi,"Ocorreu um erro",E.rX,"Sess\xe3o encerrada"],C.K("dy<r5,c>"))
B.d86={invalidFunctionCall:0}
B.QM=new C.a2(B.d86,[!0],x.jk)
B.mB={type:0,properties:1,required:2,unevaluatedProperties:3}
B.d6b={value:0,currency:1,decimals:2,grouping:3}
B.cZD=new C.a2(B.dk,["common_types.json#/$defs/DynamicNumber","The monetary amount."],x.J)
B.cZP=new C.a2(B.dk,["common_types.json#/$defs/DynamicString","The ISO 4217 currency code (e.g., 'USD', 'EUR')."],x.J)
B.al1=new C.a2(B.dk,["common_types.json#/$defs/DynamicNumber","Optional. The number of decimal places to show. Defaults to 0 or 2 depending on locale."],x.J)
B.al0=new C.a2(B.dk,["common_types.json#/$defs/DynamicBoolean","Optional. If true, uses locale-specific grouping separators (e.g. '1,000'). If false, returns raw digits (e.g. '1000'). Defaults to true."],x.J)
B.cUw=new C.a2(B.d6b,[B.cZD,B.cZP,B.al1,B.al0],x.J)
B.cr6=w(["currency","value"],x.c)
B.d_7=new C.a2(B.mB,["object",B.cUw,B.cr6,!1],x.J)
B.GP={value:0}
B.d7M={description:0}
B.cTF=new C.a2(B.d7M,["The value to check."],x.J)
B.cTx=new C.a2(B.GP,[B.cTF],x.J)
B.d_8=new C.a2(B.mB,["object",B.cTx,B.vy,!1],x.J)
B.cTw=new C.a2(B.GP,[B.Gu],x.J)
B.al7=new C.a2(B.mB,["object",B.cTw,B.vy,!1],x.J)
B.d9f={values:0}
B.d6V={type:0,description:1,items:2,minItems:3}
B.cVD=new C.a2(B.nH,["common_types.json#/$defs/DynamicBoolean"],x.J)
B.d0f=new C.a2(B.d6V,["array","The list of boolean values to evaluate.",B.cVD,2],x.J)
B.cVE=new C.a2(B.d9f,[B.d0f],x.J)
B.cN6=w(["values"],x.c)
B.al8=new C.a2(B.mB,["object",B.cVE,B.cN6,!1],x.J)
B.d9a={url:0}
B.d94={type:0,format:1}
B.cZ3=new C.a2(B.d94,["string","uri"],x.J)
B.cvD=w([B.cZ3,B.QF,B.akI],x.c)
B.cTK=new C.a2(B.Re,["The URL to open.",B.cvD],x.J)
B.d0k=new C.a2(B.d9a,[B.cTK],x.J)
B.cMj=w(["url"],x.c)
B.d_9=new C.a2(B.mB,["object",B.d0k,B.cMj,!1],x.J)
B.d9e={value:0,pattern:1}
B.cWf=new C.a2(B.vL,["string","The regular expression to search for in the value. Uses the A2UI regex dialect: a portable subset of ECMAScript pattern syntax in Unicode mode with no flags. Matching is case-sensitive, '.' excludes line terminators, and '^' and '$' match only at the ends of the value. Backreferences, lookbehind, named groups and '\\p{...}' are not allowed. Patterns longer than 256 code points or that could backtrack catastrophically are rejected."],x.J)
B.cTG=new C.a2(B.d9e,[B.Gu,B.cWf],x.J)
B.cN5=w(["value","pattern"],x.c)
B.d_a=new C.a2(B.mB,["object",B.cTG,B.cN5,!1],x.J)
B.d_2=new C.a2(B.dk,["common_types.json#/$defs/DynamicBoolean","The boolean value to negate."],x.J)
B.cTu=new C.a2(B.GP,[B.d_2],x.J)
B.d_b=new C.a2(B.mB,["object",B.cTu,B.vy,!1],x.J)
B.d6Z={value:0,zero:1,one:2,two:3,few:4,many:5,other:6}
B.cZY=new C.a2(B.dk,["common_types.json#/$defs/DynamicNumber","The numeric value used to determine the plural category."],x.J)
B.cZK=new C.a2(B.dk,["common_types.json#/$defs/DynamicString","String for the 'zero' category (e.g., 0 items)."],x.J)
B.d__=new C.a2(B.dk,["common_types.json#/$defs/DynamicString","String for the 'one' category (e.g., 1 item)."],x.J)
B.cZO=new C.a2(B.dk,["common_types.json#/$defs/DynamicString","String for the 'two' category (used in Arabic, Welsh, etc.)."],x.J)
B.d_0=new C.a2(B.dk,["common_types.json#/$defs/DynamicString","String for the 'few' category (e.g., small groups in Slavic languages)."],x.J)
B.cZJ=new C.a2(B.dk,["common_types.json#/$defs/DynamicString","String for the 'many' category (e.g., large groups in various languages)."],x.J)
B.d_1=new C.a2(B.dk,["common_types.json#/$defs/DynamicString","The default/fallback string (used for general plural cases)."],x.J)
B.cTy=new C.a2(B.d6Z,[B.cZY,B.cZK,B.d__,B.cZO,B.d_0,B.cZJ,B.d_1],x.J)
B.cN4=w(["value","other"],x.c)
B.d_c=new C.a2(B.mB,["object",B.cTy,B.cN4,!1],x.J)
B.d9d={value:0,format:1}
B.cZG=new C.a2(B.dk,["common_types.json#/$defs/DynamicValue","The date to format."],x.J)
B.cZF=new C.a2(B.dk,["common_types.json#/$defs/DynamicString","A Unicode TR35 date pattern string.\n\nToken Reference:\n- Year: 'yy' (26), 'yyyy' (2026)\n- Month: 'M' (1), 'MM' (01), 'MMM' (Jan), 'MMMM' (January)\n- Day: 'd' (1), 'dd' (01), 'E' (Tue), 'EEEE' (Tuesday)\n- Hour (12h): 'h' (1-12), 'hh' (01-12) - requires 'a' for AM/PM\n- Hour (24h): 'H' (0-23), 'HH' (00-23) - Military Time\n- Minute: 'mm' (00-59)\n- Second: 'ss' (00-59)\n- Period: 'a' (AM/PM)\n\nExamples:\n- 'MMM dd, yyyy' -> 'Jan 16, 2026'\n- 'HH:mm' -> '14:30' (Military)\n- 'h:mm a' -> '2:30 PM'\n- 'EEEE, d MMMM' -> 'Friday, 16 January'"],x.J)
B.cZA=new C.a2(B.d9d,[B.cZG,B.cZF],x.J)
B.cve=w(["format","value"],x.c)
B.d_d=new C.a2(B.mB,["object",B.cZA,B.cve,!1],x.J)
B.d5R={value:0,decimals:1,grouping:2}
B.cZI=new C.a2(B.dk,["common_types.json#/$defs/DynamicNumber","The number to format."],x.J)
B.d0v=new C.a2(B.d5R,[B.cZI,B.al1,B.al0],x.J)
B.d_e=new C.a2(B.mB,["object",B.d0v,B.vy,!1],x.J)
B.aly={type:0,description:1,properties:2,required:3}
B.alC={component:0,children:1,justify:2,align:3,weight:4}
B.cVT=new C.a2(B.h8,["Column"],x.J)
B.al9=new C.a2(B.zk,["Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list. Children cannot be defined inline, they must be referred to by ID.","common_types.json#/$defs/ChildList"],x.J)
B.ccl=w(["start","center","end","spaceBetween","spaceAround","spaceEvenly","stretch"],x.c)
B.cWh=new C.a2(B.js,["string","Defines the arrangement of children along the main axis (vertically). Use 'spaceBetween' to push items to the edges (e.g. header at top, footer at bottom), or 'start'/'end'/'center' to pack them together.",B.ccl,"start"],x.J)
B.cq2=w(["center","end","start","stretch"],x.c)
B.cWk=new C.a2(B.js,["string","Defines the alignment of children along the cross axis (horizontally). This is similar to the CSS 'align-items' property.",B.cq2,"stretch"],x.J)
B.cXV=new C.a2(B.alC,[B.cVT,B.al9,B.cWh,B.cWk,B.hu],x.J)
B.d_o=new C.a2(B.aly,["object","A layout component that arranges its children vertically. To create a grid layout, nest Rows within this Column.",B.cXV,B.PG],x.J)
B.cW_=new C.a2(B.h8,["Row"],x.J)
B.ckB=w(["center","end","spaceAround","spaceBetween","spaceEvenly","start","stretch"],x.c)
B.cWp=new C.a2(B.js,["string","Defines the arrangement of children along the main axis (horizontally). Use 'spaceBetween' to push items to the edges, or 'start'/'end'/'center' to pack them together.",B.ckB,"start"],x.J)
B.cWj=new C.a2(B.js,["string","Defines the alignment of children along the cross axis (vertically). This is similar to the CSS 'align-items' property, but uses camelCase values (e.g., 'start').",B.aep,"stretch"],x.J)
B.cXW=new C.a2(B.alC,[B.cW_,B.al9,B.cWp,B.cWj,B.hu],x.J)
B.d_p=new C.a2(B.aly,["object","A layout component that arranges its children horizontally. To create a grid layout, nest Columns within this Row.",B.cXW,B.PG],x.J)
B.d7t={Weight:0}
B.cWc=new C.a2(B.vL,["number",y.v],x.J)
B.d_H=new C.a2(B.d7t,[B.cWc],x.J)
B.d9b={type:0,description:1,allOf:2}
B.d8z={component:0,label:1,variant:2,options:3,value:4,displayStyle:5,filterable:6,weight:7}
B.cVN=new C.a2(B.h8,["ChoicePicker"],x.J)
B.cZZ=new C.a2(B.dk,["common_types.json#/$defs/DynamicString","The label for the group of options."],x.J)
B.cIP=w(["multipleSelection","mutuallyExclusive"],x.c)
B.cWg=new C.a2(B.js,["string","A hint for how the choice picker should be displayed and behave.",B.cIP,"mutuallyExclusive"],x.J)
B.d6a={type:0,description:1,items:2}
B.d8h={label:0,value:1}
B.d_i=new C.a2(B.zk,["The text to display for this option.","common_types.json#/$defs/DynamicString"],x.J)
B.cWd=new C.a2(B.vL,["string","The stable value associated with this option."],x.J)
B.d0e=new C.a2(B.d8h,[B.d_i,B.cWd],x.J)
B.cBe=w(["label","value"],x.c)
B.cUs=new C.a2(B.Rd,["object",B.d0e,B.cBe,!1],x.J)
B.cVy=new C.a2(B.d6a,["array","The list of available options to choose from.",B.cUs],x.J)
B.cZC=new C.a2(B.dk,["common_types.json#/$defs/DynamicStringList","The list of currently selected values. This should be bound to a string array in the data model."],x.J)
B.cqa=w(["checkbox","chips"],x.c)
B.cWr=new C.a2(B.js,["string","The display style of the component.",B.cqa,"checkbox"],x.J)
B.cTp=new C.a2(B.GK,["boolean","If true, displays a search input to filter the options.",!1],x.J)
B.d_4=new C.a2(B.d8z,[B.cVN,B.cZZ,B.cWg,B.cVy,B.cZC,B.cWr,B.cTp,B.hu],x.J)
B.cqD=w(["component","options","value"],x.c)
B.cUO=new C.a2(B.hx,["object",B.d_4,B.cqD],x.J)
B.ce_=w([B.vD,B.cUO],x.c)
B.d0l=new C.a2(B.d9b,["object","A component that allows selecting one or more options from a list.",B.ce_],x.J)
B.d9o={t:0,n:1,r:2,f:3,v:4}
B.d0u=new C.a2(B.d9o,[9,10,13,12,11],C.K("a2<c,o>"))
B.d4X=new A.P4("MEDIA_RESOLUTION_UNSPECIFIED",0,"unspecified")
B.d4Y=new A.P4("MEDIA_RESOLUTION_HIGH",3,"high")
B.d4Z=new A.P4("MEDIA_RESOLUTION_LOW",1,"low")
B.d5_=new A.P4("MEDIA_RESOLUTION_MEDIUM",2,"medium")
B.d50=new A.P4("MEDIA_RESOLUTION_ULTRA_HIGH",4,"ultraHigh")
B.d56=new AH.DP(A5.bC,"Ouvindo voc\xea no Professor",null)
B.GC=new C.Xu(0,"escolha")
B.iO=new C.Xu(1,"camera")
B.rC=new C.Xu(3,"leis")
B.GJ=new A.XE("cyclic",3,"cyclic")
B.R9=new A.XE("pending",1,"pending")
B.nG=new A.XE("resolved",0,"resolved")
B.Ra=new A.XE("unknown-type",2,"unknownType")
B.ddb=new C.v(0.35,-0.12)
B.de9=new A.XI("OUTCOME_DEADLINE_EXCEEDED",3,"deadlineExceeded")
B.dea=new A.XI("OUTCOME_FAILED",2,"failed")
B.deb=new A.XI("OUTCOME_OK",1,"ok")
B.amv=new A.XI("OUTCOME_UNSPECIFIED",0,"unspecified")
B.b43=new C.O(16,18,16,6)
B.dWK=new C.t(!0,D.c6,null,null,null,null,12,D.ao,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.edg=new C.E("Conversas passadas",null,B.dWK,null,null,null,null,null,null,null,null)
B.deu=new C.B(B.b43,B.edg,null)
B.efW=new C.E("Nenhuma conversa salva ainda. A conversa atual aparece aqui.",null,Ag.Aw,null,null,null,null,null,null,null,null)
B.df9=new C.B(D.ac,B.efW,null)
B.b4b=new C.O(16,32,16,32)
B.en7=new C.E("Nada gravado ainda. Inicie o \u201cMe explique\u201d e a conversa aparece aqui.",null,D.eP,D.I,null,null,null,null,null,null,null)
B.dfD=new C.B(B.b4b,B.en7,null)
B.RJ=new A.y5(0,"ZERO")
B.dF=new A.y5(1,"ONE")
B.rK=new A.y5(2,"TWO")
B.jT=new A.y5(3,"FEW")
B.jt=new A.y5(4,"MANY")
B.dz=new A.y5(5,"OTHER")
B.dOg=new C.ac(14,14,D.oo,null)
B.ef2=new C.E("Conectando\u2026",null,Az.nW,null,null,null,null,null,null,null,null)
B.aQz=new AY.Vr(B.dOg,B.ef2,null,L.mX,G.h1,null,null)
B.aPm=new C.cU(D.w,null,null,B.aQz,null)
B.ds2=new C.dU(0,110,0,null,null,null,B.aPm,null)
B.ciy=w([D.xM,D.J,D.qp],x.Z)
B.bYh=new C.aY(D.aT,D.b4,D.Q,B.ciy,D.yT,null)
B.aJX=new C.u(null,null,null,null,null,B.bYh,D.k)
B.b_O=new C.co(B.aJX,D.aG,null,null)
B.bxS=new C.e0(!0,B.b_O,null)
B.ds4=new C.dU(0,0,0,0,null,null,B.bxS,null)
B.clJ=w([A0.Cg,D.u2,D.xM],x.Z)
B.bXR=new C.aY(D.b4,D.aT,D.Q,B.clJ,Au.rf,null)
B.aIT=new C.u(null,null,null,null,null,B.bXR,D.k)
B.b08=new C.co(B.aIT,D.aG,null,null)
B.dsb=new C.dU(0,0,0,0,null,null,B.b08,null)
B.dsF=new F.rZ(y.K)
B.dsG=new F.rZ("O servidor do Professor ainda n\xe3o est\xe1 no modelo econ\xf4mico novo. Tente de novo em instantes.")
B.dsI=new F.rZ("N\xe3o encontrei uma c\xe2mera dispon\xedvel neste aparelho.")
B.dtB=new C.Y(0,!1)
B.dx3=new C.Y("accessibility","accessibility")
B.dxs=new C.Y("checks","checks")
B.dyz=new C.ajS(!0,null)
B.dyH=new C.Y("metadata","metadata")
B.dDe=new C.aG("root",null,null)
B.dE4=new C.d0([null,B.dDe,"root","/"])
B.dG3=new A.PV("OVERLAPPING_ALTERNATION",3,"overlappingAlternation")
B.dG4=new A.PV("UNSUPPORTED_SYNTAX",1,"unsupportedSyntax")
B.dG5=new A.PV("ADJACENT_OVERLAP",4,"adjacentOverlap")
B.dG6=new A.PV("NESTED_QUANTIFIER",2,"nestedQuantifier")
B.arH=new A.PV("PATTERN_TOO_LONG",0,"patternTooLong")
B.arL=new A.lI(null)
B.fm9=new A.a1J(10,null)
B.ebC=new C.E("Ao vivo \xb7 encerrar",null,null,null,null,null,D.y,null,1,null,null)
B.b9O=new C.bU(1,D.am,B.ebC,null)
B.ce4=w([B.fm9,D.O,B.b9O],x.p)
B.dHC=new C.aU(D.F,D.d,D.E,D.j,null,D.i,null,0,B.ce4,null)
B.aQJ=new C.hJ(2,null,null,null,null,B.ov,null,null,null,null)
B.dOs=new C.ac(14,14,B.aQJ,null)
B.e6P=new C.t(!0,B.ov,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eiH=new C.E("Carregando reda\xe7\xe3o do artigo\u2026",null,B.e6P,null,null,null,D.y,null,1,null,null)
B.b9R=new C.bU(1,D.am,B.eiH,null)
B.ckO=w([B.dOs,D.O,B.b9R],x.p)
B.dHN=new C.aU(D.F,D.d,D.e,D.j,null,D.i,null,0,B.ckO,null)
B.egA=new C.E("Conectando\u2026",null,null,null,null,null,D.y,null,1,null,null)
B.b9A=new C.bU(1,D.am,B.egA,null)
B.cj_=w([D.lG,D.O,B.b9A],x.p)
B.arT=new C.aU(D.F,D.d,D.E,D.j,null,D.i,null,0,B.cj_,null)
B.fma=new A.a1J(8,null)
B.ehr=new C.E("AO VIVO",null,A3.lL,null,null,null,null,null,null,null,null)
B.c14=w([B.fma,D.aL,B.ehr],x.p)
B.dIp=new C.aU(D.F,D.d,D.E,D.j,null,D.i,null,0,B.c14,null)
B.d82={icon:0,avatar:1}
B.dKs=new C.c5(B.d82,2,x.M)
B.d7f={AccessibilityAttributes:0,Action:1,CheckRule:2,Checkable:3,ChildList:4,ComponentCommon:5,ComponentId:6,DataBinding:7,DynamicBoolean:8,DynamicNumber:9,DynamicString:10,DynamicStringList:11,DynamicValue:12,FunctionCall:13}
B.dKv=new C.c5(B.d7f,14,x.M)
B.d9i={http:0,https:1,mailto:2,tel:3}
B.dKw=new C.c5(B.d9i,4,x.M)
B.d7O={description:0,title:1,default:2,deprecated:3,readOnly:4,writeOnly:5,examples:6,"x-a2ui-url-context":7}
B.zJ=new C.c5(B.d7O,8,x.M)
B.d6_={id:0,component:1,"@catalogId":2,"@metadata":3}
B.dKz=new C.c5(B.d6_,4,x.M)
B.d83={id:0,component:1}
B.dKF=new C.c5(B.d83,2,x.M)
B.d81={functionCallId:0,value:1,error:2}
B.dKK=new C.c5(B.d81,3,x.M)
B.d5Q={VALIDATION_FAILED:0,UNALLOWED_PARENT:1,UNALLOWED_CHILD:2}
B.dKO=new C.c5(B.d5Q,3,x.M)
B.d9k={surfaceId:0,catalogId:1,sendDataModel:2,components:3,dataModel:4,metadata:5}
B.dKQ=new C.c5(B.d9k,6,x.M)
B.d7c={surfaceId:0,path:1,value:2}
B.dKR=new C.c5(B.d7c,3,x.M)
B.d8U={surfaceId:0,components:1}
B.dKU=new C.c5(B.d8U,2,x.M)
B.d67={ComponentId:0,DynamicString:1,DynamicNumber:2,DynamicBoolean:3,DynamicStringList:4,DynamicValue:5,DataBinding:6,FunctionCall:7,ChildList:8,Action:9,CheckRule:10,AccessibilityAttributes:11,Child:12,FunctionCommon:13,IndexSystemFunction:14,Surface:15,CallId:16,FunctionResponse:17,Extensions:18}
B.Hu=new C.c5(B.d67,19,x.M)
B.d7y={surfaceId:0,functionCallId:1,callFunction:2}
B.dKZ=new C.c5(B.d7y,3,x.M)
B.d7I={code:0,message:1}
B.dL0=new C.c5(B.d7I,2,x.M)
B.d8r={oneOf:0,anyOf:1,not:2,if:3,then:4,else:5,dependentRequired:6,dependentSchemas:7,patternProperties:8,propertyNames:9,minProperties:10,maxProperties:11,const:12,enum:13}
B.dL2=new C.c5(B.d8r,14,x.M)
B.dL3=new C.hL([B.tl,B.JE],C.K("hL<jZ>"))
B.d8e={allOf:0,properties:1,required:2,description:3}
B.dL4=new C.c5(B.d8e,4,x.M)
B.d6J={"@call":0,catalogId:1,args:2}
B.asI=new C.c5(B.d6J,3,x.M)
B.d7T={"v0.8":0,"v0.9":1,"v0.9.1":2,"v1.0":3,"1.0":4}
B.dL6=new C.c5(B.d7T,5,x.M)
B.d61={"@path":0,"@call":1}
B.Hv=new C.c5(B.d61,2,x.M)
B.dLb=new C.c5(B.alE,1,x.M)
B.dLl=new C.c5(D.cO,0,C.K("c5<Q>"))
B.d6l={id:0,component:1,child:2,surfaceId:3,catalogId:4,"@catalogId":5,componentId:6}
B.dLn=new C.c5(B.d6l,7,x.M)
B.d7B={createSurface:0,updateComponents:1,updateDataModel:2,deleteSurface:3}
B.dLq=new C.c5(B.d7B,4,x.M)
B.d7k={$defs:0,components:1,definitions:2,dependencies:3,dependentSchemas:4,functions:5,patternProperties:6,properties:7,styles:8}
B.dLs=new C.c5(B.d7k,9,x.M)
B.dLw=new C.c5(B.GP,1,x.M)
B.d8Q={const:0,default:1,enum:2,examples:3}
B.dLx=new C.c5(B.d8Q,4,x.M)
B.d6X={callRendererFunction:0,agentFunctionResponse:1}
B.dLz=new C.c5(B.d6X,2,x.M)
B.d65={AccessibilityAttributes:0,Action:1,CheckRule:2,Checkable:3,ChildList:4,ComponentCommon:5,ComponentId:6,DataBinding:7,DynamicBoolean:8,DynamicNumber:9,DynamicString:10,DynamicStringList:11,DynamicValue:12,FunctionCall:13,CallId:14,Child:15,Extensions:16,FunctionCommon:17,FunctionResponse:18,IndexSystemFunction:19,Surface:20}
B.dLD=new C.c5(B.d65,21,x.M)
B.d8T={surfaceId:0}
B.dLG=new C.c5(B.d8T,1,x.M)
B.dLH=new C.hL(["__proto__","constructor","prototype"],C.K("hL<c>"))
B.d7w={theme:0,anyComponent:1,anyFunction:2}
B.asP=new C.c5(B.d7w,3,x.M)
B.d8x={"@catalogId":0,"@metadata":1,"@accessibility":2,"@checks":3}
B.dLM=new C.c5(B.d8x,4,x.M)
B.d7Z={"/me-explique":0,"/estudos/questoes":1,"/estudos/flashcards":2,"/vade-mecum":3,"/biblioteca":4,"/videoaulas":5,"/resumos-juridicos":6,"/mapas-mentais":7,"/chat-juridico":8}
B.dLN=new C.c5(B.d7Z,9,x.M)
B.d6o={theme:0,styles:1,themeSchema:2}
B.dLQ=new C.c5(B.d6o,3,x.M)
B.d68={"^":0,$:1,"\\":2,".":3,"*":4,"+":5,"?":6,"(":7,")":8,"[":9,"]":10,"{":11,"}":12,"|":13,"/":14}
B.dLT=new C.c5(B.d68,15,x.M)
B.d72={"/$defs/anyFunction":0,"/$defs/anyComponent":1}
B.dLX=new C.c5(B.d72,2,x.M)
B.d7W={surfaceId:0,catalogId:1,theme:2,sendDataModel:3}
B.dLZ=new C.c5(B.d7W,4,x.M)
B.d5V={numeric:0,formatNumber:1,formatCurrency:2,pluralize:3}
B.dM_=new C.c5(B.d5V,4,x.M)
B.dO6=new C.ac(40,null,null,null)
B.bw8=new C.a4(D.cN,20,D.a4,null,null,null)
B.dOj=new C.ac(44,44,B.bw8,null)
B.dOo=new C.ac(16,16,AK.Kx,null)
B.btg=new C.a4(AU.uR,14,D.f,null,null,null)
B.dOB=new C.ac(32,32,B.btg,null)
B.bvN=new C.a4(D.cN,16,D.c6,null,null,null)
B.dOI=new C.ac(32,32,B.bvN,null)
B.bt_=new C.a4(AC.lq,20,D.a4,null,null,null)
B.dOZ=new C.ac(48,48,B.bt_,null)
B.ehx=new C.E("N\xe3o consegui gerar o arquivo.",null,null,null,null,null,null,null,null,null,null)
B.dQ4=new C.ef(B.ehx,null,null,null,null,null,null,null,null,null,null,null,null,D.a9,!1,null,null,null,D.v,null)
B.ed8=new C.E("Transcri\xe7\xe3o copiada.",null,null,null,null,null,null,null,null,null,null)
B.dQk=new C.ef(B.ed8,null,null,null,null,null,null,null,null,null,null,null,null,D.a9,!1,null,null,null,D.v,null)
B.atW=new A.acY(0,"None")
B.HX=new A.acY(1,"Alphabetic")
B.SZ=new A.acY(2,"Numeric")
B.au0=new C.m7("preact-signals")
B.dQV=new C.m7("Intl.locale")
B.dRn=new A.bKw(0,"generateContent")
B.dT4=new C.bl("\u2022 ",null,null,D.a3,null,null,"",null,null,null,null)
B.dT7=new C.bl("",null,null,D.a3,null,null,null,null,null,null,null)
B.dUe=new C.t(!0,D.a2,null,null,null,null,11,D.Y,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dX0=new C.t(!0,B.ov,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dXH=new C.t(!0,D.f,null,null,null,null,12,D.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dYu=new C.t(!0,D.f,null,"PlusJakartaSans",null,null,14,D.q,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e_5=new C.t(!0,D.eY,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e_h=new C.t(!0,B.ov,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.avL=new C.t(!0,B.ov,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e_Z=new C.t(!0,D.eY,null,null,null,null,12.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e20=new C.t(!0,D.f,null,"PlusJakartaSans",null,null,15,D.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e3D=new C.t(!0,D.a4,null,null,null,null,15,D.q,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e3R=new C.t(!0,D.bb,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e4_=new C.t(!0,D.c6,null,null,null,null,12,null,D.bx,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e73=new C.t(!0,D.j6,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e9k=new C.E("Aponte para o livro, slide ou caderno",null,AB.ef,D.I,null,null,null,null,null,null,null)
B.eaw=new C.E("Ver Premium",null,null,null,null,null,null,null,null,null,null)
B.eaG=new C.E("Alterar Artigo",null,D.pG,null,null,null,null,null,null,null,null)
B.ebb=new C.E("Agora n\xe3o",null,T.TW,null,null,null,null,null,null,null,null)
B.ebG=new C.E("Professor ao vivo por IA",null,AS.Id,D.I,null,null,null,null,null,null,null)
B.ebL=new C.E("Artigos mais estudados:",null,B.avL,null,null,null,null,null,null,null,null)
B.ede=new C.E("TXT",null,null,null,null,null,null,null,null,null,null)
B.e3M=new C.t(!0,D.a4,null,"PlusJakartaSans",null,null,16,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eeW=new C.E("Explica\xe7\xe3o salva",null,B.e3M,null,null,null,null,null,null,null,null)
B.efc=new C.E("2. QUAL ARTIGO DESEJA ENTENDER?",null,B.avm,null,null,null,null,null,null,null,null)
B.dYV=new C.t(!0,null,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.egu=new C.E("Ou escolha um artigo de lei espec\xedfico do Vade Mecum",null,B.dYV,null,null,null,null,null,null,null,null)
B.e5G=new C.t(!0,D.f,null,"PlusJakartaSans",null,null,16,D.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,D.Pq,null,null,null)
B.egO=new C.E("PROFESSOR",null,B.e5G,null,null,null,null,null,null,null,null)
B.dX8=new C.t(!0,D.c6,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eh_=new C.E("GenUI com A2UI: a interface vem em cards seguros do aplicativo. Firebase AI e opcional, desligado por padrao e so chama com confirmacao de quota.",null,B.dX8,null,null,null,null,null,null,null,null)
B.eiE=new C.E("Professor Jur\xeddico IA",null,Ac.IE,D.I,null,null,null,null,null,null,null)
B.ek4=new C.E("Conversa pausada",null,T.TW,D.I,null,null,null,null,null,null,null)
B.dZK=new C.t(!0,D.c6,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ekK=new C.E("Explica\xe7\xf5es faladas e interativas tanto pela c\xe2mera quanto no di\xe1logo livre com seu professor.",null,B.dZK,D.I,null,null,null,null,null,null,null)
B.ekM=new C.E("Baixar PDF",null,null,null,null,null,null,null,null,null,null)
B.elf=new C.E("Gerar e gastar quota",null,null,null,null,null,null,null,null,null,null)
B.eln=new C.E("Gerar cards com Firebase AI?",null,null,null,null,null,null,null,null,null,null)
B.f2W=C.cJ("IM")
B.f3a=C.cJ("lI<@>")
B.f3o=C.cJ("a0_<@>")
B.f3v=C.cJ("@")
B.f3M=new A.RF("URL_RETRIEVAL_STATUS_SUCCESS",1,"success")
B.aye=new A.RF("URL_RETRIEVAL_STATUS_UNSPECIFIED",0,"unspecified")
B.f3N=new A.RF("URL_RETRIEVAL_STATUS_PAYWALL",3,"paywall")
B.f3O=new A.RF("URL_RETRIEVAL_STATUS_UNSAFE",4,"unsafe")
B.f3P=new A.RF("URL_RETRIEVAL_STATUS_ERROR",2,"error")
B.ayf=new A.a_L(!0,!0,!0,!1,null)
B.foQ=new A.a_L(!1,!1,!1,!1,null)
B.f3T=new A.a_L(!0,!0,!0,!0,null)
B.f40=new A.ib(!1,"Please enter a valid email address (e.g. user@example.com).","INVALID_EMAIL","error")
B.wF=new A.ib(!0,null,null,null)
B.f4V=new C.z("professor-nova-conversa",x.O)
B.f8_=new C.z("professor-leis-busca",x.O)
B.f9q=new C.z("professor-personagem-central",x.O)
B.fc2=new C.z("professor-leis-artigo",x.O)
B.fcu=new C.z("professor-menu-conversas",x.O)
B.fn=new A.aNa("failed")
B.o7=new A.aNa("pending")
B.flI=new A.a1w(!1,null)
B.flJ=new A.a1w(!0,null)})();(function staticFields(){$.e61=null
$.e62=null
$.e63=null
$.e64=null
$.dSk=C.uX("_lastQuoRemDigits")
$.dSl=C.uX("_lastQuoRemUsed")
$.aeP=C.uX("_lastRemUsed")
$.dSm=C.uX("_lastRem_nsh")
$.e8x=null
$.hW=0
$.NV=B.atW
$.dQ3=C.H(x.N,C.K("avv"))
$.ea_=!1
$.e0f=C.H(x.N,x.r)
$.dQP=C.H(x.N,C.K("pM<c?>"))
$.e1Q=C.H(x.N,C.K("P6"))
$.e1R=C.H(x.N,C.K("a2M"))
$.dQQ=C.H(x.N,C.K("eYM"))
$.e0Y=null
$.e0X=null
$.e8E=null
$.jC=0
$.k6=0
$.eH0=null
$.l1=0
$.Gx=0
$.dCb=0
$.dEy=null
$.x_=0
$.aZ9=0
$.nv=null
$.dIk=0
$.aqC=0
$.eb2=0
$.ebz=0
$.dEx=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"eZ_","vi",()=>A.a0b(0))
w($,"eYY","Ui",()=>A.a0b(1))
w($,"eYZ","ehi",()=>A.a0b(2))
w($,"eYW","dXy",()=>$.Ui().mT(0))
w($,"eYU","dXx",()=>A.a0b(1e4))
v($,"eYX","ehh",()=>C.S("^\\s*([+-]?)((0x[a-f0-9]+)|(\\d+)|([a-z0-9]+))\\s*$",!1,!1,!1,!1))
w($,"eYV","ehg",()=>C.ayy(8))
w($,"f2z","ek3",()=>C.S("<a2ui-json(?:\\s[^>]*)?>",!1,!1,!1,!1))
w($,"f22","arh",()=>C.S("</a2ui-json\\s*>",!1,!1,!1,!1))
w($,"f_4","ei2",()=>C.S("^</a2ui-json\\s*$",!0,!1,!1,!1))
w($,"f0f","dOc",()=>C.S("^```[a-zA-Z0-9_-]*\\s*",!1,!1,!1,!1))
w($,"f1H","dOi",()=>C.S("\\s*```[a-zA-Z0-9_-]*$",!1,!1,!1,!1))
w($,"f0L","dXZ",()=>C.S("^[ \\t]*```[a-zA-Z0-9_-]*[ \\t]*\\r?\\n?",!0,!1,!0,!1))
w($,"f_5","ei3",()=>C.S("\\r?\\n?[ \\t]*```[ \\t]*\\r?\\n?$",!0,!1,!1,!1))
w($,"f_N","eiy",()=>C.S('^[ \\t]*(?:\\[\\s*(?:\\{|\\]|$)|\\{\\s*(?:"|\\}|$))',!0,!1,!0,!1))
w($,"f2y","dOp",()=>C.S("^`*$",!0,!1,!1,!1))
w($,"f_m","ard",()=>C.S("^`+|`+$",!0,!1,!1,!1))
w($,"eZp","ehw",()=>C.S("^(\\\\(u[0-9a-fA-F]{0,3})?)?$",!0,!1,!1,!1))
w($,"f0H","ej9",()=>C.S("^-?(0|[1-9][0-9]*)(\\.[0-9]+)?([eE][+-]?[0-9]+)?$",!0,!1,!1,!1))
w($,"f0P","dY0",()=>C.lb("partialResults"))
w($,"f1I","ejL",()=>C.lb("CatalogConfig.transformedCatalog"))
w($,"eZR","ehS",()=>C.S("^(?:0|[1-9][0-9]*)$",!0,!1,!1,!1))
w($,"f_I","eit",()=>C.S("~(?![01])",!0,!1,!1,!1))
w($,"f_E","eip",()=>C.S("^(?:0|[1-9]\\d*)$",!0,!1,!1,!1))
w($,"f_g","eib",()=>C.S(y.F,!0,!1,!1,!1))
w($,"f_n","eie",()=>C.S("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",!0,!1,!1,!1))
w($,"f_d","eia",()=>C.S("yyyy|yy|MMMM|MMM|MM|M|EEEE|E|dd|d|HH|H|hh|h|mm|ss|a",!0,!1,!1,!1))
w($,"f1E","ejI",()=>C.S("[T ]\\d{2}(?::?\\d{2}(?::?\\d{2}(?:[.,]\\d+)?)?)?(?:([zZ])|([+-])(\\d{2})(?::?(\\d{2}))?)$",!0,!1,!1,!1))
w($,"f1S","ejT",()=>C.S("^([+-]?\\d{4,6})-?(\\d{2})-?(\\d{2})(?:[T ](\\d{2})(?::?(\\d{2})(?::?(\\d{2}))?)?)?",!0,!1,!1,!1))
w($,"eUu","dWY",()=>{var u=J.w(A.aZL(B.bR),"$defs")
u.toString
return x.G.a(u)})
w($,"eUt","b_C",()=>C.lb("read schemas"))
w($,"eUs","zA",()=>C.lb("inlined catalogDefRef nodes"))
w($,"eUS","a3L",()=>C.S("^(?:0|[1-9]\\d*)$",!0,!1,!1,!1))
w($,"eUR","efg",()=>C.S("~(?![01])",!0,!1,!1,!1))
w($,"f0G","ej8",()=>C.S(y.F,!0,!1,!1,!1))
w($,"f1T","ejU",()=>C.S("^\\p{XID_Continue}$",!0,!1,!1,!0))
w($,"f0s","eiY",()=>C.fV("a2ui.EventNotifier"))
w($,"f_j","dXM",()=>A.a3_(B.c7u))
w($,"f0B","ej4",()=>A.dye($.dXM()))
w($,"f1R","dYc",()=>A.a3_(B.c9i))
w($,"f0D","ej6",()=>A.dye($.dYc()))
w($,"f1w","dY6",()=>A.a3_(B.cbu))
w($,"f0C","ej5",()=>A.dye($.dY6()))
w($,"f_l","eid",()=>A.a3_(B.cfL))
w($,"f_0","dXI",()=>C.a5(["d",$.dXM(),"D",$.ej4(),"w",$.dYc(),"W",$.ej6(),"s",$.dY6(),"S",$.ej5()],x.N,C.K("L<fJ>")))
w($,"f_9","ei7",()=>C.um(null,null,x.N,C.K("ab_")))
w($,"f16","ejp",()=>C.S("^[vV]?(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:\\.(0|[1-9]\\d*))?(?:-((?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\\.(?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\\+([0-9a-zA-Z-]+(?:\\.[0-9a-zA-Z-]+)*))?$",!0,!1,!1,!1))
w($,"f0K","ejc",()=>C.S("^\\d+$",!0,!1,!1,!1))
w($,"f1K","ejN",()=>C.S("^[\\p{XID_Start}_]\\p{XID_Continue}*$",!0,!1,!1,!0))
w($,"eWW","egj",()=>C.S("Message '(\\w+)' is missing required field '([\\w.@]+)'",!0,!1,!1,!1))
w($,"eWV","egi",()=>C.S("Field '([\\w.@]+)' must be",!0,!1,!1,!1))
w($,"f0q","dXW",()=>C.fV("a2ui_core.resolution"))
w($,"eUQ","eff",()=>C.S("^\\d+$",!0,!1,!1,!1))
w($,"f1y","dY8",()=>C.lb(null))
w($,"f11","ejk",()=>C.lb(null))
w($,"eZQ","ehR",()=>C.lb(null))
w($,"f1x","dY7",()=>C.lb("a2ui.stringNumericArgs"))
w($,"f0r","eiW",()=>C.fV("a2ui_core.resolution"))
w($,"f1c","ejs",()=>C.S("^[a-zA-Z_][a-zA-Z_0-9]*$",!0,!1,!1,!1))
w($,"f0Q","dY1",()=>C.S("^(?:(?:\\/(?:[^~\\/]|~[01])*)*|(?:[^~\\/]|~[01])+(?:\\/(?:[^~\\/]|~[01])*)*)$",!0,!1,!1,!1))
w($,"f1O","ejQ",()=>C.lb(null))
w($,"f10","ejj",()=>C.S("^@([^@]|$)",!0,!1,!1,!1))
w($,"eXa","egq",()=>C.S('Required property "([^"]+)"',!0,!1,!1,!1))
w($,"eUd","dWW",()=>{var u=null,t="https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",s=A.elC(t,C.a([A.ub(u,A.j6(B.d_8),u,"Checks that the value is not null, undefined, or empty.","required",u,B.pZ),A.ub(u,A.j6(B.d_a),u,"Checks that the value matches a regular expression string.","regex",u,B.pZ),A.ub(u,A.j6(B.cZ4),u,"Checks string or array length constraints.","length",u,B.pZ),A.ub(u,A.j6(B.cZ5),u,"Checks numeric range constraints.","numeric",u,B.pZ),A.ub(u,A.j6(B.al7),u,"Checks that the value is a valid email address.","email",u,B.pZ),A.ub(u,A.j6(B.al7),u,"Performs string interpolation of data model values and other functions in the catalog functions list and returns the resulting string. The value string can contain interpolated expressions in the `${expression}` format. Supported expression types include: JSON Pointer paths to the data model (e.g., `${/absolute/path}` or `${relative/path}`), and renderer-side function calls (e.g., `${now()}`). Function arguments must be named (e.g., `${formatDate(value:${/currentDate}, format:'MM-dd')}`). To include a literal `${` sequence, escape it as `\\${`.","formatString",u,B.tm),A.ub(u,A.j6(B.d_e),u,"Formats a number with the specified grouping and decimal precision.","formatNumber",u,B.tm),A.ub(u,A.j6(B.d_7),u,"Formats a number as a currency string.","formatCurrency",u,B.tm),A.ub(u,A.j6(B.d_d),u,"Formats a timestamp into a string using a pattern.","formatDate",u,B.tm),A.ub(u,A.j6(B.d_c),u,"Returns a localized string based on the count. Explicit 'zero' (when value is 0), 'one' (when value is 1), and 'two' (when value is 2) arguments take precedence when provided; otherwise resolves the Common Locale Data Repository (CLDR) plural category (zero, one, two, few, many, other). Requires an 'other' fallback. For English, just use 'one' and 'other'.","pluralize",u,B.tm),A.ub(u,A.j6(B.d_9),u,"Opens the specified URL in a browser or handler (requires user activation). This function has no return value.","openUrl",!0,B.ob),A.ub(u,A.j6(B.al8),u,"Performs a logical AND operation on a list of boolean values.","and",u,B.Bb),A.ub(u,A.j6(B.al8),u,"Performs a logical OR operation on a list of boolean values.","or",u,B.Bb),A.ub(u,A.j6(B.d_b),u,"Performs a logical NOT operation on a boolean value.","not",u,B.Bb)],C.K("q<lE>")),A.eJh("en-US",u))
return A.dZC(C.a([A.ol(u,u,"Text",A.j6(B.cUH)),A.ol(u,u,"Image",A.j6(B.cUD)),A.ol(u,u,"Icon",A.j6(B.cUE)),A.ol(u,u,"Video",A.j6(B.cUN)),A.ol(u,u,"AudioPlayer",A.j6(B.cUz)),A.ol(u,u,"Row",A.j6(B.d_p)),A.ol(u,u,"Column",A.j6(B.d_o)),A.ol(u,u,"List",A.j6(B.cUG)),A.ol(u,u,"Card",A.j6(B.cUQ)),A.ol(u,u,"Tabs",A.j6(B.cUF)),A.ol(u,u,"Modal",A.j6(B.cUK)),A.ol(u,u,"Divider",A.j6(B.cUP)),A.ol(u,u,"Button",A.j6(B.cY4)),A.ol(u,u,"TextField",A.j6(B.cY6)),A.ol(u,u,"CheckBox",A.j6(B.cY5)),A.ol(u,u,"ChoicePicker",A.j6(B.d0l)),A.ol(u,u,"Slider",A.j6(B.cY3)),A.ol(u,u,"DateTimeInput",A.j6(B.cY2))],C.K("q<l8>")),B.d_H,"Unified catalog of basic A2UI components and functions.",s,t,'For layout, use the Row and Column components to organize other components.\n\n## Catalog Guidelines\n\n1. String Concatenation & Formatting: A2UI does not support binary operators like \'+\' or formatting symbols. To concatenate strings or dynamically inject data bindings into text, you must use the catalog function `formatString(value)` where the value string contains placeholders formatted as `${expression}`:\n   formatString("Hello ${/user/name}")\n\n2. Strict Hierarchy: You must strictly adhere to the requested component nesting and hierarchy. If the prompt specifies that a component is \'inside\' or \'contained in\' another component, you MUST place it as a child of that specific component, not as a sibling or in a different container.\n\n3. Validation Checks: When components support validation checks, specify any custom error messages directly as the \'message\' inside the check. Do NOT create separate text-display components to display validation errors.\n\n## Examples\n\nExample 1: Dynamic text form\n```json\n[\n  {\n    "version": "1.0",\n    "createSurface": {\n      "surfaceId": "main",\n      "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",\n      "components": [\n        {\n          "id": "root",\n          "component": "Column",\n          "children": ["repField", "valueField"]\n        },\n        {\n          "id": "repField",\n          "component": "TextField",\n          "label": "Representative",\n          "value": {"@path": "/form/rep"},\n          "placeholder": "Enter name"\n        },\n        {\n          "id": "valueField",\n          "component": "TextField",\n          "label": "Deal Value",\n          "value": {"@path": "/form/value"},\n          "placeholder": "0.00",\n          "variant": "number",\n          "@checks": [\n            {\n              "condition": {\n                "@call": "required",\n                "args": {"value": {"@path": "/form/value"}}\n              },\n              "message": "Deal value is required."\n            }\n          ]\n        }\n      ],\n      "dataModel": {\n        "form": {\n          "rep": "John Doe",\n          "value": 1500.00\n        }\n      }\n    }\n  }\n]\n```\n\nExample 2: Dynamic list with templates\n```json\n[\n  {\n    "version": "1.0",\n    "createSurface": {\n      "surfaceId": "main",\n      "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",\n      "components": [\n        {\n          "id": "root",\n          "component": "Card",\n          "child": "breedList"\n        },\n        {\n          "id": "breedList",\n          "component": "List",\n          "children": {\n            "path": "/breeds",\n            "componentId": "breedTemplate"\n          },\n          "direction": "horizontal"\n        },\n        {\n          "id": "breedTemplate",\n          "component": "Image",\n          "url": {"@path": "url"}\n        }\n      ],\n      "dataModel": {\n        "breeds": [\n          {\n            "url": "https://example.com/poodle.jpg"\n          },\n          {\n            "url": "https://example.com/lab.jpg"\n          }\n        ]\n      }\n    }\n  }\n]\n```',B.bR,t,"A2UI Basic Catalog",x.mc,x.h)})
w($,"eUe","eeY",()=>A.a52("Button",A.eJU()))
w($,"eUf","eeZ",()=>A.a52("Card",A.eK3()))
w($,"eUg","ef_",()=>A.a52("Column",A.eKG()))
w($,"eUh","ef0",()=>A.a52("Divider",A.eLG()))
w($,"eUi","ef1",()=>A.a52("Row",A.eSf()))
w($,"eUj","ef2",()=>A.a52("Text",A.eT1()))
w($,"f_6","ei4",()=>C.aDP(57345))
w($,"f__","ehZ",()=>C.aDP(57352))
w($,"f_w","eil",()=>C.S("^ {0,3}(#{1,6})(?:[ \\t]|$)",!0,!1,!1,!1))
w($,"f0V","ejf",()=>C.S("^ {0,3}>[ \\t]?",!0,!1,!1,!1))
w($,"f0i","eiT",()=>C.S("^( *)[-*+][ \\t]+",!0,!1,!1,!1))
w($,"f_G","eir",()=>C.a([new C.Y(C.S("!?\\[([^\\[\\]\\n]*)\\]\\([^()\\[\\]\\n]*\\)",!0,!1,!1,!1),null),new C.Y(C.S("\\*\\*(.+?)\\*\\*",!0,!1,!1,!1),A.aYV(57346,57347)),new C.Y(C.S("__(.+?)__",!0,!1,!1,!1),A.aYV(57346,57347)),new C.Y(C.S("~~(.+?)~~",!0,!1,!1,!1),A.aYV(57350,57351)),new C.Y(C.S("(?<![\\w*])\\*(?![\\s*])([^*\\n]+?)(?<![\\s*])\\*(?![\\w*])",!0,!1,!1,!1),A.aYV(57348,57349)),new C.Y(C.S("(?<!\\w)_(?![\\s_])([^_\\n]+?)(?<![\\s_])_(?!\\w)",!0,!1,!1,!1),A.aYV(57348,57349))],C.K("q<+(ab_,+(c,c)?)>")))
w($,"f0j","eiU",()=>C.S("`([^`\\n]+)`|\\\\([!-/:-@\\[-`{-~])",!0,!1,!1,!1))
w($,"f0U","eje",()=>C.S("[!-/:-@\\[-`{-~]",!0,!1,!1,!1))
w($,"f0v","ej0",()=>C.S("[\ue000-\ue0ff]",!0,!1,!1,!1))
w($,"f_z","ein",()=>$.vi())
w($,"f_A","dO9",()=>A.e5Z(10))
w($,"eUU","efi",()=>C.S("^([+-]?\\d*)(?:\\.(\\d*))?(?:[eE]([+-]?\\d+))?$",!0,!1,!1,!1))
w($,"eUV","dX_",()=>A.enz(A.e5Z(0),0))
w($,"f1M","ejO",()=>D.S.tW(D.aU,C.K("L<o>")))
v($,"f2x","dYj",()=>{var u=",",t="\xa0",s="%",r="0",q="+",p="-",o="E",n="\u2030",m="\u221e",l="NaN",k="#,##0.###",j="#E0",i="#,##0%",h="\xa4#,##0.00",g=".",f="\u200e+",e="\u200e-",d="\u0644\u064a\u0633\xa0\u0631\u0642\u0645\u064b\u0627",a0="\u200f#,##0.00\xa0\xa4;\u200f-#,##0.00\xa0\xa4",a1="#,##,##0.###",a2="#,##,##0%",a3="\xa4\xa0#,##,##0.00",a4="INR",a5="#,##0.00\xa0\xa4",a6="#,##0\xa0%",a7="EUR",a8="USD",a9="\xa4\xa0#,##0.00",b0="\xa4\xa0#,##0.00;\xa4-#,##0.00",b1="CHF",b2="\xa4#,##,##0.00",b3="\u2212",b4="\xd710^",b5="[#E0]",b6="\u200f#,##0.00\xa0\u200f\xa4;\u200f-#,##0.00\xa0\u200f\xa4",b7="#,##0.00\xa0\xa4;-#,##0.00\xa0\xa4"
return C.a5(["af",A.cq(h,k,u,"ZAR",o,t,m,p,"af",l,s,i,n,q,j,r),"am",A.cq(h,k,g,"ETB",o,u,m,p,"am","\u1260\u1241\u1325\u122d\xa0\u120a\u1308\u1208\u133d\xa0\u12e8\u121b\u12ed\u127d\u120d",s,i,n,q,j,r),"ar",A.cq(a0,k,g,"EGP",o,u,m,e,"ar",d,"\u200e%\u200e",i,n,f,j,r),"ar_DZ",A.cq(a0,k,u,"DZD",o,g,m,e,"ar_DZ",d,"\u200e%\u200e",i,n,f,j,r),"ar_EG",A.cq("\u200f#,##0.00\xa0\xa4",k,"\u066b","EGP","\u0623\u0633","\u066c",m,"\u061c-","ar_EG",d,"\u066a\u061c",i,"\u0609","\u061c+",j,"\u0660"),"as",A.cq(a3,a1,g,a4,o,u,m,p,"as",l,s,a2,n,q,j,"\u09e6"),"az",A.cq(a5,k,u,"AZN",o,g,m,p,"az",l,s,i,n,q,j,r),"be",A.cq(a5,k,u,"BYN",o,t,m,p,"be",l,s,a6,n,q,j,r),"bg",A.cq(a5,k,u,a7,o,t,m,p,"bg",l,s,i,n,q,j,r),"bm",A.cq(h,k,g,"XOF",o,u,m,p,"bm",l,s,i,n,q,j,r),"bn",A.cq("#,##,##0.00\xa4",a1,g,"BDT",o,u,m,p,"bn",l,s,i,n,q,j,"\u09e6"),"br",A.cq(a5,k,u,a7,o,t,m,p,"br",l,s,a6,n,q,j,r),"bs",A.cq(a5,k,u,"BAM",o,g,m,p,"bs",l,s,i,n,q,j,r),"ca",A.cq(a5,k,u,a7,o,g,m,p,"ca",l,s,a6,n,q,j,r),"chr",A.cq(h,k,g,a8,o,u,m,p,"chr",l,s,i,n,q,j,r),"cs",A.cq(a5,k,u,"CZK",o,t,m,p,"cs",l,s,a6,n,q,j,r),"cy",A.cq(h,k,g,"GBP",o,u,m,p,"cy",l,s,i,n,q,j,r),"da",A.cq(a5,k,u,"DKK",o,g,m,p,"da",l,s,a6,n,q,j,r),"de",A.cq(a5,k,u,a7,o,g,m,p,"de",l,s,a6,n,q,j,r),"de_AT",A.cq(a9,k,u,a7,o,t,m,p,"de_AT",l,s,a6,n,q,j,r),"de_CH",A.cq(b0,k,g,b1,o,"'",m,p,"de_CH",l,s,i,n,q,j,r),"el",A.cq(a5,k,u,a7,"e",g,m,p,"el",l,s,i,n,q,j,r),"en",A.cq(h,k,g,a8,o,u,m,p,"en",l,s,i,n,q,j,r),"en_AU",A.cq(h,k,g,"AUD","e",u,m,p,"en_AU",l,s,i,n,q,j,r),"en_CA",A.cq(h,k,g,"CAD",o,u,m,p,"en_CA",l,s,i,n,q,j,r),"en_GB",A.cq(h,k,g,"GBP",o,u,m,p,"en_GB",l,s,i,n,q,j,r),"en_IE",A.cq(h,k,g,a7,o,u,m,p,"en_IE",l,s,i,n,q,j,r),"en_IN",A.cq(b2,a1,g,a4,o,u,m,p,"en_IN",l,s,a2,n,q,j,r),"en_MY",A.cq(h,k,g,"MYR",o,u,m,p,"en_MY",l,s,i,n,q,j,r),"en_NZ",A.cq(h,k,g,"NZD",o,u,m,p,"en_NZ",l,s,i,n,q,j,r),"en_SG",A.cq(h,k,g,"SGD",o,u,m,p,"en_SG",l,s,i,n,q,j,r),"en_US",A.cq(h,k,g,a8,o,u,m,p,"en_US",l,s,i,n,q,j,r),"en_ZA",A.cq(h,k,u,"ZAR",o,t,m,p,"en_ZA",l,s,i,n,q,j,r),"es",A.cq(a5,k,u,a7,o,g,m,p,"es",l,s,a6,n,q,j,r),"es_419",A.cq(h,k,g,"MXN",o,u,m,p,"es_419",l,s,i,n,q,j,r),"es_ES",A.cq(a5,k,u,a7,o,g,m,p,"es_ES",l,s,a6,n,q,j,r),"es_MX",A.cq(h,k,g,"MXN",o,u,m,p,"es_MX",l,s,i,n,q,j,r),"es_US",A.cq(h,k,g,a8,o,u,m,p,"es_US",l,s,i,n,q,j,r),"et",A.cq(a5,k,u,a7,b4,t,m,b3,"et",l,s,i,n,q,j,r),"eu",A.cq(a5,k,u,a7,o,g,m,b3,"eu",l,s,"%\xa0#,##0",n,q,j,r),"fa",A.cq("\u200e\xa4#,##0.00",k,"\u066b","IRR","\xd7\u06f1\u06f0^","\u066c",m,"\u200e\u2212","fa","\u0646\u0627\u0639\u062f\u062f","\u066a",i,"\u0609",f,j,"\u06f0"),"fi",A.cq(a5,k,u,a7,o,t,m,b3,"fi","ep\xe4luku",s,a6,n,q,j,r),"fil",A.cq(h,k,g,"PHP",o,u,m,p,"fil",l,s,i,n,q,j,r),"fr",A.cq(a5,k,u,a7,o,"\u202f",m,p,"fr",l,s,a6,n,q,j,r),"fr_CA",A.cq(a5,k,u,"CAD",o,t,m,p,"fr_CA",l,s,a6,n,q,j,r),"fr_CH",A.cq(a5,k,u,b1,o,"\u202f",m,p,"fr_CH",l,s,i,n,q,j,r),"fur",A.cq(a9,k,u,a7,o,g,m,p,"fur",l,s,i,n,q,j,r),"ga",A.cq(h,k,g,a7,o,u,m,p,"ga","Nuimh",s,i,n,q,j,r),"gl",A.cq(a5,k,u,a7,o,g,m,p,"gl",l,s,a6,n,q,j,r),"gsw",A.cq(a5,k,g,b1,o,"'",m,b3,"gsw",l,s,a6,n,q,j,r),"gu",A.cq(b2,a1,g,a4,o,u,m,p,"gu",l,s,a2,n,q,b5,r),"haw",A.cq(h,k,g,a8,o,u,m,p,"haw",l,s,i,n,q,j,r),"he",A.cq(b6,k,g,"ILS",o,u,m,e,"he",l,s,i,n,f,j,r),"hi",A.cq(b2,a1,g,a4,o,u,m,p,"hi",l,s,a2,n,q,b5,r),"hr",A.cq(a5,k,u,a7,o,g,m,b3,"hr",l,s,a6,n,q,j,r),"hu",A.cq(a5,k,u,"HUF",o,t,m,p,"hu",l,s,i,n,q,j,r),"hy",A.cq(a5,k,u,"AMD",o,t,m,p,"hy","\u0548\u0579\u0539",s,i,n,q,j,r),"id",A.cq(h,k,u,"IDR",o,g,m,p,"id",l,s,i,n,q,j,r),"in",A.cq(h,k,u,"IDR",o,g,m,p,"in",l,s,i,n,q,j,r),"is",A.cq(a5,k,u,"ISK",o,g,m,p,"is",l,s,i,n,q,j,r),"it",A.cq(a5,k,u,a7,o,g,m,p,"it",l,s,i,n,q,j,r),"it_CH",A.cq(b0,k,g,b1,o,"'",m,p,"it_CH",l,s,i,n,q,j,r),"iw",A.cq(b6,k,g,"ILS",o,u,m,e,"iw",l,s,i,n,f,j,r),"ja",A.cq(h,k,g,"JPY",o,u,m,p,"ja",l,s,i,n,q,j,r),"ka",A.cq(a5,k,u,"GEL",o,t,m,p,"ka","\u10d0\u10e0\xa0\u10d0\u10e0\u10d8\u10e1\xa0\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8",s,i,n,q,j,r),"kk",A.cq(a5,k,u,"KZT",o,t,m,p,"kk","\u0441\u0430\u043d\xa0\u0435\u043c\u0435\u0441",s,i,n,q,j,r),"km",A.cq("#,##0.00\xa4",k,g,"KHR",o,u,m,p,"km",l,s,i,n,q,j,r),"kn",A.cq(h,k,g,a4,o,u,m,p,"kn",l,s,i,n,q,j,r),"ko",A.cq(h,k,g,"KRW",o,u,m,p,"ko",l,s,i,n,q,j,r),"ky",A.cq(a5,k,u,"KGS",o,t,m,p,"ky","\u0441\u0430\u043d\xa0\u044d\u043c\u0435\u0441",s,i,n,q,j,r),"ln",A.cq(a5,k,u,"CDF",o,g,m,p,"ln",l,s,i,n,q,j,r),"lo",A.cq("\xa4#,##0.00;\xa4-#,##0.00",k,u,"LAK",o,g,m,p,"lo","\u0e9a\u0ecd\u0ec8\u200b\u0ec1\u0ea1\u0ec8\u0e99\u200b\u0ec2\u0e95\u200b\u0ec0\u0ea5\u0e81",s,i,n,q,"#",r),"lt",A.cq(a5,k,u,a7,b4,t,m,b3,"lt",l,s,a6,n,q,j,r),"lv",A.cq(a5,k,u,a7,o,t,m,p,"lv","NS",s,i,n,q,j,r),"mg",A.cq(h,k,g,"MGA",o,u,m,p,"mg",l,s,i,n,q,j,r),"mk",A.cq(a5,k,u,"MKD",o,g,m,p,"mk",l,s,a6,n,q,j,r),"ml",A.cq(h,a1,g,a4,o,u,m,p,"ml",l,s,i,n,q,j,r),"mn",A.cq(a9,k,g,"MNT",o,u,m,p,"mn",l,s,i,n,q,j,r),"mr",A.cq(h,a1,g,a4,o,u,m,p,"mr",l,s,i,n,q,b5,"\u0966"),"ms",A.cq(h,k,g,"MYR",o,u,m,p,"ms",l,s,i,n,q,j,r),"mt",A.cq(h,k,g,a7,o,u,m,p,"mt",l,s,i,n,q,j,r),"my",A.cq(a5,k,g,"MMK",o,u,m,p,"my","\u1002\u100f\u1014\u103a\u1038\u1019\u101f\u102f\u1010\u103a\u101e\u1031\u102c",s,i,n,q,j,"\u1040"),"nb",A.cq(b7,k,u,"NOK",o,t,m,b3,"nb",l,s,a6,n,q,j,r),"ne",A.cq(a3,a1,g,"NPR",o,u,m,p,"ne",l,s,a2,n,q,j,"\u0966"),"nl",A.cq("\xa4\xa0#,##0.00;\xa4\xa0-#,##0.00",k,u,a7,o,g,m,p,"nl",l,s,i,n,q,j,r),"no",A.cq(b7,k,u,"NOK",o,t,m,b3,"no",l,s,a6,n,q,j,r),"no_NO",A.cq(b7,k,u,"NOK",o,t,m,b3,"no_NO",l,s,a6,n,q,j,r),"nyn",A.cq(h,k,g,"UGX",o,u,m,p,"nyn",l,s,i,n,q,j,r),"or",A.cq(h,a1,g,a4,o,u,m,p,"or",l,s,i,n,q,j,r),"pa",A.cq(b2,a1,g,a4,o,u,m,p,"pa",l,s,a2,n,q,b5,r),"pl",A.cq(a5,k,u,"PLN",o,t,m,p,"pl",l,s,i,n,q,j,r),"ps",A.cq("\xa4#,##0.00;(\xa4#,##0.00)",k,"\u066b","AFN","\xd7\u06f1\u06f0^","\u066c",m,"\u200e-\u200e","ps",l,"\u066a",i,"\u0609","\u200e+\u200e",j,"\u06f0"),"pt",A.cq(a9,k,u,"BRL",o,g,m,p,"pt",l,s,i,n,q,j,r),"pt_BR",A.cq(a9,k,u,"BRL",o,g,m,p,"pt_BR",l,s,i,n,q,j,r),"pt_PT",A.cq(a5,k,u,a7,o,t,m,p,"pt_PT",l,s,i,n,q,j,r),"ro",A.cq(a5,k,u,"RON",o,g,m,p,"ro",l,s,a6,n,q,j,r),"ru",A.cq(a5,k,u,"RUB",o,t,m,p,"ru","\u043d\u0435\xa0\u0447\u0438\u0441\u043b\u043e",s,a6,n,q,j,r),"si",A.cq(h,k,g,"LKR",o,u,m,p,"si",l,s,i,n,q,"#",r),"sk",A.cq(a5,k,u,a7,"e",t,m,p,"sk",l,s,a6,n,q,j,r),"sl",A.cq(a5,k,u,a7,"e",g,m,b3,"sl",l,s,a6,n,q,j,r),"sq",A.cq(a5,k,u,"ALL",o,t,m,p,"sq",l,s,i,n,q,j,r),"sr",A.cq(a5,k,u,"RSD",o,g,m,p,"sr",l,s,i,n,q,j,r),"sr_Latn",A.cq(a5,k,u,"RSD",o,g,m,p,"sr_Latn",l,s,i,n,q,j,r),"sv",A.cq(a5,k,u,"SEK",b4,t,m,b3,"sv",l,s,a6,n,q,j,r),"sw",A.cq(a9,k,g,"TZS",o,u,m,p,"sw",l,s,i,n,q,j,r),"ta",A.cq(b2,a1,g,a4,o,u,m,p,"ta",l,s,a2,n,q,j,r),"te",A.cq(b2,a1,g,a4,o,u,m,p,"te",l,s,i,n,q,j,r),"th",A.cq(h,k,g,"THB",o,u,m,p,"th",l,s,i,n,q,j,r),"tl",A.cq(h,k,g,"PHP",o,u,m,p,"tl",l,s,i,n,q,j,r),"tr",A.cq(h,k,u,"TRY",o,g,m,p,"tr",l,s,"%#,##0",n,q,j,r),"uk",A.cq(a5,k,u,"UAH","\u0415",t,m,p,"uk",l,s,i,n,q,j,r),"ur",A.cq(h,k,g,"PKR",o,u,m,e,"ur",l,s,i,n,f,j,r),"uz",A.cq(a5,k,u,"UZS",o,t,m,p,"uz","son\xa0emas",s,i,n,q,j,r),"vi",A.cq(a5,k,u,"VND",o,g,m,p,"vi",l,s,i,n,q,j,r),"zh",A.cq(h,k,g,"CNY",o,u,m,p,"zh",l,s,i,n,q,j,r),"zh_CN",A.cq(h,k,g,"CNY",o,u,m,p,"zh_CN",l,s,i,n,q,j,r),"zh_HK",A.cq(h,k,g,"HKD",o,u,m,p,"zh_HK","\u975e\u6578\u503c",s,i,n,q,j,r),"zh_TW",A.cq(h,k,g,"TWD",o,u,m,p,"zh_TW","\u975e\u6578\u503c",s,i,n,q,j,r),"zu",A.cq(h,k,g,"ZAR",o,u,m,p,"zu",l,s,i,n,q,j,r)],x.N,C.K("XF"))})
w($,"f28","ejV",()=>C.a5(["ADP",0,"AFN",0,"ALL",0,"AMD",2,"BHD",3,"BIF",0,"BYN",2,"BYR",0,"CAD",2,"CHF",2,"CLF",4,"CLP",0,"COP",0,"CRC",2,"CZK",2,"DEFAULT",2,"DJF",0,"DKK",2,"ESP",0,"GNF",0,"GYD",2,"HUF",0,"IDR",0,"IQD",0,"IRR",0,"ISK",0,"ITL",0,"JOD",3,"JPY",0,"KMF",0,"KPW",0,"KRW",0,"KWD",3,"LAK",0,"LBP",0,"LUF",0,"LYD",3,"MGA",0,"MGF",0,"MMK",0,"MNT",2,"MRO",0,"MUR",2,"NOK",2,"OMR",3,"PKR",0,"PYG",0,"RSD",0,"RWF",0,"SEK",2,"SLE",2,"SLL",0,"SOS",0,"STD",0,"SYP",0,"TMM",0,"TND",3,"TRL",0,"TWD",2,"TZS",2,"UGX",0,"UYI",0,"UYW",4,"UZS",2,"VEF",2,"VND",0,"VUV",0,"XAD",2,"XAF",0,"XAU",2,"XOF",0,"XPF",0,"YER",0,"ZMK",0,"ZWD",0],x.N,x.S))
w($,"f1U","dYd",()=>48)
w($,"f2I","ek6",()=>{var u=x.N
return C.a5(["AFN","Af.","TOP","T$","MGA","Ar","THB","\u0e3f","PAB","B/.","ETB","Birr","VEF","Bs","BOB","Bs","GHS","GH\u20b5","CRC","\u20a1","NIO","C$","GMD","GMD","MKD","din","BHD","din","DZD","din","IQD","din","JOD","din","KWD","din","LYD","din","RSD","din","TND","din","AED","dh","MAD","dh","STD","Db","BSD","$","FJD","$","GYD","$","KYD","$","LRD","$","SBD","$","SRD","$","AUD","$","BBD","$","BMD","$","BND","$","BZD","$","CAD","$","HKD","$","JMD","$","NAD","$","NZD","$","SGD","$","TTD","$","TWD","NT$","USD","$","XCD","$","VND","\u20ab","AMD","Dram","CVE","$","EUR","\u20ac","AWG","Afl.","HUF","Ft","BIF","FBu","CDF","FrCD","CHF","CHF","DJF","Fdj","GNF","FG","RWF","RF","XOF","CFA","XPF","FCFP","KMF","CF","XAF","FCFA","HTG","HTG","PYG","Gs","UAH","\u20b4","PGK","PGK","LAK","\u20ad","CZK","K\u010d","SEK","kr","ISK","kr","DKK","kr","NOK","kr","HRK","kn","MWK","MWK","ZMK","ZWK","AOA","Kz","MMK","K","GEL","GEL","LVL","Ls","ALL","Lek","HNL","L","SLL","SLL","MDL","MDL","RON","RON","BGN","lev","SZL","SZL","TRY","\u20ba","LTL","Lt","LSL","LSL","AZN","man.","BAM","KM","MZN","MTn","NGN","\u20a6","ERN","Nfk","BTN","Nu.","MRO","MRO","MOP","MOP","CUP","$","CUC","$","ARS","$","CLF","UF","CLP","$","COP","$","DOP","$","MXN","$","PHP","\u20b1","UYU","$","FKP","\xa3","GIP","\xa3","SHP","\xa3","EGP","E\xa3","LBP","L\xa3","SDG","SDG","SSP","SSP","GBP","\xa3","SYP","\xa3","BWP","P","GTQ","Q","ZAR","R","BRL","R$","OMR","Rial","QAR","Riyal","YER","Rial","IRR","Rial","KHR","Riel","MYR","RM","SAR","Riyal","BYR","BYR","RUB","\u20bd","MUR","Rs","SCR","SCR","LKR","Rs","NPR","Rs","INR","\u20b9","PKR","Rs","IDR","Rp","ILS","\u20aa","KES","Ksh","SOS","SOS","TZS","TSh","UGX","UGX","PEN","S/","KGS","KGS","UZS","so\u02bcm","TJS","Som","BDT","\u09f3","WST","WST","KZT","\u20b8","MNT","\u20ae","VUV","VUV","KPW","\u20a9","KRW","\u20a9","JPY","\xa5","CNY","\xa5","PLN","z\u0142","MVR","Rf","NLG","NAf","ZMW","ZK","ANG","\u0192","TMT","TMT"],u,u)})
w($,"eX5","dNX",()=>C.a3y(2,52))
w($,"eX4","egm",()=>D.l.fA(C.a3t($.dNX())/C.a3t(10)))
w($,"f0k","dXV",()=>C.a3t(10))
w($,"f0l","eiV",()=>C.a3t(10))
w($,"f2B","dYk",()=>C.a5(["en_ISO",A.mj(),"af",A.k8(),"am",A.Uc(),"ar",A.dW8(),"ar_DZ",A.dW8(),"ar_EG",A.dW8(),"as",A.Uc(),"az",A.k8(),"be",A.ePB(),"bg",A.k8(),"bm",A.rn(),"bn",A.Uc(),"br",A.ePC(),"bs",A.dLz(),"ca",A.dLA(),"chr",A.k8(),"cs",A.edi(),"cy",A.ePD(),"da",A.ePE(),"de",A.mj(),"de_AT",A.mj(),"de_CH",A.mj(),"el",A.k8(),"en",A.mj(),"en_AU",A.mj(),"en_CA",A.mj(),"en_GB",A.mj(),"en_IE",A.mj(),"en_IN",A.mj(),"en_MY",A.mj(),"en_NZ",A.mj(),"en_SG",A.mj(),"en_US",A.mj(),"en_ZA",A.mj(),"es",A.b_f(),"es_419",A.b_f(),"es_ES",A.b_f(),"es_MX",A.b_f(),"es_US",A.b_f(),"et",A.mj(),"eu",A.k8(),"fa",A.Uc(),"fi",A.mj(),"fil",A.edh(),"fr",A.dW9(),"fr_CA",A.dW9(),"fr_CH",A.dW9(),"fur",A.k8(),"ga",A.ePG(),"gl",A.mj(),"gsw",A.k8(),"gu",A.Uc(),"haw",A.k8(),"he",A.edj(),"hi",A.Uc(),"hr",A.dLz(),"hu",A.k8(),"hy",A.ePF(),"id",A.rn(),"in",A.rn(),"is",A.ePH(),"it",A.dLA(),"it_CH",A.dLA(),"iw",A.edj(),"ja",A.rn(),"ka",A.k8(),"kk",A.k8(),"km",A.rn(),"kn",A.Uc(),"ko",A.rn(),"ky",A.k8(),"ln",A.dW7(),"lo",A.rn(),"lt",A.ePI(),"lv",A.ePJ(),"mg",A.dW7(),"mk",A.ePK(),"ml",A.k8(),"mn",A.k8(),"mr",A.k8(),"ms",A.rn(),"mt",A.ePM(),"my",A.rn(),"nb",A.k8(),"ne",A.k8(),"nl",A.mj(),"no",A.k8(),"no_NO",A.k8(),"nyn",A.k8(),"or",A.k8(),"pa",A.dW7(),"pl",A.ePN(),"ps",A.k8(),"pt",A.edk(),"pt_BR",A.edk(),"pt_PT",A.dLA(),"ro",A.ePL(),"ru",A.edl(),"si",A.ePO(),"sk",A.edi(),"sl",A.ePP(),"sq",A.k8(),"sr",A.dLz(),"sr_Latn",A.dLz(),"sv",A.mj(),"sw",A.mj(),"ta",A.k8(),"te",A.k8(),"th",A.rn(),"tl",A.edh(),"tr",A.k8(),"uk",A.edl(),"ur",A.mj(),"uz",A.k8(),"vi",A.rn(),"zh",A.rn(),"zh_CN",A.rn(),"zh_HK",A.rn(),"zh_TW",A.rn(),"zu",A.Uc(),"default",A.rn()],x.N,C.K("y5()")))
w($,"f2h","ejZ",()=>C.a5(["date-time",new A.dHG(),"date",A.eMt(),"time",A.eMu(),"email",A.eLK(),"ipv4",new A.dHH(),"ipv6",new A.dHI()],x.N,C.K("C(c)")))
w($,"f2a","b0_",()=>D.kl.gKe())
w($,"f2b","ejX",()=>D.kl.gaSd(D.kl))})()};
(a=>{a["zxTbHBA7MBIJuFLRs5MoNOhVhPg="]=a.current})($__dart_deferred_initializers__);