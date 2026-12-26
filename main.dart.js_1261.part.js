((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={b8G:function b8G(d,e){this.a=d
this.b=e},bhj:function bhj(d,e){this.a=d
this.b=e},
eMc(d,e,f,g,h,i){var y,x,w,v=1000,u=B.bhi(e,f,g,h,i,0,0,0),t=u.a,s=C.m.ai(d.LP(t).a.a.a,v),r=t-s,q=C.m.ai(d.LP(r).a.a.a,v),p=t-q
if(s!==q)if(s-q<0&&q!==C.m.ai(d.LP(p).a.a.a,v))p=r
y=B.cI(0,u.b,p,0,0).a
u=C.m.a2(y,v)
x=C.m.ai(y-u,v)
if(x<-864e13||x>864e13)B.az(B.fL(x,-864e13,864e13,"millisecondsSinceEpoch",null))
if(x===864e13&&u!==0)B.az(B.hJ(u,"microsecond","Time including microseconds is outside valid range"))
u=new B.aN(x,u,!0)
x=u.d4()
w=d===$.a5w()
u=w?C.Bb:d.LP(u.gdW()).a
return new A.vi(w?x:x.E(0,u.a),x,d,u)},
eMd(d){var y=new B.aN(Date.now(),0,!1),x=y.d4(),w=d===$.a5w()
y=w?C.Bb:d.LP(y.gdW()).a
return new A.vi(w?x:x.E(0,y.a),x,d,y)},
bT4(d,e){var y=(d instanceof A.vi?d.b:d).d4(),x=e===$.a5w(),w=x?C.Bb:e.LP(d.gdW()).a
return new A.vi(x?y:y.E(0,w.a),y,e,w)},
eMe(d){var y=Math.abs(d),x=d<0?"-":""
if(y>=1000)return""+d
if(y>=100)return x+"0"+y
if(y>=10)return x+"00"+y
return x+"000"+y},
ek_(d){if(d>=100)return""+d
if(d>=10)return"0"+d
return"00"+d},
a0a(d){if(d>=10)return""+d
return"0"+d},
vi:function vi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[92],A)
D=c[685]
A.b8G.prototype={
P(){return"AndroidScheduleMode."+this.b}}
A.bhj.prototype={
P(){return"DateTimeComponents."+this.b}}
A.vi.prototype={
gdW(){return this.b.gdW()},
gaWm(){return this.c===$.a5w()},
d4(){var y=$.a5w()
return this.c===y?this:A.bT4(this.b,y)},
hS(){return this.c===$.dMc.bZ()?this:A.bT4(this.b,$.dMc.bZ())},
p(d){return this.bql(!1)},
bql(d){var y,x,w=this.d.a,v=this.a,u=A.eMe(v.ge8()),t=A.a0a(v.gei()),s=A.a0a(v.geC()),r=d?"T":" ",q=A.a0a(v.gW2()),p=A.a0a(v.gWA()),o=A.a0a(v.gads()),n=A.ek_(v.garf()),m=v.giS()===0?"":A.ek_(v.giS())
if(this.c===$.a5w())return u+"-"+t+"-"+s+r+q+":"+p+":"+o+"."+n+m+"Z"
else{v=w.a
y=v<0?"-":"+"
x=C.m.ai((v>=0?w:new B.aS(0-v)).a,1e6)
return u+"-"+t+"-"+s+r+q+":"+p+":"+o+"."+n+m+y+A.a0a(C.m.ai(x,3600))+A.a0a(C.m.ai(C.m.a2(x,3600),60))}},
E(d,e){return A.bT4(this.b.E(0,e),this.c)},
cR(d){var y=d instanceof A.vi?d.b:d
return this.b.cR(y)},
u(d,e){var y
if(e==null)return!1
if(this!==e)y=e instanceof A.vi&&this.b.aqI(e.b)&&this.c.u(0,e.c)
else y=!0
return y},
oI(d){var y=d instanceof A.vi?d.b:d
return this.b.oI(y)},
hQ(d){var y=d instanceof A.vi?d.b:d
return this.b.hQ(y)},
aqI(d){var y=d instanceof A.vi?d.b:d
return this.b.aqI(y)},
ad(d,e){var y=e instanceof A.vi?e.b:e
return this.b.ad(0,y)},
gG(d){var y=this.b
return y.gG(y)},
ge8(){return this.a.ge8()},
gei(){return this.a.gei()},
geC(){return this.a.geC()},
gW2(){return this.a.gW2()},
gWA(){return this.a.gWA()},
gads(){return this.a.gads()},
garf(){return this.a.garf()},
giS(){return this.a.giS()},
gacU(){return this.a.gacU()},
$ifn:1,
$iaN:1}
var z=a.updateTypes([]);(function inheritance(){var y=a.inheritMany,x=a.inherit
y(B.eQ,[A.b8G,A.bhj])
x(A.vi,B.T)})()
B.bm(b.typeUniverse,JSON.parse('{"vi":{"aN":[],"fn":["aN"]}}'));(function constants(){D.aD7=new A.b8G(4,"inexactAllowWhileIdle")
D.aNx=new B.b8C()
D.aNI=new B.bgr()
D.an4=new B.bzr(D.aNx,D.aNI)})()};
(a=>{a["gX4KoGu8Z916/lfYYXb+/HYpDAc="]=a.current})($__dart_deferred_initializers__);