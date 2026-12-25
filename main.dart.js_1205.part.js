((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
duZ(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=null,n=e.length,m="",l=o
if(n!==0){w=0
for(;;){if(!(w<n)){x=0
break}if(e.charCodeAt(w)===64){m=B.b.Z(e,0,w)
x=w+1
break}++w}if(x<n&&e.charCodeAt(x)===91){for(v=x,u=-1;v<n;++v){t=e.charCodeAt(v)
if(t===37&&u<0){s=B.b.e_(e,"25",v+1)?v+2:v
u=v
v=s}else if(t===93)break}if(v===n)throw A.y(A.eC("Invalid IPv6 host entry.",e,x))
r=u<0?v:u
A.e5B(e,x+1,r);++v
if(v!==n&&e.charCodeAt(v)!==58)throw A.y(A.eC("Invalid end of authority",e,v))}else v=x
for(;v<n;++v)if(e.charCodeAt(v)===58){q=B.b.az(e,v+1)
l=q.length!==0?A.eX(q,o,o):o
break}p=B.b.Z(e,x,v)}else p=o
return A.q7(o,p,o,A.a(f.split("/"),y.d),l,o,g,d,m)}}
A=c[0]
B=c[2]
C=a.updateHolder(c[147],C)
var z=a.updateTypes([])
var y={d:A.K("q<c>")}};
(a=>{a["vmRZAe+OrU7XIsg15O3GEf2G6pI="]=a.current})($__dart_deferred_initializers__);