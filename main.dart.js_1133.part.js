((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={b1g:function b1g(d,e){this.a=d
this.b=e},b9N:function b9N(d,e){this.a=d
this.b=e},
ewr(d,e,f,g,h,i){var y,x,w,v=1000,u=B.b9M(e,f,g,h,i,0,0,0),t=u.a,s=C.m.ah(d.L_(t).a.a.a,v),r=t-s,q=C.m.ah(d.L_(r).a.a.a,v),p=t-q
if(s!==q)if(s-q<0&&q!==C.m.ah(d.L_(p).a.a.a,v))p=r
y=B.cy(0,u.b,p,0,0).a
u=C.m.a4(y,v)
x=C.m.ah(y-u,v)
if(x<-864e13||x>864e13)B.aF(B.fy(x,-864e13,864e13,"millisecondsSinceEpoch",null))
if(x===864e13&&u!==0)B.aF(B.he(u,"microsecond","Time including microseconds is outside valid range"))
u=new B.aK(x,u,!0)
x=u.cK()
w=d===$.a4_()
u=w?C.AX:d.L_(u.gdF()).a
return new A.uK(w?x:x.E(0,u.a),x,d,u)},
ews(d){var y=new B.aK(Date.now(),0,!1),x=y.cK(),w=d===$.a4_()
y=w?C.AX:d.L_(y.gdF()).a
return new A.uK(w?x:x.E(0,y.a),x,d,y)},
bKQ(d,e){var y=(d instanceof A.uK?d.b:d).cK(),x=e===$.a4_(),w=x?C.AX:e.L_(d.gdF()).a
return new A.uK(x?y:y.E(0,w.a),y,e,w)},
ewt(d){var y=Math.abs(d),x=d<0?"-":""
if(y>=1000)return""+d
if(y>=100)return x+"0"+y
if(y>=10)return x+"00"+y
return x+"000"+y},
e4x(d){if(d>=100)return""+d
if(d>=10)return"0"+d
return"00"+d},
ZJ(d){if(d>=10)return""+d
return"0"+d},
uK:function uK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[88],A)
D=c[588]
A.b1g.prototype={
R(){return"AndroidScheduleMode."+this.b}}
A.b9N.prototype={
R(){return"DateTimeComponents."+this.b}}
A.uK.prototype={
gdF(){return this.b.gdF()},
gaT9(){return this.c===$.a4_()},
cK(){var y=$.a4_()
return this.c===y?this:A.bKQ(this.b,y)},
hF(){return this.c===$.dxp.bS()?this:A.bKQ(this.b,$.dxp.bS())},
n(d){return this.blz(!1)},
blz(d){var y,x,w=this.d.a,v=this.a,u=A.ewt(v.gdV()),t=A.ZJ(v.ge4()),s=A.ZJ(v.gel()),r=d?"T":" ",q=A.ZJ(v.gUG()),p=A.ZJ(v.gVe()),o=A.ZJ(v.gabu()),n=A.e4x(v.gaoQ()),m=v.giD()===0?"":A.e4x(v.giD())
if(this.c===$.a4_())return u+"-"+t+"-"+s+r+q+":"+p+":"+o+"."+n+m+"Z"
else{v=w.a
y=v<0?"-":"+"
x=C.m.ah((v>=0?w:new B.b2(0-v)).a,1e6)
return u+"-"+t+"-"+s+r+q+":"+p+":"+o+"."+n+m+y+A.ZJ(C.m.ah(x,3600))+A.ZJ(C.m.ah(C.m.a4(x,3600),60))}},
E(d,e){return A.bKQ(this.b.E(0,e),this.c)},
cX(d){var y=d instanceof A.uK?d.b:d
return this.b.cX(y)},
u(d,e){var y
if(e==null)return!1
if(this!==e)y=e instanceof A.uK&&this.b.aoj(e.b)&&this.c.u(0,e.c)
else y=!0
return y},
on(d){var y=d instanceof A.uK?d.b:d
return this.b.on(y)},
hm(d){var y=d instanceof A.uK?d.b:d
return this.b.hm(y)},
aoj(d){var y=d instanceof A.uK?d.b:d
return this.b.aoj(y)},
ac(d,e){var y=e instanceof A.uK?e.b:e
return this.b.ac(0,y)},
gG(d){var y=this.b
return y.gG(y)},
gdV(){return this.a.gdV()},
ge4(){return this.a.ge4()},
gel(){return this.a.gel()},
gUG(){return this.a.gUG()},
gVe(){return this.a.gVe()},
gabu(){return this.a.gabu()},
gaoQ(){return this.a.gaoQ()},
giD(){return this.a.giD()},
gaaW(){return this.a.gaaW()},
$if9:1,
$iaK:1}
var z=a.updateTypes([]);(function inheritance(){var y=a.inheritMany,x=a.inherit
y(B.fg,[A.b1g,A.b9N])
x(A.uK,B.Q)})()
B.bF(b.typeUniverse,JSON.parse('{"uK":{"aK":[],"f9":["aK"]}}'));(function constants(){D.aBo=new A.b1g(4,"inexactAllowWhileIdle")
D.aLF=new B.b1c()
D.aLQ=new B.b8V()
D.aly=new B.bry(D.aLF,D.aLQ)})()};
(a=>{a["hQwLGLG6GRU/deOymLM8b5knCgA="]=a.current})($__dart_deferred_initializers__);