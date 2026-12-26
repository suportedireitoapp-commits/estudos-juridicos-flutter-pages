((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
dJT(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=null,n=e.length,m="",l=o
if(n!==0){w=0
for(;;){if(!(w<n)){x=0
break}if(e.charCodeAt(w)===64){m=B.b.a_(e,0,w)
x=w+1
break}++w}if(x<n&&e.charCodeAt(x)===91){for(v=x,u=-1;v<n;++v){t=e.charCodeAt(v)
if(t===37&&u<0){s=B.b.ed(e,"25",v+1)?v+2:v
u=v
v=s}else if(t===93)break}if(v===n)throw A.y(A.eM("Invalid IPv6 host entry.",e,x))
r=u<0?v:u
A.elJ(e,x+1,r);++v
if(v!==n&&e.charCodeAt(v)!==58)throw A.y(A.eM("Invalid end of authority",e,v))}else v=x
for(;v<n;++v)if(e.charCodeAt(v)===58){q=B.b.aC(e,v+1)
l=q.length!==0?A.eV(q,o,o):o
break}p=B.b.a_(e,x,v)}else p=o
return A.pC(o,p,o,A.a(f.split("/"),y.d),l,o,g,d,m)}}
A=c[0]
B=c[2]
C=a.updateHolder(c[169],C)
var z=a.updateTypes([])
var y={d:A.G("o<c>")}};
(a=>{a["taXZnuF86op3w7g9TAVsvpri9ts="]=a.current})($__dart_deferred_initializers__);