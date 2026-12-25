((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={b0T:function b0T(d,e){this.a=d
this.b=e},b9o:function b9o(d,e){this.a=d
this.b=e},
evH(d,e,f,g,h,i){var y,x,w,v=1000,u=B.b9n(e,f,g,h,i,0,0,0),t=u.a,s=C.m.ah(d.L1(t).a.a.a,v),r=t-s,q=C.m.ah(d.L1(r).a.a.a,v),p=t-q
if(s!==q)if(s-q<0&&q!==C.m.ah(d.L1(p).a.a.a,v))p=r
y=B.cy(0,u.b,p,0,0).a
u=C.m.a4(y,v)
x=C.m.ah(y-u,v)
if(x<-864e13||x>864e13)B.aF(B.fy(x,-864e13,864e13,"millisecondsSinceEpoch",null))
if(x===864e13&&u!==0)B.aF(B.he(u,"microsecond","Time including microseconds is outside valid range"))
u=new B.aL(x,u,!0)
x=u.cS()
w=d===$.a3R()
u=w?C.AM:d.L1(u.gdY()).a
return new A.uK(w?x:x.E(0,u.a),x,d,u)},
evI(d){var y=new B.aL(Date.now(),0,!1),x=y.cS(),w=d===$.a3R()
y=w?C.AM:d.L1(y.gdY()).a
return new A.uK(w?x:x.E(0,y.a),x,d,y)},
bK4(d,e){var y=(d instanceof A.uK?d.b:d).cS(),x=e===$.a3R(),w=x?C.AM:e.L1(d.gdY()).a
return new A.uK(x?y:y.E(0,w.a),y,e,w)},
evJ(d){var y=Math.abs(d),x=d<0?"-":""
if(y>=1000)return""+d
if(y>=100)return x+"0"+y
if(y>=10)return x+"00"+y
return x+"000"+y},
e3U(d){if(d>=100)return""+d
if(d>=10)return"0"+d
return"00"+d},
ZE(d){if(d>=10)return""+d
return"0"+d},
uK:function uK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[89],A)
D=c[585]
A.b0T.prototype={
R(){return"AndroidScheduleMode."+this.b}}
A.b9o.prototype={
R(){return"DateTimeComponents."+this.b}}
A.uK.prototype={
gdY(){return this.b.gdY()},
gaTg(){return this.c===$.a3R()},
cS(){var y=$.a3R()
return this.c===y?this:A.bK4(this.b,y)},
hR(){return this.c===$.dwZ.bS()?this:A.bK4(this.b,$.dwZ.bS())},
n(d){return this.blM(!1)},
blM(d){var y,x,w=this.d.a,v=this.a,u=A.evJ(v.gdU()),t=A.ZE(v.ge3()),s=A.ZE(v.gek()),r=d?"T":" ",q=A.ZE(v.gUM()),p=A.ZE(v.gVk()),o=A.ZE(v.gaby()),n=A.e3U(v.gaoX()),m=v.gj8()===0?"":A.e3U(v.gj8())
if(this.c===$.a3R())return u+"-"+t+"-"+s+r+q+":"+p+":"+o+"."+n+m+"Z"
else{v=w.a
y=v<0?"-":"+"
x=C.m.ah((v>=0?w:new B.b3(0-v)).a,1e6)
return u+"-"+t+"-"+s+r+q+":"+p+":"+o+"."+n+m+y+A.ZE(C.m.ah(x,3600))+A.ZE(C.m.ah(C.m.a4(x,3600),60))}},
E(d,e){return A.bK4(this.b.E(0,e),this.c)},
d1(d){var y=d instanceof A.uK?d.b:d
return this.b.d1(y)},
u(d,e){var y
if(e==null)return!1
if(this!==e)y=e instanceof A.uK&&this.b.aoq(e.b)&&this.c.u(0,e.c)
else y=!0
return y},
op(d){var y=d instanceof A.uK?d.b:d
return this.b.op(y)},
iC(d){var y=d instanceof A.uK?d.b:d
return this.b.iC(y)},
aoq(d){var y=d instanceof A.uK?d.b:d
return this.b.aoq(y)},
ab(d,e){var y=e instanceof A.uK?e.b:e
return this.b.ab(0,y)},
gG(d){var y=this.b
return y.gG(y)},
gdU(){return this.a.gdU()},
ge3(){return this.a.ge3()},
gek(){return this.a.gek()},
gUM(){return this.a.gUM()},
gVk(){return this.a.gVk()},
gaby(){return this.a.gaby()},
gaoX(){return this.a.gaoX()},
gj8(){return this.a.gj8()},
gab_(){return this.a.gab_()},
$if9:1,
$iaL:1}
var z=a.updateTypes([]);(function inheritance(){var y=a.inheritMany,x=a.inherit
y(B.fk,[A.b0T,A.b9o])
x(A.uK,B.Q)})()
B.bE(b.typeUniverse,JSON.parse('{"uK":{"aL":[],"f9":["aL"]}}'));(function constants(){D.aBy=new A.b0T(4,"inexactAllowWhileIdle")
D.aLX=new B.b0P()
D.aM7=new B.b8w()
D.alz=new B.br9(D.aLX,D.aM7)})()};
(a=>{a["pLgTeyHoCN059AlzQbDtar2Mw84="]=a.current})($__dart_deferred_initializers__);