((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={b11:function b11(d,e){this.a=d
this.b=e},b9y:function b9y(d,e){this.a=d
this.b=e},
ew7(d,e,f,g,h,i){var y,x,w,v=1000,u=B.b9x(e,f,g,h,i,0,0,0),t=u.a,s=C.m.ah(d.L2(t).a.a.a,v),r=t-s,q=C.m.ah(d.L2(r).a.a.a,v),p=t-q
if(s!==q)if(s-q<0&&q!==C.m.ah(d.L2(p).a.a.a,v))p=r
y=B.cy(0,u.b,p,0,0).a
u=C.m.a4(y,v)
x=C.m.ah(y-u,v)
if(x<-864e13||x>864e13)B.aF(B.fy(x,-864e13,864e13,"millisecondsSinceEpoch",null))
if(x===864e13&&u!==0)B.aF(B.he(u,"microsecond","Time including microseconds is outside valid range"))
u=new B.aK(x,u,!0)
x=u.cS()
w=d===$.a3U()
u=w?C.AR:d.L2(u.gdF()).a
return new A.uK(w?x:x.E(0,u.a),x,d,u)},
ew8(d){var y=new B.aK(Date.now(),0,!1),x=y.cS(),w=d===$.a3U()
y=w?C.AR:d.L2(y.gdF()).a
return new A.uK(w?x:x.E(0,y.a),x,d,y)},
bKi(d,e){var y=(d instanceof A.uK?d.b:d).cS(),x=e===$.a3U(),w=x?C.AR:e.L2(d.gdF()).a
return new A.uK(x?y:y.E(0,w.a),y,e,w)},
ew9(d){var y=Math.abs(d),x=d<0?"-":""
if(y>=1000)return""+d
if(y>=100)return x+"0"+y
if(y>=10)return x+"00"+y
return x+"000"+y},
e4h(d){if(d>=100)return""+d
if(d>=10)return"0"+d
return"00"+d},
ZH(d){if(d>=10)return""+d
return"0"+d},
uK:function uK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[89],A)
D=c[586]
A.b11.prototype={
R(){return"AndroidScheduleMode."+this.b}}
A.b9y.prototype={
R(){return"DateTimeComponents."+this.b}}
A.uK.prototype={
gdF(){return this.b.gdF()},
gaTg(){return this.c===$.a3U()},
cS(){var y=$.a3U()
return this.c===y?this:A.bKi(this.b,y)},
hS(){return this.c===$.dxg.bS()?this:A.bKi(this.b,$.dxg.bS())},
n(d){return this.blL(!1)},
blL(d){var y,x,w=this.d.a,v=this.a,u=A.ew9(v.gdV()),t=A.ZH(v.ge4()),s=A.ZH(v.gek()),r=d?"T":" ",q=A.ZH(v.gUO()),p=A.ZH(v.gVm()),o=A.ZH(v.gaby()),n=A.e4h(v.gaoZ()),m=v.giD()===0?"":A.e4h(v.giD())
if(this.c===$.a3U())return u+"-"+t+"-"+s+r+q+":"+p+":"+o+"."+n+m+"Z"
else{v=w.a
y=v<0?"-":"+"
x=C.m.ah((v>=0?w:new B.b2(0-v)).a,1e6)
return u+"-"+t+"-"+s+r+q+":"+p+":"+o+"."+n+m+y+A.ZH(C.m.ah(x,3600))+A.ZH(C.m.ah(C.m.a4(x,3600),60))}},
E(d,e){return A.bKi(this.b.E(0,e),this.c)},
d0(d){var y=d instanceof A.uK?d.b:d
return this.b.d0(y)},
u(d,e){var y
if(e==null)return!1
if(this!==e)y=e instanceof A.uK&&this.b.aos(e.b)&&this.c.u(0,e.c)
else y=!0
return y},
oo(d){var y=d instanceof A.uK?d.b:d
return this.b.oo(y)},
ig(d){var y=d instanceof A.uK?d.b:d
return this.b.ig(y)},
aos(d){var y=d instanceof A.uK?d.b:d
return this.b.aos(y)},
ab(d,e){var y=e instanceof A.uK?e.b:e
return this.b.ab(0,y)},
gG(d){var y=this.b
return y.gG(y)},
gdV(){return this.a.gdV()},
ge4(){return this.a.ge4()},
gek(){return this.a.gek()},
gUO(){return this.a.gUO()},
gVm(){return this.a.gVm()},
gaby(){return this.a.gaby()},
gaoZ(){return this.a.gaoZ()},
giD(){return this.a.giD()},
gab_(){return this.a.gab_()},
$if9:1,
$iaK:1}
var z=a.updateTypes([]);(function inheritance(){var y=a.inheritMany,x=a.inherit
y(B.fk,[A.b11,A.b9y])
x(A.uK,B.Q)})()
B.bF(b.typeUniverse,JSON.parse('{"uK":{"aK":[],"f9":["aK"]}}'));(function constants(){D.aBw=new A.b11(4,"inexactAllowWhileIdle")
D.aLS=new B.b0Y()
D.aM2=new B.b8G()
D.alz=new B.brj(D.aLS,D.aM2)})()};
(a=>{a["wVNZh2+JVJrX7nNKzxi0U2VPWyo="]=a.current})($__dart_deferred_initializers__);