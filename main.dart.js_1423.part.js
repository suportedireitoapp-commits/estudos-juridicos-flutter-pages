((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={aYE:function aYE(d,e){this.a=d
this.b=e},b5X:function b5X(d,e){this.a=d
this.b=e},
efu(d,e,f,g,h,i){var y,x,w,v=1000,u=B.dAq(e,f,g,h,i,0,0,0),t=u.a,s=C.m.ai(d.Kc(t).a.a.a,v),r=t-s,q=C.m.ai(d.Kc(r).a.a.a,v),p=t-q
if(s!==q)if(s-q<0&&q!==C.m.ai(d.Kc(p).a.a.a,v))p=r
y=B.cJ(0,u.b,p,0,0).a
u=C.m.a2(y,v)
x=C.m.ai(y-u,v)
if(x<-864e13||x>864e13)B.aE(B.fr(x,-864e13,864e13,"millisecondsSinceEpoch",null))
if(x===864e13&&u!==0)B.aE(B.ha(u,"microsecond","Time including microseconds is outside valid range"))
u=new B.aQ(x,u,!0)
x=u.dA()
w=d===$.a2m()
u=w?C.Ai:d.Kc(u.gef()).a
return new A.ud(w?x:x.E(0,u.a),x,d,u)},
efv(d){var y=new B.aQ(Date.now(),0,!1),x=y.dA(),w=d===$.a2m()
y=w?C.Ai:d.Kc(y.gef()).a
return new A.ud(w?x:x.E(0,y.a),x,d,y)},
bFA(d,e){var y=(d instanceof A.ud?d.b:d).dA(),x=e===$.a2m(),w=x?C.Ai:e.Kc(d.gef()).a
return new A.ud(x?y:y.E(0,w.a),y,e,w)},
efw(d){var y=Math.abs(d),x=d<0?"-":""
if(y>=1000)return""+d
if(y>=100)return x+"0"+y
if(y>=10)return x+"00"+y
return x+"000"+y},
dPp(d){if(d>=100)return""+d
if(d>=10)return"0"+d
return"00"+d},
Y9(d){if(d>=10)return""+d
return"0"+d},
ud:function ud(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[87],A)
D=c[557]
A.aYE.prototype={
N(){return"AndroidScheduleMode."+this.b}}
A.b5X.prototype={
N(){return"DateTimeComponents."+this.b}}
A.ud.prototype={
gef(){return this.b.gef()},
gaQV(){return this.c===$.a2m()},
dA(){var y=$.a2m()
return this.c===y?this:A.bFA(this.b,y)},
iv(){return this.c===$.djb.bO()?this:A.bFA(this.b,$.djb.bO())},
n(d){return this.bi3(!1)},
bi3(d){var y,x,w=this.d.a,v=this.a,u=A.efw(v.gdQ()),t=A.Y9(v.ge2()),s=A.Y9(v.geo()),r=d?"T":" ",q=A.Y9(v.gTB()),p=A.Y9(v.gU8()),o=A.Y9(v.ga9M()),n=A.dPp(v.gamY()),m=v.gk6()===0?"":A.dPp(v.gk6())
if(this.c===$.a2m())return u+"-"+t+"-"+s+r+q+":"+p+":"+o+"."+n+m+"Z"
else{v=w.a
y=v<0?"-":"+"
x=C.m.ai((v>=0?w:new B.b6(0-v)).a,1e6)
return u+"-"+t+"-"+s+r+q+":"+p+":"+o+"."+n+m+y+A.Y9(C.m.ai(x,3600))+A.Y9(C.m.ai(C.m.a2(x,3600),60))}},
E(d,e){return A.bFA(this.b.E(0,e),this.c)},
dd(d){var y=d instanceof A.ud?d.b:d
return this.b.dd(y)},
t(d,e){var y
if(e==null)return!1
if(this!==e)y=e instanceof A.ud&&this.b.amr(e.b)&&this.c.t(0,e.c)
else y=!0
return y},
pC(d){var y=d instanceof A.ud?d.b:d
return this.b.pC(y)},
jp(d){var y=d instanceof A.ud?d.b:d
return this.b.jp(y)},
amr(d){var y=d instanceof A.ud?d.b:d
return this.b.amr(y)},
ag(d,e){var y=e instanceof A.ud?e.b:e
return this.b.ag(0,y)},
gF(d){var y=this.b
return y.gF(y)},
gdQ(){return this.a.gdQ()},
ge2(){return this.a.ge2()},
geo(){return this.a.geo()},
gTB(){return this.a.gTB()},
gU8(){return this.a.gU8()},
ga9M(){return this.a.ga9M()},
gamY(){return this.a.gamY()},
gk6(){return this.a.gk6()},
ga9d(){return this.a.ga9d()},
$ieV:1,
$iaQ:1}
var z=a.updateTypes([]);(function inheritance(){var y=a.inheritMany,x=a.inherit
y(B.eQ,[A.aYE,A.b5X])
x(A.ud,B.P)})()
B.bH(b.typeUniverse,JSON.parse('{"ud":{"aQ":[],"eV":["aQ"]}}'));(function constants(){D.azI=new A.aYE(4,"inexactAllowWhileIdle")
D.aKc=new B.aYA()
D.aKn=new B.b55()
D.ajT=new B.bnd(D.aKc,D.aKn)})()};
(a=>{a["znf+KU5ltnNjEUioXUXf8Tvh6KM="]=a.current})($__dart_deferred_initializers__);