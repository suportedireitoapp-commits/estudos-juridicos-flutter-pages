((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={b0T:function b0T(d,e){this.a=d
this.b=e},b9l:function b9l(d,e){this.a=d
this.b=e},
euv(d,e,f,g,h,i){var y,x,w,v=1000,u=B.b9k(e,f,g,h,i,0,0,0),t=u.a,s=C.m.ah(d.Lc(t).a.a.a,v),r=t-s,q=C.m.ah(d.Lc(r).a.a.a,v),p=t-q
if(s!==q)if(s-q<0&&q!==C.m.ah(d.Lc(p).a.a.a,v))p=r
y=B.cA(0,u.b,p,0,0).a
u=C.m.a4(y,v)
x=C.m.ah(y-u,v)
if(x<-864e13||x>864e13)B.aF(B.fz(x,-864e13,864e13,"millisecondsSinceEpoch",null))
if(x===864e13&&u!==0)B.aF(B.hf(u,"microsecond","Time including microseconds is outside valid range"))
u=new B.aL(x,u,!0)
x=u.cU()
w=d===$.a3S()
u=w?C.AE:d.Lc(u.gdY()).a
return new A.uL(w?x:x.E(0,u.a),x,d,u)},
euw(d){var y=new B.aL(Date.now(),0,!1),x=y.cU(),w=d===$.a3S()
y=w?C.AE:d.Lc(y.gdY()).a
return new A.uL(w?x:x.E(0,y.a),x,d,y)},
bJZ(d,e){var y=(d instanceof A.uL?d.b:d).cU(),x=e===$.a3S(),w=x?C.AE:e.Lc(d.gdY()).a
return new A.uL(x?y:y.E(0,w.a),y,e,w)},
eux(d){var y=Math.abs(d),x=d<0?"-":""
if(y>=1000)return""+d
if(y>=100)return x+"0"+y
if(y>=10)return x+"00"+y
return x+"000"+y},
e2B(d){if(d>=100)return""+d
if(d>=10)return"0"+d
return"00"+d},
ZB(d){if(d>=10)return""+d
return"0"+d},
uL:function uL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[90],A)
D=c[587]
A.b0T.prototype={
R(){return"AndroidScheduleMode."+this.b}}
A.b9l.prototype={
R(){return"DateTimeComponents."+this.b}}
A.uL.prototype={
gdY(){return this.b.gdY()},
gaTp(){return this.c===$.a3S()},
cU(){var y=$.a3S()
return this.c===y?this:A.bJZ(this.b,y)},
hU(){return this.c===$.dvW.bS()?this:A.bJZ(this.b,$.dvW.bS())},
n(d){return this.blz(!1)},
blz(d){var y,x,w=this.d.a,v=this.a,u=A.eux(v.gdU()),t=A.ZB(v.ge4()),s=A.ZB(v.gek()),r=d?"T":" ",q=A.ZB(v.gUN()),p=A.ZB(v.gVm()),o=A.ZB(v.gabw()),n=A.e2B(v.gap_()),m=v.gj9()===0?"":A.e2B(v.gj9())
if(this.c===$.a3S())return u+"-"+t+"-"+s+r+q+":"+p+":"+o+"."+n+m+"Z"
else{v=w.a
y=v<0?"-":"+"
x=C.m.ah((v>=0?w:new B.b4(0-v)).a,1e6)
return u+"-"+t+"-"+s+r+q+":"+p+":"+o+"."+n+m+y+A.ZB(C.m.ah(x,3600))+A.ZB(C.m.ah(C.m.a4(x,3600),60))}},
E(d,e){return A.bJZ(this.b.E(0,e),this.c)},
d3(d){var y=d instanceof A.uL?d.b:d
return this.b.d3(y)},
u(d,e){var y
if(e==null)return!1
if(this!==e)y=e instanceof A.uL&&this.b.aot(e.b)&&this.c.u(0,e.c)
else y=!0
return y},
ot(d){var y=d instanceof A.uL?d.b:d
return this.b.ot(y)},
j6(d){var y=d instanceof A.uL?d.b:d
return this.b.j6(y)},
aot(d){var y=d instanceof A.uL?d.b:d
return this.b.aot(y)},
ab(d,e){var y=e instanceof A.uL?e.b:e
return this.b.ab(0,y)},
gG(d){var y=this.b
return y.gG(y)},
gdU(){return this.a.gdU()},
ge4(){return this.a.ge4()},
gek(){return this.a.gek()},
gUN(){return this.a.gUN()},
gVm(){return this.a.gVm()},
gabw(){return this.a.gabw()},
gap_(){return this.a.gap_()},
gj9(){return this.a.gj9()},
gaaY(){return this.a.gaaY()},
$ifa:1,
$iaL:1}
var z=a.updateTypes([]);(function inheritance(){var y=a.inheritMany,x=a.inherit
y(B.f6,[A.b0T,A.b9l])
x(A.uL,B.Q)})()
B.bE(b.typeUniverse,JSON.parse('{"uL":{"aL":[],"fa":["aL"]}}'));(function constants(){D.aCg=new A.b0T(4,"inexactAllowWhileIdle")
D.aMI=new B.b0P()
D.aMT=new B.b8t()
D.alQ=new B.br8(D.aMI,D.aMT)})()};
(a=>{a["PmvdtBwTvMjfmigl5fEO0xE2nKs="]=a.current})($__dart_deferred_initializers__);