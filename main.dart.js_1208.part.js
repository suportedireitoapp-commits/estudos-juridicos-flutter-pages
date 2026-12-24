((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,A_,A0,Aa,Ab,A={
exE(d,e){var w,v,u=$.vj(),t=d.length,s=4-t%4
if(s===4)s=0
for(w=0,v=0;v<t;++v){w=w*10+d.charCodeAt(v)-48;++s
if(s===4){u=u.aV(0,$.dWb()).ag(0,A.a0b(w))
w=0
s=0}}if(e)return u.mW(0)
return u},
e4H(d){if(48<=d&&d<=57)return d-48
return(d|32)-97+10},
exF(d,e,f){var w,v,u,t,s,r,q,p=d.length,o=p-e,n=D.l.fD(o/4),m=new Uint16Array(n),l=n-1,k=o-l*4
for(w=e,v=0,u=0;u<k;++u,w=t){t=w+1
s=A.e4H(d.charCodeAt(w))
if(s>=16)return null
v=v*16+s}r=l-1
m[l]=v
for(;w<p;r=q){for(v=0,u=0;u<4;++u,w=t){t=w+1
s=A.e4H(d.charCodeAt(w))
if(s>=16)return null
v=v*16+s}q=r-1
m[r]=v}if(n===1&&m[0]===0)return $.vj()
p=A.tk(n,m)
return new A.mI(p===0?!1:f,m,p)},
exH(d,e){var w,v,u,t,s
if(d==="")return null
w=$.eg4().bp(d)
if(w==null)return null
v=w.b
u=v[1]==="-"
t=v[4]
s=v[3]
if(t!=null)return A.exE(t,u)
if(s!=null)return A.exF(s,2,u)
return null},
tk(d,e){for(;;){if(!(d>0&&e[d-1]===0))break;--d}return d},
dR7(d,e,f,g){var w,v=new Uint16Array(g),u=f-e
for(w=0;w<u;++w)v[w]=d[e+w]
return v},
e4G(d){var w
if(d===0)return $.vj()
if(d===1)return $.Ua()
if(d===2)return $.eg5()
if(Math.abs(d)<4294967296)return A.a0b(D.m.a8(d))
w=A.exB(d)
return w},
a0b(d){var w,v,u,t,s=d<0
if(s){if(d===-9223372036854776e3){w=new Uint16Array(4)
w[3]=32768
v=A.tk(4,w)
return new A.mI(v!==0,w,v)}d=-d}if(d<65536){w=new Uint16Array(1)
w[0]=d
v=A.tk(1,w)
return new A.mI(v===0?!1:s,w,v)}if(d<=4294967295){w=new Uint16Array(2)
w[0]=d&65535
w[1]=D.m.hZ(d,16)
v=A.tk(2,w)
return new A.mI(v===0?!1:s,w,v)}v=D.m.ah(D.m.gDs(d)-1,16)+1
w=new Uint16Array(v)
for(u=0;d!==0;u=t){t=u+1
w[u]=d&65535
d=D.m.ah(d,65536)}v=A.tk(v,w)
return new A.mI(v===0?!1:s,w,v)},
exB(d){var w,v,u,t,s,r,q,p
if(isNaN(d)||d==1/0||d==-1/0)throw C.y(C.d2("Value must be finite: "+d,null))
d=Math.floor(d)
if(d===0)return $.vj()
w=$.eg3()
for(v=w.$flags|0,u=0;u<8;++u){v&2&&C.bM(w)
w[u]=0}v=J.o7(D.bm.gd5(w))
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
q=new A.mI(!1,r,4)
if(s<0)p=q.XU(0,-s)
else p=s>0?q.oO(0,s):q
return p},
dR8(d,e,f,g){var w,v,u
if(e===0)return 0
if(f===0&&g===d)return e
for(w=e-1,v=g.$flags|0;w>=0;--w){u=d[w]
v&2&&C.bM(g)
g[w+f]=u}for(w=f-1;w>=0;--w){v&2&&C.bM(g)
g[w]=0}return e+f},
e4N(d,e,f,g){var w,v,u,t,s,r=D.m.ah(f,16),q=D.m.a4(f,16),p=16-q,o=D.m.oO(1,p)-1
for(w=e-1,v=g.$flags|0,u=0;w>=0;--w){t=d[w]
s=D.m.a3D(t,p)
v&2&&C.bM(g)
g[w+r+1]=(s|u)>>>0
u=D.m.oO(t&o,q)}v&2&&C.bM(g)
g[r]=u},
e4I(d,e,f,g){var w,v,u,t,s=D.m.ah(f,16)
if(D.m.a4(f,16)===0)return A.dR8(d,e,s,g)
w=e+s+1
A.e4N(d,e,f,g)
for(v=g.$flags|0,u=s;--u,u>=0;){v&2&&C.bM(g)
g[u]=0}t=w-1
return g[t]===0?t:w},
exG(d,e,f,g){var w,v,u,t,s=D.m.ah(f,16),r=D.m.a4(f,16),q=16-r,p=D.m.oO(1,r)-1,o=D.m.a3D(d[s],r),n=e-s-1
for(w=g.$flags|0,v=0;v<n;++v){u=d[v+s+1]
t=D.m.oO(u&p,q)
w&2&&C.bM(g)
g[v]=(t|o)>>>0
o=D.m.a3D(u,r)}w&2&&C.bM(g)
g[n]=o},
bVO(d,e,f,g){var w,v=e-g
if(v===0)for(w=e-1;w>=0;--w){v=d[w]-f[w]
if(v!==0)return v}return v},
exC(d,e,f,g,h){var w,v,u
for(w=h.$flags|0,v=0,u=0;u<g;++u){v+=d[u]+f[u]
w&2&&C.bM(h)
h[u]=v&65535
v=v>>>16}for(u=g;u<e;++u){v+=d[u]
w&2&&C.bM(h)
h[u]=v&65535
v=v>>>16}w&2&&C.bM(h)
h[e]=v},
aGN(d,e,f,g,h){var w,v,u
for(w=h.$flags|0,v=0,u=0;u<g;++u){v+=d[u]-f[u]
w&2&&C.bM(h)
h[u]=v&65535
v=0-(D.m.hZ(v,16)&1)}for(u=g;u<e;++u){v+=d[u]
w&2&&C.bM(h)
h[u]=v&65535
v=0-(D.m.hZ(v,16)&1)}},
e4O(d,e,f,g,h,i){var w,v,u,t,s,r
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
exD(d,e,f){var w,v=e[f]
if(v===d)return 65535
w=D.m.k5((v<<16|e[f-1])>>>0,d)
if(w>65535)return 65535
return w},
enw(d,e){var w,v,u=C.H(x.N,e)
for(w=0;w<6;++w){v=d[w]
u.m(0,v.b,v)}return u},
eNL(d){var w=D.b.q(d),v=C.b9(w,null)
if(v==null)v=C.uC(w)
if(v!=null)return v
throw C.y(C.eE(d,null,null))},
mI:function mI(d,e,f){this.a=d
this.b=e
this.c=f},
bVP:function bVP(){},
bVQ:function bVQ(){},
bVR:function bVR(d,e){this.a=d
this.b=e},
bVS:function bVS(d){this.a=d},
enG(d,e){var w=C.oP()
return d.apY(null).a7o(new A.bcH(e,w))},
bcH:function bcH(d,e){this.a=d
this.b=e},
bjK:function bjK(){},
bjJ:function bjJ(){},
e9v(d,e){var w=A.dTO(e)
if(w.length!==0)d.push(new A.FA(w))},
eS8(d,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=D.b.Z(a0,a1,a2),e=$.ark()
if(!e.b.test(f))return g
e=$.dWD().iu(0,f)
w=C.G(e,C.N(e).i("K.E"))
for(v=0;v<w.length;v+=2){u=w[v]
e=u.gcO(u)
t=new A.UR(e,e).q2(f).a
if(t==null)continue
s=D.b.Z(f,u.gcO(u),t)
e=$.egR()
r=C.h6(s,e,"",0)
e=$.dWD()
if(e.b.test(r))continue
e=D.b.q(r)
q=$.dMZ()
e=C.h6(e,q,"",0)
p=$.dN4()
o=D.b.q(C.h6(e,p,"",0))
e=$.dNb().b
n=e.test(o)?"":o
m=$.arg()
l=D.b.q(C.a7(n,m,""))
if(l.length===0)continue
n=D.b.q(D.b.Z(f,0,u.gdC(u)))
q=C.h6(n,q,"",0)
o=D.b.q(C.h6(q,p,"",0))
if(e.test(o))o=""
if(o.length!==0)d.push(new A.FA(o))
d.push(new A.J6(l,!0))
e=$.ark()
if(t<0||t>f.length)C.aF(C.fz(t,0,f.length,g,g))
e=e.a_V(f,t).b
return a1+(e.index+e[0].length)}for(k=0,j=0;e=j+1,e<w.length;k=i){e=w[e]
i=e.gcO(e)
if(new A.UR(i,i).q2(f).a==null)break
j+=2}h=C.fn($.ehl().Dk(0,f,k))
if(h==null)return g
e=h.b.index
t=new A.UR(e,e).q2(f).a
if(t==null)return g
q=A.dTO(D.b.Z(f,e,t))
p=$.arg()
l=D.b.q(C.a7(q,p,""))
if(l.length===0)return g
A.e9v(d,D.b.Z(f,0,e))
d.push(new A.J6(l,!0))
return a1+$.ark().wA(0,f,t).gcO(0)},
dTO(d){var w=D.b.q(D.b.cI(D.b.cI(D.b.q(d),$.dMZ(),""),$.dN4(),"")),v=$.dNb()
return v.b.test(w)?"":w},
a54:function a54(d){this.a=d},
UR:function UR(d,e){this.a=d
this.b=e
this.c=!1},
b9Q:function b9Q(){},
b9P:function b9P(d,e,f){this.a=d
this.b=e
this.c=f},
eOX(d){var w,v,u
try{v=A.e5W(d,null).aQC(0)
return v}catch(u){if(x.lW.b(C.a2(u))){v=C.a7(d,"\u201c",'"')
v=C.a7(v,"\u201d",'"')
v=C.a7(v,"\u2018","'")
w=C.a7(v,"\u2019","'")
if(J.A(w,d))throw u
return A.e5W(w,null).aQC(0)}else throw u}},
e5W(d,e){return new A.cx8(d,e,d.length)},
eEq(d){return D.b.ab(d,"0")>=0&&D.b.ab(d,"9")<=0},
dtR:function dtR(){},
cx8:function cx8(d,e,f){var _=this
_.a=d
_.b=e
_.e=0
_.f=f
_.w=_.r=!1},
cxa:function cxa(d,e){this.a=d
this.b=e},
cx9:function cx9(d,e,f){this.a=d
this.b=e
this.c=f},
cxb:function cxb(d,e,f){this.a=d
this.b=e
this.c=f},
boP:function boP(d){this.a=d},
b9R:function b9R(d){this.a=d
this.d=$},
eGm(d){var w=C.a(["---BEGIN A2UI JSON SCHEMA---"],x.s)
D.c.v(w,d)
w.push("---END A2UI JSON SCHEMA---")
return D.c.a3(w,"\n\n")},
eDi(d){var w,v,u,t,s,r,q="createSurface",p=d.aE()
if(d instanceof A.pk&&!d.e){w=p.h(0,q)
if(x.f.b(w)){v=x.N
u=x.X
t=C.ca(p,v,u)
s=C.H(v,u)
for(v=J.cZ(w,v,u),v=v.gbV(v),v=v.gS(v);v.t();){u=v.gC(v)
r=u.a
if(r!=="sendDataModel")s.m(0,r,u.b)}t.m(0,q,s)
return t}}return p},
dx5(d){var w,v,u,t=C.au(x.N)
if(x.f.b(d))for(w=J.dl(d),w=w.gS(w);w.t();){v=w.gC(w)
u=J.A(v.a,"$ref")&&typeof v.b=="string"
v=v.b
if(u){v.toString
t.E(0,C.be(v))}else t.v(0,A.dx5(v))}else if(x.j.b(d))for(w=J.aj(d);w.t();)t.v(0,A.dx5(w.gC(w)))
return t},
eG0(d,e){var w,v,u,t,s,r=x.N,q=C.au(r),p=C.w0(null,r)
p.v(0,e)
for(w=J.P(d);!p.gae(0);){v=p.un()
if(w.V(d,v)&&q.E(0,v))for(u=A.dx5(w.h(d,v)),t=C.N(u),s=new C.q_(u,u.r,t.i("q_<1>")),s.c=u.e,t=t.c;s.t();){u=s.d
if(u==null)u=t.a(u)
if(D.b.O(u,"#/$defs/"))p.iK(0,D.b.aC(u,8))}}r=C.H(r,x.X)
for(w=w.gbV(d),w=w.gS(w);w.t();){u=w.gC(w)
t=u.a
if(q.k(0,t))r.m(0,t,u.b)}return r},
eFQ(d,e){var w,v,u,t,s,r,q,p="#/$defs/",o=J.w(d,"$defs")
if(!x.f.b(o))return d
w=x.N
v=C.au(w)
for(u=e.length,t=0;t<e.length;e.length===u||(0,C.I)(e),++t)for(s=A.dx5(e[t]),r=C.N(s),q=new C.q_(s,s.r,r.i("q_<1>")),q.c=s.e,r=r.c;q.t();){s=q.d
if(s==null)s=r.a(s)
if(C.dp(s,"common_types.json#/$defs/",0)||D.b.O(s,p))v.E(0,D.c.gal(s.split(p)))}u=x.X
s=C.ca(d,w,u)
s.m(0,"$defs",A.eG0(J.cZ(o,w,u),v))
return s},
b9S:function b9S(d,e,f){this.a=d
this.b=e
this.c=f},
bcW:function bcW(){},
bsC:function bsC(){},
bsE:function bsE(d,e,f){this.a=d
this.b=e
this.c=f},
bsD:function bsD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bHi:function bHi(){},
Ed:function Ed(){},
PM:function PM(){},
FA:function FA(d){this.a=d},
J6:function J6(d,e){this.a=d
this.b=e},
a4_:function a4_(d){this.a=d},
Hs:function Hs(d){this.a=d},
b67:function b67(){},
b05:function b05(d,e){this.a=d
this.c=e},
b06:function b06(){},
b07:function b07(d){this.a=d},
b08:function b08(d,e){this.a=d
this.b=e},
b0e:function b0e(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=null
_.r=$},
e9I(d){var w,v,u,t=d.gtF(),s=A.eGi(t,t),r=C.a([d.arq()],x.s),q=C.au(x.N)
if(s){r.push(d.arr())
q.E(0,d.ars())}else for(w=t.length,v=0;v<w;++v){u=t[v]
r.push(d.WI(u))
q.E(0,d.WJ(u))}q.H(0,"")
if(q.a!==0)r.push("### Examples:\n\n"+q.a3(0,"\n\n"))
return new C.R(r,new A.dCU(),x.cF).a3(0,"\n\n")},
eGi(d,e){var w,v=d.length
if(v!==e.length)return!1
for(w=0;w<v;++w)if(d[w]!==e[w])return!1
return!0},
bw9:function bw9(){},
dCU:function dCU(){},
ePf(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=A.eC3(d),k=x.s,j=C.a([],k)
for(w=new C.bw(l,C.N(l).i("bw<1,2>")).gS(0);w.t();){v=w.d
u=v.a
t=v.b
s=u
r=e.c0F(s)
if(r==null)continue
q=A.eBA(t,r,!1,s)
if(q.length!==0)return q
v=s.c
p=C.n(r.a)
o=C.a([],k)
for(n=J.aj(t);n.t();)o.push(n.gC(n).a.a)
j.push(v+": renderer "+p+", agent "+C.n(o))}if(j.length===0){k=l.gbW(0).dL(0,new A.dKR(),x.N).a3(0," or ")
w=l.a===1?"version":"versions"
throw C.y(A.cG("Renderer capabilities declare nothing for "+k+", the "+w+" of the registered catalogs.",m,"VALIDATION_FAILED",B.aF,m,m,m))}throw C.y(A.kF("The renderer supports none of the catalogs registered with this agent. "+D.c.a3(j,"; ")+".",m,m,"CATALOG_ERROR",m,m))},
eC3(d){var w,v,u,t,s,r,q,p,o=new A.dwC(),n=new A.dwB(),m=C.a([],x.mu),l=new C.aa(d,o,C.a_(d).i("aa<1,k_>")).dd(0)
l=C.G(l,C.N(l).c)
D.c.ew(l)
w=l.length
v=0
for(;v<l.length;l.length===w||(0,C.I)(l),++v){u=l[v]
if(!D.c.aP(m,new A.dwA(n,u)))m.push(u)}l=C.H(x.e,x.ew)
for(w=x.av,t=new C.ei(m,w),t=new C.b0(t,t.gD(0),w.i("b0<at.E>")),s=x.fO,w=w.i("at.E");t.t();){r=t.d
if(r==null)r=w.a(r)
q=C.a([],s)
for(v=0;v<1;++v){p=d[v]
if(n.$2(o.$1(p),r))q.push(p)}l.m(0,r,q)}return l},
eBA(d,e,f,g){var w,v,u,t,s,r,q,p
for(w=e.b,v=x.G,u=0;!1;++u){t=w[u]
s=A.pf(t.gBN())
s.toString
v.a(s)
A.eSg(s,t.a,t.f)}w=x.a4
v=C.H(x.N,w)
for(s=J.aj(d);s.t();){r=s.gC(s)
v.m(0,r.a.a,r)}s=C.a([],x.Q)
w=C.au(w)
for(r=e.a,q=r.length,u=0;u<r.length;r.length===q||(0,C.I)(r),++u){p=v.h(0,r[u])
if(p!=null)w.E(0,p)}w=C.dd(w,w.r,w.$ti.c)
v=w.$ti.c
while(w.t()){r=w.d
s.push((r==null?v.a(r):r).gcaZ())}return s},
dKR:function dKR(){},
dwC:function dwC(){},
dwB:function dwB(){},
dwA:function dwA(d,e){this.a=d
this.b=e},
aqs(d){var w,v,u,t,s,r=null,q="CATALOG_ERROR",p=d.length
if(p===0)throw C.y(A.kF("No catalog states a protocol version.",r,r,q,r,r))
w=C.au(x.e)
for(v=0;v<d.length;d.length===p||(0,C.I)(d),++v){u=d[v]
w.E(0,u.f)}t=C.G(w,w.$ti.c)
D.c.ew(t)
s=D.c.gN(t)
if(!D.c.cH(t,new A.dEQ(s)))throw C.y(A.kF("The catalogs target different protocol versions: "+C.n(D.c.dL(t,new A.dER(),x.N).bm(0))+".",r,r,q,r,r))
return s},
eJa(d){var w,v,u,t=C.au(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v){u=d[v].a
if(!t.E(0,u))throw C.y(A.kF("Catalog '"+u+"' is bound twice, so its id cannot say which of the two it names.",u,null,"CATALOG_ERROR",null,null))}},
eDt(d,e){var w,v,u,t,s,r,q,p
for(w=e.length,v=x.j,u=x.f,t=d,s=0;s<e.length;e.length===w||(0,C.I)(e),++s){r=e[s]
if(u.b(t)&&J.eH(t,r))t=J.w(t,r)
else{if(v.b(t)){q=$.egF()
q=q.b.test(r)}else q=!1
if(q){p=C.b9(r,null)
if(p==null||p<0||p>=J.aq(t))return null
t=J.w(t,p)}else return null}}return t},
eEE(d,e,f){var w,v,u,t,s,r
if(e==="#")return!0
if(!D.b.O(e,"#/"))return!1
w=x.s
v=C.a(D.b.aC(e,2).split("/"),w)
if(D.c.aP(v,$.ehg().gc1Y()))return!1
w=C.a([],w)
for(u=v.length,t=0;t<v.length;v.length===u||(0,C.I)(v),++t){s=v[t]
r=C.a7(s,"~1","/")
w.push(C.a7(r,"~0","~"))}if(x.f.b(A.eDt(d,w)))return!0
return w.length===2&&w[0]==="$defs"&&f.k(0,w[1])},
eEr(d){var w,v=J.P(d)
if(typeof v.h(d,"$ref")=="string")return!1
w=v.h(d,"type")
if(typeof w=="string"||x.j.b(w))return!1
if(x.f.b(v.h(d,"properties")))return!1
return!D.c.aP(B.coJ,v.gjo(d))},
eEF(d,e,f,g){if(!x.f.b(g)||typeof f!="string")return!1
if(B.dLG.k(0,f))return!0
return d===e&&f==="theme"&&A.eEr(g)},
eDa(d,e,f,g){var w,v,u,t,s
if(f){for(w=J.ka(J.hp(d)),v=C.a_(w).i("ei<1>"),w=new C.ei(w,v),w=new C.b0(w,w.gD(0),v.i("b0<at.E>")),v=v.i("at.E");w.t();){u=w.d
g.push(new C.X(u==null?v.a(u):u,!1))}return}for(w=J.dl(d),w=w.bm(w),v=C.a_(w).i("ei<1>"),w=new C.ei(w,v),w=new C.b0(w,w.gD(0),v.i("b0<at.E>")),v=v.i("at.E");w.t();){t=w.d
if(t==null)t=v.a(t)
s=t.a
if(typeof s!="string"||!B.dLL.k(0,s)){t=t.b
g.push(new C.X(t,A.eEF(d,e,s,t)))}}},
eSg(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=f.ab(0,B.bT),l=m>=0?B.dLR:B.dKL,k=C.a([new C.X(d,!1)],x.oh)
for(m=x.f,w=x.j;k.length!==0;){v=k.pop()
u=v.a
t=n
s=v.b
t=s
if(w.b(u)){for(r=J.dNf(u),q=r.$ti,r=new C.b0(r,r.gD(0),q.i("b0<at.E>")),q=q.i("at.E");r.t();){p=r.d
k.push(new C.X(p==null?q.a(p):p,!1))}continue}if(!m.b(u))continue
if(!t){o=J.w(u,"$ref")
if(typeof o=="string"&&D.b.O(o,"#")&&!A.eEE(d,o,l))throw C.y(A.kF("Inline catalog '"+e+"' contains an unresolvable local $ref '"+o+"'.",e,n,"CATALOG_ERROR",n,n))}A.eDa(u,d,t,k)}},
dEQ:function dEQ(d){this.a=d},
dER:function dER(){},
e1N(d,e){var w,v=null,u=C.a([],x.fo),t=x.N,s=C.a([],x.u),r=C.fI(d,x.e_),q=C.kd(D.cM,t,t)
if(d.length===0)C.aF(A.kF("A renderer state requires at least one catalog.",v,v,"CATALOG_ERROR",v,v))
w=A.aqs(d)
s=new A.abv(r,w,e,q,!1,u,C.au(t),C.au(t),C.H(t,x.C),C.H(t,x.gd),s,new C.v2(x.b0))
u=A.eqe(r,w,B.ayX,x.mc)
s.e=u
return s},
esX(d,e){var w,v,u="@catalogId",t="catalogId",s=J.P(d),r=s.h(d,"component"),q=r==null
if(!q&&!J.A(r,e.b))return!0
if(!s.V(d,u)&&s.V(d,t)&&e.c!=null)return!0
w=s.h(d,u)
v=w==null?s.h(d,t):w
if(v==null)v=q?e.c:null
return!J.A(v,e.c)},
dS3(d){var w,v,u
try{v=d.$0()
return v}catch(u){v=C.a2(u)
if(v instanceof A.lY)throw u
else if(v instanceof A.hU){w=v
throw C.y(A.cG(w.a,w,"VALIDATION_FAILED",B.aF,null,null,null))}else throw u}},
e9o(d){var w
try{d.$0()}catch(w){}},
dB6(d){var w,v,u,t
A:{w=d instanceof A.pk
v=null
if(w){v=d.b
u=v
u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.BV){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.Lb){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.Ag){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}u=null
break A}return u},
e76(d){var w,v,u,t
A:{w=d instanceof A.BV
if(w)v=d.c
else v=null
if(w){u=v
t=u
break A}w=d instanceof A.pk
if(w)v=d.f
if(w){t=v==null?B.F7:v
break A}t=B.F7
break A}return t},
e73(d){var w,v,u,t,s=C.au(x.N)
for(w=A.e76(d),v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){t=J.w(w[u],"id")
if(typeof t=="string")s.E(0,t)}return s},
eGI(d,e,f){var w,v,u,t,s=C.a([],x.k)
for(w=C.c3(e,f,null,C.a_(e).c),v=w.$ti,w=new C.b0(w,w.gD(0),v.i("b0<at.E>")),v=v.i("at.E");w.t();){u=w.d
if(u==null)u=v.a(u)
if(A.dB6(u)!==d)continue
if(s.length!==0)t=u instanceof A.pk||u instanceof A.Ag
else t=!1
if(t)break
s.push(u)}return s},
eCy(d){var w,v,u,t,s,r,q,p,o=C.au(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v)for(u=A.e76(d[v]),t=u.length,s=0;s<u.length;u.length===t||(0,C.I)(u),++s){r=u[s]
q=J.d6(r)
if(!q.V(r,"@catalogId")&&!q.V(r,"catalogId")){p=q.h(r,"component")
if(typeof p=="string")o.E(0,p)}}return o},
eFK(d){var w,v,u,t,s,r=C.a([],x.s)
for(w=d.split("/"),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length!==0){s=C.a7(t,"~1","/")
r.push(C.a7(s,"~0","~"))}}return r},
e9l(d){return d.length===0?"/":"/"+new C.aa(d,new A.dBf(),C.a_(d).i("aa<1,c>")).a3(0,"/")},
eCp(d,e){var w,v
if(x.j.b(d)){w=$.ehc()
if(!w.b.test(e))return D.GV
v=C.b9(e,null)
if(v==null||v>=J.aq(d))return D.GV
return new C.X(!0,J.w(d,v))}if(x.G.b(d)&&J.eH(d,e))return new C.X(!0,J.w(d,e))
return D.GV},
eFf(d,e,f){var w,v,u,t,s,r=C.a([],x.s)
for(w=J.d6(d),v=J.CE(w.gbW(d),f),v=v.gS(v);v.t();){u=v.gC(v)
if(u!==e)r.push(u)}for(v=r.length,t=0;t<r.length;r.length===v||(0,C.I)(r),++t){s=r[t]
w.m(d,s,w.H(d,s))}},
a2S(d){var w,v,u,t,s
A:{w=x.f.b(d)
if(w){v=J.zF(J.iE(d),new A.dxy())
u=d}else{u=null
v=!1}if(v){w=C.H(x.N,x.z)
for(v=J.dl(u),v=v.gS(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.m(0,C.be(s),A.a2S(t.b))}break A}if(w){w=x.X
w=C.H(w,w)
for(v=J.dl(d),v=v.gS(v);v.t();){t=v.gC(v)
w.m(0,t.a,A.a2S(t.b))}break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.a2S(v.gC(v)))
break A}w=d
break A}return w},
e83(d){var w
if(x.f.b(d)){w=J.P(d)
w=typeof w.h(d,"componentId")=="string"&&typeof w.h(d,"path")=="string"}else w=!1
return w},
e98(d,e){return new C.jb(A.eGD(d,e),x.E)},
eGD(d,e){return function(){var w=d,v=e
var u=0,t=1,s=[],r,q,p,o
return function $async$e98(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:r=J.dl(w),r=r.gS(r)
case 2:if(!r.t()){u=3
break}q=r.gC(r)
p=q.a
u=typeof p=="string"?4:5
break
case 4:o=v.h(0,p)
u=o instanceof A.uF?6:7
break
case 6:u=8
return f.vK(A.e9a(q.b,o))
case 8:case 7:case 5:u=2
break
case 3:return 0
case 1:return f.c=s.at(-1),3}}}},
e97(d){return new C.jb(A.eGC(d),x.E)},
eGC(d){return function(){var w=d
var v=0,u=2,t=[],s,r,q,p
return function $async$e97(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:if(typeof w=="string"){s=w.length!==0
r=w}else{r=null
s=!1}v=s?3:4
break
case 3:v=5
return e.b=r,1
case 5:v=1
break
case 4:if(A.e83(w)||!x.j.b(w)){v=1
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
e99(d,e,f){return new C.jb(A.eGE(d,e,f),x.E)},
eGE(d,e,f){return function(){var w=d,v=e,u=f
var t=0,s=2,r=[],q,p,o,n,m
return function $async$e99(g,h,i){if(h===1){r.push(i)
t=s}for(;;)switch(t){case 0:if(A.e83(w)||!x.j.b(w)){t=1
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
return g.vK(A.e98(o,v))
case 11:case 10:case 6:t=3
break
case 4:case 1:return 0
case 2:return g.c=r.at(-1),3}}}},
e9a(d,e){var w,v,u,t,s,r,q,p=null
A:{if(e instanceof A.wq){w=typeof d=="string"&&d.length!==0?C.a([d],x.s):D.r
break A}v=e instanceof A.w1
u=p
if(v){u=e.a
w=u
w=!0===w}else w=!1
if(w){w=D.r
break A}if(v)w=!1===u
else w=!1
if(w){w=A.e97(d)
break A}t=e instanceof A.DK
s=p
r=p
if(t){q=e.a
s=e.b
r=q}if(t){w=A.e99(d,r,s)
break A}w=p}return w},
e96(d,e){return new C.jb(A.eGB(d,e),x.E)},
eGB(d,e){return function(){var w=d,v=e
var u=0,t=2,s=[],r,q,p,o,n,m,l
return function $async$e96(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:l=null
try{l=w.ri(v.c)}catch(k){if(C.a2(k) instanceof A.hU){u=1
break}else throw k}q=l.gaq4().aRi(v.b)
p=J.P(q)
if(p.gae(q)){u=1
break}o=v.e,o=new C.bw(o,C.N(o).i("bw<1,2>")).gS(0)
case 3:if(!o.t()){u=4
break}n=o.d
m=p.h(q,n.a)
u=m instanceof A.uF?5:6
break
case 5:u=7
return f.vK(A.e9a(n.b,m))
case 7:case 6:u=3
break
case 4:case 1:return 0
case 2:return f.c=s.at(-1),3}}}},
e78(d){var w,v,u
A:{w=!1
if(x.j.b(d)){w=J.jq(d,A.ecn())
break A}v=x.f.b(d)
if(v)u=J.eH(d,"@path")
else u=!1
if(u)break A
if(v)u=J.A(J.w(d,"@call"),"@index")
else u=!1
if(u){w=!0
break A}if(v){w=J.jq(J.hp(d),A.ecn())
break A}break A}return w},
eCn(d,e,f){var w,v,u,t,s,r,q,p,o=null,n=A.dNj(d.x)
if((n==null?e:n).ab(0,B.bT)<0)return
w=C.au(x.N)
v=C.a([f],x.s)
for(u=d.Q.a;v.length!==0;){t=v.pop()
if(!w.E(0,t))continue
s=u.h(0,t)
if(s==null)continue
if(A.e78(s.e))throw C.y(A.cG("Component '"+t+"' calls '@index' outside a list template.",o,"VALIDATION_FAILED",B.aF,o,o,o))
r=A.e96(d,s)
q=C.G(r,r.$ti.i("K.E"))
for(p=q.length-1;p>=0;--p)v.push(q[p])}},
abv:function abv(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bAe:function bAe(d,e,f){this.a=d
this.b=e
this.c=f},
bAf:function bAf(d,e){this.a=d
this.b=e},
bAg:function bAg(d){this.a=d},
bzT:function bzT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bzU:function bzU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bA9:function bA9(d,e){this.a=d
this.b=e},
bAa:function bAa(d,e){this.a=d
this.b=e},
bAb:function bAb(d,e){this.a=d
this.b=e},
bAc:function bAc(d,e){this.a=d
this.b=e},
bA4:function bA4(d,e){this.a=d
this.b=e},
bA5:function bA5(d,e){this.a=d
this.b=e},
bA6:function bA6(d,e){this.a=d
this.b=e},
bA7:function bA7(d,e){this.a=d
this.b=e},
bA2:function bA2(d,e,f){this.a=d
this.b=e
this.c=f},
bA3:function bA3(d,e,f){this.a=d
this.b=e
this.c=f},
bA8:function bA8(d,e){this.a=d
this.b=e},
bAd:function bAd(d,e){this.a=d
this.b=e},
bzZ:function bzZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bzY:function bzY(){},
bA_:function bA_(d,e,f){this.a=d
this.b=e
this.c=f},
bA0:function bA0(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bA1:function bA1(d,e,f){this.a=d
this.b=e
this.c=f},
bzV:function bzV(d){this.a=d},
bzW:function bzW(){},
bzS:function bzS(d){this.a=d},
bzX:function bzX(){},
aI0:function aI0(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dBf:function dBf(){},
dxy:function dxy(){},
dHL(d){var w
A:{if(d==null||!1===d||""===d){w=!1
break A}if(typeof d=="number"){w=d!==0&&!isNaN(d)
break A}w=!0
break A}return w},
eMF(d){return A.dTR(d)},
Mw(d){var w
A:{if(typeof d=="number"){w=d
break A}if(C.hB(d)){w=d?1:0
break A}if(typeof d=="string"){w=A.eFw(d)
break A}w=0/0
break A}return w},
eFw(d){var w=D.b.q(d),v=$.egZ()
if(!v.b.test(w))return 0/0
v=C.uC(w)
return v==null?0/0:v},
x0(d){if(d==null)return""
if(typeof d=="string")return d
if(typeof d=="number")return A.eFo(d)
if(x.f.b(d)||x.j.b(d))return D.U.bi(A.dT1(d),new A.dEZ())
return J.a3(d)},
eFo(d){var w,v=!1
if(isFinite(d))v=d===(d<0?Math.ceil(d):Math.floor(d))&&d>=-9223372036854776e3&&d<9223372036854776e3
if(v)return D.m.n(D.l.a8(d))
w=D.l.n(d)
return D.b.cL(w,".0")?D.b.Z(w,0,w.length-2):w},
dT1(d){var w,v,u,t
A:{w=!1
if(typeof d=="number"){if(isFinite(d))w=d===(d<0?Math.ceil(d):Math.floor(d))&&d>=-9223372036854776e3&&d<9223372036854776e3
v=d}else v=null
if(w){w=J.bI(v)
break A}if(x.f.b(d)){w=C.H(x.N,x.X)
for(u=J.dl(d),u=u.gS(u);u.t();){t=u.gC(u)
w.m(0,J.a3(t.a),A.dT1(t.b))}break A}if(x.j.b(d)){w=[]
for(u=J.aj(d);u.t();)w.push(A.dT1(u.gC(u)))
break A}w=d
break A}return w},
eSk(d,e){var w=null,v="Value does not match required pattern.",u=A.eJm(A.x0(e)),t=A.x0(d)
if(new C.t1(t).gD(0)>4096)return new A.ic(!1,v,w,w)
return u.b.test(t)?B.wu:new A.ic(!1,v,w,w)},
eSh(d,e,f){var w,v,u,t=null
A:{if(typeof d=="string"){w=d.length
break A}if(x.j.b(d)){w=J.aq(d)
break A}w=0
break A}v=A.Mw(e)
u=A.Mw(f)
if(e!=null&&!isNaN(v)&&w<v)return new A.ic(!1,"Minimum length is "+A.x0(v)+".",t,t)
if(f!=null&&!isNaN(u)&&w>u)return new A.ic(!1,"Maximum length is "+A.x0(u)+".",t,t)
return B.wu},
eSi(d,e,f){var w,v,u=null,t=A.Mw(d)
if(!isFinite(t))return new A.ic(!1,"Value must be a valid number.",u,u)
w=A.Mw(e)
v=A.Mw(f)
if(e!=null&&!isNaN(w)&&t<w)return new A.ic(!1,"Minimum value is "+A.x0(w)+".",u,u)
if(f!=null&&!isNaN(v)&&t>v)return new A.ic(!1,"Maximum value is "+A.x0(v)+".",u,u)
return B.wu},
e8g(d,e){var w=null
if(x.j.b(e)&&J.aq(e)>=2)return e
throw C.y(A.j0(d+" requires at least 2 values",w,"EXPRESSION_ERROR",w,d,w,w))},
eL6(d,e){var w,v,u,t,s,r,q,p=new A.bcX().apv(0,A.x0(d))
if(!D.c.aP(p,new A.dGr()))return new C.aa(p,A.eLk(),C.a_(p).i("aa<1,c>")).hQ(0)
w=x.N
v=A.a6o(e.a,e.b,e.x,new A.aeF(256,null,C.H(w,x.dI)),null,e.as,e.at,e.Q,e.c,e.ch,e.ay,e.d,e.e,e.z,e.CW,e.y,e.f)
u=[]
for(t=p.length,s=x.f,r=0;r<p.length;p.length===t||(0,C.I)(p),++r){q=p[r]
if(s.b(q))u.push(v.a34(v.SN(q),0))
else u.push(q)}return A.zo(new A.dGs(u),w)},
eNT(d,e){var w,v,u,t=null,s="openUrl",r="EXPRESSION_ERROR"
if(typeof d!="string"||D.b.q(d).length===0)return t
w=C.jQ(D.b.q(d))
if(w==null)throw C.y(A.j0("Invalid URL specified: "+d,t,r,t,s,t,t))
v=w.geT().toLowerCase()
if(!B.dKM.k(0,v))throw C.y(A.j0(D.b.gae(v)?"URL must be absolute: "+d:"Unsupported URL scheme: "+v+":",t,r,t,s,t,t))
u=A.j0("openUrl has no handler; pass an OpenUrlCallback when building the basic catalog.",t,r,t,s,t,t)
throw C.y(u)},
eI0(d,e,f,g,h,i,j){var w=new A.dDl(j),v=new A.dDj()
return C.a5(["required",w.$1(new A.dD9()),"regex",w.$1(new A.dDa()),"length",w.$1(new A.dDb()),"numeric",w.$1(new A.dDc()),"email",w.$1(new A.dDd()),"formatString",new A.dDe(),"formatNumber",v.$1(f),"formatCurrency",v.$1(d),"formatDate",v.$1(e),"pluralize",v.$1(h),"openUrl",new A.dDf(g),"and",new A.dDg(i),"or",new A.dDh(i),"not",new A.dDi(i)],x.N,x.jZ)},
asy:function asy(d,e,f,g,h,i,j,k){var _=this
_.ax=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.r=k},
dEZ:function dEZ(){},
dGr:function dGr(){},
dGs:function dGs(d){this.a=d},
dGq:function dGq(){},
dDl:function dDl(d){this.a=d},
dDm:function dDm(d,e){this.a=d
this.b=e},
dDj:function dDj(){},
dDk:function dDk(d){this.a=d},
dD9:function dD9(){},
dDa:function dDa(){},
dDb:function dDb(){},
dDc:function dDc(){},
dDd:function dDd(){},
dDe:function dDe(){},
dDf:function dDf(d){this.a=d},
dDg:function dDg(d){this.a=d},
dDh:function dDh(d){this.a=d},
dDi:function dDi(d){this.a=d},
ePg(d){var w,v,u="en_US"
if(d.length===0)return u
try{w=A.dVw(A.dTH(d),A.ebN(),new A.dKS())
if(w==null)w=u
return w}catch(v){return u}},
e7r(d){var w
if(d==null)return null
w=A.Mw(d)
if(isNaN(w)||w==1/0||w==-1/0)return null
return D.m.U(D.l.a8(w),0,20)},
eL5(d,e,f,g){var w,v,u=A.Mw(d)
if(!isFinite(u))return""
w=A.eqV(g)
v=A.e7r(e)
if(v!=null){w.db=!1
w.ax=!0
w.ay=v
w.at=Math.max(w.at,v)
w.as=!0
w.at=v
w.ay=Math.min(v,v)}if(f!=null&&!A.dHL(f))w.f=w.e=0
return w.Ek(u)},
eL3(d,e,f,g,h){var w,v,u,t=A.Mw(d)
if(!isFinite(t))return""
w=A.x0(e)
v=A.e7r(f)
if(v==null)v=2
u=A.eqW(v,h,w.toUpperCase())
if(g!=null&&!A.dHL(g))u.f=u.e=0
return u.Ek(t)},
eFF(d){var w=A.eFB(d)
if(w==null||!A.eDs(d,w.b))return null
return w},
eDs(d,e){var w,v,u,t=$.eiG().bp(d)
if(t==null)return!1
w=new A.dxP(t)
v=!1
if(J.A(w.$1(1),C.cH(e)))if(J.A(w.$1(2),C.cB(e)))if(J.A(w.$1(3),C.d9(e))){u=w.$1(4)
if(u==null)u=C.j5(e)
if(J.A(u,C.j5(e))){u=w.$1(5)
if(u==null)u=C.kv(e)
if(J.A(u,C.kv(e))){w=w.$1(6)
if(w==null)w=C.Ba(e)
w=J.A(w,C.Ba(e))}else w=v}else w=v}else w=v
else w=v
else w=v
return w},
eFB(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=C.ey(d)
if(l==null)return m
w=$.eiv().bp(d)
if(w!=null){v=w.b
u=v[1]!=null||v[2]!=null}else u=!1
if(!u){t=C.b9k(C.cH(l),C.cB(l),C.d9(l),C.j5(l),C.kv(l),C.Ba(l),C.aAq(l),l.b)
return new C.ajU(t,t)}s=l.cU()
v=w.b
r=v[2]
if(r!=null){q=r==="-"?-1:1
r=v[3]
r.toString
p=C.eW(r,m,m)
v=v[4]
if(v==null)o=0
else{v=v
v.toString
o=C.eW(v,m,m)}n=q*(p*60+o)}else n=0
return new C.ajU(s,s.eJ(C.cA(0,0,0,n,0).a))},
eGR(d){var w=new A.dBe()
return C.n(w.$2(C.cH(d),4))+"-"+C.n(w.$1(C.cB(d)))+"-"+C.n(w.$1(C.d9(d)))+"T"+C.n(w.$1(C.j5(d)))+":"+C.n(w.$1(C.kv(d)))+":"+C.n(w.$1(C.Ba(d)))+"."+C.n(w.$2(C.aAq(d),3))+"Z"},
eL4(d,e,f){var w,v,u,t,s,r,q,p,o=null
if(!A.dHL(d))return""
w=A.eFF(A.x0(d))
if(w==null)return""
v=A.dHL(f)?A.x0(f):""
if(v==="ISO")return A.eGR(w.a)
u=w.b
t=$.e7h
if(t==null)t=$.e7h=C.a5(["en_ISO",A.cn(B.dg,B.cj_,B.cb1,B.jf,B.fn,0,3,D.e9,"en_ISO",B.bu,D.dj,B.ky,D.md,B.dh,B.eA,D.e9,B.bu,D.dj,D.md,B.eA,B.ez,B.cvP,B.ez,B.aQ,o),"af",A.cn(B.cfT,B.cs6,B.cl,B.c4R,B.chm,6,5,B.aeq,"af",B.bu,B.a8T,B.chb,B.a66,B.lh,B.adS,B.aeq,B.bu,B.a8T,B.a66,B.adS,B.aa2,B.c5,B.aa2,B.aQ,o),"am",A.cn(B.chD,B.F0,B.cl,B.c0x,B.cx2,6,5,B.acC,"am",B.ad_,B.a5y,B.c5d,B.a7G,B.ce5,B.ad3,B.acC,B.ad_,B.a5y,B.a7G,B.ad3,B.a5n,B.je,B.a5n,B.aQ,o),"ar",A.cn(B.P4,B.Pr,B.P1,B.P_,B.Pi,5,4,B.pc,"ar",B.Fr,B.v3,B.v1,B.pc,B.v1,B.kw,B.pc,B.Fr,B.v3,B.pc,B.kw,B.kw,B.je,B.kw,B.yC,o),"ar_DZ",A.cn(B.P4,B.Pr,B.P1,B.P_,B.Pi,5,4,B.Ft,"ar_DZ",B.abk,B.v3,B.v1,B.Ft,B.v1,B.kw,B.Ft,B.abk,B.v3,B.Ft,B.kw,B.kw,B.je,B.kw,B.yC,o),"ar_EG",A.cn(B.P4,B.Pr,B.P1,B.P_,B.Pi,5,4,B.pc,"ar_EG",B.Fr,B.v3,B.v1,B.pc,B.v1,B.kw,B.pc,B.Fr,B.v3,B.pc,B.kw,B.kw,B.je,B.kw,B.yC,"\u0660"),"as",A.cn(B.czS,B.cy1,B.cl,B.cpZ,B.cyS,6,5,B.a6O,"as",B.a54,B.aap,B.cRx,B.abr,B.cLD,B.a9A,B.a6O,B.a54,B.aap,B.abr,B.a9A,B.ab2,B.c2d,B.ab2,B.lg,"\u09e6"),"az",A.cn(B.mh,B.cBQ,B.cl,B.cLj,B.cPs,0,6,B.a8s,"az",B.eB,B.acW,B.cmL,B.adi,B.cg_,B.c73,B.a8s,B.eB,B.acW,B.adi,B.cPQ,B.ad0,B.c5,B.ad0,B.aQ,o),"be",A.cn(B.jd,B.cCF,B.ce,B.cbZ,B.cdo,0,6,B.cPn,"be",B.aeL,B.a65,B.cgs,B.clb,B.cC0,B.a6Y,B.cmt,B.aeL,B.a65,B.c4i,B.a6Y,B.aaD,B.ceK,B.aaD,B.aQ,o),"bg",A.cn(B.jd,B.c4g,B.ce,B.cK9,B.cpl,0,3,B.a7r,"bg",B.acR,B.Fx,B.cCo,B.ab8,B.cdR,B.FL,B.a7r,B.acR,B.Fx,B.ab8,B.FL,B.ab1,B.cni,B.ab1,B.aQ,o),"bm",A.cn(B.dg,B.c8U,B.cl,B.c6U,B.ces,0,6,B.aen,"bm",B.a7D,B.afl,B.cJh,B.a8w,B.cd9,B.acI,B.aen,B.a7D,B.afl,B.a8w,B.acI,B.a8K,B.c5,B.a8K,B.aQ,o),"bn",A.cn(B.dg,B.yP,B.cl,B.cxY,B.c1x,6,5,B.adc,"bn",B.acU,B.a7p,B.af9,B.cI9,B.af9,B.a7b,B.adc,B.acU,B.a7p,B.c3G,B.a7b,B.acT,B.je,B.acT,B.aQ,"\u09e6"),"br",A.cn(B.c6c,B.F0,B.va,B.cls,B.cyO,0,6,B.a8X,"br",B.a76,B.a6X,B.c4u,B.a8a,B.clM,B.a8G,B.a8X,B.a76,B.a6X,B.a8a,B.a8G,B.aei,B.c5,B.aei,B.aQ,o),"bs",A.cn(B.yE,B.crZ,B.adl,B.c5H,B.a6L,0,6,B.afu,"bs",B.cnY,B.a52,B.cQK,B.ad9,B.cdb,B.Es,B.afu,B.r5,B.EN,B.ad9,B.Es,B.EO,B.c5,B.EO,B.aQ,o),"ca",A.cn(B.yE,B.c7K,B.va,B.cBS,B.co4,0,3,B.c4c,"ca",B.aaX,B.EJ,B.czJ,B.c_n,B.cwE,B.EJ,B.cAI,B.aaX,B.EJ,B.c83,B.EJ,B.acv,B.PU,B.acv,B.aQ,o),"chr",A.cn(B.cLn,B.rj,B.ce,B.c_Q,B.fn,0,6,B.a6f,"chr",B.aaG,B.a5d,B.cmO,B.a9f,B.dh,B.afU,B.a6f,B.aaG,B.a5d,B.a9f,B.afU,B.acA,B.je,B.acA,B.aQ,o),"cs",A.cn(B.cxb,B.cgW,B.cl,B.cbT,B.cBM,0,3,B.cHL,"cs",B.eB,B.adK,B.caA,B.aev,B.dh,B.a5a,B.c5R,B.eB,B.adK,B.aev,B.a5a,B.abG,B.c3u,B.abG,B.aQ,o),"cy",A.cn(B.cpE,B.a9Y,B.adl,B.cAE,B.c7N,0,3,B.a8J,"cy",B.acQ,B.adr,B.cxA,B.c2T,B.c81,B.cmA,B.a8J,B.acQ,B.adr,B.cav,B.csB,B.a5Q,B.c5,B.a5Q,B.aQ,o),"da",A.cn(B.mh,B.c8o,B.cl,B.c5X,B.v2,0,3,B.a64,"da",B.bu,B.me,B.v6,B.a9Z,B.cnm,B.a84,B.a64,B.bu,B.me,B.a9Z,B.a84,B.p1,B.Fs,B.p1,B.aQ,o),"de",A.cn(B.dg,B.EW,B.ce,B.p7,B.p7,0,3,B.Ex,"de",B.bu,B.p5,B.FI,B.ade,B.dh,B.OG,B.Ex,B.bu,B.p5,B.EE,B.PV,B.vo,B.c5,B.vo,B.aQ,o),"de_AT",A.cn(B.dg,B.EW,B.ce,B.p7,B.p7,0,3,B.afs,"de_AT",B.bu,B.p5,B.FI,B.chx,B.dh,B.OG,B.afs,B.bu,B.p5,B.c45,B.PV,B.vo,B.c5,B.vo,B.aQ,o),"de_CH",A.cn(B.dg,B.EW,B.ce,B.p7,B.p7,0,3,B.Ex,"de_CH",B.bu,B.p5,B.FI,B.ade,B.dh,B.OG,B.Ex,B.bu,B.p5,B.EE,B.PV,B.vo,B.c5,B.vo,B.aQ,o),"el",A.cn(B.co1,B.P2,B.cvF,B.cGV,B.ckY,0,3,B.cns,"el",B.afF,B.abC,B.cxI,B.c0Y,B.cNp,B.a6p,B.cF6,B.afF,B.abC,B.cly,B.a6p,B.a5C,B.i6,B.a5C,B.aQ,o),"en",A.cn(B.dg,B.rj,B.ce,B.jf,B.fn,6,5,D.e9,"en",B.bu,D.dj,B.ky,D.md,B.dh,B.eA,D.e9,B.bu,D.dj,D.md,B.eA,B.ez,B.i6,B.ez,B.aQ,o),"en_AU",A.cn(B.jd,B.yU,B.ce,B.jf,B.fn,0,6,D.e9,"en_AU",B.bu,B.cms,B.ky,B.cef,B.dh,B.eA,D.e9,B.bu,D.dj,B.iD,B.eA,B.ez,B.i6,B.ez,B.aQ,o),"en_CA",A.cn(B.kv,B.chi,B.ce,B.jf,B.fn,6,5,D.e9,"en_CA",B.bu,D.dj,B.ky,D.md,B.dh,B.eA,D.e9,B.bu,D.dj,D.md,B.eA,B.ez,B.i6,B.ez,B.aQ,o),"en_GB",A.cn(B.jd,B.yH,B.ce,B.jf,B.fn,0,3,D.e9,"en_GB",B.bu,D.dj,B.ky,B.iD,B.dh,B.eA,D.e9,B.bu,D.dj,B.iD,B.eA,B.ez,B.c5,B.ez,B.aQ,o),"en_IE",A.cn(B.kv,B.F0,B.ce,B.jf,B.fn,0,3,D.e9,"en_IE",B.bu,D.dj,B.ky,B.iD,B.dh,B.eA,D.e9,B.bu,D.dj,B.iD,B.eA,B.ez,B.c5,B.ez,B.aQ,o),"en_IN",A.cn(B.jd,B.a9Y,B.ce,B.jf,B.fn,6,5,D.e9,"en_IN",B.bu,D.dj,B.ky,B.iD,B.dh,B.eA,D.e9,B.bu,D.dj,B.iD,B.eA,B.ez,B.i6,B.ez,B.lg,o),"en_MY",A.cn(B.jd,B.yH,B.ce,B.jf,B.fn,0,6,D.e9,"en_MY",B.bu,D.dj,B.ky,B.iD,B.dh,B.eA,D.e9,B.bu,D.dj,B.iD,B.eA,B.ez,B.i6,B.ez,B.aQ,o),"en_NZ",A.cn(B.jd,B.yH,B.ce,B.jf,B.fn,0,6,D.e9,"en_NZ",B.bu,D.dj,B.ky,B.iD,B.dh,B.eA,D.e9,B.bu,D.dj,B.iD,B.eA,B.ez,B.i6,B.ez,B.aQ,o),"en_SG",A.cn(B.jd,B.yU,B.ce,B.jf,B.fn,6,5,D.e9,"en_SG",B.bu,D.dj,B.ky,B.iD,B.dh,B.eA,D.e9,B.bu,D.dj,B.iD,B.eA,B.ez,B.i6,B.ez,B.aQ,o),"en_US",A.cn(B.dg,B.rj,B.ce,B.jf,B.fn,6,5,D.e9,"en_US",B.bu,D.dj,B.ky,D.md,B.dh,B.eA,D.e9,B.bu,D.dj,D.md,B.eA,B.ez,B.i6,B.ez,B.aQ,o),"en_ZA",A.cn(B.jd,B.caI,B.ce,B.jf,B.fn,6,5,D.e9,"en_ZA",B.bu,D.dj,B.ky,B.iD,B.dh,B.eA,D.e9,B.bu,D.dj,B.iD,B.eA,B.ez,B.c5,B.ez,B.aQ,o),"es",A.cn(B.yE,B.Pd,B.ce,B.yT,B.aaR,0,3,B.mn,"es",B.mf,B.FA,B.a7P,B.p9,B.i5,B.mi,B.mn,B.mf,B.FA,B.p9,B.mi,B.ml,B.PU,B.ml,B.aQ,o),"es_419",A.cn(B.kv,B.Pd,B.ce,B.yT,B.nu,0,3,B.mn,"es_419",B.mf,B.i4,B.EH,B.p9,B.i5,B.mi,B.mn,B.mf,B.i4,B.p9,B.mi,B.ml,B.i6,B.ml,B.aQ,o),"es_ES",A.cn(B.yE,B.Pd,B.ce,B.yT,B.aaR,0,3,B.mn,"es_ES",B.mf,B.FA,B.a7P,B.p9,B.i5,B.mi,B.mn,B.mf,B.FA,B.p9,B.mi,B.ml,B.PU,B.ml,B.aQ,o),"es_MX",A.cn(B.yE,B.c9f,B.ce,B.yT,B.nu,6,5,B.mn,"es_MX",B.mf,B.i4,B.EH,B.a8v,B.i5,B.mi,B.mn,B.mf,B.i4,B.a8v,B.mi,B.ml,B.i6,B.ml,B.aQ,o),"es_US",A.cn(B.kv,B.ctz,B.ce,B.yT,B.nu,6,5,B.mn,"es_US",B.mf,B.i4,B.cHs,B.p9,B.i5,B.mi,B.mn,B.mf,B.i4,B.p9,B.mi,B.ml,B.i6,B.ml,B.aQ,o),"et",A.cn(B.dg,B.ctT,B.cl,B.cqk,B.ctx,0,3,B.a71,"et",B.a9F,B.FU,B.v6,B.afK,B.lh,B.FU,B.a71,B.a9F,B.FU,B.afK,B.FU,B.a56,B.c5,B.a56,B.aQ,o),"eu",A.cn(B.cwK,B.c0g,B.c54,B.cMo,B.ccd,0,3,B.a6V,"eu",B.a9m,B.afA,B.c8E,B.a7v,B.cdl,B.a82,B.a6V,B.a9m,B.afA,B.a7v,B.a82,B.aaa,B.a9U,B.aaa,B.aQ,o),"fa",A.cn(B.cwc,B.cGf,B.cbN,B.c5g,B.cl0,5,4,B.cgv,"fa",B.aaV,B.a5_,B.cyH,B.OU,B.cNE,B.F5,B.OU,B.aaV,B.a5_,B.OU,B.F5,B.F5,B.adY,B.F5,B.c2p,"\u06f0"),"fi",A.cn(B.c8s,B.cLy,B.cl,B.cQt,B.cqt,0,3,B.cc1,"fi",B.a5k,B.adQ,B.che,B.a5E,B.cl9,B.a5B,B.c7D,B.a5k,B.adQ,B.a5E,B.a5B,B.ctD,B.caP,B.cE6,B.aQ,o),"fil",A.cn(B.jd,B.rj,B.ce,B.jf,B.fn,6,5,B.FV,"fil",B.v9,B.p6,B.a7E,B.v9,B.dh,B.p6,B.FV,B.aeN,B.p6,B.v9,B.p6,B.ES,B.i6,B.ES,B.aQ,o),"fr",A.cn(B.dg,B.F0,B.va,B.PT,B.P0,0,3,B.v7,"fr",B.bu,B.i4,B.PY,B.EG,B.i5,B.vk,B.v7,B.bu,B.i4,B.EG,B.vk,B.vb,B.c5,B.vb,B.aQ,o),"fr_CA",A.cn(B.kv,B.acE,B.va,B.PT,B.P0,6,5,B.v7,"fr_CA",B.bu,B.i4,B.PY,B.a70,B.i5,B.vk,B.v7,B.bu,B.i4,B.a70,B.vk,B.vb,B.c2n,B.vb,B.aQ,o),"fr_CH",A.cn(B.dg,B.a6k,B.va,B.PT,B.P0,0,3,B.v7,"fr_CH",B.bu,B.i4,B.PY,B.EG,B.i5,B.vk,B.v7,B.bu,B.i4,B.EG,B.vk,B.vb,B.cbj,B.vb,B.aQ,o),"fur",A.cn(B.c7s,B.cbl,B.cl,B.aee,B.aee,0,6,B.a8o,"fur",B.a6I,B.i4,B.c1z,B.a9E,B.i5,B.aau,B.a8o,B.a6I,B.i4,B.a9E,B.aau,B.aex,B.c5,B.aex,B.aQ,o),"ga",A.cn(B.cgu,B.P2,B.cl,B.cG2,B.ci2,0,3,B.a7O,"ga",B.afI,B.aft,B.c2c,B.a6G,B.chW,B.afM,B.a7O,B.afI,B.aft,B.a6G,B.afM,B.adJ,B.c5,B.adJ,B.aQ,o),"gl",A.cn(B.kv,B.c3W,B.ce,B.cg5,B.nu,0,3,B.a5J,"gl",B.cmk,B.cMv,B.EH,B.a8O,B.i5,B.aaz,B.a5J,B.cbU,B.cgJ,B.a8O,B.aaz,B.aej,B.c5,B.aej,B.aQ,o),"gsw",A.cn(B.c4I,B.EW,B.cl,B.p7,B.p7,0,3,B.acz,"gsw",B.bu,B.p5,B.FI,B.EE,B.dh,B.a68,B.acz,B.bu,B.p5,B.EE,B.a68,B.adf,B.c5,B.adf,B.aQ,o),"gu",A.cn(B.dg,B.yP,B.cl,B.cjs,B.cn3,6,5,B.a7F,"gu",B.a86,B.adU,B.ccf,B.adB,B.dh,B.acZ,B.a7F,B.a86,B.adU,B.adB,B.acZ,B.a6T,B.ab3,B.a6T,B.lg,o),"haw",A.cn(B.dg,B.yU,B.cl,B.a6W,B.a6W,6,5,B.a74,"haw",B.eB,D.dj,B.dh,B.abL,B.dh,B.aad,B.a74,B.eB,D.dj,B.abL,B.aad,B.aeQ,B.i6,B.aeQ,B.aQ,o),"he",A.cn(B.dg,B.adv,B.ce,B.a7A,B.a9c,6,5,B.F4,"he",B.eB,B.EC,B.a6b,B.EQ,B.dh,B.Fw,B.F4,B.eB,B.EC,B.EQ,B.Fw,B.F1,B.FQ,B.F1,B.yC,o),"hi",A.cn(B.jd,B.yU,B.ce,B.cGi,B.c3h,6,5,B.a5U,"hi",B.a9v,B.F2,B.cAU,B.a7Z,B.cA1,B.a78,B.a5U,B.a9v,B.F2,B.a7Z,B.a78,B.a83,B.je,B.a83,B.lg,o),"hr",A.cn(B.dg,B.c79,B.cl,B.c2v,B.cmz,0,6,B.cE1,"hr",B.a6c,B.a52,B.v6,B.aea,B.cMC,B.Es,B.cA5,B.a6c,B.EN,B.aea,B.Es,B.EO,B.cpJ,B.EO,B.aQ,o),"hu",A.cn(B.ccv,B.ciy,B.cl,B.cFV,B.ccz,0,3,B.a5b,"hu",B.ab_,B.a5h,B.c1N,B.a8r,B.c2O,B.a9I,B.a5b,B.ab_,B.a5h,B.a8r,B.a9I,B.afd,B.FQ,B.afd,B.aQ,o),"hy",A.cn(B.c5p,B.cAk,B.ce,B.cgp,B.cfB,0,6,B.c7W,"hy",B.a9h,B.a7j,B.c4n,B.a9X,B.cgM,B.aao,B.cy4,B.a9h,B.a7j,B.a9X,B.aao,B.a7o,B.c5,B.a7o,B.aQ,o),"id",A.cn(B.dg,B.ae6,B.cl,B.afq,B.a9R,6,5,B.Fz,"id",B.bu,B.EI,B.aaC,B.Ez,B.lh,B.FO,B.Fz,B.bu,B.EI,B.Ez,B.FO,B.EY,B.Fs,B.EY,B.aQ,o),"in",A.cn(B.dg,B.ae6,B.cl,B.afq,B.a9R,6,5,B.Fz,"in",B.bu,B.EI,B.aaC,B.Ez,B.lh,B.FO,B.Fz,B.bu,B.EI,B.Ez,B.FO,B.EY,B.Fs,B.EY,B.aQ,o),"is",A.cn(B.cby,B.cB6,B.ce,B.chp,B.v2,0,3,B.adm,"is",B.a9T,B.abM,B.cQB,B.afV,B.c9y,B.acD,B.adm,B.a9T,B.abM,B.afV,B.acD,B.a88,B.c5,B.a88,B.aQ,o),"it",A.cn(B.a8i,B.cfA,B.re,B.a7a,B.nu,0,3,B.FS,"it",B.EM,B.FF,B.FR,B.EB,B.i5,B.Ew,B.FS,B.EM,B.FF,B.EB,B.Ew,B.EZ,B.c5,B.EZ,B.aQ,o),"it_CH",A.cn(B.a8i,B.a6k,B.re,B.a7a,B.nu,0,3,B.FS,"it_CH",B.EM,B.FF,B.FR,B.EB,B.i5,B.Ew,B.FS,B.EM,B.FF,B.EB,B.Ew,B.EZ,B.c5,B.EZ,B.aQ,o),"iw",A.cn(B.dg,B.adv,B.ce,B.a7A,B.a9c,6,5,B.F4,"iw",B.eB,B.EC,B.a6b,B.EQ,B.dh,B.Fw,B.F4,B.eB,B.EC,B.EQ,B.Fw,B.F1,B.FQ,B.F1,B.yC,o),"ja",A.cn(B.c06,B.cy0,B.cl,B.a85,B.a85,6,5,B.i7,"ja",B.eB,B.F6,B.clA,B.i7,B.dh,B.F6,B.i7,B.eB,B.F6,B.i7,B.F6,B.a7R,B.cpN,B.a7R,B.aQ,o),"ka",A.cn(B.mh,B.cid,B.ce,B.cDR,B.cxV,0,6,B.a6H,"ka",B.abg,B.a5D,B.c5D,B.a9r,B.cal,B.adA,B.a6H,B.abg,B.a5D,B.a9r,B.adA,B.afy,B.c5,B.afy,B.aQ,o),"kk",A.cn(B.dg,B.c1n,B.ce,B.c6R,B.c1J,0,6,B.ced,"kk",B.adV,B.a4V,B.cCh,B.a5f,B.cvk,B.a7m,B.c0s,B.adV,B.a4V,B.a5f,B.a7m,B.a7W,B.c5,B.a7W,B.aQ,o),"km",A.cn(B.mh,B.P2,B.ce,B.c6a,B.clh,6,5,B.EF,"km",B.afJ,B.a7h,B.a5v,B.EF,B.a5v,B.a8k,B.EF,B.afJ,B.a7h,B.EF,B.a8k,B.cbJ,B.je,B.czt,B.aQ,o),"kn",A.cn(B.mh,B.cE5,B.cl,B.cLU,B.cc9,6,5,B.aaJ,"kn",B.a6j,B.a6z,B.caq,B.acx,B.cbP,B.acX,B.aaJ,B.a6j,B.a6z,B.acx,B.acX,B.a8R,B.ab3,B.a8R,B.lg,o),"ko",A.cn(B.c5M,B.cLt,B.cl,B.cAh,B.fn,6,5,B.vf,"ko",B.vf,B.FM,B.c3m,B.vf,B.cNL,B.FM,B.vf,B.vf,B.FM,B.vf,B.FM,B.a9e,B.cmg,B.a9e,B.aQ,o),"ky",A.cn(B.chH,B.cxs,B.cl,B.czQ,B.ceX,0,6,B.a7S,"ky",B.EU,B.a6l,B.cAo,B.c9d,B.ckH,B.afi,B.cFa,B.EU,B.a6l,B.cdI,B.afi,B.a9O,B.c5,B.a9O,B.aQ,o),"ln",A.cn(B.c04,B.cvp,B.cl,B.ccl,B.ck6,0,6,B.a7Y,"ln",B.afv,B.aag,B.cBD,B.acB,B.ciV,B.a6x,B.a7Y,B.afv,B.aag,B.acB,B.a6x,B.a6s,B.c5,B.a6s,B.aQ,o),"lo",A.cn(B.cea,B.co0,B.ce,B.cxU,B.c93,6,5,B.a5R,"lo",B.eB,B.a6Q,B.cO9,B.a55,B.cir,B.a7X,B.a5R,B.eB,B.a6Q,B.a55,B.a7X,B.a5W,B.czE,B.a5W,B.aQ,o),"lt",A.cn(B.ccb,B.c0T,B.cl,B.c7t,B.a6v,0,3,B.cHC,"lt",B.aep,B.a5X,B.c9E,B.adk,B.cxN,B.afR,B.cgF,B.aep,B.a5X,B.adk,B.afR,B.acF,B.c5,B.acF,B.aQ,o),"lv",A.cn(B.cia,B.ceO,B.cl,B.cvu,B.cE4,0,6,B.a5L,"lv",B.bu,B.a9C,B.c7G,B.adH,B.cOh,B.ceV,B.a5L,B.bu,B.a9C,B.adH,B.ca3,B.cA7,B.c5,B.c6Z,B.aQ,o),"mg",A.cn(B.dg,B.c32,B.cl,B.chr,B.fn,0,6,B.a7B,"mg",B.bu,B.adt,B.cfJ,B.a9S,B.i5,B.adW,B.a7B,B.bu,B.adt,B.a9S,B.adW,B.aer,B.c5,B.aer,B.aQ,o),"mk",A.cn(B.czU,B.c8k,B.ce,B.c6K,B.cRc,0,6,B.aae,"mk",B.EX,B.Fx,B.c1E,B.a4U,B.c0B,B.a7V,B.aae,B.EX,B.Fx,B.a4U,B.a7V,B.a9P,B.c5,B.a9P,B.aQ,o),"ml",A.cn(B.dg,B.cNU,B.ce,B.cq7,B.cgc,6,5,B.ael,"ml",B.abn,B.ce4,B.ado,B.a9j,B.ado,B.a8F,B.ael,B.abn,B.c8V,B.a9j,B.a8F,B.coB,B.cy3,B.cR2,B.lg,o),"mn",A.cn(B.cEd,B.cjv,B.cl,B.coh,B.c4p,0,6,B.caS,"mn",B.a6u,B.ER,B.caU,B.a7w,B.c7h,B.ER,B.cCX,B.a6u,B.ER,B.a7w,B.ER,B.cQN,B.a9U,B.cGK,B.aQ,o),"mr",A.cn(B.mh,B.yP,B.ce,B.cNm,B.caj,6,5,B.af8,"mr",B.a9K,B.F2,B.cxO,B.adb,B.c0P,B.acy,B.af8,B.a9K,B.F2,B.adb,B.acy,B.aa_,B.je,B.aa_,B.lg,"\u0966"),"ms",A.cn(B.cgE,B.cmT,B.re,B.afm,B.afm,0,6,B.aaI,"ms",B.a6P,B.afc,B.caz,B.a7c,B.ciF,B.abF,B.aaI,B.a6P,B.afc,B.a7c,B.abF,B.a87,B.i6,B.a87,B.aQ,o),"mt",A.cn(B.jd,B.c5y,B.cl,B.c2X,B.chB,6,5,B.aed,"mt",B.ckK,B.ccH,B.cjf,B.aeg,B.lh,B.af3,B.aed,B.cmv,B.cDx,B.aeg,B.af3,B.a7M,B.c5,B.a7M,B.aQ,o),"my",A.cn(B.ck5,B.cyF,B.cl,B.c4G,B.cDj,6,5,B.a8b,"my",B.aal,B.a9s,B.chU,B.a6q,B.dh,B.FG,B.a8b,B.aal,B.a9s,B.a6q,B.FG,B.FG,B.c2D,B.FG,B.aQ,"\u1040"),"nb",A.cn(B.kv,B.OE,B.ce,B.P6,B.v2,0,3,B.vd,"nb",B.bu,B.me,B.v6,B.PS,B.lh,B.vc,B.vd,B.bu,B.me,B.OI,B.vc,B.p1,B.c5,B.p1,B.aQ,o),"ne",A.cn(B.cRI,B.c2j,B.re,B.abe,B.abe,6,5,B.FT,"ne",B.clG,B.afp,B.aaO,B.FT,B.aaO,B.a53,B.FT,B.c3r,B.afp,B.FT,B.a53,B.a5z,B.c5,B.a5z,B.aQ,"\u0966"),"nl",A.cn(B.kv,B.ch6,B.ce,B.cEb,B.c65,0,3,B.aeU,"nl",B.bu,B.aaY,B.ccs,B.a9W,B.lh,B.a7l,B.aeU,B.bu,B.aaY,B.a9W,B.a7l,B.aaA,B.c5,B.aaA,B.aQ,o),"no",A.cn(B.kv,B.OE,B.ce,B.P6,B.v2,0,3,B.vd,"no",B.bu,B.me,B.v6,B.PS,B.lh,B.vc,B.vd,B.bu,B.me,B.OI,B.vc,B.p1,B.c5,B.p1,B.aQ,o),"no_NO",A.cn(B.kv,B.OE,B.ce,B.P6,B.v2,0,3,B.vd,"no_NO",B.bu,B.me,B.v6,B.PS,B.lh,B.vc,B.vd,B.bu,B.me,B.OI,B.vc,B.p1,B.c5,B.p1,B.aQ,o),"nyn",A.cn(B.dg,B.yH,B.cl,B.ccE,B.fn,0,6,B.aeE,"nyn",B.bu,B.aeh,B.crd,B.a9d,B.lh,B.adZ,B.aeE,B.bu,B.aeh,B.a9d,B.adZ,B.ab0,B.c5,B.ab0,B.aQ,o),"or",A.cn(B.dg,B.rj,B.ce,B.csU,B.fn,6,5,B.Fq,"or",B.a7K,B.a6h,B.cej,B.Fq,B.dh,B.abs,B.Fq,B.a7K,B.a6h,B.Fq,B.abs,B.ae_,B.je,B.ae_,B.lg,o),"pa",A.cn(B.dg,B.yU,B.re,B.c5b,B.cpi,6,5,B.aar,"pa",B.ad6,B.a8V,B.cfI,B.aay,B.cMK,B.a6F,B.aar,B.ad6,B.a8V,B.aay,B.a6F,B.aby,B.je,B.aby,B.lg,o),"pl",A.cn(B.mh,B.cs0,B.re,B.cvj,B.cxR,0,3,B.c5S,"pl",B.cAe,B.cNB,B.czN,B.a9z,B.clx,B.adG,B.cm8,B.c7R,B.cgL,B.a9z,B.adG,B.a7_,B.c5,B.a7_,B.aQ,o),"ps",A.cn(B.cGl,B.cgq,B.cl,B.cmS,B.clt,5,4,B.a5Y,"ps",B.c5Q,D.dj,B.ab9,B.a5Y,B.ab9,B.Er,B.ciB,B.c3K,D.dj,B.c5h,B.Er,B.Er,B.adY,B.Er,B.c1v,"\u06f0"),"pt",A.cn(B.dg,B.a5Z,B.cl,B.Q_,B.nu,6,5,D.jc,"pt",B.bu,O.p8,B.FR,M.rg,B.i5,P.yR,D.jc,B.bu,O.p8,M.rg,P.yR,N.ri,B.c5,N.ri,B.aQ,o),"pt_BR",A.cn(B.dg,B.a5Z,B.cl,B.Q_,B.nu,6,5,D.jc,"pt_BR",B.bu,O.p8,B.FR,M.rg,B.i5,P.yR,D.jc,B.bu,O.p8,M.rg,P.yR,N.ri,B.c5,N.ri,B.aQ,o),"pt_PT",A.cn(B.kv,B.cPv,B.ce,B.Q_,B.nu,6,2,D.jc,"pt_PT",B.bu,O.p8,B.EH,M.rg,B.i5,B.aaP,D.jc,B.bu,O.p8,M.rg,B.aaP,N.ri,B.c5,N.ri,B.aQ,o),"ro",A.cn(B.kv,B.ckA,B.ce,B.cdq,B.c6u,0,6,B.adg,"ro",B.a92,B.i4,B.cC1,B.a6A,B.cIu,B.a9o,B.adg,B.a92,B.i4,B.a6A,B.a9o,B.ab6,B.c5,B.ab6,B.aQ,o),"ru",A.cn(B.dg,B.cjF,B.ce,B.cOM,B.c_x,0,3,B.cQC,"ru",B.EU,B.abl,B.a8N,B.cMI,B.af_,B.aaF,B.a7S,B.EU,B.abl,B.cPA,B.aaF,B.adT,B.c5,B.adT,B.aQ,o),"si",A.cn(B.cLf,B.cIh,B.cl,B.c_F,B.cGd,0,6,B.Fy,"si",B.a9x,B.aeO,B.cCA,B.Fy,B.ckM,B.a7q,B.Fy,B.a9x,B.aeO,B.Fy,B.a7q,B.aa9,B.Fs,B.aa9,B.aQ,o),"sk",A.cn(B.dg,B.cnS,B.va,B.c9_,B.c7y,0,3,B.cGA,"sk",B.r5,B.a6K,B.cMx,B.afC,B.dh,B.ae0,B.c72,B.r5,B.a6K,B.afC,B.ae0,B.abE,B.FQ,B.abE,B.aQ,o),"sl",A.cn(B.cl8,B.c3E,B.re,B.cz0,B.a6v,0,6,B.afS,"sl",B.r5,B.adP,B.c9z,B.a7H,B.cfh,B.adC,B.afS,B.r5,B.adP,B.a7H,B.adC,B.aaM,B.c5,B.aaM,B.aQ,o),"sq",A.cn(B.cbW,B.cyW,B.ce,B.cgD,B.cfr,0,6,B.af7,"sq",B.ad2,B.a5s,B.cfD,B.aeR,B.cmo,B.acw,B.af7,B.ad2,B.a5s,B.aeR,B.acw,B.a7t,B.cwf,B.a7t,B.aQ,o),"sr",A.cn(B.dg,B.a9_,B.cl,B.cRb,B.cvw,0,6,B.acH,"sr",B.EX,B.ae9,B.c8A,B.ae1,B.c55,B.af1,B.acH,B.EX,B.ae9,B.ae1,B.af1,B.acN,B.c5,B.acN,B.aQ,o),"sr_Latn",A.cn(B.dg,B.a9_,B.cl,B.cf0,B.a6L,0,6,B.a7i,"sr_Latn",B.r5,B.EN,B.czK,B.a6w,B.ckz,B.a6a,B.a7i,B.r5,B.EN,B.a6w,B.a6a,B.aab,B.c5,B.aab,B.aQ,o),"sv",A.cn(B.cvY,B.acE,B.cl,B.cGI,B.v2,0,3,B.abh,"sv",B.bu,B.me,B.c9G,B.adF,B.lh,B.a8q,B.abh,B.bu,B.me,B.adF,B.a8q,B.afD,B.c5,B.afD,B.aQ,o),"sw",A.cn(B.jd,B.yH,B.cl,B.cLd,B.cd5,0,6,B.a8I,"sw",B.bu,D.dj,B.a98,B.a8Z,B.a98,B.Et,B.a8I,B.bu,D.dj,B.a8Z,B.Et,B.Et,B.c5,B.Et,B.aQ,o),"ta",A.cn(B.dg,B.yP,B.ce,B.c0n,B.c68,6,5,B.a8l,"ta",B.aa8,B.a6i,B.cR0,B.a79,B.c1y,B.adj,B.a8l,B.aa8,B.a6i,B.a79,B.adj,B.a97,B.je,B.a97,B.lg,o),"te",A.cn(B.dg,B.c0f,B.cl,B.c6A,B.c0j,6,5,B.ad1,"te",B.a9V,B.ae7,B.cei,B.aeG,B.cfZ,B.a9i,B.ad1,B.a9V,B.ae7,B.aeG,B.a9i,B.a9H,B.je,B.a9H,B.lg,o),"th",A.cn(B.mh,B.cca,B.cl,B.cbe,B.cLq,6,5,B.a7z,"th",B.FH,B.a9k,B.a6R,B.FH,B.a6R,B.a6S,B.a7z,B.FH,B.a9k,B.FH,B.a6S,B.a73,B.cv4,B.a73,B.aQ,o),"tl",A.cn(B.jd,B.rj,B.ce,B.jf,B.fn,6,5,B.FV,"tl",B.v9,B.p6,B.a7E,B.v9,B.dh,B.p6,B.FV,B.aeN,B.p6,B.v9,B.p6,B.ES,B.i6,B.ES,B.aQ,o),"tr",A.cn(B.cc8,B.cgU,B.cl,B.c0V,B.clk,0,6,B.aeF,"tr",B.ab7,B.a9y,B.c3c,B.a7y,B.c7Y,B.a5S,B.aeF,B.ab7,B.a9y,B.a7y,B.a5S,B.abj,B.c5,B.abj,B.aQ,o),"uk",A.cn(B.cpv,B.cNy,B.ce,B.cDi,B.c7H,0,6,B.ca2,"uk",B.cmF,B.adw,B.a8N,B.a8p,B.af_,B.FL,B.c3a,B.cfo,B.adw,B.a8p,B.FL,B.ad5,B.c5,B.ad5,B.aQ,o),"ur",A.cn(B.mh,B.c64,B.cl,B.a9D,B.a9D,6,5,B.Eu,"ur",B.bu,D.dj,B.aaK,B.Eu,B.aaK,B.EP,B.Eu,B.bu,D.dj,B.Eu,B.EP,B.EP,B.je,B.EP,B.aQ,o),"uz",A.cn(B.cjy,B.clL,B.ce,B.cHI,B.cdH,0,6,B.cyu,"uz",B.a9a,B.abx,B.cba,B.cPu,B.cPz,B.a8P,B.cIv,B.a9a,B.abx,B.cm5,B.a8P,B.afb,B.ctr,B.afb,B.aQ,o),"vi",A.cn(B.ciL,B.yP,B.c_t,B.cxH,B.cjn,0,6,B.cg8,"vi",B.eB,B.a9n,B.cQG,B.cf_,B.dh,B.a8c,B.afH,B.eB,B.a9n,B.afH,B.a8c,B.a6r,B.c5,B.a6r,B.aQ,o),"zh",A.cn(B.FP,B.a4Z,B.cl,B.vl,B.vl,0,6,B.FJ,"zh",B.eB,B.pb,B.abA,B.i7,B.a5o,B.EV,B.FJ,B.eB,B.pb,B.i7,B.EV,B.p3,B.a8M,B.p3,B.aQ,o),"zh_CN",A.cn(B.FP,B.a4Z,B.cl,B.vl,B.vl,0,6,B.FJ,"zh_CN",B.eB,B.pb,B.abA,B.i7,B.a5o,B.EV,B.FJ,B.eB,B.pb,B.i7,B.EV,B.p3,B.a8M,B.p3,B.aQ,o),"zh_HK",A.cn(B.FP,B.cg3,B.a8H,B.vl,B.vl,6,5,B.i7,"zh_HK",B.eB,B.pb,B.OX,B.i7,B.dh,B.EL,B.i7,B.eB,B.pb,B.i7,B.EL,B.p3,B.cQD,B.p3,B.aQ,o),"zh_TW",A.cn(B.FP,B.cGj,B.a8H,B.a9L,B.a9L,6,5,B.i7,"zh_TW",B.eB,B.pb,B.OX,B.i7,B.OX,B.EL,B.i7,B.eB,B.pb,B.i7,B.EL,B.p3,B.cmf,B.p3,B.aQ,o),"zu",A.cn(B.mh,B.rj,B.cl,B.fn,B.fn,6,5,B.a5P,"zu",B.cgn,B.aeY,B.cbY,B.a5x,B.dh,B.ad7,B.a5P,B.bu,B.aeY,B.a5x,B.ad7,B.aaj,B.c5,B.aaj,B.aQ,o)],x.N,x.fY)
s=t.h(0,e)
if(s==null)s=t.h(0,D.c.gN(e.split("_")))
r=s==null?t.h(0,"en_US"):s
if(r==null){s=t.h(0,"en")
s.toString
r=s}q=D.m.a4(C.nd(u),7)
p=D.m.a4(C.j5(u),12)===0?12:D.m.a4(C.j5(u),12)
s=v.length===0?"yyyy-MM-dd":v
return C.h5(s,$.egY(),new A.dGo(u,new A.dGp(),r,q,p),o)},
dKS:function dKS(){},
dxP:function dxP(d){this.a=d},
dBe:function dBe(){},
dGp:function dGp(){},
dGo:function dGo(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eI1(d,e){var w=A.ePg(d)
return A.eI0(new A.dD4(w),new A.dD5(w),new A.dD6(w),e,new A.dD7(w),A.eLl(),new A.dD8())},
dD8:function dD8(){},
dD6:function dD6(d){this.a=d},
dD4:function dD4(d){this.a=d},
dD5:function dD5(d){this.a=d},
dD7:function dD7(d){this.a=d},
oh(d,e,f,g){return new A.l5(f,g,e,d)},
ejI(d){var w,v
if(d==="void")return B.o2
for(w=0;w<8;++w){v=B.ch5[w]
if(v.b===d)return v}return B.Vq},
uc(d,e,f,g,h,i,j){return new A.lC(h,j,e,g,d,i,f)},
dYi(d,e,f,g,h,i,j,k,l,m,n){var w,v=j.gXq(),u=A.el8(h,j,null),t=A.dYm(h,d,m),s=A.dYn(h,g,j,e,n),r=A.apV(e)
r.toString
w=x.G
w.a(r)
u=A.apV(u)
u.toString
return new A.i6(h,y.l,k,l,f,j,v,i,t,s,null,r,w.a(u),B.aOi,new C.qA(x.kz),m.i("@<0>").cp(n).i("i6<1,2>"))},
el8(d,e,f){return B.mq},
el_(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0){var w,v,u=A.dYm(i,d,r),t=A.dYn(i,h,m,f,a0),s=A.apV(f)
s.toString
w=x.G
w.a(s)
v=A.apV(l)
v.toString
return new A.i6(i,n,o,q,g,m,e,j,u,t,p,s,w.a(v),k,new C.qA(x.kz),r.i("@<0>").cp(a0).i("i6<1,2>"))},
dYm(d,e,f){var w,v,u,t,s,r,q=null,p="CATALOG_ERROR",o=x.N,n=C.H(o,f)
for(w=e.length,v="Catalog '"+d,u=v+"' declares more than one component named '",t=0;t<e.length;e.length===w||(0,C.I)(e),++t){s=e[t]
r=s.a
if(r==="Surface")throw C.y(A.kF(v+"' declares a component named 'Surface', which is reserved.",d,q,p,q,q))
if(n.V(0,r))C.aF(A.kF(u+r+"'.",d,q,p,q,q))
n.m(0,r,s)}return C.kd(n,o,f)},
dYn(d,e,f,g,h){var w,v,u,t,s,r,q=null,p="CATALOG_ERROR",o=f.ab(0,B.bT),n=x.N,m=C.H(n,h)
for(v=e.length,o=o<0,u="Catalog '"+d,t=u+"' declares more than one function named '",s=0;s<e.length;e.length===v||(0,C.I)(e),++s){w=e[s]
if(D.b.O(w.a,"@"))throw C.y(A.kF(u+"' declares a function named '"+w.a+"'; names starting with '@' are reserved.",d,q,p,q,q))
if(o&&w.b===B.pR){o=w.a
n=f.gXq()
throw C.y(A.kF("Function '"+o+"' declares returnType 'validationResult', which protocol "+n+" does not define; declare protocolVersion 1.0 or later.",d,q,p,q,q))}r=w.a
if(m.V(0,r))C.aF(A.kF(t+r+"'.",d,q,p,q,q))
m.m(0,r,w)}return C.kd(m,n,h)},
ela(d,e){var w={},v=x.N,u=C.au(v)
w.a=!1
new A.b6i(w,C.au(v),e,u).$1(d)
return new C.aQ0(u,w.a)},
elc(d,e,f){var w,v,u,t,s
if(D.b.O(d,"@"))return!0
w=x.f
if(!w.b(e))return!1
v=J.P(e)
u=v.h(e,"commonTypesRef")
if(u==null)u=v.h(e,"$ref")
if(d==="catalogId")return f&&J.A(v.h(e,"type"),"string")
if(d==="accessibility")return typeof u=="string"&&D.b.cL(u,"/AccessibilityAttributes")
if(d==="metadata"){if(typeof u=="string"&&D.b.cL(u,"/ComponentCommonMetadata"))return!0
t=v.h(e,"properties")
s=!1
if(f)if(J.A(v.h(e,"type"),"object"))if(w.b(t)){w=J.P(t)
w=w.gD(t)===1&&w.V(t,"extensions")}else w=s
else w=s
else w=s
return w}if(d==="checks")return A.elb(e,u)
return!1},
elb(d,e){var w,v,u,t,s="/CheckRule"
if(typeof e=="string")w=D.b.cL(e,"/Checkable/properties/checks")||D.b.cL(e,s)
else w=!1
if(w)return!0
v=J.w(d,"items")
if(!x.f.b(v))return!1
w=J.P(v)
u=w.h(v,"commonTypesRef")
if(u==null)u=w.h(v,"$ref")
if(typeof u=="string"&&D.b.cL(u,s))return!0
t=w.h(v,"properties")
if(x.F.b(t)){w=J.d6(t)
return w.V(t,"condition")&&w.V(t,"message")}return!1},
b6j(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k="$defs",j=e.h(0,k),i=x.f,h=i.b(j)
if(h){w=C.au(x.N)
for(v=J.aj(J.iE(j));v.t();){u=v.gC(v)
if(typeof u=="string"&&!B.at4.k(0,u)&&!B.Hb.k(0,u))w.E(0,u)}t=w}else t=D.q
s=i.b(d)?J.w(d,k):null
i=i.b(s)
r=i?J.fv(J.iE(s),x.N).dd(0):D.q
if(i){w=x.N
v=x.X
q=C.ca(e,w,v)
p=C.H(w,v)
if(h)p.v(0,J.cZ(j,w,v))
p.v(0,J.cZ(s,w,v))
q.m(0,k,p)
o=q}else o=e
n=new A.b6k(r,t,o).$2(d,D.q)
if(i&&x.G.b(n)){i=x.N
m=C.ca(n,i,x.X)
m.H(0,k)
l=C.au(i)
A.a5E(m,l)
if(!r.aP(0,l.gdH(l))){i=$.zA()
C.h8(n)
h=i.a.get(n)
if(h==null?!1:h)i.m(0,m,!0)
return m}}return n},
b6b(a9,b0,b1,b2,b3,b4,b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1="properties",a2="description",a3=null,a4="common_types.json#/$defs/ComponentId",a5=y.w,a6="common_types.json#/$defs/CheckRule",a7=J.d6(a9),a8=a7.V(a9,a1)||a7.V(a9,a2)
if(a8&&b4)b1.push(a9)
w=a7.h(a9,"allOf")
if(x.j.b(w)){a7=x.d
v=C.a([],a7)
u=C.a([],a7)
t=C.a([],a7)
for(a7=J.aj(w),s=x.N,r=x.X,q=x.G,p=x.f,o=x.K,n=x.lK,m=x.s,l=b5==null;a7.t();){k=a7.gC(a7)
if(!p.b(k))continue
if(q.b(k))j=k
else{i=J.d6(k)
if(J.jq(i.gbW(k),new A.b6c()))throw C.y(A.kF("Subschema keys in 'allOf' must be strings.",a3,a3,"CATALOG_ERROR",a3,a3))
j=i.mv(k,s,r)}h=J.w(j,"$ref")
if(typeof h=="string"){if(D.b.cL(h,"/ComponentCommon")){i=C.H(s,q)
i.m(0,"id",C.a5(["$ref",a4,"commonTypesRef",a4],s,s))
g=b3?"@accessibility":"accessibility"
i.m(0,g,C.a5(["$ref",a5,"commonTypesRef",a5],s,s))
if(b3)i.m(0,"@metadata",A.el6())
t.push(C.a5(["properties",i,"required",C.a(["id"],m)],s,r))}else if(D.b.cL(h,"/Checkable")){i=b3?"@checks":"checks"
if(b3){g=J.w($.dVD(),"Checkable")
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
t.push(C.a5(["properties",C.a5([i,C.a5(["type","array","description",g,"items",C.a5(["$ref",a6,"commonTypesRef",a6],s,s)],s,o)],s,n)],s,r))}else if(D.b.O(h,"#/")){d=A.dYo(b0,h)
if(p.b(d)){if(b2.E(0,h)){a0=J.cZ(d,s,r)
A.b6b(a0,b0,b4?v:u,b2,b3,b4,b5)
A.dNV(a0,b5)}}else{if(!l)b5.push(j)
continue}}else{if(!l)b5.push(j)
continue}A.dNV(j,b5)
continue}A.b6b(j,b0,v,b2,b3,b4,b5)
A.dNV(j,b5)}if(b4){D.c.v(b1,v)
D.c.v(b1,t)}else{D.c.v(b1,t)
D.c.v(b1,u)
D.c.v(b1,v)}}if(a8&&!b4)b1.push(a9)},
dNV(d,e){var w,v,u,t
if(e==null)return
w=C.H(x.N,x.X)
for(v=J.dl(d),v=v.gS(v);v.t();){u=v.gC(v)
t=u.a
if(B.dLi.k(0,t))w.m(0,t,u.b)}if(w.a!==0)e.push(w)},
el6(){var w,v,u=J.w($.dVD(),"ComponentCommon")
u.toString
w=x.f
u=J.w(w.a(u),"properties")
u.toString
w.a(u)
w=J.P(u)
v=w.h(u,"@metadata")
if(v==null)v=w.h(u,"metadata")
u=new A.b6d().$1(v)
u.toString
return x.G.a(u)},
dYo(d,e){var w,v,u,t,s,r
if(!D.b.O(e,"#/"))return null
w=x.gQ
v=new C.aa(C.a(D.b.aC(e,2).split("/"),x.s),new A.b6n(),w)
for(u=new C.b0(v,v.gD(0),w.i("b0<at.E>")),t=x.f,w=w.i("at.E"),s=d;u.t();){r=u.d
if(r==null)r=w.a(r)
if(t.b(s)&&J.eH(s,r))s=J.w(s,r)
else return null}return s},
dNW(d,e,f){var w,v,u,t,s,r,q="catalogDefRef"
if(!e)return d
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.dNW(v.gC(v),!0,!1))
return w}if(!x.f.b(d))return d
w=!f
u=!1
if(w)if(typeof J.w(d,q)=="string"){v=$.zA()
C.h8(d)
v=v.a.get(d)
if(v==null)v=!1
u=v}v=C.H(x.N,x.X)
for(t=J.dl(d),t=t.gS(t);t.t();){s=t.gC(t)
if(!(u&&J.A(s.a,q))){r=s.a
r.toString
C.be(r)
s=s.b
v.m(0,r,A.dNW(s,!0,w&&r==="properties"))}}return v},
at6(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="catalogDefRef"
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.at6(v.gC(v),e,!1,g,h))
return w}if(!x.f.b(d))return d
w=!f
u=!1
if(w)if(typeof J.w(d,i)=="string"){if(g){v=$.zA()
C.h8(d)
v=v.a.get(d)
if(v==null)v=!1}else v=!0
u=v}v=x.G.b(d)?d:J.cZ(d,x.N,x.X)
t=x.N
s=x.X
r=C.bT(v,t,s)
if(u){v=r.h(0,i)
v.toString
q=A.at5(C.be(v),e,null)
if(q!=null){v=C.H(t,s)
for(p=q.gbV(q),p=p.gS(p);p.t();){o=p.gC(p)
n=o.a
if(n!=="$ref")v.m(0,n,A.pf(o.b))}v.v(0,r)
r=v}if(h)r.H(0,i)}if(w){m=A.dNU(r.h(0,"$ref"))
if(m!=null){l="common_types.json#/$defs/"+m
r.m(0,"commonTypesRef",l)
r.m(0,"$ref",l)}}k=C.H(t,s)
for(v=new C.bw(r,C.N(r).i("bw<1,2>")).gS(0);v.t();){j=v.d
t=j.a
s=j.b
k.m(0,t,A.at6(s,e,w&&t==="properties",g,h))}w=!1
if(u)if(!h){w=$.zA()
C.h8(d)
w=w.a.get(d)
if(w==null)w=!1}if(w)$.zA().m(0,k,!0)
return k},
at5(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l="#/$defs/",k=null
if(!D.b.O(d,l))return k
w=D.b.aC(d,8)
if(D.b.k(w,"/"))return k
v=C.a7(w,"~1","/")
u=C.a7(v,"~0","~")
t=f==null?C.au(x.N):f
if(!t.E(0,u))return k
s=J.w(e,u)
if(!x.f.b(s))return k
v=x.N
r=x.X
q=J.cZ(s,v,r)
p=q.h(0,"$ref")
if(typeof p=="string"&&D.b.O(p,l)){o=A.at5(p,e,t)
if(o!=null){v=C.H(v,r)
for(r=o.gbV(o),r=r.gS(r);r.t();){n=r.gC(r)
m=n.a
if(m!=="$ref")v.m(0,m,n.b)}for(r=q.gbV(q),r=r.gS(r);r.t();){n=r.gC(r)
m=n.a
if(m!=="$ref")v.m(0,m,n.b)}return v}}return q},
dNU(d){var w,v=null,u="#/$defs/"
if(typeof d!="string")return v
if(D.b.k(d,"common_types.json#/$defs/"))w=D.b.aC(d,D.b.ck(d,u)+8)
else if(D.b.O(d,u))w=D.b.aC(d,8)
else return v
if(w.length===0)return v
return B.Hb.k(0,D.c.gN(w.split("/")))?w:v},
el7(d){var w,v,u,t=J.P(d)
if(t.gae(d)){t=x.N
w=x.X
w=C.a5(["not",C.H(t,w)],t,w)
t=w}else{w=C.a([],x.hq)
for(t=t.gS(d),v=x.N;t.t();){u=t.gC(t)
u=C.a7(u,"~","~0")
w.push(C.a5(["$ref","#/components/"+C.a7(u,"/","~1")],v,v))}t=C.a5(["oneOf",w,"discriminator",C.a5(["propertyName","component"],v,v)],v,x.X)}return t},
el9(d){var w,v,u,t=J.P(d)
if(t.gae(d)){t=x.N
w=x.X
w=C.a5(["not",C.H(t,w)],t,w)
t=w}else{w=C.a([],x.hq)
for(t=t.gS(d),v=x.N;t.t();){u=t.gC(t)
u=C.a7(u,"~","~0")
w.push(C.a5(["$ref","#/functions/"+C.a7(u,"/","~1")],v,v))}t=C.a5(["oneOf",w],v,x.X)}return t},
dNT(d){var w=C.H(x.N,x.X),v=d.f
if(C.hB(v))w.m(0,"requiresUserActivation",v)
return w},
a5E(d,e){var w,v,u
if(x.j.b(d))for(w=J.aj(d);w.t();)A.a5E(w.gC(w),e)
else if(x.f.b(d)){w=J.P(d)
v=w.h(d,"$ref")
if(typeof v=="string"&&D.b.O(v,"#/$defs/")){u=D.c.gN(D.b.aC(v,8).split("/"))
u=C.a7(u,"~1","/")
e.E(0,C.a7(u,"~0","~"))}for(w=J.aj(w.gev(d));w.t();)A.a5E(w.gC(w),e)}},
eld(d){var w={}
w.a=!1
new A.b6l(w).$1(d)
return w.a},
dYl(d,e){var w=x.N,v=x.X,u=C.ca(e,w,v),t=J.P(d),s=t.h(d,"$defs")
if(s==null)t=t.V(d,"$defs")
else t=!0
if(t)t=x.f.b(s)
else t=!1
if(t)u.v(0,J.cZ(s,w,v))
return new A.b6h(C.au(w),u).$1(d)},
pf(d){var w,v,u,t
if(x.f.b(d)){w=C.H(x.N,x.X)
for(v=J.dl(d),v=v.gS(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.m(0,C.be(t),A.pf(u.b))}v=$.zA()
C.h8(d)
u=v.a.get(d)
if(u==null?!1:u)v.m(0,w,!0)
return w}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.pf(v.gC(v)))
return w}return d},
at4(d,e){var w,v,u,t,s=x.f
if(s.b(d)&&s.b(e)){s=J.P(d)
w=J.P(e)
if(s.gD(d)!==w.gD(e))return!1
for(s=s.gbV(d),s=s.gS(s);s.t();){v=s.gC(s)
u=v.a
if(!w.V(e,u)||!A.at4(v.b,w.h(e,u)))return!1}return!0}s=x.j
if(s.b(d)&&s.b(e)){s=J.P(d)
w=J.P(e)
if(s.gD(d)!==w.gD(e))return!1
for(t=0;t<s.gD(d);++t)if(!A.at4(s.h(d,t),w.h(e,t)))return!1
return!0}return J.A(d,e)},
apV(d){var w,v,u,t,s
if(x.f.b(d)){w=x.z
w=C.H(w,w)
for(v=J.dl(d),v=v.gS(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.m(0,C.be(t),A.apV(u.b))}s=C.kd(w,x.N,x.X)
w=$.zA()
C.h8(d)
v=w.a.get(d)
if(v==null?!1:v)w.m(0,s,!0)
return s}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.apV(v.gC(v)))
return C.fI(w,x.X)}return d},
l5:function l5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
xa:function xa(d,e){this.a=d
this.b=e},
arJ:function arJ(d,e,f){this.c=d
this.a=e
this.b=f},
lC:function lC(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
j2:function j2(){},
i6:function i6(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
b6f:function b6f(){},
b6g:function b6g(d){this.a=d},
b6i:function b6i(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b6k:function b6k(d,e,f){this.a=d
this.b=e
this.c=f},
b6c:function b6c(){},
b6d:function b6d(){},
b6n:function b6n(){},
b6m:function b6m(){},
b6l:function b6l(d){this.a=d},
b6o:function b6o(){},
b6p:function b6p(d){this.a=d},
b6e:function b6e(d){this.a=d},
b6h:function b6h(d,e){this.a=d
this.b=e},
aKS:function aKS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c2o:function c2o(){},
dOc(d){var w,v,u=null,t="VALIDATION_FAILED",s=J.d6(d),r=s.V(d,"@path"),q=s.V(d,"path")
if(!r&&!q)throw C.y(A.cG('DataBinding is missing a "path" or "@path" field.',u,t,B.aF,u,u,u))
w=r?"@path":"path"
v=s.h(d,w)
if(typeof v!="string")throw C.y(A.cG('DataBinding "'+w+'" must be a String, got '+J.b8(v).n(0)+".",u,t,B.aF,u,u,u))
return new A.b8v(v,r)},
Wv(d){var w,v,u,t,s,r,q,p=null,o="VALIDATION_FAILED",n=J.d6(d),m=n.V(d,"@call"),l=n.V(d,"call")
if(!m&&!l)throw C.y(A.cG('FunctionCall is missing a "call" or "@call" field.',p,o,B.aF,p,p,p))
w=m?"@call":"call"
v=n.h(d,w)
if(typeof v!="string")throw C.y(A.cG('FunctionCall "'+w+'" must be a String, got '+J.b8(v).n(0)+".",p,o,B.aF,p,p,p))
if(n.V(d,"args")){u=n.h(d,"args")
if(!x.f.b(u)||J.jq(J.iE(u),new A.bg2()))throw C.y(A.cG('FunctionCall "args" must be a string-keyed Map, got '+J.b8(u).n(0)+".",p,o,B.aF,p,p,p))
t=C.bT(u,x.N,x.z)}else t=C.H(x.N,x.z)
s=n.h(d,"returnType")
r=s==null
if(!r&&typeof s!="string")throw C.y(A.cG('FunctionCall "returnType" must be a String, got '+J.b8(s).n(0)+".",p,o,B.aF,p,p,p))
q=n.h(d,"catalogId")
if(q!=null&&typeof q!="string")throw C.y(A.cG('FunctionCall "catalogId" must be a String, got '+J.b8(q).n(0)+".",p,o,B.aF,p,p,p))
C.bg(s)
n=A.ejI(r?"any":s)
return new A.Ok(v,t,n,m?C.bg(q):p,m)},
b8v:function b8v(d,e){this.a=d
this.b=e},
Ok:function Ok(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bg2:function bg2(){},
b6G:function b6G(d,e){this.a=d
this.b=e},
elI(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=x.N,a0=C.H(d,x.bF),a1=x.S,a2=C.H(d,a1)
a1=C.H(d,a1)
w=new A.atA(a0,C.H(d,x.C),C.H(d,x.dV),a2,a1,C.H(d,x.mw))
for(d=new C.bw(a3,C.N(a3).i("bw<1,2>")).gS(0);d.t();){v=d.d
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
if(!v)throw C.y(C.aR("Pattern matching error"))
w.aJN(o,t,s,a4)}for(d=new C.il(a3,a3.r,a3.e),v=x.nY;d.t();){r=d.d
if(a2.V(0,r))continue
n=C.a([new C.a1V([0,1,0,r])],v)
while(n.length!==0){r=D.c.gal(n).a
m=a0.h(0,r[3])
if(m==null)m=D.r
l=r[0]
k=r[2]
j=r[1]
for(;;){if(!(l<m.length)){i=!0
break}A:{h=m[l];++l
if(!a3.V(0,h)){if(j>=9007199254740991)w.w=!0
else ++j
break A}g=a2.h(0,h)
if(g==null){n[n.length-1]=new C.a1V([l-1,j,k,r[3]])
n.push(new C.a1V([0,1,0,h]))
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
atA:function atA(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=0
_.f=h
_.r=0
_.w=!1
_.x=i},
b7l:function b7l(d,e){this.a=d
this.b=e},
b7j:function b7j(d){this.a=d},
b7k:function b7k(d){this.a=d},
dYK(d,e,f,g,h){var w=C.a([],x.mD),v=C.a([],x.dz)
v=new A.pj(d,e,g,C.bT(f,x.N,x.z),new A.lz(w,x.iT),new A.lz(v,x.oO))
A.U8(h)
v.d=A.qY(A.aZI(h),null,x.b)
return v},
pj:function pj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.e=g
_.f=h
_.r=i},
bB7:function bB7(d){this.a=d},
aE1:function aE1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=0
_.e=null
_.f=-1
_.w=_.r=null
_.x=g
_.y=null},
bJE:function bJE(d){this.a=d},
bJF:function bJF(d,e){this.a=d
this.b=e},
dZ0(){var w=x.N,v=A.au6(null)
if(v==null)v=C.H(w,x.X)
return new A.b9a(v,C.H(w,x.cG),C.H(x.d6,x.he),C.au(x.aV))},
au6(d){var w,v,u
if(x.f.b(d)){if(x.G.b(d)||J.zF(J.iE(d),new A.b9c())){w=C.H(x.N,x.X)
for(v=J.dl(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,C.be(u.a),A.au6(u.b))}return w}w=x.X
w=C.H(w,w)
for(v=J.dl(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,A.au6(u.b))}return w}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.au6(v.gC(v)))
return w}return d},
b9d(d){var w,v,u,t=null,s="DATA_ERROR",r=$.ee2()
if(r.b.test(d))throw C.y(A.Ug("Invalid escape sequence in path '"+d+"': '~' must be followed by '0' or '1'.",t,s,t,d,t))
if(d.length===0||d==="/")return D.r
r=x.ca
r=C.G(new C.eL(new C.R(C.a(d.split("/"),x.s),new A.b9e(),x.cF),new A.b9f(),r),r.i("K.E"))
r.$flags=1
w=r
for(r=w.length,v=0;v<w.length;w.length===r||(0,C.I)(w),++v){u=w[v]
if(B.dLV.k(0,u))throw C.y(A.Ug("Forbidden path segment '"+u+"' in path '"+d+"'.",t,s,t,d,t))}return w},
dZ1(d){if(d.length===0)return"/"
return"/"+new C.aa(d,new A.b9b(),C.a_(d).i("aa<1,c>")).a3(0,"/")},
dZ2(d,e){var w=null,v="DATA_ERROR",u=$.a3M(),t=u.b.test(d)?C.b9(d,w):w
if(t==null)throw C.y(A.Ug("Cannot use non-numeric segment '"+d+"' on a list.",w,v,w,e,w))
if(t<0||t>1e4)throw C.y(A.Ug("List index out of bounds: "+C.n(t)+" (max 10000)",w,v,w,e,w))
return t},
eme(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="Cannot set path '",j="DATA_ERROR"
if(!x.f.b(d)&&!x.j.b(d))throw C.y(A.Ug(k+f+"': the data model root is a primitive value.",l,j,l,f,l))
for(w=x.j,v=x.G,u=d,t=0;t<e.length-1;){s=e[t];++t
r=e[t]
q=$.a3M()
p=(q.b.test(r)?C.b9(r,l):l)!=null
if(v.b(u)){u=J.w(u,s)
if(u==null)u=p?D.kx:B.mq}else if(w.b(u)){o=A.dZ2(s,f)
q=J.P(u)
n=o<q.gD(u)?q.h(u,o):l
if(n==null)u=p?D.kx:B.mq
else u=n}else throw C.y(A.Ug(k+f+"': intermediate segment '"+s+"' is a primitive.",l,j,l,f,l))}m=D.c.gal(e)
if(v.b(u))return
if(w.b(u)){A.dZ2(m,f)
return}throw C.y(A.Ug(k+f+"': '"+m+"' is a property of a primitive value.",l,j,l,f,l))},
b9a:function b9a(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b9c:function b9c(){},
b9e:function b9e(){},
b9f:function b9f(){},
b9b:function b9b(){},
b9i:function b9i(d,e,f){this.a=d
this.b=e
this.c=f},
b9j:function b9j(d,e){this.a=d
this.b=e},
b9g:function b9g(){},
b9h:function b9h(){},
ejP(d,e){var w,v,u,t,s,r,q=null,p=C.a([],x.k)
for(w=J.aj(d),v=x.N,u=x.z,t=e.c;w.t();){s=w.gC(w)
r=A.a40(J.w(s,"version")).c
if(!A.GB(r,t))C.aF(A.cG("Payload declares version '"+r+"' but this parser accepts only versions compatible with '"+t+"'.",q,"VALIDATION_FAILED",B.aF,q,q,q))
p.push(A.dXq(C.bT(s,v,u)))}return new A.a4a(C.fI(p,x.i))},
dXq(d){var w,v,u,t,s,r,q,p=null,o="surfaceId",n="catalogId",m="dataModel",l="value",k="VALIDATION_FAILED",j=A.eG2(d,B.dLE,B.dLN),i=j.c,h=i.c,g=i.ab(0,B.bT)>=0,f=j.a,e=j.b
switch(e){case"createSurface":A.TB(f,g?B.dL5:B.dMc,e)
i=x.N
w=A.Co(f,o,e,i)
i=g?A.dAf(f,n,e,i):A.Co(f,n,e,i)
v=f.h(0,"theme")==null?p:A.a31(f,"theme",e)
u=A.dAf(f,"sendDataModel",e,x.y)
if(u==null)u=!1
t=f.h(0,"components")==null?p:A.e75(f,e)
s=f.h(0,m)==null?p:A.a31(f,m,e)
return new A.pk(w,i,v,u,t,s,A.eFb(f,e),h)
case"updateComponents":A.TB(f,B.dL9,e)
return new A.BV(A.Co(f,o,e,x.N),A.e75(f,e),h)
case"updateDataModel":A.TB(f,B.dL6,e)
if(g&&!f.V(0,l))throw C.y(A.cG("Message '"+e+"' is missing required field 'value'; from v1.0 a deletion sets it to null explicitly.",p,k,B.aF,p,p,p))
i=x.N
w=A.Co(f,o,e,i)
i=A.dAf(f,"path",e,i)
v=f.h(0,l)
u=f.V(0,l)
if(!u&&v!=null)C.aF(A.cG("UpdateDataModelMessage cannot have a non-null 'value' when 'hasValue' is false.",p,k,B.aF,p,p,p))
return new A.Lb(w,i,v,u,h)
case"deleteSurface":A.TB(f,B.dLU,e)
return new A.Ag(A.Co(f,o,e,x.N),h)
case"callRendererFunction":A.TB(f,B.dLe,e)
i=x.N
w=A.dAf(f,o,e,i)
v=A.Co(f,"functionCallId",e,i)
r=e+".callFunction"
q=A.a31(f,"callFunction",e)
A.Co(q,"@call",r,i)
A.Co(q,n,r,i)
if(q.h(0,"args")!=null)A.a31(q,"args",r)
return new A.zZ(w,v,q,h)
default:return new A.MI(A.eDz(f,e),h)}},
ejQ(d){var w
switch(d.a){case 0:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9/server_to_client.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the client to create a new surface and begin rendering it. It is an error to send \'createSurface\' for a surfaceId that already exists without first deleting it. When this message is sent, the client will expect \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId that define the component tree.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies this catalog. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. mycompany.com:somecatalog\'."\n            },\n            "theme": {\n              "$ref": "catalog.json#/$defs/theme",\n              "description": "Theme parameters for the surface (e.g., {\'primaryColor\': \'#FF0000\'}). These must validate against the \'theme\' schema defined in the catalog."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the client will send the full data model of this surface in the metadata of every A2A message sent to the server that created the surface. Defaults to false."\n            }\n          },\n          "required": ["surfaceId", "catalogId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n\n            "components": {\n              "type": "array",\n              "description": "A list containing all UI components for the surface.",\n              "minItems": 1,\n              "items": {\n                "$ref": "catalog.json#/$defs/anyComponent"\n              }\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. If present, the value at \'path\' is replaced (or created). If omitted, the key at \'path\' is removed.",\n              "additionalProperties": true\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the client to delete the surface identified by \'surfaceId\'. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
case 1:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9_1/server_to_client.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the client to create a new surface and begin rendering it. It is an error to send \'createSurface\' for a surfaceId that already exists without first deleting it. When this message is sent, the client will expect \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId that define the component tree.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies this catalog. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. mycompany.com:somecatalog\'."\n            },\n            "theme": {\n              "$ref": "catalog.json#/$defs/theme",\n              "description": "Theme parameters for the surface (e.g., {\'primaryColor\': \'#FF0000\'}). These must validate against the \'theme\' schema defined in the catalog."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the client will send the full data model of this surface in the metadata of every A2A message sent to the server that created the surface. Defaults to false."\n            }\n          },\n          "required": ["surfaceId", "catalogId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n\n            "components": {\n              "type": "array",\n              "description": "A list containing all UI components for the surface.",\n              "minItems": 1,\n              "items": {\n                "$ref": "catalog.json#/$defs/anyComponent"\n              }\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. If present, the value at \'path\' is replaced (or created). If omitted, the key at \'path\' is removed.",\n              "additionalProperties": true\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the client to delete the surface identified by \'surfaceId\'. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
case 2:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v1_0/agent_to_renderer.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"},\n    {"$ref": "#/$defs/CallRendererFunctionMessage"},\n    {"$ref": "#/$defs/AgentFunctionResponseMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the renderer to create a new surface and begin rendering it. Creating a surface implicitly instantiates the canonical \'Surface\' container component (\'common_types.json#/$defs/Surface\') with \'child\': \'root\'. It is an error to create a surface with a surfaceId that is currently active without first deleting it; a surfaceId may be reused after deleteSurface. The component tree and initial data model may be provided inline via \'components\' and \'dataModel\', or sent later in \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered. It must be unique among active surfaces on the renderer."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies the default catalog for this surface. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. \'mycompany.com:somecatalog\'. Components that do not explicitly specify @catalogId and function calls that do not explicitly specify catalogId will use this surface-level default catalogId."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the renderer will send the full data model of this surface in the metadata of every A2A message sent to the agent that created the surface. Defaults to false."\n            },\n            "components": {\n              "$ref": "#/$defs/ComponentsList"\n            },\n            "dataModel": {\n              "type": "object",\n              "description": "The initial root data model object for the surface.",\n              "additionalProperties": true\n            },\n            "metadata": {\n              "type": "object",\n              "description": "Optional surface-level metadata.",\n              "properties": {\n                "extensions": {\n                  "$ref": "common_types.json#/$defs/Extensions"\n                }\n              },\n              "additionalProperties": false\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "Component": {\n      "description": "A UI component for the surface, combining baseline envelope properties with a component definition validated against its resolved catalog (via @catalogId or the surface default catalogId).",\n      "allOf": [\n        {\n          "$ref": "common_types.json#/$defs/ComponentCommon"\n        },\n        {\n          "type": "object",\n          "properties": {\n            "component": {\n              "type": "string",\n              "not": {\n                "const": "Surface"\n              }\n            }\n          },\n          "required": ["component"]\n        }\n      ]\n    },\n    "ComponentsList": {\n      "type": "array",\n      "description": "A list containing UI components for the surface.",\n      "minItems": 1,\n      "items": {\n        "$ref": "#/$defs/Component"\n      }\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. The createSurface message MUST have been previously sent for this surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n            "components": {\n              "$ref": "#/$defs/ComponentsList"\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. The createSurface message MUST have been previously sent for this surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. To delete the key/value at \'path\', set \'value\' explicitly to null."\n            }\n          },\n          "required": ["surfaceId", "value"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the renderer to delete the surface identified by \'surfaceId\'. Deleting an unknown or already-deleted surfaceId is a no-op.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    },\n    "CallRendererFunctionMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "callRendererFunction": {\n          "type": "object",\n          "description": "Signals the renderer to execute a function locally on behalf of the agent.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "Optional ID of the surface whose data model provides the evaluation context for this call. If omitted, the function executes in a surface-independent root context with an empty data model."\n            },\n            "functionCallId": {\n              "$ref": "common_types.json#/$defs/CallId",\n              "description": "Unique ID for this instance of the function call. The renderer MUST copy this ID into the return response."\n            },\n            "callFunction": {\n              "allOf": [\n                {\n                  "$ref": "common_types.json#/$defs/FunctionCall"\n                },\n                {\n                  "required": ["catalogId"]\n                }\n              ]\n            }\n          },\n          "required": ["functionCallId", "callFunction"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["callRendererFunction", "version"],\n      "additionalProperties": false\n    },\n    "AgentFunctionResponseMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "agentFunctionResponse": {\n          "$ref": "common_types.json#/$defs/FunctionResponse"\n        }\n      },\n      "required": ["agentFunctionResponse", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
default:w=null}return x.G.a(D.U.bA(0,w,null))},
eG2(d,e,f){var w,v,u,t,s=null,r="VALIDATION_FAILED",q=", ",p=A.a40(d.h(0,"version")),o=p.ab(0,B.bT),n=x.N,m=C.cm(e,n)
if(o>=0)m.v(0,f)
w=C.a([],x.s)
for(o=new C.il(d,d.r,d.e);o.t();){v=o.d
if(v==="version")continue
if(m.k(0,v))w.push(v)
else if(f.k(0,v))throw C.y(A.cG("Message type '"+v+"' requires protocol version '1.0'; this message declares '"+p.c+"'.",s,r,B.aF,s,s,s))
else if(v==="beginRendering")throw C.y(A.cG("Unknown A2UI message type: action 'beginRendering' is not supported in protocol version "+p.c+".",s,r,B.aF,s,s,s))
else throw C.y(A.cG("Unknown A2UI message type or envelope key '"+v+"'. Expected 'version' and one of: "+m.a3(0,q)+".",s,r,B.aF,s,"/"+D.b.aVF(D.b.aVF(v,"~","~0"),"/","~1"),s))}o=w.length
if(o===0)throw C.y(A.cG("Unknown A2UI message type. Expected one of: "+m.a3(0,q)+".",s,r,B.aF,s,s,s))
if(o>1)throw C.y(A.cG("Message contains multiple conflicting update actions: A2UI message must contain exactly one of "+m.a3(0,q)+"; got "+D.c.a3(w,q)+".",s,r,B.aF,s,s,s))
u=D.c.gd_(w)
t=d.h(0,u)
if(!x.f.b(t))C.aF(A.cG("Message body '"+u+"' must be an object.",s,r,B.aF,s,s,s))
return new C.aQq(J.cZ(t,n,x.z),u,p)},
TB(d,e,f){var w,v,u=null
for(w=J.aj(d.gbW(d));w.t();){v=w.gC(w)
if(!e.k(0,v))throw C.y(A.cG("Unknown field '"+f+"."+v+"'. Expected only: "+e.a3(0,", ")+".",u,"VALIDATION_FAILED",B.aF,u,u,u))}},
Co(d,e,f,g){var w,v=null,u="VALIDATION_FAILED",t=d.h(0,e)
if(t==null)throw C.y(A.cG("Message '"+f+"' is missing required field '"+e+"'.",v,u,B.aF,v,v,v))
if(!g.b(t)){w=C.eB(g)===D.UN?" ("+e+" must be a string)":""
throw C.y(A.cG("Field '"+f+"."+e+"' must be a "+C.eB(g).n(0)+", got "+J.b8(t).n(0)+w+".",v,u,B.aF,v,v,v))}return t},
dAf(d,e,f,g){var w,v=null,u=d.h(0,e)
if(u==null)return v
if(!g.b(u)){w=C.eB(g)===D.UN?" ("+e+" must be a string)":""
throw C.y(A.cG("Field '"+f+"."+e+"' must be a "+C.eB(g).n(0)+", got "+J.b8(u).n(0)+w+".",v,"VALIDATION_FAILED",B.aF,v,v,v))}return u},
a31(d,e,f){var w,v=null,u="VALIDATION_FAILED",t=d.h(0,e)
if(!x.f.b(t))throw C.y(A.cG("Field '"+f+"."+e+"' must be an object, got "+J.b8(t).n(0)+".",v,u,B.aF,v,v,v))
w=J.d6(t)
if(J.jq(w.gbW(t),new A.dAe()))throw C.y(A.cG("Field '"+f+"."+e+"' must have string keys.",v,u,B.aF,v,v,v))
return w.mv(t,x.N,x.z)},
eFb(d,e){var w,v,u,t="metadata",s=null,r="extensions",q=d.h(0,t)==null?s:A.a31(d,t,e)
if(q==null)return s
w=e+".metadata"
A.TB(q,B.dLr,w)
v=q.h(0,r)==null?s:A.a31(q,r,w)
if(v!=null)for(w=J.aj(v.gbW(v));w.t();){u=w.gC(w)
if(!A.x2(u,!1))throw C.y(A.cG("Extension key '"+u+"' in '"+e+".metadata.extensions' is not a valid UAX #31 identifier.",s,"VALIDATION_FAILED",B.aF,s,s,s))}return q},
e75(d,e){var w,v,u,t,s,r,q,p=null,o="VALIDATION_FAILED",n=d.h(0,"components")
if(!x.j.b(n))throw C.y(A.cG("Field '"+e+".components' must be a list.",p,o,B.aF,p,p,p))
w=J.P(n)
if(w.gae(n))throw C.y(A.cG("Field '"+e+".components' must hold at least one component.",p,o,B.aF,p,p,p))
v=C.a([],x.bV)
for(w=w.gS(n),u="Field '"+e+".components' must hold objects with string keys, got ",t=x.f,s=x.N,r=x.z;w.t();){q=w.gC(w)
if(t.b(q)&&J.zF(J.iE(q),new A.dxb()))v.push(J.cZ(q,s,r))
else v.push(C.aF(A.cG(u+J.b8(q).n(0)+".",p,o,B.aF,p,p,p)))}return v},
eDz(d,e){var w,v,u,t,s,r=null
A.TB(d,B.dL_,e)
w=x.N
v=A.Co(d,"functionCallId",e,w)
u=d.V(0,"value")
if(u===d.V(0,"error"))throw C.y(A.cG("Message '"+e+"' must carry exactly one of 'value' and 'error'.",r,"VALIDATION_FAILED",B.aF,r,r,r))
if(u)return new A.GX(v,d.h(0,"value"),r)
t=e+".error"
s=A.a31(d,"error",e)
A.TB(s,B.dLg,t)
return new A.GX(v,r,new A.Uh(A.Co(s,"code",t,w),A.Co(s,"message",t,w)))},
CG(d,e,f,g,h,i){var w=new A.a43(d,i,g,h,f,e,C.kd(B.mq,x.N,x.X))
w.b70(null,d,e,f,g,h,i)
return w},
mn:function mn(){},
dAe:function dAe(){},
dxb:function dxb(){},
pk:function pk(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
BV:function BV(d,e,f){this.b=d
this.c=e
this.a=f},
Lb:function Lb(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
Ag:function Ag(d,e){this.b=d
this.a=e},
zZ:function zZ(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
MI:function MI(d,e){this.b=d
this.a=e},
GX:function GX(d,e,f){this.a=d
this.b=e
this.c=f},
Uh:function Uh(d,e){this.a=d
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
bAh:function bAh(){},
W9:function W9(d,e){this.b=d
this.a=e},
aBt:function aBt(d,e){this.b=d
this.a=e},
U8(d){var w,v,u,t,s,r=null,q="VALIDATION_FAILED",p="extensions"
if(d==null)return
w=x.f
if(!w.b(d))throw C.y(A.cG("Invalid metadata: expected a JSON object.",r,q,B.aF,r,r,r))
for(v=J.d6(d),u=J.aj(v.gbW(d));u.t();){t=u.gC(u)
if(typeof t!="string")throw C.y(A.cG("Invalid metadata: expected string keys, got "+J.b8(t).n(0)+".",r,q,B.aF,r,r,r))
if(t!=="extensions")throw C.y(A.cG("Unexpected property '"+t+"' in metadata; only 'extensions' is allowed.",r,q,B.aF,r,r,r))}if(!v.V(d,p))return
s=v.h(d,p)
if(!w.b(s))throw C.y(A.cG("Invalid metadata.extensions: expected a JSON object.",r,q,B.aF,r,r,r))
for(w=J.aj(J.iE(s));w.t();){t=w.gC(w)
if(typeof t!="string"||!A.x2(t,!1))throw C.y(A.cG("Invalid metadata extension key '"+C.n(t)+"': must be a valid UAX #31 identifier.",r,q,B.aF,r,r,r))}},
aZI(d){var w,v,u,t,s=null,r="extensions"
if(d==null)return s
w=x.f
if(w.b(d)){v=J.P(d)
if(v.gae(d))return s
if(v.gD(d)===1&&v.V(d,r)){u=v.h(d,r)
if(u!=null)w=w.b(u)&&J.bG(u)
else w=!0
if(w)return s}}t=A.dy3(d)
return x.G.b(t)?t:s},
eNr(d,e){var w
A.U8(d)
A.U8(e)
if(d==null)return null
w=A.aZI(d)
return w},
dy3(d){var w,v,u
if(x.f.b(d)){w=J.d6(d)
if(J.zF(w.gbW(d),new A.dy4())){v=x.z
v=C.H(v,v)
for(w=w.gbV(d),w=w.gS(w);w.t();){u=w.gC(w)
v.m(0,C.be(u.a),A.dy3(u.b))}return C.kd(v,x.N,x.X)}v=x.z
v=C.H(v,v)
for(w=w.gbV(d),w=w.gS(w);w.t();){u=w.gC(w)
v.m(0,u.a,A.dy3(u.b))}w=x.X
return C.kd(v,w,w)}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.dy3(v.gC(v)))
return C.fI(w,x.X)}return d},
dy4:function dy4(){},
art:function art(d,e){this.a=d
this.b=e},
b0d:function b0d(d){this.a=d},
aE2:function aE2(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.$ti=k},
eun(d,e,f,g){var w,v,u=C.H(x.N,g.i("i6<0,j2>"))
for(w=f.length,v=0;v<f.length;f.length===w||(0,C.I)(f),++v)A.euo(u,d,e,f[v])
return u},
euo(d,e,f,g){var w,v,u=null,t="CATALOG_ERROR",s=g.a,r=d.h(0,s)
if(r!=null){if(r===g)return
throw C.y(A.kF("Surface '"+e+"' was given two catalogs with id '"+s+"'.",s,u,t,u,u))}w=g.f.c
v=A.GB(w,f)
if(!v)throw C.y(A.kF("Protocol version mismatch: cannot mix "+("catalog '"+s+"' ("+w+")")+" with surface version "+f+".",s,u,t,u,u))
d.m(0,s,g)},
aYm(d){var w,v,u
A:{w=x.f.b(d)
if(w&&J.zF(J.iE(d),new A.dxD())){w=C.H(x.N,x.z)
for(v=J.dl(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,C.be(u.a),A.aYm(u.b))}break A}if(w){w=x.X
w=C.H(w,w)
for(v=J.dl(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,A.aYm(u.b))}break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.aYm(v.gC(v)))
break A}w=d
break A}return w},
Uk:function Uk(d,e,f){this.a=d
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
bJG:function bJG(d,e){this.a=d
this.b=e},
bJH:function bJH(d,e){this.a=d
this.b=e},
bJI:function bJI(d,e){this.a=d
this.b=e},
bJJ:function bJJ(d){this.a=d},
dxD:function dxD(){},
aFi(d){var w,v,u,t,s,r=null
A:{w=d instanceof A.ic
v=r
if(w){v=d.a
u=v
u=C.hB(u)}else u=!1
if(u){t=w?v:d.a
u=t
break A}if(x.f.b(d)){u=J.eH(d,"valid")
s=d}else{s=r
u=!1}if(u){u=J.A(J.w(s,"valid"),!0)
break A}u=r
break A}return u},
ex1(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="error",j=e!=null&&e.length!==0
if(d instanceof A.ic){w=A.aFi(d)
w.toString
v=d.b
u=v!=null&&v.length!==0
if(w)t=u?v:l
else if(j)t=e
else{v=u?v:f
t=v}v=d.d
if(v==="warning"||v==="info"){v.toString
s=v}else s=w?l:k
return new A.ic(w,t,d.c,s)}if(x.f.b(d)&&J.eH(d,"valid")){w=A.aFi(d)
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
v=J.fG(n)
if(v.u(n,"warning")||v.u(n,"info")){n.toString
C.be(n)
s=n}else s=w?l:k
return new A.ic(w,t,o,s)}m=J.A(d,!0)
if(m)w=l
else w=j?e:f
return new A.ic(m,w,l,m?l:k)},
dTR(d){var w,v,u,t,s
A:{if(C.hB(d)){w=d
break A}v=d instanceof A.ic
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
C.km(w)
break A}if(typeof d=="string"){w=d.toLowerCase()==="true"
break A}if(typeof d=="number"){w=d!==0&&!isNaN(d)
break A}w=!1
break A}return w},
ic:function ic(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dSQ(d){var w
if(new C.t1(d).gD(0)!==1)return!1
w=$.eiH()
return w.b.test(d)},
bcX:function bcX(){},
bcY:function bcY(){},
aRY:function aRY(d){this.a=d
this.b=0},
MD(d,e,f,g){return new A.l3(f,d,e,g)},
cG(d,e,f,g,h,i,j){return new A.lY(i,C.fI(g,x.v),d,f,e,j,h)},
Ug(d,e,f,g,h,i){return new A.Uf(h,d,f,e,i,g)},
j0(d,e,f,g,h,i,j){return new A.mm(h,g,d,f,e,j,i)},
b0f(d,e,f,g,h){return new A.Uj(d,f,e,h,g)},
dXl(d,e,f,g,h,i){return new A.a3Z(h,d,f,e,i,g)},
kF(d,e,f,g,h,i){return new A.zH(e,d,g,f,i,h)},
arq(d,e,f,g,h,i,j){return new A.GW(i,e,d,g,f,j,h)},
et4(d){var w,v
for(w=0;w<10;++w){v=B.cJ_[w]
if(v.c===d)return v}return null},
p7(d,e,f,g,h,i,j){return new A.p6(e,h,d,g==null?e.c:g,f,j,i)},
CF(d,e,f,g,h,i,j,k){return new A.Ui(C.fI(g,x.N),j,C.fI(h,x.v),d,f,e,k,i)},
ars(d,e,f,g,h,i,j,k){return new A.a41(C.fI(g,x.N),j,C.fI(h,x.v),d,f,e,k,i)},
l3:function l3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
hU:function hU(d,e,f,g,h){var _=this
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
b0g:function b0g(d){this.a=d},
Uf:function Uf(d,e,f,g,h,i){var _=this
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
Uj:function Uj(d,e,f,g,h){var _=this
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
zH:function zH(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
GW:function GW(d,e,f,g,h,i,j){var _=this
_.Q=d
_.f=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
uJ:function uJ(d,e,f){this.c=d
this.a=e
this.b=f},
p6:function p6(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
Ui:function Ui(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.f=e
_.r=f
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k},
b09:function b09(d){this.a=d},
a41:function a41(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.f=e
_.r=f
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k},
b0c:function b0c(d){this.a=d},
rb:function rb(d,e,f){this.a=d
this.b=e
this.$ti=f},
lz:function lz(d,e){this.a=d
this.b=!1
this.$ti=e},
a40(d){var w=null,v="VALIDATION_FAILED"
if(d==null)throw C.y(A.cG("Missing required version field: A2UI payloads must declare a 'version' field; this SDK supports only "+A.dXm()+".",w,v,B.aF,w,w,w))
if(typeof d!="string")throw C.y(A.cG("A2UI payloads must have a string 'version' field (got "+J.b8(d).n(0)+").",w,v,B.aF,w,w,w))
return A.ejH(d)},
ejH(d){var w=null,v=A.dNj(d)
if(v!=null)return v
throw C.y(A.cG("Unsupported A2UI protocol version (Unsupported protocol version '"+d+"'); this SDK supports only "+A.dXm()+".",w,"VALIDATION_FAILED",B.aF,w,w,w))},
dNj(d){var w,v
for(w=0;w<3;++w){v=B.OK[w]
if(v.c===d)return v}return null},
b0b(d){var w,v,u,t,s,r,q,p,o=null,n=A.ePb(d)
if(n==null)return o
w=n.a
v=o
u=o
t=n.b
s=n.c
u=s
v=t
r=w
for(q=0;q<3;++q){p=B.OK[q]
if(p.d===r&&p.e===v&&p.f===u)return p}return o},
dXm(){return new C.aa(B.OK,new A.b0a(),x.hV).a3(0,", ")},
k_:function k_(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
b0a:function b0a(){},
elP(d,e,f){var w,v,u,t,s=x.z
s=C.H(s,s)
for(w=new C.bw(d,C.N(d).i("bw<1,2>")).gS(0);w.t();){v=w.d
u=v.a
t=v.b
s.m(0,u,new A.aAM(t,f,e).c0q())}return new A.b7m(C.kd(s,x.N,x.pk))},
esI(d,e,f){return new A.aAM(d,f,e)},
q6(d,e){var w,v,u,t,s,r
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v){u=d[v]
t=J.P(u)
s=t.h(u,"commonTypesRef")
if(s==null)s=t.h(u,"$ref")
if(typeof s=="string"&&D.b.cL(s,e))return!0
r=t.h(u,"description")
if(typeof r=="string"&&D.b.O(r,"REF:"))if(D.b.cL(D.c.gN(D.b.aC(r,4).split("|")),e))return!0}return!1},
eCv(d){var w,v,u=D.b.ck(d,"#")
if(u<=0)return null
w=D.b.Z(d,0,u)
v=D.b.aC(d,u)
if(!D.b.cL(w,"common_types.json"))return null
if(v!=="#"&&!D.b.O(v,"#/"))return null
return v},
eEn(d){var w,v=J.w(d,"properties")
if(x.f.b(v)){w=J.P(v)
w=w.h(v,"condition")!=null&&w.h(v,"message")!=null}else w=!1
return w},
eEo(d){var w,v=J.w(d,"properties")
if(x.f.b(v)){w=J.P(v)
w=w.h(v,"componentId")!=null&&w.h(v,"path")!=null}else w=!1
return w},
dxU(d,e){var w,v,u,t,s,r,q,p,o,n,m=null
if(e==="#")return d
if(!D.b.O(e,"#/"))return m
for(w=D.b.aC(e,2).split("/"),v=w.length,u=x.j,t=x.f,s=d,r=0;r<v;++r){q=w[r]
p=C.a7(q,"~1","/")
o=C.a7(p,"~0","~")
if(t.b(s)){p=J.d6(s)
if(!p.V(s,o))return m
s=p.h(s,o)}else if(u.b(s)){n=C.b9(o,m)
if(n==null||n<0||n>=J.aq(s)||D.m.n(n)!==o)return m
s=J.w(s,n)}else return m}return s},
uF:function uF(){},
wq:function wq(){},
w1:function w1(d){this.a=d},
DK:function DK(d,e){this.a=d
this.b=e},
b7m:function b7m(d){this.a=d},
aAM:function aAM(d,e,f){this.a=d
this.b=e
this.c=f},
byi:function byi(d,e,f){this.a=d
this.b=e
this.c=f},
hy(d,e){return new A.ab0(d,e)},
dSx(d){var w,v=Math.max(0,d.a),u=Math.min(1114111,d.b)
if(v>u)return B.mj
if(u<55296||v>57343)return C.a([new A.fK(v,u)],x.I)
w=C.a([],x.I)
if(v<55296)w.push(new A.fK(v,55295))
if(u>57343)w.push(new A.fK(57344,u))
return w},
a30(d){var w,v,u,t,s,r,q=x.I,p=C.a([],q)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v)D.c.v(p,A.dSx(d[v]))
if(p.length===0)return B.mj
D.c.b9(p,new A.dAd())
u=C.a([D.c.gN(p)],q)
for(t=1;t<p.length;++t){s=p[t]
r=D.c.gal(u)
q=r.b
if(s.a<=q+1){w=s.b
if(w>q)u[u.length-1]=new A.fK(r.a,w)}else u.push(s)}return u},
dx9(d){var w,v,u,t,s,r,q=C.G(d,x.T)
q.push(B.aRW)
w=A.a30(q)
v=C.a([],x.I)
for(q=w.length,u=0,t=0;t<w.length;w.length===q||(0,C.I)(w),++t){s=w[t]
r=s.a
if(r>u)D.c.v(v,A.dSx(new A.fK(u,r-1)))
u=s.b+1
if(u>1114111)break}if(u<=1114111)D.c.v(v,A.dSx(new A.fK(u,1114111)))
return v},
dBn(d,e){var w
if(J.bG(d))return e
if(J.bG(e))return d
w=C.G(d,x.T)
D.c.v(w,e)
return A.a30(w)},
e8H(d,e){var w,v,u,t=J.P(d),s=J.P(e),r=0,q=0
for(;;){if(!(r<t.gD(d)&&q<s.gD(e)))break
w=t.h(d,r)
v=s.h(e,q)
u=v.b
if(w.a<=u&&v.a<=w.b)return!0
if(w.b<u)++r
else ++q}return!1},
e8_(d){var w=d.charCodeAt(0),v=!0
if(!(w>=48&&w<=57))if(!(w>=65&&w<=70))v=w>=97&&w<=102
return v},
eEl(d){var w=d.charCodeAt(0)
return w>=48&&w<=57},
eyn(d){var w,v,u=C.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v)u.push(C.f4(d[v]))
return new A.cpH(u)},
b_4(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.xx||d instanceof A.qd||d instanceof A.w5){w=!0
break A}if(d instanceof A.qh){w=!1
break A}v=d instanceof A.ue
u=m
if(v){u=d.b
w=u
w=w instanceof A.j6}else w=!1
if(w){w=A.b_4(v?u:d.b)
break A}t=d instanceof A.xq
s=m
if(t){s=d.a
w=s
w=x.j.b(w)}else w=!1
if(w){w=D.c.cH(t?s:d.a,A.ecm())
break A}r=d instanceof A.vo
q=m
if(r){q=d.a
w=q
w=x.j.b(w)}else w=!1
if(w){w=D.c.aP(r?q:d.a,A.ecm())
break A}p=m
w=!1
if(d instanceof A.uG){o=d.b
if(v)w=u
else{u=d.a
w=u
v=!0}w=w instanceof A.j6
p=o}if(w){n=v?u:d.a
w=p===0||A.b_4(n)
break A}w=m}return w},
aZW(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
A:{if(d instanceof A.xx||d instanceof A.qd||d instanceof A.w5){w=B.mj
break A}v=d instanceof A.qh
u=i
if(v){u=d.a
w=u
w=x.j.b(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}s=d instanceof A.ue
r=i
if(s){r=d.b
w=r
w=w instanceof A.j6}else w=!1
if(w){w=A.aZW(s?r:d.b)
break A}q=d instanceof A.vo
p=i
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){o=q?p:d.a
w=D.c.cf(o,B.mj,new A.dGm())
break A}w=!1
if(d instanceof A.uG){n=d.c
if(s)w=r
else{r=d.a
w=r
s=!0}w=w instanceof A.j6
m=n}else m=i
if(w){l=s?r:d.a
w=m===0?B.mj:A.aZW(l)
break A}k=d instanceof A.xq
j=i
if(k){j=d.a
w=j
w=x.j.b(w)}else w=!1
if(w){w=A.eCG(k?j:d.a)
break A}w=i}return w},
eCG(d){var w,v,u,t
for(w=d.length,v=B.mj,u=0;u<w;++u){t=d[u]
v=A.dBn(v,A.aZW(t))
if(!A.b_4(t))break}return v},
aqt(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
A:{if(d instanceof A.xx||d instanceof A.qd||d instanceof A.w5){w=B.mj
break A}v=d instanceof A.qh
u=h
if(v){u=d.a
w=u
w=x.j.b(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}s=d instanceof A.ue
r=h
if(s){r=d.b
w=r
w=w instanceof A.j6}else w=!1
if(w){w=A.aqt(s?r:d.b)
break A}q=d instanceof A.xq
p=h
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){o=q?p:d.a
w=D.c.cf(o,B.mj,new A.dES())
break A}n=d instanceof A.vo
m=h
if(n){m=d.a
w=m
w=x.j.b(w)}else w=!1
if(w){l=n?m:d.a
w=D.c.cf(l,B.mj,new A.dET())
break A}w=!1
if(d instanceof A.uG){k=d.c
if(s)w=r
else{r=d.a
w=r
s=!0}w=w instanceof A.j6
j=k}else j=h
if(w){i=s?r:d.a
w=j===0?B.mj:A.aqt(i)
break A}w=h}return w},
dyS(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.xx||d instanceof A.qh||d instanceof A.qd){w=!1
break A}v=d instanceof A.ue
u=m
if(v){t=d.b
u=t}else t=m
if(!v){v=d instanceof A.w5
if(v){t=d.b
w=t
w=w instanceof A.j6
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dyS(u)
break A}s=d instanceof A.xq
r=m
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aP(s?r:d.a,A.ecl())
break A}q=d instanceof A.vo
p=m
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aP(q?p:d.a,A.ecl())
break A}w=!1
if(d instanceof A.uG){o=d.c
if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.j6
n=o}else n=m
if(w){u=v?t:d.a
w=n==null||A.dyS(u)
break A}w=m}return w},
dyP(d){var w,v,u,t,s,r,q,p,o=null
A:{if(d instanceof A.xx||d instanceof A.qh||d instanceof A.qd){w=!1
break A}v=d instanceof A.ue
u=o
if(v){t=d.b
u=t}else t=o
if(!v){v=d instanceof A.w5
if(v){t=d.b
w=t
w=w instanceof A.j6
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dyP(u)
break A}s=d instanceof A.xq
r=o
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aP(s?r:d.a,A.ecj())
break A}q=d instanceof A.vo
p=o
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aP(q?p:d.a,A.ecj())
break A}if(d instanceof A.uG){if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.j6}else w=!1
if(w){u=v?t:d.a
w=d.c
w=(w==null||w>1)&&A.dyS(u)||A.dyP(u)
break A}w=o}return w},
dBo(d){var w
for(w=d;w instanceof A.ue;)w=w.b
return w},
eBW(d){var w,v,u,t,s,r=C.a([],x.dX)
for(w=d.length,v=0;v<w;++v)r.push(A.aZW(A.dBo(d[v])))
for(u=0;u<r.length;u=t)for(t=u+1,s=t;s<r.length;++s)if(A.e8H(r[u],r[s]))return!0
return!1},
dyQ(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.xx||d instanceof A.qh||d instanceof A.qd){w=!1
break A}v=d instanceof A.ue
u=m
if(v){t=d.b
u=t}else t=m
if(!v){v=d instanceof A.w5
if(v){t=d.b
w=t
w=w instanceof A.j6
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dyQ(u)
break A}s=d instanceof A.xq
r=m
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aP(s?r:d.a,A.eck())
break A}q=d instanceof A.vo
p=m
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aP(q?p:d.a,A.eck())
break A}w={}
o=w.a=w.b=null
n=!1
if(d instanceof A.uG){w.b=d.c
if(v)n=t
else{t=d.a
n=t
v=!0}n=n instanceof A.j6}if(n){w.a=v?t:d.a
w=new A.dyR(w).$0()
break A}w=o}return w},
eCH(d){var w,v,u,t,s,r
for(w=d.length,v=0;v<w;++v){u=A.dBo(d[v])
if(!(u instanceof A.uG)||u.c!=null)continue
t=A.aqt(u.a)
for(s=v+1;s<w;++s){r=A.dBo(d[s])
if(r instanceof A.uG&&r.c==null)if(A.e8H(t,A.aqt(r.a)))return!0
if(!A.b_4(d[s]))break}}return!1},
dSG(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.xx||d instanceof A.qh||d instanceof A.qd){w=!1
break A}v=d instanceof A.ue
u=m
if(v){t=d.b
u=t}else t=m
w=!0
if(!v){v=d instanceof A.w5
if(v){t=d.b
s=t
s=s instanceof A.j6
if(s)u=t}else s=!1
if(!s)if(d instanceof A.uG){if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.j6
if(w)u=v?t:d.a}else w=!1}if(w){w=A.dSG(u)
break A}r=d instanceof A.vo
q=m
if(r){q=d.a
w=q
w=x.j.b(w)}else w=!1
if(w){w=D.c.aP(r?q:d.a,A.eci())
break A}p=d instanceof A.xq
o=m
if(p){o=d.a
w=o
w=x.j.b(w)}else w=!1
if(w){n=p?o:d.a
w=A.eCH(n)||D.c.aP(n,A.eci())
break A}w=m}return w},
eJd(d,e){if(new C.t1(d).gD(0)>256)return B.arX
if(A.dyP(e))return B.dGm
if(A.dyQ(e))return B.dGj
if(A.dSG(e))return B.dGl
return null},
eHy(d){var w,v,u,t,s,r,q
if(new C.t1(d).gD(0)>256)return new A.Yz(!1,B.arX,"Pattern length ("+new C.t1(d).gD(0)+" code points) exceeds maximum of 256")
w=null
try{u=C.G(new C.t1(d),x.mO.i("K.E"))
t=A.eyn(u)
s=t.a2a()
if(t.b<t.a.length)C.aF(A.hy("Unexpected token '"+C.n(t.cl())+"'",t.b))
w=s}catch(r){u=C.a2(r)
if(u instanceof A.ab0){v=u
return new A.Yz(!1,B.dGk,v.a)}else throw r}q=A.eJd(d,w)
if(q!=null)return new A.Yz(!1,q,null)
return new A.Yz(!0,null,null)},
eJm(d){var w,v,u,t,s,r,q,p=null,o="EXPRESSION_ERROR",n=$.egV(),m=n.H(0,d)
if(m!=null){n.m(0,d,m)
return m}u=A.eHy(d)
if(!u.a){t=u.c.c
n=u.d
s=n==null
r=!s?": "+n:""
if(s)n=t
throw C.y(A.j0("Invalid or unsafe regex pattern ["+t+"]"+r,p,o,n,"regex",p,p))}w=null
try{w=C.V(d,!0,!1,!1,!0)}catch(q){n=C.a2(q)
if(x.lW.b(n)){v=n
throw C.y(A.j0("Invalid or unsafe regex pattern [UNSUPPORTED_SYNTAX]: "+J.Ud(v),p,o,J.Ud(v),"regex",p,p))}else throw q}if(n.a>=256)n.H(0,new C.bs(n,C.N(n).i("bs<1>")).gN(0))
n.m(0,d,w)
return w},
fK:function fK(d,e){this.a=d
this.b=e},
Uq:function Uq(d,e){this.a=d
this.b=e},
j6:function j6(){},
xx:function xx(){},
qh:function qh(d){this.a=d},
ue:function ue(d){this.b=d},
w5:function w5(d){this.b=d},
qd:function qd(){},
xq:function xq(d){this.a=d},
vo:function vo(d){this.a=d},
uG:function uG(d,e,f){this.a=d
this.b=e
this.c=f},
PQ:function PQ(d,e,f){this.c=d
this.a=e
this.b=f},
Yz:function Yz(d,e,f){this.a=d
this.c=e
this.d=f},
ab0:function ab0(d,e){this.a=d
this.b=e},
dAd:function dAd(){},
cpH:function cpH(d){this.a=d
this.b=0},
dGm:function dGm(){},
dES:function dES(){},
dET:function dET(){},
dyR:function dyR(d){this.a=d},
dT0(d){var w=D.b.cI(D.b.q(d),C.V("^[vV]",!0,!1,!1,!1),""),v=D.b.ck(w,C.V("[-+]",!0,!1,!1,!1)),u=v===-1?w.length:v,t=D.b.Z(w,0,u)
return C.a7(t,"_",".")+D.b.aC(w,u)},
a32(d){var w,v,u,t,s,r=null,q=$.eic().bp(A.dT0(d))
if(q==null)return r
w=q.b
v=w[1]
v.toString
v=C.eW(v,r,r)
u=w[2]
u.toString
u=C.eW(u,r,r)
t=w[3]
if(t==null)t=0
else{t=t
t.toString
t=C.eW(t,r,r)}s=w[4]
s=s==null?r:C.a(s.split("."),x.s)
if(s==null)s=D.r
w=w[5]
w=w==null?r:C.a(w.split("."),x.s)
return new A.cAt(v,u,t,s,w==null?D.r:w)},
e6W(d){var w,v,u,t,s=A.a32(d)
if(s==null)return null
w=s.c
if(w===0&&s.d.length===0&&s.e.length===0)return""+s.a+"."+s.b
v=s.d
u=v.length===0?"":"-"+D.c.a3(v,".")
v=s.e
t=v.length===0?"":"+"+D.c.a3(v,".")
return""+s.a+"."+s.b+"."+w+u+t},
GB(d,e){var w,v,u,t,s,r
if(e.length===0)return!1
if(d==null){w=A.a32(e)
return w!=null&&w.a<1}if(d.length===0)return!1
v=A.e6W(d)
u=A.e6W(e)
if(v!=null&&u!=null){if(v===u)return!0
t=B.cUo.h(0,u)
t=t==null?null:t.k(0,v)
if(t===!0)return!0
t=A.a32(d)
t.toString
s=A.a32(e)
s.toString
t=t.a
return t>=1&&t===s.a}r=A.dT0(d)
return r.length!==0&&r===A.dT0(e)},
dTV(d,e){var w,v,u=A.a32(d),t=A.a32(e)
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
return A.eCw(u.d,t.d)},
ePb(d){var w=A.a32(d)
if(w==null)return null
return new C.aH(w.a,w.b,w.c)},
eCw(d,e){var w,v,u,t=d.length,s=t===0
if(s||e.length===0){s=s?1:0
return s-(e.length===0?1:0)}w=e.length
t=t<w?t:w
for(v=0;v<t;++v){u=A.eCx(d[v],e[v])
if(u!==0)return u}return d.length-e.length},
eCx(d,e){var w,v=$.ei_().b,u=v.test(d),t=v.test(e)
if(u&&t){v=d.length
w=e.length
if(v!==w)return v-w
return D.b.ab(d,e)}if(u)return-1
if(t)return 1
return D.b.ab(d,e)},
cAt:function cAt(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aFd:function aFd(){},
aFe:function aFe(){},
ex2(d){var w,v,u,t,s=C.H(x.e,x.op)
for(w=0;w<2;++w){v=d[w]
for(u=v.gar0(),u=u.gS(u);u.t();){t=u.gC(u)
if(s.V(0,t))throw C.y(C.hf(v,"adapters","More than one adapter serves "+t.c+"."))
s.m(0,t,v)}}return s},
Rz:function Rz(){},
bT4:function bT4(d){this.a=d},
bT5:function bT5(){},
xK:function xK(){},
VG:function VG(d,e,f,g,h,i,j,k){var _=this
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
VR:function VR(d,e){this.b=d
this.a=e},
V0:function V0(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a49:function a49(d,e){this.b=d
this.a=e},
e0q(d,e,f,g,h,i,j,k){var w=x.N,v=C.G(e,k.i("i6<0,j2>")),u=A.ex2(B.ckX),t=x.it,s=C.a([],k.i("q<rb<tb<0>>>")),r=C.a([],x.eE),q=C.a([],x.ow),p=C.a([],x.ec)
return new A.ayl(new A.aE2(C.H(w,k.i("tb<0>")),C.H(w,t),C.H(w,t),new A.lz(s,k.i("lz<tb<0>>")),new A.lz(r,x.cj),new A.lz(q,x.aK),new A.lz(p,x.bo),k.i("aE2<0>")),v,f,new A.bT4(u),j,C.H(x.gA,k.i("XQ<0,j2>")),C.H(w,x.au),C.H(w,x.co),h,!1,k.i("ayl<0>"))},
eqe(d,e,f,g){var w,v,u,t,s,r,q,p=C.a([],g.i("q<i6<0,j2>>"))
for(w=d.length,v=x.h,u=0;u<w;++u){t=d[u]
s=t.y
r=J.bC(s.gev(s),A.eOG(),v).bm(0)
s=t.x
q=t.z
p.push(A.el_(J.ka(s.gev(s)),t.r,t.blW(s.gev(s),r,q),t.e,r,t.a,t.w,t.ay,t.ax,t.f,t.b,t.c,q,t.d,t.$ti.c,v))}p=A.e0q(null,p,e,null,null,!1,f,g)
p.cx=!0
return p},
e0r(d,e,f){var w,v,u,t,s=A.boA(e,"surfaceId"),r=A.boA(e,"functionCallId")
if(!(d instanceof A.lY))return d.jX(r,s)
w=null
v=null
if(d.r.length===0){u=A.eqi(d,e,f,s)
if(u!=null){w=C.a([u.a],x.w)
v=u.b}}t=d.f
return d.pZ(w,r,t==null?v:t,s)},
eqi(d,e,f,g){var w,v,u,t,s,r,q,p,o="invalid_value",n="missing_field",m=d.f,l=x.f.b(e)
if(l&&m!=null&&D.b.O(m,"/")&&!D.b.k(D.b.aC(m,1),"/")){w=D.b.aC(m,1)
w=C.a7(w,"~1","/")
v=C.a7(w,"~0","~")
if(J.eH(e,v))return new C.X(new A.l3("messages."+f+"."+v,o,d.a,g),m)}if(l&&D.b.k(d.a,"version")){l=J.eH(e,"version")?o:n
return new C.X(new A.l3("messages."+f+".version",l,d.a,g),"/version")}l=d.a
u=$.ef6().bp(l)
if(u!=null){w=u.b
t=w[2]
t.toString
w=w[1]
return new C.X(new A.l3("messages."+f+"."+C.n(w)+"."+t,n,l,g),"/"+C.a7(t,".","/"))}s=$.ef5().bp(l)
if(s!=null){r=s.b[1]
q=C.a(r.split("."),x.s)
p=q.length>1?"/"+C.c3(q,1,null,x.N).a3(0,"/"):"/"+r
return new C.X(new A.l3("messages."+f+"."+r,"type_mismatch",l,g),p)}return null},
boA(d,e){var w,v,u,t=x.f
if(!t.b(d))return null
for(w=J.aj(J.hp(d));w.t();){v=w.gC(w)
if(t.b(v)){u=J.w(v,e)
if(typeof u=="string"&&u.length!==0)return u}}return null},
e0t(d){var w,v=null
A:{if(d instanceof A.a4a){w=d.a
break A}if(x.j.b(d)){w=d
break A}w=C.aF(A.cG("Invalid JSON: Payload must be an envelope, a list of envelopes, or a {messages: [...]} wrapper; got "+J.b8(d).n(0)+".",v,"VALIDATION_FAILED",B.aF,v,v,v))}return w},
e0u(d,e,f){var w,v,u,t=A.eqg(d),s="/components/"+e,r=d.r,q=r.length
if(q!==0){w=C.a([],x.w)
for(v=0;v<q;++v)w.push(r[v].aaZ(f))
u=w}else{r=t.length===0?s:t
u=C.a([new A.l3(r,"invalid_value",d.a,f)],x.w)}return d.ari(u,s+t,f)},
eqg(d){var w,v,u,t,s,r=C.au(x.N)
for(w=d.r,v=w.length,u=0;u<v;++u){t=w[u].a
if(t!=="/"&&D.b.O(t,"/"))r.E(0,t)}if(r.a===1)return r.gd_(0)
s=d.f
if(s!=null&&s!=="/"&&D.b.O(s,"/"))return s
return""},
eqh(d,e,f){var w,v="metadata",u="@metadata",t=!e.k(0,v)
if(t){w=J.d6(d)
w=w.V(d,u)&&w.V(d,v)}else w=!1
if(w)throw C.y(A.cG("Component '"+f+"' cannot specify both '@metadata' and legacy 'metadata'.",null,"VALIDATION_FAILED",B.aF,null,"/@metadata",null))
w=J.d6(d)
if(w.V(d,u))return new C.X(u,w.h(d,u))
if(t&&w.V(d,v))return new C.X(v,w.h(d,v))
return D.arE},
eqj(d,e,f,g,h,i){var w,v,u,t,s,r,q="@accessibility",p="accessibility",o="@checks",n="checks",m="catalogId",l="metadata",k=J.d6(d)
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
for(k=k.gbV(d),k=k.gS(k);k.t();){s=k.gC(k)
r=s.a
if(!t.k(0,r))u.m(0,r,s.b)}u.m(0,"component",i)
if(f!=null)u.m(0,"@catalogId",f)
if(g!=null)u.m(0,"@metadata",g)
if(w!=null)u.m(0,q,w)
if(v!=null)u.m(0,o,v)
return u},
eqf(d,e,f){var w,v="The data binding ",u=null,t="VALIDATION_FAILED",s=J.P(d)
if(typeof s.h(d,"@path")!="string")throw C.y(A.cG(v+e+" has a non-string '@path'.",u,t,B.aF,u,f+"/@path",u))
for(s=J.aj(s.gbW(d));s.t();){w=s.gC(s)
if(J.A(w,"@path"))continue
s=C.n(w)
throw C.y(A.cG(v+e+" has a field '"+s+"', and a data binding holds only '@path'.",u,t,B.aF,u,f+"/"+C.n(typeof w=="string"?A.e0s(w):w),u))}},
e0s(d){var w=C.a7(d,"~","~0")
return C.a7(w,"/","~1")},
eqk(d,e,f,g,h){var w,v,u=null,t="VALIDATION_FAILED"
if(d!=="@index")throw C.y(A.cG(g+y.u,u,t,B.aF,u,h,u))
if(J.eH(f,"catalogId"))throw C.y(A.cG(g+y.N,u,t,B.aF,u,h+"/catalogId",u))
for(w=J.aj(e.gbW(e));w.t();){v=w.gC(w)
if(v!=="offset"){w=A.e0s(v)
throw C.y(A.cG(g+" has unknown argument '"+v+"'; '@index' takes only 'offset'.",u,t,B.aF,u,h+"/args/"+w,u))}}},
exZ(d){return new A.a12(d.a,d.b,d.c,d.d,d.e,d.f,d.r)},
ayl:function ayl(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
boO:function boO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
boL:function boL(d){this.a=d},
boN:function boN(d,e,f){this.a=d
this.b=e
this.c=f},
boM:function boM(d,e,f){this.a=d
this.b=e
this.c=f},
boB:function boB(d){this.a=d},
boz:function boz(){},
boH:function boH(){},
boK:function boK(){},
bos:function bos(d,e){this.a=d
this.b=e},
bou:function bou(d,e){this.a=d
this.b=e},
bov:function bov(d,e,f){this.a=d
this.b=e
this.c=f},
bot:function bot(d){this.a=d},
boD:function boD(d){this.a=d},
boE:function boE(d){this.a=d},
boC:function boC(d){this.a=d},
boy:function boy(d){this.a=d},
box:function box(d){this.a=d},
boI:function boI(d){this.a=d},
bop:function bop(d,e){this.a=d
this.b=e},
boq:function boq(d,e){this.a=d
this.b=e},
bor:function bor(d){this.a=d},
boo:function boo(d,e,f){this.a=d
this.b=e
this.c=f},
bon:function bon(d,e,f){this.a=d
this.b=e
this.c=f},
boF:function boF(){},
boG:function boG(d,e){this.a=d
this.b=e},
boJ:function boJ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bow:function bow(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
elH(d){return new A.b7g(d)},
dYJ(d,e){var w,v,u=null,t=e.c,s=e.b
if(t instanceof A.p6){w=t.e
v=w==null?d.a:u
v=A.CG(s,e.r,w,e.a,u,v)
s=v}else s=A.CG(s,e.r,u,e.a,u,d.a)
return s},
b7f:function b7f(d,e,f){this.a=d
this.b=e
this.c=f},
b7g:function b7g(d){this.a=d},
e0D(d,e,f,g,h,i,j,k,l){var w=C.a([],x.lL),v=C.a([],x.u),u=A.qY(h,null,x.G),t=k==null?A.qY(null,null,x.b):k
return new A.j3(d,e,f,g,i,j,u,t,new A.c_U(w),v,l.i("j3<0>"))},
dLd(d,e){if(d==null?e==null:d===e)return!0
if(typeof d=="string"&&typeof e=="string")return!1
if(typeof d=="number"&&typeof e=="number")return!1
if(C.hB(d)&&C.hB(e))return!1
if(d instanceof A.lG&&e instanceof A.lG)return d.u(0,e)
if(d instanceof A.nG&&e instanceof A.nG)return d.u(0,e)
return!1},
dAP(d){var w,v,u
if(d instanceof A.j3)return d.aE()
if(d instanceof A.nG)return d.aE()
if(d instanceof A.lG)return A.dAP(d.a)
if(x.gY.b(d))return"<Action>"
if(x.j.b(d)){w=J.bC(d,A.eJo(),x.X)
w=C.G(w,w.$ti.i("at.E"))
return w}if(x.f.b(d)){w=C.H(x.N,x.X)
for(v=J.dl(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,C.be(u.a),A.dAP(u.b))}return w}return d},
eGs(d,e){var w,v,u,t,s
if(d===e)return!0
w=J.P(d)
v=e.a
u=J.P(v)
if(w.gD(d)!==u.gD(v))return!1
for(w=w.gbV(d),w=w.gS(w);w.t();){t=w.gC(w)
s=t.a
if(!u.V(v,s)||!A.dLd(t.b,u.h(v,s)))return!1}return!0},
Xy:function Xy(d,e,f){this.c=d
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
c_U:function c_U(d){this.a=d},
dYX(d,e,f,g,h,i,j){var w=null,v=x.N
return new A.l7(d,e,g,i,w,C.au(v),w,new A.aeF(256,w,C.H(v,x.dI)),f,j,w,w,w,w,!1,!1,w)},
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
return new A.l7(d,e,l,o,t,s==null?C.au(x.N):s,h,g,f,a1,q,k,u,v,n,m,w)},
rE(d){var w,v,u,t,s=null
if(x.P.b(d))return d
w=C.H(x.N,x.z)
for(v=J.dl(d),v=v.gS(v);v.t();){u=v.gC(v)
t=u.a
if(typeof t!="string")throw C.y(A.cG("Dynamic map keys must be Strings, got "+J.b8(t).n(0)+".",s,"VALIDATION_FAILED",B.aF,s,s,s))
w.m(0,t,u.b)}return w},
dYY(d,e){var w=d.d,v=w.lP()
if(v!=null)v.r=w.x
w.w===$&&C.f()
if(d.e)return e?B.nZ:null
if(d.f)return e?B.fe:null
w=d.c
v=w.lP()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.f()
return w},
dZ_(d,e,f){var w=d.b,v=w.lP()
if(v!=null)v.r=w.x
w.w===$&&C.f()
if(d.c)return f?B.nZ:null
if(d.d)return e?B.fe:null
w=d.a
v=w.lP()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.f()
if(x.a.b(w))return w.gB(w)
return w},
dOe(d,e){var w,v,u,t,s
if(d==null?e==null:d===e)return!0
if(typeof d=="number"&&typeof e=="number"&&isNaN(d)&&isNaN(e))return!0
w=x.j
if(w.b(d)&&w.b(e)){w=J.P(d)
v=J.P(e)
if(w.gD(d)!==v.gD(e))return!1
for(u=0;u<w.gD(d);++u)if(!A.dOe(w.h(d,u),v.h(e,u)))return!1
return!0}w=x.f
if(w.b(d)&&w.b(e)){w=J.P(d)
v=J.P(e)
if(w.gD(d)!==v.gD(e))return!1
for(w=w.gbV(d),w=w.gS(w);w.t();){t=w.gC(w)
s=t.a
if(!v.V(e,s)||!A.dOe(t.b,v.h(e,s)))return!1}return!0}return J.A(d,e)},
dOf(d){var w,v,u,t,s,r
if(x.f.b(d)){w=J.d6(d)
v=x.N
u=J.bC(w.gbW(d),new A.b8B(),v).bm(0)
D.c.ew(u)
v=C.H(v,x.X)
for(t=u.length,s=0;s<u.length;u.length===t||(0,C.I)(u),++s){r=u[s]
v.m(0,r,A.dOf(w.h(d,r)))}return v}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.dOf(v.gC(v)))
return w}return d},
dOd(d,e,f){return D.U.bi(C.a5(["name",d,"catalogId",e,"args",A.dOf(f)],x.N,x.X),null)},
dYZ(d,e){var w=null
if(A.dOg(e))return
throw C.y(A.j0("Arguments to '"+d+"' are not valid JSON, so the call cannot be sent to the agent.",w,"EXPRESSION_ERROR",w,d,w,w))},
dOg(d){var w
try{D.U.bi(d,null)
return!0}catch(w){if(C.a2(w) instanceof C.WV)return!1
else throw w}},
au5(d){var w,v
A:{if(x.j.b(d)){w=C.fI(J.bC(d,A.eK1(),x.z),x.X)
break A}if(x.G.b(d)){w=x.z
w=C.kd(J.ml(d,new A.b8F(),w,w),x.N,x.X)
break A}if(x.f.b(d)){w=x.z
v=x.X
v=C.kd(J.ml(d,new A.b8G(),w,w),v,v)
w=v
break A}w=d
break A}return w},
eCI(d){return A.ze(d,B.fe)},
ze(d,e){if(d===e)return!0
if(x.j.b(d))return J.jq(d,new A.dxj(e))
if(x.f.b(d))return J.jq(J.hp(d),new A.dxk(e))
return!1},
dBy(d){var w,v,u
if(d===B.fe||d===B.nZ)return null
if(!A.ze(d,B.fe)&&!A.ze(d,B.nZ))return d
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.dBy(v.gC(v)))
return w}if(x.G.b(d)){w=C.H(x.N,x.X)
for(v=J.dl(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,A.dBy(u.b))}return w}if(x.f.b(d)){w=x.X
w=C.H(w,w)
for(v=J.dl(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,A.dBy(u.b))}return w}return d},
exQ(d,e){return new A.a0N(d,e)},
dVt(d){var w=d
for(;;){if(!(w instanceof A.Qj))break
w=w.a}return w},
dHK(d){var w=A.dVt(d)
return w instanceof A.mm&&w.r===B.Qu},
eJW(d,e,f,g,h,i,j){var w,v=null,u=A.b0b(d.x),t=j==null?v:j.ch,s=d.gbVi(),r=$.dWN()
C.h8(d)
w=r.a.get(d)
if(w==null){w=d.b
w=w==null?v:w.a
w=new A.aeF(d.at,w,C.H(x.N,x.dI))
r.m(0,d,w)
r=w}else r=w
return A.a6o(d.z,new A.dFu(d),e,r,s,"\x00inherit",v,g,new A.dFv(d),t===!0,!1,h,i,j,v,u,v)},
e9J(d,e,f){var w,v=null,u="EXPRESSION_ERROR"
if(!D.b.O(e,"@"))if(f.ch){w=A.j0("Function '"+e+y.Y,v,u,B.Qu,e,v,v)
throw C.y(w)}if(d.f===!0&&!f.ay){w=f.ch?B.Qu:v
throw C.y(A.j0("Function '"+e+"' requires user activation context to execute.",v,u,w,e,v,v))}},
Vc(d){return new A.b69(d)},
dNS(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=null,m=d.y.h(0,e)
if(m==null)throw C.y(A.arq("Function not found: "+e,d.a,n,"CATALOG_ERROR",n,e,n))
A.e9J(m,e,g)
s=A.dTS(m.c,f)
w=x.G.b(s)&&s!==f?C.bT(s,x.N,x.z):f
r=A.dYj(d,m,w)
q=J.P(r)
if(q.gby(r))throw C.y(A.j0("Validation failed for function '"+e+"' in catalog '"+d.a+"': "+q.dL(r,new A.b6a(),x.N).a3(0,"; "),n,"EXPRESSION_ERROR",w,e,n,n))
p=g.ax
g.ax=!1
q=g.y
v=q!=null&&q.ab(0,B.bT)>=0&&!D.b.O(e,"@")?g.SI(d.a,A.Vc(d)):g
if(!p)return m.a6V(w,v)
try{q=m.a6V(w,v)
return q}catch(o){u=C.a2(o)
t=C.am(o)
q=A.exQ(u,t)
throw C.y(q)}},
el4(d,e){var w,v,u=$.ei7()
C.h8(d)
w=u.a.get(d)
if(w==null){w=new C.qA(x.gq)
u.m(0,d,w)}u=J.P(w)
v=u.h(w,e)
if(v==null){v=A.el3(d,e)
u.m(w,e,v)
u=v}else u=v
return u},
el1(d,e){var w,v,u=$.egE()
C.h8(d)
w=u.a.get(d)
if(w==null){w=new C.qA(x.gq)
u.m(0,d,w)}u=J.P(w)
v=u.h(w,e)
if(v==null){v=A.dKV(e.c,d.gaaV(),d.gK3(),null)
u.m(w,e,v)
u=v}else u=v
return u},
el3(d,e){var w,v=A.el1(d,e),u=$.dWM()
C.h8(e)
w=u.a.get(e)
if(w!=null&&w.gby(w))v=A.el5(v,w)
u=d.f.ab(0,B.bT)
if(u<0)return v
return x.G.a(A.dNR(v))},
el5(d,e){var w,v,u,t,s,r,q,p,o="properties",n=J.w(d,o)
if(!x.G.b(n))return d
w=x.N
v=x.X
u=C.ca(d,w,v)
t=C.H(w,v)
for(s=J.dl(n),s=s.gS(s);s.t();){r=s.gC(s)
q=r.a
p=e.k(0,q)
r=r.b
t.m(0,q,p?C.a5(["anyOf",[r,B.Qq]],w,v):r)}u.m(0,o,t)
return u},
dYj(d,e,f){var w,v,u=C.H(x.N,x.X)
for(w=J.dl(f),w=w.gS(w);w.t();){v=w.gC(w)
u.m(0,v.a,A.dNQ(v.b))}return A.el2(d,e,u)},
el2(d,e,f){var w,v,u,t,s,r,q,p,o,n="required",m=x.N,l=C.au(m)
for(w=C.N(f).i("bw<1,2>"),v=new C.bw(f,w).gS(0);v.t();){u=v.d
if(u.b==null)l.E(0,u.a)}t=A.el4(d,e)
if(l.a===0)return A.aBT(t,f,!1)
s=J.w(t,n)
v=x.X
r=C.ca(t,m,v)
if(x.j.b(s)){q=[]
for(p=J.aj(s);p.t();){o=p.gC(p)
if(!l.k(0,o))q.push(o)}r.m(0,n,q)}m=C.H(m,v)
for(l=new C.bw(f,w).gS(0);l.t();){u=l.d
w=u.b
if(w!=null)m.m(0,u.a,w)}return A.aBT(r,m,!1)},
dNQ(d){var w,v,u
A:{if(d instanceof A.ic){w=d.aE()
break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.dNQ(v.gC(v)))
break A}if(x.G.b(d)){w=C.H(x.N,x.X)
for(v=J.dl(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,A.dNQ(u.b))}break A}w=d
break A}return w},
dNR(d){var w,v,u,t,s,r,q
A:{w=!1
if(x.f.b(d)){v=J.P(d)
u=v.h(d,"type")
if(u==null)v=v.V(d,"type")
else v=!0
if(v)w="boolean"===u}if(w){w=C.a5(["anyOf",C.a([d,B.cVh],x.hd)],x.N,x.j7)
break A}if(x.G.b(d)){w=C.H(x.N,x.X)
for(v=J.dl(d),v=v.gS(v),t=x.j;v.t();){s=v.gC(v)
r=s.a
if(r==="oneOf"){q=s.b
q=t.b(q)&&A.el0(q)}else q=!1
s=s.b
w.m(0,r,q?s:A.dNR(s))}break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.dNR(v.gC(v)))
break A}w=d
break A}return w},
el0(d){return J.jq(d,new A.b68())},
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
b96:function b96(){},
b97:function b97(){},
b8C:function b8C(d,e){this.a=d
this.b=e},
b8D:function b8D(){},
b8E:function b8E(d,e){this.a=d
this.b=e},
b8Z:function b8Z(d,e,f){this.a=d
this.b=e
this.c=f},
b9_:function b9_(d){this.a=d},
b90:function b90(d){this.a=d},
b91:function b91(d){this.a=d},
b8Y:function b8Y(d){this.a=d},
b8X:function b8X(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
b8V:function b8V(d){this.a=d},
b8W:function b8W(d){this.a=d},
b94:function b94(d){this.a=d},
b93:function b93(d,e){this.a=d
this.b=e},
b95:function b95(d,e,f){this.a=d
this.b=e
this.c=f},
b92:function b92(d){this.a=d},
b8A:function b8A(d,e,f){this.a=d
this.b=e
this.c=f},
b8y:function b8y(d,e,f){this.a=d
this.b=e
this.c=f},
b8x:function b8x(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b8z:function b8z(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b8w:function b8w(d,e){this.a=d
this.b=e},
b8B:function b8B(){},
b8F:function b8F(){},
b8G:function b8G(){},
b99:function b99(d){this.a=d},
b8H:function b8H(){},
b8J:function b8J(d,e){this.a=d
this.b=e},
b8U:function b8U(d,e,f){this.a=d
this.b=e
this.c=f},
b8Q:function b8Q(d,e){this.a=d
this.b=e},
b8R:function b8R(d,e){this.a=d
this.b=e},
b8S:function b8S(d){this.a=d},
b8T:function b8T(d){this.a=d},
b8K:function b8K(d,e){this.a=d
this.b=e},
b8M:function b8M(d,e,f){this.a=d
this.b=e
this.c=f},
b8N:function b8N(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b8O:function b8O(){},
b8P:function b8P(d,e){this.a=d
this.b=e},
b8L:function b8L(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b98:function b98(d){this.a=d},
b8I:function b8I(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aNc:function aNc(d){this.a=d},
dxj:function dxj(d){this.a=d},
dxk:function dxk(d){this.a=d},
a0N:function a0N(d,e){this.a=d
this.b=e},
bUm:function bUm(d){this.a=d
this.b=!1},
cir:function cir(d,e){var _=this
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
aeF:function aeF(d,e,f){var _=this
_.a=d
_.b=!1
_.c=e
_.d=f},
dFu:function dFu(d){this.a=d},
dFv:function dFv(d){this.a=d},
aRZ:function aRZ(){},
b69:function b69(d){this.a=d},
b6a:function b6a(){},
b68:function b68(){},
eCt(d){var w,v,u
if(C.hB(d))return d?"true":"false"
if(typeof d=="number"){if(d===0)return"0"
w=D.l.n(d)
return D.b.cL(w,".0")?D.b.Z(w,0,w.length-2):w}if(typeof d=="number")return D.l.n(d)
if(x.f.b(d)||x.j.b(d))try{v=D.U.bi(d,null)
return v}catch(u){return d}return d},
eoG(d,e){var w,v,u,t,s,r=null,q="checks",p="accessibility",o=d.b
if(d.a!==B.Bb||o==null)return d
w=x.N
v=x.o
u=new A.ko(B.Bb,C.a5(["label",new A.ko(B.lM,r,r,!1,!0),"description",new A.ko(B.lM,r,r,!1,!0),"hidden",new A.ko(B.lM,r,r,!0,!1)],w,v),r,!1,!1)
t=!0
if(!e){s=o.h(0,q)
if((s==null?r:s.a)!==B.to){s=o.h(0,"@checks")
s=(s==null?r:s.a)===B.to
t=s}}w=C.ca(o,w,v)
w.m(0,"@accessibility",u)
if(!o.V(0,p))w.m(0,p,u)
if(t)w.m(0,"@checks",new A.ko(B.to,r,r,!1,!1))
if(t&&!o.V(0,q))w.m(0,q,new A.ko(B.to,r,r,!1,!1))
return new A.ko(B.Bb,w,r,!1,!1)},
dAU(d){if(x.j.b(d))return C.fI(J.bC(d,A.eLt(),x.z),x.X)
if(x.G.b(d))return new C.mb(J.ml(d,new A.dAV(),x.N,x.X),x.bj)
if(x.f.b(d))return new C.mb(J.ml(d,new A.dAW(),x.z,x.X),x.cq)
return d},
eEz(d){var w=J.w(d,"type")
return typeof w=="string"&&w!=="boolean"&&w!=="null"},
eEI(d){var w=J.w(d,"type"),v=J.fG(w)
if(!v.u(w,"string"))v=x.j.b(w)&&v.k(w,"string")
else v=!0
return v},
eEA(d){var w=J.w(d,"type")
if(typeof w=="string")return w!=="string"&&w!=="null"
if(x.j.b(w))return J.jq(w,new A.dz2())
return!1},
eEu(d){var w,v=J.w(d,"properties"),u=!1
if(x.f.b(v)){w=J.P(v)
if(w.gD(v)===1)u=w.V(v,"event")||w.V(v,"functionCall")}return u},
CS:function CS(d,e){this.a=d
this.b=e},
ko:function ko(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
nG:function nG(d,e,f){this.a=d
this.b=e
this.c=f},
awe:function awe(d,e,f,g){var _=this
_.a=d
_.b=e
_.e=_.d=_.c=$
_.f=f
_.r=null
_.x=_.w=!1
_.y=g},
bgo:function bgo(d){this.a=d},
bgS:function bgS(d,e,f){this.a=d
this.b=e
this.c=f},
bgG:function bgG(d,e,f){this.a=d
this.b=e
this.c=f},
bgr:function bgr(d,e,f){this.a=d
this.b=e
this.c=f},
bgs:function bgs(d,e){this.a=d
this.b=e},
bgA:function bgA(d){this.a=d},
bgt:function bgt(){},
bgB:function bgB(d,e){this.a=d
this.b=e},
bgu:function bgu(d,e,f){this.a=d
this.b=e
this.c=f},
bgv:function bgv(d){this.a=d},
bgp:function bgp(d){this.a=d},
bgq:function bgq(){},
bgD:function bgD(d,e,f){this.a=d
this.b=e
this.c=f},
bgF:function bgF(d,e,f){this.a=d
this.b=e
this.c=f},
bgE:function bgE(d,e){this.a=d
this.b=e},
bgw:function bgw(){},
bgC:function bgC(d,e){this.a=d
this.b=e},
bgx:function bgx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bgy:function bgy(d){this.a=d},
bgz:function bgz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bgI:function bgI(d){this.a=d},
bgJ:function bgJ(d,e){this.a=d
this.b=e},
bgK:function bgK(d,e){this.a=d
this.b=e},
bgL:function bgL(d,e){this.a=d
this.b=e},
bgM:function bgM(d,e){this.a=d
this.b=e},
bgN:function bgN(d,e){this.a=d
this.b=e},
bgH:function bgH(){},
bgO:function bgO(d,e){this.a=d
this.b=e},
bgP:function bgP(d,e){this.a=d
this.b=e},
bgQ:function bgQ(d,e){this.a=d
this.b=e},
bgR:function bgR(){},
bgn:function bgn(d,e,f){this.a=d
this.b=e
this.c=f},
bgm:function bgm(d,e,f){this.a=d
this.b=e
this.c=f},
dAV:function dAV(){},
dAW:function dAW(){},
dz2:function dz2(){},
eqP(d,e){var w=null,v=A.qY(w,w,e.i("mW<0>?")),u=e.i("j3<0>"),t=x.N,s=e.i("ck<j3<0>>")
v=new A.a9L(d,1e4,v,C.H(u,e.i("aiP<0>")),C.H(x.U,u),C.H(t,s),C.au(u),C.H(t,s),C.au(u),C.H(x.ot,x.C),C.au(t),C.au(t),e.i("a9L<0>"))
v.b7r(d,w,w,e)
return v},
dSv(d){return C.h5(d,C.V("[~#\\[\\]>@]",!0,!1,!1,!1),new A.dxH(),null)},
e7U(d,e,f){var w,v=C.V("/+$",!0,!1,!1,!1),u=C.a7(e,v,"")
if(u.length===0)u="/"
w=e==="/"?A.dSv(d):A.dSv(d)+"-["+A.dSv(u)+"]"
return f>1?w+"#"+f:w},
dTh(d,e){var w,v,u,t,s,r,q,p,o,n
if(A.dLd(d,e))return d
w=x.j
if(w.b(e)){v={}
u=w.b(d)?d:null
v.a=u!=null&&J.aq(u)===J.aq(e)
t=C.a8V(J.aq(e),new A.dAZ(v,u,e),!0,x.X)
return v.a?d:new I.lK(t,x.fk)}w=x.f
if(w.b(e)){u=w.b(d)?d:null
w=u==null
v=!w
s=v&&J.aq(u)===J.aq(e)
t=C.H(x.N,x.X)
for(r=J.dl(e),r=r.gS(r);r.t();){q=r.gC(r)
p=C.be(q.a)
o=w?null:J.w(u,p)
n=A.dTh(o,q.b)
t.m(0,p,n)
if(!v||!J.eH(u,p)||!A.dLd(n,o))s=!1}return s?d:new C.mb(t,x.bj)}return e},
aiP:function aiP(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a9L:function a9L(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
br1:function br1(d){this.a=d},
bqL:function bqL(d,e){this.a=d
this.b=e},
br2:function br2(d){this.a=d},
bqK:function bqK(d,e){this.a=d
this.b=e},
br3:function br3(d){this.a=d},
br_:function br_(){},
br0:function br0(d){this.a=d},
br4:function br4(d){this.a=d},
bqY:function bqY(d){this.a=d},
bqO:function bqO(d){this.a=d},
bqP:function bqP(d){this.a=d},
bqQ:function bqQ(d){this.a=d},
bqR:function bqR(d){this.a=d},
bqS:function bqS(d,e){this.a=d
this.b=e},
bqN:function bqN(d,e){this.a=d
this.b=e},
bqZ:function bqZ(d){this.a=d},
bqH:function bqH(d){this.a=d},
bqI:function bqI(d){this.a=d},
bqJ:function bqJ(d){this.a=d},
bqM:function bqM(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bqV:function bqV(d,e,f){this.a=d
this.b=e
this.c=f},
bqX:function bqX(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bqW:function bqW(d,e){this.a=d
this.b=e},
bqU:function bqU(d){this.a=d},
bqT:function bqT(d,e){this.a=d
this.b=e},
dxH:function dxH(){},
dAZ:function dAZ(d,e,f){this.a=d
this.b=e
this.c=f},
dTs(d,e){var w,v,u,t,s
if(d==null?e==null:d===e)return!0
w=x.j
if(w.b(d)&&w.b(e)){w=J.P(d)
v=J.P(e)
if(w.gD(d)!==v.gD(e))return!1
for(u=0;u<w.gD(d);++u)if(!A.dTs(w.h(d,u),v.h(e,u)))return!1
return!0}w=x.f
if(w.b(d)&&w.b(e)){w=J.P(d)
v=J.P(e)
if(w.gD(d)!==v.gD(e))return!1
for(w=w.gbV(d),w=w.gS(w);w.t();){t=w.gC(w)
s=t.a
if(!v.V(e,s)||!A.dTs(t.b,v.h(e,s)))return!1}return!0}return J.A(d,e)},
dTt(d){var w
if(x.j.b(d))return C.e1(J.bC(d,A.ePh(),x.X))
if(x.f.b(d)){w=J.dl(d)
return C.e0M(w.dL(w,new A.dBr(),x.X))}return J.aK(d)},
lG:function lG(d){this.a=d},
a0_:function a0_(d,e){this.c=d
this.a=e},
dBr:function dBr(){},
bcL:function bcL(d){this.a=d},
bAU:function bAU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=0
_.r=!1},
bAY:function bAY(d){this.a=d},
bB2:function bB2(d,e){this.a=d
this.b=e},
bB_:function bB_(d){this.a=d},
bAZ:function bAZ(d){this.a=d},
bB0:function bB0(){},
bB1:function bB1(d){this.a=d},
bAV:function bAV(d){this.a=d},
bAW:function bAW(d,e){this.a=d
this.b=e},
bAX:function bAX(d){this.a=d},
eKG(d){var w
for(w=d.x,w=w.gbV(w),w=w.gS(w);w.t();)w.gC(w)
return C.H(x.N,x.dx)},
eP_(d){var w,v,u,t,s,r=C.a([],x.s)
for(w=C.h5(d,C.V("\\[(\\d+)\\]",!0,!1,!1,!1),new A.dKM(),null).split("."),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length!==0){s=C.a7(t,"~","~0")
r.push("/"+C.a7(s,"/","~1"))}}return D.c.hQ(r)},
eJ9(d,e,f,g,h,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i
if(f.a===0)return
w=x.N
v=C.H(w,w)
for(u=C.dP_(d,g,C.a_(d).c),u=new C.Wp(J.aj(u.a),u.b);u.t();){t=u.a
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
if(typeof l=="string")w.m(0,l,"/components/"+m)}k=new A.dEV(e,f,v,h,w,a0)
for(j=0;j<d.length;++j)k.$2(d[j],"/components/"+j)
for(w=g.length,i=0;i<g.length;g.length===w||(0,C.I)(g),++i)k.$2(g[i],null)},
eJq(d,e,f,g,h,i){var w,v,u,t,s,r,q,p,o,n,m=null
if(J.bG(f))return!0
w=C.au(x.N)
for(v=d.length,u=0;t=d.length,u<t;d.length===v||(0,C.I)(d),++u){s=J.w(d[u],"id")
if(typeof s=="string")w.E(0,s)}for(u=0;u<d.length;d.length===t||(0,C.I)(d),++u)if(A.e74(d[u],e,f,i,m,m,h,m)!=null)return!1
for(v=C.dd(w,w.r,w.$ti.c),t=v.$ti.c;v.t();){r=v.d
if(r==null)r=t.a(r)
q=i.$1(r)
if(q==null)continue
for(p=J.aj(g.$1(r));p.t();){o=p.gC(p)
if(w.k(0,o))continue
n=i.$1(o)
if(n==null)continue
if(A.e7u(o,n,r,q,f,m,m,m)!=null)return!1}}return!0},
dTp(d){return"["+J.bC(d,new A.dBl(),x.N).a3(0,", ")+"]"},
e74(d,e,f,g,h,i,a0,a1){var w,v,u,t,s,r,q,p,o,n=null,m="UNALLOWED_PARENT",l=J.P(d),k=l.h(d,"id"),j=l.h(d,"component")
if(typeof k!="string"||typeof j!="string")return n
l=J.w(f,j)
w=l==null?n:l.b
if(k===a0&&w!=null&&!J.mk(w,"Surface")){v="Component '"+k+"' ("+j+") cannot be placed under parent 'Surface' (Surface). Allowed parents: "+A.dTp(w)+"."
l=C.a([],x.w)
if(i!=null)l.push(new A.l3(i,m,v,a1))
return new A.lY(i,C.fI(l,x.v),v,m,n,a1,n)}for(l=J.aj(A.eG5(d,e)),u=h==null,t=i==null;l.t();){s=l.gC(l)
r=s.a
q=g.$1(r)
if(q==null)continue
p=t?n:i+A.eP_(s.b)
o=A.e7u(k,j,r,q,f,u?n:h.$1(r),p,a1)
if(o instanceof A.lY)return o}return n},
e7u(d,e,f,g,h,i,j,k){var w,v,u,t=null,s="UNALLOWED_CHILD",r="UNALLOWED_PARENT",q=J.P(h),p=q.h(h,e),o=p==null?t:p.a
if(o!=null&&!J.mk(o,g)){w="Container '"+d+"' ("+e+") cannot contain child '"+f+"' ("+g+"). Allowed children: "+A.dTp(o)+"."
q=C.a([],x.w)
if(j!=null)q.push(new A.l3(j,s,w,k))
return new A.lY(j,C.fI(q,x.v),w,s,t,k,t)}q=q.h(h,g)
v=q==null?t:q.b
if(v!=null&&!J.mk(v,e)){u=i==null?j:i
w="Component '"+f+"' ("+g+") cannot be placed under parent '"+d+"' ("+e+"). Allowed parents: "+A.dTp(v)+"."
q=C.a([],x.w)
if(u!=null)q.push(new A.l3(u,r,w,k))
return new A.lY(u,C.fI(q,x.v),w,r,t,k,t)}return t},
eJb(d){var w,v,u,t=null,s=C.au(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v){u=J.w(d[v],"id")
if(typeof u!="string")continue
if(D.q.k(0,u)||!s.E(0,u))throw C.y(A.CF("Duplicate component ID: "+u,t,"INTEGRITY_ERROR",C.a([u],x.s),B.aF,t,t,t))}},
ear(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(w=C.N(d),v=C.dd(d,d.r,w.c),u=v.$ti.c;v.t();){t=v.d
if(t==null)t=u.a(t)
for(s=J.aj(e.$1(t));s.t();){r=s.gC(s)
if(r.a===t)throw C.y(A.CF("Self-reference detected: Component '"+t+"' references itself in field '"+r.b+"'",k,"INTEGRITY_ERROR",C.a([t],x.s),B.aF,k,k,k))}}v=x.N
q=C.au(v)
p=new A.dFI(50,C.au(v),q,e,d)
o=C.G(d,w.c)
D.c.ew(o)
if(f){for(w=o.length,n=0;n<o.length;o.length===w||(0,C.I)(o),++n){m=o[n]
if(!q.k(0,m))p.$2(m,0)}return q}if(d.k(0,h))p.$2(h,0)
l=C.cm(q,v)
for(w=o.length,n=0;n<o.length;o.length===w||(0,C.I)(o),++n){m=o[n]
if(!q.k(0,m))p.$2(m,0)}return l},
ea0(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="INTEGRITY_ERROR"
if(d.a===0)return
w=f.r
if(w==null)w=g
v=f.c
u=!v
if(u&&!d.k(0,w))throw C.y(A.CF("Missing root component: No component has id='"+w+"'",k,j,D.r,B.aF,k,k,k))
if(!f.b){t=C.G(d,C.N(d).c)
D.c.ew(t)
s=t.length
r=0
for(;r<t.length;t.length===s||(0,C.I)(t),++r){q=t[r]
for(p=J.aj(e.$1(q));p.t();){o=p.gC(p)
n=o.a
if(!d.k(0,n))throw C.y(A.CF("Component '"+q+"' references non-existent component '"+n+"' in field '"+o.b+"'",k,j,C.a([q,n],x.s),B.aF,k,k,k))}}}m=A.ear(d,e,v,k,w)
if(!f.a&&u){u=d.d3(m)
l=C.G(u,C.N(u).c)
D.c.ew(l)
if(l.length!==0)throw C.y(A.CF("Component '"+D.c.gN(l)+"' is not reachable from '"+w+"'",k,j,l,B.aF,k,k,k))}A.eCm(d,e,v,1e4,w)},
eCm(d,e,f,g,h){var w,v,u,t=new A.dx_(C.H(x.N,x.S),e,d,g)
if(f)for(w=C.dd(d,d.r,C.N(d).c),v=w.$ti.c;w.t();){u=w.d
t.$1(u==null?v.a(u):u)}else if(d.k(0,h))t.$1(h)},
ea1(d){var w=A.eEc(d)
new A.dEY(w).$4$inDataValue(d,null,0,!1)},
eEc(d){var w
A:{w=J.w(d,"version")
break A}if(typeof w!="string")return!1
w=A.b0b(w)
w=w==null?null:w.ab(0,B.bT)>=0
return w===!0},
eG5(d,e){var w=J.w(d,"component")
if(typeof w!="string")return B.abQ
return A.aqu(d,e.h(0,w))},
dKM:function dKM(){},
dEV:function dEV(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dEW:function dEW(d){this.a=d},
dEX:function dEX(d){this.a=d},
dBl:function dBl(){},
dFI:function dFI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dx_:function dx_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dEY:function dEY(d){this.a=d},
dUa(d){var w,v=d.gaq4(),u=$.eiD()
C.h8(v)
w=u.a.get(v)
if(w==null){w=A.eH5(v)
u.m(0,v,w)
u=w}else u=w
return u},
eH5(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=x.N,g=x.ht,f=C.H(h,g)
for(w=d.a,w=w.gbV(w),w=w.gS(w),v=x.C,u=x.lH;w.t();){t=w.gC(w)
s=C.H(h,u)
for(r=J.dl(t.b),r=r.gS(r);r.t();){q=r.gC(r)
p=q.b
if(A.dSh(p))s.m(0,q.a,p)}if(s.a===0)continue
t=t.a
r=C.au(h)
for(q=s.$ti.i("px<1,2>"),p=new C.px(s,s.r,s.e,q);p.t();){o=p.d
if(o.b instanceof A.wq)r.E(0,o.a)}p=C.au(h)
for(n=new C.px(s,s.r,s.e,q);n.t();){o=n.d
if(!(o.b instanceof A.wq))p.E(0,o.a)}n=C.H(h,v)
for(s=new C.px(s,s.r,s.e,q);s.t();){o=s.d
m=o.b
if(m instanceof A.DK){l=m.a
q=o.a
k=C.au(h)
for(j=l.gbV(l),j=j.gS(j);j.t();){i=j.gC(j)
if(A.dSh(i.b))k.E(0,i.a)}n.m(0,q,k)}}f.m(0,t,new A.tY(r,p,n))}return C.kd(f,h,g)},
dSh(d){var w,v,u,t,s,r,q=null
A:{w=d instanceof A.w1
v=q
if(w){v=d.a
u=v
u=C.hB(u)}else u=!1
if(u){u=!(w?v:d.a)
break A}t=d instanceof A.DK
s=q
if(t){s=d.a
u=s
u=x.f.b(u)}else u=!1
if(u){r=t?s:d.a
u=J.jq(r.gev(r),A.eJp())
break A}if(d instanceof A.wq){u=!0
break A}u=q}return u},
aqu(d,e){return new C.jb(A.eJn(d,e),x.gN)},
eJn(d,e){return function(){var w=d,v=e
var u=0,t=2,s=[],r,q,p,o,n
return function $async$aqu(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:if(v==null){u=1
break}r=J.dl(w),r=r.gS(r),q=v.a,p=v.b
case 3:if(!r.t()){u=4
break}o=r.gC(r)
n=o.a
if(!q.k(0,n)&&!p.k(0,n)){u=3
break}u=5
return f.vK(A.dAk(o.b,n,v))
case 5:u=3
break
case 4:case 1:return 0
case 2:return f.c=s.at(-1),3}}}},
dAk(d,e,f){return new C.jb(A.eFL(d,e,f),x.gN)},
eFL(d,e,f){return function(){var w=d,v=e,u=f
var t=0,s=2,r=[],q,p,o,n,m,l,k,j,i
return function $async$dAk(g,h,a0){if(h===1){r.push(a0)
t=s}for(;;)switch(t){case 0:t=typeof w=="string"?3:4
break
case 3:t=5
return g.b=new A.D5(w,v),1
case 5:t=1
break
case 4:t=x.j.b(w)?6:7
break
case 6:q=J.P(w),p=v+"[",o=0
case 8:if(!(o<q.gD(w))){t=10
break}t=11
return g.vK(A.dAk(q.h(w,o),p+o+"]",u))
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
return g.b=new A.D5(l,v+".componentId"),1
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
return g.vK(A.dAk(j.b,p+i,u))
case 23:case 22:t=19
break
case 20:case 18:case 13:case 1:return 0
case 2:return g.c=r.at(-1),3}}}},
tY:function tY(d,e,f){this.a=d
this.b=e
this.c=f},
D5:function D5(d,e){this.a=d
this.b=e},
dKV(d,e,f,g){var w,v,u,t,s,r,q,p="$defs",o=J.w(d,p),n=x.f
if(n.b(o)){w=x.N
v=x.X
u=C.ca(e,w,v)
t=C.H(w,v)
s=J.w(e,p)
if(n.b(s))t.v(0,J.cZ(s,w,v))
t.v(0,J.cZ(o,w,v))
u.m(0,p,t)
r=u}else r=e
n=x.N
w=x.X
v=C.H(n,w)
q=x.G.a(new A.cxl(r,f,g,v,C.H(n,n)).a4s(d,new A.S3(r,"catalog")))
if(v.a===0)return q
u=C.ca(q,n,w)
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
t=J.cZ(d,v,u)
s=t.h(0,"$ref")
if(typeof s=="string"&&D.b.O(s,"#/")){r=D.b.O(s,"#/$defs/")
if(r&&B.Hb.k(0,D.c.gN(D.b.aC(s,8).split("/"))))return t
if(m.k(0,s))return t
q=A.a3l(e,D.b.aC(s,1))
if(!w.b(q)){if(r)return t
throw C.y(A.kF("Unresolvable schema reference: '"+s+"'",n,n,"CATALOG_ERROR",n,n))}r=J.cZ(q,v,u)
p=C.cm(m,v)
p.E(0,s)
o=A.b_2(r,e,p)
if(!w.b(o))return t
w=C.ca(J.cZ(o,v,u),v,u)
for(v=t.gbV(t),v=v.gS(v);v.t();){u=v.gC(v)
r=u.a
if(r!=="$ref")w.m(0,r,A.b_2(u.b,e,m))}return w}w=C.H(v,u)
for(v=t.gbV(t),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,A.b_2(u.b,e,m))}return w},
a3l(d,e){var w,v,u,t,s,r,q,p,o=null
if(e.length===0)return d
if(!D.b.O(e,"/"))return o
for(w=C.c3(C.a(e.split("/"),x.s),1,o,x.N),v=w.$ti,w=new C.b0(w,w.gD(0),v.i("b0<at.E>")),u=x.j,t=x.f,v=v.i("at.E"),s=d;w.t();){r=w.d
if(r==null)r=v.a(r)
r=C.a7(r,"~1","/")
q=C.a7(r,"~0","~")
if(t.b(s)){r=J.d6(s)
if(!r.V(s,q))return o
s=r.h(s,q)}else if(u.b(s)){p=C.b9(q,o)
if(p==null||p<0||p>=J.aq(s))return o
s=J.w(s,p)}else return o}return s},
S3:function S3(d,e){this.a=d
this.b=e},
cxl:function cxl(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e4p(d,e,f){return new A.a_L(d,!1,!1,e,f)},
a_L:function a_L(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=h},
era(d,e,f,g,h,i){var w=g==null,v=(w?d.f:g).ab(0,B.bT),u=(w?d.f:g).ab(0,B.bT),t=A.aZL(u>=0?B.td:B.bT)
u=t
t=A.aZL(w?d.f:g)
w=t
return new A.XQ(d,w,f,v>=0,u,h.i("@<0>").cp(i).i("XQ<1,2>"))},
erf(d,e,f){var w,v,u,t,s,r,q
for(w=J.d6(d),v=0;v<4;++v){u=B.cgr[v]
t=u.a
s=null
r=u.b
s=r
q=t
if(!e.k(0,s)&&w.V(d,q)&&w.V(d,s)){u=C.n(q)
A.AZ("/"+u,"invalid_value","Component '"+C.n(f)+"' cannot specify both '"+u+"' and legacy '"+C.n(s)+"'.")}}},
erc(d,e,f){var w,v,u,t
for(w=J.dl(d),w=w.gS(w);w.t();){v=w.gC(w)
u=v.a
if(u!=="@metadata")t=u==="metadata"&&!e.k(0,"metadata")
else t=!0
if(t)continue
v=v.b
u=C.a7(u,"~","~0")
A.dPR(v,f,"/"+C.a7(u,"/","~1"))}},
erk(d,e,f){var w,v,u,t=null,s="extensions",r=x.f,q=r.b(d),p=!1
if(q){w=J.P(d)
v=w.h(d,s)
if(v==null)w=w.V(d,s)
else w=!0
if(w)r=r.b(v)
else r=p}else{r=p
v=t}if(r){r=q?v:J.w(d,s)
for(r=J.aj(J.iE(x.F.a(r)));r.t();){u=r.gC(r)
if(typeof u!="string"||!A.x2(u,!1))throw C.y(A.cG("Component '"+C.n(f)+"' has a metadata extension key '"+C.n(u)+"' that is not a valid UAX #31 identifier",t,"VALIDATION_FAILED",B.aF,t,"/"+e+"/extensions/"+A.azw(C.n(u)),t))}}},
AZ(d,e,f){var w=null
return C.aF(A.cG(f,w,"VALIDATION_FAILED",C.a([A.MD(e,f,d,w)],x.w),w,d,w))},
dPR(d,e,f){var w,v,u,t,s,r,q
if(x.j.b(d)){for(w=J.P(d),v=f+"/",u=0;u<w.gD(d);++u)A.dPR(w.h(d,u),e,v+u)
return}if(!x.f.b(d))return
w=J.P(d)
t=w.h(d,"@call")
if(typeof t=="string")A.erd(d,t,e,f)
for(w=w.gbV(d),w=w.gS(w),v=f+"/";w.t();){s=w.gC(w)
r=s.a
if(typeof r=="string"){r=C.a7(r,"~","~0")
q=v+C.a7(r,"/","~1")}else q=f
A.dPR(s.b,e,q)}},
erd(d,e,f,g){var w,v,u=null,t="VALIDATION_FAILED",s="Function call '"+e,r=f==null?s+"'":s+"' in component '"+C.n(f)+"'"
s=J.P(d)
w=s.h(d,"args")
if(w!=null&&!x.f.b(w))throw C.y(A.cG(r+" has non-object 'args'.",u,t,B.aF,u,A.XR(g,"/args"),u))
if(D.b.O(e,"@")){A.ere(d,e,w,r,g)
return}if(!A.x2(e,!1))throw C.y(A.cG(r+" does not name a valid UAX #31 identifier.",u,t,B.aF,u,A.XR(g,""),u))
v=s.h(d,"catalogId")
if(v!=null&&typeof v!="string")throw C.y(A.cG(r+" has a non-string 'catalogId'.",u,t,B.aF,u,A.XR(g,"/catalogId"),u))
if(x.f.b(w))A.erb(w,r,g)},
erb(d,e,f){var w,v
for(w=J.aj(J.iE(d));w.t();){v=w.gC(w)
if(typeof v!="string"||!A.x2(v,!1))throw C.y(A.cG(e+" has argument '"+C.n(v)+"', which is not a valid UAX #31 identifier.",null,"VALIDATION_FAILED",B.aF,null,A.XR(f,"/args/"+A.azw(C.n(v))),null))}},
ere(d,e,f,g,h){var w,v,u=null,t="VALIDATION_FAILED"
if(e!=="@index")throw C.y(A.cG(g+y.u,u,t,B.aF,u,A.XR(h,""),u))
if(J.eH(d,"catalogId"))throw C.y(A.cG(g+y.N,u,t,B.aF,u,A.XR(h,"/catalogId"),u))
if(!x.f.b(f))return
for(w=J.aj(J.iE(f));w.t();){v=w.gC(w)
if(!J.A(v,"offset"))throw C.y(A.cG(g+" has unknown argument '"+C.n(v)+"'; '@index' takes only 'offset'.",u,t,B.aF,u,A.XR(h,"/args/"+A.azw(C.n(v))),u))}},
XR(d,e){return d.length===0?null:d+e},
eri(d,e){var w,v,u=A.e4q(d),t=e+new C.aa(u,new A.bsL(),C.N(u).i("aa<aU.E,c>")).hQ(0)
if(A.aFg(d)===B.IF){u=$.efd()
w=C.bg(J.w(d,"details"))
v=u.bp(w==null?"":w)
if(v!=null){u=v.b[1]
u.toString
u=C.a7(u,"~","~0")
return t+"/"+C.a7(u,"/","~1")}}return t.length===0?"/":t},
e10(d,e){var w,v,u,t,s,r,q=C.a([],x.d)
for(w=J.cX(d),v=w.gS(d);v.t();){u=v.gC(v)
t=A.aFg(u)
if(!(t===B.IH||t===B.IG||t===B.UT))q.push(u)}for(w=w.gS(d);w.t();){v=w.gC(w)
u=A.aFg(v)
if(u===B.IH||u===B.IG||u===B.UT)q.push(v)}w=C.a([],x.w)
for(v=q.length,s=0;s<q.length;q.length===v||(0,C.I)(q),++s){r=q[s]
u=A.eri(r,e)
t=A.aFg(r)===B.IF?"missing_field":"invalid_value"
w.push(new A.l3(u,t,A.aFh(r),null))}return w},
e11(d,e,f){var w,v,u,t,s,r,q,p=J.P(d)
if(p.gae(d))return
w=A.e10(d,f)
v=x.N
u=C.au(v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,C.I)(w),++s){r=w[s].a
if(r!=="/"&&r!==f)u.E(0,r)}if(u.a===1)q=u.gd_(0)
else q=f.length===0?"/":f
throw C.y(A.cG(e+": "+p.dL(d,new A.bsO(),v).a3(0,"; "),null,"VALIDATION_FAILED",w,null,q,null))},
azw(d){var w=C.a7(d,"~","~0")
return C.a7(w,"/","~1")},
erh(d){var w=x.N,v=C.au(w),u=J.w(d,"$defs")
A:{if(x.f.b(u)){w=J.cZ(u,w,x.X)
break A}w=B.mq
break A}new A.bsK(C.au(x.X),v,w).$1(d)
return v},
ern(d,e,f){var w,v,u,t,s=x.N,r=C.au(s)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.I)(e),++v){u=e[v]
if(!f.V(0,u))r.E(0,u)}t=J.w(d,"$defs")
A:{if(x.f.b(t)){w=x.X
w=C.ca(J.cZ(t,s,w),s,w)
break A}w=C.H(s,x.X)
break A}r=new A.bsP(C.au(s),w,r).$1(d)
r.toString
x.G.a(r)
if(w.a===0)return r
s=C.ca(r,s,x.X)
s.m(0,"$defs",w)
return s},
erg(d){var w,v,u,t="unevaluatedProperties"
if(!J.A(J.w(d,"type"),"object"))return d
w=C.ca(d,x.N,x.X)
v=w.H(0,"additionalProperties")
u=w.h(0,t)
if(u==null)u=v
w.m(0,t,u==null?!1:u)
return w},
erm(d,e){var w,v,u,t,s,r
if(!x.f.b(d))return null
w=J.P(d)
v=w.h(d,"oneOf")
if(!x.j.b(v))return null
u=x.N
t=x.X
t=C.ca(w.mv(d,u,t),u,t)
u=[]
for(w=J.aj(v);w.t();){s=w.gC(w)
r=A.erj(s,e)
r=A.erl(r==null?s:r)
u.push(r==null?s:r)}t.m(0,"oneOf",u)
return t},
erl(d){var w,v,u,t="properties",s=x.f
if(!s.b(d))return null
w=J.P(d)
v=w.h(d,t)
if(!s.b(v)||!s.b(J.w(v,"args")))return null
s=x.N
u=x.X
w=C.ca(w.mv(d,s,u),s,u)
u=C.ca(J.cZ(v,s,u),s,u)
u.m(0,"args",C.a5(["type","object"],s,s))
w.m(0,t,u)
return w},
erj(d,e){var w
if(!x.f.b(d)||J.aq(d)!==1)return null
w=J.w(d,"$ref")
if(typeof w!="string"||!D.b.O(w,"#/"))return null
return A.a3l(e,D.b.aC(w,1))},
azv(d){var w,v,u,t,s,r="pattern"
A:{if(x.f.b(d)){w=C.H(x.N,x.X)
for(v=J.d6(d),u=v.gbV(d),u=u.gS(u);u.t();){t=u.gC(u)
s=t.a
if(!(J.A(s,r)&&J.A(t.b,"^[\\p{XID_Start}_][\\p{XID_Continue}]*$")))w.m(0,C.n(s),A.azv(t.b))}if(J.A(v.h(d,"format"),"uri")&&!v.V(d,r))w.m(0,r,"^[A-Za-z][A-Za-z0-9+.-]*:\\S*$")
break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.azv(v.gC(v)))
break A}w=d
break A}return w},
bsM(d){var w,v,u
A:{if(x.f.b(d)){w=C.H(x.N,x.X)
for(v=J.dl(d),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,C.n(u.a),A.bsM(u.b))}break A}if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(A.bsM(v.gC(v)))
break A}w=d
break A}return w},
XQ:function XQ(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.x=_.w=_.r=null
_.y=$
_.$ti=i},
bsJ:function bsJ(){},
bsL:function bsL(){},
bsO:function bsO(){},
bsK:function bsK(d,e,f){this.a=d
this.b=e
this.c=f},
bsP:function bsP(d,e,f){this.a=d
this.b=e
this.c=f},
bsN:function bsN(d){this.a=d},
a44:function a44(d,e){this.c=d
this.a=e},
aFK:function aFK(){var _=this
_.e=_.d=$
_.c=_.a=null},
bUd:function bUd(d){this.a=d},
aRM:function aRM(d,e){this.c=d
this.a=e},
aWx:function aWx(){},
eHv(d){var w
switch(d){case"start":w=D.n
break
case"center":w=D.j
break
case"end":w=D.d5
break
default:w=D.ax
break}return w},
eaL(d,e){var w=J.P(e),v=A.Nv(w.h(e,"justify"))
v=A.enw(B.ca_,x.b7).h(0,v)
if(v==null)v=D.d
return new A.agZ(d,v,A.eHv(A.Nv(w.h(e,"align"))),A.elN(e,"children"),null)},
eFq(d,e){var w
A:{if("Icon"===d||"Button"===d||"CheckBox"===d){w=!0
break A}if("Image"===d){w=B.dKI.k(0,A.Nv(J.w(e,"variant")))
break A}w=!1
break A}return w},
eGx(d){var w,v,u
if(d.f!==B.ny)return B.du5
w=d.r.cl()
v=A.elM(J.w(w,"weight"))
if(v==null)v=0
u=v>0?Math.max(1,D.l.ac(Math.min(v,1e4)*100)):0
return new C.X(u,A.eFq(d.c,w))},
agZ:function agZ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aKT:function aKT(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
c7T:function c7T(d){this.a=d},
c7V:function c7V(){},
c7U:function c7U(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
c7W:function c7W(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aWM:function aWM(){},
eRj(d,e,f){var w,v,u,t,s,r,q=A.eF8(C.h5(A.eDg(d),$.ehH(),new A.dLS(),null),e)
for(w=$.ehe(),v=0;v<6;++v){u={}
t=w[v]
u.a=null
s=t.a
u.a=t.b
r=s
q=C.h5(q,r,new A.dLT(u),null)}return A.eGy(q,f)},
eF8(d,e){var w,v,u,t,s,r,q,p,o=C.a(d.split("\n"),x.s)
for(w=0;w<o.length;++w){v=o[w]
u=$.ei2()
t=C.h6(v,u,"",0)
s=$.eh8().bp(t)
if(s instanceof C.SH){v=s.b
r=A.eHa(D.b.aC(t,v.index+v[0].length))
q=v[1].length
t=e?C.f4(57360+q)+r+C.f4(57360):r}else if(e){v=$.ehG()
t=C.dVh(t,v,new A.dzY(),0)}o[w]=t}if(!e)return D.c.a3(o,"\n")
p=D.c.kL(o,new A.dzZ())
if(p<0)return""
return D.c.a3(D.c.dV(o,p,D.c.aTv(o,new A.dA_())+1),"\n")},
eHa(d){var w,v=D.b.Fn(d),u=v.length,t=u
for(;;){if(!(t>0&&v.charCodeAt(t-1)===35))break;--t}if(t===u)return D.b.q(v)
if(t===0)return""
w=v.charCodeAt(t-1)
return w===32||w===9?D.b.q(D.b.Z(v,0,t)):D.b.q(v)},
eGy(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l={},k=C.a([],x.mH),j=new C.et("")
l.a=l.b=l.c=0
l.d=!1
l.e=0
w=new A.dAX(j,k,new A.dAY(l,e))
for(v=d.length,u=0;u<v;++u){t=d.charCodeAt(u)
if(t===57344&&u+1<v){++u
s=C.f4(d.charCodeAt(u)-256)
j.a+=s}else if(t>=57377&&t<=57470){s=C.f4(t-57344)
j.a+=s}else if(t>=57360&&t<=57366){w.$0()
l.e=t-57360}else if(t===57352){w.$0()
k.push(B.dTe)}else{s=t===57346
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
d=p}return C.bA(m,m,m,m,m,m,m,m,m,m,d==null?C.be(d):d)}return v===0?B.dTh:C.bA(k,m,m,m,m,m,m,m,m,m,m)},
aYW(d,e){return new C.X(C.f4(d),C.f4(e))},
eE1(d){return C.h5(d,$.ei1(),new A.dyT(),null)},
eDg(d){return C.h5(d,$.ehO(),new A.dxI(),null)},
dLS:function dLS(){},
dLT:function dLT(d){this.a=d},
dzY:function dzY(){},
dzZ:function dzZ(){},
dA_:function dA_(){},
dAY:function dAY(d,e){this.a=d
this.b=e},
dAX:function dAX(d,e,f){this.a=d
this.b=e
this.c=f},
dyT:function dyT(){},
dxI:function dxI(){},
eIi(d,e,f,g){var w,v,u,t,s=null,r=J.P(f),q=A.Nv(r.h(f,"text"))
if(q==null)q=""
w=new A.dDy(C.aA(d).ok)
v=new A.dDx()
u=w.$1(A.Nv(r.h(f,"variant")))
r=u==null
if(r)d.a_(x.bI)
t=A.eRj(q,r,new A.dDw(v,w))
if(t.c==null){r=t.b
r.toString
v=C.d(r,s,s,s,s,s,v.$1(u),s,s,s)
r=v}else r=C.eQ(t,s,s,s,v.$1(u),s)
return r},
dDy:function dDy(d){this.a=d},
dDx:function dDx(){},
dDw:function dDw(d,e){this.a=d
this.b=e},
Vj:function Vj(d,e,f){this.f=d
this.b=e
this.a=f},
a9J:function a9J(d){this.a=d},
jI:function jI(d,e,f,g,h){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h},
arr:function arr(d,e){this.a=d
this.b=e},
dZN(d){var w=d.a_(x.oP)
return w==null?null:w.f},
a7m:function a7m(d,e,f){this.f=d
this.b=e
this.a=f},
dPJ(d,e,f){return new A.Pc(d,f,e,new A.a9J(d.a))},
e9Q(d,e,f){A.dZN(d)
return null},
eBY(d,e,f){if(e.f===B.ny)return A.dPJ(e,null,f)
A.e9Q(d,e,f)
return null},
eQX(d,e,f){return null},
eC_(d,e){var w,v,u,t=null,s=e.r.cl(),r=d.a_(x.lY),q=A.e8I(e,s,r==null?t:r.f),p=A.dTa(e,q,"label"),o=A.dTa(e,q,"description"),n=A.dTa(e,q,"live")
A:{if("polite"===n||"assertive"===n){r=!0
break A}r=t
break A}w=A.eG1(e,q,"hidden")
v=p!=null||o!=null||r!=null||w
u=w?!0:t
return new C.fm(w,C.bz(t,t,t,new C.hl(new A.Vj(new A.dws(e),new A.afI(e,s,t),t),new A.IH(e.e)),v,t,t,t,!1,t,!1,t,t,t,u,o,t,t,t,t,t,t,p,t,t,r,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,D.a8,t),t)},
eEm(d,e){var w,v,u
if(e==null){w=d.y
v=w==null?null:w.a}else v=e
if(v!=null){u=v.x
w=A.dTV(u,"1.0")
return w>=0}return!1},
e8I(d,e,f){var w=J.P(e),v=w.h(e,"@accessibility")
if(v instanceof A.lG)v=v.a
if(v!=null)return v
if(A.eEm(d,f))return null
w=w.h(e,"accessibility")
return w instanceof A.lG?w.a:w},
e8M(d,e){var w=e instanceof A.lG?e.a:e,v=d.y
if(x.f.b(w)&&v!=null)return v.c.RO(w,0)
return w},
dTa(d,e,f){var w
if(!x.f.b(e))return null
w=A.Nv(A.e8M(d,J.w(e,f)))
return w==null||w.length===0?null:w},
eG1(d,e,f){var w
if(!x.f.b(e))return!1
w=A.elL(A.e8M(d,J.w(e,f)))
return w===!0},
Pc:function Pc(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aNL:function aNL(d){var _=this
_.d=$
_.e=d
_.c=_.a=null},
ck8:function ck8(d){this.a=d},
ck7:function ck7(d){this.a=d},
dws:function dws(d){this.a=d},
afI:function afI(d,e,f){this.c=d
this.d=e
this.a=f},
aI_:function aI_(){this.c=this.a=this.d=null},
bZm:function bZm(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bZl:function bZl(d){this.a=d},
aWD:function aWD(){},
aWY:function aWY(){},
dIp(d,e,f){var w,v={}
v.a=!1
w=d.l2(0,new A.dIq(v,e,f))
v.a=!0
return w},
dIq:function dIq(d,e,f){this.a=d
this.b=e
this.c=f},
Qk:function Qk(){},
bGg:function bGg(d){this.a=d},
bGf:function bGf(){},
bGh:function bGh(){},
ad1:function ad1(d,e,f){this.f=d
this.b=e
this.a=f},
emm(d,e){return new A.pl(d,e)},
dZ6(d){var w,v,u,t,s,r,q=null,p=$.ee4().bp(d)
if(p==null)throw C.y(C.eE(d+" is not a valid format",q,q))
w=p.b
v=w[1]
u=w[2]
if(u==null)u=""
t=w[3]
w=C.n(v)+u
s=A.exH(w,q)
if(s==null)C.aF(C.eE("Could not parse BigInt",w,q))
r=t==null?0:-C.eW(t,q,q)
return new A.pl(s,r+u.length)},
dOi(d,e){var w,v=d.b,u=e.b
A:{if(v>u){w=new C.X(d,new A.pl(e.a.aV(0,$.dMW().aUP(v-u)),v))
break A}if(v<u){w=new C.X(new A.pl(d.a.aV(0,$.dMW().aUP(u-v)),u),e)
break A}w=new C.X(d,e)
break A}return w},
pl:function pl(d,e){var _=this
_.a=d
_.b=e
_.d=_.c=$},
b9s:function b9s(d){this.a=d},
dZA(d){return d.charCodeAt(0)>=48&&d.charCodeAt(0)<=57},
dOB(d){var w
if(!(d.charCodeAt(0)>=65&&d.charCodeAt(0)<=90))w=d.charCodeAt(0)>=97&&d.charCodeAt(0)<=122
else w=!0
return w},
enj(d,e){if(d.charCodeAt(0)<128){if(A.dOB(d)||d==="-"){$.NS=B.HE
return!0}if(A.dZA(d)){$.NS=B.SG
return!0}return!1}$.NS=B.HE
return!0},
enk(d,e){if(d.charCodeAt(0)<128){if(A.dOB(d)){$.NS=B.HE
return!0}if(A.dZA(d)){$.NS=B.SG
return!0}$.NS=B.aua
return!1}$.NS=B.HE
return!0},
dZB(d,e){var w,v,u=$.hW,t=d.length,s=u
for(;;){if(s<t){s=d[s]
w=!0
if(s.charCodeAt(0)<128){if(!A.dOB(s))v=s.charCodeAt(0)>=48&&s.charCodeAt(0)<=57
else v=!0
if(!v)s=C.dp("!#$%&'*+-/=?^_`{|}~",s,0)
else s=w}else s=w}else s=!1
if(!s)break
s=$.hW+1
$.hW=s}return $.hW>u},
dZD(d,e){var w,v,u=$.hW
if(!A.enk(d[u],!0))return!1
w=$.hW=$.hW+1
v=d.length
for(;;){if(!(w<v&&A.enj(d[w],!0)))break
w=$.hW+1
$.hW=w}w=$.hW
if(w===v&&w-u===1)return!1
return w-u<64&&d[w-1]!=="-"},
enl(d,e,f){var w,v
if(!A.dZD(d,!0))return!1
w=$.hW
v=d.length
if(w<v&&d[w]==="."){do{++w
$.hW=w
if(w===v)return!1
if(!A.dZD(d,!0))return!1
w=$.hW}while(w<v&&d[w]===".")}else return!1
if($.NS===B.SG)return!1
return!0},
enn(d,e){var w,v,u,t=$.hW=$.hW+1
for(w=d.length,v=!1;t<w;){u=d[t]
if(u==="\\")v=!v
else if(!v){if(u==='"')break}else v=!1;++t
$.hW=t}if(t>=w||d[t]!=='"')return!1
$.hW=t+1
return!0},
dZC(d){var w,v,u,t,s,r=d.length,q=0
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
enm(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=!1,u=0;t=$.hW,t<w;){s=t
for(;;){if(s<w){r=d[s].charCodeAt(0)
q=!0
if(!(r>=65&&r<=70))if(!(r>=97&&r<=102))q=r>=48&&r<=57}else q=!1
if(!q)break;++s
$.hW=s}if(s>=w)break
if(s>t&&u>2&&d[s]==="."){$.hW=t
if(!A.dZC(d))return!1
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
dOC(d,e,f){var w,v,u,t
$.hW=0
w=d.length
if(w===0||w>=255)return!1
if(d[0]==='"'){if(!A.enn(d,!0)||$.hW>=w)return!1}else{if(!A.dZB(d,!0)||$.hW>=w)return!1
while(v=$.hW,d[v]==="."){++v
$.hW=v
if(v>=w)return!1
if(!A.dZB(d,!0))return!1
if($.hW>=w)return!1}}v=$.hW
u=v+1
t=!0
if(u<w)if(v<=64){$.hW=u
v=d[v]!=="@"}else{u=v
v=t}else{u=v
v=t}if(v)return!1
if(d[u]!=="["){if(!A.enl(d,!1,!0))return!1
return $.hW===w}v=$.hW=u+1
if(v+8>=w)return!1
if(D.b.k(D.b.aC(d,v-1).toLowerCase(),"ipv6:")){$.hW=v+5
if(!A.enm(d))return!1}else if(!A.dZC(d))return!1
v=$.hW
if(v<w){u=$.hW=v+1
v=d[v]!=="]"}else{u=v
v=!0}if(v)return!1
return u===w},
acY:function acY(d,e){this.a=d
this.b=e},
elW(d){var w,v,u,t,s,r,q,p,o=null,n=x.f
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
r=C.c8(r.h(s,"em"))
r=r==null?o:D.l.a8(r)
w.push(new F.kL(q,p,r==null?0:r))}}if(w.length===0)return o
n=v.h(d,"id")
n=C.n(n==null?"":n)
t=v.h(d,"titulo")
t=C.n(t==null?"Conversa com o Professor":t)
v=C.c8(v.h(d,"atualizadaEm"))
v=v==null?o:D.l.a8(v)
return new A.rB(n,t,w,v==null?0:v)},
eNp(d,e){var w=e.length===0?"":", "+e
if(d===404)return"A fun\xe7\xe3o do Professor ao vivo ainda n\xe3o est\xe1 publicada no servidor. Tente de novo mais tarde."
if(d===403)return"O Professor ao vivo \xe9 um recurso Premium."
if(d===429)return"Voc\xea atingiu o limite de conversas de hoje. Tente de novo amanh\xe3."
if(d===401)return"Sua sess\xe3o n\xe3o foi autorizada para o Professor ao vivo. Saia e entre de novo na sua conta."
if(d===503)return"A cota do Professor ainda n\xe3o est\xe1 ativa no servidor. Tente de novo mais tarde. (503"+w+")"
if(d===502)return"O servi\xe7o de voz recusou a sess\xe3o agora. Tente de novo em instantes. (502"+w+")"
if(d===500)return"O servidor do Professor est\xe1 sem configura\xe7\xe3o completa. Tente de novo mais tarde. (500"+w+")"
return"N\xe3o foi poss\xedvel autorizar a sess\xe3o ao vivo agora. Tente de novo em instantes. ("+d+")"},
dJP(){var w=0,v=C.l(x.in),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$dJP=C.h(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:f=$.b1().b
f===$&&C.f()
r=f
q=r.gaN().e.a
if(q==null)throw C.y(B.dt9)
t=4
f=r.ax
f===$&&C.f()
j=x.N
i=C.a5(["Authorization","Bearer "+q.c],j,j)
w=7
return C.b(f.kf("me-explique-token",C.a5(["acao","token"],j,j),i).aL(0,D.l2),$async$dJP)
case 7:p=a0
o=F.e47(p.a)
if(!A.eRe(o.c))throw C.y(B.dta)
u=o
w=1
break
t=2
w=6
break
case 4:t=3
e=s.pop()
f=C.a2(e)
if(f instanceof C.vO){n=f
m=C.am(e)
l=n.b
if(x.f.b(l)){f=J.w(l,"codigo")
g=C.n(f==null?"":f)}else g=""
k=g
throw C.y(F.bw5(A.eNp(n.a,k)))}else throw e
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$dJP,v)},
e3B(d,e,f,g){return new A.KN(g,f,e,d,null)},
rB:function rB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
KN:function KN(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.y=g
_.a=h},
amU:function amU(d,e,f,g,h,i,j){var _=this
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
dkt:function dkt(d){this.a=d},
dk8:function dk8(d,e,f){this.a=d
this.b=e
this.c=f},
djv:function djv(){},
djw:function djw(d,e){this.a=d
this.b=e},
dk3:function dk3(){},
dk4:function dk4(d){this.a=d},
dk5:function dk5(){},
dk6:function dk6(){},
dk2:function dk2(d){this.a=d},
diW:function diW(d,e){this.a=d
this.b=e},
djE:function djE(d,e){this.a=d
this.b=e},
djD:function djD(d){this.a=d},
djF:function djF(){},
dk0:function dk0(d,e){this.a=d
this.b=e},
dk1:function dk1(d,e){this.a=d
this.b=e},
dk_:function dk_(d,e){this.a=d
this.b=e},
djZ:function djZ(d,e,f){this.a=d
this.b=e
this.c=f},
dj1:function dj1(){},
dj0:function dj0(d){this.a=d},
dj_:function dj_(d){this.a=d},
djN:function djN(d){this.a=d},
djM:function djM(d){this.a=d},
djz:function djz(d){this.a=d},
dja:function dja(d,e){this.a=d
this.b=e},
djB:function djB(d,e){this.a=d
this.b=e},
djC:function djC(d){this.a=d},
dj2:function dj2(){},
dj3:function dj3(d){this.a=d},
dj4:function dj4(d){this.a=d},
dj5:function dj5(d,e){this.a=d
this.b=e},
dj6:function dj6(d,e){this.a=d
this.b=e},
dko:function dko(d,e){this.a=d
this.b=e},
dkp:function dkp(d){this.a=d},
djA:function djA(d){this.a=d},
dk7:function dk7(d){this.a=d},
djQ:function djQ(d,e){this.a=d
this.b=e},
djR:function djR(d,e){this.a=d
this.b=e},
djS:function djS(d){this.a=d},
djU:function djU(d){this.a=d},
djO:function djO(d,e){this.a=d
this.b=e},
djV:function djV(d){this.a=d},
djT:function djT(d){this.a=d},
djP:function djP(d,e){this.a=d
this.b=e},
djW:function djW(d){this.a=d},
djX:function djX(d,e,f){this.a=d
this.b=e
this.c=f},
djY:function djY(d){this.a=d},
djL:function djL(d){this.a=d},
dj7:function dj7(d){this.a=d},
dj8:function dj8(d,e){this.a=d
this.b=e},
diZ:function diZ(d){this.a=d},
diX:function diX(d,e){this.a=d
this.b=e},
diY:function diY(d){this.a=d},
dj9:function dj9(d){this.a=d},
dks:function dks(d){this.a=d},
dkr:function dkr(d){this.a=d},
dkq:function dkq(d){this.a=d},
dkd:function dkd(){},
dke:function dke(d,e){this.a=d
this.b=e},
dkf:function dkf(d){this.a=d},
dkh:function dkh(){},
dkg:function dkg(d){this.a=d},
dki:function dki(d){this.a=d},
djJ:function djJ(d,e){this.a=d
this.b=e},
djH:function djH(d){this.a=d},
djI:function djI(d,e){this.a=d
this.b=e},
djG:function djG(){},
djK:function djK(){},
dkk:function dkk(d,e){this.a=d
this.b=e},
dkl:function dkl(){},
dkm:function dkm(){},
dkn:function dkn(d){this.a=d},
dkj:function dkj(d){this.a=d},
djo:function djo(d){this.a=d},
djp:function djp(d){this.a=d},
djq:function djq(d,e){this.a=d
this.b=e},
djr:function djr(d){this.a=d},
djn:function djn(d){this.a=d},
djs:function djs(d){this.a=d},
djt:function djt(d){this.a=d},
djl:function djl(d){this.a=d},
djm:function djm(d){this.a=d},
dju:function dju(d){this.a=d},
djy:function djy(d){this.a=d},
djx:function djx(d){this.a=d},
dje:function dje(d){this.a=d},
djf:function djf(d){this.a=d},
djd:function djd(d){this.a=d},
djg:function djg(d){this.a=d},
djh:function djh(d){this.a=d},
dji:function dji(d){this.a=d},
djc:function djc(d){this.a=d},
djk:function djk(){},
djj:function djj(d,e){this.a=d
this.b=e},
djb:function djb(d,e,f){this.a=d
this.b=e
this.c=f},
dka:function dka(d){this.a=d},
dk9:function dk9(d,e){this.a=d
this.b=e},
dkb:function dkb(d){this.a=d},
dkc:function dkc(d){this.a=d},
aeX:function aeX(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a1K:function a1K(d,e){this.c=d
this.a=e},
aPp:function aPp(d,e){var _=this
_.d=$
_.cj$=d
_.au$=e
_.c=_.a=null},
a1x:function a1x(d,e){this.c=d
this.a=e},
aNW:function aNW(d,e){var _=this
_.d=$
_.cj$=d
_.au$=e
_.c=_.a=null},
ckm:function ckm(d,e){this.a=d
this.b=e},
T0:function T0(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aSo:function aSo(d){var _=this
_.e=_.d=$
_.f=d
_.r=""
_.w=!1
_.x=0
_.c=_.a=null},
cAf:function cAf(d){this.a=d},
cAg:function cAg(d,e){this.a=d
this.b=e},
cAi:function cAi(d){this.a=d},
cAh:function cAh(d){this.a=d},
cAn:function cAn(d){this.a=d},
cAo:function cAo(d){this.a=d},
cAm:function cAm(){},
cAp:function cAp(d,e){this.a=d
this.b=e},
cAl:function cAl(d,e){this.a=d
this.b=e},
cAq:function cAq(d){this.a=d},
cAk:function cAk(){},
cAr:function cAr(d,e){this.a=d
this.b=e},
cAj:function cAj(d,e){this.a=d
this.b=e},
cAs:function cAs(d,e){this.a=d
this.b=e},
a0Y:function a0Y(d,e){this.c=d
this.a=e},
cdA:function cdA(){},
cdB:function cdB(d){this.a=d},
cdD:function cdD(){},
cdC:function cdC(d){this.a=d},
cdE:function cdE(d,e){this.a=d
this.b=e},
cdF:function cdF(d,e){this.a=d
this.b=e},
cdG:function cdG(d,e){this.a=d
this.b=e},
ap2:function ap2(){},
apa:function apa(){},
aXI:function aXI(){},
dSV(d,e){var w=C.V("\\s+",!0,!1,!1,!1),v=D.b.q(C.a7(d,w," "))
if(v.length<=e)return v
return D.b.q(D.b.Z(v,0,e-1))+"\u2026"},
eNq(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j="_acao",i="professor-genui-local",h=A.dSV(D.b.q(a2).length===0?"Tema do Professor":a2,90),g=A.dSV(a1,420),f=g.length===0?"Comece separando a regra, a excecao e a consequencia de "+h+".":g,e=new A.dIT(),d=[e.$3("cardIdeia","Ideia central",f),e.$5$acao$rotuloAcao("cardExemplo","Exemplo pratico","Troque os nomes por pessoas comuns e pergunte: quem fez, o que fez, qual regra entra e o que acontece depois.","exemplo","Ver caminho do exemplo"),e.$3("cardPegadinha","Pegadinha","Nao confunda a regra geral com a excecao. Em prova, uma palavra como sempre, nunca ou somente pode mudar a resposta."),e.$5$acao$rotuloAcao("cardQuestao","Questao rapida","Explique "+h+" em uma frase, depois diga uma excecao e uma consequencia.","questao_rapida","Responder mentalmente"),e.$5$acao$rotuloAcao("cardPasso","Proximo passo","Volte ao texto da lei, marque os verbos principais e compare com uma questao comentada.","proximo_passo","Marcar caminho")],a0=[]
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
eI9(d,e,f,g,h){if(!f)return"Firebase AI desligado no Remote Config. Padrao seguro: desligado para nao gastar quota."
return"Firebase ainda nao configurado nesta build. Falta google-services.json no Android ou GoogleService-Info.plist no iOS."},
aZH(d){var w=0,v=C.l(x.S),u,t,s,r,q
var $async$aZH=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:w=3
return C.b(C.bl(),$async$aZH)
case 3:s=f
r=Date.now()
q=A.e7q(new C.aL(r,0,!1))
r=s.a
t=J.P(r)
if(C.bg(t.h(r,"firebase_ai_professor_chamadas_dia_dia"))!==q){u=0
w=1
break}r=C.ew(t.h(r,"firebase_ai_professor_chamadas_dia"))
u=r==null?0:r
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$aZH,v)},
a3C(){var w=0,v=C.l(x.H),u,t,s,r
var $async$a3C=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=2
return C.b(C.bl(),$async$a3C)
case 2:u=e
t=Date.now()
s=A.e7q(new C.aL(t,0,!1))
w=3
return C.b(A.aZH(null),$async$a3C)
case 3:r=e
w=4
return C.b(u.aQ("String","firebase_ai_professor_chamadas_dia_dia",s),$async$a3C)
case 4:w=5
return C.b(u.aQ("Int","firebase_ai_professor_chamadas_dia",r+1),$async$a3C)
case 5:return C.j(null,v)}})
return C.k($async$a3C,v)},
e7q(d){return""+C.cH(d)+"-"+D.b.aM(D.m.n(C.cB(d)),2,"0")+"-"+D.b.aM(D.m.n(C.d9(d)),2,"0")},
eHi(d,e,f){var w=null
return C.dk(D.M,w,new A.dC_(f,e),w,d,!0,!0,!0,w,w,w,!1,!1,x.H)},
dIT:function dIT(){},
a9Y:function a9Y(d,e,f){this.c=d
this.d=e
this.a=f},
aj8:function aj8(d){var _=this
_.f=_.e=_.d=$
_.r=d
_.w=$
_.x="Cards locais prontos. Nenhuma quota foi gasta para montar esta tela."
_.y=!1
_.z=0
_.c=_.a=null},
cpy:function cpy(d){this.a=d},
cpx:function cpx(d,e){this.a=d
this.b=e},
cpv:function cpv(d){this.a=d},
cpz:function cpz(d){this.a=d},
cpw:function cpw(d,e){this.a=d
this.b=e},
cpu:function cpu(d){this.a=d},
cpk:function cpk(d,e){this.a=d
this.b=e},
cpj:function cpj(d,e){this.a=d
this.b=e},
cpn:function cpn(d,e){this.a=d
this.b=e},
cpo:function cpo(d,e,f){this.a=d
this.b=e
this.c=f},
cpl:function cpl(d){this.a=d},
cpm:function cpm(d){this.a=d},
cpp:function cpp(d){this.a=d},
cpq:function cpq(d,e,f){this.a=d
this.b=e
this.c=f},
cpr:function cpr(d,e){this.a=d
this.b=e},
cps:function cps(d){this.a=d},
cpt:function cpt(d){this.a=d},
dC_:function dC_(d,e){this.a=d
this.b=e},
dDU(d,e){return A.eIy(d,e)},
eIy(d,e){var w=0,v=C.l(x.N),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$dDU=C.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)A:switch(w){case 0:k=d.e
if(k.length===0){u=""
w=1
break}t=4
m=$.b1().b
m===$&&C.f()
w=7
return C.b(m.a0(k).aD(0,"*").bD(400).aL(0,D.dW),$async$dDU)
case 7:r=g
k=C.V("[^0-9]",!0,!1,!1,!1)
q=C.a7(e,k,"")
for(k=J.aj(r);k.t();){p=k.gC(k)
m=J.w(p,"numero")
if(m==null)m=J.w(p,"artigo")
if(m==null)m=J.w(p,"numero_artigo")
o=C.n(m==null?"":m)
m=C.V("[^0-9]",!0,!1,!1,!1)
if(C.a7(o,m,"")!==q)continue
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
return C.k($async$dDU,v)},
ebB(d){var w=new C.aa(d,new A.dJl(new A.dJm()),C.a_(d).i("aa<1,c>")).a3(0,"\n\n")
return"ME EXPLIQUE \xb7 Direito Prime\nExplica\xe7\xe3o registrada em "+new C.aL(Date.now(),0,!1).hU().n(0)+"\n\n"+w+"\n"},
eOb(a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2={},a3=new C.aL(Date.now(),0,!1),a4=new A.dKb(),a5=new A.dKe(a4),a6=new A.dKi(),a7=x.s,a8=C.a([C.a([],a7)],x.l0)
a2.a=48
w=new A.dKg(a2,a8)
v=new A.dKf(a2,a8,new A.dKc())
v.$4$cinza$negrito$tamanho("Me Explique",0,!0,18)
a2.a+=20
v.$3$cinza$tamanho("Direito Prime, registrado em "+C.n(a4.$1(C.d9(a3)))+"/"+C.n(a4.$1(C.cB(a3)))+"/"+C.cH(a3)+", "+C.n(a4.$1(C.j5(a3)))+":"+C.n(a4.$1(C.kv(a3))),120,10)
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
k=new A.dKh(l)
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
k.$1("<< /Length "+D.fm.bF(g).length+" >>\nstream\n"+g+"\nendstream")}f=new C.C6($.x7())
e=new A.dKd(f)
e.$1("%PDF-1.4\n")
d=C.a([],x.t)
for(i=0;i<l.length;i=a0){d.push(f.gD(0))
a0=i+1
e.$1(""+a0+" 0 obj\n")
f.E(0,l[i])
e.$1("\nendobj\n")}a1=f.gD(0)
e.$1("xref\n0 "+(l.length+1)+"\n")
e.$1("0000000000 65535 f \n")
for(a7=d.length,s=0;s<d.length;d.length===a7||(0,C.I)(d),++s)e.$1(D.b.aM(D.m.n(d[s]),10,"0")+" 00000 n \n")
e.$1("trailer\n<< /Size "+(l.length+1)+" /Root 1 0 R >>\nstartxref\n"+a1+"\n%%EOF\n")
return f.aW1()},
aCn:function aCn(d,e,f){this.a=d
this.b=e
this.c=f},
dJm:function dJm(){},
dJl:function dJl(d){this.a=d},
dKb:function dKb(){},
dKe:function dKe(d){this.a=d},
dKc:function dKc(){},
dKi:function dKi(){},
dKg:function dKg(d,e){this.a=d
this.b=e},
dKf:function dKf(d,e,f){this.a=d
this.b=e
this.c=f},
dKh:function dKh(d){this.a=d},
dKd:function dKd(d){this.a=d},
ewY(d){var w
switch(d){case"URL_RETRIEVAL_STATUS_UNSPECIFIED":w=B.ayW
break
case"URL_RETRIEVAL_STATUS_SUCCESS":w=B.f5u
break
case"URL_RETRIEVAL_STATUS_ERROR":w=B.f5x
break
case"URL_RETRIEVAL_STATUS_PAYWALL":w=B.f5v
break
case"URL_RETRIEVAL_STATUS_UNSAFE":w=B.f5w
break
default:w=B.ayW
break}return w},
eku(d){var w
switch(d){case"BLOCK_REASON_UNSPECIFIED":w=B.W_
break
case"SAFETY":w=B.aGA
break
case"BLOCKLIST":w=B.aGx
break
case"PROHIBITED_CONTENT":w=B.aGB
break
case"IMAGE_SAFETY":w=B.aGy
break
case"OTHER":w=B.aGz
break
default:w=B.W_
break}return w},
eo_(d){var w
switch(d){case"UNSPECIFIED":w=B.Nm
break
case"STOP":w=B.b9R
break
case"MAX_TOKENS":w=B.b9N
break
case"SAFETY":w=B.a1D
break
case"RECITATION":w=B.a1C
break
case"OTHER":w=B.b9P
break
case"MALFORMED_FUNCTION_CALL":w=B.b9S
break
case"BLOCKLIST":w=B.b9H
break
case"PROHIBITED_CONTENT":w=B.b9X
break
case"SPII":w=B.b9Q
break
case"IMAGE_SAFETY":w=B.b9K
break
case"IMAGE_PROHIBITED_CONTENT":w=B.b9T
break
case"IMAGE_OTHER":w=B.b9J
break
case"NO_IMAGE":w=B.b9O
break
case"IMAGE_RECITATION":w=B.b9V
break
case"LANGUAGE":w=B.b9M
break
case"UNEXPECTED_TOOL_CALL":w=B.b9L
break
case"TOO_MANY_TOOL_CALLS":w=B.b9I
break
case"MISSING_THOUGHT_SIGNATURE":w=B.b9W
break
case"MALFORMED_RESPONSE":w=B.b9U
break
case"UNKNOWN":w=B.Nm
break
default:w=B.Nm
break}return w},
elS(d){var w
switch(d){case"MODALITY_UNSPECIFIED":w=B.ZN
break
case"TEXT":w=B.b_k
break
case"IMAGE":w=B.b_j
break
case"VIDEO":w=B.b_l
break
case"AUDIO":w=B.b_h
break
case"DOCUMENT":w=B.b_i
break
default:w=B.ZN
break}return w},
eq5(d){var w
switch(d){case"MEDIA_RESOLUTION_LOW":w=B.d5x
break
case"MEDIA_RESOLUTION_MEDIUM":w=B.d5y
break
case"MEDIA_RESOLUTION_HIGH":w=B.d5w
break
case"MEDIA_RESOLUTION_ULTRA_HIGH":w=B.d5z
break
default:w=B.d5v
break}return w},
eO8(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="promptTokenCount",g="candidatesTokenCount",f="responseTokenCount",e="totalTokenCount",d="thoughtsTokenCount",a0="toolUsePromptTokenCount",a1="promptTokensDetails",a2="candidatesTokensDetails",a3="responseTokensDetails",a4="toolUsePromptTokensDetails",a5="cachedContentTokenCount",a6="cacheTokensDetails"
if(!x.G.b(a7))throw C.y(A.l0("UsageMetadata",a7))
A:{w=J.P(a7)
v=w.h(a7,h)
if(v==null)w.V(a7,h)
break A}B:{u=w.h(a7,g)
if(u==null)t=w.V(a7,g)
else t=!0
if(t)t=C.kY(u)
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
if(t){t=J.bC(o,A.dCs(),x.D)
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
if(t){t=J.bC(m,A.dCs(),x.D)
C.G(t,t.$ti.i("at.E"))
break G}break G}H:{k=w.h(a7,a4)
if(k==null)t=w.V(a7,a4)
else t=!0
if(t)t=x.j.b(k)
else t=!1
if(t){t=J.bC(k,A.dCs(),x.D)
C.G(t,t.$ti.i("at.E"))
break H}break H}I:{j=w.h(a7,a5)
if(j==null)w.V(a7,a5)
break I}J:{i=w.h(a7,a6)
if(i==null)w=w.V(a7,a6)
else w=!0
if(w)w=x.j.b(i)
else w=!1
if(w){w=J.bC(i,A.dCs(),x.D)
C.G(w,w.$ti.i("at.E"))
break J}break J}return new A.bSL()},
eFC(d){var w,v="tokenCount"
if(!x.f.b(d))throw C.y(A.l0("ModalityTokenCount",d))
w=J.P(d)
A.elS(w.h(d,"modality"))
if(w.V(d,v)){C.ea(w.h(d,v))
return new A.P6()}else return new A.P6()},
eO2(d){var w,v,u,t,s,r="citationSources",q="citations"
A:{w=x.f.b(d)
v=!1
if(w){u=J.P(d)
t=u.h(d,r)
if(t==null)u=u.V(d,r)
else u=!0
if(u)v=x.j.b(t)}else t=null
if(v){v=w?t:J.w(d,r)
v=J.bC(x.W.a(v),A.e9z(),x.hm)
C.G(v,v.$ti.i("at.E"))
v=new A.ata()
break A}v=!1
if(w){u=J.P(d)
s=u.h(d,q)
if(s==null)u=u.V(d,q)
else u=!0
if(u)v=x.j.b(s)}else s=null
if(v){v=w?s:J.w(d,q)
v=J.bC(x.W.a(v),A.e9z(),x.hm)
C.G(v,v.$ti.i("at.E"))
v=new A.ata()
break A}v=C.aF(A.l0("CitationMetadata",d))}return v},
eFv(d){var w,v
if(!x.f.b(d))throw C.y(A.l0("CitationSource",d))
w=J.P(d)
v=C.bg(w.h(d,"uri"))
C.ew(w.h(d,"startIndex"))
C.ew(w.h(d,"endIndex"))
if(v!=null)C.d3(v,0,null)
C.bg(w.h(d,"license"))
return new A.Vl()},
eO5(d){var w,v,u,t,s,r,q="searchEntryPoint",p="SearchEntryPoint",o="groundingChunks",n="groundingSupports",m="webSearchQueries",l=x.f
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
if(l){l=J.bC(t,A.eHB(),x.kh)
C.G(l,l.$ti.i("at.E"))
break B}break B}C:{s=w.h(d,n)
if(s==null)l=w.V(d,n)
else l=!0
if(l)l=x.W.b(s)
else l=!1
if(l){l=x.mB
C.G(new C.e_(J.bC(s,A.eHC(),x.dN),l),l.i("K.E"))
break C}break C}D:{r=w.h(d,m)
if(r==null)l=w.V(d,m)
else l=!0
if(l)l=x.W.b(r)
else l=!1
if(l){l=J.fv(r,x.N)
C.G(l,l.$ti.i("K.E"))
break D}break D}return new A.bhZ()},
eFx(d){var w,v,u,t=x.f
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
C.bg(t.h(w,"placeId"))}return new A.WB()},
eFy(d){var w,v,u,t=x.f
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
t=new A.bCI()
break A}t=null
break A}if(t==null)return null
t=x.g.a(w.h(d,"groundingChunkIndices"))
if(t!=null)J.dt(t,x.S)
return new A.Or()},
eFG(d){var w,v
if(!x.f.b(d))throw C.y(A.l0("UrlMetadata",d))
w=J.P(d)
v=C.bg(w.h(d,"retrievedUrl"))
if(v!=null)C.d3(v,0,null)
A.ewY(w.h(d,"urlRetrievalStatus"))
return new A.a_K()},
eO7(d){var w
if(!x.f.b(d))throw C.y(A.l0("UrlContextMetadata",d))
w=x.A.a(J.w(d,"urlMetadata"))
if(w==null)w=[]
w=J.bC(w,A.eHD(),x.j2)
C.G(w,w.$ti.i("at.E"))
return new A.bSG()},
ely(d){var w
switch(d){case"LANGUAGE_UNSPECIFIED":w=B.XF
break
case"PYTHON":w=B.aRP
break
default:w=B.XF
break}return w},
er3(d){var w
switch(d){case"OUTCOME_UNSPECIFIED":w=B.amM
break
case"OUTCOME_OK":w=B.deI
break
case"OUTCOME_FAILED":w=B.deH
break
case"OUTCOME_DEADLINE_EXCEEDED":w=B.deG
break
default:w=B.amM
break}return w},
Ww:function Ww(d,e){this.a=d
this.b=e},
bgi:function bgi(){},
bgj:function bgj(){},
bgk:function bgk(){},
aaF:function aaF(d,e){this.a=d
this.b=e},
bSL:function bSL(){},
Nd:function Nd(d,e,f){this.a=d
this.d=e
this.e=f},
bCI:function bCI(){},
WB:function WB(){},
Or:function Or(){},
bhZ:function bhZ(){},
Ry:function Ry(d,e,f){this.c=d
this.a=e
this.b=f},
a_K:function a_K(){},
bSG:function bSG(){},
Q3:function Q3(){},
Hi:function Hi(d,e,f){this.c=d
this.a=e
this.b=f},
xH:function xH(d,e,f){this.c=d
this.a=e
this.b=f},
Os:function Os(d,e,f){this.c=d
this.a=e
this.b=f},
ata:function ata(){},
Vl:function Vl(){},
lA:function lA(d,e,f){this.c=d
this.a=e
this.b=f},
P6:function P6(){},
Hz:function Hz(d,e,f){this.c=d
this.a=e
this.b=f},
P1:function P1(d,e,f){this.c=d
this.a=e
this.b=f},
asv:function asv(){},
bgl:function bgl(d,e,f,g,h,i,j,k,l,m){var _=this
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
atw:function atw(d,e,f){this.c=d
this.a=e
this.b=f},
XC:function XC(d,e,f){this.c=d
this.a=e
this.b=f},
ey0(d){var w,v
if(!D.b.k(d,"/"))return new C.ajX(d,"models")
w=C.a(d.split("/"),x.s)
v=D.c.gN(w)
return new C.ajX(C.c3(w,1,null,x.N).a3(0,"/"),v)},
eko(d,e,f,g){return new A.b3L(d,f,e,g)},
bKl:function bKl(d,e){this.a=d
this.b=e},
dR2:function dR2(d,e){this.a=d
this.b=e},
ceW:function ceW(d,e){this.a=d
this.b=e},
b3K:function b3K(){},
b3L:function b3L(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b3I:function b3I(){},
dP6:function dP6(d,e,f,g,h,i,j,k){var _=this
_.f=d
_.r=e
_.w=f
_.x=g
_.y=h
_.c=i
_.a=j
_.b=k},
bj_:function bj_(d,e,f){this.a=d
this.b=e
this.c=f},
eO3(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="role",h="parts"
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
p=J.bC(x.W.a(p),A.ea6(),x.j9)
p=C.G(p,p.$ti.i("at.E"))
p=new A.xr(q,p)
break A}p=!1
if(w){if(n==null)o=m?v:J.eH(d,i)
else o=!0
if(o)p=typeof n=="string"}if(p){p=new A.xr(C.be(w?n:J.w(d,i)),C.a([],x.ce))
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
p=J.bC(x.W.a(p),A.ea6(),x.j9)
p=C.G(p,p.$ti.i("at.E"))
p=new A.xr(j,p)
break A}p=C.aF(A.l0("Content",d))}return p},
eO6(b9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6="thoughtSignature",a7="level",a8="functionCall",a9="executableCode",b0="language",b1="codeExecutionResult",b2="inlineData",b3="mimeType",b4="fileData",b5="file_data",b6="file_uri",b7="mime_type",b8=x.G
if(!b8.b(b9)){C.n(b9)
return new A.Rv(C.a5(["unhandled",b9],x.N,x.X),!1,a5)}w=J.d6(b9)
if(w.V(b9,"thought")){v=w.h(b9,"thought")
v.toString
C.km(v)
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
if(q){q=A.eq5(C.be(r?o:J.w(s,a7)))
break A}q=a5
break A}if(w.V(b9,a8)){n=w.h(b9,a8)
if(v.b(n)&&J.eH(n,"name")){w=J.P(n)
v=C.be(w.h(n,"name"))
b8=w.V(n,"args")?b8.a(w.h(n,"args")):C.H(x.N,x.X)
return new A.aw9(v,b8,C.bg(w.h(n,"id")),u,t)}else throw C.y(A.l0(a8,n))}if(w.V(b9,a9)){m=w.h(b9,a9)
if(v.b(m)){b8=J.d6(m)
b8=b8.V(m,b0)&&b8.V(m,"code")}else b8=!1
if(b8){b8=J.P(m)
return new A.avd(A.ely(C.be(b8.h(m,b0))),C.be(b8.h(m,"code")),u,t)}else throw C.y(A.l0(a9,m))}if(w.V(b9,b1)){l=w.h(b9,b1)
if(v.b(l)){b8=J.P(l)
k=b8.h(l,"outcome")
j=b8.h(l,"output")
if(typeof k=="string"&&x.x.b(j)){b8=A.er3(k)
return new A.atv(b8,j==null?"":j,u,t)}}throw C.y(A.l0(b1,l))}if(w.V(b9,b2)){i=w.h(b9,b2)
if(v.b(i)){b8=J.d6(i)
b8=b8.V(i,b3)&&b8.V(i,"data")}else b8=!1
if(b8){b8=J.P(i)
return new A.axd(C.be(b8.h(i,b3)),D.mS.bF(C.be(b8.h(i,"data"))),C.iZ(b8.h(i,"willContinue")),q,u,t)}else throw C.y(A.l0(b2,i))}B:{h=w.h(b9,"text")
if(h==null)b8=w.V(b9,"text")
else b8=!0
if(b8)b8=typeof h=="string"
else b8=!1
if(b8){g=w.h(b9,"speechMetadata")
C:{if(v.b(g)){b8=J.P(g)
b8=new A.bGS(C.bg(b8.h(g,"speaker")),C.bg(b8.h(g,"style")))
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
if(b8){b8=new A.avp(d,e,q,u,t)
break B}b8=new A.dK4(b9).$0()
break B}return b8},
e3Z(d){return new A.uQ(d,null,null,null)},
xr:function xr(d,e){this.a=d
this.b=e},
b7O:function b7O(){},
dK4:function dK4(d){this.a=d},
na:function na(){},
Rv:function Rv(d,e,f){this.c=d
this.a=e
this.b=f},
uQ:function uQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
axd:function axd(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
aw9:function aw9(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
avp:function avp(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
avd:function avd(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
atv:function atv(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
eFu(d){var w,v,u,t,s,r,q,p,o,n,m,l="safetyRatings",k="citationMetadata",j="finishReason",i="finishMessage",h="groundingMetadata",g="urlContextMetadata"
if(!x.f.b(d))throw C.y(A.l0("Candidate",d))
w=J.d6(d)
if(w.V(d,"content")){v=w.h(d,"content")
v=A.eO3(v==null?C.Tz(v):v)}else v=new A.xr(null,C.a([],x.ce))
A:{u=w.h(d,l)
if(u==null)t=w.V(d,l)
else t=!0
if(t)t=x.W.b(u)
else t=!1
if(t){t=J.bC(u,A.e9A(),x.ev)
C.G(t,t.$ti.i("at.E"))
break A}break A}B:{s=w.h(d,k)
if(s==null)t=w.V(d,k)
else t=!0
if(t)t=s!=null
else t=!1
if(t){A.eO2(s)
break B}break B}C:{r=w.h(d,j)
if(r==null)t=w.V(d,j)
else t=!0
if(t)t=r!=null
else t=!1
if(t){t=A.eo_(r)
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
if(n){A.eO5(o)
break E}break E}F:{m=w.h(d,g)
if(m==null)w=w.V(d,g)
else w=!0
if(w)w=m!=null
else w=!1
if(w){A.eO7(m)
break F}break F}return new A.Nd(v,t,p)},
eFD(d){var w,v,u,t,s,r="PromptFeedback",q=null,p="blockReason",o="blockReasonMessage"
if(!x.f.b(d))throw C.y(A.l0(r,d))
w=J.P(d)
if(w.gae(d))return new A.aaF(q,q)
v=w.h(d,"safetyRatings")
if(v!=null&&!x.W.b(v))throw C.y(A.l0(r,d))
if(x.W.b(v)){u=J.bC(v,A.e9A(),x.ev)
C.G(u,u.$ti.i("at.E"))}A:{t=w.h(d,p)
if(t==null)u=w.V(d,p)
else u=!0
if(u)u=typeof t=="string"
else u=!1
if(u){u=A.eku(t)
break A}u=q
break A}B:{s=w.h(d,o)
if(s==null)w=w.V(d,o)
else w=!0
if(w)w=typeof s=="string"
else w=!1
if(w){w=s
break B}w=q
break B}return new A.aaF(u,w)},
eFE(d){var w,v,u,t,s="SafetyRating"
if(!x.f.b(d))throw C.y(A.l0(s,d))
w=J.P(d)
if(w.gae(d))return new A.Q3()
v=w.h(d,"blocked")
if(v!=null&&!C.hB(v))throw C.y(A.l0(s,d))
u=w.h(d,"category")
t=w.h(d,"probability")
if(u!=null)A.eFz(u)
if(t!=null)A.eFA(t)
C.iZ(v)
return new A.Q3()},
eFA(d){var w
A:{if("UNSPECIFIED"===d||"HARM_PROBABILITY_UNSPECIFIED"===d){w=B.a1U
break A}if("NEGLIGIBLE"===d){w=B.bmU
break A}if("LOW"===d){w=B.bmS
break A}if("MEDIUM"===d){w=B.bmT
break A}if("HIGH"===d){w=B.bmR
break A}w=B.a1U
break A}return w},
eFz(d){var w
switch(d){case"HARM_CATEGORY_UNSPECIFIED":w=B.a1T
break
case"HARM_CATEGORY_HARASSMENT":w=B.bmM
break
case"HARM_CATEGORY_HATE_SPEECH":w=B.bmK
break
case"HARM_CATEGORY_SEXUALLY_EXPLICIT":w=B.bmP
break
case"HARM_CATEGORY_DANGEROUS_CONTENT":w=B.bmO
break
case"HARM_CATEGORY_IMAGE_HATE":w=B.bmL
break
case"HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT":w=B.bmN
break
case"HARM_CATEGORY_IMAGE_HARASSMENT":w=B.bmJ
break
case"HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT":w=B.bmQ
break
default:w=B.a1T
break}return w},
aus:function aus(){},
b9L:function b9L(){},
dOO(d){return new A.avy(d)},
eO4(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=null,b1="message",b2="details",b3="metadata",b4="consumer"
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
h=!1}if(k){w=new A.axl(l)
break A}k=!1
if(v){if(i==null)if(h)j=u
else{u=J.eH(b5,b1)
j=u
h=!0}else j=!0
if(j)k="User location is not supported for the API use."===i}if(k){w=new A.aF1()
break A}l=b0
k=!1
if(v){if(i==null)if(h)j=u
else{u=J.eH(b5,b1)
j=u
h=!0}else j=!0
if(j)if(typeof i=="string"){C.be(i)
k=D.b.k(i.toLowerCase(),"quota")
l=i}}if(k){w=new A.aAx(l)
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
w=a3}w=new A.aCL(C.be(w))
break A}w=!1
if(v){if(i==null)k=h?u:J.eH(b5,b1)
else k=!0
if(k)w=typeof i=="string"}if(w){w=new A.aCK(C.be(v?i:J.w(b5,b1)))
break A}w=C.aF(A.l0("server error",b5))}return w},
l0(d,e){return new A.avz("Unhandled format for "+d+": "+C.n(e))},
avy:function avy(d){this.a=d},
axl:function axl(d){this.a=d},
aF1:function aF1(){},
aCL:function aCL(d){this.a=d},
aAx:function aAx(d){this.a=d},
aCK:function aCK(d){this.a=d},
avz:function avz(d){this.a=d},
eo0(d){var w,v,u=$.ol,t=(u==null?$.ol=$.GN():u).tw("[DEFAULT]"),s=new C.u7(t)
C.iA(t,$.GM(),!0)
t=s
u=t.a.a
w=u+"::googleai::true"
if($.dOP.V(0,w)){u=$.dOP.h(0,w)
u.toString
return u}v=new A.avx(t,t.X1(x.r),t.X1(x.kL),"global",!0,!1,u,"plugins.flutter.io/firebase_vertexai")
A.eP3("flutter-fire-ai","5.3.0")
$.dOP.m(0,w,v)
return v},
avx:function avx(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j
_.b=k},
bGS:function bGS(d,e){this.a=d
this.b=e},
dZY(d){return $.dZX.bo(0,d.a.a,new A.be0(d))},
HU:function HU(d,e,f){var _=this
_.c=d
_.d=null
_.a=e
_.b=f},
be0:function be0(d){this.a=d},
be_:function be_(){},
b0M:function b0M(){},
b0R:function b0R(){},
b1e:function b1e(){},
b1f:function b1f(){},
eqm(d){var w=$.b_B(),v=new A.P3(new A.avB(""),d)
$.lW().m(0,v,w)
v.b7n(d)
return v},
eDO(d,e,f){var w=null
switch(C.cf().a){case 0:return w
case 2:case 4:return w
case 5:return w
case 1:case 3:return w}},
eDV(d,e){switch(C.cf().a){case 0:return null
case 2:case 4:return null
case 5:case 1:case 3:return null}},
a2N:function a2N(d){this.a=d},
P3:function P3(d,e){var _=this
_.b=d
_.c=$
_.d=null
_.e=!1
_.a=e},
bp4:function bp4(d){this.a=d},
bp3:function bp3(d,e){this.a=d
this.b=e},
bp5:function bp5(d){this.a=d},
dxL(d,e,f){var w,v,u,t=null
if(d==null)throw C.y(C.jM("channel-error",t,'Unable to establish connection on channel: "'+e+'".',t))
else{w=J.P(d)
if(w.gD(d)>1){v=w.h(d,0)
v.toString
C.be(v)
u=C.bg(w.h(d,1))
throw C.y(C.jM(v,w.h(d,2),u,t))}else if(!f&&w.gby(d)&&w.h(d,0)==null)throw C.y(C.jM("null-error",t,"Host platform returned null value for non-null return value.",t))}return C.fn(d)},
dVy(d,e){if(d==null)return[e]
return[d.a,d.b,d.c]},
dxz(d,e){if(d==null?e==null:d===e)return!0
if(typeof d=="number"&&typeof e=="number"){if(isNaN(d)&&isNaN(e))return!0
return!1}return J.A(d,e)},
aYl(d){var w,v,u
if(x.j.b(d))return C.e1(J.bC(d,A.eNv(),x.X))
if(x.f.b(d)){for(w=J.dl(d),w=w.gS(w),v=0;w.t();){u=w.gC(w)
v+=(A.aYl(u.a)*31^A.aYl(u.b))>>>0}return v}w=typeof d=="number"
if(w&&isNaN(d))return D.m.gG(9221120237041091e3)
if(w&&d===0)return D.m.gG(0)
return J.aK(d)},
dZV(d,e){var w=new C.m_("dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckFlutterApi.getCustomToken"+(e.length!==0?"."+e:""),B.x1,null,x.q)
if(d==null)w.FS(null)
else w.FS(new A.bdS(d))},
a8t:function a8t(d,e){this.a=d
this.b=e},
VM:function VM(d,e){this.a=d
this.b=e},
csD:function csD(){},
avB:function avB(d){this.b=d},
bdR:function bdR(){},
bdS:function bdS(d){this.a=d},
bTM:function bTM(){},
bTN:function bTN(){},
IH:function IH(d){this.a=d},
cn(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4){return new A.aua(l,s,v,a0,w)},
aua:function aua(d,e,f,g,h){var _=this
_.a=d
_.r=e
_.x=f
_.z=g
_.as=h},
eph(d,e,f,g,h,i,j,k,l){var w
C.xf(i,"other")
C.xf(d,"howMany")
w=D.l.a8(d)
if(w===d)d=w
switch(A.epg(f,d,null).$0().a){case 0:return l
case 1:return h
case 2:return j
case 3:return e
case 4:return g
case 5:return i}},
epg(d,e,f){var w,v,u,t,s
$.jC=e
w=$.eFN=f
$.k5=D.l.ac(e)
v=C.n(e)
u=D.b.ck(v,".")
w=u===-1?0:v.length-u-1
w=Math.min(w,3)
$.kZ=w
t=C.ea(Math.pow(10,w))
w=D.m.a4(D.l.eN(e*t),t)
$.Gr=w
A.eH2($.kZ,w)
s=A.dVw(d,A.eOv(),new A.bk1())
if($.e_E==s){w=$.e_F
w.toString
return w}else{w=$.dWZ().h(0,s)
$.e_F=w
$.e_E=s
w.toString
return w}},
bk1:function bk1(){},
cp(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new A.Xz(l,f,i,n,s,q,k,h,p,j,m,e,d,g)},
Xz:function Xz(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
eqV(d){return A.e0J(d,new A.brc(),null,!1,!1,null)},
eqW(d,e,f){return A.e0J(e,new A.brd(),d,!0,!0,f)},
e0J(a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=A.dVw(a2,A.ebN(),null)
a1.toString
w=$.dWY().h(0,a1)
v=w.e
u=$.dWS()
if(a7==null)a7=w.ay
t=a6?$.eiU().h(0,a7):null
if(t==null)t=a7
s=a3.$1(w)
r=w.r
if(s==null)r=new A.ayK(r,a4)
else{r=new A.ayK(r,a4)
new A.brb(w,new A.bHT(s),a5,t,a7,r).bFJ()}q=r.b
p=r.a
o=r.d
n=r.c
m=r.e
l=D.l.ac(Math.log(m)/$.ehI())
k=r.ax
j=r.f
i=r.r
h=r.w
g=r.x
f=r.y
e=r.z
d=r.Q
a0=r.at
return new A.bra(p,q,n,o,e,d,r.as,a0,k,a5,i,h,g,f,j,m,l,s,a1,w,r.ay,new C.et(""),v.charCodeAt(0)-u)},
eqX(d){return $.dWY().V(0,d)},
e0K(d){var w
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
bra:function bra(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2){var _=this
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
brc:function brc(){},
brd:function brd(){},
bre:function bre(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ayK:function ayK(d,e){var _=this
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
brb:function brb(d,e,f,g,h,i){var _=this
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
bHT:function bHT(d){this.a=d
this.b=0},
dSS(d){var w,v=d.length
if(v<3)return-1
w=d[2]
if(w==="-"||w==="_")return 2
if(v<4)return-1
v=d[3]
if(v==="-"||v==="_")return 3
return-1},
eGn(d){var w
if(d.length<5)return-1
w=d[4]
if(w==="-"||w==="_")return 4
return-1},
dTH(d){var w,v,u,t
if(d==null){if(A.eap()==null)$.e7o="en_US"
w=A.eap()
w.toString
return w}if(d==="C")return"en_ISO"
if(d.length<5)return d
v=A.dSS(d)
if(v===-1)return d
u=D.b.Z(d,0,v)
t=D.b.aC(d,v+1)
if(t.length<=3)t=t.toUpperCase()
return u+"_"+t},
dVw(d,e,f){var w,v,u
if(e.$1(d))return d
w=[A.eMs(),A.eMv(),A.eMu(),A.eMt(),new A.dMt(),new A.dMu(),new A.dMv()]
for(v=0;v<7;++v){u=w[v].$1(d)
if(e.$1(u))return u}return(f==null?A.eMr():f).$1(d)},
eGP(d){throw C.y(C.d2('Invalid locale "'+d+'"',null))},
dU3(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
ebn(d){var w,v
if(d==="invalid")return"in"
w=d.length
if(w<2)return d
v=A.dSS(d)
if(v===-1)if(w<4)return d.toLowerCase()
else return d
return D.b.Z(d,0,v).toLowerCase()},
eMN(d){var w,v,u,t
if(d.length<10)return d
w=A.dSS(d)
if(w===-1)return d
v=D.b.Z(d,0,w)
u=D.b.aC(d,w+1)
t=D.b.aC(u,A.eGn(u)+1)
if(t.length<=3)t=t.toUpperCase()
return v+"_"+t},
dMt:function dMt(){},
dMu:function dMu(){},
dMv:function dMv(){},
eD1(){return B.dx},
eH2(d,e){if(e===0){$.dB4=0
return}while(D.m.a4(e,10)===0){e=D.l.eN(e/10);--d}$.dB4=e},
eBK(){if($.k5===1&&$.kZ===0)return B.dE
return B.dx},
eBC(){if($.jC===1)return B.dE
return B.dx},
eBF(){if($.k5===0||$.jC===1)return B.dE
return B.dx},
eBG(){var w,v,u=$.jC
if(u===0)return B.Rq
if(u===1)return B.dE
if(u===2)return B.rC
if(D.c.k(C.a([3,4,5,6,7,8,9,10],x.t),D.l.a4($.jC,100)))return B.jJ
w=J.iN(89,x.S)
for(v=0;v<89;++v)w[v]=v+11
if(D.c.k(w,D.l.a4($.jC,100)))return B.jj
return B.dx},
eBP(){var w,v=$.jC,u=D.l.a4(v,10)
if(u===1&&D.l.a4(v,100)!==11)return B.dE
if(u===2||u===3||u===4){w=D.l.a4(v,100)
w=!(w===12||w===13||w===14)}else w=!1
if(w)return B.jJ
w=!0
if(u!==0)if(u!==5)if(u!==6)if(u!==7)if(u!==8)if(u!==9){v=D.l.a4(v,100)
v=v===11||v===12||v===13||v===14}else v=w
else v=w
else v=w
else v=w
else v=w
else v=w
if(v)return B.jj
return B.dx},
eBV(){var w,v=$.jC,u=D.l.a4(v,10)
if(u===1){w=D.l.a4(v,100)
w=!(w===11||w===71||w===91)}else w=!1
if(w)return B.dE
if(u===2){v=D.l.a4(v,100)
v=!(v===12||v===72||v===92)}else v=!1
if(v)return B.rC
if(u===3||u===4||u===9){v=x.t
v=!(D.c.k(C.a([10,11,12,13,14,15,16,17,18,19],v),D.l.a4($.jC,100))||D.c.k(C.a([70,71,72,73,74,75,76,77,78,79],v),D.l.a4($.jC,100))||D.c.k(C.a([90,91,92,93,94,95,96,97,98,99],v),D.l.a4($.jC,100)))}else v=!1
if(v)return B.jJ
v=$.jC
if(v!==0&&D.l.a4(v,1e6)===0)return B.jj
return B.dx},
eBX(){var w,v,u=$.kZ===0
if(u){w=$.k5
w=D.m.a4(w,10)===1&&D.m.a4(w,100)!==11}else w=!1
if(!w){w=$.Gr
w=D.m.a4(w,10)===1&&D.m.a4(w,100)!==11}else w=!0
if(w)return B.dE
w=!1
if(u){u=$.k5
v=D.m.a4(u,10)
if(v===2||v===3||v===4){u=D.m.a4(u,100)
u=!(u===12||u===13||u===14)}else u=w}else u=w
if(!u){u=$.Gr
w=D.m.a4(u,10)
if(w===2||w===3||w===4){u=D.m.a4(u,100)
u=!(u===12||u===13||u===14)}else u=!1}else u=!0
if(u)return B.jJ
return B.dx},
eC4(){var w=$.k5
if(w===1&&$.kZ===0)return B.dE
if(w!==0&&D.m.a4(w,1e6)===0&&$.kZ===0)return B.jj
return B.dx},
eCO(){var w=$.k5
if(w===1&&$.kZ===0)return B.dE
if((w===2||w===3||w===4)&&$.kZ===0)return B.jJ
if($.kZ!==0)return B.jj
return B.dx},
eCP(){var w=$.jC
if(w===0)return B.Rq
if(w===1)return B.dE
if(w===2)return B.rC
if(w===3)return B.jJ
if(w===6)return B.jj
return B.dx},
eCQ(){if($.jC!==1)if($.dB4!==0){var w=$.k5
w=w===0||w===1}else w=!1
else w=!0
if(w)return B.dE
return B.dx},
eDe(){if($.jC===1)return B.dE
var w=$.k5
if(w!==0&&D.m.a4(w,1e6)===0&&$.kZ===0)return B.jj
return B.dx},
eCj(){var w,v,u=$.kZ===0
if(u){w=$.k5
w=w===1||w===2||w===3}else w=!1
v=!0
if(!w){if(u){w=D.m.a4($.k5,10)
w=!(w===4||w===6||w===9)}else w=!1
if(!w)if(!u){u=D.m.a4($.Gr,10)
u=!(u===4||u===6||u===9)}else u=!1
else u=v}else u=v
if(u)return B.dE
return B.dx},
eDx(){var w=$.k5,v=w!==0
if(!v||w===1)return B.dE
if(v&&D.m.a4(w,1e6)===0&&$.kZ===0)return B.jj
return B.dx},
eDA(){var w=$.jC
if(w===1)return B.dE
if(w===2)return B.rC
if(w===3||w===4||w===5||w===6)return B.jJ
if(w===7||w===8||w===9||w===10)return B.jj
return B.dx},
eE0(){var w,v=$.k5
if(!(v===1&&$.kZ===0))w=v===0&&$.kZ!==0
else w=!0
if(w)return B.dE
if(v===2&&$.kZ===0)return B.rC
return B.dx},
eDr(){var w=$.k5
if(w===0||w===1)return B.dE
return B.dx},
eEN(){var w,v=$.dB4
if(v===0){w=$.k5
w=D.m.a4(w,10)===1&&D.m.a4(w,100)!==11}else w=!1
if(!w)v=D.m.a4(v,10)===1&&D.m.a4(v,100)!==11
else v=!0
if(v)return B.dE
return B.dx},
eBD(){var w=$.jC
if(w===0||w===1)return B.dE
return B.dx},
eF4(){if(D.l.a4($.jC,10)===1&&!D.c.k(C.a([11,12,13,14,15,16,17,18,19],x.t),D.l.a4($.jC,100)))return B.dE
var w=x.t
if(D.c.k(C.a([2,3,4,5,6,7,8,9],w),D.l.a4($.jC,10))&&!D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.l.a4($.jC,100)))return B.jJ
if($.Gr!==0)return B.jj
return B.dx},
eF5(){var w,v,u=!0
if(D.l.a4($.jC,10)!==0){w=x.t
if(!D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.l.a4($.jC,100)))u=$.kZ===2&&D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.m.a4($.Gr,100))}if(u)return B.Rq
u=$.jC
w=!0
if(!(D.l.a4(u,10)===1&&D.l.a4(u,100)!==11)){u=$.kZ===2
if(u){v=$.Gr
v=D.m.a4(v,10)===1&&D.m.a4(v,100)!==11}else v=!1
if(!v)u=!u&&D.m.a4($.Gr,10)===1
else u=w}else u=w
if(u)return B.dE
return B.dx},
eFd(){if($.kZ===0){var w=$.k5
w=D.m.a4(w,10)===1&&D.m.a4(w,100)!==11}else w=!1
if(!w){w=$.Gr
w=D.m.a4(w,10)===1&&D.m.a4(w,100)!==11}else w=!0
if(w)return B.dE
return B.dx},
eFh(){var w=$.jC
if(w===1)return B.dE
if(w===2)return B.rC
if(w===0||D.c.k(C.a([3,4,5,6,7,8,9,10],x.t),D.l.a4($.jC,100)))return B.jJ
if(D.c.k(C.a([11,12,13,14,15,16,17,18,19],x.t),D.l.a4($.jC,100)))return B.jj
return B.dx},
eFI(){var w,v,u,t=$.k5,s=t===1
if(s&&$.kZ===0)return B.dE
w=$.kZ===0
v=!1
if(w){u=D.m.a4(t,10)
if(u===2||u===3||u===4){v=D.m.a4(t,100)
v=!(v===12||v===13||v===14)}}if(v)return B.jJ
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
if(t)return B.jj
return B.dx},
eFR(){var w=$.k5,v=w!==0
if(!v||w===1)return B.dE
if(v&&D.m.a4(w,1e6)===0&&$.kZ===0)return B.jj
return B.dx},
eFe(){var w,v,u,t,s
if($.k5===1&&$.kZ===0)return B.dE
w=!0
if($.kZ===0){v=$.jC
if(v!==0)if(v!==1){u=J.iN(19,x.S)
for(t=0;t<19;t=s){s=t+1
u[t]=s}w=D.c.k(u,D.l.a4($.jC,100))}else w=!1}if(w)return B.jJ
return B.dx},
eGe(){var w,v,u,t=$.kZ===0
if(t){w=$.k5
w=D.m.a4(w,10)===1&&D.m.a4(w,100)!==11}else w=!1
if(w)return B.dE
w=!1
if(t){v=$.k5
u=D.m.a4(v,10)
if(u===2||u===3||u===4){w=D.m.a4(v,100)
w=!(w===12||w===13||w===14)}}if(w)return B.jJ
w=!0
if(!(t&&D.m.a4($.k5,10)===0)){if(t){v=D.m.a4($.k5,10)
v=v===5||v===6||v===7||v===8||v===9}else v=!1
if(!v)if(t){t=D.m.a4($.k5,100)
t=t===11||t===12||t===13||t===14}else t=!1
else t=w}else t=w
if(t)return B.jj
return B.dx},
eGu(){var w=$.jC,v=!0
if(w!==0)if(w!==1)w=$.k5===0&&$.Gr===1
else w=v
else w=v
if(w)return B.dE
return B.dx},
eGw(){var w,v=$.kZ===0
if(v&&D.m.a4($.k5,100)===1)return B.dE
if(v&&D.m.a4($.k5,100)===2)return B.rC
if(v){w=D.m.a4($.k5,100)
w=w===3||w===4}else w=!1
if(w||!v)return B.jJ
return B.dx},
eN2(d){return $.dWZ().V(0,d)},
y5:function y5(d,e){this.a=d
this.b=e},
aBS:function aBS(d){this.a=d},
eEK(d){return C.ey("0000-01-01T"+d)!=null},
eEp(d){return C.ey(d+"T00:00:00Z")!=null},
dGu:function dGu(){},
dGv:function dGv(){},
dGt:function dGt(){},
dGw:function dGw(){},
ov:function ov(d,e,f){this.c=d
this.a=e
this.b=f},
e05(d){var w,v=x.g.a(J.w(d,"prefixItems"))
if(v==null)return null
w=J.bC(v,new A.bl0(),x.X)
w=C.G(w,w.$ti.i("at.E"))
return w},
dPt(d){var w=C.c8(J.w(d,"minContains"))
return w==null?null:D.l.a8(w)},
bl0:function bl0(){},
eqY(d){var w=J.w(d,"dependentRequired")
if(x.f.b(w))return J.ml(w,new A.brh(),x.N,x.bF)
return null},
brh:function brh(){},
j7(d){return d},
bBM(d,e){var w,v,u,t=J.w(d,e)
if(t==null)return null
if(C.hB(t)){w=x.N
v=x.X
if(t)d=C.H(w,v)
else{u=x.z
d=C.a5(["not",C.H(u,u)],w,v)}return d}return x.G.a(t)},
dQb(d,e){var w=J.w(d,e)
if(x.f.b(w))return J.ml(w,new A.bBL(),x.N,x.G)
return null},
bBL:function bBL(){},
bBA:function bBA(d,e){this.c=d
this.e=e},
bBB:function bBB(){},
e9r(d,e,f){var w,v,u,t,s,r,q,p,o,n,m={},l=J.P(d),k=C.bg(l.h(d,"$id"))
m.a=e
if(k!=null)if(!(D.b.cL(k,"/")&&D.b.cL(e.geI(e),"/"+k))){w=e.aj(k)
m.a=w
v=w}else v=e
else v=e
f.$2(d,v)
u=new A.dBx(m,f)
t=new A.dBw(u)
for(v=x.G,s=0;s<4;++s){r=l.h(d,B.cpQ[s])
if(r!=null&&v.b(r))for(q=J.aj(J.hp(r));q.t();){p=q.gC(q)
if(v.b(p))u.$1(p)}}for(s=0;s<10;++s){o=l.h(d,B.c0b[s])
if(v.b(o))u.$1(o)}for(v=x.j,s=0;s<4;++s){n=l.h(d,B.coK[s])
if(v.b(n))t.$1(n)}},
bBC:function bBC(d,e){this.a=d
this.b=e},
bBE:function bBE(d){this.a=d},
bBD:function bBD(d,e,f){this.a=d
this.b=e
this.c=f},
dBx:function dBx(d,e){this.a=d
this.b=e},
dBw:function dBw(d){this.a=d},
wX(d,e,f,g,h){if(C.hB(d)){if(!d)return new A.tj(!1,new I.lK(C.a([A.jR(B.ayY,"Schema is false",f)],x.d),x.Y),new A.mp(C.au(x.N),C.au(x.S)))
return new A.tj(!0,B.F7,new A.mp(C.au(x.N),C.au(x.S)))}if(x.f.b(d))return A.Ei(J.cZ(d,x.N,x.X),e,f,g,h,null)
return new A.tj(!0,B.F7,new A.mp(C.au(x.N),C.au(x.S)))},
aBT(d,e,f){var w,v,u,t,s,r=null,q=null,p=null,o=q
if(o==null){u=x.G
o=new A.bBC(new A.bBA(C.H(x.N,u),new A.bBB()),C.H(x.jJ,u))}w=o
try{u=w
t=p
if(t==null)t=C.d3("local://schema",0,null)
s=t.F4()
u.b.m(0,s,d)
u.bJ0(d,s)
v=new A.ae8(d,f,t,u,B.al6,r,C.H(x.jJ,x.l7))
u=A.Ei(d,e,C.a([],x.s),v,C.a([d],x.d),null)
return u.b}finally{if(q==null)w.toString}},
Ei(c6,c7,c8,c9,d0,d1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=null,c2="$id",c3="$dynamicRef",c4=c9,c5=J.P(c6)
if(C.bg(c5.h(c6,c2))!=null){s=C.bg(c5.h(c6,c2))
s.toString
if(D.b.cL(s,"/")){s=c9.c
s=D.b.cL(s.geI(s),"/"+C.n(C.bg(c5.h(c6,c2))))}else s=!1
if(!s){s=C.bg(c5.h(c6,c2))
s.toString
c4=c9.alh(c9.c.aj(s))}}s=x.G
r=C.G(d0,s)
r.push(c6)
q=x.d
w=C.a([],q)
p=d1==null?new A.mp(C.au(x.N),C.au(x.S)):d1
if(C.bg(c5.h(c6,"$schema"))!=null)try{o=C.bg(c5.h(c6,"$schema"))
o.toString
v=C.d3(o,0,c1)
u=c4.aIr(v)
if(u!=null){t=J.w(u,"$vocabulary")
if(x.f.b(t))c4=c4.aNr(J.cZ(t,x.N,x.y))
else c4=c4.aNr(B.al6)}}catch(n){throw n}m=C.bg(c5.h(c6,c3))
if(m!=null){l=A.etb(c6,m,r,c4)
c5=x.N
if(l!=null){k=l.a
j=l.b
i=A.Ei(k,c7,c8,c4.alh(j),r,c1)
J.e4(w,i.b)
p=p.cg(i.c)
c5=C.ca(c6,c5,x.X)
c5.H(0,c3)
if(c5.a!==0){h=A.Ei(c5,c7,c8,c4,r,p)
J.e4(w,h.b)
p=p.cg(h.c)}c5=w
return new A.tj(J.aq(c5)===0,new I.lK(c5,x.Y),p)}else return new A.tj(!1,new I.lK(C.a([A.jR(B.US,"Failed to resolve dynamic reference: "+m,c8)],q),x.Y),new A.mp(C.au(c5),C.au(x.S)))}g=C.bg(c5.h(c6,"$ref"))
if(g!=null){l=A.e1T(c6,g,c4.a,c4)
if(l!=null){k=l.a
j=l.b
i=A.Ei(k,c7,c8,c4.alh(j),r,c1)
J.e4(w,i.b)
p=p.cg(i.c)
c5=C.ca(c6,x.N,x.X)
c5.H(0,"$ref")
if(c5.a!==0){h=A.Ei(c5,c7,c8,c4,r,p)
J.e4(w,h.b)
p=p.cg(h.c)}c5=w
return new A.tj(J.aq(c5)===0,new I.lK(c5,x.Y),p)}else return new A.tj(!1,new I.lK(C.a([A.jR(B.US,"Failed to resolve reference: "+g,c8)],q),x.Y),new A.mp(C.au(x.N),C.au(x.S)))}f=c5.h(c6,"if")
if(f!=null){e=A.wX(f,c7,c8,c4,r)
if(e.a){p=p.cg(e.c)
d=c5.h(c6,"then")
if(d!=null){a0=A.wX(d,c7,c8,c4,r)
J.e4(w,a0.b)
if(a0.a)p=p.cg(a0.c)}}else{a1=c5.h(c6,"else")
if(a1!=null){a2=A.wX(a1,c7,c8,c4,r)
J.e4(w,a2.b)
if(a2.a)p=p.cg(a2.c)}}}o=x.g
a3=o.a(c5.h(c6,"allOf"))
a3=a3==null?c1:J.dt(a3,x.X)
a4=x.j
if(a4.b(a3)){a5=C.a([],x.kb)
for(a6=C.N(a3),a3=new C.b0(a3,a3.gD(a3),a6.i("b0<aU.E>")),a6=a6.i("aU.E");a3.t();){a7=a3.d
if(a7==null)a7=a6.a(a7)
a8=A.wX(a7,c7,c8,c4,r)
J.e4(w,a8.b)
if(a8.a)a5.push(a8.c)}p=p.aTW(a5)}a3=o.a(c5.h(c6,"anyOf"))
a3=a3==null?c1:J.dt(a3,x.X)
if(a4.b(a3)){a9=C.a([],x.kb)
b0=C.a([],q)
for(q=C.N(a3),a3=new C.b0(a3,a3.gD(a3),q.i("b0<aU.E>")),q=q.i("aU.E"),b1=0;a3.t();){a7=a3.d
if(a7==null)a7=q.a(a7)
a8=A.wX(a7,c7,c8,c4,r)
if(a8.a){++b1
a9.push(a8.c)}else D.c.v(b0,a8.b)}if(b1===0)J.bi(w,A.jR(B.IG,c1,c8))
p=p.aTW(a9)}q=o.a(c5.h(c6,"oneOf"))
q=q==null?c1:J.dt(q,x.X)
if(a4.b(q)){for(a3=C.N(q),q=new C.b0(q,q.gD(q),a3.i("b0<aU.E>")),a3=a3.i("aU.E"),b2=c1,b1=0;q.t();){a7=q.d
if(a7==null)a7=a3.a(a7)
a8=A.wX(a7,c7,c8,c4,r)
if(a8.a){++b1
b2=a8.c}}if(b1!==1)J.bi(w,A.jR(B.IH,"Expected to match exactly one schema, but matched "+b1,c8))
else if(b2!=null)p=p.cg(b2)}b3=c5.h(c6,"not")
if(b3!=null)if(A.wX(b3,c7,c8,c4,r).a)J.bi(w,A.jR(B.azk,c1,c8))
if(c5.V(c6,"const")){b4=c5.h(c6,"const")
if(!$.b_W().$2(c7,b4))J.bi(w,A.jR(B.az4,"Value does not match const value "+C.n(b4),c8))}q=o.a(c5.h(c6,"enum"))
q=q==null?c1:J.dt(q,x.X)
if(q!=null)if(!q.aP(q,new A.bBG(c7)))J.bi(w,A.jR(B.azc,"Value is not one of the allowed enum values",c8))
b5=A.ete(c6,c7,c8,c4,r)
J.e4(w,b5.b)
p=p.cg(b5.c)
if(s.b(c7)){b6=c5.h(c6,"unevaluatedProperties")
if(b6!=null){c5=x.N
b7=C.au(c5)
for(s=J.d6(c7),q=J.aj(s.gbW(c7));q.t();){o=q.gC(q)
a3=p.a
if(!a3.k(0,o)){a4=C.G(c8,c5)
a4.push(o)
a8=A.wX(b6,s.h(c7,o),a4,c4,r)
J.e4(w,a8.b)
if(a8.a){a4=a8.c
a3=a3.kV(a4.a)
a4=p.b.kV(a4.b)
p=new A.mp(a3,a4)}b7.E(0,o)}}p.a.v(0,b7)}}else if(a4.b(c7)){b8=c5.h(c6,"unevaluatedItems")
if(b8!=null){b9=C.au(x.S)
for(c5=J.P(c7),s=x.N,c0=0;c0<c5.gD(c7);++c0){q=p.b
if(!q.k(0,c0)){o=C.G(c8,s)
o.push(D.m.n(c0))
a8=A.wX(b8,c5.h(c7,c0),o,c4,r)
J.e4(w,a8.b)
if(a8.a){o=a8.c
a3=p.a.kV(o.a)
o=q.kV(o.b)
p=new A.mp(a3,o)}b9.E(0,c0)}}p.b.v(0,b9)}}c5=w
return new A.tj(J.aq(c5)===0,new I.lK(c5,x.Y),p)},
ete(a8,a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=y.H,a3=" is less than minimum of ",a4=A.etf(a8,a9),a5=C.a([],x.d),a6=J.P(a8),a7=a6.h(a8,"type")
if(a7!=null){A:{if(typeof a7=="string"){w=C.a([D.c.hc(B.afn,new A.bBI(a7))],x.jf)
break A}if(x.j.b(a7)){w=J.bC(a7,new A.bBJ(),x.h1).bm(0)
break A}w=C.a([],x.jf)
break A}if(w.length!==0)if(!(D.c.k(w,B.Oy)&&a4===B.Em))if(!D.c.k(w,a4)){a6=new C.aa(w,new A.bBK(),C.a_(w).i("aa<1,c>")).a3(0," or ")
a5.push(A.jR(B.ayZ,"Value `"+C.n(a9)+"` is not of type `"+a6+"`",b0))
return new A.tj(!1,new I.lK(a5,x.Y),new A.mp(C.au(x.N),C.au(x.S)))}}switch(a4.a){case 0:return A.etd(a8,x.G.a(a9),b0,b1,b2)
case 1:return A.etc(a8,x.W.a(a9),b0,b1,b2)
case 2:if(b1.e.h(0,a2)===!0){w=C.c8(a6.h(a8,"maxLength"))
v=w==null?a1:D.l.a8(w)
w=!1
if(v!=null){C.be(a9)
w=(a9.length===0?D.h2:new C.jA(a9)).gD(0)>v
u=v}else u=a1
if(w)a5.push(A.jR(B.azb,"String length "+(a9.length===0?D.h2:new C.jA(a9)).gD(0)+" exceeds maximum length of "+C.n(u),b0))
w=C.c8(a6.h(a8,"minLength"))
t=w==null?a1:D.l.a8(w)
w=!1
if(t!=null){C.be(a9)
w=(a9.length===0?D.h2:new C.jA(a9)).gD(0)<t
s=t}else s=a1
if(w)a5.push(A.jR(B.aza,"String length "+(a9.length===0?D.h2:new C.jA(a9)).gD(0)+a3+C.n(s),b0))
r=C.bg(a6.h(a8,"pattern"))
if(r!=null){w=C.V(r,!0,!1,!1,!1)
C.be(a9)
if(!w.b.test(a9))a5.push(A.jR(B.azd,'String does not match pattern "'+r+'"',b0))}}q=C.bg(a6.h(a8,"format"))
if(q!=null){a6=b1.b
p=q}else{p=a1
a6=!1}if(a6){o=$.eiM().h(0,p)
if(o!=null&&!o.$1(C.be(a9)))a5.push(A.jR(B.azj,'String does not match format "'+C.n(p)+'"',b0))}break
case 3:case 4:if(b1.e.h(0,a2)===!0){C.hJ(a9)
n=C.c8(a6.h(a8,"multipleOf"))
w=!1
if(n!=null){m=A.dOi(A.dZ6(D.l.n(a9)),A.dZ6(D.l.n(n)))
l=m.a
k=l.a.a4(0,m.b.a)
j=$.dVF()
w=new A.pl(k,l.b).ab(0,j)
w=w!==0
i=n}else i=a1
if(w)a5.push(A.jR(B.azi,C.n(a9)+" is not a multiple of "+C.n(i),b0))
h=C.c8(a6.h(a8,"maximum"))
if(h!=null){w=a9>h
u=h}else{u=a1
w=!1}if(w)a5.push(A.jR(B.azf,C.n(a9)+" exceeds maximum of "+C.n(u),b0))
g=C.c8(a6.h(a8,"exclusiveMaximum"))
if(g!=null){w=a9>=g
f=g}else{f=a1
w=!1}if(w)a5.push(A.jR(B.azh,C.n(a9)+" exceeds exclusive maximum of "+C.n(f),b0))
e=C.c8(a6.h(a8,"minimum"))
if(e!=null){w=a9<e
s=e}else{s=a1
w=!1}if(w)a5.push(A.jR(B.aze,C.n(a9)+a3+C.n(s),b0))
d=C.c8(a6.h(a8,"exclusiveMinimum"))
if(d!=null){a6=a9<=d
a0=d}else{a0=a1
a6=!1}if(a6)a5.push(A.jR(B.azg,C.n(a9)+" is less than exclusive minimum of "+C.n(a0),b0))}break
case 5:case 6:break}return new A.tj(a5.length===0,new I.lK(a5,x.Y),new A.mp(C.au(x.N),C.au(x.S)))},
etd(a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=C.a([],x.d),a3=x.N,a4=new A.mp(C.au(a3),C.au(x.S))
if(a8.e.h(0,y.H)===!0){w=J.P(a5)
v=C.c8(w.h(a5,"minProperties"))
u=v==null?a1:D.l.a8(v)
if(u!=null){v=J.aq(J.iE(a6))<u
t=u}else{t=a1
v=!1}if(v)a2.push(A.jR(B.az1,"There should be at least "+C.n(t)+" properties. Only "+J.aq(J.iE(a6))+" were found",a7))
v=C.c8(w.h(a5,"maxProperties"))
s=v==null?a1:D.l.a8(v)
if(s!=null){v=J.aq(J.iE(a6))>s
r=s}else{r=a1
v=!1}if(v)a2.push(A.jR(B.az2,"Exceeded maxProperties limit of "+C.n(r)+" ("+J.aq(J.iE(a6))+")",a7))
w=x.g.a(w.h(a5,"required"))
w=w==null?a1:J.dt(w,a3)
w=J.aj(w==null?D.r:w)
v=J.d6(a6)
while(w.t()){q=w.gC(w)
if(!v.V(a6,q))a2.push(A.jR(B.IF,'Required property "'+q+'" is missing',a7))}p=A.eqY(a5)
if(p!=null)for(w=new C.bw(p,C.N(p).i("bw<1,2>")).gS(0);w.t();){o=w.d
q=o.a
if(v.V(a6,q))for(n=J.aj(o.b);n.t();){m=n.gC(n)
if(!v.V(a6,m))a2.push(A.jR(B.az_,'Property "'+m+'" is required because property "'+q+'" is present.',a7))}}}l=A.dQb(a5,"dependentSchemas")
if(l!=null)for(w=new C.bw(l,C.N(l).i("bw<1,2>")).gS(0),v=J.d6(a6);w.t();){o=w.d
if(v.V(a6,o.a)){k=A.wX(o.b,a6,a7,a8,a9)
D.c.v(a2,k.b)
q=k.c
n=a4.a.kV(q.a)
q=a4.b.kV(q.b)
a4=new A.mp(n,q)}}j=C.au(a3)
i=A.dQb(a5,"properties")
if(i!=null)for(w=new C.bw(i,C.N(i).i("bw<1,2>")).gS(0),v=J.d6(a6);w.t();){o=w.d
q=o.a
if(v.V(a6,q)){n=C.G(a7,a3)
n.push(q)
j.E(0,q)
k=A.Ei(o.b,v.h(a6,q),n,a8,a9,a1)
D.c.v(a2,k.b)
q=k.c
n=a4.a.kV(q.a)
q=a4.b.kV(q.b)
a4=new A.mp(n,q)}}h=A.dQb(a5,"patternProperties")
if(h!=null)for(w=new C.bw(h,C.N(h).i("bw<1,2>")).gS(0),v=J.d6(a6);w.t();){o=w.d
g=C.V(o.a,!0,!1,!1,!1)
for(q=J.aj(v.gbW(a6)),n=g.b,m=o.b;q.t();){f=q.gC(q)
if(n.test(f)){e=C.G(a7,a3)
e.push(f)
j.E(0,f)
k=A.Ei(m,v.h(a6,f),e,a8,a9,a1)
D.c.v(a2,k.b)
f=k.c
e=a4.a.kV(f.a)
f=a4.b.kV(f.b)
a4=new A.mp(e,f)}}}d=A.bBM(a5,"propertyNames")
if(d!=null)for(w=J.aj(J.iE(a6));w.t();){k=A.Ei(d,w.gC(w),a7,a8,a9,a1)
D.c.v(a2,k.b)
v=k.c
q=a4.a.kV(v.a)
v=a4.b.kV(v.b)
a4=new A.mp(q,v)}for(w=J.d6(a6),v=J.aj(w.gbW(a6));v.t();){q=v.gC(v)
if(j.k(0,q))continue
a0=A.bBM(a5,"additionalProperties")
if(a0!=null){n=C.G(a7,a3)
n.push(q)
k=A.Ei(a0,w.h(a6,q),n,a8,a9,a1)
if(!k.a)a2.push(A.jR(B.az0,'Additional property "'+q+'" is not allowed.',n))
D.c.v(a2,k.b)
n=k.c
m=a4.a.kV(n.a)
n=a4.b.kV(n.b)
a4=new A.mp(m,n)
j.E(0,q)}}a4.a.v(0,j)
return new A.tj(a2.length===0,new I.lK(a2,x.Y),a4)},
etc(a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=y.H,e=null,d=" valid items, but found ",a0=C.a([],x.d),a1=C.au(x.S),a2=a6.e
if(a2.h(0,f)===!0){w=J.P(a3)
v=C.c8(w.h(a3,"minItems"))
u=v==null?e:D.l.a8(v)
if(u!=null){v=J.aq(a4)<u
t=u}else{t=e
v=!1}if(v)a0.push(A.jR(B.az3,"List has "+J.aq(a4)+" items, but must have at least "+C.n(t),a5))
v=C.c8(w.h(a3,"maxItems"))
s=v==null?e:D.l.a8(v)
if(s!=null){v=J.aq(a4)>s
r=s}else{r=e
v=!1}if(v)a0.push(A.jR(B.az5,"List has "+J.aq(a4)+" items, but must have less than "+C.n(r),a5))
if(C.iZ(w.h(a3,"uniqueItems"))===!0){q=C.jl($.b_W(),$.eiK(),x.X)
for(w=J.aj(a4);w.t();)if(!q.E(0,w.gC(w))){a0.push(A.jR(B.az6,"List contains duplicate items",a5))
break}}}p=A.bBM(a3,"contains")
if(p!=null){o=C.a([],x.t)
for(w=J.P(a4),n=0;n<w.gD(a4);++n)if(A.wX(p,w.h(a4,n),a5,a6,a7).a)o.push(n)
for(w=o.length,m=0;m<o.length;o.length===w||(0,C.I)(o),++m)a1.E(0,o[m])
if(a2.h(0,f)===!0){l=o.length
if(l===0)if(A.dPt(a3)!=null){a2=A.dPt(a3)
a2.toString
a2=a2>0}else a2=!0
else a2=!1
if(a2)a0.push(A.jR(B.az7,"Array does not contain a valid item",a5))
k=A.dPt(a3)
if(k!=null){a2=l<k
t=k}else{t=e
a2=!1}if(a2)a0.push(A.jR(B.az8,"Array must contain at least "+C.n(t)+d+l,a5))
a2=C.c8(J.w(a3,"maxContains"))
j=a2==null?e:D.l.a8(a2)
if(j!=null){a2=l>j
r=j}else{r=e
a2=!1}if(a2)a0.push(A.jR(B.az9,"Array must contain at most "+C.n(r)+d+l,a5))}}i=A.e05(a3)
if(i!=null){a2=J.P(a4)
w=x.N
n=0
for(;;){if(!(n<i.length&&n<a2.gD(a4)))break
a1.E(0,n)
v=C.G(a5,w)
v.push(D.m.n(n))
D.c.v(a0,A.wX(i[n],a2.h(a4,n),v,a6,a7).b);++n}}h=A.bBM(a3,"items")
if(h!=null){a2=A.e05(a3)
g=a2==null?e:a2.length
if(g==null)g=0
for(a2=J.P(a4),w=x.N,n=g;n<a2.gD(a4);++n){a1.E(0,n)
v=C.G(a5,w)
v.push(D.m.n(n))
D.c.v(a0,A.wX(h,a2.h(a4,n),v,a6,a7).b)}}a2=A.dNt(a1,e)
return new A.tj(a0.length===0,new I.lK(a0,x.Y),a2)},
etf(d,e){if(x.f.b(e))return B.a4B
if(x.j.b(e))return B.a4y
if(typeof e=="string")return B.a4C
if(C.kY(e))return B.Em
if(typeof e=="number"){if(e%1===0)return B.Em
return B.Oy}if(C.hB(e))return B.a4z
if(e==null)return B.a4A
throw C.y(C.aR("Unknown JSON type for value: "+C.n(e)))},
e1T(d,e,f,g){var w,v,u=g.c.aj(e)
try{w=g.aIr(u)
if(w==null)return null
return new C.X(w,u)}catch(v){throw v}},
etb(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=A.e1T(d,e,D.c.gal(f),g)
if(l==null)return null
w=l.a
v=x.G.b(w)
u=null
if(v){t=l.b
u=t
s=w}else s=null
if(!v)throw C.y(C.aR("Pattern matching error"))
r=u.glm()
if(r.length===0||D.b.O(r,"/"))return l
if(C.bg(J.w(s,"$dynamicAnchor"))!==r)return l
for(v=f.length,q=g.d,p=0;p<f.length;f.length===v||(0,C.I)(f),++p){o=f[p]
if(C.bg(J.w(o,"$id"))!=null){n=A.eta(d,r,o)
if(n!=null){m=q.aYS(o)
if(m!=null)return new C.X(n,m.aVC(0,r))}}}return l},
eta(d,e,f){var w={}
w.a=null
new A.bBF(w,C.au(x.G),e).$2$isRootOfResource(f,!0)
return w.a},
ae8:function ae8(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bBG:function bBG(d){this.a=d},
bBI:function bBI(d){this.a=d},
bBJ:function bBJ(){},
bBH:function bBH(d){this.a=d},
bBK:function bBK(){},
bBF:function bBF(d,e,f){this.a=d
this.b=e
this.c=f},
jR(d,e,f){var w,v=C.H(x.N,x.X)
v.m(0,"error",d.b)
w=C.a(f.slice(0),C.a_(f))
v.m(0,"path",w)
if(e!=null)v.m(0,"details",e)
return v},
aFg(d){return D.c.hc(B.c3Q,new A.bT0(d))},
e4q(d){return J.dt(x.j.a(J.w(d,"path")),x.N)},
aFh(d){var w,v=J.P(d)
v=C.bg(v.h(d,"details"))!=null?C.n(C.bg(v.h(d,"details"))):A.aFg(d).b
w=A.e4q(d)
return v+" at path #root"+new C.aa(w,new A.bT1(),C.N(w).i("aa<aU.E,c>")).a3(0,"")},
hc:function hc(d,e){this.a=d
this.b=e},
bT0:function bT0(d){this.a=d},
bT1:function bT1(){},
dNt(d,e){var w=e==null?C.au(x.N):e
return new A.mp(w,d)},
mp:function mp(d,e){this.a=d
this.b=e},
tj:function tj(d,e,f){this.a=d
this.b=e
this.c=f},
eOZ(d){var w,v
if($.x_===0||$.aZ9!==0)return
w=d.r
v=$.eak
if(w!==v){d.r=v
w=d.w
w===$&&C.f()
$.dDn=new A.b3Y(d,w,d.x,$.dDn)}},
eOY(){var w,v,u=$.dDn
$.dDn=null
while(u!=null){w=u.a
v=w.w
v===$&&C.f()
if(J.A(v,u.b))w.x=u.c
u=u.d}},
dFU(){var w,v,u,t,s,r,q,p=$.x_
if(p>1){$.x_=p-1
return}w=null
v=!1
A.eOY()
while(p=$.dDo,p!=null){u=p
$.dDo=null
$.aZ9=$.aZ9+1
while(u!=null){r=u.d
u.d=null
u.e&=4294967293
if((u.e&8)===0&&u.aU4())try{u.alT()}catch(q){t=C.a2(q)
s=C.am(q)
if(!v){w=new A.Qj(t,s)
v=!0}}u=r}}$.aZ9=0
$.x_=$.x_-1
if(v){p=w
p.toString
A.dVl(p)}},
Cq(d){var w=$.x_
if(w>0)return d.$0()
$.eak=$.e9N=$.e9N+1
$.x_=w+1
try{w=d.$0()
return w}finally{A.dFU()}},
Qj:function Qj(d,e){this.a=d
this.b=e},
zo(d,e){var w=null,v=$.dH8
$.aqF=$.aqF+1
return new A.a62(d,w,w,w,v-1,w,w,B.auf,w,e.i("a62<0>"))},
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
_.KI$=i
_.tX$=j
_.c0p$=k
_.nu$=l
_.$ti=m},
aI2:function aI2(){},
afM:function afM(){},
dZy(d,e){$.aqF=$.aqF+1
return new A.auQ(d,null,null)},
auQ:function auQ(d,e,f){var _=this
_.a=d
_.d=_.c=null
_.e=32
_.f=e
_.nu$=f},
bbG:function bbG(d,e){this.a=d
this.b=e},
aJV:function aJV(){},
aCX:function aCX(){},
aCY:function aCY(){},
dMg(){throw C.y(C.hX("Cycle detected"))},
eRR(){throw C.y(C.hX("Out-of-order effect"))},
dVl(d){throw C.y(d)},
b3Y:function b3Y(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
axW:function axW(){},
bqG:function bqG(){var _=this
_.a=$
_.c=_.b=null
_.d=$
_.f=_.e=null
_.r=$
_.w=null},
qS:function qS(){},
bwM:function bwM(d){this.a=d},
bwN:function bwN(d,e){this.a=d
this.b=e},
bwO:function bwO(d){this.a=d},
qY(d,e,f){var w=null
$.aqF=$.aqF+1
return new A.Eq(w,w,w,B.aNS,d,w,w,B.auf,f.i("Eq<0>"))},
Eq:function Eq(d,e,f,g,h,i,j,k,l){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=!0
_.r=0
_.w=h
_.x=0
_.KI$=i
_.tX$=j
_.c0p$=k
_.$ti=l},
alk:function alk(){},
eSj(d,e){var w=A.e1N(d,!0)
try{w.aOV(w.cY(e))}finally{w.p()}},
ekp(d,e,f){var w,v,u,t,s,r,q,p=C.au(x.N)
for(w=0;w<14;++w)p.E(0,e[w].a)
v=C.N(f).i("bs<1>")
u=v.i("K.E")
t=p.d3(C.cm(new C.bs(f,v),u))
s=C.cm(new C.bs(f,v),u).d3(p)
if(t.gby(t)||s.gby(s))throw C.y(C.aR("Basic catalog "+d+": functions without an implementation "+t.n(0)+", implementations the document does not declare "+s.n(0)+"."))
p=C.a([],x.hL)
for(w=0;w<14;++w){r=e[w]
v=r.a
u=f.h(0,v)
u.toString
q=new A.asy(u,v,r.b,r.c,r.d,r.e,r.f,null)
if(B.dMd.k(0,v)){v=$.dWM()
v.a.set(q,B.dLK)}p.push(q)}return p},
aZL(d){var w=d.ab(0,B.bT)
return x.G.a(D.U.bA(0,w>=0?'{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v1_0/common_types.json",\n  "title": "A2UI Common Types",\n  "description": "Common type definitions used across A2UI schemas.",\n  "$defs": {\n    "ComponentId": {\n      "type": "string",\n      "description": "The unique identifier for a component, used for both definitions and references within the same surface.",\n      "pattern": "^[\\\\p{XID_Start}_][\\\\p{XID_Continue}]*$"\n    },\n    "CallId": {\n      "type": "string",\n      "description": "The unique identifier for a function call."\n    },\n    "AccessibilityAttributes": {\n      "type": "object",\n      "description": "Attributes to enhance accessibility when using assistive technologies like screen readers or model understanding.",\n      "properties": {\n        "label": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of \'User ID\' or a button might be labeled \'Submit\'."\n        },\n        "description": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of \'Mute\' and a description of \'Silences notifications about this conversation\'."\n        },\n        "live": {\n          "type": "string",\n          "description": "Controls screen reader announcements for dynamic updates (WAI-ARIA aria-live). \'polite\' waits for user pause; \'assertive\' interrupts immediately for alerts.",\n          "enum": ["off", "polite", "assertive"],\n          "default": "off"\n        },\n        "hidden": {\n          "$ref": "#/$defs/DynamicBoolean",\n          "description": "Hides the element and its children from assistive technologies when true. Default is false."\n        }\n      },\n      "additionalProperties": false\n    },\n    "Extensions": {\n      "type": "object",\n      "description": "Optional extension metadata. Keys MUST be Unicode identifiers (UAX #31). Keys starting with \'a2ui_\' are reserved for official extensions.",\n      "patternProperties": {\n        "^[\\\\p{XID_Start}_][\\\\p{XID_Continue}]*$": {}\n      },\n      "additionalProperties": false\n    },\n    "ComponentCommon": {\n      "type": "object",\n      "properties": {\n        "id": {\n          "$ref": "#/$defs/ComponentId"\n        },\n        "@catalogId": {\n          "type": "string",\n          "description": "The catalog ID for this component, overriding any surface-level default catalogId."\n        },\n        "@accessibility": {\n          "$ref": "#/$defs/AccessibilityAttributes"\n        },\n        "@metadata": {\n          "type": "object",\n          "description": "Optional component-level metadata for vendor extensions.",\n          "properties": {\n            "extensions": {\n              "$ref": "#/$defs/Extensions"\n            }\n          },\n          "additionalProperties": false\n        }\n      },\n      "required": ["id"]\n    },\n    "Child": {\n      "$ref": "#/$defs/ComponentId",\n      "description": "A reference to a single child component ID."\n    },\n    "ChildList": {\n      "oneOf": [\n        {\n          "type": "array",\n          "description": "A static list of child component IDs.",\n          "items": {\n            "$ref": "#/$defs/ComponentId"\n          }\n        },\n        {\n          "type": "object",\n          "description": "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",\n          "properties": {\n            "componentId": {\n              "$ref": "#/$defs/ComponentId"\n            },\n            "path": {\n              "type": "string",\n              "description": "The path to the list of component property objects in the data model."\n            }\n          },\n          "required": ["componentId", "path"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "DataBinding": {\n      "type": "object",\n      "properties": {\n        "@path": {\n          "type": "string",\n          "description": "A JSON Pointer path to a value in the data model."\n        }\n      },\n      "required": ["@path"],\n      "additionalProperties": false\n    },\n    "DynamicValue": {\n      "description": "A value that can be a literal, a path, or a function call returning any type.",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "type": "number"\n        },\n        {\n          "type": "boolean"\n        },\n        {\n          "type": "array"\n        },\n        {\n          "type": "object",\n          "propertyNames": {\n            "not": {\n              "pattern": "^@([^@]|$)"\n            }\n          },\n          "not": {\n            "anyOf": [\n              {\n                "required": ["@path"]\n              },\n              {\n                "required": ["@call"]\n              }\n            ]\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicString": {\n      "description": "Represents a string",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicNumber": {\n      "description": "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",\n      "oneOf": [\n        {\n          "type": "number"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicBoolean": {\n      "description": "A boolean value that can be a literal, a path, or a function call returning a boolean or a validation result object (coerced to its \'valid\' boolean).",\n      "oneOf": [\n        {\n          "type": "boolean"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicStringList": {\n      "description": "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",\n      "oneOf": [\n        {\n          "type": "array",\n          "items": {\n            "type": "string"\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "FunctionCommon": {\n      "type": "object",\n      "description": "Baseline envelope properties common to all function calls. Function-specific argument schemas (\'args\') are defined individually by each function in the active catalog.",\n      "properties": {\n        "@call": {\n          "type": "string",\n          "description": "The name of the function to call."\n        },\n        "catalogId": {\n          "type": "string",\n          "description": "The catalog ID for this function, overriding any surface-level default catalogId."\n        }\n      },\n      "required": ["@call"]\n    },\n    "IndexSystemFunction": {\n      "type": "object",\n      "description": "Returns the 0-based index of the current item when rendering a dynamic list from a template. This function MUST ONLY be available when evaluating template items within a list context.",\n      "properties": {\n        "@call": {\n          "const": "@index"\n        },\n        "args": {\n          "type": "object",\n          "properties": {\n            "offset": {\n              "$ref": "#/$defs/DynamicNumber",\n              "description": "Optional. An offset to add to the 0-based index (e.g., 1 for 1-based indexing). Defaults to 0.",\n              "default": 0\n            }\n          },\n          "unevaluatedProperties": false\n        }\n      },\n      "required": ["@call"],\n      "unevaluatedProperties": false,\n      "returnType": "number"\n    },\n    "FunctionCall": {\n      "type": "object",\n      "description": "Invokes a named function, either a reserved system function (such as @index) or a catalog/agent function validated against its resolved catalog.",\n      "allOf": [\n        {\n          "$ref": "#/$defs/FunctionCommon"\n        },\n        {\n          "oneOf": [\n            {\n              "$ref": "#/$defs/IndexSystemFunction"\n            },\n            {\n              "type": "object",\n              "properties": {\n                "@call": {\n                  "type": "string",\n                  "pattern": "^[^@]"\n                },\n                "catalogId": {\n                  "type": "string"\n                },\n                "args": {\n                  "type": "object",\n                  "description": "Arguments passed to the function, validated against the resolved catalog\'s function schema when declared.",\n                  "additionalProperties": true\n                }\n              },\n              "required": ["@call"],\n              "additionalProperties": false\n            }\n          ]\n        }\n      ]\n    },\n    "CheckRule": {\n      "type": "object",\n      "description": "A single validation check rule applied to an input component. The condition function or path evaluates to a structured validation result object or a boolean (which is coerced to a validation result object).",\n      "properties": {\n        "condition": {\n          "description": "Path or function call evaluating to a structured validation result object or a boolean.",\n          "oneOf": [{"$ref": "#/$defs/DataBinding"}, {"$ref": "#/$defs/FunctionCall"}]\n        },\n        "message": {\n          "type": "string",\n          "description": "Optional error message. Overrides the default message returned by a condition function call; used as a fallback when a @path-bound ValidationResult omits message."\n        }\n      },\n      "required": ["condition"],\n      "additionalProperties": false\n    },\n    "Checkable": {\n      "type": "object",\n      "description": "Properties for components that support renderer-side checks.",\n      "properties": {\n        "@checks": {\n          "type": "array",\n          "description": "A list of validation check rules to perform on the component.",\n          "items": {\n            "$ref": "#/$defs/CheckRule"\n          }\n        }\n      }\n    },\n    "Action": {\n      "description": "Defines an interaction handler that can either trigger an agent-side event or execute a local renderer-side function.",\n      "oneOf": [\n        {\n          "type": "object",\n          "description": "Triggers an agent-side event.",\n          "properties": {\n            "event": {\n              "type": "object",\n              "description": "The event to dispatch to the agent.",\n              "properties": {\n                "name": {\n                  "type": "string",\n                  "description": "The name of the action to be dispatched to the agent."\n                },\n                "userMessage": {\n                  "$ref": "#/$defs/DynamicString",\n                  "description": "An optional human-readable message describing the action performed by the user, resolved by the renderer and included in the outbound action message."\n                },\n                "context": {\n                  "type": "object",\n                  "description": "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",\n                  "additionalProperties": {\n                    "$ref": "#/$defs/DynamicValue"\n                  }\n                }\n              },\n              "required": ["name"],\n              "additionalProperties": false\n            }\n          },\n          "required": ["event"],\n          "additionalProperties": false\n        },\n        {\n          "type": "object",\n          "description": "Executes a renderer or agent-side function.",\n          "properties": {\n            "functionCall": {\n              "$ref": "#/$defs/FunctionCall"\n            }\n          },\n          "required": ["functionCall"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "Surface": {\n      "title": "Surface Container Component",\n      "description": "The reserved canonical container component representing an A2UI surface. The Surface component is immutable and always has \'child\': \'root\'.",\n      "type": "object",\n      "allowedParents": [],\n      "properties": {\n        "component": {\n          "const": "Surface"\n        },\n        "child": {\n          "const": "root"\n        }\n      },\n      "additionalProperties": false\n    },\n    "FunctionResponse": {\n      "type": "object",\n      "description": "The return response matching a callAgentFunction or callRendererFunction invocation.",\n      "properties": {\n        "functionCallId": {\n          "$ref": "#/$defs/CallId",\n          "description": "The unique ID matching the initiating function call."\n        },\n        "value": {\n          "description": "The return value of the function. For functions with returnType \'void\', set value to null."\n        },\n        "error": {\n          "type": "object",\n          "description": "An error object indicating failure of the function execution.",\n          "properties": {\n            "code": {"type": "string"},\n            "message": {"type": "string"}\n          },\n          "required": ["code", "message"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["functionCallId"],\n      "oneOf": [{"required": ["value"]}, {"required": ["error"]}],\n      "additionalProperties": false\n    }\n  }\n}\n':'{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9/common_types.json",\n  "title": "A2UI Common Types",\n  "description": "Common type definitions used across A2UI schemas.",\n  "$defs": {\n    "ComponentId": {\n      "type": "string",\n      "description": "The unique identifier for a component, used for both definitions and references within the same surface."\n    },\n    "AccessibilityAttributes": {\n      "type": "object",\n      "description": "Attributes to enhance accessibility when using assistive technologies like screen readers.",\n      "properties": {\n        "label": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of \'User ID\' or a button might be labeled \'Submit\'."\n        },\n        "description": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of \'Mute\' and a description of \'Silences notifications about this conversation\'."\n        }\n      }\n    },\n    "ComponentCommon": {\n      "type": "object",\n      "properties": {\n        "id": {\n          "$ref": "#/$defs/ComponentId"\n        },\n        "accessibility": {\n          "$ref": "#/$defs/AccessibilityAttributes"\n        }\n      },\n      "required": ["id"]\n    },\n    "ChildList": {\n      "oneOf": [\n        {\n          "type": "array",\n          "description": "A static list of child component IDs.",\n          "items": {\n            "$ref": "#/$defs/ComponentId"\n          }\n        },\n        {\n          "type": "object",\n          "description": "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",\n          "properties": {\n            "componentId": {\n              "$ref": "#/$defs/ComponentId"\n            },\n            "path": {\n              "type": "string",\n              "description": "The path to the list of component property objects in the data model."\n            }\n          },\n          "required": ["componentId", "path"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "DataBinding": {\n      "type": "object",\n      "properties": {\n        "path": {\n          "type": "string",\n          "description": "A JSON Pointer path to a value in the data model."\n        }\n      },\n      "required": ["path"],\n      "additionalProperties": false\n    },\n    "DynamicValue": {\n      "description": "A value that can be a literal, a path, or a function call returning any type.",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "type": "number"\n        },\n        {\n          "type": "boolean"\n        },\n        {\n          "type": "array"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicString": {\n      "description": "Represents a string",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "string"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicNumber": {\n      "description": "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",\n      "oneOf": [\n        {\n          "type": "number"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "number"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicBoolean": {\n      "description": "A boolean value that can be a literal, a path, or a function call returning a boolean.",\n      "oneOf": [\n        {\n          "type": "boolean"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "boolean"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicStringList": {\n      "description": "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",\n      "oneOf": [\n        {\n          "type": "array",\n          "items": {\n            "type": "string"\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "array"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "FunctionCall": {\n      "type": "object",\n      "description": "Invokes a named function on the client.",\n      "properties": {\n        "call": {\n          "type": "string",\n          "description": "The name of the function to call."\n        },\n        "args": {\n          "type": "object",\n          "description": "Arguments passed to the function.",\n          "additionalProperties": {\n            "anyOf": [\n              {\n                "$ref": "#/$defs/DynamicValue"\n              },\n              {\n                "type": "object",\n                "description": "A literal object argument (e.g. configuration)."\n              }\n            ]\n          }\n        },\n        "returnType": {\n          "type": "string",\n          "description": "The expected return type of the function call.",\n          "enum": ["string", "number", "boolean", "array", "object", "any", "void"],\n          "default": "boolean"\n        }\n      },\n      "required": ["call"],\n      "oneOf": [{"$ref": "catalog.json#/$defs/anyFunction"}]\n    },\n    "CheckRule": {\n      "type": "object",\n      "description": "A single validation rule applied to an input component.",\n      "properties": {\n        "condition": {\n          "$ref": "#/$defs/DynamicBoolean"\n        },\n        "message": {\n          "type": "string",\n          "description": "The error message to display if the check fails."\n        }\n      },\n      "required": ["condition", "message"],\n      "additionalProperties": false\n    },\n    "Checkable": {\n      "type": "object",\n      "description": "Properties for components that support client-side checks.",\n      "properties": {\n        "checks": {\n          "type": "array",\n          "description": "A list of checks to perform. These are function calls that must return a boolean indicating validity.",\n          "items": {\n            "$ref": "#/$defs/CheckRule"\n          }\n        }\n      }\n    },\n    "Action": {\n      "description": "Defines an interaction handler that can either trigger a server-side event or execute a local client-side function.",\n      "oneOf": [\n        {\n          "type": "object",\n          "description": "Triggers a server-side event.",\n          "properties": {\n            "event": {\n              "type": "object",\n              "description": "The event to dispatch to the server.",\n              "properties": {\n                "name": {\n                  "type": "string",\n                  "description": "The name of the action to be dispatched to the server."\n                },\n                "context": {\n                  "type": "object",\n                  "description": "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",\n                  "additionalProperties": {\n                    "$ref": "#/$defs/DynamicValue"\n                  }\n                }\n              },\n              "required": ["name"],\n              "additionalProperties": false\n            }\n          },\n          "required": ["event"],\n          "additionalProperties": false\n        },\n        {\n          "type": "object",\n          "description": "Executes a local client-side function.",\n          "properties": {\n            "functionCall": {\n              "$ref": "#/$defs/FunctionCall"\n            }\n          },\n          "required": ["functionCall"],\n          "additionalProperties": false\n        }\n      ]\n    }\n  }\n}\n',null))},
x2(d,e){var w,v
if(d.length===0)return!1
w=e&&D.b.O(d,"@")?D.b.aC(d,1):d
if(w.length===0)return!1
v=$.eiA()
return v.b.test(w)},
eqd(d,e){var w
if(x.f.b(d)){w=J.w(d,"version")
if(typeof w=="string"){if(w==="1.0"||w==="v1.0")return"1.0"
if(B.dLm.k(0,w))return w}}return e==="1.0"||e==="v1.0"?"1.0":e},
e0p(d,e){var w,v,u,t,s=x.f
if(!s.b(d))return null
for(w=J.P(d),v=0;v<6;++v){u=w.h(d,B.cdi[v])
if(s.b(u)){t=J.w(u,e)
if(typeof t=="string"&&t.length!==0)return t}}return null},
eqa(d,e,f){var w
if(f)return d instanceof A.p6?d.b:"INVALID_FUNCTION_CALL"
if(d instanceof A.zH)return"CATALOG_NOT_FOUND"
if(!(d instanceof A.a41))if(d instanceof A.Ui){w=d.a
w=D.b.k(w,"Circular reference")||D.b.k(w,"Self-reference")}else w=!1
else w=!0
if(w)return"RECURSION_LIMIT_EXCEEDED"
if(d instanceof A.Ui)return"INTEGRITY_ERROR"
if(d instanceof A.Uj)return"STATE_ERROR"
if(d instanceof A.mm)return"EXECUTION_ERROR"
if(d instanceof A.lY)return A.eqb(d,e)
return d.b},
eqb(d,e){var w,v="VALIDATION_FAILED",u=d.b
if(u==="UNALLOWED_PARENT"||u==="UNALLOWED_CHILD"){w=!0
if(e!=="1.0")if(e!=="v1.0")w=A.dTV(e,"1.0")>=0
return w?u:v}u=d.f
return(u!=null&&u.length!==0?u:null)!=null?v:"SCHEMA_VALIDATION_FAILED"},
eqc(d,e){var w
if(!B.dL3.k(0,e))return null
if(d instanceof A.lY){w=d.f
w=w!=null&&w.length!==0?w:null
return w==null?"/":w}if(d instanceof A.Uf){w=d.f
w=w.length!==0?w:null
return w==null?"/":w}return"/"},
eMz(d){var w=J.w(d,"$ref")
return typeof w=="string"&&D.b.cL(w,"/$defs/DynamicBoolean")},
dTS(d,e){var w,v,u,t,s,r,q,p,o,n,m=x.f
if(!m.b(d))return e
if(A.eMz(d))return A.dTR(e)
if(e==null)return e
w=J.P(d)
v=w.h(d,"items")
if(m.b(v)&&x.j.b(e)){u=[]
for(m=J.aj(e),t=!1;m.t();){s=m.gC(m)
r=A.dTS(v,s)
if(r==null?s!=null:r!==s)t=!0
u.push(r)}return t?u:e}q=w.h(d,"properties")
if(m.b(q)&&m.b(e)){u=C.H(x.N,x.X)
for(m=J.dl(e),m=m.gS(m),w=J.P(q),t=!1;m.t();){p=m.gC(m)
o=p.a
n=w.h(q,o)
p=p.b
r=A.dTS(n,p)
if(r==null?p!=null:r!==p)t=!0
u.m(0,J.a3(o),r)}return t?u:e}return e},
ebE(d,e,f){if(d==null)return f
return J.A(d,e)},
a52(d,e){var w=$.dVB().x.h(0,d)
return new A.jI(e,d,w.b,w.c,w.d)},
eId(d,e,f,g){var w,v,u=null,t=A.dYL(f,"child"),s=t==null?D.b9:g.$1(t),r=J.P(f),q=!J.A(r.h(f,"isValid"),!1)?A.elK(f,"action"):u
switch(A.Nv(r.h(f,"variant"))){case"primary":w=C.ct(s,u,q,u)
break
case"borderless":w=C.dw(s,u,u,u,q,u,u)
break
default:w=C.fy(s,u,q,u)
break}v=!J.A(r.h(f,"isValid"),!1)?u:C.fn(A.elO(f))
return v==null?w:C.o_(w,v)},
eIe(d,e,f,g){var w=null,v=A.dYL(f,"child")
return C.qg(new C.B(D.dL,v==null?w:g.$1(v),w),w,w,w,w)},
eIf(d,e,f,g){return A.eaL(D.A,f)},
eIg(d,e,f,g){return A.Nv(J.w(f,"axis"))==="vertical"?B.bYn:M.LQ},
eIh(d,e,f,g){return A.eaL(D.F,f)},
Nv(d){var w,v=d instanceof A.lG?d.a:d
A:{if(typeof v=="string"){w=v
break A}if(typeof v=="number"){w=A.elJ(v)
break A}if(C.hB(v)){w=C.n(v)
break A}w=null
break A}return w},
elM(d){var w,v=d instanceof A.lG?d.a:d
A:{if(typeof v=="number"){w=v
break A}w=null
break A}return w},
elL(d){var w,v=d instanceof A.lG?d.a:d
A:{if(C.hB(v)){w=v
break A}w=A.aFi(v)
break A}return w},
elJ(d){var w
if(C.kY(d))return C.n(d)
if(d===0)return"0"
w=D.l.n(d)
return D.b.cL(w,".0")?D.b.Z(w,0,w.length-2):w},
elK(d,e){var w,v=J.w(d,e)
A:{if(x.hC.b(v)){w=v
break A}w=null
break A}return w},
dYL(d,e){var w,v=J.w(d,e)
A:{if(x.jn.b(v)){w=v
break A}w=null
break A}return w},
elN(d,e){var w,v=J.w(d,e)
A:{if(x.j.b(v)){w=J.fv(v,x.jn)
w=C.G(w,w.$ti.i("K.E"))
w.$flags=1
w=w
break A}w=B.abR
break A}return w},
elO(d){var w,v=J.w(d,"validationErrors")
A:{if(x.j.b(v)){w=J.fv(v,x.N)
w=C.G(w,w.$ti.i("K.E"))
w.$flags=1
w=w
break A}w=D.r
break A}return w},
eSb(d,e){var w,v,u=C.jQ(e),t=u==null,s=t?null:u.geI(u)
if(s==null)s=D.c.gN(e.split("?"))
if(!B.dM0.k(0,s))return null
w=d.aj(s)
v=C.H(x.N,x.z)
t=t?null:u.giU()
if(t!=null)v.v(0,t)
v.m(0,"janela","1")
return w.uq(0,v)},
dTv(d){var w=0,v=C.l(x.y),u,t
var $async$dTv=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:t=A.eSb(C.BW(),d)
if(t==null){u=!1
w=1
break}u=C.iD(t,D.dZ,null)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$dTv,v)},
eRe(d){var w,v,u,t,s,r,q,p,o,n,m,l,k="responseModalities"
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
b_x(){var w=0,v=C.l(x.oo),u,t=2,s=[],r,q,p,o,n
var $async$b_x=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(D.bI.i7(D.bI,C.dUZ(),x.B),$async$b_x)
case 7:C.cl("chat_juridico")
w=8
return C.b(AF.Mx(),$async$b_x)
case 8:r=e
q=r.a
p=r.b
u=new C.ajW(q,p)
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=B.dz3
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$b_x,v)},
dUj(){var w=0,v=C.l(x.R),u
var $async$dUj=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:u=D.cM
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$dUj,v)},
eP3(d,e){var w,v,u,t,s
if($.e8K)return
try{t=b.G
w=C.aY9(t.firebase_core)
if(w!=null&&"registerVersion" in w){v=C.aY9(t.sessionStorage)
u="flutterfire-"+d+"-"+e
t=v
if((t==null?null:C.axq(t,"getItem",u,null,x.X))==null){t=v
if(t!=null)C.axq(t,"setItem",u,e,x.X)
C.axq(w,"registerVersion",d,e,x.X)}$.e8K=!0}}catch(s){}},
dFj(d,e){C.dTY(d,e,"firebase_app_check")},
eap(){var w=C.bg($.ba.h(0,B.dR9))
return w==null?$.e7o:w},
edn(d){var w,v=$.ns
$.ns=null
try{w=d.$0()
return w}finally{$.ns=v}}},B,F,E,Ac,L,K,Ad,Ae,Af,Ag,T,Ah,G,A1,Ai,Aj,Ak,Al,M,P,N,O,Am,An,Ao,Ap,A2,Aq,Ar,Q,As,At,A3,I,Au,H,Av,Aw,Ax,Ay,Az,AA,A4,AB,A5,AC,U,AD,AE,AF,AG,V,W,AH,AI,R,AJ,AK,AL,AM,AN,AO,AP,A6,AQ,AR,X,AS,A7,A8,AT,AU,AV,AW,S,Y,AX,AY,AZ,B_,B0,B1,B2,A9,Z
J=c[1]
C=c[0]
D=c[2]
A_=c[900]
A0=c[261]
Aa=c[402]
Ab=c[568]
A=a.updateHolder(c[33],A)
B=c[34]
F=c[121]
E=c[891]
Ac=c[496]
L=c[896]
K=c[359]
Ad=c[280]
Ae=c[369]
Af=c[175]
Ag=c[898]
T=c[685]
Ah=c[367]
G=c[611]
A1=c[698]
Ai=c[873]
Aj=c[892]
Ak=c[894]
Al=c[149]
M=c[872]
P=c[795]
N=c[664]
O=c[648]
Am=c[378]
An=c[473]
Ao=c[722]
Ap=c[377]
A2=c[335]
Aq=c[847]
Ar=c[495]
Q=c[251]
As=c[385]
At=c[279]
A3=c[750]
I=c[134]
Au=c[899]
H=c[208]
Av=c[244]
Aw=c[690]
Ax=c[569]
Ay=c[547]
Az=c[601]
AA=c[579]
A4=c[290]
AB=c[429]
A5=c[695]
AC=c[580]
U=c[233]
AD=c[238]
AE=c[179]
AF=c[28]
AG=c[204]
V=c[89]
W=c[536]
AH=c[158]
AI=c[572]
R=c[505]
AJ=c[566]
AK=c[537]
AL=c[226]
AM=c[542]
AN=c[546]
AO=c[757]
AP=c[364]
A6=c[397]
AQ=c[882]
AR=c[274]
X=c[897]
AS=c[236]
A7=c[249]
A8=c[719]
AT=c[804]
AU=c[513]
AV=c[863]
AW=c[713]
S=c[865]
Y=c[797]
AX=c[895]
AY=c[167]
AZ=c[183]
B_=c[893]
B0=c[573]
B1=c[901]
B2=c[147]
A9=c[398]
Z=c[761]
A.mI.prototype={
mW(d){var w,v,u=this,t=u.c
if(t===0)return u
w=!u.a
v=u.b
t=A.tk(t,v)
return new A.mI(t===0?!1:w,v,t)},
bmZ(d){var w,v,u,t,s,r,q=this.c
if(q===0)return $.vj()
w=q+d
v=this.b
u=new Uint16Array(w)
for(t=q-1;t>=0;--t)u[t+d]=v[t]
s=this.a
r=A.tk(w,u)
return new A.mI(r===0?!1:s,u,r)},
bnb(d){var w,v,u,t,s,r,q,p=this,o=p.c
if(o===0)return $.vj()
w=o-d
if(w<=0)return p.a?$.dWc():$.vj()
v=p.b
u=new Uint16Array(w)
for(t=d;t<o;++t)u[t-d]=v[t]
s=p.a
r=A.tk(w,u)
q=new A.mI(r===0?!1:s,u,r)
if(s)for(t=0;t<d;++t)if(v[t]!==0)return q.an(0,$.Ua())
return q},
oO(d,e){var w,v,u,t,s,r=this
if(e<0)throw C.y(C.d2("shift-amount must be posititve "+e,null))
w=r.c
if(w===0)return r
v=D.m.ah(e,16)
if(D.m.a4(e,16)===0)return r.bmZ(v)
u=w+v+1
t=new Uint16Array(u)
A.e4N(r.b,w,e,t)
w=r.a
s=A.tk(u,t)
return new A.mI(s===0?!1:w,t,s)},
XU(d,e){var w,v,u,t,s,r,q,p,o,n=this
if(e<0)throw C.y(C.d2("shift-amount must be posititve "+e,null))
w=n.c
if(w===0)return n
v=D.m.ah(e,16)
u=D.m.a4(e,16)
if(u===0)return n.bnb(v)
t=w-v
if(t<=0)return n.a?$.dWc():$.vj()
s=n.b
r=new Uint16Array(t)
A.exG(s,w,e,r)
w=n.a
q=A.tk(t,r)
p=new A.mI(q===0?!1:w,r,q)
if(w){if((s[v]&D.m.oO(1,u)-1)!==0)return p.an(0,$.Ua())
for(o=0;o<v;++o)if(s[o]!==0)return p.an(0,$.Ua())}return p},
ab(d,e){var w,v=this.a
if(v===e.a){w=A.bVO(this.b,this.c,e.b,e.c)
return v?0-w:w}return v?-1:1},
acB(d,e){var w,v,u,t=this,s=t.c,r=d.c
if(s<r)return d.acB(t,e)
if(s===0)return $.vj()
if(r===0)return t.a===e?t:t.mW(0)
w=s+1
v=new Uint16Array(w)
A.exC(t.b,s,d.b,r,v)
u=A.tk(w,v)
return new A.mI(u===0?!1:e,v,u)},
Yx(d,e){var w,v,u,t=this,s=t.c
if(s===0)return $.vj()
w=d.c
if(w===0)return t.a===e?t:t.mW(0)
v=new Uint16Array(s)
A.aGN(t.b,s,d.b,w,v)
u=A.tk(s,v)
return new A.mI(u===0?!1:e,v,u)},
ag(d,e){var w,v,u=this,t=u.c
if(t===0)return e
w=e.c
if(w===0)return u
v=u.a
if(v===e.a)return u.acB(e,v)
if(A.bVO(u.b,t,e.b,w)>=0)return u.Yx(e,v)
return e.Yx(u,!v)},
an(d,e){var w,v,u=this,t=u.c
if(t===0)return e.mW(0)
w=e.c
if(w===0)return u
v=u.a
if(v!==e.a)return u.acB(e,v)
if(A.bVO(u.b,t,e.b,w)>=0)return u.Yx(e,v)
return e.Yx(u,!v)},
aV(d,e){var w,v,u,t,s,r,q,p=this.c,o=e.c
if(p===0||o===0)return $.vj()
w=p+o
v=this.b
u=e.b
t=new Uint16Array(w)
for(s=0;s<o;){A.e4O(u[s],v,0,t,s,p);++s}r=this.a!==e.a
q=A.tk(w,t)
return new A.mI(q===0?!1:r,t,q)},
aAd(d){var w,v,u,t
if(this.c<d.c)return $.vj()
this.aAe(d)
w=$.dR5.bS()-$.aeR.bS()
v=A.dR7($.dR4.bS(),$.aeR.bS(),$.dR5.bS(),w)
u=A.tk(w,v)
t=new A.mI(!1,v,u)
return this.a!==d.a&&u>0?t.mW(0):t},
aHX(d){var w,v,u,t=this
if(t.c<d.c)return t
t.aAe(d)
w=A.dR7($.dR4.bS(),0,$.aeR.bS(),$.aeR.bS())
v=A.tk($.aeR.bS(),w)
u=new A.mI(!1,w,v)
if($.dR6.bS()>0)u=u.XU(0,$.dR6.bS())
return t.a&&u.c>0?u.mW(0):u},
aAe(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.c
if(f===$.e4K&&d.c===$.e4M&&g.b===$.e4J&&d.b===$.e4L)return
w=d.b
v=d.c
u=16-D.m.gDs(w[v-1])
if(u>0){t=new Uint16Array(v+5)
s=A.e4I(w,v,u,t)
r=new Uint16Array(f+5)
q=A.e4I(g.b,f,u,r)}else{r=A.dR7(g.b,0,f,f+2)
s=v
t=w
q=f}p=t[s-1]
o=q-s
n=new Uint16Array(q)
m=A.dR8(t,s,o,n)
l=q+1
k=r.$flags|0
if(A.bVO(r,q,n,m)>=0){k&2&&C.bM(r)
r[q]=1
A.aGN(r,l,n,m,r)}else{k&2&&C.bM(r)
r[q]=0}j=new Uint16Array(s+2)
j[s]=1
A.aGN(j,s+1,t,s,j)
i=q-1
while(o>0){h=A.exD(p,r,i);--o
A.e4O(h,j,0,r,o,s)
if(r[i]<h){m=A.dR8(j,s,o,n)
A.aGN(r,l,n,m,r)
while(--h,r[i]<h)A.aGN(r,l,n,m,r)}--i}$.e4J=g.b
$.e4K=f
$.e4L=w
$.e4M=v
$.dR4.b=r
$.dR5.b=l
$.aeR.b=s
$.dR6.b=u},
gG(d){var w,v,u,t=new A.bVP(),s=this.c
if(s===0)return 6707
w=this.a?83585:429689
for(v=this.b,u=0;u<s;++u)w=t.$2(w,v[u])
return new A.bVQ().$1(w)},
u(d,e){if(e==null)return!1
return e instanceof A.mI&&this.ab(0,e)===0},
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
if(e.c===0)throw C.y(B.JX)
w=this.aHX(e)
if(w.a)w=e.a?w.an(0,e):w.ag(0,e)
return w},
aUP(d){var w,v
if(d<0)throw C.y(C.d2("Exponent must not be negative: "+d,null))
if(d===0)return $.Ua()
w=$.Ua()
for(v=this;d!==0;){if((d&1)===1)w=w.aV(0,v)
d=D.m.hZ(d,1)
if(d!==0)v=v.aV(0,v)}return w},
gc3z(){var w,v
if(this.c<=3)return!0
w=this.a8(0)
if(!isFinite(w))return!1
v=this.ab(0,A.a0b(w))
return v===0},
a8(d){var w,v,u
for(w=this.c-1,v=this.b,u=0;w>=0;--w)u=u*65536+v[w]
return this.a?-u:u},
Fg(d){var w,v,u,t,s,r,q,p=this,o={},n=p.c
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
s=new A.bVR(o,p)
n=s.$1(5)
w[6]=w[6]|n&15
for(r=5;r>=0;--r)w[r]=s.$1(8)
q=new A.bVS(w)
if(J.A(s.$1(1),1))if((w[0]&1)===1)q.$0()
else if(o.b!==0)q.$0()
else for(r=o.c;r>=0;--r)if(v[r]!==0){q.$0()
break}return J.o7(D.bm.gd5(w)).getFloat64(0,!0)},
n(d){var w,v,u,t,s,r=this,q=r.c
if(q===0)return"0"
if(q===1){if(r.a)return D.m.n(-r.b[0])
return D.m.n(r.b[0])}w=C.a([],x.s)
q=r.a
v=q?r.mW(0):r
while(v.c>1){u=$.dWb()
if(u.c===0)C.aF(B.JX)
t=v.aHX(u).n(0)
w.push(t)
s=t.length
if(s===1)w.push("000")
if(s===2)w.push("00")
if(s===3)w.push("0")
v=v.aAd(u)}w.push(D.m.n(v.b[0]))
if(q)w.push("-")
return new C.ei(w,x.hF).hQ(0)},
$ifa:1}
A.bjK.prototype={}
A.bjJ.prototype={}
A.a54.prototype={}
A.UR.prototype={
q2(d){var w,v,u,t,s,r=this,q=null
for(w=d.length;v=r.b,v<w;){u=d[v]
if(r.c){if(u==="\\"){r.b=v+2
continue}if(u==='"')r.c=!1}else if(u==='"')r.c=!0
else if(u==="<"){t=$.ark()
if(v<0||v>w)C.aF(C.fz(v,0,w,q,q))
if(t.a_V(d,v)!=null)return new A.a54(r.b)
s=D.b.aC(d,r.b).toLowerCase()
if(!D.b.O("</a2ui-json>",s)){v=$.egQ()
v=v.b.test(s)}else v=!0
if(v)return new A.a54(q)}++r.b}return new A.a54(q)}}
A.b9Q.prototype={}
A.b9P.prototype={}
A.dtR.prototype={}
A.cx8.prototype={
aQC(d){var w,v=this
v.yX()
w=v.bz3(!1)
v.yX()
if(v.e<v.f)v.qr("unexpected text after the JSON value")
return w},
a1g(d,e){var w,v,u,t,s,r,q,p,o=this,n=o.f
if(o.e>=n)o.I2()
w=o.a
v=o.e
u=w[v]
if(u==="{")return o.bCF()
if(u==="[")return o.bd3()
if(u==='"')return o.aKO(!1,e)
if(u==="-"||A.eEq(u))return o.bCD()
for(t=0;t<3;++t){s=B.cl5[t]
r=s.a
q=null
p=s.b
q=p
s=v+r.length
if(s<=n&&D.b.e_(w,r,v)){o.e=s
return q}}o.qr("unexpected character '"+u+"'")},
bz3(d){return this.a1g(d,!1)},
aFQ(d){return this.ayF(new A.cxa(this,d),x.G)},
bCF(){return this.aFQ(null)},
ayF(d,e){var w=d.$0()
return w},
bIq(d){var w,v,u,t,s,r,q,p,o,n,m=this;++m.e
w=C.H(x.N,x.X)
for(t=m.a,s=m.f,r=d==="updateDataModel",q=d==="createSurface";;){m.yX()
p=m.e
if(p>=s){m.I2()
m.r=!0
return w}o=t[p]
if(o==="}"){m.e=p+1
return w}if(o!=='"')m.qr("expected a key")
v=m.aKO(!1,!m.w)
m.yX()
if(m.e>=s)m.I2()
if(t[m.e]!==":")m.qr("expected ':' after key '"+C.n(v)+"'");++m.e
m.yX()
if(!m.w)if(!(r&&J.A(v,"value"))){p=q&&J.A(v,"dataModel")
n=p}else n=!0
else n=!1
u=n
if(u)m.w=!0
try{p=m.e
o=p<s
if(o&&t[p]==="[")p=m.aw6(J.A(v,"children")&&!m.w,!1)
else if(o&&t[p]==="{")p=m.aFQ(v)
else p=m.a1g(!1,B.dLB.k(0,v)&&!m.w)
J.bm(w,v,p)}finally{if(u)m.w=!1}m.yX()
p=m.e
if(p>=s){m.I2()
m.r=!0
return w}o=t[p]
if(o===",")m.e=p+1
else if(o!=="}")m.qr("expected ',' or '}'")}},
aw6(d,e){return this.ayF(new A.cx9(this,e,d),x.W)},
bd3(){return this.aw6(!1,!1)},
bIp(d,e){var w,v,u,t,s,r,q,p,o=this,n={},m=o.e,l=m+1
o.e=l
n.a=[]
n.b=0
n.c=l
w=new A.cxb(n,o,m)
for(l=o.a,u=o.f,t=!1;;t=!0){if(t){o.yX()
s=o.e
if(s>=u)return w.$0()
r=l[s]
if(r===",")o.e=s+1
else if(r!=="]")o.qr("expected ',' or ']'")}o.yX()
s=o.e
if(s>=u)return w.$0()
if(l[s]==="]"){o.e=s+1
return n.a}q=o.r
o.r=!1
v=null
if(e){try{v=o.a1g(!1,d)}catch(p){if(C.a2(p) instanceof A.dtR)return w.$0()
else throw p}if(o.r)return w.$0()}else v=o.a1g(!1,d)
n.a.push(v)
if(o.r)continue
o.r=q
n.b=n.a.length
n.c=o.e}},
bx2(d){this.I2()
this.r=!0
return d},
bx1(d){return this.bx2(d,x.z)},
aKO(d,e){var w,v,u,t,s,r,q=this,p=++q.e,o=new C.et("")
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
continue}r=C.b9(D.b.Z(v,p+2,t),16)
if(r==null)q.qr("invalid unicode escape")
p=!1
if(r>=55296)if(r<=56319){p=$.egj()
t=D.b.Z(v,q.e+6,w)
p=p.b.test(t)}if(p){q.e=w
p=w
continue}p=C.f4(r)
o.a+=p
q.e+=4
break A}q.qr("invalid escape '\\"+s+"'")}p=q.e+=2}q.I2()},
bCD(){var w,v,u,t,s,r=this,q=r.e,p=r.a
if(p[q]==="-"){w=q+1
r.e=w}else w=q
v=r.f
for(;;){if(w<v){w=p[w]
if(w==="0")u=0
else u=w<"0"?-1:1
if(u>=0){if(w==="9")u=0
else u=w<"9"?-1:1
u=u<=0}else u=!1
if(!u)w=C.dp("+-.eE",w,0)
else w=!0}else w=!1
if(!w)break
w=++r.e}t=D.b.Z(p,q,r.e)
s=C.b9(t,null)
if(s==null)s=C.uC(t)
if(s!=null){p=$.ehX()
p=!p.b.test(t)}else p=!0
if(p)r.qr("invalid number '"+t+"'")
if(!isFinite(s))r.qr("number '"+t+"' is out of range")
return s},
yX(){var w,v=this,u=v.f,t=v.a
for(;;){w=v.e
if(w<u){w=t[w]
w=C.dp(" \t\n\r",w,0)}else w=!1
if(!w)break;++v.e}},
I2(){this.qr("unexpected end of the JSON text")},
qr(d){return C.aF(C.eE("Invalid JSON: "+d,this.a,this.e))}}
A.boP.prototype={}
A.b9R.prototype={
cb6(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=C.a([],x.ei)
for(w=d.length,v=0,u=!1;v<w;){t=C.fn($.eiR().Dk(0,d,v))
s=t==null
r=s?null:t.b.index
if(r==null)r=w
if(!u&&r>v){q=A.eS8(i,d,v,r)
if(q!=null){v=q
u=!0
continue}}if(s)break
s=t.b
p=s.index
o=D.b.Z(d,v,p)
if(D.b.cL(o,"`")){n=C.V("`+$",!0,!1,!1,!1)
o=C.a7(o,n,"")}n=D.b.q(o)
m=$.dMZ()
n=C.h6(n,m,"",0)
l=$.dN4()
k=D.b.q(C.h6(n,l,"",0))
n=$.dNb().b
if(n.test(k))k=""
if(k.length!==0)i.push(new A.FA(k))
s=p+s[0].length
j=new A.UR(s,s).q2(d).a
if(j==null){s=D.b.q(D.b.aC(d,s))
s=C.h6(s,m,"",0)
k=D.b.q(C.h6(s,l,"",0))
s=n.test(k)?"":k
p=$.arg()
i.push(new A.J6(D.b.q(C.a7(s,p,"")),!1))
return i}s=D.b.q(D.b.Z(d,s,j))
s=C.h6(s,m,"",0)
k=D.b.q(C.h6(s,l,"",0))
s=n.test(k)?"":k
p=$.arg()
i.push(new A.J6(D.b.q(C.a7(s,p,"")),!0))
s=$.ark()
if(j<0||j>w)C.aF(C.fz(j,0,w,null,null))
s=s.a_V(d,j).b
v=s.index+s[0].length
for(;;){if(!(v<w&&d[v]==="`"))break;++v}}A.e9v(i,D.b.aC(d,v))
return i},
bWc(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="PARSE_ERROR",l=A.dTO(d),k=$.arg(),j=D.b.q(C.a7(l,k,""))
if(J.aq(j)===0)throw C.y(A.dXl("The direct JSON block is empty.",n,m,n,d,n))
w=null
try{w=A.eOX(j)}catch(u){l=C.a2(u)
if(x.lW.b(l)){v=l
throw C.y(A.dXl("The direct JSON block is not JSON: "+J.Ud(v)+" at offset "+C.n(J.dX9(v))+".",n,m,n,d,n))}else throw u}l=o.a
if(l.length===0)C.aF(A.kF("Compiling direct JSON needs at least one catalog.",n,n,"CATALOG_ERROR",n,n))
t=o.d
if(t===$){l=A.aqs(l)
o.d!==$&&C.bb()
t=o.d=new A.boP(l)}l=C.a([],x.k)
k=J.aj(x.j.b(w)?w:[w])
s=x.d
r=t.a
q=x.G
while(k.t()){p=k.gC(k)
if(!q.b(p))C.aF(A.cG("A direct JSON payload must be a list of message objects, got "+J.b8(p).n(0)+".",n,"VALIDATION_FAILED",B.aF,n,n,n))
l.push(D.c.gd_(A.ejP(C.a([p],s),r).a))}return l},
gtF(){return this.a}}
A.b9S.prototype={
arq(){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.a,j=k.length
if(j===0)throw C.y(A.kF("A direct JSON prompt needs at least one catalog.",l,l,"CATALOG_ERROR",l,l))
w=A.aqs(k)
v=A.ejQ(w)
u=A.aZL(w)
t=C.a([],x.d)
for(s=x.G,r=0;r<j;++r){q=A.pf(k[r].gBN())
q.toString
t.push(s.a(q))}t.push(v)
p=A.eFQ(u,t)
o=C.a(["### Agent to Renderer Schema:\n"+D.U.bi(v,l)],x.s)
n=J.w(p,"$defs")
if(x.f.b(n)&&J.ch(n))o.push("### Common Types Schema:\n"+D.U.bi(p,l))
m=w.ab(0,B.bT)>=0?"\nThe generated response MUST follow these rules:\n- The response can contain one or more A2UI JSON blocks.\n- Each A2UI JSON block MUST be wrapped in literal `<a2ui-json>` and `</a2ui-json>` tags (always include both the opening and closing tags; do NOT wrap the tags in backticks or replace the opening tag with a markdown code fence such as ```json).\n- Between or around these blocks, you can provide conversational text.\n- The JSON part MUST be a JSON array of A2UI messages, each following the provided A2UI JSON SCHEMA.\n- Top-Down Component Ordering: Within the `components` list of a message:\n    - The 'root' component MUST be the FIRST element.\n    - Parent components MUST appear before their child components.\n    This specific ordering allows the streaming parser to yield and render the UI incrementally as it arrives.\n- Component IDs MUST be identifiers made of letters, digits and underscores, not starting with a digit (UAX #31): `price_label` or `priceLabel` are valid, `price-label` and `1st_item` are NOT.\n":"\nThe generated response MUST follow these rules:\n- The response can contain one or more A2UI JSON blocks.\n- Each A2UI JSON block MUST be wrapped in literal `<a2ui-json>` and `</a2ui-json>` tags (always include both the opening and closing tags; do NOT wrap the tags in backticks or replace the opening tag with a markdown code fence such as ```json).\n- Between or around these blocks, you can provide conversational text.\n- The JSON part MUST be a JSON array of A2UI messages, each following the provided A2UI JSON SCHEMA.\n- Top-Down Component Ordering: Within the `components` list of a message:\n    - The 'root' component MUST be the FIRST element.\n    - Parent components MUST appear before their child components.\n    This specific ordering allows the streaming parser to yield and render the UI incrementally as it arrives.\n"
return m+"\n\n"+A.eGm(o)},
WI(d){var w,v,u=x.s,t=C.a([],u),s=d==null?this.a:C.a([d],x.Q),r=s.length,q=x.G,p=0
for(;p<s.length;s.length===r||(0,C.I)(s),++p){w=A.pf(s[p].gBN())
w.toString
w=C.a(["### Catalog Schema:\n"+D.U.bi(q.a(w),null)],u)
v=C.a(["---BEGIN A2UI JSON SCHEMA---"],u)
D.c.v(v,w)
v.push("---END A2UI JSON SCHEMA---")
t.push(D.c.a3(v,"\n\n"))}return D.c.a3(t,"\n\n")},
arr(){return this.WI(null)},
WJ(d){var w,v,u,t,s,r,q,p=C.a([],x.s)
for(w=this.b,v=w.length,u=x.G,t=0;t<v;++t){s=J.bC(w[t],A.eOI(),u)
s=C.G(s,s.$ti.i("at.E"))
r=new C.et("")
q=new C.aMt("  ",0,r,[],C.aZM())
q.x8(s)
s=r.a
p.push("<a2ui-json>\n"+(s.charCodeAt(0)==0?s:s)+"\n</a2ui-json>")}return D.c.a3(p,"\n\n")},
ars(){return this.WJ(null)},
gtF(){return this.a}}
A.bcW.prototype={}
A.bsC.prototype={
c79(d,e,f){var w,v,u={}
u.a=null
w=new A.bsD(this,!0,d,new A.bsE(u,this,e))
try{v=w.$0()
return v}finally{u=u.a
if(u!=null)u.p()}}}
A.bHi.prototype={}
A.Ed.prototype={}
A.PM.prototype={}
A.FA.prototype={$iPM:1}
A.J6.prototype={}
A.a4_.prototype={}
A.Hs.prototype={
gcaZ(){var w,v=this,u=$.eiy()
C.h8(v)
w=u.a.get(v)
if(w==null){w=D.c.cf(B.cu9,v.a,new A.b67())
u.m(0,v,w)
u=w}else u=w
return u}}
A.b05.prototype={
boq(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=new A.b06(),j=C.au(x.e)
for(w=this.a,v=x.Q,u=0;u<1;++u)j.E(0,A.aqs(C.a([w[u].a],v)))
t=C.a([],x.iK)
for(w=C.qv(B.cu7,0,x.lj),v=J.aj(w.a),w=w.b,s=new C.n4(v,w);s.t();){r={}
q=s.c
q=q>=0?new C.X(w+q,v.gC(v)):C.aF(C.ep())
r.a=null
p=q.a
o=l
n=q.b
r.a=n
q=n
m=p
if(k.$2(d,q))t.push(q)
else if(!j.aP(0,new A.b08(r,k))){j=C.au(x.N)
for(w=J.aj(r.a);w.t();)j.E(0,w.gC(w).a)
throw C.y(A.cG(j.a===1?"Example turn "+(m+1)+" is written in "+j.gd_(0)+", which no registered catalog targets.":"Example turn "+(m+1)+" mixes "+j.a3(0," and ")+", which no catalog accepts together.",l,"VALIDATION_FAILED",B.aF,l,l,l))}}return t}}
A.b0e.prototype={
b71(d,e,f,g){var w,v,u,t,s,r=this
r.bHz(r.d)
for(w=r.b,v=w.length,u=r.a,t=0;s=w.length,t<s;w.length===v||(0,C.I)(w),++t)A.eSj(u,w[t])
if(s!==0)r.f=A.e9I(r.e.c)},
bJX(d){return this.d},
bHz(d){return}}
A.bw9.prototype={
arq(){return""},
WI(d){return""},
arr(){return this.WI(null)},
WJ(d){return""},
ars(){return this.WJ(null)}}
A.abv.prototype={
cY(d){var w,v,u,t,s,r,q,p,o,n=J.ka(d)
if(n.length===0)return C.a([],x.s)
for(w=C.qv(n,0,x.i),v=J.aj(w.a),w=w.b,u=new C.n4(v,w);u.t();){t=u.c
t=t>=0?new C.X(w+t,v.gC(v)):C.aF(C.ep())
s=t.a
r=null
q=t.b
r=q
p=s
this.biz(r,p)}o=C.au(x.N)
this.bqp(new A.bAe(this,n,o))
w=C.G(o,o.$ti.c)
return w},
aOV(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=C.cm(d,x.N),f=C.G(g,C.N(g).c)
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
m=A.dS3(new A.bAf(o,n))
l=C.a([],u)
k=v.h(0,r)
if(k==null)k=D.q
k=k.gS(k)
while(k.t()){j=k.gC(k)
if(q.V(0,j)&&!m.k(0,j))l.push(j)}D.c.ew(l)
if(l.length!==0)throw C.y(A.CF("Component '"+D.c.gN(l)+"' is not reachable from '"+n+"'",h,"INTEGRITY_ERROR",l,B.aF,h,h,h))
A.eCn(p,w,n)}i.aTR(new C.R(f,new A.bAg(i),C.a_(f).i("R<1>")))},
aTR(d){var w,v,u
for(w=C.cm(d,x.N),w=C.dd(w,w.r,C.N(w).c),v=w.$ti.c;w.t();){u=w.d
this.aBF(u==null?v.a(u):u)}},
p(){if(!this.f){var w=this.e
w===$&&C.f()
w.a.p()}this.aAa()},
bqq(d){var w,v,u=this,t=u.Q,s=t.length;++u.at
w=null
try{w=d.$0()}catch(v){u.bKx(s)
throw v}finally{if(--u.at===0){D.c.a6(t)
u.aAa()}}if(u.at===0)u.bL3()
return w},
bqp(d){return this.bqq(d,x.z)},
bL3(){var w,v=this.r
if(v.length===0)return
w=C.G(v,x.m4)
D.c.a6(v)
v=this.e
v===$&&C.f()
v.c89(w)},
ay3(d,e){var w,v,u,t,s=this,r=null,q=d.b,p=!1
if(q!=null)if(!e){p=s.e
p===$&&C.f()
p=p.a.a.h(0,q)==null}if(p)throw C.y(A.cG("Function call '"+d.c+"' names surface '"+q+"', which does not exist.",r,"VALIDATION_FAILED",B.aF,r,r,r))
v=e||s.w.k(0,q)
u=q!=null&&v?s.aCx(q):r
w=new A.bzT(s,d,v,u)
if(u!=null){p=q
p.toString
t=s.e
t===$&&C.f()
p=t.a.a.h(0,p)!=null}else p=!0
if(p)return w.$0()
s.a2z(C.a([new A.pk(q,u.a,r,!1,r,r,r,d.a)],x.k))
try{w.$0()}finally{p=s.e
p===$&&C.f()
p.a.a6n(q)}},
bij(d){return this.ay3(d,!1)},
bdg(d,e,f){var w,v=d.b
A:{if(typeof v=="string"){if(!this.w.k(0,v)){w=this.e
w===$&&C.f()
w=w.a.a.h(0,v)==null&&this.awc(v,e,f)}else w=!0
break A}if(v==null){w=!1
break A}w=null}return w},
bKx(d){var w
for(w=this.Q;w.length>d;)A.e9o(w.pop())},
o4(d){if(this.at>0)this.Q.push(d)},
aJM(d,e){var w=this,v=w.w
if(v.k(0,d)===e)return
if(e){v.E(0,d)
w.o4(new A.bA9(w,d))}else{v.H(0,d)
w.o4(new A.bAa(w,d))}},
aJP(d,e){var w,v=this
if(!v.c||v.x.k(0,d)===e)return
w=v.x
if(e){w.E(0,d)
v.o4(new A.bAb(v,d))}else{w.H(0,d)
v.o4(new A.bAc(v,d))}},
bCj(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.G(a5,C.N(a5).c)
if(a3.length===0)return
w=a1.z
v=w.h(0,a4)
if(v==null){v=C.H(x.N,x.c1)
w.m(0,a4,v)
a1.o4(new A.bA4(a1,a4))}w=C.a([],x.s)
for(u=a3.length,t=J.cX(v),s=0;s<a3.length;a3.length===u||(0,C.I)(a3),++s){r=a3[s]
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
if(k.V(0,r))m.E(0,r)}if(m.a!==0)for(u=C.qv(new C.bs(k,C.N(k).i("bs<1>")),0,u),l=J.aj(u.a),u=u.b,k=new C.n4(l,u);k.t();){j=k.c
j=j>=0?new C.X(u+j,l.gC(l)):C.aF(C.ep())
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
e=A.a2S(f.e)
e.toString
m.a(e)
d=f.c
a0=f.d
a0===$&&C.f()
t.m(v,r,new C.aQQ([d,l.a(A.a2S(a0.cl())),k,e,j]))}}a1.o4(new A.bA5(w,v))},
bCk(d,e){var w,v,u,t=this,s=t.y,r=s.h(0,d)
if(r==null){r=C.au(x.N)
s.m(0,d,r)
t.o4(new A.bA6(t,d))}s=C.a([],x.s)
for(w=C.dd(e,e.r,C.N(e).c),v=w.$ti.c;w.t();){u=w.d
if(u==null)u=v.a(u)
if(r.E(0,u))s.push(u)}if(s.length!==0)t.o4(new A.bA7(r,s))},
aBF(d){var w,v=this,u=v.y.H(0,d)
if(u!=null)v.o4(new A.bA2(v,d,u))
w=v.z.H(0,d)
if(w!=null)v.o4(new A.bA3(v,d,w))},
RL(d){var w,v=this,u=v.at>0?v.bQC(d):null
try{v.a2z(C.a([d],x.k))}catch(w){if(u!=null)A.e9o(u)
throw w}if(u!=null)v.o4(u)},
a2z(d){return A.dS3(new A.bA8(this,d))},
bQC(d){var w,v,u,t,s=this.e
s===$&&C.f()
w=s.a
s={}
s.a=null
v=d instanceof A.pk
u=null
if(v){t=d.b
s.a=t
u=t}if(v){if(w.a.h(0,u)!=null)return null
return new A.bAd(s,w)}if(d instanceof A.BV)return this.bjx(d)
if(d instanceof A.Lb)return this.blr(d)
return null},
bjx(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=a4.b,a3=this.e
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
if(!j&&A.esX(m,k))t.E(0,l)
i=j?a1:k.e
if(j)h=D.bK
else{h=A.a2S(k.e)
h.toString
p.a(h)}if(j)j=a1
else{j=k.d
j===$&&C.f()
j=j.cl()}u.push(new A.aI0(l,k,i,h,q.a(A.a2S(j))))}}if(u.length===0)return a1
s=v.y
g=C.H(a3,x.S)
if(t.a!==0)for(a3=C.qv(new C.bs(o,C.N(o).i("bs<1>")),0,a3),r=J.aj(a3.a),a3=a3.b,q=new C.n4(r,a3);q.t();){p=q.c
p=p>=0?new C.X(a3+p,r.gC(r)):C.aF(C.ep())
f=p.a
e=a1
d=p.b
e=d
a0=f
if(!t.k(0,e))continue
g.m(0,e,a0)
if(g.a===t.a)break}return new A.bzZ(this,a2,u,g,new A.bB7(s))},
blr(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="Pattern matching error",a2=a4.b,a3=this.e
a3===$&&C.f()
w=a3.a.a.h(0,a2)
if(w==null)return a0
a3=a4.c
v=A.eFK(a3==null?"/":a3)
u=w.z.fU(0,"/")
if(v.length===0)return new A.bA_(this,a2,u)
for(a3=x.G,t=x.j,s=u,r=0;r<v.length;++r,s=j){q={}
p=a3.b(s)
if(!p&&!t.b(s))return a0
o=v[r]
q.a=q.b=null
s.toString
n=A.eCp(s,o)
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
if(m&&a4.d==null&&p)for(a3=C.qv(J.iE(s),0,x.N),t=J.aj(a3.a),a3=a3.b,p=new C.n4(t,a3);p.t();){m=p.c
m=m>=0?new C.X(a3+m,t.gC(t)):C.aF(C.ep())
g=m.a
f=a0
e=m.b
f=e
d=g
if(f===o){q.c=d
break}}return new A.bA0(q,this,a2,i,o,h)}return a0},
blY(d){var w,v,u,t,s,r=this,q=r.e
q===$&&C.f()
w=q.a
if(r.at>0){q=w
u=d.b
t=J.ej2(q,u)
if(t!=null)q.e.lV(u)}else t=null
v=t
try{r.a2z(C.a([d],x.k))}catch(s){if(v!=null)w.alu(v)
throw s}if(v==null)return
r.as.E(0,v)
r.o4(new A.bA1(r,w,v))},
aAa(){var w,v,u,t
for(w=this.as,v=C.dd(w,w.r,w.$ti.c),u=v.$ti.c;v.t();){t=v.d;(t==null?u.a(t):t).p()}w.a6(0)},
bcT(d,e){var w,v=this,u=d[e],t=A.dB6(u)
if(t==null){w=u instanceof A.zZ
if(w&&v.f){v.bij(u)
w=v.r
w.push(u)
v.o4(D.c.gc9m(w))}else if(w&&v.bdg(u,d,e))v.ay3(u,!0)
else v.RL(u)
return null}w=u instanceof A.Ag
if(!w)v.bCj(t,A.e73(u))
A:{if(u instanceof A.pk){v.bil(u)
v.RL(u)
v.aJP(t,!1)
break A}if(w){v.blY(u)
v.aJM(t,!1)
v.aJP(t,!0)
v.aBF(t)
return t}w=v.e
w===$&&C.f()
w=w.a.a.h(0,t)==null&&v.awc(t,d,e)
if(w){v.bdf(t,d,e)
break A}v.RL(u)}v.bCk(t,A.e73(u))
return t},
bil(d){var w=null,v=d.c
if(v==null||D.c.aP(this.a,new A.bzV(v)))return
throw C.y(A.cG("Surface '"+d.b+"' names catalog '"+v+"', which is not active. Active catalogs: "+D.c.dL(this.a,new A.bzW(),x.N).a3(0,", ")+".",w,"VALIDATION_FAILED",B.aF,w,w,w))},
awc(d,e,f){var w,v,u
if(!this.c||this.x.k(0,d))return!1
w=C.a_(e).c
if(C.c3(e,0,C.cw(f,"count",x.S),w).aP(0,new A.bzS(d)))return!1
for(w=C.c3(e,f+1,null,w),v=w.$ti,w=new C.b0(w,w.gD(0),v.i("b0<at.E>")),v=v.i("at.E");w.t();){u=w.d
if(u==null)u=v.a(u)
if(A.dB6(u)!==d)continue
if(u instanceof A.pk)return!1
if(u instanceof A.Ag)break}return!0},
bdf(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a1[a2],g=A.eGI(a0,a1,a2),f=A.eCy(g),e=j.aCx(a0),d=x.Q
if(e!=null)s=C.a([e],d)
else{r=C.a([],d)
for(q=j.a,p=q.length,o=0;o<p;++o){n=q[o]
m=n.x
if(f.cH(0,m.gjo(m)))r.push(n)}s=r}w=C.a([],x.mz)
d=s.length===0?C.a([D.c.gN(j.a)],d):s
r=d.length
q=x.k
p=h.a
o=0
for(;o<d.length;d.length===r||(0,C.I)(d),++o){v=new A.pk(a0,d[o].a,i,!1,i,i,i,p)
try{u=C.a([v],q)
J.e4(u,g)
j.a2z(u)}catch(l){m=C.a2(l)
if(m instanceof A.lY){t=m
J.bi(w,t)
continue}else throw l}finally{u=j.e
u===$&&C.f()
u=u.a
k=u.a3T(0,a0)
if(k!=null){k.p()
u.e.lV(a0)}}j.RL(v)
j.RL(h)
j.aJM(a0,!0)
return}throw C.y(J.eK(w))},
aCx(d){var w,v,u,t,s=null,r=this.d.h(0,d)
if(r==null)return s
for(w=this.a,v=w.length,u=0;u<v;++u){t=w[u]
if(t.a===r)return t}throw C.y(A.cG("Surface '"+d+"' uses catalog '"+r+"', which isn't one of the active catalogs.",s,"VALIDATION_FAILED",B.aF,s,s,s))},
biz(d,e){var w=null,v="VALIDATION_FAILED",u=this.b,t=B.cUg.h(0,u),s=d.a
if(!t.k(0,s))throw C.y(A.cG("Message "+e+" states version '"+s+"', but the catalogs target "+u.c+", whose messages state "+t.dL(0,new A.bzX(),x.N).a3(0," or ")+".",w,v,B.aF,w,w,w))
if(d instanceof A.pk){u=d.f
u=u!=null&&u.length===0}else u=!1
if(u)throw C.y(A.cG("Message "+e+" (createSurface) has an empty 'components' list.",w,v,B.aF,w,w,w))
if(d instanceof A.BV&&d.c.length===0)throw C.y(A.cG("Message "+e+" (updateComponents) has an empty 'components' list.",w,v,B.aF,w,w,w))}}
A.aI0.prototype={}
A.asy.prototype={
a6V(d,e){return this.ax.$2(d,e)}}
A.l5.prototype={
gbK(d){return this.a}}
A.xa.prototype={
R(){return"A2uiReturnType."+this.b}}
A.arJ.prototype={
R(){return"AllowedCallers."+this.b}}
A.lC.prototype={
gbK(d){return this.a}}
A.j2.prototype={}
A.i6.prototype={
gK3(){var w,v=this,u=v.ch
if(u===$){w=A.aZL(v.f)
v.ch!==$&&C.bb()
v.ch=w
u=w}return u},
gaq4(){var w,v,u,t,s=this,r=s.CW
if(r===$){w=C.H(x.N,x.G)
for(v=s.x,v=v.gbV(v),v=v.gS(v);v.t();){u=v.gC(v)
w.m(0,u.a,s.HG(u.b).a)}v=s.gaaV()
t=A.elP(w,s.gK3(),v)
s.CW!==$&&C.bb()
s.CW=t
r=t}return r},
gca_(){var w,v,u=x.z
u=C.H(u,u)
for(w=this.x,w=w.gbV(w),w=w.gS(w);w.t();){v=w.gC(w)
u.m(0,v.a,this.HG(v.b).a)}return C.kd(u,x.N,x.G)},
c9Z(d){var w,v=this.x.h(0,d)
A:{w=null
if(this.$ti.c.b(v)){w=this.HG(v).a
break A}if(v==null)break A}return w},
a6g(d){var w,v=this.x.h(0,d)
A:{if(this.$ti.c.b(v)){w=this.HG(v).c
break A}if(v==null){w=D.q
break A}w=null}return w},
aow(d){var w,v=this.x.h(0,d)
A:{if(this.$ti.c.b(v)){w=this.HG(v).d
break A}if(v==null){w=!1
break A}w=null}return w},
HG(d){var w=this.cx,v=w.h(0,d)
if(v==null){v=this.bq1(d.a,d.b)
w.m(0,d,v)
w=v}else w=v
return w},
bq1(c3,c4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="description",b2="' description must be a string.",b3="CATALOG_ERROR",b4="properties",b5="required",b6="catalogId",b7=a9.gBN(),b8=a9.grZ(),b9=A.ela(c4,b7),c0=b9.a,c1=b0,c2=b9.b
c1=c2
w=c0
v=x.d
u=C.a([],v)
t=C.a([],v)
s=x.N
A.b6b(c4,b7,u,C.au(s),b8,!1,t)
r=x.X
q=C.H(s,r)
p=C.au(s)
o=J.P(c4)
n=o.h(c4,b1)
m=n==null
if(!m&&typeof n!="string")throw C.y(A.kF("Component '"+c3+b2,a9.a,b0,b3,b0,b0))
for(l=u.length,k=x.j,j=x.f,i=x.G,h=b0,g=0;g<u.length;u.length===l||(0,C.I)(u),++g){f=u[g]
e=J.P(f)
d=e.h(f,b1)
a0=d!=null
if(a0&&typeof d!="string")throw C.y(A.kF("Component '"+c3+b2,a9.a,b0,b3,b0,b0))
if(a0&&e.h(f,"commonTypesRef")==null)h=C.be(d)
a1=e.h(f,b4)
if(i.b(a1))q.v(0,a1)
else if(j.b(a1)){a0=J.d6(a1)
if(J.jq(a0.gbW(a1),new A.b6f()))throw C.y(A.kF("Component '"+c3+"' property keys must be strings.",a9.a,b0,b3,b0,b0))
q.v(0,a0.mv(a1,s,r))}a2=e.h(f,b5)
if(k.b(a2))for(e=J.aj(a2);e.t();){a3=e.gC(e)
if(typeof a3=="string")p.E(0,a3)}}a4=C.a([],v)
A.b6b(c4,b7,a4,C.au(s),b8,!0,b0)
v=C.H(s,r)
for(l=a4.length,g=0;g<a4.length;a4.length===l||(0,C.I)(a4),++g){a5=J.w(a4[g],b4)
if(j.b(a5))for(k=J.fv(J.iE(a5),s),k=k.gS(k);k.t();){i=k.gC(k)
if(q.V(0,i))v.m(0,i,q.h(0,i))}}C.bg(n)
a6=m?h:n
m=C.dU(["id","component","@catalogId"],s)
if(!w.k(0,b6))m.E(0,b6)
v.d1(v,new A.b6g(m))
p.kQ(m)
m=$.b_y()
C.h8(c4)
a7=m.a.get(c4)
if(a7==null)a7=!1
m=C.H(s,r)
for(o=o.gbV(c4),o=o.gS(o);o.t();){l=o.gC(o)
k=l.a
if(!B.dLk.k(0,k))m.m(0,k,l.b)}if(a6!=null)m.m(0,b1,a6)
o=C.H(s,r)
for(l=v.$ti.i("bw<1,2>"),k=new C.bw(v,l).gS(0),j=a9.at;k.t();){a8=k.d
o.m(0,a8.a,A.at6(A.b_2(A.at6(A.dNW(a8.b,a7,!1),j,!1,a7,!0),b7,b0),j,!1,a7,!0))}m.m(0,b4,o)
if(p.a!==0){o=C.G(p,p.$ti.c)
D.c.ew(o)
m.m(0,b5,o)}if(t.length!==0)m.m(0,"allOf",t)
r=C.H(s,r)
for(v=new C.bw(v,l).gS(0);v.t();){a8=v.d
r.m(0,a8.a,A.at6(A.b6j(a8.b,b7),j,!1,a7,!1))}return new A.aKS(m,r,C.aCS(w,s),c1)},
gaaV(){var w=this.cy
return w==null?this.cy=this.bfw():w},
grZ(){var w=this.f.ab(0,B.bT)
return w>=0},
gBN(){var w,v=this,u=v.db
if(u===$){w=v.bf2()
v.db!==$&&C.bb()
v.db=w
u=w}return u},
aE(){var w=A.pf(this.gBN())
w.toString
return x.G.a(w)},
bf2(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k="anyFunction"
l.grZ()
w=x.N
v=x.X
u=C.H(w,v)
for(t=l.at,s=J.d6(t),r=s.gbV(t),r=r.gS(r),q=l.f;r.t();){p=r.gC(r)
o=p.a
if(o!=="anyFunction"){n=q.ab(0,B.bT)
m=!(n>=0&&o==="theme")
n=m}else n=!1
if(n)u.m(0,o,A.pf(p.b))}r=l.x
u.m(0,"anyComponent",A.el7(r.gbW(r)))
if(s.V(t,k))u.m(0,k,A.pf(s.h(t,k)))
t=l.y
t=t.gby(t)||l.grZ()
if(t){t=l.y
u.m(0,k,A.el9(t.gbW(t)))}t=C.H(w,v)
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
o=l.adf(o.b.b)
o.toString
p.a(o)
m=C.un(null,null,w,v)
m.v(0,o)
s.m(0,n,m)}t.m(0,"components",s)
s=l.y
r=s.gby(s)
if(r){w=C.H(w,v)
for(v=s.gbV(s),v=v.gS(v);v.t();){s=v.gC(v)
r=s.a
w.m(0,r,l.bqu(r,s.b))}t.m(0,"functions",w)}w=u.a
if(w!==0)t.m(0,"$defs",u)
for(w=J.dl(l.ax),w=w.gS(w);w.t();){v=w.gC(w)
u=q.ab(0,B.bT)
if(!(u>=0&&B.dM3.k(0,v.a)))t.m(0,v.a,A.pf(v.b))}return t},
bqu(d,e){var w,v,u,t,s,r,q,p,o=this,n="properties",m="description",l="required",k=o.grZ()?"@call":"call"
o.grZ()
w=e.c
v=$.b_y()
C.h8(w)
v=v.a.get(w)
u=!(v==null?!1:v)&&J.eH(w,"$defs")?o.adf(A.b6j(w,C.a5(["$defs",o.at],x.N,x.X))):o.adf(w)
v=C.a([k],x.s)
if(A.dYl(w,o.at))v.push("args")
if(o.grZ()){t=x.N
s=x.X
r=C.H(t,s)
r.m(0,"type","object")
r.m(0,m,e.d)
q=e.b
r.m(0,"returnType",q===B.o2?"void":q.b)
r.v(0,A.dNT(e))
r.m(0,n,C.a5([k,C.a5(["const",d],t,s),"args",u],t,s))
r.m(0,l,v)
return r}t=x.N
s=x.X
r=C.H(t,s)
r.m(0,"type","object")
r.m(0,m,e.d)
r.v(0,A.dNT(e))
q=C.a5(["const",d],t,s)
p=e.b
r.m(0,n,C.a5([k,q,"args",u,"returnType",C.a5(["const",p===B.o2?"void":p.b],t,s)],t,s))
r.m(0,l,v)
r.m(0,"unevaluatedProperties",!1)
return r},
adf(d){var w
if(x.f.b(d)){w=$.b_y()
C.h8(d)
w=w.a.get(d)
if(w==null)w=!1}else w=!1
return w?this.akG(d):this.aLV(d)},
akG(d){var w,v,u,t,s,r,q,p="catalogDefRef"
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(this.akG(v.gC(v)))
return w}if(!x.f.b(d))return d
w=$.zA()
C.h8(d)
w=w.a.get(d)
if((w==null?!1:w)&&typeof J.w(d,p)=="string"){w=J.P(d)
v=w.h(d,p)
v.toString
C.be(v)
u=A.at5(v,this.at,null)
t=C.H(x.N,x.X)
t.m(0,"$ref",v)
for(w=w.gbV(d),w=w.gS(w),v=u!=null;w.t();){s=w.gC(w)
r=s.a
if(B.zB.k(0,r))q=!v||!A.at4(s.b,u.h(0,r))
else q=!1
if(q){r.toString
t.m(0,C.be(r),A.pf(s.b))}}return t}w=C.H(x.N,x.X)
for(v=J.dl(d),v=v.gS(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.m(0,C.be(s),this.akG(t.b))}return w},
aLW(d,e){var w,v,u,t,s,r,q,p,o,n
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(this.aLV(v.gC(v)))
return w}if(!x.f.b(d))return d
w=!e
if(w){v=J.P(d)
u=v.h(d,"commonTypesRef")
if(typeof u=="string"){w=C.H(x.N,x.X)
t=D.b.ck(u,"#")
w.m(0,"$ref",t===-1?u:"common_types.json"+D.b.aC(u,t))
for(v=v.gbV(d),v=v.gS(v);v.t();){s=v.gC(v)
r=s.a
if(B.zB.k(0,r)){r.toString
w.m(0,C.be(r),A.pf(s.b))}}return w}q=v.h(d,"catalogDefRef")
if(typeof q=="string"){p=A.at5(q,this.at,null)
w=C.H(x.N,x.X)
w.m(0,"$ref",q)
for(v=v.gbV(d),v=v.gS(v),s=p!=null;v.t();){r=v.gC(v)
o=r.a
if(B.zB.k(0,o))n=!s||!A.at4(r.b,p.h(0,o))
else n=!1
if(n){o.toString
w.m(0,C.be(o),A.pf(r.b))}}return w}}v=C.H(x.N,x.X)
for(s=J.dl(d),s=s.gS(s);s.t();){r=s.gC(s)
o=r.a
o.toString
C.be(o)
r=r.b
v.m(0,o,this.aLW(r,w&&o==="properties"))}return v},
aLV(d){return this.aLW(d,!1)},
bfw(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="anyFunction",h=x.N,g=x.X,f=C.H(h,g)
for(w=j.x,v=w.gbV(w),v=v.gS(v);v.t();){u=v.gC(v)
t=u.a
f.m(0,t,j.bMO(t,u.b))}v=C.H(h,g)
for(u=j.y,t=u.gbV(u),t=t.gS(t);t.t();){s=t.gC(t)
r=s.a
v.m(0,r,j.bMQ(r,s.b))}t=C.H(h,g)
j.grZ()
s=x.hq
r=C.a([],s)
for(w=J.aj(w.gbW(w));w.t();)r.push(C.a5(["$ref","#/components/"+w.gC(w)],h,h))
t.m(0,"anyComponent",C.a5(["oneOf",r,"discriminator",C.a5(["propertyName","component"],h,h)],h,x.K))
if(u.gby(u)){w=C.a([],s)
for(u=J.aj(u.gbW(u));u.t();)w.push(C.a5(["$ref","#/functions/"+u.gC(u)],h,h))
t.m(0,i,C.a5(["oneOf",w],h,x.l_))}w=J.w(j.gK3(),"$defs")
w.toString
x.G.a(w)
if(j.r==null)q=null
else q=j.f.gXq()
p=j.at
u=J.d6(p)
s=J.d6(w)
do{o=t.a
n=C.au(h)
A.a5E(f,n)
A.a5E(v,n)
A.a5E(t,n)
for(r=C.dd(n,n.r,n.$ti.c),m=r.$ti.c;r.t();){l=r.d
if(l==null)l=m.a(l)
if(t.V(0,l))continue
if(s.V(w,l))t.m(0,l,A.pf(s.h(w,l)))
else if(u.V(p,l)&&!B.at4.k(0,l)){k=A.pf(A.b6j(u.h(p,l),j.gBN()))
j.aIv(k)
t.m(0,l,k)}}}while(t.a>o)
if(A.eld(t)&&!t.V(0,i))t.m(0,i,C.a5(["not",C.H(h,g)],h,g))
h=C.H(h,g)
h.m(0,"$schema",y.l)
if(q!=null)h.m(0,"protocolVersion",q)
h.m(0,"catalogId",j.a)
h.m(0,"instructions",j.w)
h.m(0,"components",f)
if(v.a!==0)h.m(0,"functions",v)
h.m(0,"$defs",t)
return h},
bMQ(d,e){var w,v,u,t,s,r,q=this,p="type",o="object",n="unevaluatedProperties",m="description",l="properties",k="required",j=q.grZ()?"@call":"call",i=e.c,h=A.pf(A.b6j(i,q.gBN()))
q.aIv(h)
if(x.G.b(h)&&J.A(J.w(h,p),o)){w=J.cX(h)
v=w.H(h,"additionalProperties")
u=w.h(h,n)
if(u==null)u=v
w.m(h,n,u==null?!1:u)}w=[j]
if(A.dYl(i,q.at))w.push("args")
if(q.grZ()){i=x.N
u=x.X
t=C.H(i,u)
t.m(0,p,o)
t.m(0,m,e.d)
s=e.b
t.m(0,"returnType",s===B.o2?"void":s.b)
t.v(0,A.dNT(e))
t.m(0,l,C.a5([j,C.a5(["const",d],i,u),"args",h],i,u))
t.m(0,k,w)
return t}i=x.N
u=x.X
t=C.H(i,u)
t.m(0,p,o)
t.m(0,m,e.d)
s=C.a5(["const",d],i,u)
r=e.b
t.m(0,l,C.a5([j,s,"args",h,"returnType",C.a5(["const",r===B.o2?"void":r.b],i,u)],i,u))
t.m(0,k,w)
t.m(0,n,!1)
return t},
bMO(d,e){var w,v,u,t,s,r,q,p,o=this,n="component",m="unevaluatedProperties",l="required",k="description",j=o.HG(e),i=j.a,h=$.b_y(),g=e.b
C.h8(g)
w=h.a.get(g)
if(w==null)w=!1
h=A.pf(j.b)
h.toString
x.G.a(h)
o.a37(h,!0,w)
g=J.cX(h)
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
q=J.aj(q==null?D.kx:q)
while(q.t()){p=q.gC(q)
if(typeof p=="string"&&p!=="id"&&p!=="component")h.push(p)}h.push(n)
g=C.H(g,v)
g.m(0,"type","object")
if(t.V(i,k))g.m(0,k,t.h(i,k))
g.m(0,"properties",r)
g.m(0,l,h)
h=s==null
if(!h||!o.grZ())g.m(0,m,h?!1:s)
return g},
a37(d,e,f){var w,v,u,t,s,r,q=this,p="commonTypesRef",o="catalogDefRef"
if(x.j.b(d))for(w=J.aj(d);w.t();)q.bKb(w.gC(w),f)
else if(x.f.b(d)){w=!e
if(w){v=J.P(d)
if(typeof v.h(d,p)=="string"){u=C.be(v.h(d,p))
v.d1(d,new A.b6o())
w=A.dNU(u)
q.ahl(d,w==null?D.c.gal(u.split("/")):w)
return}if(typeof v.h(d,o)=="string")if(f){t=$.zA()
C.h8(d)
t=t.a.get(d)
if(t==null)t=!1}else t=!0
else t=!1
if(t){u=C.be(v.h(d,o))
v.d1(d,new A.b6p(A.at5(u,q.at,null)))
v.m(d,"$ref",u)
return}s=A.dNU(v.h(d,"$ref"))
if(s!=null){v=J.w(q.gK3(),"$defs")
v.toString
v=J.eH(x.G.a(v),D.c.gN(s.split("/")))}else v=!1
if(v)q.ahl(d,s)}for(v=J.dl(d),v=v.gS(v);v.t();){t=v.gC(v)
r=t.b
q.a37(r,w&&J.A(t.a,"properties"),f)}}},
aIv(d){return this.a37(d,!1,!1)},
bKb(d,e){return this.a37(d,!1,e)},
ahl(d,e){var w,v,u="description",t=J.cX(d)
t.m(d,"$ref","#/$defs/"+e)
if(t.V(d,u)||D.b.k(e,"/"))return
w=J.w(this.gK3(),"$defs")
w.toString
v=J.w(x.G.a(w),e)
if(x.f.b(v)&&typeof J.w(v,u)=="string")t.m(d,u,J.w(v,u))},
blW(d,e,f){var w,v,u,t,s,r=this,q=r.at,p=J.P(q)
if(p.gae(q))return q
w=new A.b6e(r)
v=r.x
u=r.y
t=w.$3(v.gev(v),u.gev(u),r.z)
s=w.$3(d,e,f)
u=C.H(x.N,x.X)
for(q=p.gbV(q),q=q.gS(q);q.t();){p=q.gC(q)
v=p.a
if(!t.k(0,v)||s.k(0,v))u.m(0,v,p.b)}return u},
bIS(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this.c,j=C.au(x.N),i=C.G(d,x.X)
for(w=x.f,v=x.j,u=k+"#/",t=k.length,s=this.at,r=J.P(s);i.length!==0;){q=i.pop()
if(v.b(q))D.c.v(i,q)
else if(w.b(q)){p=J.P(q)
o=p.h(q,"$ref")
if(o==null)o=p.h(q,"catalogDefRef")
if(typeof o=="string"){if(D.b.O(o,"#/"))n=o
else{m=D.b.O(o,u)
n=m?D.b.aC(o,t):null}if(n!=null&&D.b.O(n,"#/$defs/")){m=D.c.gN(D.b.aC(n,8).split("/"))
m=C.a7(m,"~1","/")
l=C.a7(m,"~0","~")
if(j.E(0,l)&&r.V(s,l))i.push(r.h(s,l))}}D.c.v(i,p.gev(q))}}return j}}
A.aKS.prototype={}
A.c2o.prototype={}
A.b8v.prototype={
aE(){var w=this.b?"@path":"path"
return C.a5([w,this.a],x.N,x.z)}}
A.Ok.prototype={
caG(d){var w=this,v=d==null?w.e:d,u=C.H(x.N,x.z),t=v?"@call":"call"
u.m(0,t,w.a)
u.m(0,"args",w.b)
if(!v){t=w.c
u.m(0,"returnType",t===B.o2?"void":t.b)}if(v&&w.d!=null)u.m(0,"catalogId",w.d)
return u},
aE(){return this.caG(null)},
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
$3$padding$textScaler$viewPadding(d,e,f){return this.a.$3$padding$textScaler$viewPadding(d,e,f)},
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
$4$chave$filhos$icone$titulo(d,e,f,g){return this.a.$4$chave$filhos$icone$titulo(d,e,f,g)},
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
$3$curve$duration(d,e,f){return this.a.$3$curve$duration(d,e,f)},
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
$1$letterSpacing(d){return this.a.$1$letterSpacing(d)},
$3$decoration$decorationColor$decorationThickness(d,e,f){return this.a.$3$decoration$decorationColor$decorationThickness(d,e,f)},
$1$backgroundColor(d){return this.a.$1$backgroundColor(d)},
$2$color$shadows(d,e){return this.a.$2$color$shadows(d,e)},
$7$activeTrackColor$inactiveTrackColor$overlayColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i,j){return this.a.$7$activeTrackColor$inactiveTrackColor$overlayColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i,j)},
$2$posicaoInicial(d,e){return this.a.$2$posicaoInicial(d,e)},
$1$animado(d){return this.a.$1$animado(d)},
$6$activeTrackColor$inactiveTrackColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i){return this.a.$6$activeTrackColor$inactiveTrackColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i)},
$4$heroTagCapa(d,e,f,g){return this.a.$4$heroTagCapa(d,e,f,g)},
$5$cor$icone$onTap$subtitulo$titulo(d,e,f,g,h){return this.a.$5$cor$icone$onTap$subtitulo$titulo(d,e,f,g,h)},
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
A.b6G.prototype={
aE(){return C.a5(["componentId",this.a,"path",this.b],x.N,x.z)}}
A.atA.prototype={
c71(d){var w=this.b.h(0,d)
return w==null?D.q:w},
aJN(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=this,m=n.a,l=m.h(0,d)
if(l==null)l=D.r
w=l.length
v=n.c
u=n.b
t=0
for(;t<l.length;l.length===w||(0,C.I)(l),++t){s=l[t]
r=u.h(0,s)
if(r!=null)r.H(0,d)
r=v.h(0,s)
if(r!=null)r.H(0,d)}q=C.a([],x.s)
for(l=new C.o4(A.aqu(f,g.h(0,e)).a()),w=x.N,r=x.S;l.t();){s=l.b.a
q.push(s)
p=u.h(0,s)
if(p==null){p=C.au(w)
u.m(0,s,p)}p.E(0,d)
o=v.h(0,s)
if(o==null){o=C.H(w,r)
v.m(0,s,o)}p=o.h(0,d)
o.m(0,d,(p==null?0:p)+1)}m.m(0,d,q)
n.x.m(0,e,g.h(0,e))},
bTN(a4,a5,a6,a7,a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="Pattern matching error"
if(a1.e>a6)return!1
for(w=a1.x,w=new C.bw(w,C.N(w).i("bw<1,2>")).gS(0);w.t();){v=w.d
u=v.a
t=a2
s=v.b
t=s
r=u
if(a5.h(0,r)!=t)return!1}q=new A.b7l(a4,a7)
for(w=new C.bw(a4,C.N(a4).i("bw<1,2>")).gS(0),v=a1.a;w.t();){p=w.d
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
if(!p)throw C.y(C.aR(a3))
a1.aJN(j,r,n,a5)
p=v.h(0,j)
if(D.c.k(p==null?D.r:p,j))return!1}i=C.w0(a2,x.N)
for(w=new C.il(a4,a4.r,a4.e),p=a1.d;w.t();){m=w.d
h=v.h(0,m)
if(h==null)h=D.r
g=h.length
f=0
e=0
for(;e<h.length;h.length===g||(0,C.I)(h),++e){d=h[e]
a0=p.h(0,d)
if(a0==null)a0=0
if(q.$1(d)&&a0>=f)f=a0+1}p.m(0,m,f)
i.iK(0,m)}for(w=a1.b;!i.gae(0);){j=i.un()
f=p.h(0,j)
if(f==null)f=0
if(f>a6)return!1
if(f>a1.e)a1.e=f
v=w.h(0,j)
if(v==null)v=D.q
v=v.gS(v)
m=f+1
while(v.t()){h=v.gC(v)
g=p.h(0,h)
if((g==null?0:g)<=f){p.m(0,h,m)
i.iK(0,h)}}}return a1.bb1(a4,q,a8)},
av4(d,e,f,g,h){var w,v
if(f>D.m.k5(h,g))return!1
w=f*g
v=d.h(0,e)
if(v==null)v=0
if(w>h-v)return!1
d.m(0,e,v+w)
return!0},
bb1(b4,b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3="Pattern matching error"
if(b6<1)return!1
if(b1.w||b1.r>b6)return!1
w=C.N(b4).i("bs<1>")
v=C.G(new C.bs(b4,w),w.i("K.E"))
D.c.b9(v,new A.b7j(b1))
w=x.N
u=C.H(w,x.S)
for(t=v.length,s=b1.f,r=b1.a,q=b1.c,p=0;p<v.length;v.length===t||(0,C.I)(v),++p){o=v[p]
n=s.h(0,o)
if(n==null)n=1
m=r.h(0,o)
if(m==null)m=D.r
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
if(e!=null)for(m=new C.px(e,e.r,e.e,C.N(e).i("px<1,2>"));m.t();){l=m.d
d=l.a
a0=b2
a1=l.b
a0=a1
a2=d
if(!b4.V(0,a2)&&!b1.av4(u,a2,f,a0,b6))return!1}}}if(u.a===0)return!0
t=u.$ti.i("bs<1>")
a3=C.cm(new C.bs(u,t),w)
a4=C.G(new C.bs(u,t),w)
for(w=b1.b,a5=0;a5<a4.length;++a5){t=w.h(0,a4[a5])
if(t==null)t=D.q
t=t.gS(t)
while(t.t()){r=t.gC(t)
if(a3.E(0,r))a4.push(r)}}a6=C.G(a3,C.N(a3).c)
D.c.b9(a6,new A.b7k(b1))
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
if(e!=null)for(t=new C.px(e,e.r,e.e,C.N(e).i("px<1,2>"));t.t();){r=t.d
a9=r.a
a0=b2
b0=r.b
a0=b0
a2=a9
if(!b1.av4(u,a2,f,a0,b6))return!1}}return!0}}
A.pj.prototype={
sc4Q(d,e){var w,v
A.U8(e)
w=A.aZI(e)
v=this.d
v===$&&C.f()
if(D.k9.jp(v.cl(),w))return
v.mc(0,w)
this.r.lV(w)},
aE(){var w,v=this,u=C.ca(v.e,x.N,x.z)
u.m(0,"id",v.a)
u.m(0,"component",v.b)
w=v.c
if(w!=null)u.m(0,"@catalogId",w)
w=v.d
w===$&&C.f()
if(w.cl()!=null)u.m(0,"@metadata",w.cl())
return u}}
A.bB7.prototype={}
A.aE1.prototype={
ca2(d){var w=d.a,v=this.y
if(w==null?v==null:w===v)return
this.y=w;++this.d},
c1U(d,e){return this.a.V(0,e)},
gbVB(){var w,v=this.w
if(v==null){v=C.au(x.x)
for(w=this.a,w=new C.fb(w,w.r,w.e);w.t();)v.E(0,w.d.c)
v=C.G(v,v.$ti.c)
this.w=v}return v},
aNI(d){var w,v,u,t=this
t.biC(d)
t.a.m(0,d.a,d)
w=t.w
if(x.j.b(w)){v=!D.c.k(w,d.c)
u=w}else{u=null
v=!1}if(v)(u&&D.c).E(u,d.c)
t.av8(d)},
c2R(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7="Pattern matching error",a8="Component with id '",a9="STATE_ERROR",b0=C.a(b1.slice(0),C.a_(b1))
if(b0.length===0)return
w=C.au(x.N)
for(v=C.qv(b0,0,x.eq),u=J.aj(v.a),v=v.b,t=new C.n4(u,v),s=this.a,r=-1;t.t();r=o){q=t.c
q=q>=0?new C.X(v+q,u.gC(u)):C.aF(C.ep())
p=q.a
o=a6
n=a6
m=!1
l=q.b
k=l.a
q=k
if(C.kY(q)){j=l.b
q=j
q=q instanceof A.pj
if(q)n=j
o=k}else q=m
i=p
if(!q)throw C.y(C.aR(a7))
q=n.a
if(s.V(0,q))C.aF(A.b0f(a8+q+"' already exists.",a6,a9,a6,a6))
if(!w.E(0,q))throw C.y(A.b0f(a8+q+"' is added twice.",a6,a9,a6,a6))
q=r+1
m=s.a+i
if(o<q||o>m)C.aF(C.fz(o,q,m,"index",a6))}h=D.c.gN(b0).a
v=C.N(s).i("bw<1,2>")
v=C.dQr(new C.bw(s,v),h,v.i("K.E"))
g=C.G(v,C.N(v).i("K.E"))
for(v=g.length,f=0;f<g.length;g.length===v||(0,C.I)(g),++f)s.H(0,g[f].a)
for(v=b0.length,e=h,d=0,f=0;f<b0.length;b0.length===v||(0,C.I)(b0),++f){u=b0[f]
a0=u.a
n=a6
a1=u.b
n=a1
o=a0
for(;e<o;d=a2){a2=d+1
a3=g[d]
s.m(0,a3.a,a3.b);++e}s.m(0,n.a,n);++e}s.SO(s,C.c3(g,d,a6,C.a_(g).c))
n=this.w=null
for(v=b0.length,f=0;f<b0.length;b0.length===v||(0,C.I)(b0),++f){a4=b0[f].b
a5=a4
this.av8(a5)}},
biC(d){var w=d.a
if(this.a.V(0,w))throw C.y(A.b0f("Component with id '"+w+"' already exists.",null,"STATE_ERROR",null,null))},
av8(d){++this.d
d.f.l2(0,new A.bJE(this))
this.b.lV(d)},
aac(d){var w=this,v=w.a.H(0,d)
if(v!=null){++w.d
w.w=null
v.f.p()
v.r.p()
w.c.lV(d)}},
bIU(d){var w,v,u=this,t=u.a.h(0,d)
if(t==null)return B.abQ
w=t.e
v=u.y
if(v==null){v=u.x
if(v==null)v=B.cZV
else v=A.dUa(v)
v=u.y=v}return A.aqu(w,J.w(v,t.b))},
bVG(a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="VALIDATION_FAILED"
A.eJb(a0)
w=x.N
v=x.hN
u=C.H(w,v)
for(t=a0.length,s=f.a,r=0;r<a0.length;a0.length===t||(0,C.I)(a0),++r){q=a0[r]
p=J.P(q)
o=p.h(q,"id")
if(typeof o!="string")throw C.y(A.cG("Component missing an 'id'.",e,d,B.aF,e,e,e))
n=p.h(q,"component")
m=s.h(0,o)
if(typeof n=="string")u.m(0,o,new C.X(n,q))
else if(m!=null)u.m(0,o,new C.X(m.b,q))
else throw C.y(A.cG("Cannot create component "+o+" without a 'component' type.",e,d,B.aF,e,e,e))}if(a1.b)l=a1.a||a1.c
else l=!1
k=f.e
j=k!=null&&f.f===f.d
f.e=null
f.f=-1
t=!1
if(l)if(j){p=!0
if(!a1.c){i=a1.r
h=i==null
if(!u.V(0,h?a3:i))p=s.V(0,h?a3:i)}if(p)t=k.bTN(u,a2,50,f.gc1T(f),1e4)}if(t){f.e=k
f.r=a0
return k}w=C.H(w,v)
for(v=new C.bw(s,C.N(s).i("bw<1,2>")).gS(0);v.t();){g=v.d
t=g.a
s=g.b
w.m(0,t,new C.X(s.b,s.e))}w.v(0,u)
v=w.$ti.i("bs<1>")
A.ea0(C.cm(new C.bs(w,v),v.i("K.E")),new A.bJF(w,a2),a1,a3)
if(l){f.e=A.elI(w,a2)
f.r=a0}return e},
p(){var w,v=this,u=v.a,t=C.N(u).i("bs<1>")
u=C.G(new C.bs(u,t),t.i("K.E"))
t=u.length
w=0
for(;w<u.length;u.length===t||(0,C.I)(u),++w)v.aac(u[w])
v.e=null
v.b.p()
v.c.p()}}
A.b9a.prototype={
fU(d,e){var w,v,u,t,s,r,q,p=null,o=A.b9d(e),n=o.length
if(n===0)return this.a
w=this.a
for(v=x.j,u=x.G,t=0;t<o.length;o.length===n||(0,C.I)(o),++t){s=o[t]
if(w==null)return p
if(u.b(w))w=J.w(w,s)
else if(v.b(w)){r=$.a3M()
q=r.b.test(s)?C.b9(s,p):p
if(q==null||q<0||q>=J.aq(w))return p
w=J.w(w,q)}else return p}return w},
aDx(d){var w,v,u,t,s,r,q,p=d.length
if(p===0)return!0
w=this.a
for(v=x.j,u=x.G,t=0;t<d.length;d.length===p||(0,C.I)(d),++t){s=d[t]
if(u.b(w)){r=J.d6(w)
if(!r.V(w,s))return!1
w=r.h(w,s)}else if(v.b(w)){r=$.a3M()
q=r.b.test(s)?C.b9(s,null):null
if(q==null||q<0||q>=J.aq(w))return!1
w=J.w(w,q)}else return!1}return!0},
AP(d,e,f){var w=A.b9d(e)
if(w.length!==0&&f==null&&!this.aDx(w))return
if(w.length!==0)A.eme(this.a,w,e)
A.Cq(new A.b9i(this,w,f==null?null:A.au6(f)))},
cbC(d,e){var w,v,u,t,s,r,q,p,o=this,n={},m=A.dZ1(A.b9d(d))
n.a=null
w=o.b
v=w.h(0,m)
if(v!=null){u=v.a.deref()
n.a=u
t=u}else t=null
if(t==null){u=n.a=A.qY(o.fU(0,m),null,x.X)
w.m(0,m,new C.o5(new ($.GP())(u),x.oZ))
o.bHN()
w=u}else w=t
if(C.eB(e)===D.ayK||C.eB(e)===B.f5d||e.i("L<0>").b([]))return e.i("qS<0?>").a(w)
s=new C.X(m,C.eB(e))
w=o.c
r=w.h(0,s)
if(r!=null){q=r.a.deref()
if(q!=null)return e.i("qS<0?>").a(q)}p=A.zo(new A.b9j(n,e),e.i("0?"))
w.m(0,s,new C.o5(new ($.GP())(p),x.nR))
return p},
bCr(d){var w,v,u,t=A.dZ1(d),s=t==="/"?"/":t+"/",r=this.b,q=C.N(r).i("bs<1>")
r=C.G(new C.bs(r,q),q.i("K.E"))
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
return}v=this.fU(0,d)
A:{if(x.G.b(v)){u=C.ca(v,x.N,x.X)
break A}if(x.f.b(v)){u=x.X
u=C.ca(v,u,u)
break A}if(x.j.b(v)){u=C.G(v,x.X)
break A}u=v
break A}w.mc(0,u)},
bHN(){var w=this.b
w.d1(w,new A.b9g())
w=this.c
w.d1(w,new A.b9h())},
p(){var w=this.d,v=C.G(w,x.aV),u=v.length,t=0
for(;t<v.length;v.length===u||(0,C.I)(v),++t)v[t].uz(0)
w.a6(0)
this.b.a6(0)
this.c.a6(0)}}
A.mn.prototype={}
A.pk.prototype={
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
A.BV.prototype={
aE(){var w=x.N
return C.a5(["version",this.a,"updateComponents",C.a5(["surfaceId",this.b,"components",this.c],w,x.K)],w,x.z)}}
A.Lb.prototype={
aE(){var w,v=this,u=v.a,t=x.N,s=C.H(t,x.X)
s.m(0,"surfaceId",v.b)
w=v.c
if(w!=null)s.m(0,"path",w)
if(v.e||A.dTV(u,"v1.0")>=0)s.m(0,"value",v.d)
return C.a5(["version",u,"updateDataModel",s],t,x.z)}}
A.Ag.prototype={
aE(){var w=x.N
return C.a5(["version",this.a,"deleteSurface",C.a5(["surfaceId",this.b],w,w)],w,x.z)}}
A.zZ.prototype={
aE(){var w=this,v=x.N,u=C.H(v,x.X),t=w.b
if(t!=null)u.m(0,"surfaceId",t)
u.m(0,"functionCallId",w.c)
u.m(0,"callFunction",w.d)
return C.a5(["version",w.a,"callRendererFunction",u],v,x.z)}}
A.MI.prototype={
aE(){return C.a5(["version",this.a,"agentFunctionResponse",this.b.aE()],x.N,x.z)}}
A.GX.prototype={
aE(){var w,v=C.H(x.N,x.X)
v.m(0,"functionCallId",this.a)
w=this.c
if(w instanceof A.Uh)v.m(0,"error",w.aE())
else v.m(0,"value",this.b)
return v}}
A.Uh.prototype={
aE(){return C.a5(["code",this.a,"message",this.b],x.N,x.X)}}
A.a4a.prototype={
aE(){return C.a5(["messages",this.caI()],x.N,x.X)},
caI(){var w,v,u,t=C.a([],x.bV)
for(w=this.a,v=w.length,u=0;u<v;++u)t.push(w[u].aE())
return t}}
A.a42.prototype={
aE(){var w,v=this,u=C.H(x.N,x.z)
u.m(0,"name",v.a)
u.m(0,"surfaceId",v.b)
u.m(0,"sourceComponentId",v.c)
u.m(0,"timestamp",v.d.cU().c4())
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
b70(d,e,f,g,h,i,j){var w,v=this,u="VALIDATION_FAILED",t=null
if(v.a!==u)return
i=v.d
if(i==null||i.length===0)throw C.y(A.cG("Field 'error.path' is required of a 'VALIDATION_FAILED' error.",t,u,B.aF,t,t,t))
w=!0
if(v.b!=null)if(v.f==null){w=v.r
w=w.gby(w)}if(w)throw C.y(A.cG("A 'VALIDATION_FAILED' error must name the 'surfaceId' and 'path' that failed, and carry no other fields.",t,u,B.aF,t,t,t))},
aE(){var w,v=this,u=C.ca(v.r,x.N,x.z)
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
A.bAh.prototype={}
A.W9.prototype={
aE(){return C.a5(["version",this.a,"error",this.b.aE()],x.N,x.z)}}
A.aBt.prototype={
aE(){return C.a5(["version",this.a,"rendererFunctionResponse",this.b.aE()],x.N,x.z)}}
A.art.prototype={
caH(d){var w=C.H(x.N,x.X)
w.m(0,"supportedCatalogIds",this.a)
return w}}
A.b0d.prototype={
c0F(d){var w,v,u=this.a,t=u.h(0,d)
if(t!=null)return t
for(u=new C.bw(u,C.N(u).i("bw<1,2>")).gS(0),w=d.c;u.t();){v=u.d
if(A.GB(v.a.c,w))return v.b}return null},
aE(){var w,v,u,t=C.H(x.N,x.X)
for(w=this.a,w=new C.bw(w,C.N(w).i("bw<1,2>")).gS(0);w.t();){v=w.d
u=v.a
t.m(0,u.c,v.b.caH(u))}return t}}
A.aE2.prototype={
alu(d){var w=this,v=w.a,u=d.a
if(v.V(0,u))throw C.y(A.b0f("Surface '"+u+"' already exists in this group.",null,"STATE_ERROR",null,u))
v.m(0,u,d)
w.b.m(0,u,d.ax.l2(0,w.f.gaQO()))
w.c.m(0,u,d.ay.l2(0,w.r.gaQO()))
w.d.lV(d)},
a6n(d){var w=this.a3T(0,d)
if(w!=null){w.p()
this.e.lV(d)}},
a3T(d,e){var w,v=this.a.H(0,e)
if(v!=null){w=this.b.H(0,e)
if(w!=null)w.uz(0)
w=this.c.H(0,e)
if(w!=null)w.uz(0)}return v},
p(){var w,v,u,t,s,r,q=this
for(w=q.a,w=C.iO(new C.bs(w,C.N(w).i("bs<1>")),!0,x.N),v=w.length,u=q.e,t=0;t<v;++t){s=w[t]
r=q.a3T(0,s)
if(r!=null){r.p()
u.lV(s)}}q.d.p()
u.p()
q.f.p()
q.r.p()}}
A.Uk.prototype={
n(d){return"A2uiWarning("+this.a+": "+this.b+")"}}
A.tb.prototype={
gbUJ(){return new C.mb(this.c,x.mr.cp(this.$ti.i("i6<1,j2>")).i("mb<1,2>"))},
gbVi(){var w=this.as
if(w==null)return null
return new A.bJG(this,w)},
LP(d,e){var w,v=this,u=null,t="CATALOG_ERROR"
if(d!=null){w=v.c.h(0,d)
return w==null?C.aF(A.arq("Catalog not found: "+d+". "+e+" names a catalog surface '"+v.a+"' does not have. Available: "+J.MB(v.gbUJ().gbW(0),", ")+".",d,u,t,u,u,u)):w}w=v.b
return w==null?C.aF(A.arq(e+" names no catalogId and surface '"+v.a+"' has no default catalogId.",u,u,t,u,u,u)):w},
ri(d){return this.LP(d,"Item")},
U5(d,e,f,g){return this.c_6(d,e,f,g)},
c_6(d,e,f,g){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$U5=C.h(function(h,a0){if(h===1)return C.i(a0,v)
for(;;)switch(w){case 0:A.U8(f)
w=d.V(0,"event")&&x.f.b(d.h(0,"event"))?3:5
break
case 3:s=C.bT(x.f.a(d.h(0,"event")),x.N,x.z)
w=4
break
case 5:w=!d.V(0,"name")?6:7
break
case 6:w=8
return C.b(t.pA(A.CG("INVALID_ACTION",d,null,"Invalid action payload in component '"+e+"': missing event or action name.",null,t.a)),$async$U5)
case 8:w=1
break
case 7:s=d
case 4:r=A.eNr(s.V(0,"metadata")?s.h(0,"metadata"):d.h(0,"metadata"),f)
q=s.h(0,"name")
w=typeof q!="string"||q.length===0?9:10
break
case 9:w=11
return C.b(t.pA(A.CG("INVALID_ACTION",d,null,"Invalid action payload in component '"+e+"': action name must be a non-empty string.",null,t.a)),$async$U5)
case 11:w=1
break
case 10:p=s.h(0,"context")
if(x.f.b(p)){o=A.aYm(p)
if(x.P.b(o))n=o
else{m=C.H(x.N,x.z)
for(l=J.dl(p),l=l.gS(l);l.t();){k=l.gC(l)
m.m(0,J.a3(k.a),A.aYm(k.b))}n=m}}else n=D.bK
if(g==null){m=t.Q.a.h(0,e)
j=m==null?null:m.c}else j=g
m=!1
if(j!=null)if(j.length!==0){m=t.b
m=j!==(m==null?null:m.a)}i=m?j:null
m=new C.aL(Date.now(),0,!1).cU()
l=typeof s.h(0,"userMessage")=="string"?C.be(s.h(0,"userMessage")):null
t.ax.lV(new A.a42(q,t.a,e,m,n,l,i,r))
case 1:return C.j(u,v)}})
return C.k($async$U5,v)},
pA(d){return this.c_7(d)},
c_7(d){var w=0,v=C.l(x.H),u,t=this
var $async$pA=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:if(t.CW){w=1
break}C.jE(new A.bJH(t,d))
case 1:return C.j(u,v)}})
return C.k($async$pA,v)},
anf(d){return this.c_c(d)},
c_c(d){var w=0,v=C.l(x.H),u,t=this
var $async$anf=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:if(t.CW){w=1
break}C.jE(new A.bJI(t,new A.Uk(d.a,d.b,d.c)))
case 1:return C.j(u,v)}})
return C.k($async$anf,v)},
p(){var w,v,u=this
u.CW=!0
w=$.dWN()
C.h8(u)
v=w.a.get(u)
if(v!=null){v.b=!0
v.d.a6(0)}w.m(0,u,null)
u.z.p()
u.Q.p()
u.f.p()
u.ax.p()
C.jE(new A.bJJ(u))}}
A.ic.prototype={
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
if(v!==e)w=e instanceof A.ic&&e.a===v.a&&e.b==v.b&&e.c==v.c&&e.d==v.d
else w=!0
return w},
gG(d){var w=this
return C.aP(w.a,w.b,w.c,w.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){var w=this
return"ValidationResult(valid: "+w.a+", message: "+C.n(w.b)+", code: "+C.n(w.c)+", severity: "+C.n(w.d)+")"}}
A.bcX.prototype={
apv(d,e){var w,v,u,t,s,r,q,p=null,o="EXPRESSION_ERROR",n=e.length
if(n>1e4)throw C.y(A.j0("Expression template length ("+n+") exceeds maximum limit (10000)",p,o,p,p,p,p))
if(!D.b.k(e,"${"))return[e]
w=[]
v=new A.aRY(e)
while(u=v.b,u<n){if(w.length>=1000)throw C.y(A.j0("Expression parts count exceeds maximum limit (1000)",p,o,p,p,p,p))
if(D.b.e_(e,"${",u)){v.Dj(0,2)
t=this.aUE(this.aAY(v),1)
if(t!=null)w.push(t)}else if(D.b.e_(e,"\\${",u)){v.Dj(0,1)
s=v.b
v.Dj(0,2)
r=D.b.Z(e,s,v.b)
if(w.length!==0&&typeof D.c.gal(w)=="string")w[w.length-1]=C.be(D.c.gal(w))+r
else w.push(r)}else{while(q=v.b,q<n){if(D.b.e_(e,"${",q)||D.b.e_(e,"\\${",q))break
v.jL(0)}r=D.b.Z(e,u,q)
if(w.length!==0&&typeof D.c.gal(w)=="string")w[w.length-1]=C.be(D.c.gal(w))+r
else w.push(r)}}n=C.a_(w).i("R<1>")
n=C.G(new C.R(w,new A.bcY(),n),n.i("K.E"))
return n},
aAY(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.b,p=d.a,o=p.length,n=1
for(;;){w=d.b
if(!(w<o&&n>0))break
v=d.jL(0)
if(v==="{")++n
else if(v==="}")--n
else if(v==="'"||v==='"'){for(;;){if(!(d.b<o)){u=!1
break}t=d.jL(0)
if(t==="\\"){if(d.b>=o)throw C.y(A.j0("Unclosed string literal in unclosed interpolation: trailing backslash before end of input",s,r,s,s,s,s))
d.jL(0)}else if(t===v){u=!0
break}}if(!u)throw C.y(A.j0("Unclosed string literal in unclosed interpolation: missing "+v,s,r,s,s,s,s))}}if(n>0)throw C.y(A.j0("Unclosed interpolation: missing '}'",s,r,s,s,s,s))
return D.b.Z(p,q,w-1)},
aUE(d,e){var w,v,u,t=null,s=D.b.q(d),r=s.length
if(r===0)return""
w=new A.aRY(s)
v=this.aGE(w,e)
w.xs()
u=w.b
if(u<r)throw C.y(A.j0("Unexpected characters at end of expression: '"+D.b.aC(s,u)+"'",t,"EXPRESSION_ERROR",t,t,t,t))
return v},
aGE(d,e){var w,v,u,t=this,s=null,r="EXPRESSION_ERROR"
if(e>100)throw C.y(A.j0("Max recursion depth reached in parse",s,r,s,s,s,s))
d.xs()
w=d.b
v=d.a
if(w>=v.length)return""
if(D.b.e_(v,"${",w)){d.Dj(0,2)
return t.aUE(t.aAY(d),e+1)}if(d.cl()==="'"||d.cl()==='"')return t.bFT(d)
if(t.byH(d))return t.bFP(d)
if(d.aoW("true"))return!0
if(d.aoW("false"))return!1
if(d.aoW("null"))return s
u=t.bLy(d)
d.xs()
if(d.cl()==="(")return t.bFN(u,d,e)
else{if(D.b.O(u,"@"))throw C.y(A.j0("Expected '(' after function name '"+u+"'",s,r,s,s,s,s))
if(u.length===0)return""
w=x.N
return C.a5(["path",u],w,w)}},
bLy(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.b
if(d.cl()==="@"){w=d.lt(1)
if(!this.byu(w)&&w!=="_")throw C.y(A.j0("Invalid identifier starting with '@' in expression",s,r,s,s,s,s))
d.jL(0)
for(v=d.a,u=v.length;d.b<u;){t=d.cl()
if(this.byt(t)||t==="_")d.jL(0)
else break}return D.b.Z(v,q,d.b)}for(v=d.a,u=v.length;d.b<u;){t=d.cl()
if(A.dSQ(t)||t==="/"||t==="."||t==="-")d.jL(0)
else if(t==="~"){w=d.lt(1)
if(w!=="0"&&w!=="1")throw C.y(A.j0("Invalid escape sequence '~"+(D.b.gae(w)?"":w)+"' in path: expected '~0' or '~1'",s,r,s,s,s,s))
d.Dj(0,2)}else break}return D.b.Z(v,q,d.b)},
bFN(d,e,f){var w,v,u,t,s,r=null,q="EXPRESSION_ERROR"
if(d.length!==0&&!D.b.O(d,"@")&&!A.x2(d,!1))throw C.y(A.j0("Invalid function name '"+d+"'",r,q,r,r,r,r))
e.aoU(0,"(")
e.xs()
w=x.N
v=C.H(w,x.z)
u=f+1
t=e.a.length
for(;;){if(!(e.b<t&&e.cl()!==")"))break
s=this.bLx(e)
e.xs()
if(!e.aoU(0,":"))throw C.y(A.j0("Expected ':' after argument name '"+s+"' in function '"+d+"'",r,q,r,r,r,r))
if(s.length===0)throw C.y(A.j0("Expected argument name before ':' in function '"+d+"'",r,q,r,r,r,r))
e.xs()
v.m(0,s,this.aGE(e,u))
e.xs()
if(e.cl()===","){e.jL(0)
e.xs()}}if(!e.aoU(0,")"))throw C.y(A.j0("Expected ')' after function arguments for '"+d+"'",r,q,r,r,r,r))
return C.a5(["call",d,"args",v,"returnType","any"],w,x.K)},
bLx(d){var w,v=d.a,u=v.length
if(d.b>=u||!A.x2(d.cl(),!1))return""
w=d.b
d.jL(0)
for(;;){if(!(d.b<u&&A.dSQ(d.cl())))break
d.jL(0)}return D.b.Z(v,w,d.b)},
bFT(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.jL(0)
for(w=d.a.length,v="";d.b<w;){u=d.jL(0)
if(u==="\\"){if(d.b>=w)throw C.y(A.j0("Unclosed string literal: trailing backslash before end of input",s,r,s,s,s,s))
t=d.jL(0)
if(t==="n")v+="\n"
else if(t==="t")v+="\t"
else v=t==="r"?v+"\r":v+t}else if(u===q)return v.charCodeAt(0)==0?v:v
else v+=u}throw C.y(A.j0("Unclosed string literal: missing "+q,s,r,s,s,s,s))},
byH(d){var w=d.cl(),v=w==="-"||w==="+"?1:0
if(this.a19(d.lt(v)))return!0
return d.lt(v)==="."&&this.a19(d.lt(v+1))},
bFP(d){var w,v,u,t=null,s="EXPRESSION_ERROR",r=d.b
if(d.cl()==="-"||d.cl()==="+")d.jL(0)
for(;;){if(!(this.a19(d.cl())||d.cl()==="."))break
d.jL(0)}this.bNr(d)
w=D.b.Z(d.a,r,d.b)
v=$.ehW()
if(!v.b.test(w))throw C.y(A.j0("Invalid number literal: '"+w+"'",t,s,t,t,t,t))
u=A.eNL(w)
if(!isFinite(u))throw C.y(A.j0("Number literal is out of range: '"+w+"'",t,s,t,t,t,t))
return u},
bNr(d){if(d.cl()!=="e"&&d.cl()!=="E")return
d.jL(0)
if(d.cl()==="+"||d.cl()==="-")d.jL(0)
while(this.a19(d.cl()))d.jL(0)},
byu(d){var w,v
if(d.length===0)return!1
w=d.charCodeAt(0)
if(!(w>=65&&w<=90))v=w>=97&&w<=122
else v=!0
return v},
byt(d){var w,v
if(d.length===0)return!1
w=d.charCodeAt(0)
v=!0
if(!(w>=48&&w<=57))if(!(w>=65&&w<=90))v=w>=97&&w<=122
return v},
a19(d){var w
if(d.length===0)return!1
w=d.charCodeAt(0)
return w>=48&&w<=57}}
A.aRY.prototype={
lt(d){var w,v=this.b+d,u=this.a,t=u.length
if(v>=t)return""
w=v+2
return C.f4(new C.t1(D.b.Z(u,v,w<=t?w:t)).gN(0))},
cl(){return this.lt(0)},
Dj(d,e){var w,v,u,t,s,r,q=this
if(e==null)w=q.cl().length===0?1:q.cl().length
else w=e
v=q.b
u=q.a
t=u.length
s=Math.min(v,t)
r=Math.min(v+w,t)
q.b=r
return D.b.Z(u,s,r)},
jL(d){return this.Dj(0,null)},
aoU(d,e){if(this.cl()===e){this.jL(0)
return!0}return!1},
aoW(d){var w,v,u=this
if(D.b.e_(u.a,d,u.b)){w=d.length
v=u.lt(w)
if(v.length===0||!A.dSQ(v)){u.Dj(0,w)
return!0}}return!1},
xs(){var w,v=this,u=v.a.length
for(;;){if(v.b<u){w=v.cl().charCodeAt(0)
w=w===32||w===9||w===10||w===13}else w=!1
if(!w)break
v.jL(0)}}}
A.l3.prototype={
aaZ(d){var w=this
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
A.hU.prototype={
jX(d,e){var w=this,v=w.d,u=v==null?e:v,t=w.e,s=t==null?d:t
if(u==v&&s==t)return w
return new A.hU(w.a,w.b,w.c,u,s)},
ro(d){return this.jX(null,d)},
n(d){var w=this,v=w.c,u=v!=null?" (cause: "+C.n(v)+")":""
return C.ax(w).n(0)+" ["+w.b+"]: "+w.a+u},
$ibu:1}
A.lY.prototype={
pZ(d,e,f,g){var w,v,u,t,s,r=this,q=r.d
if(q==null)q=g
w=r.e
if(w==null)w=e
v=f==null?r.f:f
u=d==null?r.r:d
t=C.a_(u).i("aa<1,l3>")
s=C.G(new C.aa(u,new A.b0g(q),t),t.i("at.E"))
return new A.lY(v,C.fI(s,x.v),r.a,r.b,r.c,q,w)},
jX(d,e){return this.pZ(null,d,null,e)},
ro(d){return this.pZ(null,null,null,d)},
ari(d,e,f){return this.pZ(d,null,e,f)},
n(d){var w,v=this,u=v.f,t=u!=null&&u.length!==0?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.ax(v).n(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.Uf.prototype={
jX(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.Uf(v.f,v.a,v.b,v.c,u,w)},
ro(d){return this.jX(null,d)},
n(d){var w,v=this,u=v.f,t=u.length!==0?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.ax(v).n(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.mm.prototype={
jX(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.mm(v.f,v.r,v.a,v.b,v.c,u,w)},
ro(d){return this.jX(null,d)}}
A.Uj.prototype={
jX(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.Uj(v.a,v.b,v.c,u,w)},
ro(d){return this.jX(null,d)}}
A.a3Z.prototype={
jX(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.a3Z(v.f,v.a,v.b,v.c,u,w)},
ro(d){return this.jX(null,d)}}
A.zH.prototype={
jX(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.zH(v.f,v.a,v.b,v.c,u,w)},
ro(d){return this.jX(null,d)}}
A.GW.prototype={
jX(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return A.arq(v.a,v.f,v.c,v.b,w,v.Q,u)},
ro(d){return this.jX(null,d)}}
A.uJ.prototype={
R(){return"RpcErrorCode."+this.b}}
A.p6.prototype={
jX(d,e){var w,v=this,u=v.e
if(u==null)u=d
w=v.d
if(w==null)w=e
return A.p7(v.a,v.f,v.c,v.b,v.r,u,w)},
ro(d){return this.jX(null,d)},
n(d){var w,v=this,u=v.e,t=u!=null?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.ax(v).n(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.Ui.prototype={
pZ(d,e,f,g){var w,v,u,t,s=this,r=s.d
if(r==null)r=g
w=s.e
if(w==null)w=e
v=f==null?s.f:f
u=d==null?s.r:d
t=C.a_(u).i("aa<1,l3>")
u=C.G(new C.aa(u,new A.b09(r),t),t.i("at.E"))
return A.CF(s.a,s.c,s.b,s.as,u,w,v,r)},
jX(d,e){return this.pZ(null,d,null,e)},
ro(d){return this.pZ(null,null,null,d)},
ari(d,e,f){return this.pZ(d,null,e,f)}}
A.a41.prototype={
pZ(d,e,f,g){var w,v,u,t,s=this,r=s.d
if(r==null)r=g
w=s.e
if(w==null)w=e
v=f==null?s.f:f
u=d==null?s.r:d
t=C.a_(u).i("aa<1,l3>")
u=C.G(new C.aa(u,new A.b0c(r),t),t.i("at.E"))
return A.ars(s.a,s.c,s.b,s.as,u,w,v,r)},
jX(d,e){return this.pZ(null,d,null,e)},
ro(d){return this.pZ(null,null,null,d)},
ari(d,e,f){return this.pZ(d,null,e,f)}}
A.rb.prototype={
uz(d){var w=this
if(w.b==null)return
w.b=null
D.c.H(w.a.a,w)},
$ibHX:1}
A.lz.prototype={
lV(d){var w,v,u,t,s,r,q,p,o=this.a
if(o.length===0)return
o=C.G(o,this.$ti.i("rb<1>"))
s=o.length
r=0
for(;r<o.length;o.length===s||(0,C.I)(o),++r){w=o[r]
try{v=w.b
if(v!=null)v.$1(d)}catch(q){u=C.a2(q)
t=C.am(q)
p=$.ehL()
p.cm(D.OB,"Error in EventNotifier listener",u,t)}}},
l2(d,e){var w,v=this
if(v.b)return new A.rb(v,null,v.$ti.i("rb<1>"))
w=new A.rb(v,e,v.$ti.i("rb<1>"))
v.a.push(w)
return w},
p(){var w,v,u
this.b=!0
for(w=this.a,v=w.length,u=0;u<v;++u)w[u].b=null
D.c.a6(w)}}
A.k_.prototype={
R(){return"A2uiProtocolVersion."+this.b},
gXq(){var w=this.c
return D.b.O(w,"v")?D.b.aC(w,1):w},
ab(d,e){var w=this.d,v=e.d
if(w!==v)return w-v
w=this.e
v=e.e
if(w!==v)return w-v
return this.f-e.f},
$ifa:1}
A.uF.prototype={}
A.wq.prototype={}
A.w1.prototype={}
A.DK.prototype={
gbW(d){var w,v,u=C.au(x.N)
for(w=this.a,w=w.gbV(w),w=w.gS(w);w.t();){v=w.gC(w)
if(v.b instanceof A.wq)u.E(0,v.a)}return u}}
A.b7m.prototype={
aRi(d){var w=this.a.h(0,d)
return w==null?B.z6:w}}
A.aAM.prototype={
kZ(d){var w=C.a([],x.d)
new A.byi(this,new C.wJ(x.bX),w).$1(d)
return w},
Lz(d){var w,v,u,t,s,r,q,p,o=x.N,n=x.X,m=C.H(o,n)
for(w=d.length,v=x.f,u=0;u<d.length;d.length===w||(0,C.I)(d),++u){t=J.w(d[u],"properties")
if(!v.b(t))continue
for(s=J.dl(t),s=s.gS(s);s.t();){r=s.gC(s)
q=r.a
q.toString
C.be(q)
p=m.V(0,q)
r=r.b
m.m(0,q,p?C.a5(["allOf",[m.h(0,q),r]],o,n):r)}}return m},
a88(d,e){var w,v,u,t,s,r=[]
for(w=e.length,v=x.f,u=0;u<e.length;e.length===w||(0,C.I)(e),++u){t=e[u]
s=J.P(t)
if(v.b(s.h(t,"items")))r.push(s.h(t,"items"))}switch(r.length){case 0:r=null
break
case 1:r=D.c.gd_(r)
break
default:r=C.a5(["allOf",r],x.N,x.X)
break}return r},
c3j(d){var w,v,u=this,t="/$defs/CheckRule"
if(A.q6(d,t))return!0
if(A.q6(d,"/$defs/Checkable")&&!u.Lz(d).V(0,"@checks")&&!u.Lz(d).V(0,"checks"))return!0
w=u.a88(0,d)
if(w==null)return!1
v=u.kZ(w)
return A.q6(v,t)||D.c.aP(v,A.eP0())},
aa3(d){var w,v,u="/$defs/ComponentId",t="/$defs/Child"
if(A.q6(d,"/$defs/ChildList"))return B.a4O
w=D.c.aP(d,A.eP1())
if(w){v=this.kZ(this.a88(0,d))
return new A.w1(!A.q6(v,u)&&!A.q6(v,t))}if(A.q6(d,u)||A.q6(d,t))return B.X3
return null},
c0q(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=x.N,j=x.lH,i=C.H(k,j)
for(w=l.Lz(l.kZ(l.a)),w=new C.bw(w,C.N(w).i("bw<1,2>")).gS(0);w.t();){v=w.d
u=v.a
if(u==="id"||u==="component")continue
t=l.kZ(v.b)
s=l.aa3(t)
if(s!=null){i.m(0,u,s)
continue}r=l.kZ(l.a88(0,t))
q=l.aa3(r)
p=C.H(k,j)
for(o=l.Lz(r),o=new C.px(o,o.r,o.e,C.N(o).i("px<1,2>"));o.t();){n=o.d
m=l.aa3(l.kZ(n.b))
if(m!=null)p.m(0,n.a,m)}if(p.a!==0)i.m(0,u,new A.DK(C.kd(p,k,j),q instanceof A.wq))
else if(q!=null)i.m(0,u,new A.w1(q instanceof A.w1&&q.a))}l.baF(i)
return C.kd(i,k,j)},
baF(d){var w,v,u,t,s,r,q,p,o,n=this,m="child",l=null,k="type",j="children"
for(w=n.kZ(n.a),v=w.length,u=x.f,t=0;t<w.length;w.length===v||(0,C.I)(w),++t){s=J.w(w[t],"properties")
if(!u.b(s))continue
r=J.P(s)
q=n.akc(r.h(s,m))
if(!d.V(0,m))p=J.A(q==null?l:q.h(0,k),"string")
else p=!1
if(p)d.m(0,m,B.X3)
o=n.akc(r.h(s,j))
r=!1
if(!d.V(0,j)){p=o==null
if(J.A(p?l:o.h(0,k),"array")){r=n.akc(p?l:o.h(0,"items"))
r=J.A(r==null?l:r.h(0,k),"string")}}if(r)d.m(0,j,B.a4O)}},
akc(d){var w,v,u,t=new C.wJ(x.bX),s=x.N,r=x.f,q=d
for(;;){if(!(r.b(q)&&t.E(0,q)))break
w=J.P(q)
v=w.h(q,"$ref")
if(typeof v!="string")return w.mv(q,s,x.X)
u=this.kZ(C.a5(["$ref",v],s,s))
if(u.length<2)return w.mv(q,s,x.X)
q=u[1]}return null}}
A.fK.prototype={
u(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.fK&&e.a===this.a&&e.b===this.b
else w=!0
return w},
gG(d){return C.aP(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"CodePointRange("+this.a+", "+this.b+")"}}
A.Uq.prototype={
R(){return"AnchorKind."+this.b}}
A.j6.prototype={}
A.xx.prototype={}
A.qh.prototype={}
A.ue.prototype={}
A.w5.prototype={}
A.qd.prototype={}
A.xq.prototype={}
A.vo.prototype={}
A.uG.prototype={}
A.PQ.prototype={
R(){return"RegexRejection."+this.b}}
A.Yz.prototype={}
A.ab0.prototype={
n(d){return"RegexSyntaxError at "+this.b+": "+this.a},
$ibu:1}
A.cpH.prototype={
lt(d){var w=this.b+d,v=this.a,u=v.length
return w<u?v[w]:null},
cl(){return this.lt(0)},
hp(d){var w=this.b,v=this.a
if(w>=v.length)throw C.y(A.hy("Unexpected end of pattern",w))
this.b=w+1
return v[w]},
a2a(){var w=this,v=C.a([w.aGB()],x.n6)
while(w.cl()==="|"){w.hp(0)
v.push(w.aGB())}return v.length===1?D.c.gN(v):new A.vo(C.fI(v,x.iW))},
aGB(){var w,v,u=this,t=C.a([],x.n6)
for(w=u.a;u.b<w.length;){v=u.cl()
if(v==="|"||v===")")break
t.push(u.bFQ())}w=t.length
if(w===0)return B.aN2
if(w===1)return D.c.gN(t)
return new A.xq(C.fI(t,x.iW))},
bFQ(){var w,v,u,t,s,r,q=this,p=q.bFK(),o=q.cl()
if(o==="*"||o==="+"||o==="?"||o==="{"){if(p instanceof A.qd||p instanceof A.w5)throw C.y(A.hy("Zero-width assertion cannot be quantified",q.b))
w=q.bFR()
v=w.b
u=null
t=w.a
u=t
s=v
if(q.cl()==="?")q.hp(0)
r=q.cl()
if(r==="*"||r==="+"||r==="?"||r==="{")throw C.y(A.hy("Possessive or chained quantifiers are not supported",q.b))
return new A.uG(p,s,u)}return p},
bFR(){var w,v,u,t,s=this,r=s.hp(0)
if(r==="*")return new C.SS(null,0)
if(r==="+")return new C.SS(null,1)
if(r==="?")return new C.SS(1,0)
w=s.b-1
v=s.aHt()
if(v==null)throw C.y(A.hy("Malformed quantifier: expected digits after '{'",w))
if(s.cl()===","){s.hp(0)
if(s.cl()==="}")u=null
else{t=s.aHt()
if(t==null)throw C.y(A.hy("Malformed quantifier: expected digits or '}' after ','",w))
u=t}}else u=v
if(s.cl()!=="}")throw C.y(A.hy("Unclosed or malformed '{m,n}' quantifier",w))
s.hp(0)
if(v>65535)throw C.y(A.hy("Quantifier lower bound "+C.n(v)+" exceeds 65535",w))
if(u!=null){if(u>65535)throw C.y(A.hy("Quantifier upper bound "+C.n(u)+" exceeds 65535",w))
if(u<v)throw C.y(A.hy("Quantifier range {"+C.n(v)+","+C.n(u)+"} is out of order",w))}return new C.SS(u,v)},
aHt(){var w,v,u=this,t=u.b,s=u.a,r=0
for(;;){if(u.b<s.length){w=u.cl()
w.toString
v=w.charCodeAt(0)
w=v>=48&&v<=57}else w=!1
if(!w)break
r=r*10+(u.hp(0).charCodeAt(0)-48)
if(r>2147483647)throw C.y(A.hy("Quantifier bound overflow",t))}return u.b===t?null:r},
bFK(){var w,v=this,u=v.cl()
if(u==null)throw C.y(A.hy("Unexpected end of pattern",v.b))
switch(u){case"^":v.hp(0)
return B.aME
case"$":v.hp(0)
return B.aMF
case".":v.hp(0)
return new A.qh(C.fI($.eh0(),x.T))
case"(":return v.bFO()
case"[":return v.bFM()
case"\\":return v.bFL()
case"*":case"+":case"?":case"{":throw C.y(A.hy("Unexpected quantifier '"+u+"' without preceding atom",v.b))
case"}":throw C.y(A.hy("Unescaped '}' outside quantifier; escape as '\\}'",v.b))
case"]":throw C.y(A.hy("Unescaped ']' outside character class; escape as '\\]'",v.b))
case")":throw C.y(A.hy("Unmatched ')'",v.b))
default:v.hp(0)
w=new C.t1(u).gN(0)
return new A.qh(C.fI(C.a([new A.fK(w,w)],x.I),x.T))}},
bFO(){var w,v,u=this,t="Unclosed group '('",s=u.b
u.hp(0)
if(u.cl()==="?"){u.hp(0)
w=u.cl()
if(w===":"){u.hp(0)
v=u.a2a()
if(u.cl()!==")")throw C.y(A.hy(t,s))
u.hp(0)
return new A.ue(v)}if(w==="="||w==="!"){u.hp(0)
v=u.a2a()
if(u.cl()!==")")throw C.y(A.hy("Unclosed lookahead '('",s))
u.hp(0)
return new A.w5(v)}throw C.y(A.hy("Unsupported group construct '(?"+(w==null?"":w)+"'",s))}v=u.a2a()
if(u.cl()!==")")throw C.y(A.hy(t,s))
u.hp(0)
return new A.ue(v)},
bFL(){var w,v,u,t=this,s=t.b
t.hp(0)
if(t.b>=t.a.length)throw C.y(A.hy("Trailing '\\' at end of pattern",s))
w=t.hp(0)
if(w==="b")return B.aMG
if(w==="B")return B.aMH
v=$.dWm().h(0,w)
if(v!=null)return new A.qh(C.fI(v,x.T))
u=t.aGJ(w,s)
if(u!=null)return new A.qh(C.fI(C.a([new A.fK(u,u)],x.I),x.T))
throw C.y(A.hy("Unsupported escape sequence '\\"+w+"'",s))},
aGJ(d,e){var w,v,u,t,s=this,r="Unicode escape out of scalar range: 0x",q=B.d12.h(0,d)
if(q!=null)return q
if(d==="0"){if(s.cl()!=null){w=s.cl()
w.toString
w=A.eEl(w)}else w=!1
if(w)throw C.y(A.hy("Octal escape sequences are not supported",e))
return 0}if(B.dM6.k(0,d))return new C.t1(d).gN(0)
if(d==="x")return s.aHu(2,e,"\\xHH")
if(d==="u"){if(s.cl()==="{"){s.hp(0)
w=s.a
v=0
u=0
for(;;){if(!(s.b<w.length&&s.cl()!=="}"))break
t=s.hp(0)
if(!A.e8_(t))throw C.y(A.hy("Invalid hex digit in '\\u{...}' escape",e));++v
u=(u<<4|C.eW(t,null,16))>>>0
if(u>1114111)throw C.y(A.hy(r+D.m.mP(u,16),e))}if(s.cl()!=="}"||v===0)throw C.y(A.hy("Malformed '\\u{...}' Unicode escape",e))
s.hp(0)
if(u>=55296&&u<=57343)throw C.y(A.hy(r+D.m.mP(u,16),e))
return u}u=s.aHu(4,e,"\\uHHHH")
if(u>=55296&&u<=57343)throw C.y(A.hy("Lone surrogate code point in \\uHHHH escape is not supported",e))
return u}return null},
aHu(d,e,f){var w,v,u
for(w="",v=0;v<d;++v){u=this.cl()
if(u==null||!A.e8_(u))throw C.y(A.hy("Malformed '"+f+"' escape",e))
w+=this.hp(0)}return C.eW(w,null,16)},
bFM(){var w,v,u,t,s,r,q,p,o,n=this,m="Unclosed character class '['",l=n.b
n.hp(0)
w=n.cl()==="^"
if(w)n.hp(0)
if(n.cl()==="]")throw C.y(A.hy("Empty character class is not allowed",l))
v=C.a([],x.I)
u=n.a
for(;;){if(!(n.b<u.length&&n.cl()!=="]"))break
if(n.cl()==="[")t=n.lt(1)===":"||n.lt(1)==="."||n.lt(1)==="="
else t=!1
if(t)throw C.y(A.hy("POSIX character classes are not supported",n.b))
s=n.aGA()
if(n.cl()==="-"&&n.lt(1)!=="]"){r=n.b
n.hp(0)
if(n.cl()==="-")throw C.y(A.hy("Character class subtraction is not supported",r))
if(n.b>=u.length)throw C.y(A.hy(m,l))
q=n.aGA()
t=s.a
if(t[1]||q.a[1])throw C.y(A.hy("Character class range endpoint cannot be a multi-character shorthand",r))
t=t[0]
t.toString
p=q.a[0]
p.toString
if(t>p)throw C.y(A.hy("Character class range out of order ("+t+" > "+p+")",r))
v.push(new A.fK(t,p))}else{t=s.a
if(t[1]){t=t[3]
t.toString
D.c.v(v,t)}else{t=t[0]
t.toString
v.push(new A.fK(t,t))}}}if(n.cl()!=="]")throw C.y(A.hy(m,l))
n.hp(0)
o=w?A.dx9(v):A.a30(v)
return new A.qh(C.fI(o,x.T))},
aGA(){var w,v,u,t=this,s=t.b,r=t.hp(0)
if(r==="[")throw C.y(A.hy("Unescaped '[' inside character class is not supported",s))
if(r==="&"&&t.cl()==="&")throw C.y(A.hy("Character class intersection is not supported",s))
if(r==="\\"){if(t.b>=t.a.length)throw C.y(A.hy("Trailing '\\' inside character class",s))
w=t.hp(0)
if(w==="b")return new C.LN([8,!1,s,null])
if(w==="-")return new C.LN([45,!1,s,null])
v=$.dWm().h(0,w)
if(v!=null)return new C.LN([null,!0,s,v])
u=t.aGJ(w,s)
if(u!=null)return new C.LN([u,!1,s,null])
throw C.y(A.hy("Unsupported escape '\\"+w+"' inside character class",s))}return new C.LN([new C.t1(r).gN(0),!1,s,null])}}
A.cAt.prototype={}
A.aFd.prototype={
gx6(d){return B.td},
gar0(){return B.dLj},
apo(d){var w,v,u,t,s,r,q=this,p=null,o=q.asj(d)
A:{if(d instanceof A.pk){w=C.a([new A.VG(d.b,d.c,d.d,d.e,p,p,p,o)],x.L)
break A}if(d instanceof A.BV){w=C.a([],x.d)
for(v=d.c,u=v.length,t=x.N,s=x.X,r=0;r<v.length;v.length===u||(0,C.I)(v),++r)w.push(J.cZ(v[r],t,s))
w=C.a([new A.a_I(d.b,w,o)],x.L)
break A}if(d instanceof A.Lb){w=C.a([new A.a_J(d.b,d.c,d.d,o)],x.L)
break A}if(d instanceof A.Ag){w=C.a([new A.VR(d.b,o)],x.L)
break A}if(d instanceof A.zZ)q.aa8("callRendererFunction")
if(d instanceof A.MI)q.aa8("agentFunctionResponse")
w=q.aa8(C.rj(C.ax(d).a,p))}return w}}
A.aFe.prototype={
gx6(d){return B.bT},
apo(d){var w,v,u,t,s,r,q=this.asj(d)
A:{if(d instanceof A.pk){w=C.a([new A.VG(d.b,d.c,null,d.e,d.f,d.r,d.w,q)],x.L)
break A}if(d instanceof A.BV){w=C.a([],x.d)
for(v=d.c,u=v.length,t=x.N,s=x.X,r=0;r<v.length;v.length===u||(0,C.I)(v),++r)w.push(J.cZ(v[r],t,s))
w=C.a([new A.a_I(d.b,w,q)],x.L)
break A}if(d instanceof A.Lb){w=C.a([new A.a_J(d.b,d.c,d.d,q)],x.L)
break A}if(d instanceof A.Ag){w=C.a([new A.VR(d.b,q)],x.L)
break A}if(d instanceof A.zZ){w=C.a([new A.V0(d.b,d.c,d.d,q)],x.L)
break A}if(d instanceof A.MI){w=C.a([new A.a49(d.b,q)],x.L)
break A}w=this.aa8(C.rj(C.ax(d).a,null))}return w}}
A.Rz.prototype={
gar0(){return C.dU([this.gx6(this)],x.e)},
aOU(d){var w=null
if(this.gar0().k(0,d))return
throw C.y(A.cG("Invalid "+this.gx6(this).c+" message: it declares version '"+d.c+"', which this adapter does not serve.",w,"VALIDATION_FAILED",B.aF,w,w,w))},
asj(d){var w=A.a40(d.a)
this.aOU(w)
return w},
aa8(d){var w=null
return C.aF(A.cG("Invalid "+this.gx6(this).c+" message: '"+d+"' is not defined in this version.",w,"VALIDATION_FAILED",B.aF,w,w,w))}}
A.bT4.prototype={
aNH(d){var w=null,v=this.a,u=v.h(0,d)
return u==null?C.aF(A.cG("Unsupported protocol version '"+d.c+"'. Supported versions: "+v.gbW(0).dL(0,new A.bT5(),x.N).a3(0,", ")+".",w,"VALIDATION_FAILED",B.aF,w,w,w)):u}}
A.xK.prototype={}
A.VG.prototype={}
A.a_I.prototype={}
A.a_J.prototype={}
A.VR.prototype={}
A.V0.prototype={}
A.a49.prototype={}
A.ayl.prototype={
gtF(){var w=this,v=w.b
return v===$?w.b=new I.lK(w.c,w.$ti.i("lK<i6<1,j2>>")):v},
gaas(){var w,v=this,u=v.Q
if(u===$){w=v.gtF()
v.Q!==$&&C.bb()
u=v.Q=new A.bAU(w,D.l2,v.as,C.H(x.N,x.eu),D.eP)}return u},
Wz(d,e){var w=this,v=w.r,u=(v==null?w.f:v).d
return w.x.bo(0,new C.aH(d.a,e,u),new A.boO(w,d,e,u))},
cbv(d){return this.Wz(d,B.td)},
bVA(d){var w,v,u,t
for(w=this.gtF(),v=w.$ti,u=new C.b0(w,w.gD(0),v.i("b0<aU.E>")),v=v.i("aU.E");u.t();){t=u.d
if(t==null)t=v.a(t)
if(t.a===d)return t}throw C.y(A.kF("Catalog '"+d+"' is not supported by this processor. Supported: "+w.dL(w,new A.boL(this),x.N).a3(0,", ")+".",d,null,"CATALOG_ERROR",null,null))},
aUX(d,e){this.aNq(e,new A.boN(this,d,!1))},
aUW(d){return this.aUX(d,null)},
c8a(d,e,f){return this.aNq(f,new A.boM(this,d,!1))},
c89(d){return this.c8a(d,!1,null)},
bSW(d,e){var w,v
if(d==null)return e.$0()
w=this.r
this.r=d
try{v=e.$0()
return v}finally{this.r=w}},
aNq(d,e){return this.bSW(d,e,x.z)},
bQO(d){var w,v,u
try{v=A.e0t(d)
return v}catch(u){v=C.a2(u)
if(v instanceof A.hU){w=v
this.Pk(w,d)
throw u}else throw u}},
bKY(d,e){var w,v,u,t
try{u=this.aji(d)
return u}catch(t){u=C.a2(t)
if(u instanceof A.hU){w=u
v=A.e0r(w,d,e)
this.Pk(v,d)
throw C.y(v)}else throw t}},
bcV(d,e){var w,v,u,t,s
try{u=this.aw1(d,!1)
return u}catch(t){u=C.a2(t)
if(u instanceof A.hU){w=u
u=d.a
s=A.boA(u,"surfaceId")
v=w.jX(A.boA(u,"functionCallId"),s)
this.Pk(v,u)
throw C.y(v)}else throw t}},
boU(){var w,v=this.d.c
if(v!=null)return v
w=this.gtF()
return!w.gae(w)&&w.cH(w,new A.boB(this))?"1.0":"v0.9"},
Pk(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.eqd(e,k.boU()),h=x.f.b(e)&&J.eH(e,"callRendererFunction"),g=d.d
g=g!=null&&g.length!==0?g:j
if(g==null)t=j
else t=g
if(t==null)t=A.e0p(e,"surfaceId")
g=d.e
g=g!=null&&g.length!==0?g:j
if(g==null)s=j
else s=g
if(s==null)s=A.e0p(e,"functionCallId")
r=A.eqa(d,i,h)
q=A.eqc(d,r)
p=h&&s!=null
if(p)g=j
else g=t==null?"":t
o=p?s:j
w=new A.W9(A.CG(r,j,o,d.a,q,g),i)
n=w.b.b
m=n!=null&&n.length!==0?k.a.a.h(0,n):j
if(m!=null)m.pA(w.b)
else k.a.r.lV(w.b)
v=k.as
if(!k.ax&&v!=null)try{u=v.$1(w)
if(x._.b(u))u.bZ(new A.boz())}catch(l){}return w},
aji(d){var w,v,u,t=null,s=d instanceof A.mn,r=s?d:t
if(s)return new C.ajV(r.aE(),this.e.aNH(A.a40(r.a)).apo(r))
if(x.f.b(d)){s=J.zF(J.iE(d),new A.boH())
w=d}else{w=t
s=!1}if(s){s=x.N
v=this.bSX(J.cZ(w,s,x.X))
u=this.e.aNH(A.a40(v.h(0,"version")))
u.aOU(A.a40(v.h(0,"version")))
return new C.ajV(v,u.apo(A.dXq(C.bT(v,s,x.z))))}throw C.y(A.cG("Invalid JSON: Each message must be a JSON object with string keys; got "+J.b8(d).n(0)+".",t,"VALIDATION_FAILED",B.aF,t,t,t))},
bSX(d){var w,v,u,t,s,r="createSurface",q=this.r
if(q==null)q=this.f
if(!q.d)return d
w=d.h(0,r)
if(x.f.b(w)){q=J.d6(w)
q=!q.V(w,"theme")||!J.zF(q.gbW(w),new A.boK())}else q=!0
if(q)return d
v=d.h(0,"version")
u=typeof v=="string"?A.dNj(v):null
if(u==null||u.ab(0,B.bT)<0)return d
q=x.N
t=x.X
s=C.ca(d,q,t)
t=C.bT(w,q,t)
t.H(0,"theme")
s.m(0,r,t)
return s},
aw1(d,e){var w,v
A.ea1(d.a)
w=C.a([],x.o0)
for(v=J.aj(d.b);v.t();)w.push(this.bHy(v.gC(v),!1))
return w},
bHy(d,e){var w,v,u,t,s,r=this,q=null
A:{if(d instanceof A.VG){r.ble(d)
break A}if(d instanceof A.a_I){w=r.aKV(d.b)
r.aw2(w,r.ay5(w,d.c,d.a))
break A}if(d instanceof A.a_J){v=d.b
w=r.aKV(v)
u=d.c
if(u!=null&&u.length!==0&&!D.b.O(u,"/")){t="Invalid path syntax: '"+u+"'"
throw C.y(A.cG(t,q,"VALIDATION_FAILED",C.a([A.MD("invalid_value",t,"/path",v)],x.w),q,"/path",v))}v=u==null?"/":u
w.z.AP(0,v,d.d)
break A}if(d instanceof A.VR){v=d.b
r.a.a6n(v)
r.gaas().bVq(v)
break A}if(d instanceof A.V0){if(r.cx){r.ayh(d,!1)
return q}r.ayh(d,!1)
v=d.b
s=v!=null?r.a.a.h(0,v):q
return r.gaas().Ux(new A.zZ(v,d.c,d.d,d.a.c),new A.bcL(!1),s)}if(d instanceof A.a49)r.gaas().c0M(new A.MI(d.b,d.a.c))}return q},
bVH(d,e){var w,v,u,t,s,r,q=d.b
A:{if(typeof q=="string"){w=!e
v=q}else{v=null
w=!1}if(w){w=this.a.a.h(0,v)
break A}w=null
break A}for(u=this.aji(d).b,t=u.length,s=0;s<u.length;u.length===t||(0,C.I)(u),++s){r=u[s]
if(r instanceof A.V0)this.ayd(r,!1,w)}},
ayh(d,e){var w,v=null,u=d.b
if(typeof u=="string"){w=this.a.a.h(0,u)
if(w==null)w=C.aF(A.cG("Function call '"+d.c+"' names surface '"+u+"', which does not exist.",v,"VALIDATION_FAILED",B.aF,v,v,v))}else w=v
this.ayd(d,!1,w)},
ayd(d,e,f){var w,v=null,u="VALIDATION_FAILED",t="Function call '"+d.c+"'",s=A.Wv(d.d),r=s.a,q=s.d
if(q==null)q=C.aF(A.cG(t+" names no catalogId, which a callRendererFunction requires.",v,u,B.aF,v,v,v))
if(new A.bos(this,d).$2(q,t).y.h(0,r)==null)C.aF(A.cG(t+" names '"+r+"', which catalog '"+q+"' does not declare.",v,u,B.aF,v,v,v))
w=A.cG(t+" names '"+r+"', which only the renderer may call (allowedCallers is rendererOnly).",v,u,B.aF,v,v,v)
throw C.y(w)},
ble(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.bOw(a6),a5=a4!=null
if(a5)a2.bim(a4,a6)
o=a2.a
n=a6.b
if(o.a.h(0,n)!=null)throw C.y(A.CF("Surface "+n+" already exists.",a3,"INTEGRITY_ERROR",D.r,B.aF,a3,a3,a3))
if(a5&&a6.a.ab(0,B.bT)<0)a2.cbv(a4).cbt(a6.d)
w=C.en()
m=a2.$ti
l=m.i("q<i6<1,j2>>")
k=C.a([],l)
for(j=a2.gtF(),i=j.$ti,j=new C.b0(j,j.gD(0),i.i("b0<aU.E>")),h=a6.a,g=h.c,i=i.i("aU.E");j.t();){f=j.d
if(f==null)f=i.a(f)
e=f.f
if(A.GB(e.c,g))k.push(f)}j=a2.r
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
m=new A.tb(n,a4,A.eun(n,g,l,m.c),new A.lz(f,x.oO),g,j,A.dZ0(),new A.aE1(C.H(a5,x.fQ),new A.lz(C.a([],x.mD),x.iT),new A.lz(C.a([],x.eE),x.cj),a4),a3,256,new A.lz(e,x.aK),new A.lz(d,x.bo),new A.lz(a0,x.du),m.i("tb<1>"))
A.U8(i)
m.e=A.qY(A.aZI(i),a3,x.b)
w.sfi(m)
v=null
u=a6.f
if(u!=null&&J.aq(u)!==0)try{v=a2.ay5(w.br(),u,h)}catch(a1){w.br().p()
throw a1}o.alu(w.br())
try{t=a6.r
s=null
if(x.f.b(t)){s=t
for(m=J.dl(s),m=m.gS(m),l=x.X,k=x.eO;m.t();){r=m.gC(m)
if(r.a.length===0){j=w
i=j.b
if(i==null?j==null:i===j)C.aF(C.xP(j.a))
j=k.a(i.z.fU(0,"/"))
j=j==null?a3:J.cZ(j,a5,l)
q=C.bT(j==null?D.Qr:j,a5,l)
if(r.b==null)J.l2(q,"")
else J.bm(q,"",r.b)
j=w
i=j.b
if(i==null?j==null:i===j)C.aF(C.xP(j.a))
i.z.AP(0,"/",q)}else{j=r.a
j=C.a7(j,"~","~0")
p=C.a7(j,"/","~1")
j=w
i=j.b
if(i==null?j==null:i===j)C.aF(C.xP(j.a))
i.z.AP(0,"/"+C.n(p),r.b)}}}if(v!=null)a2.aw2(w.br(),v)}catch(a1){o.a6n(n)
throw a1}},
bOw(d){var w=null,v=d.c
if(typeof v=="string")return this.bVA(v)
if(d.a.ab(0,B.bT)<0)throw C.y(A.cG("Message 'createSurface' for surface '"+d.b+"' names no catalogId.",w,"VALIDATION_FAILED",B.aF,w,w,w))
return w},
bim(d,e){var w,v,u=e.a.c,t=d.f.c
if(A.GB(t,u))return
w="targets protocol version '"+t+"',"
v=d.a
throw C.y(A.kF("Catalog '"+v+"' "+w+" which is incompatible with the '"+u+"' message creating surface '"+e.b+"'.",v,null,"CATALOG_ERROR",null,null))},
bIP(d,e){var w,v,u,t,s,r=x.N,q=C.au(r),p=d.b
if(p!=null)q.E(0,p.a)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.I)(e),++v){u=e[v]
if(u!=null)q.E(0,u)}w=q.$ti.i("@<1>").cp(this.$ti.i("i6<1,j2>")).i("kq<1,2>")
t=C.H(r,x.ht)
for(r=new C.AP(q.gS(0),d.gaVM(),w.i("AP<1,2>")),q=this.y,w=w.y[1];r.t();){s=r.a
if(s==null)s=w.a(s)
J.k9(q.bo(0,s.a,new A.boD(s)),new A.boE(t))}return t},
bjB(d,e){var w,v,u,t,s=x.N,r=C.au(s),q=d.b
if(q!=null)r.E(0,q.a)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.I)(e),++v){u=J.w(e[v],"@catalogId")
if(typeof u=="string")r.E(0,u)}w=r.$ti.i("@<1>").cp(this.$ti.i("i6<1,j2>")).i("kq<1,2>")
t=C.H(s,x.dx)
for(s=new C.AP(r.gS(0),d.gaVM(),w.i("AP<1,2>")),w=w.y[1];s.t();){r=s.a
J.k9(this.ajl(r==null?w.a(r):r),new A.boy(t))}return t},
ajl(d){return this.z.bo(0,d.a,new A.boI(d))},
aKV(d){var w=this.a.a.h(0,d)
if(w==null)throw C.y(A.CF("Surface not found for message: "+d,null,"INTEGRITY_ERROR",D.r,B.aF,null,null,d))
return w},
ay5(a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=null,a5="@catalogId",a6=a7.Q
if(a9.ab(0,B.bT)>=0)for(w=0;w<a8.length;++w){v=J.w(a8[w],"id")
if(typeof v=="string"&&!A.x2(v,!1)){u="Component id '"+v+"' must be a valid UAX #31 identifier"
throw C.y(A.e0u(A.cG(u,a4,"VALIDATION_FAILED",C.a([A.MD("invalid_value",u,"/id",a4)],x.w),a4,"/id",a4),w,a7.a))}}t=x.d
s=C.a([],t)
for(w=0;w<a8.length;++w)s.push(a3.bJP(a8[w],w,a7,a9))
r=C.G(a6.gbVB(),x.x)
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.I)(s),++p)r.push(C.bg(J.w(s[p],a5)))
o=a3.bIP(a7,r)
n=a3.r
if(n==null)n=a3.f
q=a7.y
m=a6.bVG(s,n,o,q)
l=a7.b
k=x.N
j=C.au(k)
i=l!=null
if(i)j.E(0,l.a)
for(h=r.length,p=0;p<r.length;r.length===h||(0,C.I)(r),++p){v=r[p]
if(v!=null)j.E(0,v)}r=j.$ti.i("R<1>")
g=C.cm(new C.R(j,new A.bop(a3,a7),r),r.i("K.E"))
r=g.a
if(r===0)return new C.a1U(o,s,a9)
if(m!=null&&i&&r===1&&g.gd_(0)===l.a){r=C.H(k,k)
for(j=s.length,p=0;p<s.length;s.length===j||(0,C.I)(s),++p){f=s[p]
i=J.P(f)
e=i.h(f,"id")
d=i.h(f,"component")
a0=typeof e=="string"
i=!1
if(a0){i=typeof d=="string"
v=e
a1=d}else{v=a4
a1=v}if(i)r.m(0,v,C.be(a0?a1:d))}if(A.eJq(s,o,a3.ajl(l),m.gc70(),q,new A.boq(r,a6)))return new C.a1U(o,s,a9)}t=C.a([],t)
for(r=a6.a,r=new C.fb(r,r.r,r.e),j=x.X;r.t();){i=r.d
if(!D.c.aP(s,new A.bor(i))){h=i.aE()
a2=C.un(a4,a4,k,j)
a2.v(0,h)
i=i.c
if(i!=null)a2.m(0,a5,i)
t.push(a2)}}r=C.G(s,x.G)
D.c.v(r,t)
A.eJ9(s,o,a3.bjB(a7,r),t,q,a7.a)
return new C.a1U(o,s,a9)},
aw2(d,e){var w
A.Cq(new A.boo(this,d,e))
w=d.Q
if(w.e!=null&&e.b===w.r)w.f=w.d
w.r=null},
bcQ(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a3.Q
a2.y=a4.a
w=a4.c.ab(0,B.bT)>=0
v=w?B.dKP:B.dKV
for(u=a4.b,t=u.length,s=a2.a,r=x.N,q=x.z,p=x.f,o=x.X,n=0;n<u.length;u.length===t||(0,C.I)(u),++n){m=u[n]
l=J.P(m)
k=l.h(m,"id")
k.toString
C.be(k)
j=l.h(m,"component")
j.toString
C.be(j)
i=w?C.bg(l.h(m,"@catalogId")):null
h=null
if(w){g=l.h(m,"@metadata")
A:{if(p.b(g)){f=C.bT(g,r,o)
break A}f=h
break A}h=f}f=C.H(r,q)
for(l=l.gbV(m),l=l.gS(l);l.t();){e=l.gC(l)
d=e.a
if(!v.k(0,d))f.m(0,d,e.b)}a0=a3.LP(i,"Component '"+k+"'")
a1=s.h(0,k)
l=a1!=null
if(l&&a1.b===j&&a3.ri(a1.c)===a0){A.Cq(new A.bon(a1,f,h))
continue}if(l)a2.aac(k)
a2.aNI(A.dYK(k,j,f,i,h))}},
bJP(d,e,f,g){var w,v,u,t
try{u=this.bJO(d,f,g)
return u}catch(t){u=C.a2(t)
if(u instanceof A.lY){w=u
throw C.y(A.e0u(w,e,f.a))}else if(u instanceof A.hU){v=u
throw C.y(v.ro(f.a))}else throw t}},
bJO(d,e,f){var w,v,u,t,s=null,r="VALIDATION_FAILED",q="component",p="/component",o=J.P(d),n=o.h(d,"id")
if(typeof n!="string")throw C.y(A.cG("Component missing an 'id'.",s,r,B.aF,s,"/id",s))
w=o.h(d,q)
v=f.ab(0,B.bT)>=0
o=w==null
if(!o&&typeof w!="string")throw C.y(A.cG("Component '"+n+"' has a 'component' type that is not a string.",s,r,B.aF,s,p,s))
u=e.Q.a.h(0,n)
C.bg(w)
if(o)t=u==null?s:u.b
else t=w
if(t==null)throw C.y(A.cG("Cannot create component "+n+" without a 'component' type.",s,r,B.aF,s,p,s))
if(v&&o)throw C.y(A.cG("Component "+n+" names no 'component' type. From v1.0 every component in updateComponents must name its type.",s,r,B.aF,s,p,s))
if(!v){o=C.ca(d,x.N,x.X)
o.m(0,q,t)
this.Wz(e.LP(s,"Component '"+n+"'"),f).aWH(o)
return o}return this.bJY(d,n,t,e,f)},
bJY(d,e,f,g,a0){var w,v,u,t,s,r,q,p,o=this,n=null,m="catalogId",l="metadata",k=o.boO(d,e,f,g),j="Component '"+e,i=g.LP(k,j+"'"),h=i.a6g(f)
if(k!=null&&!J.eH(d,"@catalogId")&&h.k(0,m)){w=C.cm(h,x.N)
w.H(0,m)
h=w}v=i.aow(f)
u=A.eqh(d,h,e)
t=n
s=u.b
t=s
if(t!=null){if(!x.f.b(t)||J.jq(J.iE(t),new A.boF())){w=C.n(u.a)
throw C.y(A.cG(j+"' has '"+w+"' that is not an object with string keys.",n,"VALIDATION_FAILED",B.aF,n,"/"+w,n))}A.U8(t)}o.Wz(i,a0).aWH(o.bjw(d,i,g,h))
j=x.N
w=C.dU(["id","component","@catalogId","@metadata"],j)
if(!h.k(0,m))w.E(0,m)
if(!h.k(0,l))w.E(0,l)
j=C.H(j,x.X)
for(r=J.dl(d),r=r.gS(r);r.t();){q=r.gC(r)
p=q.a
if(!w.k(0,p))j.m(0,p,q.b)}o.bS4(j,e,i,i===g.b,new A.boG(o,g),a0,"in component '"+e+"'")
return A.eqj(d,h,k,t,v,f)},
boO(d,e,f,g){var w,v,u="@catalogId",t=null,s="VALIDATION_FAILED",r="catalogId",q=J.d6(d)
if(q.V(d,u)){w=q.h(d,u)
if(typeof w!="string"||w.length===0)throw C.y(A.cG("Component '"+e+"' has an invalid '@catalogId'.",t,s,B.aF,t,"/@catalogId",t))
return w}v=g.b
v=v==null?t:v.a6g(f).k(0,r)
if(v!==!0&&q.V(d,r)){w=q.h(d,r)
if(typeof w!="string")throw C.y(A.cG("Component '"+e+"' has a non-string 'catalogId'.",t,s,B.aF,t,"/catalogId",t))
return w}return t},
bjw(d,e,f,g){var w,v,u,t,s,r,q,p,o="catalogId",n="@catalogId"
if(!g.k(0,o)){w=J.d6(d)
v=w.V(d,n)&&w.V(d,o)}else v=!1
u=g.k(0,o)||v
w=C.H(x.N,x.X)
for(t=J.d6(d),s=t.gbV(d),s=s.gS(s);s.t();){r=s.gC(s)
q=r.a
if(q!=="@catalogId")p=q!=="catalogId"||u
else p=!1
if(p)w.m(0,q,r.b)}if(v)w.m(0,n,t.h(d,n))
else if(e!==f.b)w.m(0,n,e.a)
return w},
aN6(d,e,f,g,h,i,j,k,l,m,n,o,p){var w,v,u,t,s,r,q=new A.boJ(this,j,k,m,e,o,p,h,g,f,i,n)
if(x.j.b(d)){for(w=J.P(d),v=l+"/",u=0;u<w.gD(d);++u)q.$2(w.h(d,u),v+u)
return}if(!x.f.b(d))return
if(n&&l.length!==0&&J.eH(d,"@path"))A.eqf(d,p+" at "+l,l)
t=l.length===0?null:J.w(d,"@call")
if(typeof t=="string")this.biB(d,t,e,f,g,h,i,j,k,l,m,n,o,p)
for(w=J.dl(d),w=w.gS(w),v=l+"/";w.t();){s=w.gC(w)
r=s.b
s=s.a
if(typeof s=="string"){s=C.a7(s,"~","~0")
s=v+C.a7(s,"/","~1")}else s=l
q.$2(r,s)}},
bS4(d,e,f,g,h,i,j){return this.aN6(d,B.cus,!1,!1,e,!1,f,g,"",h,!1,i,j)},
bC8(d,e,f,g){var w,v,u
A:{w=d instanceof A.j2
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
throw C.y(A.cG(f,i,h,B.aF,i,a8+"/catalogId",i))}s=f.h(d,"args")
A:{r=s==null
if(r&&!f.V(d,"args")){f=B.mq
break A}if(x.f.b(s)){f=J.cZ(s,x.N,x.X)
break A}if(r)C.aF(A.cG(g+" has null 'args', and 'args' must be an object.",i,h,B.aF,i,a8+"/args",i))
f=C.aF(A.cG(g+" has non-object 'args'.",i,h,B.aF,i,a8+"/args",i))}if(a0==="@index"&&b0)throw C.y(A.cG(g+" calls '@index', which has no list item here: the arguments of a callRendererFunction are resolved at the root, outside any list template.",i,h,B.aF,i,a8,i))
if(D.b.O(a0,"@")){A.eqk(a0,f,d,g,a8)
if(a3)this.Wz(a6,b1).aWI(d)
return}w=new A.bow(this,a0,a2,a5,g,a8,b1,a3,d,e,a6,a7,f,a4)
q=a9.$2(C.bg(e),g)
if(q!=null){w.$1(q)
return}f=C.a([],this.$ti.i("q<i6<1,j2>>"))
for(p=a1.length,o=0;o<a1.length;a1.length===p||(0,C.I)(a1),++o){n=a1[o]
if(n.y.V(0,a0))f.push(n)}p=f.length
if(p===0){m="Unrecognized function '"+a0+"': "+g+" names no catalogId, and no catalog this processor holds declares it."
throw C.y(A.cG(m,i,h,C.a([A.MD("unrecognized_function",m,a8,i)],x.w),i,a8,i))}v=null
for(o=0;o<f.length;f.length===p||(0,C.I)(f),++o){u=f[o]
try{w.$1(u)
return}catch(l){k=C.a2(l)
if(k instanceof A.lY){t=k
if(v==null)v=t}else throw l}}f=v
f.toString
throw C.y(f)}}
A.a12.prototype={
a6V(d,e){return C.aF(C.bN("Function '"+this.a+"' is a signature only and cannot be invoked."))}}
A.b7f.prototype={}
A.Xy.prototype={
R(){return"NodeState."+this.b}}
A.j3.prototype={
b_x(d){var w
if(this.Q)return
w=this.r
if(!A.eGs(w.cl(),d))w.mc(0,d)},
p(){var w,v,u=this
if(u.Q)return
u.Q=!0
w=u.z
w.toString
for(v=0;!1;++v)u.bL4(w[v])
u.z=null
u.x.wF(u.a)},
bL4(d){var w,v,u,t
try{d.$0()}catch(u){w=C.a2(u)
v=C.am(u)
t=$.dWA()
t.cm(D.OB,"ComponentNode cleanup error ("+this.a+")",w,v)}},
aE(){var w,v,u,t=this,s=t.f
if(s!==B.ny)return C.a5(["id",t.b,"type",t.c,"state",s.c],x.N,x.X)
w=C.a5(["id",t.b,"type",t.c],x.N,x.X)
v=t.w.cl()
if(v!=null)w.m(0,"metadata",v)
for(s=J.dl(t.r.cl()),s=s.gS(s);s.t();){u=s.gC(s)
w.m(0,u.a,A.dAP(u.b))}return w},
$imW:1}
A.c_U.prototype={
wF(d){var w,v,u,t,s,r,q,p,o=this.a,n=C.G(o,x.kH)
D.c.a6(o)
for(o=n.length,t="ComponentNode destruction listener error ("+d+")",s=0;s<n.length;n.length===o||(0,C.I)(n),++s){r=n[s]
w=r.b
if(w!=null){r.b=null
try{w.$1(null)}catch(q){v=C.a2(q)
u=C.am(q)
p=$.dWA()
p.cm(D.OB,t,v,u)}}}}}
A.l7.prototype={
auZ(d){return this.as===d?this.at:null},
gwp(d){var w,v,u,t,s,r
for(w=x.s,v=this;v!=null;v=v.z){u=v.Q
if(u!=null)return u
t=D.c.Va(C.a(v.x.split("/"),w),new A.b96(),new A.b97())
s=$.ee1()
r=s.b.test(t)?C.b9(t,null):null
if(r!=null)return r}return null},
aOu(d){var w,v,u=this.y
u=u!=null&&u.ab(0,B.bT)>=0
w=x.N
v=x.X
return u?C.a5(["@path",d],w,v):C.a5(["path",d],w,v)},
V0(d){var w
if(!x.f.b(d))return!1
w=this.y
if(w!=null&&w.ab(0,B.bT)>=0)w=typeof J.w(d,"@path")=="string"
else{w=J.P(d)
w=typeof w.h(d,"path")=="string"&&!w.V(d,"componentId")}return w},
V1(d){var w,v
if(!x.f.b(d))return!1
w=this.y
w=w!=null&&w.ab(0,B.bT)>=0
v=J.P(d)
return w?typeof v.h(d,"@call")=="string":typeof v.h(d,"call")=="string"},
SN(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k="args",j="catalogId",i=l.y
if(!(i!=null&&i.ab(0,B.bT)>=0))return d
if(x.j.b(d)){i=[]
for(w=J.aj(d);w.t();)i.push(l.SN(w.gC(w)))
return i}i=x.f
if(!i.b(d))return d
w=J.P(d)
if(typeof w.h(d,"path")=="string"&&!w.V(d,"componentId")&&!w.V(d,"@path"))return l.aOu(C.be(w.h(d,"path")))
v=w.h(d,"call")
if(typeof w.h(d,"@call")=="string"){u=w.h(d,k)
v=x.N
t=x.X
s=C.H(v,t)
for(w=w.gbV(d),w=w.gS(w);w.t();){r=w.gC(w)
q=r.a
p=J.fG(q)
if(!p.u(q,k))s.m(0,p.n(q),r.b)}w=C.H(v,t)
if(i.b(u))for(i=J.dl(u),i=i.gS(i);i.t();){v=i.gC(i)
w.m(0,J.a3(v.a),l.SN(v.b))}s.m(0,k,w)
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
if(i.b(u))for(i=J.dl(u),i=i.gS(i);i.t();){v=i.gC(i)
w.m(0,J.a3(v.a),l.SN(v.b))}t.m(0,k,w)
return t}i=C.H(x.N,x.X)
for(w=w.gbV(d),w=w.gS(w);w.t();){v=w.gC(w)
i.m(0,J.a3(v.a),l.SN(v.b))}return i},
al6(d){var w,v,u,t=null
for(w=J.aj(d);w.t();){v=w.gC(w)
if(typeof v=="string")u=D.b.O(v,"@")&&!D.b.O(v,"@@")&&!B.Hc.k(0,v)
else u=!1
if(u)throw C.y(A.cG(y.J+v+y.R+B.Hc.a3(0,", ")+y.C+v+"').",t,"VALIDATION_FAILED",B.aF,t,t,t))}},
Ae(d){var w,v,u
if(D.b.O(d,"/"))return d
w=this.x
v=w.length
if(v>1&&D.b.cL(w,"/"))u=D.b.Z(w,0,v-1)
else u=v===0?"/":w
if(d.length===0||d===".")return u
return(u==="/"?"":u)+"/"+d},
a33(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(e>1000){l.a2Z()
return f?B.fe:k}w=l.y
if(w!=null&&w.ab(0,B.bT)>=0){w=x.f.b(d)
if(w&&J.eH(d,"@path")){w=l.Ae(A.dOc(A.rE(d)).a)
l.OC(w)
return l.a.fU(0,w)}if(w&&J.eH(d,"@call")){v=l.aka(d)
if(v instanceof A.mm){l.aiW(v)
return f?B.fe:k}u=A.Wv(A.rE(d))
if(l.ch&&!D.b.O(u.a,"@")){w=l.CW
if(w!=null){t=u.d
if(t==null)t=l.as
w.$3(u.a,t,l)}}s=C.H(x.N,x.z)
for(w=u.b,w=new C.bw(w,C.N(w).i("bw<1,2>")).gS(0),t=e+1;w.t();){r=w.d
s.m(0,r.a,l.a33(r.b,t,!0))}if(A.ze(s,B.fe))return f?B.fe:k
if(A.ze(s,B.nZ))return f?B.nZ:k
q=l.boo(u,s,f)
if(x.a.b(q))return q.gB(q)
return q}if(w){p=A.rE(d)
w=J.d6(p)
l.al6(w.gbW(p))
if(!l.qh(d,e))return d
q=C.H(x.N,x.z)
for(w=w.gbV(p),w=w.gS(w),t=e+1;w.t();){o=w.gC(w)
n=o.a
m=D.b.O(n,"@@")?D.b.aC(n,1):n
q.m(0,m,l.a33(o.b,t,f))}return q}}else{if(l.V0(d)){w=l.Ae(C.be(J.w(x.f.a(d),"path")))
l.OC(w)
return l.a.fU(0,w)}if(l.V1(d)){u=A.Wv(A.rE(x.f.a(d)))
s=C.H(x.N,x.z)
for(w=u.b,w=new C.bw(w,C.N(w).i("bw<1,2>")).gS(0),t=e+1;w.t();){r=w.d
s.m(0,r.a,l.RO(r.b,t))}q=l.aAS(u,s)
if(x.a.b(q))return q.gB(q)
return q}if(x.f.b(d)){p=A.rE(d)
if(!l.qh(d,e))return d
q=C.H(x.N,x.z)
for(w=J.dl(p),w=w.gS(w),t=e+1;w.t();){o=w.gC(w)
q.m(0,o.a,l.RO(o.b,t))}return q}}if(x.j.b(d)){if(!l.qh(d,e))return d
w=[]
for(t=J.aj(d),o=e+1;t.t();)w.push(l.a33(t.gC(t),o,f))
return w}return d},
RO(d,e){return this.a33(d,e,!1)},
qh(d,e){var w,v=this
if(e>1000)return!0
if(x.j.b(d))return J.jq(d,new A.b8C(v,e))
if(x.f.b(d)){if(v.V0(d)||v.V1(d))return!0
w=v.y
if(w!=null&&w.ab(0,B.bT)>=0&&J.jq(J.iE(d),new A.b8D()))return!0
return J.jq(J.hp(d),new A.b8E(v,e))}return!1},
J0(d,e,f,g){var w,v,u,t,s,r,q,p=this,o=null,n=g||f
if(e>1000){p.a2Z()
w=f?B.fe:o
return A.qY(w,o,x.X)}w=p.y
if(w!=null&&w.ab(0,B.bT)>=0){w=x.f.b(d)
if(w&&J.eH(d,"@path"))return p.aNm(p.Ae(A.dOc(A.rE(d)).a))
if(w&&J.eH(d,"@call")){v=p.aka(d)
w={}
w.a=null
if(v instanceof A.mm){w.a=v
return A.zo(new A.b8Z(w,p,f),x.X)}return p.aIn(A.Wv(A.rE(d)),e,f,n)}if(w){u=A.rE(d)
w=J.d6(u)
p.al6(w.gbW(u))
if(!p.qh(d,e))return A.qY(d,o,x.X)
t=C.H(x.N,x.kr)
for(w=w.gbV(u),w=w.gS(w),s=e+1;w.t();){r=w.gC(w)
q=r.a
if(D.b.O(q,"@@"))q=D.b.aC(q,1)
t.m(0,q,p.J0(r.b,s,f,n))}return A.zo(new A.b9_(t),x.X)}}else{if(p.V0(d))return p.aNm(p.Ae(C.be(J.w(x.f.a(d),"path"))))
if(p.V1(d))return p.aIn(A.Wv(A.rE(x.f.a(d))),e,f,n)
if(x.f.b(d)){u=A.rE(d)
if(!p.qh(d,e))return A.qY(d,o,x.X)
w=C.H(x.N,x.kr)
for(t=J.dl(u),t=t.gS(t),s=e+1;t.t();){r=t.gC(t)
w.m(0,r.a,p.bJW(r.b,s,n))}return A.zo(new A.b90(w),x.X)}}if(x.j.b(d)){if(!p.qh(d,e))return A.qY(d,o,x.X)
w=C.a([],x.j4)
for(t=J.aj(d),s=e+1;t.t();)w.push(p.J0(t.gC(t),s,f,n))
return A.zo(new A.b91(w),x.X)}return A.qY(d,o,x.X)},
a34(d,e){return this.J0(d,e,!1,!1)},
bJV(d,e,f){return this.J0(d,e,f,!1)},
bJW(d,e,f){return this.J0(d,e,!1,f)},
aIn(d,e,f,g){var w,v,u,t,s,r,q,p={},o=C.H(x.N,x.kr)
for(w=d.b,w=new C.bw(w,C.N(w).i("bw<1,2>")).gS(0),v=this.y,u=v!=null,t=e+1;w.t();){s=w.d
r=s.a
q=s.b
o.m(0,r,this.J0(q,t,u&&v.ab(0,B.bT)>=0,!0))}p.a=p.b=p.c=p.d=null
w=x.X
return A.zo(new A.b8W(A.zo(new A.b8X(p,this,d,o,new A.b8Y(p),f,g),w)),w)},
aka(d){var w=null,v=J.P(d),u=v.h(d,"@call"),t=this.y
if(!(t!=null&&t.ab(0,B.bT)>=0)||typeof u!="string"||!D.b.O(u,"@")||!v.V(d,"catalogId"))return w
return new A.mm(u,w,"System function '"+u+"' belongs to no catalog and must not name a catalogId.","EXPRESSION_ERROR",w,w,w)},
aiW(d){this.d.$1(d)
return null},
afm(d,e,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=d.a,f=g
try{o=i.y
n=o!=null
if(n&&o.ab(0,B.bT)>=0&&J.zG(f,"@")&&!J.A(f,"@index")){o=A.j0("System function '"+C.n(f)+"' is not supported by this renderer.",h,"EXPRESSION_ERROR",h,f,h,h)
throw C.y(o)}try{m=i.aE7(d,e)
return m}catch(l){m=C.a2(l)
if(m instanceof A.GW){w=m
v=i.aIS(w,f)
if(v==null)throw l
if(a0)k=n&&o.ab(0,B.bT)>=0?i.r:h
else k=h
u=k
if(!A.dOg(e)){if(u==null)throw l
A.dYZ(g,e)}t=A.dOd(g,v,e)
o=t
s=(a3==null?o==null:a3===o)&&a2!=null&&!a2.r?a2:h
j=s
r=j==null?i.w.aTM(d,v,e):j
if(r!=null){if(a4!=null)a4.$2(t,r)
o=A.dYY(r,a1)
return o}if(u==null)throw l
o=w
o=o instanceof A.aRZ?o.cx:e
q=i.bb8(d,v,e,u,o)
if(a4!=null)a4.$2(t,q)
o=A.dYY(q,a1)
return o}else throw l}}catch(l){p=C.a2(l)
if(i.ch&&A.dHK(p))throw l
i.IY(p,g)
o=a1?B.fe:h
return o}},
aAS(d,e){return this.afm(d,e,!1,!1,null,null,null)},
boo(d,e,f){return this.afm(d,e,!1,f,null,null,null)},
bO6(d,e){var w=new A.cir(A.qY(null,null,x.X),A.qY(0,null,x.S))
d.cT(new A.b94(w),new A.b95(this,w,e),x.H)
return w},
a2Z(){var w=null,v=new A.mm(w,w,y.o,"EXPRESSION_ERROR",w,w,w)
this.d.$1(v)},
aNm(d){this.OC(d)
return this.a.cbC(d,x.K)},
OC(d){var w=this.e
if(w==null||this.a.aDx(A.b9d(d))||!this.f.E(0,d))return
w.$1(d)},
aE7(d,e){var w,v,u,t,s,r,q=this,p=null,o="EXPRESSION_ERROR",n=d.a,m=q.y,l=m!=null
if(l&&m.ab(0,B.bT)>=0&&n==="@index"){w=e.h(0,"offset")
m=w==null
if(!m)l=typeof w!="number"||!isFinite(w)
else l=!1
if(l)C.aF(A.j0("Argument 'offset' of '@index' must be a finite number, got "+C.n(w)+".",p,o,p,"@index",p,p))
v=q.gwp(0)
if(v==null)C.aF(A.cG("@index function can only be evaluated inside a collection template iteration scope.",p,"VALIDATION_FAILED",B.aF,p,p,p))
return m?v:v+C.hJ(w)}if(e.a>1000)throw C.y(A.j0("Function call '"+n+y.W,p,o,p,n,p,p))
u=l&&m.ab(0,B.bT)>=0?d.d:p
if(u==null){if(l&&m.ab(0,B.bT)>=0&&q.as!=null){t=q.bSV(p)
t.ax=q.ax}else t=q
if(t!==q)q.ax=!1
return q.b.$3(n,e,t)}s=q.auZ(u)
if(s!=null){t=q.SI(u,s)
t.ax=q.ax
q.ax=!1
return s.$3(n,e,t)}r=q.c.$1(u)
t=q.SI(u,r)
t.ax=q.ax
q.ax=!1
m=r.$3(n,e,t)
return m},
aIS(d,e){var w=this.y
if(!(w!=null&&w.ab(0,B.bT)>=0)||D.b.O(e,"@"))return null
if(d.Q!==e)return null
return d.f},
IY(d,e){var w,v,u,t,s=null,r="EXPRESSION_ERROR"
A:{w=d instanceof A.a0N
v=s
if(w){v=d.a
u=v
u=u!=null}else u=!1
if(u){t=w?v:d.a
u=new A.mm(e,s,"Function '"+e+"' failed: "+C.n(t instanceof A.hU?t.a:t),"EXECUTION_ERROR",t,s,s)
break A}if(d instanceof A.mm){u=d
break A}if(d instanceof A.zH){u=d instanceof A.GW&&d.Q!=null?r:"CATALOG_ERROR"
u=new A.mm(e,s,d.a,u,d,s,s)
break A}if(d instanceof A.hU){u=new A.mm(e,s,d.a,r,d,s,s)
break A}u=new A.mm(e,s,J.a3(d),r,d,s,s)
break A}this.d.$1(u)},
bb8(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=n.w,l=m.aTM(d,e,f)
if(l!=null)return l
if(d.d==null)if(m.c==null)m.c=e
s=d.a
r=A.dOd(s,e,f)
q=new A.a01(s,A.qY(null,null,x.X),A.qY(0,null,x.S))
m.d.m(0,r,q)
w=new A.Ok(s,h,d.c,e,!0)
v=null
try{v=g.$1(w)}catch(p){u=C.a2(p)
t=C.am(p)
m=C.zh(u,t)
o=new C.aT($.ba,x.ny)
o.n6(m)
v=o}v.cT(new A.b8y(n,q,r),new A.b8z(n,new A.b8A(n,r,q),q,d),x.H)
return q},
c9X(d){return A.zo(new A.b99(this.bJV(d,0,!0)),x.i2)},
BW(d,e,f,g){return this.bom(d,e,f,g)},
bol(d,e,f){return this.BW(d,e,null,f)},
bom(b6,b7,b8,b9){var w=0,v=C.l(x.X),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$BW=C.h(function(c1,c2){if(c1===1){s.push(c2)
w=t}for(;;)switch(w){case 0:b3=b9?B.fe:null
if(b7>1000){q.a2Z()
u=b3
w=1
break}a4=q.aka(b6)
if(a4 instanceof A.mm){q.aiW(a4)
u=b3
w=1
break}p=A.Wv(A.rE(b6))
a5=p.b
a6=C.N(a5).i("bw<1,2>")
a7=C.G(new C.bw(a5,a6),a6.i("K.E"))
o=a7
n=null
t=4
m=[]
for(a5=o,a6=a5.length,a8=0;a8<a5.length;a5.length===a6||(0,C.I)(a5),++a8){l=a5[a8]
J.bi(m,l.b)}a5=q.y
a5=a5!=null&&a5.ab(0,B.bT)>=0
k=q.aj3(m,b7+1,b8,a5)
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
j=C.a2(b4)
q.IY(j,p.a)
u=b3
w=1
break
w=6
break
case 3:w=2
break
case 6:m=q.y
a5=m!=null
if(a5&&m.ab(0,B.bT)>=0)if(!J.jq(n,A.eal())){a6=b8==null?null:b8.ga4C()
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
try{if(a5&&m.ab(0,B.bT)>=0&&D.b.O(p.a,"@")&&p.a!=="@index"){m=A.j0("System function '"+p.a+"' is not supported by this renderer.",null,"EXPRESSION_ERROR",null,p.a,null,null)
throw C.y(m)}try{q.ax=!0
h=q.aE7(p,i)}catch(c0){a6=C.a2(c0)
if(a6 instanceof A.GW){d=a6
f=q.aIS(d,p.a)
if(f==null)b1=null
else b1=a5&&m.ab(0,B.bT)>=0?q.r:null
g=b1
if(g==null)throw c0
A.dYZ(p.a,i)
m=d
b2=i
e=m instanceof A.aRZ?m.cx:b2}else throw c0}finally{q.ax=!1}}catch(c0){a0=C.a2(c0)
a1=C.am(c0)
q.IY(a0,p.a)
u=b3
w=1
break}t=12
w=g!=null?15:17
break
case 15:w=18
return C.b(g.$1(new A.Ok(p.a,e,p.c,f,!0)),$async$BW)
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
a2=C.a2(b5)
a3=C.am(b5)
if(!b9)throw b5
m=a2
if(!(m instanceof A.p6&&m.f===B.rH)){m=b8==null?null:b8.ga4C()
m=m===!0}else m=!0
if(m){u=B.fe
w=1
break}m=g!=null?a2:new A.a0N(a2,a3)
q.IY(m,p.a)
u=B.fe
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
aIh(d,e,f,g){var w,v,u=this
if(e>1000){u.a2Z()
return g?B.fe:null}w=u.y
if(w!=null&&w.ab(0,B.bT)>=0){w=x.f.b(d)
if(w&&J.eH(d,"@path")){w=u.Ae(A.dOc(A.rE(d)).a)
u.OC(w)
return u.a.fU(0,w)}if(w&&J.eH(d,"@call"))return u.aIe(d,e,f,g)
if(w){v=A.rE(d)
u.al6(J.iE(v))
if(!u.qh(d,e))return d
return u.aIg(v,e,f,g,!0)}}else{if(u.V0(d)){w=u.Ae(C.be(J.w(x.f.a(d),"path")))
u.OC(w)
return u.a.fU(0,w)}if(u.V1(d))return u.bJH(x.f.a(d),e,!1)
if(x.f.b(d)){v=A.rE(d)
if(!u.qh(d,e))return d
return u.bJI(v,e,!1,!1)}}if(x.j.b(d)){if(!u.qh(d,e))return d
return u.aj3(d,e+1,f,g)}return d},
bJJ(d,e,f){return this.aIh(d,e,null,f)},
aIe(d,e,f,g){var w=this.BW(A.rE(d),e,f,!0)
if(g)return w
return w.b2(new A.b8H(),x.X)},
bJH(d,e,f){return this.aIe(d,e,null,f)},
aIg(d,e,f,g,h){var w=J.d6(d),v=new A.b8J(h,J.ka(w.gbW(d))),u=this.aj3(J.ka(w.gev(d)),e+1,f,g)
return x.e7.b(u)?u.b2(v,x.P):v.$1(u)},
bJI(d,e,f,g){return this.aIg(d,e,null,f,g)},
aj3(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=new A.bUm(f),m=J.P(d),l=C.dg(m.gD(d),null,!1,x.X),k=C.a([],x.iw),j=new A.b8U(l,g,n)
for(w=0,s=x._,r=x.H;w<m.gD(d);++w){if(g){q=n
if(!q.b){q=q.a
q=q==null?null:q.ga4C()
q=q===!0}else q=!0}else q=!1
if(q)break
v=null
try{v=this.aIh(m.h(d,w),e,n,g)}catch(p){u=C.a2(p)
t=C.am(p)
n.b=!0
if(J.aq(k)===0)throw p
return C.ez(k,!1,r).b2(new A.b8Q(u,t),x.W)}if(s.b(v)){o=w
J.bi(k,v.cT(new A.b8R(j,o),new A.b8S(n),r))}else j.$2(w,v)}if(J.aq(k)===0)return l
return C.ez(k,!1,r).b2(new A.b8T(l),x.W)},
bJK(d,e,f,g){var w,v,u,t=[],s=new A.b8K(t,f),r=new A.b8N(this,d,e,f,new A.b8M(this,g,f))
for(w=x._,v=0;v<d.length;++v){u=r.$1(v)
if(w.b(u))return new A.b8L(s,u,t,v,d,r).$0()
if(s.$1(u))break}return t},
aWP(){var w=this
return A.a6o(w.a,w.b,w.x,w.w,w.r,w.as,w.at,w.Q,w.c,w.ch,!0,w.d,w.e,w.z,w.CW,w.y,w.f)},
SI(d,e){var w,v=this
if(d==null)w=null
else if(e==null)w=d===v.as?v.auZ(d):null
else w=e
return A.a6o(v.a,v.b,v.x,v.w,v.r,d,w,v.Q,v.c,v.ch,v.ay,v.d,v.e,v.z,v.CW,v.y,v.f)},
bSV(d){return this.SI(d,null)},
aVL(d,e){var w,v,u,t,s,r,q,p=null,o="name"
if(d==null)return p
if(typeof d=="string"){if(d.length===0)return p
w=x.N
return C.a5(["event",C.a5(["name",d,"context",C.H(w,x.X)],w,x.K)],w,x.z)}w=x.f
if(!w.b(d))return p
v=x.N
u=x.z
t=C.bT(d,v,u)
s=t.h(0,"event")
if(w.b(s)){r=J.w(s,o)
if(typeof r!="string"||r.length===0)return p
q=this.aIf(C.bT(s,v,u),e)
if(x.c4.b(q))return q.b2(new A.b98(t),x.dZ)
if(q==null)return p
w=C.ca(t,v,u)
w.m(0,"event",q)
return w}if(t.V(0,o)){r=t.h(0,o)
if(typeof r!="string"||r.length===0)return p
return this.aIf(t,e)}return p},
aIf(d,e){var w,v,u,t,s,r,q,p,o="userMessage",n=C.bT(d,x.N,x.z),m=n.h(0,"context"),l=x.f.b(m)
if(l){w=C.a([],x.s)
for(v=J.aj(J.iE(m));v.t();)w.push(J.a3(v.gC(v)))
u=w}else u=D.r
t=n.V(0,o)
s=new A.b8I(this,e,n,u,t)
w=[]
if(l)D.c.v(w,J.hp(m))
if(t)w.push(n.h(0,o))
l=this.y
l=l!=null&&l.ab(0,B.bT)>=0
v=C.a([],x.s)
for(r=u.length,q=0;q<u.length;u.length===r||(0,C.I)(u),++q)v.push("Action event context entry '"+u[q]+"'")
if(t)v.push("Action event userMessage")
p=this.bJK(w,0,l,v)
return x.e7.b(p)?p.b2(s,x.dZ):s.$1(p)}}
A.aNc.prototype={
n(d){return"<"+this.a+">"},
gbK(d){return this.a}}
A.a0N.prototype={$ibu:1}
A.bUm.prototype={
ga4C(){if(!this.b){var w=this.a
w=w==null?null:w.ga4C()
w=w===!0}else w=!0
return w}}
A.cir.prototype={}
A.a01.prototype={}
A.aeF.prototype={
aTM(d,e,f){var w
if(!A.dOg(f))return null
w=e==null?d.d:e
if(w==null)w=this.c
return this.d.h(0,A.dOd(d.a,w,f))},
b04(d,e){var w,v,u,t,s,r,q,p=this
if(p.b){w=p.d
if(w.h(0,d)===e)w.H(0,d)
return}w=p.d
if(w.h(0,d)!==e)return
w.H(0,d)
w.m(0,d,e)
for(v=new C.fb(w,w.r,w.e),u=0;v.t();)if(!v.d.e)++u
v=C.N(w).i("bs<1>")
v=C.G(new C.bs(w,v),v.i("K.E"))
t=v.length
s=p.a
r=0
for(;r<v.length;v.length===t||(0,C.I)(v),++r){q=v[r]
if(u<=s)break
if(!w.h(0,q).e){w.H(0,q);--u}}}}
A.aRZ.prototype={}
A.CS.prototype={
R(){return"Behavior."+this.b}}
A.ko.prototype={}
A.nG.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.nG&&this.a===e.a&&this.b===e.b&&this.c==e.c},
gG(d){return C.aP(this.a,this.b,this.c,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
aE(){return C.a5(["id",this.a,"basePath",this.b],x.N,x.z)}}
A.awe.prototype={
w6(){var w=this
if(w.w||w.x)return
w.w=!0
w.r=w.a.b.f.l2(0,w.gbCU())
w.aHy()},
bCV(d){return this.aHy()},
aHy(){if(this.x)return
A.Cq(new A.bgo(this))},
aAc(){var w,v=this.f,u=C.G(v,x.lD)
D.c.a6(v)
for(v=u.length,w=0;w<u.length;u.length===v||(0,C.I)(u),++w)u[w].$0()},
afU(d,e){var w,v=this,u={}
if(v.x)return null
u.a=null
u.b=!0
w=d.l2(0,new A.bgS(u,v,e))
if(v.x){w.$0()
return null}v.f.push(w)
return u.a},
aIj(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=this,c0=null,c1="@path",c2="path",c3="componentId",c4="VALIDATION_FAILED",c5="condition"
if(b9.x)return c0
if(c6==null)w=!(c7.a===B.lM&&c7.d)
else w=!1
if(w)return c7.a===B.lM?B.as0:c0
switch(c7.a.a){case 0:w=b9.a.c
v=w.y
u=v!=null&&v.ab(0,B.bT)>=0
t=w.a34(c6,0)
if(x.f.b(c6))if(u)w=J.eH(c6,c1)
else{w=J.d6(c6)
w=w.V(c6,c2)&&!w.V(c6,c3)}else w=!1
if(w)s=C.be(J.w(c6,u?c1:c2))
else s=c0
w=new A.bgG(b9,c7,s)
r=b9.afU(t,new A.bgr(b9,c8,w))
return b9.x?c0:w.$1(r)
case 1:q=D.c.a3(c8,"/")
w=b9.y
p=w.h(0,q)
if(p!=null&&D.k9.jp(p.b,c6))return p.a
v=new A.bgs(b9,c6)
w.m(0,q,new C.aQ_(v,c6))
return v
case 2:if(x.f.b(c6)){w=J.P(c6)
w=typeof w.h(c6,c2)=="string"&&typeof w.h(c6,c3)=="string"&&J.zF(w.gbW(c6),new A.bgt())}else w=!1
if(w){w=C.bT(c6,x.N,x.z)
o=w.h(0,c3)
if(typeof o!="string")C.aF(A.cG('ChildListTemplate "componentId" must be a String, got '+J.b8(o).n(0)+".",c0,c4,B.aF,c0,c0,c0))
n=w.h(0,c2)
if(typeof n!="string")C.aF(A.cG('ChildListTemplate "path" must be a String, got '+J.b8(n).n(0)+".",c0,c4,B.aF,c0,c0,c0))
w=b9.a.c
v=new A.bgB(b9,new A.b6G(o,n))
r=b9.afU(w.a34(w.aOu(n),0),new A.bgu(b9,c8,v))
return b9.x?c0:v.$1(r)}if(x.j.b(c6)){w=J.o9(c6,1e4)
v=w.$ti.i("aa<at.E,nG>")
w=C.G(new C.aa(w,new A.bgv(b9),v),v.i("at.E"))
return w}return c6
case 3:m=x.j.b(c6)?J.dt(c6,x.X):D.kx
l=C.a([],x.kc)
k=new A.bgp(l)
j=new A.bgD(b9,c8,k)
for(w=J.P(m),v=x.i2,i=b9.a,h=i.c,g=x.f,f=i.b.a,i=i.a,e=i.a,d=x.N,a0=0;a0<w.gD(m);++a0){if(b9.x)return c0
a1=w.h(m,a0)
if(!g.b(a1)||J.jq(J.iE(a1),new A.bgw())){a2=C.G(c8,d)
a2.push(D.m.n(a0))
a2=D.c.a3(a2,"/")
i.pA(A.CG(c4,c0,c0,"Check rule at index "+a0+" in component '"+f+"' must be an object, got "+J.b8(a1).n(0)+".","/"+a2,e))
continue}a2=J.d6(a1)
a3=a2.V(a1,c5)?a2.h(a1,c5):a1
if(g.b(a3)){a4=J.d6(a3)
if(!(a4.V(a3,c1)&&!a4.V(a3,"@call"))){a4=a4.V(a3,c2)&&!a4.V(a3,"call")
a5=a4}else a5=!0}else a5=!1
a6=a2.h(a1,"message")
a7=a6!=null&&J.a3(a6).length!==0?J.a3(a6):c0
a8=a7==null?"Validation failed":a7
a9=a5?c0:a7
b0=l.length
l.push(B.wu)
a2=new A.bgC(a9,a8)
b1=b9.afU(h.c9X(a3),new A.bgx(l,b0,a2,j))
if(b9.x)return c0
b1.toString
l[b0]=a2.$1(v.a(b1))}if(!b9.x&&d0!=null)k.$1(new A.bgy(d0))
return c6
case 5:if(!x.f.b(c6))return c6
w=x.N
b2=C.H(w,x.z)
b3=c7.b
if(b3==null)b3=C.H(w,x.o)
for(v=J.dl(c6),v=v.gS(v);v.t();){i=v.gC(v)
b4=i.a
if(typeof b4!="string")continue
b5=b3.h(0,b4)
if(b5==null)b5=new A.ko(B.wP,c0,c0,!1,!1)
i=i.b
h=C.G(c8,w)
h.push(b4)
b6=b9.aIj(i,b5,h,!1,b2)
if(b5.a!==B.to)b2.m(0,b4,b6)}for(w=new C.bw(b3,C.N(b3).i("bw<1,2>")).gS(0);w.t();){b7=w.d
if(b7.b.a===B.lM&&!b2.V(0,b7.a))b2.m(0,b7.a,B.as0)}return b2
case 6:if(!x.j.b(c6))return c6
b8=c7.c
if(b8==null)b8=new A.ko(B.wP,c0,c0,!1,!1)
w=J.ej7(c6)
return w.gbV(w).dL(0,new A.bgz(b9,b8,c8,!1),x.X).bm(0)
case 4:return c6}},
aIi(d,e,f,g){return this.aIj(d,e,f,g,null)},
akM(d,e){var w,v,u
if(this.x)return
w=this.e
w===$&&C.f()
v=w.lP()
if(v!=null)v.r=w.x
u=w.w
u===$&&C.f()
w.mc(0,this.bj6(u,d,e))},
bj6(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
if(e.length===0)return x.P.a(f)
w=x.N
v=x.z
u=C.bT(d,w,v)
for(t=x.j,s=x.f,r=x.fg,q=x.X,p=u,o=0;o<e.length-1;++o){n=e[o]
if(s.b(p)){m=J.P(p)
if(s.b(m.h(p,n)))l=C.bT(s.a(m.h(p,n)),w,v)
else l=t.b(m.h(p,n))?C.iO(r.a(m.h(p,n)),!0,q):C.H(w,v)
m.m(p,n,l)
p=m.h(p,n)}else if(t.b(p)){k=C.eW(n,i,i)
m=J.P(p)
if(s.b(m.h(p,k)))l=C.bT(s.a(m.h(p,k)),w,v)
else l=t.b(m.h(p,k))?C.iO(r.a(m.h(p,k)),!0,q):C.H(w,v)
m.m(p,k,l)
p=m.h(p,k)}}j=D.c.gal(e)
if(s.b(p))J.bm(p,j,f)
else if(t.b(p))J.bm(p,C.eW(j,i,i),f)
return u},
a3n(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=new C.v2(x.gF),g=f==null
h.v(0,g?C.au(x.K):f)
if(d==null||!h.E(0,d))return new A.ko(B.wP,i,i,!1,!1)
w=j.d
w===$&&C.f()
v=w.kZ(d)
if(w.aa3(v) instanceof A.w1)return new A.ko(B.aGr,i,i,!1,!1)
if(D.c.aP(v,new A.bgI(f)))return new A.ko(B.wP,i,i,!1,!1)
h.v(0,v)
if(w.c3j(v))return new A.ko(B.to,i,i,!1,!1)
if(A.q6(v,"/$defs/Action"))return new A.ko(B.VX,i,i,!1,!1)
u=j.a.c.y
t=u!=null&&u.ab(0,B.bT)>=0
s=j.bje(d)
if(A.q6(v,"/$defs/DynamicBoolean"))return new A.ko(B.lM,i,i,!0,!1)
if(A.q6(v,"/$defs/DynamicString")&&!D.c.aP(B.a6g,new A.bgJ(j,v))&&!D.c.aP(s,new A.bgK(j,t)))return new A.ko(B.lM,i,i,!1,!0)
if(D.c.aP(B.a6g,new A.bgL(j,v)))return new A.ko(B.lM,i,i,!1,j.bys(d,e,f))
if(!g&&D.c.aP(v,A.eLq()))return new A.ko(B.VX,i,i,!1,!1)
if(D.c.aP(s,new A.bgM(j,t))){r=D.c.aP(s,new A.bgN(j,t))
q=D.c.aP(s,new A.bgO(j,t))
p=D.c.aP(s,new A.bgP(j,t))
o=D.c.aP(s,new A.bgQ(j,t))
g=r&&!q
return new A.ko(B.lM,i,i,g,!r&&p&&!o)}n=w.Lz(v)
if(D.c.aP(v,new A.bgR())||n.a!==0){m=C.H(x.N,x.o)
for(g=new C.bw(n,C.N(n).i("bw<1,2>")).gS(0);g.t();){l=g.d
w=l.a
m.m(0,w,j.a3n(l.b,w,h))}return new A.ko(B.Bb,m,i,!1,!1)}k=w.a88(0,v)
if(k!=null)return new A.ko(B.aGs,i,j.a3n(k,i,h),!1,!1)
return new A.ko(B.wP,i,i,!1,!1)},
bLL(d){return this.a3n(d,null,null)},
bys(d,e,f){var w,v,u,t,s,r,q,p,o=new C.v2(x.gF)
o.v(0,f==null?B.dLz:f)
w=x.N
v=x.j
u=x.f
t=d
for(;;){if(!(u.b(t)&&o.E(0,t)))break
s=J.P(t)
r=s.h(t,"allOf")
if(v.b(r)&&J.jq(r,new A.bgn(this,e,o)))return!0
q=s.h(t,"$ref")
if(typeof q!="string")return!1
s=this.d
s===$&&C.f()
p=s.kZ(C.a5(["$ref",q],w,w))
if(p.length<=1)return!1
t=p[1]}return!1},
I_(d,e){var w,v,u,t,s=this.d
s===$&&C.f()
w=s.kZ(d)
if(A.q6(w,"/$defs/DataBinding")||A.q6(w,"/$defs/FunctionCall"))return!0
v=s.Lz(w)
if(v.a===0)return!1
if(v.h(0,"componentId")==null)u=e?v.h(0,"@path")!=null:v.h(0,"path")!=null
else u=!1
t=e?v.h(0,"@call")!=null:v.h(0,"call")!=null
return u||t},
bje(d){var w=C.a([],x.d)
new A.bgm(this,new C.v2(x.gF),w).$1(d)
return w},
bQH(d){var w,v,u=J.P(d),t=u.h(d,"oneOf"),s=u.h(d,"anyOf")
u=x.j
w=u.b(t)
if(!w&&!u.b(s))return null
v=[]
if(w)D.c.v(v,t)
if(u.b(s))D.c.v(v,s)
return v},
bK3(d){var w,v,u,t,s=J.w(d,"$ref")
if(typeof s!="string")return null
w=this.d
w===$&&C.f()
v=x.N
u=w.kZ(C.a5(["$ref",s],v,v))
if(u.length<=1)return null
t=u[1]
w=J.P(t)
v=x.j
if(v.b(w.h(t,"oneOf"))||v.b(w.h(t,"anyOf"))||typeof w.h(t,"$ref")=="string")return t
return null},
RV(d){return this.bL6(d)},
bL6(d){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$RV=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.a.c.aWP().bol(d,0,!1),$async$RV)
case 7:t=2
w=6
break
case 4:t=3
h=s.pop()
q=C.a2(h)
if(q instanceof A.p6&&q.f===B.rH){w=1
break}m=d.h(0,"@call")
p=m==null?d.h(0,"call"):m
o=q instanceof A.p6?q.e:null
l=r.a
k=l.a
j=q instanceof A.p6?"EXPRESSION_ERROR":"EXECUTION_ERROR"
i=o==null?k.a:null
w=8
return C.b(k.pA(A.CG(j,null,o,"Function '"+C.n(p)+"' failed in component '"+l.b.a+"': "+C.n(q),null,i)),$async$RV)
case 8:w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$RV,v)},
bJQ(d,e,f){var w=d.aVL(e,f)
if(x.c4.b(w))return w
if(w!=null)return w
if(d.V0(e))return d.aVL(d.RO(e,0),f)
return null},
p(){var w,v=this
if(v.x)return
v.x=!0
w=v.r
if(w!=null)w.uz(0)
v.r=null
v.aAc()}}
A.aiP.prototype={}
A.a9L.prototype={
b7r(d,e,f,g){var w,v=this,u=v.b
if(u<1)throw C.y(C.Yt(u,"maxNodes","must be a positive integer"))
u=v.a.Q
w=u.b.l2(0,new A.br1(v))
v.y!==$&&C.c0()
v.y=w
u=u.c.l2(0,new A.br2(v))
v.z!==$&&C.c0()
v.z=u
v.a3k(new A.br3(v))},
a3k(d){var w=this
if(w.as)return;++w.CW
try{A.Cq(d)}finally{if(--w.CW===0&&w.at)w.p()}},
aiV(d,e,f,g){var w
if(!this.cx.bo(0,new C.X(e,f),new A.br_()).E(0,d))return
w=this.a
w.pA(A.CG(d,null,null,g,null,w.a))},
bJt(d){var w
if(this.as)return
w=this.a
w.pA(A.dYJ(w,d))},
bJv(d){if(this.as||!this.db.E(0,d))return
this.a.anf(new A.Uk("MISSING_DATA_BINDING","Data binding path '"+d+"' does not exist in the data model; it resolves to null.",d))},
bJw(){var w,v=this
if(v.ax)return
v.ax=!0
w=v.a
w.pA(A.CG("MAX_NODES_EXCEEDED",null,null,"NodeResolver exceeded maximum active node count of "+v.b+".",null,w.a))},
afB(){var w=this
if(w.ch!==0||w.ay||w.as||w.at)return
w.bIJ()
w.bOF()},
bIJ(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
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
i.a1J(s)
if(!h.k(0,t)||q.a!==r)u=!0}if(!u&&q.a===w)break}}finally{i.ay=!1}},
bOF(){var w,v=this
if(v.ch!==0||v.ay||v.as||v.at)return
w=v.x
w.HD(new A.br0(v),!0)
if(w.a===0)v.ax=!1
else if(!v.ax)v.bJw()},
a_4(d){var w,v,u,t=this.$ti.i("q<j3<1>>"),s=C.a([],t),r=C.a([d],t)
for(t=this.d;r.length!==0;){w=r.pop()
v=t.h(0,w)
if(v==null)continue
s.push(w)
u=v.z
D.c.v(r,new C.bn(u,C.N(u).i("bn<2>")))}return s},
p(){var w=this
if(w.as)return
if(w.CW!==0){w.at=!0
return}w.as=!0
w.at=!1
A.Cq(new A.br4(w))},
adA(){var w,v=this
if(v.Q!=null||v.as||v.at)return
w=v.bCf(v.a.y,"/",B.dEk,null)
if(w.Q||!v.d.V(0,w))return
v.Q=v.d.h(0,w)
v.c.mc(0,w)},
bCS(d){var w,v,u,t,s,r=this
if(r.as)return
t=r.a
s=d.a
if(t.Q.a.h(0,s)==null)return;++r.ch
try{if(s===t.y)r.adA()
w=r.w.H(0,s)
if(w!=null)for(t=w,t=t.gS(t),s=r.d;t.t();){v=t.gC(t)
u=s.h(0,v)
if(u!=null&&!v.Q)r.a1J(u)}}finally{--r.ch
r.afB()}},
bCT(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
if(j.as)return
q=j.cx
q.d1(q,new A.bqY(d))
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
if(k!=null)J.bi(w,k)
else v=!0}++j.ch
try{if(v&&j.Q!=null){q=j.a
o=q.Q.a
u=o.h(0,d)
if(u==null||j.Q.f!==u){t=j.Q.a
j.Q=null
j.c.mc(0,null)
j.Pe(t)
if(o.h(0,q.y)!=null)j.adA()}}for(q=w,q=C.dd(q,q.r,C.N(q).c),o=q.$ti.c;q.t();){k=q.d
s=k==null?o.a(k):k
r=n.h(0,s)
if(r!=null&&!s.Q)j.a1J(r)}}finally{--j.ch
j.afB()}},
aFD(d,e,f,g,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.a,h=i.Q.a.h(0,d)
if(h==null){s=j.aHO(j.aGV(d,e,B.QS,a1),f,a1,g,B.z6)
if(g!=null){j.w.bo(0,d,new A.bqO(j)).E(0,g)
i=j.d.h(0,g)
if(i!=null)i.Q.E(0,d)}return s.a}w=null
try{w=i.ri(h.c)}catch(p){i=C.a2(p)
if(i instanceof A.zH){v=i
j.aiV("UNKNOWN_CATALOG",d,e,v.a)
i=h.b
return j.aHP(j.aip(d,e,B.QT,A.zo(new A.bqP(h),x.b),a1,i),h,f,a1,g,B.z6).a}else throw p}o=w.x.h(0,h.b)
if(o==null){j.aiV("UNKNOWN_COMPONENT_TYPE",d,e,"Component '"+d+"' has type '"+h.b+"', which is not in catalog '"+w.a+"'.")
i=h.b
return j.aHP(j.aip(d,e,B.QT,A.zo(new A.bqQ(h),x.b),a1,i),h,f,a1,g,B.z6).a}j.cx.H(0,new C.X(d,e))
n=w.c9Z(h.b)
n.toString
u=n
if(g==null)n=null
else{n=g.y
n=n==null?null:n.c}t=new A.b7f(i,h,A.eJW(i,e,A.elH(i),a0,j.gbJs(),j.gbJu(),n))
n=A.e0D(A.e7U(d,e,a1),d,h.b,e,B.mq,o,B.ny,A.zo(new A.bqR(h),x.b),j.$ti.c)
n.y=t
s=j.aiK(n,h,f,a0,a1,g,w.gaq4().aRi(h.b))
r=null
try{i=t
n=u
m=x.N
l=new A.awe(i,n,C.a([],x.u),C.H(m,x.lQ))
k=i.a
i=i.b
w=k.ri(i.c)
k=w.gaaV()
l.d=A.esI(n,w.gK3(),k)
i=A.eoG(l.bLL(n),w.aow(i.b))
l.c!==$&&C.c0()
l.c=i
m=A.qY(C.H(m,x.z),null,x.P)
l.e!==$&&C.c0()
l.e=m
l.w6()
r=l}catch(p){j.Pe(s.a)
throw p}if(!j.as){i=j.d.h(0,s.a)
n=s
n=i==null?n!=null:i!==n
i=n}else i=!0
if(i){r.p()
return s.a}s.x=r
q=null
try{i=r.e
i===$&&C.f()
q=i.abQ(new A.bqS(j,s))}catch(p){r.p()
j.Pe(s.a)
throw p}if(!j.as){i=j.d.h(0,s.a)
n=s
n=i==null?n!=null:i!==n
i=n}else i=!0
if(i){q.$0()
r.p()}else s.y=q
return s.a},
bCf(d,e,f,g){return this.aFD(d,e,f,g,null,1)},
bjv(d){var w,v
try{w=this.a.ri(d.c).x.h(0,d.b)
return w}catch(v){if(C.a2(v) instanceof A.zH)return null
else throw v}},
aip(d,e,f,g,h,i){return A.e0D(A.e7U(d,e,h),d,i,e,B.mq,null,f,g,this.$ti.c)},
aGV(d,e,f,g){return this.aip(d,e,f,null,g,"Placeholder")},
aiK(d,e,f,g,h,i,j){var w=this,v=d.f===B.Gp?w.cx.h(0,new C.X(d.b,d.d)):null,u=w.$ti,t=new A.aiP(d,f,h,i,j,e,g,v,C.H(x.U,u.i("j3<1>")),C.au(x.N),u.i("aiP<1>"))
w.d.m(0,d,t)
w.e.m(0,f,d)
w.f.bo(0,d.b,new A.bqZ(w)).E(0,d)
return t},
aHO(d,e,f,g,h){return this.aiK(d,null,e,null,f,g,h)},
aHP(d,e,f,g,h,i){return this.aiK(d,e,f,null,g,h,i)},
biJ(d,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.e.h(0,a1)
if(g.byw(d,a0,a2)){u=e!=null
t=!1
if(u)if(!e.Q)if(!g.r.k(0,e))if(e.f!==B.ny){t=g.d.h(0,e)
t=(t==null?f:t.c)===a3}if(t)return e
s=u&&!e.Q?g.a_4(e):B.abP
r=new C.R(s,new A.bqH(g),C.a_(s).i("R<1>")).gD(0)
u=g.r
if(g.d.a-u.a-r>=g.b)return f
t=C.a([],g.$ti.i("q<j3<1>>"))
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.I)(s),++p){o=s[p]
if(u.E(0,o))t.push(o)}w=t
try{g.aiV("CYCLIC_REFERENCE",d,a0,"Component '"+d+"' at '"+a0+"' is referenced by one of its own descendants; rendering a placeholder instead.")
t=g.aHO(g.aGV(d,a0,B.Gp,a3),a1,a3,a2,B.z6)
return t.a}catch(n){u.kQ(w)
throw n}}u=e!=null
if(u&&!e.Q&&!g.r.k(0,e)){m=g.a.Q.a.h(0,d)
t=m==null
l=t?f:g.bjv(m)
k=!1
if(e.b===d)if(e.d===a0){q=g.d
j=q.h(0,e)
if((j==null?f:j.c)===a3){j=e.f
i=j===B.ny
if(i){h=q.h(0,e)
h=(h==null?f:h.r)==a4}else h=!0
if(h)if(!i)if(!(t&&j===B.QS))if(!t)if(l==null)if(j===B.QT){t=q.h(0,e)
t=(t==null?f:t.f)===m}else t=k
else t=k
else t=k
else t=!0
else if(!t)if(e.c===m.b){t=q.h(0,e)
t=(t==null?f:t.f)===m}else t=k
else t=k
else t=k}else t=k
k=t}if(k){if(e.f===B.QS){g.w.bo(0,d,new A.bqI(g)).E(0,a2)
u=g.d.h(0,a2)
if(u!=null)u.Q.E(0,d)}return e}}s=u&&!e.Q?g.a_4(e):B.abP
r=new C.R(s,new A.bqJ(g),C.a_(s).i("R<1>")).gD(0)
u=g.r
if(g.d.a-u.a-r>=g.b)return f
t=C.a([],g.$ti.i("q<j3<1>>"))
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.I)(s),++p){o=s[p]
if(u.E(0,o))t.push(o)}v=t
try{t=g.aFD(d,a0,a1,a2,a4,a3)
return t}catch(n){u.kQ(v)
throw n}},
byw(d,e,f){var w,v=this.d,u=f
while(u!=null){if(u.b===d&&u.d===e)return!0
w=v.h(0,u)
u=w==null?null:w.d}return!1},
bjd(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=a5.z,a3=a2.a,a4=C.au(x.U)
if(a3===0)return a4
w=new A.bqM(C.H(x.ot,x.S),a5,a2,a4,a3)
for(v=J.dl(a5.e),v=v.gS(v),u=a5.a.d,t=x.f,s=x.j;v.t();){r=v.gC(v)
q=r.a
p=a6.h(0,q)
o=r.b
if(o instanceof A.wq){if(typeof p=="string"&&p.length!==0)if(w.$3(new C.aH(q,a1,a1),p,u))return a4
continue}if(o instanceof A.w1){if(!s.b(p))continue
r=J.P(p)
n=r.gD(p)>1e4?1e4:r.gD(p)
for(m=0;m<n;++m){l=r.h(p,m)
if(l instanceof A.nG){if(w.$3(new C.aH(q,l.c,a1),l.a,l.b))return a4}else if(typeof l=="string"&&l.length!==0)if(w.$3(new C.aH(q,a1,a1),l,u))return a4}continue}r=o instanceof A.DK
k=a1
j=a1
if(r){i=o.gbW(0)
h=o.b
j=h
k=i}if(r){if(!s.b(p))continue
r=J.P(p)
n=r.gD(p)>1e4?1e4:r.gD(p)
for(m=0;m<n;++m){l=r.h(p,m)
if(j&&typeof l=="string"&&l.length!==0){if(w.$3(new C.aH(q,m,a1),l,u))return a4
continue}if(!t.b(l))continue
for(g=C.N(k),f=new C.q_(k,k.r,g.i("q_<1>")),f.c=k.e,e=J.P(l),g=g.c;f.t();){d=f.d
if(d==null)d=g.a(d)
a0=e.h(l,d)
if(typeof a0=="string"&&a0.length!==0)if(w.$3(new C.aH(q,m,d),a0,u))return a4}}}}return a4},
a1J(d){var w=this,v=d.a
if(v.Q||w.d.h(0,v)!==d)return;++w.ch
try{w.bBh(d)}finally{--w.ch
w.afB()}},
bBh(c8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=null,c6={},c7=c8.x
if(c7==null)w=c5
else{c7=c7.e
c7===$&&C.f()
c7=c7.cl()
w=c7}if(w==null)w=B.mq
c7=x.N
v=x.X
u=C.bT(w,c7,v)
t=C.au(c7)
s=c4.$ti
r=s.i("q<j3<1>>")
q=C.a([],r)
c6.a=null
if(c8.z.a!==0&&c4.d.a>=c4.b){p=c4.bjd(c8,u)
o=C.H(c7,x.S)
for(n=c8.z,n=new C.bw(n,C.N(n).i("bw<1,2>")).gS(0),m=c4.r;n.t();){l=n.d
k=l.a
if(p.k(0,k)){j=k.a[1].a
k=o.h(0,j)
o.m(0,j,(k==null?0:k)+1)}else for(k=c4.a_4(l.b),i=k.length,h=0;h<k.length;k.length===i||(0,C.I)(k),++h){g=k[h]
if(m.E(0,g))q.push(g)}}c6.a=o}f=C.H(x.U,s.i("j3<1>"))
s=x.S
e=C.H(c7,s)
c6.b=!1
d=new A.bqV(c6,c8,e)
a0=new A.bqX(c6,c4,C.H(x.ot,s),c8,f,q,e)
for(s=J.dl(c8.e),s=s.gS(s),n=c8.a,m=n.d,k=x.f,i=x.j;s.t();){a1=s.gC(s)
a2=a1.a
a3=u.h(0,a2)
a4=a1.b
if(a4 instanceof A.wq){if(typeof a3=="string"&&a3.length!==0){a5=a0.$3(new C.aH(a2,c5,c5),a3,m)
if(a5!=null)u.m(0,a2,a5)
else u.H(0,a2)}continue}if(a4 instanceof A.w1){if(!i.b(a3))continue
a1=J.P(a3)
a6=a1.gD(a3)>1e4?1e4:a1.gD(a3)
a7=[]
for(a8=0;a8<a6;++a8){a9=a1.h(a3,a8)
if(a9 instanceof A.nG){b0=a9.c
a5=a0.$4$index(new C.aH(a2,b0,c5),a9.a,a9.b,b0)
if(a5==null){if(d.$1(a2))break
continue}a7.push(a5)}else if(typeof a9=="string"&&a9.length!==0){a5=a0.$3(new C.aH(a2,c5,c5),a9,m)
if(a5==null){if(d.$1(a2))break
continue}a7.push(a5)}else a7.push(a9)}u.m(0,a2,a7)
continue}a1=a4 instanceof A.DK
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
if(b1&&typeof a9=="string"&&a9.length!==0){a5=a0.$3(new C.aH(a2,a8,c5),a9,m)
if(a5==null){if(d.$1(a2))break
continue}b5.push(a5)
continue}if(!k.b(a9)){b5.push(a9)
continue}for(b0=C.N(b4),b6=new C.q_(b4,b4.r,b0.i("q_<1>")),b6.c=b4.e,b7=J.P(a9),b0=b0.c,a7=c5;b6.t();){b8=b6.d
if(b8==null)b8=b0.a(b8)
b9=b7.h(a9,b8)
if(typeof b9=="string"&&b9.length!==0){if(a7==null)a7=C.bT(a9,c7,v)
a5=a0.$3(new C.aH(a2,a8,b8),b9,m)
if(a5!=null)a7.m(0,b8,a5)
else a7.H(0,b8)}}b5.push(a7==null?a9:a7)}u.m(0,a2,b5)}}if(c4.d.h(0,n)!==c8){c4.r.kQ(q)
return}v=c4.x
if(c6.b)v.E(0,n)
else v.H(0,n)
c0=C.a([],r)
for(v=c8.z,v=new C.bw(v,C.N(v).i("bw<1,2>")).gS(0);v.t();){c1=v.d
s=f.h(0,c1.a)
r=c1.b
if(s===r)continue
c0.push(r)
if(r.f!==B.ny)t.E(0,r.b)}for(v=C.dd(t,t.r,t.$ti.c),s=f.$ti.i("bn<2>"),r=v.$ti.c,m=c8.Q,k=c4.w;v.t();){i=v.d
if(i==null)i=r.a(i)
if(!new C.bn(f,s).aP(0,new A.bqW(c4,i))){c2=k.h(0,i)
if(c2!=null){c2.H(0,n)
if(c2.gae(c2))k.H(0,i)}m.H(0,i)}}c8.z=f
c3=n.r.cl()
c7=C.G(new C.bs(u,C.N(u).i("bs<1>")),c7)
v=c7.length
s=J.P(c3)
h=0
for(;h<c7.length;c7.length===v||(0,C.I)(c7),++h){a2=c7[h]
u.m(0,a2,A.dTh(s.h(c3,a2),u.h(0,a2)))}n.b_x(new C.mb(u,x.bj))
if(!n.Q)c4.bAI(u)
for(c7=c0.length,h=0;h<c0.length;c0.length===c7||(0,C.I)(c0),++h)c4.Pe(c0[h])},
bAI(d){new A.bqU(this).$2(d,"")},
aeX(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
if(d.Q)return
w=l.d.H(0,d)
l.r.H(0,d)
l.x.H(0,d)
if(w==null)return
v=w.z
u=C.G(new C.bn(v,C.N(v).i("bn<2>")),l.$ti.i("j3<1>"))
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
if(s.gae(s))v.H(0,t)}for(v=w.Q,v=C.dd(v,v.r,C.N(v).c),q=l.w,p=v.$ti.c;v.t();){o=v.d
if(o==null)o=p.a(o)
n=q.h(0,o)
if(n!=null){n.H(0,d)
if(n.gae(n))q.H(0,o)}}if(e&&d.f===B.Gp)if(!(r&&s.aP(0,new A.bqT(l,d)))&&l.cx.h(0,new C.X(t,d.d))==w.w)l.cx.H(0,new C.X(t,d.d))
for(v=u.length,m=0;m<u.length;u.length===v||(0,C.I)(u),++m)l.aeX(u[m],e)
d.p()},
Pe(d){return this.aeX(d,!0)}}
A.lG.prototype={
ga_Q(){return B.f4T},
u(d,e){if(e==null)return!1
if(!(e instanceof A.lG))return!1
if(this.ga_Q()!==e.ga_Q())return!1
return A.dTs(this.a,e.a)},
gG(d){return C.aP(this.ga_Q(),A.dTt(this.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"ResolvedBinding("+C.n(this.a)+")"}}
A.a0_.prototype={
ga_Q(){return B.f56},
u(d,e){if(e==null)return!1
if(!(e instanceof A.a0_))return!1
if(this.c!==e.c)return!1
return this.b2U(0,e)},
gG(d){return C.aP(A.lG.prototype.gG.call(this,0),this.c,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"WritableBinding("+C.n(this.a)+", path: "+this.c+")"}}
A.bcL.prototype={}
A.bAU.prototype={
c0M(d){var w,v,u,t=d.b,s=t.a
if(!this.d.V(0,s))return
w=t.c
if(w!=null){v=w.b
u=A.et4(w.a)
if(u==null)u=B.asa
this.ajk(s,A.p7(v,u,null,null,w.aE(),s,null))
return}this.bL1(s,t.b)},
Ux(d,e,f){return this.c0P(d,e,f)},
c0P(d,e,f){var w=0,v=C.l(x.j5),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Ux=C.h(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:k=e
j=d.c
i=null
t=4
w=7
return C.b(r.ajj(d,f,k),$async$Ux)
case 7:i=a0
t=2
w=6
break
case 4:t=3
h=s.pop()
m=C.a2(h)
if(m instanceof A.p6){q=m
i=new A.GX(j,null,new A.Uh(q.f.c,q.a))}else{p=m
o=p instanceof A.hU?p.a:J.a3(p)
m=J.aq(o)===0?y.X:o
i=new A.GX(j,null,new A.Uh("EXECUTION_ERROR",m))}w=6
break
case 3:w=2
break
case 6:l=new A.aBt(i,d.a)
w=8
return C.b(r.a_N(l),$async$Ux)
case 8:u=l
w=1
break
case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$Ux,v)},
ajj(d,e,f){return this.boA(d,e,f)},
boA(d,e,f){var w=0,v=C.l(x.p6),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h
var $async$ajj=C.h(function(a0,a1){if(a0===1)return C.i(a1,v)
for(;;)switch(w){case 0:h={}
if(t.r)throw C.y(A.p7("RpcHandler is disposed.",B.as9,null,null,null,null,null))
q=d.b
if(q!=null)p=e==null||e.a!==q
else p=!1
if(p)throw C.y(A.p7("Surface not found: "+q,B.jK,null,null,null,null,null))
s=null
try{s=A.Wv(d.d)}catch(g){h=C.a2(g)
if(h instanceof A.hU){r=h
throw C.y(A.p7(r.a,B.jK,null,null,null,null,null))}else throw g}n=s.a
m=t.bJN(s.d,n,e)
q=m.f.c
p=d.a
if(!A.GB(q,p)){h=q
throw C.y(A.p7("Catalog '"+m.a+"' protocol version '"+h+"' does not match message protocol version '"+p+"'.",B.jK,null,null,null,null,null))}l=m.y.h(0,n)
if(l==null)throw C.y(A.p7("Function not found: "+n,B.jK,null,null,null,null,null))
t.ayb(l,n,f)
t.biA(s.b,e,m,f)
h.a=h.b=null
q=t.bln(e,m,p,f,new A.bAY(h))
k=A.a6o(q.a,q.b,q.x,q.w,q.r,q.as,q.at,q.Q,q.c,!0,q.ay,q.d,q.e,q.z,new A.bB2(m,e),q.y,q.f).SI(m.a,A.Vc(m))
j=t.bJM(s.b,k,new A.bAZ(h),new A.bB_(h))
i=A.dYj(m,l,j)
q=J.P(i)
if(q.gby(i))throw C.y(A.p7("Invalid function arguments for '"+n+"': "+q.dL(i,new A.bB0(),x.N).a3(0,"; "),B.jK,null,null,null,null,null))
h.a=h.b=null
u=t.a16(d.c,l,j,k,new A.bB1(h))
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$ajj,v)},
ayb(d,e,f){var w=null,v=A.p7("Function '"+e+y.Y,B.jK,w,w,w,w,w)
throw C.y(v)},
biA(d,e,f,g){var w,v,u,t,s,r,q=null,p=C.a([],x.iR),o=C.N(d).i("bn<2>")
o=C.G(new C.bn(d,o),o.i("K.E"))
w=C.a_(o).i("ei<1>")
o=new C.ei(o,w)
o=new C.b0(o,o.gD(0),w.i("b0<at.E>"))
w=w.i("at.E")
while(o.t()){v=o.d
p.push(new C.ajO(0,v==null?w.a(v):v))}for(u=!1;p.length!==0;){t=p.pop()
o=t.a
if(o>1000){u=!0
continue}s=this.by2(t.b,e,f,g)
for(w=J.P(s),r=w.gD(s)-1,++o;r>=0;--r)p.push(new C.ajO(o,w.h(s,r)))}if(u)throw C.y(A.p7(y.o,B.zo,q,q,q,q,q))},
by2(d,e,f,g){var w,v,u,t,s,r
if(x.j.b(d))return d
w=x.f
if(!w.b(d))return D.kx
v=J.P(d)
u=v.h(d,"@call")
if(typeof u=="string"){if(!D.b.O(u,"@")){t=this.bJU(d,e,f)
s=t==null?null:t.y.h(0,u)
if(s!=null)this.ayb(s,u,g)}r=v.h(d,"args")
if(w.b(r))return J.ka(J.hp(r))
return r!=null?[r]:D.kx}return J.ka(v.gev(d))},
bJU(d,e,f){var w,v="catalogId",u=null,t=J.P(d),s=t.h(d,v)
if(t.V(d,v)&&s!=null&&typeof s!="string")return u
if(typeof s=="string"){if(f.a===s)return f
t=e==null
w=t?u:e.c.h(0,s)
if(w==null){if(t)w=u
else{w=e.b
w=w==null?u:w.a}if(w===s)t=t?u:e.b
else t=u}else t=w
return t}return e!=null?e.b:f},
bJM(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="An argument of the function call could not be resolved."
try{w=C.H(x.N,x.z)
for(p=new C.bw(d,C.N(d).i("bw<1,2>")).gS(0);p.t();){o=p.d
o.toString
v=o
J.bm(w,v.a,e.RO(v.b,0))
if(g.$0()!=null)break}n=g.$0()
u=n==null?f.$0():n
if(u!=null){t=u.a
p=J.bG(t)?j:t
o=g.$0()!=null?B.jK:B.zo
o=A.p7(p,o,u,k,k,k,k)
throw C.y(o)}return w}catch(m){p=C.a2(m)
if(p instanceof A.p6)throw m
else{s=p
l=g.$0()
r=l==null?A.dVt(s):l
q=r instanceof A.hU?r.a:J.a3(r)
p=J.bG(q)?j:q
o=A.dHK(r)?B.jK:B.zo
throw C.y(A.p7(p,o,r,k,k,k,k))}}},
a16(d,e,f,g,h){return this.byl(d,e,f,g,h)},
byl(d,e,f,g,a0){var w=0,v=C.l(x.p6),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$a16=C.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
r=e.a6V(f,g)
w=x._.b(r)?7:8
break
case 7:w=9
return C.b(r,$async$a16)
case 9:r=a2
case 8:if(x.a.b(r)){l=r
r=l.gB(l)}q=a0.$0()
if(q!=null){p=q.a
l=J.bG(p)?y.X:p
l=A.p7(l,B.jK,q,null,null,null,null)
throw C.y(l)}l=r
u=new A.GX(d,l,null)
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
l=C.a2(h)
if(l instanceof A.p6)throw h
else{o=l
j=a0.$0()
n=j==null?A.dVt(o):j
m=n instanceof A.hU?n.a:J.a3(n)
l=J.bG(m)?y.X:m
i=A.dHK(n)?B.jK:B.zo
throw C.y(A.p7(l,i,n,null,null,null,null))}w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$a16,v)},
bJN(d,e,f){var w,v,u,t,s,r,q=null
if(d!=null){w=f==null?q:f.c.h(0,d)
v=w==null
u=v?q:w.y.h(0,e)
if(u!=null){w.toString
return w}for(t=this.a,s=t.$ti,t=new C.b0(t,t.gD(0),s.i("b0<aU.E>")),s=s.i("aU.E");t.t();){r=t.d
if(r==null)r=s.a(r)
if(r.a===d)return r}if(!v)return w
throw C.y(A.p7("Catalog not found: "+d,B.jK,q,q,q,q,q))}throw C.y(A.p7("No catalog available for function resolution.",B.jK,q,q,q,q,q))},
bln(d,e,f,g,h){var w,v,u
if(d!=null){w=d.z
v=A.b0b(d.x)
return A.dYX(w,new A.bAV(d),"/",new A.bAW(e,d),!1,h,v)}w=A.dZ0()
v=A.Vc(e)
u=A.b0b(f)
if(u==null)u=B.bT
return A.dYX(w,v,"/",new A.bAX(e),!1,h,u)},
a_N(d){return this.bnB(d)},
bnB(d){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$a_N=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
if(o==null){w=1
break}t=4
q=o.$1(d)
w=7
return C.b(x.B.b(q)?q:C.dc(q,x.H),$async$a_N)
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
bVq(d){var w,v,u=null,t=this.d,s=C.G(new C.bs(t,C.N(t).i("bs<1>")),x.N),r=s.length,q="Pending calls for surface '"+d+"' were cancelled.",p=0
for(;p<s.length;s.length===r||(0,C.I)(s),++p){w=s[p]
v=t.h(0,w)
if((v==null?u:v.b)===d)this.ajk(w,new A.p6(B.rH,u,q,"CANCELLED",u,u,w))}},
fn(d){var w,v,u,t,s=this
if(s.r)return
s.r=!0
w=s.d
w=C.G(new C.bs(w,C.N(w).i("bs<1>")),x.N)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,C.I)(w),++u){t=w[u]
s.ajk(t,new A.p6(B.rH,null,"Call '"+t+"' was cancelled because the RpcHandler was disposed.","CANCELLED",null,null,t))}s.c=null},
p(){return this.fn(null)},
aIW(d,e,f,g){var w,v=this.d.H(0,d)
if(v==null)return
w=v.d
if(w!=null)w.T(0)
w=v.e
if(w!=null)w.$0()
w=v.c
if(e!=null)w.iM(e,f)
else w.cM(0,g)},
ajk(d,e){return this.aIW(d,e,null,null)},
bL1(d,e){return this.aIW(d,null,null,e)}}
A.tY.prototype={}
A.D5.prototype={}
A.S3.prototype={
gbK(d){return this.b}}
A.cxl.prototype={
a4s(d,e){var w,v,u,t,s,r,q,p,o
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(this.a4s(v.gC(v),e))
return w}if(!x.f.b(d))return d
w=x.N
v=x.X
u=J.cZ(d,w,v)
t=C.H(w,v)
for(s=u.gbV(u),s=s.gS(s);s.t();){r=s.gC(s)
q=r.a
if(q!=="$ref")t.m(0,q,this.a4s(r.b,e))}p=u.h(0,"$ref")
if(typeof p!="string")return t
o=this.bxb(p,e)
if(o==null)return t
w=C.H(w,v)
w.m(0,"$ref","#/$defs/"+o)
w.v(0,t)
return w},
bxb(d,a0){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Unresolvable schema reference: '",j="CATALOG_ERROR",i=D.b.ck(d,"#"),h=i<0,g=h?d:D.b.Z(d,0,i),f=h?"":D.b.aC(d,i+1),e=m.bn5(g,a0)
if(e==null)return l
if(f.length===0||f==="/")throw C.y(A.kF(k+d+"'",l,l,j,l,l))
h=e.b
w=h+f
v=m.e
u=v.h(0,w)
if(u!=null)return u
t=A.a3l(e.a,f)
s=x.f
if(!s.b(t)&&g.length===0&&h==="catalog"&&D.b.O(f,"/$defs/")){r=m.b
h=J.bG(r)
if(h)return l
q=new A.S3(r,"commonTypes")
t=A.a3l(r,f)}else q=e
h=!s.b(t)
if(h&&B.dMa.k(0,f))return l
p=m.c
if(h&&q.b==="commonTypes"&&p!=null){q=new A.S3(p,"fallbackCommonTypes")
t=A.a3l(p,f)}if(!s.b(t))throw C.y(A.kF(k+d+"'",l,l,j,l,l))
o=m.blM(w)
v.m(0,w,o)
h=m.d
h.m(0,o,l)
v=x.N
s=x.X
n=C.ca(J.cZ(t,v,s),v,s)
n.H(0,"$id")
n.H(0,"$schema")
h.m(0,o,m.a4s(n,q))
return o},
bn5(d,e){var w,v
if(d.length===0)return e
if(D.b.cL(d,"common_types.json")){w=this.b
v=J.bG(w)
return v?null:new A.S3(w,"commonTypes")}if(D.b.cL(d,"catalog.json"))return new A.S3(this.a,"catalog")
return null},
blM(d){var w,v,u=C.V("[^A-Za-z0-9]+",!0,!1,!1,!1),t=C.a7(d,u,"_")
u=this.d
if(!u.V(0,t))return t
for(w=2;;++w){v=t+w
if(!u.V(0,v))return v}}}
A.a_L.prototype={
n(d){var w=this
return"ValidationConfig(allowOrphanComponents: "+w.a+", allowDanglingReferences: "+w.b+", allowMissingRoot: "+w.c+", allowUnknownElements: "+w.d+", targetVersion: null, allowedMessages: null, rootId: "+C.n(w.r)+", maxDepth: null, maxExpandedNodes: null)"}}
A.XQ.prototype={
aWH(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e="invalid_value",d="' must be a valid UAX #31 identifier",a0="/component",a1="@catalogId",a2="catalogId",a3="metadata",a4="accessibility",a5=A.bsM(a6)
a5.toString
x.G.a(a5)
w=J.P(a5)
v=w.h(a5,"id")
u=f.e
if(u&&typeof v=="string"&&!A.x2(v,!1))A.AZ("/id",e,"Component id '"+v+d)
t=w.h(a5,"component")
if(typeof t!="string")A.AZ(a0,"missing_field","Component '"+C.n(v)+"' does not name a component type.")
if(u&&!A.x2(t,!1))A.AZ(a0,e,"Component type '"+t+d)
if(u){if(w.V(a5,a1)){s=w.h(a5,a1)
if(typeof s!="string"||s.length===0)A.AZ("/@catalogId",e,"Component '"+C.n(v)+"' has an invalid '@catalogId'.")}if(!f.a.a6g(t).k(0,a2)&&w.V(a5,a2)&&typeof w.h(a5,a2)!="string")A.AZ("/catalogId",e,"Component '"+C.n(v)+"' has a non-string 'catalogId'.")}r=u?f.a.a6g(t):D.q
q=u&&f.a.aow(t)
if(u){A.erf(a5,r,v)
A.erc(a5,r,v)}p=f.gbK0().h(0,t)
o=p==null
if(o&&!f.d.d)A.AZ(a0,e,"Catalog '"+f.a.a+"' declares no component named '"+t+"'.")
if(u&&!o&&!q&&w.V(a5,"@checks"))A.AZ("/@checks","extra_forbidden","Component '"+C.n(v)+"' ("+t+") does not support '@checks' in catalog '"+f.a.a+"'.")
n=o?D.q:A.erh(p)
m=o||q
if(u){l=C.a(["id","component","@catalogId"],x.s)
if(!r.k(0,a2))l.push(a2)
l.push("@metadata")
if(!r.k(0,a3))l.push(a3)
l.push("@accessibility")
if(!r.k(0,a4))l.push(a4)
if(m)l.push("@checks")
if(m&&!r.k(0,"checks"))l.push("checks")
k=l}else k=B.cz6
l=C.H(x.N,x.X)
for(j=w.gbV(a5),j=j.gS(j);j.t();){i=j.gC(j)
h=i.a
if(!D.c.k(k,h))l.m(0,h,i.b)}if(u){j=w.h(a5,a1)
if(j==null){w=r.k(0,a2)?null:w.h(a5,a2)
g=w}else g=j}else g=null
f.SB(l,"",g,v,!0)
if(o){if(u)f.aN7(a5,r,v,!0,g)
return}w=f.a
A.e11(A.aBT(A.ern(p,k,l),l,!0),"Component '"+C.n(v)+"' does not match the '"+t+"' schema in catalog '"+w.a+"'","")
f.biF(l,n,p,v,t)
if(u){for(w=new C.o4(A.aqu(a5,J.w(A.dUa(w),t)).a());w.t();){u=w.b
o=u.a
if(!A.x2(o,!1)){u=u.b
l=C.a7(u,"~","~0")
A.AZ("/"+C.a7(l,"/","~1"),e,"Component '"+C.n(v)+"' references invalid component id '"+o+"' at '"+u+"': component ids must be valid UAX #31 identifiers")}}f.aN7(a5,r,v,q,g)}},
biF(d,e,f,g,h){var w,v,u,t,s=this,r="extra_forbidden",q=") has unknown property '"
if(!s.e)for(w=new C.il(d,d.r,d.e),v=s.a.a;w.t();){u=w.d
if(B.dM_.k(0,u)&&!e.k(0,u)){t=C.a7(u,"~","~0")
A.AZ("/"+C.a7(t,"/","~1"),r,"Component '"+C.n(g)+"' ("+h+q+u+"' in catalog '"+v+"'.")}}if(s.d.d||e.gae(e)||J.A(J.w(f,"additionalProperties"),!0))return
for(w=new C.il(d,d.r,d.e),v=s.a.a;w.t();){u=w.d
if(!e.k(0,u)){t=C.a7(u,"~","~0")
A.AZ("/"+C.a7(t,"/","~1"),r,"Component '"+C.n(g)+"' ("+h+q+u+"' in catalog '"+v+"'.")}}},
aN7(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m=C.a([B.arx],x.m_)
if(!e.k(0,"accessibility"))m.push(B.dxy)
m.push(B.arz)
if(!e.k(0,"metadata"))m.push(B.dzc)
if(g)m.push(B.ary)
if(g&&!e.k(0,"checks"))m.push(B.dxX)
for(w=m.length,v=J.d6(d),u=0;u<m.length;m.length===w||(0,C.I)(m),++u){t=m[u]
s=t.a
r=null
q=t.b
r=q
p=s
if(!v.V(d,p))continue
o=v.h(d,p)
if(r==="accessibility"||r==="checks")this.SB(o,"/"+C.n(p),h,f,!0)
t=this.gbK1().h(0,r)
t.toString
n=C.n(p)
A.e11(A.aBT(t,o,!0),"Component '"+C.n(f)+"' has an invalid '"+n+"'","/"+n)
if(r==="metadata")A.erk(o,p,f)}},
cbs(d,e,f,g){var w=A.bsM(e)
w.toString
return this.ae6(d,x.G.a(w),f,g,f!=null)},
aWI(d){var w,v,u=null,t="VALIDATION_FAILED",s=J.P(d),r=s.h(d,"@call")
if(typeof r!="string")throw C.y(A.cG("A function call has no string '@call'.",u,t,B.aF,u,u,u))
this.a.y.h(0,r)
for(s=J.aj(s.gbW(d));s.t();){w=s.gC(s)
v=B.asY.k(0,w)
if(v)continue
throw C.y(A.cG("Function call '"+r+"' has no field '"+C.n(w)+"'. Its fields are: "+B.asY.a3(0,", ")+".",u,t,B.aF,u,u,u))}},
ae6(d,e,f,g,h){var w,v,u,t,s=this,r=null,q="VALIDATION_FAILED",p=f==null?"":"In component '"+C.n(f)+"': ",o=s.gbK2().h(0,d)
if(o==null){if(s.d.d)return
w=p+"Unrecognized function '"+d+"': Catalog '"+s.a.a+"' declares no function named '"+d+"'."
v=C.a([],x.w)
if(g!=null&&D.b.gby(g))v.push(A.MD("unrecognized_function",w,g,r))
throw C.y(A.cG(w,r,q,v,r,g,r))}v=!1
if(s.e)if(h){if(s.a.y.h(0,d)==null)v=r
else v=B.VD
v=v===B.VC}if(v){w=p+("Function '"+d+y.P)
v=C.a([],x.w)
if(g!=null&&D.b.gby(g))v.push(A.MD("invalid_function_call",w,g,r))
throw C.y(A.cG(w,r,q,v,r,g,r))}u=A.aBT(o,e,!0)
v=J.P(u)
if(v.gby(u)){t=A.e10(u,g!=null&&g.length!==0?g+"/args":"/args")
throw C.y(A.cG(p+"Call to '"+d+"' does not match the argument schema in catalog '"+s.a.a+"': "+v.dL(u,new A.bsJ(),x.N).a3(0,"; "),r,q,t,r,g,r))}},
cbt(d){return},
bik(d,e,f){var w,v=null,u="VALIDATION_FAILED",t="' must be a valid UAX #31 identifier",s=J.P(e)
if(s.gD(e)>1000)throw C.y(A.cG("Function call '"+d+y.W,v,u,B.aF,v,f,v))
if(!this.e)return
if(!A.x2(d,!0))throw C.y(A.cG("Function name '"+d+t,v,u,B.aF,v,f,v))
for(s=J.aj(s.gbW(e));s.t();){w=s.gC(s)
if(!A.x2(w,!0))throw C.y(A.cG("Function argument '"+w+"' in function '"+d+t,v,u,B.aF,v,f+"/args/"+A.azw(w),v))}},
SB(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
if(x.j.b(d)){for(w=J.P(d),v=e+"/",u=0;u<w.gD(d);++u)j.SB(w.h(d,u),v+u,f,g,h)
return}w=x.f
if(!w.b(d))return
v=x.N
t=x.X
s=J.cZ(d,v,t)
r=j.e
if(r)for(q=J.aj(s.gbW(s));q.t();){p=q.gC(q)
o=$.ei6()
if(o.b.test(p)&&!B.Hc.k(0,p))throw C.y(A.cG(y.J+p+y.R+B.Hc.a3(0,", ")+y.C+p+"').",i,"INVALID_RESERVED_KEY",B.aF,i,e+"/"+A.azw(p),i))}if(e.length===0)n=i
else n=s.h(0,r?"@call":"call")
if(typeof n=="string"&&n.length!==0){m=s.h(0,"args")
A:{if(m==null){w=B.mq
break A}if(w.b(m)){w=J.cZ(m,v,t)
break A}w=C.aF(A.cG("Call to '"+n+"' passes 'args' that is not an object (got "+J.b8(m).n(0)+").",i,"VALIDATION_FAILED",B.aF,i,e+"/args",i))}l=s.h(0,"catalogId")
k=!r||A.ebE(l,j.a.a,f==null)
j.bik(n,w,e)
for(v=w.gbV(w),v=v.gS(v),t=e+"/args/";v.t();){q=v.gC(v)
p=q.b
q=q.a
q=C.a7(q,"~","~0")
j.SB(p,t+C.a7(q,"/","~1"),f,g,h)}if(r){if(k&&!D.b.O(n,"@"))j.ae6(n,w,g,e,h)}else j.ae6(n,w,g,e,h)
return}for(w=s.gbV(s),w=w.gS(w),v=e+"/";w.t();){t=w.gC(w)
r=t.b
t=t.a
t=C.a7(t,"~","~0")
j.SB(r,v+C.a7(t,"/","~1"),f,g,h)}},
gbK0(){var w,v,u,t,s,r,q=this,p=q.r
if(p==null){p=x.G
w=C.H(x.N,p)
for(v=q.a.gca_(),v=v.gbV(v),v=v.gS(v),u=q.c,t=q.f;v.t();){s=v.gC(v)
r=s.a
s=A.azv(A.dKV(s.b,q.gaj1(),u,t))
s.toString
w.m(0,r,p.a(s))}q.r=w
p=w}return p},
gbK2(){var w,v,u,t,s,r,q,p=this,o=p.w
if(o==null){o=x.G
w=C.H(x.N,o)
for(v=p.a.y,v=v.gbV(v),v=v.gS(v),u=p.c,t=p.f,s=p.e;v.t();){r=v.gC(v)
q=r.a
r=r.b.c
r=s?r:A.erg(r)
r=A.azv(A.dKV(r,p.gaj1(),u,t))
r.toString
w.m(0,q,o.a(r))}p.w=w
o=w}return o},
gbK1(){var w,v,u,t,s,r,q=this,p=q.x
if(p==null){p=x.G
w=C.H(x.N,p)
for(v=B.akY.gbV(B.akY),v=v.gS(v),u=q.c,t=q.f;v.t();){s=v.gC(v)
r=s.a
s=A.azv(A.dKV(s.b,q.gaj1(),u,t))
s.toString
w.m(0,r,p.a(s))}q.x=w
p=w}return p},
gaj1(){var w,v=this,u=v.y
if(u===$){w=new A.bsN(v).$0()
v.y!==$&&C.bb()
v.y=w
u=w}return u}}
A.a44.prototype={
K(){return new A.aFK()}}
A.aFK.prototype={
gb81(){var w=this.e
w===$&&C.f()
return w},
auo(){var w=this,v=A.eqP(w.a.c,x.bL)
w.d=v
w.e=A.dIp(v.c,new A.bUd(w),x.a7)},
a2(){this.a7()
this.auo()},
b4(d){var w,v=this
v.bh(d)
if(d.c!==v.a.c){v.aup()
w=v.d
w===$&&C.f()
w.p()
v.auo()}},
p(){this.aup()
var w=this.d
w===$&&C.f()
w.p()
this.a5()},
A(d){var w,v,u=null,t=this.d
t===$&&C.f()
w=t.c.cl()
t=this.a.c
v=w==null?new A.aRM(t,u):A.dPJ(w,u,u)
return new A.ad1(t,new A.a7m(u,new C.hl(v,new A.IH(t)),u),u)},
aup(){return this.gb81().$0()}}
A.aRM.prototype={
A(d){A.dZN(d)
A.eQX(d,null,new A.arr(this.c.y,null))
return D.b9}}
A.aWx.prototype={}
A.agZ.prototype={
K(){return new A.aKT(B.cua,B.abR,B.cub)}}
A.aKT.prototype={
aEu(){var w,v,u,t,s=C.a([],x.u)
for(w=this.a.f,v=w.length,u=x.G,t=0;t<w.length;w.length===v||(0,C.I)(w),++t)s.push(A.dIp(w[t].r,new A.c7T(this),u))
this.d=s},
aEv(){var w,v,u
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u)w[u].$0()},
a2(){this.a7()
this.aEu()},
b4(d){var w=this
w.bh(d)
if(!C.fo(d.f,w.a.f)){w.aEv()
w.aEu()}},
p(){this.aEv()
this.a5()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.a.c,l=C.a([],x.jO),k=C.a([],x.p)
for(w=n.a.f,v=w.length,u=x.mi,t=x.nB,s=0;s<w.length;w.length===v||(0,C.I)(w),++s){r=w[s]
q=d.y
if(q==null)q=null
else{p=C.eB(t)
q=q.a
q=q==null?null:q.mU(0,0,p,p.gG(0))}if(q==null)q=null
else{q=q.e
q.toString}u.a(q)
if(q==null)C.aF(C.on("buildChildOrNull was called outside a component builder.\nCall it with the context a ComponentWidgetBuilder receives, or a context below it in the widgets the builder returns."))
q=q.f.$2(d,r)
if(q instanceof C.m){l.push(r)
k.push(q)}}n.e=l
w=x.bl
o=C.G(new C.aa(l,A.ebo(),w),w.i("at.E"))
n.f=o
return C.dq(new A.c7U(n,m===D.F,l,o,D.c.aP(o,new A.c7V()),k))}}
A.aWM.prototype={}
A.Vj.prototype={
dw(d){return!1}}
A.a9J.prototype={}
A.jI.prototype={}
A.arr.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.arr&&e.a===this.a&&e.b==this.b},
gG(d){return C.aP(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"A2uiPendingInfo(componentId: "+this.a+", parentComponentType: "+C.n(this.b)+")"}}
A.a7m.prototype={
dw(d){return!1}}
A.Pc.prototype={
K(){return new A.aNL(C.a([],x.u))}}
A.aNL.prototype={
gbQN(){var w=this.d
w===$&&C.f()
return w},
aFE(){var w=this
w.d=A.dIp(w.a.c.r,new A.ck8(w),x.G)
w.aKQ()},
aKQ(){var w,v,u,t,s,r,q,p,o,n,m=this
m.akJ()
w=m.a.c
v=w.y
if(v==null)return
u=w.r.cl()
t=A.e8I(m.a.c,u,null)
w=x.f
if(!w.b(t))return
for(s=J.aj(J.hp(t)),r=m.e,q=v.c,p=x.X;s.t();){o=s.gC(s)
n=o instanceof A.lG?o.a:o
if(w.b(n))r.push(A.dIp(q.a34(n,0),new A.ck7(m),p))}},
akJ(){var w,v,u
for(w=this.e,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u)w[u].$0()
D.c.a6(w)},
a2(){this.a7()
this.aFE()},
b4(d){var w=this
w.bh(d)
if(d.c!==w.a.c){w.akJ()
w.aM0()
w.aFE()}},
p(){this.akJ()
this.aM0()
this.a5()},
A(d){var w=this.a,v=w.c
if(v.f!==B.ny){A.e9Q(d,v,w.d)
return D.b9}return A.eC_(d,v)},
aM0(){return this.gbQN().$0()}}
A.afI.prototype={
K(){return new A.aI_()}}
A.aI_.prototype={
p(){var w=this.d
if(w!=null)w.$0()
this.a5()},
A(d){var w,v,u=this,t={},s=u.d
if(s!=null)s.$0()
w=u.a.c
v=C.en()
t.a=!0
u.d=A.dZy(new A.bZm(t,u,v,w,d),null).$0()
return v.br()}}
A.aWD.prototype={}
A.aWY.prototype={}
A.Qk.prototype={
MS(){if(this.c==null)return
var w=$.eA
if(w.p4$===D.my)w.p1$.push(new A.bGg(this))
else this.l(new A.bGh())}}
A.ad1.prototype={
dw(d){return this.f!==d.f}}
A.pl.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.pl&&this.ab(0,e)===0},
gG(d){var w=this.gaIa()
return C.aP(w.a,w.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){var w=this.gaIa(),v=w.a,u=(v.a?v.mW(0):v).n(0),t=w.b
if(t<=0)u+=D.b.aV("0",-t)
else{v=u.length
if(v<=t)u="0."+D.b.aV("0",t-v)+u
else{v-=t
u=D.b.Z(u,0,v)+"."+D.b.aC(u,v)}}return this.a.a?"-"+u:u},
aE(){return this.n(0)},
ab(d,e){var w=A.dOi(this,e)
return w.a.a.ab(0,w.b.a)},
ag(d,e){var w=A.dOi(this,e),v=w.a
return new A.pl(v.a.ag(0,w.b.a),v.b)},
an(d,e){return this.ag(0,new A.pl(e.a.mW(0),e.b))},
aV(d,e){return new A.pl(this.a.aV(0,e.gcbW()),D.m.ag(this.b,e.gcc1()))},
Fg(d){var w,v=this.a
if(v.gDs(0)<=53){w=this.b
if(w>=0&&w<=22)return v.Fg(0)/B.a5V[w]
if(w<0&&w>=-22)return v.Fg(0)*B.a5V[-w]}return C.dFO((v.gc3z()?D.m.n(v.a8(0)):v.n(0))+"e"+-this.b)},
gaIa(){var w,v=this,u=v.d
if(u===$){w=new A.b9s(v).$0()
v.d!==$&&C.bb()
v.d=w
u=w}return u},
$ifa:1}
A.acY.prototype={
R(){return"SubdomainType."+this.b}}
A.rB.prototype={
aE(){var w,v,u,t,s,r,q=this,p=C.a([],x.ic)
for(w=q.c,v=w.length,u=x.N,t=x.K,s=0;s<w.length;w.length===v||(0,C.I)(w),++s){r=w[s]
p.push(C.a5(["quem",r.a,"texto",r.b,"em",r.c],u,t))}return C.a5(["id",q.a,"titulo",q.b,"atualizadaEm",q.d,"falas",p],u,x.z)},
gaq(){return this.b}}
A.KN.prototype={
K(){var w,v,u=x.oW,t=C.a([],u)
u=C.a([],u)
w=C.a([],x.kC)
v=Date.now()
return new A.amU(E.zV,t,u,w,""+v,new C.cj(D.aW,$.ay()),D.c.gN(B.OR))},
cbx(){return A.eQK().$0()},
c5h(){return A.eOH().$0()},
amP(d,e,f,g,h,i){return F.ecd().$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token(d,e,f,g,h,i)},
alS(d,e){return A.ece().$2(d,e)}}
A.amU.prototype={
ghY(){var w=this.d
if(w===$){w=this.a.e
w=this.d=w===B.Gi?D.fq:w}return w},
gGC(){var w=this.e
return w===E.kI||w===E.jO||w===E.pt},
a2(){var w=this
w.a7()
$.aJ.dm$.push(w)
w.ZL()
$.aJ.p1$.push(new A.dkt(w))},
oi(d){var w=this
if(d===D.B7||d===D.wM||d===D.o4){w.y3()
w.a01()}else if(d===D.ff&&w.ghY()===B.iF)w.t8()},
p(){var w,v=this
v.dy=!0
$.aJ.jV(v)
w=v.p2
if(w!=null)w.T(0)
w=v.at
if(w!=null)w.T(0)
w=v.cy
if(w!=null)w.T(0)
w=v.dx
if(w!=null)w.lg()
w=v.go
if(w!=null)w.p()
w=v.db
w.a1$=$.ay()
w.Y$=0
v.a5()},
a2B(d){var w,v=this
v.l(new A.dk8(v,d,Date.now()))
w=v.cy
if(w!=null)w.T(0)
v.cy=C.cz(B.b2K,v.gbGC())},
ZL(){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$ZL=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(C.bl(),$async$ZL)
case 7:q=e
p=C.bg(J.w(q.a,"professor_conversas_v1"))
if(p==null||p.length===0){w=1
break}o=D.U.bA(0,p,null)
if(!x.j.b(o)){w=1
break}n=C.a([],x.kC)
for(i=J.aj(o);i.t();){m=i.gC(i)
l=A.elW(m)
if(l!=null)J.bi(n,l)}J.tL(n,new A.djv())
if(r.c!=null)r.l(new A.djw(r,n))
t=2
w=6
break
case 4:t=3
g=s.pop()
k=C.a2(g)
j=C.am(g)
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$ZL,v)},
R7(){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$R7=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i=r.ch
if(i.length===0){w=1
break}n=C.fn(new C.R(i,new A.dk3(),C.a_(i).i("R<1>")))
m=D.b.q((n==null?D.c.gN(i):n).b)
l=r.cx
k=m.length>60?D.b.Z(m,0,60):m
i=C.G(i,x.at)
i=C.a([new A.rB(l,k,i,Date.now())],x.kC)
l=r.CW
D.c.v(i,new C.R(l,new A.dk4(r),C.a_(l).i("R<1>")))
r.CW=C.c3(i,0,C.cw(100,"count",x.S),x.dB).bm(0)
if(r.c!=null)r.l(new A.dk5())
t=4
w=7
return C.b(C.bl(),$async$R7)
case 7:q=e
i=r.CW
l=C.a_(i).i("aa<1,U<c,@>>")
i=C.G(new C.aa(i,new A.dk6(),l),l.i("at.E"))
w=8
return C.b(q.aQ("String","professor_conversas_v1",D.U.bi(i,null)),$async$R7)
case 8:t=2
w=6
break
case 4:t=3
h=s.pop()
p=C.a2(h)
o=C.am(h)
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$R7,v)},
bCv(){this.y3()
this.l(new A.dk2(this))},
b8R(d){this.y3()
this.l(new A.diW(this,d))},
Pt(d){return this.box(d)},
box(d){var w=0,v=C.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Pt=C.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new A.djE(s,d))
u=3
w=6
return C.b(C.bl(),$async$Pt)
case 6:r=f
o=s.CW
n=C.a_(o).i("aa<1,U<c,@>>")
o=C.G(new C.aa(o,new A.djF(),n),n.i("at.E"))
w=7
return C.b(r.aQ("String","professor_conversas_v1",D.U.bi(o,null)),$async$Pt)
case 7:u=1
w=5
break
case 3:u=2
l=t.pop()
q=C.a2(l)
p=C.am(l)
w=5
break
case 2:w=1
break
case 5:return C.j(null,v)
case 1:return C.i(t.at(-1),v)}})
return C.k($async$Pt,v)},
aFs(d){var w,v,u=null,t=x.p,s=C.a([B.b8I],t)
if(d!=null)s.push(C.b6(u,u,u,u,B.bsx,u,u,d,u,u,u,"Fechar conversas",u))
s=C.M(s,D.j,u,D.d,D.e,0,u,u)
w=Q.d1(B.bt7,B.f6z,W.axX,new A.dk0(this,d),C.bU(D.o,u,u,u,u,u,u,AK.jL,u,u,new C.bf(C.r(12),D.z),u,u,u))
v=this.CW.length
return C.t(u,C.cg(!0,C.x(C.a([new C.B(Ad.a0c,s,u),new C.B(D.dX,w,u),B.df_,C.a0(v===0?B.dfu:C.jm(!0,u,u,new A.dk1(this,d),v,u,u,u,D.fj,u,u,D.A),1)],t),D.ax,u,D.d,D.e,0,D.i),D.X,!0),D.h,u,u,B.aKi,u,u,B.fdT,u,u,u,u,288)},
bBx(){return this.aFs(null)},
b9E(){var w=this.c
w.toString
AL.GJ(D.B.j(0.5),!0,"Fechar conversas",w,new A.dj0(this),new A.dj1(),D.cP,x.H)},
gbCg(){var w,v,u,t,s,r,q,p,o,n
try{q=$.b1().b
q===$&&C.f()
q=q.gaN().e.a
w=q==null?null:q.r
q=w
p=q==null?null:q.c
v=p==null?D.bK:p
q=J.w(v,"full_name")
if(q==null)q=J.w(v,"name")
u=D.b.q(C.n(q==null?"":q))
if(J.aq(u)!==0){q=D.c.gN(J.MC(u," "))
return q}q=w
o=q==null?null:q.z
t=o==null?"":o
if(J.mk(t,"@")){q=D.c.gN(J.MC(t,"@"))
return q}}catch(n){s=C.a2(n)
r=C.am(n)}return"aluno"},
bxC(d){var w=this,v=w.at
if(v!=null)v.T(0)
w.ax=D.m.U(d,30,300)
w.at=C.li(D.iq,new A.djN(w))},
a_y(d){return this.bmd(d)},
azM(){return this.a_y(!1)},
bmd(d){var w=0,v=C.l(x.H),u,t=this
var $async$a_y=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:if(t.z){w=1
break}t.z=!0
t.y3()
t.l(new A.djz(t))
t.a.c.$0()
case 1:return C.j(u,v)}})
return C.k($async$a_y,v)},
bbQ(){var w,v=this,u=v.dx
if(u==null)return
H.pp()
w=!v.y
v.l(new A.dja(v,w))
u.TT(w)},
BS(){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n,m
var $async$BS=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=3
return C.b(AH.bdE(C.a(["jpg","jpeg","png","webp","pdf"],x.s),D.Nj),$async$BS)
case 3:n=e
if(n==null||t.c==null){w=1
break}t.l(new A.djB(t,n))
w=4
return C.b(C.fT(A6.it,null,x.H),$async$BS)
case 4:if(t.c==null){w=1
break}t.l(new A.djC(t))
s=n.gaR5()
r=(s==null?null:s.toLowerCase())==="pdf"
s=n.a
q=r?'Selecionei o PDF "'+s+'", mas o conte\xfado dele n\xe3o foi enviado nesta conversa. Pergunte qual tema ou p\xe1gina eu quero estudar.':'Enviei a imagem "'+s+'". Diga o que viu e explique o conte\xfado jur\xeddico dela.'
w=!t.gGC()?5:7
break
case 5:t.a2B(new F.kL("aluno","\ud83d\udcce "+s,0))
w=8
return C.b(t.aHh(D.fq,q),$async$BS)
case 8:w=6
break
case 7:w=!r?9:10
break
case 9:p=n.gaR5()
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
return C.b(n.mI(),$async$BS)
case 13:m.aQV(e,p)
case 12:case 10:t.a2B(new F.kL("aluno","\ud83d\udcce "+s,0))
s=t.dx
if(s!=null)s.aQW(q)
case 6:case 1:return C.j(u,v)}})
return C.k($async$BS,v)},
t8(){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$t8=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.ghY()!==B.iF||r.id){w=1
break}t=4
w=7
return C.b(V.dD3(),$async$t8)
case 7:q=e
if(J.bG(q))throw C.y(B.dtc)
p=J.arn(q,new A.dj2(),new A.dj3(q))
o=V.dYd(p,D.dGB,!1)
r.go=o
l=o
w=8
return C.b(l.Cd(l.a.CW),$async$t8)
case 8:t=10
w=13
return C.b(o.aYr(),$async$t8)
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
break}r.l(new A.dj4(r))
t=2
w=6
break
case 4:t=3
i=s.pop()
l=C.a2(i)
if(l instanceof C.V2){n=l
if(r.c==null){w=1
break}r.l(new A.dj5(r,n))}else{m=l
if(r.c==null){w=1
break}r.l(new A.dj6(r,m))}w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$t8,v)},
a01(){var w,v=this,u=v.p2
if(u!=null)u.T(0)
v.p2=null
w=v.go
v.go=null
v.k1=v.id=!1
if(w!=null)w.p()},
a2C(d){var w=this,v=d===B.Gi?D.fq:d
w.y3()
w.l(new A.dko(w,v))
if(v===B.iF)w.t8()
else{w.a01()
w.l(new A.dkp(w))
if(v===D.fq)w.IP(D.fq)}},
y3(){var w,v,u=this,t=u.at
if(t!=null)t.T(0)
t=u.y=!1
w=u.p2
if(w!=null)w.T(0)
u.p2=null
v=u.dx
u.dx=null
if(v!=null)v.lg()
if(u.c!=null?!u.dy:t)u.l(new A.djA(u))},
a2q(){var w=0,v=C.l(x.y),u,t=this,s
var $async$a2q=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=3
return C.b(t.a.cbx(),$async$a2q)
case 3:s=e
if(t.c==null){u=!1
w=1
break}if(!s.a){t.l(new A.dk7(t))
u=!1
w=1
break}if(s.b===!1){t.b9j()
u=!1
w=1
break}u=!0
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$a2q,v)},
t9(d,e,f){return this.bxx(d,e,f)},
IP(d){return this.t9(d,null,null)},
aHh(d,e){return this.t9(d,e,null)},
bHF(d,e){return this.t9(d,null,e)},
bxx(a2,a3,a4){var w=0,v=C.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$t9=C.h(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0={}
if(q.dx!=null||q.x){w=1
break}w=3
return C.b(q.a2q(),$async$t9)
case 3:if(!a6){w=1
break}if(q.c==null){w=1
break}a0.a=q.fr
a0.b=q.fx
a0.c=q.fy
if(a4!=null){a0.a=a4.a
a0.b=a4.b
a0.c=a4.c
q.l(new A.djQ(a0,q))}if(a2===B.ru){i=a0.c
i=i==null||i.length===0}else i=!1
w=i?4:5
break
case 4:w=6
return C.b(q.a.alS(a0.a,a0.b),$async$t9)
case 6:h=a6
a0.c=h
if(q.c==null){w=1
break}if(h.length!==0)q.l(new A.djR(a0,q))
case 5:q.l(new A.djS(q))
C.vP()
t=8
i=a2===B.iF
w=i&&!q.id?11:12
break
case 11:w=13
return C.b(q.t8(),$async$t9)
case 13:if(!q.id){o=q.r
o=F.bw5(o==null?"C\xe2mera indispon\xedvel.":o)
throw C.y(o)}case 12:w=14
return C.b(q.a.c5h(),$async$t9)
case 14:p=a6
o=null
switch(a2.a){case 1:o=null
break
case 2:o=a3!=null?'Pergunta do aluno: "'+a3+'". Responda direto, com exemplo curto e impacto em prova ou pr\xe1tica.':"Comece agora falando: 'Ol\xe1, "+q.gbCg()+"! Estou ouvindo voc\xea. O que voc\xea quer estudar agora?'"
break
case 3:g=a0.b
f=a0.a
e=a0.c
if(e==null||e.length===0)e="Artigo selecionado pelo aluno"
o="Explique o Artigo "+g+" da "+f.b+" ("+f.c+'). Texto: "'+e+'". Comece pelo sentido simples, d\xea um exemplo e diga como cai em prova.'
break
case 0:o=null
break}n=o
m=q.a.amP(n,new A.djT(q),new A.djU(q),new A.djV(q),!i,p)
q.dx=m
w=15
return C.b(m.zL(),$async$t9)
case 15:if(q.c==null||q.dx==null){r=[1]
w=9
break}q.bxC(p.e)
q.l(new A.djW(q))
if(i)q.bxB()
r.push(10)
w=9
break
case 8:t=7
a1=s.pop()
l=C.a2(a1)
if(q.c==null){r=[1]
w=9
break}k=l instanceof F.rZ?l.a:"Falha ao iniciar."
q.l(new A.djX(q,k,a2))
j=q.dx
q.dx=null
o=j
if(o!=null)o.lg()
r.push(10)
w=9
break
case 7:r=[2]
case 9:t=2
if(q.c!=null)q.l(new A.djY(q))
w=r.pop()
break
case 10:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$t9,v)},
bxB(){var w=this,v=w.p2
if(v!=null)v.T(0)
C.cz(D.CD,w.gbnW())
w.p2=C.li(D.ub,new A.djL(w))},
BT(){var w=0,v=C.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$BT=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=q.go
l=q.dx
k=!0
if(m!=null)if(l!=null)if(!q.y){k=q.e
k=!(k===E.kI||k===E.jO)||!q.id||q.p3||m.a.b}if(k){w=1
break}q.p3=!0
t=4
w=7
return C.b(m.us(),$async$BT)
case 7:p=e
w=8
return C.b(p.mI(),$async$BT)
case 8:o=e
l.c_S(o)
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
aiw(d){var w,v=this,u=D.b.q(d)
if(u.length===0)return
if(!v.gGC()){v.db.co(0,D.c3)
if(v.ghY()===B.ru)v.IP(B.ru)
else if(v.ghY()===B.iF)v.IP(B.iF)
else v.aHh(D.fq,u)
return}w=v.dx
if(w!=null)w.aQW(u)
H.pp()
v.a2B(new F.kL("aluno",u,0))
v.db.co(0,D.c3)},
Gh(){var w=0,v=C.l(x.H),u,t=this,s,r
var $async$Gh=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return C.b(C.dk(D.J,null,new A.dj7(t),null,r,!0,!0,!0,null,null,null,!1,!1,x.lP),$async$Gh)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.y3()
t.a01()
t.l(new A.dj8(t,s))
t.bHF(B.ru,s)
case 1:return C.j(u,v)}})
return C.k($async$Gh,v)},
b9j(){var w=null,v=this.c
v.toString
C.dk(D.J,w,new A.diZ(this),w,v,!0,!0,!1,w,w,w,!1,!1,x.H)},
auU(){var w=null,v=this.c
v.toString
C.dk(D.J,w,new A.dj9(this),w,v,!0,!0,!0,w,w,w,!1,!1,x.H)},
A(d){var w=this,v=null,u=w.ghY()===B.Gi?A5.xq:D.B
return C.w2(D.ix,C.by(v,u,w.ghY()===B.Gi?w.bOT(d):w.bOX(d),v,v,v),v,v,new A.dks(w),v,v,v,v,v)},
bOT(d){var w,v,u=this,t=null,s=x.l,r=C.ac(d,D.by,s).w,q=C.ac(d,D.by,s).w,p=C.cW(0,C.dQ(y.G,D.v,t,t,D.f.j(0.75),D.Bc,new A.dkd(),!1,D.b1,D.b_,!1,t,t,Aj.VF,t,t),t,0,0,0),o=x.V,n=C.bh(t,C.aS(C.t(t,t,D.h,t,t,new C.u(t,t,t,t,C.a([new C.bt(40,D.ar,D.o.j(0.15),D.O,90)],o),t,D.ag),t,320,t,t,t,t,t,320),t,t,t),t,t,0,0,40,t),m=D.B.j(0.5),l=x.p
m=C.aS(new C.b7(Z.mR,C.M(C.a([u.bHB(new A.dke(u,d),D.f.j(0.15),m,D.cL,"Voltar para a p\xe1gina anterior"),C.a0(C.x(C.a([C.M(C.a([B.eky,D.aS,C.t(t,t,D.h,t,t,D.hu,t,6,t,t,t,t,t,6)],l),D.j,t,D.ap,D.e,0,t,t),D.aD,C.d("Escolha como deseja aprender",t,t,t,t,t,C.af(t,t,D.f.j(0.7),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],l),D.j,t,D.d,D.e,0,D.i),1),B.dOk],l),D.j,t,D.d,D.e,0,t,t),t),t,t,t)
s=Math.max(0,C.ac(d,D.Y,s).w.a.b*0.08)
w=D.o.j(0.15)
v=C.r(12)
v=u.axG(new A.dkf(u),"Toque na tela para focar. Depois toque no bot\xe3o abaixo para o professor explicar ao vivo.",B.DY,"Usar C\xe2mera ao Vivo","Aponte para o livro, slide ou caderno",C.t(t,B.bwr,D.h,t,t,new C.u(w,t,C.ah(D.o.j(0.3),1),v,t,t,D.k),t,44,t,t,t,t,t,44),!0)
w=C.ah(D.o.j(0.8),2)
o=C.a([new C.bt(0,D.ar,D.o.j(0.2),D.O,12)],o)
return new C.aN(D.V,t,D.a0,D.t,C.a([p,B.dsF,n,C.cg(!1,C.x(C.a([new C.B(new C.O(16,r.r.b+14,16,8),m,t),C.a0(C.dE(C.aS(new C.b7(D.oa,C.x(C.a([new C.ab(t,s,t,t),v,D.y,u.axG(new A.dkg(u),"Converse livremente com o professor por voz ou texto sobre qualquer tema jur\xeddico.",D.fE,"Conversar com Professor","Modo Livre (Dialogar)",C.t(t,C.b7_(C.dQ("assets/images/professor/lady-justice-avatar.webp",D.v,t,t,t,t,new A.dkh(),!1,D.b1,D.b_,!1,t,t,t,t,t),t),D.h,t,t,new C.u(D.B,t,w,t,o,t,D.ag),t,48,t,t,B_.a0L,t,t,48),!1),new C.B(new C.O(0,8,0,q.r.d+20),C.mG(B.bt_,t,B.ei4,new A.dki(u),C.i2(t,t,t,t,t,t,t,t,t,t,t,D.f.j(0.6),t,t,t,t,t,t,t,t,t,t,t,t,t,t)),t)],l),D.j,t,D.ap,D.e,0,D.i),t),t,t,t),t,D.D,t,D.af,t,t,!1,D.A),1)],l),D.j,t,D.d,D.e,0,D.i),D.X,!1)],l),t)},
axG(d,e,f,g,h,i,j){var w=null,v=C.d(h,w,w,w,w,w,B.e3F,D.I,w,w),u=C.d(e,w,w,w,w,w,C.af(w,w,D.f.j(0.75),w,w,w,w,w,w,w,w,11.5,w,w,w,w,1.35,!0,w,w,w,w,w,w,w,w),D.I,w,w),t=D.o.j(0.2),s=C.r(999),r=C.ah(D.o.j(0.4),1),q=x.p,p=new C.B(D.af,C.x(C.a([i,D.Z,v,D.ad,new C.b7(B.aII,u,w),D.y,C.t(w,C.M(C.a([C.ak(f,D.o,w,w,w,12),D.aS,C.d(g,w,w,w,w,w,Ak.axj,w,w,w),D.bD,B.bro],q),D.j,w,D.d,D.H,0,w,w),D.h,w,w,new C.u(t,w,r,s,w,w,D.k),w,w,w,w,B.b49,w,w,w)],q),D.j,w,D.d,D.e,0,D.i),w)
q=D.B.j(0.6)
s=C.r(16)
r=C.r(16)
if(j)v=C.eO(p,w,w,new A.aeX(D.f.j(0.35),16,2,w),D.aZ)
else{v=C.r(16)
v=C.t(w,p,D.h,w,w,new C.u(w,w,C.ah(D.f.j(0.2),1),v,w,w,D.k),w,w,w,w,w,w,w,w)}return C.aY(!1,D.G,!0,s,C.aB(!1,r,!0,v,w,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,q,0,w,w,w,w,w,D.T)},
Rq(d,e,f,g,h,i,j,k){var w=null,v=g==null?D.f.j(0.15):g,u=e==null?D.J:e
return C.bz(w,!0,w,C.aY(!1,D.G,!0,w,C.aB(!1,w,!0,new C.ab(k,k,C.ak(h,f,w,w,w,i),w),D.b4,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,v,0,w,w,new C.hg(0,new C.as(u,1,D.C,-1)),w,w,D.T),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,j,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.a8,w)},
bHC(d,e,f,g,h,i,j){return this.Rq(d,e,f,g,h,20,i,j)},
a2A(d,e,f,g,h){return this.Rq(d,null,D.f,null,e,f,g,h)},
bHA(d,e,f){return this.Rq(d,null,D.f,null,e,20,f,40)},
bHD(d,e,f,g,h,i,j){return this.Rq(d,null,e,f,g,h,i,j)},
bHB(d,e,f,g,h){return this.Rq(d,e,D.f,f,g,20,h,40)},
bOX(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.l,m=C.ac(d,D.Y,n).w.a.a
switch(p.ghY().a){case 3:w=B.cAK
break
case 2:w=B.cab
break
default:w=B.cq9
break}v=C.cW(0,p.bqy(d),o,0,0,0)
u=p.bg6(d,m)
t=C.a0(p.bi6(d),1)
w=p.bcX(d,w)
n=C.ac(d,D.by,n).w
s=p.gGC()?p.bKB():p.bKC(d)
r=x.p
s=C.a([v,B.dsz,C.cg(!1,C.x(C.a([u,t,w,C.aS(new C.b7(D.ob,new C.B(new C.O(16,12,16,n.r.d+16),s,o),o),o,o,o)],r),D.j,o,D.d,D.e,0,D.i),D.X,!1)],r)
if(p.Q!=null)s.push(C.cW(0,new C.fY(D.B.j(0.55),!0,C.aS(C.x(C.a([D.tI,D.aa,C.d("Analisando "+C.n(p.Q)+"\u2026",o,o,o,o,o,D.An,o,o,o)],r),D.j,o,D.d,D.H,0,D.i),o,o,o),o),o,0,0,0))
if(p.e===E.pt)s.push(B.dsx)
q=new C.aN(D.V,o,D.a0,D.t,s,o)
if(m>=1024)return C.M(C.a([p.bBx(),C.a0(q,1)],r),D.j,o,D.d,D.e,0,o,o)
return q},
bqy(d){var w,v,u,t,s,r=this,q=null
if(r.ghY()===B.iF){w=r.go
if(r.id&&w!=null&&w.a.a){v=r.e
v=v===E.kI||v===E.jO?D.cR:D.b_
u=w.a.x
t=u==null
s=t?q:u.b
if(s==null)s=720
u=t?q:u.a
if(u==null)u=1280
v=C.a([C.df(D.v,new C.ab(s,u,new V.a5u(w,q),q),D.t,v)],x.p)
u=r.p1
if(u!=null){t=u.a
u=u.b
v.push(C.bh(q,C.t(q,q,D.h,q,q,new C.u(q,q,C.ah(D.f.j(0.9),2),q,q,q,D.ag),q,80,q,q,q,q,q,80),q,q,t-40,q,u-40,q))}return C.cN(q,new C.aN(D.V,q,D.c1,D.t,v,q),D.D,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.djH(r),new A.djI(r,w),q,q,q,q,q,q,q,new A.djJ(r,d),q,q,q,q,q,q,q,!1,D.aL)}return Aa.Lt}if(r.ghY()===D.fq)return new C.aN(D.V,q,D.c1,D.t,C.a([B.aY9,C.dQ(y.G,D.v,q,q,D.f.j(0.25),D.Bc,new A.djK(),!1,D.b1,D.b_,!1,q,q,B.aBQ,q,q),B.b0E,r.ax8(D.o.j(0.1),384)],x.p),q)
return new C.aN(D.V,q,D.c1,D.t,C.a([B.b0l,r.ax8(D.o.j(0.1),384)],x.p),q)},
ax8(d,e){var w=null
return C.bh(w,C.aS(C.t(w,w,D.h,w,w,new C.u(w,w,w,w,C.a([new C.bt(30,D.ar,d,D.O,90)],x.V),w,D.ag),w,e,w,w,w,w,w,e),w,w,w),w,w,0,0,-128,w)},
bPS(d,e){var w,v,u,t=this,s=t.go
if(!t.id||s==null)return
w=C.ac(e,D.Y,x.l).w.a
t.l(new A.dkk(t,d))
H.pp()
v=d.a
u=v.a/w.a
v=v.b/w.b
s.XC(new C.v(u,v)).bZ(new A.dkl())
s.Xz(new C.v(u,v)).bZ(new A.dkm())
C.cz(D.l5,new A.dkn(t))},
bg6(d,e){var w,v,u,t,s,r,q,p,o=this,n=null,m=C.ac(d,D.by,x.l).w
if(o.ghY()===B.ru)w=o.fr.c+" \u2022 Art. "+o.fx
else if(o.ghY()===D.fq&&o.e===E.zV)w="Di\xe1logo aberto com o professor"
else{v=B.d_9.h(0,o.e)
v.toString
w=v}v=x.p
u=C.a([],v)
if(e<1024)D.c.v(u,C.a([o.bHA(o.gb9D(),D.yj,"Conversas do Professor"),D.P],v))
u.push(new C.dK(new A.djo(o),"Voltar",n))
u.push(D.ah)
t=D.f.j(0.15)
s=C.r(999)
if(o.ghY()===B.iF)r="C\xc2MERA"
else r=o.ghY()===D.fq?"CONVERSA":"LEIS"
u.push(C.a0(C.x(C.a([C.M(C.a([B.bam,D.P,new C.bP(1,D.ao,C.t(n,C.d(r,n,1,D.w,n,n,C.af(n,n,D.f.j(0.9),n,n,n,n,n,n,n,n,10,n,n,D.E,n,n,!0,n,0.6,n,n,n,n,n,n),n,n,n),D.h,n,n,new C.u(t,n,n,s,n,n,D.k),n,n,n,n,An.f6,n,n,n),n)],v),D.j,n,D.d,D.e,0,n,n),C.d(w,n,1,D.w,n,n,C.af(n,n,D.f.j(0.7),n,n,n,n,n,n,n,n,12,n,n,n,n,1.2,!0,n,n,n,n,n,n,n,n),n,n,n)],v),D.n,n,D.d,D.e,0,D.i),1))
u.push(D.P)
u.push(o.a2A(new A.djp(o),D.cL,16,"Fechar Professor",36))
u=C.M(u,D.j,n,D.d,D.e,0,n,n)
s=C.a([o.ail(new A.djq(o,d),!0,D.dN,"Cards IA")],v)
if(e>=1024)s.push(o.bGM(new A.djr(o),Ab.hf,"Nova janela"))
if(o.ghY()===B.ru)D.c.v(s,C.a([o.ail(new A.djs(o),!0,D.c0,"Trocar")],v))
if(o.ghY()===B.iF&&o.k2){t=o.k1
r=t?B.bnk:B.bop
q=t?"Desligar lanterna":"Ligar lanterna"
p=t?D.f:n
t=t?D.B:D.f
D.c.v(s,C.a([o.bHD(new A.djt(o),t,p,r,16,q,36)],v))}t=o.ch
if(t.length!==0)D.c.v(s,C.a([new C.aN(D.V,n,D.a0,D.h,C.a([o.a2A(new A.dju(o),D.bY,16,"Ver explica\xe7\xe3o gravada",36),C.bh(n,C.t(D.v,C.d(""+t.length,n,n,n,n,n,B.e4K,n,n,n),D.h,n,B.aIt,D.hu,n,16,n,n,D.cv,n,n,n),n,n,n,-4,-4,n)],v),n)],v))
if(o.gGC()){t=o.y
r=t?D.dM:D.nl
t=t?"Retomar conversa":"Pausar conversa"
t=o.a2A(o.gbbP(),r,16,t,36)
r=D.f.j(0.15)
q=C.r(999)
p=o.ax
D.c.v(s,C.a([t,C.t(n,C.d(""+D.m.ah(p,60)+":"+D.b.aM(D.m.n(D.m.a4(p,60)),2,"0"),n,n,n,n,n,A9.Ay,n,n,n),D.h,n,n,new C.u(r,n,n,q,n,n,D.k),n,n,n,n,D.ni,n,n,n)],v))}t=o.e
if(t===E.kI||t===E.jO)D.c.v(s,C.a([C.t(n,B.dIS,D.h,n,n,new C.u(D.er,n,n,C.r(999),n,n,D.k),n,n,n,n,D.fD,n,n,n)],v))
return new C.B(new C.O(16,m.r.b+14,16,8),C.x(C.a([u,D.N,C.cv(D.azH,s,D.aM,n,6,8)],v),D.ax,n,D.d,D.e,0,D.i),n)},
ail(d,e,f,g){var w=null,v=e?D.o.j(0.2):D.f.j(0.15),u=e?D.o.j(0.4):D.f.j(0.1),t=x.p,s=C.a([C.ak(f,D.o,w,w,w,14)],t),r=e?D.E:D.a_
D.c.v(s,C.a([D.aS,C.d(g,w,w,w,w,w,C.af(w,w,e?D.o:D.f,w,w,w,w,w,w,w,w,12,w,w,r,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],t))
return C.aY(!1,D.G,!0,w,C.aB(!1,w,!0,C.t(w,C.M(s,D.j,w,D.d,D.H,0,w,w),D.h,w,w,w,w,36,w,w,D.dX,w,w,w),D.b3,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,v,0,w,w,new C.kQ(new C.as(u,1,D.C,-1)),w,w,D.T)},
bGM(d,e,f){return this.ail(d,!1,e,f)},
bi6(d){return C.dq(new A.djy(this))},
bi4(d){var w,v,u,t,s,r=null
if(this.gGC())return D.b9
w=Math.min(384,C.ac(d,D.Y,x.l).w.a.a*0.82)
v=D.f.j(0.4)
u=D.B.j(0.2)
t=C.r(24)
s=this.k4>1?" e use dois dedos para zoom":""
return new C.e6(!0,new C.b7(new C.aD(0,w,0,1/0),C.eO(C.t(r,C.x(C.a([B.buM,D.y,B.ekt,D.ad,C.d("Toque na tela para focar"+s+". Depois toque no bot\xe3o abaixo para o professor explicar ao vivo.",r,r,r,r,r,C.af(r,r,D.f.j(0.7),r,r,r,r,r,r,r,r,12,r,r,r,r,1.35,!0,r,r,r,r,r,r,r,r),D.I,r,r)],x.p),D.j,r,D.d,D.H,0,D.i),D.h,r,r,new C.u(u,r,r,t,r,r,D.k),r,r,r,r,D.cd,r,r,r),r,r,new A.aeX(v,24,2,r),D.aZ),r),r)},
a0j(d,e,f,g){var w=null
return new C.B(A0.bt,C.bz(w,!0,w,C.aY(!1,D.G,!0,w,C.aB(!1,C.r(16),!0,C.x(C.a([this.a2A(g,e,19,f,44),D.cD,new C.ab(56,w,C.d(f,w,2,w,w,w,C.af(w,w,D.f.j(0.75),w,w,w,w,w,w,w,w,9,w,w,w,w,1.1,!0,w,w,w,w,w,w,w,w),D.I,w,w),w)],x.p),D.j,w,D.d,D.H,0,D.i),w,!0,w,w,w,w,new C.z(d,x.O),w,w,w,w,w,w,g,w,w,w,w,w,w,w),D.h,D.J,0,w,w,w,w,w,D.T),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.a8,w),w)},
bi5(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=C.ac(d,D.Y,x.l).w.a.a
if(j>=640)w=350
else{v=D.l.U(j*0.8,260,320)
u=isFinite(e)?Math.max(170,(e-295)/1.14):320
w=Math.min(v,u)}t=l.ay
v=t.length
if(v>2)t=D.c.fg(t,v-2)
v=x.p
u=C.a([],v)
if(t.length===0){s=G.fU.j(0.94)
r=C.r(14)
q=C.ah(K.io,1)
u.push(C.t(k,C.d(l.gGC()?"Estou ouvindo voc\xea\u2026":"Toque em Falar agora e fale comigo.",k,k,k,k,k,B.e0g,D.I,k,k),D.h,k,k,new C.u(s,k,q,r,k,k,D.k),k,k,k,k,D.bg,k,k,k))}for(s=t.length,p=0;p<t.length;t.length===s||(0,C.I)(t),++p){o=t[p]
r=o.a==="professor"
q=r?G.fU.j(0.95):D.o.j(0.92)
n=new C.ap(14,14)
if(r){m=new C.as(K.io,1,D.C,-1)
r=new C.br(m,m,m,m)}else r=k
u.push(C.t(k,new U.kP(C.d(o.b,k,4,D.w,k,k,B.dYk,D.I,k,k),k),D.h,k,k,new C.u(q,k,r,new C.aC(n,n,n,n),k,k,D.k),k,k,k,D.bU,AX.D0,k,k,k))}u=C.x(u,D.ax,k,D.d,D.H,0,D.i)
s=l.z
r=s?B.ddI:D.O
s=s?0:1
q=l.e
n=q===E.jO&&!l.y
s=AD.ML(C.tN(new C.Y_(n,q===E.kI&&!l.y,w,!0,B.faW),D.aH,D.u6,s),D.k7,D.u6,r)
r=l.y?B.elM:l.bOd()
r=C.a([new C.b7(D.pU,u,k),D.ad,s,B.eki,D.ad,r],v)
u=l.e
if((u===E.kI||u===E.jO)&&!l.y)D.c.v(r,C.a([D.N,B.fn6],v))
u=l.as
if(u!=null)D.c.v(r,C.a([D.N,AY.b6H(B.brx,G.fU,C.d(u,k,k,k,k,k,B0.t2,k,k,k),L.mQ,k)],v))
r.push(D.aa)
r.push(C.cv(D.pH,C.a([l.a0j("professor-funcao-camera",B.DY,"C\xe2mera",new A.djx(l)),l.a0j("professor-funcao-arquivo",W.DE,"Imagem ou PDF",l.gbnT()),l.a0j("professor-funcao-leis",D.c0,"Leis",l.gauR()),l.a0j("professor-funcao-transcricao",D.bY,"Transcri\xe7\xe3o",l.gbae())],v),D.aM,k,4,10))
return C.aS(new C.b7(D.Bj,C.x(r,D.j,k,D.d,D.H,0,D.i),k),k,k,k)},
bOd(){var w,v=null
switch(this.e.a){case 3:w=C.M(C.a([S.Om,D.aS,new C.bP(1,D.ao,C.d("Explicando em voz alta\u2026",v,1,D.w,v,v,B.I6.tM(D.o,D.E),v,v,v),v)],x.p),D.j,v,D.ap,D.H,0,v,v)
break
case 2:w=C.M(C.a([B.d5F,D.P,new C.bP(1,D.ao,C.d("Ouvindo sua d\xfavida\u2026",v,1,D.w,v,v,B.I6.tM(A4.bE,D.E),v,v,v),v)],x.p),D.j,v,D.ap,D.H,0,v,v)
break
case 1:w=C.M(C.a([AW.Hy,D.aS,new C.bP(1,D.ao,C.d("Conectando com o professor\u2026",v,1,D.w,v,v,B.I6.ci(D.o),v,v,v),v)],x.p),D.j,v,D.ap,D.H,0,v,v)
break
default:w=C.d("Converse por voz ou envie sua d\xfavida sobre qualquer tema",v,v,v,v,v,B.I6.ci(D.c7),D.I,v,v)
break}return w},
bcX(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="Permitir microfone",k=n.ghY()===D.fq||n.ay.length===0?m:D.c.gal(n.ay),j=n.f
if(j==null)j=n.ghY()===B.iF?n.r:m
w=x.p
v=C.a([],w)
if(k!=null){u=k.a==="professor"
t=u?G.fU.j(0.95):D.o.j(0.9)
s=C.r(16)
r=u?C.ah(K.io,1):m
q=u?"PROFESSOR":"VOC\xca"
q=C.d(q,m,m,m,m,m,C.af(m,m,D.f.j(0.7),m,m,m,m,m,m,m,m,10,m,m,D.E,m,m,!0,m,0.8,m,m,m,m,m,m),m,m,m)
p=k.b
o=u?D.S:D.aN
D.c.v(v,C.a([C.t(m,C.dE(C.x(C.a([q,D.aD,new U.kP(C.d(p,m,m,m,m,m,C.af(m,m,u?D.Ce:D.f,m,m,m,m,m,m,m,m,13,m,m,o,m,1.5,!0,m,m,m,m,m,m,m,m),m,m,m),m)],w),D.n,m,D.d,D.e,0,D.i),m,D.D,m,m,m,m,!1,D.A),D.h,m,B.aIm,new C.u(t,m,r,s,m,m,D.k),m,m,m,m,AM.jC,m,m,1/0),D.N],w))}if(j!=null){u=D.o.j(0.9)
t=C.r(16)
s=C.ah(D.f.j(0.2),1)
r=C.a([C.d(j,m,m,m,m,m,D.I5,m,m,m)],w)
q=n.f
p=!1
if(q!=null)if(n.dx==null)q=D.b.k(q,l)||D.b.k(q,"permiss\xe3o do microfone")||D.b.k(q,"c\xe2mera e microfone")
else q=p
else q=p
if(q)D.c.v(r,C.a([D.N,n.Zo(new A.dje(n),D.f,D.f.j(0.2),X.uQ,l)],w))
if(n.f===y.V&&n.dx!=null)D.c.v(r,C.a([D.N,n.Zo(new A.djf(n),D.f,D.f.j(0.2),AV.uV,"Ouvir a voz")],w))
if(n.r!=null&&n.f==null&&n.ghY()===B.iF)D.c.v(r,C.a([D.N,C.cv(D.aA,C.a([n.Zo(new A.djg(n),D.f,D.f.j(0.2),A3.hg,"Tentar de novo"),n.Zo(new A.djh(n),D.f,D.o,D.fE,"Conversar sem c\xe2mera")],w),D.aM,m,8,8)],w))
D.c.v(v,C.a([C.t(m,C.x(r,D.n,m,D.d,D.e,0,D.i),D.h,m,m,new C.u(u,m,s,t,m,m,D.k),m,m,m,m,D.eh,m,m,1/0),D.N],w))}if(n.ghY()===D.fq){u=G.fU.j(0.9)
t=C.r(999)
s=C.ah(K.io,1)
r=n.db
D.c.v(v,C.a([C.t(m,C.M(C.a([C.a0(C.cT(m,D.r,!1,m,!0,D.t,m,C.cV(),r,m,m,m,m,m,2,B.bzf,D.D,!0,m,m,!0,m,!1,m,D.aJ,m,m,m,m,m,m,m,m,m,1,m,m,!1,"\u2022",m,m,m,n.gbHG(),m,!1,m,m,!1,m,!0,m,D.an,m,m,m,m,m,m,m,m,m,m,m,D.Ap,!0,D.ai,m,D.aR,m,D.HQ,m,m),1),new C.f5(r,new A.dji(n),m,m,x.iO)],w),D.j,m,D.d,D.e,0,m,m),D.h,m,m,new C.u(u,m,s,t,m,m,D.k),m,m,m,m,B.b4a,m,m,m),D.N],w))}v.push(new C.ab(m,34,A7.fV(!0,m,m,new A.djj(n,e),4,m,m,m,m,D.F,new A.djk(),!1),m))
v.push(D.ad)
return C.aS(new C.b7(Z.mR,new C.B(D.ch,C.x(v,D.j,m,D.d,D.H,0,D.i),m),m),m,m,m)},
Zo(d,e,f,g,h){var w=null
return C.aY(!1,D.G,!0,w,C.aB(!1,w,!0,C.t(w,C.M(C.a([C.ak(g,e,w,w,w,14),D.aS,new C.bP(1,D.ao,C.d(h,w,1,D.w,w,w,C.af(w,w,e,w,w,w,w,w,w,w,w,12,w,w,D.E,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),D.j,w,D.d,D.H,0,w,w),D.h,w,w,w,w,36,w,w,D.dX,w,w,w),D.b3,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,f,0,w,w,D.b3,w,w,D.T)},
bKB(){var w,v,u=this,t=null,s=u.w,r=s?X.uQ:B.boM,q=s?"Desligar microfone":"Ligar microfone"
s=s?G.fU.j(0.9):D.f
w=u.w
v=w?D.xI:D.f
w=w?D.f:D.cK
q=u.bHC(new A.dka(u),v,w,s,r,q,48)
r=C.bU(D.er,t,t,t,t,D.f,t,t,t,t,new C.bf(C.r(999),D.z),t,t,Y.pB)
s=u.e===E.pt?B.as8:B.dHT
return C.M(C.a([q,D.W,C.a0(new C.ab(t,48,C.ct(s,t,new A.dkb(u),r),t),1)],x.p),D.j,t,D.d,D.e,0,t,t)},
bKC(d){var w,v,u=this,t=null,s=C.ac(d,D.Y,x.l).w,r=u.e,q=r===E.w8||r===E.rP
r=u.x?t:new A.dkc(u)
s=s.a.a>=640
w=s?32:24
v=C.r(999)
w=C.bU(D.o,t,t,t,t,D.f,t,t,new C.O(w,0,w,0),t,new C.bf(v,D.z),t,t,C.af(t,t,t,t,t,t,t,t,t,t,t,s?16:15,t,t,D.E,t,t,!0,t,t,t,t,t,t,t,t))
if(u.x)s=B.as8
else{if(q)s=A3.hg
else s=u.ghY()===D.fq?X.uQ:D.dN
s=C.ak(s,t,t,t,t,16)
if(q)v="Tentar de novo"
else v=u.ghY()===D.fq?"Falar agora":"Me explique"
v=C.M(C.a([s,D.P,new C.bP(1,D.ao,C.d(v,t,1,D.w,t,t,t,t,t,t),t)],x.p),D.j,t,D.d,D.H,0,t,t)
s=v}return C.M(C.a([new C.bP(1,D.ao,new C.b7(B.aIE,new C.ab(1/0,48,C.ct(s,t,r,w),t),t),t)],x.p),D.j,t,D.ap,D.e,0,t,t)}}
A.aeX.prototype={
aK(d,e){var w,v,u,t,s,r,q,p,o,n,m=$.aG(),l=C.b3()
l.r=this.b.gB(0)
l.b=D.bc
w=l.c=this.d
v=x.eh
u=new C.bW(m.r,D.aq,null,null,C.a([],v))
m=w/2
t=this.c
u.L(new C.kb(C.d5(new C.ae(m,m,m+(e.a-w),m+(e.b-w)),new C.ap(t,t))))
for(m=C.a76(u),w=C.a([],x.ds),t=new C.a77(m,!1,w),s=m.a;t.t();){r=t.c
if(r===0||t.f)C.aF(C.k2('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--r
q=new C.W7(t,r)
p=0
for(;;){t.Dt()
o=w[r].b
o===$&&C.f()
if(!(p<o.a.length()))break
t.Dt()
o=w[r].b
o===$&&C.f()
n=Math.min(p+7,o.a.length())
d.bt(new C.bW(s,m.b,null,new C.d0([q,p,n,!0]),C.a([],v)),l)
p=n+5}}},
cK(d){return!this.b.u(0,d.b)||this.c!==d.c||this.d!==d.d}}
A.a1K.prototype={
K(){return new A.aPp(null,null)}}
A.aPp.prototype={
gIO(){var w,v=this,u=v.d
if(u===$){w=C.cs(null,D.iq,null,1,null,v)
w.wU(0,!0)
v.d!==$&&C.bb()
v.d=w
u=w}return u},
p(){this.gIO().p()
this.b66()},
A(d){var w=null,v=x.bA,u=this.gIO(),t=this.a.c
return new C.ec(new C.b2(u,new C.b_(0.45,1,v),v.i("b2<bv.T>")),!1,C.t(w,w,D.h,w,w,Aq.Bm,w,t,w,w,w,w,w,t),w)}}
A.a1x.prototype={
K(){return new A.aNW(null,null)}}
A.aNW.prototype={
gIO(){var w,v=this,u=v.d
if(u===$){w=C.cs(null,A6.it,null,1,null,v)
w.wU(0,!0)
v.d!==$&&C.bb()
v.d=w
u=w}return u},
p(){this.gIO().p()
this.b60()},
A(d){var w=this.a.c?B.c00:B.cEe
return C.dn(this.gIO(),new A.ckm(this,w),null,null)}}
A.T0.prototype={
K(){return new A.aSo(new C.cj(D.aW,$.ay()))},
alS(d,e){return this.e.$2(d,e)}}
A.aSo.prototype={
gCf(){var w=this.d
return w===$?this.d=this.a.c:w},
gRp(){var w,v=this.e
if(v===$){w=this.a.d
v=this.e=new C.cj(new C.em(w,D.dA,D.cr),$.ay())}return v},
a2(){this.a7()
this.Cy()},
p(){var w=this.gRp(),v=$.ay()
w.a1$=v
w.Y$=0
w=this.f
w.a1$=v
w.Y$=0
this.a5()},
Cy(){var w=0,v=C.l(x.H),u,t=this,s,r,q
var $async$Cy=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:q=++t.x
t.l(new A.cAf(t))
s=t.a
s.toString
w=3
return C.b(s.alS(t.gCf(),D.b.q(t.gRp().a.a)),$async$Cy)
case 3:r=e
if(t.c==null||q!==t.x){w=1
break}t.l(new A.cAg(t,r))
case 1:return C.j(u,v)}})
return C.k($async$Cy,v)},
gbHE(){var w,v,u=D.b.q(this.f.a.a).toLowerCase()
if(u.length===0)return B.OR
w=this.a.f
v=C.a_(w).i("R<1>")
v=C.kj(new C.R(w,new A.cAi(u),v),15,v.i("K.E"))
w=C.G(v,C.N(v).i("K.E"))
return w},
A(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=x.l,a9=C.ac(b1,D.Y,a8).w,b0=B.cUd.h(0,a6.gCf().a)
if(b0==null)b0=B.ctj
w=C.ac(b1,D.Y,a8).w
a9=a9.a.a>=640
v=a9?16:0
u=a9?16:0
t=a9?24:0
t=Af.dXX(new C.ap(t,t),D.vS)
s=C.ah(K.io,1)
r=a9?24:20
a9=a9?24:20
a8=C.ac(b1,D.by,a8).w
q=D.o.j(0.2)
p=C.r(12)
o=x.p
p=C.M(C.a([C.t(a7,B.btA,D.h,a7,a7,new C.u(q,a7,C.ah(D.o.j(0.3),1),p,a7,a7,D.k),a7,32,a7,a7,a7,a7,a7,32),D.ah,B.b8h,C.aY(!1,D.G,!0,a7,C.aB(!1,a7,!0,B.dOX,D.b4,!0,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,new A.cAn(b1),a7,a7,a7,a7,a7,a7,a7),D.h,G.fU,0,a7,a7,B.aRr,a7,a7,D.T)],o),D.j,a7,D.d,D.e,0,a7,a7)
q=C.M(C.a([B.b7N,new C.bP(1,D.ao,C.d(a6.gCf().c+" \xb7 "+a6.gCf().b,a7,1,D.w,a7,a7,AN.TH,D.rU,a7,a7),a7)],o),D.j,a7,D.d,D.e,0,a7,a7)
n=C.cT(a7,D.r,!1,a7,!0,D.t,a7,C.cV(),a6.f,a7,a7,a7,a7,a7,2,a6.blK("Pesquise por nome, sigla ou tema (ex: C\xf3digo Penal, CLT...)",D.cU),D.D,!0,a7,a7,!0,a7,!1,a7,D.aJ,a7,a7,a7,B.f9w,a7,a7,a7,a7,a7,1,a7,a7,!1,"\u2022",a7,new A.cAo(a6),a7,a7,a7,!1,a7,a7,!1,a7,!0,a7,D.an,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,D.kM,!0,D.ai,a7,D.aR,a7,a7,a7,a7)
m=C.a([],o)
for(l=a6.gbHE(),k=l.length,j=0;j<l.length;l.length===k||(0,C.I)(l),++j){i=l[j]
h=i.a
g=a6.d
if(g===$){g=a6.d=a6.a.c
f=g}else f=g
e=h===g.a?D.o:G.fU
d=h===f.a?D.o:K.io
a0=C.a([],o)
g=a6.d
if(h===(g===$?a6.d=a6.a.c:g).a)D.c.v(a0,C.a([B.brb,D.aS],o))
g=a6.d
if(g===$){g=a6.d=a6.a.c
f=g}else f=g
a1=h===g.a?D.E:D.aN
h=h===f.a?D.f:D.iW
a0.push(C.d(i.c,a7,a7,a7,a7,a7,new C.o(!0,h,a7,a7,a7,a7,12,a1,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7))
m.push(new C.h0(C.aB(!1,a7,!0,new C.B(D.f4,new C.aV(D.F,D.d,D.H,D.j,a7,D.i,a7,0,a0,a7),a7),D.b3,!0,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,new A.cAp(a6,i),a7,a7,a7,a7,a7,a7,a7),D.T,!1,0,e,a7,a7,a7,new C.kQ(new C.as(d,1,D.C,-1)),!0,D.h,D.G,a7,a7))}m=C.cv(D.aA,m,D.aM,a7,6,6)
l=a6.gRp()
k=C.cT(a7,D.r,!1,a7,!0,D.t,a7,C.cV(),l,a7,a7,a7,a7,a7,2,a6.blL(44,"Ex: 5\xba, 121, 157, 186...","Art."),D.D,!0,a7,a7,!0,a7,!1,a7,D.aJ,a7,a7,a7,B.fdt,a7,a7,a7,a7,a7,1,a7,a7,!1,"\u2022",a7,new A.cAq(a6),a7,a7,a7,!1,a7,a7,!1,a7,!0,a7,D.an,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,Ag.axu,!0,D.ai,a7,D.aR,a7,a7,a7,a7)
h=C.a([],o)
for(e=b0.length,j=0;j<e;++j){a2=b0[j]
d=l.a.a===a2?D.o.j(0.2):G.fU
a0=new C.ap(8,8)
a1=l.a.a===a2?D.o.j(0.4):K.io
a3=new C.ap(8,8)
a4=l.a.a===a2
a5=a4?D.E:D.aN
a4=a4?D.o:D.c7
h.push(new C.h0(C.aB(!1,new C.aC(a3,a3,a3,a3),!0,new C.B(D.fD,C.d("Art. "+a2,a7,a7,a7,a7,a7,new C.o(!0,a4,a7,a7,a7,a7,12,a5,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7),a7),a7,!0,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,new A.cAr(a6,a2),a7,a7,a7,a7,a7,a7,a7),D.T,!1,0,d,a7,a7,a7,new C.bf(new C.aC(a0,a0,a0,a0),new C.as(a1,1,D.C,-1)),!0,D.h,D.G,a7,a7))}q=C.a([q,D.N,n,D.N,m,B.b1C,B.egV,D.N,k,D.N,B.edG,D.ad,C.cv(D.aA,h,D.aM,a7,6,6)],o)
if(a6.r.length!==0||a6.w){n=G.fU.j(0.7)
m=C.r(16)
k=C.ah(K.io,1)
h=C.a([C.M(C.a([B.by6,D.aS,new C.bP(1,D.ao,C.d(a6.gCf().c+" \xb7 Artigo "+l.a.a,a7,1,D.w,a7,a7,B.e8f,a7,a7,a7),a7)],o),D.j,a7,D.d,D.e,0,a7,a7),D.ak],o)
if(a6.w)h.push(B.dI1)
else h.push(C.d('"'+a6.r+'"',a7,3,D.w,a7,a7,B.e5F,a7,a7,a7))
D.c.v(q,C.a([D.L,C.t(a7,C.x(h,D.n,a7,D.d,D.e,0,D.i),D.h,a7,a7,new C.u(n,a7,k,m,a7,a7,D.k),a7,a7,a7,a7,D.bf,a7,a7,1/0)],o))}q=C.dE(C.x(q,D.n,a7,D.d,D.e,0,D.i),a7,D.D,a7,a7,a7,a7,!1,D.A)
n=D.b.q(l.a.a).length===0?a7:new A.cAs(a6,b1)
m=C.bU(D.o,a7,a7,a7,a7,D.f,a7,a7,a7,a7,new C.bf(C.r(16),D.z),a7,a7,Y.pB)
l=D.b.q(l.a.a)
if(l.length===0)l="..."
return C.aS(new C.b7(new C.aD(0,576,0,w.a.b*0.9),C.t(a7,C.x(C.a([p,B.a_6,new C.bP(1,D.ao,q,a7),B.a_6,new C.ab(1/0,48,C.ct(C.M(C.a([S.a3V,D.P,new C.bP(1,D.ao,C.d("Explicar Art. "+l+" da "+a6.gCf().c,a7,1,D.w,a7,a7,a7,a7,a7,a7),a7)],o),D.j,a7,D.d,D.H,0,a7,a7),a7,n,m),a7)],o),D.j,a7,D.d,D.H,0,D.i),D.h,a7,a7,new C.u(T.qc,a7,s,t,a7,a7,D.k),a7,a7,a7,new C.O(v,16,u,0),new C.O(r,20,a9,20+a8.r.d),a7,a7,a7),a7),a7,a7,a7)},
azD(d,e,f,g){var w=null,v=f==null?w:C.ak(f,B.om,w,w,w,16),u=g==null?w:g+"  ",t=(d-20)/2
return C.ed(w,new C.cb(4,C.r(12),L.mQ),w,new C.O(12,t,12,t),w,w,w,w,!0,new C.cb(4,C.r(12),L.mQ),w,w,w,w,w,G.fU,!0,w,w,w,w,new C.cb(4,C.r(12),new C.as(D.o.j(0.6),1,D.C,-1)),w,w,w,w,w,w,w,w,B.e0t,e,w,w,w,w,w,!0,w,w,w,w,!0,!0,!1,w,v,w,w,B.dVO,u,w,w,w,w,w,w,w,w,w)},
blK(d,e){return this.azD(40,d,e,null)},
blL(d,e,f){return this.azD(d,e,null,f)}}
A.a0Y.prototype={
gaFF(){var w=new C.aL(Date.now(),0,!1),v=new A.cdA()
return"me-explique-"+C.cH(w)+"-"+C.n(v.$1(C.cB(w)))+"-"+C.n(v.$1(C.d9(w)))},
OK(d,e,f,g){return this.bjo(d,e,f,g)},
bjo(d,e,f,g){var w=0,v=C.l(x.H),u=1,t=[],s,r,q,p
var $async$OK=C.h(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
H.pp()
s=$.ro()
r=C.a([AE.RF(e,g,f)],x.gr)
w=6
return C.b(s.ht(0,AS.ta(C.a([f],x.s),r,"Transcri\xe7\xe3o do Me Explique",null)),$async$OK)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
if(d.e!=null)d.a_(x.aU).f.aJ(B.dQj)
w=5
break
case 2:w=1
break
case 5:return C.j(null,v)
case 1:return C.i(t.at(-1),v)}})
return C.k($async$OK,v)},
A(d){var w,v,u=this,t=null,s=C.aA(d),r=x.l,q=C.ac(d,D.Y,r).w,p=u.c,o=p.length,n=o===1?"fala registrada":"falas registradas",m=x.p
n=C.M(C.a([C.a0(C.x(C.a([B.ekA,C.d(""+o+" "+n,t,t,t,t,t,Az.mG,t,t,t)],m),D.n,t,D.d,D.e,0,D.i),1),C.aY(!1,D.G,!0,t,C.aB(!1,t,!0,B.dOx,D.b4,!0,t,t,t,t,t,t,t,t,t,t,t,new A.cdB(d),t,t,t,t,t,t,t),D.h,R.et,0,t,t,D.b4,t,t,D.T)],m),D.j,t,D.d,D.e,0,t,t)
o=p.length
o=o===0?B.dg_:A7.fV(!0,t,t,new A.cdC(u),o,t,D.af,t,t,D.A,new A.cdD(),!0)
r=C.ac(d,D.by,r).w
w=p.length===0?t:new A.cdE(u,d)
w=C.a0(Q.d1(B.bxm,t,B.emq,w,C.bU(D.o,D.o.j(0.6),t,t,t,D.f,t,AQ.ic,t,t,new C.bf(C.r(999),D.z),t,t,Y.pB)),1)
v=p.length===0?t:new A.cdF(u,d)
v=Q.d1(B.bxS,t,B.efa,v,C.bU(R.et,t,t,t,t,D.a5,t,D.lu,AT.Ms,t,new C.bf(C.r(999),D.z),t,t,Ai.As))
return C.t(t,C.x(C.a([new C.B(D.fX,n,t),B.a_4,new C.bP(1,D.ao,o,t),B.a_4,new C.B(new C.O(16,12,16,12+r.r.d),C.M(C.a([w,D.P,v,D.P,C.aY(!1,D.G,!0,t,C.aB(!1,t,!0,B.dPc,D.b4,!0,t,t,t,t,t,t,t,t,t,t,t,p.length===0?t:new A.cdG(u,d),t,t,t,t,t,t,t),D.h,R.et,0,t,t,D.b4,t,t,D.T)],m),D.j,t,D.d,D.e,0,t,t),t)],m),D.j,t,D.d,D.H,0,D.i),D.h,t,new C.aD(0,1/0,0,q.a.b*0.85),new C.u(s.fx,t,t,A2.hQ,t,t,D.k),t,t,t,t,t,t,t,t)}}
A.ap2.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcW())
w.au$=null
w.a5()},
bf(){this.bU()
this.bT()
this.cX()}}
A.apa.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcW())
w.au$=null
w.a5()},
bf(){this.bU()
this.bT()
this.cX()}}
A.aXI.prototype={}
A.a9Y.prototype={
K(){return new A.aj8(C.a([],x.gJ))}}
A.aj8.prototype={
a2(){var w,v,u,t,s,r,q,p=this,o=null,n=y.a
p.a7()
w=p.a.c
v=$.ay()
p.w!==$&&C.c0()
p.w=new C.cj(new C.em(w,D.dA,D.cr),v)
u=$.dVB()
v=x.bL
w=A.dYi(C.a([$.edM(),$.edO(),$.edL(),$.edP(),$.edN(),$.edK()],x.f9),u.at,"Cards de estudo do Professor: ideia central, exemplo, pegadinha, questao rapida e proximo passo.",Au.rd,n,"Use somente Column, Row, Card, Text, Divider e Button.\nMonte no maximo 5 cards curtos em portugues simples: Ideia central,\nExemplo pratico, Pegadinha, Questao rapida e Proximo passo.\nBotoes so podem usar as acoes questao_rapida, exemplo e proximo_passo.\nNunca invente artigo, sumula, banca, precedente ou numero de lei.\nSe nao tiver certeza, escreva que precisa conferir na lei.\n",B.bT,u.c,"Professor GenUI Estudos Juridicos",v,x.h)
p.d!==$&&C.c0()
p.d=w
v=A.e0q(o,C.a([w],x.k1),B.bT,o,o,!1,B.f5B,v)
p.e!==$&&C.c0()
p.e=v
w=C.a([new A.Hs(w)],x.fO)
t=A.ePf(w,new A.b0d(C.a5([B.bT,new A.art(C.a([n],x.s),B.cu6)],x.e,x.aj)))
w=new A.b05(w,B.WN).boq(A.aqs(t))
s=C.fI(t,x.e_)
r=C.fI(w,x.lj)
q=C.aCS(B.dMe,x.N)
A.eJa(t)
r=new A.b0e(t,w,o,new A.b9P(q,!1,new A.b9S(s,r,o)))
r.b71(t,w,B.WN,o)
p.f!==$&&C.c0()
p.f=r
v.a.d.l2(0,new A.cpy(p))
v.a.e.l2(0,new A.cpz(p))
v.a.f.l2(0,p.gbc4())
r=p.a
w=r.c
v.aUW(A.eNq(r.d,w))
p.Om()},
p(){var w=this.w
w===$&&C.f()
w.a1$=$.ay()
w.Y$=0
w=this.e
w===$&&C.f()
w.ax=!0
w.a.p()
w.gaas().p()
this.a5()},
Om(){var w=0,v=C.l(x.H),u=this,t
var $async$Om=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=2
return C.b(A.aZH(null),$async$Om)
case 2:t=e
if(u.c!=null)u.l(new A.cpk(u,t))
return C.j(null,v)}})
return C.k($async$Om,v)},
bc5(d){var w=J.ejh(d),v=w==null?null:w
if(v==null)v=""
switch(v){case"questao_rapida":w="Responda em voz alta: regra, excecao e consequencia. Se travar em uma parte, volte ao card Ideia central."
break
case"exemplo":w="Monte assim: pessoa, conduta, regra aplicavel, excecao possivel e consequencia."
break
case"proximo_passo":w="Proximo passo marcado: reler a lei, sublinhar verbos e fazer uma questao comentada."
break
default:w="Acao recebida dos cards: "+v+"."
break}if(this.c!=null)this.l(new A.cpj(this,w))},
gawK(){var w,v,u,t,s
this.a.toString
w=$.GO()
v=w.a
v=v.Uw("firebase_ai_professor")
this.a.toString
u=$.dQj
w=w.a
t=w.r
s=this.z
return A.eI9(s,u,v,w.w,t)},
C4(){var w=0,v=C.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3
var $async$C4=C.h(function(c4,c5){if(c4===1){s.push(c5)
w=t}for(;;)switch(w){case 0:if(q.y){w=1
break}a3=q.gawK()
if(a3.length!==0){q.l(new A.cpn(q,a3))
w=1
break}q.a.toString
a4=$.GO().a
a5=J.x9(a4.r)
a6=a4.w
a4=q.c
a4.toString
w=3
return C.b(C.lU(null,null,!0,null,new A.cpo(q,a5,a6),a4,null,!0,x.y),$async$C4)
case 3:if(c5!==!0||q.c==null){w=1
break}q.l(new A.cpp(q))
t=5
a7={}
a4=q.f
a4===$&&C.f()
a8=a4.f
p="Voce e o Professor Juridico do Estudos Juridicos. Responda em portugues simples.\n"+(a8==null?a4.f=A.e9I(a4.e.c):a8)+"\nCrie uma superficie A2UI nova com surfaceId professor-genui-ia e catalogId https://direitoprime.com.br/catalogos/professor-genui-v1.json.\nUse no maximo 5 cards curtos. Nao invente artigo, sumula, banca, precedente ou numero de lei.\n"
a8=q.w
a8===$&&C.f()
o="Tema: "+D.b.q(a8.a.a)+"\nContexto da conversa: "+A.dSV(q.a.d,900)
q.a.toString
n=q.gbqJ()
w=8
return C.b(n.$2$instrucaoSistema$pedido(p,o),$async$C4)
case 8:m=c5
q.a.toString
w=9
return C.b(A.a3C(),$async$C4)
case 9:w=10
return C.b(q.Om(),$async$C4)
case 10:a9=a4.r
if(a9===$){a8=a4.e
b0=C.fI(a8.c.a,x.e_)
C.aCS(a8.a,x.N)
a4.r!==$&&C.bb()
a9=a4.r=new A.b9R(b0)}l=a9.c79(m,a4.bJX(null),!0)
a7.a=0
k=C.a([],x.s)
for(a4=l,a8=a4.length,b0=x.j,b1=x.i,b2=0;b2<a4.length;a4.length===a8||(0,C.I)(a4),++b2){j=a4[b2]
i=j
h=null
g=!1
f=null
e=!1
d=null
if(i instanceof A.FA){if(g)b3=h
else{g=!0
b4=i.a
h=b4
b3=b4}b3=typeof b3=="string"
if(b3){if(g)b5=h
else{g=!0
b4=i.a
h=b4
b5=b4}d=b5}}else b3=!1
if(b3){if(J.x9(d).length!==0)J.bi(k,J.x9(d))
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
c1=C.iO([a1],!1,b1)
c1.$flags=3
c0.aUW(new A.a4a(c1));++a7.a}}if(q.c==null){r=[1]
w=6
break}q.l(new A.cpq(a7,q,k))
r.push(7)
w=6
break
case 5:t=4
c3=s.pop()
a2=C.a2(c3)
if(q.c==null){r=[1]
w=6
break}q.l(new A.cpr(q,a2))
r.push(7)
w=6
break
case 4:r=[2]
case 6:t=2
if(q.c!=null)q.l(new A.cps(q))
w=r.pop()
break
case 7:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$C4,v)},
HL(d,e){return this.bqK(d,e)},
bqK(d,e){var w=0,v=C.l(x.N),u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$HL=C.h(function(f,g){if(f===1)return C.i(g,v)
for(;;)switch(w){case 0:j=D.b.q($.GO().a.r)
i=$.ol
h=(i==null?$.ol=$.GN():i).tw("[DEFAULT]")
i=$.GM()
C.iA(h,i,!0)
w=3
return C.b(A.dZY(new C.u7(h)).gafC().z8(B.aMK,B.aMM,null,B.aOa),$async$HL)
case 3:t=$.ol
h=(t==null?$.ol=$.GN():t).tw("[DEFAULT]")
C.iA(h,i,!0)
w=4
return C.b(A.dZY(new C.u7(h)).X3(),$async$HL)
case 4:s=g
if(s==null||s.length===0)throw C.y(C.aR("App Check nao entregou token. Configure Play Integrity, DeviceCheck ou reCAPTCHA web e registre o aplicativo no Firebase."))
i=A.eo0(!0)
t=x.ce
r=C.a([A.e3Z(d)],t)
q=i.c
p=C.a([],x.mG)
o=new A.aus()
n=A.ey0(j)
m=q.a.b
l=Al.dtV("https","firebasevertexai.googleapis.com","v1beta/projects/"+m.d,null)
i=A.eko(i.d,i.e,q,i.r)
q=C.aqY()
if(q==null)q=new C.zT(C.a([],x.kG))
t=C.a([new A.xr("user",C.a([A.e3Z(e)],t))],x.od)
t=o.aXP(t,n,p,new A.bgl(null,1400,0.35,null,null,null,null,null,null,null),null,null,new A.xr("system",r))
w=5
return C.b(new A.bj_(m.a,q,i).Vg(new A.ceW(l,n).car(B.dRC),t).b2(o.gc74(),x.io).aL(0,AO.a_i),$async$HL)
case 5:o=g.gd2(0)
k=o==null?null:D.b.q(o)
if(k==null)k=""
if(k.length===0)throw C.y(C.aR("Firebase AI respondeu vazio para o modelo "+j+"."))
u=k
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$HL,v)},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.gawK(),k=x.p,j=C.M(C.a([B.btG,D.P,B.b7M,C.b6(m,m,m,m,Ap.e8,m,m,new A.cpt(d),m,m,m,"Fechar cards",m)],k),D.j,m,D.d,D.e,0,m,m),i=n.w
i===$&&C.f()
i=C.cT(m,D.r,!1,m,!0,D.t,m,C.cV(),i,m,m,m,m,m,2,B.bzq,D.D,!0,m,m,!0,m,!1,m,D.aJ,m,m,m,m,m,m,m,m,m,1,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,D.an,m,m,m,m,m,m,m,m,m,m,m,D.bB,!0,D.ai,m,D.aR,m,m,m,m)
w=n.y
v=w?m:n.gbqH()
u=w?B.dOC:B.bxw
v=Q.d1(u,m,C.d(w?"Gerando cards":"Gerar com Firebase AI, com aviso de quota",m,m,m,m,m,m,m,m,m),v,m)
w=C.d(l.length===0?"Firebase AI liberado pelo Remote Config. A chamada ainda pede confirmacao.":l,m,m,m,m,m,B.e5s,m,m,m)
u=C.d(n.x,m,m,m,m,m,B.e1m,m,m,m)
t=C.aA(d).bYE(D.dI,B.aPd,C.aA(d).ok.bUp(D.f,D.f))
s=C.a([],k)
for(r=n.r,q=r.length,p=0;p<r.length;r.length===q||(0,C.I)(r),++p){o=r[p]
s.push(new A.a44(o,new A.IH(o)))}return C.aY(!1,D.G,!0,m,C.cg(!0,C.dE(C.x(C.a([j,D.ak,B.eiy,D.y,i,D.Z,v,D.N,w,D.N,u,D.aa,new C.BQ(t,C.x(s,D.ax,m,D.d,D.e,0,D.i),m)],k),D.ax,m,D.d,D.e,0,D.i),m,D.D,m,B.b4A,m,m,!1,D.A),D.X,!1),D.h,D.M,0,m,m,m,m,m,D.T)}}
A.aCn.prototype={}
A.Ww.prototype={
gd2(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=this.a
A:{w=a2.length
v=a1
if(w<=0){u=this.b
B:{if(u instanceof A.aaF){t=u.a
s=u.b
r=t!=null?" due to "+t.n(0):""
q=s!=null?": "+s:""
C.aF(A.dOO("Response was blocked"+r+q))}break B}break A}p=w>=1
r=p
o=a1
n=a1
if(r){n=a2[0]
o=n.d
r=o
if(B.a1C!==r)r=B.a1D===o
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
q=C.aF(A.dOO("Candidate was blocked due to "+r+q))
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
a0=h}q=D.c.aP(a0,new A.bgi())}else{a0=a1
q=!1}if(q){v=x.jB
v=new C.eL(new C.R(new C.e_(a0,v),new A.bgj(),v.i("R<K.E>")),new A.bgk(),v.i("eL<K.E,c>")).hQ(0)
break A}if(p)break A
v=r}return v}}
A.aaF.prototype={}
A.bSL.prototype={}
A.Nd.prototype={}
A.bCI.prototype={}
A.WB.prototype={}
A.Or.prototype={}
A.bhZ.prototype={}
A.Ry.prototype={
R(){return"UrlRetrievalStatus."+this.b},
aE(){return this.c}}
A.a_K.prototype={}
A.bSG.prototype={}
A.Q3.prototype={}
A.Hi.prototype={
R(){return"BlockReason."+this.b},
aE(){return this.c},
n(d){return this.b}}
A.xH.prototype={
R(){return"HarmCategory."+this.b},
n(d){return this.b},
aE(){return this.c}}
A.Os.prototype={
R(){return"HarmProbability."+this.b},
aE(){return this.c},
n(d){return this.b}}
A.ata.prototype={}
A.Vl.prototype={}
A.lA.prototype={
R(){return"FinishReason."+this.b},
aE(){return this.c},
n(d){return this.b}}
A.P6.prototype={}
A.Hz.prototype={
R(){return"ContentModality."+this.b},
n(d){return this.b},
aE(){return this.c}}
A.P1.prototype={
R(){return"MediaResolution."+this.b},
aE(){return this.c}}
A.asv.prototype={
aE(){var w=C.H(x.N,x.X)
w.m(0,"maxOutputTokens",this.b)
w.m(0,"temperature",this.c)
return w}}
A.bgl.prototype={
aE(){var w=C.ca(this.b1f(),x.N,x.X)
return w}}
A.atw.prototype={
R(){return"CodeLanguage."+this.b},
aE(){return this.c}}
A.XC.prototype={
R(){return"Outcome."+this.b},
aE(){return this.c}}
A.bKl.prototype={
R(){return"Task."+this.b}}
A.dR2.prototype={}
A.ceW.prototype={
car(d){var w=this.a,v=w.gnG(),u=this.b
return w.aqc(0,C.dP_(v,C.a([u.b,u.a+":"+d.b],x.s),C.a_(v).c))}}
A.b3K.prototype={}
A.b3I.prototype={}
A.dP6.prototype={}
A.bj_.prototype={
a0U(){var w=0,v=C.l(x.R),u,t=this,s,r,q
var $async$a0U=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:r=x.N
r=C.H(r,r)
r.m(0,"x-goog-api-key",t.a)
r.m(0,"x-goog-api-client","vertexai-dart/5.3.0")
r.m(0,"Content-Type","application/json")
s=t.c.$0()
q=r
w=3
return C.b(x.dj.b(s)?s:C.dc(s,x.R),$async$a0U)
case 3:q.v(0,e)
u=r
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$a0U,v)},
Vg(d,e){return this.c4u(d,e)},
c4u(d,e){var w=0,v=C.l(x.G),u,t=this,s,r,q,p
var $async$Vg=C.h(function(f,g){if(f===1)return C.i(g,v)
for(;;)switch(w){case 0:w=3
return C.b(t.a0U(),$async$Vg)
case 3:s=g
r=$.eiB()
w=4
return C.b(t.b.qx("POST",d,s,r.gjO().bF(e),null),$async$Vg)
case 4:q=g
p=q.b
if(p>=500)throw C.y(A.dOO("Server Error ["+p+"]: "+q.gvY(0)))
p=q.w
p=r.goh().bF(p)
p.toString
u=x.G.a(p)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$Vg,v)}}
A.xr.prototype={
aE(){var w,v,u=C.H(x.N,x.X),t=this.a
if(t!=null)u.m(0,"role",t==="function"?"user":t)
w=this.b
v=C.a_(w).i("aa<1,Q>")
w=C.G(new C.aa(w,new A.b7O(),v),v.i("at.E"))
u.m(0,"parts",w)
return u}}
A.na.prototype={
aE(){var w,v=C.H(x.N,x.K),u=this.a
if(u!=null)v.m(0,"thought",u)
w=this.b
if(w!=null)v.m(0,"thoughtSignature",w)
return v}}
A.Rv.prototype={
aE(){var w=C.ca(x.G.a(this.B8()),x.N,x.X)
w.v(0,this.c)
return w}}
A.uQ.prototype={
aE(){var w,v=C.ca(x.G.a(this.B8()),x.N,x.X)
v.m(0,"text",this.c)
w=this.d
if(w!=null)v.m(0,"speechMetadata",w.aE())
return v}}
A.axd.prototype={
aE(){var w,v=this,u=x.N,t=x.X,s=C.ca(x.G.a(v.B8()),u,t)
t=C.H(u,t)
t.m(0,"data",D.lL.gjO().bF(v.d))
t.m(0,"mimeType",v.c)
w=v.e
if(w!=null)t.m(0,"willContinue",w)
s.m(0,"inlineData",t)
t=v.f
if(t!=null)s.m(0,"mediaResolution",C.a5(["level",t.c],u,u))
return s}}
A.aw9.prototype={
aE(){var w=this,v=x.N,u=x.X,t=C.ca(x.G.a(w.B8()),v,u)
u=C.H(v,u)
u.m(0,"name",w.c)
u.m(0,"args",w.d)
v=w.e
if(v!=null)u.m(0,"id",v)
t.m(0,"functionCall",u)
return t},
gbK(d){return this.c}}
A.avp.prototype={
aE(){var w,v=this,u=x.N,t=C.ca(x.G.a(v.B8()),u,x.X)
t.m(0,"file_data",C.a5(["file_uri",v.d,"mime_type",v.c],u,u))
w=v.e
if(w!=null)t.m(0,"mediaResolution",C.a5(["level",w.c],u,u))
return t}}
A.avd.prototype={
aE(){var w=x.N,v=C.ca(x.G.a(this.B8()),w,x.X)
v.m(0,"executableCode",C.a5(["language",this.c.c,"code",this.d],w,w))
return v}}
A.atv.prototype={
aE(){var w=x.N,v=C.ca(x.G.a(this.B8()),w,x.X)
v.m(0,"codeExecutionResult",C.a5(["outcome",this.c.c,"output",this.d],w,w))
return v}}
A.aus.prototype={
c75(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="error",k="candidates",j="promptFeedback",i="usageMetadata",h=x.f.b(d),g=!1
if(h){w=J.P(d)
v=w.h(d,l)
if(v==null)w=w.V(d,l)
else w=!0
if(w)g=v!=null}else v=m
if(g){u=h?v:J.w(d,l)
throw C.y(A.eO4(u==null?C.Tz(u):u))}A:{g=!1
if(h){w=J.P(d)
t=w.h(d,k)
if(t==null)w=w.V(d,k)
else w=!0
if(w)g=x.j.b(t)}else t=m
if(g){g=h?t:J.w(d,k)
g=J.bC(x.W.a(g),A.eHE(),x.ho)
g=C.G(g,g.$ti.i("at.E"))
break A}g=C.a([],x.ko)
break A}B:{w=!1
if(h){s=J.P(d)
r=s.h(d,j)
if(r==null)s=s.V(d,j)
else s=!0
if(s)w=r!=null}else r=m
if(w){q=h?r:J.w(d,j)
w=A.eFD(q==null?C.Tz(q):q)
break B}w=m
break B}C:{s=!1
if(h){p=J.P(d)
o=p.h(d,i)
if(o==null)p=p.V(d,i)
else p=!0
if(p)s=o!=null}else o=m
if(s){n=h?o:J.w(d,i)
A.eO8(n==null?C.Tz(n):n)
break C}break C}return new A.Ww(g,w)},
aXP(d,e,f,g,h,i,j){var w,v=C.H(x.N,x.X)
v.m(0,"model",e.b+"/"+e.a)
w=C.a_(d).i("aa<1,U<c,Q?>>")
w=C.G(new C.aa(d,new A.b9L(),w),w.i("at.E"))
v.m(0,"contents",w)
v.m(0,"generationConfig",g.aE())
v.m(0,"systemInstruction",j.aE())
return v}}
A.avy.prototype={
n(d){return"FirebaseAIException: "+this.a},
$ibu:1}
A.axl.prototype={
n(d){return this.a},
$ibu:1}
A.aF1.prototype={$ibu:1}
A.aCL.prototype={
n(d){return"Enable Firebase AI Logic in your Firebase project by visiting the Firebase Console at https://console.firebase.google.com/project/"+C.a7(this.a,"projects/","")+'/ailogic and clicking "Get started". If you enabled this API recently, wait a few minutes for the action to propagate to our systems and then retry.'},
$ibu:1}
A.aAx.prototype={
n(d){return this.a},
$ibu:1}
A.aCK.prototype={
n(d){return this.a},
$ibu:1}
A.avz.prototype={
n(d){return this.a+"\nThis indicates a problem with the Firebase AI Logic SDK. Try updating to the latest version (https://pub.dev/packages/firebase_ai/versions), or file an issue at https://github.com/firebase/flutterfire/issues."},
$ibu:1}
A.avx.prototype={}
A.bGS.prototype={
aE(){var w,v=C.H(x.N,x.X),u=this.a
if(u!=null)v.m(0,"speaker",u)
w=this.b
if(w!=null)v.m(0,"style",w)
return v}}
A.HU.prototype={
gafC(){var w,v=this.d
if(v==null){v=$.dOR
if(v==null){v=$.b_B()
w=new A.P3(new A.avB(""),null)
$.lW().m(0,w,v)
$.dOR=w
v=w}v=this.d=v.TW(this.c).asv()}return v},
a0a(){var w=0,v=C.l(x.H),u=this,t,s
var $async$a0a=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:$.dZX.H(0,u.c.a.a)
t=u.d
u.d=null
s=t==null?null:t.p()
w=2
return C.b(x.B.b(s)?s:C.dc(s,x.H),$async$a0a)
case 2:return C.j(null,v)}})
return C.k($async$a0a,v)},
X3(){var w=0,v=C.l(x.x),u,t=this,s
var $async$X3=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:s=t.gafC()
u=s.xi(!1)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$X3,v)}}
A.b0M.prototype={}
A.b0R.prototype={}
A.b1e.prototype={}
A.b1f.prototype={}
A.a2N.prototype={
ab6(){var w=0,v=C.l(x.j6),u=this,t
var $async$ab6=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:t=u.a
$.dPB.h(0,t)
t=C.aR("No WindowsCustomProvider has been activated for app "+t+".")
throw C.y(t)
return C.j(null,v)}})
return C.k($async$ab6,v)}}
A.P3.prototype={
b7n(d){var w=d.a.a
A.dZV($.e0w.bo(0,w,new A.bp4(d)),w)
$.dPA.m(0,w,new C.eV(null,null,x.og))
w=this.a2Q(d)
this.c!==$&&C.c0()
this.c=w},
a2Q(d){return this.bJ1(d)},
bJ1(d){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$a2Q=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.aa4(d.a.a),$async$a2Q)
case 7:q=f
if(r.e){w=1
break}p=new C.HL(q)
r.d=A.enG(p,A.eKz()).cQ(new A.bp3(r,d))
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
return C.k($async$a2Q,v)},
TW(d){return $.e0v.bo(0,d.a.a,new A.bp5(d))},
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
t=$.dPA.H(0,u.gh9().a.a)
t=t==null?null:t.aH(0)
w=4
return C.b(x._.b(t)?t:C.dc(t,x.z),$async$p)
case 4:$.dPB.H(0,u.gh9().a.a)
if($.e0w.H(0,u.gh9().a.a)!=null)A.dZV(null,u.gh9().a.a)
$.e0v.H(0,u.gh9().a.a)
return C.j(null,v)}})
return C.k($async$p,v)},
asv(){return this},
z8(d,e,f,g){return this.bTk(d,e,f,g)},
bTk(d,e,f,g){var w=0,v=C.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$z8=C.h(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
$.dPB.H(0,s.gh9().a.a)
p=s.gh9()
o=C.cf()
if(o===D.cG){o=d==null?null:"playIntegrity"
if(o==null)o="playIntegrity"}else o=null
if(C.cf()!==D.bZ)n=C.cf()===D.e0
else n=!0
if(n){n=e==null?null:"deviceCheck"
if(n==null)n="deviceCheck"}else n=null
w=6
return C.b(s.b.a4G(p.a.a,o,n,A.eDO(d,e,g),A.eDV(d,e),null),$async$z8)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
p=C.a2(l)
if(p instanceof C.hQ){r=p
q=C.am(l)
A.dFj(r,q)}else throw l
w=5
break
case 2:w=1
break
case 5:return C.j(null,v)
case 1:return C.i(t.at(-1),v)}})
return C.k($async$z8,v)},
xi(d){return this.aYQ(!1)},
aYQ(d){var w=0,v=C.l(x.x),u,t=2,s=[],r=this,q,p,o,n,m
var $async$xi=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.X4(r.gh9().a.a,!1),$async$xi)
case 7:o=f
u=o
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
o=C.a2(m)
if(o instanceof C.hQ){q=o
p=C.am(m)
A.dFj(q,p)}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$xi,v)},
Az(){var w=0,v=C.l(x.N),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Az=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.WX(r.gh9().a.a),$async$Az)
case 7:o=e
u=o
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
o=C.a2(m)
if(o instanceof C.hQ){q=o
p=C.am(m)
A.dFj(q,p)}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$Az,v)}}
A.a8t.prototype={
u(d,e){var w=this
if(e==null)return!1
if(!(e instanceof A.a8t)||C.ax(e)!==C.ax(w))return!1
if(w===e)return!0
return A.dxz(w.a,e.a)&&A.dxz(w.b,e.b)},
gG(d){var w=[C.ax(this)]
D.c.v(w,[this.a,this.b])
return A.aYl(w)},
n(d){return"InternalAppCheckTokenResult(token: "+this.a+", expirationTimestamp: "+C.n(this.b)+")"}}
A.VM.prototype={
u(d,e){var w=this
if(e==null)return!1
if(!(e instanceof A.VM)||C.ax(e)!==C.ax(w))return!1
if(w===e)return!0
return A.dxz(w.a,e.a)&&A.dxz(w.b,e.b)},
gG(d){var w=[C.ax(this)]
D.c.v(w,[this.a,this.b])
return A.aYl(w)},
n(d){return"CustomAppCheckToken(token: "+this.a+", expireTimeMillis: "+this.b+")"}}
A.csD.prototype={
hW(d,e,f){if(C.kY(f)){e.it(0,4)
e.a9L(f)}else if(f instanceof A.a8t){e.it(0,129)
this.hW(0,e,[f.a,f.b])}else if(f instanceof A.VM){e.it(0,130)
this.hW(0,e,[f.a,f.b])}else this.aci(0,e,f)},
oC(d,e){var w,v,u
switch(d){case 129:w=this.m5(0,e)
w.toString
x.W.a(w)
v=J.P(w)
u=v.h(w,0)
u.toString
return new A.a8t(C.be(u),C.ew(v.h(w,1)))
case 130:w=this.m5(0,e)
w.toString
x.W.a(w)
v=J.P(w)
u=v.h(w,0)
u.toString
C.be(u)
w=v.h(w,1)
w.toString
return new A.VM(u,C.ea(w))
default:return this.ach(d,e)}}}
A.avB.prototype={
a4G(d,e,f,g,h,i){return this.bTh(d,e,f,g,h,i)},
bTh(d,e,f,g,h,i){var w=0,v=C.l(x.H),u=this,t,s,r
var $async$a4G=C.h(function(j,k){if(j===1)return C.i(k,v)
for(;;)switch(w){case 0:t="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.activate"+u.b
s=A
r=x.A
w=2
return C.b(new C.m_(t,B.x1,null,x.q).f6(0,[d,e,f,g,h,i]),$async$a4G)
case 2:s.dxL(r.a(k),t,!0)
return C.j(null,v)}})
return C.k($async$a4G,v)},
X4(d,e){return this.aYO(d,!1)},
aYO(d,e){var w=0,v=C.l(x.x),u,t=this,s,r,q,p
var $async$X4=C.h(function(f,g){if(f===1)return C.i(g,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.getToken"+t.b
r=C
q=A
p=x.A
w=3
return C.b(new C.m_(s,B.x1,null,x.q).f6(0,[d,!1]),$async$X4)
case 3:u=r.bg(q.dxL(p.a(g),s,!0))
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$X4,v)},
aa4(d){return this.c8X(d)},
c8X(d){var w=0,v=C.l(x.N),u,t=this,s,r,q,p
var $async$aa4=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.registerTokenListener"+t.b
q=A
p=x.A
w=3
return C.b(new C.m_(s,B.x1,null,x.q).f6(0,[d]),$async$aa4)
case 3:r=q.dxL(p.a(f),s,!1)
r.toString
u=C.be(r)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$aa4,v)},
WX(d){return this.aYm(d)},
aYm(d){var w=0,v=C.l(x.N),u,t=this,s,r,q,p
var $async$WX=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.getLimitedUseAppCheckToken"+t.b
q=A
p=x.A
w=3
return C.b(new C.m_(s,B.x1,null,x.q).f6(0,[d]),$async$WX)
case 3:r=q.dxL(p.a(f),s,!1)
r.toString
u=C.be(r)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$WX,v)}}
A.bdR.prototype={}
A.bTM.prototype={}
A.bTN.prototype={}
A.IH.prototype={
u(d,e){if(e==null)return!1
if(J.b8(e)!==C.ax(this))return!1
return e instanceof A.IH&&e.a==this.a},
gG(d){return C.aP(C.ax(this),C.vi(this.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){var w="<optimized out>#"
if(C.ax(this)===B.f4E)return"["+(w+C.dx(this.a))+"]"
return"[ObjectKey "+(w+C.dx(this.a))+"]"}}
A.aua.prototype={
n(d){return this.a}}
A.Xz.prototype={
n(d){return this.a}}
A.bra.prototype={
Ek(d){var w,v,u=this
if(isNaN(d))return u.fy.z
w=d==1/0||d==-1/0
if(w){w=D.l.gu4(d)?u.a:u.b
return w+u.fy.y}w=D.l.gu4(d)?u.a:u.b
v=u.k2
v.a+=w
w=Math.abs(d)
if(u.x)u.bqm(w)
else u.afR(w)
w=D.l.gu4(d)?u.c:u.d
w=v.a+=w
v.a=""
return w.charCodeAt(0)==0?w:w},
bqm(d){var w,v,u,t=this
if(d===0){t.afR(d)
t.aBH(0)
return}w=D.l.eN(Math.log(d)/$.dWz())
v=d/Math.pow(10,w)
u=t.z
if(u>1&&u>t.Q)while(D.m.a4(w,u)!==0){v*=10;--w}else{u=t.Q
if(u<1){++w
v/=10}else{--u
w-=u
v*=Math.pow(10,u)}}t.afR(v)
t.aBH(w)},
aBH(d){var w,v=this,u=v.fy,t=v.k2,s=t.a+=u.w
if(d<0){d=-d
u=t.a=s+u.r}else if(v.w){u=s+u.f
t.a=u}else u=s
s=v.ch
w=D.m.n(d)
if(v.k4===0)t.a=u+D.b.aM(w,s,"0")
else v.bNL(s,w)},
aBv(d){var w
if(D.l.gu4(d)&&!D.l.gu4(Math.abs(d)))throw C.y(C.d2("Internal error: expected positive number, got "+C.n(d),null))
w=D.l.eN(d)
return w},
bKN(d){if(d==1/0||d==-1/0)return $.dMJ()
else return D.l.ac(d)},
afR(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0={}
a0.a=null
a0.b=d.at
a0.c=d.ay
w=a1==1/0||a1==-1/0
if(w){a0.a=D.l.a8(a1)
v=0
u=0
t=0}else{w={}
s=d.aBv(a1)
a0.a=s
r=a1-s
w.a=r
if(D.l.a8(r)!==0){a0.a=a1
w.a=0}new A.bre(a0,w,d,a1).$0()
t=C.ea(Math.pow(10,a0.b))
q=t*d.dx
p=D.l.a8(d.bKN(w.a*q))
if(p>=q){a0.a=a0.a+1
p-=q}else if(A.e0K(p)>A.e0K(D.m.a8(d.aBv(w.a*q))))w.a=p/q
u=D.m.k5(p,t)
v=D.m.a4(p,t)}s=a0.a
if(typeof s=="number"&&s>$.dMJ()){o=D.l.fD(Math.log(s)/$.dWz())-$.ef9()
n=D.l.ac(Math.pow(10,o))
if(n===0)n=Math.pow(10,o)
m=D.b.aV("0",D.m.a8(o))
s=D.l.a8(s/n)}else m=""
l=u===0?"":D.m.n(u)
k=d.bAQ(s)
j=k+(k.length===0?l:D.b.aM(l,d.dy,"0"))+m
i=j.length
if(a0.b>0)h=a0.c>0||v>0
else h=!1
if(i!==0||d.Q>0){j=D.b.aV("0",d.Q-i)+j
i=j.length
for(w=d.k2,g=d.k4,f=0;f<i;++f){e=C.f4(j.charCodeAt(f)+g)
w.a+=e
d.brU(i,f)}}else if(!h)d.k2.a+=d.fy.e
if(d.r||h)d.k2.a+=d.fy.b
if(h)d.bqn(D.m.n(v+t),a0.c)},
bAQ(d){var w
if(d===0)return""
w=J.a3(d)
return D.b.O(w,"-")?D.b.aC(w,1):w},
bqn(d,e){var w,v,u,t,s=d.length,r=e+1
for(;;){w=s-1
if(!(d.charCodeAt(w)===$.dWS()&&s>r))break
s=w}for(r=this.k2,v=this.k4,u=1;u<s;++u){t=C.f4(d.charCodeAt(u)+v)
r.a+=t}},
bNL(d,e){var w,v,u,t,s
for(w=e.length,v=d-w,u=this.fy.e,t=this.k2,s=0;s<v;++s)t.a+=u
for(v=this.k4,s=0;s<w;++s){u=C.f4(e.charCodeAt(s)+v)
t.a+=u}},
brU(d,e){var w,v=this,u=d-e
if(u<=1||v.e<=0)return
w=v.f
if(u===w+1)v.k2.a+=v.fy.c
else if(u>w&&D.m.a4(u-w,v.e)===1)v.k2.a+=v.fy.c},
n(d){return"NumberFormat("+this.fx+", "+C.n(this.fr)+")"}}
A.ayK.prototype={}
A.brb.prototype={
bFJ(){var w,v,u,t,s,r,q,p,o,n=this,m=n.f
m.b=n.a29()
w=n.bFU()
m.d=n.a29()
v=n.b
if(v.cl()===";"){++v.b
m.a=n.a29()
for(u=w.length,t=v.a,s=t.length,r=0;r<u;r=q){q=r+1
p=D.b.Z(w,r,Math.min(q,u))
r=v.b
o=r+1
if(D.b.Z(t,r,Math.min(o,s))!==p&&r<s)throw C.y(C.eE("Positive and negative trunks must be the same",w,null))
v.b=o}m.c=n.a29()}else{m.a=m.a+m.b
m.c=m.d+m.c}if(n.c)if(m.ay==null){v=$.eiI()
u=v.h(0,n.e.toUpperCase())
if(u==null){v=v.h(0,"DEFAULT")
v.toString}else v=u
m.ay=v}v=m.ay
if(v!=null)m.x=m.y=v},
a29(){var w,v,u,t=new C.et(""),s=this.w=!1,r=this.b,q=r.a,p=q.length
for(;;){if(this.c72(t)){w=r.b
v=w+1
u=D.b.Z(q,w,Math.min(v,p))
r.b=v
v=u.length!==0
w=v}else w=s
if(!w)break}s=t.a
return s.charCodeAt(0)==0?s:s},
c72(d){var w,v,u,t=this,s=t.b
if(s.b>=s.a.length)return!1
w=s.cl()
if(w==="'"){v=s.lt(2)
if(v.length===2&&v[1]==="'"){++s.b
d.a+="'"}else t.w=!t.w
return!0}if(t.w)d.a+=w
else switch(w){case"#":case"0":case",":case".":case";":return!1
case"\xa4":d.a+=t.d
break
case"%":s=t.f
u=s.e
if(u!==1&&u!==100)throw C.y(B.a1J)
s.e=100
d.a+=t.a.d
break
case"\u2030":s=t.f
u=s.e
if(u!==1&&u!==1000)throw C.y(B.a1J)
s.e=1000
d.a+=t.a.x
break
default:d.a+=w}return!0},
bFU(){var w,v,u,t,s,r=this,q=new C.et(""),p=r.b,o=p.a,n=o.length,m=!0
for(;;){w=p.b
if(!(D.b.Z(o,w,Math.min(w+1,n)).length!==0&&m))break
m=r.c7a(q)}p=r.z
if(p===0&&r.y>0&&r.x>=0){v=r.x
if(v===0)v=1
r.Q=r.y-v
r.y=v-1
p=r.z=1}u=r.x
if(!(u<0&&r.Q>0)){if(u>=0){n=r.y
n=u<n||u>n+p}else n=!1
n=n||r.as===0}else n=!0
if(n)throw C.y(C.eE('Malformed pattern "'+o+'"',null,null))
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
c7a(d){var w,v,u,t,s,r=this,q=null,p=r.b,o=p.cl()
switch(o){case"#":if(r.z>0)++r.Q
else ++r.y
w=r.as
if(w>=0&&r.x<0)r.as=w+1
break
case"0":if(r.Q>0)throw C.y(C.eE('Unexpected "0" in pattern "'+p.a,q,q));++r.z
w=r.as
if(w>=0&&r.x<0)r.as=w+1
break
case",":w=r.as
if(w>0){r.r=!0
r.f.z=w}r.as=0
break
case".":if(r.x>=0)throw C.y(C.eE('Multiple decimal separators in pattern "'+p.n(0)+'"',q,q))
r.x=r.y+r.z+r.Q
break
case"E":d.a+=o
w=r.f
if(w.ax)throw C.y(C.eE('Multiple exponential symbols in pattern "'+p.n(0)+'"',q,q))
w.ax=!0
w.f=0;++p.b
if(p.cl()==="+"){v=p.c8I(0)
d.a+=v
w.at=!0}for(v=p.a,u=v.length;t=p.b,s=t+1,t=D.b.Z(v,t,Math.min(s,u)),t==="0";){p.b=s
d.a+=t;++w.f}if(r.y+r.z<1||w.f<1)throw C.y(C.eE('Malformed exponential pattern "'+p.n(0)+'"',q,q))
return!1
default:return!1}d.a+=o;++p.b
return!0}}
A.bHT.prototype={
c8I(d){var w=this.lt(1);++this.b
return w},
lt(d){var w=this.a,v=this.b
return D.b.Z(w,v,Math.min(v+d,w.length))},
cl(){return this.lt(1)},
n(d){return this.a+" at "+this.b}}
A.y5.prototype={
R(){return"PluralCase."+this.b}}
A.aBS.prototype={
n(d){return"Synchronous validation requires the schema at "+this.a.n(0)+", which is not registered. Add it to the SchemaRegistry, or use the asynchronous Schema.validate to fetch it."},
$ibu:1}
A.ov.prototype={
R(){return"JsonType."+this.b}}
A.bBA.prototype={}
A.bBB.prototype={}
A.bBC.prototype={
aYS(d){var w,v
for(w=this.b,w=new C.bw(w,C.N(w).i("bw<1,2>")).gS(0);w.t();){v=w.d
v.toString
if($.b_W().$2(v.b,d))return v.a}return null},
bJ0(d,e){A.e9r(d,e,new A.bBE(this))},
brx(d,e){var w
if(!d.gUC()||d.glm().length===0)return e
w=d.glm()
if(D.b.O(w,"/"))return this.bJS(e,w)
else return this.bpN(w,e)},
bJS(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=D.b.aC(e,1).split("/")
for(w=k.length,v=x.j,u=x.f,t=x.G,s=d,r=0;r<w;++r){q=k[r]
p=C.kC(q,0,q.length,D.aV,!1)
p=C.a7(p,"~1","/")
o=C.a7(p,"~0","~")
if(t.b(s)){p=J.d6(s)
if(!p.V(s,o))return l
s=p.h(s,o)}else if(u.b(s)&&J.eH(s,o))s=J.w(s,o)
else if(v.b(s)&&C.b9(o,l)!=null){n=C.eW(o,l,l)
p=J.P(s)
if(n<p.gD(s))s=p.h(s,n)
else return l}else return l}if(t.b(s))return s
else if(u.b(s))return t.a(s)
else if(C.hB(s)){w=x.N
v=x.X
if(s)m=C.H(w,v)
else{u=x.z
m=C.a5(["not",C.H(u,u)],w,v)}return m}return l},
bpN(d,e){var w={}
w.a=null
new A.bBD(w,C.au(x.G),d).$2$isRootOfResource(e,!0)
return w.a}}
A.ae8.prototype={
aIr(d){var w,v=d.F4(),u=this.r
if(u.V(0,v)){u.h(0,v)
return null}u=this.d
v=d.F4()
w=u.b.h(0,v)
if(w==null)C.aF(new A.aBS(v))
return u.brx(d,w)},
alh(d){var w=this
return new A.ae8(w.a,w.b,d,w.d,w.e,w.f,w.r)},
aNr(d){var w=this
return new A.ae8(w.a,w.b,w.c,w.d,d,w.f,w.r)}}
A.hc.prototype={
R(){return"ValidationErrorType."+this.b}}
A.mp.prototype={
cg(d){var w=this.a.kV(d.a)
return A.dNt(this.b.kV(d.b),w)},
aTW(d){var w,v,u,t=C.h_(this.a,x.N),s=C.h_(this.b,x.S)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.I)(d),++v){u=d[v]
t.v(0,u.a)
s.v(0,u.b)}return A.dNt(s,t)},
n(d){var w=this.a,v=this.b
return"Annotations(keys: "+w.gD(w)+", items: "+v.gD(v)+")"}}
A.tj.prototype={}
A.Qj.prototype={$ibu:1}
A.a62.prototype={
UX(){var w,v,u,t,s,r,q,p=this,o=p.r&=4294967293
if((o&1)!==0)return!1
if((o&36)===32)return!0
o&=4294967291
p.r=o
t=p.f
s=$.dH8
if(t===s)return!0
p.f=s
p.r=o|1
if(p.z>0&&!p.aU4()){p.r&=4294967294
return!0}r=$.ns
try{p.aUQ()
$.ns=p
w=p.a.$0()
o=!0
if(p.x)if((p.r&16)===0){o=p.y
o===$&&C.f()
o=!J.A(o,w)||p.z===0}if(o){p.y=w
p.x=!0
p.r&=4294967279;++p.z}}catch(q){v=C.a2(q)
u=C.am(q)
p.w=new A.Qj(v,u)
p.r|=16;++p.z}$.ns=r
p.aP_()
p.r&=4294967294
return!0},
Y_(d){var w,v,u=this
if(u.tX$==null){u.r|=36
for(w=u.nu$;w!=null;w=w.c){v=w.a
v===$&&C.f()
v.Y_(w)}}u.aSX(d)},
Wp(d){var w,v=this
if(v.tX$!=null){v.asN(d)
if(v.tX$==null){v.r&=4294967263
for(d=v.nu$;d!=null;d=d.c){w=d.a
w===$&&C.f()
w.Wp(d)}}}},
ap6(){var w,v=this.r
if((v&2)===0){this.r=v|6
for(w=this.tX$;w!=null;w=w.f){v=w.d
v===$&&C.f()
v.ap6()}}},
gB(d){var w,v,u=this
if((u.r&1)!==0)A.dMg()
w=u.lP()
u.UX()
if(w!=null)w.r=u.z
if((u.r&16)!==0){v=u.w
v.toString
A.dVl(v)}v=u.y
v===$&&C.f()
return v},
l2(d,e){return this.abQ(e)},
gbK(d){return this.c},
garf(){return this.d},
gaqO(){return this.e},
gaRs(){return this.r},
gx6(d){return this.z}}
A.aI2.prototype={}
A.afM.prototype={}
A.auQ.prototype={
alT(){var w,v,u=this,t=u.k0(0)
try{if((u.e&8)!==0)return
v=u.a
if(v==null)return
w=v.$0()
if(x.gY.b(w))u.c=w}finally{t.$0()}},
k0(d){var w,v=this,u=v.e
if((u&1)!==0)A.dMg()
u|=1
v.e=u
v.e=u&4294967287
v.aOZ()
v.aUQ()
$.x_=$.x_+1
w=$.ns
$.ns=v
return new A.bbG(v,w)},
ap6(){var w=this,v=w.e
if((v&2)===0){w.e=v|2
w.d=$.dDo
$.dDo=w}},
p(){if(((this.e|=8)&1)===0)this.anh()},
$0(){var w
try{this.alT()}catch(w){this.p()
throw w}return this.geg()},
aOZ(){var w,v,u=this,t=u.c
u.c=null
if(t!=null){$.x_=$.x_+1
w=$.ns
$.ns=null
try{t.$0()}catch(v){u.e=u.e&4294967294
u.e=u.e|8
u.anh()
throw v}finally{$.ns=w
A.dFU()}}},
anh(){var w,v,u=this
for(w=u.nu$;w!=null;w=w.c){v=w.a
v===$&&C.f()
v.Wp(w)}u.nu$=u.a=null
u.aOZ()},
gaRs(){return this.e},
gbK(d){return this.f}}
A.aJV.prototype={}
A.aCX.prototype={}
A.aCY.prototype={}
A.b3Y.prototype={}
A.axW.prototype={
aU4(){var w,v,u,t
for(w=this.nu$;w!=null;w=w.c){v=w.a
v===$&&C.f()
v=v.gx6(v)
u=w.r
u===$&&C.f()
t=!0
if(v===u)if(w.a.UX()){v=w.a
v=v.gx6(v)!==w.r}else v=t
else v=t
if(v)return!0}return!1},
aUQ(){var w,v,u,t
for(w=this.nu$;w!=null;w=t){v=w.a
v===$&&C.f()
u=v.KI$
if(u!=null)w.w=u
v.KI$=w
w.r=-1
t=w.c
if(t==null){this.nu$=w
break}}},
aP_(){var w,v,u,t,s=this.nu$
for(w=null;s!=null;s=v){v=s.b
u=s.r
u===$&&C.f()
if(u===-1){u=s.a
u===$&&C.f()
u.Wp(s)
if(v!=null)v.c=s.c
u=s.c
if(u!=null)u.b=v}else w=s
u=s.a
u===$&&C.f()
t=s.w
u.KI$=t
if(t!=null)s.w=null}this.nu$=w}}
A.bqG.prototype={}
A.qS.prototype={
gB(d){return C.aF(C.eU(null))},
gbK(d){return null},
garf(){return null},
gaqO(){return null},
n(d){return J.a3(this.gB(this))},
aE(){return this.gB(this)},
$0(){return this.gB(this)},
cl(){var w,v=$.ns
$.ns=null
try{w=this.gB(this)
return w}finally{$.ns=v}},
l2(d,e){return C.aF(C.eU(null))},
Y_(d){return C.aF(C.eU(null))},
Wp(d){return C.aF(C.eU(null))},
aSX(d){var w=this.tX$
if(w!==d&&d.e==null){d.f=w
if(w!=null)w.e=d
else A.edn(new A.bwM(this))
this.tX$=d}},
gx6(d){return C.aF(C.eU(null))},
UX(){return C.aF(C.eU(null))},
lP(){var w,v,u,t,s=this,r=$.ns
if(r==null)return null
w=s.KI$
if(w!=null){v=w.d
v===$&&C.f()
v=v!==r}else v=!0
if(v){u=new A.bqG()
u.r=0
u.a=s
v=u.b=r.nu$
u.d=r
u.w=w
if(v!=null)v.c=u
s.KI$=r.nu$=u
if((r.gaRs()&32)!==0)s.Y_(u)
return u}else{v=w.r
v===$&&C.f()
if(v===-1){w.r=0
v=w.c
if(v!=null){v.b=w.b
t=w.b
if(t!=null)t.c=v
v=r.nu$
w.b=v
w.c=null
r.nu$=v.c=w}return w}}return null},
abQ(d){return A.dZy(new A.bwN(this,d),null).$0()},
asN(d){var w,v,u,t=this.tX$
if(t!=null){w=d.e
v=d.f
if(w!=null){w.f=v
d.e=null}u=v==null
if(!u){v.e=w
d.f=null}if(d===t){this.tX$=v
if(u)A.edn(new A.bwO(this))}}}}
A.Eq.prototype={
UX(){return!0},
Y_(d){this.aSX(d)},
Wp(d){this.asN(d)},
l2(d,e){return this.abQ(e)},
gB(d){var w,v=this.lP()
if(v!=null)v.r=this.x
w=this.w
w===$&&C.f()
return w},
mc(d,e){var w=this.w
w===$&&C.f()
w=!J.A(e,w)
if(w){this.c32(e)
return!0}return!1},
c32(d){var w,v,u=this
if($.aZ9>100)A.dMg()
A.eOZ(u)
u.w=d
u.f=!0;++u.x
$.dH8=$.dH8+1
$.x_=$.x_+1
try{for(w=u.tX$;w!=null;w=w.f){v=w.d
v===$&&C.f()
v.ap6()}}finally{A.dFU()}},
gbK(d){return this.b},
garf(){return this.c},
gaqO(){return this.d},
gx6(d){return this.x}}
A.alk.prototype={}
var z=a.updateTypes(["y5()","C(U<c,Q?>)","m(D,mW<jI>,U<c,Q?>,m(mW<jI>))","ic(U<c,@>)","a9<~>()","C(j6)","c(k_)","C(c)","~()","c(c)","C(k_)","C(U<c,@>,l7)","~(pj)","l3(l3)","L<fK>(L<fK>,j6)","Q?(c,U<c,@>,l7)","Q?(c,U<c,@>,l7)(c)","hU?()","C(Q?)","Q?(Q?)","C(mn)","Q?(U<c,@>,l7)","K<D5>(c)","~(mm)","~(c)","C(rB)","U<c,@>(rB)","C(tb<jI>)","c(Xz)","C(ov)","p(Q?)","~(c,a01)","L<W9>()","U<c,tY>()","~(c,tY)","tY()","Q?(U<c,@>,l7)(ic(U<c,@>))","abv()","L<Ed>()","Q?(U<c,@>,l7)(c(Q?,U<c,@>))","lG<Q?>(Q?)","a9<~>([dNk?])","L<nG>(Q?)","nG(@)","C(ic?)","ic?(+pending,value(C,Q?))","c(U<c,@>,l7)","~(hU)","~(c,c?,l7)","i6<l5,lC>(i6<l5,lC>,dYk)","~(mW<jI>?)","m?(D,mW<jI>)","Pc(mW<jI>)","pl()","a9<~>?(U<c,@>,l7)","C(k_,L<mn>)","p(rB,rB)","C(kL)","ic(ic)","ck<c>(K<l5>,K<lC>,U<c,Q?>?)","~(r3)","~(kL)","T0(D)","a0Y(D)","~(@)","a9<c>({instrucaoSistema!c,pedido!c})","~(tb<jI>)","K<c>(c)","hV(D)","c(kL)","C(na)","C(uQ)","c(uQ)","Q(na)","Rv()","0&(Q,dB)","U<c,Q?>(xr)","HU()","a9<~>(HU)","a2N()","P3()","k_(Hs)","C(k_,k_)","ov(@)","c(ov)","C(hc)","U<c,Q?>(mn)","p(+(p,pj),+(p,pj))","c(Q?)","C(c,BZ<Eq<Q?>>)","C(+(c,kT),BZ<qS<Q?>>)","a12(lC)","a9<Q?>(Ok)","C(i6<l5,lC>)","C(uF)","+(p,C)(mW<jI>)","~(Q?)","C(c[C,C])","a9<yX>()","a9<c>(la,c)","P6(Q?)","Vl(Q?)","WB(Q?)","Or?(Q?)","a_K(Q?)","na(Q?)","Nd(Q?)","Q3(Q?)","C(c?)","c(c?)","p(fK,fK)","c(i6<l5,lC>)","a9<+logado,premium(C,C?)>()","Ww(Q)"])
A.bVP.prototype={
$2(d,e){d=d+e&536870911
d=d+((d&524287)<<10)&536870911
return d^d>>>6},
$S:58}
A.bVQ.prototype={
$1(d){d=d+((d&67108863)<<3)&536870911
d^=d>>>11
return d+((d&16383)<<15)&536870911},
$S:57}
A.bVR.prototype={
$1(d){var w,v,u,t,s,r,q
for(w=this.a,v=this.b,u=v.c-1,v=v.b;t=w.a,t<d;){t=w.c
if(t<0){w.c=t-1
s=0
r=16}else{s=v[t]
r=t===u?D.m.gDs(s):16;--w.c}w.b=D.m.oO(w.b,r)+s
w.a+=r}v=w.b
t-=d
q=D.m.XU(v,t)
w.b=v-D.m.oO(q,t)
w.a=t
return q},
$S:57}
A.bVS.prototype={
$0(){var w,v,u,t,s
for(w=this.a,v=w.$flags|0,u=1,t=0;t<8;++t){if(u===0)break
s=w[t]+u
v&2&&C.bM(w)
w[t]=s&255
u=s>>>8}},
$S:0}
A.bcH.prototype={
$1(d){return this.a.$2(d,this.b)},
$S:1111}
A.cxa.prototype={
$0(){return this.a.bIq(this.b)},
$S:229}
A.cx9.prototype={
$0(){return this.a.bIp(this.c,this.b)},
$S:290}
A.cxb.prototype={
$0(){return this.b.bx1(this.a.a)},
$S:290}
A.bsE.prototype={
$0(){var w,v=this.c,u=this.a,t=u.a
if(t==null){w=A.e1N(this.b.gtF(),!1)
u.a=w
v=w}else v=t
return v},
$S:z+37}
A.bsD.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=C.a([],x.fF),a8=x.N,a9=C.au(a8),b0=C.au(a8)
a8=a6.a
i=a8.cb6(a6.c)
w=i
try{for(h=w,g=h.length,f=a6.d,e=0;e<h.length;h.length===g||(0,C.I)(h),++e){v=h[e]
u=v
t=null
s=!1
r=null
q=!1
if(u instanceof A.FA){J.bi(a7,v)
continue}p=null
o=null
d=!1
if(u instanceof A.J6){if(s)a0=t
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
a4=a3}o=a4}}}if(d){n=a8.bWc(p)
m=f.$0().cY(n)
J.e4(a9,m)
if(!o)J.e4(b0,m)
J.bi(a7,new A.a4_(n))}}}catch(a5){l=C.a2(a5)
a8=l
if(a8 instanceof A.hU)$.dWF().m(0,a8,C.fI(a7,x.dR))
throw a5}k=a9.d3(b0)
try{if(J.ch(k))a6.d.$0().aOV(k)}catch(a5){j=C.a2(a5)
a8=j
h=x.bm
h=C.G(new C.e_(a7,h),h.i("K.E"))
if(a8 instanceof A.hU)$.dWF().m(0,a8,C.fI(h,x.dR))
throw a5}if(b0.a!==0)a6.d.$0().aTR(b0)
return a7},
$S:z+38}
A.b67.prototype={
$2(d,e){return e.ar(0,d)},
$S:z+49}
A.b06.prototype={
$2(d,e){return J.zF(e,new A.b07(d))},
$S:z+55}
A.b07.prototype={
$1(d){return A.GB(this.a.c,d.a)},
$S:z+20}
A.b08.prototype={
$1(d){return this.b.$2(d,this.a.a)},
$S:z+10}
A.dCU.prototype={
$1(d){return d.length!==0},
$S:1}
A.dKR.prototype={
$1(d){return d.c},
$S:z+6}
A.dwC.prototype={
$1(d){return A.aqs(C.a([d.a],x.Q))},
$S:z+81}
A.dwB.prototype={
$2(d,e){return A.GB(d.c,e.c)},
$S:z+82}
A.dwA.prototype={
$1(d){return this.a.$2(this.b,d)},
$S:z+10}
A.dEQ.prototype={
$1(d){return A.GB(d.c,this.a.c)},
$S:z+10}
A.dER.prototype={
$1(d){return d.gXq()},
$S:z+6}
A.bAe.prototype={
$0(){var w,v,u,t,s
for(w=this.b,v=this.a,u=this.c,t=0;t<w.length;++t){s=v.bcT(w,t)
if(s!=null)u.E(0,s)}},
$S:12}
A.bAf.prototype={
$0(){var w=this.a,v=this.b,u=A.e4p(!0,!1,v),t=w.a,s=C.N(t).i("bs<1>"),r=s.i("K.E")
w=w.gbIT()
A.ea0(C.cm(new C.bs(t,s),r),w,u,"root")
return A.ear(C.cm(new C.bs(t,s),r),w,!1,null,v)},
$S:440}
A.bAg.prototype={
$1(d){return!this.a.w.k(0,d)},
$S:1}
A.bzT.prototype={
$0(){var w=this
return A.dS3(new A.bzU(w.a,w.b,w.c,w.d))},
$S:0}
A.bzU.prototype={
$0(){var w,v=this,u=v.a.e
u===$&&C.f()
w=v.b
u.bVH(w,v.c&&v.d==null)
A.ea1(w.aE())},
$S:0}
A.bA9.prototype={
$0(){return this.a.w.H(0,this.b)},
$S:0}
A.bAa.prototype={
$0(){return this.a.w.E(0,this.b)},
$S:0}
A.bAb.prototype={
$0(){return this.a.x.H(0,this.b)},
$S:0}
A.bAc.prototype={
$0(){return this.a.x.E(0,this.b)},
$S:0}
A.bA4.prototype={
$0(){return this.a.z.H(0,this.b)},
$S:0}
A.bA5.prototype={
$0(){var w,v,u,t,s
for(w=this.a,v=w.length,u=this.b,t=J.cX(u),s=0;s<w.length;w.length===v||(0,C.I)(w),++s)t.H(u,w[s])},
$S:0}
A.bA6.prototype={
$0(){return this.a.y.H(0,this.b)},
$S:0}
A.bA7.prototype={
$0(){return this.a.kQ(this.b)},
$S:0}
A.bA2.prototype={
$0(){var w=this.c
this.a.y.m(0,this.b,w)
return w},
$S:0}
A.bA3.prototype={
$0(){var w=this.c
this.a.z.m(0,this.b,w)
return w},
$S:0}
A.bA8.prototype={
$0(){var w=this.a.e
w===$&&C.f()
return w.aUX(this.b,B.ayX)},
$S:0}
A.bAd.prototype={
$0(){return this.b.a6n(this.a.a)},
$S:0}
A.bzZ.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="Pattern matching error",e=g.a.e
e===$&&C.f()
e=e.a.a.h(0,g.b)
w=e==null?null:e.Q
if(w==null)return
v=C.a([],x.is)
for(e=g.c,u=C.a_(e).i("ei<1>"),e=new C.ei(e,u),e=new C.b0(e,e.gD(0),u.i("b0<at.E>")),t=g.d,s=w.a,u=u.i("at.E"),r=x.N,q=x.z;e.t();){p=e.d
if(p==null)p=u.a(p)
o=p.b
n=p.a
m=s.h(0,n)
if(o==null)w.aac(n)
else if(m!=null&&m.b===o.b&&m.c==o.c){if(m===o&&m.e===p.c)continue
m.sc4Q(0,p.e)
m.e=C.bT(p.d,r,q)
m.f.lV(m)}else{w.aac(n)
v.push(new C.X(t.h(0,n),A.dYK(n,o.b,p.d,o.c,p.e)))}}e=C.a([],x.c7)
for(u=v.length,l=0;l<v.length;v.length===u||(0,C.I)(v),++l){t=v[l]
k=t.a
j=null
i=t.b
j=i
if(k!=null)e.push(new C.X(k,j))}D.c.b9(e,new A.bzY())
w.c2R(e)
for(e=v.length,l=0;l<v.length;v.length===e||(0,C.I)(v),++l){u=v[l]
j=null
h=u.b
j=h
if(u.a==null)w.aNI(j)}w.ca2(g.e)},
$S:0}
A.bzY.prototype={
$2(d,e){return D.m.ab(d.a,e.a)},
$S:z+87}
A.bA_.prototype={
$0(){var w=this.a.e
w===$&&C.f()
w=w.a.a.h(0,this.b)
return w==null?null:w.z.AP(0,"/",this.c)},
$S:0}
A.bA0.prototype={
$0(){var w,v,u,t,s,r=this,q=r.b.e
q===$&&C.f()
q=q.a.a.h(0,r.c)
w=q==null?null:q.z
if(w==null)return
q=r.d
v=C.G(q,x.N)
u=r.e
v.push(u)
t=A.e9l(v)
s=w.fU(0,A.e9l(q))
if(x.j.b(s)){q=r.a
if(q.b)w.AP(0,t,q.a)
else{q=J.P(s)
v=r.f
if(q.gD(s)>v){w.AP(0,t,null)
q.sD(s,v)}}}else if(x.G.b(s)){q=r.a
w.AP(0,t,q.a)
if(q.b&&q.a==null)J.bm(s,u,null)
q=q.c
if(q!=null)A.eFf(s,u,q)}},
$S:0}
A.bA1.prototype={
$0(){var w=this.c
this.b.alu(w)
this.a.as.H(0,w)},
$S:0}
A.bzV.prototype={
$1(d){return d.a===this.a},
$S:z+93}
A.bzW.prototype={
$1(d){return d.a},
$S:z+111}
A.bzS.prototype={
$1(d){return A.dB6(d)===this.a},
$S:z+20}
A.bzX.prototype={
$1(d){return"'"+d+"'"},
$S:7}
A.dBf.prototype={
$1(d){var w=C.a7(d,"~","~0")
return C.a7(w,"/","~1")},
$S:7}
A.dxy.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.dEZ.prototype={
$1(d){return d instanceof A.ic?d.aE():J.a3(d)},
$S:1115}
A.dGr.prototype={
$1(d){return x.f.b(d)},
$S:19}
A.dGs.prototype={
$0(){var w=this.a
return new C.aa(w,new A.dGq(),C.a_(w).i("aa<1,c>")).hQ(0)},
$S:40}
A.dGq.prototype={
$1(d){return A.x0(x.a.b(d)?d.gB(d):d)},
$S:101}
A.dDl.prototype={
$1(d){return new A.dDm(this.a,d)},
$S:z+36}
A.dDm.prototype={
$2(d,e){return this.a.$1(this.b.$1(d))},
$S:z+21}
A.dDj.prototype={
$1(d){return new A.dDk(d)},
$S:z+39}
A.dDk.prototype={
$2(d,e){return this.a.$2(J.w(d,"value"),d)},
$S:z+46}
A.dD9.prototype={
$1(d){var w,v=J.w(d,"value"),u=!0
if(v!=null){w=J.fG(v)
if(!w.u(v,"")){v=x.j.b(v)&&w.gae(v)
u=v}}return u?new A.ic(!1,"This field is required.",null,null):B.wu},
$S:z+3}
A.dDa.prototype={
$1(d){var w=J.P(d)
return A.eSk(w.h(d,"value"),w.h(d,"pattern"))},
$S:z+3}
A.dDb.prototype={
$1(d){var w=J.P(d)
return A.eSh(w.h(d,"value"),w.h(d,"min"),w.h(d,"max"))},
$S:z+3}
A.dDc.prototype={
$1(d){var w=J.P(d)
return A.eSi(w.h(d,"value"),w.h(d,"min"),w.h(d,"max"))},
$S:z+3}
A.dDd.prototype={
$1(d){var w,v=J.w(d,"value")
if(typeof v=="string"){w=$.eh1()
v=w.b.test(v)}else v=!1
return v?B.wu:B.f5J},
$S:z+3}
A.dDe.prototype={
$2(d,e){return A.eL6(J.w(d,"value"),e)},
$S:z+21}
A.dDf.prototype={
$2(d,e){return A.eNT(J.w(d,"url"),this.a)},
$S:z+54}
A.dDg.prototype={
$2(d,e){return J.zF(A.e8g("and",J.w(d,"values")),this.a)},
$S:z+11}
A.dDh.prototype={
$2(d,e){return J.jq(A.e8g("or",J.w(d,"values")),this.a)},
$S:z+11}
A.dDi.prototype={
$2(d,e){return!this.a.$1(J.w(d,"value"))},
$S:z+11}
A.dKS.prototype={
$1(d){return"en_US"},
$S:7}
A.dxP.prototype={
$1(d){var w=this.a.b[d]
if(w==null)w=null
else{w=w
w.toString
w=C.eW(w,null,null)}return w},
$S:1116}
A.dBe.prototype={
$2(d,e){return D.b.aM(D.m.n(d),e,"0")},
$1(d){return this.$2(d,2)},
$S:1117}
A.dGp.prototype={
$1(d){return D.b.aM(D.m.n(d),2,"0")},
$S:32}
A.dGo.prototype={
$1(d){var w,v=this,u=d.h(0,0)
A:{if("yyyy"===u){w=""+C.cH(v.a)
break A}if("yy"===u){w=v.b.$1(D.m.a4(C.cH(v.a),100))
break A}if("MMMM"===u){w=v.c.r[C.cB(v.a)-1]
break A}if("MMM"===u){w=v.c.x[C.cB(v.a)-1]
break A}if("MM"===u){w=v.b.$1(C.cB(v.a))
break A}if("M"===u){w=""+C.cB(v.a)
break A}if("EEEE"===u){w=v.c.z[v.d]
break A}if("E"===u){w=v.c.as[v.d]
break A}if("dd"===u){w=v.b.$1(C.d9(v.a))
break A}if("d"===u){w=""+C.d9(v.a)
break A}if("HH"===u){w=v.b.$1(C.j5(v.a))
break A}if("H"===u){w=""+C.j5(v.a)
break A}if("hh"===u){w=v.b.$1(v.e)
break A}if("h"===u){w=""+v.e
break A}if("mm"===u){w=v.b.$1(C.kv(v.a))
break A}if("ss"===u){w=v.b.$1(C.Ba(v.a))
break A}if("a"===u){w=C.j5(v.a)<12?"AM":"PM"
break A}w=u==null?"":u
break A}return w},
$S:15}
A.dD8.prototype={
$1(d){return d},
$S:z+58}
A.dD6.prototype={
$2(d,e){var w="grouping",v=J.P(e),u=v.h(e,"decimals"),t=A.aFi(v.h(e,w))
v=t==null?v.h(e,w):t
return A.eL5(d,u,v,this.a)},
$S:228}
A.dD4.prototype={
$2(d,e){var w="grouping",v=J.P(e),u=v.h(e,"currency"),t=v.h(e,"decimals"),s=A.aFi(v.h(e,w))
v=s==null?v.h(e,w):s
return A.eL3(d,u,t,v,this.a)},
$S:228}
A.dD5.prototype={
$2(d,e){return A.eL4(d,this.a,J.w(e,"format"))},
$S:228}
A.dD7.prototype={
$2(d,e){var w,v,u,t="zero",s="other",r=A.Mw(d)
if(r===0&&J.eH(e,t))w=t
else if(r===1&&J.eH(e,"one"))w="one"
else if(r===2&&J.eH(e,"two"))w="two"
else w=isNaN(r)||r==1/0||r==-1/0?s:A.eph(r,"few",this.a,"many","one",s,"two",!1,t)
v=J.P(e)
u=v.h(e,w)
return A.x0(u==null?v.h(e,s):u)},
$S:228}
A.b6f.prototype={
$1(d){return typeof d!="string"},
$S:33}
A.b6g.prototype={
$2(d,e){return this.a.k(0,d)},
$S:1119}
A.b6i.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l=this
if(!x.f.b(d))return
w=J.P(d)
v=w.h(d,"$ref")
if(v==null)v=w.h(d,"commonTypesRef")
if(typeof v=="string"){if(D.b.cL(v,"/ComponentCommon"))return
if(D.b.cL(v,"/Checkable")){l.a.a=!0
return}if(D.b.O(v,"#/")&&l.b.E(0,v))l.$1(A.dYo(l.c,v))
return}u=w.h(d,"properties")
if(x.F.b(u)){t=J.d6(u)
s=t.V(u,"id")
for(t=t.gbV(u),t=t.gS(t),r=l.d,q=l.a;t.t();){p=t.gC(t)
o=p.a
if(typeof o!="string"||o==="id"||o==="component")continue
if(A.elc(o,p.b,s)){if(o==="checks"||o==="@checks")q.a=!0
continue}r.E(0,o)}}for(t=x.W,n=0;n<3;++n){m=w.h(d,B.Pm[n])
if(t.b(m))J.k9(m,l)}},
$S:20}
A.b6k.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(n.$2(v.gC(v),e))
return w}w=x.f
if(!w.b(d))return d
v=J.P(d)
u=v.h(d,"$ref")
if(typeof u=="string"&&D.b.O(u,"#/")){t=D.b.O(u,"#/$defs/")
if(t){s=D.c.gN(D.b.aC(u,8).split("/"))
s=C.a7(s,"~1","/")
r=C.a7(s,"~0","~")}else r=""
q=!1
if(t)if(!n.a.k(0,r)){s=n.b.k(0,r)||B.Hb.k(0,r)
q=s}if(!q){if(e.k(0,u))return d
p=A.a3l(n.c,D.b.aC(u,1))
if(!w.b(p)){if(t)return d
throw C.y(A.kF("Unresolvable schema reference: '"+u+"'",m,m,"CATALOG_ERROR",m,m))}t=x.N
s=C.cm(e,t)
s.E(0,u)
o=n.$2(p,s)
if(!w.b(o))return d
w=x.X
w=C.ca(J.cZ(o,t,w),t,w)
for(v=v.gbV(d),v=v.gS(v);v.t();){t=v.gC(v)
s=t.a
if(!J.A(s,"$ref")){s.toString
w.m(0,C.be(s),n.$2(t.b,e))}}v=$.zA()
C.h8(o)
t=v.a
s=t.get(o)
if(!(s==null?!1:s)){C.h8(d)
t=t.get(d)
if(t==null)t=!1}else t=!0
if(t)v.m(0,w,!0)
return w}}w=C.H(x.N,x.X)
for(v=v.gbV(d),v=v.gS(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.m(0,C.be(s),n.$2(t.b,e))}v=$.zA()
C.h8(d)
t=v.a.get(d)
if(t==null?!1:t)v.m(0,w,!0)
return w},
$S:1120}
A.b6c.prototype={
$1(d){return typeof d!="string"},
$S:33}
A.b6d.prototype={
$1(d){var w,v,u,t,s,r
if(x.j.b(d)){w=[]
for(v=J.aj(d);v.t();)w.push(this.$1(v.gC(v)))
return w}if(!x.f.b(d))return d
w=C.H(x.N,x.X)
for(v=J.dl(d),v=v.gS(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.m(0,C.be(t),this.$1(u.b))}s=w.h(0,"$ref")
if(typeof s=="string"&&D.b.O(s,"#/$defs/")){r="common_types.json"+s
w.m(0,"$ref",r)
w.m(0,"commonTypesRef",r)}return w},
$S:139}
A.b6n.prototype={
$1(d){return C.h5(d,C.V("~([01])",!0,!1,!1,!1),new A.b6m(),null)},
$S:7}
A.b6m.prototype={
$1(d){return d.h(0,1)==="1"?"/":"~"},
$S:15}
A.b6l.prototype={
$1(d){var w,v,u,t
if(x.j.b(d))J.k9(d,this)
else if(x.f.b(d)){w=J.P(d)
v=w.h(d,"$ref")
if(typeof v=="string"&&!D.b.O(v,"#")){u=D.b.ck(v,"#/$defs/")
if(u>0){t=D.b.aC(v,u)
w.m(d,"$ref",t)
if(t==="#/$defs/anyFunction")this.a.a=!0}}J.k9(w.gev(d),this)}},
$S:20}
A.b6o.prototype={
$2(d,e){return!B.zB.k(0,d)},
$S:442}
A.b6p.prototype={
$2(d,e){var w
if(B.zB.k(0,d)){w=this.a
w=w!=null&&A.at4(e,w.h(0,d))}else w=!0
return w},
$S:442}
A.b6e.prototype={
$3(d,e,f){var w,v,u=[]
for(w=J.aj(d);w.t();)u.push(w.gC(w).b)
for(w=J.aj(e);w.t();){v=w.gC(w).c
u.push(v)}u.push(null)
return this.a.bIS(u)},
$S:z+59}
A.b6h.prototype={
$1(d){var w,v,u,t,s,r=this
if(!x.f.b(d))return!1
w=J.P(d)
v=w.h(d,"required")
if(x.j.b(v)&&J.ch(v))return!0
u=w.h(d,"allOf")
if(x.W.b(u))if(J.jq(u,r))return!0
t=w.h(d,"$ref")
if(typeof t=="string"){w=D.b.O(t,"#/$defs/")&&r.a.E(0,t)
s=t}else{s=null
w=!1}if(w)if(r.$1(A.a3l(r.b,"/"+J.a3Y(s,8))))return!0
return!1},
$S:19}
A.bg2.prototype={
$1(d){return typeof d!="string"},
$S:33}
A.b7l.prototype={
$1(d){return this.a.V(0,d)||this.b.$1(d)},
$S:1}
A.b7j.prototype={
$2(d,e){var w=this.a.d,v=w.h(0,d)
if(v==null)v=0
w=w.h(0,e)
return D.m.ab(v,w==null?0:w)},
$S:66}
A.b7k.prototype={
$2(d,e){var w=this.a.d,v=w.h(0,d)
if(v==null)v=0
w=w.h(0,e)
return D.m.ab(v,w==null?0:w)},
$S:66}
A.bJE.prototype={
$1(d){return this.a.d++},
$S:z+12}
A.bJF.prototype={
$1(d){var w,v=this.a.h(0,d),u=v.a,t=null,s=v.b
t=s
w=u
return A.aqu(t,this.b.h(0,w))},
$S:z+22}
A.b9c.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.b9e.prototype={
$1(d){return d.length!==0},
$S:1}
A.b9f.prototype={
$1(d){var w=C.a7(d,"~1","/")
return C.a7(w,"~0","~")},
$S:7}
A.b9b.prototype={
$1(d){var w=C.a7(d,"~","~0")
return C.a7(w,"/","~1")},
$S:7}
A.b9i.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.b
if(i.length===0){w=k.c
if(w==null)w=C.H(x.N,x.X)
k.a.a=w}else{v=k.a.a
for(w=x.W,u=x.G,t=x.N,s=x.X,r=0;r<i.length-1;){q=i[r];++r
p=i[r]
o=$.a3M().b
n=(o.test(p)?C.b9(p,j):j)!=null
if(u.b(v)){o=J.d6(v)
if(!o.V(v,q)||o.h(v,q)==null)o.m(v,q,n?[]:C.H(t,s))
v=o.h(v,q)}else{v.toString
w.a(v)
o=o.test(q)?C.b9(q,j):j
o.toString
for(m=J.P(v);m.gD(v)<=o;)m.E(v,j)
if(m.h(v,o)==null)m.m(v,o,n?[]:C.H(t,s))
v=m.h(v,o)}}l=D.c.gal(i)
if(u.b(v)){w=k.c
u=J.cX(v)
if(w==null)u.H(v,l)
else u.m(v,l,w)}else{v.toString
w.a(v)
w=$.a3M()
w=w.b.test(l)?C.b9(l,j):j
w.toString
u=k.c
if(u!=null){for(t=J.P(v);t.gD(v)<=w;)t.E(v,j)
t.m(v,w,u)}else{u=J.P(v)
if(w<u.gD(v))u.m(v,w,j)}}}k.a.bCr(i)},
$S:12}
A.b9j.prototype={
$0(){var w=this.a.a,v=w.lP()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.f()
return this.b.i("0?").a(w)},
$S(){return this.b.i("0?()")}}
A.b9g.prototype={
$2(d,e){return e.a.deref()==null},
$S:z+89}
A.b9h.prototype={
$2(d,e){return e.a.deref()==null},
$S:z+90}
A.dAe.prototype={
$1(d){return typeof d!="string"},
$S:33}
A.dxb.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.dy4.prototype={
$1(d){return typeof d=="string"},
$S:33}
A.bJG.prototype={
$1(d){var w,v=null,u=this.a
if(u.CW){u=C.zh(A.p7("Surface '"+u.a+"' has been disposed.",B.rH,v,v,v,v,v),v)
w=new C.aT($.ba,x.ny)
w.n6(u)
u=w}else u=this.b.$1(d)
return u},
$S:z+92}
A.bJH.prototype={
$0(){return this.a.ay.lV(this.b)},
$S:0}
A.bJI.prototype={
$0(){return this.a.ch.lV(this.b)},
$S:0}
A.bJJ.prototype={
$0(){var w=this.a
w.ay.p()
w.ch.p()},
$S:0}
A.dxD.prototype={
$1(d){return typeof d=="string"},
$S:33}
A.bcY.prototype={
$1(d){return d!=null&&!J.A(d,"")},
$S:19}
A.b0g.prototype={
$1(d){return d.aaZ(this.a)},
$S:z+13}
A.b09.prototype={
$1(d){return d.aaZ(this.a)},
$S:z+13}
A.b0c.prototype={
$1(d){return d.aaZ(this.a)},
$S:z+13}
A.b0a.prototype={
$1(d){return"'"+d.c+"'"},
$S:z+6}
A.byi.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this
if(!x.f.b(d)||!o.b.E(0,d))return
w=x.G.b(d)?d:J.cZ(d,x.N,x.X)
o.c.push(w)
v=J.P(w)
u=v.h(w,"$ref")
if(typeof u=="string")if(u==="#"||D.b.O(u,"#/")){t=o.a
s=A.dxU(t.a,u)
if(s==null)s=A.dxU(t.b,u)
o.$1(s==null?A.dxU(t.c,u):s)}else{r=A.eCv(u)
if(typeof r=="string")o.$1(A.dxU(o.a.c,r))}for(t=x.j,q=0;q<3;++q){p=v.h(w,B.Pm[q])
if(t.b(p))for(s=J.aj(p);s.t();)o.$1(s.gC(s))}},
$S:20}
A.dAd.prototype={
$2(d,e){var w=d.a,v=e.a
return w!==v?D.m.ab(w,v):D.m.ab(d.b,e.b)},
$S:z+110}
A.dGm.prototype={
$2(d,e){return A.dBn(d,A.aZW(e))},
$S:z+14}
A.dES.prototype={
$2(d,e){return A.dBn(d,A.aqt(e))},
$S:z+14}
A.dET.prototype={
$2(d,e){return A.dBn(d,A.aqt(e))},
$S:z+14}
A.dyR.prototype={
$0(){var w=this.a,v=A.dBo(w.a)
if(w.b==null&&v instanceof A.vo&&A.eBW(v.a))return!0
return A.dyQ(w.a)},
$S:43}
A.bT5.prototype={
$1(d){return d.c},
$S:z+6}
A.boO.prototype={
$0(){var w=this
return A.era(w.b,null,A.e4p(!1,w.d,null),w.c,w.a.$ti.c,x.h)},
$S(){return this.a.$ti.i("XQ<1,j2>()")}}
A.boL.prototype={
$1(d){return d.a},
$S(){return this.a.$ti.i("c(i6<1,j2>)")}}
A.boN.prototype={
$0(){var w,v,u,t,s,r,q=this.a,p=q.bQO(this.b),o=C.a([],x.oc)
for(w=0;w<p.length;++w)o.push(q.bKY(p[w],w))
for(v=o.length,u=this.c,t=0;t<o.length;o.length===v||(0,C.I)(o),++t)for(s=q.bcV(o[t],u).length,r=0;r<s;++r);},
$S:12}
A.boM.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=C.a([],x.l2),e=null
try{e=A.e0t(g.b)}catch(n){m=C.a2(n)
if(m instanceof A.hU){w=m
J.bi(f,g.a.Pk(w,g.b))
return f}else throw n}for(v=0,m=g.a,l=g.c;v<J.aq(e);++v){u=J.w(e,v)
t=null
try{s=m.aji(u)
t=s.a
for(k=m.aw1(s,l),j=k.length,i=0;i<j;++i)r=k[i]}catch(n){k=C.a2(n)
if(k instanceof A.hU){q=k
h=t
p=h==null?u:h
o=A.e0r(q,p,v)
J.bi(f,m.Pk(o,p))}else throw n}}return f},
$S:z+32}
A.boB.prototype={
$1(d){var w=d.f.ab(0,B.bT)
return w>=0},
$S(){return this.a.$ti.i("C(i6<1,j2>)")}}
A.boz.prototype={
$1(d){},
$S:34}
A.boH.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.boK.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.bos.prototype={
$2(d,e){var w=null,v=this.a,u=v.gtF(),t=u.eM(u,new A.bou(v,d),new A.bov(v,e,d)),s=this.b.a.c
if(!A.GB(t.f.c,s))throw C.y(A.cG(e+" names catalog '"+d+"', whose protocol version is not the message's '"+s+"'.",w,"VALIDATION_FAILED",B.aF,w,w,w))
return t},
$S(){return this.a.$ti.i("i6<1,j2>(c,c)")}}
A.bou.prototype={
$1(d){return d.a===this.b},
$S(){return this.a.$ti.i("C(i6<1,j2>)")}}
A.bov.prototype={
$0(){var w=null,v=this.a,u=v.gtF()
return C.aF(A.cG(this.b+" names catalog '"+this.c+"', which this processor does not hold. Held: "+u.dL(u,new A.bot(v),x.N).a3(0,", ")+".",w,"VALIDATION_FAILED",B.aF,w,w,w))},
$S:181}
A.bot.prototype={
$1(d){return d.a},
$S(){return this.a.$ti.i("c(i6<1,j2>)")}}
A.boD.prototype={
$0(){return A.dUa(this.a)},
$S:z+33}
A.boE.prototype={
$2(d,e){return this.a.bo(0,d,new A.boC(e))},
$S:z+34}
A.boC.prototype={
$0(){return this.a},
$S:z+35}
A.boy.prototype={
$2(d,e){return this.a.bo(0,d,new A.box(e))},
$S:1122}
A.box.prototype={
$0(){return this.a},
$S:1123}
A.boI.prototype={
$0(){return A.eKG(this.a)},
$S:1124}
A.bop.prototype={
$1(d){return J.ch(this.a.ajl(this.b.ri(d)))},
$S:1}
A.boq.prototype={
$1(d){var w=this.a.h(0,d)
if(w==null){w=this.b.a.h(0,d)
w=w==null?null:w.b}return w},
$S:160}
A.bor.prototype={
$1(d){return J.A(J.w(d,"id"),this.a.a)},
$S:94}
A.boo.prototype={
$0(){return this.a.bcQ(this.b,this.c)},
$S:0}
A.bon.prototype={
$0(){var w,v,u,t=this.a,s=this.b,r=this.c
A.U8(r)
w=A.aZI(r)
v=!D.k9.jp(t.e,s)
r=t.d
r===$&&C.f()
u=!D.k9.jp(r.cl(),w)
if(v)t.e=C.bT(s,x.N,x.z)
if(u)r.mc(0,w)
if(v)t.f.lV(t)
if(u)t.r.lV(w)},
$S:12}
A.boF.prototype={
$1(d){return typeof d!="string"},
$S:33}
A.boG.prototype={
$2(d,e){return this.b.LP(d,e)},
$S(){return this.a.$ti.i("i6<1,j2>(c?,c)")}}
A.boJ.prototype={
$2(d,e){var w=this
return w.a.aN6(d,w.e,w.y,w.x,w.w,w.z,w.b,w.c,e,w.d,w.Q,w.f,w.r)},
$S:285}
A.bow.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.a,q=t.b,p=t.c,o=r.bC8(d.y.h(0,q),q,p,t.d)
if(o!=null){w=p?"agent":"renderer"
v=t.e+" is a call the "+w+" can't make: "+o
r=t.f
throw C.y(A.cG(v,s,"VALIDATION_FAILED",C.a([A.MD("invalid_function_call",v,r,s)],x.w),s,r,s))}u=r.Wz(d,t.r)
if(t.w)u.aWI(t.x)
if(!A.ebE(t.y,t.z.a,t.Q))u.cbs(q,t.as,t.at,t.f)},
$S(){return this.a.$ti.i("~(i6<1,j2>)")}}
A.b7g.prototype={
$1(d){var w=this.a
return w.pA(A.dYJ(w,d))},
$S:z+23}
A.b96.prototype={
$1(d){return d.length!==0},
$S:1}
A.b97.prototype={
$0(){return""},
$S:40}
A.b8C.prototype={
$1(d){return this.a.qh(d,this.b+1)},
$S:33}
A.b8D.prototype={
$1(d){return typeof d=="string"&&D.b.O(d,"@")},
$S:33}
A.b8E.prototype={
$1(d){return this.a.qh(d,this.b+1)},
$S:33}
A.b8Z.prototype={
$0(){this.b.aiW(this.a.a)
return this.c?B.fe:null},
$S:445}
A.b9_.prototype={
$0(){var w,v,u,t,s=C.H(x.N,x.X)
for(w=this.a,w=new C.bw(w,C.N(w).i("bw<1,2>")).gS(0);w.t();){v=w.d
u=v.a
t=v.b
s.m(0,u,t.gB(t))}return s},
$S:229}
A.b90.prototype={
$0(){var w,v,u,t,s=C.H(x.N,x.X)
for(w=this.a,w=new C.bw(w,C.N(w).i("bw<1,2>")).gS(0);w.t();){v=w.d
u=v.a
t=v.b
s.m(0,u,t.gB(t))}return s},
$S:229}
A.b91.prototype={
$0(){var w,v,u,t,s=[]
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){t=w[u]
s.push(t.gB(t))}return s},
$S:290}
A.b8Y.prototype={
$0(){var w=this.a,v=w.a
if(v!=null)v.e=!0
w.b=w.a=null},
$S:0}
A.b8X.prototype={
$0(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o.ch&&!D.b.O(p.c.a,"@")){w=o.CW
if(w!=null){v=p.c
u=v.d
if(u==null)u=o.as
w.$3(v.a,u,o)}}w=C.H(x.N,x.z)
for(v=p.d,v=new C.bw(v,C.N(v).i("bw<1,2>")).gS(0);v.t();){t=v.d
u=t.a
s=t.b
w.m(0,u,s.gB(s))}v=o.y
u=v!=null
if(u&&v.ab(0,B.bT)>=0&&A.ze(w,B.fe)){p.e.$0()
return p.f?B.fe:null}if(A.ze(w,B.nZ)){p.e.$0()
return p.r?B.nZ:null}s=p.a
if(s.a!=null&&A.dOe(s.b,w)){o=s.a
o.toString
return A.dZ_(o,p.f,p.r)}p.e.$0()
r=A.au5(w)
v=u&&v.ab(0,B.bT)>=0
u=p.c
if(v){v=s.d
q=o.afm(u,w,!0,p.f,s.c,v,new A.b8V(s))}else q=o.aAS(u,w)
if(x._.b(q)){t=o.bO6(q,u.a)
s.a=t
s.b=r
return A.dZ_(t,p.f,p.r)}return q},
$S:445}
A.b8V.prototype={
$2(d,e){var w=this.a
w.d=d
w.c=e},
$S:z+31}
A.b8W.prototype={
$0(){var w,v,u,t,s,r=null
try{v=this.a
if((v.r&1)!==0)A.dMg()
u=v.lP()
v.UX()
if(u!=null)u.r=v.z
if((v.r&16)!==0){t=v.w
t.toString
A.dVl(t)}v=v.y
v===$&&C.f()
r=v}catch(s){v=C.a2(s)
if(v instanceof A.Qj){w=v
v=w.a
t=w.b
C.m4(v,t==null?C.oP():t)}else throw s}if(x.a.b(r)){v=r
v=v.gB(v)}else v=r
return v},
$S:339}
A.b94.prototype={
$1(d){var w=this.a
if(w.e)return
A.Cq(new A.b93(w,d))},
$S:253}
A.b93.prototype={
$0(){var w,v,u=this.a
u.c=!1
u.a.mc(0,this.b)
u=u.b
w=u.lP()
if(w!=null)w.r=u.x
v=u.w
v===$&&C.f()
u.mc(0,v+1)},
$S:12}
A.b95.prototype={
$1(d){var w=this.b
if(w.e)return
A.Cq(new A.b92(w))
this.a.IY(d,this.c)},
$S:34}
A.b92.prototype={
$0(){var w,v,u=this.a
u.c=!1
u.d=!0
u=u.b
w=u.lP()
if(w!=null)w.r=u.x
v=u.w
v===$&&C.f()
u.mc(0,v+1)},
$S:12}
A.b8A.prototype={
$0(){var w=this.a.w.d,v=this.b
if(w.h(0,v)===this.c)w.H(0,v)},
$S:0}
A.b8y.prototype={
$1(d){A.Cq(new A.b8x(this.a,this.b,this.c,d))},
$S:253}
A.b8x.prototype={
$0(){var w,v,u=this,t=u.b
t.e=!1
u.a.w.b04(u.c,t)
t.c.mc(0,A.au5(u.d))
t=t.d
w=t.lP()
if(w!=null)w.r=t.x
v=t.w
v===$&&C.f()
t.mc(0,v+1)},
$S:12}
A.b8z.prototype={
$1(d){var w,v=this
if(d instanceof A.p6&&d.f===B.rH){v.b.$0()
w=v.c
w.e=!1
w.r=!0
return}A.Cq(new A.b8w(v.b,v.c))
v.a.IY(d,v.d.a)},
$S:34}
A.b8w.prototype={
$0(){var w,v,u
this.a.$0()
w=this.b
w.e=!1
w.f=!0
w=w.d
v=w.lP()
if(v!=null)v.r=w.x
u=w.w
u===$&&C.f()
w.mc(0,u+1)},
$S:12}
A.b8B.prototype={
$1(d){return J.a3(d)},
$S:24}
A.b8F.prototype={
$2(d,e){return new C.aW(d,A.au5(e),x.d7)},
$S:1128}
A.b8G.prototype={
$2(d,e){return new C.aW(d,A.au5(e),x.d7)},
$S:1129}
A.b99.prototype={
$0(){var w=this.a,v=w.gB(w),u=A.ze(v,B.nZ)
return new C.aQi(u,u?null:A.dBy(v))},
$S:1130}
A.b8H.prototype={
$1(d){return d===B.fe?null:d},
$S:139}
A.b8J.prototype={
$1(d){var w,v,u,t,s,r=C.H(x.N,x.z)
for(w=J.P(d),v=this.b,u=this.a,t=0;t<w.gD(d);++t){s=u&&D.b.O(v[t],"@@")?D.b.aC(v[t],1):v[t]
r.m(0,s,w.h(d,t))}return r},
$S:1131}
A.b8U.prototype={
$2(d,e){this.a[d]=e
if(this.b&&A.ze(e,B.fe))this.c.b=!0},
$S:1132}
A.b8Q.prototype={
$1(d){return C.m4(this.a,this.b)},
$S:1133}
A.b8R.prototype={
$1(d){return this.a.$2(this.b,d)},
$S:20}
A.b8S.prototype={
$2(d,e){this.a.b=!0
C.m4(d,e)},
$S:173}
A.b8T.prototype={
$1(d){return this.a},
$S:1134}
A.b8K.prototype={
$1(d){this.a.push(d)
return this.b&&A.ze(d,B.fe)},
$S:19}
A.b8M.prototype={
$3(d,e,f){var w=null,v=this.b[d]
this.a.d.$1(new A.mm(w,w,v+" is invalid: "+C.n(e instanceof A.hU?e.a:e),"EXPRESSION_ERROR",e,w,w))
return this.c?B.fe:w},
$S:1135}
A.b8N.prototype={
$1(d){var w,v,u,t,s=this,r=null
try{r=s.a.bJJ(s.b[d],s.c,s.d)}catch(u){w=C.a2(u)
v=C.am(u)
t=s.e.$3(d,w,v)
return t}if(!x._.b(r))return r
return r.cT(new A.b8O(),new A.b8P(s.e,d),x.X)},
$S:446}
A.b8O.prototype={
$1(d){return d},
$S:139}
A.b8P.prototype={
$2(d,e){return this.a.$3(this.b,d,e)},
$S:1137}
A.b8L.prototype={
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
$S:1138}
A.b98.prototype={
$1(d){var w
if(d==null)return null
w=C.ca(this.a,x.N,x.z)
w.m(0,"event",d)
return w},
$S:1139}
A.b8I.prototype={
$1(d){var w,v,u,t,s,r=this,q=r.a.y
if(q!=null&&q.ab(0,B.bT)>=0&&J.jq(d,A.eal())){r.b.$0()
return null}q=r.c
w=C.H(x.N,x.X)
for(v=r.d,u=J.P(d),t=0;t<v.length;++t)w.m(0,v[t],u.h(d,t))
q.m(0,"context",w)
if(r.e){s=u.gal(d)
if(s!=null&&typeof s!="string")return null
q.m(0,"userMessage",s)}return q},
$S:1140}
A.dxj.prototype={
$1(d){return A.ze(d,this.a)},
$S:33}
A.dxk.prototype={
$1(d){return A.ze(d,this.a)},
$S:33}
A.dFu.prototype={
$3(d,e,f){return A.dNS(this.a.ri(null),d,e,f)},
$C:"$3",
$R:3,
$S:z+15}
A.dFv.prototype={
$1(d){return A.Vc(this.a.ri(d))},
$S:z+16}
A.b69.prototype={
$3(d,e,f){return A.dNS(this.a,d,e,f)},
$C:"$3",
$R:3,
$S:z+15}
A.b6a.prototype={
$1(d){return A.aFh(d)},
$S:226}
A.b68.prototype={
$1(d){var w
if(x.f.b(d)){w=J.P(d)
w=J.A(w.h(d,"type"),"object")&&!w.V(d,"properties")&&!w.V(d,"required")}else w=!1
return w},
$S:19}
A.bgo.prototype={
$0(){var w,v,u,t=this.a
t.aAc()
w=t.a.b.e
v=t.c
v===$&&C.f()
u=t.aIi(w,v,C.a([],x.s),!1)
if(!t.x){t=t.e
t===$&&C.f()
t.mc(0,x.P.a(u))}},
$S:12}
A.bgS.prototype={
$1(d){var w=this.a
if(w.b){w.b=!1
w.a=d
return}if(!this.b.x)this.c.$1(d)},
$S:20}
A.bgG.prototype={
$1(d){var w,v,u=this.b
if(u.d)w=A.dTR(d)
else w=u.e?A.eCt(d):d
v=A.dAU(w)
u=this.c
return u==null?new A.lG(v):new A.a0_(u,v)},
$S:z+40}
A.bgr.prototype={
$1(d){this.a.akM(this.b,this.c.$1(d))},
$S:20}
A.bgs.prototype={
aX9(d){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$$1=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:n={}
m=t.b
l=x.f
w=l.b(m)?3:4
break
case 3:s=J.P(m)
r=l.b(s.h(m,"functionCall"))?s.h(m,"functionCall"):m
s=t.a
w=s.a.c.V1(r)?5:6
break
case 5:w=7
return C.b(s.RV(C.bT(l.a(r),x.N,x.z)),$async$$1)
case 7:w=1
break
case 6:case 4:n.a=!1
s=t.a
q=s.a
p=s.bJQ(q.c.aWP(),m,new A.bgA(n))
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
case 12:n=C.bT(o,x.N,x.z)
l=q.b
w=15
return C.b(q.a.U5(n,l.a,null,l.c),$async$$1)
case 15:w=13
break
case 14:w=!n.a?16:17
break
case 16:n=q.a
w=18
return C.b(n.pA(A.CG("INVALID_ACTION",m,null,"Invalid action payload in component '"+q.b.a+"': "+C.n(m),null,n.a)),$async$$1)
case 18:case 17:case 13:case 1:return C.j(u,v)}})
return C.k($async$$1,v)},
$1(d){return this.aX9(d)},
$0(){return this.$1(null)},
$C:"$1",
$R:0,
$D(){return[null]},
$S:z+41}
A.bgA.prototype={
$0(){return this.a.a=!0},
$S:0}
A.bgt.prototype={
$1(d){return typeof d=="string"},
$S:33}
A.bgB.prototype={
$1(d){var w,v,u,t=null,s=x.j.b(d)?J.dt(d,x.X):[],r=this.a.a.c,q=this.b,p=A.a6o(r.a,r.b,r.Ae(q.b),r.w,r.r,"\x00inherit",t,t,r.c,r.ch,r.ay,r.d,t,r,t,r.y,t)
r=J.P(s)
w=r.gD(s)>1e4?1e4:r.gD(s)
v=J.iN(w,x.gx)
for(r=q.a,u=0;u<w;++u)v[u]=new A.nG(r,p.Ae(D.m.n(u)),u)
return v},
$S:z+42}
A.bgu.prototype={
$1(d){this.a.akM(this.b,this.c.$1(d))},
$S:20}
A.bgv.prototype={
$1(d){return new A.nG(J.a3(d),this.a.a.c.x,null)},
$S:z+43}
A.bgp.prototype={
$1(d){var w,v,u,t,s,r,q=C.a([],x.j1)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){t=w[u]
if(t!=null&&!t.a)q.push(t)}v=C.a([],x.s)
for(s=q.length,u=0;u<q.length;q.length===s||(0,C.I)(q),++u){t=q[u]
r=t.d
if((r==null?"error":r)==="error"){r=t.b
v.push(r==null?"Validation failed":r)}}d.$2("isValid",v.length===0)
d.$2("validationErrors",v)
d.$2("validationResults",q)
d.$2("validationPending",D.c.aP(w,new A.bgq()))},
$S:1142}
A.bgq.prototype={
$1(d){return d==null},
$S:z+44}
A.bgD.prototype={
$0(){var w=this.b,v=w.length,u=v===0?D.r:D.c.dV(w,0,v-1)
A.Cq(new A.bgF(this.a,this.c,u))},
$S:0}
A.bgF.prototype={
$0(){this.b.$1(new A.bgE(this.a,this.c))},
$S:12}
A.bgE.prototype={
$2(d,e){var w=C.G(this.b,x.N)
w.push(d)
return this.a.akM(w,e)},
$S:156}
A.bgw.prototype={
$1(d){return typeof d!="string"},
$S:33}
A.bgC.prototype={
$1(d){return d.a?null:A.ex1(d.b,this.a,this.b)},
$S:z+45}
A.bgx.prototype={
$1(d){var w=this
d.toString
w.a[w.b]=w.c.$1(x.i2.a(d))
w.d.$0()},
$S:20}
A.bgy.prototype={
$2(d,e){this.a.m(0,d,e)
return e},
$S:156}
A.bgz.prototype={
$1(d){var w=this,v=C.G(w.c,x.N)
v.push(D.m.n(d.a))
return w.a.aIi(d.b,w.b,v,w.d)},
$S:1143}
A.bgI.prototype={
$1(d){var w=this.a
w=w==null?null:w.k(0,d)
return w===!0},
$S:94}
A.bgJ.prototype={
$1(d){this.a.d===$&&C.f()
return A.q6(this.b,"/$defs/"+d)},
$S:1}
A.bgK.prototype={
$1(d){var w=this.a
if(!w.I_(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aP(w.kZ(d),A.eaW())}else w=!1
return w},
$S:94}
A.bgL.prototype={
$1(d){this.a.d===$&&C.f()
return A.q6(this.b,"/$defs/"+d)},
$S:1}
A.bgM.prototype={
$1(d){return this.a.I_(d,this.b)},
$S:94}
A.bgN.prototype={
$1(d){var w=this.a
if(!w.I_(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aP(w.kZ(d),new A.bgH())}else w=!1
return w},
$S:94}
A.bgH.prototype={
$1(d){return J.A(J.w(d,"type"),"boolean")},
$S:94}
A.bgO.prototype={
$1(d){var w=this.a
if(!w.I_(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aP(w.kZ(d),A.eLr())}else w=!1
return w},
$S:94}
A.bgP.prototype={
$1(d){var w=this.a
if(!w.I_(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aP(w.kZ(d),A.eLs())}else w=!1
return w},
$S:94}
A.bgQ.prototype={
$1(d){var w=this.a
if(!w.I_(d,this.b)){w=w.d
w===$&&C.f()
w=D.c.aP(w.kZ(d),A.eaW())}else w=!1
return w},
$S:94}
A.bgR.prototype={
$1(d){return J.A(J.w(d,"type"),"object")},
$S:94}
A.bgn.prototype={
$1(d){return this.a.a3n(d,this.b,this.c).e},
$S:19}
A.bgm.prototype={
$1(d){var w,v,u,t,s,r=this
if(!x.f.b(d)||!r.b.E(0,d))return
w=x.G.b(d)?d:J.cZ(d,x.N,x.X)
v=r.a
v.d===$&&C.f()
u=x.d
if(A.q6(C.a([w],u),"/$defs/DataBinding")||A.q6(C.a([w],u),"/$defs/FunctionCall")){r.c.push(w)
return}t=v.bQH(w)
if(t!=null){D.c.aU(t,r)
return}s=v.bK3(w)
if(s!=null){r.$1(s)
return}r.c.push(w)},
$S:20}
A.dAV.prototype={
$2(d,e){return new C.aW(d,A.dAU(e),x.eB)},
$S:1144}
A.dAW.prototype={
$2(d,e){return new C.aW(d,A.dAU(e),x.kF)},
$S:1145}
A.dz2.prototype={
$1(d){var w=J.fG(d)
return!w.u(d,"string")&&!w.u(d,"null")},
$S:33}
A.br1.prototype={
$1(d){var w=this.a
w.a3k(new A.bqL(w,d))},
$S:z+12}
A.bqL.prototype={
$0(){return this.a.bCS(this.b)},
$S:0}
A.br2.prototype={
$1(d){var w=this.a
w.a3k(new A.bqK(w,d))},
$S:2}
A.bqK.prototype={
$0(){return this.a.bCT(this.b)},
$S:0}
A.br3.prototype={
$0(){var w=this.a,v=w.a
if(v.Q.a.h(0,v.y)!=null)w.adA()},
$S:0}
A.br_.prototype={
$0(){return C.au(x.N)},
$S:440}
A.br0.prototype={
$1(d){return d.Q||!this.a.d.V(0,d)},
$S(){return this.a.$ti.i("C(j3<1>)")}}
A.br4.prototype={
$0(){var w,v,u=this.a,t=u.y
t===$&&C.f()
t.uz(0)
t=u.z
t===$&&C.f()
t.uz(0)
u.Q=null
u.c.mc(0,null)
t=u.d
t=C.G(new C.bs(t,C.N(t).i("bs<1>")),u.$ti.i("j3<1>"))
w=t.length
v=0
for(;v<t.length;t.length===w||(0,C.I)(t),++v)u.Pe(t[v])
u.w.a6(0)
u.x.a6(0)
u.r.a6(0)
u.cx.a6(0)
u.cy.a6(0)
u.db.a6(0)
u.ax=!1},
$S:12}
A.bqY.prototype={
$2(d,e){return d.a===this.a},
$S:1146}
A.bqO.prototype={
$0(){return C.au(this.a.$ti.i("j3<1>"))},
$S(){return this.a.$ti.i("ck<j3<1>>()")}}
A.bqP.prototype={
$0(){var w,v=this.a.d
v===$&&C.f()
w=v.lP()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.f()
return v},
$S:283}
A.bqQ.prototype={
$0(){var w,v=this.a.d
v===$&&C.f()
w=v.lP()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.f()
return v},
$S:283}
A.bqR.prototype={
$0(){var w,v=this.a.d
v===$&&C.f()
w=v.lP()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.f()
return v},
$S:283}
A.bqS.prototype={
$1(d){var w=this.a
w.a3k(new A.bqN(w,this.b))},
$S:256}
A.bqN.prototype={
$0(){return this.a.a1J(this.b)},
$S:0}
A.bqZ.prototype={
$0(){return C.au(this.a.$ti.i("j3<1>"))},
$S(){return this.a.$ti.i("ck<j3<1>>()")}}
A.bqH.prototype={
$1(d){return!this.a.r.k(0,d)},
$S(){return this.a.$ti.i("C(j3<1>)")}}
A.bqI.prototype={
$0(){return C.au(this.a.$ti.i("j3<1>"))},
$S(){return this.a.$ti.i("ck<j3<1>>()")}}
A.bqJ.prototype={
$1(d){return!this.a.r.k(0,d)},
$S(){return this.a.$ti.i("C(j3<1>)")}}
A.bqM.prototype={
$3(d,e,f){var w,v=this,u=new C.X(e,f),t=v.a,s=t.h(0,u),r=(s==null?0:s)+1
t.m(0,u,r)
t=d.b
if(t==null)t=r
w=new C.d0([v.b.a,new C.aH(d.a,t,d.c),e,f])
if(v.c.V(0,w)){t=v.d
t.E(0,w)
if(t.a>=v.e)return!0}return!1},
$S:1148}
A.bqV.prototype={
$1(d){var w,v,u,t=this.b.z
if(t.a===0)return!0
w=this.a.a
if(w!=null){v=w.h(0,d)
if(v==null)v=0}else{for(t=new C.il(t,t.r,t.e),u=0;t.t();)if(t.d.a[1].a===d)++u
v=u}t=this.c.h(0,d)
return(t==null?0:t)>=v},
$S:1}
A.bqX.prototype={
$4$index(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=new C.X(e,f),j=l.c,i=j.h(0,k),h=(i==null?0:i)+1
j.m(0,k,h)
j=l.d
i=j.a
r=d.b
if(r==null)r=h
w=new C.d0([i,new C.aH(d.a,r,d.c),e,f])
v=null
try{v=l.b.biJ(e,f,w,i,h,g)}catch(q){for(i=l.e,r=C.N(i),p=new C.bw(i,r.i("bw<1,2>")).gS(0),o=l.b;p.t();){n=p.d
n.toString
u=n
if(j.z.h(0,u.a)!==u.b)o.aeX(u.b,!1)}for(i=new C.bs(i,r.i("bs<1>")).aRB(0,C.a([w],x.mg)),i=new C.Wp(J.aj(i.a),i.b),r=o.e,p=o.r;i.t();){n=i.a
t=n.gC(n)
s=j.z.h(0,t)
if(s!=null&&!s.Q){r.m(0,t,s)
p.kQ(o.a_4(s))}}p.kQ(l.f)
throw q}if(v!=null){if(j.z.V(0,w)){m=w.a[1].a
j=l.r
i=j.h(0,m)
j.m(0,m,(i==null?0:i)+1)}l.e.m(0,w,v)}else l.a.b=!0
return v},
$3(d,e,f){return this.$4$index(d,e,f,null)},
$S(){return this.b.$ti.i("j3<1>?(+(c,p?,c?),c,c{index:p?})")}}
A.bqW.prototype={
$1(d){return d.f!==B.ny&&d.b===this.b},
$S(){return this.a.$ti.i("C(j3<1>)")}}
A.bqU.prototype={
$2(d,e){var w,v,u,t,s,r,q
if(d instanceof A.nG){if(this.a.cy.E(0,e))$.ehJ().cm(D.iC,"Unresolved child reference at "+e+": this nested ChildList retains scoped descriptors and is not mounted as nodes.",null,null)}else if(x.j.b(d))for(w=J.aj(d),v=e+"[]";w.t();){u=w.gC(w)
this.$2(u,u instanceof A.nG?e:v)}else if(x.f.b(d))for(w=J.dl(d),w=w.gS(w),v=e.length===0;w.t();){t=w.gC(w)
s=C.be(t.a)
r=$.eif()
if(r.b.test(s))q=(v?"":".")+s
else q="["+D.U.bi(s,null)+"]"
this.$2(t.b,e+q)}},
$S:285}
A.bqT.prototype={
$1(d){return d.f===B.Gp&&d.d===this.b.d},
$S(){return this.a.$ti.i("C(j3<1>)")}}
A.dxH.prototype={
$1(d){var w=B.cV3.h(0,d.h(0,0))
w.toString
return w},
$S:15}
A.dAZ.prototype={
$1(d){var w=this.b,v=w!=null&&d<J.aq(w),u=v?J.w(w,d):null,t=A.dTh(u,J.w(this.c,d))
if(!v||!A.dLd(t,u))this.a.a=!1
return t},
$S:446}
A.dBr.prototype={
$1(d){return C.aP(d.a,A.dTt(d.b),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
$S:1149}
A.bAY.prototype={
$1(d){var w=this.a
if(w.b==null)w.b=d
if(A.dHK(d))if(w.a==null)w.a=d},
$S:z+47}
A.bB2.prototype={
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
if(s!=null)A.e9J(s,d,f)},
$S:z+48}
A.bB_.prototype={
$0(){return this.a.a},
$S:z+17}
A.bAZ.prototype={
$0(){return this.a.b},
$S:z+17}
A.bB0.prototype={
$1(d){return A.aFh(d)},
$S:226}
A.bB1.prototype={
$0(){return this.a.a},
$S:z+17}
A.bAV.prototype={
$3(d,e,f){return A.dNS(this.a.ri(null),d,e,f)},
$C:"$3",
$R:3,
$S:z+15}
A.bAW.prototype={
$1(d){var w=this.a
if(d===w.a)return A.Vc(w)
return A.Vc(this.b.ri(d))},
$S:z+16}
A.bAX.prototype={
$1(d){var w=null,v=this.a
if(d===v.a)return A.Vc(v)
throw C.y(A.arq("Catalog not found: "+d,d,w,"CATALOG_ERROR",w,w,w))},
$S:z+16}
A.dKM.prototype={
$1(d){return"."+C.n(d.h(0,1))},
$S:15}
A.dEV.prototype={
$2(d,e){var w=this,v=A.e74(d,w.a,w.b,new A.dEW(w.c),new A.dEX(w.e),e,w.d,w.f)
if(v instanceof A.lY)throw C.y(v)},
$S:1150}
A.dEW.prototype={
$1(d){return this.a.h(0,d)},
$S:160}
A.dEX.prototype={
$1(d){return this.a.h(0,d)},
$S:160}
A.dBl.prototype={
$1(d){return"'"+d+"'"},
$S:7}
A.dFI.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.a
if(e>p)throw C.y(A.ars("Global recursion limit exceeded: logical depth > "+p,q,"RECURSION_ERROR",r.b.bm(0),B.aF,q,q,q))
p=r.c
p.E(0,d)
w=r.b
w.E(0,d)
for(v=J.aj(r.d.$1(d)),u=r.e,t=e+1;v.t();){s=v.gC(v).a
if(!u.k(0,s))continue
if(w.k(0,s)){p=C.epL(w,!0,x.N)
p.push(s)
throw C.y(A.CF("Circular reference detected involving component '"+s+"'",q,"INTEGRITY_ERROR",p,B.aF,q,q,q))}if(!p.k(0,s))r.$2(s,t)}w.H(0,d)},
$S:449}
A.dx_.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Expanded component tree limit exceeded: node count > ",g="RECURSION_ERROR",f=j.a
if(f.V(0,d))return
w=j.b
v=C.a([new C.a1W([d,0,J.ka(w.$1(d)),1])],x.eF)
for(u=j.d,t=j.c;v.length!==0;){s=D.c.gal(v).a
r=s[2]
q=s[1]
p=s[3]
for(;;){if(!(q<r.length)){o=!1
break}n=r[q].a;++q
if(t.k(0,n)){m=f.h(0,n)
if(m==null){l=v.length
if(l>=u)throw C.y(A.ars(h+u,i,g,D.r,B.aF,i,i,i))
v[l-1]=new C.a1W([s[0],q-1,r,p])
v.push(new C.a1W([n,0,J.ka(w.$1(n)),1]))
o=!0
break}k=m}else k=1
if(k>u-p)throw C.y(A.ars(h+u,i,g,D.r,B.aF,i,i,i))
p+=k}if(!o){f.m(0,s[0],p)
v.pop()}}},
$S:2}
A.dEY.prototype={
$4$inDataValue(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="path",k="Invalid path syntax: '",j="VALIDATION_FAILED",i="componentId"
if(f>50)throw C.y(A.ars("Global recursion limit exceeded: Depth > 50",m,"RECURSION_ERROR",D.r,B.aF,m,m,m))
if(x.j.b(d)){for(w=J.P(d),v=f+1,u=0;u<w.gD(d);++u){t=w.h(d,u)
n.$4$inDataValue(t,m,v,g)}return}w=x.f
if(!w.b(d))return
if(g){for(w=J.dl(d),w=w.gS(w),v=f+1;w.t();){t=w.gC(w).b
n.$4$inDataValue(t,m,v,!0)}return}v=J.P(d)
s=v.h(d,"updateDataModel")
if(w.b(s))w=v.gD(d)===1||v.V(d,"version")
else w=!1
if(w){w=J.P(s)
r=w.h(s,l)
if(typeof r=="string"){v=$.dWG()
v=!v.b.test(r)}else v=!1
if(v){q=k+r+"'"
throw C.y(A.cG(q,m,j,C.a([A.MD("invalid_value",q,"/path",m)],x.w),m,"/path",m))}for(w=w.gbV(s),w=w.gS(w),v=f+2;w.t();){t=w.gC(w)
p=t.b
n.$4$inDataValue(p,m,v,J.A(t.a,"value"))}return}w=n.a
if(w)t=typeof v.h(d,"@path")=="string"
else t=typeof v.h(d,l)=="string"&&!v.V(d,i)
if(t)o=v.h(d,w?"@path":l)
else o=typeof v.h(d,l)=="string"&&typeof v.h(d,i)=="string"?v.h(d,l):m
if(typeof o=="string"){w=$.dWG()
w=!w.b.test(o)}else w=!1
if(w)throw C.y(A.cG(k+o+"'",m,j,B.aF,m,m,m))
for(w=v.gbV(d),w=w.gS(w),v=f+1;w.t();){t=w.gC(w).b
n.$4$inDataValue(t,m,v,!1)}},
$S:1152}
A.bsJ.prototype={
$1(d){return A.aFh(d)},
$S:226}
A.bsL.prototype={
$1(d){var w=C.a7(d,"~","~0")
return"/"+C.a7(w,"/","~1")},
$S:7}
A.bsO.prototype={
$1(d){return A.aFh(d)},
$S:226}
A.bsK.prototype={
$1(d){var w,v,u,t,s,r,q,p=this
if(!x.f.b(d)||!p.a.E(0,d))return
w=J.P(d)
v=w.h(d,"properties")
if(x.F.b(v))p.b.v(0,J.fv(J.iE(v),x.N))
for(u=x.W,t=0;t<3;++t){s=w.h(d,B.Pm[t])
if(u.b(s))J.k9(s,p)}r=w.h(d,"$ref")
if(typeof r=="string"){w=D.b.O(r,"#/$defs/")
q=r}else{q=null
w=!1}if(w)p.$1(p.c.h(0,J.a3Y(q,8)))},
$S:20}
A.bsP.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=x.f
if(!g.b(d))return d
w=x.N
v=x.X
u=J.cZ(d,w,v)
t=u.h(0,"$ref")
if(typeof t=="string"&&D.b.O(t,"#/$defs/")){s=D.b.aC(t,8)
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
n=J.dl(g.a(n))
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
$S:139}
A.bsN.prototype={
$0(){var w,v,u="anyFunction",t=this.a,s=t.a.gaaV(),r=x.eO.a(s.h(0,"$defs")),q=r==null?null:J.cZ(r,x.N,x.X)
if(t.e)w=B.cVi
else w=A.erm(q==null?null:q.h(0,u),s)
if(w==null)return s
t=x.N
r=x.X
v=C.ca(s,t,r)
r=C.H(t,r)
if(q!=null)r.v(0,q)
r.m(0,u,w)
v.m(0,"$defs",r)
return v},
$S:229}
A.bUd.prototype={
$1(d){return this.a.MS()},
$S:z+50}
A.c7T.prototype={
$1(d){var w=this.a,v=w.e,u=C.a_(v).i("aa<1,+(p,C)>")
v=C.G(new C.aa(v,A.ebo(),u),u.i("at.E"))
if(!C.fo(v,w.f))w.MS()},
$S:282}
A.c7V.prototype={
$1(d){return d.a>0},
$S:1154}
A.c7U.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g={}
g.a=null
w=i.b
v=e.b
u=v<1/0
t=e.d<1/0
s=w?new C.X(u,t):new C.X(t,u)
r=s.a
q=h
g.a=r
p=s.b
q=p
u=i.c
t=u.length
o=Math.max(0,v-8*(t-1))
n=w&&r?o/t:1/0
m=new A.c7W(g,i.d,w,i.e,u,n,i.f)
w=i.a.a
v=w.c
t=r&&w.d!==D.d?D.e:D.H
l=w.d
w=w.e
if(w===D.ax&&!q)w=D.n
k=C.a([],x.p)
for(j=0;j<u.length;++j)k.push(m.$1(j))
return C.eoj(k,w,v,h,l,t,8,h,h,D.i)},
$S:118}
A.c7W.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=r.b[d],o=p.a,n=q,m=p.b
n=m
w=o
if(!r.a.a)v=0
else if(r.c&&!r.d){u=n?0:1
v=u}else v=w
u=r.e[d]
t=w>0?D.Q:D.ao
s=r.c&&v===0?r.f:1/0
return new C.hl(new C.bP(v,t,new C.b7(new C.aD(0,s,0,1/0),r.r[d],q),q),new A.a9J(u.a))},
$S:1156}
A.dLS.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null){v=d.h(0,2)
v.toString}w=A.eE1(v)
if(d.h(0,1)==null)v=w
else{v=$.egS()
v=v+w+v}return v},
$S:15}
A.dLT.prototype={
$1(d){var w,v=this.a,u=v.a
if(u==null){v=d.h(0,1)
v.toString}else{u=u.a
w=d.h(0,1)
w.toString
v=u+w+v.a.b}return v},
$S:15}
A.dzY.prototype={
$1(d){return C.n(d.b[1])+$.egM()},
$S:15}
A.dzZ.prototype={
$1(d){return D.b.q(d).length!==0},
$S:1}
A.dA_.prototype={
$1(d){return D.b.q(d).length!==0},
$S:1}
A.dAY.prototype={
$0(){var w,v,u,t,s,r,q=null,p=this.a
if(p.c===0&&p.b===0&&p.a===0&&!p.d&&p.e===0)return q
w=p.e
v=w===0?q:this.b.$1(w)
w=v==null
u=w?q:v.r
if(p.c>0)w=D.E
else w=w?q:v.w
t=p.b>0?D.bw:q
s=p.a>0?D.rV:q
p=p.d
r=p?"monospace":q
return C.af(q,q,q,q,s,q,q,q,r,p?B.c89:q,q,u,t,q,w,q,q,!0,q,q,q,q,q,q,q,q)},
$S:1157}
A.dAX.prototype={
$0(){var w=null,v=this.a,u=v.a
if(u.length===0)return
this.b.push(C.bA(w,w,w,w,w,w,w,w,w,this.c.$0(),u.charCodeAt(0)==0?u:u))
v.a=""},
$S:0}
A.dyT.prototype={
$1(d){var w=d.h(0,0)
w.toString
return C.f4(w.charCodeAt(0)+57344)},
$S:15}
A.dxI.prototype={
$1(d){var w=d.h(0,0)
w.toString
return C.oQ(C.a([57344,w.charCodeAt(0)+256],x.t),0,null)},
$S:15}
A.dDy.prototype={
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
$S:1158}
A.dDx.prototype={
$1(d){var w=null
return d==null?w:C.af(w,w,w,w,w,w,w,w,w,w,w,d.r,w,w,d.w,w,w,!0,w,w,w,w,w,w,w,w)},
$S:1159}
A.dDw.prototype={
$1(d){return this.a.$1(this.b.$1("h"+C.n(Math.min(d,5))))},
$S:1160}
A.ck8.prototype={
$1(d){var w=this.a
w.aKQ()
w.MS()},
$S:282}
A.ck7.prototype={
$1(d){return this.a.MS()},
$S:20}
A.dws.prototype={
$2(d,e){return A.eBY(d,e,this.a.c)},
$S:z+51}
A.bZm.prototype={
$0(){var w,v,u=this,t=u.a,s=u.b
if(t.a){w=u.d
v=w.e
v.toString
u.c.sfi(v.f.$4(u.e,w,s.a.d,new A.bZl(w)))
t.a=!1}else s.MS()},
$S:12}
A.bZl.prototype={
$1(d){return A.dPJ(d,null,this.a.c)},
$S:z+52}
A.dIq.prototype={
$1(d){if(this.a.a)this.b.$1(d)},
$S(){return this.c.i("~(0)")}}
A.bGg.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new A.bGf())},
$S:5}
A.bGf.prototype={
$0(){},
$S:0}
A.bGh.prototype={
$0(){},
$S:0}
A.b9s.prototype={
$0(){var w,v=this.a,u=$.dVF(),t=v.ab(0,u)
if(t===0)return u
for(;;){u=v.a
t=$.dMW()
w=u.a4(0,t).ab(0,$.eha())
if(w===0){if(t.c===0)C.aF(B.JX)
v=new A.pl(u.aAd(t),v.b-1)}else break}return v},
$S:z+53}
A.dkt.prototype={
$1(d){var w=this.a
if(w.c==null)return
if(w.ghY()===B.iF)w.t8()
else if(w.ghY()===D.fq)w.IP(D.fq)},
$S:5}
A.dk8.prototype={
$0(){var w,v,u,t,s=this,r=s.a,q=r.ay,p=s.b
q.push(p)
if(q.length>21)D.c.iE(q,0)
r=r.ch
w=r.length===0?null:D.c.gal(r)
q=w!=null&&w.a===p.a&&s.c-w.c<12e3
v=p.b
if(q){q=r.length
p=w.a
u=w.b
t=C.V("\\s+",!0,!1,!1,!1)
r[q-1]=new F.kL(p,D.b.q(C.a7(u+" "+v,t," ")),w.c)}else r.push(new F.kL(p.a,v,s.c))},
$S:0}
A.djv.prototype={
$2(d,e){return D.m.ab(e.d,d.d)},
$S:z+56}
A.djw.prototype={
$0(){return this.a.CW=this.b},
$S:0}
A.dk3.prototype={
$1(d){return d.a!=="professor"},
$S:z+57}
A.dk4.prototype={
$1(d){return d.a!==this.a.cx},
$S:z+25}
A.dk5.prototype={
$0(){},
$S:0}
A.dk6.prototype={
$1(d){return d.aE()},
$S:z+26}
A.dk2.prototype={
$0(){var w=this.a
w.cx=""+Date.now()
D.c.a6(w.ay)
D.c.a6(w.ch)
w.f=null
w.d=D.fq},
$S:0}
A.diW.prototype={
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
u.d=D.fq},
$S:0}
A.djE.prototype={
$0(){var w=this.a,v=w.CW,u=C.a_(v).i("R<1>")
v=C.G(new C.R(v,new A.djD(this.b),u),u.i("K.E"))
return w.CW=v},
$S:0}
A.djD.prototype={
$1(d){return d.a!==this.a.a},
$S:z+25}
A.djF.prototype={
$1(d){return d.aE()},
$S:z+26}
A.dk0.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.bCv()},
$S:0}
A.dk1.prototype={
$2(d,e){var w=null,v=this.a,u=v.CW[e],t=u.a===v.cx,s=new C.aL(C.iv(u.d,0),0,!1),r=C.r(12),q=t?D.o.j(0.16):D.J,p=C.d(u.b,w,1,D.w,w,w,C.af(w,w,D.f,w,w,w,w,w,w,w,w,w,w,w,t?D.E:D.S,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return C.hZ(!1,w,!0,w,!0,w,w,w,!0,w,w,w,w,w,w,w,new A.djZ(v,this.b,u),!1,w,w,new C.bf(r,D.z),w,w,C.d(D.b.aM(D.m.n(C.d9(s)),2,"0")+"/"+D.b.aM(D.m.n(C.cB(s)),2,"0")+"/"+C.cH(s),w,w,w,w,w,B.awb,w,w,w),q,p,C.b6(w,w,w,w,B.bx2,w,w,new A.dk_(v,u),w,w,w,"Excluir conversa",w),w)},
$S:225}
A.dk_.prototype={
$0(){return this.a.Pt(this.b)},
$S:0}
A.djZ.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.b8R(this.c)},
$S:0}
A.dj1.prototype={
$4(d,e,f,g){var w=x.eR
return C.i0(g,new C.b2(C.dm(D.aE,e,null),new C.b_(D.GA,D.O,w),w.i("b2<bv.T>")),null,!0)},
$S:103}
A.dj0.prototype={
$3(d,e,f){var w=null
return new C.bZ(D.ab,w,w,C.aY(!1,D.G,!0,w,this.a.aFs(new A.dj_(d)),D.h,D.J,0,w,w,w,w,w,D.T),w)},
$C:"$3",
$R:3,
$S:279}
A.dj_.prototype={
$0(){return C.ad(this.a,!1).bY()},
$S:0}
A.djN.prototype={
$1(d){var w=this.a
if(w.c==null||w.dx==null)return
w.l(new A.djM(w))
if(w.ax<=0)w.a_y(!0)},
$S:37}
A.djM.prototype={
$0(){return this.a.ax--},
$S:0}
A.djz.prototype={
$0(){return this.a.z=!1},
$S:0}
A.dja.prototype={
$0(){return this.a.y=this.b},
$S:0}
A.djB.prototype={
$0(){var w=this.a
w.as=w.Q=this.b.a},
$S:0}
A.djC.prototype={
$0(){return this.a.Q=null},
$S:0}
A.dj2.prototype={
$1(d){return d.b===D.tD},
$S:455}
A.dj3.prototype={
$0(){return J.eK(this.a)},
$S:456}
A.dj4.prototype={
$0(){var w=this.a
w.id=!0
w.r=null},
$S:0}
A.dj5.prototype={
$0(){var w,v=this.a
v.id=!1
w=this.b.a
v.r=w==="CameraAccessDenied"||w==="CameraAccessDeniedWithoutPrompt"||w==="CameraAccessRestricted"?F.dUC(!0):"N\xe3o consegui abrir a c\xe2mera. Tente novamente."},
$S:0}
A.dj6.prototype={
$0(){var w,v=this.a
v.id=!1
w=this.b
v.r=w instanceof F.rZ?w.a:"N\xe3o consegui abrir a c\xe2mera."},
$S:0}
A.dko.prototype={
$0(){var w=this.a
w.d=this.b
w.f=null
D.c.a6(w.ay)},
$S:0}
A.dkp.prototype={
$0(){return this.a.r=null},
$S:0}
A.djA.prototype={
$0(){return this.a.e=E.zV},
$S:0}
A.dk7.prototype={
$0(){var w=this.a
w.f=y.K
w.e=E.w8},
$S:0}
A.djQ.prototype={
$0(){var w=this.b,v=this.a
w.fr=v.a
w.fx=v.b
w.fy=v.c},
$S:0}
A.djR.prototype={
$0(){return this.b.fy=this.a.c},
$S:0}
A.djS.prototype={
$0(){var w=this.a
w.f=null
D.c.a6(w.ay)
w.x=!0
w.e=E.pt},
$S:0}
A.djU.prototype={
$1(d){var w,v=this.a
if(v.c==null||v.dy)return
v.l(new A.djO(v,d))
if(d===E.rP){w=v.at
if(w!=null)w.T(0)
w=v.p2
if(w!=null)w.T(0)
v.dx=v.p2=null
v.y=!1}},
$S:z+60}
A.djO.prototype={
$0(){return this.a.e=this.b},
$S:0}
A.djV.prototype={
$1(d){var w=this.a
if(w.c!=null&&!w.dy)w.a2B(d)},
$S:z+61}
A.djT.prototype={
$1(d){var w=this.a
if(w.c!=null&&!w.dy)w.l(new A.djP(w,d))},
$S:2}
A.djP.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.djW.prototype={
$0(){return this.a.w=!0},
$S:0}
A.djX.prototype={
$0(){var w=this.a,v=C.V("permission|notallowed|denied",!1,!1,!1,!1),u=this.b
w.f=v.b.test(u)?F.dUC(this.c===B.iF):u
w.e=E.w8},
$S:0}
A.djY.prototype={
$0(){return this.a.x=!1},
$S:0}
A.djL.prototype={
$1(d){return this.a.BT()},
$S:37}
A.dj7.prototype={
$1(d){var w=this.a
return new A.T0(w.fr,w.fx,A.ece(),w.a.y,null)},
$S:z+62}
A.dj8.prototype={
$0(){var w,v=this.a
v.d=B.ru
w=this.b
v.fr=w.a
v.fx=w.b
v.fy=w.c
v.r=v.f=null},
$S:0}
A.diZ.prototype={
$1(d){var w=null,v=C.ac(d,D.by,x.l).w
return C.t(w,C.x(C.a([C.t(w,B.btF,D.h,w,w,new C.u(D.o.j(0.15),w,C.ah(D.o.j(0.3),1),w,w,w,D.ag),w,48,w,w,w,w,w,48),D.aa,B.edB,D.ak,B.emo,At.bQ,new C.ab(1/0,48,C.ct(B.ecx,w,new A.diX(this.a,d),C.bU(D.o,w,w,w,w,D.f,w,w,w,w,new C.bf(C.r(999),D.z),w,w,S.Uj)),w),C.dw(B.ed5,w,w,w,new A.diY(d),w,w)],x.p),D.j,w,D.d,D.H,0,D.i),D.h,w,w,B.aJ9,w,w,w,w,new C.O(20,20,20,20+v.r.d),w,w,w)},
$S:457}
A.diX.prototype={
$0(){C.ad(this.b,!1).aG(null)
var w=this.a.a.d
if(w!=null)w.$0()},
$S:0}
A.diY.prototype={
$0(){C.ad(this.a,!1).aG(null)
return null},
$S:0}
A.dj9.prototype={
$1(d){return new A.a0Y(this.a.ch,null)},
$S:z+63}
A.dks.prototype={
$1(d){var w=this.a,v=w.dx
if(v==null)F.eca()
else if(w.f===y.V)v.gvJ().Fb().b2(new A.dkr(w),x.iV)},
$S:86}
A.dkr.prototype={
$1(d){var w
if(d&&this.a.c!=null){w=this.a
w.l(new A.dkq(w))}},
$S:124}
A.dkq.prototype={
$0(){return this.a.f=null},
$S:0}
A.dkd.prototype={
$3(d,e,f){return B.aY5},
$S:65}
A.dke.prototype={
$0(){var w=this.a
w.y3()
w.a.c.$0()},
$S:0}
A.dkf.prototype={
$0(){C.vP()
this.a.a2C(B.iF)},
$S:0}
A.dkh.prototype={
$3(d,e,f){return B.bwi},
$S:133}
A.dkg.prototype={
$0(){C.vP()
this.a.a2C(D.fq)},
$S:0}
A.dki.prototype={
$0(){H.pp()
this.a.Gh()},
$S:0}
A.djJ.prototype={
$1(d){return this.a.bPS(d,this.b)},
$S:84}
A.djH.prototype={
$1(d){var w=this.a
return w.ok=w.k3},
$S:459}
A.djI.prototype={
$1(d){var w,v=this.a,u=v.k4
if(u<=1)return
w=D.l.U(v.ok*d.d,1,u)
v.k3=w
this.b.b01(w).bZ(new A.djG())},
$S:460}
A.djG.prototype={
$1(d){},
$S:16}
A.djK.prototype={
$3(d,e,f){return D.b9},
$S:59}
A.dkk.prototype={
$0(){return this.a.p1=this.b.a},
$S:0}
A.dkl.prototype={
$1(d){},
$S:16}
A.dkm.prototype={
$1(d){},
$S:16}
A.dkn.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new A.dkj(w))
w.BT()},
$S:0}
A.dkj.prototype={
$0(){return this.a.p1=null},
$S:0}
A.djo.prototype={
$0(){return this.a.azM()},
$S:0}
A.djp.prototype={
$0(){return this.a.azM()},
$S:0}
A.djq.prototype={
$0(){var w,v,u
H.pp()
w=this.a
v=w.ch
if(v.length!==0)u=D.c.gal(v).b
else{v=w.fy
u=v==null?"":v}A.eHi(this.b,u,w.fr.b+" Art. "+w.fx)},
$S:0}
A.djr.prototype={
$0(){var w=0,v=C.l(x.H),u=this,t
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:H.pp()
w=2
return C.b(A.dTv("/me-explique"),$async$$0)
case 2:if(!e&&u.a.c!=null){t=u.a
t.l(new A.djn(t))}return C.j(null,v)}})
return C.k($async$$0,v)},
$S:3}
A.djn.prototype={
$0(){return this.a.f="O navegador bloqueou a nova janela do Professor. Libere pop-up para este site e tente de novo."},
$S:0}
A.djs.prototype={
$0(){H.pp()
this.a.Gh()},
$S:0}
A.djt.prototype={
$0(){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$$0=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:H.pp()
p=r.a
q=p.go
if(q==null){w=1
break}t=4
o=p.k1?D.ba7:D.a1F
w=7
return C.b(q.XA(o),$async$$0)
case 7:if(p.c!=null)p.l(new A.djl(p))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(p.c!=null)p.l(new A.djm(p))
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$$0,v)},
$S:3}
A.djl.prototype={
$0(){var w=this.a
return w.k1=!w.k1},
$S:0}
A.djm.prototype={
$0(){return this.a.r="A lanterna n\xe3o est\xe1 dispon\xedvel neste aparelho."},
$S:0}
A.dju.prototype={
$0(){H.pp()
this.a.auU()},
$S:0}
A.djy.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=e.d,n=isFinite(o)?o:Math.max(0,C.ac(d,D.Y,x.l).w.a.b-430),m=this.a
switch(m.ghY().a){case 1:o=m.bi4(d)
break
case 2:o=m.bi5(d,o)
break
case 3:o=C.ac(d,D.Y,x.l).w.a.a>=640
w=o?20:16
v=G.fU.j(0.9)
u=C.r(24)
t=C.ah(K.io,1)
s=D.o.j(0.2)
r=C.r(8)
r=C.t(p,B.bsB,D.h,p,p,new C.u(s,p,C.ah(D.o.j(0.3),1),r,p,p,D.k),p,28,p,p,p,p,p,28)
s=m.fr
q=x.p
s=C.M(C.a([r,D.P,C.a0(C.x(C.a([C.d(s.b+" ("+s.c+")",p,1,D.w,p,p,B.e6u,p,p,p),C.d("Artigo "+m.fx,p,p,p,p,p,Ao.TP,p,p,p)],q),D.n,p,D.d,D.e,0,D.i),1),C.dw(B.emb,p,p,p,m.gauR(),p,C.i2(p,p,K.io.j(0.8),p,p,p,p,p,p,p,p,D.c7,p,p,p,D.aZ,p,D.fD,p,new C.bf(C.r(8),new C.as(D.xI.j(0.6),1,D.C,-1)),p,p,p,D.hD,p,p))],q),D.j,p,D.d,D.e,0,p,p)
r=m.fy
if(r==null||r.length===0)r="Carregando o texto da norma\u2026"
s=C.a([s,B.a_5,new C.b7(B.aIQ,C.dE(C.d(r,p,p,p,p,p,C.af(p,p,D.es,p,p,p,p,p,p,p,p,o?13:12,p,p,p,p,1.6,!0,p,p,p,p,p,p,p,p),p,p,p),p,D.D,p,p,p,p,!1,D.A),p)],q)
o=m.e
if(o===E.kI||o===E.jO)D.c.v(s,C.a([B.a_5,C.M(C.a([S.Om,D.P,C.a0(C.d(o===E.jO?"Professor explicando em voz alta\u2026":"Ouvindo sua d\xfavida\u2026",p,p,p,p,p,B.dYJ,p,p,p),1),B.fn7],q),D.j,p,D.d,D.e,0,p,p)],q))
o=new C.b7(Z.mR,C.t(p,C.x(s,D.n,p,D.d,D.H,0,D.i),D.h,p,p,new C.u(v,p,t,u,B.cht,p,D.k),p,p,p,p,new C.O(w,w,w,w),p,p,p),p)
break
case 0:o=D.b9
break
default:o=p}return C.dE(new C.b7(new C.aD(0,1/0,n,1/0),C.aS(o,p,p,p),p),p,D.D,p,D.ch,p,p,!1,D.A)},
$S:259}
A.djx.prototype={
$0(){return this.a.a2C(B.iF)},
$S:0}
A.dje.prototype={
$0(){var w=this.a
return w.IP(w.ghY())},
$S:0}
A.djf.prototype={
$0(){var w=0,v=C.l(x.H),u,t=this,s,r
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.dx
if(r==null){w=1
break}w=3
return C.b(r.gvJ().Fb(),$async$$0)
case 3:if(e&&s.c!=null)s.l(new A.djd(s))
case 1:return C.j(u,v)}})
return C.k($async$$0,v)},
$S:3}
A.djd.prototype={
$0(){return this.a.f=null},
$S:0}
A.djg.prototype={
$0(){var w=this.a
w.a01()
w.t8()},
$S:0}
A.djh.prototype={
$0(){return this.a.a2C(D.fq)},
$S:0}
A.dji.prototype={
$3(d,e,f){var w=null,v=D.b.q(e.a).length===0,u=D.o.j(v?0.4:1)
return C.aY(!1,D.G,!0,w,C.aB(!1,w,!0,B.dOQ,D.b4,!0,w,w,w,w,w,w,w,w,w,w,w,v?w:new A.djc(this.a),w,w,w,w,w,w,w),D.h,u,0,w,w,D.b4,w,w,D.T)},
$S:1171}
A.djc.prototype={
$0(){var w=this.a
return w.aiw(w.db.a.a)},
$S:0}
A.djk.prototype={
$2(d,e){return D.P},
$S:11}
A.djj.prototype={
$2(d,e){var w=null,v=G.fU.j(0.9),u=this.b
return C.aY(!1,D.G,!0,w,C.aB(!1,w,!0,new C.B(D.f4,C.M(C.a([B.bt9,D.aS,C.d(u[e],w,w,w,w,w,B.e4J,w,w,w)],x.p),D.j,w,D.d,D.H,0,w,w),w),D.b3,!0,w,w,w,w,w,w,w,w,w,w,w,new A.djb(this.a,u,e),w,w,w,w,w,w,w),D.h,v,0,w,w,new C.kQ(L.mQ),w,w,D.T)},
$S:67}
A.djb.prototype={
$0(){return this.a.aiw(this.b[this.c])},
$S:0}
A.dka.prototype={
$0(){var w=this.a,v=w.dx
if(v==null)return
H.pp()
w.l(new A.dk9(w,v))},
$S:0}
A.dk9.prototype={
$0(){return this.a.w=this.b.aNV()},
$S:0}
A.dkb.prototype={
$0(){C.vP()
this.a.y3()},
$S:0}
A.dkc.prototype={
$0(){H.pp()
var w=this.a
w.IP(w.ghY())},
$S:0}
A.ckm.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=C.a([],m)
for(w=this.b,v=w.length,u=this.a,t=0;t<v;++t){s=C.a([],m)
if(t>0)s.push(D.aS)
r=u.a.c?4:6
q=w[t]
p=u.gIO().x
p===$&&C.f()
o=new C.ap(999,999)
s.push(C.t(n,n,D.h,n,n,new C.u(D.o,n,n,new C.aC(o,o,o,o),n,n,D.k),n,q*(0.55+0.45*Math.sin((p+t*0.18)*3.141592653589793)),n,n,n,n,n,r))
D.c.v(l,s)}return C.M(l,D.j,n,D.d,D.H,0,n,n)},
$S:222}
A.cAf.prototype={
$0(){return this.a.w=!0},
$S:0}
A.cAg.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!1},
$S:0}
A.cAi.prototype={
$1(d){var w=this.a
return D.b.k(d.b.toLowerCase(),w)||D.b.k(d.c.toLowerCase(),w)||D.b.k(d.d.toLowerCase(),w)||D.c.aP(d.f,new A.cAh(w))},
$S:1174}
A.cAh.prototype={
$1(d){return D.b.k(d.toLowerCase(),this.a)},
$S:1}
A.cAn.prototype={
$0(){C.ad(this.a,!1).aG(null)
return null},
$S:0}
A.cAo.prototype={
$1(d){return this.a.l(new A.cAm())},
$S:2}
A.cAm.prototype={
$0(){},
$S:0}
A.cAp.prototype={
$0(){C.uf()
var w=this.a
w.l(new A.cAl(w,this.b))
w.Cy()},
$S:0}
A.cAl.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.cAq.prototype={
$1(d){var w=this.a
w.l(new A.cAk())
w.Cy()},
$S:2}
A.cAk.prototype={
$0(){},
$S:0}
A.cAr.prototype={
$0(){C.uf()
var w=this.a
w.l(new A.cAj(w,this.b))
w.Cy()},
$S:0}
A.cAj.prototype={
$0(){var w=this.b
this.a.gRp().sd2(0,w)
return w},
$S:0}
A.cAs.prototype={
$0(){var w,v,u
C.vP()
w=this.a
v=w.gCf()
u=D.b.q(w.gRp().a.a)
w=w.r
if(w.length===0)w=null
C.ad(this.b,!1).aG(new A.aCn(v,u,w))},
$S:0}
A.cdA.prototype={
$1(d){return D.b.aM(D.m.n(d),2,"0")},
$S:32}
A.cdB.prototype={
$0(){C.ad(this.a,!1).aG(null)
return null},
$S:0}
A.cdD.prototype={
$2(d,e){return D.y},
$S:11}
A.cdC.prototype={
$2(d,e){var w=null,v=this.a.c[e],u=v.a==="professor",t=u?R.et:D.o.j(0.1),s=C.r(16),r=u?"Professor":"Voc\xea",q=new C.aL(C.iv(v.c,0),0,!1)
return C.t(w,C.x(C.a([C.d((r+" \xb7 "+(D.b.aM(D.m.n(C.j5(q)),2,"0")+":"+D.b.aM(D.m.n(C.kv(q)),2,"0"))).toUpperCase(),w,w,w,w,w,B.e6X,w,w,w),D.ad,new U.kP(C.d(v.b,w,w,w,w,w,B.e5d,w,w,w),w)],x.p),D.n,w,D.d,D.e,0,D.i),D.h,w,w,new C.u(t,w,w,s,w,w,D.k),w,w,w,w,D.eh,w,w,w)},
$S:135}
A.cdE.prototype={
$0(){var w=this.a
return w.OK(this.b,A.eOb(w.c),w.gaFF()+".pdf","application/pdf")},
$S:0}
A.cdF.prototype={
$0(){var w=this.a
return w.OK(this.b,new Uint8Array(C.jc(D.cY.bF(A.ebB(w.c)))),w.gaFF()+".txt","text/plain")},
$S:0}
A.cdG.prototype={
$0(){var w=0,v=C.l(x.H),u=this,t
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:H.pp()
w=2
return C.b(C.nH(new C.mv(A.ebB(u.a.c))),$async$$0)
case 2:t=u.b
if(t.e!=null)t.a_(x.aU).f.aJ(B.dQz)
return C.j(null,v)}})
return C.k($async$$0,v)},
$S:3}
A.dIT.prototype={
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
$S:1176}
A.cpy.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new A.cpx(w,d))},
$S:z+66}
A.cpx.prototype={
$0(){var w=this.a.r,v=this.b
D.c.d1(w,new A.cpv(v))
w.push(v)},
$S:0}
A.cpv.prototype={
$1(d){return d.a===this.a.a},
$S:z+27}
A.cpz.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new A.cpw(w,d))},
$S:2}
A.cpw.prototype={
$0(){return D.c.d1(this.a.r,new A.cpu(this.b))},
$S:0}
A.cpu.prototype={
$1(d){return d.a===this.a},
$S:z+27}
A.cpk.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.cpj.prototype={
$0(){return this.a.x=this.b},
$S:0}
A.cpn.prototype={
$0(){return this.a.x=this.b},
$S:0}
A.cpo.prototype={
$1(d){var w=null,v=C.d("Isso chama o modelo "+this.b+" pelo Firebase AI Logic e pode gastar quota ou custo do projeto Google. Limite local: "+this.a.z+" de "+this.c+" chamadas hoje neste aparelho. Os cards locais continuam disponiveis sem gastar quota.",w,w,w,w,w,w,w,w,w)
return Av.ny(C.a([C.dw(Aw.nS,w,w,w,new A.cpl(d),w,w),C.ct(B.emS,w,new A.cpm(d),w)],x.p),w,v,w,w,B.en1)},
$S:z+68}
A.cpl.prototype={
$0(){C.ad(this.a,!1).aG(!1)
return null},
$S:0}
A.cpm.prototype={
$0(){C.ad(this.a,!1).aG(!0)
return null},
$S:0}
A.cpp.prototype={
$0(){var w=this.a
w.y=!0
w.x="Chamando Firebase AI com confirmacao. Aguarde os cards."},
$S:0}
A.cpq.prototype={
$0(){var w=this.a.a===0?"O modelo respondeu sem cards A2UI validos. Mantive os cards locais. "+D.c.a3(this.c," "):"Cards gerados pelo Firebase AI e renderizados pelo A2UI. Confira o conteudo na lei antes de confiar."
this.b.x=w},
$S:0}
A.cpr.prototype={
$0(){this.a.x="Erro detalhado no Firebase AI: "+C.n(this.b)+". Nenhum card local foi apagado. Confira Firebase, App Check, modelo no Remote Config e quota do projeto."},
$S:0}
A.cps.prototype={
$0(){return this.a.y=!1},
$S:0}
A.cpt.prototype={
$0(){return C.dv(this.a)},
$S:0}
A.dC_.prototype={
$1(d){return C.ub(D.v,new A.a9Y(this.a,this.b,null),0.92,null)},
$S:220}
A.dJm.prototype={
$1(d){var w=new C.aL(C.iv(d,0),0,!1)
return D.b.aM(D.m.n(C.j5(w)),2,"0")+":"+D.b.aM(D.m.n(C.kv(w)),2,"0")},
$S:32}
A.dJl.prototype={
$1(d){var w=C.n(this.a.$1(d.c)),v=d.a==="professor"?"Professor":"Voc\xea"
return"["+w+"] "+v+": "+d.b},
$S:z+69}
A.dKb.prototype={
$1(d){return D.b.aM(D.m.n(d),2,"0")},
$S:32}
A.dKe.prototype={
$1(d){var w=new C.aL(C.iv(d,0),0,!1),v=this.a
return C.n(v.$1(C.j5(w)))+":"+C.n(v.$1(C.kv(w)))},
$S:32}
A.dKc.prototype={
$1(d){var w=C.a7(d,"\\","\\\\")
w=C.a7(w,"(","\\(")
w=C.a7(w,")","\\)")
w=C.a7(w,"\xb7","-")
w=C.a7(w,"\u2014","-")
w=C.a7(w,"\u2013","-")
w=C.a7(w,"\u2026","...")
w=C.a7(w,"\u201c",'"')
w=C.a7(w,"\u201d",'"')
w=C.a7(w,"\u2018","'")
return C.a7(w,"\u2019","'")},
$S:7}
A.dKi.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=C.a([],x.s)
for(w=d.split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){for(t=D.b.dB(w[u],C.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,C.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}while(r.length>e){m.push(D.b.Z(r,0,e))
r=D.b.aC(r,e)}}m.push(r)}return m},
$S:466}
A.dKg.prototype={
$0(){this.b.push(C.a([],x.s))
this.a.a=48},
$S:0}
A.dKf.prototype={
$4$cinza$negrito$tamanho(d,e,f,g){var w=D.c.gal(this.b),v=f?"F2":"F1"
w.push("BT /"+v+" "+C.n(g)+" Tf "+C.n(e/255)+" g 48 "+(842-this.a.a)+" Td ("+C.n(this.c.$1(d))+") Tj ET")},
$1(d){return this.$4$cinza$negrito$tamanho(d,25,!1,11.5)},
$2$tamanho(d,e){return this.$4$cinza$negrito$tamanho(d,25,!1,e)},
$3$cinza$tamanho(d,e,f){return this.$4$cinza$negrito$tamanho(d,e,!1,f)},
$S:1179}
A.dKh.prototype={
$1(d){return this.a.push(D.fm.bF(d))},
$S:2}
A.dKd.prototype={
$1(d){return this.a.E(0,D.fm.bF(d))},
$S:2}
A.bgi.prototype={
$1(d){return d instanceof A.uQ&&d.a!==!0},
$S:z+70}
A.bgj.prototype={
$1(d){return d.a!==!0},
$S:z+71}
A.bgk.prototype={
$1(d){return d.c},
$S:z+72}
A.b3L.prototype={
$0(){var w=0,v=C.l(x.R),u,t=this,s,r,q,p,o,n
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:q=x.N
p=C.H(q,q)
o=t.a
if(o==null)o=t.b.X1(x.r)
q=t.b
q.X1(x.kL)
p.m(0,"x-goog-api-client","gl-dart/5.3.0 fire/5.3.0")
w=o!=null?3:4
break
case 3:w=t.d?5:7
break
case 5:w=8
return C.b(o.gafC().Az(),$async$$0)
case 8:w=6
break
case 7:w=9
return C.b(o.X3(),$async$$0)
case 9:case 6:s=e
if(s!=null)p.m(0,"X-Firebase-AppCheck",s)
case 4:q=q.a
r=q.gaT1()
if(r)p.m(0,"X-Firebase-AppId",q.b.b)
n=p
w=10
return C.b(A.dUj(),$async$$0)
case 10:n.v(0,e)
u=p
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$$0,v)},
$S:599}
A.b7O.prototype={
$1(d){return d.aE()},
$S:z+73}
A.dK4.prototype={
$0(){var w=this.a
C.n(w)
return new A.Rv(w,!1,null)},
$S:z+74}
A.b9L.prototype={
$1(d){return d.aE()},
$S:z+76}
A.be0.prototype={
$0(){var w=this.a,v=new A.HU(w,w.a.a,"plugins.flutter.io/firebase_app_check")
w.c8W(v,new A.be_(),x.r)
return v},
$S:z+77}
A.be_.prototype={
$1(d){return d.a0a()},
$S:z+78}
A.bp4.prototype={
$0(){return new A.a2N(this.a.a.a)},
$S:z+79}
A.bp3.prototype={
$1(d){var w,v=$.dPA.h(0,this.b.a.a)
if(!this.a.e&&v!=null){w=d
v.E(0,C.bg(J.w(w,"token")))}},
$S:44}
A.bp5.prototype={
$0(){return A.eqm(this.a)},
$S:z+80}
A.bdS.prototype={
$1(d){var w=0,v=C.l(x.W),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$$1=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.a.ab6(),$async$$1)
case 7:q=f
n=A.dVy(null,q)
u=n
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
n=C.a2(l)
if(n instanceof C.hQ){p=n
u=A.dVy(p,null)
w=1
break}else{o=n
n=A.dVy(new C.hQ("error",J.a3(o),null,null),null)
u=n
w=1
break}w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$$1,v)},
$S:1180}
A.bk1.prototype={
$1(d){return"default"},
$S:7}
A.brc.prototype={
$1(d){return d.Q},
$S:z+28}
A.brd.prototype={
$1(d){return d.ax},
$S:z+28}
A.bre.prototype={
$0(){},
$S:0}
A.dMt.prototype={
$1(d){return A.dU3(A.ebn(d))},
$S:24}
A.dMu.prototype={
$1(d){return A.dU3(A.dTH(d))},
$S:24}
A.dMv.prototype={
$1(d){return"fallback"},
$S:24}
A.dGu.prototype={
$1(d){return C.ey(d)!=null&&C.ey(d+"T00:00:00Z")==null&&C.ey("0000-01-01T"+d)==null},
$S:1}
A.dGv.prototype={
$1(d){var w=C.a(d.split("."),x.s)
if(w.length!==4)return!1
return D.c.cH(w,new A.dGt())},
$S:1}
A.dGt.prototype={
$1(d){var w=C.b9(d,null)
return w!=null&&w>=0&&w<=255},
$S:1}
A.dGw.prototype={
$1(d){var w
try{C.dQQ(d,0,null)
return!0}catch(w){return!1}},
$S:1}
A.bl0.prototype={
$1(d){if(C.hB(d))return d
return x.G.a(d)},
$S:1181}
A.brh.prototype={
$2(d,e){return new C.aW(C.be(d),J.dt(x.j.a(e),x.N),x.cW)},
$S:1774}
A.bBL.prototype={
$2(d,e){var w,v,u,t
if(C.hB(e)){C.be(d)
w=x.N
v=x.X
if(e)u=C.H(w,v)
else{t=x.z
u=C.a5(["not",C.H(t,t)],w,v)}return new C.aW(d,u,x.fE)}return new C.aW(C.be(d),x.G.a(e),x.fE)},
$S:1183}
A.bBE.prototype={
$2(d,e){if(C.bg(J.w(d,"$id"))!=null)this.a.b.m(0,e.F4(),d)},
$S:1184}
A.bBD.prototype={
$2$isRootOfResource(d,e){var w,v,u=this,t=u.a
if(t.a!=null)return
if(x.G.b(d)){w=u.b
if(w.k(0,d))return
w.E(0,d)
if(!e&&C.bg(J.w(d,"$id"))!=null)return
w=J.P(d)
v=u.c
if(C.bg(w.h(d,"$anchor"))===v||C.bg(w.h(d,"$dynamicAnchor"))===v){t.a=d
return}for(t=J.aj(w.gev(d));t.t();)u.$2$isRootOfResource(t.gC(t),!1)}else if(x.j.b(d))for(t=J.aj(d);t.t();)u.$2$isRootOfResource(t.gC(t),!1)},
$S:467}
A.dBx.prototype={
$1(d){A.e9r(d,this.a.a,this.b)},
$S:282}
A.dBw.prototype={
$1(d){var w,v,u,t
for(w=J.aj(d),v=x.G,u=this.a;w.t();){t=w.gC(w)
if(v.b(t))u.$1(t)}},
$S:542}
A.bBG.prototype={
$1(d){return $.b_W().$2(this.a,d)},
$S:19}
A.bBI.prototype={
$1(d){return d.c===this.a},
$S:z+29}
A.bBJ.prototype={
$1(d){return D.c.hc(B.afn,new A.bBH(d))},
$S:z+83}
A.bBH.prototype={
$1(d){return d.c===this.a},
$S:z+29}
A.bBK.prototype={
$1(d){return d.c},
$S:z+84}
A.bBF.prototype={
$2$isRootOfResource(d,e){var w,v=this,u=v.a
if(u.a!=null)return
if(x.G.b(d)){w=v.b
if(w.k(0,d))return
w.E(0,d)
if(!e&&C.bg(J.w(d,"$id"))!=null)return
w=J.P(d)
if(C.bg(w.h(d,"$dynamicAnchor"))===v.c){u.a=d
return}for(u=J.aj(w.gev(d));u.t();)v.$2$isRootOfResource(u.gC(u),!1)}else if(x.j.b(d))for(u=J.aj(d);u.t();)v.$2$isRootOfResource(u.gC(u),!1)},
$S:467}
A.bT0.prototype={
$1(d){return d.b===J.w(this.a,"error")},
$S:z+85}
A.bT1.prototype={
$1(d){return'["'+d+'"]'},
$S:7}
A.bbG.prototype={
$0(){var w=this.a
if($.ns!==w)A.eRR()
w.aP_()
$.ns=this.b
if(((w.e&=4294967294)&8)!==0)w.anh()
A.dFU()
return null},
$S:0}
A.bwM.prototype={
$0(){this.a.garf()},
$S:12}
A.bwN.prototype={
$0(){var w=this.a,v=w.gB(w),u=$.ns
$.ns=null
try{this.b.$1(v)}finally{$.ns=u}},
$S:12}
A.bwO.prototype={
$0(){this.a.gaqO()},
$S:12};(function aliases(){var w=A.lG.prototype
w.b2U=w.u
w=A.ap2.prototype
w.b60=w.p
w=A.apa.prototype
w.b66=w.p
w=A.asv.prototype
w.b1f=w.aE
w=A.na.prototype
w.B8=w.aE})();(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_1i,t=a.installInstanceTearOff,s=a.installStaticTearOff,r=a._static_0,q=a._instance_0u,p=a._static_2
w(A,"eOI","eDi",86)
w(A,"ecn","e78",18)
w(A,"eLl","eMF",18)
w(A,"eLk","x0",88)
v(A.atA.prototype,"gc70","c71",67)
var o
u(o=A.aE1.prototype,"gc1T","c1U",7)
v(o,"gbIT","bIU",22)
t(A.tb.prototype,"gaVM",0,1,function(){return{subject:"Item"}},["$2$subject","$1"],["LP","ri"],"i6<1,j2>(c?{subject:c})",0,0)
v(A.lz.prototype,"gaQO","lV",96)
w(A,"eP0","eEn",1)
w(A,"eP1","eEo",1)
w(A,"ecm","b_4",5)
w(A,"ecl","dyS",5)
w(A,"ecj","dyP",5)
w(A,"eck","dyQ",5)
w(A,"eci","dSG",5)
w(A,"eOG","exZ",91)
w(A,"eJo","dAP",19)
w(A,"eK1","au5",19)
w(A,"eal","eCI",18)
w(A,"eLt","dAU",19)
w(A,"eLr","eEz",1)
w(A,"eLs","eEI",1)
w(A,"eaW","eEA",1)
w(A,"eLq","eEu",1)
v(A.awe.prototype,"gbCU","bCV",12)
v(o=A.a9L.prototype,"gbJs","bJt",23)
v(o,"gbJu","bJv",24)
w(A,"ePh","dTt",30)
w(A,"eJp","dSh",94)
w(A,"ebo","eGx",95)
s(A,"eRI",4,null,["$4"],["eIi"],2,0)
s(A,"eKp",1,null,["$3","$1","$2"],["dOC",function(d){return A.dOC(d,!1,!0)},function(d,e){return A.dOC(d,e,!0)}],97,0)
r(A,"eOH","dJP",98)
q(o=A.amU.prototype,"gbGC","R7",4)
q(o,"gb9D","b9E",8)
q(o,"gbbP","bbQ",8)
q(o,"gbnT","BS",4)
q(o,"gbnW","BT",4)
v(o,"gbHG","aiw",24)
q(o,"gauR","Gh",4)
q(o,"gbae","auU",8)
v(o=A.aj8.prototype,"gbc4","bc5",64)
q(o,"gbqH","C4",4)
t(o,"gbqJ",0,0,null,["$2$instrucaoSistema$pedido"],["HL"],65,0,0)
p(A,"ece","dDU",99)
w(A,"dCs","eFC",100)
w(A,"e9z","eFv",101)
w(A,"eHB","eFx",102)
w(A,"eHC","eFy",103)
w(A,"eHD","eFG",104)
w(A,"ea6","eO6",105)
w(A,"eHE","eFu",106)
w(A,"e9A","eFE",107)
v(A.aus.prototype,"gc74","c75",113)
w(A,"eNv","aYl",30)
w(A,"ebN","eqX",108)
w(A,"eMs","dTH",109)
w(A,"eMr","eGP",9)
w(A,"eMt","dU3",9)
w(A,"eMu","ebn",9)
w(A,"eMv","eMN",9)
r(A,"rl","eD1",0)
r(A,"mj","eBK",0)
r(A,"k7","eBC",0)
r(A,"U3","eBF",0)
r(A,"dUP","eBG",0)
r(A,"eOg","eBP",0)
r(A,"eOh","eBV",0)
r(A,"dKp","eBX",0)
r(A,"dKq","eC4",0)
r(A,"ec4","eCO",0)
r(A,"eOi","eCP",0)
r(A,"eOj","eCQ",0)
r(A,"b_d","eDe",0)
r(A,"ec3","eCj",0)
r(A,"dUQ","eDx",0)
r(A,"eOl","eDA",0)
r(A,"ec5","eE0",0)
r(A,"eOk","eDr",0)
r(A,"eOm","eEN",0)
r(A,"dUO","eBD",0)
r(A,"eOn","eF4",0)
r(A,"eOo","eF5",0)
r(A,"eOp","eFd",0)
r(A,"eOr","eFh",0)
r(A,"eOs","eFI",0)
r(A,"ec6","eFR",0)
r(A,"eOq","eFe",0)
r(A,"ec7","eGe",0)
r(A,"eOt","eGu",0)
r(A,"eOu","eGw",0)
w(A,"eOv","eN2",7)
w(A,"eL9","eEK",7)
w(A,"eL8","eEp",7)
q(A.auQ.prototype,"geg","p",8)
s(A,"eID",4,null,["$4"],["eId"],2,0)
s(A,"eIM",4,null,["$4"],["eIe"],2,0)
s(A,"eJl",4,null,["$4"],["eIf"],2,0)
s(A,"eKl",4,null,["$4"],["eIg"],2,0)
s(A,"eQW",4,null,["$4"],["eIh"],2,0)
r(A,"eQK","b_x",112)
p(A,"eKz","dFj",75)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(C.Q,[A.mI,A.bjK,A.bjJ,A.a54,A.UR,A.dtR,A.cx8,A.boP,A.bsC,A.bw9,A.bHi,A.PM,A.Hs,A.b05,A.b0e,A.abv,A.aI0,A.lC,A.l5,A.i6,A.aKS,A.c2o,A.b8v,A.Ok,A.b6G,A.atA,A.pj,A.bB7,A.aE1,A.b9a,A.mn,A.GX,A.Uh,A.a4a,A.a42,A.a43,A.bAh,A.art,A.b0d,A.aE2,A.Uk,A.tb,A.ic,A.bcX,A.aRY,A.l3,A.hU,A.rb,A.lz,A.uF,A.b7m,A.aAM,A.fK,A.j6,A.Yz,A.ab0,A.cpH,A.cAt,A.Rz,A.bT4,A.xK,A.ayl,A.b7f,A.j3,A.c_U,A.l7,A.aNc,A.a0N,A.bUm,A.cir,A.a01,A.aeF,A.ko,A.nG,A.awe,A.aiP,A.a9L,A.lG,A.bcL,A.bAU,A.tY,A.D5,A.S3,A.cxl,A.a_L,A.XQ,A.arr,A.Qk,A.pl,A.rB,A.aCn,A.Ww,A.aaF,A.bSL,A.Nd,A.bCI,A.WB,A.Or,A.bhZ,A.a_K,A.bSG,A.Q3,A.ata,A.Vl,A.P6,A.asv,A.dR2,A.ceW,A.b3K,A.bj_,A.xr,A.na,A.aus,A.avy,A.axl,A.aF1,A.aCL,A.aAx,A.aCK,A.avz,A.bGS,A.b0M,A.b1e,A.bdR,A.a8t,A.VM,A.avB,A.bTM,A.aua,A.Xz,A.bra,A.ayK,A.brb,A.bHT,A.aBS,A.bBA,A.bBB,A.bBC,A.ae8,A.mp,A.tj,A.Qj,A.aI2,A.aJV,A.aCX,A.b3Y,A.axW,A.bqG,A.qS,A.alk])
u(C.cI,[A.bVP,A.b67,A.b06,A.dwB,A.bzY,A.dDm,A.dDk,A.dDe,A.dDf,A.dDg,A.dDh,A.dDi,A.dD6,A.dD4,A.dD5,A.dD7,A.b6g,A.b6k,A.b6o,A.b6p,A.b7j,A.b7k,A.b9g,A.b9h,A.dAd,A.dGm,A.dES,A.dET,A.bos,A.boE,A.boy,A.boG,A.boJ,A.b8V,A.b8F,A.b8G,A.b8U,A.b8S,A.b8P,A.bgE,A.bgy,A.dAV,A.dAW,A.bqY,A.bqU,A.dEV,A.dFI,A.c7U,A.dws,A.djv,A.dk1,A.djy,A.djk,A.djj,A.ckm,A.cdD,A.cdC,A.dKi,A.brh,A.bBL,A.bBE])
u(C.bV,[A.bVQ,A.bVR,A.bcH,A.b07,A.b08,A.dCU,A.dKR,A.dwC,A.dwA,A.dEQ,A.dER,A.bAg,A.bzV,A.bzW,A.bzS,A.bzX,A.dBf,A.dxy,A.dEZ,A.dGr,A.dGq,A.dDl,A.dDj,A.dD9,A.dDa,A.dDb,A.dDc,A.dDd,A.dKS,A.dxP,A.dBe,A.dGp,A.dGo,A.dD8,A.b6f,A.b6i,A.b6c,A.b6d,A.b6n,A.b6m,A.b6l,A.b6e,A.b6h,A.bg2,A.b7l,A.bJE,A.bJF,A.b9c,A.b9e,A.b9f,A.b9b,A.dAe,A.dxb,A.dy4,A.bJG,A.dxD,A.bcY,A.b0g,A.b09,A.b0c,A.b0a,A.byi,A.bT5,A.boL,A.boB,A.boz,A.boH,A.boK,A.bou,A.bot,A.bop,A.boq,A.bor,A.boF,A.bow,A.b7g,A.b96,A.b8C,A.b8D,A.b8E,A.b94,A.b95,A.b8y,A.b8z,A.b8B,A.b8H,A.b8J,A.b8Q,A.b8R,A.b8T,A.b8K,A.b8M,A.b8N,A.b8O,A.b98,A.b8I,A.dxj,A.dxk,A.dFu,A.dFv,A.b69,A.b6a,A.b68,A.bgS,A.bgG,A.bgr,A.bgs,A.bgt,A.bgB,A.bgu,A.bgv,A.bgp,A.bgq,A.bgw,A.bgC,A.bgx,A.bgz,A.bgI,A.bgJ,A.bgK,A.bgL,A.bgM,A.bgN,A.bgH,A.bgO,A.bgP,A.bgQ,A.bgR,A.bgn,A.bgm,A.dz2,A.br1,A.br2,A.br0,A.bqS,A.bqH,A.bqJ,A.bqM,A.bqV,A.bqX,A.bqW,A.bqT,A.dxH,A.dAZ,A.dBr,A.bAY,A.bB2,A.bB0,A.bAV,A.bAW,A.bAX,A.dKM,A.dEW,A.dEX,A.dBl,A.dx_,A.dEY,A.bsJ,A.bsL,A.bsO,A.bsK,A.bsP,A.bUd,A.c7T,A.c7V,A.c7W,A.dLS,A.dLT,A.dzY,A.dzZ,A.dA_,A.dyT,A.dxI,A.dDy,A.dDx,A.dDw,A.ck8,A.ck7,A.bZl,A.dIq,A.bGg,A.dkt,A.dk3,A.dk4,A.dk6,A.djD,A.djF,A.dj1,A.dj0,A.djN,A.dj2,A.djU,A.djV,A.djT,A.djL,A.dj7,A.diZ,A.dj9,A.dks,A.dkr,A.dkd,A.dkh,A.djJ,A.djH,A.djI,A.djG,A.djK,A.dkl,A.dkm,A.dji,A.cAi,A.cAh,A.cAo,A.cAq,A.cdA,A.dIT,A.cpy,A.cpv,A.cpz,A.cpu,A.cpo,A.dC_,A.dJm,A.dJl,A.dKb,A.dKe,A.dKc,A.dKf,A.dKh,A.dKd,A.bgi,A.bgj,A.bgk,A.b7O,A.b9L,A.be_,A.bp3,A.bdS,A.bk1,A.brc,A.brd,A.dMt,A.dMu,A.dMv,A.dGu,A.dGv,A.dGt,A.dGw,A.bl0,A.bBD,A.dBx,A.dBw,A.bBG,A.bBI,A.bBJ,A.bBH,A.bBK,A.bBF,A.bT0,A.bT1])
u(C.ci,[A.bVS,A.cxa,A.cx9,A.cxb,A.bsE,A.bsD,A.bAe,A.bAf,A.bzT,A.bzU,A.bA9,A.bAa,A.bAb,A.bAc,A.bA4,A.bA5,A.bA6,A.bA7,A.bA2,A.bA3,A.bA8,A.bAd,A.bzZ,A.bA_,A.bA0,A.bA1,A.dGs,A.b9i,A.b9j,A.bJH,A.bJI,A.bJJ,A.dyR,A.boO,A.boN,A.boM,A.bov,A.boD,A.boC,A.box,A.boI,A.boo,A.bon,A.b97,A.b8Z,A.b9_,A.b90,A.b91,A.b8Y,A.b8X,A.b8W,A.b93,A.b92,A.b8A,A.b8x,A.b8w,A.b99,A.b8L,A.bgo,A.bgA,A.bgD,A.bgF,A.bqL,A.bqK,A.br3,A.br_,A.br4,A.bqO,A.bqP,A.bqQ,A.bqR,A.bqN,A.bqZ,A.bqI,A.bB_,A.bAZ,A.bB1,A.bsN,A.dAY,A.dAX,A.bZm,A.bGf,A.bGh,A.b9s,A.dk8,A.djw,A.dk5,A.dk2,A.diW,A.djE,A.dk0,A.dk_,A.djZ,A.dj_,A.djM,A.djz,A.dja,A.djB,A.djC,A.dj3,A.dj4,A.dj5,A.dj6,A.dko,A.dkp,A.djA,A.dk7,A.djQ,A.djR,A.djS,A.djO,A.djP,A.djW,A.djX,A.djY,A.dj8,A.diX,A.diY,A.dkq,A.dke,A.dkf,A.dkg,A.dki,A.dkk,A.dkn,A.dkj,A.djo,A.djp,A.djq,A.djr,A.djn,A.djs,A.djt,A.djl,A.djm,A.dju,A.djx,A.dje,A.djf,A.djd,A.djg,A.djh,A.djc,A.djb,A.dka,A.dk9,A.dkb,A.dkc,A.cAf,A.cAg,A.cAn,A.cAm,A.cAp,A.cAl,A.cAk,A.cAr,A.cAj,A.cAs,A.cdB,A.cdE,A.cdF,A.cdG,A.cpx,A.cpw,A.cpk,A.cpj,A.cpn,A.cpl,A.cpm,A.cpp,A.cpq,A.cpr,A.cps,A.cpt,A.dKg,A.b3L,A.dK4,A.be0,A.bp4,A.bp5,A.bre,A.bbG,A.bwM,A.bwN,A.bwO])
u(A.bjK,[A.b9Q,A.bcW])
t(A.b9P,A.bjJ)
t(A.b9R,A.bsC)
t(A.b9S,A.bw9)
t(A.Ed,A.bHi)
u(A.Ed,[A.FA,A.a4_])
t(A.J6,A.PM)
t(A.j2,A.lC)
u(A.j2,[A.asy,A.a12])
u(C.f6,[A.xa,A.arJ,A.uJ,A.k_,A.Uq,A.PQ,A.Xy,A.CS,A.acY,A.Ry,A.Hi,A.xH,A.Os,A.lA,A.Hz,A.P1,A.atw,A.XC,A.bKl,A.y5,A.ov,A.hc])
u(A.mn,[A.pk,A.BV,A.Lb,A.Ag,A.zZ,A.MI])
u(A.bAh,[A.W9,A.aBt])
u(A.hU,[A.lY,A.Uf,A.mm,A.Uj,A.a3Z,A.zH,A.p6])
t(A.GW,A.zH)
u(A.lY,[A.Ui,A.a41])
u(A.uF,[A.wq,A.w1,A.DK])
u(A.j6,[A.xx,A.qh,A.ue,A.w5,A.qd,A.xq,A.vo,A.uG])
u(A.Rz,[A.aFd,A.aFe])
u(A.xK,[A.VG,A.a_I,A.a_J,A.VR,A.V0,A.a49])
t(A.aRZ,A.GW)
t(A.a0_,A.lG)
u(C.Y,[A.a44,A.agZ,A.Pc,A.afI,A.KN,A.a1K,A.a1x,A.T0,A.a9Y])
u(C.a6,[A.aWx,A.aWM,A.aWY,A.aWD,A.aXI,A.apa,A.ap2,A.aSo,A.aj8])
t(A.aFK,A.aWx)
u(C.Z,[A.aRM,A.a0Y])
t(A.aKT,A.aWM)
u(C.cJ,[A.Vj,A.a7m,A.ad1])
t(A.a9J,C.z)
t(A.jI,A.l5)
t(A.aNL,A.aWY)
t(A.aI_,A.aWD)
t(A.amU,A.aXI)
t(A.aeX,C.ke)
t(A.aPp,A.apa)
t(A.aNW,A.ap2)
t(A.bgl,A.asv)
t(A.b3I,A.b3K)
t(A.dP6,A.b3I)
u(A.na,[A.Rv,A.uQ,A.axd,A.aw9,A.avp,A.avd,A.atv])
u(C.avI,[A.avx,A.HU])
t(A.b0R,A.b0M)
t(A.b1f,A.b1e)
t(A.a2N,A.bdR)
t(A.P3,C.avC)
t(A.csD,C.Zq)
t(A.bTN,A.bTM)
t(A.IH,C.w4)
t(A.afM,A.aI2)
t(A.a62,A.afM)
t(A.auQ,A.aJV)
t(A.aCY,A.aCX)
t(A.Eq,A.alk)
w(A.aWx,A.Qk)
w(A.aWM,A.Qk)
w(A.aWD,A.Qk)
w(A.aWY,A.Qk)
v(A.ap2,C.es)
v(A.apa,C.es)
w(A.aXI,C.h3)
w(A.aI2,A.axW)
w(A.afM,A.qS)
w(A.aJV,A.axW)
w(A.alk,A.qS)})()
C.bE(b.typeUniverse,JSON.parse('{"dXW":{"fa":["dXW"]},"mI":{"fa":["dXW"]},"FA":{"Ed":[],"PM":[]},"J6":{"PM":[]},"a4_":{"Ed":[]},"asy":{"j2":[],"lC":[]},"j2":{"lC":[]},"dZ3":{"bHX":[]},"zZ":{"mn":[]},"pk":{"mn":[]},"BV":{"mn":[]},"Lb":{"mn":[]},"Ag":{"mn":[]},"MI":{"mn":[]},"hU":{"bu":[]},"lY":{"hU":[],"bu":[]},"mm":{"hU":[],"bu":[]},"Uf":{"hU":[],"bu":[]},"Uj":{"hU":[],"bu":[]},"a3Z":{"hU":[],"bu":[]},"zH":{"hU":[],"bu":[]},"GW":{"hU":[],"bu":[]},"p6":{"hU":[],"bu":[]},"Ui":{"lY":[],"hU":[],"bu":[]},"a41":{"lY":[],"hU":[],"bu":[]},"rb":{"bHX":[]},"k_":{"fa":["k_"]},"wq":{"uF":[]},"w1":{"uF":[]},"DK":{"uF":[]},"xx":{"j6":[]},"qh":{"j6":[]},"ue":{"j6":[]},"w5":{"j6":[]},"qd":{"j6":[]},"xq":{"j6":[]},"vo":{"j6":[]},"uG":{"j6":[]},"ab0":{"bu":[]},"aFd":{"Rz":[]},"aFe":{"Rz":[]},"VG":{"xK":[]},"a_I":{"xK":[]},"a_J":{"xK":[]},"VR":{"xK":[]},"V0":{"xK":[]},"a49":{"xK":[]},"a12":{"j2":[],"lC":[]},"j3":{"mW":["1"]},"e4Y":{"bHX":[]},"a0N":{"bu":[]},"a44":{"Y":[],"m":[]},"aFK":{"a6":["a44"]},"aRM":{"Z":[],"m":[]},"agZ":{"Y":[],"m":[]},"aKT":{"a6":["agZ"]},"Vj":{"cJ":[],"cO":[],"m":[]},"jI":{"l5":[]},"a9J":{"z":["c"],"w4":[],"c1":[],"z.T":"c"},"a7m":{"cJ":[],"cO":[],"m":[]},"Pc":{"Y":[],"m":[]},"afI":{"Y":[],"m":[]},"aNL":{"a6":["Pc"]},"aI_":{"a6":["afI"]},"ad1":{"cJ":[],"cO":[],"m":[]},"pl":{"fa":["pl"]},"a1K":{"Y":[],"m":[]},"a1x":{"Y":[],"m":[]},"T0":{"Y":[],"m":[]},"a0Y":{"Z":[],"m":[]},"KN":{"Y":[],"m":[]},"amU":{"a6":["KN"],"h3":[]},"aeX":{"b5":[]},"aPp":{"a6":["a1K"]},"aNW":{"a6":["a1x"]},"aSo":{"a6":["T0"]},"a9Y":{"Y":[],"m":[]},"aj8":{"a6":["a9Y"]},"Rv":{"na":[]},"uQ":{"na":[]},"axd":{"na":[]},"aw9":{"na":[]},"avp":{"na":[]},"avd":{"na":[]},"atv":{"na":[]},"avy":{"bu":[]},"axl":{"bu":[]},"aF1":{"bu":[]},"aCL":{"bu":[]},"aAx":{"bu":[]},"aCK":{"bu":[]},"avz":{"bu":[]},"IH":{"w4":[],"c1":[]},"et9":{"bu":[]},"aBS":{"bu":[]},"Qj":{"bu":[]},"a62":{"qS":["1"]},"Eq":{"qS":["1"]},"ejG":{"cJ":[],"cO":[],"m":[]}}'))
C.aW0(b.typeUniverse,JSON.parse('{"dZ3":1,"lG":1,"a0_":1,"Qk":1,"afM":1,"aCX":1,"aCY":1,"alk":1}'))
var y={N:" names a catalogId, but '@index' is a system function and belongs to no catalog.",u:" names an unknown system function. The '@' namespace is reserved; only '@index' is defined.",Y:"' cannot be called by agent (allowedCallers is rendererOnly).",P:"' cannot be called by renderer (allowedCallers is agentOnly).",W:"' exceeds maximum allowed arguments count (1000)",R:"' in v1.0 dynamic object. Reserved keys must be in ",C:", or escaped with prefix doubling (e.g. '@",V:"A voz do Professor chegou, mas o aparelho ou navegador bloqueou a reprodu\xe7\xe3o. Toque em Ouvir a voz para liberar o som.",X:"An error occurred during function execution.",K:"Entre na sua conta para conversar com o Professor.",o:"Maximum dynamic value nesting depth exceeded (1000).",v:"The relative weight of this component within a Row or Column. This is similar to the CSS 'flex-grow' property. Note: this may ONLY be set when the component is a direct descendant of a Row or Column.",J:"Unrecognized reserved protocol directive '",F:"^[+-]?(?:[0-9]+\\.?[0-9]*|\\.[0-9]+)(?:[eE][+-]?[0-9]+)?$",G:"assets/images/professor/hero-justice.webp",w:"common_types.json#/$defs/AccessibilityAttributes",a:"https://direitoprime.com.br/catalogos/professor-genui-v1.json",l:"https://json-schema.org/draft/2020-12/schema",H:"https://json-schema.org/draft/2020-12/vocab/validation"}
var x=(function rtii(){var w=C.J
return{mr:w("@<c>"),v:w("l3"),p6:w("GX"),bI:w("ejG"),e:w("k_"),aj:w("art"),i:w("mn"),q:w("m_<Q?>"),o:w("ko"),m4:w("zZ"),ho:w("Nd"),a4:w("Hs"),e_:w("i6<l5,lC>"),gx:w("nG"),nB:w("Vj"),hm:w("Vl"),T:w("fK"),mc:w("l5"),bL:w("jI"),fQ:w("pj"),jn:w("mW<jI>"),ht:w("tY"),m:w("a1<c,c>"),jk:w("a1<c,C>"),g8:w("a1<c,U<c,c>>"),J:w("a1<c,Q?>"),M:w("c6<c>"),dB:w("rB"),j6:w("VM"),aV:w("dZ3<Q?>"),fY:w("aua"),aK:w("lz<a42>"),bo:w("lz<a43>"),du:w("lz<Uk>"),iT:w("lz<pj>"),cj:w("lz<c>"),oO:w("lz<U<c,Q?>?>"),at:w("kL"),oP:w("a7m"),r:w("HU"),kL:w("eUd"),lW:w("kM"),gY:w("rM"),h:w("j2"),e7:w("a9<L<Q?>>"),dj:w("a9<U<c,c>>"),_:w("a9<@>"),c4:w("a9<U<c,@>?>"),B:w("a9<~>"),hC:w("a9<~>([dNk?])"),io:w("Ww"),kh:w("WB"),fg:w("K<@>"),w:w("q<l3>"),mu:w("q<k_>"),mz:w("q<lY>"),k:w("q<mn>"),kb:w("q<mp>"),ds:w("q<dNB>"),V:w("q<bt>"),fo:w("q<zZ>"),ko:w("q<Nd>"),fO:w("q<Hs>"),Q:w("q<i6<l5,lC>>"),k1:w("q<i6<jI,j2>>"),I:w("q<fK>"),Z:w("q<E>"),f9:w("q<jI>"),jO:w("q<mW<jI>>"),od:w("q<xr>"),kC:w("q<rB>"),l2:w("q<W9>"),oW:w("q<kL>"),hL:w("q<j2>"),iw:w("q<a9<~>>"),L:w("q<xK>"),kG:w("q<aQ>"),jf:w("q<ov>"),iK:w("q<L<mn>>"),dX:w("q<L<fK>>"),l0:w("q<L<c>>"),fC:w("q<L<p>>"),ic:w("q<U<c,Q>>"),hq:w("q<U<c,c>>"),bV:w("q<U<c,@>>"),d:w("q<U<c,Q?>>"),hd:w("q<U<Q?,Q?>>"),ce:w("q<na>"),eh:w("q<fe>"),ei:w("q<PM>"),j4:w("q<qS<Q?>>"),oc:w("q<+json,operations(U<c,Q?>,L<xK>)>"),m_:w("q<+(c,c)>"),c7:w("q<+(p,pj)>"),iR:w("q<+depth,value(p,Q?)>"),oh:w("q<+(Q?,C)>"),is:w("q<+(p?,pj)>"),eF:w("q<+id,index,refs,total(c,p,L<D5>,p)>"),nY:w("q<+childIndex,expandedSize,height,id(p,p,p,c)>"),mg:w("q<+(mW<l5>?,+(c,p?,c?),c,c)>"),n6:w("q<j6>"),fF:w("q<Ed>"),mG:w("q<eWt>"),s:w("q<c>"),gJ:w("q<tb<jI>>"),mH:w("q<bq>"),j1:w("q<ic>"),p:w("q<m>"),gr:w("q<pU>"),ow:w("q<rb<a42>>"),ec:w("q<rb<a43>>"),il:w("q<rb<Uk>>"),mD:w("q<rb<pj>>"),eE:w("q<rb<c>>"),dz:w("q<rb<U<c,Q?>?>>"),l4:w("q<aI0>"),lL:w("q<e4Y>"),n:w("q<T>"),t:w("q<p>"),o0:w("q<a9<~>?>"),c:w("q<Q?>"),kc:w("q<ic?>"),u:w("q<~()>"),kz:w("qA<l5,aKS>"),gq:w("qA<j2,U<c,Q?>>"),h1:w("ov"),lj:w("L<mn>"),ew:w("L<Hs>"),l_:w("L<U<c,c>>"),j7:w("L<U<Q?,Q?>>"),bF:w("L<c>"),j:w("L<@>"),W:w("L<Q?>"),b7:w("AN"),d7:w("aW<@,@>"),cW:w("aW<c,L<c>>"),fE:w("aW<c,U<c,Q?>>"),eB:w("aW<c,Q?>"),kF:w("aW<@,Q?>"),au:w("U<c,tY>"),lK:w("U<c,Q>"),pk:w("U<c,uF>"),R:w("U<c,c>"),P:w("U<c,@>"),dV:w("U<c,p>"),f:w("U<@,@>"),co:w("U<c,+allowedChildren,allowedParents(L<c>?,L<c>?)>"),G:w("U<c,Q?>"),gd:w("U<c,+catalog,metadata,position,properties,type(c?,U<c,Q?>?,p,U<c,@>,c)?>"),F:w("U<Q?,Q?>"),ca:w("eL<c,c>"),hV:w("aa<k_,c>"),gQ:w("aa<c,c>"),bl:w("aa<mW<jI>,+(p,C)>"),l:w("d4"),D:w("P6"),iV:w("bF"),K:w("Q"),j9:w("na"),a:w("qS<@>"),kr:w("qS<Q?>"),lQ:w("+closure,raw(a9<~>([dNk?]),Q?)"),hN:w("+(c,U<c,Q?>)"),ot:w("+(c,c)"),d6:w("+(c,kT)"),oo:w("+logado,premium(C,C?)"),i2:w("+pending,value(C,Q?)"),eq:w("+(p,pj)"),dx:w("+allowedChildren,allowedParents(L<c>?,L<c>?)"),gA:w("+(c,k_,C)"),U:w("+(mW<l5>?,+(c,p?,c?),c,c)"),lH:w("uF"),iW:w("j6"),j5:w("aBt"),dR:w("Ed"),av:w("ei<k_>"),hF:w("ei<c>"),mO:w("t1"),ev:w("Q3"),lP:w("aCn"),C:w("ck<c>"),N:w("c"),it:w("bHX"),lY:w("ad1"),ff:w("uQ"),in:w("yX"),eR:w("b_<v>"),bA:w("b_<T>"),Y:w("lK<U<c,Q?>>"),fk:w("lK<Q?>"),bj:w("mb<c,Q?>"),cq:w("mb<@,Q?>"),jJ:w("ti"),j2:w("a_K"),O:w("z<c>"),iO:w("f5<em>"),op:w("Rz"),he:w("BZ<qS<Q?>>"),cG:w("BZ<Eq<Q?>>"),cF:w("R<c>"),mB:w("e_<Or>"),jB:w("e_<uQ>"),bm:w("e_<FA>"),dI:w("a01"),og:w("eV<c?>"),kH:w("e4Y"),ny:w("aT<Q?>"),bX:w("wJ<Q>"),gF:w("v2<Q>"),b0:w("v2<tb<l5>>"),eu:w("eY1"),aU:w("fl"),gN:w("jb<D5>"),E:w("jb<c>"),nR:w("o5<qS<Q?>>"),oZ:w("o5<Eq<Q?>>"),y:w("C"),z:w("@"),S:w("p"),mi:w("Vj?"),a7:w("mW<jI>?"),mw:w("tY?"),dN:w("Or?"),g:w("L<@>?"),A:w("L<Q?>?"),dZ:w("U<c,@>?"),eO:w("U<@,@>?"),b:w("U<c,Q?>?"),X:w("Q?"),jZ:w("Q?(U<c,@>,l7)"),c1:w("+catalog,metadata,position,properties,type(c?,U<c,Q?>?,p,U<c,@>,c)?"),l7:w("et9?"),x:w("c?"),H:w("~"),lD:w("~()")}})();(function constants(){var w=a.makeConstList
B.td=new A.k_("v0.9",0,9,0,0,"v0_9")
B.bT=new A.k_("1.0",1,0,0,2,"v1_0")
B.te=new A.xa(0,"string")
B.B2=new A.xa(2,"boolean")
B.pR=new A.xa(5,"validationResult")
B.Vq=new A.xa(6,"any")
B.o2=new A.xa(7,"void_")
B.VC=new A.arJ("agentOnly",1,"agentOnly")
B.VD=new A.arJ("rendererOnly",0,"rendererOnly")
B.aBQ=new C.fh(0.15,C.J("fh<T>"))
B.lM=new A.CS(0,"dynamic")
B.VX=new A.CS(1,"action")
B.aGr=new A.CS(2,"structural")
B.to=new A.CS(3,"checkable")
B.wP=new A.CS(4,"static")
B.Bb=new A.CS(5,"object")
B.aGs=new A.CS(6,"array")
B.aGx=new A.Hi("BLOCKLIST",2,"blocklist")
B.aGy=new A.Hi("IMAGE_SAFETY",4,"imageSafety")
B.aGz=new A.Hi("OTHER",5,"other")
B.aGA=new A.Hi("SAFETY",1,"safety")
B.W_=new A.Hi("UNKNOWN",0,"unknown")
B.aGB=new A.Hi("PROHIBITED_CONTENT",3,"prohibitedContent")
B.aIm=new C.aD(0,1/0,0,128)
B.aIt=new C.aD(16,1/0,0,1/0)
B.aIE=new C.aD(150,320,0,1/0)
B.aII=new C.aD(0,270,0,1/0)
B.aIQ=new C.aD(0,1/0,0,144)
B.aHO=new C.br(L.mQ,D.z,D.z,D.z)
B.aJ9=new C.u(T.qc,null,B.aHO,A2.hQ,null,null,D.k)
B.aHV=new C.br(D.z,L.mQ,D.z,D.z)
B.aKi=new C.u(Ac.Z5,null,B.aHV,null,null,null,D.k)
B.fpf=new A.Uq(0,"caret")
B.aME=new A.qd()
B.fpg=new A.Uq(1,"dollar")
B.aMF=new A.qd()
B.fpi=new A.Uq(3,"nonWordBoundary")
B.aMH=new A.qd()
B.fph=new A.Uq(2,"wordBoundary")
B.aMG=new A.qd()
B.aMK=new A.b0R()
B.aMM=new A.b1f()
B.d9v={text:0,label:1}
B.dMe=new C.c6(B.d9v,2,x.M)
B.WN=new A.b9Q()
B.aN2=new A.xx()
B.fq7=new C.c6(E.am0,1,x.M)
B.fpm=new A.bcW()
B.JX=new C.a8r()
B.aNS=new A.aCY()
B.X3=new A.wq()
B.aOa=new A.bTN()
B.aOi=new A.c2o()
B.x1=new A.csD()
B.aPd=new C.Hp(null,D.x,null,null,null,A0.bt,null)
B.aRr=new C.hg(0,L.mQ)
B.aRP=new A.atw("PYTHON",1,"python")
B.XF=new A.atw("LANGUAGE_UNSPECIFIED",0,"unspecified")
B.aRW=new A.fK(55296,57343)
B.om=new C.E(1,0.44313725490196076,0.44313725490196076,0.47843137254901963,D.p)
B.aY5=new C.fY(A5.xq,!0,null,null)
B.aXq=new C.E(1,0.03137254901960784,0.03137254901960784,0.03137254901960784,D.p)
B.aY9=new C.fY(B.aXq,!0,null,null)
B.b_h=new A.Hz("AUDIO",4,"audio")
B.b_i=new A.Hz("DOCUMENT",5,"document")
B.b_j=new A.Hz("IMAGE",2,"image")
B.ZN=new A.Hz("MODALITY_UNSPECIFIED",0,"unspecified")
B.b_k=new A.Hz("TEXT",1,"text")
B.b_l=new A.Hz("VIDEO",3,"video")
B.ciI=w([T.qc,G.fU,D.B],x.Z)
B.bYU=new C.aZ(D.aT,D.b7,D.R,B.ciI,null,null)
B.aJO=new C.u(null,null,null,null,null,B.bYU,D.k)
B.b0l=new C.co(B.aJO,D.aI,null,null)
B.c7n=w([A_.BZ,D.xF,D.q2],x.Z)
B.bZb=new C.aZ(D.aT,D.b7,D.R,B.c7n,null,null)
B.aKd=new C.u(null,null,null,null,null,B.bZb,D.k)
B.b0E=new C.co(B.aKd,D.aI,null,null)
B.a_4=new C.hL(1,null,null,null,D.jX,null)
B.b1C=new C.hL(25,null,null,null,G.fU,null)
B.XU=new C.E(0.8,0.15294117647058825,0.15294117647058825,0.16470588235294117,D.p)
B.a_5=new C.hL(21,null,null,null,B.XU,null)
B.a_6=new C.hL(25,null,null,null,B.XU,null)
B.b2K=new C.b4(8e5)
B.b49=new C.O(14,4,14,4)
B.b4a=new C.O(14,6,6,6)
B.b4A=new C.O(16,14,16,24)
B.emQ=new C.F("Cards do Professor",null,As.dF,null,null,null,null,null,null,null,null)
B.b7M=new C.aO(1,D.Q,B.emQ,null)
B.avI=new C.o(!0,D.c7,null,null,null,null,12,D.a_,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.emv=new C.F("1. ESCOLHA A LEI",null,B.avI,null,null,null,null,null,null,null,null)
B.b7N=new C.aO(1,D.Q,B.emv,null)
B.ede=new C.F("Me Explique de Leis",null,A8.Ik,null,null,null,D.w,null,1,null,null)
B.ejz=new C.F("Selecione a lei e o artigo para ouvir o professor explicar",null,Ah.nQ,null,null,null,D.w,null,2,null,null)
B.cxK=w([B.ede,B.ejz],x.p)
B.aZ1=new C.eb(D.A,D.d,D.e,D.n,null,D.i,null,0,B.cxK,null)
B.b8h=new C.aO(1,D.Q,B.aZ1,null)
B.elW=new C.F("Professor",null,A8.Ik,null,null,null,null,null,null,null,null)
B.b8I=new C.aO(1,D.Q,B.elW,null)
B.b9H=new A.lA("BLOCKLIST",6,"blocklist")
B.b9I=new A.lA("TOO_MANY_TOOL_CALLS",16,"tooManyToolCalls")
B.b9J=new A.lA("IMAGE_OTHER",11,"imageOther")
B.b9K=new A.lA("IMAGE_SAFETY",9,"imageSafety")
B.b9L=new A.lA("UNEXPECTED_TOOL_CALL",15,"unexpectedToolCall")
B.b9M=new A.lA("LANGUAGE",14,"language")
B.b9N=new A.lA("MAX_TOKENS",2,"maxTokens")
B.b9O=new A.lA("NO_IMAGE",12,"noImage")
B.b9P=new A.lA("OTHER",19,"other")
B.a1C=new A.lA("RECITATION",4,"recitation")
B.a1D=new A.lA("SAFETY",3,"safety")
B.b9Q=new A.lA("SPII",8,"spii")
B.b9R=new A.lA("STOP",1,"stop")
B.b9S=new A.lA("MALFORMED_FUNCTION_CALL",5,"malformedFunctionCall")
B.Nm=new A.lA("UNKNOWN",0,"unknown")
B.b9T=new A.lA("IMAGE_PROHIBITED_CONTENT",10,"imageProhibitedContent")
B.b9U=new A.lA("MALFORMED_RESPONSE",18,"malformedResponse")
B.b9V=new A.lA("IMAGE_RECITATION",13,"imageRecitation")
B.b9W=new A.lA("MISSING_THOUGHT_SIGNATURE",17,"missingThoughtSignature")
B.b9X=new A.lA("PROHIBITED_CONTENT",7,"prohibitedContent")
B.dUN=new C.o(!0,D.f,null,"PlusJakartaSans",null,null,16,D.E,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ee4=new C.F("Professor",null,B.dUN,null,null,null,D.w,null,1,null,null)
B.bam=new C.bP(1,D.ao,B.ee4,null)
B.a1J=new C.kM("Too many percent/permill",null,null)
B.bmJ=new A.xH("HARM_CATEGORY_IMAGE_HARASSMENT",7,"imageHarassment")
B.a1T=new A.xH("UNKNOWN",0,"unknown")
B.bmK=new A.xH("HARM_CATEGORY_HATE_SPEECH",2,"hateSpeech")
B.bmL=new A.xH("HARM_CATEGORY_IMAGE_HATE",5,"imageHate")
B.bmM=new A.xH("HARM_CATEGORY_HARASSMENT",1,"harassment")
B.bmN=new A.xH("HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT",6,"imageDangerousContent")
B.bmO=new A.xH("HARM_CATEGORY_DANGEROUS_CONTENT",4,"dangerousContent")
B.bmP=new A.xH("HARM_CATEGORY_SEXUALLY_EXPLICIT",3,"sexuallyExplicit")
B.bmQ=new A.xH("HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT",8,"imageSexuallyExplicit")
B.bmR=new A.Os("HIGH",4,"high")
B.bmS=new A.Os("LOW",2,"low")
B.bmT=new A.Os("MEDIUM",3,"medium")
B.bmU=new A.Os("NEGLIGIBLE",1,"negligible")
B.a1U=new A.Os("UNKNOWN",0,"unknown")
B.bnk=new C.ag(58005,"MaterialIcons",!1)
B.bop=new C.ag(61569,"MaterialIcons",!1)
B.boM=new C.ag(61898,"MaterialIcons",!1)
B.DY=new C.ag(62107,"MaterialIcons",!1)
B.brb=new C.a4(AC.dn,12,D.f,null,null,null)
B.bro=new C.a4(D.kk,12,D.o,null,null,null)
B.brx=new C.a4(W.DE,14,D.f,null,null,null)
B.bsx=new C.a4(D.cL,null,D.c7,null,null,null)
B.bsB=new C.a4(D.aO,16,D.o,null,null,null)
B.bt_=new C.a4(D.c0,12,null,null,null,null)
B.bt7=new C.a4(AJ.NM,18,null,null,null,null)
B.bt9=new C.a4(D.fE,12,D.o,null,null,null)
B.btA=new C.a4(D.c0,16,D.o,null,null,null)
B.btF=new C.a4(AR.hh,24,D.o,null,null,null)
B.btG=new C.a4(D.dN,null,D.o,null,null,null)
B.buM=new C.a4(B.DY,32,D.bs,null,null,null)
B.bwi=new C.a4(D.cw,null,D.o,null,null,null)
B.bwr=new C.a4(B.DY,24,D.o,null,null,null)
B.bx2=new C.a4(D.cL,18,B.om,null,null,null)
B.bxm=new C.a4(D.bY,20,null,null,null,null)
B.bxw=new C.a4(D.fG,null,null,null,null,null)
B.bxS=new C.a4(AP.qV,20,null,null,null,null)
B.by6=new C.a4(D.aO,14,D.o,null,null,null)
B.dV7=new C.o(!0,B.om,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bzf=new C.fM(null,null,null,null,null,null,null,null,null,null,null,"Digite uma d\xfavida para o professor\u2026",null,B.dV7,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,D.j5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,D.lK,null,null,D.lK,D.lK,!0,null,null,null,null,null)
B.bzq=new C.fM(null,null,null,"Tema dos cards",Am.iP,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,D.x,null,null,null,null,null,null,null,Ax.vE,!0,null,null,null,null,null)
B.a4y=new A.ov("array",1,"list")
B.a4z=new A.ov("boolean",5,"boolean")
B.Em=new A.ov("integer",4,"int")
B.a4A=new A.ov("null",6,"nil")
B.Oy=new A.ov("number",3,"num")
B.a4B=new A.ov("object",0,"object")
B.a4C=new A.ov("string",2,"string")
B.fgg=new B2.RA(null,null,null)
B.bYn=new C.a8S(1/0,24,B.fgg,null)
B.a4O=new A.w1(!1)
B.c_n=w(["de gen.","de febr.","de mar\xe7","d\u2019abr.","de maig","de juny","de jul.","d\u2019ag.","de set.","d\u2019oct.","de nov.","de des."],x.s)
B.a4U=w(["\u0458\u0430\u043d.","\u0444\u0435\u0432.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u0458","\u0458\u0443\u043d.","\u0458\u0443\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043f.","\u043e\u043a\u0442.","\u043d\u043e\u0435.","\u0434\u0435\u043a."],x.s)
B.c_t=w(["{0} {1}","{0} {1}","{0} {1}","{0} {1}"],x.s)
B.a4V=w(["\u0416","\u0414","\u0421","\u0421","\u0411","\u0416","\u0421"],x.s)
B.c_x=w(["\u0434\u043e \u043d. \u044d.","\u043d. \u044d."],x.s)
B.c_F=w(["\u0d9a\u0dca\u200d\u0dbb\u0dd2\u0dc3\u0dca\u0dad\u0dd4 \u0db4\u0dd6\u0dbb\u0dca\u0dc0","\u0d9a\u0dca\u200d\u0dbb\u0dd2\u0dc3\u0dca\u0dad\u0dd4 \u0dc0\u0dbb\u0dca\u0dc2"],x.s)
B.c_Q=w(["\u13e7\u13d3\u13b7\u13b8 \u13a4\u13b7\u13af\u13cd\u13d7 \u13a6\u13b6\u13c1\u13db","\u13a0\u13c3 \u13d9\u13bb\u13c2"],x.s)
B.a4Z=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","y/M/d"],x.s)
B.c00=w([10,16,12,8],x.n)
B.a5_=w(["\u06cc","\u062f","\u0633","\u0686","\u067e","\u062c","\u0634"],x.s)
B.Er=w(["\u064a\u0648\u0646\u06cd","\u062f\u0648\u0646\u06cd","\u062f\u0631\u06d0\u0646\u06cd","\u0685\u0644\u0631\u0646\u06cd","\u067e\u064a\u0646\u0681\u0646\u06cd","\u062c\u0645\u0639\u0647","\u0627\u0648\u0646\u06cd"],x.s)
B.c04=w(["nt\u0254\u0301ng\u0254\u0301","mp\xf3kwa"],x.s)
B.c06=w(["\u5348\u524d","\u5348\u5f8c"],x.s)
B.a52=w(["N","P","U","S","\u010c","P","S"],x.s)
B.c0b=w(["additionalProperties","unevaluatedProperties","items","unevaluatedItems","contains","propertyNames","not","if","then","else"],x.s)
B.c0f=w(["d, MMMM y, EEEE","d MMMM, y","d MMM, y","dd-MM-yy"],x.s)
B.c0g=w(["y('e')'ko' MMMM'ren' d('a'), EEEE","y('e')'ko' MMMM'ren' d('a')","y('e')'ko' MMM d('a')","yy/M/d"],x.s)
B.c0j=w(["\u0c15\u0c4d\u0c30\u0c40\u0c2a\u0c42","\u0c15\u0c4d\u0c30\u0c40\u0c36"],x.s)
B.a53=w(["\u0906\u0907\u0924","\u0938\u094b\u092e","\u092e\u0919\u094d\u0917\u0932","\u092c\u0941\u0927","\u092c\u093f\u0939\u093f","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.a54=w(["\u099c","\u09ab","\u09ae","\u098f","\u09ae","\u099c","\u099c","\u0986","\u099b","\u0985","\u09a8","\u09a1"],x.s)
B.a55=w(["\u0ea1.\u0e81.","\u0e81.\u0e9e.","\u0ea1.\u0e99.","\u0ea1.\u0eaa.","\u0e9e.\u0e9e.","\u0ea1\u0eb4.\u0e96.","\u0e81.\u0ea5.","\u0eaa.\u0eab.","\u0e81.\u0e8d.","\u0e95.\u0ea5.","\u0e9e.\u0e88.","\u0e97.\u0ea7."],x.s)
B.a56=w(["p\xfchap\xe4ev","esmasp\xe4ev","teisip\xe4ev","kolmap\xe4ev","neljap\xe4ev","reede","laup\xe4ev"],x.s)
B.c0n=w(["\u0b95\u0bbf\u0bb1\u0bbf\u0bb8\u0bcd\u0ba4\u0bc1\u0bb5\u0bc1\u0b95\u0bcd\u0b95\u0bc1 \u0bae\u0bc1\u0ba9\u0bcd","\u0b85\u0ba9\u0bcd\u0ba9\u0bcb \u0b9f\u0bcb\u0bae\u0bbf\u0ba9\u0bbf"],x.s)
B.v1=w(["\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u0623\u0648\u0644","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u062b\u0627\u0646\u064a","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u062b\u0627\u0644\u062b","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u0631\u0627\u0628\u0639"],x.s)
B.c0s=w(["\u049a\u0430\u04a3\u0442\u0430\u0440","\u0410\u049b\u043f\u0430\u043d","\u041d\u0430\u0443\u0440\u044b\u0437","\u0421\u04d9\u0443\u0456\u0440","\u041c\u0430\u043c\u044b\u0440","\u041c\u0430\u0443\u0441\u044b\u043c","\u0428\u0456\u043b\u0434\u0435","\u0422\u0430\u043c\u044b\u0437","\u049a\u044b\u0440\u043a\u04af\u0439\u0435\u043a","\u049a\u0430\u0437\u0430\u043d","\u049a\u0430\u0440\u0430\u0448\u0430","\u0416\u0435\u043b\u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.OE=w(["EEEE d. MMMM y","d. MMMM y","d. MMM y","dd.MM.y"],x.s)
B.c0x=w(["\u12d3\u1218\u1270 \u12d3\u1208\u121d","\u12d3\u1218\u1270 \u121d\u1215\u1228\u1275"],x.s)
B.a5a=w(["ne","po","\xfat","st","\u010dt","p\xe1","so"],x.s)
B.c0B=w(["\u0458\u0430\u043d. \u2013 \u043c\u0430\u0440.","\u0430\u043f\u0440. \u2013 \u0458\u0443\u043d.","\u0458\u0443\u043b. \u2013 \u0441\u0435\u043f.","\u043e\u043a\u0442. \u2013 \u0434\u0435\u043a."],x.s)
B.a5b=w(["janu\xe1r","febru\xe1r","m\xe1rcius","\xe1prilis","m\xe1jus","j\xfanius","j\xfalius","augusztus","szeptember","okt\xf3ber","november","december"],x.s)
B.a5d=w(["\u13c6","\u13c9","\u13d4","\u13e6","\u13c5","\u13e7","\u13a4"],x.s)
B.a5f=w(["\u049b\u0430\u04a3.","\u0430\u049b\u043f.","\u043d\u0430\u0443.","\u0441\u04d9\u0443.","\u043c\u0430\u043c.","\u043c\u0430\u0443.","\u0448\u0456\u043b.","\u0442\u0430\u043c.","\u049b\u044b\u0440.","\u049b\u0430\u0437.","\u049b\u0430\u0440.","\u0436\u0435\u043b."],x.s)
B.OG=w(["So.","Mo.","Di.","Mi.","Do.","Fr.","Sa."],x.s)
B.c0P=w(["\u0924\u093f\u0967","\u0924\u093f\u0968","\u0924\u093f\u0969","\u0924\u093f\u096a"],x.s)
B.a5h=w(["V","H","K","Sz","Cs","P","Sz"],x.s)
B.c0T=w(["y 'm'. MMMM d 'd'., EEEE","y 'm'. MMMM d 'd'.","y-MM-dd","y-MM-dd"],x.s)
B.c0V=w(["Milattan \xd6nce","Milattan Sonra"],x.s)
B.c0Y=w(["\u0399\u03b1\u03bd","\u03a6\u03b5\u03b2","\u039c\u03b1\u03c1","\u0391\u03c0\u03c1","\u039c\u03b1\u0390","\u0399\u03bf\u03c5\u03bd","\u0399\u03bf\u03c5\u03bb","\u0391\u03c5\u03b3","\u03a3\u03b5\u03c0","\u039f\u03ba\u03c4","\u039d\u03bf\u03b5","\u0394\u03b5\u03ba"],x.s)
B.a5k=w(["T","H","M","H","T","K","H","E","S","L","M","J"],x.s)
B.Es=w(["ned","pon","uto","sri","\u010det","pet","sub"],x.s)
B.a5n=w(["\u12a5\u1211\u12f5","\u1230\u129e","\u121b\u12ad\u1230\u129e","\u1228\u1261\u12d5","\u1210\u1219\u1235","\u12d3\u122d\u1265","\u1245\u12f3\u121c"],x.s)
B.a5o=w(["1\u5b63\u5ea6","2\u5b63\u5ea6","3\u5b63\u5ea6","4\u5b63\u5ea6"],x.s)
B.Et=w(["Jumapili","Jumatatu","Jumanne","Jumatano","Alhamisi","Ijumaa","Jumamosi"],x.s)
B.a5s=w(["d","h","m","m","e","p","sh"],x.s)
B.a5v=w(["\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 1","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 2","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 3","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 4"],x.s)
B.c1n=w(["y\u202f'\u0436'. d MMMM, EEEE","y\u202f'\u0436'. d MMMM","y\u202f'\u0436'. dd MMM","dd.MM.yy"],x.s)
B.a5x=w(["Jan","Feb","Mas","Eph","Mey","Jun","Jul","Aga","Sep","Okt","Nov","Dis"],x.s)
B.a5y=w(["\u12a5","\u1230","\u121b","\u1228","\u1210","\u12d3","\u1245"],x.s)
B.a5z=w(["\u0906\u0907\u0924\u092c\u093e\u0930","\u0938\u094b\u092e\u092c\u093e\u0930","\u092e\u0919\u094d\u0917\u0932\u092c\u093e\u0930","\u092c\u0941\u0927\u092c\u093e\u0930","\u092c\u093f\u0939\u093f\u092c\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u092c\u093e\u0930","\u0936\u0928\u093f\u092c\u093e\u0930"],x.s)
B.c1v=w([3,4],x.t)
B.c1x=w(["\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09aa\u09c2\u09b0\u09cd\u09ac","\u0996\u09c3\u09b7\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.c1y=w(["\u0b95\u0bbe.1","\u0b95\u0bbe.2","\u0b95\u0bbe.3","\u0b95\u0bbe.4"],x.s)
B.c1z=w(["Prin trimestri","Secont trimestri","Tier\xe7 trimestri","Cuart trimestri"],x.s)
B.Eu=w(["\u062c\u0646\u0648\u0631\u06cc","\u0641\u0631\u0648\u0631\u06cc","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u0626\u06cc","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u0626\u06cc","\u0627\u06af\u0633\u062a","\u0633\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a5B=w(["su","ma","ti","ke","to","pe","la"],x.s)
B.a5C=w(["\u039a\u03c5\u03c1\u03b9\u03b1\u03ba\u03ae","\u0394\u03b5\u03c5\u03c4\u03ad\u03c1\u03b1","\u03a4\u03c1\u03af\u03c4\u03b7","\u03a4\u03b5\u03c4\u03ac\u03c1\u03c4\u03b7","\u03a0\u03ad\u03bc\u03c0\u03c4\u03b7","\u03a0\u03b1\u03c1\u03b1\u03c3\u03ba\u03b5\u03c5\u03ae","\u03a3\u03ac\u03b2\u03b2\u03b1\u03c4\u03bf"],x.s)
B.c1E=w(["\u043f\u0440\u0432\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0432\u0442\u043e\u0440\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0442\u0440\u0435\u0442\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0447\u0435\u0442\u0432\u0440\u0442\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435"],x.s)
B.a5D=w(["\u10d9","\u10dd","\u10e1","\u10dd","\u10ee","\u10de","\u10e8"],x.s)
B.c1J=w(["\u0431.\u0437.\u0434.","\u0431.\u0437."],x.s)
B.a5E=w(["tammi","helmi","maalis","huhti","touko","kes\xe4","hein\xe4","elo","syys","loka","marras","joulu"],x.s)
B.c1N=w(["I. negyed\xe9v","II. negyed\xe9v","III. negyed\xe9v","IV. negyed\xe9v"],x.s)
B.c2c=w(["1\xfa r\xe1ithe","2\xfa r\xe1ithe","3\xfa r\xe1ithe","4\xfa r\xe1ithe"],x.s)
B.c2d=w(["a h.mm.ss zzzz","a h.mm.ss z","a h.mm.ss","a h.mm"],x.s)
B.a5J=w(["xaneiro","febreiro","marzo","abril","maio","xu\xf1o","xullo","agosto","setembro","outubro","novembro","decembro"],x.s)
B.c2j=w(["y MMMM d, EEEE","y MMMM d","y MMM d","yy/M/d"],x.s)
B.c2n=w(["HH 'h' mm 'min' ss 's' zzzz","HH 'h' mm 'min' ss 's' z","HH 'h' mm 'min' ss 's'","HH 'h' mm"],x.s)
B.a5L=w(["janv\u0101ris","febru\u0101ris","marts","apr\u012blis","maijs","j\u016bnijs","j\u016blijs","augusts","septembris","oktobris","novembris","decembris"],x.s)
B.c2p=w([4,4],x.t)
B.yC=w([4,5],x.t)
B.v2=w(["f.Kr.","e.Kr."],x.s)
B.a5P=w(["Januwari","Februwari","Mashi","Ephreli","Meyi","Juni","Julayi","Agasti","Septhemba","Okthoba","Novemba","Disemba"],x.s)
B.ce=w(["{1}, {0}","{1}, {0}","{1}, {0}","{1}, {0}"],x.s)
B.a5Q=w(["Dydd Sul","Dydd Llun","Dydd Mawrth","Dydd Mercher","Dydd Iau","Dydd Gwener","Dydd Sadwrn"],x.s)
B.a5R=w(["\u0ea1\u0eb1\u0e87\u0e81\u0ead\u0e99","\u0e81\u0eb8\u0ea1\u0e9e\u0eb2","\u0ea1\u0eb5\u0e99\u0eb2","\u0ec0\u0ea1\u0eaa\u0eb2","\u0e9e\u0eb6\u0e94\u0eaa\u0eb0\u0e9e\u0eb2","\u0ea1\u0eb4\u0e96\u0eb8\u0e99\u0eb2","\u0e81\u0ecd\u0ea5\u0eb0\u0e81\u0ebb\u0e94","\u0eaa\u0eb4\u0e87\u0eab\u0eb2","\u0e81\u0eb1\u0e99\u0e8d\u0eb2","\u0e95\u0eb8\u0ea5\u0eb2","\u0e9e\u0eb0\u0e88\u0eb4\u0e81","\u0e97\u0eb1\u0e99\u0ea7\u0eb2"],x.s)
B.c2v=w(["prije Krista","poslije Krista"],x.s)
B.a5S=w(["Paz","Pzt","Sal","\xc7ar","Per","Cum","Cmt"],x.s)
B.a5U=w(["\u091c\u0928\u0935\u0930\u0940","\u092b\u093c\u0930\u0935\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u0948\u0932","\u092e\u0908","\u091c\u0942\u0928","\u091c\u0941\u0932\u093e\u0908","\u0905\u0917\u0938\u094d\u0924","\u0938\u093f\u0924\u0902\u092c\u0930","\u0905\u0915\u094d\u091f\u0942\u092c\u0930","\u0928\u0935\u0902\u092c\u0930","\u0926\u093f\u0938\u0902\u092c\u0930"],x.s)
B.a5V=w([1,10,100,1000,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13,1e14,1e15,1e16,1e17,1e18,1e19,1e20,1e21,1e22],x.n)
B.c2D=w(["zzzz HH:mm:ss","z HH:mm:ss","H:mm:ss","H:mm"],x.s)
B.OI=w(["jan","feb","mar","apr","mai","jun","jul","aug","sep","okt","nov","des"],x.s)
B.a5W=w(["\u0ea7\u0eb1\u0e99\u0ead\u0eb2\u0e97\u0eb4\u0e94","\u0ea7\u0eb1\u0e99\u0e88\u0eb1\u0e99","\u0ea7\u0eb1\u0e99\u0ead\u0eb1\u0e87\u0e84\u0eb2\u0e99","\u0ea7\u0eb1\u0e99\u0e9e\u0eb8\u0e94","\u0ea7\u0eb1\u0e99\u0e9e\u0eb0\u0eab\u0eb1\u0e94","\u0ea7\u0eb1\u0e99\u0eaa\u0eb8\u0e81","\u0ea7\u0eb1\u0e99\u0ec0\u0eaa\u0ebb\u0eb2"],x.s)
B.c2O=w(["I. n.\xe9v","II. n.\xe9v","III. n.\xe9v","IV. n.\xe9v"],x.s)
B.a5X=w(["S","P","A","T","K","P","\u0160"],x.s)
B.a5Y=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u06d0\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a5Z=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d 'de' MMM 'de' y","dd/MM/y"],x.s)
B.c2T=w(["Ion","Chwef","Maw","Ebr","Mai","Meh","Gorff","Awst","Medi","Hyd","Tach","Rhag"],x.s)
B.c2X=w(["Qabel Kristu","Wara Kristu"],x.s)
B.c32=w(["EEEE d MMMM y","d MMMM y","y MMM d","y-MM-dd"],x.s)
B.aQ=w([5,6],x.t)
B.c3a=w(["\u0441\u0456\u0447\u0435\u043d\u044c","\u043b\u044e\u0442\u0438\u0439","\u0431\u0435\u0440\u0435\u0437\u0435\u043d\u044c","\u043a\u0432\u0456\u0442\u0435\u043d\u044c","\u0442\u0440\u0430\u0432\u0435\u043d\u044c","\u0447\u0435\u0440\u0432\u0435\u043d\u044c","\u043b\u0438\u043f\u0435\u043d\u044c","\u0441\u0435\u0440\u043f\u0435\u043d\u044c","\u0432\u0435\u0440\u0435\u0441\u0435\u043d\u044c","\u0436\u043e\u0432\u0442\u0435\u043d\u044c","\u043b\u0438\u0441\u0442\u043e\u043f\u0430\u0434","\u0433\u0440\u0443\u0434\u0435\u043d\u044c"],x.s)
B.c3c=w(["1. \xe7eyrek","2. \xe7eyrek","3. \xe7eyrek","4. \xe7eyrek"],x.s)
B.a64=w(["januar","februar","marts","april","maj","juni","juli","august","september","oktober","november","december"],x.s)
B.a65=w(["\u043d","\u043f","\u0430","\u0441","\u0447","\u043f","\u0441"],x.s)
B.c3h=w(["\u0908\u0938\u093e-\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u094d\u0935\u0940"],x.s)
B.a66=w(["Jan.","Feb.","Mrt.","Apr.","Mei","Jun.","Jul.","Aug.","Sep.","Okt.","Nov.","Des."],x.s)
B.c3m=w(["\uc81c 1/4\ubd84\uae30","\uc81c 2/4\ubd84\uae30","\uc81c 3/4\ubd84\uae30","\uc81c 4/4\ubd84\uae30"],x.s)
B.a68=w(["Su.","M\xe4.","Zi.","Mi.","Du.","Fr.","Sa."],x.s)
B.c3r=w(["\u091c\u0928","\u092b\u0947\u0947\u092c","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932","\u0905\u0917","\u0938\u0947\u092a","\u0905\u0915\u094d\u091f\u094b","\u0928\u094b\u092d\u0947","\u0921\u093f\u0938\u0947"],x.s)
B.c3u=w(["H:mm:ss, zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.c3E=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","d. M. y"],x.s)
B.c3G=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b8\u09cd\u099f","\u09b8\u09c7\u09aa\u09cd\u099f","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","\u09a1\u09bf\u09b8\u09c7"],x.s)
B.a6a=w(["ned","pon","uto","sre","\u010det","pet","sub"],x.s)
B.c3K=w(["\u062c","\u0641","3","4","5","6","7","8","9","10","11","12"],x.s)
B.Ew=w(["dom","lun","mar","mer","gio","ven","sab"],x.s)
B.ayY=new A.hc(0,"custom")
B.ayZ=new A.hc(1,"typeMismatch")
B.az4=new A.hc(2,"constMismatch")
B.azc=new A.hc(3,"enumValueNotAllowed")
B.azj=new A.hc(4,"formatInvalid")
B.US=new A.hc(5,"refResolutionError")
B.UT=new A.hc(6,"allOfNotMet")
B.IG=new A.hc(7,"anyOfNotMet")
B.IH=new A.hc(8,"oneOfNotMet")
B.azk=new A.hc(9,"notConditionViolated")
B.f5C=new A.hc(10,"ifThenElseInvalid")
B.IF=new A.hc(11,"requiredPropertyMissing")
B.az_=new A.hc(12,"dependentRequiredMissing")
B.az0=new A.hc(13,"additionalPropertyNotAllowed")
B.az1=new A.hc(14,"minPropertiesNotMet")
B.az2=new A.hc(15,"maxPropertiesExceeded")
B.f5D=new A.hc(16,"propertyNamesInvalid")
B.f5E=new A.hc(17,"patternPropertyValueInvalid")
B.f5F=new A.hc(18,"unevaluatedPropertyNotAllowed")
B.az3=new A.hc(19,"minItemsNotMet")
B.az5=new A.hc(20,"maxItemsExceeded")
B.az6=new A.hc(21,"uniqueItemsViolated")
B.az7=new A.hc(22,"containsInvalid")
B.az8=new A.hc(23,"minContainsNotMet")
B.az9=new A.hc(24,"maxContainsExceeded")
B.f5G=new A.hc(25,"itemInvalid")
B.f5H=new A.hc(26,"prefixItemInvalid")
B.f5I=new A.hc(27,"unevaluatedItemNotAllowed")
B.aza=new A.hc(28,"minLengthNotMet")
B.azb=new A.hc(29,"maxLengthExceeded")
B.azd=new A.hc(30,"patternMismatch")
B.aze=new A.hc(31,"minimumNotMet")
B.azf=new A.hc(32,"maximumExceeded")
B.azg=new A.hc(33,"exclusiveMinimumNotMet")
B.azh=new A.hc(34,"exclusiveMaximumExceeded")
B.azi=new A.hc(35,"multipleOfInvalid")
B.c3Q=w([B.ayY,B.ayZ,B.az4,B.azc,B.azj,B.US,B.UT,B.IG,B.IH,B.azk,B.f5C,B.IF,B.az_,B.az0,B.az1,B.az2,B.f5D,B.f5E,B.f5F,B.az3,B.az5,B.az6,B.az7,B.az8,B.az9,B.f5G,B.f5H,B.f5I,B.aza,B.azb,B.azd,B.aze,B.azf,B.azg,B.azh,B.azi],C.J("q<hc>"))
B.a6b=w(["\u05e8\u05d1\u05e2\u05d5\u05df 1","\u05e8\u05d1\u05e2\u05d5\u05df 2","\u05e8\u05d1\u05e2\u05d5\u05df 3","\u05e8\u05d1\u05e2\u05d5\u05df 4"],x.s)
B.Ji=new A.k_("v0.9.1",0,9,1,1,"v0_9_1")
B.OK=w([B.td,B.Ji,B.bT],x.mu)
B.a6c=w(["1.","2.","3.","4.","5.","6.","7.","8.","9.","10.","11.","12."],x.s)
B.lg=w([6,6],x.t)
B.c3W=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d 'de' MMM 'de' y","dd/MM/yy"],x.s)
B.Ex=w(["Januar","Februar","M\xe4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],x.s)
B.a6f=w(["\u13a4\u13c3\u13b8\u13d4\u13c5","\u13a7\u13a6\u13b5","\u13a0\u13c5\u13f1","\u13a7\u13ec\u13c2","\u13a0\u13c2\u13cd\u13ac\u13d8","\u13d5\u13ad\u13b7\u13f1","\u13ab\u13f0\u13c9\u13c2","\u13a6\u13b6\u13c2","\u13da\u13b5\u13cd\u13d7","\u13da\u13c2\u13c5\u13d7","\u13c5\u13d3\u13d5\u13c6","\u13a5\u13cd\u13a9\u13f1"],x.s)
B.a6g=w(["DynamicValue","DynamicNumber","DynamicStringList"],x.s)
B.a6h=w(["\u0b30","\u0b38\u0b4b","\u0b2e","\u0b2c\u0b41","\u0b17\u0b41","\u0b36\u0b41","\u0b36"],x.s)
B.a6i=w(["\u0b9e\u0bbe","\u0ba4\u0bbf","\u0b9a\u0bc6","\u0baa\u0bc1","\u0bb5\u0bbf","\u0bb5\u0bc6","\u0b9a"],x.s)
B.a6j=w(["\u0c9c","\u0cab\u0cc6","\u0cae\u0cbe","\u0c8f","\u0cae\u0cc7","\u0c9c\u0cc2","\u0c9c\u0cc1","\u0c86","\u0cb8\u0cc6","\u0c85","\u0ca8","\u0ca1\u0cbf"],x.s)
B.c45=w(["J\xe4n","Feb","M\xe4r","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],x.s)
B.a6k=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd.MM.yy"],x.s)
B.v3=w(["\u062d","\u0646","\u062b","\u0631","\u062e","\u062c","\u0633"],x.s)
B.a6l=w(["\u0416","\u0414","\u0428","\u0428","\u0411","\u0416","\u0418"],x.s)
B.c4c=w(["de gener","de febrer","de mar\xe7","d\u2019abril","de maig","de juny","de juliol","d\u2019agost","de setembre","d\u2019octubre","de novembre","de desembre"],x.s)
B.c4g=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d.MM.y\u202f'\u0433'.","d.MM.yy\u202f'\u0433'."],x.s)
B.c4i=w(["\u0441\u0442\u0443","\u043b\u044e\u0442","\u0441\u0430\u043a","\u043a\u0440\u0430","\u043c\u0430\u0439","\u0447\u044d\u0440","\u043b\u0456\u043f","\u0436\u043d\u0456","\u0432\u0435\u0440","\u043a\u0430\u0441","\u043b\u0456\u0441","\u0441\u043d\u0435"],x.s)
B.r5=w(["j","f","m","a","m","j","j","a","s","o","n","d"],x.s)
B.c4n=w(["1-\u056b\u0576 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","2-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","3-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","4-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f"],x.s)
B.Ez=w(["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"],x.s)
B.a6p=w(["\u039a\u03c5\u03c1","\u0394\u03b5\u03c5","\u03a4\u03c1\u03af","\u03a4\u03b5\u03c4","\u03a0\u03ad\u03bc","\u03a0\u03b1\u03c1","\u03a3\u03ac\u03b2"],x.s)
B.c4p=w(["\u041c\u042d\u04e8","\u041c\u042d"],x.s)
B.a6q=w(["\u1007\u1014\u103a","\u1016\u1031","\u1019\u1010\u103a","\u1027","\u1019\u1031","\u1007\u103d\u1014\u103a","\u1007\u1030","\u1029","\u1005\u1000\u103a","\u1021\u1031\u102c\u1000\u103a","\u1014\u102d\u102f","\u1012\u102e"],x.s)
B.a6r=w(["Ch\u1ee7 Nh\u1eadt","Th\u1ee9 Hai","Th\u1ee9 Ba","Th\u1ee9 T\u01b0","Th\u1ee9 N\u0103m","Th\u1ee9 S\xe1u","Th\u1ee9 B\u1ea3y"],x.s)
B.c4u=w(["1a\xf1 trimiziad","2l trimiziad","3e trimiziad","4e trimiziad"],x.s)
B.a6s=w(["eyenga","mok\u0254l\u0254 mwa yambo","mok\u0254l\u0254 mwa m\xedbal\xe9","mok\u0254l\u0254 mwa m\xeds\xe1to","mok\u0254l\u0254 ya m\xedn\xe9i","mok\u0254l\u0254 ya m\xedt\xe1no","mp\u0254\u0301s\u0254"],x.s)
B.a6u=w(["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"],x.s)
B.a6v=w(["pr. Kr.","po Kr."],x.s)
B.c4G=w(["\u1001\u101b\u1005\u103a\u1010\u1031\u102c\u103a \u1019\u1015\u1031\u102b\u103a\u1019\u102e\u1014\u103e\u1005\u103a","\u1001\u101b\u1005\u103a\u1014\u103e\u1005\u103a"],x.s)
B.a6w=w(["jan","feb","mar","apr","maj","jun","jul","avg","sep","okt","nov","dec"],x.s)
B.a6x=w(["eye","ybo","mbl","mst","min","mtn","mps"],x.s)
B.c4I=w(["vorm.","nam."],x.s)
B.a6z=w(["\u0cad\u0cbe","\u0cb8\u0ccb","\u0cae\u0c82","\u0cac\u0cc1","\u0c97\u0cc1","\u0cb6\u0cc1","\u0cb6"],x.s)
B.a6A=w(["ian.","feb.","mar.","apr.","mai","iun.","iul.","aug.","sept.","oct.","nov.","dec."],x.s)
B.c4R=w(["voor Christus","n\xe1 Christus"],x.s)
B.a6F=w(["\u0a10\u0a24","\u0a38\u0a4b\u0a2e","\u0a2e\u0a70\u0a17\u0a32","\u0a2c\u0a41\u0a71\u0a27","\u0a35\u0a40\u0a30","\u0a38\u0a3c\u0a41\u0a71\u0a15\u0a30","\u0a38\u0a3c\u0a28\u0a40"],x.s)
B.c54=w(["{1} ({0})","{1} ({0})","{1} ({0})","{1} ({0})"],x.s)
B.a6G=w(["Ean","Feabh","M\xe1rta","Aib","Beal","Meith","I\xfail","L\xfan","MF\xf3mh","DF\xf3mh","Samh","Noll"],x.s)
B.c55=w(["1. \u043a\u0432.","2. \u043a\u0432.","3. \u043a\u0432.","4. \u043a\u0432."],x.s)
B.a6H=w(["\u10d8\u10d0\u10dc\u10d5\u10d0\u10e0\u10d8","\u10d7\u10d4\u10d1\u10d4\u10e0\u10d5\u10d0\u10da\u10d8","\u10db\u10d0\u10e0\u10e2\u10d8","\u10d0\u10de\u10e0\u10d8\u10da\u10d8","\u10db\u10d0\u10d8\u10e1\u10d8","\u10d8\u10d5\u10dc\u10d8\u10e1\u10d8","\u10d8\u10d5\u10da\u10d8\u10e1\u10d8","\u10d0\u10d2\u10d5\u10d8\u10e1\u10e2\u10dd","\u10e1\u10d4\u10e5\u10e2\u10d4\u10db\u10d1\u10d4\u10e0\u10d8","\u10dd\u10e5\u10e2\u10dd\u10db\u10d1\u10d4\u10e0\u10d8","\u10dc\u10dd\u10d4\u10db\u10d1\u10d4\u10e0\u10d8","\u10d3\u10d4\u10d9\u10d4\u10db\u10d1\u10d4\u10e0\u10d8"],x.s)
B.c5b=w(["\u0a08\u0a38\u0a35\u0a40 \u0a2a\u0a42\u0a30\u0a35","\u0a08\u0a38\u0a35\u0a40 \u0a38\u0a70\u0a28"],x.s)
B.c5d=w(["1\u129b\u12cd \u1229\u1265","2\u129b\u12cd \u1229\u1265","3\u129b\u12cd \u1229\u1265","4\u129b\u12cd \u1229\u1265"],x.s)
B.c5g=w(["\u0642\u0628\u0644 \u0627\u0632 \u0645\u06cc\u0644\u0627\u062f","\u0645\u06cc\u0644\u0627\u062f\u06cc"],x.s)
B.c5h=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a6I=w(["Z","F","M","A","M","J","L","A","S","O","N","D"],x.s)
B.c5p=w(["\u0561","\u0570"],x.s)
B.c5y=w(["EEEE, d 'ta'\u2019 MMMM y","d 'ta'\u2019 MMMM y","dd MMM y","dd/MM/y"],x.s)
B.cl=w(["{1} {0}","{1} {0}","{1} {0}","{1} {0}"],x.s)
B.a6K=w(["n","p","u","s","\u0161","p","s"],x.s)
B.c5D=w(["I \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","II \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","III \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","IV \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8"],x.s)
B.c5H=w(["prije nove ere","nove ere"],x.s)
B.c5M=w(["\uc624\uc804","\uc624\ud6c4"],x.s)
B.c5Q=w(["\u062c","\u0641","\u0645","\u0627","\u0645","\u062c","\u062c","\u0627","\u0633","\u0627","\u0646","\u062f"],x.s)
B.c5R=w(["leden","\xfanor","b\u0159ezen","duben","kv\u011bten","\u010derven","\u010dervenec","srpen","z\xe1\u0159\xed","\u0159\xedjen","listopad","prosinec"],x.s)
B.c5S=w(["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","wrze\u015bnia","pa\u017adziernika","listopada","grudnia"],x.s)
B.a6L=w(["p. n. e.","n. e."],x.s)
B.c5X=w(["f\xf8r Kristus","efter Kristus"],x.s)
B.EB=w(["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"],x.s)
B.v6=w(["1. kvartal","2. kvartal","3. kvartal","4. kvartal"],x.s)
B.c64=w(["EEEE\u060c d MMMM\u060c y","d MMMM\u060c y","d MMM\u060c y","d/M/yy"],x.s)
B.c65=w(["v.Chr.","n.Chr."],x.s)
B.c68=w(["\u0b95\u0bbf.\u0bae\u0bc1.","\u0b95\u0bbf.\u0baa\u0bbf."],x.s)
B.c6a=w(["\u1798\u17bb\u1793\u200b\u1782\u17d2\u179a\u17b7\u179f\u17d2\u178f\u179f\u1780\u179a\u17b6\u1787","\u1782\u17d2\u179a\u17b7\u179f\u17d2\u178f\u179f\u1780\u179a\u17b6\u1787"],x.s)
B.a6O=w(["\u099c\u09be\u09a8\u09c1\u09f1\u09be\u09f0\u09c0","\u09ab\u09c7\u09ac\u09cd\u09f0\u09c1\u09f1\u09be\u09f0\u09c0","\u09ae\u09be\u09f0\u09cd\u099a","\u098f\u09aa\u09cd\u09f0\u09bf\u09b2","\u09ae\u09c7\u2019","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b7\u09cd\u099f","\u099b\u09c7\u09aa\u09cd\u09a4\u09c7\u09ae\u09cd\u09ac\u09f0","\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09f0","\u09a8\u09f1\u09c7\u09ae\u09cd\u09ac\u09f0","\u09a1\u09bf\u099a\u09c7\u09ae\u09cd\u09ac\u09f0"],x.s)
B.c6c=w(["A.M.","G.M."],x.s)
B.a6P=w(["J","F","M","A","M","J","J","O","S","O","N","D"],x.s)
B.EC=w(["\u05d0\u05f3","\u05d1\u05f3","\u05d2\u05f3","\u05d3\u05f3","\u05d4\u05f3","\u05d5\u05f3","\u05e9\u05f3"],x.s)
B.a6Q=w(["\u0ead\u0eb2","\u0e88","\u0ead","\u0e9e","\u0e9e\u0eab","\u0eaa\u0eb8","\u0eaa"],x.s)
B.dg=w(["AM","PM"],x.s)
B.c6u=w(["\xee.Hr.","d.Hr."],x.s)
B.ez=w(["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],x.s)
B.a6R=w(["\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 1","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 2","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 3","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 4"],x.s)
B.c6A=w(["\u0c15\u0c4d\u0c30\u0c40\u0c38\u0c4d\u0c24\u0c41 \u0c2a\u0c42\u0c30\u0c4d\u0c35\u0c02","\u0c15\u0c4d\u0c30\u0c40\u0c38\u0c4d\u0c24\u0c41 \u0c36\u0c15\u0c02"],x.s)
B.a6S=w(["\u0e2d\u0e32\u0e17\u0e34\u0e15\u0e22\u0e4c","\u0e08\u0e31\u0e19\u0e17\u0e23\u0e4c","\u0e2d\u0e31\u0e07\u0e04\u0e32\u0e23","\u0e1e\u0e38\u0e18","\u0e1e\u0e24\u0e2b\u0e31\u0e2a","\u0e28\u0e38\u0e01\u0e23\u0e4c","\u0e40\u0e2a\u0e32\u0e23\u0e4c"],x.s)
B.c6K=w(["\u043f\u0440\u0435\u0434 \u043d\u0430\u0448\u0430\u0442\u0430 \u0435\u0440\u0430","\u043e\u0434 \u043d\u0430\u0448\u0430\u0442\u0430 \u0435\u0440\u0430"],x.s)
B.c6R=w(["\u0411\u0456\u0437\u0434\u0456\u04a3 \u0437\u0430\u043c\u0430\u043d\u044b\u043c\u044b\u0437\u0493\u0430 \u0434\u0435\u0439\u0456\u043d","\u0431\u0456\u0437\u0434\u0456\u04a3 \u0437\u0430\u043c\u0430\u043d\u044b\u043c\u044b\u0437"],x.s)
B.a6T=w(["\u0ab0\u0ab5\u0abf\u0ab5\u0abe\u0ab0","\u0ab8\u0acb\u0aae\u0ab5\u0abe\u0ab0","\u0aae\u0a82\u0a97\u0ab3\u0ab5\u0abe\u0ab0","\u0aac\u0ac1\u0aa7\u0ab5\u0abe\u0ab0","\u0a97\u0ac1\u0ab0\u0ac1\u0ab5\u0abe\u0ab0","\u0ab6\u0ac1\u0a95\u0acd\u0ab0\u0ab5\u0abe\u0ab0","\u0ab6\u0aa8\u0abf\u0ab5\u0abe\u0ab0"],x.s)
B.c6U=w(["jezu krisiti \u0272\u025b","jezu krisiti mink\u025b"],x.s)
B.v7=w(["janvier","f\xe9vrier","mars","avril","mai","juin","juillet","ao\xfbt","septembre","octobre","novembre","d\xe9cembre"],x.s)
B.a6V=w(["urtarrila","otsaila","martxoa","apirila","maiatza","ekaina","uztaila","abuztua","iraila","urria","azaroa","abendua"],x.s)
B.c6Z=w(["sv\u0113tdiena","pirmdiena","otrdiena","tre\u0161diena","ceturtdiena","piektdiena","sestdiena"],x.s)
B.c72=w(["janu\xe1r","febru\xe1r","marec","apr\xedl","m\xe1j","j\xfan","j\xfal","august","september","okt\xf3ber","november","december"],x.s)
B.a6W=w(["BCE","CE"],x.s)
B.fn=w(["BC","AD"],x.s)
B.c73=w(["B.","B.e.","\xc7.a.","\xc7.","C.a.","C.","\u015e."],x.s)
B.a6X=w(["Su","L","Mz","Mc","Y","G","Sa"],x.s)
B.c79=w(["EEEE, d. MMMM y.","d. MMMM y.","d. MMM y.","dd. MM. y."],x.s)
B.a6Y=w(["\u043d\u0434","\u043f\u043d","\u0430\u045e","\u0441\u0440","\u0447\u0446","\u043f\u0442","\u0441\u0431"],x.s)
B.p1=w(["s\xf8ndag","mandag","tirsdag","onsdag","torsdag","fredag","l\xf8rdag"],x.s)
B.c7h=w(["I \u0443\u043b\u0438\u0440\u0430\u043b","II \u0443\u043b\u0438\u0440\u0430\u043b","III \u0443\u043b\u0438\u0440\u0430\u043b","IV \u0443\u043b\u0438\u0440\u0430\u043b"],x.s)
B.a7_=w(["niedziela","poniedzia\u0142ek","wtorek","\u015broda","czwartek","pi\u0105tek","sobota"],x.s)
B.c7s=w(["a.","p."],x.s)
B.a70=w(["janv.","f\xe9vr.","mars","avr.","mai","juin","juill.","ao\xfbt","sept.","oct.","nov.","d\xe9c."],x.s)
B.c7t=w(["prie\u0161 Krist\u0173","po Kristaus"],x.s)
B.yE=w(["a.\u202fm.","p.\u202fm."],x.s)
B.a71=w(["jaanuar","veebruar","m\xe4rts","aprill","mai","juuni","juuli","august","september","oktoober","november","detsember"],x.s)
B.c7y=w(["pred Kr.","po Kr."],x.s)
B.c7D=w(["tammikuu","helmikuu","maaliskuu","huhtikuu","toukokuu","kes\xe4kuu","hein\xe4kuu","elokuu","syyskuu","lokakuu","marraskuu","joulukuu"],x.s)
B.c7G=w(["1. ceturksnis","2. ceturksnis","3. ceturksnis","4. ceturksnis"],x.s)
B.c7H=w(["\u0434\u043e \u043d. \u0435.","\u043d. \u0435."],x.s)
B.c7K=w(["EEEE, d MMMM 'del' y","d MMMM 'del' y","d MMM y","d/M/yy"],x.s)
B.a73=w(["\u0e27\u0e31\u0e19\u0e2d\u0e32\u0e17\u0e34\u0e15\u0e22\u0e4c","\u0e27\u0e31\u0e19\u0e08\u0e31\u0e19\u0e17\u0e23\u0e4c","\u0e27\u0e31\u0e19\u0e2d\u0e31\u0e07\u0e04\u0e32\u0e23","\u0e27\u0e31\u0e19\u0e1e\u0e38\u0e18","\u0e27\u0e31\u0e19\u0e1e\u0e24\u0e2b\u0e31\u0e2a\u0e1a\u0e14\u0e35","\u0e27\u0e31\u0e19\u0e28\u0e38\u0e01\u0e23\u0e4c","\u0e27\u0e31\u0e19\u0e40\u0e2a\u0e32\u0e23\u0e4c"],x.s)
B.a74=w(["Ianuali","Pepeluali","Malaki","\u02bbApelila","Mei","Iune","Iulai","\u02bbAukake","Kepakemapa","\u02bbOkakopa","Nowemapa","Kekemapa"],x.s)
B.c7N=w(["CC","OC"],x.s)
B.a76=w(["01","02","03","04","05","06","07","08","09","10","11","12"],x.s)
B.c7R=w(["S","L","M","K","M","C","L","S","W","P","L","G"],x.s)
B.me=w(["S","M","T","O","T","F","L"],x.s)
B.c7W=w(["\u0570\u0578\u0582\u0576\u057e\u0561\u0580\u056b","\u0583\u0565\u057f\u0580\u057e\u0561\u0580\u056b","\u0574\u0561\u0580\u057f\u056b","\u0561\u057a\u0580\u056b\u056c\u056b","\u0574\u0561\u0575\u056b\u057d\u056b","\u0570\u0578\u0582\u0576\u056b\u057d\u056b","\u0570\u0578\u0582\u056c\u056b\u057d\u056b","\u0585\u0563\u0578\u057d\u057f\u0578\u057d\u056b","\u057d\u0565\u057a\u057f\u0565\u0574\u0562\u0565\u0580\u056b","\u0570\u0578\u056f\u057f\u0565\u0574\u0562\u0565\u0580\u056b","\u0576\u0578\u0575\u0565\u0574\u0562\u0565\u0580\u056b","\u0564\u0565\u056f\u057f\u0565\u0574\u0562\u0565\u0580\u056b"],x.s)
B.c7Y=w(["\xc71","\xc72","\xc73","\xc74"],x.s)
B.c81=w(["Ch1","Ch2","Ch3","Ch4"],x.s)
B.c83=w(["gen.","febr.","mar\xe7","abr.","maig","juny","jul.","ag.","set.","oct.","nov.","des."],x.s)
B.a78=w(["\u0930\u0935\u093f","\u0938\u094b\u092e","\u092e\u0902\u0917\u0932","\u092c\u0941\u0927","\u0917\u0941\u0930\u0941","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.XG=new A.fK(48,57)
B.c86=w([B.XG],x.I)
B.c89=w(["Courier"],x.s)
B.i4=w(["D","L","M","M","J","V","S"],x.s)
B.a79=w(["\u0b9c\u0ba9.","\u0baa\u0bbf\u0baa\u0bcd.","\u0bae\u0bbe\u0bb0\u0bcd.","\u0b8f\u0baa\u0bcd.","\u0bae\u0bc7","\u0b9c\u0bc2\u0ba9\u0bcd","\u0b9c\u0bc2\u0bb2\u0bc8","\u0b86\u0b95.","\u0b9a\u0bc6\u0baa\u0bcd.","\u0b85\u0b95\u0bcd.","\u0ba8\u0bb5.","\u0b9f\u0bbf\u0b9a."],x.s)
B.bVZ=new C.la("cf88","Constitui\xe7\xe3o Federal de 1988","CF/88","Constitui\xe7\xe3o Cidad\xe3 de 1988","cf",D.r)
B.bVT=new C.la("cp","C\xf3digo Penal","CP","Decreto-Lei n\xba 2.848/1940","CP_CODIGO_PENAL",D.r)
B.bW_=new C.la("cc","C\xf3digo Civil","CC","Lei n\xba 10.406/2002","CC_CODIGO_CIVIL",D.r)
B.bW0=new C.la("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT","Decreto-Lei n\xba 5.452/1943","CLT_CONSOLIDACAO_LEIS_TRABALHO",D.r)
B.bVS=new C.la("cpc","C\xf3digo de Processo Civil","CPC","Lei n\xba 13.105/2015","CPC_CODIGO_PROCESSO_CIVIL",D.r)
B.bVU=new C.la("cpp","C\xf3digo de Processo Penal","CPP","Decreto-Lei n\xba 3.689/1941","CPP_CODIGO_PROCESSO_PENAL",D.r)
B.bVY=new C.la("cdc","C\xf3digo de Defesa do Consumidor","CDC","Lei n\xba 8.078/1990","CDC_CODIGO_DEFESA_CONSUMIDOR",D.r)
B.bVX=new C.la("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Lei n\xba 5.172/1966","CTN_CODIGO_TRIBUTARIO_NACIONAL",D.r)
B.bVV=new C.la("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Lei n\xba 8.069/1990","ECA_ESTATUTO_CRIANCA_ADOLESCENTE",D.r)
B.bVW=new C.la("eoab","Estatuto da OAB","EOAB","Estatuto da Advocacia e da OAB \xb7 Lei 8.906/94","EOAB_ESTATUTO_OAB",D.r)
B.OR=w([B.bVZ,B.bVT,B.bW_,B.bW0,B.bVS,B.bVU,B.bVY,B.bVX,B.bVV,B.bVW],C.J("q<la>"))
B.a7a=w(["avanti Cristo","dopo Cristo"],x.s)
B.a7b=w(["\u09b0\u09ac\u09bf","\u09b8\u09cb\u09ae","\u09ae\u0999\u09cd\u0997\u09b2","\u09ac\u09c1\u09a7","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf","\u09b6\u09c1\u0995\u09cd\u09b0","\u09b6\u09a8\u09bf"],x.s)
B.c8k=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","d.M.y\u202f'\u0433'."],x.s)
B.a7c=w(["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ogo","Sep","Okt","Nov","Dis"],x.s)
B.c8o=w(["EEEE 'den' d. MMMM y","d. MMMM y","d. MMM y","dd.MM.y"],x.s)
B.c8s=w(["ap.","ip."],x.s)
B.v9=w(["Ene","Peb","Mar","Abr","May","Hun","Hul","Ago","Set","Okt","Nob","Dis"],x.s)
B.EE=w(["Jan","Feb","M\xe4r","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],x.s)
B.c8A=w(["\u043f\u0440\u0432\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0434\u0440\u0443\u0433\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0442\u0440\u0435\u045b\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0447\u0435\u0442\u0432\u0440\u0442\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.c8E=w(["1. hiruhilekoa","2. hiruhilekoa","3. hiruhilekoa","4. hiruhilekoa"],x.s)
B.va=w(["{1}, {0}","{1}, {0}","{1}, {0}","{1} {0}"],x.s)
B.a7h=w(["\u17a2","\u1785","\u17a2","\u1796","\u1796","\u179f","\u179f"],x.s)
B.a7i=w(["januar","februar","mart","april","maj","jun","jul","avgust","septembar","oktobar","novembar","decembar"],x.s)
B.eA=w(["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],x.s)
B.a7j=w(["\u053f","\u0535","\u0535","\u0549","\u0540","\u0548","\u0547"],x.s)
B.p3=w(["\u661f\u671f\u65e5","\u661f\u671f\u4e00","\u661f\u671f\u4e8c","\u661f\u671f\u4e09","\u661f\u671f\u56db","\u661f\u671f\u4e94","\u661f\u671f\u516d"],x.s)
B.c8U=w(["EEEE d MMMM y","d MMMM y","d MMM, y","d/M/y"],x.s)
B.c8V=w(["\u0d1e\u0d3e","\u0d24\u0d3f","\u0d1a\u0d4a","\u0d2c\u0d41","\u0d35\u0d4d\u0d2f\u0d3e","\u0d35\u0d46","\u0d36"],x.s)
B.EF=w(["\u1798\u1780\u179a\u17b6","\u1780\u17bb\u1798\u17d2\u1797\u17c8","\u1798\u17b8\u1793\u17b6","\u1798\u17c1\u179f\u17b6","\u17a7\u179f\u1797\u17b6","\u1798\u17b7\u1790\u17bb\u1793\u17b6","\u1780\u1780\u17d2\u1780\u178a\u17b6","\u179f\u17b8\u17a0\u17b6","\u1780\u1789\u17d2\u1789\u17b6","\u178f\u17bb\u179b\u17b6","\u179c\u17b7\u1785\u17d2\u1786\u17b7\u1780\u17b6","\u1792\u17d2\u1793\u17bc"],x.s)
B.c9_=w(["pred Kristom","po Kristovi"],x.s)
B.c93=w(["\u0e81\u0ec8\u0ead\u0e99 \u0e84.\u0eaa.","\u0e84.\u0eaa."],x.s)
B.a7l=w(["zo","ma","di","wo","do","vr","za"],x.s)
B.c9d=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u0439","\u0438\u044e\u043d.","\u0438\u044e\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043d.","\u043e\u043a\u0442.","\u043d\u043e\u044f.","\u0434\u0435\u043a."],x.s)
B.c9f=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","dd/MM/yy"],x.s)
B.a7m=w(["\u0436\u0441","\u0434\u0441","\u0441\u0441","\u0441\u0440","\u0431\u0441","\u0436\u043c","\u0441\u0431"],x.s)
B.a7o=w(["\u056f\u056b\u0580\u0561\u056f\u056b","\u0565\u0580\u056f\u0578\u0582\u0577\u0561\u0562\u0569\u056b","\u0565\u0580\u0565\u0584\u0577\u0561\u0562\u0569\u056b","\u0579\u0578\u0580\u0565\u0584\u0577\u0561\u0562\u0569\u056b","\u0570\u056b\u0576\u0563\u0577\u0561\u0562\u0569\u056b","\u0578\u0582\u0580\u0562\u0561\u0569","\u0577\u0561\u0562\u0561\u0569"],x.s)
B.a7p=w(["\u09b0","\u09b8\u09cb","\u09ae","\u09ac\u09c1","\u09ac\u09c3","\u09b6\u09c1","\u09b6"],x.s)
B.a7q=w(["\u0d89\u0dbb\u0dd2\u0daf\u0dcf","\u0dc3\u0db3\u0dd4\u0daf\u0dcf","\u0d85\u0d9f\u0dc4","\u0db6\u0daf\u0dcf\u0daf\u0dcf","\u0db6\u0dca\u200d\u0dbb\u0dc4\u0dc3\u0dca","\u0dc3\u0dd2\u0d9a\u0dd4","\u0dc3\u0dd9\u0db1"],x.s)
B.c9y=w(["F1","F2","F3","F4"],x.s)
B.c9z=w(["1. \u010detrtletje","2. \u010detrtletje","3. \u010detrtletje","4. \u010detrtletje"],x.s)
B.c9E=w(["I ketvirtis","II ketvirtis","III ketvirtis","IV ketvirtis"],x.s)
B.c9G=w(["1:a kvartalet","2:a kvartalet","3:e kvartalet","4:e kvartalet"],x.s)
B.a7r=w(["\u044f\u043d\u0443\u0430\u0440\u0438","\u0444\u0435\u0432\u0440\u0443\u0430\u0440\u0438","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0439","\u044e\u043d\u0438","\u044e\u043b\u0438","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0432\u0440\u0438","\u043e\u043a\u0442\u043e\u043c\u0432\u0440\u0438","\u043d\u043e\u0435\u043c\u0432\u0440\u0438","\u0434\u0435\u043a\u0435\u043c\u0432\u0440\u0438"],x.s)
B.OU=w(["\u0698\u0627\u0646\u0648\u06cc\u0647","\u0641\u0648\u0631\u06cc\u0647","\u0645\u0627\u0631\u0633","\u0622\u0648\u0631\u06cc\u0644","\u0645\u0647","\u0698\u0648\u0626\u0646","\u0698\u0648\u0626\u06cc\u0647","\u0627\u0648\u062a","\u0633\u067e\u062a\u0627\u0645\u0628\u0631","\u0627\u06a9\u062a\u0628\u0631","\u0646\u0648\u0627\u0645\u0628\u0631","\u062f\u0633\u0627\u0645\u0628\u0631"],x.s)
B.a7t=w(["e diel","e h\xebn\xeb","e mart\xeb","e m\xebrkur\xeb","e enjte","e premte","e shtun\xeb"],x.s)
B.aRZ=new A.fK(65,90)
B.aS4=new A.fK(95,95)
B.aS5=new A.fK(97,122)
B.c9U=w([B.XG,B.aRZ,B.aS4,B.aS5],x.I)
B.ca_=w([D.d,D.jG,D.ap,D.ek,D.G6,D.z4],C.J("q<AN>"))
B.ca2=w(["\u0441\u0456\u0447\u043d\u044f","\u043b\u044e\u0442\u043e\u0433\u043e","\u0431\u0435\u0440\u0435\u0437\u043d\u044f","\u043a\u0432\u0456\u0442\u043d\u044f","\u0442\u0440\u0430\u0432\u043d\u044f","\u0447\u0435\u0440\u0432\u043d\u044f","\u043b\u0438\u043f\u043d\u044f","\u0441\u0435\u0440\u043f\u043d\u044f","\u0432\u0435\u0440\u0435\u0441\u043d\u044f","\u0436\u043e\u0432\u0442\u043d\u044f","\u043b\u0438\u0441\u0442\u043e\u043f\u0430\u0434\u0430","\u0433\u0440\u0443\u0434\u043d\u044f"],x.s)
B.ca3=w(["Sv\u0113td.","Pirmd.","Otrd.","Tre\u0161d.","Ceturtd.","Piektd.","Sestd."],x.s)
B.a7v=w(["urt.","ots.","mar.","api.","mai.","eka.","uzt.","abu.","ira.","urr.","aza.","abe."],x.s)
B.a7w=w(["1-\u0440 \u0441\u0430\u0440","2-\u0440 \u0441\u0430\u0440","3-\u0440 \u0441\u0430\u0440","4-\u0440 \u0441\u0430\u0440","5-\u0440 \u0441\u0430\u0440","6-\u0440 \u0441\u0430\u0440","7-\u0440 \u0441\u0430\u0440","8-\u0440 \u0441\u0430\u0440","9-\u0440 \u0441\u0430\u0440","10-\u0440 \u0441\u0430\u0440","11-\u0440 \u0441\u0430\u0440","12-\u0440 \u0441\u0430\u0440"],x.s)
B.cab=w(["Diferen\xe7a entre dolo eventual e culpa consciente","Como funciona a audi\xeancia de cust\xf3dia?","Explique a tutela de urg\xeancia e evid\xeancia","O que \xe9 controle difuso de constitucionalidade?"],x.s)
B.a7y=w(["Oca","\u015eub","Mar","Nis","May","Haz","Tem","A\u011fu","Eyl","Eki","Kas","Ara"],x.s)
B.a7z=w(["\u0e21\u0e01\u0e23\u0e32\u0e04\u0e21","\u0e01\u0e38\u0e21\u0e20\u0e32\u0e1e\u0e31\u0e19\u0e18\u0e4c","\u0e21\u0e35\u0e19\u0e32\u0e04\u0e21","\u0e40\u0e21\u0e29\u0e32\u0e22\u0e19","\u0e1e\u0e24\u0e29\u0e20\u0e32\u0e04\u0e21","\u0e21\u0e34\u0e16\u0e38\u0e19\u0e32\u0e22\u0e19","\u0e01\u0e23\u0e01\u0e0e\u0e32\u0e04\u0e21","\u0e2a\u0e34\u0e07\u0e2b\u0e32\u0e04\u0e21","\u0e01\u0e31\u0e19\u0e22\u0e32\u0e22\u0e19","\u0e15\u0e38\u0e25\u0e32\u0e04\u0e21","\u0e1e\u0e24\u0e28\u0e08\u0e34\u0e01\u0e32\u0e22\u0e19","\u0e18\u0e31\u0e19\u0e27\u0e32\u0e04\u0e21"],x.s)
B.caj=w(["\u0908. \u0938. \u092a\u0942.","\u0907. \u0938."],x.s)
B.a7A=w(["\u05dc\u05e4\u05e0\u05d9 \u05d4\u05e1\u05e4\u05d9\u05e8\u05d4","\u05dc\u05e1\u05e4\u05d9\u05e8\u05d4"],x.s)
B.cal=w(["I \u10d9\u10d5.","II \u10d9\u10d5.","III \u10d9\u10d5.","IV \u10d9\u10d5."],x.s)
B.a7B=w(["Janoary","Febroary","Martsa","Aprily","Mey","Jona","Jolay","Aogositra","Septambra","Oktobra","Novambra","Desambra"],x.s)
B.EG=w(["janv.","f\xe9vr.","mars","avr.","mai","juin","juil.","ao\xfbt","sept.","oct.","nov.","d\xe9c."],x.s)
B.caq=w(["1\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","2\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","3\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","4\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95"],x.s)
B.a7D=w(["Z","F","M","A","M","Z","Z","U","S","\u0186","N","D"],x.s)
B.cav=w(["Ion","Chw","Maw","Ebr","Mai","Meh","Gor","Awst","Medi","Hyd","Tach","Rhag"],x.s)
B.a7E=w(["ika-1 quarter","ika-2 quarter","ika-3 quarter","ika-4 na quarter"],x.s)
B.caz=w(["Suku pertama","Suku Ke-2","Suku Ke-3","Suku Ke-4"],x.s)
B.caA=w(["1. \u010dtvrtlet\xed","2. \u010dtvrtlet\xed","3. \u010dtvrtlet\xed","4. \u010dtvrtlet\xed"],x.s)
B.a7F=w(["\u0a9c\u0abe\u0aa8\u0acd\u0aaf\u0ac1\u0a86\u0ab0\u0ac0","\u0aab\u0ac7\u0aac\u0acd\u0ab0\u0ac1\u0a86\u0ab0\u0ac0","\u0aae\u0abe\u0ab0\u0acd\u0a9a","\u0a8f\u0aaa\u0acd\u0ab0\u0abf\u0ab2","\u0aae\u0ac7","\u0a9c\u0ac2\u0aa8","\u0a9c\u0ac1\u0ab2\u0abe\u0a88","\u0a91\u0a97\u0ab8\u0acd\u0a9f","\u0ab8\u0aaa\u0acd\u0a9f\u0ac7\u0aae\u0acd\u0aac\u0ab0","\u0a91\u0a95\u0acd\u0a9f\u0acb\u0aac\u0ab0","\u0aa8\u0ab5\u0ac7\u0aae\u0acd\u0aac\u0ab0","\u0aa1\u0abf\u0ab8\u0ac7\u0aae\u0acd\u0aac\u0ab0"],x.s)
B.caI=w(["EEEE, dd MMMM y","dd MMMM y","dd MMM y","y/MM/dd"],x.s)
B.a7G=w(["\u1303\u1295","\u134c\u1265","\u121b\u122d\u127d","\u12a4\u1355\u122a","\u121c\u12ed","\u1301\u1295","\u1301\u120b\u12ed","\u12a6\u1308\u1235","\u1234\u1355\u1274","\u12a6\u12ad\u1276","\u1296\u126c\u121d","\u12f2\u1234\u121d"],x.s)
B.a7H=w(["jan.","feb.","mar.","apr.","maj","jun.","jul.","avg.","sep.","okt.","nov.","dec."],x.s)
B.vb=w(["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],x.s)
B.EH=w(["1.\xba trimestre","2.\xba trimestre","3.\xba trimestre","4.\xba trimestre"],x.s)
B.caP=w(["H.mm.ss zzzz","H.mm.ss z","H.mm.ss","H.mm"],x.s)
B.caS=w(["\u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0433\u0443\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0434\u04e9\u0440\u04e9\u0432\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0442\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0437\u0443\u0440\u0433\u0430\u0430\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0434\u043e\u043b\u043e\u043e\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u043d\u0430\u0439\u043c\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0435\u0441\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0430\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0430\u0440\u0432\u0430\u043d \u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0430\u0440\u0432\u0430\u043d \u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440"],x.s)
B.caU=w(["1-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","2-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","3-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","4-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b"],x.s)
B.OX=w(["\u7b2c1\u5b63","\u7b2c2\u5b63","\u7b2c3\u5b63","\u7b2c4\u5b63"],x.s)
B.a7K=w(["\u0b1c\u0b3e","\u0b2b\u0b47","\u0b2e\u0b3e","\u0b05","\u0b2e\u0b07","\u0b1c\u0b41","\u0b1c\u0b41","\u0b05","\u0b38\u0b47","\u0b05","\u0b28","\u0b21\u0b3f"],x.s)
B.cb1=w(["{1} 'at' {0}","{1} 'at' {0}","{1}, {0}","{1}, {0}"],x.s)
B.a7M=w(["Il-\u0126add","It-Tnejn","It-Tlieta","L-Erbg\u0127a","Il-\u0126amis","Il-\u0120img\u0127a","Is-Sibt"],x.s)
B.mf=w(["E","F","M","A","M","J","J","A","S","O","N","D"],x.s)
B.a7O=w(["Ean\xe1ir","Feabhra","M\xe1rta","Aibre\xe1n","Bealtaine","Meitheamh","I\xfail","L\xfanasa","Me\xe1n F\xf3mhair","Deireadh F\xf3mhair","Samhain","Nollaig"],x.s)
B.a7P=w(["1.er trimestre","2.\xba trimestre","3.er trimestre","4.\xba trimestre"],x.s)
B.cba=w(["1-chorak","2-chorak","3-chorak","4-chorak"],x.s)
B.cbe=w(["\u0e1b\u0e35\u0e01\u0e48\u0e2d\u0e19\u0e04\u0e23\u0e34\u0e2a\u0e15\u0e01\u0e32\u0e25","\u0e04\u0e23\u0e34\u0e2a\u0e15\u0e4c\u0e28\u0e31\u0e01\u0e23\u0e32\u0e0a"],x.s)
B.cbj=w(["HH.mm:ss 'h' zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.a7R=w(["\u65e5\u66dc\u65e5","\u6708\u66dc\u65e5","\u706b\u66dc\u65e5","\u6c34\u66dc\u65e5","\u6728\u66dc\u65e5","\u91d1\u66dc\u65e5","\u571f\u66dc\u65e5"],x.s)
B.cbl=w(["EEEE d 'di' MMMM 'dal' y","d 'di' MMMM 'dal' y","dd/MM/y","dd/MM/yy"],x.s)
B.a7S=w(["\u044f\u043d\u0432\u0430\u0440\u044c","\u0444\u0435\u0432\u0440\u0430\u043b\u044c","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0435\u043b\u044c","\u043c\u0430\u0439","\u0438\u044e\u043d\u044c","\u0438\u044e\u043b\u044c","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043d\u0442\u044f\u0431\u0440\u044c","\u043e\u043a\u0442\u044f\u0431\u0440\u044c","\u043d\u043e\u044f\u0431\u0440\u044c","\u0434\u0435\u043a\u0430\u0431\u0440\u044c"],x.s)
B.EI=w(["M","S","S","R","K","J","S"],x.s)
B.a7V=w(["\u043d\u0435\u0434.","\u043f\u043e\u043d.","\u0432\u0442\u043e.","\u0441\u0440\u0435.","\u0447\u0435\u0442.","\u043f\u0435\u0442.","\u0441\u0430\u0431."],x.s)
B.EJ=w(["dg.","dl.","dt.","dc.","dj.","dv.","ds."],x.s)
B.cby=w(["f.h.","e.h."],x.s)
B.a7W=w(["\u0436\u0435\u043a\u0441\u0435\u043d\u0431\u0456","\u0434\u04af\u0439\u0441\u0435\u043d\u0431\u0456","\u0441\u0435\u0439\u0441\u0435\u043d\u0431\u0456","\u0441\u04d9\u0440\u0441\u0435\u043d\u0431\u0456","\u0431\u0435\u0439\u0441\u0435\u043d\u0431\u0456","\u0436\u04b1\u043c\u0430","\u0441\u0435\u043d\u0431\u0456"],x.s)
B.a7X=w(["\u0ead\u0eb2\u0e97\u0eb4\u0e94","\u0e88\u0eb1\u0e99","\u0ead\u0eb1\u0e87\u0e84\u0eb2\u0e99","\u0e9e\u0eb8\u0e94","\u0e9e\u0eb0\u0eab\u0eb1\u0e94","\u0eaa\u0eb8\u0e81","\u0ec0\u0eaa\u0ebb\u0eb2"],x.s)
B.a7Y=w(["s\xe1nz\xe1 ya yambo","s\xe1nz\xe1 ya m\xedbal\xe9","s\xe1nz\xe1 ya m\xeds\xe1to","s\xe1nz\xe1 ya m\xednei","s\xe1nz\xe1 ya m\xedt\xe1no","s\xe1nz\xe1 ya mot\xf3b\xe1","s\xe1nz\xe1 ya nsambo","s\xe1nz\xe1 ya mwambe","s\xe1nz\xe1 ya libwa","s\xe1nz\xe1 ya z\xf3mi","s\xe1nz\xe1 ya z\xf3mi na m\u0254\u030ck\u0254\u0301","s\xe1nz\xe1 ya z\xf3mi na m\xedbal\xe9"],x.s)
B.a7Z=w(["\u091c\u0928\u0970","\u092b\u093c\u0930\u0970","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u0948\u0932","\u092e\u0908","\u091c\u0942\u0928","\u091c\u0941\u0932\u0970","\u0905\u0917\u0970","\u0938\u093f\u0924\u0970","\u0905\u0915\u094d\u091f\u0942\u0970","\u0928\u0935\u0970","\u0926\u093f\u0938\u0970"],x.s)
B.cbJ=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0\u179f\u17d2\u1794\u178f\u17b7\u17cd","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.cbN=w(["{1}\u060c \u0633\u0627\u0639\u062a {0}","{1}\u060c \u0633\u0627\u0639\u062a {0}","{1}\u060c\u200f {0}","{1}\u060c\u200f {0}"],x.s)
B.cbP=w(["\u0ca4\u0ccd\u0cb0\u0cc8 1","\u0ca4\u0ccd\u0cb0\u0cc8 2","\u0ca4\u0ccd\u0cb0\u0cc8 3","\u0ca4\u0ccd\u0cb0\u0cc8 4"],x.s)
B.cbT=w(["p\u0159ed na\u0161\xedm letopo\u010dtem","na\u0161eho letopo\u010dtu"],x.s)
B.cbU=w(["X","F","M","A","M","X","X","A","S","O","N","D"],x.s)
B.cbW=w(["p.d.","m.d."],x.s)
B.cbY=w(["ikota yesi-1","ikota yesi-2","ikota yesi-3","ikota yesi-4"],x.s)
B.cbZ=w(["\u0434\u0430 \u043d\u0430\u0440\u0430\u0434\u0436\u044d\u043d\u043d\u044f \u0425\u0440\u044b\u0441\u0442\u043e\u0432\u0430","\u0430\u0434 \u043d\u0430\u0440\u0430\u0434\u0436\u044d\u043d\u043d\u044f \u0425\u0440\u044b\u0441\u0442\u043e\u0432\u0430"],x.s)
B.cc1=w(["tammikuuta","helmikuuta","maaliskuuta","huhtikuuta","toukokuuta","kes\xe4kuuta","hein\xe4kuuta","elokuuta","syyskuuta","lokakuuta","marraskuuta","joulukuuta"],x.s)
B.a82=w(["ig.","al.","ar.","az.","og.","or.","lr."],x.s)
B.aS6=new A.fK(9,13)
B.aRV=new A.fK(32,32)
B.aRU=new A.fK(160,160)
B.aRX=new A.fK(5760,5760)
B.aS_=new A.fK(8192,8202)
B.aS0=new A.fK(8232,8233)
B.aS2=new A.fK(8239,8239)
B.aS3=new A.fK(8287,8287)
B.aRS=new A.fK(12288,12288)
B.aRY=new A.fK(65279,65279)
B.cc5=w([B.aS6,B.aRV,B.aRU,B.aRX,B.aS_,B.aS0,B.aS2,B.aS3,B.aRS,B.aRY],x.I)
B.a83=w(["\u0930\u0935\u093f\u0935\u093e\u0930","\u0938\u094b\u092e\u0935\u093e\u0930","\u092e\u0902\u0917\u0932\u0935\u093e\u0930","\u092c\u0941\u0927\u0935\u093e\u0930","\u0917\u0941\u0930\u0941\u0935\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u0935\u093e\u0930","\u0936\u0928\u093f\u0935\u093e\u0930"],x.s)
B.cc8=w(["\xd6\xd6","\xd6S"],x.s)
B.cc9=w(["\u0c95\u0ccd\u0cb0\u0cbf.\u0caa\u0cc2","\u0c95\u0ccd\u0cb0\u0cbf.\u0cb6"],x.s)
B.cca=w(["EEEE\u0e17\u0e35\u0e48 d MMMM G y","d MMMM G y","d MMM y","d/M/yy"],x.s)
B.ccb=w(["prie\u0161piet","popiet"],x.s)
B.ccd=w(["K.a.","K.o."],x.s)
B.ccf=w(["1\u0ab2\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","2\u0a9c\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","3\u0a9c\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","4\u0aa5\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8"],x.s)
B.a84=w(["s\xf8n.","man.","tirs.","ons.","tors.","fre.","l\xf8r."],x.s)
B.ccl=w(["Yambo ya Y\xe9zu Kr\xeds","Nsima ya Y\xe9zu Kr\xeds"],x.s)
B.a85=w(["\u7d00\u5143\u524d","\u897f\u66a6"],x.s)
B.a86=w(["\u0a9c\u0abe","\u0aab\u0ac7","\u0aae\u0abe","\u0a8f","\u0aae\u0ac7","\u0a9c\u0ac2","\u0a9c\u0ac1","\u0a91","\u0ab8","\u0a91","\u0aa8","\u0aa1\u0abf"],x.s)
B.ccs=w(["1e kwartaal","2e kwartaal","3e kwartaal","4e kwartaal"],x.s)
B.ccv=w(["de.","du."],x.s)
B.ccz=w(["i. e.","i. sz."],x.s)
B.a87=w(["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"],x.s)
B.a88=w(["sunnudagur","m\xe1nudagur","\xferi\xf0judagur","mi\xf0vikudagur","fimmtudagur","f\xf6studagur","laugardagur"],x.s)
B.ccE=w(["Kurisito Atakaijire","Kurisito Yaijire"],x.s)
B.ccH=w(["\u0126d","T","Tl","Er","\u0126m","\u0120m","Sb"],x.s)
B.a8a=w(["Gen.","C\u02bchwe.","Meur.","Ebr.","Mae","Mezh.","Goue.","Eost","Gwen.","Here","Du","Kzu."],x.s)
B.a8b=w(["\u1007\u1014\u103a\u1014\u101d\u102b\u101b\u102e","\u1016\u1031\u1016\u1031\u102c\u103a\u101d\u102b\u101b\u102e","\u1019\u1010\u103a","\u1027\u1015\u103c\u102e","\u1019\u1031","\u1007\u103d\u1014\u103a","\u1007\u1030\u101c\u102d\u102f\u1004\u103a","\u1029\u1002\u102f\u1010\u103a","\u1005\u1000\u103a\u1010\u1004\u103a\u1018\u102c","\u1021\u1031\u102c\u1000\u103a\u1010\u102d\u102f\u1018\u102c","\u1014\u102d\u102f\u101d\u1004\u103a\u1018\u102c","\u1012\u102e\u1007\u1004\u103a\u1018\u102c"],x.s)
B.EL=w(["\u9031\u65e5","\u9031\u4e00","\u9031\u4e8c","\u9031\u4e09","\u9031\u56db","\u9031\u4e94","\u9031\u516d"],x.s)
B.a8c=w(["CN","Th\u1ee9 2","Th\u1ee9 3","Th\u1ee9 4","Th\u1ee9 5","Th\u1ee9 6","Th\u1ee9 7"],x.s)
B.EM=w(["G","F","M","A","M","G","L","A","S","O","N","D"],x.s)
B.lh=w(["K1","K2","K3","K4"],x.s)
B.cd5=w(["KK","BK"],x.s)
B.cd9=w(["KS1","KS2","KS3","KS4"],x.s)
B.vc=w(["s\xf8n.","man.","tir.","ons.","tor.","fre.","l\xf8r."],x.s)
B.a8i=w(["m.","p."],x.s)
B.cdb=w(["KV1","KV2","KV3","KV4"],x.s)
B.cdi=w(["createSurface","updateComponents","updateDataModel","deleteSurface","callRendererFunction","agentFunctionResponse"],x.s)
B.EN=w(["n","p","u","s","\u010d","p","s"],x.s)
B.cdl=w(["1Hh","2Hh","3Hh","4Hh"],x.s)
B.a8k=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.a8l=w(["\u0b9c\u0ba9\u0bb5\u0bb0\u0bbf","\u0baa\u0bbf\u0baa\u0bcd\u0bb0\u0bb5\u0bb0\u0bbf","\u0bae\u0bbe\u0bb0\u0bcd\u0b9a\u0bcd","\u0b8f\u0baa\u0bcd\u0bb0\u0bb2\u0bcd","\u0bae\u0bc7","\u0b9c\u0bc2\u0ba9\u0bcd","\u0b9c\u0bc2\u0bb2\u0bc8","\u0b86\u0b95\u0bb8\u0bcd\u0b9f\u0bcd","\u0b9a\u0bc6\u0baa\u0bcd\u0b9f\u0bae\u0bcd\u0baa\u0bb0\u0bcd","\u0b85\u0b95\u0bcd\u0b9f\u0bcb\u0baa\u0bb0\u0bcd","\u0ba8\u0bb5\u0bae\u0bcd\u0baa\u0bb0\u0bcd","\u0b9f\u0bbf\u0b9a\u0bae\u0bcd\u0baa\u0bb0\u0bcd"],x.s)
B.cdo=w(["\u0434\u0430 \u043d.\u044d.","\u043d.\u044d."],x.s)
B.cdq=w(["\xeenainte de Hristos","dup\u0103 Hristos"],x.s)
B.EO=w(["nedjelja","ponedjeljak","utorak","srijeda","\u010detvrtak","petak","subota"],x.s)
B.EP=w(["\u0627\u062a\u0648\u0627\u0631","\u067e\u06cc\u0631","\u0645\u0646\u06af\u0644","\u0628\u062f\u06be","\u062c\u0645\u0639\u0631\u0627\u062a","\u062c\u0645\u0639\u06c1","\u06c1\u0641\u062a\u06c1"],x.s)
B.a8o=w(["Zen\xe2r","Fevr\xe2r","Mar\xe7","Avr\xeel","Mai","Jugn","Lui","Avost","Setembar","Otubar","Novembar","Dicembar"],x.s)
B.a8p=w(["\u0441\u0456\u0447.","\u043b\u044e\u0442.","\u0431\u0435\u0440.","\u043a\u0432\u0456\u0442.","\u0442\u0440\u0430\u0432.","\u0447\u0435\u0440\u0432.","\u043b\u0438\u043f.","\u0441\u0435\u0440\u043f.","\u0432\u0435\u0440.","\u0436\u043e\u0432\u0442.","\u043b\u0438\u0441\u0442.","\u0433\u0440\u0443\u0434."],x.s)
B.cdH=w(["m.a.","milodiy"],x.s)
B.cdI=w(["\u042f\u043d\u0432","\u0424\u0435\u0432","\u041c\u0430\u0440","\u0410\u043f\u0440","\u041c\u0430\u0439","\u0418\u044e\u043d","\u0418\u044e\u043b","\u0410\u0432\u0433","\u0421\u0435\u043d","\u041e\u043a\u0442","\u041d\u043e\u044f","\u0414\u0435\u043a"],x.s)
B.cdR=w(["1. \u0442\u0440\u0438\u043c.","2. \u0442\u0440\u0438\u043c.","3. \u0442\u0440\u0438\u043c.","4. \u0442\u0440\u0438\u043c."],x.s)
B.a8q=w(["s\xf6n","m\xe5n","tis","ons","tors","fre","l\xf6r"],x.s)
B.nu=w(["a.C.","d.C."],x.s)
B.ce4=w(["\u0d1e","\u0d24\u0d3f","\u0d1a\u0d4a","\u0d2c\u0d41","\u0d35\u0d4d\u0d2f\u0d3e","\u0d35\u0d46","\u0d36"],x.s)
B.kv=w(["a.m.","p.m."],x.s)
B.ce5=w(["\u1229\u12651","\u1229\u12652","\u1229\u12653","\u1229\u12654"],x.s)
B.cea=w(["\u0e81\u0ec8\u0ead\u0e99\u0e97\u0ec8\u0ebd\u0e87","\u0eab\u0ebc\u0eb1\u0e87\u0e97\u0ec8\u0ebd\u0e87"],x.s)
B.a8r=w(["jan.","febr.","m\xe1rc.","\xe1pr.","m\xe1j.","j\xfan.","j\xfal.","aug.","szept.","okt.","nov.","dec."],x.s)
B.a8s=w(["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"],x.s)
B.ced=w(["\u049b\u0430\u04a3\u0442\u0430\u0440","\u0430\u049b\u043f\u0430\u043d","\u043d\u0430\u0443\u0440\u044b\u0437","\u0441\u04d9\u0443\u0456\u0440","\u043c\u0430\u043c\u044b\u0440","\u043c\u0430\u0443\u0441\u044b\u043c","\u0448\u0456\u043b\u0434\u0435","\u0442\u0430\u043c\u044b\u0437","\u049b\u044b\u0440\u043a\u04af\u0439\u0435\u043a","\u049b\u0430\u0437\u0430\u043d","\u049b\u0430\u0440\u0430\u0448\u0430","\u0436\u0435\u043b\u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.EQ=w(["\u05d9\u05e0\u05d5\u05f3","\u05e4\u05d1\u05e8\u05f3","\u05de\u05e8\u05e5","\u05d0\u05e4\u05e8\u05f3","\u05de\u05d0\u05d9","\u05d9\u05d5\u05e0\u05d9","\u05d9\u05d5\u05dc\u05d9","\u05d0\u05d5\u05d2\u05f3","\u05e1\u05e4\u05d8\u05f3","\u05d0\u05d5\u05e7\u05f3","\u05e0\u05d5\u05d1\u05f3","\u05d3\u05e6\u05de\u05f3"],x.s)
B.cef=w(["Jan","Feb","Mar","Apr","May","June","July","Aug","Sept","Oct","Nov","Dec"],x.s)
B.cei=w(["1\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","2\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","3\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","4\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02"],x.s)
B.cej=w(["1\u0b2e \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","2\u0b5f \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","3\u0b5f \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","4\u0b30\u0b4d\u0b25 \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38"],x.s)
B.P_=w(["\u0642\u0628\u0644 \u0627\u0644\u0645\u064a\u0644\u0627\u062f","\u0645\u064a\u0644\u0627\u062f\u064a"],x.s)
B.ces=w(["J.-C. \u0272\u025b","ni J.-C."],x.s)
B.a8v=w(["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],x.s)
B.a8w=w(["zan","feb","mar","awi","m\u025b","zuw","zul","uti","s\u025bt","\u0254ku","now","des"],x.s)
B.ceK=w(["HH:mm:ss, zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.ER=w(["\u041d\u044f","\u0414\u0430","\u041c\u044f","\u041b\u0445","\u041f\u04af","\u0411\u0430","\u0411\u044f"],x.s)
B.ceO=w(["EEEE, y. 'gada' d. MMMM","y. 'gada' d. MMMM","y. 'gada' d. MMM","dd.MM.yy"],x.s)
B.a8F=w(["\u0d1e\u0d3e\u0d2f\u0d7c","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d7e","\u0d1a\u0d4a\u0d35\u0d4d\u0d35","\u0d2c\u0d41\u0d27\u0d7b","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d02","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f","\u0d36\u0d28\u0d3f"],x.s)
B.ceV=w(["sv\u0113td.","pirmd.","otrd.","tre\u0161d.","ceturtd.","piektd.","sestd."],x.s)
B.ceX=w(["\u0431.\u0437.\u0447.","\u0431.\u0437."],x.s)
B.a8G=w(["Sul","Lun","Meu.","Mer.","Yaou","Gwe.","Sad."],x.s)
B.cf_=w(["thg 1","thg 2","thg 3","thg 4","thg 5","thg 6","thg 7","thg 8","thg 9","thg 10","thg 11","thg 12"],x.s)
B.cf0=w(["pre nove ere","nove ere"],x.s)
B.a8H=w(["{1}{0}","{1}{0}","{1}{0}","{1}{0}"],x.s)
B.a8I=w(["Januari","Februari","Machi","Aprili","Mei","Juni","Julai","Agosti","Septemba","Oktoba","Novemba","Desemba"],x.s)
B.ES=w(["Linggo","Lunes","Martes","Miyerkules","Huwebes","Biyernes","Sabado"],x.s)
B.a8J=w(["Ionawr","Chwefror","Mawrth","Ebrill","Mai","Mehefin","Gorffennaf","Awst","Medi","Hydref","Tachwedd","Rhagfyr"],x.s)
B.a8K=w(["kari","nt\u025bn\u025b","tarata","araba","alamisa","juma","sibiri"],x.s)
B.cfh=w(["1. \u010det.","2. \u010det.","3. \u010det.","4. \u010det."],x.s)
B.P0=w(["av. J.-C.","ap. J.-C."],x.s)
B.a8M=w(["zzzz HH:mm:ss","z HH:mm:ss","HH:mm:ss","HH:mm"],x.s)
B.P1=w(["{1}\u060c {0}","{1}\u060c {0}","{1}\u060c {0}","{1}\u060c {0}"],x.s)
B.cfo=w(["\u0421","\u041b","\u0411","\u041a","\u0422","\u0427","\u041b","\u0421","\u0412","\u0416","\u041b","\u0413"],x.s)
B.a8N=w(["1-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","2-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","3-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","4-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.a8O=w(["xan.","feb.","mar.","abr.","maio","xu\xf1o","xul.","ago.","set.","out.","nov.","dec."],x.s)
B.cfr=w(["p.K.","mb.K."],x.s)
B.a8P=w(["Yak","Dush","Sesh","Chor","Pay","Jum","Shan"],x.s)
B.cfA=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.cfB=w(["\u0574.\u0569.\u0561.","\u0574.\u0569."],x.s)
B.cfD=w(["tremujori i par\xeb","tremujori i dyt\xeb","tremujori i tret\xeb","tremujori i kat\xebrt"],x.s)
B.cfI=w(["\u0a2a\u0a39\u0a3f\u0a32\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a26\u0a42\u0a1c\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a24\u0a40\u0a1c\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a1a\u0a4c\u0a25\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40"],x.s)
B.cfJ=w(["Telovolana voalohany","Telovolana faharoa","Telovolana fahatelo","Telovolana fahefatra"],x.s)
B.a8R=w(["\u0cad\u0cbe\u0ca8\u0cc1\u0cb5\u0cbe\u0cb0","\u0cb8\u0ccb\u0cae\u0cb5\u0cbe\u0cb0","\u0cae\u0c82\u0c97\u0cb3\u0cb5\u0cbe\u0cb0","\u0cac\u0cc1\u0ca7\u0cb5\u0cbe\u0cb0","\u0c97\u0cc1\u0cb0\u0cc1\u0cb5\u0cbe\u0cb0","\u0cb6\u0cc1\u0c95\u0ccd\u0cb0\u0cb5\u0cbe\u0cb0","\u0cb6\u0ca8\u0cbf\u0cb5\u0cbe\u0cb0"],x.s)
B.a8T=w(["S","M","D","W","D","V","S"],x.s)
B.cfT=w(["vm.","nm."],x.s)
B.a8V=w(["\u0a10","\u0a38\u0a4b","\u0a2e\u0a70","\u0a2c\u0a41\u0a71","\u0a35\u0a40","\u0a38\u0a3c\u0a41\u0a71","\u0a38\u0a3c"],x.s)
B.cfZ=w(["\u0c24\u0c4d\u0c30\u0c481","\u0c24\u0c4d\u0c30\u0c482","\u0c24\u0c4d\u0c30\u0c483","\u0c24\u0c4d\u0c30\u0c484"],x.s)
B.cg_=w(["1-ci kv.","2-ci kv.","3-c\xfc kv.","4-c\xfc kv."],x.s)
B.cg3=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","d/M/y"],x.s)
B.a8X=w(["Genver","C\u02bchwevrer","Meurzh","Ebrel","Mae","Mezheven","Gouere","Eost","Gwengolo","Here","Du","Kerzu"],x.s)
B.kw=w(["\u0627\u0644\u0623\u062d\u062f","\u0627\u0644\u0627\u062b\u0646\u064a\u0646","\u0627\u0644\u062b\u0644\u0627\u062b\u0627\u0621","\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621","\u0627\u0644\u062e\u0645\u064a\u0633","\u0627\u0644\u062c\u0645\u0639\u0629","\u0627\u0644\u0633\u0628\u062a"],x.s)
B.cg5=w(["antes de Cristo","despois de Cristo"],x.s)
B.P2=w(["EEEE d MMMM y","d MMMM y","d MMM y","d/M/yy"],x.s)
B.cg8=w(["th\xe1ng 1","th\xe1ng 2","th\xe1ng 3","th\xe1ng 4","th\xe1ng 5","th\xe1ng 6","th\xe1ng 7","th\xe1ng 8","th\xe1ng 9","th\xe1ng 10","th\xe1ng 11","th\xe1ng 12"],x.s)
B.cgc=w(["\u0d2c\u0d3f\u0d38\u0d3f","\u0d0e\u0d21\u0d3f"],x.s)
B.a8Z=w(["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ago","Sep","Okt","Nov","Des"],x.s)
B.a9_=w(["EEEE, d. MMMM y.","d. MMMM y.","d. M. y.","d. M. y."],x.s)
B.cgn=w(["J","F","M","E","M","J","J","A","S","O","N","D"],x.s)
B.cgp=w(["\u0554\u0580\u056b\u057d\u057f\u0578\u057d\u056b\u0581 \u0561\u057c\u0561\u057b","\u0554\u0580\u056b\u057d\u057f\u0578\u057d\u056b\u0581 \u0570\u0565\u057f\u0578"],x.s)
B.cgq=w(["EEEE \u062f y \u062f MMMM d","y MMMM d","y MMM d","y/M/d"],x.s)
B.dA_=new C.X("@catalogId","catalogId")
B.arz=new C.X("@metadata","metadata")
B.arx=new C.X("@accessibility","accessibility")
B.ary=new C.X("@checks","checks")
B.cgr=w([B.dA_,B.arz,B.arx,B.ary],x.m_)
B.cgs=w(["1-\u0448\u044b \u043a\u0432\u0430\u0440\u0442\u0430\u043b","2-\u0433\u0456 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","3-\u0446\u0456 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","4-\u0442\u044b \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.aRQ=new A.fK(0,9)
B.aRR=new A.fK(11,12)
B.aRT=new A.fK(14,8231)
B.aS1=new A.fK(8234,1114111)
B.cgt=w([B.aRQ,B.aRR,B.aRT,B.aS1],x.I)
B.cgu=w(["r.n.","i.n."],x.s)
B.a92=w(["I","F","M","A","M","I","I","A","S","O","N","D"],x.s)
B.cgv=w(["\u0698\u0627\u0646\u0648\u06cc\u0647\u0654","\u0641\u0648\u0631\u06cc\u0647\u0654","\u0645\u0627\u0631\u0633","\u0622\u0648\u0631\u06cc\u0644","\u0645\u0647\u0654","\u0698\u0648\u0626\u0646","\u0698\u0648\u0626\u06cc\u0647\u0654","\u0627\u0648\u062a","\u0633\u067e\u062a\u0627\u0645\u0628\u0631","\u0627\u06a9\u062a\u0628\u0631","\u0646\u0648\u0627\u0645\u0628\u0631","\u062f\u0633\u0627\u0645\u0628\u0631"],x.s)
B.P4=w(["\u0635","\u0645"],x.s)
B.cgD=w(["para Krishtit","mbas Krishtit"],x.s)
B.cgE=w(["PG","PTG"],x.s)
B.cgF=w(["sausis","vasaris","kovas","balandis","gegu\u017e\u0117","bir\u017eelis","liepa","rugpj\u016btis","rugs\u0117jis","spalis","lapkritis","gruodis"],x.s)
B.cgJ=w(["D","L","M","M","X","V","S"],x.s)
B.cgL=w(["N","P","W","\u015a","C","P","S"],x.s)
B.a97=w(["\u0b9e\u0bbe\u0baf\u0bbf\u0bb1\u0bc1","\u0ba4\u0bbf\u0b99\u0bcd\u0b95\u0bb3\u0bcd","\u0b9a\u0bc6\u0bb5\u0bcd\u0bb5\u0bbe\u0baf\u0bcd","\u0baa\u0bc1\u0ba4\u0ba9\u0bcd","\u0bb5\u0bbf\u0baf\u0bbe\u0bb4\u0ba9\u0bcd","\u0bb5\u0bc6\u0bb3\u0bcd\u0bb3\u0bbf","\u0b9a\u0ba9\u0bbf"],x.s)
B.cgM=w(["1-\u056b\u0576 \u0565\u057c\u0574\u057d.","2-\u0580\u0564 \u0565\u057c\u0574\u057d.","3-\u0580\u0564 \u0565\u057c\u0574\u057d.","4-\u0580\u0564 \u0565\u057c\u0574\u057d."],x.s)
B.a98=w(["Robo ya 1","Robo ya 2","Robo ya 3","Robo ya 4"],x.s)
B.cgU=w(["d MMMM y EEEE","d MMMM y","d MMM y","d.MM.y"],x.s)
B.cgW=w(["EEEE d. MMMM y","d. MMMM y","d. M. y","dd.MM.yy"],x.s)
B.a9a=w(["Y","F","M","A","M","I","I","A","S","O","N","D"],x.s)
B.a9c=w(["\u05dc\u05e4\u05e0\u05d4\u05f4\u05e1","\u05dc\u05e1\u05e4\u05d9\u05e8\u05d4"],x.s)
B.a9d=w(["KBZ","KBR","KST","KKN","KTN","KMK","KMS","KMN","KMW","KKM","KNK","KNB"],x.s)
B.a9e=w(["\uc77c\uc694\uc77c","\uc6d4\uc694\uc77c","\ud654\uc694\uc77c","\uc218\uc694\uc77c","\ubaa9\uc694\uc77c","\uae08\uc694\uc77c","\ud1a0\uc694\uc77c"],x.s)
B.aAM=new A.xa(1,"number")
B.aAN=new A.xa(3,"array")
B.aAO=new A.xa(4,"object")
B.ch5=w([B.te,B.aAM,B.B2,B.aAN,B.aAO,B.pR,B.Vq,B.o2],C.J("q<xa>"))
B.P6=w(["f\xf8r Kristus","etter Kristus"],x.s)
B.ch6=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd-MM-y"],x.s)
B.a9f=w(["\u13a4\u13c3","\u13a7\u13a6","\u13a0\u13c5","\u13a7\u13ec","\u13a0\u13c2","\u13d5\u13ad","\u13ab\u13f0","\u13a6\u13b6","\u13da\u13b5","\u13da\u13c2","\u13c5\u13d3","\u13a5\u13cd"],x.s)
B.a9h=w(["\u0540","\u0553","\u0544","\u0531","\u0544","\u0540","\u0540","\u0555","\u054d","\u0540","\u0546","\u0534"],x.s)
B.a9i=w(["\u0c06\u0c26\u0c3f","\u0c38\u0c4b\u0c2e","\u0c2e\u0c02\u0c17\u0c33","\u0c2c\u0c41\u0c27","\u0c17\u0c41\u0c30\u0c41","\u0c36\u0c41\u0c15\u0c4d\u0c30","\u0c36\u0c28\u0c3f"],x.s)
B.chb=w(["1ste kwartaal","2de kwartaal","3de kwartaal","4de kwartaal"],x.s)
B.che=w(["1. nelj\xe4nnes","2. nelj\xe4nnes","3. nelj\xe4nnes","4. nelj\xe4nnes"],x.s)
B.chi=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","y-MM-dd"],x.s)
B.dh=w(["Q1","Q2","Q3","Q4"],x.s)
B.a9j=w(["\u0d1c\u0d28\u0d41","\u0d2b\u0d46\u0d2c\u0d4d\u0d30\u0d41","\u0d2e\u0d3e\u0d7c","\u0d0f\u0d2a\u0d4d\u0d30\u0d3f","\u0d2e\u0d47\u0d2f\u0d4d","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42\u0d32\u0d48","\u0d13\u0d17","\u0d38\u0d46\u0d2a\u0d4d\u0d31\u0d4d\u0d31\u0d02","\u0d12\u0d15\u0d4d\u0d1f\u0d4b","\u0d28\u0d35\u0d02","\u0d21\u0d3f\u0d38\u0d02"],x.s)
B.a9k=w(["\u0e2d\u0e32","\u0e08","\u0e2d","\u0e1e","\u0e1e\u0e24","\u0e28","\u0e2a"],x.s)
B.chm=w(["v.C.","n.C."],x.s)
B.chp=w(["fyrir Krist","eftir Krist"],x.s)
B.chr=w(["Alohan\u2019i JK","Aorian\u2019i JK"],x.s)
B.aLg=new C.bt(0,D.ar,D.xx,D.Gw,32)
B.cht=w([B.aLg],x.V)
B.a9m=w(["U","O","M","A","M","E","U","A","I","U","A","A"],x.s)
B.chx=w(["J\xe4n.","Feb.","M\xe4rz","Apr.","Mai","Juni","Juli","Aug.","Sep.","Okt.","Nov.","Dez."],x.s)
B.chB=w(["QK","WK"],x.s)
B.a9n=w(["CN","T2","T3","T4","T5","T6","T7"],x.s)
B.a9o=w(["dum.","lun.","mar.","mie.","joi","vin.","s\xe2m."],x.s)
B.chD=w(["\u1325\u12cb\u1275","\u12a8\u1230\u12d3\u1275"],x.s)
B.chH=w(["\u0442\u04a3","\u0442\u043a"],x.s)
B.p5=w(["S","M","D","M","D","F","S"],x.s)
B.chU=w(["\u1015\u1011\u1019 \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1012\u102f\u1010\u102d\u101a \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1010\u1010\u102d\u101a \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1005\u1010\u102f\u1010\u1039\u1011 \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a"],x.s)
B.a9r=w(["\u10d8\u10d0\u10dc","\u10d7\u10d4\u10d1","\u10db\u10d0\u10e0","\u10d0\u10de\u10e0","\u10db\u10d0\u10d8","\u10d8\u10d5\u10dc","\u10d8\u10d5\u10da","\u10d0\u10d2\u10d5","\u10e1\u10d4\u10e5","\u10dd\u10e5\u10e2","\u10dc\u10dd\u10d4","\u10d3\u10d4\u10d9"],x.s)
B.vd=w(["januar","februar","mars","april","mai","juni","juli","august","september","oktober","november","desember"],x.s)
B.a9s=w(["\u1010","\u1010","\u1021","\u1017","\u1000","\u101e","\u1005"],x.s)
B.yH=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd/MM/y"],x.s)
B.chW=w(["R1","R2","R3","R4"],x.s)
B.a9v=w(["\u091c","\u092b\u093c","\u092e\u093e","\u0905","\u092e","\u091c\u0942","\u091c\u0941","\u0905","\u0938\u093f","\u0905","\u0928","\u0926\u093f"],x.s)
B.a9x=w(["\u0daf\u0dd4","\u0db1","\u0db8\u0dd0","\u0db6","\u0dc0\u0dd9","\u0db4\u0ddc","\u0d87","\u0db1\u0dd2","\u0db6\u0dd2","\u0dc0","\u0d89","\u0d8b"],x.s)
B.ci2=w(["RC","AD"],x.s)
B.a9y=w(["P","P","S","\xc7","P","C","C"],x.s)
B.cia=w(["priek\u0161p.","p\u0113cp."],x.s)
B.cid=w(["EEEE, dd MMMM, y","d MMMM, y","d MMM. y","dd.MM.yy"],x.s)
B.a9z=w(["sty","lut","mar","kwi","maj","cze","lip","sie","wrz","pa\u017a","lis","gru"],x.s)
B.a9A=w(["\u09a6\u09c7\u0993","\u09b8\u09cb\u09ae","\u09ae\u0999\u09cd\u0997\u09b2","\u09ac\u09c1\u09a7","\u09ac\u09c3\u09b9","\u09b6\u09c1\u0995\u09cd\u09f0","\u09b6\u09a8\u09bf"],x.s)
B.a9C=w(["S","P","O","T","C","P","S"],x.s)
B.a9D=w(["\u0642\u0628\u0644 \u0645\u0633\u06cc\u062d","\u0639\u06cc\u0633\u0648\u06cc"],x.s)
B.a9E=w(["Zen","Fev","Mar","Avr","Mai","Jug","Lui","Avo","Set","Otu","Nov","Dic"],x.s)
B.a9F=w(["J","V","M","A","M","J","J","A","S","O","N","D"],x.s)
B.cir=w(["\u0e95\u0ea11","\u0e95\u0ea12","\u0e95\u0ea13","\u0e95\u0ea14"],x.s)
B.ciy=w(["y. MMMM d., EEEE","y. MMMM d.","y. MMM d.","y. MM. dd."],x.s)
B.ciB=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u06d0\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a9H=w(["\u0c06\u0c26\u0c3f\u0c35\u0c3e\u0c30\u0c02","\u0c38\u0c4b\u0c2e\u0c35\u0c3e\u0c30\u0c02","\u0c2e\u0c02\u0c17\u0c33\u0c35\u0c3e\u0c30\u0c02","\u0c2c\u0c41\u0c27\u0c35\u0c3e\u0c30\u0c02","\u0c17\u0c41\u0c30\u0c41\u0c35\u0c3e\u0c30\u0c02","\u0c36\u0c41\u0c15\u0c4d\u0c30\u0c35\u0c3e\u0c30\u0c02","\u0c36\u0c28\u0c3f\u0c35\u0c3e\u0c30\u0c02"],x.s)
B.EU=w(["\u042f","\u0424","\u041c","\u0410","\u041c","\u0418","\u0418","\u0410","\u0421","\u041e","\u041d","\u0414"],x.s)
B.a9I=w(["V","H","K","Sze","Cs","P","Szo"],x.s)
B.ciF=w(["S1","S2","S3","S4"],x.s)
B.a9K=w(["\u091c\u093e","\u092b\u0947","\u092e\u093e","\u090f","\u092e\u0947","\u091c\u0942","\u091c\u0941","\u0911","\u0938","\u0911","\u0928\u094b","\u0921\u093f"],x.s)
B.a9L=w(["\u897f\u5143\u524d","\u897f\u5143"],x.s)
B.ciL=w(["SA","CH"],x.s)
B.a9O=w(["\u0436\u0435\u043a\u0448\u0435\u043c\u0431\u0438","\u0434\u04af\u0439\u0448\u04e9\u043c\u0431\u04af","\u0448\u0435\u0439\u0448\u0435\u043c\u0431\u0438","\u0448\u0430\u0440\u0448\u0435\u043c\u0431\u0438","\u0431\u0435\u0439\u0448\u0435\u043c\u0431\u0438","\u0436\u0443\u043c\u0430","\u0438\u0448\u0435\u043c\u0431\u0438"],x.s)
B.a9P=w(["\u043d\u0435\u0434\u0435\u043b\u0430","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0440\u0442\u043e\u043a","\u043f\u0435\u0442\u043e\u043a","\u0441\u0430\u0431\u043e\u0442\u0430"],x.s)
B.ciV=w(["SM1","SM2","SM3","SM4"],x.s)
B.a9R=w(["SM","M"],x.s)
B.a9S=w(["Jan","Feb","Mar","Apr","Mey","Jon","Jol","Aog","Sep","Okt","Nov","Des"],x.s)
B.a9T=w(["J","F","M","A","M","J","J","\xc1","S","O","N","D"],x.s)
B.cj_=w(["EEEE, y MMMM dd","y MMMM d","y MMM d","yyyy-MM-dd"],x.s)
B.eB=w(["1","2","3","4","5","6","7","8","9","10","11","12"],x.s)
B.a9U=w(["HH:mm:ss (zzzz)","HH:mm:ss (z)","HH:mm:ss","HH:mm"],x.s)
B.a9V=w(["\u0c1c","\u0c2b\u0c3f","\u0c2e\u0c3e","\u0c0f","\u0c2e\u0c47","\u0c1c\u0c42","\u0c1c\u0c41","\u0c06","\u0c38\u0c46","\u0c05","\u0c28","\u0c21\u0c3f"],x.s)
B.EV=w(["\u5468\u65e5","\u5468\u4e00","\u5468\u4e8c","\u5468\u4e09","\u5468\u56db","\u5468\u4e94","\u5468\u516d"],x.s)
B.a9W=w(["jan","feb","mrt","apr","mei","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.a9X=w(["\u0570\u0576\u057e","\u0583\u057f\u057e","\u0574\u0580\u057f","\u0561\u057a\u0580","\u0574\u0575\u057d","\u0570\u0576\u057d","\u0570\u056c\u057d","\u0585\u0563\u057d","\u057d\u0565\u057a","\u0570\u0578\u056f","\u0576\u0578\u0575","\u0564\u0565\u056f"],x.s)
B.cjf=w(["1el kwart","2ni kwart","3et kwart","4ba\u2019 kwart"],x.s)
B.i5=w(["T1","T2","T3","T4"],x.s)
B.a9Y=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.a9Z=w(["jan.","feb.","mar.","apr.","maj","jun.","jul.","aug.","sep.","okt.","nov.","dec."],x.s)
B.cjn=w(["TCN","SCN"],x.s)
B.aa_=w(["\u0930\u0935\u093f\u0935\u093e\u0930","\u0938\u094b\u092e\u0935\u093e\u0930","\u092e\u0902\u0917\u0933\u0935\u093e\u0930","\u092c\u0941\u0927\u0935\u093e\u0930","\u0917\u0941\u0930\u0941\u0935\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u0935\u093e\u0930","\u0936\u0928\u093f\u0935\u093e\u0930"],x.s)
B.cjs=w(["\u0a88\u0ab8\u0ab5\u0ac0\u0ab8\u0aa8 \u0aaa\u0ac2\u0ab0\u0acd\u0ab5\u0ac7","\u0a87\u0ab8\u0ab5\u0ac0\u0ab8\u0aa8"],x.s)
B.cjv=w(["y\u202f'\u043e\u043d\u044b' MMMM'\u044b\u043d' d, EEEE '\u0433\u0430\u0440\u0430\u0433'","y\u202f'\u043e\u043d\u044b' MMMM'\u044b\u043d' d","y\u202f'\u043e\u043d\u044b' MMM'\u044b\u043d' d","y.MM.dd"],x.s)
B.cjy=w(["TO","TK"],x.s)
B.cjF=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","dd.MM.y"],x.s)
B.aa2=w(["Sondag","Maandag","Dinsdag","Woensdag","Donderdag","Vrydag","Saterdag"],x.s)
B.ck5=w(["\u1014\u1036\u1014\u1000\u103a","\u100a\u1014\u1031"],x.s)
B.ck6=w(["lib\xf3so ya","nsima ya Y"],x.s)
B.i6=w(["h:mm:ss\u202fa zzzz","h:mm:ss\u202fa z","h:mm:ss\u202fa","h:mm\u202fa"],x.s)
B.aa8=w(["\u0b9c","\u0baa\u0bbf","\u0bae\u0bbe","\u0b8f","\u0bae\u0bc7","\u0b9c\u0bc2","\u0b9c\u0bc2","\u0b86","\u0b9a\u0bc6","\u0b85","\u0ba8","\u0b9f\u0bbf"],x.s)
B.aa9=w(["\u0d89\u0dbb\u0dd2\u0daf\u0dcf","\u0dc3\u0db3\u0dd4\u0daf\u0dcf","\u0d85\u0d9f\u0dc4\u0dbb\u0dd4\u0dc0\u0dcf\u0daf\u0dcf","\u0db6\u0daf\u0dcf\u0daf\u0dcf","\u0db6\u0dca\u200d\u0dbb\u0dc4\u0dc3\u0dca\u0db4\u0dad\u0dd2\u0db1\u0dca\u0daf\u0dcf","\u0dc3\u0dd2\u0d9a\u0dd4\u0dbb\u0dcf\u0daf\u0dcf","\u0dc3\u0dd9\u0db1\u0dc3\u0dd4\u0dbb\u0dcf\u0daf\u0dcf"],x.s)
B.aaa=w(["igandea","astelehena","asteartea","asteazkena","osteguna","ostirala","larunbata"],x.s)
B.aab=w(["nedelja","ponedeljak","utorak","sreda","\u010detvrtak","petak","subota"],x.s)
B.EW=w(["EEEE, d. MMMM y","d. MMMM y","dd.MM.y","dd.MM.yy"],x.s)
B.aad=w(["LP","P1","P2","P3","P4","P5","P6"],x.s)
B.aae=w(["\u0458\u0430\u043d\u0443\u0430\u0440\u0438","\u0444\u0435\u0432\u0440\u0443\u0430\u0440\u0438","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0458","\u0458\u0443\u043d\u0438","\u0458\u0443\u043b\u0438","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0432\u0440\u0438","\u043e\u043a\u0442\u043e\u043c\u0432\u0440\u0438","\u043d\u043e\u0435\u043c\u0432\u0440\u0438","\u0434\u0435\u043a\u0435\u043c\u0432\u0440\u0438"],x.s)
B.aag=w(["e","y","m","m","m","m","p"],x.s)
B.ckz=w(["1. kv.","2. kv.","3. kv.","4. kv."],x.s)
B.ckA=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd.MM.y"],x.s)
B.ckH=w(["1-\u0447\u0435\u0439.","2-\u0447\u0435\u0439.","3-\u0447\u0435\u0439.","4-\u0447\u0435\u0439."],x.s)
B.ckK=w(["J","F","M","A","M","\u0120","L","A","S","O","N","D"],x.s)
B.ckM=w(["\u0d9a\u0dcf\u0dbb\u0dca:1","\u0d9a\u0dcf\u0dbb\u0dca:2","\u0d9a\u0dcf\u0dbb\u0dca:3","\u0d9a\u0dcf\u0dbb\u0dca:4"],x.s)
B.aaj=w(["ISonto","UMsombuluko","ULwesibili","ULwesithathu","ULwesine","ULwesihlanu","UMgqibelo"],x.s)
B.aO5=new A.aFd()
B.aO6=new A.aFe()
B.ckX=w([B.aO5,B.aO6],C.J("q<Rz>"))
B.ckY=w(["\u03c0.\u03a7.","\u03bc.\u03a7."],x.s)
B.cl0=w(["\u0642.\u0645.","\u0645."],x.s)
B.aal=w(["\u1007","\u1016","\u1019","\u1027","\u1019","\u1007","\u1007","\u1029","\u1005","\u1021","\u1014","\u1012"],x.s)
B.Pd=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","d/M/yy"],x.s)
B.dAd=new C.X("true",!0)
B.dyq=new C.X("false",!1)
B.dzi=new C.X("null",null)
B.cl5=w([B.dAd,B.dyq,B.dzi],C.J("q<+(c,Q?)>"))
B.cl8=w(["dop.","pop."],x.s)
B.cl9=w(["1. nelj.","2. nelj.","3. nelj.","4. nelj."],x.s)
B.clb=w(["\u0441\u0442\u0443","\u043b\u044e\u0442","\u0441\u0430\u043a","\u043a\u0440\u0430","\u043c\u0430\u044f","\u0447\u044d\u0440","\u043b\u0456\u043f","\u0436\u043d\u0456","\u0432\u0435\u0440","\u043a\u0430\u0441","\u043b\u0456\u0441","\u0441\u043d\u0435"],x.s)
B.aao=w(["\u056f\u056b\u0580","\u0565\u0580\u056f","\u0565\u0580\u0584","\u0579\u0580\u0584","\u0570\u0576\u0563","\u0578\u0582\u0580","\u0577\u0562\u0569"],x.s)
B.aap=w(["\u09a6","\u09b8","\u09ae","\u09ac","\u09ac","\u09b6","\u09b6"],x.s)
B.clh=w(["\u1798\u17bb\u1793 \u1782.\u179f.","\u1782.\u179f."],x.s)
B.EX=w(["\u0458","\u0444","\u043c","\u0430","\u043c","\u0458","\u0458","\u0430","\u0441","\u043e","\u043d","\u0434"],x.s)
B.p6=w(["Lin","Lun","Mar","Miy","Huw","Biy","Sab"],x.s)
B.clk=w(["M\xd6","MS"],x.s)
B.aar=w(["\u0a1c\u0a28\u0a35\u0a30\u0a40","\u0a2b\u0a3c\u0a30\u0a35\u0a30\u0a40","\u0a2e\u0a3e\u0a30\u0a1a","\u0a05\u0a2a\u0a4d\u0a30\u0a48\u0a32","\u0a2e\u0a08","\u0a1c\u0a42\u0a28","\u0a1c\u0a41\u0a32\u0a3e\u0a08","\u0a05\u0a17\u0a38\u0a24","\u0a38\u0a24\u0a70\u0a2c\u0a30","\u0a05\u0a15\u0a24\u0a42\u0a2c\u0a30","\u0a28\u0a35\u0a70\u0a2c\u0a30","\u0a26\u0a38\u0a70\u0a2c\u0a30"],x.s)
B.c5=w(["HH:mm:ss zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.aau=w(["dom","lun","mar","mie","joi","vin","sab"],x.s)
B.cls=w(["a-raok Jezuz-Krist","goude Jezuz-Krist"],x.s)
B.clt=w(["\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0648\u0693\u0627\u0646\u062f\u06d0","\u0645."],x.s)
B.clx=w(["I kw.","II kw.","III kw.","IV kw."],x.s)
B.cly=w(["\u0399\u03b1\u03bd","\u03a6\u03b5\u03b2","\u039c\u03ac\u03c1","\u0391\u03c0\u03c1","\u039c\u03ac\u03b9","\u0399\u03bf\u03cd\u03bd","\u0399\u03bf\u03cd\u03bb","\u0391\u03cd\u03b3","\u03a3\u03b5\u03c0","\u039f\u03ba\u03c4","\u039d\u03bf\u03ad","\u0394\u03b5\u03ba"],x.s)
B.clA=w(["\u7b2c1\u56db\u534a\u671f","\u7b2c2\u56db\u534a\u671f","\u7b2c3\u56db\u534a\u671f","\u7b2c4\u56db\u534a\u671f"],x.s)
B.EY=w(["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"],x.s)
B.clG=w(["\u091c\u0928","\u092b\u0947\u092c","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932","\u0905\u0917","\u0938\u0947\u092a","\u0905\u0915\u094d\u091f\u094b","\u0928\u094b\u092d\u0947","\u0921\u093f\u0938\u0947"],x.s)
B.aay=w(["\u0a1c\u0a28","\u0a2b\u0a3c\u0a30","\u0a2e\u0a3e\u0a30\u0a1a","\u0a05\u0a2a\u0a4d\u0a30\u0a48","\u0a2e\u0a08","\u0a1c\u0a42\u0a28","\u0a1c\u0a41\u0a32\u0a3e","\u0a05\u0a17","\u0a38\u0a24\u0a70","\u0a05\u0a15\u0a24\u0a42","\u0a28\u0a35\u0a70","\u0a26\u0a38\u0a70"],x.s)
B.clL=w(["EEEE, d-MMMM, y","d-MMMM, y","d-MMM, y","dd/MM/yy"],x.s)
B.clM=w(["1a\xf1 trim.","2l trim.","3e trim.","4e trim."],x.s)
B.p7=w(["v. Chr.","n. Chr."],x.s)
B.aaz=w(["dom.","luns","mar.","m\xe9r.","xov.","ven.","s\xe1b."],x.s)
B.aaA=w(["zondag","maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag"],x.s)
B.aaC=w(["Kuartal ke-1","Kuartal ke-2","Kuartal ke-3","Kuartal ke-4"],x.s)
B.aaD=w(["\u043d\u044f\u0434\u0437\u0435\u043b\u044f","\u043f\u0430\u043d\u044f\u0434\u0437\u0435\u043b\u0430\u043a","\u0430\u045e\u0442\u043e\u0440\u0430\u043a","\u0441\u0435\u0440\u0430\u0434\u0430","\u0447\u0430\u0446\u0432\u0435\u0440","\u043f\u044f\u0442\u043d\u0456\u0446\u0430","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.cm5=w(["Yan","Fev","Mar","Apr","May","Iyn","Iyl","Avg","Sen","Okt","Noy","Dek"],x.s)
B.aaF=w(["\u0432\u0441","\u043f\u043d","\u0432\u0442","\u0441\u0440","\u0447\u0442","\u043f\u0442","\u0441\u0431"],x.s)
B.aaG=w(["\u13a4","\u13a7","\u13a0","\u13a7","\u13a0","\u13d5","\u13ab","\u13a6","\u13da","\u13da","\u13c5","\u13a5"],x.s)
B.cm8=w(["stycze\u0144","luty","marzec","kwiecie\u0144","maj","czerwiec","lipiec","sierpie\u0144","wrzesie\u0144","pa\u017adziernik","listopad","grudzie\u0144"],x.s)
B.EZ=w(["domenica","luned\xec","marted\xec","mercoled\xec","gioved\xec","venerd\xec","sabato"],x.s)
B.cmf=w(["Bh:mm:ss [zzzz]","Bh:mm:ss [z]","Bh:mm:ss","Bh:mm"],x.s)
B.aaI=w(["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"],x.s)
B.cmg=w(["a h\uc2dc m\ubd84 s\ucd08 zzzz","a h\uc2dc m\ubd84 s\ucd08 z","a h:mm:ss","a h:mm"],x.s)
B.aaJ=w(["\u0c9c\u0ca8\u0cb5\u0cb0\u0cbf","\u0cab\u0cc6\u0cac\u0ccd\u0cb0\u0cb5\u0cb0\u0cbf","\u0cae\u0cbe\u0cb0\u0ccd\u0c9a\u0ccd","\u0c8f\u0caa\u0ccd\u0cb0\u0cbf\u0cb2\u0ccd","\u0cae\u0cc7","\u0c9c\u0cc2\u0ca8\u0ccd","\u0c9c\u0cc1\u0cb2\u0cc8","\u0c86\u0c97\u0cb8\u0ccd\u0c9f\u0ccd","\u0cb8\u0cc6\u0caa\u0ccd\u0c9f\u0cc6\u0c82\u0cac\u0cb0\u0ccd","\u0c85\u0c95\u0ccd\u0c9f\u0ccb\u0cac\u0cb0\u0ccd","\u0ca8\u0cb5\u0cc6\u0c82\u0cac\u0cb0\u0ccd","\u0ca1\u0cbf\u0cb8\u0cc6\u0c82\u0cac\u0cb0\u0ccd"],x.s)
B.aaK=w(["\u067e\u06c1\u0644\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u062f\u0648\u0633\u0631\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u062a\u06cc\u0633\u0631\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u0686\u0648\u062a\u0647\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc"],x.s)
B.Pi=w(["\u0642.\u0645","\u0645"],x.s)
B.cmk=w(["x.","f.","m.","a.","m.","x.","x.","a.","s.","o.","n.","d."],x.s)
B.cmo=w(["tremujori I","tremujori II","tremujori III","tremujori IV"],x.s)
B.cms=w(["Su.","M.","Tu.","W.","Th.","F.","Sa."],x.s)
B.cmt=w(["\u0441\u0442\u0443\u0434\u0437\u0435\u043d\u044c","\u043b\u044e\u0442\u044b","\u0441\u0430\u043a\u0430\u0432\u0456\u043a","\u043a\u0440\u0430\u0441\u0430\u0432\u0456\u043a","\u043c\u0430\u0439","\u0447\u044d\u0440\u0432\u0435\u043d\u044c","\u043b\u0456\u043f\u0435\u043d\u044c","\u0436\u043d\u0456\u0432\u0435\u043d\u044c","\u0432\u0435\u0440\u0430\u0441\u0435\u043d\u044c","\u043a\u0430\u0441\u0442\u0440\u044b\u0447\u043d\u0456\u043a","\u043b\u0456\u0441\u0442\u0430\u043f\u0430\u0434","\u0441\u043d\u0435\u0436\u0430\u043d\u044c"],x.s)
B.aaM=w(["nedelja","ponedeljek","torek","sreda","\u010detrtek","petek","sobota"],x.s)
B.cmv=w(["Jn","Fr","Mz","Ap","Mj","\u0120n","Lj","Aw","St","Ob","Nv","D\u010b"],x.s)
B.aaO=w(["\u092a\u0939\u093f\u0932\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u0926\u094b\u0938\u094d\u0930\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u0924\u0947\u0938\u094d\u0930\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u091a\u094c\u0925\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915"],x.s)
B.aaP=w(["domingo","segunda","ter\xe7a","quarta","quinta","sexta","s\xe1bado"],x.s)
B.cmz=w(["pr. Kr.","po. Kr."],x.s)
B.cmA=w(["Sul","Llun","Maw","Mer","Iau","Gwen","Sad"],x.s)
B.vf=w(["1\uc6d4","2\uc6d4","3\uc6d4","4\uc6d4","5\uc6d4","6\uc6d4","7\uc6d4","8\uc6d4","9\uc6d4","10\uc6d4","11\uc6d4","12\uc6d4"],x.s)
B.cmF=w(["\u0441","\u043b","\u0431","\u043a","\u0442","\u0447","\u043b","\u0441","\u0432","\u0436","\u043b","\u0433"],x.s)
B.aaR=w(["a. C.","d. C."],x.s)
B.cmL=w(["1-ci kvartal","2-ci kvartal","3-c\xfc kvartal","4-c\xfc kvartal"],x.s)
B.cmO=w(["1st \u13a9\u13c4\u13d9\u13d7","2nd \u13a9\u13c4\u13d9\u13d7","3rd \u13a9\u13c4\u13d9\u13d7","4th \u13a9\u13c4\u13d9\u13d7"],x.s)
B.cmS=w(["\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0685\u062e\u0647 \u0648\u0693\u0627\u0646\u062f\u06d0","\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0685\u062e\u0647 \u0648\u0631\u0648\u0633\u062a\u0647"],x.s)
B.cmT=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/MM/yy"],x.s)
B.cn3=w(["\u0a88.\u0ab8.\u0aaa\u0ac2\u0ab0\u0acd\u0ab5\u0ac7","\u0a88.\u0ab8."],x.s)
B.aaV=w(["\u0698","\u0641","\u0645","\u0622","\u0645","\u0698","\u0698","\u0627","\u0633","\u0627","\u0646","\u062f"],x.s)
B.aaX=w(["GN","FB","M\xc7","AB","MG","JN","JL","AG","ST","OC","NV","DS"],x.s)
B.cni=w(["H:mm:ss '\u0447'. zzzz","H:mm:ss '\u0447'. z","H:mm:ss","H:mm"],x.s)
B.aaY=w(["Z","M","D","W","D","V","Z"],x.s)
B.cnm=w(["1. kvt.","2. kvt.","3. kvt.","4. kvt."],x.s)
B.cns=w(["\u0399\u03b1\u03bd\u03bf\u03c5\u03b1\u03c1\u03af\u03bf\u03c5","\u03a6\u03b5\u03b2\u03c1\u03bf\u03c5\u03b1\u03c1\u03af\u03bf\u03c5","\u039c\u03b1\u03c1\u03c4\u03af\u03bf\u03c5","\u0391\u03c0\u03c1\u03b9\u03bb\u03af\u03bf\u03c5","\u039c\u03b1\u0390\u03bf\u03c5","\u0399\u03bf\u03c5\u03bd\u03af\u03bf\u03c5","\u0399\u03bf\u03c5\u03bb\u03af\u03bf\u03c5","\u0391\u03c5\u03b3\u03bf\u03cd\u03c3\u03c4\u03bf\u03c5","\u03a3\u03b5\u03c0\u03c4\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5","\u039f\u03ba\u03c4\u03c9\u03b2\u03c1\u03af\u03bf\u03c5","\u039d\u03bf\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5","\u0394\u03b5\u03ba\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5"],x.s)
B.F0=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd/MM/y"],x.s)
B.ab_=w(["J","F","M","\xc1","M","J","J","A","Sz","O","N","D"],x.s)
B.ab0=w(["Sande","Orwokubanza","Orwakabiri","Orwakashatu","Orwakana","Orwakataano","Orwamukaaga"],x.s)
B.ab1=w(["\u043d\u0435\u0434\u0435\u043b\u044f","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u044f\u0434\u0430","\u0447\u0435\u0442\u0432\u044a\u0440\u0442\u044a\u043a","\u043f\u0435\u0442\u044a\u043a","\u0441\u044a\u0431\u043e\u0442\u0430"],x.s)
B.ab2=w(["\u09a6\u09c7\u0993\u09ac\u09be\u09f0","\u09b8\u09cb\u09ae\u09ac\u09be\u09f0","\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09f0","\u09ac\u09c1\u09a7\u09ac\u09be\u09f0","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09f0","\u09b6\u09c1\u0995\u09cd\u09f0\u09ac\u09be\u09f0","\u09b6\u09a8\u09bf\u09ac\u09be\u09f0"],x.s)
B.ab3=w(["hh:mm:ss a zzzz","hh:mm:ss a z","hh:mm:ss a","hh:mm a"],x.s)
B.cnS=w(["EEEE d. MMMM y","d. MMMM y","d. M. y","d. M. y"],x.s)
B.ab6=w(["duminic\u0103","luni","mar\u021bi","miercuri","joi","vineri","s\xe2mb\u0103t\u0103"],x.s)
B.ab7=w(["O","\u015e","M","N","M","H","T","A","E","E","K","A"],x.s)
B.cnY=w(["jan","feb","mar","apr","may","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.ab8=w(["\u044f\u043d\u0443","\u0444\u0435\u0432","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440","\u043c\u0430\u0439","\u044e\u043d\u0438","\u044e\u043b\u0438","\u0430\u0432\u0433","\u0441\u0435\u043f","\u043e\u043a\u0442","\u043d\u043e\u0435","\u0434\u0435\u043a"],x.s)
B.co0=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/M/y"],x.s)
B.co1=w(["\u03c0.\u03bc.","\u03bc.\u03bc."],x.s)
B.co4=w(["aC","dC"],x.s)
B.ab9=w(["\u0644\u0648\u0645\u0693\u06cd \u0631\u0628\u0639\u0647","\u06f2\u0645\u0647 \u0631\u0628\u0639\u0647","\u06f3\u0645\u0647 \u0631\u0628\u0639\u0647","\u06f4\u0645\u0647 \u0631\u0628\u0639\u0647"],x.s)
B.coh=w(["\u043c\u0430\u043d\u0430\u0439 \u044d\u0440\u0438\u043d\u0438\u0439 \u04e9\u043c\u043d\u04e9\u0445","\u043c\u0430\u043d\u0430\u0439 \u044d\u0440\u0438\u043d\u0438\u0439"],x.s)
B.F1=w(["\u05d9\u05d5\u05dd \u05e8\u05d0\u05e9\u05d5\u05df","\u05d9\u05d5\u05dd \u05e9\u05e0\u05d9","\u05d9\u05d5\u05dd \u05e9\u05dc\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e8\u05d1\u05d9\u05e2\u05d9","\u05d9\u05d5\u05dd \u05d7\u05de\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e9\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e9\u05d1\u05ea"],x.s)
B.mh=w(["a","p"],x.s)
B.F2=w(["\u0930","\u0938\u094b","\u092e\u0902","\u092c\u0941","\u0917\u0941","\u0936\u0941","\u0936"],x.s)
B.coB=w(["\u0d1e\u0d3e\u0d2f\u0d31\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d33\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d1a\u0d4a\u0d35\u0d4d\u0d35\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d2c\u0d41\u0d27\u0d28\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d36\u0d28\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a"],x.s)
B.Pm=w(["allOf","anyOf","oneOf"],x.s)
B.coJ=w(["allOf","anyOf","oneOf","not"],x.s)
B.coK=w(["allOf","anyOf","oneOf","prefixItems"],x.s)
B.jd=w(["am","pm"],x.s)
B.p9=w(["ene","feb","mar","abr","may","jun","jul","ago","sept","oct","nov","dic"],x.s)
B.cpi=w(["\u0a08. \u0a2a\u0a42.","\u0a38\u0a70\u0a28"],x.s)
B.abe=w(["\u0908\u0938\u093e \u092a\u0942\u0930\u094d\u0935","\u0938\u0928\u094d"],x.s)
B.cpl=w(["\u043f\u0440.\u0425\u0440.","\u0441\u043b.\u0425\u0440."],x.s)
B.abh=w(["januari","februari","mars","april","maj","juni","juli","augusti","september","oktober","november","december"],x.s)
B.abg=w(["\u10d8","\u10d7","\u10db","\u10d0","\u10db","\u10d8","\u10d8","\u10d0","\u10e1","\u10dd","\u10dc","\u10d3"],x.s)
B.cpv=w(["\u0434\u043f","\u043f\u043f"],x.s)
B.abj=w(["Pazar","Pazartesi","Sal\u0131","\xc7ar\u015famba","Per\u015fembe","Cuma","Cumartesi"],x.s)
B.cpE=w(["b","h"],x.s)
B.cpJ=w(["HH:mm:ss (zzzz)","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.cpN=w(["H\u6642mm\u5206ss\u79d2 zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cpQ=w(["properties","patternProperties","dependentSchemas","$defs"],x.s)
B.abk=w(["\u062c","\u0641","\u0645","\u0623","\u0645","\u062c","\u062c","\u0623","\u0633","\u0623","\u0646","\u062f"],x.s)
B.cpZ=w(["\u0996\u09cd\u09f0\u09c0\u09b7\u09cd\u099f\u09aa\u09c2\u09f0\u09cd\u09ac","\u0996\u09cd\u09f0\u09c0\u09b7\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.abl=w(["\u0412","\u041f","\u0412","\u0421","\u0427","\u041f","\u0421"],x.s)
B.cq7=w(["\u0d15\u0d4d\u0d30\u0d3f\u0d38\u0d4d\u200c\u0d24\u0d41\u0d35\u0d3f\u0d28\u0d4d \u0d2e\u0d41\u0d2e\u0d4d\u0d2a\u0d4d","\u0d06\u0d28\u0d4d\u0d28\u0d4b \u0d21\u0d4a\u0d2e\u0d3f\u0d28\u0d3f"],x.s)
B.cq9=w(["Explique isso de forma simples","Isso cai na OAB? Como cobram?","Me d\xea um exemplo pr\xe1tico","Qual a diferen\xe7a entre esses institutos?"],x.s)
B.abn=w(["\u0d1c","\u0d2b\u0d46","\u0d2e\u0d3e","\u0d0f","\u0d2e\u0d46","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42","\u0d13","\u0d38\u0d46","\u0d12","\u0d28","\u0d21\u0d3f"],x.s)
B.cqk=w(["enne Kristust","p\xe4rast Kristust"],x.s)
B.abr=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac\u09cd\u09f0\u09c1","\u09ae\u09be\u09f0\u09cd\u099a","\u098f\u09aa\u09cd\u09f0\u09bf\u09b2","\u09ae\u09c7\u2019","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997","\u099b\u09c7\u09aa\u09cd\u09a4\u09c7","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09f1\u09c7","\u09a1\u09bf\u099a\u09c7"],x.s)
B.abs=w(["\u0b30\u0b2c\u0b3f","\u0b38\u0b4b\u0b2e","\u0b2e\u0b19\u0b4d\u0b17\u0b33","\u0b2c\u0b41\u0b27","\u0b17\u0b41\u0b30\u0b41","\u0b36\u0b41\u0b15\u0b4d\u0b30","\u0b36\u0b28\u0b3f"],x.s)
B.cqt=w(["eKr.","jKr."],x.s)
B.je=w(["h:mm:ss a zzzz","h:mm:ss a z","h:mm:ss a","h:mm a"],x.s)
B.crd=w(["KWOTA 1","KWOTA 2","KWOTA 3","KWOTA 4"],x.s)
B.Pr=w(["EEEE\u060c d MMMM y","d MMMM y","dd\u200f/MM\u200f/y","d\u200f/M\u200f/y"],x.s)
B.mi=w(["dom","lun","mar","mi\xe9","jue","vie","s\xe1b"],x.s)
B.crZ=w(["EEEE, d. MMMM y.","d. MMMM y.","d. MMM y.","d. M. y."],x.s)
B.cs0=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d.MM.y"],x.s)
B.cs6=w(["EEEE dd MMMM y","dd MMMM y","dd MMM y","y-MM-dd"],x.s)
B.abx=w(["Y","D","S","C","P","J","S"],x.s)
B.aby=w(["\u0a10\u0a24\u0a35\u0a3e\u0a30","\u0a38\u0a4b\u0a2e\u0a35\u0a3e\u0a30","\u0a2e\u0a70\u0a17\u0a32\u0a35\u0a3e\u0a30","\u0a2c\u0a41\u0a71\u0a27\u0a35\u0a3e\u0a30","\u0a35\u0a40\u0a30\u0a35\u0a3e\u0a30","\u0a38\u0a3c\u0a41\u0a71\u0a15\u0a30\u0a35\u0a3e\u0a30","\u0a38\u0a3c\u0a28\u0a40\u0a35\u0a3e\u0a30"],x.s)
B.F4=w(["\u05d9\u05e0\u05d5\u05d0\u05e8","\u05e4\u05d1\u05e8\u05d5\u05d0\u05e8","\u05de\u05e8\u05e5","\u05d0\u05e4\u05e8\u05d9\u05dc","\u05de\u05d0\u05d9","\u05d9\u05d5\u05e0\u05d9","\u05d9\u05d5\u05dc\u05d9","\u05d0\u05d5\u05d2\u05d5\u05e1\u05d8","\u05e1\u05e4\u05d8\u05de\u05d1\u05e8","\u05d0\u05d5\u05e7\u05d8\u05d5\u05d1\u05e8","\u05e0\u05d5\u05d1\u05de\u05d1\u05e8","\u05d3\u05e6\u05de\u05d1\u05e8"],x.s)
B.abA=w(["\u7b2c\u4e00\u5b63\u5ea6","\u7b2c\u4e8c\u5b63\u5ea6","\u7b2c\u4e09\u5b63\u5ea6","\u7b2c\u56db\u5b63\u5ea6"],x.s)
B.csB=w(["Sul","Llun","Maw","Mer","Iau","Gwe","Sad"],x.s)
B.F5=w(["\u06cc\u06a9\u0634\u0646\u0628\u0647","\u062f\u0648\u0634\u0646\u0628\u0647","\u0633\u0647\u200c\u0634\u0646\u0628\u0647","\u0686\u0647\u0627\u0631\u0634\u0646\u0628\u0647","\u067e\u0646\u062c\u0634\u0646\u0628\u0647","\u062c\u0645\u0639\u0647","\u0634\u0646\u0628\u0647"],x.s)
B.csU=w(["\u0b16\u0b4d\u0b30\u0b40\u0b37\u0b4d\u0b1f\u0b2a\u0b42\u0b30\u0b4d\u0b2c","\u0b16\u0b4d\u0b30\u0b40\u0b37\u0b4d\u0b1f\u0b3e\u0b2c\u0b4d\u0b26"],x.s)
B.abC=w(["\u039a","\u0394","\u03a4","\u03a4","\u03a0","\u03a0","\u03a3"],x.s)
B.ctj=w(["1\xba","2\xba","3\xba","4\xba","5\xba"],x.s)
B.abE=w(["nede\u013ea","pondelok","utorok","streda","\u0161tvrtok","piatok","sobota"],x.s)
B.abF=w(["Ahd","Isn","Sel","Rab","Kha","Jum","Sab"],x.s)
B.abG=w(["ned\u011ble","pond\u011bl\xed","\xfater\xfd","st\u0159eda","\u010dtvrtek","p\xe1tek","sobota"],x.s)
B.ctr=w(["H:mm:ss (zzzz)","H:mm:ss (z)","HH:mm:ss","HH:mm"],x.s)
B.ctx=w(["eKr","pKr"],x.s)
B.ctz=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","d/M/y"],x.s)
B.ctD=w(["sunnuntai","maanantai","tiistai","keskiviikko","torstai","perjantai","lauantai"],x.s)
B.F6=w(["\u65e5","\u6708","\u706b","\u6c34","\u6728","\u91d1","\u571f"],x.s)
B.abL=w(["Ian.","Pep.","Mal.","\u02bbAp.","Mei","Iun.","Iul.","\u02bbAu.","Kep.","\u02bbOk.","Now.","Kek."],x.s)
B.ctT=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","dd.MM.yy"],x.s)
B.abM=w(["S","M","\xde","M","F","F","L"],x.s)
B.cua=w([],x.u)
B.aF=w([],x.w)
B.cu6=w([],x.Q)
B.cus=w([],C.J("q<i6<0&,j2>>"))
B.cu9=w([],C.J("q<dYk>"))
B.mj=w([],x.I)
B.abR=w([],x.jO)
B.abQ=w([],C.J("q<D5>"))
B.cu7=w([],x.iK)
B.F7=w([],x.d)
B.abP=w([],C.J("q<j3<0&>>"))
B.cub=w([],C.J("q<+(p,C)>"))
B.cv4=w(["H \u0e19\u0e32\u0e2c\u0e34\u0e01\u0e32 mm \u0e19\u0e32\u0e17\u0e35 ss \u0e27\u0e34\u0e19\u0e32\u0e17\u0e35 zzzz","H \u0e19\u0e32\u0e2c\u0e34\u0e01\u0e32 mm \u0e19\u0e32\u0e17\u0e35 ss \u0e27\u0e34\u0e19\u0e32\u0e17\u0e35 z","HH:mm:ss","HH:mm"],x.s)
B.yP=w(["EEEE, d MMMM, y","d MMMM, y","d MMM, y","d/M/yy"],x.s)
B.Fq=w(["\u0b1c\u0b3e\u0b28\u0b41\u0b06\u0b30\u0b40","\u0b2b\u0b47\u0b2c\u0b43\u0b06\u0b30\u0b40","\u0b2e\u0b3e\u0b30\u0b4d\u0b1a\u0b4d\u0b1a","\u0b05\u0b2a\u0b4d\u0b30\u0b47\u0b32","\u0b2e\u0b07","\u0b1c\u0b41\u0b28","\u0b1c\u0b41\u0b32\u0b3e\u0b07","\u0b05\u0b17\u0b37\u0b4d\u0b1f","\u0b38\u0b47\u0b2a\u0b4d\u0b1f\u0b47\u0b2e\u0b4d\u0b2c\u0b30","\u0b05\u0b15\u0b4d\u0b1f\u0b4b\u0b2c\u0b30","\u0b28\u0b2d\u0b47\u0b2e\u0b4d\u0b2c\u0b30","\u0b21\u0b3f\u0b38\u0b47\u0b2e\u0b4d\u0b2c\u0b30"],x.s)
B.acv=w(["diumenge","dilluns","dimarts","dimecres","dijous","divendres","dissabte"],x.s)
B.acw=w(["die","h\xebn","mar","m\xebr","enj","pre","sht"],x.s)
B.cvj=w(["przed nasz\u0105 er\u0105","naszej ery"],x.s)
B.cvk=w(["\u0406 \u0442\u049b\u0441.","\u0406\u0406 \u0442\u049b\u0441.","\u0406\u0406\u0406 \u0442\u049b\u0441.","IV \u0442\u049b\u0441."],x.s)
B.acx=w(["\u0c9c\u0ca8","\u0cab\u0cc6\u0cac\u0ccd\u0cb0","\u0cae\u0cbe\u0cb0\u0ccd\u0c9a\u0ccd","\u0c8f\u0caa\u0ccd\u0cb0\u0cbf","\u0cae\u0cc7","\u0c9c\u0cc2\u0ca8\u0ccd","\u0c9c\u0cc1\u0cb2\u0cc8","\u0c86\u0c97","\u0cb8\u0cc6\u0caa\u0ccd\u0c9f\u0cc6\u0c82","\u0c85\u0c95\u0ccd\u0c9f\u0ccb","\u0ca8\u0cb5\u0cc6\u0c82","\u0ca1\u0cbf\u0cb8\u0cc6\u0c82"],x.s)
B.Fr=w(["\u064a","\u0641","\u0645","\u0623","\u0648","\u0646","\u0644","\u063a","\u0633","\u0643","\u0628","\u062f"],x.s)
B.PS=w(["jan.","feb.","mars","apr.","mai","juni","juli","aug.","sep.","okt.","nov.","des."],x.s)
B.acy=w(["\u0930\u0935\u093f","\u0938\u094b\u092e","\u092e\u0902\u0917\u0933","\u092c\u0941\u0927","\u0917\u0941\u0930\u0941","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.PT=w(["avant J\xe9sus-Christ","apr\xe8s J\xe9sus-Christ"],x.s)
B.cvp=w(["EEEE d MMMM y","d MMMM y","d MMM y","d/M/y"],x.s)
B.acz=w(["Januar","Februar","M\xe4rz","April","Mai","Juni","Juli","Auguscht","Sept\xe4mber","Oktoober","Nov\xe4mber","Dez\xe4mber"],x.s)
B.acA=w(["\u13a4\u13be\u13d9\u13d3\u13c6\u13cd\u13ac","\u13a4\u13be\u13d9\u13d3\u13c9\u13c5\u13af","\u13d4\u13b5\u13c1\u13a2\u13a6","\u13e6\u13a2\u13c1\u13a2\u13a6","\u13c5\u13a9\u13c1\u13a2\u13a6","\u13e7\u13be\u13a9\u13b6\u13cd\u13d7","\u13a4\u13be\u13d9\u13d3\u13c8\u13d5\u13be"],x.s)
B.Fs=w(["HH.mm.ss zzzz","HH.mm.ss z","HH.mm.ss","HH.mm"],x.s)
B.cvu=w(["pirms m\u016bsu \u0113ras","m\u016bsu \u0113r\u0101"],x.s)
B.acB=w(["yan","fbl","msi","apl","mai","yun","yul","agt","stb","\u0254tb","nvb","dsb"],x.s)
B.PU=w(["H:mm:ss (zzzz)","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cvw=w(["\u043f. \u043d. \u0435.","\u043d. \u0435."],x.s)
B.PV=w(["So","Mo","Di","Mi","Do","Fr","Sa"],x.s)
B.acC=w(["\u1303\u1295\u12cb\u122a","\u134c\u1265\u1229\u12cb\u122a","\u121b\u122d\u127d","\u12a4\u1355\u122a\u120d","\u121c\u12ed","\u1301\u1295","\u1301\u120b\u12ed","\u12a6\u1308\u1235\u1275","\u1234\u1355\u1274\u121d\u1260\u122d","\u12a6\u12ad\u1276\u1260\u122d","\u1296\u126c\u121d\u1260\u122d","\u12f2\u1234\u121d\u1260\u122d"],x.s)
B.acD=w(["sun.","m\xe1n.","\xferi.","mi\xf0.","fim.","f\xf6s.","lau."],x.s)
B.cvF=w(["{1} - {0}","{1} - {0}","{1}, {0}","{1}, {0}"],x.s)
B.acE=w(["EEEE d MMMM y","d MMMM y","d MMM y","y-MM-dd"],x.s)
B.acF=w(["sekmadienis","pirmadienis","antradienis","tre\u010diadienis","ketvirtadienis","penktadienis","\u0161e\u0161tadienis"],x.s)
B.cvP=w(["HH:mm:ss v","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.cvY=w(["fm","em"],x.s)
B.acH=w(["\u0458\u0430\u043d\u0443\u0430\u0440","\u0444\u0435\u0431\u0440\u0443\u0430\u0440","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0458","\u0458\u0443\u043d","\u0458\u0443\u043b","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0431\u0430\u0440","\u043e\u043a\u0442\u043e\u0431\u0430\u0440","\u043d\u043e\u0432\u0435\u043c\u0431\u0430\u0440","\u0434\u0435\u0446\u0435\u043c\u0431\u0430\u0440"],x.s)
B.acI=w(["kar","nt\u025b","tar","ara","ala","jum","sib"],x.s)
B.cwc=w(["\u0642.\u0638.","\u0628.\u0638."],x.s)
B.cwf=w(["h:mm:ss\u202fa, zzzz","h:mm:ss\u202fa, z","h:mm:ss\u202fa","h:mm\u202fa"],x.s)
B.vk=w(["dim.","lun.","mar.","mer.","jeu.","ven.","sam."],x.s)
B.Ft=w(["\u062c\u0627\u0646\u0641\u064a","\u0641\u064a\u0641\u0631\u064a","\u0645\u0627\u0631\u0633","\u0623\u0641\u0631\u064a\u0644","\u0645\u0627\u064a","\u062c\u0648\u0627\u0646","\u062c\u0648\u064a\u0644\u064a\u0629","\u0623\u0648\u062a","\u0633\u0628\u062a\u0645\u0628\u0631","\u0623\u0643\u062a\u0648\u0628\u0631","\u0646\u0648\u0641\u0645\u0628\u0631","\u062f\u064a\u0633\u0645\u0628\u0631"],x.s)
B.vl=w(["\u516c\u5143\u524d","\u516c\u5143"],x.s)
B.cwE=w(["1T","2T","3T","4T"],x.s)
B.acN=w(["\u043d\u0435\u0434\u0435\u0459\u0430","\u043f\u043e\u043d\u0435\u0434\u0435\u0459\u0430\u043a","\u0443\u0442\u043e\u0440\u0430\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0440\u0442\u0430\u043a","\u043f\u0435\u0442\u0430\u043a","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.cwK=w(["g","a"],x.s)
B.cx2=w(["\u12d3/\u12d3","\u12d3/\u121d"],x.s)
B.cxb=w(["dop.","odp."],x.s)
B.cxs=w(["y-'\u0436'., d-MMMM, EEEE","y-'\u0436'., d-MMMM","y-'\u0436'., d-MMM","d/M/yy"],x.s)
B.acQ=w(["I","Ch","M","E","M","M","G","A","M","H","T","Rh"],x.s)
B.acR=w(["\u044f","\u0444","\u043c","\u0430","\u043c","\u044e","\u044e","\u0430","\u0441","\u043e","\u043d","\u0434"],x.s)
B.cxA=w(["chwarter 1af","2il chwarter","3ydd chwarter","4ydd chwarter"],x.s)
B.acT=w(["\u09b0\u09ac\u09bf\u09ac\u09be\u09b0","\u09b8\u09cb\u09ae\u09ac\u09be\u09b0","\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09b0","\u09ac\u09c1\u09a7\u09ac\u09be\u09b0","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09b0","\u09b6\u09c1\u0995\u09cd\u09b0\u09ac\u09be\u09b0","\u09b6\u09a8\u09bf\u09ac\u09be\u09b0"],x.s)
B.acU=w(["\u099c\u09be","\u09ab\u09c7","\u09ae\u09be","\u098f","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1","\u0986","\u09b8\u09c7","\u0985","\u09a8","\u09a1\u09bf"],x.s)
B.cxH=w(["Tr\u01b0\u1edbc Ch\xfaa Gi\xe1ng Sinh","Sau C\xf4ng Nguy\xean"],x.s)
B.cxI=w(["1\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","2\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","3\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","4\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf"],x.s)
B.bu=w(["J","F","M","A","M","J","J","A","S","O","N","D"],x.s)
B.cxN=w(["I k.","II k.","III k.","IV k."],x.s)
B.cxO=w(["\u092a\u094d\u0930\u0925\u092e \u0924\u093f\u092e\u093e\u0939\u0940","\u0926\u094d\u0935\u093f\u0924\u0940\u092f \u0924\u093f\u092e\u093e\u0939\u0940","\u0924\u0943\u0924\u0940\u092f \u0924\u093f\u092e\u093e\u0939\u0940","\u091a\u0924\u0941\u0930\u094d\u0925 \u0924\u093f\u092e\u093e\u0939\u0940"],x.s)
B.acW=w(["7","1","2","3","4","5","6"],x.s)
B.cxR=w(["p.n.e.","n.e."],x.s)
B.cxU=w(["\u0e81\u0ec8\u0ead\u0e99\u0e84\u0ea3\u0eb4\u0e94\u0eaa\u0eb1\u0e81\u0e81\u0eb0\u0ea5\u0eb2\u0e94","\u0e84\u0ea3\u0eb4\u0e94\u0eaa\u0eb1\u0e81\u0e81\u0eb0\u0ea5\u0eb2\u0e94"],x.s)
B.acX=w(["\u0cad\u0cbe\u0ca8\u0cc1","\u0cb8\u0ccb\u0cae","\u0cae\u0c82\u0c97\u0cb3","\u0cac\u0cc1\u0ca7","\u0c97\u0cc1\u0cb0\u0cc1","\u0cb6\u0cc1\u0c95\u0ccd\u0cb0","\u0cb6\u0ca8\u0cbf"],x.s)
B.cxV=w(["\u10eb\u10d5. \u10ec.","\u10d0\u10ee. \u10ec."],x.s)
B.cxY=w(["\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09aa\u09c2\u09b0\u09cd\u09ac","\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.acZ=w(["\u0ab0\u0ab5\u0abf","\u0ab8\u0acb\u0aae","\u0aae\u0a82\u0a97\u0ab3","\u0aac\u0ac1\u0aa7","\u0a97\u0ac1\u0ab0\u0ac1","\u0ab6\u0ac1\u0a95\u0acd\u0ab0","\u0ab6\u0aa8\u0abf"],x.s)
B.cy0=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y/MM/dd","y/MM/dd"],x.s)
B.ad_=w(["\u1303","\u134c","\u121b","\u12a4","\u121c","\u1301","\u1301","\u12a6","\u1234","\u12a6","\u1296","\u12f2"],x.s)
B.cy1=w(["EEEE, d MMMM, y","d MMMM, y","dd-MM-y","d-M-y"],x.s)
B.cy3=w(["zzzz h:mm:ss a","z h:mm:ss a","h:mm:ss a","h:mm a"],x.s)
B.cy4=w(["\u0570\u0578\u0582\u0576\u057e\u0561\u0580","\u0583\u0565\u057f\u0580\u057e\u0561\u0580","\u0574\u0561\u0580\u057f","\u0561\u057a\u0580\u056b\u056c","\u0574\u0561\u0575\u056b\u057d","\u0570\u0578\u0582\u0576\u056b\u057d","\u0570\u0578\u0582\u056c\u056b\u057d","\u0585\u0563\u0578\u057d\u057f\u0578\u057d","\u057d\u0565\u057a\u057f\u0565\u0574\u0562\u0565\u0580","\u0570\u0578\u056f\u057f\u0565\u0574\u0562\u0565\u0580","\u0576\u0578\u0575\u0565\u0574\u0562\u0565\u0580","\u0564\u0565\u056f\u057f\u0565\u0574\u0562\u0565\u0580"],x.s)
B.ad0=w(["bazar","bazar ert\u0259si","\xe7\u0259r\u015f\u0259nb\u0259 ax\u015fam\u0131","\xe7\u0259r\u015f\u0259nb\u0259","c\xfcm\u0259 ax\u015fam\u0131","c\xfcm\u0259","\u015f\u0259nb\u0259"],x.s)
B.cyu=w(["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"],x.s)
B.ad1=w(["\u0c1c\u0c28\u0c35\u0c30\u0c3f","\u0c2b\u0c3f\u0c2c\u0c4d\u0c30\u0c35\u0c30\u0c3f","\u0c2e\u0c3e\u0c30\u0c4d\u0c1a\u0c3f","\u0c0f\u0c2a\u0c4d\u0c30\u0c3f\u0c32\u0c4d","\u0c2e\u0c47","\u0c1c\u0c42\u0c28\u0c4d","\u0c1c\u0c41\u0c32\u0c48","\u0c06\u0c17\u0c38\u0c4d\u0c1f\u0c41","\u0c38\u0c46\u0c2a\u0c4d\u0c1f\u0c46\u0c02\u0c2c\u0c30\u0c4d","\u0c05\u0c15\u0c4d\u0c1f\u0c4b\u0c2c\u0c30\u0c4d","\u0c28\u0c35\u0c02\u0c2c\u0c30\u0c4d","\u0c21\u0c3f\u0c38\u0c46\u0c02\u0c2c\u0c30\u0c4d"],x.s)
B.cyF=w(["y MMMM d EEEE","y MMMM d","y MMM d","d/M/yy"],x.s)
B.ad2=w(["j","sh","m","p","m","q","k","g","sh","t","n","dh"],x.s)
B.cyH=w(["\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0627\u0648\u0644","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u062f\u0648\u0645","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0633\u0648\u0645","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0686\u0647\u0627\u0631\u0645"],x.s)
B.ad3=w(["\u12a5\u1211\u12f5","\u1230\u129e","\u121b\u12ad\u1230","\u1228\u1261\u12d5","\u1210\u1219\u1235","\u12d3\u122d\u1265","\u1245\u12f3\u121c"],x.s)
B.ad5=w(["\u043d\u0435\u0434\u0456\u043b\u044f","\u043f\u043e\u043d\u0435\u0434\u0456\u043b\u043e\u043a","\u0432\u0456\u0432\u0442\u043e\u0440\u043e\u043a","\u0441\u0435\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0435\u0440","\u043f\u02bc\u044f\u0442\u043d\u0438\u0446\u044f","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.cyO=w(["a-raok J.K.","goude J.K."],x.s)
B.ad6=w(["\u0a1c","\u0a2b\u0a3c","\u0a2e\u0a3e","\u0a05","\u0a2e","\u0a1c\u0a42","\u0a1c\u0a41","\u0a05","\u0a38","\u0a05","\u0a28","\u0a26"],x.s)
B.ad7=w(["Son","Mso","Bil","Tha","Sin","Hla","Mgq"],x.s)
B.ad9=w(["jan","feb","mar","apr","maj","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.adb=w(["\u091c\u093e\u0928\u0947","\u092b\u0947\u092c\u094d\u0930\u0941","\u092e\u093e\u0930\u094d\u091a","\u090f\u092a\u094d\u0930\u093f","\u092e\u0947","\u091c\u0942\u0928","\u091c\u0941\u0932\u0948","\u0911\u0917","\u0938\u092a\u094d\u091f\u0947\u0902","\u0911\u0915\u094d\u091f\u094b","\u0928\u094b\u0935\u094d\u0939\u0947\u0902","\u0921\u093f\u0938\u0947\u0902"],x.s)
B.adc=w(["\u099c\u09be\u09a8\u09c1\u09af\u09bc\u09be\u09b0\u09bf","\u09ab\u09c7\u09ac\u09cd\u09b0\u09c1\u09af\u09bc\u09be\u09b0\u09bf","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b8\u09cd\u099f","\u09b8\u09c7\u09aa\u09cd\u099f\u09c7\u09ae\u09cd\u09ac\u09b0","\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09b0","\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","\u09a1\u09bf\u09b8\u09c7\u09ae\u09cd\u09ac\u09b0"],x.s)
B.cyS=w(["\u0996\u09cd\u09f0\u09c0\u0983 \u09aa\u09c2\u0983","\u0996\u09cd\u09f0\u09c0\u0983"],x.s)
B.Fw=w(["\u05d9\u05d5\u05dd \u05d0\u05f3","\u05d9\u05d5\u05dd \u05d1\u05f3","\u05d9\u05d5\u05dd \u05d2\u05f3","\u05d9\u05d5\u05dd \u05d3\u05f3","\u05d9\u05d5\u05dd \u05d4\u05f3","\u05d9\u05d5\u05dd \u05d5\u05f3","\u05e9\u05d1\u05ea"],x.s)
B.cyW=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d.M.yy"],x.s)
B.ade=w(["Jan.","Feb.","M\xe4rz","Apr.","Mai","Juni","Juli","Aug.","Sept.","Okt.","Nov.","Dez."],x.s)
B.adf=w(["Sunntig","M\xe4\xe4ntig","Ziischtig","Mittwuch","Dunschtig","Friitig","Samschtig"],x.s)
B.cz0=w(["pred Kristusom","po Kristusu"],x.s)
B.cz6=w(["id","component"],x.s)
B.adg=w(["ianuarie","februarie","martie","aprilie","mai","iunie","iulie","august","septembrie","octombrie","noiembrie","decembrie"],x.s)
B.Fx=w(["\u043d","\u043f","\u0432","\u0441","\u0447","\u043f","\u0441"],x.s)
B.czt=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u17d0\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0\u179f\u17d2\u1794\u178f\u17b7\u17cd","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.adi=w(["yan","fev","mar","apr","may","iyn","iyl","avq","sen","okt","noy","dek"],x.s)
B.Fy=w(["\u0daf\u0dd4\u0dbb\u0dd4\u0dad\u0dd4","\u0db1\u0dc0\u0db8\u0dca","\u0db8\u0dd0\u0daf\u0dd2\u0db1\u0dca","\u0db6\u0d9a\u0dca","\u0dc0\u0dd9\u0dc3\u0d9a\u0dca","\u0db4\u0ddc\u0dc3\u0ddc\u0db1\u0dca","\u0d87\u0dc3\u0dc5","\u0db1\u0dd2\u0d9a\u0dd2\u0dab\u0dd2","\u0db6\u0dd2\u0db1\u0dbb","\u0dc0\u0db4\u0dca","\u0d89\u0dbd\u0dca","\u0d8b\u0db3\u0dd4\u0dc0\u0db4\u0dca"],x.s)
B.czE=w(["H \u0ec2\u0ea1\u0e87 m \u0e99\u0eb2\u0e97\u0eb5 ss \u0ea7\u0eb4\u0e99\u0eb2\u0e97\u0eb5 zzzz","H \u0ec2\u0ea1\u0e87 m \u0e99\u0eb2\u0e97\u0eb5 ss \u0ea7\u0eb4\u0e99\u0eb2\u0e97\u0eb5 z","H:mm:ss","H:mm"],x.s)
B.adj=w(["\u0b9e\u0bbe\u0baf\u0bbf.","\u0ba4\u0bbf\u0b99\u0bcd.","\u0b9a\u0bc6\u0bb5\u0bcd.","\u0baa\u0bc1\u0ba4.","\u0bb5\u0bbf\u0baf\u0bbe.","\u0bb5\u0bc6\u0bb3\u0bcd.","\u0b9a\u0ba9\u0bbf"],x.s)
B.czJ=w(["1r trimestre","2n trimestre","3r trimestre","4t trimestre"],x.s)
B.Fz=w(["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],x.s)
B.czK=w(["prvi kvartal","drugi kvartal","tre\u0107i kvartal","\u010detvrti kvartal"],x.s)
B.adk=w(["saus.","vas.","kov.","bal.","geg.","bir\u017e.","liep.","rugp.","rugs.","spal.","lapkr.","gruod."],x.s)
B.adl=w(["{1}, {0}","{1}, {0}","{1} {0}","{1} {0}"],x.s)
B.czN=w(["I kwarta\u0142","II kwarta\u0142","III kwarta\u0142","IV kwarta\u0142"],x.s)
B.czQ=w(["\u0431\u0438\u0437\u0434\u0438\u043d \u0437\u0430\u043c\u0430\u043d\u0433\u0430 \u0447\u0435\u0439\u0438\u043d","\u0431\u0438\u0437\u0434\u0438\u043d \u0437\u0430\u043c\u0430\u043d"],x.s)
B.czS=w(["\u09aa\u09c2\u09f0\u09cd\u09ac\u09be\u09b9\u09cd\u09a8","\u0985\u09aa\u09f0\u09be\u09b9\u09cd\u09a8"],x.s)
B.czU=w(["\u043f\u0440\u0435\u0442\u043f\u043b.","\u043f\u043e\u043f\u043b."],x.s)
B.cA1=w(["\u0924\u093f1","\u0924\u093f2","\u0924\u093f3","\u0924\u093f4"],x.s)
B.cA5=w(["sije\u010danj","velja\u010da","o\u017eujak","travanj","svibanj","lipanj","srpanj","kolovoz","rujan","listopad","studeni","prosinac"],x.s)
B.cA7=w(["Sv\u0113tdiena","Pirmdiena","Otrdiena","Tre\u0161diena","Ceturtdiena","Piektdiena","Sestdiena"],x.s)
B.cAe=w(["s","l","m","k","m","c","l","s","w","p","l","g"],x.s)
B.adm=w(["jan\xfaar","febr\xfaar","mars","apr\xedl","ma\xed","j\xfan\xed","j\xfal\xed","\xe1g\xfast","september","okt\xf3ber","n\xf3vember","desember"],x.s)
B.cAh=w(["\uae30\uc6d0\uc804","\uc11c\uae30"],x.s)
B.cAk=w(["y \u0569. MMMM d, EEEE","dd MMMM, y \u0569.","dd MMM, y \u0569.","dd.MM.yy"],x.s)
B.ado=w(["\u0d12\u0d28\u0d4d\u0d28\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d30\u0d23\u0d4d\u0d1f\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d2e\u0d42\u0d28\u0d4d\u0d28\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d28\u0d3e\u0d32\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02"],x.s)
B.cAo=w(["1-\u0447\u0435\u0439\u0440\u0435\u043a","2-\u0447\u0435\u0439\u0440\u0435\u043a","3-\u0447\u0435\u0439\u0440\u0435\u043a","4-\u0447\u0435\u0439\u0440\u0435\u043a"],x.s)
B.adr=w(["S","Ll","M","M","I","G","S"],x.s)
B.cAE=w(["Cyn Crist","Oed Crist"],x.s)
B.cAI=w(["gener","febrer","mar\xe7","abril","maig","juny","juliol","agost","setembre","octubre","novembre","desembre"],x.s)
B.cAK=w(["Explique o artigo de forma simples","Como esse artigo cai na OAB?","Me d\xea um exemplo pr\xe1tico do cotidiano","Quais as principais exce\xe7\xf5es dessa norma?"],x.s)
B.adt=w(["A","A","T","A","A","Z","A"],x.s)
B.cAU=w(["\u092a\u0939\u0932\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u0926\u0942\u0938\u0930\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u0924\u0940\u0938\u0930\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u091a\u094c\u0925\u0940 \u0924\u093f\u092e\u093e\u0939\u0940"],x.s)
B.FA=w(["D","L","M","X","J","V","S"],x.s)
B.adv=w(["EEEE, d \u05d1MMMM y","d \u05d1MMMM y","d \u05d1MMM y","d.M.y"],x.s)
B.adw=w(["\u041d","\u041f","\u0412","\u0421","\u0427","\u041f","\u0421"],x.s)
B.cB6=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","d.M.y"],x.s)
B.re=w(["{1} {0}","{1} {0}","{1}, {0}","{1}, {0}"],x.s)
B.pb=w(["\u65e5","\u4e00","\u4e8c","\u4e09","\u56db","\u4e94","\u516d"],x.s)
B.adA=w(["\u10d9\u10d5\u10d8","\u10dd\u10e0\u10e8","\u10e1\u10d0\u10db","\u10dd\u10d7\u10ee","\u10ee\u10e3\u10d7","\u10de\u10d0\u10e0","\u10e8\u10d0\u10d1"],x.s)
B.adB=w(["\u0a9c\u0abe\u0aa8\u0acd\u0aaf\u0ac1","\u0aab\u0ac7\u0aac\u0acd\u0ab0\u0ac1","\u0aae\u0abe\u0ab0\u0acd\u0a9a","\u0a8f\u0aaa\u0acd\u0ab0\u0abf\u0ab2","\u0aae\u0ac7","\u0a9c\u0ac2\u0aa8","\u0a9c\u0ac1\u0ab2\u0abe\u0a88","\u0a91\u0a97\u0ab8\u0acd\u0a9f","\u0ab8\u0aaa\u0acd\u0a9f\u0ac7","\u0a91\u0a95\u0acd\u0a9f\u0acb","\u0aa8\u0ab5\u0ac7","\u0aa1\u0abf\u0ab8\u0ac7"],x.s)
B.adC=w(["ned.","pon.","tor.","sre.","\u010det.","pet.","sob."],x.s)
B.cBD=w(["s\xe1nz\xe1 m\xeds\xe1to ya yambo","s\xe1nz\xe1 m\xeds\xe1to ya m\xedbal\xe9","s\xe1nz\xe1 m\xeds\xe1to ya m\xeds\xe1to","s\xe1nz\xe1 m\xeds\xe1to ya m\xednei"],x.s)
B.adF=w(["jan.","feb.","mars","apr.","maj","juni","juli","aug.","sep.","okt.","nov.","dec."],x.s)
B.cBM=w(["p\u0159. n. l.","n. l."],x.s)
B.adG=w(["niedz.","pon.","wt.","\u015br.","czw.","pt.","sob."],x.s)
B.cBQ=w(["d MMMM y, EEEE","d MMMM y","d MMM y","dd.MM.yy"],x.s)
B.cBS=w(["abans de Crist","despr\xe9s de Crist"],x.s)
B.adH=w(["janv.","febr.","marts","apr.","maijs","j\u016bn.","j\u016bl.","aug.","sept.","okt.","nov.","dec."],x.s)
B.iD=w(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sept","Oct","Nov","Dec"],x.s)
B.adJ=w(["D\xe9 Domhnaigh","D\xe9 Luain","D\xe9 M\xe1irt","D\xe9 C\xe9adaoin","D\xe9ardaoin","D\xe9 hAoine","D\xe9 Sathairn"],x.s)
B.cC0=w(["1-\u0448\u044b \u043a\u0432.","2-\u0433\u0456 \u043a\u0432.","3-\u0446\u0456 \u043a\u0432.","4-\u0442\u044b \u043a\u0432."],x.s)
B.cC1=w(["trimestrul I","trimestrul al II-lea","trimestrul al III-lea","trimestrul al IV-lea"],x.s)
B.FF=w(["D","L","M","M","G","V","S"],x.s)
B.cCh=w(["\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","\u0406\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","\u0406\u0406\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","IV \u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.FG=w(["\u1010\u1014\u1004\u103a\u1039\u1002\u1014\u103d\u1031","\u1010\u1014\u1004\u103a\u1039\u101c\u102c","\u1021\u1004\u103a\u1039\u1002\u102b","\u1017\u102f\u1012\u1039\u1013\u101f\u1030\u1038","\u1000\u103c\u102c\u101e\u1015\u1010\u1031\u1038","\u101e\u1031\u102c\u1000\u103c\u102c","\u1005\u1014\u1031"],x.s)
B.cCo=w(["1. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","2. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","3. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","4. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435"],x.s)
B.adK=w(["N","P","\xda","S","\u010c","P","S"],x.s)
B.cCA=w(["1 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","2 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","3 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","4 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0"],x.s)
B.cCF=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","d.MM.yy"],x.s)
B.FH=w(["\u0e21.\u0e04.","\u0e01.\u0e1e.","\u0e21\u0e35.\u0e04.","\u0e40\u0e21.\u0e22.","\u0e1e.\u0e04.","\u0e21\u0e34.\u0e22.","\u0e01.\u0e04.","\u0e2a.\u0e04.","\u0e01.\u0e22.","\u0e15.\u0e04.","\u0e1e.\u0e22.","\u0e18.\u0e04."],x.s)
B.cCX=w(["\u041d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0425\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0413\u0443\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0414\u04e9\u0440\u04e9\u0432\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0422\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0417\u0443\u0440\u0433\u0430\u0430\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0414\u043e\u043b\u043e\u043e\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u041d\u0430\u0439\u043c\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0415\u0441\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0410\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0410\u0440\u0432\u0430\u043d \u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0410\u0440\u0432\u0430\u043d \u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440"],x.s)
B.adP=w(["n","p","t","s","\u010d","p","s"],x.s)
B.cDi=w(["\u0434\u043e \u043d\u0430\u0448\u043e\u0457 \u0435\u0440\u0438","\u043d\u0430\u0448\u043e\u0457 \u0435\u0440\u0438"],x.s)
B.cDj=w(["\u1018\u102e\u1005\u102e","\u1021\u1012\u1031\u102e"],x.s)
B.cDx=w(["\u0126d","Tn","Tl","Er","\u0126m","\u0120m","Sb"],x.s)
B.adQ=w(["S","M","T","K","T","P","L"],x.s)
B.adS=w(["So.","Ma.","Di.","Wo.","Do.","Vr.","Sa."],x.s)
B.cDR=w(["\u10eb\u10d5\u10d4\u10da\u10d8 \u10ec\u10d4\u10da\u10d7\u10d0\u10e6\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8\u10d7","\u10d0\u10ee\u10d0\u10da\u10d8 \u10ec\u10d4\u10da\u10d7\u10d0\u10e6\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8\u10d7"],x.s)
B.adT=w(["\u0432\u043e\u0441\u043a\u0440\u0435\u0441\u0435\u043d\u044c\u0435","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u044c\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0435\u0440\u0433","\u043f\u044f\u0442\u043d\u0438\u0446\u0430","\u0441\u0443\u0431\u0431\u043e\u0442\u0430"],x.s)
B.cE1=w(["sije\u010dnja","velja\u010de","o\u017eujka","travnja","svibnja","lipnja","srpnja","kolovoza","rujna","listopada","studenoga","prosinca"],x.s)
B.adU=w(["\u0ab0","\u0ab8\u0acb","\u0aae\u0a82","\u0aac\u0ac1","\u0a97\u0ac1","\u0ab6\u0ac1","\u0ab6"],x.s)
B.adV=w(["\u049a","\u0410","\u041d","\u0421","\u041c","\u041c","\u0428","\u0422","\u049a","\u049a","\u049a","\u0416"],x.s)
B.cE4=w(["p.m.\u0113.","m.\u0113."],x.s)
B.cE5=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","d/M/yy"],x.s)
B.cE6=w(["sunnuntaina","maanantaina","tiistaina","keskiviikkona","torstaina","perjantaina","lauantaina"],x.s)
B.cEb=w(["voor Christus","na Christus"],x.s)
B.adW=w(["Alah","Alats","Tal","Alar","Alak","Zom","Asab"],x.s)
B.cEd=w(["\u04af.\u04e9.","\u04af.\u0445."],x.s)
B.cEe=w([12,24,32,20,12],x.n)
B.adY=w(["H:mm:ss (zzzz)","H:mm:ss (z)","H:mm:ss","H:mm"],x.s)
B.adZ=w(["SAN","ORK","OKB","OKS","OKN","OKT","OMK"],x.s)
B.ae_=w(["\u0b30\u0b2c\u0b3f\u0b2c\u0b3e\u0b30","\u0b38\u0b4b\u0b2e\u0b2c\u0b3e\u0b30","\u0b2e\u0b19\u0b4d\u0b17\u0b33\u0b2c\u0b3e\u0b30","\u0b2c\u0b41\u0b27\u0b2c\u0b3e\u0b30","\u0b17\u0b41\u0b30\u0b41\u0b2c\u0b3e\u0b30","\u0b36\u0b41\u0b15\u0b4d\u0b30\u0b2c\u0b3e\u0b30","\u0b36\u0b28\u0b3f\u0b2c\u0b3e\u0b30"],x.s)
B.PY=w(["1er trimestre","2e trimestre","3e trimestre","4e trimestre"],x.s)
B.ae0=w(["ne","po","ut","st","\u0161t","pi","so"],x.s)
B.FI=w(["1. Quartal","2. Quartal","3. Quartal","4. Quartal"],x.s)
B.ae1=w(["\u0458\u0430\u043d","\u0444\u0435\u0431","\u043c\u0430\u0440","\u0430\u043f\u0440","\u043c\u0430\u0458","\u0458\u0443\u043d","\u0458\u0443\u043b","\u0430\u0432\u0433","\u0441\u0435\u043f","\u043e\u043a\u0442","\u043d\u043e\u0432","\u0434\u0435\u0446"],x.s)
B.ml=w(["domingo","lunes","martes","mi\xe9rcoles","jueves","viernes","s\xe1bado"],x.s)
B.cF6=w(["\u0399\u03b1\u03bd\u03bf\u03c5\u03ac\u03c1\u03b9\u03bf\u03c2","\u03a6\u03b5\u03b2\u03c1\u03bf\u03c5\u03ac\u03c1\u03b9\u03bf\u03c2","\u039c\u03ac\u03c1\u03c4\u03b9\u03bf\u03c2","\u0391\u03c0\u03c1\u03af\u03bb\u03b9\u03bf\u03c2","\u039c\u03ac\u03b9\u03bf\u03c2","\u0399\u03bf\u03cd\u03bd\u03b9\u03bf\u03c2","\u0399\u03bf\u03cd\u03bb\u03b9\u03bf\u03c2","\u0391\u03cd\u03b3\u03bf\u03c5\u03c3\u03c4\u03bf\u03c2","\u03a3\u03b5\u03c0\u03c4\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2","\u039f\u03ba\u03c4\u03ce\u03b2\u03c1\u03b9\u03bf\u03c2","\u039d\u03bf\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2","\u0394\u03b5\u03ba\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2"],x.s)
B.cFa=w(["\u042f\u043d\u0432\u0430\u0440\u044c","\u0424\u0435\u0432\u0440\u0430\u043b\u044c","\u041c\u0430\u0440\u0442","\u0410\u043f\u0440\u0435\u043b\u044c","\u041c\u0430\u0439","\u0418\u044e\u043d\u044c","\u0418\u044e\u043b\u044c","\u0410\u0432\u0433\u0443\u0441\u0442","\u0421\u0435\u043d\u0442\u044f\u0431\u0440\u044c","\u041e\u043a\u0442\u044f\u0431\u0440\u044c","\u041d\u043e\u044f\u0431\u0440\u044c","\u0414\u0435\u043a\u0430\u0431\u0440\u044c"],x.s)
B.cFV=w(["Krisztus el\u0151tt","id\u0151sz\xe1m\xedt\xe1sunk szerint"],x.s)
B.vo=w(["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"],x.s)
B.cG2=w(["Roimh Chr\xedost","Anno Domini"],x.s)
B.FJ=w(["\u4e00\u6708","\u4e8c\u6708","\u4e09\u6708","\u56db\u6708","\u4e94\u6708","\u516d\u6708","\u4e03\u6708","\u516b\u6708","\u4e5d\u6708","\u5341\u6708","\u5341\u4e00\u6708","\u5341\u4e8c\u6708"],x.s)
B.ae6=w(["EEEE, dd MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.ae7=w(["\u0c06","\u0c38\u0c4b","\u0c2e","\u0c2c\u0c41","\u0c17\u0c41","\u0c36\u0c41","\u0c36"],x.s)
B.ae9=w(["\u043d","\u043f","\u0443","\u0441","\u0447","\u043f","\u0441"],x.s)
B.cGd=w(["\u0d9a\u0dca\u200d\u0dbb\u0dd2.\u0db4\u0dd6.","\u0d9a\u0dca\u200d\u0dbb\u0dd2.\u0dc0."],x.s)
B.cGf=w(["EEEE d MMMM y","d MMMM y","d MMM y","y/M/d"],x.s)
B.aea=w(["sij","velj","o\u017eu","tra","svi","lip","srp","kol","ruj","lis","stu","pro"],x.s)
B.cGi=w(["\u0908\u0938\u093e-\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u0935\u0940 \u0938\u0928"],x.s)
B.cGj=w(["y\u5e74M\u6708d\u65e5 EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","y/M/d"],x.s)
B.cGl=w(["\u063a.\u0645.","\u063a.\u0648."],x.s)
B.aed=w(["Jannar","Frar","Marzu","April","Mejju","\u0120unju","Lulju","Awwissu","Settembru","Ottubru","Novembru","Di\u010bembru"],x.s)
B.aee=w(["pdC","ddC"],x.s)
B.cGA=w(["janu\xe1ra","febru\xe1ra","marca","apr\xedla","m\xe1ja","j\xfana","j\xfala","augusta","septembra","okt\xf3bra","novembra","decembra"],x.s)
B.aeg=w(["Jan","Fra","Mar","Apr","Mej","\u0120un","Lul","Aww","Set","Ott","Nov","Di\u010b"],x.s)
B.cGI=w(["f\xf6re Kristus","efter Kristus"],x.s)
B.cGK=w(["\u043d\u044f\u043c","\u0434\u0430\u0432\u0430\u0430","\u043c\u044f\u0433\u043c\u0430\u0440","\u043b\u0445\u0430\u0433\u0432\u0430","\u043f\u04af\u0440\u044d\u0432","\u0431\u0430\u0430\u0441\u0430\u043d","\u0431\u044f\u043c\u0431\u0430"],x.s)
B.aeh=w(["S","K","R","S","N","T","M"],x.s)
B.cGV=w(["\u03c0\u03c1\u03bf \u03a7\u03c1\u03b9\u03c3\u03c4\u03bf\u03cd","\u03bc\u03b5\u03c4\u03ac \u03a7\u03c1\u03b9\u03c3\u03c4\u03cc\u03bd"],x.s)
B.aei=w(["Sul","Lun","Meurzh","Merc\u02bcher","Yaou","Gwener","Sadorn"],x.s)
B.aej=w(["domingo","luns","martes","m\xe9rcores","xoves","venres","s\xe1bado"],x.s)
B.cHs=w(["1er trimestre","2.\xba trimestre","3er trimestre","4.\xba trimestre"],x.s)
B.ael=w(["\u0d1c\u0d28\u0d41\u0d35\u0d30\u0d3f","\u0d2b\u0d46\u0d2c\u0d4d\u0d30\u0d41\u0d35\u0d30\u0d3f","\u0d2e\u0d3e\u0d7c\u0d1a\u0d4d\u0d1a\u0d4d","\u0d0f\u0d2a\u0d4d\u0d30\u0d3f\u0d7d","\u0d2e\u0d47\u0d2f\u0d4d","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42\u0d32\u0d48","\u0d13\u0d17\u0d38\u0d4d\u0d31\u0d4d\u0d31\u0d4d","\u0d38\u0d46\u0d2a\u0d4d\u0d31\u0d4d\u0d31\u0d02\u0d2c\u0d7c","\u0d12\u0d15\u0d4d\u200c\u0d1f\u0d4b\u0d2c\u0d7c","\u0d28\u0d35\u0d02\u0d2c\u0d7c","\u0d21\u0d3f\u0d38\u0d02\u0d2c\u0d7c"],x.s)
B.cHC=w(["sausio","vasario","kovo","baland\u017eio","gegu\u017e\u0117s","bir\u017eelio","liepos","rugpj\u016b\u010dio","rugs\u0117jo","spalio","lapkri\u010dio","gruod\u017eio"],x.s)
B.cHI=w(["miloddan avvalgi","milodiy"],x.s)
B.aen=w(["zanwuye","feburuye","marisi","awirili","m\u025b","zuw\u025bn","zuluye","uti","s\u025btanburu","\u0254kut\u0254buru","nowanburu","desanburu"],x.s)
B.cHL=w(["ledna","\xfanora","b\u0159ezna","dubna","kv\u011btna","\u010dervna","\u010dervence","srpna","z\xe1\u0159\xed","\u0159\xedjna","listopadu","prosince"],x.s)
B.FL=w(["\u043d\u0434","\u043f\u043d","\u0432\u0442","\u0441\u0440","\u0447\u0442","\u043f\u0442","\u0441\u0431"],x.s)
B.aep=w(["S","V","K","B","G","B","L","R","R","S","L","G"],x.s)
B.aeq=w(["Januarie","Februarie","Maart","April","Mei","Junie","Julie","Augustus","September","Oktober","November","Desember"],x.s)
B.aer=w(["Alahady","Alatsinainy","Talata","Alarobia","Alakamisy","Zoma","Asabotsy"],x.s)
B.cI9=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2","\u0986\u0997","\u09b8\u09c7\u09aa","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09ad\u09c7","\u09a1\u09bf\u09b8\u09c7"],x.s)
B.cIh=w(["y MMMM d, EEEE","y MMMM d","y MMM d","y-MM-dd"],x.s)
B.aev=w(["led","\xfano","b\u0159e","dub","kv\u011b","\u010dvn","\u010dvc","srp","z\xe1\u0159","\u0159\xedj","lis","pro"],x.s)
B.Q_=w(["antes de Cristo","depois de Cristo"],x.s)
B.aex=w(["domenie","lunis","martars","miercus","joibe","vinars","sabide"],x.s)
B.cIu=w(["trim. I","trim. II","trim. III","trim. IV"],x.s)
B.cIv=w(["Yanvar","Fevral","Mart","Aprel","May","Iyun","Iyul","Avgust","Sentabr","Oktabr","Noyabr","Dekabr"],x.s)
B.jK=new A.uJ("INVALID_FUNCTION_CALL",0,"invalidFunctionCall")
B.zo=new A.uJ("EXECUTION_ERROR",1,"executionError")
B.dJ2=new A.uJ("UNKNOWN_FUNCTION",2,"unknownFunction")
B.asa=new A.uJ("UNKNOWN_ERROR",3,"unknownError")
B.dJ3=new A.uJ("TIMEOUT",4,"timeout")
B.rH=new A.uJ("CANCELLED",5,"cancelled")
B.as9=new A.uJ("DISPOSED",6,"disposed")
B.dJ0=new A.uJ("DUPLICATE",7,"duplicate")
B.dJ4=new A.uJ("TOO_MANY_PENDING",8,"tooManyPending")
B.dJ1=new A.uJ("NO_LISTENER",9,"noListener")
B.cJ_=w([B.jK,B.zo,B.dJ2,B.asa,B.dJ3,B.rH,B.as9,B.dJ0,B.dJ4,B.dJ1],C.J("q<uJ>"))
B.aeE=w(["Okwokubanza","Okwakabiri","Okwakashatu","Okwakana","Okwakataana","Okwamukaaga","Okwamushanju","Okwamunaana","Okwamwenda","Okwaikumi","Okwaikumi na kumwe","Okwaikumi na ibiri"],x.s)
B.aeF=w(["Ocak","\u015eubat","Mart","Nisan","May\u0131s","Haziran","Temmuz","A\u011fustos","Eyl\xfcl","Ekim","Kas\u0131m","Aral\u0131k"],x.s)
B.aeG=w(["\u0c1c\u0c28","\u0c2b\u0c3f\u0c2c\u0c4d\u0c30","\u0c2e\u0c3e\u0c30\u0c4d\u0c1a\u0c3f","\u0c0f\u0c2a\u0c4d\u0c30\u0c3f","\u0c2e\u0c47","\u0c1c\u0c42\u0c28\u0c4d","\u0c1c\u0c41\u0c32\u0c48","\u0c06\u0c17","\u0c38\u0c46\u0c2a\u0c4d\u0c1f\u0c46\u0c02","\u0c05\u0c15\u0c4d\u0c1f\u0c4b","\u0c28\u0c35\u0c02","\u0c21\u0c3f\u0c38\u0c46\u0c02"],x.s)
B.cJh=w(["kalo saba f\u0254l\u0254","kalo saba filanan","kalo saba sabanan","kalo saba naaninan"],x.s)
B.cK9=w(["\u043f\u0440\u0435\u0434\u0438 \u0425\u0440\u0438\u0441\u0442\u0430","\u0441\u043b\u0435\u0434 \u0425\u0440\u0438\u0441\u0442\u0430"],x.s)
B.aeL=w(["\u0441","\u043b","\u0441","\u043a","\u043c","\u0447","\u043b","\u0436","\u0432","\u043a","\u043b","\u0441"],x.s)
B.aeN=w(["E","P","M","A","M","Hun","Hul","Ago","Set","Okt","Nob","Dis"],x.s)
B.cLd=w(["Kabla ya Kristo","Baada ya Kristo"],x.s)
B.cLf=w(["\u0db4\u0dd9.\u0dc0.","\u0db4.\u0dc0."],x.s)
B.aeO=w(["\u0d89","\u0dc3","\u0d85","\u0db6","\u0db6\u0dca\u200d\u0dbb","\u0dc3\u0dd2","\u0dc3\u0dd9"],x.s)
B.cLj=w(["eram\u0131zdan \u0259vv\u0259l","yeni era"],x.s)
B.cLn=w(["\u13cc\u13be\u13b4","\u13d2\u13af\u13f1\u13a2"],x.s)
B.ky=w(["1st quarter","2nd quarter","3rd quarter","4th quarter"],x.s)
B.cLq=w(["\u0e01\u0e48\u0e2d\u0e19 \u0e04.\u0e28.","\u0e04.\u0e28."],x.s)
B.aeQ=w(["L\u0101pule","Po\u02bbakahi","Po\u02bbalua","Po\u02bbakolu","Po\u02bbah\u0101","Po\u02bbalima","Po\u02bbaono"],x.s)
B.cLt=w(["y\ub144 MMMM d\uc77c EEEE","y\ub144 MMMM d\uc77c","y. M. d.","yy. M. d."],x.s)
B.aeR=w(["jan","shk","mar","pri","maj","qer","korr","gush","sht","tet","n\xebn","dhj"],x.s)
B.aeU=w(["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"],x.s)
B.cLy=w(["cccc d. MMMM y","d. MMMM y","d.M.y","d.M.y"],x.s)
B.cLD=w(["\u09e7\u09ae\u0983 \u09a4\u09bf\u0983","\u09e8\u09af\u09bc\u0983 \u09a4\u09bf\u0983","\u09e9\u09af\u09bc\u0983 \u09a4\u09bf\u0983","\u09ea\u09f0\u09cd\u09a5\u0983 \u09a4\u09bf\u0983"],x.s)
B.aeY=w(["S","M","B","T","S","H","M"],x.s)
B.cLU=w(["\u0c95\u0ccd\u0cb0\u0cbf\u0cb8\u0ccd\u0ca4 \u0caa\u0cc2\u0cb0\u0ccd\u0cb5","\u0c95\u0ccd\u0cb0\u0cbf\u0cb8\u0ccd\u0ca4 \u0cb6\u0c95"],x.s)
B.yT=w(["antes de Cristo","despu\xe9s de Cristo"],x.s)
B.FM=w(["\uc77c","\uc6d4","\ud654","\uc218","\ubaa9","\uae08","\ud1a0"],x.s)
B.af_=w(["1-\u0439 \u043a\u0432.","2-\u0439 \u043a\u0432.","3-\u0439 \u043a\u0432.","4-\u0439 \u043a\u0432."],x.s)
B.i7=w(["1\u6708","2\u6708","3\u6708","4\u6708","5\u6708","6\u6708","7\u6708","8\u6708","9\u6708","10\u6708","11\u6708","12\u6708"],x.s)
B.cMo=w(["Kristo aurretik","Kristo ondoren"],x.s)
B.af1=w(["\u043d\u0435\u0434","\u043f\u043e\u043d","\u0443\u0442\u043e","\u0441\u0440\u0435","\u0447\u0435\u0442","\u043f\u0435\u0442","\u0441\u0443\u0431"],x.s)
B.af3=w(["\u0126ad","Tne","Tli","Erb","\u0126am","\u0120im","Sib"],x.s)
B.cMv=w(["d.","l.","m.","m.","x.","v.","s."],x.s)
B.cMx=w(["1. \u0161tvr\u0165rok","2. \u0161tvr\u0165rok","3. \u0161tvr\u0165rok","4. \u0161tvr\u0165rok"],x.s)
B.cMC=w(["1kv","2kv","3kv","4kv"],x.s)
B.cMI=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432\u0440.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u044f","\u0438\u044e\u043d.","\u0438\u044e\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043d\u0442.","\u043e\u043a\u0442.","\u043d\u043e\u044f\u0431.","\u0434\u0435\u043a."],x.s)
B.cMK=w(["\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a401","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a402","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a403","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a404"],x.s)
B.af7=w(["janar","shkurt","mars","prill","maj","qershor","korrik","gusht","shtator","tetor","n\xebntor","dhjetor"],x.s)
B.FO=w(["Min","Sen","Sel","Rab","Kam","Jum","Sab"],x.s)
B.af8=w(["\u091c\u093e\u0928\u0947\u0935\u093e\u0930\u0940","\u092b\u0947\u092c\u094d\u0930\u0941\u0935\u093e\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u090f\u092a\u094d\u0930\u093f\u0932","\u092e\u0947","\u091c\u0942\u0928","\u091c\u0941\u0932\u0948","\u0911\u0917\u0938\u094d\u091f","\u0938\u092a\u094d\u091f\u0947\u0902\u092c\u0930","\u0911\u0915\u094d\u091f\u094b\u092c\u0930","\u0928\u094b\u0935\u094d\u0939\u0947\u0902\u092c\u0930","\u0921\u093f\u0938\u0947\u0902\u092c\u0930"],x.s)
B.FP=w(["\u4e0a\u5348","\u4e0b\u5348"],x.s)
B.af9=w(["\u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u09a6\u09cd\u09ac\u09bf\u09a4\u09c0\u09af\u09bc \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u09a4\u09c3\u09a4\u09c0\u09af\u09bc \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u099a\u09a4\u09c1\u09b0\u09cd\u09a5 \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995"],x.s)
B.cNm=w(["\u0908\u0938\u0935\u0940\u0938\u0928\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u0935\u0940\u0938\u0928"],x.s)
B.cNp=w(["\u03a41","\u03a42","\u03a43","\u03a44"],x.s)
B.cNy=w(["EEEE, d MMMM y\u202f'\u0440'.","d MMMM y\u202f'\u0440'.","d MMM y\u202f'\u0440'.","dd.MM.yy"],x.s)
B.afb=w(["yakshanba","dushanba","seshanba","chorshanba","payshanba","juma","shanba"],x.s)
B.FQ=w(["H:mm:ss zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cNB=w(["n","p","w","\u015b","c","p","s"],x.s)
B.FR=w(["1\xba trimestre","2\xba trimestre","3\xba trimestre","4\xba trimestre"],x.s)
B.afc=w(["A","I","S","R","K","J","S"],x.s)
B.afd=w(["vas\xe1rnap","h\xe9tf\u0151","kedd","szerda","cs\xfct\xf6rt\xf6k","p\xe9ntek","szombat"],x.s)
B.FS=w(["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"],x.s)
B.rj=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","M/d/yy"],x.s)
B.cNE=w(["\u0633\u200c\u0645\u06f1","\u0633\u200c\u0645\u06f2","\u0633\u200c\u0645\u06f3","\u0633\u200c\u0645\u06f4"],x.s)
B.pc=w(["\u064a\u0646\u0627\u064a\u0631","\u0641\u0628\u0631\u0627\u064a\u0631","\u0645\u0627\u0631\u0633","\u0623\u0628\u0631\u064a\u0644","\u0645\u0627\u064a\u0648","\u064a\u0648\u0646\u064a\u0648","\u064a\u0648\u0644\u064a\u0648","\u0623\u063a\u0633\u0637\u0633","\u0633\u0628\u062a\u0645\u0628\u0631","\u0623\u0643\u062a\u0648\u0628\u0631","\u0646\u0648\u0641\u0645\u0628\u0631","\u062f\u064a\u0633\u0645\u0628\u0631"],x.s)
B.cNL=w(["1\ubd84\uae30","2\ubd84\uae30","3\ubd84\uae30","4\ubd84\uae30"],x.s)
B.mn=w(["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],x.s)
B.cNU=w(["y MMMM d, EEEE","y MMMM d","y MMM d","d/M/yy"],x.s)
B.cO9=w(["\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 1","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 2","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 3","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 4"],x.s)
B.afi=w(["\u0436\u0435\u043a.","\u0434\u04af\u0439.","\u0448\u0435\u0439\u0448.","\u0448\u0430\u0440\u0448.","\u0431\u0435\u0439\u0448.","\u0436\u0443\u043c\u0430","\u0438\u0448\u043c."],x.s)
B.cOh=w(["1.\xa0cet.","2.\xa0cet.","3.\xa0cet.","4.\xa0cet."],x.s)
B.afl=w(["K","N","T","A","A","J","S"],x.s)
B.afm=w(["S.M.","TM"],x.s)
B.afn=w([B.a4B,B.a4y,B.a4C,B.Oy,B.Em,B.a4z,B.a4A],x.jf)
B.cOM=w(["\u0434\u043e \u0420\u043e\u0436\u0434\u0435\u0441\u0442\u0432\u0430 \u0425\u0440\u0438\u0441\u0442\u043e\u0432\u0430","\u043e\u0442 \u0420\u043e\u0436\u0434\u0435\u0441\u0442\u0432\u0430 \u0425\u0440\u0438\u0441\u0442\u043e\u0432\u0430"],x.s)
B.afp=w(["\u0906","\u0938\u094b","\u092e","\u092c\u0941","\u092c\u093f","\u0936\u0941","\u0936"],x.s)
B.afq=w(["Sebelum Masehi","Masehi"],x.s)
B.FT=w(["\u091c\u0928\u0935\u0930\u0940","\u092b\u0947\u092c\u094d\u0930\u0941\u0905\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u093f\u0932","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932\u093e\u0908","\u0905\u0917\u0938\u094d\u091f","\u0938\u0947\u092a\u094d\u091f\u0947\u092e\u094d\u092c\u0930","\u0905\u0915\u094d\u091f\u094b\u092c\u0930","\u0928\u094b\u092d\u0947\u092e\u094d\u092c\u0930","\u0921\u093f\u0938\u0947\u092e\u094d\u092c\u0930"],x.s)
B.cPn=w(["\u0441\u0442\u0443\u0434\u0437\u0435\u043d\u044f","\u043b\u044e\u0442\u0430\u0433\u0430","\u0441\u0430\u043a\u0430\u0432\u0456\u043a\u0430","\u043a\u0440\u0430\u0441\u0430\u0432\u0456\u043a\u0430","\u043c\u0430\u044f","\u0447\u044d\u0440\u0432\u0435\u043d\u044f","\u043b\u0456\u043f\u0435\u043d\u044f","\u0436\u043d\u0456\u045e\u043d\u044f","\u0432\u0435\u0440\u0430\u0441\u043d\u044f","\u043a\u0430\u0441\u0442\u0440\u044b\u0447\u043d\u0456\u043a\u0430","\u043b\u0456\u0441\u0442\u0430\u043f\u0430\u0434\u0430","\u0441\u043d\u0435\u0436\u043d\u044f"],x.s)
B.cPs=w(["e.\u0259.","y.e."],x.s)
B.FU=w(["P","E","T","K","N","R","L"],x.s)
B.afs=w(["J\xe4nner","Februar","M\xe4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],x.s)
B.cPu=w(["yan","fev","mar","apr","may","iyn","iyl","avg","sen","okt","noy","dek"],x.s)
B.cPv=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","dd/MM/y","dd/MM/yy"],x.s)
B.aft=w(["D","L","M","C","D","A","S"],x.s)
B.afu=w(["januar","februar","mart","april","maj","juni","juli","august","septembar","oktobar","novembar","decembar"],x.s)
B.afv=w(["y","f","m","a","m","y","y","a","s","\u0254","n","d"],x.s)
B.cPz=w(["1-ch","2-ch","3-ch","4-ch"],x.s)
B.cPA=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432\u0440.","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440.","\u043c\u0430\u0439","\u0438\u044e\u043d\u044c","\u0438\u044e\u043b\u044c","\u0430\u0432\u0433.","\u0441\u0435\u043d\u0442.","\u043e\u043a\u0442.","\u043d\u043e\u044f\u0431.","\u0434\u0435\u043a."],x.s)
B.FV=w(["Enero","Pebrero","Marso","Abril","Mayo","Hunyo","Hulyo","Agosto","Setyembre","Oktubre","Nobyembre","Disyembre"],x.s)
B.jf=w(["Before Christ","Anno Domini"],x.s)
B.cPQ=w(["B.","B.E.","\xc7.A.","\xc7.","C.A.","C.","\u015e."],x.s)
B.afy=w(["\u10d9\u10d5\u10d8\u10e0\u10d0","\u10dd\u10e0\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10e1\u10d0\u10db\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10dd\u10d7\u10ee\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10ee\u10e3\u10d7\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10de\u10d0\u10e0\u10d0\u10e1\u10d9\u10d4\u10d5\u10d8","\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8"],x.s)
B.afA=w(["I","A","A","A","O","O","L"],x.s)
B.cQt=w(["ennen Kristuksen syntym\xe4\xe4","j\xe4lkeen Kristuksen syntym\xe4n"],x.s)
B.cQB=w(["1. fj\xf3r\xf0ungur","2. fj\xf3r\xf0ungur","3. fj\xf3r\xf0ungur","4. fj\xf3r\xf0ungur"],x.s)
B.cQC=w(["\u044f\u043d\u0432\u0430\u0440\u044f","\u0444\u0435\u0432\u0440\u0430\u043b\u044f","\u043c\u0430\u0440\u0442\u0430","\u0430\u043f\u0440\u0435\u043b\u044f","\u043c\u0430\u044f","\u0438\u044e\u043d\u044f","\u0438\u044e\u043b\u044f","\u0430\u0432\u0433\u0443\u0441\u0442\u0430","\u0441\u0435\u043d\u0442\u044f\u0431\u0440\u044f","\u043e\u043a\u0442\u044f\u0431\u0440\u044f","\u043d\u043e\u044f\u0431\u0440\u044f","\u0434\u0435\u043a\u0430\u0431\u0440\u044f"],x.s)
B.afC=w(["jan","feb","mar","apr","m\xe1j","j\xfan","j\xfal","aug","sep","okt","nov","dec"],x.s)
B.afD=w(["s\xf6ndag","m\xe5ndag","tisdag","onsdag","torsdag","fredag","l\xf6rdag"],x.s)
B.cQD=w(["ah:mm:ss [zzzz]","ah:mm:ss [z]","ah:mm:ss","ah:mm"],x.s)
B.cQG=w(["Qu\xfd 1","Qu\xfd 2","Qu\xfd 3","Qu\xfd 4"],x.s)
B.cQK=w(["Prvi kvartal","Drugi kvartal","Tre\u0107i kvartal","\u010cetvrti kvartal"],x.s)
B.cQN=w(["\u041d\u044f\u043c","\u0414\u0430\u0432\u0430\u0430","\u041c\u044f\u0433\u043c\u0430\u0440","\u041b\u0445\u0430\u0433\u0432\u0430","\u041f\u04af\u0440\u044d\u0432","\u0411\u0430\u0430\u0441\u0430\u043d","\u0411\u044f\u043c\u0431\u0430"],x.s)
B.afF=w(["\u0399","\u03a6","\u039c","\u0391","\u039c","\u0399","\u0399","\u0391","\u03a3","\u039f","\u039d","\u0394"],x.s)
B.yU=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/M/yy"],x.s)
B.afH=w(["Th\xe1ng 1","Th\xe1ng 2","Th\xe1ng 3","Th\xe1ng 4","Th\xe1ng 5","Th\xe1ng 6","Th\xe1ng 7","Th\xe1ng 8","Th\xe1ng 9","Th\xe1ng 10","Th\xe1ng 11","Th\xe1ng 12"],x.s)
B.afI=w(["E","F","M","A","B","M","I","L","M","D","S","N"],x.s)
B.cR0=w(["\u0bae\u0bc1\u0ba4\u0bb2\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0b87\u0bb0\u0ba3\u0bcd\u0b9f\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0bae\u0bc2\u0ba9\u0bcd\u0bb1\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0ba8\u0bbe\u0ba9\u0bcd\u0b95\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1"],x.s)
B.cR2=w(["\u0d1e\u0d3e\u0d2f\u0d31\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d33\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d1a\u0d4a\u0d35\u0d4d\u0d35\u0d3e\u0d34\u0d4d\u0d1a","\u0d2c\u0d41\u0d27\u0d28\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d36\u0d28\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a"],x.s)
B.afJ=w(["\u1798","\u1780","\u1798","\u1798","\u17a7","\u1798","\u1780","\u179f","\u1780","\u178f","\u179c","\u1792"],x.s)
B.afK=w(["jaan","veebr","m\xe4rts","apr","mai","juuni","juuli","aug","sept","okt","nov","dets"],x.s)
B.cRb=w(["\u043f\u0440\u0435 \u043d\u043e\u0432\u0435 \u0435\u0440\u0435","\u043d\u043e\u0432\u0435 \u0435\u0440\u0435"],x.s)
B.cRc=w(["\u043f\u0440. \u043d. \u0435.","\u043d. \u0435."],x.s)
B.afM=w(["Domh","Luan","M\xe1irt","C\xe9ad","D\xe9ar","Aoine","Sath"],x.s)
B.cRx=w(["\u09aa\u09cd\u09f0\u09a5\u09ae \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u09a6\u09cd\u09ac\u09bf\u09a4\u09c0\u09af\u09bc \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u09a4\u09c3\u09a4\u09c0\u09af\u09bc \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u099a\u09a4\u09c1\u09f0\u09cd\u09a5 \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9"],x.s)
B.afR=w(["sk","pr","an","tr","kt","pn","\u0161t"],x.s)
B.afS=w(["januar","februar","marec","april","maj","junij","julij","avgust","september","oktober","november","december"],x.s)
B.afU=w(["\u13c6\u13cd\u13ac","\u13c9\u13c5\u13af","\u13d4\u13b5\u13c1","\u13e6\u13a2\u13c1","\u13c5\u13a9\u13c1","\u13e7\u13be\u13a9","\u13c8\u13d5\u13be"],x.s)
B.cRI=w(["\u092a\u0942\u0930\u094d\u0935\u093e\u0939\u094d\u0928","\u0905\u092a\u0930\u093e\u0939\u094d\u0928"],x.s)
B.afV=w(["jan.","feb.","mar.","apr.","ma\xed","j\xfan.","j\xfal.","\xe1g\xfa.","sep.","okt.","n\xf3v.","des."],x.s)
B.d7Z={cf88:0,cp:1,cc:2,clt:3,cpc:4,cpp:5,cdc:6,ctn:7,eca:8,eoab:9}
B.cJG=w(["1\xba","5\xba","6\xba","37","60","133","144"],x.s)
B.c9C=w(["1\xba","14","20","23","25","121","155","157","171"],x.s)
B.ca4=w(["1\xba","186","421","927","1228","1511"],x.s)
B.ciM=w(["2\xba","3\xba","7\xba","442","468","477","482"],x.s)
B.c09=w(["1\xba","485","489","994","1015"],x.s)
B.cke=w(["5\xba","158","310","312","386"],x.s)
B.cOs=w(["2\xba","3\xba","6\xba","12","14","18","26","39"],x.s)
B.cgK=w(["3\xba","97","106","142","150"],x.s)
B.cMZ=w(["1\xba","4\xba","18","103","112"],x.s)
B.ctu=w(["1\xba","7\xba","22","34"],x.s)
B.cUd=new C.a1(B.d7Z,[B.cJG,B.c9C,B.ca4,B.ciM,B.c09,B.cke,B.cOs,B.cgK,B.cMZ,B.ctu],C.J("a1<c,L<c>>"))
B.d7t={"v0.9":0,"v0.9.1":1}
B.asU=new C.c6(B.d7t,2,x.M)
B.d9h={"1.0":0}
B.at_=new C.c6(B.d9h,1,x.M)
B.cUg=new C.dD([B.td,B.asU,B.Ji,B.asU,B.bT,B.at_],C.J("dD<k_,ck<c>>"))
B.d7j={"0.8":0,"0.9":1,"0.9.1":2,"1.0":3}
B.d9k={"0.8":0}
B.dKS=new C.c6(B.d9k,1,x.M)
B.d88={"0.9":0,"0.9.1":1}
B.dLq=new C.c6(B.d88,2,x.M)
B.d8W={"0.9.1":0,"0.9":1}
B.dL7=new C.c6(B.d8W,2,x.M)
B.cUo=new C.a1(B.d7j,[B.dKS,B.dLq,B.dL7,B.at_],C.J("a1<c,ck<c>>"))
B.d9t={accessibility:0,metadata:1,checks:2}
B.nz={$ref:0}
B.cW9=new C.a1(B.nz,[y.w],x.J)
B.d6L={type:0,properties:1,additionalProperties:2}
B.alX={extensions:0}
B.alc=new C.a1(D.za,["object"],x.m)
B.cZN=new C.a1(B.alX,[B.alc],x.g8)
B.cUn=new C.a1(B.d6L,["object",B.cZN,!1],x.J)
B.d9C={type:0,items:1}
B.cW8=new C.a1(B.nz,["common_types.json#/$defs/CheckRule"],x.m)
B.d0g=new C.a1(B.d9C,["array",B.cW8],x.J)
B.akY=new C.a1(B.d9t,[B.cW9,B.cUn,B.d0g],C.J("a1<c,U<c,Q?>>"))
B.d6S={"~":0,"#":1,"[":2,"]":3,">":4,"@":5}
B.cV3=new C.a1(B.d6S,["~0","~1","~2","~3","~4","~5"],x.m)
B.hm={type:0,properties:1,required:2}
B.d77={component:0,url:1,description:2,weight:3}
B.fZ={const:0}
B.cWv=new C.a1(B.fZ,["AudioPlayer"],x.J)
B.Gr={$ref:0,description:1,"x-a2ui-url-context":2}
B.d0Y=new C.a1(B.Gr,["common_types.json#/$defs/DynamicString","The URL of the audio to be played.","media"],x.J)
B.z9={description:0,$ref:1}
B.d_O=new C.a1(B.z9,["A description of the audio, such as a title or summary.","common_types.json#/$defs/DynamicString"],x.J)
B.d7H={type:0,description:1,catalogDefRef:2}
B.hk=new C.a1(B.d7H,["number",y.v,"#/$defs/Weight"],x.J)
B.cVz=new C.a1(B.d77,[B.cWv,B.d0Y,B.d_O,B.hk],x.J)
B.Pq=w(["component","url"],x.c)
B.cV8=new C.a1(B.hm,["object",B.cVz,B.Pq],x.J)
B.d89={component:0,url:1,description:2,fit:3,variant:4,weight:5}
B.cWA=new C.a1(B.fZ,["Image"],x.J)
B.d0X=new C.a1(B.Gr,["common_types.json#/$defs/DynamicString","The URL of the image to display.","media"],x.J)
B.dk={$ref:0,description:1}
B.d_k=new C.a1(B.dk,["common_types.json#/$defs/DynamicString","Accessibility text for the image."],x.J)
B.ji={type:0,description:1,enum:2,default:3}
B.c1l=w(["contain","cover","fill","none","scaleDown"],x.c)
B.cX2=new C.a1(B.ji,["string","Specifies how the image should be resized to fit its container. This corresponds to the CSS 'object-fit' property.",B.c1l,"fill"],x.J)
B.cQo=w(["icon","avatar","smallFeature","mediumFeature","largeFeature","header"],x.c)
B.cX_=new C.a1(B.ji,["string","A hint for the image size and style.",B.cQo,"mediumFeature"],x.J)
B.cYr=new C.a1(B.d89,[B.cWA,B.d0X,B.d_k,B.cX2,B.cX_,B.hk],x.J)
B.cVc=new C.a1(B.hm,["object",B.cYr,B.Pq],x.J)
B.d8H={component:0,name:1,weight:2}
B.cWy=new C.a1(B.fZ,["Icon"],x.J)
B.QX={description:0,oneOf:1}
B.d9A={type:0,enum:1}
B.cI0=w(["accountCircle","add","arrowBack","arrowForward","attachFile","calendarToday","call","camera","check","close","delete","download","edit","event","error","fastForward","favorite","favoriteOff","folder","help","home","info","locationOn","lock","lockOpen","mail","menu","moreVert","moreHoriz","notificationsOff","notifications","pause","payment","person","phone","photo","play","print","refresh","rewind","search","send","settings","share","shoppingCart","skipNext","skipPrevious","star","starHalf","starOff","stop","upload","visibility","visibilityOff","volumeDown","volumeMute","volumeOff","volumeUp","warning"],x.c)
B.cU2=new C.a1(B.d9A,["string",B.cI0],x.J)
B.QW={type:0,properties:1,required:2,additionalProperties:3}
B.d9r={svgPath:0}
B.Ga=new C.a1(B.nz,["common_types.json#/$defs/DynamicString"],x.J)
B.d15=new C.a1(B.d9r,[B.Ga],x.J)
B.cKV=w(["svgPath"],x.c)
B.cV_=new C.a1(B.QW,["object",B.d15,B.cKV,!1],x.J)
B.Qn=new C.a1(B.nz,["common_types.json#/$defs/DataBinding"],x.J)
B.cbD=w([B.cU2,B.cV_,B.Qn],x.c)
B.cUk=new C.a1(B.QX,["The name of the icon to display.",B.cbD],x.J)
B.cWG=new C.a1(B.d8H,[B.cWy,B.cUk,B.hk],x.J)
B.cro=w(["component","name"],x.c)
B.cVd=new C.a1(B.hm,["object",B.cWG,B.cro],x.J)
B.d8l={component:0,tabs:1,weight:2}
B.cWt=new C.a1(B.fZ,["Tabs"],x.J)
B.d6s={type:0,description:1,minItems:2,items:3}
B.d9x={title:0,child:1}
B.d_P=new C.a1(B.z9,["The tab title.","common_types.json#/$defs/DynamicString"],x.J)
B.d_r=new C.a1(B.dk,["common_types.json#/$defs/Child","The ID of the child component."],x.J)
B.d0P=new C.a1(B.d9x,[B.d_P,B.d_r],x.J)
B.cLS=w(["title","child"],x.c)
B.cV0=new C.a1(B.QW,["object",B.d0P,B.cLS,!1],x.J)
B.cW0=new C.a1(B.d6s,["array","An array of objects, where each object defines a tab with a title and a child component.",1,B.cV0],x.J)
B.cWI=new C.a1(B.d8l,[B.cWt,B.cW0,B.hk],x.J)
B.crq=w(["component","tabs"],x.c)
B.cVe=new C.a1(B.hm,["object",B.cWI,B.crq],x.J)
B.d9N={component:0,children:1,direction:2,align:3,weight:4}
B.cWn=new C.a1(B.fZ,["List"],x.J)
B.d_Q=new C.a1(B.z9,["Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list.","common_types.json#/$defs/ChildList"],x.J)
B.cNW=w(["vertical","horizontal"],x.c)
B.cX1=new C.a1(B.ji,["string","The direction in which the list items are laid out.",B.cNW,"vertical"],x.J)
B.aeJ=w(["start","center","end","stretch"],x.c)
B.cWV=new C.a1(B.ji,["string","Defines the alignment of children along the cross axis.",B.aeJ,"stretch"],x.J)
B.cUW=new C.a1(B.d9N,[B.cWn,B.d_Q,B.cX1,B.cWV,B.hk],x.J)
B.Pp=w(["component","children"],x.c)
B.cVf=new C.a1(B.hm,["object",B.cUW,B.Pp],x.J)
B.d9Q={component:0,text:1,variant:2,weight:3}
B.cWr=new C.a1(B.fZ,["Text"],x.J)
B.d_q=new C.a1(B.dk,["common_types.json#/$defs/DynamicString","The text content to display. While simple Markdown formatting is supported (i.e. without HTML, images, or links), utilizing dedicated UI components is generally preferred for a richer and more structured presentation."],x.J)
B.cqz=w(["caption","body"],x.c)
B.cWY=new C.a1(B.ji,["string","A hint for the base text style.",B.cqz,"body"],x.J)
B.cWe=new C.a1(B.d9Q,[B.cWr,B.d_q,B.cWY,B.hk],x.J)
B.crr=w(["component","text"],x.c)
B.cVg=new C.a1(B.hm,["object",B.cWe,B.crr],x.J)
B.d9J={valid:0}
B.cZU=new C.a1(D.za,["boolean"],x.m)
B.d07=new C.a1(B.d9J,[B.cZU],x.g8)
B.cNG=w(["valid"],x.s)
B.cVh=new C.a1(B.hm,["object",B.d07,B.cNG],x.J)
B.d7r={"@call":0,args:1}
B.d9D={type:0,not:1}
B.cWw=new C.a1(B.fZ,["@index"],x.m)
B.cY1=new C.a1(B.d9D,["string",B.cWw],C.J("a1<c,Q>"))
B.cYq=new C.a1(B.d7r,[B.cY1,B.alc],C.J("a1<c,U<c,Q>>"))
B.cot=w(["@call"],x.s)
B.cVi=new C.a1(B.hm,["object",B.cYq,B.cot],x.J)
B.d8S={component:0,trigger:1,content:2,weight:3}
B.cWx=new C.a1(B.fZ,["Modal"],x.J)
B.d_c=new C.a1(B.dk,["common_types.json#/$defs/Child","The ID of the component that opens the modal when interacted with (e.g., a button)."],x.J)
B.d_j=new C.a1(B.dk,["common_types.json#/$defs/Child","The ID of the component to be displayed inside the modal."],x.J)
B.d1p=new C.a1(B.d8S,[B.cWx,B.d_c,B.d_j,B.hk],x.J)
B.crs=w(["component","trigger","content"],x.c)
B.cVj=new C.a1(B.hm,["object",B.d1p,B.crs],x.J)
B.da1={component:0,url:1,posterUrl:2,weight:3}
B.cWB=new C.a1(B.fZ,["Video"],x.J)
B.d0V=new C.a1(B.Gr,["common_types.json#/$defs/DynamicString","The URL of the video to display.","media"],x.J)
B.d0W=new C.a1(B.Gr,["common_types.json#/$defs/DynamicString","The URL of the poster image to display before the video plays.","media"],x.J)
B.cVq=new C.a1(B.da1,[B.cWB,B.d0V,B.d0W,B.hk],x.J)
B.cVm=new C.a1(B.hm,["object",B.cVq,B.Pq],x.J)
B.d6O={component:0,axis:1,weight:2}
B.cWk=new C.a1(B.fZ,["Divider"],x.J)
B.cyp=w(["horizontal","vertical"],x.c)
B.cWW=new C.a1(B.ji,["string","The orientation of the divider.",B.cyp,"horizontal"],x.J)
B.cYz=new C.a1(B.d6O,[B.cWk,B.cWW,B.hk],x.J)
B.crl=w(["component"],x.c)
B.cVo=new C.a1(B.hm,["object",B.cYz,B.crl],x.J)
B.d6E={component:0,child:1,weight:2}
B.cWp=new C.a1(B.fZ,["Card"],x.J)
B.d_f=new C.a1(B.dk,["common_types.json#/$defs/Child","The ID of the single child component to be rendered inside the card. To display multiple elements, you MUST wrap them in a layout component (like Column or Row) and pass that container's ID here. Do NOT pass multiple IDs or a non-existent ID."],x.J)
B.cZR=new C.a1(B.d6E,[B.cWp,B.d_f,B.hk],x.J)
B.crm=w(["component","child"],x.c)
B.cVp=new C.a1(B.hm,["object",B.cZR,B.crm],x.J)
B.d6V={"https://json-schema.org/draft/2020-12/vocab/core":0,"https://json-schema.org/draft/2020-12/vocab/applicator":1,"https://json-schema.org/draft/2020-12/vocab/unevaluated":2,[y.H]:3,"https://json-schema.org/draft/2020-12/vocab/meta-data":4,"https://json-schema.org/draft/2020-12/vocab/format-annotation":5,"https://json-schema.org/draft/2020-12/vocab/content":6}
B.al6=new C.a1(B.d6V,[!0,!0,!0,!0,!0,!0,!0],x.jk)
B.zb={type:0,allOf:1}
B.vu=new C.a1(B.nz,["common_types.json#/$defs/Checkable"],x.J)
B.d72={component:0,value:1,enableDate:2,enableTime:3,min:4,max:5,label:6,weight:7}
B.cWl=new C.a1(B.fZ,["DateTimeInput"],x.J)
B.d_o=new C.a1(B.dk,["common_types.json#/$defs/DynamicString","The selected date and/or time value in ISO 8601 format. If not yet set, initialize with an empty string."],x.J)
B.Gq={type:0,description:1,default:2}
B.cTY=new C.a1(B.Gq,["boolean","If true, allows the user to select a date.",!1],x.J)
B.cU_=new C.a1(B.Gq,["boolean","If true, allows the user to select a time.",!1],x.J)
B.alW={allOf:0,description:1}
B.d8B={if:0,then:1}
B.Qq=new C.a1(D.za,["string"],x.J)
B.d96={oneOf:0}
B.QY={format:0}
B.cUw=new C.a1(B.QY,["date"],x.J)
B.cUx=new C.a1(B.QY,["time"],x.J)
B.cUv=new C.a1(B.QY,["date-time"],x.J)
B.cbv=w([B.cUw,B.cUx,B.cUv],x.c)
B.cVr=new C.a1(B.d96,[B.cbv],x.J)
B.cUT=new C.a1(B.d8B,[B.Qq,B.cVr],x.J)
B.a8C=w([B.Ga,B.cUT],x.c)
B.d_W=new C.a1(B.alW,[B.a8C,"The minimum allowed date/time in ISO 8601 format."],x.J)
B.d_V=new C.a1(B.alW,[B.a8C,"The maximum allowed date/time in ISO 8601 format."],x.J)
B.all=new C.a1(B.dk,["common_types.json#/$defs/DynamicString","The text label for the input field."],x.J)
B.d0J=new C.a1(B.d72,[B.cWl,B.d_o,B.cTY,B.cU_,B.d_W,B.d_V,B.all,B.hk],x.J)
B.crt=w(["component","value"],x.c)
B.cVa=new C.a1(B.hm,["object",B.d0J,B.crt],x.J)
B.ceE=w([B.vu,B.cVa],x.c)
B.cYC=new C.a1(B.zb,["object",B.ceE],x.J)
B.d6U={component:0,label:1,min:2,max:3,value:4,steps:5,weight:6}
B.cWj=new C.a1(B.fZ,["Slider"],x.J)
B.d_v=new C.a1(B.dk,["common_types.json#/$defs/DynamicString","The label for the slider."],x.J)
B.cTX=new C.a1(B.Gq,["number","The minimum value of the slider.",0],x.J)
B.vC={type:0,description:1}
B.cWO=new C.a1(B.vC,["number","The maximum value of the slider."],x.J)
B.d_s=new C.a1(B.dk,["common_types.json#/$defs/DynamicNumber","The current value of the slider."],x.J)
B.QV={type:0,minimum:1,description:2}
B.cYy=new C.a1(B.QV,["integer",1,"The number of discrete divisions in the slider range. If specified, the slider will snap to discrete values."],x.J)
B.d0Z=new C.a1(B.d6U,[B.cWj,B.d_v,B.cTX,B.cWO,B.d_s,B.cYy,B.hk],x.J)
B.cru=w(["component","value","max"],x.c)
B.cVk=new C.a1(B.hm,["object",B.d0Z,B.cru],x.J)
B.ceG=w([B.vu,B.cVk],x.c)
B.cYD=new C.a1(B.zb,["object",B.ceG],x.J)
B.d7a={component:0,child:1,variant:2,action:3,weight:4}
B.cWo=new C.a1(B.fZ,["Button"],x.J)
B.d_p=new C.a1(B.dk,["common_types.json#/$defs/Child","The ID of the child component. Use a 'Text' component for a labeled button. Only use an 'Icon' if the requirements explicitly ask for an icon-only button."],x.J)
B.csD=w(["default","primary","borderless"],x.c)
B.cWX=new C.a1(B.ji,["string","A hint for the button style. If omitted, a default button style is used. 'primary' indicates this is the main call-to-action button. 'borderless' means the button has no visual border or background, making its child content appear like a clickable link.",B.csD,"default"],x.J)
B.cWa=new C.a1(B.nz,["common_types.json#/$defs/Action"],x.J)
B.cW1=new C.a1(B.d7a,[B.cWo,B.d_p,B.cWX,B.cWa,B.hk],x.J)
B.crn=w(["component","child","action"],x.c)
B.cV9=new C.a1(B.hm,["object",B.cW1,B.crn],x.J)
B.ceD=w([B.vu,B.cV9],x.c)
B.cYE=new C.a1(B.zb,["object",B.ceD],x.J)
B.d7E={component:0,label:1,value:2,weight:3}
B.cWu=new C.a1(B.fZ,["CheckBox"],x.J)
B.d_t=new C.a1(B.dk,["common_types.json#/$defs/DynamicString","The text to display next to the checkbox."],x.J)
B.d_l=new C.a1(B.dk,["common_types.json#/$defs/DynamicBoolean","The current state of the checkbox (true for checked, false for unchecked)."],x.J)
B.cUX=new C.a1(B.d7E,[B.cWu,B.d_t,B.d_l,B.hk],x.J)
B.abu=w(["component","label","value"],x.c)
B.cVb=new C.a1(B.hm,["object",B.cUX,B.abu],x.J)
B.ceF=w([B.vu,B.cVb],x.c)
B.cYF=new C.a1(B.zb,["object",B.ceF],x.J)
B.d9z={component:0,label:1,value:2,placeholder:3,variant:4,weight:5}
B.cWq=new C.a1(B.fZ,["TextField"],x.J)
B.d_u=new C.a1(B.dk,["common_types.json#/$defs/DynamicString","The value of the text field."],x.J)
B.d_C=new C.a1(B.dk,["common_types.json#/$defs/DynamicString","The placeholder text for the input field."],x.J)
B.cC4=w(["longText","number","shortText","obscured"],x.c)
B.cWS=new C.a1(B.ji,["string","The type of input field to display.",B.cC4,"shortText"],x.J)
B.cZJ=new C.a1(B.d9z,[B.cWq,B.all,B.d_u,B.d_C,B.cWS,B.hk],x.J)
B.cVl=new C.a1(B.hm,["object",B.cZJ,B.abu],x.J)
B.ceH=w([B.vu,B.cVl],x.c)
B.cYG=new C.a1(B.zb,["object",B.ceH],x.J)
B.am_={type:0,properties:1,required:2,anyOf:3,unevaluatedProperties:4}
B.alY={value:0,min:1,max:2}
B.cZS=new C.a1(D.za,["array"],x.J)
B.al0=new C.a1(B.nz,["common_types.json#/$defs/FunctionCall"],x.J)
B.c8l=w([B.Qq,B.cZS,B.Qn,B.al0],x.c)
B.cUi=new C.a1(B.QX,["The string or array whose length to check.",B.c8l],x.J)
B.cYw=new C.a1(B.QV,["integer",0,"The minimum allowed length."],x.J)
B.cYx=new C.a1(B.QV,["integer",0,"The maximum allowed length."],x.J)
B.d05=new C.a1(B.alY,[B.cUi,B.cYw,B.cYx],x.J)
B.vp=w(["value"],x.c)
B.alZ={required:0}
B.cD3=w(["min"],x.c)
B.d_Z=new C.a1(B.alZ,[B.cD3],x.J)
B.cCE=w(["max"],x.c)
B.d0_=new C.a1(B.alZ,[B.cCE],x.J)
B.a8D=w([B.d_Z,B.d0_],x.c)
B.cZE=new C.a1(B.am_,["object",B.d05,B.vp,B.a8D,!1],x.J)
B.cWb=new C.a1(B.nz,["common_types.json#/$defs/DynamicNumber"],x.J)
B.cWK=new C.a1(B.vC,["number","The minimum allowed value."],x.J)
B.cWL=new C.a1(B.vC,["number","The maximum allowed value."],x.J)
B.d04=new C.a1(B.alY,[B.cWb,B.cWK,B.cWL],x.J)
B.cZF=new C.a1(B.am_,["object",B.d04,B.vp,B.a8D,!1],x.J)
B.cZV=new C.a1(D.cN,[],C.J("a1<c,tY>"))
B.z6=new C.a1(D.cN,[],C.J("a1<c,uF>"))
B.mq=new C.a1(D.cN,[],x.J)
B.d_9=new C.dD([E.zV,"Toque para iniciar",E.pt,"Conectando com o professor\u2026",E.kI,"Ouvindo voc\xea\u2026",E.jO,"Professor explicando\u2026",E.w8,"Ocorreu um erro",E.rP,"Sess\xe3o encerrada"],C.J("dD<r3,c>"))
B.d8D={invalidFunctionCall:0}
B.Qu=new C.a1(B.d8D,[!0],x.jk)
B.mt={type:0,properties:1,required:2,unevaluatedProperties:3}
B.d6J={value:0,currency:1,decimals:2,grouping:3}
B.d_b=new C.a1(B.dk,["common_types.json#/$defs/DynamicNumber","The monetary amount."],x.J)
B.d_n=new C.a1(B.dk,["common_types.json#/$defs/DynamicString","The ISO 4217 currency code (e.g., 'USD', 'EUR')."],x.J)
B.alk=new C.a1(B.dk,["common_types.json#/$defs/DynamicNumber","Optional. The number of decimal places to show. Defaults to 0 or 2 depending on locale."],x.J)
B.alj=new C.a1(B.dk,["common_types.json#/$defs/DynamicBoolean","Optional. If true, uses locale-specific grouping separators (e.g. '1,000'). If false, returns raw digits (e.g. '1000'). Defaults to true."],x.J)
B.cV5=new C.a1(B.d6J,[B.d_b,B.d_n,B.alk,B.alj],x.J)
B.crT=w(["currency","value"],x.c)
B.d_G=new C.a1(B.mt,["object",B.cV5,B.crT,!1],x.J)
B.Gv={value:0}
B.d8i={description:0}
B.cUe=new C.a1(B.d8i,["The value to check."],x.J)
B.cU6=new C.a1(B.Gv,[B.cUe],x.J)
B.d_H=new C.a1(B.mt,["object",B.cU6,B.vp,!1],x.J)
B.cU5=new C.a1(B.Gv,[B.Ga],x.J)
B.alq=new C.a1(B.mt,["object",B.cU5,B.vp,!1],x.J)
B.d9M={values:0}
B.d7s={type:0,description:1,items:2,minItems:3}
B.cWc=new C.a1(B.nz,["common_types.json#/$defs/DynamicBoolean"],x.J)
B.d0O=new C.a1(B.d7s,["array","The list of boolean values to evaluate.",B.cWc,2],x.J)
B.cWd=new C.a1(B.d9M,[B.d0O],x.J)
B.cNJ=w(["values"],x.c)
B.alr=new C.a1(B.mt,["object",B.cWd,B.cNJ,!1],x.J)
B.d9H={url:0}
B.d9B={type:0,format:1}
B.cZD=new C.a1(B.d9B,["string","uri"],x.J)
B.cwo=w([B.cZD,B.Qn,B.al0],x.c)
B.cUj=new C.a1(B.QX,["The URL to open.",B.cwo],x.J)
B.d0T=new C.a1(B.d9H,[B.cUj],x.J)
B.cMU=w(["url"],x.c)
B.d_I=new C.a1(B.mt,["object",B.d0T,B.cMU,!1],x.J)
B.d9L={value:0,pattern:1}
B.cWP=new C.a1(B.vC,["string","The regular expression to search for in the value. Uses the A2UI regex dialect: a portable subset of ECMAScript pattern syntax in Unicode mode with no flags. Matching is case-sensitive, '.' excludes line terminators, and '^' and '$' match only at the ends of the value. Backreferences, lookbehind, named groups and '\\p{...}' are not allowed. Patterns longer than 256 code points or that could backtrack catastrophically are rejected."],x.J)
B.cUf=new C.a1(B.d9L,[B.Ga,B.cWP],x.J)
B.cNI=w(["value","pattern"],x.c)
B.d_J=new C.a1(B.mt,["object",B.cUf,B.cNI,!1],x.J)
B.d_B=new C.a1(B.dk,["common_types.json#/$defs/DynamicBoolean","The boolean value to negate."],x.J)
B.cU3=new C.a1(B.Gv,[B.d_B],x.J)
B.d_K=new C.a1(B.mt,["object",B.cU3,B.vp,!1],x.J)
B.d7w={value:0,zero:1,one:2,two:3,few:4,many:5,other:6}
B.d_w=new C.a1(B.dk,["common_types.json#/$defs/DynamicNumber","The numeric value used to determine the plural category."],x.J)
B.d_i=new C.a1(B.dk,["common_types.json#/$defs/DynamicString","String for the 'zero' category (e.g., 0 items)."],x.J)
B.d_y=new C.a1(B.dk,["common_types.json#/$defs/DynamicString","String for the 'one' category (e.g., 1 item)."],x.J)
B.d_m=new C.a1(B.dk,["common_types.json#/$defs/DynamicString","String for the 'two' category (used in Arabic, Welsh, etc.)."],x.J)
B.d_z=new C.a1(B.dk,["common_types.json#/$defs/DynamicString","String for the 'few' category (e.g., small groups in Slavic languages)."],x.J)
B.d_h=new C.a1(B.dk,["common_types.json#/$defs/DynamicString","String for the 'many' category (e.g., large groups in various languages)."],x.J)
B.d_A=new C.a1(B.dk,["common_types.json#/$defs/DynamicString","The default/fallback string (used for general plural cases)."],x.J)
B.cU7=new C.a1(B.d7w,[B.d_w,B.d_i,B.d_y,B.d_m,B.d_z,B.d_h,B.d_A],x.J)
B.cNH=w(["value","other"],x.c)
B.d_L=new C.a1(B.mt,["object",B.cU7,B.cNH,!1],x.J)
B.d9K={value:0,format:1}
B.d_e=new C.a1(B.dk,["common_types.json#/$defs/DynamicValue","The date to format."],x.J)
B.d_d=new C.a1(B.dk,["common_types.json#/$defs/DynamicString","A Unicode TR35 date pattern string.\n\nToken Reference:\n- Year: 'yy' (26), 'yyyy' (2026)\n- Month: 'M' (1), 'MM' (01), 'MMM' (Jan), 'MMMM' (January)\n- Day: 'd' (1), 'dd' (01), 'E' (Tue), 'EEEE' (Tuesday)\n- Hour (12h): 'h' (1-12), 'hh' (01-12) - requires 'a' for AM/PM\n- Hour (24h): 'H' (0-23), 'HH' (00-23) - Military Time\n- Minute: 'mm' (00-59)\n- Second: 'ss' (00-59)\n- Period: 'a' (AM/PM)\n\nExamples:\n- 'MMM dd, yyyy' -> 'Jan 16, 2026'\n- 'HH:mm' -> '14:30' (Military)\n- 'h:mm a' -> '2:30 PM'\n- 'EEEE, d MMMM' -> 'Friday, 16 January'"],x.J)
B.d_8=new C.a1(B.d9K,[B.d_e,B.d_d],x.J)
B.cw_=w(["format","value"],x.c)
B.d_M=new C.a1(B.mt,["object",B.d_8,B.cw_,!1],x.J)
B.d6p={value:0,decimals:1,grouping:2}
B.d_g=new C.a1(B.dk,["common_types.json#/$defs/DynamicNumber","The number to format."],x.J)
B.d13=new C.a1(B.d6p,[B.d_g,B.alk,B.alj],x.J)
B.d_N=new C.a1(B.mt,["object",B.d13,B.vp,!1],x.J)
B.alR={type:0,description:1,properties:2,required:3}
B.alV={component:0,children:1,justify:2,align:3,weight:4}
B.cWs=new C.a1(B.fZ,["Column"],x.J)
B.als=new C.a1(B.z9,["Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list. Children cannot be defined inline, they must be referred to by ID.","common_types.json#/$defs/ChildList"],x.J)
B.cd_=w(["start","center","end","spaceBetween","spaceAround","spaceEvenly","stretch"],x.c)
B.cWR=new C.a1(B.ji,["string","Defines the arrangement of children along the main axis (vertically). Use 'spaceBetween' to push items to the edges (e.g. header at top, footer at bottom), or 'start'/'end'/'center' to pack them together.",B.cd_,"start"],x.J)
B.cqP=w(["center","end","start","stretch"],x.c)
B.cWU=new C.a1(B.ji,["string","Defines the alignment of children along the cross axis (horizontally). This is similar to the CSS 'align-items' property.",B.cqP,"stretch"],x.J)
B.cYu=new C.a1(B.alV,[B.cWs,B.als,B.cWR,B.cWU,B.hk],x.J)
B.d_X=new C.a1(B.alR,["object","A layout component that arranges its children vertically. To create a grid layout, nest Rows within this Column.",B.cYu,B.Pp],x.J)
B.cWz=new C.a1(B.fZ,["Row"],x.J)
B.cln=w(["center","end","spaceAround","spaceBetween","spaceEvenly","start","stretch"],x.c)
B.cWZ=new C.a1(B.ji,["string","Defines the arrangement of children along the main axis (horizontally). Use 'spaceBetween' to push items to the edges, or 'start'/'end'/'center' to pack them together.",B.cln,"start"],x.J)
B.cWT=new C.a1(B.ji,["string","Defines the alignment of children along the cross axis (vertically). This is similar to the CSS 'align-items' property, but uses camelCase values (e.g., 'start').",B.aeJ,"stretch"],x.J)
B.cYv=new C.a1(B.alV,[B.cWz,B.als,B.cWZ,B.cWT,B.hk],x.J)
B.d_Y=new C.a1(B.alR,["object","A layout component that arranges its children horizontally. To create a grid layout, nest Columns within this Row.",B.cYv,B.Pp],x.J)
B.d80={Weight:0}
B.cWM=new C.a1(B.vC,["number",y.v],x.J)
B.d0f=new C.a1(B.d80,[B.cWM],x.J)
B.d9I={type:0,description:1,allOf:2}
B.d95={component:0,label:1,variant:2,options:3,value:4,displayStyle:5,filterable:6,weight:7}
B.cWm=new C.a1(B.fZ,["ChoicePicker"],x.J)
B.d_x=new C.a1(B.dk,["common_types.json#/$defs/DynamicString","The label for the group of options."],x.J)
B.cJr=w(["multipleSelection","mutuallyExclusive"],x.c)
B.cWQ=new C.a1(B.ji,["string","A hint for how the choice picker should be displayed and behave.",B.cJr,"mutuallyExclusive"],x.J)
B.d6I={type:0,description:1,items:2}
B.d8O={label:0,value:1}
B.d_R=new C.a1(B.z9,["The text to display for this option.","common_types.json#/$defs/DynamicString"],x.J)
B.cWN=new C.a1(B.vC,["string","The stable value associated with this option."],x.J)
B.d0N=new C.a1(B.d8O,[B.d_R,B.cWN],x.J)
B.cBT=w(["label","value"],x.c)
B.cV1=new C.a1(B.QW,["object",B.d0N,B.cBT,!1],x.J)
B.cW7=new C.a1(B.d6I,["array","The list of available options to choose from.",B.cV1],x.J)
B.d_a=new C.a1(B.dk,["common_types.json#/$defs/DynamicStringList","The list of currently selected values. This should be bound to a string array in the data model."],x.J)
B.cqX=w(["checkbox","chips"],x.c)
B.cX0=new C.a1(B.ji,["string","The display style of the component.",B.cqX,"checkbox"],x.J)
B.cTZ=new C.a1(B.Gq,["boolean","If true, displays a search input to filter the options.",!1],x.J)
B.d_D=new C.a1(B.d95,[B.cWm,B.d_x,B.cWQ,B.cW7,B.d_a,B.cX0,B.cTZ,B.hk],x.J)
B.crp=w(["component","options","value"],x.c)
B.cVn=new C.a1(B.hm,["object",B.d_D,B.crp],x.J)
B.ceI=w([B.vu,B.cVn],x.c)
B.d0U=new C.a1(B.d9I,["object","A component that allows selecting one or more options from a list.",B.ceI],x.J)
B.d9V={t:0,n:1,r:2,f:3,v:4}
B.d12=new C.a1(B.d9V,[9,10,13,12,11],C.J("a1<c,p>"))
B.d5v=new A.P1("MEDIA_RESOLUTION_UNSPECIFIED",0,"unspecified")
B.d5w=new A.P1("MEDIA_RESOLUTION_HIGH",3,"high")
B.d5x=new A.P1("MEDIA_RESOLUTION_LOW",1,"low")
B.d5y=new A.P1("MEDIA_RESOLUTION_MEDIUM",2,"medium")
B.d5z=new A.P1("MEDIA_RESOLUTION_ULTRA_HIGH",4,"ultraHigh")
B.d5F=new AG.DF(A4.bE,"Ouvindo voc\xea no Professor",null)
B.Gi=new C.Xo(0,"escolha")
B.iF=new C.Xo(1,"camera")
B.ru=new C.Xo(3,"leis")
B.Gp=new A.Xy("cyclic",3,"cyclic")
B.QS=new A.Xy("pending",1,"pending")
B.ny=new A.Xy("resolved",0,"resolved")
B.QT=new A.Xy("unknown-type",2,"unknownType")
B.ddI=new C.v(0.35,-0.12)
B.deG=new A.XC("OUTCOME_DEADLINE_EXCEEDED",3,"deadlineExceeded")
B.deH=new A.XC("OUTCOME_FAILED",2,"failed")
B.deI=new A.XC("OUTCOME_OK",1,"ok")
B.amM=new A.XC("OUTCOME_UNSPECIFIED",0,"unspecified")
B.b4J=new C.O(16,18,16,6)
B.dXo=new C.o(!0,D.c7,null,null,null,null,12,D.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.efd=new C.F("Conversas passadas",null,B.dXo,null,null,null,null,null,null,null,null)
B.df_=new C.B(B.b4J,B.efd,null)
B.ehC=new C.F("Nenhuma conversa salva ainda. A conversa atual aparece aqui.",null,Ae.Am,null,null,null,null,null,null,null,null)
B.dfu=new C.B(D.af,B.ehC,null)
B.b4R=new C.O(16,32,16,32)
B.eoN=new C.F("Nada gravado ainda. Inicie o \u201cMe explique\u201d e a conversa aparece aqui.",null,D.eJ,D.I,null,null,null,null,null,null,null)
B.dg_=new C.B(B.b4R,B.eoN,null)
B.Rq=new A.y5(0,"ZERO")
B.dE=new A.y5(1,"ONE")
B.rC=new A.y5(2,"TWO")
B.jJ=new A.y5(3,"FEW")
B.jj=new A.y5(4,"MANY")
B.dx=new A.y5(5,"OTHER")
B.dOt=new C.ab(14,14,D.og,null)
B.egK=new C.F("Conectando\u2026",null,Ay.nR,null,null,null,null,null,null,null,null)
B.aRn=new AZ.Vk(B.dOt,B.egK,null,L.mQ,G.fU,null,null)
B.aQa=new C.cU(D.v,null,null,B.aRn,null)
B.dsx=new C.dV(0,110,0,null,null,null,B.aQa,null)
B.cjh=w([D.xF,D.J,D.qh],x.Z)
B.bYR=new C.aZ(D.aT,D.b7,D.R,B.cjh,D.yK,null)
B.aKM=new C.u(null,null,null,null,null,B.bYR,D.k)
B.b0u=new C.co(B.aKM,D.aI,null,null)
B.byr=new C.e6(!0,B.b0u,null)
B.dsz=new C.dV(0,0,0,0,null,null,B.byr,null)
B.cmu=w([A_.BZ,D.tW,D.xF],x.Z)
B.bYq=new C.aZ(D.b7,D.aT,D.R,B.cmu,Ar.r7,null)
B.aJE=new C.u(null,null,null,null,null,B.bYq,D.k)
B.b0P=new C.co(B.aJE,D.aI,null,null)
B.dsF=new C.dV(0,0,0,0,null,null,B.b0P,null)
B.dt9=new F.rZ(y.K)
B.dta=new F.rZ("O servidor do Professor ainda n\xe3o est\xe1 no modelo econ\xf4mico novo. Tente de novo em instantes.")
B.dtc=new F.rZ("N\xe3o encontrei uma c\xe2mera dispon\xedvel neste aparelho.")
B.du5=new C.X(0,!1)
B.dxy=new C.X("accessibility","accessibility")
B.dxX=new C.X("checks","checks")
B.dz3=new C.ajW(!0,null)
B.dzc=new C.X("metadata","metadata")
B.dDx=new C.aH("root",null,null)
B.dEk=new C.d0([null,B.dDx,"root","/"])
B.dGj=new A.PQ("OVERLAPPING_ALTERNATION",3,"overlappingAlternation")
B.dGk=new A.PQ("UNSUPPORTED_SYNTAX",1,"unsupportedSyntax")
B.dGl=new A.PQ("ADJACENT_OVERLAP",4,"adjacentOverlap")
B.dGm=new A.PQ("NESTED_QUANTIFIER",2,"nestedQuantifier")
B.arX=new A.PQ("PATTERN_TOO_LONG",0,"patternTooLong")
B.as0=new A.lG(null)
B.fny=new A.a1K(10,null)
B.edv=new C.F("Ao vivo \xb7 encerrar",null,null,null,null,null,D.w,null,1,null,null)
B.ban=new C.bP(1,D.ao,B.edv,null)
B.ceN=w([B.fny,D.P,B.ban],x.p)
B.dHT=new C.aV(D.F,D.d,D.H,D.j,null,D.i,null,0,B.ceN,null)
B.aRx=new C.hK(2,null,null,null,null,B.om,null,null,null,null)
B.dOG=new C.ab(14,14,B.aRx,null)
B.e8B=new C.o(!0,B.om,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ekm=new C.F("Carregando reda\xe7\xe3o do artigo\u2026",null,B.e8B,null,null,null,D.w,null,1,null,null)
B.bat=new C.bP(1,D.ao,B.ekm,null)
B.clz=w([B.dOG,D.P,B.bat],x.p)
B.dI1=new C.aV(D.F,D.d,D.e,D.j,null,D.i,null,0,B.clz,null)
B.ei7=new C.F("Conectando\u2026",null,null,null,null,null,D.w,null,1,null,null)
B.baa=new C.bP(1,D.ao,B.ei7,null)
B.cjJ=w([D.lv,D.P,B.baa],x.p)
B.as8=new C.aV(D.F,D.d,D.H,D.j,null,D.i,null,0,B.cjJ,null)
B.fnz=new A.a1K(8,null)
B.enB=new C.F("AO VIVO",null,A9.Ay,null,null,null,null,null,null,null,null)
B.chQ=w([B.fnz,D.aS,B.enB],x.p)
B.dIS=new C.aV(D.F,D.d,D.H,D.j,null,D.i,null,0,B.chQ,null)
B.d8z={icon:0,avatar:1}
B.dKI=new C.c6(B.d8z,2,x.M)
B.d7N={AccessibilityAttributes:0,Action:1,CheckRule:2,Checkable:3,ChildList:4,ComponentCommon:5,ComponentId:6,DataBinding:7,DynamicBoolean:8,DynamicNumber:9,DynamicString:10,DynamicStringList:11,DynamicValue:12,FunctionCall:13}
B.dKL=new C.c6(B.d7N,14,x.M)
B.d9P={http:0,https:1,mailto:2,tel:3}
B.dKM=new C.c6(B.d9P,4,x.M)
B.d8k={description:0,title:1,default:2,deprecated:3,readOnly:4,writeOnly:5,examples:6,"x-a2ui-url-context":7}
B.zB=new C.c6(B.d8k,8,x.M)
B.d6x={id:0,component:1,"@catalogId":2,"@metadata":3}
B.dKP=new C.c6(B.d6x,4,x.M)
B.d8A={id:0,component:1}
B.dKV=new C.c6(B.d8A,2,x.M)
B.d8y={functionCallId:0,value:1,error:2}
B.dL_=new C.c6(B.d8y,3,x.M)
B.d6o={VALIDATION_FAILED:0,UNALLOWED_PARENT:1,UNALLOWED_CHILD:2}
B.dL3=new C.c6(B.d6o,3,x.M)
B.d9R={surfaceId:0,catalogId:1,sendDataModel:2,components:3,dataModel:4,metadata:5}
B.dL5=new C.c6(B.d9R,6,x.M)
B.d7K={surfaceId:0,path:1,value:2}
B.dL6=new C.c6(B.d7K,3,x.M)
B.d9q={surfaceId:0,components:1}
B.dL9=new C.c6(B.d9q,2,x.M)
B.d6F={ComponentId:0,DynamicString:1,DynamicNumber:2,DynamicBoolean:3,DynamicStringList:4,DynamicValue:5,DataBinding:6,FunctionCall:7,ChildList:8,Action:9,CheckRule:10,AccessibilityAttributes:11,Child:12,FunctionCommon:13,IndexSystemFunction:14,Surface:15,CallId:16,FunctionResponse:17,Extensions:18}
B.Hb=new C.c6(B.d6F,19,x.M)
B.d84={surfaceId:0,functionCallId:1,callFunction:2}
B.dLe=new C.c6(B.d84,3,x.M)
B.d8e={code:0,message:1}
B.dLg=new C.c6(B.d8e,2,x.M)
B.d8Y={oneOf:0,anyOf:1,not:2,if:3,then:4,else:5,dependentRequired:6,dependentSchemas:7,patternProperties:8,propertyNames:9,minProperties:10,maxProperties:11,const:12,enum:13}
B.dLi=new C.c6(B.d8Y,14,x.M)
B.dLj=new C.hN([B.td,B.Ji],C.J("hN<k_>"))
B.d8L={allOf:0,properties:1,required:2,description:3}
B.dLk=new C.c6(B.d8L,4,x.M)
B.d7g={"@call":0,catalogId:1,args:2}
B.asY=new C.c6(B.d7g,3,x.M)
B.d8p={"v0.8":0,"v0.9":1,"v0.9.1":2,"v1.0":3,"1.0":4}
B.dLm=new C.c6(B.d8p,5,x.M)
B.d6z={"@path":0,"@call":1}
B.Hc=new C.c6(B.d6z,2,x.M)
B.dLr=new C.c6(B.alX,1,x.M)
B.dLz=new C.c6(D.cN,0,C.J("c6<Q>"))
B.d6T={id:0,component:1,child:2,surfaceId:3,catalogId:4,"@catalogId":5,componentId:6}
B.dLB=new C.c6(B.d6T,7,x.M)
B.d87={createSurface:0,updateComponents:1,updateDataModel:2,deleteSurface:3}
B.dLE=new C.c6(B.d87,4,x.M)
B.d7S={$defs:0,components:1,definitions:2,dependencies:3,dependentSchemas:4,functions:5,patternProperties:6,properties:7,styles:8}
B.dLG=new C.c6(B.d7S,9,x.M)
B.dLK=new C.c6(B.Gv,1,x.M)
B.d9m={const:0,default:1,enum:2,examples:3}
B.dLL=new C.c6(B.d9m,4,x.M)
B.d7u={callRendererFunction:0,agentFunctionResponse:1}
B.dLN=new C.c6(B.d7u,2,x.M)
B.d6D={AccessibilityAttributes:0,Action:1,CheckRule:2,Checkable:3,ChildList:4,ComponentCommon:5,ComponentId:6,DataBinding:7,DynamicBoolean:8,DynamicNumber:9,DynamicString:10,DynamicStringList:11,DynamicValue:12,FunctionCall:13,CallId:14,Child:15,Extensions:16,FunctionCommon:17,FunctionResponse:18,IndexSystemFunction:19,Surface:20}
B.dLR=new C.c6(B.d6D,21,x.M)
B.d9p={surfaceId:0}
B.dLU=new C.c6(B.d9p,1,x.M)
B.dLV=new C.hN(["__proto__","constructor","prototype"],C.J("hN<c>"))
B.d82={theme:0,anyComponent:1,anyFunction:2}
B.at4=new C.c6(B.d82,3,x.M)
B.d93={"@catalogId":0,"@metadata":1,"@accessibility":2,"@checks":3}
B.dM_=new C.c6(B.d93,4,x.M)
B.d8v={"/me-explique":0,"/estudos/questoes":1,"/estudos/flashcards":2,"/vade-mecum":3,"/biblioteca":4,"/videoaulas":5,"/resumos-juridicos":6,"/mapas-mentais":7,"/chat-juridico":8}
B.dM0=new C.c6(B.d8v,9,x.M)
B.d6W={theme:0,styles:1,themeSchema:2}
B.dM3=new C.c6(B.d6W,3,x.M)
B.d6G={"^":0,$:1,"\\":2,".":3,"*":4,"+":5,"?":6,"(":7,")":8,"[":9,"]":10,"{":11,"}":12,"|":13,"/":14}
B.dM6=new C.c6(B.d6G,15,x.M)
B.d7A={"/$defs/anyFunction":0,"/$defs/anyComponent":1}
B.dMa=new C.c6(B.d7A,2,x.M)
B.d8s={surfaceId:0,catalogId:1,theme:2,sendDataModel:3}
B.dMc=new C.c6(B.d8s,4,x.M)
B.d6t={numeric:0,formatNumber:1,formatCurrency:2,pluralize:3}
B.dMd=new C.c6(B.d6t,4,x.M)
B.dOk=new C.ab(40,null,null,null)
B.bwK=new C.a4(D.cL,20,D.a5,null,null,null)
B.dOx=new C.ab(44,44,B.bwK,null)
B.dOC=new C.ab(16,16,AI.Kb,null)
B.btT=new C.a4(AU.uH,14,D.f,null,null,null)
B.dOQ=new C.ab(32,32,B.btT,null)
B.bwo=new C.a4(D.cL,16,D.c7,null,null,null)
B.dOX=new C.ab(32,32,B.bwo,null)
B.btC=new C.a4(AA.lb,20,D.a5,null,null,null)
B.dPc=new C.ab(48,48,B.btC,null)
B.ej7=new C.F("N\xe3o consegui gerar o arquivo.",null,null,null,null,null,null,null,null,null,null)
B.dQj=new C.ef(B.ej7,null,null,null,null,null,null,null,null,null,null,null,null,D.ac,!1,null,null,null,D.t,null)
B.ef4=new C.F("Transcri\xe7\xe3o copiada.",null,null,null,null,null,null,null,null,null,null)
B.dQz=new C.ef(B.ef4,null,null,null,null,null,null,null,null,null,null,null,null,D.ac,!1,null,null,null,D.t,null)
B.aua=new A.acY(0,"None")
B.HE=new A.acY(1,"Alphabetic")
B.SG=new A.acY(2,"Numeric")
B.auf=new C.m8("preact-signals")
B.dR9=new C.m8("Intl.locale")
B.dRC=new A.bKl(0,"generateContent")
B.dTe=new C.bq("\u2022 ",null,null,D.a7,null,null,"",null,null,null,null)
B.dTh=new C.bq("",null,null,D.a7,null,null,null,null,null,null,null)
B.dVO=new C.o(!0,B.om,null,null,null,null,12,D.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dYk=new C.o(!0,D.f,null,null,null,null,12,D.S,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dYJ=new C.o(!0,D.o,null,null,null,null,12,D.aN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.I6=new C.o(!0,null,null,null,null,null,13,D.aN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e0g=new C.o(!0,D.es,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e0t=new C.o(!0,B.om,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.awb=new C.o(!0,B.om,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e1m=new C.o(!0,D.es,null,null,null,null,12.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e3F=new C.o(!0,D.f,null,"PlusJakartaSans",null,null,15,D.E,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e4J=new C.o(!0,D.es,null,null,null,null,12,D.aN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e4K=new C.o(!0,D.f,null,null,null,null,9,D.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e5d=new C.o(!0,D.a5,null,null,null,null,15,D.S,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e5s=new C.o(!0,D.bs,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e5F=new C.o(!0,D.c7,null,null,null,null,12,null,D.bw,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e6u=new C.o(!0,D.f,null,"PlusJakartaSans",null,null,14,D.E,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e6X=new C.o(!0,D.a2,null,null,null,null,11,D.E,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e8f=new C.o(!0,D.iW,null,null,null,null,12,D.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ecx=new C.F("Ver Premium",null,null,null,null,null,null,null,null,null,null)
B.ed5=new C.F("Agora n\xe3o",null,A1.TX,null,null,null,null,null,null,null,null)
B.dV0=new C.o(!0,D.f,null,"PlusJakartaSans",null,null,18,D.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.edB=new C.F("Professor ao vivo por IA",null,B.dV0,D.I,null,null,null,null,null,null,null)
B.edG=new C.F("Artigos mais estudados:",null,B.awb,null,null,null,null,null,null,null,null)
B.efa=new C.F("TXT",null,null,null,null,null,null,null,null,null,null)
B.egV=new C.F("2. QUAL ARTIGO DESEJA ENTENDER?",null,B.avI,null,null,null,null,null,null,null,null)
B.dZP=new C.o(!0,null,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ei4=new C.F("Ou escolha um artigo de lei espec\xedfico do Vade Mecum",null,B.dZP,null,null,null,null,null,null,null,null)
B.dXO=new C.o(!0,D.c7,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eiy=new C.F("GenUI com A2UI: a interface vem em cards seguros do aplicativo. Firebase AI e opcional, desligado por padrao e so chama com confirmacao de quota.",null,B.dXO,null,null,null,null,null,null,null,null)
B.e4l=new C.o(!0,D.f,null,"PlusJakartaSans",null,null,20,D.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eki=new C.F("Professor Jur\xeddico IA",null,B.e4l,D.I,null,null,null,null,null,null,null)
B.ekt=new C.F("Aponte para o livro, slide ou caderno",null,AB.px,D.I,null,null,null,null,null,null,null)
B.e2F=new C.o(!0,D.f,null,"PlusJakartaSans",null,null,16,D.E,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,D.P9,null,null,null)
B.eky=new C.F("PROFESSOR",null,B.e2F,null,null,null,null,null,null,null,null)
B.e4e=new C.o(!0,D.a5,null,"PlusJakartaSans",null,null,16,D.E,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ekA=new C.F("Explica\xe7\xe3o salva",null,B.e4e,null,null,null,null,null,null,null,null)
B.elM=new C.F("Conversa pausada",null,A1.TX,D.I,null,null,null,null,null,null,null)
B.emb=new C.F("Alterar Artigo",null,B1.Aw,null,null,null,null,null,null,null,null)
B.e_S=new C.o(!0,D.c7,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.emo=new C.F("Explica\xe7\xf5es faladas e interativas tanto pela c\xe2mera quanto no di\xe1logo livre com seu professor.",null,B.e_S,D.I,null,null,null,null,null,null,null)
B.emq=new C.F("Baixar PDF",null,null,null,null,null,null,null,null,null,null)
B.emS=new C.F("Gerar e gastar quota",null,null,null,null,null,null,null,null,null,null)
B.en1=new C.F("Gerar cards com Firebase AI?",null,null,null,null,null,null,null,null,null,null)
B.f4E=C.cM("IH")
B.f4T=C.cM("lG<@>")
B.f56=C.cM("a0_<@>")
B.f5d=C.cM("@")
B.f5u=new A.Ry("URL_RETRIEVAL_STATUS_SUCCESS",1,"success")
B.ayW=new A.Ry("URL_RETRIEVAL_STATUS_UNSPECIFIED",0,"unspecified")
B.f5v=new A.Ry("URL_RETRIEVAL_STATUS_PAYWALL",3,"paywall")
B.f5w=new A.Ry("URL_RETRIEVAL_STATUS_UNSAFE",4,"unsafe")
B.f5x=new A.Ry("URL_RETRIEVAL_STATUS_ERROR",2,"error")
B.ayX=new A.a_L(!0,!0,!0,!1,null)
B.fqd=new A.a_L(!1,!1,!1,!1,null)
B.f5B=new A.a_L(!0,!0,!0,!0,null)
B.f5J=new A.ic(!1,"Please enter a valid email address (e.g. user@example.com).","INVALID_EMAIL","error")
B.wu=new A.ic(!0,null,null,null)
B.f6z=new C.z("professor-nova-conversa",x.O)
B.f9w=new C.z("professor-leis-busca",x.O)
B.faW=new C.z("professor-personagem-central",x.O)
B.fdt=new C.z("professor-leis-artigo",x.O)
B.fdT=new C.z("professor-menu-conversas",x.O)
B.fe=new A.aNc("failed")
B.nZ=new A.aNc("pending")
B.fn6=new A.a1x(!1,null)
B.fn7=new A.a1x(!0,null)})();(function staticFields(){$.e4J=null
$.e4K=null
$.e4L=null
$.e4M=null
$.dR4=C.uY("_lastQuoRemDigits")
$.dR5=C.uY("_lastQuoRemUsed")
$.aeR=C.uY("_lastRemUsed")
$.dR6=C.uY("_lastRem_nsh")
$.e7h=null
$.hW=0
$.NS=B.aua
$.dOP=C.H(x.N,C.J("avx"))
$.e8K=!1
$.dZX=C.H(x.N,x.r)
$.dPA=C.H(x.N,C.J("pL<c?>"))
$.e0v=C.H(x.N,C.J("P3"))
$.e0w=C.H(x.N,C.J("a2N"))
$.dPB=C.H(x.N,C.J("eXr"))
$.e_F=null
$.e_E=null
$.e7o=null
$.jC=0
$.k5=0
$.eFN=null
$.kZ=0
$.Gr=0
$.dB4=0
$.dDo=null
$.x_=0
$.aZ9=0
$.ns=null
$.dH8=0
$.aqF=0
$.e9N=0
$.eak=0
$.dDn=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"eXF","vj",()=>A.a0b(0))
w($,"eXD","Ua",()=>A.a0b(1))
w($,"eXE","eg5",()=>A.a0b(2))
w($,"eXB","dWc",()=>$.Ua().mW(0))
w($,"eXz","dWb",()=>A.a0b(1e4))
v($,"eXC","eg4",()=>C.V("^\\s*([+-]?)((0x[a-f0-9]+)|(\\d+)|([a-z0-9]+))\\s*$",!1,!1,!1,!1))
w($,"eXA","eg3",()=>C.ayz(8))
w($,"f1e","eiR",()=>C.V("<a2ui-json(?:\\s[^>]*)?>",!1,!1,!1,!1))
w($,"f0I","ark",()=>C.V("</a2ui-json\\s*>",!1,!1,!1,!1))
w($,"eYK","egQ",()=>C.V("^</a2ui-json\\s*$",!0,!1,!1,!1))
w($,"eZV","dMZ",()=>C.V("^```[a-zA-Z0-9_-]*\\s*",!1,!1,!1,!1))
w($,"f0m","dN4",()=>C.V("\\s*```[a-zA-Z0-9_-]*$",!1,!1,!1,!1))
w($,"f_q","dWD",()=>C.V("^[ \\t]*```[a-zA-Z0-9_-]*[ \\t]*\\r?\\n?",!0,!1,!0,!1))
w($,"eYL","egR",()=>C.V("\\r?\\n?[ \\t]*```[ \\t]*\\r?\\n?$",!0,!1,!1,!1))
w($,"eZs","ehl",()=>C.V('^[ \\t]*(?:\\[\\s*(?:\\{|\\]|$)|\\{\\s*(?:"|\\}|$))',!0,!1,!0,!1))
w($,"f1d","dNb",()=>C.V("^`*$",!0,!1,!1,!1))
w($,"eZ1","arg",()=>C.V("^`+|`+$",!0,!1,!1,!1))
w($,"eY4","egj",()=>C.V("^(\\\\(u[0-9a-fA-F]{0,3})?)?$",!0,!1,!1,!1))
w($,"f_m","ehX",()=>C.V("^-?(0|[1-9][0-9]*)(\\.[0-9]+)?([eE][+-]?[0-9]+)?$",!0,!1,!1,!1))
w($,"f_u","dWF",()=>C.l8("partialResults"))
w($,"f0n","eiy",()=>C.l8("CatalogConfig.transformedCatalog"))
w($,"eYw","egF",()=>C.V("^(?:0|[1-9][0-9]*)$",!0,!1,!1,!1))
w($,"eZn","ehg",()=>C.V("~(?![01])",!0,!1,!1,!1))
w($,"eZj","ehc",()=>C.V("^(?:0|[1-9]\\d*)$",!0,!1,!1,!1))
w($,"eYW","egZ",()=>C.V(y.F,!0,!1,!1,!1))
w($,"eZ2","eh1",()=>C.V("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",!0,!1,!1,!1))
w($,"eYT","egY",()=>C.V("yyyy|yy|MMMM|MMM|MM|M|EEEE|E|dd|d|HH|H|hh|h|mm|ss|a",!0,!1,!1,!1))
w($,"f0j","eiv",()=>C.V("[T ]\\d{2}(?::?\\d{2}(?::?\\d{2}(?:[.,]\\d+)?)?)?(?:([zZ])|([+-])(\\d{2})(?::?(\\d{2}))?)$",!0,!1,!1,!1))
w($,"f0x","eiG",()=>C.V("^([+-]?\\d{4,6})-?(\\d{2})-?(\\d{2})(?:[T ](\\d{2})(?::?(\\d{2})(?::?(\\d{2}))?)?)?",!0,!1,!1,!1))
w($,"eT9","dVD",()=>{var u=J.w(A.aZL(B.bT),"$defs")
u.toString
return x.G.a(u)})
w($,"eT8","b_y",()=>C.l8("read schemas"))
w($,"eT7","zA",()=>C.l8("inlined catalogDefRef nodes"))
w($,"eTx","a3M",()=>C.V("^(?:0|[1-9]\\d*)$",!0,!1,!1,!1))
w($,"eTw","ee2",()=>C.V("~(?![01])",!0,!1,!1,!1))
w($,"f_l","ehW",()=>C.V(y.F,!0,!1,!1,!1))
w($,"f0y","eiH",()=>C.V("^\\p{XID_Continue}$",!0,!1,!1,!0))
w($,"f_7","ehL",()=>C.fW("a2ui.EventNotifier"))
w($,"eYZ","dWq",()=>A.a30(B.c86))
w($,"f_g","ehS",()=>A.dx9($.dWq()))
w($,"f0w","dWR",()=>A.a30(B.c9U))
w($,"f_i","ehU",()=>A.dx9($.dWR()))
w($,"f0b","dWL",()=>A.a30(B.cc5))
w($,"f_h","ehT",()=>A.dx9($.dWL()))
w($,"eZ0","eh0",()=>A.a30(B.cgt))
w($,"eYG","dWm",()=>C.a5(["d",$.dWq(),"D",$.ehS(),"w",$.dWR(),"W",$.ehU(),"s",$.dWL(),"S",$.ehT()],x.N,C.J("L<fK>")))
w($,"eYP","egV",()=>C.un(null,null,x.N,C.J("ab_")))
w($,"f_M","eic",()=>C.V("^[vV]?(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:\\.(0|[1-9]\\d*))?(?:-((?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\\.(?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\\+([0-9a-zA-Z-]+(?:\\.[0-9a-zA-Z-]+)*))?$",!0,!1,!1,!1))
w($,"f_p","ei_",()=>C.V("^\\d+$",!0,!1,!1,!1))
w($,"f0p","eiA",()=>C.V("^[\\p{XID_Start}_]\\p{XID_Continue}*$",!0,!1,!1,!0))
w($,"eVB","ef6",()=>C.V("Message '(\\w+)' is missing required field '([\\w.@]+)'",!0,!1,!1,!1))
w($,"eVA","ef5",()=>C.V("Field '([\\w.@]+)' must be",!0,!1,!1,!1))
w($,"f_5","dWA",()=>C.fW("a2ui_core.resolution"))
w($,"eTv","ee1",()=>C.V("^\\d+$",!0,!1,!1,!1))
w($,"f0d","dWN",()=>C.l8(null))
w($,"f_H","ei7",()=>C.l8(null))
w($,"eYv","egE",()=>C.l8(null))
w($,"f0c","dWM",()=>C.l8("a2ui.stringNumericArgs"))
w($,"f_6","ehJ",()=>C.fW("a2ui_core.resolution"))
w($,"f_S","eif",()=>C.V("^[a-zA-Z_][a-zA-Z_0-9]*$",!0,!1,!1,!1))
w($,"f_v","dWG",()=>C.V("^(?:(?:\\/(?:[^~\\/]|~[01])*)*|(?:[^~\\/]|~[01])+(?:\\/(?:[^~\\/]|~[01])*)*)$",!0,!1,!1,!1))
w($,"f0t","eiD",()=>C.l8(null))
w($,"f_G","ei6",()=>C.V("^@([^@]|$)",!0,!1,!1,!1))
w($,"eVQ","efd",()=>C.V('Required property "([^"]+)"',!0,!1,!1,!1))
w($,"eST","dVB",()=>{var u=null,t="https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",s=A.ekp(t,C.a([A.uc(u,A.j7(B.d_H),u,"Checks that the value is not null, undefined, or empty.","required",u,B.pR),A.uc(u,A.j7(B.d_J),u,"Checks that the value matches a regular expression string.","regex",u,B.pR),A.uc(u,A.j7(B.cZE),u,"Checks string or array length constraints.","length",u,B.pR),A.uc(u,A.j7(B.cZF),u,"Checks numeric range constraints.","numeric",u,B.pR),A.uc(u,A.j7(B.alq),u,"Checks that the value is a valid email address.","email",u,B.pR),A.uc(u,A.j7(B.alq),u,"Performs string interpolation of data model values and other functions in the catalog functions list and returns the resulting string. The value string can contain interpolated expressions in the `${expression}` format. Supported expression types include: JSON Pointer paths to the data model (e.g., `${/absolute/path}` or `${relative/path}`), and renderer-side function calls (e.g., `${now()}`). Function arguments must be named (e.g., `${formatDate(value:${/currentDate}, format:'MM-dd')}`). To include a literal `${` sequence, escape it as `\\${`.","formatString",u,B.te),A.uc(u,A.j7(B.d_N),u,"Formats a number with the specified grouping and decimal precision.","formatNumber",u,B.te),A.uc(u,A.j7(B.d_G),u,"Formats a number as a currency string.","formatCurrency",u,B.te),A.uc(u,A.j7(B.d_M),u,"Formats a timestamp into a string using a pattern.","formatDate",u,B.te),A.uc(u,A.j7(B.d_L),u,"Returns a localized string based on the count. Explicit 'zero' (when value is 0), 'one' (when value is 1), and 'two' (when value is 2) arguments take precedence when provided; otherwise resolves the Common Locale Data Repository (CLDR) plural category (zero, one, two, few, many, other). Requires an 'other' fallback. For English, just use 'one' and 'other'.","pluralize",u,B.te),A.uc(u,A.j7(B.d_I),u,"Opens the specified URL in a browser or handler (requires user activation). This function has no return value.","openUrl",!0,B.o2),A.uc(u,A.j7(B.alr),u,"Performs a logical AND operation on a list of boolean values.","and",u,B.B2),A.uc(u,A.j7(B.alr),u,"Performs a logical OR operation on a list of boolean values.","or",u,B.B2),A.uc(u,A.j7(B.d_K),u,"Performs a logical NOT operation on a boolean value.","not",u,B.B2)],C.J("q<lC>")),A.eI1("en-US",u))
return A.dYi(C.a([A.oh(u,u,"Text",A.j7(B.cVg)),A.oh(u,u,"Image",A.j7(B.cVc)),A.oh(u,u,"Icon",A.j7(B.cVd)),A.oh(u,u,"Video",A.j7(B.cVm)),A.oh(u,u,"AudioPlayer",A.j7(B.cV8)),A.oh(u,u,"Row",A.j7(B.d_Y)),A.oh(u,u,"Column",A.j7(B.d_X)),A.oh(u,u,"List",A.j7(B.cVf)),A.oh(u,u,"Card",A.j7(B.cVp)),A.oh(u,u,"Tabs",A.j7(B.cVe)),A.oh(u,u,"Modal",A.j7(B.cVj)),A.oh(u,u,"Divider",A.j7(B.cVo)),A.oh(u,u,"Button",A.j7(B.cYE)),A.oh(u,u,"TextField",A.j7(B.cYG)),A.oh(u,u,"CheckBox",A.j7(B.cYF)),A.oh(u,u,"ChoicePicker",A.j7(B.d0U)),A.oh(u,u,"Slider",A.j7(B.cYD)),A.oh(u,u,"DateTimeInput",A.j7(B.cYC))],C.J("q<l5>")),B.d0f,"Unified catalog of basic A2UI components and functions.",s,t,'For layout, use the Row and Column components to organize other components.\n\n## Catalog Guidelines\n\n1. String Concatenation & Formatting: A2UI does not support binary operators like \'+\' or formatting symbols. To concatenate strings or dynamically inject data bindings into text, you must use the catalog function `formatString(value)` where the value string contains placeholders formatted as `${expression}`:\n   formatString("Hello ${/user/name}")\n\n2. Strict Hierarchy: You must strictly adhere to the requested component nesting and hierarchy. If the prompt specifies that a component is \'inside\' or \'contained in\' another component, you MUST place it as a child of that specific component, not as a sibling or in a different container.\n\n3. Validation Checks: When components support validation checks, specify any custom error messages directly as the \'message\' inside the check. Do NOT create separate text-display components to display validation errors.\n\n## Examples\n\nExample 1: Dynamic text form\n```json\n[\n  {\n    "version": "1.0",\n    "createSurface": {\n      "surfaceId": "main",\n      "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",\n      "components": [\n        {\n          "id": "root",\n          "component": "Column",\n          "children": ["repField", "valueField"]\n        },\n        {\n          "id": "repField",\n          "component": "TextField",\n          "label": "Representative",\n          "value": {"@path": "/form/rep"},\n          "placeholder": "Enter name"\n        },\n        {\n          "id": "valueField",\n          "component": "TextField",\n          "label": "Deal Value",\n          "value": {"@path": "/form/value"},\n          "placeholder": "0.00",\n          "variant": "number",\n          "@checks": [\n            {\n              "condition": {\n                "@call": "required",\n                "args": {"value": {"@path": "/form/value"}}\n              },\n              "message": "Deal value is required."\n            }\n          ]\n        }\n      ],\n      "dataModel": {\n        "form": {\n          "rep": "John Doe",\n          "value": 1500.00\n        }\n      }\n    }\n  }\n]\n```\n\nExample 2: Dynamic list with templates\n```json\n[\n  {\n    "version": "1.0",\n    "createSurface": {\n      "surfaceId": "main",\n      "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",\n      "components": [\n        {\n          "id": "root",\n          "component": "Card",\n          "child": "breedList"\n        },\n        {\n          "id": "breedList",\n          "component": "List",\n          "children": {\n            "path": "/breeds",\n            "componentId": "breedTemplate"\n          },\n          "direction": "horizontal"\n        },\n        {\n          "id": "breedTemplate",\n          "component": "Image",\n          "url": {"@path": "url"}\n        }\n      ],\n      "dataModel": {\n        "breeds": [\n          {\n            "url": "https://example.com/poodle.jpg"\n          },\n          {\n            "url": "https://example.com/lab.jpg"\n          }\n        ]\n      }\n    }\n  }\n]\n```',B.bT,t,"A2UI Basic Catalog",x.mc,x.h)})
w($,"eSU","edK",()=>A.a52("Button",A.eID()))
w($,"eSV","edL",()=>A.a52("Card",A.eIM()))
w($,"eSW","edM",()=>A.a52("Column",A.eJl()))
w($,"eSX","edN",()=>A.a52("Divider",A.eKl()))
w($,"eSY","edO",()=>A.a52("Row",A.eQW()))
w($,"eSZ","edP",()=>A.a52("Text",A.eRI()))
w($,"eYM","egS",()=>C.aDS(57345))
w($,"eYF","egM",()=>C.aDS(57352))
w($,"eZb","eh8",()=>C.V("^ {0,3}(#{1,6})(?:[ \\t]|$)",!0,!1,!1,!1))
w($,"f_A","ei2",()=>C.V("^ {0,3}>[ \\t]?",!0,!1,!1,!1))
w($,"eZY","ehG",()=>C.V("^( *)[-*+][ \\t]+",!0,!1,!1,!1))
w($,"eZl","ehe",()=>C.a([new C.X(C.V("!?\\[([^\\[\\]\\n]*)\\]\\([^()\\[\\]\\n]*\\)",!0,!1,!1,!1),null),new C.X(C.V("\\*\\*(.+?)\\*\\*",!0,!1,!1,!1),A.aYW(57346,57347)),new C.X(C.V("__(.+?)__",!0,!1,!1,!1),A.aYW(57346,57347)),new C.X(C.V("~~(.+?)~~",!0,!1,!1,!1),A.aYW(57350,57351)),new C.X(C.V("(?<![\\w*])\\*(?![\\s*])([^*\\n]+?)(?<![\\s*])\\*(?![\\w*])",!0,!1,!1,!1),A.aYW(57348,57349)),new C.X(C.V("(?<!\\w)_(?![\\s_])([^_\\n]+?)(?<![\\s_])_(?!\\w)",!0,!1,!1,!1),A.aYW(57348,57349))],C.J("q<+(ab_,+(c,c)?)>")))
w($,"eZZ","ehH",()=>C.V("`([^`\\n]+)`|\\\\([!-/:-@\\[-`{-~])",!0,!1,!1,!1))
w($,"f_z","ei1",()=>C.V("[!-/:-@\\[-`{-~]",!0,!1,!1,!1))
w($,"f_a","ehO",()=>C.V("[\ue000-\ue0ff]",!0,!1,!1,!1))
w($,"eZe","eha",()=>$.vj())
w($,"eZf","dMW",()=>A.e4G(10))
w($,"eTz","ee4",()=>C.V("^([+-]?\\d*)(?:\\.(\\d*))?(?:[eE]([+-]?\\d+))?$",!0,!1,!1,!1))
w($,"eTA","dVF",()=>A.emm(A.e4G(0),0))
w($,"f0r","eiB",()=>D.U.u_(D.aV,C.J("L<p>")))
v($,"f1c","dWY",()=>{var u=",",t="\xa0",s="%",r="0",q="+",p="-",o="E",n="\u2030",m="\u221e",l="NaN",k="#,##0.###",j="#E0",i="#,##0%",h="\xa4#,##0.00",g=".",f="\u200e+",e="\u200e-",d="\u0644\u064a\u0633\xa0\u0631\u0642\u0645\u064b\u0627",a0="\u200f#,##0.00\xa0\xa4;\u200f-#,##0.00\xa0\xa4",a1="#,##,##0.###",a2="#,##,##0%",a3="\xa4\xa0#,##,##0.00",a4="INR",a5="#,##0.00\xa0\xa4",a6="#,##0\xa0%",a7="EUR",a8="USD",a9="\xa4\xa0#,##0.00",b0="\xa4\xa0#,##0.00;\xa4-#,##0.00",b1="CHF",b2="\xa4#,##,##0.00",b3="\u2212",b4="\xd710^",b5="[#E0]",b6="\u200f#,##0.00\xa0\u200f\xa4;\u200f-#,##0.00\xa0\u200f\xa4",b7="#,##0.00\xa0\xa4;-#,##0.00\xa0\xa4"
return C.a5(["af",A.cp(h,k,u,"ZAR",o,t,m,p,"af",l,s,i,n,q,j,r),"am",A.cp(h,k,g,"ETB",o,u,m,p,"am","\u1260\u1241\u1325\u122d\xa0\u120a\u1308\u1208\u133d\xa0\u12e8\u121b\u12ed\u127d\u120d",s,i,n,q,j,r),"ar",A.cp(a0,k,g,"EGP",o,u,m,e,"ar",d,"\u200e%\u200e",i,n,f,j,r),"ar_DZ",A.cp(a0,k,u,"DZD",o,g,m,e,"ar_DZ",d,"\u200e%\u200e",i,n,f,j,r),"ar_EG",A.cp("\u200f#,##0.00\xa0\xa4",k,"\u066b","EGP","\u0623\u0633","\u066c",m,"\u061c-","ar_EG",d,"\u066a\u061c",i,"\u0609","\u061c+",j,"\u0660"),"as",A.cp(a3,a1,g,a4,o,u,m,p,"as",l,s,a2,n,q,j,"\u09e6"),"az",A.cp(a5,k,u,"AZN",o,g,m,p,"az",l,s,i,n,q,j,r),"be",A.cp(a5,k,u,"BYN",o,t,m,p,"be",l,s,a6,n,q,j,r),"bg",A.cp(a5,k,u,a7,o,t,m,p,"bg",l,s,i,n,q,j,r),"bm",A.cp(h,k,g,"XOF",o,u,m,p,"bm",l,s,i,n,q,j,r),"bn",A.cp("#,##,##0.00\xa4",a1,g,"BDT",o,u,m,p,"bn",l,s,i,n,q,j,"\u09e6"),"br",A.cp(a5,k,u,a7,o,t,m,p,"br",l,s,a6,n,q,j,r),"bs",A.cp(a5,k,u,"BAM",o,g,m,p,"bs",l,s,i,n,q,j,r),"ca",A.cp(a5,k,u,a7,o,g,m,p,"ca",l,s,a6,n,q,j,r),"chr",A.cp(h,k,g,a8,o,u,m,p,"chr",l,s,i,n,q,j,r),"cs",A.cp(a5,k,u,"CZK",o,t,m,p,"cs",l,s,a6,n,q,j,r),"cy",A.cp(h,k,g,"GBP",o,u,m,p,"cy",l,s,i,n,q,j,r),"da",A.cp(a5,k,u,"DKK",o,g,m,p,"da",l,s,a6,n,q,j,r),"de",A.cp(a5,k,u,a7,o,g,m,p,"de",l,s,a6,n,q,j,r),"de_AT",A.cp(a9,k,u,a7,o,t,m,p,"de_AT",l,s,a6,n,q,j,r),"de_CH",A.cp(b0,k,g,b1,o,"'",m,p,"de_CH",l,s,i,n,q,j,r),"el",A.cp(a5,k,u,a7,"e",g,m,p,"el",l,s,i,n,q,j,r),"en",A.cp(h,k,g,a8,o,u,m,p,"en",l,s,i,n,q,j,r),"en_AU",A.cp(h,k,g,"AUD","e",u,m,p,"en_AU",l,s,i,n,q,j,r),"en_CA",A.cp(h,k,g,"CAD",o,u,m,p,"en_CA",l,s,i,n,q,j,r),"en_GB",A.cp(h,k,g,"GBP",o,u,m,p,"en_GB",l,s,i,n,q,j,r),"en_IE",A.cp(h,k,g,a7,o,u,m,p,"en_IE",l,s,i,n,q,j,r),"en_IN",A.cp(b2,a1,g,a4,o,u,m,p,"en_IN",l,s,a2,n,q,j,r),"en_MY",A.cp(h,k,g,"MYR",o,u,m,p,"en_MY",l,s,i,n,q,j,r),"en_NZ",A.cp(h,k,g,"NZD",o,u,m,p,"en_NZ",l,s,i,n,q,j,r),"en_SG",A.cp(h,k,g,"SGD",o,u,m,p,"en_SG",l,s,i,n,q,j,r),"en_US",A.cp(h,k,g,a8,o,u,m,p,"en_US",l,s,i,n,q,j,r),"en_ZA",A.cp(h,k,u,"ZAR",o,t,m,p,"en_ZA",l,s,i,n,q,j,r),"es",A.cp(a5,k,u,a7,o,g,m,p,"es",l,s,a6,n,q,j,r),"es_419",A.cp(h,k,g,"MXN",o,u,m,p,"es_419",l,s,i,n,q,j,r),"es_ES",A.cp(a5,k,u,a7,o,g,m,p,"es_ES",l,s,a6,n,q,j,r),"es_MX",A.cp(h,k,g,"MXN",o,u,m,p,"es_MX",l,s,i,n,q,j,r),"es_US",A.cp(h,k,g,a8,o,u,m,p,"es_US",l,s,i,n,q,j,r),"et",A.cp(a5,k,u,a7,b4,t,m,b3,"et",l,s,i,n,q,j,r),"eu",A.cp(a5,k,u,a7,o,g,m,b3,"eu",l,s,"%\xa0#,##0",n,q,j,r),"fa",A.cp("\u200e\xa4#,##0.00",k,"\u066b","IRR","\xd7\u06f1\u06f0^","\u066c",m,"\u200e\u2212","fa","\u0646\u0627\u0639\u062f\u062f","\u066a",i,"\u0609",f,j,"\u06f0"),"fi",A.cp(a5,k,u,a7,o,t,m,b3,"fi","ep\xe4luku",s,a6,n,q,j,r),"fil",A.cp(h,k,g,"PHP",o,u,m,p,"fil",l,s,i,n,q,j,r),"fr",A.cp(a5,k,u,a7,o,"\u202f",m,p,"fr",l,s,a6,n,q,j,r),"fr_CA",A.cp(a5,k,u,"CAD",o,t,m,p,"fr_CA",l,s,a6,n,q,j,r),"fr_CH",A.cp(a5,k,u,b1,o,"\u202f",m,p,"fr_CH",l,s,i,n,q,j,r),"fur",A.cp(a9,k,u,a7,o,g,m,p,"fur",l,s,i,n,q,j,r),"ga",A.cp(h,k,g,a7,o,u,m,p,"ga","Nuimh",s,i,n,q,j,r),"gl",A.cp(a5,k,u,a7,o,g,m,p,"gl",l,s,a6,n,q,j,r),"gsw",A.cp(a5,k,g,b1,o,"'",m,b3,"gsw",l,s,a6,n,q,j,r),"gu",A.cp(b2,a1,g,a4,o,u,m,p,"gu",l,s,a2,n,q,b5,r),"haw",A.cp(h,k,g,a8,o,u,m,p,"haw",l,s,i,n,q,j,r),"he",A.cp(b6,k,g,"ILS",o,u,m,e,"he",l,s,i,n,f,j,r),"hi",A.cp(b2,a1,g,a4,o,u,m,p,"hi",l,s,a2,n,q,b5,r),"hr",A.cp(a5,k,u,a7,o,g,m,b3,"hr",l,s,a6,n,q,j,r),"hu",A.cp(a5,k,u,"HUF",o,t,m,p,"hu",l,s,i,n,q,j,r),"hy",A.cp(a5,k,u,"AMD",o,t,m,p,"hy","\u0548\u0579\u0539",s,i,n,q,j,r),"id",A.cp(h,k,u,"IDR",o,g,m,p,"id",l,s,i,n,q,j,r),"in",A.cp(h,k,u,"IDR",o,g,m,p,"in",l,s,i,n,q,j,r),"is",A.cp(a5,k,u,"ISK",o,g,m,p,"is",l,s,i,n,q,j,r),"it",A.cp(a5,k,u,a7,o,g,m,p,"it",l,s,i,n,q,j,r),"it_CH",A.cp(b0,k,g,b1,o,"'",m,p,"it_CH",l,s,i,n,q,j,r),"iw",A.cp(b6,k,g,"ILS",o,u,m,e,"iw",l,s,i,n,f,j,r),"ja",A.cp(h,k,g,"JPY",o,u,m,p,"ja",l,s,i,n,q,j,r),"ka",A.cp(a5,k,u,"GEL",o,t,m,p,"ka","\u10d0\u10e0\xa0\u10d0\u10e0\u10d8\u10e1\xa0\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8",s,i,n,q,j,r),"kk",A.cp(a5,k,u,"KZT",o,t,m,p,"kk","\u0441\u0430\u043d\xa0\u0435\u043c\u0435\u0441",s,i,n,q,j,r),"km",A.cp("#,##0.00\xa4",k,g,"KHR",o,u,m,p,"km",l,s,i,n,q,j,r),"kn",A.cp(h,k,g,a4,o,u,m,p,"kn",l,s,i,n,q,j,r),"ko",A.cp(h,k,g,"KRW",o,u,m,p,"ko",l,s,i,n,q,j,r),"ky",A.cp(a5,k,u,"KGS",o,t,m,p,"ky","\u0441\u0430\u043d\xa0\u044d\u043c\u0435\u0441",s,i,n,q,j,r),"ln",A.cp(a5,k,u,"CDF",o,g,m,p,"ln",l,s,i,n,q,j,r),"lo",A.cp("\xa4#,##0.00;\xa4-#,##0.00",k,u,"LAK",o,g,m,p,"lo","\u0e9a\u0ecd\u0ec8\u200b\u0ec1\u0ea1\u0ec8\u0e99\u200b\u0ec2\u0e95\u200b\u0ec0\u0ea5\u0e81",s,i,n,q,"#",r),"lt",A.cp(a5,k,u,a7,b4,t,m,b3,"lt",l,s,a6,n,q,j,r),"lv",A.cp(a5,k,u,a7,o,t,m,p,"lv","NS",s,i,n,q,j,r),"mg",A.cp(h,k,g,"MGA",o,u,m,p,"mg",l,s,i,n,q,j,r),"mk",A.cp(a5,k,u,"MKD",o,g,m,p,"mk",l,s,a6,n,q,j,r),"ml",A.cp(h,a1,g,a4,o,u,m,p,"ml",l,s,i,n,q,j,r),"mn",A.cp(a9,k,g,"MNT",o,u,m,p,"mn",l,s,i,n,q,j,r),"mr",A.cp(h,a1,g,a4,o,u,m,p,"mr",l,s,i,n,q,b5,"\u0966"),"ms",A.cp(h,k,g,"MYR",o,u,m,p,"ms",l,s,i,n,q,j,r),"mt",A.cp(h,k,g,a7,o,u,m,p,"mt",l,s,i,n,q,j,r),"my",A.cp(a5,k,g,"MMK",o,u,m,p,"my","\u1002\u100f\u1014\u103a\u1038\u1019\u101f\u102f\u1010\u103a\u101e\u1031\u102c",s,i,n,q,j,"\u1040"),"nb",A.cp(b7,k,u,"NOK",o,t,m,b3,"nb",l,s,a6,n,q,j,r),"ne",A.cp(a3,a1,g,"NPR",o,u,m,p,"ne",l,s,a2,n,q,j,"\u0966"),"nl",A.cp("\xa4\xa0#,##0.00;\xa4\xa0-#,##0.00",k,u,a7,o,g,m,p,"nl",l,s,i,n,q,j,r),"no",A.cp(b7,k,u,"NOK",o,t,m,b3,"no",l,s,a6,n,q,j,r),"no_NO",A.cp(b7,k,u,"NOK",o,t,m,b3,"no_NO",l,s,a6,n,q,j,r),"nyn",A.cp(h,k,g,"UGX",o,u,m,p,"nyn",l,s,i,n,q,j,r),"or",A.cp(h,a1,g,a4,o,u,m,p,"or",l,s,i,n,q,j,r),"pa",A.cp(b2,a1,g,a4,o,u,m,p,"pa",l,s,a2,n,q,b5,r),"pl",A.cp(a5,k,u,"PLN",o,t,m,p,"pl",l,s,i,n,q,j,r),"ps",A.cp("\xa4#,##0.00;(\xa4#,##0.00)",k,"\u066b","AFN","\xd7\u06f1\u06f0^","\u066c",m,"\u200e-\u200e","ps",l,"\u066a",i,"\u0609","\u200e+\u200e",j,"\u06f0"),"pt",A.cp(a9,k,u,"BRL",o,g,m,p,"pt",l,s,i,n,q,j,r),"pt_BR",A.cp(a9,k,u,"BRL",o,g,m,p,"pt_BR",l,s,i,n,q,j,r),"pt_PT",A.cp(a5,k,u,a7,o,t,m,p,"pt_PT",l,s,i,n,q,j,r),"ro",A.cp(a5,k,u,"RON",o,g,m,p,"ro",l,s,a6,n,q,j,r),"ru",A.cp(a5,k,u,"RUB",o,t,m,p,"ru","\u043d\u0435\xa0\u0447\u0438\u0441\u043b\u043e",s,a6,n,q,j,r),"si",A.cp(h,k,g,"LKR",o,u,m,p,"si",l,s,i,n,q,"#",r),"sk",A.cp(a5,k,u,a7,"e",t,m,p,"sk",l,s,a6,n,q,j,r),"sl",A.cp(a5,k,u,a7,"e",g,m,b3,"sl",l,s,a6,n,q,j,r),"sq",A.cp(a5,k,u,"ALL",o,t,m,p,"sq",l,s,i,n,q,j,r),"sr",A.cp(a5,k,u,"RSD",o,g,m,p,"sr",l,s,i,n,q,j,r),"sr_Latn",A.cp(a5,k,u,"RSD",o,g,m,p,"sr_Latn",l,s,i,n,q,j,r),"sv",A.cp(a5,k,u,"SEK",b4,t,m,b3,"sv",l,s,a6,n,q,j,r),"sw",A.cp(a9,k,g,"TZS",o,u,m,p,"sw",l,s,i,n,q,j,r),"ta",A.cp(b2,a1,g,a4,o,u,m,p,"ta",l,s,a2,n,q,j,r),"te",A.cp(b2,a1,g,a4,o,u,m,p,"te",l,s,i,n,q,j,r),"th",A.cp(h,k,g,"THB",o,u,m,p,"th",l,s,i,n,q,j,r),"tl",A.cp(h,k,g,"PHP",o,u,m,p,"tl",l,s,i,n,q,j,r),"tr",A.cp(h,k,u,"TRY",o,g,m,p,"tr",l,s,"%#,##0",n,q,j,r),"uk",A.cp(a5,k,u,"UAH","\u0415",t,m,p,"uk",l,s,i,n,q,j,r),"ur",A.cp(h,k,g,"PKR",o,u,m,e,"ur",l,s,i,n,f,j,r),"uz",A.cp(a5,k,u,"UZS",o,t,m,p,"uz","son\xa0emas",s,i,n,q,j,r),"vi",A.cp(a5,k,u,"VND",o,g,m,p,"vi",l,s,i,n,q,j,r),"zh",A.cp(h,k,g,"CNY",o,u,m,p,"zh",l,s,i,n,q,j,r),"zh_CN",A.cp(h,k,g,"CNY",o,u,m,p,"zh_CN",l,s,i,n,q,j,r),"zh_HK",A.cp(h,k,g,"HKD",o,u,m,p,"zh_HK","\u975e\u6578\u503c",s,i,n,q,j,r),"zh_TW",A.cp(h,k,g,"TWD",o,u,m,p,"zh_TW","\u975e\u6578\u503c",s,i,n,q,j,r),"zu",A.cp(h,k,g,"ZAR",o,u,m,p,"zu",l,s,i,n,q,j,r)],x.N,C.J("Xz"))})
w($,"f0O","eiI",()=>C.a5(["ADP",0,"AFN",0,"ALL",0,"AMD",2,"BHD",3,"BIF",0,"BYN",2,"BYR",0,"CAD",2,"CHF",2,"CLF",4,"CLP",0,"COP",0,"CRC",2,"CZK",2,"DEFAULT",2,"DJF",0,"DKK",2,"ESP",0,"GNF",0,"GYD",2,"HUF",0,"IDR",0,"IQD",0,"IRR",0,"ISK",0,"ITL",0,"JOD",3,"JPY",0,"KMF",0,"KPW",0,"KRW",0,"KWD",3,"LAK",0,"LBP",0,"LUF",0,"LYD",3,"MGA",0,"MGF",0,"MMK",0,"MNT",2,"MRO",0,"MUR",2,"NOK",2,"OMR",3,"PKR",0,"PYG",0,"RSD",0,"RWF",0,"SEK",2,"SLE",2,"SLL",0,"SOS",0,"STD",0,"SYP",0,"TMM",0,"TND",3,"TRL",0,"TWD",2,"TZS",2,"UGX",0,"UYI",0,"UYW",4,"UZS",2,"VEF",2,"VND",0,"VUV",0,"XAD",2,"XAF",0,"XAU",2,"XOF",0,"XPF",0,"YER",0,"ZMK",0,"ZWD",0],x.N,x.S))
w($,"f0z","dWS",()=>48)
w($,"f1n","eiU",()=>{var u=x.N
return C.a5(["AFN","Af.","TOP","T$","MGA","Ar","THB","\u0e3f","PAB","B/.","ETB","Birr","VEF","Bs","BOB","Bs","GHS","GH\u20b5","CRC","\u20a1","NIO","C$","GMD","GMD","MKD","din","BHD","din","DZD","din","IQD","din","JOD","din","KWD","din","LYD","din","RSD","din","TND","din","AED","dh","MAD","dh","STD","Db","BSD","$","FJD","$","GYD","$","KYD","$","LRD","$","SBD","$","SRD","$","AUD","$","BBD","$","BMD","$","BND","$","BZD","$","CAD","$","HKD","$","JMD","$","NAD","$","NZD","$","SGD","$","TTD","$","TWD","NT$","USD","$","XCD","$","VND","\u20ab","AMD","Dram","CVE","$","EUR","\u20ac","AWG","Afl.","HUF","Ft","BIF","FBu","CDF","FrCD","CHF","CHF","DJF","Fdj","GNF","FG","RWF","RF","XOF","CFA","XPF","FCFP","KMF","CF","XAF","FCFA","HTG","HTG","PYG","Gs","UAH","\u20b4","PGK","PGK","LAK","\u20ad","CZK","K\u010d","SEK","kr","ISK","kr","DKK","kr","NOK","kr","HRK","kn","MWK","MWK","ZMK","ZWK","AOA","Kz","MMK","K","GEL","GEL","LVL","Ls","ALL","Lek","HNL","L","SLL","SLL","MDL","MDL","RON","RON","BGN","lev","SZL","SZL","TRY","\u20ba","LTL","Lt","LSL","LSL","AZN","man.","BAM","KM","MZN","MTn","NGN","\u20a6","ERN","Nfk","BTN","Nu.","MRO","MRO","MOP","MOP","CUP","$","CUC","$","ARS","$","CLF","UF","CLP","$","COP","$","DOP","$","MXN","$","PHP","\u20b1","UYU","$","FKP","\xa3","GIP","\xa3","SHP","\xa3","EGP","E\xa3","LBP","L\xa3","SDG","SDG","SSP","SSP","GBP","\xa3","SYP","\xa3","BWP","P","GTQ","Q","ZAR","R","BRL","R$","OMR","Rial","QAR","Riyal","YER","Rial","IRR","Rial","KHR","Riel","MYR","RM","SAR","Riyal","BYR","BYR","RUB","\u20bd","MUR","Rs","SCR","SCR","LKR","Rs","NPR","Rs","INR","\u20b9","PKR","Rs","IDR","Rp","ILS","\u20aa","KES","Ksh","SOS","SOS","TZS","TSh","UGX","UGX","PEN","S/","KGS","KGS","UZS","so\u02bcm","TJS","Som","BDT","\u09f3","WST","WST","KZT","\u20b8","MNT","\u20ae","VUV","VUV","KPW","\u20a9","KRW","\u20a9","JPY","\xa5","CNY","\xa5","PLN","z\u0142","MVR","Rf","NLG","NAf","ZMW","ZK","ANG","\u0192","TMT","TMT"],u,u)})
w($,"eVL","dMJ",()=>C.a3z(2,52))
w($,"eVK","ef9",()=>D.l.fD(C.a3u($.dMJ())/C.a3u(10)))
w($,"f__","dWz",()=>C.a3u(10))
w($,"f_0","ehI",()=>C.a3u(10))
w($,"f1g","dWZ",()=>C.a5(["en_ISO",A.mj(),"af",A.k7(),"am",A.U3(),"ar",A.dUP(),"ar_DZ",A.dUP(),"ar_EG",A.dUP(),"as",A.U3(),"az",A.k7(),"be",A.eOg(),"bg",A.k7(),"bm",A.rl(),"bn",A.U3(),"br",A.eOh(),"bs",A.dKp(),"ca",A.dKq(),"chr",A.k7(),"cs",A.ec4(),"cy",A.eOi(),"da",A.eOj(),"de",A.mj(),"de_AT",A.mj(),"de_CH",A.mj(),"el",A.k7(),"en",A.mj(),"en_AU",A.mj(),"en_CA",A.mj(),"en_GB",A.mj(),"en_IE",A.mj(),"en_IN",A.mj(),"en_MY",A.mj(),"en_NZ",A.mj(),"en_SG",A.mj(),"en_US",A.mj(),"en_ZA",A.mj(),"es",A.b_d(),"es_419",A.b_d(),"es_ES",A.b_d(),"es_MX",A.b_d(),"es_US",A.b_d(),"et",A.mj(),"eu",A.k7(),"fa",A.U3(),"fi",A.mj(),"fil",A.ec3(),"fr",A.dUQ(),"fr_CA",A.dUQ(),"fr_CH",A.dUQ(),"fur",A.k7(),"ga",A.eOl(),"gl",A.mj(),"gsw",A.k7(),"gu",A.U3(),"haw",A.k7(),"he",A.ec5(),"hi",A.U3(),"hr",A.dKp(),"hu",A.k7(),"hy",A.eOk(),"id",A.rl(),"in",A.rl(),"is",A.eOm(),"it",A.dKq(),"it_CH",A.dKq(),"iw",A.ec5(),"ja",A.rl(),"ka",A.k7(),"kk",A.k7(),"km",A.rl(),"kn",A.U3(),"ko",A.rl(),"ky",A.k7(),"ln",A.dUO(),"lo",A.rl(),"lt",A.eOn(),"lv",A.eOo(),"mg",A.dUO(),"mk",A.eOp(),"ml",A.k7(),"mn",A.k7(),"mr",A.k7(),"ms",A.rl(),"mt",A.eOr(),"my",A.rl(),"nb",A.k7(),"ne",A.k7(),"nl",A.mj(),"no",A.k7(),"no_NO",A.k7(),"nyn",A.k7(),"or",A.k7(),"pa",A.dUO(),"pl",A.eOs(),"ps",A.k7(),"pt",A.ec6(),"pt_BR",A.ec6(),"pt_PT",A.dKq(),"ro",A.eOq(),"ru",A.ec7(),"si",A.eOt(),"sk",A.ec4(),"sl",A.eOu(),"sq",A.k7(),"sr",A.dKp(),"sr_Latn",A.dKp(),"sv",A.mj(),"sw",A.mj(),"ta",A.k7(),"te",A.k7(),"th",A.rl(),"tl",A.ec3(),"tr",A.k7(),"uk",A.ec7(),"ur",A.mj(),"uz",A.k7(),"vi",A.rl(),"zh",A.rl(),"zh_CN",A.rl(),"zh_HK",A.rl(),"zh_TW",A.rl(),"zu",A.U3(),"default",A.rl()],x.N,C.J("y5()")))
w($,"f0X","eiM",()=>C.a5(["date-time",new A.dGu(),"date",A.eL8(),"time",A.eL9(),"email",A.eKp(),"ipv4",new A.dGv(),"ipv6",new A.dGw()],x.N,C.J("C(c)")))
w($,"f0Q","b_W",()=>D.k9.gKp())
w($,"f0R","eiK",()=>D.k9.gaSm(D.k9))})()};
(a=>{a["nEY3pHzypj2faxhNuJA8lqC7p0I="]=a.current})($__dart_deferred_initializers__);