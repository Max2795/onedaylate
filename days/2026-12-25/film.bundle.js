/* Look up, 25 December 2026. Readable source in src/. Contains three.js r188, copyright three.js authors, MIT licence: vendor/three-LICENSE.txt */
(()=>{var $h=0,nc=1,Kh=2;var ss=1,Qh=2,Gs=3,Oi=0,Ut=1,Kt=2,rs=0,ks=1,Sn=2,ic=3,sc=4,jh=5;var os=100,eu=101,tu=102,nu=103,iu=104,su=200,ru=201,ou=202,au=203,rc=204,oc=205,lu=206,cu=207,hu=208,uu=209,du=210,fu=211,pu=212,mu=213,gu=214,Io=0,Lo=1,Do=2,ws=3,No=4,Uo=5,Fo=6,Oo=7,ac=0,xu=1,_u=2,Bn=0,lc=1,cc=2,hc=3,uc=4,dc=5,fc=6,pc=7;var mc=300,Si=301,Bi=302,Ur=303,Fr=304,As=1e3,ni=1001,Bo=1002,kt=1003,ma=1004;var gc=1005;var nn=1006,vu=1007;var Ei=1008;var En=1009,xc=1010,_c=1011,Vs=1012,ga=1013,Pn=1014,_n=1015,vn=1016,xa=1017,_a=1018,as=1020,vc=35902,yc=35899,Mc=1021,Sc=1022,Kn=1023,ri=1026,hi=1027,va=1028,ya=1029,zi=1030,Ma=1031;var Sa=1033,Or=33776,Br=33777,zr=33778,Hr=33779,Ea=35840,ba=35841,Ta=35842,wa=35843,Aa=36196,Ra=37492,Ca=37496,Pa=37488,Ia=37489,Gr=37490,La=37491,Da=37808,Na=37809,Ua=37810,Fa=37811,Oa=37812,Ba=37813,za=37814,Ha=37815,Ga=37816,ka=37817,Va=37818,Wa=37819,Xa=37820,qa=37821,Ya=36492,Za=36494,Ja=36495,$a=36283,Ka=36284,kr=36285,Qa=36286;var hr=2300,zo=2301,Co=2302,kl=2303,Vl=2400,Wl=2401,Xl=2402;var yu=3200;var ja=0,Mu=1,bi="",mn="srgb",$i="srgb-linear",ur="linear",At="srgb";var Po=7680;var Su=519,Eu=512,bu=513,Tu=514,Ec=515,wu=516,Au=517,bc=518,Tc=519,Ru=35044;var wc="300 es",Nn=2e3,Rs=2001;function zd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Hd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hd.Float16Array=Float16Array);function Gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cu(){let i=dr("canvas");return i.style.display="block",i}var hh={},Cs=null;function Ac(...i){let e="THREE."+i.shift();Cs?Cs("log",e,...i):console.log(e,...i)}function Pu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Pu(i);let e="THREE."+i.shift();if(Cs)Cs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function it(...i){i=Pu(i);let e="THREE."+i.shift();if(Cs)Cs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ii(...i){let e=i.join(" ");e in hh||(hh[e]=!0,nt(...i))}function Iu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Lu={[Io]:Io,[Do]:Fo,[No]:No,[ws]:Uo,[Lo]:Lo,[Fo]:Do,[Oo]:Oo,[Uo]:ws},oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pl=Math.PI/180,fr=180/Math.PI;function Ws(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function kd(i,e){return(i%e+e)%e}function ml(i,e,t){return(1-t)*i+t*e}function el(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Wd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Nc=class Nc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nc.prototype.isVector2=!0;var Ce=Nc,yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],u=r[o+0],g=r[o+1],x=r[o+2],v=r[o+3];if(p!==v||c!==u||l!==g||h!==x){let f=c*u+l*g+h*x+p*v;f<0&&(u=-u,g=-g,x=-x,v=-v,f=-f);let d=1-a;if(f<.9995){let _=Math.acos(f),E=Math.sin(_);d=Math.sin(d*_)/E,a=Math.sin(a*_)/E,c=c*d+u*a,l=l*d+g*a,h=h*d+x*a,p=p*d+v*a}else{c=c*d+u*a,l=l*d+g*a,h=h*d+x*a,p=p*d+v*a;let _=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=_,l*=_,h*=_,p*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[o],u=r[o+1],g=r[o+2],x=r[o+3];return e[t]=a*x+h*p+c*g-l*u,e[t+1]=c*x+h*u+l*p-a*g,e[t+2]=l*x+h*g+a*u-c*p,e[t+3]=h*x-a*p-c*u-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),p=a(r/2),u=c(n/2),g=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=u*h*p+l*g*x,this._y=l*g*p-u*h*x,this._z=l*h*x+u*g*p,this._w=l*h*p-u*g*x;break;case"YXZ":this._x=u*h*p+l*g*x,this._y=l*g*p-u*h*x,this._z=l*h*x-u*g*p,this._w=l*h*p+u*g*x;break;case"ZXY":this._x=u*h*p-l*g*x,this._y=l*g*p+u*h*x,this._z=l*h*x+u*g*p,this._w=l*h*p-u*g*x;break;case"ZYX":this._x=u*h*p-l*g*x,this._y=l*g*p+u*h*x,this._z=l*h*x-u*g*p,this._w=l*h*p+u*g*x;break;case"YZX":this._x=u*h*p+l*g*x,this._y=l*g*p+u*h*x,this._z=l*h*x-u*g*p,this._w=l*h*p-u*g*x;break;case"XZY":this._x=u*h*p-l*g*x,this._y=l*g*p-u*h*x,this._z=l*h*x+u*g*p,this._w=l*h*p+u*g*x;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],p=t[10],u=n+a+p;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-c)*g,this._y=(r-l)*g,this._z=(o-s)*g}else if(n>a&&n>p){let g=2*Math.sqrt(1+n-a-p);this._w=(h-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+l)/g}else if(a>p){let g=2*Math.sqrt(1+a-n-p);this._w=(r-l)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+p-n-a);this._w=(o-s)/g,this._x=(r+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uc=class Uc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),p=2*(r*n-o*t);return this.x=t+c*l+o*p-a*h,this.y=n+c*h+a*l-r*p,this.z=s+c*p+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gl.copy(this).projectOnVector(e),this.sub(gl)}reflect(e){return this.sub(gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uc.prototype.isVector3=!0;var B=Uc,gl=new B,uh=new yn,Fc=class Fc{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],p=n[7],u=n[2],g=n[5],x=n[8],v=s[0],f=s[3],d=s[6],_=s[1],E=s[4],y=s[7],w=s[2],M=s[5],m=s[8];return r[0]=o*v+a*_+c*w,r[3]=o*f+a*E+c*M,r[6]=o*d+a*y+c*m,r[1]=l*v+h*_+p*w,r[4]=l*f+h*E+p*M,r[7]=l*d+h*y+p*m,r[2]=u*v+g*_+x*w,r[5]=u*f+g*E+x*M,r[8]=u*d+g*y+x*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],p=h*o-a*l,u=a*c-h*r,g=l*r-o*c,x=t*p+n*u+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=p*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=u*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=g*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xl.makeScale(e,t)),this}rotate(e){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xl.makeRotation(-e)),this}translate(e,t){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fc.prototype.isMatrix3=!0;var rt=Fc,xl=new rt,dh=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){let i={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===At&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$i]:{primaries:e,whitePoint:n,transfer:ur,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:n,transfer:At,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var Mt=Xd();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var us,Ho=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{us===void 0&&(us=dr("canvas")),us.width=e.width,us.height=e.height;let s=us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qd=0,Ps=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_l(s[o].image)):r.push(_l(s[o]))}else r=_l(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function _l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Yd=0,vl=new B,gn=class i extends oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ni,s=ni,r=nn,o=Ei,a=Kn,c=En,l=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Ws(),this.name="",this.source=new Ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vl).x}get height(){return this.source.getSize(vl).y}get depth(){return this.source.getSize(vl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case As:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Bo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case As:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Bo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=mc;gn.DEFAULT_ANISOTROPY=1;var Oc=class Oc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_t(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],p=c[8],u=c[1],g=c[5],x=c[9],v=c[2],f=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-v)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+v)<.1&&Math.abs(x+f)<.1&&Math.abs(l+g+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,y=(g+1)/2,w=(d+1)/2,M=(h+u)/4,m=(p+v)/4,S=(x+f)/4;return E>y&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=M/n,r=m/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=m/r,s=S/r),this.set(n,s,r,t),this}let _=Math.sqrt((f-x)*(f-x)+(p-v)*(p-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(f-x)/_,this.y=(p-v)/_,this.z=(u-h)/_,this.w=Math.acos((l+g+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Oc.prototype.isVector4=!0;var wt=Oc,Go=class extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ps(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pr=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ko=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pa=class pa{constructor(e,t,n,s,r,o,a,c,l,h,p,u,g,x,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,p,u,g,x,v,f)}set(e,t,n,s,r,o,a,c,l,h,p,u,g,x,v,f){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=p,d[14]=u,d[3]=g,d[7]=x,d[11]=v,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ds.setFromMatrixColumn(e,0).length(),r=1/ds.setFromMatrixColumn(e,1).length(),o=1/ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let u=o*h,g=o*p,x=a*h,v=a*p;t[0]=c*h,t[4]=-c*p,t[8]=l,t[1]=g+x*l,t[5]=u-v*l,t[9]=-a*c,t[2]=v-u*l,t[6]=x+g*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,g=c*p,x=l*h,v=l*p;t[0]=u+v*a,t[4]=x*a-g,t[8]=o*l,t[1]=o*p,t[5]=o*h,t[9]=-a,t[2]=g*a-x,t[6]=v+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,g=c*p,x=l*h,v=l*p;t[0]=u-v*a,t[4]=-o*p,t[8]=x+g*a,t[1]=g+x*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,g=o*p,x=a*h,v=a*p;t[0]=c*h,t[4]=x*l-g,t[8]=u*l+v,t[1]=c*p,t[5]=v*l+u,t[9]=g*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,g=o*l,x=a*c,v=a*l;t[0]=c*h,t[4]=v-u*p,t[8]=x*p+g,t[1]=p,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=g*p+x,t[10]=u-v*p}else if(e.order==="XZY"){let u=o*c,g=o*l,x=a*c,v=a*l;t[0]=c*h,t[4]=-p,t[8]=l*h,t[1]=u*p+v,t[5]=o*h,t[9]=g*p-x,t[2]=x*p-g,t[6]=a*h,t[10]=v*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zd,e,Jd)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),wi.crossVectors(n,wn),wi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),wi.crossVectors(n,wn)),wi.normalize(),$r.crossVectors(wn,wi),s[0]=wi.x,s[4]=$r.x,s[8]=wn.x,s[1]=wi.y,s[5]=$r.y,s[9]=wn.y,s[2]=wi.z,s[6]=$r.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],g=n[13],x=n[2],v=n[6],f=n[10],d=n[14],_=n[3],E=n[7],y=n[11],w=n[15],M=s[0],m=s[4],S=s[8],R=s[12],T=s[1],D=s[5],U=s[9],P=s[13],L=s[2],N=s[6],V=s[10],O=s[14],W=s[3],G=s[7],Q=s[11],se=s[15];return r[0]=o*M+a*T+c*L+l*W,r[4]=o*m+a*D+c*N+l*G,r[8]=o*S+a*U+c*V+l*Q,r[12]=o*R+a*P+c*O+l*se,r[1]=h*M+p*T+u*L+g*W,r[5]=h*m+p*D+u*N+g*G,r[9]=h*S+p*U+u*V+g*Q,r[13]=h*R+p*P+u*O+g*se,r[2]=x*M+v*T+f*L+d*W,r[6]=x*m+v*D+f*N+d*G,r[10]=x*S+v*U+f*V+d*Q,r[14]=x*R+v*P+f*O+d*se,r[3]=_*M+E*T+y*L+w*W,r[7]=_*m+E*D+y*N+w*G,r[11]=_*S+E*U+y*V+w*Q,r[15]=_*R+E*P+y*O+w*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],p=e[6],u=e[10],g=e[14],x=e[3],v=e[7],f=e[11],d=e[15],_=c*g-l*u,E=a*g-l*p,y=a*u-c*p,w=o*g-l*h,M=o*u-c*h,m=o*p-a*h;return t*(v*_-f*E+d*y)-n*(x*_-f*w+d*M)+s*(x*E-v*w+d*m)-r*(x*y-v*M+f*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],p=e[9],u=e[10],g=e[11],x=e[12],v=e[13],f=e[14],d=e[15],_=t*a-n*o,E=t*c-s*o,y=t*l-r*o,w=n*c-s*a,M=n*l-r*a,m=s*l-r*c,S=h*v-p*x,R=h*f-u*x,T=h*d-g*x,D=p*f-u*v,U=p*d-g*v,P=u*d-g*f,L=_*P-E*U+y*D+w*T-M*R+m*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return e[0]=(a*P-c*U+l*D)*N,e[1]=(s*U-n*P-r*D)*N,e[2]=(v*m-f*M+d*w)*N,e[3]=(u*M-p*m-g*w)*N,e[4]=(c*T-o*P-l*R)*N,e[5]=(t*P-s*T+r*R)*N,e[6]=(f*y-x*m-d*E)*N,e[7]=(h*m-u*y+g*E)*N,e[8]=(o*U-a*T+l*S)*N,e[9]=(n*T-t*U-r*S)*N,e[10]=(x*M-v*y+d*_)*N,e[11]=(p*y-h*M-g*_)*N,e[12]=(a*R-o*D-c*S)*N,e[13]=(t*D-n*R+s*S)*N,e[14]=(v*E-x*w-f*_)*N,e[15]=(h*w-p*E+u*_)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,p=a+a,u=r*l,g=r*h,x=r*p,v=o*h,f=o*p,d=a*p,_=c*l,E=c*h,y=c*p,w=n.x,M=n.y,m=n.z;return s[0]=(1-(v+d))*w,s[1]=(g+y)*w,s[2]=(x-E)*w,s[3]=0,s[4]=(g-y)*M,s[5]=(1-(u+d))*M,s[6]=(f+_)*M,s[7]=0,s[8]=(x+E)*m,s[9]=(f-_)*m,s[10]=(1-(u+v))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ds.set(s[0],s[1],s[2]).length(),a=ds.set(s[4],s[5],s[6]).length(),c=ds.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Vn.copy(this);let l=1/o,h=1/a,p=1/c;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=p,Vn.elements[9]*=p,Vn.elements[10]*=p,t.setFromRotationMatrix(Vn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Nn,c=!1){let l=this.elements,h=2*r/(t-e),p=2*r/(n-s),u=(t+e)/(t-e),g=(n+s)/(n-s),x,v;if(c)x=r/(o-r),v=o*r/(o-r);else if(a===Nn)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Rs)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=p,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Nn,c=!1){let l=this.elements,h=2/(t-e),p=2/(n-s),u=-(t+e)/(t-e),g=-(n+s)/(n-s),x,v;if(c)x=1/(o-r),v=o/(o-r);else if(a===Nn)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===Rs)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=p,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};pa.prototype.isMatrix4=!0;var pt=pa,ds=new B,Vn=new pt,Zd=new B(0,0,0),Jd=new B(1,1,1),wi=new B,$r=new B,wn=new B,ph=new pt,mh=new yn,Zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],p=s[2],u=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_t(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ph,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mh.setFromEuler(this),this.setFromQuaternion(mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$d=0,gh=new B,fs=new yn,pi=new pt,Kr=new B,er=new B,Kd=new B,Qd=new yn,xh=new B(1,0,0),_h=new B(0,1,0),vh=new B(0,0,1),yh={type:"added"},jd={type:"removed"},ps={type:"childadded",child:null},yl={type:"childremoved",child:null},Ml=!0,Sl=!0,Zt=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Zn,n=new yn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new rt}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Ml,this.matrixWorldAutoUpdate=Sl,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.multiply(fs),this}rotateOnWorldAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.premultiply(fs),this}rotateX(e){return this.rotateOnAxis(xh,e)}rotateY(e){return this.rotateOnAxis(_h,e)}rotateZ(e){return this.rotateOnAxis(vh,e)}translateOnAxis(e,t){return gh.copy(e).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xh,e)}translateY(e){return this.translateOnAxis(_h,e)}translateZ(e){return this.translateOnAxis(vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Kr.copy(e):Kr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(er,Kr,this.up):pi.lookAt(Kr,er,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(pi),this.quaternion.premultiply(fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yh),ps.child=e,this.dispatchEvent(ps),ps.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jd),yl.child=e,this.dispatchEvent(yl),yl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yh),ps.child=e,this.dispatchEvent(ps),ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,Kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,Qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),p=o(e.shapes),u=o(e.skeletons),g=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ml}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ml=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sl=e}};Zt.DEFAULT_UP=new B(0,1,0);var at=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ef={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,n),d=this._getHandJoint(l,v);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),g=.02,x=.005;l.inputState.pinching&&u>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ef)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function El(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=kd(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=El(o,r,e+1/3),this.g=El(o,r,e),this.b=El(o,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let n=Du[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return Mt.workingToColorSpace(un.copy(this),e),Math.round(_t(un.r*255,0,255))*65536+Math.round(_t(un.g*255,0,255))*256+Math.round(_t(un.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=h<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=mn){Mt.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Xi),Wn.s===0&&(Wn.h=Xi.h),Xi.s===0&&(Xi.h=Wn.h);let n=ml(Wn.h,Xi.h,t),s=ml(Wn.s,Xi.s,t),r=ml(Wn.l,Xi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Ye;Ye.NAMES=Du;var Un=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zt=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new B,mi=new B,bl=new B,gi=new B,ms=new B,gs=new B,Mh=new B,Tl=new B,wl=new B,Al=new B,Rl=new wt,Cl=new wt,Pl=new wt,gr=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),mi.subVectors(n,t),bl.subVectors(e,t);let o=Xn.dot(Xn),a=Xn.dot(mi),c=Xn.dot(bl),l=mi.dot(mi),h=mi.dot(bl),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let u=1/p,g=(l*c-a*h)*u,x=(o*h-a*c)*u;return r.set(1-g-x,x,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(o,gi.y),c.addScaledVector(a,gi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Rl.setScalar(0),Cl.setScalar(0),Pl.setScalar(0),Rl.fromBufferAttribute(e,t),Cl.fromBufferAttribute(e,n),Pl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Rl,r.x),o.addScaledVector(Cl,r.y),o.addScaledVector(Pl,r.z),o}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),mi.subVectors(e,t),Xn.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Xn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ms.subVectors(s,n),gs.subVectors(r,n),Tl.subVectors(e,n);let c=ms.dot(Tl),l=gs.dot(Tl);if(c<=0&&l<=0)return t.copy(n);wl.subVectors(e,s);let h=ms.dot(wl),p=gs.dot(wl);if(h>=0&&p<=h)return t.copy(s);let u=c*p-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(ms,o);Al.subVectors(e,r);let g=ms.dot(Al),x=gs.dot(Al);if(x>=0&&g<=x)return t.copy(r);let v=g*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(gs,a);let f=h*x-g*p;if(f<=0&&p-h>=0&&g-x>=0)return Mh.subVectors(r,s),a=(p-h)/(p-h+(g-x)),t.copy(s).addScaledVector(Mh,a);let d=1/(f+v+u);return o=v*d,a=u*d,t.copy(n).addScaledVector(ms,o).addScaledVector(gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ai=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(tr),jr.subVectors(this.max,tr),xs.subVectors(e.a,tr),_s.subVectors(e.b,tr),vs.subVectors(e.c,tr),!Il(tf,xs,_s,vs,jr)))return!1;Ai.subVectors(_s,xs),Ri.subVectors(vs,_s),qi.subVectors(xs,vs);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-qi.z,qi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,qi.z,0,-qi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-qi.y,qi.x,0];return Il(t,xs,_s,vs,jr)?(eo.crossVectors(Ai,Ri),t=[eo.x,eo.y,eo.z],Il(t,xs,_s,vs,jr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new B,new B,new B,new B,new B,new B,new B,new B],qn=new B,Qr=new ai,xs=new B,_s=new B,vs=new B,Ai=new B,Ri=new B,qi=new B,tr=new B,jr=new B,eo=new B,Yi=new B,tf=[1,0,0,0,1,0,0,0,1];function Il(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Yi.fromArray(i,r);let a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),c=e.dot(Yi),l=t.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var qt=new B,to=new Ce,nf=0,Yt=class extends oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ru,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e!==void 0?Rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wd(e,this.array)}};var Ls=class extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ds=class extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ge=class extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},sf=new ai,nr=new B,Ll=new B,li=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):sf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ll.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(Ll)),this.expandByPoint(nr.copy(e.center).sub(Ll))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rf=0,Dn=new pt,Dl=new Zt,ys=new B,An=new ai,ir=new ai,ei=new B,no=new B,io=new B,ht=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zd(e)?Ds:Ls)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return Dl.lookAt(e),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ge(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,An.min),io.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(no),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ir.setFromBufferAttribute(a),this.morphTargetsRelative?(no.addVectors(An.min,ir.min),io.addVectors(An.max,ir.max),An.expandByPoint(no),An.expandByPoint(io)):(An.expandByPoint(ir.min),An.expandByPoint(ir.max))}An.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ei.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ei));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ei.fromBufferAttribute(a,l),c&&(ys.fromBufferAttribute(e,l),ei.add(ys)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new B,c[R]=new B;let h=new B,p=new B,u=new B,g=new Ce,x=new Ce,v=new Ce,f=new B,d=new B;function _(R,T,D){l[R]=l[T]=l[D]=1,h.fromBufferAttribute(n,R),p.fromBufferAttribute(n,T),u.fromBufferAttribute(n,D),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,T),v.fromBufferAttribute(r,D),p.sub(h),u.sub(h),x.sub(g),v.sub(g);let U=1/(x.x*v.y-v.x*x.y);isFinite(U)&&(f.copy(p).multiplyScalar(v.y).addScaledVector(u,-x.y).multiplyScalar(U),d.copy(u).multiplyScalar(x.x).addScaledVector(p,-v.x).multiplyScalar(U),a[R].add(f),a[T].add(f),a[D].add(f),c[R].add(d),c[T].add(d),c[D].add(d))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let R=0,T=E.length;R<T;++R){let D=E[R],U=D.start,P=D.count;for(let L=U,N=Math.min(e.count,U+P);L<N;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new B,w=new B,M=new B,m=new B;function S(R){M.fromBufferAttribute(s,R),m.copy(M);let T=a[R];y.copy(T),y.sub(M.multiplyScalar(M.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(m.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(m,y).normalize()),w.crossVectors(m,T);let U=w.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,U)}for(let R=0,T=n.count;R<T;++R)l[R]&&S(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,p=new B;if(e)for(let u=0,g=e.count;u<g;u+=3){let x=e.getX(u+0),v=e.getX(u+1),f=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,f),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,f),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,g=t.count;u<g;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ei.fromBufferAttribute(e,t),ei.normalize(),e.setXYZ(t,ei.x,ei.y,ei.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,p=a.normalized,u=new l.constructor(c.length*h),g=0,x=0;for(let v=0,f=c.length;v<f;v++){a.isInterleavedBufferAttribute?g=c[v]*a.data.stride+a.offset:g=c[v]*h;for(let d=0;d<h;d++)u[x++]=l[g++]}return new Yt(u,h,p)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,p=l.length;h<p;h++){let u=l[h],g=e(u,n);c.push(g)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){let g=l[p];h.push(g.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],p=r[l];for(let u=0,g=p.length;u<g;u++)h.push(p[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Nl=new B,of=new B,af=new rt,Yn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Nl.subVectors(n,t).cross(of.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Nl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||af.getNormalMatrix(e),s=this.coplanarPoint(Nl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lf=0,ci=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=ks,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=oc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var _i=new B,Ul=new B,so=new B,ro=new B,Ns=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ul.copy(e).add(t).multiplyScalar(.5),so.copy(t).sub(e).normalize(),ro.copy(this.origin).sub(Ul);let r=e.distanceTo(t)*.5,o=-this.direction.dot(so),a=ro.dot(this.direction),c=-ro.dot(so),l=ro.lengthSq(),h=Math.abs(1-o*o),p,u,g,x;if(h>0)if(p=o*c-a,u=o*a-c,x=r*h,p>=0)if(u>=-x)if(u<=x){let v=1/h;p*=v,u*=v,g=p*(p+o*u+2*a)+u*(o*p+u+2*c)+l}else u=r,p=Math.max(0,-(o*u+a)),g=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(o*u+a)),g=-p*p+u*(u+2*c)+l;else u<=-x?(p=Math.max(0,-(-o*r+a)),u=p>0?-r:Math.min(Math.max(-r,-c),r),g=-p*p+u*(u+2*c)+l):u<=x?(p=0,u=Math.min(Math.max(-r,-c),r),g=u*(u+2*c)+l):(p=Math.max(0,-(o*r+a)),u=p>0?r:Math.min(Math.max(-r,-c),r),g=-p*p+u*(u+2*c)+l);else u=o>0?-r:r,p=Math.max(0,-(o*u+a)),g=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Ul).addScaledVector(so,u),g}intersectSphere(e,t){if(e.radius<0)return null;_i.subVectors(e.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(e.min.z-u.z)*p,c=(e.max.z-u.z)*p):(a=(e.max.z-u.z)*p,c=(e.min.z-u.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,p=e.x-o.x,u=e.y-o.y,g=e.z-o.z,x=t.x-o.x,v=t.y-o.y,f=t.z-o.z,d=n.x-o.x,_=n.y-o.y,E=n.z-o.z,y=Math.abs(c),w=Math.abs(l),M=Math.abs(h),m,S,R,T,D,U,P,L,N,V,O,W;if(y>=w&&y>=M?(R=c,U=p,N=x,W=d,c>=0?(m=l,S=h,T=u,D=g,P=v,L=f,V=_,O=E):(m=h,S=l,T=g,D=u,P=f,L=v,V=E,O=_)):w>=M?(R=l,U=u,N=v,W=_,l>=0?(m=h,S=c,T=g,D=p,P=f,L=x,V=E,O=d):(m=c,S=h,T=p,D=g,P=x,L=f,V=d,O=E)):(R=h,U=g,N=f,W=E,h>=0?(m=c,S=l,T=p,D=u,P=x,L=v,V=d,O=_):(m=l,S=c,T=u,D=p,P=v,L=x,V=_,O=d)),R===0)return null;let G=m/R,Q=S/R,se=1/R,Y=T-G*U,k=D-Q*U,F=P-G*N,X=L-Q*N,ie=V-G*W,ae=O-Q*W,j=ie*X-ae*F,fe=Y*ae-k*ie,De=F*k-X*Y;if(s){if(j<0||fe<0||De<0)return null}else if((j<0||fe<0||De<0)&&(j>0||fe>0||De>0))return null;let Ie=j+fe+De;if(Ie===0)return null;let Be=se*(j*U+fe*N+De*W);return(Ie>0?Be<0:Be>0)?null:this.at(Be/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sh=new pt,Zi=new Ns,oo=new li,Eh=new B,ao=new B,lo=new B,co=new B,bh=new B,Th=new B,wh=new B,ho=new Ce,uo=new Ce,fo=new Ce,Fl=new wt,po=new wt,Ah=new B,mo=new B,je=class extends Zt{constructor(e=new ht,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){po.setScalar(0);for(let l=0,h=o.length;l<h;l++){let p=c[l];p!==0&&(Fl.fromBufferAttribute(o[l],t),a?po.addScaledVector(Fl,p):po.addScaledVector(Fl.sub(n),p))}n.add(po)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(oo.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(oo,Eh)===null||Zi.origin.distanceToSquared(Eh)>(e.far-e.near)**2))&&(Sh.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=u.length;x<v;x++){let f=u[x],d=o[f.materialIndex],_=Math.max(f.start,g.start),E=Math.min(a.count,Math.min(f.start+f.count,g.start+g.count));for(let y=_,w=E;y<w;y+=3){let M=a.getX(y),m=a.getX(y+1),S=a.getX(y+2);s=go(this,d,e,n,l,h,p,M,m,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),v=Math.min(a.count,g.start+g.count);for(let f=x,d=v;f<d;f+=3){let _=a.getX(f),E=a.getX(f+1),y=a.getX(f+2);s=go(this,o,e,n,l,h,p,_,E,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=u.length;x<v;x++){let f=u[x],d=o[f.materialIndex],_=Math.max(f.start,g.start),E=Math.min(c.count,Math.min(f.start+f.count,g.start+g.count));for(let y=_,w=E;y<w;y+=3){let M=y,m=y+1,S=y+2;s=go(this,d,e,n,l,h,p,M,m,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),v=Math.min(c.count,g.start+g.count);for(let f=x,d=v;f<d;f+=3){let _=f,E=f+1,y=f+2;s=go(this,o,e,n,l,h,p,_,E,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function cf(i,e,t,n,s,r,o,a){let c;if(e.side===Ut?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Oi,a),c===null)return null;mo.copy(a),mo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(mo);return l<t.near||l>t.far?null:{distance:l,point:mo.clone(),object:i}}function go(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,ao),i.getVertexAttribute("position",c,lo),i.getVertexAttribute("position",l,co);let h=cf(i,e,t,n,ao,lo,co,Ah);if(h){let p=new B;gr.getBarycoord(Ah,ao,lo,co,p),s&&(i.getVertexAttribute("uv",a,ho),i.getVertexAttribute("uv",c,uo),i.getVertexAttribute("uv",l,fo),h.uv=new Ce().addScaledVector(ho,p.x).addScaledVector(uo,p.y).addScaledVector(fo,p.z)),r&&(i.getVertexAttribute("uv1",a,ho),i.getVertexAttribute("uv1",c,uo),i.getVertexAttribute("uv1",l,fo),h.uv1=new Ce().addScaledVector(ho,p.x).addScaledVector(uo,p.y).addScaledVector(fo,p.z)),o&&(i.getVertexAttribute("normal",a,bh),i.getVertexAttribute("normal",c,Th),i.getVertexAttribute("normal",l,wh),h.normal=new B().addScaledVector(bh,p.x).addScaledVector(Th,p.y).addScaledVector(wh,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new B,materialIndex:0};gr.getNormal(ao,lo,co,u.normal),h.face=u,h.barycoord=p}return h}var xr=class extends gn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=kt,h=kt,p,u){super(null,o,a,c,l,h,s,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pi=class extends Yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ms=new pt,Rh=new pt,xo=[],Ch=new ai,hf=new pt,sr=new je,rr=new li,_r=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),Ch.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(Ch)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),rr.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),e.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),Rh.multiplyMatrices(n,Ms),sr.matrixWorld=Rh,sr.raycast(e,xo);for(let o=0,a=xo.length;o<a;o++){let c=xo[o];c.instanceId=r,c.object=this,t.push(c)}xo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xr(new Float32Array(s*this.count),s,this.count,va,_n));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ji=new li,uf=new Ce(.5,.5),_o=new B,Ii=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],p=r[5],u=r[6],g=r[7],x=r[8],v=r[9],f=r[10],d=r[11],_=r[12],E=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-o,g-h,d-x,w-_).normalize(),s[1].setComponents(l+o,g+h,d+x,w+_).normalize(),s[2].setComponents(l+a,g+p,d+v,w+E).normalize(),s[3].setComponents(l-a,g-p,d-v,w-E).normalize(),n)s[4].setComponents(c,u,f,y).normalize(),s[5].setComponents(l-c,g-u,d-f,w-y).normalize();else if(s[4].setComponents(l-c,g-u,d-f,w-y).normalize(),t===Nn)s[5].setComponents(l+c,g+u,d+f,w+y).normalize();else if(t===Rs)s[5].setComponents(c,u,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);let t=uf.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_o.x=s.normal.x>0?e.max.x:e.min.x,_o.y=s.normal.y>0?e.max.y:e.min.y,_o.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ph=new pt,Vo=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ph.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ii),n[s].setFromProjectionMatrix(Ph,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ii),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Wo=class extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xo=new B,qo=new B,Ih=new pt,or=new Ns,vo=new li,Ol=new B,Lh=new B,Yo=class extends Zt{constructor(e=new ht,t=new Wo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Xo.fromBufferAttribute(t,s-1),qo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Xo.distanceTo(qo);e.setAttribute("lineDistance",new Ge(n,1))}else nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,e.ray.intersectsSphere(vo)===!1)return;Ih.copy(s).invert(),or.copy(e.ray).applyMatrix4(Ih);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let g=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let v=g,f=x-1;v<f;v+=l){let d=h.getX(v),_=h.getX(v+1),E=yo(this,e,or,c,d,_,v);E&&t.push(E)}if(this.isLineLoop){let v=h.getX(x-1),f=h.getX(g),d=yo(this,e,or,c,v,f,x-1);d&&t.push(d)}}else{let g=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let v=g,f=x-1;v<f;v+=l){let d=yo(this,e,or,c,v,v+1,v);d&&t.push(d)}if(this.isLineLoop){let v=yo(this,e,or,c,x-1,g,x-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yo(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Xo.fromBufferAttribute(a,s),qo.fromBufferAttribute(a,r),t.distanceSqToSegment(Xo,qo,Ol,Lh)>n)return;Ol.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ol);if(!(l<e.near||l>e.far))return{distance:l,point:Lh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Dh=new B,Nh=new B,vr=class extends Yo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Dh.fromBufferAttribute(t,s),Nh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Dh.distanceTo(Nh);e.setAttribute("lineDistance",new Ge(n,1))}else nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Us=class extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uh=new pt,ql=new Ns,Mo=new li,So=new B,Mn=class extends Zt{constructor(e=new ht,t=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,e.ray.intersectsSphere(Mo)===!1)return;Uh.copy(s).invert(),ql.copy(e.ray).applyMatrix4(Uh);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,p=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let x=u,v=g;x<v;x++){let f=l.getX(x);So.fromBufferAttribute(p,f),Fh(So,f,c,s,e,t,this)}}else{let u=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let x=u,v=g;x<v;x++)So.fromBufferAttribute(p,x),Fh(So,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fh(i,e,t,n,s,r,o){let a=ql.distanceSqToPoint(i);if(a<t){let c=new B;ql.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var yr=class extends gn{constructor(e=[],t=Si,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ki=class extends gn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jn=class extends gn{constructor(e,t,n=Pn,s,r,o,a=kt,c=kt,l,h=ri,p=1){if(h!==ri&&h!==hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Mr=class extends Jn{constructor(e,t=Pn,n=Si,s,r,o=kt,a=kt,c,l=ri){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sr=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xn=class i extends ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],p=[],u=0,g=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(p,2));function x(v,f,d,_,E,y,w,M,m,S,R){let T=y/m,D=w/S,U=y/2,P=w/2,L=M/2,N=m+1,V=S+1,O=0,W=0,G=new B;for(let Q=0;Q<V;Q++){let se=Q*D-P;for(let Y=0;Y<N;Y++){let k=Y*T-U;G[v]=k*_,G[f]=se*E,G[d]=L,l.push(G.x,G.y,G.z),G[v]=0,G[f]=0,G[d]=M>0?1:-1,h.push(G.x,G.y,G.z),p.push(Y/m),p.push(1-Q/S),O+=1}}for(let Q=0;Q<S;Q++)for(let se=0;se<m;se++){let Y=u+se+N*Q,k=u+se+N*(Q+1),F=u+(se+1)+N*(Q+1),X=u+(se+1)+N*Q;c.push(Y,k,X),c.push(k,F,X),W+=6}a.addGroup(g,W,R),g+=W,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},rn=class i extends ht{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,p=Math.PI/2*e,u=t,g=2*p+u,x=n*2+r,v=s+1,f=new B,d=new B;for(let _=0;_<=x;_++){let E=0,y=0,w=0,M=0;if(_<=n){let R=_/n,T=R*Math.PI/2;y=-h-e*Math.cos(T),w=e*Math.sin(T),M=-e*Math.cos(T),E=R*p}else if(_<=n+r){let R=(_-n)/r;y=-h+R*t,w=e,M=0,E=p+R*u}else{let R=(_-n-r)/n,T=R*Math.PI/2;y=h+e*Math.sin(T),w=e*Math.cos(T),M=e*Math.sin(T),E=p+u+R*p}let m=Math.max(0,Math.min(1,E/g)),S=0;_===0?S=-.5/s:_===x&&(S=.5/s);for(let R=0;R<=s;R++){let T=R/s,D=T*Math.PI*2,U=Math.sin(D),P=Math.cos(D);d.x=-w*P,d.y=y,d.z=w*U,a.push(d.x,d.y,d.z),f.set(-w*P,M,w*U),f.normalize(),c.push(f.x,f.y,f.z),l.push(T+S,m)}if(_>0){let R=(_-1)*v;for(let T=0;T<s;T++){let D=R+T,U=R+T+1,P=_*v+T,L=_*v+T+1;o.push(D,U,P),o.push(U,L,P)}}}this.setIndex(o),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Qi=class i extends ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new B,h=new Ce;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let g=n+p/t*s;l.x=e*Math.cos(g),l.y=e*Math.sin(g),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,c.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("normal",new Ge(a,3)),this.setAttribute("uv",new Ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Dt=class i extends ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],g=[],x=0,v=[],f=n/2,d=0;_(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ge(p,3)),this.setAttribute("normal",new Ge(u,3)),this.setAttribute("uv",new Ge(g,2));function _(){let y=new B,w=new B,M=0,m=(t-e)/n;for(let S=0;S<=r;S++){let R=[],T=S/r,D=T*(t-e)+e;for(let U=0;U<=s;U++){let P=U/s,L=P*c+a,N=Math.sin(L),V=Math.cos(L);w.x=D*N,w.y=-T*n+f,w.z=D*V,p.push(w.x,w.y,w.z),y.set(N,m,V).normalize(),u.push(y.x,y.y,y.z),g.push(P,1-T),R.push(x++)}v.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let T=v[R][S],D=v[R+1][S],U=v[R+1][S+1],P=v[R][S+1];(e>0||R!==0)&&(h.push(T,D,P),M+=3),(t>0||R!==r-1)&&(h.push(D,U,P),M+=3)}l.addGroup(d,M,0),d+=M}function E(y){let w=x,M=new Ce,m=new B,S=0,R=y===!0?e:t,T=y===!0?1:-1;for(let U=1;U<=s;U++)p.push(0,f*T,0),u.push(0,T,0),g.push(.5,.5),x++;let D=x;for(let U=0;U<=s;U++){let L=U/s*c+a,N=Math.cos(L),V=Math.sin(L);m.x=R*V,m.y=f*T,m.z=R*N,p.push(m.x,m.y,m.z),u.push(0,T,0),M.x=N*.5+.5,M.y=V*.5*T+.5,g.push(M.x,M.y),x++}for(let U=0;U<s;U++){let P=w+U,L=D+U;y===!0?h.push(L,L+1,P):h.push(L+1,L,P),S+=3}l.addGroup(d,S,y===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Er=class i extends Dt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zo=class i extends ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ge(r,3)),this.setAttribute("normal",new Ge(r.slice(),3)),this.setAttribute("uv",new Ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let E=new B,y=new B,w=new B;for(let M=0;M<t.length;M+=3)g(t[M+0],E),g(t[M+1],y),g(t[M+2],w),c(E,y,w,_)}function c(_,E,y,w){let M=w+1,m=[];for(let S=0;S<=M;S++){m[S]=[];let R=_.clone().lerp(y,S/M),T=E.clone().lerp(y,S/M),D=M-S;for(let U=0;U<=D;U++)U===0&&S===M?m[S][U]=R:m[S][U]=R.clone().lerp(T,U/D)}for(let S=0;S<M;S++)for(let R=0;R<2*(M-S)-1;R++){let T=Math.floor(R/2);R%2===0?(u(m[S][T+1]),u(m[S+1][T]),u(m[S][T])):(u(m[S][T+1]),u(m[S+1][T+1]),u(m[S+1][T]))}}function l(_){let E=new B;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(_),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){let _=new B;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];let y=f(_)/2/Math.PI+.5,w=d(_)/Math.PI+.5;o.push(y,1-w)}x(),p()}function p(){for(let _=0;_<o.length;_+=6){let E=o[_+0],y=o[_+2],w=o[_+4],M=Math.max(E,y,w),m=Math.min(E,y,w);M>.9&&m<.1&&(E<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function g(_,E){let y=_*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function x(){let _=new B,E=new B,y=new B,w=new B,M=new Ce,m=new Ce,S=new Ce;for(let R=0,T=0;R<r.length;R+=9,T+=6){_.set(r[R+0],r[R+1],r[R+2]),E.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),M.set(o[T+0],o[T+1]),m.set(o[T+2],o[T+3]),S.set(o[T+4],o[T+5]),w.copy(_).add(E).add(y).divideScalar(3);let D=f(w);v(M,T+0,_,D),v(m,T+2,E,D),v(S,T+4,y,D)}}function v(_,E,y,w){w<0&&_.x===1&&(o[E]=_.x-1),y.x===0&&y.z===0&&(o[E]=w/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,g=(o-h)/u;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ce:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],o=[],a=new B,c=new pt;for(let g=0;g<=e;g++){let x=g/e;s[g]=this.getTangentAt(x,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(_t(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(c.makeRotationAxis(a,x))}o[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(_t(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(g=-g);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],g*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fs=class extends Rn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=c-this.aX,g=l-this.aY;c=u*h-g*p+this.aX,l=u*p+g*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jo=class extends Fs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cc(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,p){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,g=(a-o)/h-(c-o)/(h+p)+(c-a)/p;u*=h,g*=h,s(o,a,u,g)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Oh=new B,Bh=new B,Bl=new Cc,zl=new Cc,Hl=new Cc,ji=class extends Rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Bh.subVectors(s[0],s[1]).add(s[0]),l=Bh);let p=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Oh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Oh),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(p),g),v=Math.pow(p.distanceToSquared(u),g),f=Math.pow(u.distanceToSquared(h),g);v<1e-4&&(v=1),x<1e-4&&(x=v),f<1e-4&&(f=v),Bl.initNonuniformCatmullRom(l.x,p.x,u.x,h.x,x,v,f),zl.initNonuniformCatmullRom(l.y,p.y,u.y,h.y,x,v,f),Hl.initNonuniformCatmullRom(l.z,p.z,u.z,h.z,x,v,f)}else this.curveType==="catmullrom"&&(Bl.initCatmullRom(l.x,p.x,u.x,h.x,this.tension),zl.initCatmullRom(l.y,p.y,u.y,h.y,this.tension),Hl.initCatmullRom(l.z,p.z,u.z,h.z,this.tension));return n.set(Bl.calc(c),zl.calc(c),Hl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function df(i,e){let t=1-i;return t*t*e}function ff(i,e){return 2*(1-i)*i*e}function pf(i,e){return i*i*e}function lr(i,e,t,n){return df(i,e)+ff(i,t)+pf(i,n)}function mf(i,e){let t=1-i;return t*t*t*e}function gf(i,e){let t=1-i;return 3*t*t*i*e}function xf(i,e){return 3*(1-i)*i*i*e}function _f(i,e){return i*i*i*e}function cr(i,e,t,n,s){return mf(i,e)+gf(i,t)+xf(i,n)+_f(i,s)}var br=class extends Rn{constructor(e=new Ce,t=new Ce,n=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(cr(e,s.x,r.x,o.x,a.x),cr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$o=class extends Rn{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(cr(e,s.x,r.x,o.x,a.x),cr(e,s.y,r.y,o.y,a.y),cr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tr=class extends Rn{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends Rn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wr=class extends Rn{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(lr(e,s.x,r.x,o.x),lr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends Rn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(lr(e,s.x,r.x,o.x),lr(e,s.y,r.y,o.y),lr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ar=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(zh(a,c.x,l.x,h.x,p.x),zh(a,c.y,l.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},Yl=Object.freeze({__proto__:null,ArcCurve:Jo,CatmullRomCurve3:ji,CubicBezierCurve:br,CubicBezierCurve3:$o,EllipseCurve:Fs,LineCurve:Tr,LineCurve3:Ko,QuadraticBezierCurve:wr,QuadraticBezierCurve3:Qo,SplineCurve:Ar}),jo=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Yl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Li=class extends jo{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Tr(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new wr(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new br(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s),new Ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ar(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Fs(e,t,n,s,r,o,a,c);if(this.curves.length>0){let p=l.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fn=class extends Li{constructor(e){super(e),this.uuid=Ws(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Li().fromJSON(s))}return this}};function vf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Nu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=bf(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let h=a,p=c;for(let u=t;u<s;u+=t){let g=i[u],x=i[u+1];g<a&&(a=g),x<c&&(c=x),g>h&&(h=g),x>p&&(p=x)}l=Math.max(h-a,p-c),l=l!==0?32767/l:0}return Rr(r,o,t,a,c,l,0),o}function Nu(i,e,t,n,s){let r;if(s===Uf(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Hh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Hh(o/n|0,i[o],i[o+1],r);return r&&Os(r,r.next)&&(Pr(r),r=r.next),r}function es(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Os(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Pr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Rr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Cf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Mf(i,n,s,r):yf(i)){e.push(c.i,i.i,l.i),Pr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Sf(es(i),e),Rr(i,e,t,n,s,r,2)):o===2&&Ef(i,e,t,n,s,r):Rr(es(i),e,t,n,s,r,1);break}}}function yf(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),p=Math.min(a,c,l),u=Math.max(s,r,o),g=Math.max(a,c,l),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=u&&x.y>=p&&x.y<=g&&ar(s,a,r,c,o,l,x.x,x.y)&&Gt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Mf(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Gt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,p=r.y,u=o.y,g=Math.min(a,c,l),x=Math.min(h,p,u),v=Math.max(a,c,l),f=Math.max(h,p,u),d=Zl(g,x,e,t,n),_=Zl(v,f,e,t,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=d&&y&&y.z<=_;){if(E.x>=g&&E.x<=v&&E.y>=x&&E.y<=f&&E!==s&&E!==o&&ar(a,h,c,p,l,u,E.x,E.y)&&Gt(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=g&&y.x<=v&&y.y>=x&&y.y<=f&&y!==s&&y!==o&&ar(a,h,c,p,l,u,y.x,y.y)&&Gt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=d;){if(E.x>=g&&E.x<=v&&E.y>=x&&E.y<=f&&E!==s&&E!==o&&ar(a,h,c,p,l,u,E.x,E.y)&&Gt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=_;){if(y.x>=g&&y.x<=v&&y.y>=x&&y.y<=f&&y!==s&&y!==o&&ar(a,h,c,p,l,u,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Sf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Os(n,s)&&Fu(n,t,t.next,s)&&Cr(n,s)&&Cr(s,n)&&(e.push(n.i,t.i,s.i),Pr(t),Pr(t.next),t=i=s),t=t.next}while(t!==i);return es(t)}function Ef(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lf(o,a)){let c=Ou(o,a);o=es(o,o.next),c=es(c,c.next),Rr(o,e,t,n,s,r,0),Rr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function bf(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Nu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(If(l))}s.sort(Tf);for(let r=0;r<s.length;r++)t=wf(s[r],t);return t}function Tf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function wf(i,e){let t=Af(i,e);if(!t)return e;let n=Ou(t,i);return es(n,n.next),es(t,t.next)}function Af(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Os(i,t))return t;do{if(Os(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>r&&(r=p,o=t.x<t.next.x?t:t.next,p===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Uu(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let p=Math.abs(s-t.y)/(n-t.x);Cr(t,i)&&(p<h||p===h&&(t.x>o.x||t.x===o.x&&Rf(o,t)))&&(o=t,h=p)}t=t.next}while(t!==a);return o}function Rf(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function Cf(i,e,t,n){let s=i;do s.z===0&&(s.z=Zl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pf(s)}function Pf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Zl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function If(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Uu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ar(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Uu(i,e,t,n,s,r,o,a)}function Lf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Df(i,e)&&(Cr(i,e)&&Cr(e,i)&&Nf(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||Os(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Os(i,e){return i.x===e.x&&i.y===e.y}function Fu(i,e,t,n){let s=bo(Gt(i,e,t)),r=bo(Gt(i,e,n)),o=bo(Gt(t,n,i)),a=bo(Gt(t,n,e));return!!(s!==r&&o!==a||s===0&&Eo(i,t,e)||r===0&&Eo(i,n,e)||o===0&&Eo(t,i,n)||a===0&&Eo(t,e,n))}function Eo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function bo(i){return i>0?1:i<0?-1:0}function Df(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Fu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Cr(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function Nf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ou(i,e){let t=Jl(i.i,i.x,i.y),n=Jl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hh(i,e,t,n){let s=Jl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Uf(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var $l=class{static triangulate(e,t,n=2){return vf(e,t,n)}},si=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Gh(e),kh(n,e);let o=e.length;t.forEach(Gh);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,kh(n,t[c]);let a=$l.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Gh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function kh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var yi=class i extends ht{constructor(e=new Fn([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ge(s,3)),this.setAttribute("uv",new Ge(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:g-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Ff,E,y=!1,w,M,m,S;if(d){E=d.getSpacedPoints(h),y=!0,u=!1;let oe=d.isCatmullRomCurve3?d.closed:!1;w=d.computeFrenetFrames(h,oe),M=new B,m=new B,S=new B}u||(f=0,g=0,x=0,v=0);let R=a.extractPoints(l),T=R.shape,D=R.holes;!si.isClockWise(T)&&(T=T.reverse());for(let oe=0,Me=D.length;oe<Me;oe++){let Te=D[oe];si.isClockWise(Te)&&(D[oe]=Te.reverse())}function P(oe){let Te=10000000000000001e-36,Z=oe[0];for(let z=1;z<=oe.length;z++){let J=z%oe.length,$=oe[J],me=$.x-Z.x,Ee=$.y-Z.y,te=me*me+Ee*Ee,C=Math.max(Math.abs($.x),Math.abs($.y),Math.abs(Z.x),Math.abs(Z.y)),ve=Te*C*C;if(te<=ve){oe.splice(J,1),z--;continue}Z=$}}P(T),D.forEach(P);let L=D.length,N=T;for(let oe=0;oe<L;oe++){let Me=D[oe];T=T.concat(Me)}function V(oe,Me,Te){return Me||it("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(Me,Te)}let O=T.length;function W(oe,Me,Te){let Z,z,J,$=oe.x-Me.x,me=oe.y-Me.y,Ee=Te.x-oe.x,te=Te.y-oe.y,C=$*$+me*me,ve=$*te-me*Ee;if(Math.abs(ve)>Number.EPSILON){let xe=Math.sqrt(C),Ve=Math.sqrt(Ee*Ee+te*te),_e=Me.x-me/xe,tt=Me.y+$/xe,we=Te.x-te/Ve,be=Te.y+Ee/Ve,I=((we-_e)*te-(be-tt)*Ee)/($*te-me*Ee);Z=_e+$*I-oe.x,z=tt+me*I-oe.y;let b=Z*Z+z*z;if(b<=2)return new Ce(Z,z);J=Math.sqrt(b/2)}else{let xe=!1;$>Number.EPSILON?Ee>Number.EPSILON&&(xe=!0):$<-Number.EPSILON?Ee<-Number.EPSILON&&(xe=!0):Math.sign(me)===Math.sign(te)&&(xe=!0),xe?(Z=-me,z=$,J=Math.sqrt(C)):(Z=$,z=me,J=Math.sqrt(C/2))}return new Ce(Z/J,z/J)}let G=[];for(let oe=0,Me=N.length,Te=Me-1,Z=oe+1;oe<Me;oe++,Te++,Z++)Te===Me&&(Te=0),Z===Me&&(Z=0),G[oe]=W(N[oe],N[Te],N[Z]);let Q=[],se,Y=G.concat();for(let oe=0,Me=L;oe<Me;oe++){let Te=D[oe];se=[];for(let Z=0,z=Te.length,J=z-1,$=Z+1;Z<z;Z++,J++,$++)J===z&&(J=0),$===z&&($=0),se[Z]=W(Te[Z],Te[J],Te[$]);Q.push(se),Y=Y.concat(se)}let k;if(f===0)k=si.triangulateShape(N,D);else{let oe=[],Me=[];for(let Te=0;Te<f;Te++){let Z=Te/f,z=g*Math.cos(Z*Math.PI/2),J=x*Math.sin(Z*Math.PI/2)+v;for(let $=0,me=N.length;$<me;$++){let Ee=V(N[$],G[$],J);fe(Ee.x,Ee.y,-z),Z===0&&oe.push(Ee)}for(let $=0,me=L;$<me;$++){let Ee=D[$];se=Q[$];let te=[];for(let C=0,ve=Ee.length;C<ve;C++){let xe=V(Ee[C],se[C],J);fe(xe.x,xe.y,-z),Z===0&&te.push(xe)}Z===0&&Me.push(te)}}k=si.triangulateShape(oe,Me)}let F=k.length,X=x+v;for(let oe=0;oe<O;oe++){let Me=u?V(T[oe],Y[oe],X):T[oe];y?(m.copy(w.normals[0]).multiplyScalar(Me.x),M.copy(w.binormals[0]).multiplyScalar(Me.y),S.copy(E[0]).add(m).add(M),fe(S.x,S.y,S.z)):fe(Me.x,Me.y,0)}for(let oe=1;oe<=h;oe++)for(let Me=0;Me<O;Me++){let Te=u?V(T[Me],Y[Me],X):T[Me];y?(m.copy(w.normals[oe]).multiplyScalar(Te.x),M.copy(w.binormals[oe]).multiplyScalar(Te.y),S.copy(E[oe]).add(m).add(M),fe(S.x,S.y,S.z)):fe(Te.x,Te.y,p/h*oe)}for(let oe=f-1;oe>=0;oe--){let Me=oe/f,Te=g*Math.cos(Me*Math.PI/2),Z=x*Math.sin(Me*Math.PI/2)+v;for(let z=0,J=N.length;z<J;z++){let $=V(N[z],G[z],Z);fe($.x,$.y,p+Te)}for(let z=0,J=D.length;z<J;z++){let $=D[z];se=Q[z];for(let me=0,Ee=$.length;me<Ee;me++){let te=V($[me],se[me],Z);y?fe(te.x,te.y+E[h-1].y,E[h-1].x+Te):fe(te.x,te.y,p+Te)}}}ie(),ae();function ie(){let oe=s.length/3;if(u){let Me=0,Te=O*Me;for(let Z=0;Z<F;Z++){let z=k[Z];De(z[2]+Te,z[1]+Te,z[0]+Te)}Me=h+f*2,Te=O*Me;for(let Z=0;Z<F;Z++){let z=k[Z];De(z[0]+Te,z[1]+Te,z[2]+Te)}}else{for(let Me=0;Me<F;Me++){let Te=k[Me];De(Te[2],Te[1],Te[0])}for(let Me=0;Me<F;Me++){let Te=k[Me];De(Te[0]+O*h,Te[1]+O*h,Te[2]+O*h)}}n.addGroup(oe,s.length/3-oe,0)}function ae(){let oe=s.length/3,Me=0;j(N,Me),Me+=N.length;for(let Te=0,Z=D.length;Te<Z;Te++){let z=D[Te];j(z,Me),Me+=z.length}n.addGroup(oe,s.length/3-oe,1)}function j(oe,Me){let Te=oe.length;for(;--Te>=0;){let Z=Te,z=Te-1;z<0&&(z=oe.length-1);for(let J=0,$=h+f*2;J<$;J++){let me=O*J,Ee=O*(J+1),te=Me+Z+me,C=Me+z+me,ve=Me+z+Ee,xe=Me+Z+Ee;Ie(te,C,ve,xe)}}}function fe(oe,Me,Te){c.push(oe),c.push(Me),c.push(Te)}function De(oe,Me,Te){Be(oe),Be(Me),Be(Te);let Z=s.length/3,z=_.generateTopUV(n,s,Z-3,Z-2,Z-1);$e(z[0]),$e(z[1]),$e(z[2])}function Ie(oe,Me,Te,Z){Be(oe),Be(Me),Be(Z),Be(Me),Be(Te),Be(Z);let z=s.length/3,J=_.generateSideWallUV(n,s,z-6,z-3,z-2,z-1);$e(J[0]),$e(J[1]),$e(J[3]),$e(J[1]),$e(J[2]),$e(J[3])}function Be(oe){s.push(c[oe*3+0]),s.push(c[oe*3+1]),s.push(c[oe*3+2])}function $e(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Of(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Yl[s.type]().fromJSON(s)),new i(n,e.options)}},Ff={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Ce(r,o),new Ce(a,c),new Ce(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],p=e[n*3+2],u=e[s*3],g=e[s*3+1],x=e[s*3+2],v=e[r*3],f=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ce(o,1-c),new Ce(l,1-p),new Ce(u,1-x),new Ce(v,1-d)]:[new Ce(a,1-c),new Ce(h,1-p),new Ce(g,1-x),new Ce(f,1-d)]}};function Of(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ir=class i extends Zo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ts=class i extends ht{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=_t(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,p=new B,u=new Ce,g=new B,x=new B,v=new B,f=0,d=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:f=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,g.x=d*1,g.y=-f,g.z=d*0,v.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case e.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:f=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,g.x=d*1,g.y=-f,g.z=d*0,x.copy(g),g.x+=v.x,g.y+=v.y,g.z+=v.z,g.normalize(),c.push(g.x,g.y,g.z),v.copy(x)}for(let _=0;_<=t;_++){let E=n+_*h*s,y=Math.sin(E),w=Math.cos(E);for(let M=0;M<=e.length-1;M++){p.x=e[M].x*y,p.y=e[M].y,p.z=e[M].x*w,o.push(p.x,p.y,p.z),u.x=_/t,u.y=M/(e.length-1),a.push(u.x,u.y);let m=c[3*M+0]*y,S=c[3*M+1],R=c[3*M+0]*w;l.push(m,S,R)}}for(let _=0;_<t;_++)for(let E=0;E<e.length-1;E++){let y=E+_*e.length,w=y,M=y+e.length,m=y+e.length+1,S=y+1;r.push(w,M,S),r.push(m,S,M)}this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("uv",new Ge(a,2)),this.setAttribute("normal",new Ge(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ht=class i extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,p=e/a,u=t/c,g=[],x=[],v=[],f=[];for(let d=0;d<h;d++){let _=d*u-o;for(let E=0;E<l;E++){let y=E*p-r;x.push(y,-_,0),v.push(0,0,1),f.push(E/a),f.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){let E=_+l*d,y=_+l*(d+1),w=_+1+l*(d+1),M=_+1+l*d;g.push(E,y,M),g.push(y,w,M)}this.setIndex(g),this.setAttribute("position",new Ge(x,3)),this.setAttribute("normal",new Ge(v,3)),this.setAttribute("uv",new Ge(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ns=class i extends ht{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],p=e,u=(t-e)/s,g=new B,x=new Ce;for(let v=0;v<=s;v++){for(let f=0;f<=n;f++){let d=r+f/n*o;g.x=p*Math.cos(d),g.y=p*Math.sin(d),c.push(g.x,g.y,g.z),l.push(0,0,1),x.x=(g.x/t+1)/2,x.y=(g.y/t+1)/2,h.push(x.x,x.y)}p+=u}for(let v=0;v<s;v++){let f=v*(n+1);for(let d=0;d<n;d++){let _=d+f,E=_,y=_+n+1,w=_+n+2,M=_+1;a.push(E,y,M),a.push(y,w,M)}}this.setIndex(a),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Lr=class i extends ht{constructor(e=new Fn([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ge(s,3)),this.setAttribute("normal",new Ge(r,3)),this.setAttribute("uv",new Ge(o,2));function l(h){let p=s.length/3,u=h.extractPoints(t),g=u.shape,x=u.holes;si.isClockWise(g)===!1&&(g=g.reverse());for(let f=0,d=x.length;f<d;f++){let _=x[f];si.isClockWise(_)===!0&&(x[f]=_.reverse())}let v=si.triangulateShape(g,x);for(let f=0,d=x.length;f<d;f++){let _=x[f];g=g.concat(_)}for(let f=0,d=g.length;f<d;f++){let _=g[f];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let f=0,d=v.length;f<d;f++){let _=v[f],E=_[0]+p,y=_[1]+p,w=_[2]+p;n.push(E,y,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Bf(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Bf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ut=class i extends ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],p=new B,u=new B,g=[],x=[],v=[],f=[];for(let d=0;d<=n;d++){let _=[],E=d/n,y=o+E*a,w=e*Math.cos(y),M=Math.sqrt(e*e-w*w),m=0;d===0&&o===0?m=.5/t:d===n&&c===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){let R=S/t,T=s+R*r;p.x=-M*Math.cos(T),p.y=w,p.z=M*Math.sin(T),x.push(p.x,p.y,p.z),u.copy(p).normalize(),v.push(u.x,u.y,u.z),f.push(R+m,1-E),_.push(l++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let E=h[d][_+1],y=h[d][_],w=h[d+1][_],M=h[d+1][_+1];(d!==0||o>0)&&g.push(E,y,M),(d!==n-1||c<Math.PI)&&g.push(y,w,M)}this.setIndex(g),this.setAttribute("position",new Ge(x,3)),this.setAttribute("normal",new Ge(v,3)),this.setAttribute("uv",new Ge(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var on=class i extends ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],p=[],u=new B,g=new B,x=new B;for(let v=0;v<=n;v++){let f=o+v/n*a;for(let d=0;d<=s;d++){let _=d/s*r;g.x=(e+t*Math.cos(f))*Math.cos(_),g.y=(e+t*Math.cos(f))*Math.sin(_),g.z=t*Math.sin(f),l.push(g.x,g.y,g.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),x.subVectors(g,u).normalize(),h.push(x.x,x.y,x.z),p.push(d/s),p.push(v/n)}}for(let v=1;v<=n;v++)for(let f=1;f<=s;f++){let d=(s+1)*v+f-1,_=(s+1)*(v-1)+f-1,E=(s+1)*(v-1)+f,y=(s+1)*v+f;c.push(d,_,y),c.push(_,E,y)}this.setIndex(c),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Vh(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=ls(i[t]);for(let s in n)e[s]=n[s]}return e}function Vh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var Bu={clone:ls,merge:fn},Hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hf,this.fragmentShader=Gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=zf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ea=class extends Rt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xe=class extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ta=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},na=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ss(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function To(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Di=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ia=class extends Di{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vl,endingEnd:Vl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wl:r=e,a=2*t-n;break;case Xl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Wl:o=e,c=2*n-t;break;case Xl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,g=this._weightNext,x=(n-t)/(s-t),v=x*x,f=v*x,d=-u*f+2*u*v-u*x,_=(1+u)*f+(-1.5-2*u)*v+(-.5+u)*x+1,E=(-1-g)*f+(1.5+g)*v+.5*x,y=g*f-g*v;for(let w=0;w!==a;++w)r[w]=d*o[h+w]+_*o[l+w]+E*o[c+w]+y*o[p+w];return r}},sa=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),p=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*p+o[c+u]*h;return r}},ra=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oa=class extends Di{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let x=(n-t)/(s-t),v=1-x;for(let f=0;f!==a;++f)r[f]=o[l+f]*v+o[c+f]*x;return r}let u=a*2,g=e-1;for(let x=0;x!==a;++x){let v=o[l+x],f=o[c+x],d=g*u+x*2,_=p[d],E=p[d+1],y=e*u+x*2,w=h[y],M=h[y+1],m=Vf(n,t,_,w,s);r[x]=zu(m,v,E,M,f)}return r}};function zu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function kf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Vf(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=zu(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=kf(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ss(t,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ss(e.times,Array),values:Ss(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),To(e.settings)&&(n.settings={inTangents:Ss(e.settings.inTangents,Array),outTangents:Ss(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hr:t=this.InterpolantFactoryMethodDiscrete;break;case zo:t=this.InterpolantFactoryMethodLinear;break;case Co:t=this.InterpolantFactoryMethodSmooth;break;case kl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return kl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;To(this.settings)&&(Wh(this.settings.inTangents,e),Wh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;To(this.settings)&&(Xh(this.settings.inTangents,e),Xh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){it("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){it("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Gd(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){it("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Co,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let p=a*n,u=p-n,g=p+n;for(let x=0;x!==n;++x){let v=t[p+x];if(v!==t[u+x]||v!==t[g+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let p=a*n,u=o*n;for(let g=0;g!==n;++g)t[u+g]=t[p+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,To(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=zo;var Ni=class extends Cn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=hr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};aa.prototype.ValueTypeName="color";var la=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};la.prototype.ValueTypeName="number";var ca=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)yn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Dr=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ca(this.times,this.values,this.getValueSize(),e)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Cn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=hr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};ha.prototype.ValueTypeName="vector";var ua=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){let g=l[p],x=l[p+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hu=new ua,da=class{constructor(e){this.manager=e!==void 0?e:Hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};da.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fi=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},On=class extends Fi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Gl=new pt,qh=new B,Yh=new B,Bs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ii,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qh.setFromMatrixPosition(e.matrixWorld),t.position.copy(qh),Yh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Gl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Gl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Rs||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wo=new B,Ao=new yn,ti=new B,Mi=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wo,Ao,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Ao,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wo,Ao,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Ao,ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ci=new B,Zh=new Ce,Jh=new Ce,It=class extends Mi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Zh,Jh),t.subVectors(Jh,Zh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kl=class extends Bs{constructor(){super(new It(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},zs=class extends Fi{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Kl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ql=class extends Bs{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0}},$n=class extends Fi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ql}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Nr=class extends Mi{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jl=class extends Bs{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dn=class extends Fi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new jl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},is=class extends Fi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Es=-90,bs=1,Hs=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new It(Es,bs,e,t);s.layers=this.layers,this.add(s);let r=new It(Es,bs,e,t);r.layers=this.layers,this.add(r);let o=new It(Es,bs,e,t);o.layers=this.layers,this.add(o);let a=new It(Es,bs,e,t);a.layers=this.layers,this.add(a);let c=new It(Es,bs,e,t);c.layers=this.layers,this.add(c);let l=new It(Es,bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,u,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},fa=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ic="\\[\\]\\.:\\/",Wf=new RegExp("["+Ic+"]","g"),Lc="[^"+Ic+"]",Xf="[^"+Ic.replace("\\.","")+"]",qf=/((?:WC+[\/:])*)/.source.replace("WC",Lc),Yf=/(WCOD+)?/.source.replace("WCOD",Xf),Zf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),Jf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),$f=new RegExp("^"+qf+Yf+Zf+Jf+"$"),Kf=["material","materials","bones","map"],Ro=["__proto__","constructor","prototype"],ec=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wf,"")}static parseTrackName(e){let t=$f.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ro.includes(n)||Ro.includes(t.objectIndex)||Ro.includes(s)||Ro.includes(r)){it("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;it("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){it("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=ec;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a_=new Float32Array(1);var Bc=class Bc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Bc.prototype.isMatrix2=!0;var tc=Bc;function Dc(i,e,t,n){let s=Qf(n);switch(t){case Mc:return i*e;case va:return i*e/s.components*s.byteLength;case ya:return i*e/s.components*s.byteLength;case zi:return i*e*2/s.components*s.byteLength;case Ma:return i*e*2/s.components*s.byteLength;case Sc:return i*e*3/s.components*s.byteLength;case Kn:return i*e*4/s.components*s.byteLength;case Sa:return i*e*4/s.components*s.byteLength;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zr:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ba:case wa:return Math.max(i,16)*Math.max(e,8)/4;case Ea:case Ta:return Math.max(i,8)*Math.max(e,8)/2;case Aa:case Ra:case Pa:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Gr:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ya:case Za:case Ja:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $a:case Ka:return Math.ceil(i/4)*Math.ceil(e/4)*8;case kr:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qf(i){switch(i){case En:case xc:return{byteLength:1,components:1};case Vs:case _c:case vn:return{byteLength:2,components:1};case xa:case _a:return{byteLength:2,components:4};case Pn:case ga:case _n:return{byteLength:4,components:1};case vc:case yc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ld(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function op(i){let e=new WeakMap;function t(c,l){let h=c.array,p=c.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,h,p),c.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let p=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,p);else{u.sort(s);let g=0;for(let x=1;x<u.length;x++){let v=u[g],f=u[x];f.start<=v.start+v.count+1?v.count=Math.max(v.count,f.start+f.count-v.start):(++g,u[g]=f)}u.length=g+1;for(let x=0,v=u.length;x<v;x++){let f=u[x];i.bufferSubData(h,f.start*p.BYTES_PER_ELEMENT,p,f.start,f.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,yp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Mp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Pp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ip=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Qp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,em=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,im=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,sm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,rm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,om=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Um=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Xm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ym=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,$m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,e0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,t0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,r0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,f0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,p0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,m0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,v0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,y0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,M0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,T0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,A0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,R0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,C0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,I0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,U0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,F0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,O0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,B0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,z0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xt={alphahash_fragment:ap,alphahash_pars_fragment:lp,alphamap_fragment:cp,alphamap_pars_fragment:hp,alphatest_fragment:up,alphatest_pars_fragment:dp,aomap_fragment:fp,aomap_pars_fragment:pp,batching_pars_vertex:mp,batching_vertex:gp,begin_vertex:xp,beginnormal_vertex:_p,bsdfs:vp,iridescence_fragment:yp,bumpmap_pars_fragment:Mp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:Ep,clipping_planes_pars_vertex:bp,clipping_planes_vertex:Tp,color_fragment:wp,color_pars_fragment:Ap,color_pars_vertex:Rp,color_vertex:Cp,common:Pp,defaultnormal_vertex:Ip,displacementmap_pars_vertex:Lp,displacementmap_vertex:Dp,emissivemap_fragment:Np,emissivemap_pars_fragment:Up,colorspace_fragment:Fp,colorspace_pars_fragment:Op,envmap_fragment:Bp,envmap_common_pars_fragment:zp,envmap_pars_fragment:Hp,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:Qp,envmap_vertex:kp,fog_vertex:Vp,fog_pars_vertex:Wp,fog_fragment:Xp,fog_pars_fragment:qp,gradientmap_pars_fragment:Yp,lightmap_pars_fragment:Zp,lights_lambert_fragment:Jp,lights_lambert_pars_fragment:$p,lights_pars_begin:Kp,lights_toon_fragment:jp,lights_toon_pars_fragment:em,lights_phong_fragment:tm,lights_phong_pars_fragment:nm,lights_physical_fragment:im,lights_physical_pars_fragment:sm,lights_fragment_begin:rm,lights_fragment_maps:om,lights_fragment_end:am,lightprobes_pars_fragment:lm,logdepthbuf_fragment:cm,logdepthbuf_pars_fragment:hm,logdepthbuf_pars_vertex:um,logdepthbuf_vertex:dm,map_fragment:fm,map_pars_fragment:pm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:xm,metalnessmap_pars_fragment:_m,morphinstance_vertex:vm,morphcolor_vertex:ym,morphnormal_vertex:Mm,morphtarget_pars_vertex:Sm,morphtarget_vertex:Em,normal_fragment_begin:bm,normal_fragment_maps:Tm,normal_pars_fragment:wm,normal_pars_vertex:Am,normal_vertex:Rm,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Pm,clearcoat_normal_fragment_maps:Im,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Dm,opaque_fragment:Nm,packing:Um,premultiplied_alpha_fragment:Fm,project_vertex:Om,dithering_fragment:Bm,dithering_pars_fragment:zm,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Vm,shadowmap_vertex:Wm,shadowmask_pars_fragment:Xm,skinbase_vertex:qm,skinning_pars_vertex:Ym,skinning_vertex:Zm,skinnormal_vertex:Jm,specularmap_fragment:$m,specularmap_pars_fragment:Km,tonemapping_fragment:Qm,tonemapping_pars_fragment:jm,transmission_fragment:e0,transmission_pars_fragment:t0,uv_pars_fragment:n0,uv_pars_vertex:i0,uv_vertex:s0,worldpos_vertex:r0,background_vert:o0,background_frag:a0,backgroundCube_vert:l0,backgroundCube_frag:c0,cube_vert:h0,cube_frag:u0,depth_vert:d0,depth_frag:f0,distance_vert:p0,distance_frag:m0,equirect_vert:g0,equirect_frag:x0,linedashed_vert:_0,linedashed_frag:v0,meshbasic_vert:y0,meshbasic_frag:M0,meshlambert_vert:S0,meshlambert_frag:E0,meshmatcap_vert:b0,meshmatcap_frag:T0,meshnormal_vert:w0,meshnormal_frag:A0,meshphong_vert:R0,meshphong_frag:C0,meshphysical_vert:P0,meshphysical_frag:I0,meshtoon_vert:L0,meshtoon_frag:D0,points_vert:N0,points_frag:U0,shadow_vert:F0,shadow_frag:O0,sprite_vert:B0,sprite_frag:z0},Xr=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new yr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new xn(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:rs});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===Ei&&(t.minFilter=nn),new Hs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},il=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new je(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Si||e.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sl(i,e,t){return new Xr(i,{minFilter:Ei,generateMipmaps:e,type:vn,colorSpace:$i,depthBuffer:t})}function qs(i,e,t){return new Rt({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:Ut,blending:rs,depthTest:!1,depthWrite:!1})}function Gu(i){return qs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ku(i){return qs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var H0=256,Vu=256,G0=512,Gc=class{constructor(e){this._cubeMapGenerator=new il(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(el(6/r),16),H0),a=Math.min(2*o,Vu),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=sl(o,!1,!1),n.texture.minFilter=nn);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=k0());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(p.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Si||e.mapping===Bi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(el(s),Vu),G0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function k0(){return qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ke={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},di={basic:{uniforms:fn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:fn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:fn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:fn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:fn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Ye(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:fn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:fn([ke.points,ke.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:fn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:fn([ke.common,ke.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:fn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:fn([ke.sprite,ke.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:fn([ke.common,ke.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:fn([ke.lights,ke.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};di.physical={uniforms:fn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var tl={r:0,b:0,g:0},V0=new pt,cd=new rt;cd.set(-1,0,0,0,1,0,0,0,1);function W0(i,e,t,n,s,r){let o=new Ye(0),a=s===!0?0:1,c,l,h=null,p=0,u=null,g=new WeakMap,x=null;function v(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let m=M.mapping;(m===Si||m===Bi||m===Ur||m===Fr)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=f(w):M=e.get(M)}return M}function f(w){let M=w.background,m=g.get(w);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(w,m));let S=w.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==S){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;x===null&&(x=new Gc(i)),m.renderTarget=x.fromTexture(M,S,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function d(w){let M=!1,m=v(w);m===null?E(o,a):m&&m.isColor&&(E(m,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,M){let m=v(M);m&&m.isCubeTexture?(l===void 0&&(l=new je(new xn(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:ls(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(V0.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cd),l.material.toneMapped=Mt.getTransfer(m.colorSpace)!==At,(h!==m||p!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,p=m.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new je(new Ht(2,2),new Rt({name:"BackgroundMaterial",uniforms:ls(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(m.colorSpace)!==At,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||p!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,p=m.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function E(w,M){w.getRGB(tl,Pc(i)),t.buffers.color.setClear(tl.r,tl.g,tl.b,M,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),a=M,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,E(o,a)},render:d,addToRenderList:_,dispose:y}}function X0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(D,U,P,L,N){let V=!1,O=p(D,L,P,U);r!==O&&(r=O,l(r.object)),V=g(D,L,P,N),V&&x(D,L,P,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(D,U,P,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function p(D,U,P,L){let N=L.wireframe===!0,V=n[U.id];V===void 0&&(V={},n[U.id]=V);let O=D.isInstancedMesh===!0?D.id:0,W=V[O];W===void 0&&(W={},V[O]=W);let G=W[P.id];G===void 0&&(G={},W[P.id]=G);let Q=G[N];return Q===void 0&&(Q=u(c()),G[N]=Q),Q}function u(D){let U=[],P=[],L=[];for(let N=0;N<t;N++)U[N]=0,P[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:L,object:D,attributes:{},index:null}}function g(D,U,P,L){let N=r.attributes,V=U.attributes,O=0,W=P.getAttributes();for(let G in W)if(W[G].location>=0){let se=N[G],Y=V[G];if(Y===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),se===void 0||se.attribute!==Y||Y&&se.data!==Y.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function x(D,U,P,L){let N={},V=U.attributes,O=0,W=P.getAttributes();for(let G in W)if(W[G].location>=0){let se=V[G];se===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(se=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(se=D.instanceColor));let Y={};Y.attribute=se,se&&se.data&&(Y.data=se.data),N[G]=Y,O++}r.attributes=N,r.attributesNum=O,r.index=L}function v(){let D=r.newAttributes;for(let U=0,P=D.length;U<P;U++)D[U]=0}function f(D){d(D,0)}function d(D,U){let P=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;P[D]=1,L[D]===0&&(i.enableVertexAttribArray(D),L[D]=1),N[D]!==U&&(i.vertexAttribDivisor(D,U),N[D]=U)}function _(){let D=r.newAttributes,U=r.enabledAttributes;for(let P=0,L=U.length;P<L;P++)U[P]!==D[P]&&(i.disableVertexAttribArray(P),U[P]=0)}function E(D,U,P,L,N,V,O){O===!0?i.vertexAttribIPointer(D,U,P,N,V):i.vertexAttribPointer(D,U,P,L,N,V)}function y(D,U,P,L){v();let N=L.attributes,V=P.getAttributes(),O=U.defaultAttributeValues;for(let W in V){let G=V[W];if(G.location>=0){let Q=N[W];if(Q===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){let se=Q.normalized,Y=Q.itemSize,k=e.get(Q);if(k===void 0)continue;let F=k.buffer,X=k.type,ie=k.bytesPerElement,ae=X===i.INT||X===i.UNSIGNED_INT||Q.gpuType===ga;if(Q.isInterleavedBufferAttribute){let j=Q.data,fe=j.isInterleavedBuffer===!0?j.stride:j.itemSize,De=Q.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let Ie=0;Ie<G.locationSize;Ie++)d(G.location+Ie,j.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ie=0;Ie<G.locationSize;Ie++)f(G.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,F);for(let Ie=0;Ie<G.locationSize;Ie++)E(G.location+Ie,Y/G.locationSize,X,se,fe*ie,(De+Y/G.locationSize*Ie)*ie,ae)}else{if(Q.isInstancedBufferAttribute){for(let j=0;j<G.locationSize;j++)d(G.location+j,Q.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let j=0;j<G.locationSize;j++)f(G.location+j);i.bindBuffer(i.ARRAY_BUFFER,F);for(let j=0;j<G.locationSize;j++)E(G.location+j,Y/G.locationSize,X,se,Y*ie,Y/G.locationSize*j*ie,ae)}}else if(O!==void 0){let se=O[W];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(G.location,se);break;case 3:i.vertexAttrib3fv(G.location,se);break;case 4:i.vertexAttrib4fv(G.location,se);break;default:i.vertexAttrib1fv(G.location,se)}}}}_()}function w(){R();for(let D in n){let U=n[D];for(let P in U){let L=U[P];for(let N in L){let V=L[N];for(let O in V)h(V[O].object),delete V[O];delete L[N]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let P in U){let L=U[P];for(let N in L){let V=L[N];for(let O in V)h(V[O].object),delete V[O];delete L[N]}}delete n[D.id]}function m(D){for(let U in n){let P=n[U];for(let L in P){let N=P[L];if(N[D.id]===void 0)continue;let V=N[D.id];for(let O in V)h(V[O].object),delete V[O];delete N[D.id]}}}function S(D){for(let U in n){let P=n[U],L=D.isInstancedMesh===!0?D.id:0,N=P[L];if(N!==void 0){for(let V in N){let O=N[V];for(let W in O)h(O[W].object),delete O[W];delete N[V]}delete P[L],Object.keys(P).length===0&&delete n[U]}}}function R(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:v,enableAttribute:f,disableUnusedAttributes:_}}function q0(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let g=0;g<h;g++)u+=l[g];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Y0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Kn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let S=m===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==En&&m!==_n&&!S&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(nt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:y,maxSamples:w,samples:M}}function Z0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Yn,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let g=p.length!==0||u||n!==0||s;return s=u,n=p.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){t=h(p,u,0)},this.setState=function(p,u,g){let x=p.clippingPlanes,v=p.clipIntersection,f=p.clipShadows,d=i.get(p);if(!s||x===null||x.length===0||r&&!f)r?h(null):l();else{let _=r?0:n,E=_*4,y=d.clippingState||null;c.value=y,y=h(x,u,E,g);for(let w=0;w!==E;++w)y[w]=t[w];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,u,g,x){let v=p!==null?p.length:0,f=null;if(v!==0){if(f=c.value,x!==!0||f===null){let d=g+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(f===null||f.length<d)&&(f=new Float32Array(d));for(let E=0,y=g;E!==v;++E,y+=4)o.copy(p[E]).applyMatrix4(_,a),o.normal.toArray(f,y),f[y+3]=o.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}var Wu=256,J0=3,$0=20,hd=256,ud=16,K0=3,Q0=new B,j0=new Ye,Qn=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new il(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Q0}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,u=c.autoClearColor,g=c.autoClearDepth,x=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(j0));let f=new Hs(n,s,h);return f.position.copy(a),f.update(c,e),c.autoClear=p,c.autoClearColor=u,c.autoClearDepth=g,c.autoClearStencil=x,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wu,el(e))}_fromTexture(e,t){e.mapping===Si||e.mapping===Bi?this._setSize(e.image.length===0?Wu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sl(e,!1,!1),n=Math.log2(e)-J0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=eg(),this._integrationMaterial=tg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ud);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-K0)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(hd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ng());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function eg(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function tg(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ud}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ng(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ig(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?o(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Ur||g===Fr)if(e.has(u)){let x=e.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let v=new Xr(x.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",l),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,x=g===Ur||g===Fr,v=g===Si||g===Bi;if(x||v){let f=t.get(u),d=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new Qn(i)),f=x?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{let _=u.image;return x&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new Qn(i)),f=x?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function a(u,g){return g===Ur?u.mapping=Si:g===Fr&&(u.mapping=Bi),u}function c(u){let g=0,x=6;for(let v=0;v<x;v++)u[v]!==void 0&&g++;return g===x}function l(u){let g=u.target;g.removeEventListener("dispose",l);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function sg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function rg(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let f in x.attributes)e.remove(x.attributes[f]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let v=r.get(x);v&&(e.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(x){let v=x.attributes;for(let f in v)e.update(v[f],i.ARRAY_BUFFER)}function p(x){let v=x.index,f=x.attributes.position,d=0;if(f===void 0)return;let _=v!==null?v.count:f.count-1,E=f.count>=65535?Ds:Ls,y=new E(Math.ceil(_/3)*6,1),w=y.array;if(v!==null){let m=v.array;d=v.version;for(let S=0,R=0;S<_;S+=3){let T=m[S+0],D=m[S+1],U=m[S+2];w[R++]=T,w[R++]=D,w[R++]=D,w[R++]=U,w[R++]=U,w[R++]=T}}else{d=f.version;for(let m=0,S=0;m<_;m+=3){let R=m+0,T=m+1,D=m+2;w[S++]=R,w[S++]=T,w[S++]=T,w[S++]=D,w[S++]=D,w[S++]=R}}y.version=d;let M=r.get(x);M&&e.remove(M),r.set(x,y)}function u(x){let v=r.get(x);if(v){let f=x.index;f!==null&&v.version<f.version&&p(x)}else p(x);return r.get(x)}function g(){for(let x in s){let v=s[x].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:u,dispose:g}}function og(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,u){i.drawElements(n,u,r,p*o),t.update(u,n,1)}function l(p,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,p*o,g),t.update(u,n,g))}function h(p,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,g);let v=0;for(let f=0;f<g;f++)v+=u[f];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ag(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:it("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function lg(i,e,t){let n=new WeakMap,s=new wt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==p){let R=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],E=0;g===!0&&(E=1),x===!0&&(E=2),v===!0&&(E=3);let y=a.attributes.position.count*E,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*w*4*p),m=new pr(M,y,w,p);m.type=_n,m.needsUpdate=!0;let S=E*4;for(let T=0;T<p;T++){let D=f[T],U=d[T],P=_[T],L=y*w*4*T;for(let N=0;N<D.count;N++){let V=N*S;g===!0&&(s.fromBufferAttribute(D,N),M[L+V+0]=s.x,M[L+V+1]=s.y,M[L+V+2]=s.z,M[L+V+3]=0),x===!0&&(s.fromBufferAttribute(U,N),M[L+V+4]=s.x,M[L+V+5]=s.y,M[L+V+6]=s.z,M[L+V+7]=0),v===!0&&(s.fromBufferAttribute(P,N),M[L+V+8]=s.x,M[L+V+9]=s.y,M[L+V+10]=s.z,M[L+V+11]=P.itemSize===4?s.w:1)}}u={count:p,texture:m,size:new Ce(y,w)},n.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let v=0;v<l.length;v++)g+=l[v];let x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function cg(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,p=l.geometry,u=e.get(l,p);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let g=l.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var hg={[lc]:"LINEAR_TONE_MAPPING",[cc]:"REINHARD_TONE_MAPPING",[hc]:"CINEON_TONE_MAPPING",[uc]:"ACES_FILMIC_TONE_MAPPING",[fc]:"AGX_TONE_MAPPING",[pc]:"NEUTRAL_TONE_MAPPING",[dc]:"CUSTOM_TONE_MAPPING"};function ug(i,e,t,n,s,r){let o=new sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ht;h.setAttribute("position",new Ge([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ge([0,2,0,0,2,0],2));let p=new ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new je(h,p),g=new Nr(-1,1,1,-1,0,1),x=null,v=null,f=!1,d,_=null,E=[],y=!1,w=performance.now();this.setSize=function(M,m){o.setSize(M,m),a!==null&&a.setSize(M,m),c!==null&&c.setSize(M,m);for(let S=0;S<E.length;S++){let R=E[S];R.setSize&&R.setSize(M,m)}},this.setEffects=function(M){E=M,y=E.length>0&&E[0].isRenderPass===!0;let m=o.width,S=o.height;E.length>0&&a===null&&(a=new sn(m,S,{type:vn,depthBuffer:!1,stencilBuffer:!1}),c=new sn(m,S,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&E.some(T=>T.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&l===null&&(l=new Jn(m,S),r===!0&&(l.format=hi,l.type=as)),o.dispose(),o.depthTexture=R?l:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let T=0;T<E.length;T++){let D=E[T];D.setSize&&D.setSize(m,S),R&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(M,m){if(f||M.toneMapping===Bn&&E.length===0)return!1;if(_=m,m!==null){let S=m.width,R=m.height;(o.width!==S||o.height!==R)&&this.setSize(S,R)}return y===!1&&M.setRenderTarget(o),d=M.toneMapping,M.toneMapping=Bn,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=d,f=!0;let m=performance.now(),S=(m-w)/1e3;w=m;let R=o,T=a;for(let D=0;D<E.length;D++){let U=E[D];U.enabled!==!1&&(U.render(M,T,R,S),U.needsSwap!==!1&&(R=T,T=T===a?c:a))}if(x!==M.outputColorSpace||v!==M.toneMapping){x=M.outputColorSpace,v=M.toneMapping,p.defines={},Mt.getTransfer(x)===At&&(p.defines.SRGB_TRANSFER="");let D=hg[v];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(_),M.render(u,g),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var dd=new gn,fd=new Jn(1,1),pd=new Mr(1),md=new pr,gd=new ko,xd=new yr,Xu=[],qu=[],Yu=new Float32Array(16),Zu=new Float32Array(9),Ju=new Float32Array(4);function Ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xu[s];if(r===void 0&&(r=new Float32Array(s),Xu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ol(i,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;Ju.set(n),i.uniformMatrix2fv(this.addr,!1,Ju),jt(t,n)}}function xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;Zu.set(n),i.uniformMatrix3fv(this.addr,!1,Zu),jt(t,n)}}function _g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;Yu.set(n),i.uniformMatrix4fv(this.addr,!1,Yu),jt(t,n)}}function vg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function Eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function al(i){return i.version===0&&(i.compareFunction=Tc,i.needsUpdate=!0),i}function Ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=al(fd):r=dd,t.setTexture2D(e||r,s)}function Rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gd,s)}function Cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=al(pd):r=xd,t.setTextureCube(e||r,s)}function Pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||md,s)}function Ig(i){switch(i){case 5126:return dg;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return xg;case 35676:return _g;case 5124:case 35670:return vg;case 35667:case 35671:return yg;case 35668:case 35672:return Mg;case 35669:case 35673:return Sg;case 5125:return Eg;case 36294:return bg;case 36295:return Tg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Pg}}function Lg(i,e){i.uniform1fv(this.addr,e)}function Dg(i,e){let t=Ys(e,this.size,2);i.uniform2fv(this.addr,t)}function Ng(i,e){let t=Ys(e,this.size,3);i.uniform3fv(this.addr,t)}function Ug(i,e){let t=Ys(e,this.size,4);i.uniform4fv(this.addr,t)}function Fg(i,e){let t=Ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Og(i,e){let t=Ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Bg(i,e){let t=Ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zg(i,e){i.uniform1iv(this.addr,e)}function Hg(i,e){i.uniform2iv(this.addr,e)}function Gg(i,e){i.uniform3iv(this.addr,e)}function kg(i,e){i.uniform4iv(this.addr,e)}function Vg(i,e){i.uniform1uiv(this.addr,e)}function Wg(i,e){i.uniform2uiv(this.addr,e)}function Xg(i,e){i.uniform3uiv(this.addr,e)}function qg(i,e){i.uniform4uiv(this.addr,e)}function Yg(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=al(fd):o=dd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Zg(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||gd,r[o])}function Jg(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=al(pd):o=xd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function $g(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||md,r[o])}function Kg(i){switch(i){case 5126:return Lg;case 35664:return Dg;case 35665:return Ng;case 35666:return Ug;case 35674:return Fg;case 35675:return Og;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return kg;case 5125:return Vg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return $g}}var kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ig(t.type)}},Vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kg(t.type)}},Wc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},zc=/(\w+)(\])?(\[|\.)?/g;function $u(i,e){i.seq.push(e),i.map[e.id]=e}function Qg(i,e,t){let n=i.name,s=n.length;for(zc.lastIndex=0;;){let r=zc.exec(n),o=zc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){$u(t,l===void 0?new kc(a,i,e):new Vc(a,i,e));break}else{let p=t.map[a];p===void 0&&(p=new Wc(a),$u(t,p)),t=p}}}var Xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Qg(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ku(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var jg=37297,ex=0;function tx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Qu=new rt;function nx(i){Mt._getMatrix(Qu,Mt.workingColorSpace,i);let e=`mat3( ${Qu.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case ur:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ju(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+tx(i.getShaderSource(e),a)}else return r}function ix(i,e){let t=nx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sx={[lc]:"Linear",[cc]:"Reinhard",[hc]:"Cineon",[uc]:"ACESFilmic",[fc]:"AgX",[pc]:"Neutral",[dc]:"Custom"};function rx(i,e){let t=sx[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nl=new B;function ox(){Mt.getLuminanceCoefficients(nl);let i=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ax(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function lx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Wr(i){return i!==""}function ed(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function td(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(i){return i.replace(hx,ux)}function ux(i,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xc(t)}var dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(i){return i.replace(dx,fx)}function fx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function id(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var px={[ss]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function mx(i){return px[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gx={[Bi]:"ENVMAP_MODE_REFRACTION"};function xx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _x={[ac]:"ENVMAP_BLENDING_MULTIPLY",[xu]:"ENVMAP_BLENDING_MIX",[_u]:"ENVMAP_BLENDING_ADD"};function vx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_x[i.combine]||"ENVMAP_BLENDING_NONE"}function yx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=mx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xx(t),p=vx(t),u=ax(t),g=lx(r),x=s.createProgram(),v,f,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wr).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wr).join(`
`),f.length>0&&(f+=`
`)):(v=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),f=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?xt.tonemapping_pars_fragment:"",t.toneMapping!==Bn?rx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,ix("linearToOutputTexel",t.outputColorSpace),ox(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wr).join(`
`)),o=Xc(o),o=ed(o,t),o=td(o,t),a=Xc(a),a=ed(a,t),a=td(a,t),o=nd(o),a=nd(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",t.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=d+v+o,E=d+f+a,y=Ku(s,s.VERTEX_SHADER,_),w=Ku(s,s.FRAGMENT_SHADER,E);s.attachShader(x,y),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(T){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(w)||"",L=D.trim(),N=U.trim(),V=P.trim(),O=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,y,w);else{let G=ju(s,y,"vertex"),Q=ju(s,w,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+G+`
`+Q)}else L!==""?nt("WebGLProgram: Program Info Log:",L):(N===""||V==="")&&(W=!1);W&&(T.diagnostics={runnable:O,programLog:L,vertexShader:{log:N,prefix:v},fragmentShader:{log:V,prefix:f}})}s.deleteShader(y),s.deleteShader(w),m=new Xs(s,x),S=cx(s,x)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,jg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ex++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=w,this}var Mx=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yc(e),t.set(e,n)),n}},Yc=class{constructor(e){this.id=Mx++,this.code=e,this.usedTimes=0}};function Sx(i){return i===zi||i===Gr||i===kr}function Ex(i,e,t,n,s,r){let o=new mr,a=new qc,c=new Set,l=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return c.add(m),m===0?"uv":`uv${m}`}function x(m,S,R,T,D,U){let P=T.fog,L=D.geometry,N=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,O=e.get(m.envMap||N,V),W=u[m.type],G=n.precision;m.precision!==null&&(G=n.getMaxPrecision(m.precision),G!==m.precision&&nt("WebGLProgram.getParameters:",m.precision,"not supported, using",G,"instead."));let Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,se=Q!==void 0?Q.length:0,Y=0;L.morphAttributes.position!==void 0&&(Y=1),L.morphAttributes.normal!==void 0&&(Y=2),L.morphAttributes.color!==void 0&&(Y=3);let k,F,X,ie;if(W){let He=di[W];k=He.vertexShader,F=He.fragmentShader}else{k=m.vertexShader,F=m.fragmentShader;let He=a.getVertexShaderStage(m),gt=a.getFragmentShaderStage(m);a.update(m,He,gt),X=He.id,ie=gt.id}let ae=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),fe=D.isInstancedMesh===!0,De=D.isBatchedMesh===!0,Ie=!!m.map,Be=!!m.matcap,$e=!!O,oe=$e&&O.isPMREMTexture===!0,Me=!!m.aoMap,Te=!!m.lightMap,Z=!!m.bumpMap&&m.wireframe===!1,z=!!m.normalMap,J=!!m.displacementMap,$=!!m.emissiveMap,me=!!m.metalnessMap,Ee=!!m.roughnessMap,te=m.anisotropy>0,C=m.clearcoat>0,ve=m.diffuseRoughness>0,xe=m.dispersion>0,Ve=m.retroreflectivity>0,_e=m.iridescence>0,tt=m.sheen>0,we=m.transmission>0,be=te&&!!m.anisotropyMap,I=C&&!!m.clearcoatMap,b=C&&!!m.clearcoatNormalMap,K=C&&!!m.clearcoatRoughnessMap,ye=ve&&!!m.diffuseRoughnessMap,ge=_e&&!!m.iridescenceMap,ce=_e&&!!m.iridescenceThicknessMap,he=tt&&!!m.sheenColorMap,ue=tt&&!!m.sheenRoughnessMap,le=!!m.specularMap,Pe=!!m.specularColorMap,qe=!!m.specularIntensityMap,H=we&&!!m.transmissionMap,pe=we&&!!m.thicknessMap,Ae=!!m.gradientMap,Le=!!m.alphaMap,Oe=m.alphaTest>0,ze=!!m.alphaHash,st=!!m.extensions,Re=Bn;m.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Re=i.toneMapping);let mt=oe?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Qe={shaderID:W,shaderType:m.type,shaderName:m.name,vertexShader:k,fragmentShader:F,defines:m.defines,customVertexShaderID:X,customFragmentShaderID:ie,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:G,batching:De,batchingColor:De&&D._colorsTexture!==null,instancing:fe,instancingColor:fe&&D.instanceColor!==null,instancingMorph:fe&&D.morphTexture!==null,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ie,matcap:Be,envMap:$e,envMapMode:$e&&O.mapping,envMapPMREM:oe,envMapMaxLod:oe?mt.length-1:null,envMapSize:oe?mt[0].width:null,aoMap:Me,lightMap:Te,bumpMap:Z,normalMap:z,displacementMap:J,emissiveMap:$,normalMapObjectSpace:z&&m.normalMapType===Mu,normalMapTangentSpace:z&&m.normalMapType===ja,packedNormalMap:z&&m.normalMapType===ja&&Sx(m.normalMap.format),metalnessMap:me,roughnessMap:Ee,anisotropy:te,anisotropyMap:be,clearcoat:C,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:K,diffuseRoughness:ve,diffuseRoughnessMap:ye,dispersion:xe,retroreflection:Ve,iridescence:_e,iridescenceMap:ge,iridescenceThicknessMap:ce,sheen:tt,sheenColorMap:he,sheenRoughnessMap:ue,specularMap:le,specularColorMap:Pe,specularIntensityMap:qe,transmission:we,transmissionMap:H,thicknessMap:pe,gradientMap:Ae,opaque:m.transparent===!1&&m.blending===ks&&m.alphaToCoverage===!1,alphaMap:Le,alphaTest:Oe,alphaHash:ze,combine:m.combine,mapUv:Ie&&g(m.map.channel),aoMapUv:Me&&g(m.aoMap.channel),lightMapUv:Te&&g(m.lightMap.channel),bumpMapUv:Z&&g(m.bumpMap.channel),normalMapUv:z&&g(m.normalMap.channel),displacementMapUv:J&&g(m.displacementMap.channel),emissiveMapUv:$&&g(m.emissiveMap.channel),metalnessMapUv:me&&g(m.metalnessMap.channel),roughnessMapUv:Ee&&g(m.roughnessMap.channel),anisotropyMapUv:be&&g(m.anisotropyMap.channel),clearcoatMapUv:I&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:b&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:he&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:ue&&g(m.sheenRoughnessMap.channel),specularMapUv:le&&g(m.specularMap.channel),specularColorMapUv:Pe&&g(m.specularColorMap.channel),specularIntensityMapUv:qe&&g(m.specularIntensityMap.channel),transmissionMapUv:H&&g(m.transmissionMap.channel),thicknessMapUv:pe&&g(m.thicknessMap.channel),alphaMapUv:Le&&g(m.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(z||te),vertexNormals:!!L.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Ie||Le),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||L.attributes.normal===void 0&&z===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:j,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Y,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(He=>He.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:Ie&&m.map.isVideoTexture===!0&&Mt.getTransfer(m.map.colorSpace)===At,decodeVideoTextureEmissive:$&&m.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(m.emissiveMap.colorSpace)===At,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Kt,flipSided:m.side===Ut,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:st&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&m.extensions.multiDraw===!0||De)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function v(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let R in m.defines)S.push(R),S.push(m.defines[R]);return m.isRawShaderMaterial===!1&&(f(S,m),d(S,m)),S.push(m.customProgramCacheKey),S.join()}function f(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function d(m,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function _(m){let S=u[m.type],R;if(S){let T=di[S];R=Bu.clone(T.uniforms)}else R=m.uniforms;return R}function E(m,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new yx(i,S,m,s),l.push(R),h.set(S,R)),R}function y(m){if(--m.usedTimes===0){let S=l.indexOf(m);l[S]=l[l.length-1],l.pop(),h.delete(m.cacheKey),m.destroy()}}function w(m){a.remove(m)}function M(){a.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:_,acquireProgram:E,releaseProgram:y,releaseShaderCache:w,programs:l,dispose:M}}function bx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Tx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function sd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function a(u,g,x,v,f,d){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:g,material:x,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:f,group:d},i[e]=_):(_.id=u.id,_.object=u,_.geometry=g,_.material=x,_.materialVariant=o(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=f,_.group=d),e++,_}function c(u,g,x,v,f,d,_){_.reversedDepth===!0&&(f=-f);let E=a(u,g,x,v,f,d);x.transmission>0?n.push(E):x.transparent===!0?s.push(E):t.push(E)}function l(u,g,x,v,f,d){let _=a(u,g,x,v,f,d);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,g){t.length>1&&t.sort(u||Tx),n.length>1&&n.sort(g||sd),s.length>1&&s.sort(g||sd)}function p(){for(let u=e,g=i.length;u<g;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:p,sort:h}}function wx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new rd,i.set(n,[o])):s>=r.length?(o=new rd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ax(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Ye};break;case"SpotLight":t={position:new B,direction:new B,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function Rx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Cx=0;function Px(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ix(i){let e=new Ax,t=Rx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new pt,o=new pt;function a(l){let h=0,p=0,u=0,g=0,x=0,v=0,f=0,d=0,_=0,E=0,y=0,w=0,M=0,m=0,S=0,R=0;l.sort(Px);for(let D=0,U=l.length;D<U;D++){let P=l[D],L=P.color,N=P.intensity,V=P.distance,O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===zi?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=L.r*N,p+=L.g*N,u+=L.b*N;else if(P.isSunLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,Q=t.get(P);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[x]=Q,n.sunShadowMap[x]=O;let se=G.getViewportCount();for(let Y=0;Y<se;Y++)n.sunShadowMatrix[v+Y]=G.getMatrix(Y),n.sunShadowCascade[v+Y]=G._cascadeData[Y];v+=se,x++}n.sun[g]=W,g++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,Q=t.get(P);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize=G.mapSize,n.directionalShadow[f]=Q,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=P.shadow.matrix,w++}n.directional[f]=W,f++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(L).multiplyScalar(N),W.distance=V,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[_]=W;let G=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,G.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[_]=G.matrix,P.castShadow){let Q=t.get(P);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize=G.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=O,m++}_++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(L).multiplyScalar(N),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[E]=W,E++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let G=P.shadow,Q=t.get(P);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize=G.mapSize,Q.shadowCameraNear=G.camera.near,Q.shadowCameraFar=G.camera.far,n.pointShadow[d]=Q,n.pointShadowMap[d]=O,n.pointShadowMatrix[d]=P.shadow.matrix,M++}n.point[d]=W,d++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(N),W.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[y]=W,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let T=n.hash;(T.sunLength!==g||T.directionalLength!==f||T.pointLength!==d||T.spotLength!==_||T.rectAreaLength!==E||T.hemiLength!==y||T.numSunShadows!==x||T.numDirectionalShadows!==w||T.numPointShadows!==M||T.numSpotShadows!==m||T.numSpotMaps!==S)&&(n.sun.length=g,n.directional.length=f,n.spot.length=_,n.rectArea.length=E,n.point.length=d,n.hemi.length=y,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,T.sunLength=g,T.directionalLength=f,T.pointLength=d,T.spotLength=_,T.rectAreaLength=E,T.hemiLength=y,T.numSunShadows=x,T.numDirectionalShadows=w,T.numPointShadows=M,T.numSpotShadows=m,T.numSpotMaps=S,n.version=Cx++)}function c(l,h){let p=0,u=0,g=0,x=0,v=0,f=0,d=h.matrixWorldInverse;for(let _=0,E=l.length;_<E;_++){let y=l[_];if(y.isSunLight){let w=n.sun[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(d),p++}else if(y.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),u++}else if(y.isSpotLight){let w=n.spot[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),x++}else if(y.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(d),o.identity(),r.copy(y.matrixWorld),r.premultiply(d),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let w=n.point[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(d),g++}else if(y.isHemisphereLight){let w=n.hemi[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(d),f++}}}return{setup:a,setupView:c,state:n}}function od(i){let e=new Ix(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):t.push(p)}function a(p){n.push(p)}function c(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function l(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Lx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new od(i),e.set(s,[a])):r>=o.length?(a=new od(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ux=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Fx=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ad=new pt,Vr=new B,Hc=new B;function Ox(i,e,t){let n=new Ii,s=new Ce,r=new Ce,o=new wt,a=new ta,c=new na,l={},h=t.maxTextureSize,p={[Oi]:Ut,[Ut]:Oi,[Kt]:Kt},u=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Dx,fragmentShader:Nx}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let x=new ht;x.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new je(x,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ss;let d=this.type;this.render=function(M,m,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===Qh&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ss);let R=i.getRenderTarget(),T=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(rs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=d!==this.type;P&&m.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(N=>N.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,N=M.length;L<N;L++){let V=M[L],O=V.shadow;if(O===void 0){nt("WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let W=O.getFrameExtents();s.multiply(W),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,O.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||P===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Gs){if(V.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new sn(s.x,s.y,{format:zi,type:vn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),O.map.texture.name=V.name+".shadowMap",O.map.depthTexture=new Jn(s.x,s.y,_n),O.map.depthTexture.name=V.name+".shadowMapDepth",O.map.depthTexture.format=ri,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=kt,O.map.depthTexture.magFilter=kt}else V.isPointLight?(O.map=new Xr(s.x),O.map.depthTexture=new Mr(s.x,Pn)):(O.map=new sn(s.x,s.y),O.map.depthTexture=new Jn(s.x,s.y,Pn)),O.map.depthTexture.name=V.name+".shadowMap",O.map.depthTexture.format=ri,this.type===ss?(O.map.depthTexture.compareFunction=G?bc:Ec,O.map.depthTexture.minFilter=nn,O.map.depthTexture.magFilter=nn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=kt,O.map.depthTexture.magFilter=kt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();V.isPointLight!==!0&&O.updateMatrices(V,S);let se=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let Y=0;Y<Q;Y++){let k=O.getCamera(Y);if(V.isPointLight){let F=O.camera,X=O.matrix,ie=V.distance||F.far;ie!==F.far&&(F.far=ie,F.updateProjectionMatrix()),Vr.setFromMatrixPosition(V.matrixWorld),F.position.copy(Vr),Hc.copy(F.position),Hc.add(Ux[Y]),F.up.copy(Fx[Y]),F.lookAt(Hc),F.updateMatrixWorld(),X.makeTranslation(-Vr.x,-Vr.y,-Vr.z),ad.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),O._frustum.setFromProjectionMatrix(ad,F.coordinateSystem,F.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(O.map),i.clear());let F=O.getViewport(Y);o.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),U.viewport(o)}n=O.getFrustum(Y),y(m,S,k,V,se,this.type)}O.isPointLightShadow!==!0&&this.type===Gs&&_(O,S),O.needsUpdate=!1}d=this.type,f.needsUpdate=!1,i.setRenderTarget(R,T,D)};function _(M,m){let S=e.update(v);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,g.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),M.mapPass===null?M.mapPass=new sn(s.x,s.y,{format:zi,type:vn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(m,null,S,u,v,null),g.uniforms.shadow_pass.value=M.mapPass.texture,g.uniforms.resolution.value.set(M.map.width,M.map.height),g.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(m,null,S,g,v,null)}function E(M,m,S,R){let T=null,D=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)T=D;else if(T=S.isPointLight===!0?c:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=T.uuid,P=m.uuid,L=l[U];L===void 0&&(L={},l[U]=L);let N=L[P];N===void 0&&(N=T.clone(),L[P]=N,m.addEventListener("dispose",w)),T=N}if(T.visible=m.visible,T.wireframe=m.wireframe,R===Gs?T.side=m.shadowSide!==null?m.shadowSide:m.side:T.side=m.shadowSide!==null?m.shadowSide:p[m.side],T.alphaMap=m.alphaMap,T.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,T.map=m.map,T.clipShadows=m.clipShadows,T.clippingPlanes=m.clippingPlanes,T.clipIntersection=m.clipIntersection,T.displacementMap=m.displacementMap,T.displacementScale=m.displacementScale,T.displacementBias=m.displacementBias,T.wireframeLinewidth=m.wireframeLinewidth,T.linewidth=m.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let U=i.properties.get(T);U.light=S}return T}function y(M,m,S,R,T,D){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Gs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let L=e.update(M),N=M.material;if(Array.isArray(N)){let V=L.groups;for(let O=0,W=V.length;O<W;O++){let G=V[O],Q=N[G.materialIndex];if(Q&&Q.visible){let se=E(M,Q,R,D);M.onBeforeShadow(i,M,m,S,L,se,G),i.renderBufferDirect(S,null,L,se,M,G),M.onAfterShadow(i,M,m,S,L,se,G)}}}else if(N.visible){let V=E(M,N,R,D);M.onBeforeShadow(i,M,m,S,L,V,null),i.renderBufferDirect(S,null,L,V,M,null),M.onAfterShadow(i,M,m,S,L,V,null)}}let P=M.children;for(let L=0,N=P.length;L<N;L++)y(P[L],m,S,R,T,D)}function w(M){M.target.removeEventListener("dispose",w);for(let S in l){let R=l[S],T=M.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function Bx(i,e){function t(){let H=!1,pe=new wt,Ae=null,Le=new wt(0,0,0,0);return{setMask:function(Oe){Ae!==Oe&&!H&&(i.colorMask(Oe,Oe,Oe,Oe),Ae=Oe)},setLocked:function(Oe){H=Oe},setClear:function(Oe,ze,st,Re,mt){mt===!0&&(Oe*=Re,ze*=Re,st*=Re),pe.set(Oe,ze,st,Re),Le.equals(pe)===!1&&(i.clearColor(Oe,ze,st,Re),Le.copy(pe))},reset:function(){H=!1,Ae=null,Le.set(-1,0,0,0)}}}function n(){let H=!1,pe=!1,Ae=null,Le=null,Oe=null;return{setReversed:function(ze){if(pe!==ze){let st=e.get("EXT_clip_control");ze?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),pe=ze;let Re=Oe;Oe=null,this.setClear(Re)}},getReversed:function(){return pe},setTest:function(ze){ze?j(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(ze){Ae!==ze&&!H&&(i.depthMask(ze),Ae=ze)},setFunc:function(ze){if(pe&&(ze=Lu[ze]),Le!==ze){switch(ze){case Io:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=ze}},setLocked:function(ze){H=ze},setClear:function(ze){Oe!==ze&&(Oe=ze,pe&&(ze=1-ze),i.clearDepth(ze))},reset:function(){H=!1,Ae=null,Le=null,Oe=null,pe=!1}}}function s(){let H=!1,pe=null,Ae=null,Le=null,Oe=null,ze=null,st=null,Re=null,mt=null;return{setTest:function(Qe){H||(Qe?j(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Qe){pe!==Qe&&!H&&(i.stencilMask(Qe),pe=Qe)},setFunc:function(Qe,He,gt){(Ae!==Qe||Le!==He||Oe!==gt)&&(i.stencilFunc(Qe,He,gt),Ae=Qe,Le=He,Oe=gt)},setOp:function(Qe,He,gt){(ze!==Qe||st!==He||Re!==gt)&&(i.stencilOp(Qe,He,gt),ze=Qe,st=He,Re=gt)},setLocked:function(Qe){H=Qe},setClear:function(Qe){mt!==Qe&&(i.clearStencil(Qe),mt=Qe)},reset:function(){H=!1,pe=null,Ae=null,Le=null,Oe=null,ze=null,st=null,Re=null,mt=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},p={},u={},g=new WeakMap,x=[],v=null,f=!1,d=null,_=null,E=null,y=null,w=null,M=null,m=null,S=new Ye(0,0,0),R=0,T=!1,D=null,U=null,P=null,L=null,N=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,W=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=W>=2);let Q=null,se={},Y=i.getParameter(i.SCISSOR_BOX),k=i.getParameter(i.VIEWPORT),F=new wt().fromArray(Y),X=new wt().fromArray(k);function ie(H,pe,Ae,Le){let Oe=new Uint8Array(4),ze=i.createTexture();i.bindTexture(H,ze),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let st=0;st<Ae;st++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,Oe):i.texImage2D(pe+st,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Oe);return ze}let ae={};ae[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(ws),z(!1),J(nc),j(i.CULL_FACE),Te(rs);function j(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function fe(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function De(H,pe){return H===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===pe&&u[i.READ_FRAMEBUFFER]===pe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pe),u[i.DRAW_FRAMEBUFFER]=pe,u[i.READ_FRAMEBUFFER]=pe,!0):u[H]===pe?!1:(i.bindFramebuffer(H,pe),u[H]=pe,!0)}function Ie(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),u[H]||null}function Be(H,pe){let Ae=x,Le=!1;if(H){Ae=g.get(pe),Ae===void 0&&(Ae=[],g.set(pe,Ae));let Oe=H.textures;if(Ae.length!==Oe.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let ze=0,st=Oe.length;ze<st;ze++)Ae[ze]=i.COLOR_ATTACHMENT0+ze;Ae.length=Oe.length,Le=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,Le=!0);Le&&i.drawBuffers(Ae)}function $e(H){return v!==H?(i.useProgram(H),v=H,!0):!1}let oe={[os]:i.FUNC_ADD,[eu]:i.FUNC_SUBTRACT,[tu]:i.FUNC_REVERSE_SUBTRACT};oe[nu]=i.MIN,oe[iu]=i.MAX;let Me={[su]:i.ZERO,[ru]:i.ONE,[ou]:i.SRC_COLOR,[rc]:i.SRC_ALPHA,[du]:i.SRC_ALPHA_SATURATE,[hu]:i.DST_COLOR,[lu]:i.DST_ALPHA,[au]:i.ONE_MINUS_SRC_COLOR,[oc]:i.ONE_MINUS_SRC_ALPHA,[uu]:i.ONE_MINUS_DST_COLOR,[cu]:i.ONE_MINUS_DST_ALPHA,[fu]:i.CONSTANT_COLOR,[pu]:i.ONE_MINUS_CONSTANT_COLOR,[mu]:i.CONSTANT_ALPHA,[gu]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(H,pe,Ae,Le,Oe,ze,st,Re,mt,Qe){if(H===rs){f===!0&&(fe(i.BLEND),f=!1);return}if(f===!1&&(j(i.BLEND),f=!0),H!==jh){if(H!==d||Qe!==T){if((_!==os||w!==os)&&(i.blendEquation(i.FUNC_ADD),_=os,w=os),Qe)switch(H){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFunc(i.ONE,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:it("WebGLState: Invalid blending: ",H);break}else switch(H){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ic:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",H);break}E=null,y=null,M=null,m=null,S.set(0,0,0),R=0,d=H,T=Qe}return}Oe=Oe||pe,ze=ze||Ae,st=st||Le,(pe!==_||Oe!==w)&&(i.blendEquationSeparate(oe[pe],oe[Oe]),_=pe,w=Oe),(Ae!==E||Le!==y||ze!==M||st!==m)&&(i.blendFuncSeparate(Me[Ae],Me[Le],Me[ze],Me[st]),E=Ae,y=Le,M=ze,m=st),(Re.equals(S)===!1||mt!==R)&&(i.blendColor(Re.r,Re.g,Re.b,mt),S.copy(Re),R=mt),d=H,T=!1}function Z(H,pe){H.side===Kt?fe(i.CULL_FACE):j(i.CULL_FACE);let Ae=H.side===Ut;pe&&(Ae=!Ae),z(Ae),H.blending===ks&&H.transparent===!1?Te(rs):Te(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Le=H.stencilWrite;a.setTest(Le),Le&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),me(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function z(H){D!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),D=H)}function J(H){H!==$h?(j(i.CULL_FACE),H!==U&&(H===nc?i.cullFace(i.BACK):H===Kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),U=H}function $(H){H!==P&&(O&&i.lineWidth(H),P=H)}function me(H,pe,Ae){H?(j(i.POLYGON_OFFSET_FILL),(L!==pe||N!==Ae)&&(L=pe,N=Ae,o.getReversed()&&(pe=-pe,Ae=-Ae),i.polygonOffset(pe,Ae))):fe(i.POLYGON_OFFSET_FILL)}function Ee(H){H?j(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function te(H){H===void 0&&(H=i.TEXTURE0+V-1),Q!==H&&(i.activeTexture(H),Q=H)}function C(H,pe,Ae){Ae===void 0&&(Q===null?Ae=i.TEXTURE0+V-1:Ae=Q);let Le=se[Ae];Le===void 0&&(Le={type:void 0,texture:void 0},se[Ae]=Le),(Le.type!==H||Le.texture!==pe)&&(Q!==Ae&&(i.activeTexture(Ae),Q=Ae),i.bindTexture(H,pe||ae[H]),Le.type=H,Le.texture=pe)}function ve(){let H=se[Q];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function xe(){try{i.compressedTexImage2D(...arguments)}catch(H){it("WebGLState:",H)}}function Ve(){try{i.compressedTexImage3D(...arguments)}catch(H){it("WebGLState:",H)}}function _e(){try{i.texSubImage2D(...arguments)}catch(H){it("WebGLState:",H)}}function tt(){try{i.texSubImage3D(...arguments)}catch(H){it("WebGLState:",H)}}function we(){try{i.compressedTexSubImage2D(...arguments)}catch(H){it("WebGLState:",H)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(H){it("WebGLState:",H)}}function I(){try{i.texStorage2D(...arguments)}catch(H){it("WebGLState:",H)}}function b(){try{i.texStorage3D(...arguments)}catch(H){it("WebGLState:",H)}}function K(){try{i.texImage2D(...arguments)}catch(H){it("WebGLState:",H)}}function ye(){try{i.texImage3D(...arguments)}catch(H){it("WebGLState:",H)}}function ge(H){return p[H]!==void 0?p[H]:i.getParameter(H)}function ce(H,pe){p[H]!==pe&&(i.pixelStorei(H,pe),p[H]=pe)}function he(H){F.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),F.copy(H))}function ue(H){X.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),X.copy(H))}function le(H,pe){let Ae=l.get(pe);Ae===void 0&&(Ae=new WeakMap,l.set(pe,Ae));let Le=Ae.get(H);Le===void 0&&(Le=i.getUniformBlockIndex(pe,H.name),i.uniformBlockBinding(pe,Le,Le),Ae.set(H,Le))}function Pe(H,pe,Ae){let Oe=l.get(pe).get(H);c[Oe]!==Ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,Oe,Ae),c[Oe]=Ae)}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},Q=null,se={},u={},c={},g=new WeakMap,x=[],v=null,f=!1,d=null,_=null,E=null,y=null,w=null,M=null,m=null,S=new Ye(0,0,0),R=0,T=!1,D=null,U=null,P=null,L=null,N=null,F.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:fe,bindFramebuffer:De,getBoundFramebuffer:Ie,drawBuffers:Be,useProgram:$e,setBlending:Te,setMaterial:Z,setFlipSided:z,setCullFace:J,setLineWidth:$,setPolygonOffset:me,setScissorTest:Ee,activeTexture:te,bindTexture:C,unbindTexture:ve,compressedTexImage2D:xe,compressedTexImage3D:Ve,texImage2D:K,texImage3D:ye,pixelStorei:ce,getParameter:ge,updateUBOMapping:le,uniformBlockBinding:Pe,texStorage2D:I,texStorage3D:b,texSubImage2D:_e,texSubImage3D:tt,compressedTexSubImage2D:we,compressedTexSubImage3D:be,scissor:he,viewport:ue,reset:qe}}function zx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,h=new WeakMap,p=new Set,u,g=new WeakMap,x=new Set,v=new FinalizationRegistry(I=>x.delete(I)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(I,b){return f?new OffscreenCanvas(I,b):dr("canvas")}function _(I,b,K){let ye=1,ge=be(I);if((ge.width>K||ge.height>K)&&(ye=K/Math.max(ge.width,ge.height)),ye<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ce=Math.floor(ye*ge.width),he=Math.floor(ye*ge.height);u===void 0&&(u=d(ce,he));let ue=b?d(ce,he):u;return ue.width=ce,ue.height=he,ue.getContext("2d").drawImage(I,0,0,ce,he),nt("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+ce+"x"+he+")."),ue}else return"data"in I&&nt("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),I;return I}function E(I){return I.type===_n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,b,K,ye,ge,ce=!1){if(I!==null){if(i[I]!==void 0)return i[I];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let he;ye&&(he=e.get("EXT_texture_norm16"),he||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=b;if(b===i.RED&&(K===i.FLOAT&&(ue=i.R32F),K===i.HALF_FLOAT&&(ue=i.R16F),K===i.UNSIGNED_BYTE&&(ue=i.R8),K===i.UNSIGNED_SHORT&&he&&(ue=he.R16_EXT),K===i.SHORT&&he&&(ue=he.R16_SNORM_EXT)),b===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.R8UI),K===i.UNSIGNED_SHORT&&(ue=i.R16UI),K===i.UNSIGNED_INT&&(ue=i.R32UI),K===i.BYTE&&(ue=i.R8I),K===i.SHORT&&(ue=i.R16I),K===i.INT&&(ue=i.R32I)),b===i.RG&&(K===i.FLOAT&&(ue=i.RG32F),K===i.HALF_FLOAT&&(ue=i.RG16F),K===i.UNSIGNED_BYTE&&(ue=i.RG8),K===i.UNSIGNED_SHORT&&he&&(ue=he.RG16_EXT),K===i.SHORT&&he&&(ue=he.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.RG8UI),K===i.UNSIGNED_SHORT&&(ue=i.RG16UI),K===i.UNSIGNED_INT&&(ue=i.RG32UI),K===i.BYTE&&(ue=i.RG8I),K===i.SHORT&&(ue=i.RG16I),K===i.INT&&(ue=i.RG32I)),b===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),K===i.UNSIGNED_INT&&(ue=i.RGB32UI),K===i.BYTE&&(ue=i.RGB8I),K===i.SHORT&&(ue=i.RGB16I),K===i.INT&&(ue=i.RGB32I)),b===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),K===i.UNSIGNED_INT&&(ue=i.RGBA32UI),K===i.BYTE&&(ue=i.RGBA8I),K===i.SHORT&&(ue=i.RGBA16I),K===i.INT&&(ue=i.RGBA32I)),b===i.RGB&&(K===i.UNSIGNED_SHORT&&he&&(ue=he.RGB16_EXT),K===i.SHORT&&he&&(ue=he.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),b===i.RGBA){let le=ce?ur:Mt.getTransfer(ge);K===i.FLOAT&&(ue=i.RGBA32F),K===i.HALF_FLOAT&&(ue=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ue=le===At?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&he&&(ue=he.RGBA16_EXT),K===i.SHORT&&he&&(ue=he.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function m(I,b){let K;return I?b===null||b===Pn||b===as?K=i.DEPTH24_STENCIL8:b===_n?K=i.DEPTH32F_STENCIL8:b===Vs&&(K=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Pn||b===as?K=i.DEPTH_COMPONENT24:b===_n?K=i.DEPTH_COMPONENT32F:b===Vs&&(K=i.DEPTH_COMPONENT16),K}function S(I,b){return E(I)===!0||I.isFramebufferTexture&&I.minFilter!==kt&&I.minFilter!==nn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function R(I){let b=new WeakRef(I);n.get(I).__ref=b,x.add(b),v.register(I,b,b)}function T(I){let b=n.get(I).__ref;b!==void 0&&(x.delete(b),v.unregister(b))}function D(I){P(I.target)}function U(I){L(I.target)}function P(I){I.removeEventListener("dispose",D),T(I),V(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&p.delete(I)}function L(I){I.removeEventListener("dispose",U),T(I),W(I)}function N(){for(let I of x){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?L(b):P(b))}x.clear(),p.clear()}function V(I){let b=n.get(I);if(b.__webglInit===void 0)return;let K=I.source,ye=g.get(K);if(ye){let ge=ye[b.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&O(I),Object.keys(ye).length===0&&g.delete(K)}n.remove(I)}function O(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let K=I.source,ye=g.get(K);delete ye[b.__cacheKey],o.memory.textures--}function W(I){let b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let K=I.depthTexture;if(K&&K.renderTarget===I&&P(K),I.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(b.__webglFramebuffer[ge]))for(let ce=0;ce<b.__webglFramebuffer[ge].length;ce++)i.deleteFramebuffer(b.__webglFramebuffer[ge][ce]);else i.deleteFramebuffer(b.__webglFramebuffer[ge]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ge])}else{if(Array.isArray(b.__webglFramebuffer))for(let ge=0;ge<b.__webglFramebuffer.length;ge++)i.deleteFramebuffer(b.__webglFramebuffer[ge]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ge=0;ge<b.__webglColorRenderbuffer.length;ge++)b.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ge]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ye=I.textures;for(let ge=0,ce=ye.length;ge<ce;ge++){let he=n.get(ye[ge]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),o.memory.textures--),n.remove(ye[ge])}n.remove(I)}let G=0;function Q(){G=0}function se(){return G}function Y(I){G=I}function k(){let I=G;return I>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,I}function F(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function X(I,b){let K=n.get(I);if(I.isVideoTexture&&tt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){let ye=I.image;if(ye===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(K,I,b);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+b)}function ie(I,b){let K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){Te(K,I,b);return}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+b)}function ae(I,b){let K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){Te(K,I,b);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+b)}function j(I,b){let K=n.get(I);if(I.version>0&&K.__version!==I.version){Z(K,I,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+b)}let fe={[As]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Bo]:i.MIRRORED_REPEAT},De={[kt]:i.NEAREST,[ma]:i.NEAREST_MIPMAP_NEAREST,[gc]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[vu]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},Ie={[Eu]:i.NEVER,[Tc]:i.ALWAYS,[bu]:i.LESS,[Ec]:i.LEQUAL,[Tu]:i.EQUAL,[bc]:i.GEQUAL,[wu]:i.GREATER,[Au]:i.NOTEQUAL};function Be(I,b){let K=b.magFilter,ye=b.minFilter;if(b.type===_n&&b.format!==ri&&b.format!==hi&&e.has("OES_texture_float_linear")===!1&&((K!==kt||ye!==kt&&ye!==ma)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=kt,ye=ye!==kt&&ye!==nn&&b.mipmaps.length>0?ma:kt),i.texParameteri(I,i.TEXTURE_WRAP_S,fe[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,fe[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,fe[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,De[K]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,De[ye]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ie[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===kt||b.minFilter!==gc&&b.minFilter!==Ei||b.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ge=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function $e(I,b){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",D),R(b));let ye=b.source,ge=g.get(ye);ge===void 0&&(ge={},g.set(ye,ge));let ce=F(b);if(ce!==I.__cacheKey){ge[ce]===void 0&&(ge[ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ge[ce].usedTimes++;let he=ge[I.__cacheKey];he!==void 0&&(ge[I.__cacheKey].usedTimes--,he.usedTimes===0&&O(b)),I.__cacheKey=ce,I.__webglTexture=ge[ce].texture}return K}function oe(I,b,K){return Math.floor(Math.floor(I/K)/b)}function Me(I,b,K,ye){let ce=I.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,K,ye,b.data);else{ce.sort((qe,H)=>qe.start-H.start);let he=0;for(let qe=1;qe<ce.length;qe++){let H=ce[he],pe=ce[qe],Ae=H.start+H.count,Le=oe(pe.start,b.width,4),Oe=oe(H.start,b.width,4);pe.start<=Ae+1&&Le===Oe&&oe(pe.start+pe.count-1,b.width,4)===Le?H.count=Math.max(H.count,pe.start+pe.count-H.start):(++he,ce[he]=pe)}ce.length=he+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),Pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let qe=0,H=ce.length;qe<H;qe++){let pe=ce[qe],Ae=Math.floor(pe.start/4),Le=Math.ceil(pe.count/4),Oe=Ae%b.width,ze=Math.floor(Ae/b.width),st=Le,Re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,Oe,ze,st,Re,K,ye,b.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function Te(I,b,K){let ye=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ye=i.TEXTURE_3D);let ge=$e(I,b),ce=b.source;t.bindTexture(ye,I.__webglTexture,i.TEXTURE0+K);let he=n.get(ce);if(ce.version!==he.__version||ge===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Re=Mt.getPrimaries(Mt.workingColorSpace),mt=b.colorSpace===bi?null:Mt.getPrimaries(b.colorSpace),Qe=b.colorSpace===bi||Re===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let le=_(b.image,!1,s.maxTextureSize);le=we(b,le);let Pe=r.convert(b.format,b.colorSpace),qe=r.convert(b.type),H=M(b.internalFormat,Pe,qe,b.normalized,b.colorSpace,b.isVideoTexture);Be(ye,b);let pe,Ae=b.mipmaps,Le=b.isVideoTexture!==!0,Oe=he.__version===void 0||ge===!0,ze=ce.dataReady,st=S(b,le);if(b.isDepthTexture)H=m(b.format===hi,b.type),Oe&&(Le?t.texStorage2D(i.TEXTURE_2D,1,H,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,H,le.width,le.height,0,Pe,qe,null));else if(b.isDataTexture)if(Ae.length>0){Le&&Oe&&t.texStorage2D(i.TEXTURE_2D,st,H,Ae[0].width,Ae[0].height);for(let Re=0,mt=Ae.length;Re<mt;Re++)pe=Ae[Re],Le?ze&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,pe.width,pe.height,Pe,qe,pe.data):t.texImage2D(i.TEXTURE_2D,Re,H,pe.width,pe.height,0,Pe,qe,pe.data);b.generateMipmaps=!1}else Le?(Oe&&t.texStorage2D(i.TEXTURE_2D,st,H,le.width,le.height),ze&&Me(b,le,Pe,qe)):t.texImage2D(i.TEXTURE_2D,0,H,le.width,le.height,0,Pe,qe,le.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Le&&Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,H,Ae[0].width,Ae[0].height,le.depth);for(let Re=0,mt=Ae.length;Re<mt;Re++)if(pe=Ae[Re],b.format!==Kn)if(Pe!==null)if(Le){if(ze)if(b.layerUpdates.size>0){let Qe=Dc(pe.width,pe.height,b.format,b.type);for(let He of b.layerUpdates){let gt=pe.data.subarray(He*Qe/pe.data.BYTES_PER_ELEMENT,(He+1)*Qe/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,He,pe.width,pe.height,1,Pe,gt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,pe.width,pe.height,le.depth,Pe,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Re,H,pe.width,pe.height,le.depth,0,pe.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,pe.width,pe.height,le.depth,Pe,qe,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Re,H,pe.width,pe.height,le.depth,0,Pe,qe,pe.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Le&&Oe&&t.texStorage2D(i.TEXTURE_2D,st,H,Ae[0].width,Ae[0].height);for(let Re=0,mt=Ae.length;Re<mt;Re++)pe=Ae[Re],b.format!==Kn?Pe!==null?Le?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,Re,0,0,pe.width,pe.height,Pe,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,Re,H,pe.width,pe.height,0,pe.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?ze&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,pe.width,pe.height,Pe,qe,pe.data):t.texImage2D(i.TEXTURE_2D,Re,H,pe.width,pe.height,0,Pe,qe,pe.data)}else if(b.isDataArrayTexture)if(Le){if(Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,H,le.width,le.height,le.depth),ze)if(b.layerUpdates.size>0){let Re=Dc(le.width,le.height,b.format,b.type);for(let mt of b.layerUpdates){let Qe=le.data.subarray(mt*Re/le.data.BYTES_PER_ELEMENT,(mt+1)*Re/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,le.width,le.height,1,Pe,qe,Qe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Pe,qe,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,H,le.width,le.height,le.depth,0,Pe,qe,le.data);else if(b.isData3DTexture)Le?(Oe&&t.texStorage3D(i.TEXTURE_3D,st,H,le.width,le.height,le.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Pe,qe,le.data)):t.texImage3D(i.TEXTURE_3D,0,H,le.width,le.height,le.depth,0,Pe,qe,le.data);else if(b.isFramebufferTexture){if(Oe)if(Le)t.texStorage2D(i.TEXTURE_2D,st,H,le.width,le.height);else{let Re=le.width,mt=le.height;for(let Qe=0;Qe<st;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,H,Re,mt,0,Pe,qe,null),Re>>=1,mt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Re=i.canvas;if(Re.getAttribute("content")!=="drawable"&&Re.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==Re){Re.appendChild(le),p.add(b),Re.onpaint=gt=>{let Xt=gt.changedElements;for(let Gn of p)Xt.includes(Gn.image)&&(Gn.needsUpdate=!0)},Re.requestPaint();return}let mt;try{mt=Re.getElementImageDefaultSize(le)}catch(gt){if(gt.name!=="InvalidStateError")throw gt;Re.requestPaint();return}let Qe=Math.ceil(mt.width),He=Math.ceil(mt.height);if(Qe===0||He===0)return;(Oe||I.__width!==Qe||I.__height!==He)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qe,He,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Qe,I.__height=He),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,le,{width:Qe,height:He}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(Le&&Oe){let Re=be(Ae[0]);t.texStorage2D(i.TEXTURE_2D,st,H,Re.width,Re.height)}for(let Re=0,mt=Ae.length;Re<mt;Re++)pe=Ae[Re],Le?ze&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,Pe,qe,pe):t.texImage2D(i.TEXTURE_2D,Re,H,Pe,qe,pe);b.generateMipmaps=!1}else if(Le){if(Oe){let Re=be(le);t.texStorage2D(i.TEXTURE_2D,st,H,Re.width,Re.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,qe,le)}else t.texImage2D(i.TEXTURE_2D,0,H,Pe,qe,le);E(b)&&b.mipmapsAutoUpdate===!0&&y(ye),he.__version=ce.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Z(I,b,K){if(b.image.length!==6)return;let ye=$e(I,b),ge=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+K);let ce=n.get(ge);if(ge.version!==ce.__version||ye===!0){t.activeTexture(i.TEXTURE0+K);let he=Mt.getPrimaries(Mt.workingColorSpace),ue=b.colorSpace===bi?null:Mt.getPrimaries(b.colorSpace),le=b.colorSpace===bi||he===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Pe=b.isCompressedTexture||b.image[0].isCompressedTexture,qe=b.image[0]&&b.image[0].isDataTexture,H=[];for(let He=0;He<6;He++)!Pe&&!qe?H[He]=_(b.image[He],!0,s.maxCubemapSize):H[He]=qe?b.image[He].image:b.image[He],H[He]=we(b,H[He]);let pe=H[0],Ae=r.convert(b.format,b.colorSpace),Le=r.convert(b.type),Oe=M(b.internalFormat,Ae,Le,b.normalized,b.colorSpace),ze=b.isVideoTexture!==!0,st=ce.__version===void 0||ye===!0,Re=ge.dataReady,mt=S(b,pe);Be(i.TEXTURE_CUBE_MAP,b);let Qe;if(b.isDepthTexture){if(Oe=m(b.format===hi,b.type),st)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Oe,pe.width,pe.height);else for(let He=0;He<6;He++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Oe,pe.width,pe.height,0,Ae,Le,null)}else if(Pe){ze&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Oe,pe.width,pe.height);for(let He=0;He<6;He++){Qe=H[He].mipmaps;for(let gt=0;gt<Qe.length;gt++){let Xt=Qe[gt];b.format!==Kn?Ae!==null?ze?Re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,gt,0,0,Xt.width,Xt.height,Ae,Xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,gt,Oe,Xt.width,Xt.height,0,Xt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,gt,0,0,Xt.width,Xt.height,Ae,Le,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,gt,Oe,Xt.width,Xt.height,0,Ae,Le,Xt.data)}}}else{if(Qe=b.mipmaps,ze&&st){Qe.length>0&&mt++;let He=be(H[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Oe,He.width,He.height)}for(let He=0;He<6;He++)if(qe){ze?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,H[He].width,H[He].height,Ae,Le,H[He].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Oe,H[He].width,H[He].height,0,Ae,Le,H[He].data);for(let gt=0;gt<Qe.length;gt++){let Gn=Qe[gt].image[He].image;ze?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,gt+1,0,0,Gn.width,Gn.height,Ae,Le,Gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,gt+1,Oe,Gn.width,Gn.height,0,Ae,Le,Gn.data)}}else{ze?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,Ae,Le,H[He]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Oe,Ae,Le,H[He]);for(let gt=0;gt<Qe.length;gt++){let Xt=Qe[gt];ze?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,gt+1,0,0,Ae,Le,Xt.image[He]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+He,gt+1,Oe,Ae,Le,Xt.image[He])}}}E(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ce.__version=ge.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function z(I,b,K,ye,ge,ce){let he=r.convert(K.format,K.colorSpace),ue=r.convert(K.type),le=M(K.internalFormat,he,ue,K.normalized,K.colorSpace),Pe=n.get(b),qe=n.get(K);if(qe.__renderTarget=b,!Pe.__hasExternalTextures){let H=Math.max(1,b.width>>ce),pe=Math.max(1,b.height>>ce);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,ce,le,H,pe,b.depth,0,he,ue,null):t.texImage2D(ge,ce,le,H,pe,0,he,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),_e(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ge,qe.__webglTexture,0,Ve(b)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,ge,qe.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(I,b,K){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let ye=b.depthTexture,ge=ye&&ye.isDepthTexture?ye.type:null,ce=m(b.stencilBuffer,ge),he=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(b),ce,b.width,b.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(b),ce,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ce,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,I)}else{let ye=b.textures;for(let ge=0;ge<ye.length;ge++){let ce=ye[ge],he=r.convert(ce.format,ce.colorSpace),ue=r.convert(ce.type),le=M(ce.internalFormat,he,ue,ce.normalized,ce.colorSpace);_e(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(b),le,b.width,b.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(b),le,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,le,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(I,b,K){let ye=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=n.get(b.depthTexture);ge.__renderTarget=b;let ce=ye?b.depthTexture.image[0]:b.depthTexture.image;(!ge.__webglTexture||ce.width!==b.width||ce.height!==b.height)&&(ce.width=b.width,ce.height=b.height,b.depthTexture.needsUpdate=!0),ye?j(b.depthTexture,0):X(b.depthTexture,0);let he=ge.__webglTexture,ue=Ve(b),le=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Pe=b.depthTexture.format===hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ri)_e(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,le,he,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,le,he,0);else if(b.depthTexture.format===hi)_e(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,le,he,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,le,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(I){let b=n.get(I),K=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let ye=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ye){let ge=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ye.removeEventListener("dispose",ge)};ye.addEventListener("dispose",ge),b.__depthDisposeCallback=ge}b.__boundDepthTexture=ye}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(K)for(let ye=0;ye<6;ye++)$(b.__webglFramebuffer[ye],I,ye);else I.texture.mipmaps.length>0?$(b.__webglFramebuffer[0],I,0):$(b.__webglFramebuffer,I,0);else if(K){b.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ye]),b.__webglDepthbuffer[ye]===void 0)b.__webglDepthbuffer[ye]=i.createRenderbuffer(),J(b.__webglDepthbuffer[ye],I,!1);else{let ge=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,ce)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),J(b.__webglDepthbuffer,I,!1);else{let ge=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(I,b,K){let ye=n.get(I);b!==void 0&&z(ye.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&me(I)}function te(I){let b=I.texture,K=n.get(I),ye=n.get(b);I.addEventListener("dispose",U),R(I);let ge=I.textures,ce=I.isWebGLCubeRenderTarget===!0,he=ge.length>1;if(he||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=b.version,o.memory.textures++),ce){K.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(b.mipmaps.length>0){K.__webglFramebuffer[ue]=[];for(let le=0;le<b.mipmaps.length;le++)K.__webglFramebuffer[ue][le]=i.createFramebuffer()}else K.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(b.mipmaps.length>0){K.__webglFramebuffer=[];for(let ue=0;ue<b.mipmaps.length;ue++)K.__webglFramebuffer[ue]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(he)for(let ue=0,le=ge.length;ue<le;ue++){let Pe=n.get(ge[ue]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&_e(I)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ue=0;ue<ge.length;ue++){let le=ge[ue];K.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ue]);let Pe=r.convert(le.format,le.colorSpace),qe=r.convert(le.type),H=M(le.internalFormat,Pe,qe,le.normalized,le.colorSpace,I.isXRRenderTarget===!0),pe=Ve(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,H,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,K.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),J(K.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),Be(i.TEXTURE_CUBE_MAP,b);for(let ue=0;ue<6;ue++)if(b.mipmaps.length>0)for(let le=0;le<b.mipmaps.length;le++)z(K.__webglFramebuffer[ue][le],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,le);else z(K.__webglFramebuffer[ue],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);E(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(he){for(let ue=0,le=ge.length;ue<le;ue++){let Pe=ge[ue],qe=n.get(Pe),H=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(H=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,qe.__webglTexture),Be(H,Pe),z(K.__webglFramebuffer,I,Pe,i.COLOR_ATTACHMENT0+ue,H,0),E(Pe)&&y(H)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ue=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,ye.__webglTexture),Be(ue,b),b.mipmaps.length>0)for(let le=0;le<b.mipmaps.length;le++)z(K.__webglFramebuffer[le],I,b,i.COLOR_ATTACHMENT0,ue,le);else z(K.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,ue,0);E(b)?y(ue):b.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&me(I)}function C(I){let b=I.textures;for(let K=0,ye=b.length;K<ye;K++){let ge=b[K];if(E(ge)&&ge.mipmapsAutoUpdate===!0){let ce=w(I),he=n.get(ge).__webglTexture;t.bindTexture(ce,he),y(ce),t.unbindTexture()}}}let ve=[];function xe(I){if(I.samples>0){if(_e(I)===!1){let b=I.textures,K=I.width,ye=I.height,ge=i.COLOR_BUFFER_BIT,ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(I),ue=b.length>1;if(ue)for(let Pe=0;Pe<b.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Pe=0;Pe<b.length;Pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[Pe]);let qe=n.get(b[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,K,ye,0,0,K,ye,ge,i.NEAREST),c===!0&&(ve.length=0,ve.push(i.COLOR_ATTACHMENT0+Pe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ve.push(ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Pe=0;Pe<b.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,he.__webglColorRenderbuffer[Pe]);let qe=n.get(b[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ve(I){return Math.min(s.maxSamples,I.samples)}function _e(I){let b=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function tt(I){let b=o.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function we(I,b){let K=I.colorSpace,ye=I.format,ge=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==$i&&K!==bi&&(Mt.getTransfer(K)===At?(ye!==Kn||ge!==En)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",K)),b}function be(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=Q,this.getTextureUnits=se,this.setTextureUnits=Y,this.setTexture2D=X,this.setTexture2DArray=ie,this.setTexture3D=ae,this.setTextureCube=j,this.rebindTextures=Ee,this.setupRenderTarget=te,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=z,this.useMultisampledRTT=_e,this.dispose=N}function Hx(i,e){function t(n,s=bi){let r,o=Mt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xc)return i.BYTE;if(n===_c)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===ga)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===Mc)return i.ALPHA;if(n===Sc)return i.RGB;if(n===Kn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===hi)return i.DEPTH_STENCIL;if(n===va)return i.RED;if(n===ya)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===Ma)return i.RG_INTEGER;if(n===Sa)return i.RGBA_INTEGER;if(n===Or||n===Br||n===zr||n===Hr)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===ba||n===Ta||n===wa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Aa||n===Ra||n===Ca||n===Pa||n===Ia||n===Gr||n===La)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Aa||n===Ra)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ca)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pa)return r.COMPRESSED_R11_EAC;if(n===Ia)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Gr)return r.COMPRESSED_RG11_EAC;if(n===La)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===Ha||n===Ga||n===ka||n===Va||n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Da)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Na)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ua)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===za)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ha)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ga)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ka)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Za||n===Ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$a||n===Ka||n===kr||n===Qa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:Gx,fragmentShader:kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends oi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,p=null,u=null,g=null,x=null,v=typeof XRWebGLBinding<"u",f=new Zc,d={},_=t.getContextAttributes(),E=null,y=null,w=[],M=[],m=new Ce,S=null,R=null,T=new It;T.viewport=new wt;let D=new It;D.viewport=new wt;let U=[T,D],P=new fa,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let X=w[F];return X===void 0&&(X=new Is,w[F]=X),X.getTargetRaySpace()},this.getControllerGrip=function(F){let X=w[F];return X===void 0&&(X=new Is,w[F]=X),X.getGripSpace()},this.getHand=function(F){let X=w[F];return X===void 0&&(X=new Is,w[F]=X),X.getHandSpace()};function V(F){let X=M.indexOf(F.inputSource);if(X===-1)return;let ie=w[X];ie!==void 0&&(ie.update(F.inputSource,F.frame,l||o),ie.dispatchEvent({type:F.type,data:F.inputSource}))}function O(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let F=0;F<w.length;F++){let X=M[F];X!==null&&(M[F]=null,w[F].disconnect(X))}L=null,N=null,f.reset();for(let F in d)delete d[F];if(e.setRenderTarget(E),g=null,u=null,p=null,s=null,y=null,k.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),R!==null){let F=R.camera;F.fov=R.fov,F.zoom=R.zoom,F.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,ae=null,j=null;_.depth&&(j=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=_.stencil?hi:ri,ae=_.stencil?as:Pn);let fe={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(fe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new sn(u.textureWidth,u.textureHeight,{format:Kn,type:En,depthTexture:new Jn(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ie={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new sn(g.framebufferWidth,g.framebufferHeight,{format:Kn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),k.setContext(s),k.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function W(F){for(let X=0;X<F.removed.length;X++){let ie=F.removed[X],ae=M.indexOf(ie);ae>=0&&(M[ae]=null,w[ae].disconnect(ie))}for(let X=0;X<F.added.length;X++){let ie=F.added[X],ae=M.indexOf(ie);if(ae===-1){for(let fe=0;fe<w.length;fe++)if(fe>=M.length){M.push(ie),ae=fe;break}else if(M[fe]===null){M[fe]=ie,ae=fe;break}if(ae===-1)break}let j=w[ae];j&&j.connect(ie)}}function G(F,X){X===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(X.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let X=F.near,ie=F.far;f.texture!==null&&(f.depthNear>0&&(X=f.depthNear),f.depthFar>0&&(ie=f.depthFar)),P.near=D.near=T.near=X,P.far=D.far=T.far=ie,(L!==P.near||N!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,N=P.far),P.layers.mask=F.layers.mask|6,T.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let ae=F.parent,j=P.cameras;G(P,ae);for(let fe=0;fe<j.length;fe++)G(j[fe],ae);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&F.isPerspectiveCamera&&(R={camera:F,fov:F.fov,zoom:F.zoom}),Q(F,P,ae)};function Q(F,X,ie){ie===null?F.matrix.copy(X.matrixWorld):(F.matrix.copy(ie.matrixWorld),F.matrix.invert(),F.matrix.multiply(X.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(X.projectionMatrix),F.projectionMatrixInverse.copy(X.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=fr*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&g===null))return c},this.setFoveation=function(F){c=F,u!==null&&(u.fixedFoveation=F),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=F)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(P)},this.getCameraTexture=function(F){return d[F]};let se=null;function Y(F,X){if(h=X.getViewerPose(l||o),x=X,h!==null){let ie=h.views;g!==null&&(e.setRenderTargetFramebuffer(y,g.framebuffer),e.setRenderTarget(y));let ae=!1;ie.length!==P.cameras.length&&(P.cameras.length=0,ae=!0);for(let Ie=0;Ie<ie.length;Ie++){let Be=ie[Ie],$e=null;if(g!==null)$e=g.getViewport(Be);else{let Me=p.getViewSubImage(u,Be);$e=Me.viewport,Ie===0&&(e.setRenderTargetTextures(y,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(y))}let oe=U[Ie];oe===void 0&&(oe=new It,oe.layers.enable(Ie),oe.viewport=new wt,U[Ie]=oe),oe.matrix.fromArray(Be.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Be.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set($e.x,$e.y,$e.width,$e.height),Ie===0&&(P.matrix.copy(oe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ae===!0&&P.cameras.push(oe)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let Ie=p.getDepthInformation(ie[0]);Ie&&Ie.isValid&&Ie.texture&&f.init(Ie,s.renderState)}if(j&&j.includes("camera-access")&&v){e.state.unbindTexture(),p=n.getBinding();for(let Ie=0;Ie<ie.length;Ie++){let Be=ie[Ie].camera;if(Be){let $e=d[Be];$e||($e=new Sr,d[Be]=$e);let oe=p.getCameraImage(Be);$e.sourceTexture=oe}}}}for(let ie=0;ie<w.length;ie++){let ae=M[ie],j=w[ie];ae!==null&&j!==void 0&&j.update(ae,X,l||o)}se&&se(F,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),x=null}let k=new ld;k.setAnimationLoop(Y),this.setAnimationLoop=function(F){se=F},this.dispose=function(){}}},Vx=new pt,_d=new rt;_d.set(-1,0,0,0,1,0,0,0,1);function Wx(i,e){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function n(f,d){d.color.getRGB(f.fogColor.value,Pc(i)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,_,E,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(f,d):d.isMeshLambertMaterial?(r(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(f,d),p(f,d)):d.isMeshPhongMaterial?(r(f,d),h(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(f,d),u(f,d),d.isMeshPhysicalMaterial&&g(f,d,y)):d.isMeshMatcapMaterial?(r(f,d),x(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),v(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(o(f,d),d.isLineDashedMaterial&&a(f,d)):d.isPointsMaterial?c(f,d,_,E):d.isSpriteMaterial?l(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===Ut&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===Ut&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let _=e.get(d),E=_.envMap,y=_.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(_d),f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function o(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function a(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function c(f,d,_,E){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*_,f.scale.value=E*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function l(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function h(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function p(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function u(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function g(f,d,_){f.ior.value=d.ior,d.diffuseRoughness>0&&(f.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ut&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.retroreflectivity>0&&(f.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,d){d.matcap&&(f.matcap.value=d.matcap)}function v(f,d){let _=e.get(d).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xx(i,e,t,n){let s={},r={};function o(_,E){let y=E.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,E){let y=s[_.id];y===void 0&&(x(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",f));let w=E.program;n.updateUBOMapping(_,w);let M=e.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function c(_){let E=i.createBuffer(),y=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(_){let E=s[_.id],y=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,m=y.length;M<m;M++){let S=y[M];if(Array.isArray(S))for(let R=0,T=S.length;R<T;R++)h(S[R],M,R,w);else h(S,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,E,y,w){if(u(_,E,y,w)===!0){let M=_.__offset,m=_.value;if(Array.isArray(m)){let S=0;for(let R=0;R<m.length;R++){let T=m[R],D=v(T,!0);p(T,_.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function p(_,E,y){typeof _=="number"||typeof _=="boolean"?E[y]=_:_.isMatrix3?(E[y]=_.elements[0],E[y+1]=_.elements[1],E[y+2]=_.elements[2],E[y+3]=0,E[y+4]=_.elements[3],E[y+5]=_.elements[4],E[y+6]=_.elements[5],E[y+7]=0,E[y+8]=_.elements[6],E[y+9]=_.elements[7],E[y+10]=_.elements[8],E[y+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-y),y):_.toArray(E,y)}function u(_,E,y,w){let M=_.value,m=E+"_"+y;if(Array.isArray(M)){w[m]===void 0&&(w[m]=[]);let S=w[m],R=!1;for(let T=0;T<M.length;T++)g(M[T],S,T)===!0&&(R=!0);return R}return g(M,w,m)}function g(_,E,y){if(E[y]===void 0)return typeof _=="number"||typeof _=="boolean"?E[y]=_:ArrayBuffer.isView(_)?E[y]=_.slice():E[y]=_.clone(),!0;{let w=E[y];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return E[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function x(_){let E=_.uniforms,y=0,w=16;for(let m=0,S=E.length;m<S;m++){let R=Array.isArray(E[m])?E[m]:[E[m]];for(let T=0,D=R.length;T<D;T++){let U=R[T],P=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(E[m])||Array.isArray(U.value),N=y;for(let O=0,W=P.length;O<W;O++){let G=P[O],Q=v(G,L),se=y%w,Y=se%Q.boundary,k=se+Y;y+=Y,k!==0&&w-k<Q.storage&&(y+=w-k),O===0&&(N=y),y+=Q.storage}let V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((y-N)/Float32Array.BYTES_PER_ELEMENT),U.__offset=N}}let M=y%w;return M>0&&(y+=w-M),_.__size=y,_.__cache={},this}function v(_,E){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function f(_){let E=_.target;E.removeEventListener("dispose",f),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:d}}var qx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function Yx(){return ui===null&&(ui=new xr(qx,16,16,zi,vn),ui.name="DFG_LUT",ui.minFilter=nn,ui.magFilter=nn,ui.wrapS=ni,ui.wrapT=ni,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var rl=class{constructor(e={}){let{canvas:t=Cu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:g=En}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let v=g,f=new Set([Sa,Ma,ya]),d=new Set([En,Pn,Vs,as,xa,_a]),_=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,m=[],S=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,U=null,P=null,L=null,N=null;this._outputColorSpace=mn;let V=0,O=0,W=null,G=-1,Q=null,se=new wt,Y=new wt,k=null,F=new Ye(0),X=0,ie=t.width,ae=t.height,j=1,fe=null,De=null,Ie=new wt(0,0,ie,ae),Be=new wt(0,0,ie,ae),$e=!1,oe=new Ii,Me=new Vo,Te=!1,Z=!1,z=new pt,J=new B,$=new wt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function te(){return W===null?j:1}let C=n;function ve(A,q){return t.getContext(A,q)}let xe,Ve,_e,tt,we,be,I,b,K,ye,ge,ce,he,ue,le,Pe,qe,H,pe,Ae,Le,Oe,ze;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",mt,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",He,!1),C===null){let q="webgl2";if(C=ve(q,A),C===null)throw ve(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(A){throw t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",He,!1),it("WebGLRenderer: "+A.message),A}function st(){xe=new sg(C),xe.init(),Le=new Hx(C,xe),Ve=new Y0(C,xe,e,Le),_e=new Bx(C,xe),Ve.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),P=C.createFramebuffer(),L=C.createFramebuffer(),N=C.createFramebuffer(),tt=new ag(C),we=new bx,be=new zx(C,xe,_e,we,Ve,Le,tt),I=new ig(T),b=new op(C),Oe=new X0(C,b),K=new rg(C,b,tt,Oe),ye=new cg(C,K,b,Oe,tt),H=new lg(C,Ve,be),le=new Z0(we),ge=new Ex(T,I,xe,Ve,Oe,le),ce=new Wx(T,we),he=new wx,ue=new Lx(xe),qe=new W0(T,I,_e,ye,x,c),Pe=new Ox(T,ye,Ve),ze=new Xx(C,tt,Ve,_e),pe=new q0(C,xe,tt),Ae=new og(C,xe,tt),tt.programs=ge.programs,T.capabilities=Ve,T.extensions=xe,T.properties=we,T.renderLists=he,T.shadowMap=Pe,T.state=_e,T.info=tt}v!==En&&(R=new ug(v,t.width,t.height,a,s,r));let Re=new Jc(T,C);this.xr=Re,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let A=xe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=xe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(A){A===void 0||A===j||(j=A,this.setSize(ie,ae,!1))},this.getSize=function(A){return A.set(ie,ae)},this.setSize=function(A,q,re=!0){if(Re.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=A,ae=q,t.width=Math.floor(A*j),t.height=Math.floor(q*j),re===!0&&(t.style.width=A+"px",t.style.height=q+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(ie*j,ae*j).floor()},this.setDrawingBufferSize=function(A,q,re){ie=A,ae=q,j=re,t.width=Math.floor(A*re),t.height=Math.floor(q*re),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,q)},this.setEffects=function(A){if(v===En){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let q=0;q<A.length;q++)if(A[q].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(se)},this.getViewport=function(A){return A.copy(Ie)},this.setViewport=function(A,q,re,ee){A.isVector4?Ie.set(A.x,A.y,A.z,A.w):Ie.set(A,q,re,ee),_e.viewport(se.copy(Ie).multiplyScalar(te()).round())},this.getScissor=function(A){return A.copy(Be)},this.setScissor=function(A,q,re,ee){A.isVector4?Be.set(A.x,A.y,A.z,A.w):Be.set(A,q,re,ee),_e.scissor(Y.copy(Be).multiplyScalar(te()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(A){_e.setScissorTest($e=A)},this.setOpaqueSort=function(A){fe=A},this.setTransparentSort=function(A){De=A},this.getClearColor=function(A){return A.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,re=!0){let ee=0;if(A){let ne=!1;if(W!==null){let Ue=W.texture.format;ne=f.has(Ue)}if(ne){let Ue=W.texture.type,Ze=d.has(Ue),Fe=qe.getClearColor(),We=qe.getClearAlpha(),et=Fe.r,ot=Fe.g,yt=Fe.b;Ze?(_[0]=et,_[1]=ot,_[2]=yt,_[3]=We,C.clearBufferuiv(C.COLOR,0,_)):(E[0]=et,E[1]=ot,E[2]=yt,E[3]=We,C.clearBufferiv(C.COLOR,0,E))}else ee|=C.COLOR_BUFFER_BIT}q&&(ee|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ee|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&C.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",He,!1),R!==null&&R.dispose(),qe.dispose(),he.dispose(),ue.dispose(),be.dispose(),we.dispose(),I.dispose(),ye.dispose(),K.dispose(),Oe.dispose(),ze.dispose(),ge.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",eh),Re.removeEventListener("sessionend",th),ki.stop()};function mt(A){A.preventDefault(),Ac("WebGLRenderer: Context Lost."),D=!0}function Qe(){Ac("WebGLRenderer: Context Restored."),D=!1;let A=tt.autoReset,q=Pe.enabled,re=Pe.autoUpdate,ee=Pe.needsUpdate,ne=Pe.type;st(),tt.autoReset=A,Pe.enabled=q,Pe.autoUpdate=re,Pe.needsUpdate=ee,Pe.type=ne}function He(A){it("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function gt(A){let q=A.target;q.removeEventListener("dispose",gt),Xt(q)}function Xt(A){Gn(A),we.remove(A)}function Gn(A){let q=we.get(A).programs;q!==void 0&&(q.forEach(function(re){ge.releaseProgram(re)}),(A.isShaderMaterial||A.isNodeMaterial)&&ge.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,re,ee,ne,Ue){q===null&&(q=me);let Ze=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Fe=Fd(A,q,re,ee,ne);_e.setMaterial(ee,Ze);let We=re.index,et=1;if(ee.wireframe===!0){if(We=K.getWireframeAttribute(re),We===void 0)return;et=2}let ot=re.drawRange,yt=re.attributes.position,Ke=ot.start*et,vt=(ot.start+ot.count)*et;Ue!==null&&(Ke=Math.max(Ke,Ue.start*et),vt=Math.min(vt,(Ue.start+Ue.count)*et)),We!==null?(Ke=Math.max(Ke,0),vt=Math.min(vt,We.count)):yt!=null&&(Ke=Math.max(Ke,0),vt=Math.min(vt,yt.count));let Vt=vt-Ke;if(Vt<0||Vt===1/0)return;Oe.setup(ne,ee,Fe,re,We);let Nt,Lt=pe;if(We!==null&&(Nt=b.get(We),Lt=Ae,Lt.setIndex(Nt)),ne.isMesh)ee.wireframe===!0?(_e.setLineWidth(ee.wireframeLinewidth*te()),Lt.setMode(C.LINES)):Lt.setMode(C.TRIANGLES);else if(ne.isLine){let ln=ee.linewidth;ln===void 0&&(ln=1),_e.setLineWidth(ln*te()),ne.isLineSegments?Lt.setMode(C.LINES):ne.isLineLoop?Lt.setMode(C.LINE_LOOP):Lt.setMode(C.LINE_STRIP)}else ne.isPoints?Lt.setMode(C.POINTS):ne.isSprite&&Lt.setMode(C.TRIANGLES);if(ne.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Lt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let ln=ne._multiDrawStarts,Je=ne._multiDrawCounts,pn=ne._multiDrawCount,Tt=We?b.get(We).bytesPerElement:1,Vi=we.get(ee).currentProgram.getUniforms();for(let cn=0;cn<pn;cn++)Vi.setValue(C,"_gl_DrawID",cn),Lt.render(ln[cn]/Tt,Je[cn])}else if(ne.isInstancedMesh)Lt.renderInstances(Ke,Vt,ne.count);else if(re.isInstancedBufferGeometry){let ln=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Je=Math.min(re.instanceCount,ln);Lt.renderInstances(Ke,Vt,Je)}else Lt.render(Ke,Vt)};function jc(A,q,re,ee){U!==null&&A.isNodeMaterial&&U.setObject(ee,A),Te===!0&&le.setState(A,re,!1),A.transparent===!0&&A.side===Kt&&A.forceSinglePass===!1?(A.side=Ut,A.needsUpdate=!0,js(A,q,ee),A.side=Oi,A.needsUpdate=!0,js(A,q,ee),A.side=Kt):js(A,q,ee)}this.compile=function(A,q,re=null){re===null&&(re=A),U!==null&&U.renderStart(A,q,re),M=ue.get(re),M.init(q),S.push(M),re.traverseVisible(function(ne){ne.isLight&&ne.layers.test(q.layers)&&(M.pushLight(ne),ne.castShadow&&M.pushShadow(ne))}),A!==re&&A.traverseVisible(function(ne){ne.isLight&&ne.layers.test(q.layers)&&(M.pushLight(ne),ne.castShadow&&M.pushShadow(ne))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),Z=this.localClippingEnabled,Te=le.init(this.clippingPlanes,Z),Te===!0&&le.setGlobalState(this.clippingPlanes,q),U!==null&&Pe.render(M.state.shadowsArray,re,q);let ee=new Set;return A.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Ue=ne.material;if(Ue)if(Array.isArray(Ue))for(let Ze=0;Ze<Ue.length;Ze++){let Fe=Ue[Ze];jc(Fe,re,q,ne),ee.add(Fe)}else jc(Ue,re,q,ne),ee.add(Ue)}),M=S.pop(),U!==null&&U.renderEnd(),ee},this.compileAsync=function(A,q,re=null){let ee=this.compile(A,q,re);return new Promise(ne=>{function Ue(){if(ee.forEach(function(Ze){let We=we.get(Ze).currentProgram;(We===void 0||We.isReady())&&ee.delete(Ze)}),ee.size===0){ne(A);return}setTimeout(Ue,10)}xe.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let dl=null;function Nd(A){dl&&dl(A)}function eh(){ki.stop()}function th(){ki.start()}let ki=new ld;ki.setAnimationLoop(Nd),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(A){dl=A,Re.setAnimationLoop(A),A===null?ki.stop():ki.start()},Re.addEventListener("sessionstart",eh),Re.addEventListener("sessionend",th),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(A,q);let re=Re.enabled===!0&&Re.isPresenting===!0,ee=R!==null&&(W===null||re)&&R.begin(T,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(q),q=Re.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,q,W),M=ue.get(A,S.length),M.init(q),M.state.textureUnits=be.getTextureUnits(),S.push(M),z.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Me.setFromArrayCamera(q):oe.setFromProjectionMatrix(z,Nn,q.reversedDepth),Z=this.localClippingEnabled,Te=le.init(this.clippingPlanes,Z),w=he.get(A,m.length),w.init(),m.push(w),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){let Ze=T.xr.getDepthSensingMesh();Ze!==null&&fl(Ze,q,-1/0,T.sortObjects)}fl(A,q,0,T.sortObjects),w.finish(),U!==null&&U.updateLights(M.state.lightsArray),T.sortObjects===!0&&w.sort(fe,De),Ee=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,Ee&&qe.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),Te===!0&&le.beginShadows();let ne=M.state.shadowsArray;if(Pe.render(ne,A,q),Te===!0&&le.endShadows(),(ee&&R.hasRenderPass())===!1){let Ze=w.opaque,Fe=w.transmissive;if(M.setupLights(),q.isArrayCamera){let We=q.cameras;if(Fe.length>0)for(let et=0,ot=We.length;et<ot;et++){let yt=We[et];ih(Ze,Fe,A,yt)}Ee&&qe.render(A);for(let et=0,ot=We.length;et<ot;et++){let yt=We[et];nh(w,A,yt,yt.viewport)}}else Fe.length>0&&ih(Ze,Fe,A,q),Ee&&qe.render(A),nh(w,A,q)}W!==null&&O===0&&(be.updateMultisampleRenderTarget(W),be.updateRenderTargetMipmap(W)),ee&&R.end(T),A.isScene===!0&&A.onAfterRender(T,A,q),Oe.resetDefaultState(),G=-1,Q=null,S.pop(),S.length>0?(M=S[S.length-1],be.setTextureUnits(M.state.textureUnits),Te===!0&&le.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?w=m[m.length-1]:w=null,U!==null&&U.renderEnd()};function fl(A,q,re,ee){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)re=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Ze=q.isArrayCamera?Me:oe;if(!A.frustumCulled||A.intersectsFrustum(Ze)){ee&&$.setFromMatrixPosition(A.matrixWorld).applyMatrix4(z);let Fe=ye.update(A),We=A.material;We.visible&&w.push(A,Fe,We,re,$.z,null,q)}}else if(A.isMesh||A.isLine||A.isPoints){let Ze=q.isArrayCamera?Me:oe;if(!A.frustumCulled||A.intersectsFrustum(Ze)){let Fe=ye.update(A),We=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),$.copy(A.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),$.copy(Fe.boundingSphere.center)),$.applyMatrix4(A.matrixWorld).applyMatrix4(z)),Array.isArray(We)){let et=Fe.groups;for(let ot=0,yt=et.length;ot<yt;ot++){let Ke=et[ot],vt=We[Ke.materialIndex];vt&&vt.visible&&w.push(A,Fe,vt,re,$.z,Ke,q)}}else We.visible&&w.push(A,Fe,We,re,$.z,null,q)}}}let Ue=A.children;for(let Ze=0,Fe=Ue.length;Ze<Fe;Ze++)fl(Ue[Ze],q,re,ee)}function nh(A,q,re,ee){let{opaque:ne,transmissive:Ue,transparent:Ze}=A;M.setupLightsView(re),Te===!0&&le.setGlobalState(T.clippingPlanes,re),ee&&_e.viewport(se.copy(ee)),ne.length>0&&Zr(ne,q,re),Ue.length>0&&Zr(Ue,q,re),Ze.length>0&&Zr(Ze,q,re),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function ih(A,q,re,ee){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ee.id]===void 0){let Ke=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ee.id]=new sn(1,1,{generateMipmaps:!0,type:Ke?vn:En,minFilter:Ei,samples:Math.max(4,Ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let Ue=M.state.transmissionRenderTarget[ee.id],Ze=ee.viewport||se;Ue.setSize(Ze.z*T.transmissionResolutionScale,Ze.w*T.transmissionResolutionScale);let Fe=T.getRenderTarget(),We=T.getActiveCubeFace(),et=T.getActiveMipmapLevel();T.setRenderTarget(Ue),T.getClearColor(F),X=T.getClearAlpha(),X<1&&T.setClearColor(16777215,.5),T.clear(),Ee&&qe.render(re);let ot=T.toneMapping;T.toneMapping=Bn;let yt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),M.setupLightsView(ee),Te===!0&&le.setGlobalState(T.clippingPlanes,ee),Zr(A,re,ee),be.updateMultisampleRenderTarget(Ue),be.updateRenderTargetMipmap(Ue),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let vt=0,Vt=q.length;vt<Vt;vt++){let Nt=q[vt],{object:Lt,geometry:ln,material:Je,group:pn}=Nt;if(Je.side===Kt&&Lt.layers.test(ee.layers)){let Tt=Je.side;Je.side=Ut,Je.needsUpdate=!0,sh(Lt,re,ee,ln,Je,pn),Je.side=Tt,Je.needsUpdate=!0,Ke=!0}}Ke===!0&&(be.updateMultisampleRenderTarget(Ue),be.updateRenderTargetMipmap(Ue))}T.setRenderTarget(Fe,We,et),T.setClearColor(F,X),yt!==void 0&&(ee.viewport=yt),T.toneMapping=ot}function Zr(A,q,re){let ee=q.isScene===!0?q.overrideMaterial:null;for(let ne=0,Ue=A.length;ne<Ue;ne++){let Ze=A[ne],{object:Fe,geometry:We,group:et}=Ze,ot=Ze.material;ot.allowOverride===!0&&ee!==null&&(ot=ee),Fe.layers.test(re.layers)&&sh(Fe,q,re,We,ot,et)}}function sh(A,q,re,ee,ne,Ue){U!==null&&ne.isNodeMaterial&&U.setObject(A,ne),A.onBeforeRender(T,q,re,ee,ne,Ue),A.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ne.onBeforeRender(T,q,re,ee,A,Ue),ne.transparent===!0&&ne.side===Kt&&ne.forceSinglePass===!1?(ne.side=Ut,ne.needsUpdate=!0,T.renderBufferDirect(re,q,ee,ne,A,Ue),ne.side=Oi,ne.needsUpdate=!0,T.renderBufferDirect(re,q,ee,ne,A,Ue),ne.side=Kt):T.renderBufferDirect(re,q,ee,ne,A,Ue),A.onAfterRender(T,q,re,ee,ne,Ue)}function rh(A){let q=0;for(let re of A)re.texture!==null&&q++;return q}function js(A,q,re){q.isScene!==!0&&(q=me);let ee=we.get(A),ne=M.state.lights,Ue=M.state.shadowsArray,Ze=ne.state.version,Fe=ge.getParameters(A,ne.state,Ue,q,re,M.state.lightProbeGridArray),We=ge.getProgramCacheKey(Fe),et=ee.programs;ee.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?q.environment:null,ee.fog=q.fog;let ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ee.envMap=I.get(A.envMap||ee.environment,ot),ee.envMapRotation=ee.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,et===void 0&&(A.addEventListener("dispose",gt),et=new Map,ee.programs=et,ee.programVariants=new Map);let yt=et.get(We);if(yt!==void 0){if(ee.currentProgram===yt&&ee.lightsStateVersion===Ze)return ah(A,Fe),yt}else Fe.uniforms=ge.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,re,Fe),A.onBeforeCompile(Fe,T),yt=ge.acquireProgram(Fe,We),et.set(We,yt),ee.uniforms=Fe.uniforms;let Ke=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ke.clippingPlanes=le.uniform),ah(A,Fe),ee.needsLights=Bd(A),ee.lightsStateVersion=Ze,ee.needsLights&&(Ke.ambientLightColor.value=ne.state.ambient,Ke.sunLights.value=ne.state.sun,Ke.sunLightShadows.value=ne.state.sunShadow,Ke.directionalLights.value=ne.state.directional,Ke.directionalLightShadows.value=ne.state.directionalShadow,Ke.spotLights.value=ne.state.spot,Ke.spotLightShadows.value=ne.state.spotShadow,Ke.rectAreaLights.value=ne.state.rectArea,Ke.ltc_1.value=ne.state.rectAreaLTC1,Ke.ltc_2.value=ne.state.rectAreaLTC2,Ke.pointLights.value=ne.state.point,Ke.pointLightShadows.value=ne.state.pointShadow,Ke.hemisphereLights.value=ne.state.hemi,Ke.sunShadowMatrix.value=ne.state.sunShadowMatrix,Ke.sunShadowCascade.value=ne.state.sunShadowCascade,Ke.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ke.spotLightMatrix.value=ne.state.spotLightMatrix,Ke.spotLightMap.value=ne.state.spotLightMap,Ke.pointShadowMatrix.value=ne.state.pointShadowMatrix),ee.numLightProbeGrids=rh(M.state.lightProbeGridArray),ee.currentProgram=yt,ee.uniformsList=null,yt}function Ud(A,q,re,ee,ne){let Ue=we.get(A),Ze=Ue.currentProgram.id+","+ee+","+ne,Fe=Ue.programVariants.get(Ze);return Fe===void 0?(Fe=js(A,q,re),Ue.programVariants.set(Ze,Fe)):(Ue.currentProgram=Fe,Ue.uniformsList=null,Ue.outputColorSpace=ee,Ue.toneMapping=ne),Fe}function oh(A){if(A.uniformsList===null){let q=A.currentProgram.getUniforms();A.uniformsList=Xs.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function ah(A,q){let re=we.get(A);re.outputColorSpace=q.outputColorSpace,re.batching=q.batching,re.batchingColor=q.batchingColor,re.instancing=q.instancing,re.instancingColor=q.instancingColor,re.instancingMorph=q.instancingMorph,re.skinning=q.skinning,re.morphTargets=q.morphTargets,re.morphNormals=q.morphNormals,re.morphColors=q.morphColors,re.morphTargetsCount=q.morphTargetsCount,re.numClippingPlanes=q.numClippingPlanes,re.numIntersection=q.numClipIntersection,re.vertexAlphas=q.vertexAlphas,re.vertexTangents=q.vertexTangents,re.toneMapping=q.toneMapping}function Fd(A,q,re,ee,ne){q.isScene!==!0&&(q=me),be.resetTextureUnits();let Ue=q.fog,Ze=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?q.environment:null,Fe=W===null?T.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Mt.workingColorSpace,We=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,et=I.get(ee.envMap||Ze,We),ot=ee.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,yt=!!re.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ke=!!re.morphAttributes.position,vt=!!re.morphAttributes.normal,Vt=!!re.morphAttributes.color,Nt=Bn;ee.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Nt=T.toneMapping);let Lt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,ln=Lt!==void 0?Lt.length:0,Je=we.get(ee),pn=M.state.lights;if(Te===!0&&(Z===!0||A!==Q)){let Ot=A===Q&&ee.id===G;le.setState(ee,A,Ot)}let Tt=!1,Vi=!1;ee.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==pn.state.version||ne.isBatchedMesh&&Je.batching===!1||!ne.isBatchedMesh&&Je.batching===!0||ne.isBatchedMesh&&Je.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Je.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Je.instancing===!1||!ne.isInstancedMesh&&Je.instancing===!0||ne.isSkinnedMesh&&Je.skinning===!1||!ne.isSkinnedMesh&&Je.skinning===!0||ne.isInstancedMesh&&Je.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Je.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Je.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Je.instancingMorph===!1&&ne.morphTexture!==null||Je.envMap!==et||ee.fog===!0&&Je.fog!==Ue||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==le.numPlanes||Je.numIntersection!==le.numIntersection)||Je.vertexAlphas!==ot||Je.vertexTangents!==yt||Je.morphTargets!==Ke||Je.morphNormals!==vt||Je.morphColors!==Vt||Je.morphTargetsCount!==ln||Je.numLightProbeGrids!==rh(M.state.lightProbeGridArray)?Tt=!0:(Je.outputColorSpace!==Fe||Je.toneMapping!==Nt)&&(Vi=!0):(Tt=!0,Je.__version=ee.version);let cn=Je.currentProgram;(Tt===!0||Vi===!0)&&(cn=Vi===!0?Ud(ee,q,ne,Fe,Nt):js(ee,q,ne),U&&ee.isNodeMaterial&&U.onUpdateProgram(ee,cn,Je));let Jr=!1,Ti=!1,Wi=!1,Et=cn.getUniforms(),tn=Je.uniforms;if(_e.useProgram(cn.program)&&(Jr=!0,Ti=!0,Wi=!0),ee.id!==G&&(G=ee.id,Ti=!0),Jr||Q!==A){_e.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Et.setValue(C,"projectionMatrix",A.projectionMatrix),Et.setValue(C,"viewMatrix",A.matrixWorldInverse);let $t=Et.map.cameraPosition;$t!==void 0&&$t.setValue(C,J.setFromMatrixPosition(A.matrixWorld)),Ve.logarithmicDepthBuffer&&Et.setValue(C,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Et.setValue(C,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,Ti=!0,Wi=!0)}if(Je.needsLights&&(pn.state.sunShadowMap.length>0&&Et.setValue(C,"sunShadowMap",pn.state.sunShadowMap,be),pn.state.directionalShadowMap.length>0&&Et.setValue(C,"directionalShadowMap",pn.state.directionalShadowMap,be),pn.state.spotShadowMap.length>0&&Et.setValue(C,"spotShadowMap",pn.state.spotShadowMap,be),pn.state.pointShadowMap.length>0&&Et.setValue(C,"pointShadowMap",pn.state.pointShadowMap,be)),ne.isSkinnedMesh){Et.setOptional(C,ne,"bindMatrix"),Et.setOptional(C,ne,"bindMatrixInverse");let Ot=ne.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Et.setValue(C,"boneTexture",Ot.boneTexture,be))}ne.isBatchedMesh&&(Et.setOptional(C,ne,"batchingTexture"),Et.setValue(C,"batchingTexture",ne._matricesTexture,be),Et.setOptional(C,ne,"batchingIdTexture"),Et.setValue(C,"batchingIdTexture",ne._indirectTexture,be),Et.setOptional(C,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Et.setValue(C,"batchingColorTexture",ne._colorsTexture,be));let kn=re.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&H.update(ne,re,cn),(Ti||Je.receiveShadow!==ne.receiveShadow)&&(Je.receiveShadow=ne.receiveShadow,Et.setValue(C,"receiveShadow",ne.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&q.environment!==null&&(tn.envMapIntensity.value=q.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Yx()),Ti){if(Et.setValue(C,"toneMappingExposure",T.toneMappingExposure),Je.needsLights&&Od(tn,Wi),Ue&&ee.fog===!0&&ce.refreshFogUniforms(tn,Ue),ce.refreshMaterialUniforms(tn,ee,j,ae,M.state.transmissionRenderTarget[A.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Ot=y,$t=0;for(let jn of M.state.lightProbeGridArray)jn.texture!==null&&(Ot.textures[$t]=jn.texture,Ot.min[$t]=jn.boundingBox.min,Ot.max[$t]=jn.boundingBox.max,Ot.resolution[$t]=jn.resolution,Ot.intensity[$t]=jn.intensity,$t++);for(let jn in Ot)Ot[jn].length=$t;tn.probesSH.value=Ot.textures,tn.probesMin.value=Ot.min,tn.probesMax.value=Ot.max,tn.probesResolution.value=Ot.resolution,tn.probesIntensity.value=Ot.intensity}Xs.upload(C,oh(Je),tn,be)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Xs.upload(C,oh(Je),tn,be),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Et.setValue(C,"center",ne.center),Et.setValue(C,"modelViewMatrix",ne.modelViewMatrix),Et.setValue(C,"normalMatrix",ne.normalMatrix),Et.setValue(C,"modelMatrix",ne.matrixWorld),ee.uniformsGroups!==void 0){let Ot=ee.uniformsGroups;for(let $t=0,jn=Ot.length;$t<jn;$t++){let ch=Ot[$t];ze.update(ch,cn),ze.bind(ch,cn)}}return cn}function Od(A,q){A.ambientLightColor.needsUpdate=q,A.sunLights.needsUpdate=q,A.sunLightShadows.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function Bd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,q,re){let ee=we.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),we.get(A.texture).__webglTexture=q,we.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:re,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){let re=we.get(A);re.__webglFramebuffer=q,re.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,re=0){W=A,V=q,O=re;let ee=null,ne=!1,Ue=!1;if(A){let Fe=we.get(A);if(Fe.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(C.FRAMEBUFFER,Fe.__webglFramebuffer),se.copy(A.viewport),Y.copy(A.scissor),k=A.scissorTest,_e.viewport(se),_e.scissor(Y),_e.setScissorTest(k),G=-1;return}else if(Fe.__webglFramebuffer===void 0)be.setupRenderTarget(A);else if(Fe.__hasExternalTextures)be.rebindTextures(A,we.get(A.texture).__webglTexture,we.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ot=A.depthTexture;if(Fe.__boundDepthTexture!==ot){if(ot!==null&&we.has(ot)&&(A.width!==ot.image.width||A.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(A)}}let We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ue=!0);let et=we.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(et[q])?ee=et[q][re]:ee=et[q],ne=!0):A.samples>0&&be.useMultisampledRTT(A)===!1?ee=we.get(A).__webglMultisampledFramebuffer:Array.isArray(et)?ee=et[re]:ee=et,se.copy(A.viewport),Y.copy(A.scissor),k=A.scissorTest}else se.copy(Ie).multiplyScalar(j).round(),Y.copy(Be).multiplyScalar(j).round(),k=$e;if(re!==0&&(ee=P),_e.bindFramebuffer(C.FRAMEBUFFER,ee)&&_e.drawBuffers(A,ee),_e.viewport(se),_e.scissor(Y),_e.setScissorTest(k),ne){let Fe=we.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+q,Fe.__webglTexture,re)}else if(Ue){let Fe=q;for(let We=0;We<A.textures.length;We++){let et=we.get(A.textures[We]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+We,et.__webglTexture,re,Fe)}}else if(A!==null&&re!==0){let Fe=we.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Fe.__webglTexture,re)}G=-1};function lh(A){let q=we.get(A);return(q.__readFormat!==A.format||q.__readType!==A.type)&&(q.__readFormat=A.format,q.__readType=A.type,q.__formatReadable=Ve.textureFormatReadable(A.format),q.__typeReadable=Ve.textureTypeReadable(A.type)),q}this.readRenderTargetPixels=function(A,q,re,ee,ne,Ue,Ze,Fe=0){if(!(A&&A.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=we.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ze!==void 0&&(We=We[Ze]),Array.isArray(We)&&(We=We[0]),We){let et=_e.getBoundFramebuffer(C.READ_FRAMEBUFFER);_e.bindFramebuffer(C.READ_FRAMEBUFFER,We);try{let ot=A.textures[Fe],yt=ot.format,Ke=ot.type;A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Fe);let vt=lh(ot);if(vt.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-ee&&re>=0&&re<=A.height-ne&&C.readPixels(q,re,ee,ne,Le.convert(yt),Le.convert(Ke),Ue)}finally{_e.bindFramebuffer(C.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(A,q,re,ee,ne,Ue,Ze,Fe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=we.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ze!==void 0&&(We=We[Ze]),Array.isArray(We)&&(We=We[0]),We)if(q>=0&&q<=A.width-ee&&re>=0&&re<=A.height-ne){let et=_e.getBoundFramebuffer(C.READ_FRAMEBUFFER);_e.bindFramebuffer(C.READ_FRAMEBUFFER,We);let ot=A.textures[Fe],yt=ot.format,Ke=ot.type;A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Fe);let vt=lh(ot);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Vt),C.bufferData(C.PIXEL_PACK_BUFFER,Ue.byteLength,C.STREAM_READ),C.readPixels(q,re,ee,ne,Le.convert(yt),Le.convert(Ke),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(C.READ_FRAMEBUFFER,et);let Nt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Iu(C,Nt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Vt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Ue),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Vt),C.deleteSync(Nt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,re=0){let ee=Math.pow(2,-re),ne=Math.floor(A.image.width*ee),Ue=Math.floor(A.image.height*ee),Ze=q!==null?q.x:0,Fe=q!==null?q.y:0;be.setTexture2D(A,0),_e.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,re,0,0,Ze,Fe,ne,Ue),_e.unbindTexture()},this.copyTextureToTexture=function(A,q,re=null,ee=null,ne=0,Ue=0){let Ze,Fe,We,et,ot,yt,Ke,vt,Vt,Nt=A.isCompressedTexture?A.mipmaps[Ue]:A.image;if(re!==null)Ze=re.max.x-re.min.x,Fe=re.max.y-re.min.y,We=re.isBox3?re.max.z-re.min.z:1,et=re.min.x,ot=re.min.y,yt=re.isBox3?re.min.z:0;else{let Et=Math.pow(2,-ne);Ze=Math.floor(A.width*Et),Fe=Math.floor(A.height*Et),A.isDataArrayTexture?We=Nt.depth:A.isData3DTexture?We=Math.floor(Nt.depth*Et):We=1,et=0,ot=0,yt=0}ee!==null?(Ke=ee.x,vt=ee.y,Vt=ee.z):(Ke=0,vt=0,Vt=0);let Lt=Le.convert(q.format),ln=Le.convert(q.type),Je;q.isData3DTexture?(be.setTexture3D(q,0),Je=C.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(be.setTexture2DArray(q,0),Je=C.TEXTURE_2D_ARRAY):(be.setTexture2D(q,0),Je=C.TEXTURE_2D),_e.activeTexture(C.TEXTURE0),_e.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,q.flipY),_e.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),_e.pixelStorei(C.UNPACK_ALIGNMENT,q.unpackAlignment);let pn=_e.getParameter(C.UNPACK_ROW_LENGTH),Tt=_e.getParameter(C.UNPACK_IMAGE_HEIGHT),Vi=_e.getParameter(C.UNPACK_SKIP_PIXELS),cn=_e.getParameter(C.UNPACK_SKIP_ROWS),Jr=_e.getParameter(C.UNPACK_SKIP_IMAGES);_e.pixelStorei(C.UNPACK_ROW_LENGTH,Nt.width),_e.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Nt.height),_e.pixelStorei(C.UNPACK_SKIP_PIXELS,et),_e.pixelStorei(C.UNPACK_SKIP_ROWS,ot),_e.pixelStorei(C.UNPACK_SKIP_IMAGES,yt);let Ti=A.isDataArrayTexture||A.isData3DTexture,Wi=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){let Et=we.get(A),tn=we.get(q),kn=we.get(Et.__renderTarget),Ot=we.get(tn.__renderTarget);_e.bindFramebuffer(C.READ_FRAMEBUFFER,kn.__webglFramebuffer),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let $t=0;$t<We;$t++)Ti&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,we.get(A).__webglTexture,ne,yt+$t),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,we.get(q).__webglTexture,Ue,Vt+$t)),C.blitFramebuffer(et,ot,et+Ze,ot+Fe,Ke,vt,Ke+Ze,vt+Fe,C.DEPTH_BUFFER_BIT,C.NEAREST);_e.bindFramebuffer(C.READ_FRAMEBUFFER,null),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(ne!==0||A.isRenderTargetTexture||we.has(A)){let Et=we.get(A),tn=we.get(q);_e.bindFramebuffer(C.READ_FRAMEBUFFER,L),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,N);for(let kn=0;kn<We;kn++)Ti?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Et.__webglTexture,ne,yt+kn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Et.__webglTexture,ne),Wi?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,tn.__webglTexture,Ue,Vt+kn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,tn.__webglTexture,Ue),ne!==0?C.blitFramebuffer(et,ot,et+Ze,ot+Fe,Ke,vt,Ke+Ze,vt+Fe,C.COLOR_BUFFER_BIT,C.NEAREST):Wi?C.copyTexSubImage3D(Je,Ue,Ke,vt,Vt+kn,et,ot,Ze,Fe):C.copyTexSubImage2D(Je,Ue,Ke,vt,et,ot,Ze,Fe);_e.bindFramebuffer(C.READ_FRAMEBUFFER,null),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Wi?A.isDataTexture||A.isData3DTexture?C.texSubImage3D(Je,Ue,Ke,vt,Vt,Ze,Fe,We,Lt,ln,Nt.data):q.isCompressedArrayTexture?C.compressedTexSubImage3D(Je,Ue,Ke,vt,Vt,Nt.width,Nt.height,We,Lt,Nt.data):C.texSubImage3D(Je,Ue,Ke,vt,Vt,Ze,Fe,We,Lt,ln,Nt):A.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Ue,Ke,vt,Ze,Fe,Lt,ln,Nt.data):A.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Ue,Ke,vt,Nt.width,Nt.height,Lt,Nt.data):C.texSubImage2D(C.TEXTURE_2D,Ue,Ke,vt,Ze,Fe,Lt,ln,Nt);_e.pixelStorei(C.UNPACK_ROW_LENGTH,pn),_e.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Tt),_e.pixelStorei(C.UNPACK_SKIP_PIXELS,Vi),_e.pixelStorei(C.UNPACK_SKIP_ROWS,cn),_e.pixelStorei(C.UNPACK_SKIP_IMAGES,Jr),Ue===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&C.generateMipmap(Je),_e.unbindTexture()},this.initRenderTarget=function(A){we.get(A).__webglFramebuffer===void 0&&be.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?be.setTextureCube(A,0):A.isData3DTexture?be.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?be.setTexture2DArray(A,0):be.setTexture2D(A,0),_e.unbindTexture()},this.resetState=function(){V=0,O=0,W=null,_e.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var Zx="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }";function vd(i,{low:e}){let t=new je(new Ht(2,2));t.frustumCulled=!1;let n=new zt;n.add(t);let s=new Mi,r=(d=!1,_=0)=>new sn(4,4,{type:vn,depthBuffer:d,samples:_,minFilter:nn,magFilter:nn}),o=r(!0,4);o.depthTexture=new Jn(4,4,Pn);let a=e?5:6,c=Array.from({length:a},()=>r()),l=Array.from({length:a-1},()=>r()),h=(d,_)=>new Rt({depthTest:!1,depthWrite:!1,uniforms:_,vertexShader:Zx,fragmentShader:d}),p=h(`varying vec2 v; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = vec3(0.);
    c += texture2D(t, v).rgb * .25; c += (texture2D(t, v + px * vec2(1.,1.)).rgb + texture2D(t, v + px * vec2(-1.,1.)).rgb + texture2D(t, v + px * vec2(1.,-1.)).rgb + texture2D(t, v - px).rgb) * .125;
    c += (texture2D(t, v + px * vec2(2.,0.)).rgb + texture2D(t, v - px * vec2(2.,0.)).rgb + texture2D(t, v + px * vec2(0.,2.)).rgb + texture2D(t, v - px * vec2(0.,2.)).rgb) * .0625; gl_FragColor = vec4(min(c, vec3(24.)), 1.); }`,{t:{value:null},px:{value:new Ce}}),u=h("varying vec2 v; uniform sampler2D a, b; uniform vec2 px; uniform float r; void main(){ vec3 c = vec3(0.); for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) c += texture2D(b, v + px * vec2(float(i), float(j))).rgb * (i == 0 ? 2. : 1.) * (j == 0 ? 2. : 1.) / 16.; gl_FragColor = vec4(mix(texture2D(a, v).rgb, c, r), 1.); }",{a:{value:null},b:{value:null},px:{value:new Ce},r:{value:.6}}),g=h(`varying vec2 v; uniform sampler2D t, bl, d1, d2, dz; uniform float bloom, expo, vig, grain, seed, near, far, focus, ap, sat; uniform vec4 fr; uniform vec3 tint;
    float h(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
    vec3 aces(vec3 x){ x = mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777) * x; x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .4329510) + .238081); return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602) * x, 0., 1.); }
    void main(){ vec3 c = texture2D(t, v).rgb;
      if (ap > 0.) { float z = texture2D(dz, v).x; float D = near * far / (far - z * (far - near)); float coc = clamp(abs(1. / focus - 1. / D) * ap, 0., 1.); if (z > .99999) coc = clamp(ap / focus * .5, 0., .35); vec3 s1 = texture2D(d1, v).rgb, s2 = texture2D(d2, v).rgb; c = coc < .5 ? mix(c, s1, coc * 2.) : mix(s1, s2, coc * 2. - 1.); }
      c += texture2D(bl, v).rgb * bloom; c *= expo * tint; float l = dot(c, vec3(.2126,.7152,.0722)); c = max(mix(vec3(l), c, sat), 0.);
      vec2 q = (gl_FragCoord.xy - fr.xy) / fr.zw - .5; c *= 1. - vig * smoothstep(.25, .95, length(q * vec2(1.05, 1.1)) * 1.25);
      c = aces(c); c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, c));
      c += (h(gl_FragCoord.xy + seed) - .5) * grain * (1. - .55 * l / (l + .4)); gl_FragColor = vec4(c, 1.); }`,{t:{value:null},bl:{value:null},d1:{value:null},d2:{value:null},dz:{value:null},bloom:{value:.1},expo:{value:1},vig:{value:.3},grain:{value:.03},seed:{value:0},near:{value:.1},far:{value:1e3},focus:{value:10},ap:{value:0},sat:{value:1},fr:{value:new wt},tint:{value:new B(1,1,1)}}),x=0,v=0,f=(d,_)=>{t.material=d,i.setRenderTarget(_),i.render(n,s)};return{main:o,size(d,_){d===x&&_===v||(x=d,v=_,o.setSize(d,_),c.forEach((E,y)=>E.setSize(Math.max(2,d>>y+1),Math.max(2,_>>y+1))),l.forEach((E,y)=>E.setSize(Math.max(2,d>>y+1),Math.max(2,_>>y+1))))},shoot(d,_,E,y){o.scissorTest=!0,o.scissor.set(...E),i.setRenderTarget(o),i.setClearColor(0,1),i.clear(),i.render(d,_);let w=o.texture,M=x,m=v;for(let D of c)p.uniforms.t.value=w,p.uniforms.px.value.set(1/M,1/m),f(p,D),w=D.texture,M=D.width,m=D.height;let S=c[a-1];for(let D=a-2;D>=0;D--)u.uniforms.a.value=c[D].texture,u.uniforms.b.value=S.texture,u.uniforms.px.value.set(1/S.width,1/S.height),u.uniforms.r.value=y.spread??.62,f(u,l[D]),S=l[D];let R=g.uniforms;R.t.value=o.texture,R.bl.value=l[0].texture,R.d1.value=c[0].texture,R.d2.value=c[1].texture,R.dz.value=o.depthTexture,R.bloom.value=y.bloom??.12,R.expo.value=y.exposure??1,R.vig.value=y.vignette??.35,R.grain.value=y.grain??.035,R.seed.value=y.seed??0,R.near.value=_.near,R.far.value=_.far,R.focus.value=y.focus??10,R.ap.value=y.aperture??0,R.sat.value=y.sat??1,R.fr.value.set(...y.frame||E),R.tint.value.set(...y.tint||[1,1,1]),t.material=g,i.setRenderTarget(null);let T=i.getPixelRatio();i.setScissor(E[0]/T,E[1]/T,E[2]/T,E[3]/T),i.setScissorTest(!0),i.render(n,s),i.setScissorTest(!1)}}}function Md(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ht;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let p=i[h],u=0,g=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in p.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(p.attributes[x]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in p.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(p.morphAttributes[x]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=p.index.count;else if(p.attributes.position!==void 0)x=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,x,h),l+=x}}if(t){let h=0,p=[];for(let u=0;u<i.length;++u){let g=i[u].index;for(let x=0;x<g.count;++x)p.push(g.getX(x)+h);h+=i[u].attributes.position.count}c.setIndex(p)}for(let h in r){let p=yd(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,p)}for(let h in o){let p=o[h][0].length;if(p!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<p;++u){let g=[];for(let v=0;v<o[h].length;++v)g.push(o[h][v][u]);let x=yd(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}}return c}function yd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=h.isInterleavedBufferAttribute?_n:h.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Yt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let p=c/t;for(let u=0,g=h.count;u<g;u++)for(let x=0;x<t;x++){let v=h.getComponent(u,x);a.setComponent(u+p,x,v)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Jx=new Float64Array(1),i1=new Int32Array(Jx.buffer);var Ct=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Se=(i,e,t)=>i+(e-i)*t,lt=(i,e,t)=>{let n=Ct((t-i)/(e-i));return n*n*(3-2*n)},St=Math.PI/180;function Jt(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ll=(i,e)=>{let t=Math.imul(i,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function In(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,o=s*s*s*(s*(s*6-15)+10),a=r*r*r*(r*(r*6-15)+10);return Se(Se(ll(t,n),ll(t+1,n),o),Se(ll(t,n+1),ll(t+1,n+1),o),a)}function Ln(i,e,t=5){let n=.5,s=0,r=0;for(let o=0;o<t;o++){s+=n*In(i,e),r+=n,n*=.5;let a=i*1.62-e*1.18;e=i*1.18+e*1.62,i=a}return s/r}function $c(i,e,t=5){let n=.5,s=0,r=0;for(let o=0;o<t;o++){let a=1-Math.abs(2*In(i,e)-1);s+=n*a*a,r+=n,n*=.5;let c=i*1.62-e*1.18;e=i*1.18+e*1.62,i=c}return s/r}var en=`
float h11(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
float h21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float h31(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm2(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n2(p); p=mat2(1.62,1.18,-1.18,1.62)*p; a*=.5; } return s; }
float fbm3(vec3 p){ float a=.5,s=0.; for(int i=0;i<6;i++){ s+=a*n3(p); p=p*2.03+vec3(1.7,9.2,3.1); a*=.5; } return s; }
`;function bt(i,e,t,n=t,s=1){let r=new B(...i),o=new B(...e),a=r.distanceTo(o),c=new xn(t,n,a),l=new pt().lookAt(r,o,Math.abs(o.y-r.y)>.98*a?new B(1,0,0):new B(0,1,0));return l.setPosition(r.add(o).multiplyScalar(.5)),c.applyMatrix4(l)}function de(i,e,t,n=0,s=0,r=0,o=0){let a=new xn(i,e,t);return o&&a.rotateY(o),a.translate(n,s,r)}function dt(i,e,t,n,s=0,r=0,o=0){return new Dt(i,e,t,n).translate(s,r,o)}function Ne(i){let e=i.map(n=>{let s=n.index?n.toNonIndexed():n;for(let r of Object.keys(s.attributes))["position","normal","uv"].includes(r)||s.deleteAttribute(r);return s}),t=Md(e);return i.forEach(n=>n.dispose()),t}function zn(i,e,t,n,s,r,o=40,a=0){let c=[],l=[],h=[],p=(x,v)=>[a+v*Math.sin(x),v*Math.cos(x)],u=(x,v,f,d,_,E,y)=>{c.push(...x,...v,...f,...x,...f,...d),l.push(..._,..._,...E,..._,...E,...E),h.push(...y)};for(let x=0;x<o;x++){let v=Se(s,r,x/o),f=Se(s,r,(x+1)/o),[d,_]=p(v,n),[E,y]=p(f,n),[w,M]=p(v,t),[m,S]=p(f,t),R=(U,P)=>[0,P*Math.sin(U),P*Math.cos(U)],T=v*n,D=f*n;u([i,d,_],[e,d,_],[e,E,y],[i,E,y],R(v,1),R(f,1),[i,T,e,T,e,D,i,T,e,D,i,D]),u([e,w,M],[i,w,M],[i,m,S],[e,m,S],R(v,-1),R(f,-1),[e,T,i,T,i,D,e,T,i,D,e,D]),u([e,d,_],[e,w,M],[e,m,S],[e,E,y],[1,0,0],[1,0,0],[n,T,t,T,t,D,n,T,t,D,n,D]),u([i,w,M],[i,d,_],[i,E,y],[i,m,S],[-1,0,0],[-1,0,0],[t,T,n,T,n,D,t,T,n,D,t,D])}for(let[x,v]of[[s,-1],[r,1]]){let[f,d]=p(x,n),[_,E]=p(x,t),y=[0,v*Math.cos(x),-v*Math.sin(x)],w=[[i,f,d],[e,f,d],[e,_,E],[i,_,E]];v<0&&w.reverse(),c.push(...w[0],...w[1],...w[2],...w[0],...w[2],...w[3]);for(let M=0;M<6;M++)l.push(...y);h.push(0,0,1,0,1,1,0,0,1,1,0,1)}let g=new ht;return g.setAttribute("position",new Ge(c,3)),g.setAttribute("normal",new Ge(l,3)),g.setAttribute("uv",new Ge(h,2)),g}function ft(i,e,t){let n=new _r(i,e,t.length);return t.forEach((s,r)=>n.setMatrixAt(r,s)),n.instanceMatrix.needsUpdate=!0,n}var $x=new yn,Kx=new Zn,ct=(i,e,t,n=0,s=0,r=0,o=1,a=o,c=o)=>new pt().compose(new B(i,e,t),$x.setFromEuler(Kx.set(n,s,r,"YXZ")).clone(),new B(o,a,c));function Zs(i,{panel:e=[3.6,4.2],seam:t=.045,dust:n=.35,tone:s=.12,warm:r=!1}={}){let o=new Xe(i);return o.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vP; varying vec3 vOP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP = uv; vOP = position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vP; varying vec3 vOP; ${en}
      vec4 plate(vec2 p){ vec2 q = p / vec2(${e[0].toFixed(3)}, ${e[1].toFixed(3)}); vec2 id = floor(q), f = fract(q); vec2 d = min(f, 1. - f) * vec2(${e[0].toFixed(3)}, ${e[1].toFixed(3)});
        vec2 aw = fwidth(p) * .9 + 1e-4; vec2 l = 1. - smoothstep(vec2(${t.toFixed(3)}) , vec2(${t.toFixed(3)}) + aw, d); l *= clamp(${(t*2).toFixed(3)} / aw, 0., 1.);
        return vec4(h21(id), max(l.x, l.y), h21(id + 7.7), 0.); }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec4 pl = plate(vP); float grime = fbm2(vP * vec2(.35, .08) + 3.) ; float fine = n2(vP * 6.);
        diffuseColor.rgb *= 1. + (pl.x - .5) * ${(s*2).toFixed(3)};
        diffuseColor.rgb *= mix(1., .22, pl.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .31, .22) * dot(diffuseColor.rgb, vec3(.4)) * 1.8, ${n.toFixed(3)} * smoothstep(.35, .8, grime));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor + (pl.z - .5) * .22 + (grime - .5) * .3 + (fine - .5) * .05 + pl.y * .4, .05, 1.);`)},o.customProgramCacheKey=()=>"plated"+JSON.stringify([e,t,n,s,r]),o}var Kc=null,Js={value:0,from:-1};function Qx(i,e=2048,t=null){if(Kc)return Kc;let n=new sn(e,e/2,{type:vn,depthBuffer:!1,wrapS:As}),s=new Rt({depthTest:!1,vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`varying vec2 v; ${en}
    float rf(vec3 p){ float a=.5, s=0.; for(int i=0;i<6;i++){ float v = 1. - abs(2.*n3(p) - 1.); s += a*v*v; p = p*2.07 + vec3(3.1,1.7,5.3); a*=.52; } return s; }
    void main(){
      float lon = (v.x - .5) * 6.28318, lat = (v.y - .5) * 3.14159; vec3 d = vec3(cos(lat) * cos(lon), sin(lat), cos(lat) * sin(lon));
      vec3 w = vec3(fbm3(d * 4. + 1.), fbm3(d * 4. + 8.), fbm3(d * 4. + 15.)) - .5; vec3 q = d + w * .10;
      float bulge = exp(-lon * lon * 2.2), la = lat + w.x * .10; float width = mix(.10, .185, bulge);
      float band = exp(-pow(abs(la) / width, 1.7)), halo = exp(-pow(abs(lat) / .42, 1.5));
      float cl = fbm3(q * 11.), fine = fbm3(q * 46.); float cloud = smoothstep(.22, .86, cl * .5 + fine * .52);
      float glow = band * (.62 + .72 * cloud) * (.38 + 1.35 * bulge) + halo * (.07 + .12 * bulge) * (.5 + cl);
      // dust: a torn dark ribbon along the middle, with branches
      float mid = la - .008 - .05 * w.y; float ribbon = exp(-pow(abs(mid) / (.030 + .026 * bulge), 1.6)); float torn = smoothstep(.34, .62, rf(q * 9.5 + 4.) * .72 + fine * .36);
      float br = smoothstep(.60, .86, rf(q * vec3(17., 11., 17.) + 9.)) * exp(-pow(abs(la) / .12, 2.)); float dust = clamp(ribbon * torn * 1.15 + br * .85, 0., 1.);
      vec3 warm = vec3(1., .83, .70), cool = vec3(.62, .74, 1.); vec3 c = mix(cool, warm, clamp(bulge * 1.0 + .25 - abs(la) * 1.5, 0., 1.)) * glow;
      c *= mix(vec3(1.), vec3(.13, .085, .065), dust);
      float neb = smoothstep(.70, .88, fbm3(d * 15. + 31.) + .12 * band) * band; c += neb * vec3(.80, .16, .20) * .5 * (1. - dust * .6);
      vec2 g = v * vec2(2048., 1024.); float s1 = h21(floor(g)), s2 = h21(floor(g * .5) + 51.); c += (pow(s1, 26.) * .55 + pow(s2, 70.) * .5) * (band + halo * .16) * (1. - dust * .85) * mix(vec3(1., .92, .84), vec3(.8, .88, 1.), s2);
      gl_FragColor = vec4(c, 1.);
    }`}),r=new zt,o=new Mi;r.add(new je(new Ht(2,2),s));let a=i.getRenderTarget();i.setRenderTarget(n),i.setClearColor(0,1),i.clear();let c=()=>{if(Js.from>=0)return;let l=i.getRenderTarget();i.setRenderTarget(n),i.render(r,o),i.setRenderTarget(l),s.dispose(),Js.from=performance.now(),t&&t()};return i.compileAsync(r,o).then(c,c),i.setRenderTarget(a),Kc=n.texture}var Sd={dusk:{zen:[.0045,.0058,.0095],mid:[.0125,.0128,.0175],hor:[.075,.042,.032],glow:[.95,.3,.085],glowW:.125,stars:1,milky:1.15,fog:[.036,.026,.026],sun:[0,0,0]},night:{zen:[.0035,.004,.0065],mid:[.0075,.0078,.0105],hor:[.02,.016,.017],glow:[.1,.045,.025],glowW:.12,stars:1.15,milky:1.45,fog:[.012,.0105,.012],sun:[0,0,0]},predawn:{zen:[.016,.022,.036],mid:[.06,.062,.08],hor:[.4,.23,.17],glow:[1,.42,.18],glowW:.2,stars:.5,milky:.2,fog:[.15,.105,.095],sun:[0,0,0]},sunrise:{zen:[.13,.215,.33],mid:[.4,.42,.46],hor:[1.02,.66,.44],glow:[1.9,.92,.42],glowW:.34,stars:0,milky:0,fog:[.72,.5,.38],sun:[26,13,6]}};function cs({renderer:i,stars:e=7e3,low:t=!1,seed:n=5,galaxy:s={at:[-.3,.36,-1],tilt:.95},pole:r=[0,.4,1],still:o=!1,dry:a=null}){let c=new at;c.frustumCulled=!1;let l={tM:{value:Qx(i,t?2048:3072,a)},uGal:{value:new rt},uCel:{value:new rt},uZen:{value:new B},uMid:{value:new B},uHor:{value:new B},uGlow:{value:new B},uGlowW:{value:.2},uMilky:{value:1},uIn:Js,uDir:{value:new B(-.6,0,-.8).normalize()},uSunDir:{value:new B(0,.05,-1)},uSun:{value:new B}},h=new Rt({side:Ut,depthWrite:!1,depthTest:!1,uniforms:l,vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p; }",fragmentShader:`
    varying vec3 d; uniform sampler2D tM; uniform mat3 uGal, uCel; uniform vec3 uZen, uMid, uHor, uGlow, uDir, uSunDir, uSun; uniform float uGlowW, uMilky, uIn;
    float hh(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){ vec3 n = normalize(d); float y = n.y, e = max(y, 0.);
      vec3 c = mix(uHor, uMid, smoothstep(0., .20, e)); c = mix(c, uZen, smoothstep(.10, .72, e));
      float az = max(dot(normalize(vec3(n.x, 0., n.z)), normalize(vec3(uDir.x, 0., uDir.z))), 0.);
      c += uGlow * exp(-e / uGlowW * 2.6) * pow(az, 2.6) ;
      c += uGlow * vec3(.9, .35, .2) * exp(-pow(e / (uGlowW * .28), 1.1)) * pow(az, 7.) * .7;
      if (uMilky > 0.) { vec3 g = uGal * (uCel * n); vec2 uv = vec2(atan(g.z, g.x) / 6.28318 + .5, asin(clamp(g.y, -1., 1.)) / 3.14159 + .5);
        vec3 m = textureGrad(tM, uv, vec2(.0005, 0.), vec2(0., .0005)).rgb; c += (pow(m, vec3(1.35)) * .070 + m * .006) * vec3(.84, .93, 1.16) * uMilky * uIn * smoothstep(-.02, .30, y); }
      float sd = max(dot(n, uSunDir), 0.); c += uSun * (smoothstep(.99984, .99991, sd) + pow(sd, 1400.) * .10 + pow(sd, 90.) * .016);
      c += (hh(gl_FragCoord.xy) - .5) * .0012;
      gl_FragColor = vec4(max(c, 0.), 1.); }`}),p=new je(new ut(1,48,32),h);p.renderOrder=-10,p.frustumCulled=!1,c.add(p);let u=Jt(n),g=[],x=[],v=[],f=new B(...s.at).normalize(),d=new B(0,1,0).cross(f).normalize(),_=f.clone().cross(d),E=d.clone().multiplyScalar(Math.sin(s.tilt)).addScaledVector(_,Math.cos(s.tilt)),y=f.clone().cross(E),w=new pt().makeBasis(f,E,y),M=w.clone().invert();l.uGal.value.setFromMatrix4(M);let m=new Ye;for(let W=0;W<e;W++){let G=new B;if(W%5<3){let Y=(u()+u()+u()-1.5)*2,k=(u()+u()+u()-1.5)*.26;G.set(Math.cos(k)*Math.cos(Y),Math.sin(k),Math.cos(k)*Math.sin(Y)).applyMatrix4(w)}else{let Y=u()*2-1,k=u()*6.2832,F=Math.sqrt(1-Y*Y);G.set(F*Math.cos(k),Y,F*Math.sin(k))}g.push(G.x,G.y,G.z);let Q=Math.pow(u(),30);v.push(.09+.2*u()*u()+Q*5);let se=u();m.setRGB(...se<.18?[1,.72,.48]:se<.45?[1,.9,.78]:se<.8?[.95,.97,1]:[.68,.8,1]),x.push(m.r,m.g,m.b)}let S=new ht;S.setAttribute("position",new Ge(g,3)),S.setAttribute("color",new Ge(x,3)),S.setAttribute("mag",new Ge(v,1));let R={uT:{value:0},uA:{value:1},uPx:{value:1},uCel:l.uCel,uQuiet:{value:new wt(9,9,9,9)}},T=new Mn(S,new Rt({transparent:!0,depthWrite:!1,blending:Sn,uniforms:R,vertexShader:`attribute vec3 color; attribute float mag; varying vec3 vC; varying float vB; uniform float uT, uA, uPx; uniform mat3 uCel; uniform vec4 uQuiet;
    void main(){ vec3 p = position * uCel; float hz = smoothstep(.0, .22, p.y); float tw = 1. + .32 * sin(uT * (2. + fract(mag * 91.7) * 5.) + mag * 700.) * (1. - hz * .7);
      float s = (.95 + sqrt(mag) * 1.2) * uPx; vec4 q = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(p, 1.); vec2 n = q.xy / max(q.w, .0001), lo = smoothstep(uQuiet.xy - .05, uQuiet.xy, n), hi = 1. - smoothstep(uQuiet.zw, uQuiet.zw + .05, n); vB = mag * uA * tw * hz * hz * (1. - .94 * lo.x * lo.y * hi.x * hi.y); float k = min(vB * 1.5, 3.2); vC = color * k; gl_PointSize = s * 1.6; q.z = q.w * .999999; gl_Position = q; }`,fragmentShader:"varying vec3 vC; varying float vB; void main(){ vec2 q = gl_PointCoord - .5; float r = length(q) * 2.; float a = exp(-r * r * 4.2); gl_FragColor = vec4(vC * a, 1.); }"}));T.renderOrder=-9,T.frustumCulled=!1,c.add(T);let D=new B(...r).normalize(),U=null,P={uSpan:{value:0},uA:{value:0},uPole:{value:D}};function L(){let W=t?2400:3400,G=t?24:44,Q=[],se=[],Y=[],k=Jt(77),F=D,X=new B(1,0,0).cross(F).normalize(),ie=F.clone().cross(X);for(let j=0;j<W;j++){let fe=Math.acos(1-Math.pow(k(),.86)*1.62),De=k()*6.2832,Ie=Math.sin(fe),Be=F.clone().multiplyScalar(Math.cos(fe)).addScaledVector(X,Ie*Math.cos(De)).addScaledVector(ie,Ie*Math.sin(De)),$e=.1+Math.pow(k(),4)*1.15,oe=k(),Me=oe<.22?[1,.64,.36]:oe<.5?[1,.88,.72]:oe<.78?[.92,.95,1]:[.58,.74,1];for(let Te=0;Te<G;Te++)for(let Z of[Te,Te+1])Q.push(Be.x,Be.y,Be.z),se.push(Z/G),Y.push(Me[0]*$e,Me[1]*$e,Me[2]*$e)}let ae=new ht;ae.setAttribute("position",new Ge(Q,3)),ae.setAttribute("aT",new Ge(se,1)),ae.setAttribute("color",new Ge(Y,3)),U=new vr(ae,new Rt({transparent:!0,depthWrite:!1,blending:Sn,uniforms:P,vertexShader:`attribute float aT; attribute vec3 color; varying vec3 vC; uniform float uSpan, uA; uniform vec3 uPole;
      void main(){ float a = -uSpan * aT, c = cos(a), s = sin(a); vec3 p = position * c + cross(uPole, position) * s + uPole * dot(uPole, position) * (1. - c);
        vC = color * uA * smoothstep(0., .16, p.y) * (.35 + .65 * (1. - aT)); gl_Position = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(p, 1.); gl_Position.z = gl_Position.w * .999999; }`,fragmentShader:"varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.); }"})),U.renderOrder=-8,U.frustumCulled=!1,c.add(U)}let N={},V=new yn,O=new pt;return{root:c,pole:D,U:l,cur:N,hour(W,G=W,Q=0){R.uQuiet.value.set(9,9,9,9);let se=Sd[W],Y=Sd[G],k=F=>Array.isArray(se[F])?se[F].map((X,ie)=>X+(Y[F][ie]-X)*Q):se[F]+(Y[F]-se[F])*Q;l.uZen.value.set(...k("zen")),l.uMid.value.set(...k("mid")),l.uHor.value.set(...k("hor")),l.uGlow.value.set(...k("glow")),l.uGlowW.value=k("glowW"),l.uMilky.value=k("milky"),l.uSun.value.set(...k("sun")),R.uA.value=N.stars=k("stars"),N.fog=k("fog"),T.visible=R.uA.value>.01},time(W,G){Js.value=Js.from<0?0:o?1:Math.min(1,(performance.now()-Js.from)/1400),R.uT.value=o?0:W,R.uPx.value=G},quiet(W){let G=innerWidth,Q=document.getElementById("film")?.clientHeight||innerHeight;W.width&&R.uQuiet.value.set(W.left/G*2-1.02,1-W.bottom/Q*2,W.right/G*2-1,1-W.top/Q*2)},turn(W){O.makeRotationFromQuaternion(V.setFromAxisAngle(D,W)),l.uCel.value.setFromMatrix4(O)},trail(W,G){G>.001&&!U&&L(),U&&(U.visible=G>.001,P.uSpan.value=W,P.uA.value=G),R.uA.value=N.stars*(1-Math.min(1,G*.85)),T.visible=R.uA.value>.01},glowAt(W,G){l.uDir.value.set(W,0,G).normalize()},sunAt(W){l.uSunDir.value.copy(W).normalize()}}}var an=46.5,Ft=33.5,Tn=21.5,Hn=-8*St,bn=104*St,Pt=11.5,Hi=Math.sqrt(an*an-(Ft-Pt)**2);function cl(i,e){let t=Math.hypot(i,e),n=Math.atan2(e,i),s=104+26*(Ln(Math.cos(n)*2.2+9,Math.sin(n)*2.2+4,3)-.5)*2,r=Math.max(0,t-s);if(r===0)return 0;let o=-300*(1-Math.exp(-r/330))-.02*Math.min(r,1500);return o+=lt(0,260,r)*120*($c(i/420+3,e/420+7,6)-.36)+lt(0,60,r)*9*(Ln(i/34,e/34,4)-.5),o+=lt(1300,5200,t)*620*Math.pow($c(i/2300+1.3,e/2300+5.1,6),1.6),o}function jx(i){let e=i?220:420,t=i?130:230,n=[],s=[],r=[];for(let l=0;l<=t;l++){let h=l/t,p=h<.3?Se(0,150,h/.3):150*Math.pow(9e3/150,(h-.3)/.7);for(let u=0;u<e;u++){let g=u/e*6.28318,x=Math.cos(g)*p,v=Math.sin(g)*p,f=cl(x,v);n.push(x,f,v);let d=.8+.4*Ln(x/160,v/160,4),_=Ln(x/900+5,v/900,3);r.push(.4*d+.04*_,.262*d,.175*d-.03*_)}}for(let l=0;l<t;l++)for(let h=0;h<e;h++){let p=l*e+h,u=l*e+(h+1)%e,g=p+e,x=u+e;s.push(p,u,g,u,x,g)}let o=new ht;o.setAttribute("position",new Ge(n,3)),o.setAttribute("color",new Ge(r,3)),o.setIndex(s),o.computeVertexNormals();let a=new Xe({vertexColors:!0,roughness:.96,metalness:0,envMapIntensity:.7});a.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; ${en}
      float gr(vec2 p){ return ${i?"n2(p * .5) * .6 + n2(p * 2.1) * .3":"fbm2(p * .32) * .9 + n2(p * 2.6) * .22 + pow(n2(p * 1.15 + 40.), 7.) * .9"}; }`).replace("#include <color_fragment>",`#include <color_fragment>
        float rr = length(vW.xz); float ro = smoothstep(.45, .8, fbm2(vW.xz * .045)); diffuseColor.rgb *= .72 + .62 * ro; diffuseColor.rgb *= .84 + .32 * n2(vW.xz * 3.1);
        float lot = smoothstep(80., 74., rr + 4. * n2(vW.xz * .12)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.30, .245, .20) * (.82 + .3 * n2(vW.xz * .7)), lot * .8);
        float tr = abs(rr - 62.) ; float ruts = smoothstep(.5, .1, abs(tr - 1.1)) * lot; diffuseColor.rgb *= 1. - .3 * ruts * n2(vW.xz * .4);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        { float dist = length(vViewPosition); float k = 1. / (1. + dist * .004); float e = .12 + dist * .0012; float h0 = gr(vW.xz), hx = gr(vW.xz + vec2(e, 0.)), hz = gr(vW.xz + vec2(0., e)); float rough = mix(1., .22, smoothstep(84., 70., length(vW.xz)));
          normal = normalize(normal + (viewMatrix * vec4(-(hx - h0) / e, 0., -(hz - h0) / e, 0.)).xyz * k * rough * .9); }`)};let c=new je(o,a);return c.receiveShadow=!0,c}function Ed(i,e){let t=[],n=[],s=[],r=[],o=[];for(let l=0;l<=13;l++)t.push(-90+l/13*(90-Math.asin(Tn/i)/St));for(let l=1;l<=14;l++)t.push(Se(-Math.asin(Tn/i)/St,Math.asin(Tn/i)/St,l/14));for(let l=1;l<=13;l++)t.push(Se(Math.asin(Tn/i)/St,90,l/13));for(let l=0;l<=14;l++)n.push(Se(-90,-8,l/14));for(let l=1;l<=44;l++)n.push(Se(-8,104,l/44));for(let l=1;l<=40;l++)n.push(Se(104,270,l/40));let a=(l,h)=>{let p=i*Math.sin(l*St),u=i*Math.cos(l*St),g=Ft+u*Math.sin(h*St),x=u*Math.cos(h*St);if(g<Pt){let v=Math.hypot(p,x)||1,f=Math.sqrt(i*i-(Ft-Pt)**2);v<f&&(p*=f/v,x*=f/v),g=Pt}return[p,g,x]};for(let l=0;l<t.length-1;l++)for(let h=0;h<n.length-1;h++){let p=(t[l]+t[l+1])/2,u=(n[h]+n[h+1])/2;if(Math.abs(i*Math.sin(p*St))<Tn&&u>-8&&u<104)continue;let g=[[t[l],n[h]],[t[l+1],n[h]],[t[l+1],n[h+1]],[t[l],n[h+1]]],x=g.map(([f,d])=>a(f,d));if(x.every(f=>f[1]<=Pt+1e-6))continue;let v=e?[0,2,1,0,3,2]:[0,1,2,0,2,3];for(let f of v){let d=x[f],_=[d[0],d[1]-Ft,d[2]].map(E=>E/i*(e?-1:1));s.push(...d),o.push(..._),r.push(g[f][0]*St*i,g[f][1]*St*i)}}let c=new ht;return c.setAttribute("position",new Ge(s,3)),c.setAttribute("normal",new Ge(o,3)),c.setAttribute("uv",new Ge(r,2)),c}var $s=(i,e)=>Math.sqrt(Math.max(0,i*i-(e-Ft)**2));function bd(i){let{renderer:e,low:t}=i,n=new zt;n.fog=new Un(0,22e-5);let s=cs({renderer:e,low:t,still:i.still,dry:i.dirty,stars:t?12e3:3e4,galaxy:{at:[-.42,.42,-1],tilt:.98},pole:[-.12,.44,1]});n.add(s.root),n.add(jx(t));let r=Zs({color:13225168,metalness:.55,roughness:.42,envMapIntensity:1.25},{panel:[2.6,5.2],seam:.05,tone:.16,dust:.22}),o=Zs({color:14080218,metalness:.5,roughness:.4,envMapIntensity:1.25},{panel:[3.6,6],seam:.06,tone:.1,dust:.2}),a=Zs({color:7170664,metalness:.35,roughness:.66,envMapIntensity:.35},{panel:[2.6,2.6],seam:.09,tone:.3,dust:.1}),c=new Xe({color:9277846,metalness:.7,roughness:.45,envMapIntensity:.9}),l=new Xe({color:3487546,metalness:.6,roughness:.55,envMapIntensity:.6}),h=new Xe({color:10688026,metalness:.25,roughness:.5,envMapIntensity:.7}),p=new Xe({color:14473940,metalness:.15,roughness:.5}),u=Zs({color:10130572,metalness:0,roughness:.92,envMapIntensity:.8},{panel:[4.4,3.4],seam:.04,tone:.16,dust:.5}),g=new Wt({color:new Ye(9,5.4,2.4)}),x=new Wt({color:new Ye(10,.5,.25)}),v=new Wt({color:new Ye(5,4.6,4)}),f=(Z,z,J,$=!0,me=!0)=>{let Ee=new je(z,J);return Ee.castShadow=$,Ee.receiveShadow=me,Z.add(Ee),Ee},d=new at;n.add(d);{let Z=new Dt(43.6,44.2,9.4,96,1,!0);{let ce=Z.attributes.uv;for(let he=0;he<ce.count;he++)ce.setXY(he,ce.getX(he)*275,ce.getY(he)*9.4)}Z.translate(0,4.7,0),f(d,Z,u);let z=new ns(39.5,47.2,96);z.rotateX(-Math.PI/2),z.translate(0,9.9,0),f(d,Ne([z,new Dt(47.2,47.2,.5,96,1,!0).translate(0,9.65,0),new ns(43.6,47.2,96).rotateX(Math.PI/2).translate(0,9.4,0)]),u);let J=[],$=[],me=[],Ee=[],te=[];for(let ce=0;ce<48;ce++){let he=ce/48*6.28318;J.push(ct(Math.sin(he)*44,4.7,Math.cos(he)*44,0,he)),te.push(ct(Math.sin(he)*45.4,8.6,Math.cos(he)*45.4,0,he))}d.add(Object.assign(ft(de(.9,9.4,.9),u,J),{castShadow:!0,receiveShadow:!0})),d.add(ft(de(.35,1.5,3),u,te));for(let ce=0;ce<48;ce++){let he=(ce+.5)/48*6.28318;ce%3!==1&&!(he>.2&&he<.62)&&$.push(ct(Math.sin(he)*43.85,6.2,Math.cos(he)*43.85,0,he)),ce%4===0&&me.push(ct(Math.sin(he)*47.1,10.9,Math.cos(he)*47.1,0,he))}d.add(ft(de(1.7,1.1,.25),g,$.filter((ce,he)=>he%5<2))),d.add(ft(de(1.7,1.1,.25),l,$.filter((ce,he)=>he%5>=2))),d.add(ft(new ut(.16,8,6),x,me));for(let ce=0;ce<150;ce++){let he=ce/150*6.28318;Ee.push(ct(Math.sin(he)*47,10.5,Math.cos(he)*47,0,he))}d.add(ft(de(.07,1.2,.07),c,Ee));for(let ce of[10.55,11.1]){let he=new on(47,.04,5,160);he.rotateX(Math.PI/2),he.translate(0,ce,0),f(d,he,c,!1,!1)}let C=[],ve=[],xe=[];for(let ce=0;ce<36;ce++){let he=ce/36*6.28318,ue=Hi+.4;C.push(ct(Math.sin(he)*ue,0,Math.cos(he)*ue,0,he));for(let le of[-.0165,.0165])ve.push([he+le,ue]);xe.push(ct(Math.sin(he+.087)*(ue-1.4),10.7,Math.cos(he+.087)*(ue-1.4),0,he+.087))}{let ce=new Fn;ce.moveTo(-1.5,10.86),ce.lineTo(1.5,10.86),ce.lineTo(1.22,10.12),ce.lineTo(.5,9.94),ce.lineTo(-.5,9.94),ce.lineTo(-1.22,10.12),ce.closePath();let he=[];for(let Pe of[-.62,.5])he.push(new yi(ce,{depth:.12,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1}).translate(0,0,Pe));he.push(de(.34,.5,1,0,10.4,0),de(3.3,.12,1.7,0,9.98,0),de(.7,.55,.6,1.95,10.3,.1));let ue=Ne(he);d.add(Object.assign(ft(ue,h,C),{castShadow:!0,receiveShadow:!0}));let le=[];for(let Pe of[-1.2,-.68,.68,1.2,0])le.push(dt(.05,.05,.06,8).rotateX(Math.PI/2).translate(Pe,10.32+(Pe?.32:0),.65));for(let Pe of[-.68,.68])le.push(dt(.13,.13,.12,16).rotateX(Math.PI/2).translate(Pe,10.68,.66));d.add(ft(Ne(le),p,C))}let Ve=Ne([new Dt(.55,.55,.62,40).rotateX(Math.PI/2),new on(.5,.05,8,40).translate(0,0,.31)]),_e=[];for(let ce=0;ce<6;ce++){let he=ce*1.0472;_e.push(dt(.085,.085,.03,12).rotateX(Math.PI/2).translate(Math.cos(he)*.32,Math.sin(he)*.32,.325))}let tt=[ft(Ve,c,ve.map(()=>ct(0,0,0))),ft(Ne(_e),l,ve.map(()=>ct(0,0,0)))];tt.forEach(ce=>{ce.frustumCulled=!1,d.add(ce)}),d.userData.roll=ce=>{let he=new pt,ue=new pt().makeRotationZ(-ce*Hi/.55);ve.forEach(([le,Pe],qe)=>{he.copy(ct(Math.sin(le)*Pe,10.72,Math.cos(le)*Pe,0,le)).multiply(ue),tt.forEach(H=>H.setMatrixAt(qe,he))}),tt.forEach(le=>{le.instanceMatrix.needsUpdate=!0})},d.userData.roll(0),d.add(ft(de(3.4,.16,.1),g,xe));let we=new at;we.rotation.y=.41,d.add(we),f(we,Ne([de(.8,7.4,1.4,-4.9,3.7,44.5),de(.8,7.4,1.4,4.9,3.7,44.5),de(10.6,.9,1.6,0,7.8,44.5)]),l),f(we,de(9,3.4,.2,0,5.7,44.5),r),f(we,de(9,4,.1,0,2,44.1),new Wt({color:new Ye(2.9,1.65,.72)}),!1,!1),f(we,Ne([de(.12,4,.2,-1.5,2,44.2),de(.12,4,.2,1.5,2,44.2),de(1.1,2.1,.2,-3.1,1.05,44.25),de(1.6,1.1,.2,2.9,.55,44.25)]),l);for(let ce of[-5.6,5.6])f(we,de(.4,.25,.4,ce,6.6,45.6),g,!1,!1);let be=new zs(16756838,1500,60,.85,.9,1.6);be.position.set(0,4.5,43),be.target.position.set(0,0,58),we.add(be,be.target);let I=new Xe({color:13706012,roughness:.8}),b=new Xe({color:1776672,roughness:.9}),K=new Xe({color:12158304,roughness:.7}),ye=new at;ye.position.set(1.2,0,50.5),ye.rotation.y=2.75,we.add(ye),f(ye,Ne([new rn(.1,.72,4,10).translate(-.12,.45,0),new rn(.1,.72,4,10).translate(.12,.45,0),de(.16,.1,.32,-.12,.05,.06),de(.16,.1,.32,.12,.05,.06)]),b);{let ce=new rn(.21,.42,6,14);ce.scale(1.05,1,.72),ce.translate(0,1.16,0);let he=ue=>{let le=new rn(.065,.5,4,8);return le.rotateZ(ue*.16),le.translate(ue*.3,1.13,.02),le};f(ye,Ne([ce,he(1),he(-1)]),I)}f(ye,new ut(.115,16,12).translate(0,1.6,.02),K);{let ce=new ut(.145,16,10,0,6.3,0,1.75);ce.rotateX(-.45),ce.translate(0,1.645,-.01),f(ye,ce,p)}f(ye,new ut(.035,8,6).translate(0,1.71,.13),v,!1,!1),d.userData.man=ye;let ge=ye.clone();ge.position.set(Math.sin(-.075)*44.9,9.92,Math.cos(-.075)*44.9),ge.rotation.y=2.5,d.add(ge)}{let Z=new at;n.add(Z);let z=[],J=[],$=[];z.push(de(34,7,15,66,3.5,6,.32),de(15,10.5,13,78,5.2,-8,.32),de(11,5,11,56,2.5,-26,.5));for(let we=0;we<9;we++)J.push(ct(66+(we-4)*3.5*Math.cos(.32)+7.6*Math.sin(.32),4.1,6-(we-4)*3.5*Math.sin(.32)+7.6*Math.cos(.32),0,.32));for(let we of z){let be=we.attributes.uv,I=we.attributes.position;for(let b=0;b<be.count;b++)be.setXY(b,I.getX(b)+I.getZ(b),I.getY(b))}f(Z,Ne(z),u),Z.add(ft(de(1.9,1.3,.2),g,J.filter((we,be)=>[0,1,3,6,7].includes(be)))),Z.add(ft(de(1.9,1.3,.2),l,J.filter((we,be)=>![0,1,3,6,7].includes(be)))),$.push(de(12,2.6,2.4,-61,1.3,22,1.1),de(12,2.6,2.4,-61,3.95,22,1.1),de(6,2.6,2.4,-66,1.3,33,.9)),f(Z,Ne($),h),f(Z,Ne([de(12,2.6,2.4,-57,1.3,30,1.18),de(6,2.6,2.4,47,1.3,40,.2)]),p);let me=[],Ee=[];for(let[we,be]of[[-70,40],[-30,74],[28,80],[70,44],[86,0],[-84,-8],[0,-84],[52,-66],[-52,-66]]){me.push(dt(.09,.15,9,6,we,4.5,be));let I=Math.atan2(-we,-be);me.push(de(.12,.12,1.6,we+Math.sin(I)*.8,9,be+Math.cos(I)*.8,I)),Ee.push(ct(we+Math.sin(I)*1.5,8.88,be+Math.cos(I)*1.5))}f(Z,Ne(me),l),Z.add(ft(new ut(.2,8,6),g,Ee));let te=(we,be,I,b)=>{let K=new at;K.position.set(we,0,be),K.rotation.y=I,Z.add(K),f(K,Ne([de(1.8,.7,5.1,0,.85,0),de(1.65,.75,1.9,0,1.5,.35)]),b);let ye=[];for(let ge of[-.85,.85])for(let ce of[-1.6,1.6]){let he=new Dt(.4,.4,.28,14);he.rotateZ(Math.PI/2),he.translate(ge,.4,ce),ye.push(he)}return f(K,Ne(ye),l),f(K,Ne([de(.3,.16,.06,-.6,.95,2.57),de(.3,.16,.06,.6,.95,2.57)]),v,!1,!1),f(K,Ne([de(.3,.14,.06,-.65,.95,-2.57),de(.3,.14,.06,.65,.95,-2.57)]),x,!1,!1),K};te(30,57,-.7,p),te(36,54,-.6,h),te(-44,50,2.1,p);let C=new at;C.position.set(-58,0,2),C.rotation.y=.9,Z.add(C);let ve=[de(2.6,1.4,9,0,1.4,0),de(2.4,2,2.2,0,3,3.2)];f(C,Ne(ve),h);let xe=[],Ve=[0,3,-2],_e=[0,38,12];for(let[we,be]of[[-.6,0],[.6,0],[0,.9]])xe.push(bt([Ve[0]+we,Ve[1]+be,Ve[2]],[_e[0]+we*.4,_e[1]+be*.4,_e[2]],.13));for(let we=0;we<22;we++){let be=we/22,I=(we+1)/22,b=(K,ye,ge)=>[ye*(1-.6*K),Se(Ve[1],_e[1],K)+ge*(1-.6*K),Se(Ve[2],_e[2],K)];xe.push(bt(b(be,-.6,0),b(I,.6,0),.07),bt(b(be,.6,0),b(I,0,.9),.07),bt(b(be,0,.9),b(I,-.6,0),.07))}xe.push(bt(_e,[0,20,12],.05)),f(C,Ne(xe),p);let tt=f(C,new ut(.3,8,6).translate(..._e),x,!1,!1);tt.position.y=.6}let _=Z=>{let z=2.62+Z*3.4,J=104+Z*900;return[Math.cos(z)*J,Math.sin(z)*J]};{let Z=[],z=[],J=[];for(let Ee=0;Ee<=220;Ee++){let te=Ee/220,[C,ve]=_(te),[xe,Ve]=_(te+.002),_e=Math.hypot(xe-C,Ve-ve),tt=-(Ve-ve)/_e,we=(xe-C)/_e;for(let be of[-3,3]){let I=C+tt*be,b=ve+we*be;Z.push(I,Math.max(cl(I,b),cl(C,ve))+.9,b),z.push(0,1,0)}if(Ee<220){let be=Ee*2;J.push(be,be+1,be+2,be+1,be+3,be+2,be,be+2,be+1,be+1,be+2,be+3)}}let me=new ht;me.setAttribute("position",new Ge(Z,3)),me.setAttribute("normal",new Ge(z,3)),me.setIndex(J),f(n,me,new Xe({color:4864558,roughness:1}),!1)}let E=new at;n.add(E),f(E,Ne([new ut(.5,8,6).translate(-.8,1,0),new ut(.5,8,6).translate(.8,1,0)]),v,!1,!1);let y=new at;n.add(y),f(y,Ed(an,!1),r),f(y,Ed(an-1.3,!0),a);{let Z=new Dt(Hi+1.1,Hi+1.1,.9,128,1,!1);Z.translate(0,Pt+.2,0);let z=Z.attributes.uv;for(let me=0;me<z.count;me++)z.setXY(me,z.getX(me)*265,z.getY(me));f(y,Z,o);let J=[];for(let me=0;me<180;me++){let Ee=me/180*6.28318,te=Hi+1.12;J.push(ct(Math.sin(Ee)*te,Pt+(me%5?.02:.12),Math.cos(Ee)*te,0,Ee,0,1,me%5?1:1.7,1))}y.add(ft(de(.07,.32,.03),h,J));let $=new Dt(Hi+.75,Hi+.75,.16,160,1,!1);$.translate(0,Pt-.15,0),f(y,$,c)}let w=(Z,z)=>[Ft+z*Math.sin(Z),z*Math.cos(Z)];{let Z=[];for(let te of[-1,1]){let C=te*Tn,ve=te*(Tn+1.7);Z.push(zn(Math.min(C,ve),Math.max(C,ve),39.4,47.4,Hn-.03,bn+.04,60,Ft))}{let[te,C]=w(Hn,44.5);Z.push(de(2*Tn+3.4,2.4,5.6,0,te-1.2,C))}{let[te,C]=w(bn,44),ve=de(2*Tn+3.4,5.6,2,0,0,0);ve.rotateX(-(bn-Math.PI/2)),ve.translate(0,te,C-.8),Z.push(ve)}f(y,Ne(Z),o);let z=[];for(let te of[25.5,29.5,33.5,37,40.2,42.8])for(let C of[-1,1]){let ve=Math.sqrt(an*an-te*te),xe=-Math.asin(Ct((Ft-Pt-1)/ve)),Ve=C*te;z.push(zn(Ve-.14,Ve+.14,ve-.1,ve+.42,xe,Math.PI-xe,56,Ft))}for(let te of[-15,-7.5,0,7.5,15]){let C=Math.sqrt(an*an-te*te),ve=-Math.asin((Ft-Pt-1)/C);z.push(zn(te-.14,te+.14,C-.1,C+.42,bn+.03,Math.PI-ve,34,Ft),zn(te-.14,te+.14,C-.1,C+.42,ve,Hn-.02,10,Ft))}f(y,Ne(z),o);let J=[];for(let te of[24,29,34,38.5])for(let C of[-1,1]){let ve=Math.sqrt((an-1.3)**2-te*te),xe=-Math.asin(Ct((Ft-Pt)/ve));J.push(zn(C*te-.35,C*te+.35,ve-2.1,ve,xe,Math.PI-xe,44,Ft))}for(let te of[-18,-9,0,9,18]){let C=Math.sqrt((an-1.3)**2-te*te),ve=-Math.asin((Ft-Pt)/C);J.push(zn(te-.35,te+.35,C-2.1,C,bn+.06,Math.PI-ve,30,Ft))}for(let te of[22,34,46,57]){let C=$s(an-1.3,te)-1.2,ve=new on(C,.28,6,80,6.2832-1.35);ve.rotateX(-Math.PI/2),ve.rotateY(-Math.PI/2+.675+0),ve.translate(0,te,0),J.push(ve)}f(y,Ne(J),l);let $=[],me=[],Ee=[];for(let[te,C,ve]of[[Pt+1.4,0,6.2832],[Ft-7.6,.62,5.66],[Ft+13,.86,5.42],[Ft+29,1.15,5.13]]){let xe=$s(an,te),Ve=Math.round((ve-C)*xe/2.2),_e=new ns(xe-.6,xe+1.5,120,1,0,ve-C);_e.rotateX(-Math.PI/2),_e.rotateY(-Math.PI/2+C),_e.translate(0,te,0);let tt=_e.clone();{let we=tt.index.array;for(let be=0;be<we.length;be+=3){let I=we[be];we[be]=we[be+1],we[be+1]=I}}tt.translate(0,-.18,0);{let we=tt.attributes.normal;for(let be=0;be<we.count;be++)we.setY(be,-1)}$.push(_e,tt);for(let we=0;we<=Ve;we++){let be=C+(ve-C)*(we/Ve);me.push(ct(Math.sin(be)*(xe+1.4),te+.55,Math.cos(be)*(xe+1.4),0,be))}for(let we of[.6,1.1]){let be=new on(xe+1.4,.035,4,130,ve-C);be.rotateX(-Math.PI/2),be.rotateY(-Math.PI/2+C),be.translate(0,te+we,0),Ee.push(be)}}f(y,Ne($),c),y.add(ft(de(.06,1.15,.06),c,me)),f(y,Ne(Ee),c,!1,!1)}{let Z=[],z=[],J=[],$=[];for(let Ee=0;Ee<44;Ee++){let te=Ee/44*6.28318,C=19.4,ve=$s(an,C)-.05,xe=Math.asin((Ft-C)/an);Z.push(ct(Math.sin(te)*ve,C,Math.cos(te)*ve,xe,te));for(let Ve=0;Ve<7;Ve++){let _e=16.4+Ve*1,tt=$s(an,_e)+.3;z.push(ct(Math.sin(te)*tt,_e,Math.cos(te)*tt,xe+.55,te))}Ee*7%11<3&&J.push(ct(Math.sin(te)*(ve+.17),C,Math.cos(te)*(ve+.17),xe,te))}y.add(ft(de(4.7,7.6,.5),l,Z)),y.add(ft(de(4.4,.72,.12),r,z)),y.add(ft(de(4.2,7,.3),new Wt({color:new Ye(.85,.42,.16)}),J));for(let Ee=0;Ee<26;Ee++){let te=.9+Ee/25*4.48,C=Ft+14.4,ve=$s(an,C)+1.4;Ee%3===0&&$.push(ct(Math.sin(te)*ve,C,Math.cos(te)*ve))}for(let Ee of[-1,1])for(let te=0;te<9;te++){let[C,ve]=w(Se(Hn+.1,bn-.1,te/8),47.8);$.push(ct(Ee*(Tn+.9),C,ve))}y.add(ft(new ut(.17,8,6),x,$))}let M=[-1,1].map(Z=>{let z=new at;y.add(z);let J=Z<0?-Tn-.6:.06,$=Z<0?-.06:Tn+.6,me=[zn(J,$,47.6,48.3,Hn-.05,bn+.03,64,Ft)],Ee=[];for(let xe=0;xe<=5;xe++){let Ve=Se(J+.2,$-.2,xe/5);Ee.push(zn(Ve-.2,Ve+.2,48.3,49,Hn-.05,bn+.03,56,Ft))}for(let xe=0;xe<=12;xe++){let Ve=Se(Hn-.04,bn+.02,xe/12),_e=de(Tn+.4,.34,.5);_e.rotateX(-Ve);let[tt,we]=w(Ve,48.55);_e.translate((J+$)/2,tt,we),Ee.push(_e)}f(z,Ne(me),o),f(z,Ne(Ee),r);let te=[],C=Z<0?$:J;for(let xe=0;xe<15;xe++){let[Ve,_e]=w(Se(Hn,bn,xe/14),49.15);te.push(ct(C+Z*.25,Ve,_e))}z.add(ft(new ut(.15,8,6),x,te));let ve=[];for(let xe=0;xe<=5;xe++){let Ve=Se(J+.6,$-.6,xe/5);ve.push(zn(Ve-.15,Ve+.15,46.9,47.6,Hn-.03,bn,40,Ft))}return f(z,Ne(ve),l),z.userData.s=Z,z}),m=new at;y.add(m);{let Z=new Qi(Hi,72).rotateX(-Math.PI/2).translate(0,Pt+.1,0),z=Z.attributes.uv,J=Z.attributes.position;for(let $=0;$<z.count;$++)z.setXY($,J.getX($),J.getZ($));f(m,Z,Zs({color:5132374,metalness:.25,roughness:.55,envMapIntensity:.4},{panel:[6.5,6.5],seam:.07,tone:.12,dust:.15}),!1)}let S=31,R=new at;R.position.set(0,S,-2),m.add(R);let T=52;R.rotation.x=(90-T)*St;{let Z=[];for(let $ of[-1,1]){for(let[me,Ee]of[[-13,-3],[13,3],[-5,-3],[5,3]])Z.push(bt([$*21,Pt,me],[$*19.5,S-1,Ee*.8],.9));Z.push(de(3.2,3.2,9,$*19.8,S-1,0),de(4,1.4,30,$*21,Pt+.8,0));for(let me=0;me<4;me++)Z.push(bt([$*20.8,Pt+3+me*4,-11+me*2.2],[$*20.8,Pt+3+me*4,11-me*2.2],.35))}let z=new on(23,.5,8,90);z.rotateX(Math.PI/2),z.translate(0,Pt+.5,0),Z.push(z);let J=new at;J.position.z=-2,m.add(J),f(J,Ne(Z),p)}{let Z=[];for(let te of[-15.5,14.1])Z.push(zn(te,te+1.4,16.5,19.4,-205*St,25*St,56),zn(te+.45,te+.95,8.5,16.5,-200*St,20*St,40));for(let te=0;te<7;te++){let C=(-195+te*34)*St;Z.push(bt([-14.8,18*Math.sin(C),18*Math.cos(C)],[14.8,18*Math.sin(C),18*Math.cos(C)],.6))}f(R,Ne(Z),h);let z=[],J=-9;for(let te of[19.9,13,6]){let C=new on(te,.34,6,72);C.rotateX(Math.PI/2),z.push(C.clone().translate(0,J-.9+te*te/138,0),C.translate(0,J-4.4,0))}for(let te=0;te<24;te++){let C=te/24*6.28318,ve=(te+.5)/24*6.28318,xe=(Ve,_e,tt)=>[Math.cos(_e)*Ve,tt,Math.sin(_e)*Ve];z.push(bt(xe(6,C,J-4.4),xe(19.9,C,J-4.4),.28),bt(xe(6,C,J-.7),xe(19.9,C,J+1.9),.24),bt(xe(19.9,C,J+1.9),xe(19.9,ve,J-4.4),.22),bt(xe(19.9,ve,J-4.4),xe(19.9,C+.2618,J+1.9),.22),bt(xe(13,C,J+.3),xe(13,ve,J-4.4),.2),bt(xe(6,C,J-.7),xe(13,C,J-4.4),.2))}f(R,Ne(z),c);let $=[],me=27,Ee=(te,C,ve)=>{let xe=new on(te,ve,8,60);return xe.rotateX(Math.PI/2),xe.translate(0,C,0)};for(let te of[3,11,19,27])$.push(Ee(Se(20.4,12,(te+7)/34),te,.34));for(let te=0;te<6;te++){let C=te/6*6.28318+.5236,ve=[-7,3,11,19,27];for(let xe=0;xe<4;xe++){let Ve=Se(20.4,12,(ve[xe]+7)/34),_e=Se(20.4,12,(ve[xe+1]+7)/34),tt=(we,be,I)=>[Math.cos(be)*we,I,Math.sin(be)*we];$.push(bt(tt(Ve,C,ve[xe]),tt(_e,C,ve[xe+1]),.46)),xe===3&&te>3||$.push(bt(tt(Ve,C,ve[xe]),tt(_e,C+1.0472,ve[xe+1]),.2),bt(tt(Ve,C+1.0472,ve[xe]),tt(_e,C,ve[xe+1]),.2))}$.push(bt([Math.cos(C)*12,me,Math.sin(C)*12],[Math.cos(C)*2.2,me-1,Math.sin(C)*2.2],.22))}$.push(dt(2.3,2.3,2.6,24,0,me-.6,0)),f(R,Ne($),p)}let D=798,U=[];{let z=[];for(let J=-20;J<=20;J++)for(let $=-20;$<=20;$++){let me=1.262*(J+$/2),Ee=1.262*$*.8660254,te=Math.hypot(me,Ee);te>5.4&&z.push([me,Ee,te])}z.sort((J,$)=>J[2]-$[2]),U.push(...z.slice(0,D))}let P=null,L=new Dt(.705,.705,.14,6),N=new Xe({color:15922422,metalness:1,roughness:.045,envMapIntensity:1.5}),V={value:1};N.onBeforeCompile=Z=>{Z.uniforms.uFit=V,Z.vertexShader=Z.vertexShader.replace("#include <common>",`#include <common>
uniform float uFit; attribute float aD;`).replace("#include <project_vertex>","float k = clamp(uFit * 2.2 - aD * 1.2, 0., 1.); k = 1. - pow(1. - k, 3.); transformed.xz *= smoothstep(0., .25, k); vec4 mvPosition = instanceMatrix * vec4(transformed, 1.); mvPosition.y += (1. - k) * (9. + 5. * aD); mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;")};{let Z=Jt(12),z=[],J=U.map(([me,Ee,te])=>{z.push(Ct(te/19.8*.75+Z()*.25));let C=me/69,ve=Ee/69;return ct(me,-9+te*te/138,Ee,-Math.atan(ve)*-1+(Z()-.5)*.012,0,Math.atan(C)*1+(Z()-.5)*.012)});L.setAttribute("aD",new Pi(new Float32Array(z),1));let $=ft(L,N,J);$.receiveShadow=!1,$.frustumCulled=!1,R.add($),P=$}let O=[];{let Z=[],z=[],J=[];for(let te=0;te<12;te++){let C=te/12*6.28318+.2,ve=36.5;Z.push(ct(Math.sin(C)*ve,Pt+6,Math.cos(C)*ve,.4,C+Math.PI)),z.push(dt(.1,.14,6,6,Math.sin(C)*ve,Pt+3,Math.cos(C)*ve))}for(let te=0;te<30;te++){let C=te/30*6.28318,ve=$s(an-1.3,34)-2;(Math.abs(Math.sin(C)*ve)>23||Math.cos(C)<0)&&J.push(ct(Math.sin(C)*ve,34.7,Math.cos(C)*ve))}m.add(ft(de(1.5,.7,.15),g,Z)),f(m,Ne(z),l),m.add(ft(new ut(.22,8,6),x,J));let $=[];for(let te=0;te<5;te++)for(let C=0;C<6;C++){let ve=-31+te*2.6,xe=14;$.push(de(.1,2.2,.1,ve,Pt+1.1+C*2.2,xe),de(.1,2.2,.1,ve,Pt+1.1+C*2.2,xe+2)),te<4&&$.push(de(2.6,.08,2,ve+1.3,Pt+(C+1)*2.2,xe+1),de(2.6,.06,.06,ve+1.3,Pt+(C+1)*2.2+1,xe))}f(m,Ne($),c);let me=Ne([new rn(.2,1,4,8).translate(0,.72,0),new ut(.15,10,8).translate(0,1.6,0)]),Ee=[[-9,23],[-7.6,23.8],[8,27],[16,24],[24,14],[-27,8],[3,30]].map(([te,C],ve)=>ct(te,Pt+.1,C,0,ve));Ee.push(ct(-28.5,Pt+6.7,15),ct(-25,Pt+11.1,15)),m.add(ft(me,new Xe({color:13706012,roughness:.8}),Ee))}let W=new at;m.add(W);{let Z=[],z=[];z.push(de(44,1.6,1.8,0,66,-13)),f(m,Ne(z),h),Z.push(de(.08,18,.08,0,-9,0),de(.9,.9,.9,0,-18,0)),f(W,Ne(Z),l),W.position.set(13,65,-13)}let G=new $n(16753502,2500,130,1.75);G.position.set(-20,25,20);let Q=new $n(16765606,2300,140,1.75);Q.position.set(20,24,-14);let se=new $n(16720918,1500,70,1.8);se.position.set(-10,50,-26),m.add(G,Q,se);let Y=new zs(16756848,0,330,.36,.7,1.3);Y.position.set(0,42,-6),Y.target.position.set(0,4,120),y.add(Y,Y.target);let k={uCam:{value:new B},uOpen:{value:1},uAmt:{value:1},uT:{value:0},uCol:{value:new B(1,.63,.36)}},F=new je(new ut(215,32,20).translate(0,Ft,0),new Rt({side:Ut,transparent:!0,depthWrite:!1,depthTest:!1,blending:Sn,uniforms:k,vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 p; uniform vec3 uCam, uCol; uniform float uOpen, uAmt, uT; ${en}
    void main(){ vec3 o = uCam - vec3(0., ${Ft}, 0.), d = normalize(p - uCam); float b = dot(o, d), c = dot(o, o) - 210. * 210., q = b * b - c; if (q < 0.) discard; q = sqrt(q); float t0 = max(-b - q, 0.), t1 = -b + q;
      float c2 = dot(o, o) - 45. * 45., q2 = b * b - c2; if (q2 > 0.) { float s = -b - sqrt(q2); if (s > 0.) { vec3 h = o + d * s; float v = atan(h.y, h.z); bool hole = abs(h.x) < 21.5 * uOpen && v > ${Hn.toFixed(3)} && v < ${bn.toFixed(3)}; t1 = min(t1, hole ? -b + sqrt(q2) : s); } }
      if (d.y < 0. && uCam.y > 0.) t1 = min(t1, uCam.y / -d.y);
      const int N = ${t?14:30}; float st = (t1 - t0) / float(N), acc = 0., j = h21(gl_FragCoord.xy);
      for (int i = 0; i < N; i++) { vec3 x = o + d * (t0 + (float(i) + j) * st); float r = length(x.yz); if (r < 40.) continue; float v = atan(x.y, x.z); float hw = 21.5 * uOpen * (1. + (r - 46.) * .0035);
        float a = pow(smoothstep(hw * 1.15, 0., abs(x.x)), 1.4) * smoothstep(${(Hn+.02).toFixed(3)}, ${(Hn+.5).toFixed(3)}, v) * smoothstep(${(bn+.12).toFixed(3)}, ${(bn-.55).toFixed(3)}, v); if (a <= 0.) continue; float dust = .55 + .9 * n3(vec3(x.x * .05, r * .02 - uT * .12, v * 5.)); acc += a * exp(-max(r - 44., 0.) * .026) * smoothstep(205., 90., r) * dust * st; }
      gl_FragColor = vec4(uCol * acc * .0032 * uAmt * step(.02, uOpen), 1.); }`}));F.frustumCulled=!1,F.renderOrder=20,y.add(F);let X={uT:k.uT,uPx:{value:1},uA:{value:1}};{let Z=Jt(3),z=[];for(let me=0;me<(t?260:800);me++)z.push((Z()-.5)*120,Z()*34,30+Z()*110);let J=new ht;J.setAttribute("position",new Ge(z,3));let $=new Mn(J,new Rt({transparent:!0,depthWrite:!1,blending:Sn,uniforms:X,vertexShader:"uniform float uT, uPx; varying float a; void main(){ vec3 p = position; p.x += mod(uT * (1.2 + fract(p.y) * 1.6) + p.x + 60., 120.) - 60. - p.x; p.y += sin(uT * .5 + p.z) * .7; vec4 q = modelViewMatrix * vec4(p, 1.); a = smoothstep(3., 14., -q.z) * smoothstep(150., 40., -q.z); gl_PointSize = uPx * clamp(60. / -q.z, 1., 4.); gl_Position = projectionMatrix * q; }",fragmentShader:"uniform float uA; varying float a; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1., .66, .38) * a * uA * .16 * max(0., 1. - r), 1.); }"}));$.frustumCulled=!1,n.add($)}let ie=new On(9412800,3810584,.12);n.add(ie);let ae=new dn(11452384,.5);ae.position.set(-150,120,130),ae.castShadow=!0,ae.shadow.mapSize.set(t?1024:2048,t?1024:2048),Object.assign(ae.shadow.camera,{left:-130,right:130,top:120,bottom:-70,near:10,far:520}),ae.shadow.bias=-6e-4,ae.shadow.normalBias=.22,n.add(ae,ae.target),ae.target.position.set(0,20,0);let j=new dn(16747080,.7);j.position.set(-160,26,-120),n.add(j);let fe=new Qn(e),De={},Ie=new zt,Be=Z=>{if(De[Z])return De[Z];let z=[...$e];s.hour(Z),s.trail(0,0),Ie.add(s.root),s.root.position.set(0,0,0);let J=s.root.children[1].visible;s.root.children[1].visible=!1;let $=e.getRenderTarget();return De[Z]=fe.fromScene(Ie,0,.1,10,{size:256}).texture,e.setRenderTarget($),s.root.children[1].visible=J,n.add(s.root),De[Z]},$e=[-.75,-.66],oe={dusk:{hemi:.16,key:[11846370,1,[-150,130,150]],rim:[16743738,1.5,[-170,22,-110]],env:1.25,lamp:1},night:{hemi:.1,key:[11123686,.95,[-150,130,150]],rim:[16743738,.12,[-170,22,-110]],env:1.1,lamp:1},predawn:{hemi:.4,key:[16752752,.6,[196,30,-130]],rim:[13621503,.35,[-150,90,140]],env:1,lamp:.8},sunrise:{hemi:.75,key:[16757370,8.5,[196,44,-130]],rim:[13622527,.75,[-150,90,140]],env:.8,lamp:.4}},Me={roll:d.userData.roll,scene:n,sky:s,dome:y,tube:R,man:d.userData.man,hook:W,low:t,FLOOR:Pt,glow(Z,z){$e=[Z,z],s.glowAt(Z,z);for(let J of Object.keys(De))De[J].dispose(),delete De[J]},hour(Z,z=Z,J=0){let $=Be(J>.5?z:Z);s.hour(Z,z,J),n.environment=$;let me=oe[Z],Ee=oe[z],te=new Ye,C=s.cur.fog;n.fog.color.setRGB(...C),ie.intensity=Se(me.hemi,Ee.hemi,J);for(let[xe,Ve]of[[ae,"key"],[j,"rim"]])xe.color.set(me[Ve][0]).lerp(te.set(Ee[Ve][0]),J),xe.intensity=Se(me[Ve][1],Ee[Ve][1],J),xe.position.set(...me[Ve][2].map((_e,tt)=>Se(_e,Ee[Ve][2][tt],J)));n.environmentIntensity=Se(me.env,Ee.env,J);let ve=Se(me.lamp,Ee.lamp,J);Me.lamp=ve,k.uAmt.value=ve,X.uA.value=ve},doors(Z){M.forEach(z=>{z.position.x=z.userData.s*Z*(Tn+.7)}),k.uOpen.value=Z,Y.intensity=5200*Z*(Me.lamp??1)},pieces(Z){V.value=Z},reflect(){if(N.envMap)return;P.visible=!1,F.visible=!1,y.updateMatrixWorld(!0);let Z=e.getRenderTarget(),z=y.rotation.y;N.envMap=fe.fromScene(n,0,.3,12e3,{size:t?128:512,position:new B(0,40,6)}).texture,e.setRenderTarget(Z),P.visible=!0,F.visible=!0,N.needsUpdate=!0},beforeShoot(Z,z,J){s.root.position.copy(Z.position),s.time(z,J),k.uT.value=z,X.uPx.value=J,y.updateMatrixWorld(),k.uCam.value.copy(Z.position).applyMatrix4(Te.copy(y.matrixWorld).invert());let $=1-z*.012%1,[me,Ee]=_(.05+$*.9),[te,C]=_(.05+$*.9-.003);E.position.set(me,cl(me,Ee)+1.6,Ee),E.rotation.y=Math.atan2(te-me,C-Ee),W.position.x=13+Math.sin(z*.1)*3}},Te=new pt;return s.glowAt(...$e),Me.hour("dusk"),Me.doors(1),Me}var Ks=(i,e,t)=>new B(i,e,t),e_=.9,Td=i=>i*i*i*(i*(6*i-15)+10);function hl(i){let e=null,t=()=>e||(e=bd(i)),n=new It(34,1,.3,14e3),s=Ks(0,0,0),r=Ks(0,0,0),o={yaw:24*St,spin:0,turn:null,doors:1,doorTo:1,endDoors:1,endTo:1,speed:"test",turned:0,secs:0},a={get scene(){return t().scene},cam:n,start:null,act(d,_){if(d==="turn"){if(i.still){o.yaw+=Math.PI/2,i.dirty();return}o.turn={t:0,from:o.yaw,to:o.yaw+Math.PI*2,d:17},o.spin=0}d==="drag"&&(o.turn=null,o.yaw+=_,o.spin=_*26,i.dirty())},frame({t:d,dt:_,aspect:E,shift:y,p:w,warm:M,el:m}){let S=t();a.start===null&&!M&&(a.start=d);let R=i.still?99:M||window.FILM_HOLD?0:d-a.start;S.glow===void 0||a.lit!==1&&(S.glow(-.78,-.62),a.lit=1);let T=i.still?1:lt(.5,6.5,R)*1,D=i.still?1:Td(Ct(R/11));if(o.turn){let W=o.turn;W.t+=_,o.yaw=Se(W.from,W.to,Td(Ct(W.t/W.d))),W.t>W.d&&(o.turn=null)}else Math.abs(o.spin)>1e-4?(o.yaw+=o.spin*_,o.spin*=Math.exp(-_*1.1)):!i.still&&R>11&&(o.yaw+=_*.004);S.hour("dusk");let U=m?.querySelector(".hero__teaser");U&&S.sky.quiet(U.getBoundingClientRect()),S.dome.rotation.y=o.yaw-(1-D)*1.25,S.doors(.015+T*.985),S.pieces(1),S.sky.trail(0,0);let P=Ct((1.15-E)/.6),L=1-D;S.sky.turn((i.still?0:d*.0012)+P*e_);let N=E<.66?385:Se(250,350,P);n.fov=34,r.set(Se(-6,0,P)+L*10,6.5-L*3.6,N-L*Se(72,58,P)),n.position.copy(r),s.set(r.x,r.y+L*7,0),n.up.set(0,1,0),n.lookAt(s);let V=Se(-.195,0,P)*(1+L*.42),O=-Se(.262,E<.66?.215:.285,P)*(1-L*.2);return y(V,O-w*.05),{exposure:1.12,bloom:.17,vignette:.42,grain:.035,aperture:0}}},c=[[0,[38,1.5,62],[2,36,8],58],[.1,[36,4,66],[0,42,8],58],[.22,[30,30,108],[0,44,6],50],[.34,[8,54,96],[0,38,0],48],[.44,[0,55,58],[0,27,-4],58],[.53,[-6,47,25],[1,23,-5],66],[.63,[-15,38,6],[3,24,-7],70],[.71,[-8,29.5,-12],[6,50,24],74],[.79,[6,38,0],[2,84,50],70],[.88,[9,62,30],[-4,130,150],62],[1,[9,90,66],[-10,200,260],60]],l=new ji(c.map(d=>Ks(...d[1])),!1,"centripetal"),h=new ji(c.map(d=>Ks(...d[2])),!1,"centripetal"),p={get scene(){return t().scene},cam:n,q:null,frame({t:d,dt:_,aspect:E,shift:y,p:w}){let M=t();p.q=p.q===null||i.still||Math.abs(p.q-w)>.3?w:Se(p.q,w,1-Math.exp(-_*7));let m=p.q,S=0;for(;S<c.length-2&&m>c[S+1][0];)S++;let R=Ct((m-c[S][0])/(c[S+1][0]-c[S][0])),T=(S+R)/(c.length-1);l.getPoint(T,n.position),h.getPoint(T,s);let D=Se(c[S][3],c[S+1][3],R);n.fov=E<.8?Math.min(88,D*Se(1.24,1,Ct((E-.45)/.35))):D;let U=i.still?0:1;n.position.x+=Math.sin(d*.5)*.12*U,n.position.y+=Math.sin(d*.37)*.09*U,n.up.set(0,1,0),n.lookAt(s),n.rotateZ(Math.sin(lt(.4,.8,m)*Math.PI)*-.1);let P=.865,L=m>P,N=1;if(L){let O=(m-P)/(1-P),W=Ct((1.1-E)/.6);n.fov=Se(50,62,W);let G=Se(196,300,W)+O*22;n.position.set(26,9,-G),s.set(26-G*.115,9+G*Se(.31,.27,W),0),n.up.set(0,1,0),n.lookAt(s),M.hour("night"),M.dome.rotation.y=(22-O*44)*St,M.doors(1),M.sky.turn(O*.75),M.sky.trail(.06+O*.95,1.25),N=.25+.75*lt(0,.1,O)}else M.hour("dusk","night",lt(.1,.4,m)),M.dome.rotation.y=0,M.doors(Se(.05,1,lt(.05,.36,m))),M.sky.turn(0),M.sky.trail(0,0),m>.3&&M.reflect(),N=1-lt(P-.014,P,m);M.pieces(i.still?1:lt(.36,.66,m)),y(0,0);let V=lt(.4,.5,m)*(1-lt(.74,.84,m));return{exposure:N*(L?1.5:Se(1.15,.86,V)),bloom:Se(.15,.12,V),vignette:.45,grain:.04}}},u={test:180/6e3,ready:180/90,rush:180/9},g={get scene(){return t().scene},cam:n,yaw:-30*St,act(d,_){d==="speed"&&(o.speed=_,o.turned=0,o.secs=0,i.dirty())},frame({t:d,dt:_,aspect:E,shift:y}){let w=t(),M=i.still?0:_*u[o.speed];o.turned<180&&(o.turned=Math.min(180,o.turned+M),o.secs+=i.still?0:_,g.yaw+=M*St),i.tell("speed",o),w.hour("night"),w.dome.rotation.y=g.yaw,w.doors(1),w.pieces(1),w.sky.turn(d*.0012),w.sky.trail(0,0);let m=Ct((1.1-E)/.6);n.fov=30;let S=.55,R=Se(265,400,m);return n.position.set(Math.sin(S)*R,74,Math.cos(S)*R),n.up.set(0,1,0),n.lookAt(0,38,0),y(Se(-.19,0,m),Se(0,.17,m)),{exposure:1.85,bloom:.16,vignette:.45,grain:.035}}},x={get scene(){return t().scene},cam:n,yaw:.35,frame({dt:d,aspect:_,shift:E,warm:y}){let w=t();y&&(w.hour("dusk"),w.dome.rotation.y=0,w.doors(1),w.reflect()),i.still||(x.yaw+=d*u.ready*St),w.hour("dusk"),w.dome.rotation.y=x.yaw,w.roll(x.yaw),w.doors(1),w.pieces(1),w.sky.turn(0),w.sky.trail(0,0);let M=Ct((1.15-_)/.65),m=(S,R,T)=>Ks(Math.sin(S)*R,T,Math.cos(S)*R);return n.fov=Se(40,52,M),n.position.copy(m(.21,50.4,11.75)),n.up.set(0,1,0),n.lookAt(m(Se(-.035,0,M),41.6,11.5)),E(0,0),{exposure:1.5,bloom:.13,vignette:.42,grain:.035,focus:10.5,aperture:2.6}}},v={get scene(){return t().scene},cam:n,act(d){d==="close"&&(o.endTo=o.endTo?0:1,i.tell("end",o),i.still&&(o.endDoors=o.endTo),i.dirty())},frame({t:d,dt:_,aspect:E,shift:y,p:w}){let M=t();o.endDoors+=(o.endTo-o.endDoors)*(1-Math.exp(-_*.9));let m=i.still?1:lt(0,.75,w);M.hour("predawn","sunrise",m),M.dome.rotation.y=204*St-1.9+m*1.2,M.doors(.01+o.endDoors*.99),M.pieces(1),M.sky.turn(0),M.sky.trail(0,0);let S=Ct((1.15-E)/.6);M.sky.sunAt(Ks(Se(.37,.05,S),Se(Se(-.02,.098,m),Se(0,.172,m),S),-.95)),n.fov=32;let R=Se(300,430,S);return n.position.set(-20,34,R),n.up.set(0,1,0),n.lookAt(-20,34,0),y(Se(.13,.02,S),-.2),{exposure:.92,bloom:.13,vignette:.28,grain:.03}}},f=(d,_,E)=>{let y=d.frame;d.frame=w=>{let M=t();return hl.dir!==_&&(M.glow(_,E),hl.dir=_),y(w)}};a.lit=1,f(a,-.78,-.62),f(p,-.781,-.62),f(g,-.782,-.62),f(v,.4,-.92),f(x,-.783,-.62);for(let d of[a,p,g,v,x])d.before=(_,E)=>t().beforeShoot(n,_,E);return{hero:a,flight:p,speed:g,end:v,wheels:x}}function Qs(i,e,t){let n=new je(new ut(100,32,24),new Rt({side:Ut,depthWrite:!1,depthTest:!1,uniforms:{a:{value:new B(...i)},b:{value:new B(...e)},c:{value:new B(...t)}},vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); }",fragmentShader:"varying vec3 d; uniform vec3 a, b, c; void main(){ float y = max(normalize(d).y, 0.); vec3 k = mix(c, b, smoothstep(0., .16, y)); k = mix(k, a, smoothstep(.08, .6, y)); gl_FragColor = vec4(k, 1.); }"}));return n.frustumCulled=!1,n.renderOrder=-10,n}function t_(i){let e=new zt,t=[.0315,.0328,.038];e.fog=new Un(new Ye(...t),.00125),e.add(Qs([.0105,.0122,.0165],[.0195,.0218,.0275],[.036,.0372,.0425]));let n=Jt(41),s=(v,f)=>26*Ln(v/420+2,f/420+6,3)+lt(-600,-1500,f)*46*Ln(v/700,3,3),r=[],o=[],a=[],c=[],l=64;for(let v=-26;v<=26;v++)for(let f=0;f<34;f++){let d=60-f*l*.86-n()*14,_=v*l*(.8+f*.02)+f%2*26+n()*16;if(Math.abs(_)>420-d*.75||n()<.12)continue;let E=n()<.2+lt(5,25,f)*.25,y=16+n()*34,w=13+n()*8,M=E?27+n()*26:15.5+(n()<.4?3:0),m=s(_,d),S=(n()-.5)*.16+(n()<.3?Math.PI/2:0);r.push(ct(_,m+M/2-3,d,0,S,0,y,M+6,w)),o.push(ct(_+(n()-.5)*y*.5,m+M+.9,d,0,S,0,3+n()*3,2.6,3)),n()<.75&&a.push(_+22,m+7,d+14)}let h=new Xe({color:7039596,roughness:.95});h.onBeforeCompile=v=>{v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO, vN2, vS; varying vec2 vC;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vO = position * vS; vN2 = normal; vC = instanceMatrix[3].xz;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO, vN2, vS; varying vec2 vC; ${en}`).replace("#include <emissivemap_fragment>",`
      { float side = step(abs(vN2.y), .5); float u = abs(vN2.x) > .5 ? vO.z : vO.x; vec2 g = vec2(u / 3.1, (vO.y + vS.y * .5) / 3.05); vec2 id = floor(g), f = fract(g); vec2 aw = fwidth(g); float far = clamp(max(aw.x, aw.y) * 1.6, 0., 1.);
        float w = smoothstep(.24 - aw.x, .24 + aw.x, f.x) * smoothstep(.76 + aw.x, .76 - aw.x, f.x) * smoothstep(.26 - aw.y, .26 + aw.y, f.y) * smoothstep(.80 + aw.y, .80 - aw.y, f.y); w = mix(w, .28, far);
        float top = step(id.y, floor(vS.y / 3.05) - 2.); float h = h21(id + floor(vC) + sign(vN2.x + vN2.z) * 17.); float dark = smoothstep(-150., 90., vC.x + vC.y * .16 + 70. * (n2(vC * .006) - .5)); // the part of the city without power
        float lit = step(h, .17) * (1. - dark) * step(1.5, id.y) * top; lit = mix(lit, .13 * (1. - dark) * top, far); vec3 warm = mix(vec3(1., .60, .27), vec3(.92, .86, .74), step(.72, h21(id * 3.1 + vC)));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * .35, w * side * .8); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62, .65, .72), (1. - side) * .55); totalEmissiveRadiance += warm * w * lit * side * .62; }`)};let p=ft(new xn(1,1,1),h,r);e.add(p),e.add(ft(new xn(1,1,1),new Xe({color:7039596,roughness:1}),o));{let v=[dt(5,6,34,16,0,17,0),dt(3.8,4.2,16,16,0,42,0),dt(2.8,3,10,16,0,55,0)],f=new ut(3.6,20,16);f.scale(1,1.15,1),f.translate(0,62.5,0),v.push(f,dt(.1,.9,8,10,0,69,0));let d=new je(Ne(v),new Xe({color:9274736,roughness:.6}));d.position.set(150,s(150,-560)+6,-560),e.add(d)}let u=new Ht(3600,3e3,90,90);u.rotateX(-Math.PI/2),u.translate(0,0,-1100);{let v=u.attributes.position;for(let f=0;f<v.count;f++)v.setY(f,s(v.getX(f),v.getZ(f))-1);u.computeVertexNormals()}e.add(new je(u,new Xe({color:7369854,roughness:1})));{let v=[];for(let d=0;d<a.length;d+=3)a[d]+a[d+2]*.16<-40&&v.push(a[d],a[d+1],a[d+2]);let f=new ht;f.setAttribute("position",new Ge(v,3)),e.add(new Mn(f,new Us({color:new Ye(1.6,.86,.4),size:2.1,sizeAttenuation:!0,fog:!0})))}e.add(new On(9411768,3813932,.42));let g=new dn(11122904,.34);g.position.set(-200,260,120),e.add(g);let x=new It(30,1,1,6e3);return{scene:e,cam:x,frame({aspect:v,shift:f,p:d}){let _=Ct((1.2-v)/.7);return x.fov=Se(27,36,_),x.position.set(-10,92,250),x.lookAt(-10,78,-300),f(0,-.13),{exposure:2.7,bloom:.1,vignette:.3,grain:.025,sat:.9}}}}function n_(i){let e=new zt;e.fog=new Un(new Ye(.092,.104,.128),.0052),e.add(Qs([.03,.036,.05],[.06,.069,.088],[.105,.117,.142]));let t=Jt(8),n=(d,_)=>7*(Ln(d/120+3,_/120,4)-.5)+lt(-60,-420,_)*36*Ln(d/300+1,_/300,3),s=new Ht(1500,900,220,150);s.rotateX(-Math.PI/2),s.translate(0,0,-300);{let d=s.attributes.position;for(let _=0;_<d.count;_++)d.setY(_,n(d.getX(_),d.getZ(_)));s.computeVertexNormals()}e.add(new je(s,new Xe({color:13620962,roughness:1})));let r=[],o=[],a=i.low?7:11,c=i.low?9:14;for(let d=0;d<a;d++){let _=d/a,E=1.2+_*9.6,y=(1-_)*2.5+.25,w=2.1-_*.9;for(let M=0;M<c;M++){let m=(M+d%2*.5)/c*6.28318,S=(M+1+d%2*.5)/c*6.28318,R=(m+S)/2,T=y*(.78+.34*In(M*3.1,d*5.7)),D=[0,E+w,0],U=[Math.cos(m)*T*.62,E+.25,Math.sin(m)*T*.62],P=[Math.cos(R)*T,E-.35,Math.sin(R)*T],L=[Math.cos(S)*T*.62,E+.25,Math.sin(S)*T*.62];r.push(...D,...P,...U,...D,...L,...P);let N=[Math.cos(R)*.7,.7,Math.sin(R)*.7];for(let V=0;V<6;V++)o.push(...N)}}let l=new ht;l.setAttribute("position",new Ge(r,3)),l.setAttribute("normal",new Ge(o,3));let h=new Xe({color:1844770,roughness:1,side:Kt});h.onBeforeCompile=d=>{d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO = position + instanceMatrix[3].xyz;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO; ${en}`).replace("#include <color_fragment>",`#include <color_fragment>
float sn = smoothstep(.40, .66, n3(vO * 2.3)) * .62; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.70, .76, .86), sn);`)};let p=[],u=[],g=i.low?1300:3e3;for(let d=0;d<g*3&&p.length<g;d++){let _=20-Math.pow(t(),.8)*420,E=(t()-.5)*(240+-_*2.2),y=lt(-26,-96,_)*0;if(_>-88&&Math.abs(E+4+_*.12)<40+(_+88)*.32||Ln(E/60,_/60+9,3)<.36)continue;let w=.75+t()*.95;p.push(ct(E,n(E,_)-.3,_,0,t()*6,0,w*(.85+t()*.3),w,w*(.85+t()*.3)))}e.add(ft(l,h,p));let x=[];for(let d=0;d<26;d++){let _=-34+d*2.9,E=-34-d*.9;if(x.push(de(.16,1.3,.16,_,n(_,E)+.5,E)),d){let y=_-2.9,w=E+.9;for(let M of[.45,.95]){let m=new xn(3.05,.1,.06);m.rotateY(Math.atan2(.9,2.9)),m.rotateZ(Math.atan2(n(_,E)-n(y,w),3)),m.translate((_+y)/2,(n(_,E)+n(y,w))/2+M,(E+w)/2),x.push(m)}}}e.add(new je(Ne(x),new Xe({color:2893861,roughness:1})));{let d=new at;d.position.set(17,n(17,-86),-86),d.rotation.y=-.45,e.add(d),d.add(new je(de(11,4.4,7,0,2.1,0),new Xe({color:5907488,roughness:1})));let _=new Dt(4.75,4.75,12,3,1);_.rotateZ(Math.PI/2),_.rotateX(Math.PI/2*1+Math.PI/2*0),_.scale(1,.62,1),_.translate(0,5.6,0),d.add(new je(_,new Xe({color:13029340,roughness:1}))),d.add(new je(de(.8,2.2,.8,2.5,8,0),new Xe({color:4863280}))),d.add(new je(de(1.1,1.2,.1,-2.4,2.4,3.55),new Wt({color:new Ye(1.5,.86,.38)}))),d.add(new je(Ne([de(1.1,1.2,.1,.4,2.4,3.55),de(1.1,1.2,.1,3,2.4,3.55)]),new Xe({color:1382172})))}e.add(new On(11122898,5923182,.62));let v=new dn(12833e3,.55);v.position.set(-120,90,-80),e.add(v);let f=new It(30,1,.5,3e3);return{scene:e,cam:f,frame({aspect:d,shift:_}){let E=Ct((1.2-d)/.7);return f.fov=Se(30,40,E),f.position.set(Se(0,8,E),9,30),f.lookAt(Se(-1,12,E),9,-120),_(0,-.2),{exposure:1.35,bloom:.1,vignette:.24,grain:.022,sat:.92}}}}var Gi=(i,e)=>{let t=null,n=()=>t||(t=i(e));return{get scene(){return n().scene},get cam(){return n().cam},frame(s){return n().frame(s)},act(s,r){n().act?.(s,r)},before(s,r){n().before?.(s,r)}}};var wd=i=>({city:Gi(t_,i),forest:Gi(n_,i)});var Qc=900;function Ad(i){let{low:e,renderer:t}=i,n=new zt;n.fog=new Un(new Ye(.03,.034,.046),.00115);let s=cs({renderer:t,low:e,still:i.still,dry:i.dirty,stars:e?3e3:7e3,seed:9,galaxy:{at:[.3,1.2,-1],tilt:.3}});n.add(s.root),s.hour("night"),s.U.uZen.value.set(.0052,.0072,.0125),s.U.uMid.value.set(.014,.018,.028),s.U.uHor.value.set(.052,.05,.055),s.U.uGlow.value.set(0,0,0),s.U.uMilky.value=.16;let r=new Xe({color:11574396,roughness:.9}),o=new Xe({color:14273714,roughness:.85,emissive:1051398}),a=new Xe({color:7766410,roughness:.6,metalness:.2}),c=new Xe({color:1513500,roughness:.9}),l=new Wt({color:new Ye(2.4,1.35,.6)}),h=(m,S,R)=>{let T=new je(S,R);return m.add(T),T},p=new at;n.add(p);{let m=new Xe({color:7169887,roughness:.75});m.onBeforeCompile=k=>{k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; ${en}`).replace("#include <color_fragment>",`#include <color_fragment>
      { vec2 p = vW.xz * vec2(1., 1.24); float r = length(p), a = atan(p.y, p.x); float ray = smoothstep(.12, .0, abs(fract(a / .3927 + .5) - .5) * r * .3927 - .5); float ring = smoothstep(1.1, .5, abs(r - 60.)) + smoothstep(1.1, .5, abs(r - 95.)); diffuseColor.rgb *= .75 + .5 * n2(vW.xz * 1.3); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .68, .6), clamp((ray * step(r, 96.) + ring), 0., 1.) * .75); }`)},h(p,new Ht(620,900).rotateX(-Math.PI/2),m);let S=[],R=[],T=[],D=118,U=88;for(let k of[-1,1])for(let F=0;F<=62;F++){let X=Se(-1.02,1.02,F/62);for(let ie=0;ie<(e?2:4);ie++){let ae=ie*(e?11:4.6);S.push(ct(k*Math.cos(X)*(D+ae),6.6,Math.sin(X)*(U+ae)))}F%2===0&&R.push(ct(k*Math.cos(X)*(D-1),18.2,Math.sin(X)*(U-1)))}p.add(ft(new Dt(.66,.78,13,e?7:12),o,S)),p.add(ft(new rn(.5,1.9,3,7),o,R));for(let k of[-1,1]){let X=[],ie=[];for(let De=0;De<=62;De++){let Ie=Se(-1.05,1.05,De/62);for(let[Be,$e]of[[-2.4,13],[-2.4,16.4],[16.2,16.4],[16.2,13]])X.push(k*Math.cos(Ie)*(D+Be),$e,Math.sin(Ie)*(U+Be));if(De<62)for(let Be=0;Be<4;Be++){let $e=De*4+Be,oe=De*4+(Be+1)%4;k>0?ie.push($e,oe,$e+4,oe,oe+4,$e+4):ie.push($e,$e+4,oe,oe,$e+4,oe+4)}}let ae=new ht;ae.setAttribute("position",new Ge(X,3)),ae.setAttribute("uv",new Ge(new Float32Array(X.length/3*2),2)),ae.setIndex(ie);let j=ae.toNonIndexed();j.computeVertexNormals();let fe=r.clone();fe.side=Kt,h(p,j,fe)}let P=-196,L=[],N=[],V=[];L.push(de(114,27,24,0,21.5,P),de(118,3,27,0,35.5,P),de(114,9,22,0,41.5,P),de(116,1.6,24,0,46.4,P),de(130,8,34,0,4,P),de(90,40,150,0,20,P-84));for(let k=0;k<7;k++)L.push(de(70-k*2,1,5,0,7.4-k*1.05,P+19+k*3.4));{let k=new Dt(.01,19,7.5,4,1);k.rotateY(Math.PI/4),k.scale(1.3,1,.12),k.translate(0,40.5,P+13),L.push(k)}for(let k of[-50,-36,-22,-10,10,22,36,50])V.push(dt(1.45,1.6,26,16,k,21,P+13.2));for(let k of[-43,-29,-16,16,29,43])N.push(de(4.4,8,.4,k,25.5,P+12.2),de(5,9,.4,k,12.6,P+12.2));for(let k of[-50,-40,-29,-16,0,16,29,40,50])N.push(de(3.4,4,.4,k,41.8,P+11.3));for(let k=0;k<13;k++)V.push(new rn(.9,3.4,3,8).translate(-54+k*9,49.6,P+8));h(p,Ne(L),r),h(p,Ne(V),o),h(p,Ne(N),c),h(p,de(6,9,.5,0,26,P+12.3),l),h(p,Ne([de(13,1,4,0,20.4,P+14.4),de(13,1.5,.4,0,21.4,P+16.4)]),o),h(p,de(7.5,5.6,.3,0,18.4,P+16.7),new Xe({color:10228768,roughness:.9})),h(p,Ne([new rn(.42,.9,4,10).translate(0,22.5,P+15.4),new ut(.3,10,8).translate(0,23.6,P+15.4)]),new Xe({color:16777215,emissive:4868680}));let O=P-70,W=[dt(26,27,17,48,0,57,O),dt(28,28,2,48,0,66.5,O),dt(24.5,25,8,48,0,71,O)];for(let k=0;k<16;k++){let F=k/16*6.28318;W.push(de(3.4,15,4.2,Math.sin(F)*27.4,57,O+Math.cos(F)*27.4,F))}h(p,Ne(W),r);let G=[];for(let k=0;k<=26;k++){let F=k/26,X=F*1.42;G.push(new Ce(24.2*Math.cos(X),75+31*Math.sin(X)))}h(p,new ts(G,64).translate(0,0,O),a);let Q=[];for(let k=0;k<16;k++){let F=k/16*6.28318;for(let X=0;X<12;X++){let ie=G[X*2],ae=G[X*2+2];Q.push(bt([Math.sin(F)*(ie.x+.2),ie.y,O+Math.cos(F)*(ie.x+.2)],[Math.sin(F)*(ae.x+.2),ae.y,O+Math.cos(F)*(ae.x+.2)],1.1,.8))}}h(p,Ne(Q),o),h(p,Ne([dt(5,5.6,3,20,0,106.5,O),dt(3.2,3.2,9,14,0,112,O),dt(.3,4,6,14,0,119,O),new ut(1.3,14,10).translate(0,123,O),de(.4,4,.4,0,126,O),de(2.2,.4,.4,0,126.6,O)]),o),h(p,dt(3.3,3.3,5,14,0,111.6,O),l);for(let k of[-1,1])h(p,Ne([dt(7,7.4,9,20,k*33,51,P-40),new ut(7,24,14,0,6.3,0,1.6).scale(1,1.15,1).translate(k*33,55,P-40),dt(1,1.4,5,10,k*33,65,P-40)]),a);h(p,Ne([bt([0,9,0],[0,33,0],2.7),de(4,9,4,0,4.5,0),dt(.05,2,3,4,0,34.5,0),de(.2,3,.2,0,37.5,0),de(1.4,.2,.2,0,38,0)]),r);for(let k of[-1,1])h(p,Ne([dt(8,8.6,1.4,28,k*48,.7,6),dt(3.4,.8,1.2,20,k*48,5,6),dt(.8,1.2,5,12,k*48,2.6,6)]),r);let se=Jt(6),Y=[];for(let k=0;k<150;k++){let F=(se()-.5)*560,X=-180-se()*520;Math.abs(F)<90&&X>-440||Y.push(ct(F,8,X,0,se()*.6,0,20+se()*30,14+se()*16,20+se()*20))}for(let k of[-1,1])for(let F=0;F<16;F++)Y.push(ct(k*(165+se()*60),10,150-F*24,0,k*.2,0,34,20+se()*9,22));p.add(ft(new xn(1,1,1),new Xe({color:6969932,roughness:.95}),Y));for(let[k,F,X,ie]of[[-36,4,P+40,1500],[36,4,P+40,1500],[0,58,O+56,1500],[-92,5,20,900],[92,5,20,900]]){let ae=new $n(16758387,ie,150,1.6);ae.position.set(k,F,X),p.add(ae)}}let u=25e3,g=new Float32Array(u*3),x=new Float32Array(u*3);{let m=Jt(2025),S=0;for(;S<u;){let R=(m()-.5)*226,T=-150+m()*244,D=(R/111)**2+(T/82)**2<1,U=T<-52&&Math.abs(R)<Se(40,54,(-52-T)/98);if(!D&&!U||Math.hypot(R,T)<5.5||Math.hypot(Math.abs(R)-48,T-6)<10||Math.abs(R)<2.6&&T<-8||Math.abs(T+40)<1.8)continue;let P=.55+.45*lt(60,-130,T)+.25*(In(R/14,T/14)-.5);m()>P||(g[S*3]=R,g[S*3+1]=0,g[S*3+2]=T,x[S*3]=m(),x[S*3+1]=m(),x[S*3+2]=m(),S++)}}let v={uT:{value:0},uPx:{value:1},uWave:{value:0},uH:{value:800}};{let m=new ht;m.setAttribute("position",new Yt(g,3)),m.setAttribute("aR",new Yt(x,3));let S=new Mn(m,new Rt({transparent:!0,depthWrite:!0,uniforms:v,vertexShader:`attribute vec3 aR; varying vec3 vR; varying float vL, vD, vS; uniform float uPx, uH, uWave, uT;
      void main(){ vec3 p = position; float hgt = 1.55 + aR.x * .35; p.y = hgt * .5; p.x += sin(uT * (.5 + aR.y) + aR.z * 60.) * .07; vec4 q = modelViewMatrix * vec4(p, 1.); vR = aR; vD = -q.z; float d = distance(position.xz, vec2(0., -150.)); vL = smoothstep(d - 14., d + 22., uWave * 330.); gl_Position = projectionMatrix * q; float s = projectionMatrix[1][1] * uH * .5 * hgt * 1.12 / -q.z; vS = s; gl_PointSize = max(s, 1.6 * uPx); }`,fragmentShader:`varying vec3 vR; varying float vL, vD, vS; void main(){ vec2 u = gl_PointCoord * 2. - 1.; float up = vL; vec2 hc = vec2(0., -.70 + .03 * up); float head = length((u - hc) * vec2(1., 1.)) - .17; float bw = .27 + .05 * vR.y; float body = max(abs(u.x) - bw * (1. - smoothstep(-.25, -.55, u.y) * .55), max(-(u.y + .52), u.y - .98)); float dd = min(head, body); if (dd > .02) discard;
      vec3 coat = vR.z < .22 ? vec3(.035,.04,.055) : vR.z < .42 ? vec3(.05,.045,.04) : vR.z < .55 ? vec3(.16,.02,.025) : vR.z < .68 ? vec3(.03,.05,.09) : vR.z < .78 ? vec3(.17,.155,.13) : vR.z < .86 ? vec3(.03,.07,.055) : vR.z < .93 ? vec3(.20,.12,.04) : vec3(.26,.26,.28);
      vec3 skin = mix(vec3(.42,.25,.16), vec3(.12,.06,.035), vR.x * vR.x); vec3 hair = mix(vec3(.02,.015,.012), vec3(.16,.11,.07), vR.y * vR.y);
      float top = smoothstep(.9, -.5, u.y); vec3 c = coat * (.28 + .9 * top); c += vec3(.35,.42,.55) * .055 * smoothstep(-.4, -.52, u.y) * step(body, 0.);
      if (head < 0.) { float face = smoothstep(.02, -.10, (u.y - hc.y) - .02 * up) ; c = mix(hair * .8, skin * (.5 + .55 * up) + vec3(.5,.62,.85) * .05 * up, up * smoothstep(.15, -.05, u.y - hc.y) * .95); }
      if (vR.y > .955 && vL > .5) { vec2 h = u - vec2(.30, -.62); if (max(abs(h.x) - .07, abs(h.y) - .11) < 0.) c = vec3(.9, 1., 1.25) * .9; }
      c = mix(c, vec3(.030, .034, .046), 1. - exp(-vD * vD * .0000013)); gl_FragColor = vec4(c, 1.); }`}));S.frustumCulled=!1,p.add(S)}let f=new at;f.position.x=Qc,n.add(f);{let m=Jt(14),S=new Xe({color:5927e3,roughness:1});S.onBeforeCompile=z=>{z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; ${en}`).replace("#include <color_fragment>",`#include <color_fragment>
{ float fr = smoothstep(.42, .75, fbm2(vW.xz * .35)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.50, .58, .60), fr * .5) * (.75 + .5 * n2(vW.xz * 7.)); float path = smoothstep(2.7, 2.3, abs(vW.x + 5. + 1.6 * sin(vW.z * .07))); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.52, .45, .36) * (.7 + .6 * n2(vW.xz * 9.)), path); }`)},h(f,new Ht(700,500,1,1).rotateX(-Math.PI/2),S),h(f,new Ht(2600,1400).rotateX(-Math.PI/2).translate(-600,-.5,0),new Xe({color:1909792,roughness:1}));let R=new Xe({color:3494463,roughness:1});R.onBeforeCompile=z=>{z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO = position;`),z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO; ${en}`).replace("#include <color_fragment>",`#include <color_fragment>
{ float a = n3(vO * 5.), b = n3(vO * 14.); diffuseColor.rgb *= .45 + 1.1 * a * (.5 + b); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .50, .52), smoothstep(.62, .85, b) * .4); }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize(normal + (vec3(n3(vO * 9.), n3(vO * 9. + 40.), n3(vO * 9. + 80.)) - .5) * 1.3);`)};let T=(z,J=.12)=>{let $=z.attributes.position;for(let me=0;me<$.count;me++){let Ee=1+(In($.getX(me)*1.7+$.getY(me),$.getZ(me)*1.7+5)-.5)*J;$.setXYZ(me,$.getX(me)*Ee,$.getY(me),$.getZ(me)*Ee)}return z.computeVertexNormals(),z},D=[],U=(z,J,$)=>D.push(T(new ut($,26,18)).translate(z,$*.86,J)),P=(z,J,$)=>D.push(T(new Dt(.15,$*.32,$,24,8)).translate(z,$/2,J)),L=(z,J)=>{for(let[$,me]of[[1.7,1.4],[1.15,3.7],[.7,5.3]])D.push(T(new ut($,22,14).scale(1,.62,1)).translate(z,me,J));D.push(dt(.16,.2,5.4,8,z,2.7,J))};for(let z=0;z<6;z++){let J=12-z*13,$=-5-1.6*Math.sin(J*.07);[U,P,L][z%3]($-5.6,J,z%3===1?5.6:1.9),[P,L,U][z%3]($+(z?5.6:14),J,z%3===0?5.2:1.8)}D.push(de(60,3.4,2.4,-44,1.7,-66),de(48,3.4,2.4,34,1.7,-66)),h(f,Ne(D),R);let N=new at;N.position.set(-5,0,-100),f.add(N);let V=[de(34,13,14,0,6.5,0),de(35.4,.8,15.4,0,13.2,0),de(12,8,11,23,4,0),de(12,8,11,-23,4,0)];for(let z of[-4.4,-1.5,1.5,4.4])V.push(dt(.38,.44,11,12,z,5.7,8.6));V.push(de(11,.9,3,0,11.6,8.2));let O=new Dt(.01,6.6,2.6,4,1);O.rotateY(Math.PI/4),O.scale(1.2,1,.3),O.translate(0,13.3,8.2),V.push(O),h(N,Ne(V),o);let W=new Dt(9,25,4.6,4,1);W.rotateY(Math.PI/4),W.scale(1,1,.43),W.translate(0,15.9,0),h(N,Ne([W,de(1.6,4,1.8,-9,18.5,0),de(1.6,4,1.8,9,18.5,0)]),a);let G=[],Q=[],se=[];for(let z=0;z<9;z++)for(let J=0;J<2;J++){let $=-14.4+z*3.6;Math.abs($)<1&&!J||(((z*5+J*3)%7<3?G:Q).push(ct($,3.6+J*5.2,7.05)),se.push(ct($,3.6+J*5.2,7.12)))}for(let z of[-1,1])for(let J of[-3,0,3])(z>0&&J?G:Q).push(ct(z*23+J,3.6,5.55));let Y=de(1.5,2.7,.1);N.add(ft(Y,l,G),ft(Y,c,Q)),N.add(ft(Ne([de(.07,2.7,.06),de(1.5,.07,.06),de(1.5,.06,.06,0,.7,0),de(1.5,.06,.06,0,-.7,0)]),o,se)),h(N,de(1.8,3.4,.2,0,1.7,7.1),new Xe({color:1849907,roughness:.5}));let k=new $n(16758387,420,60,1.7);k.position.set(-5,6,-84),f.add(k);let F=new at;F.position.set(.5,0,13.4),F.rotation.y=-.36,f.add(F);let X=new Xe({color:9136712,roughness:.9}),ie=new Xe({color:10099996,roughness:.7}),ae=new Xe({color:14199103,metalness:.8,roughness:.35}),j=[];for(let z=0;z<12;z++)j.push(de(.29,2,1.9,-1.76+z*.32,1.75,0));for(let z of[-1.6,1.6])for(let J of[-.8,.8])j.push(de(.16,.8,.16,z,.4,J));{let z=de(.6,.06,1.9);z.rotateX(.43),z.translate(-.9,.4,1.75),j.push(z)}h(F,Ne(j),X);{let z=de(4.5,.12,1.55,0,0,0);z.rotateX(.62),z.translate(0,3.2,.62);let J=de(4.5,.12,1.55,0,0,0);J.rotateX(-.62),J.translate(0,3.2,-.62),h(F,Ne([z,J]),ie)}h(F,de(.62,.9,.06,-.9,1.3,.96),l),h(F,Ne([de(.8,.09,.08,-.9,1.8,.98),de(.09,1,.08,-1.27,1.32,.98),de(.09,1,.08,-.53,1.32,.98)]),o);{let z=[dt(.3,.27,.16,20,0,3.86,0)];for(let J=0;J<8;J++){let $=J/8*6.28318;z.push(dt(.01,.075,.3,6,Math.sin($)*.28,4.05,Math.cos($)*.28),new ut(.045,8,6).translate(Math.sin($)*.28,4.22,Math.cos($)*.28))}h(F,Ne(z),ae)}let fe=document.createElement("canvas");fe.width=1024,fe.height=190;let De=fe.getContext("2d");De.fillStyle="#efe6d0",De.fillRect(0,0,1024,190),De.strokeStyle="#7a1a18",De.lineWidth=10,De.strokeRect(14,14,996,162),De.fillStyle="#2a1512",De.textAlign="center",De.textBaseline="middle",De.font="700 92px Georgia, serif",De.fillText("Cluckingham Palace",512,100,930);let Ie=new Ki(fe);Ie.anisotropy=8,Ie.colorSpace=mn;let Be=new je(new Ht(2.7,.5),new Xe({map:Ie,roughness:.8,emissive:16777215,emissiveMap:Ie,emissiveIntensity:.16}));Be.position.set(.42,2.42,.99),F.add(Be);let $e=new $n(16758387,16,14,1.8);$e.position.set(-.9,1.6,2.4),F.add($e);let oe=[],Me=(z,J,$,me)=>{let Ee=new at;Ee.position.set(z,0,J),Ee.rotation.y=$,F.add(Ee);let te=new ut(.24,20,14);{let C=te.attributes.position;for(let ve=0;ve<C.count;ve++){let xe=C.getZ(ve);C.setXYZ(ve,C.getX(ve)*.82,C.getY(ve)*.95+(xe<-.05?(-xe-.05)*.85:0),xe*1.3)}te.computeVertexNormals(),te.translate(0,.42,0)}h(Ee,Ne([te,new rn(.09,.2,4,10).rotateX(.35).translate(0,.62,.24),new ut(.1,12,10).translate(0,.79,.3)]),new Xe({color:me,roughness:.9})),h(Ee,Ne([de(.03,.1,.15,0,.9,.3),de(.05,.08,.03,0,.7,.4)]),ie),h(Ee,Ne([new Er(.035,.11,6).rotateX(Math.PI/2).translate(0,.78,.43),dt(.014,.014,.26,5,-.08,.13,0),dt(.014,.014,.26,5,.08,.13,0)]),ae),oe.push(Ee)};Me(-2.6,2.7,.7,15327181),Me(.9,2.5,-.9,9325090),Me(-1.7,4,2.4,2827554),f.userData.hens=oe;let Te=[];for(let z=0;z<46;z++){let J=(m()-.5)*300,$=-130-m()*60,me=12+m()*12;Te.push(ct(J,me*.55,$,0,m()*6,0,me*.42,me*.6,me*.42))}f.add(ft(T(new Ir(1,3),.5),new Xe({color:2897973,roughness:1}),Te));let Z=new Ht(1500,260,240,30);Z.rotateX(-Math.PI/2);{let z=Z.attributes.position;for(let J=0;J<z.count;J++){let $=z.getX(J),me=z.getZ(J),Ee=lt(-560,-330,$)*lt(330,110,$);z.setY(J,-4+Ee*(24+190*Math.pow(Ln($/150+4,me/150,6),2.1))*lt(130,-40,me))}Z.computeVertexNormals()}Z.translate(-Qc/2,0,-230),h(f,Z,new Xe({color:3752013,roughness:1}))}let d={uT:{value:0},uK:{value:1}},_=new je(new Ht(1,1),new Rt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Sn,uniforms:d,vertexShader:"varying vec2 v; void main(){ v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 v; uniform float uT, uK; void main(){ float r = length(v), e = max(0., 1. - r); float tw = 1. + .07 * sin(uT * 2.1) + .04 * sin(uT * 5.3); float c = .0017 / (r * r + .00016);
    float a = .0022 / (abs(v.x) + .0016) * exp(-abs(v.y) * 5.5) * exp(-abs(v.x) * 34.) + .0022 / (abs(v.y) + .0016) * exp(-abs(v.x) * 8.) * exp(-abs(v.y) * 34.); vec2 w = mat2(.7071, .7071, -.7071, .7071) * v; a += (.0010 / (abs(w.x) + .0016) * exp(-abs(w.y) * 17.) * exp(-abs(w.x) * 40.) + .0010 / (abs(w.y) + .0016) * exp(-abs(w.x) * 17.) * exp(-abs(w.y) * 40.));
    vec3 k = vec3(1., .97, .90) * c + vec3(.80, .90, 1.15) * a * 1.3 + vec3(.55, .68, 1.) * .035 * pow(e, 3.); gl_FragColor = vec4(k * tw * uK * e, 1.); }`}));_.renderOrder=30,_.frustumCulled=!1,n.add(_),n.add(new On(9677010,4866616,.62));let E=new dn(13622527,1.25);n.add(E,E.target);let y=new It(36,1,.5,8e3),w=null,M=new B;return{scene:n,cam:y,frame({t:m,dt:S,p:R,aspect:T,shift:D}){w=w===null||i.still||Math.abs(w-R)>.4?R:Se(w,R,1-Math.exp(-S*6));let U=Ct((1.15-T)/.65),P=lt(.38,.64,w),L=P*P*(3-2*P),N=lt(.6,.9,w),V=lt(0,.36,w),O=Se(Se(132,168,U),Se(96,126,U),V),W=Se(Se(20,24,U),Se(12,15,U),V),G=L*(Qc-5);y.position.set(G-24*(1-L),Se(W,2.7,P),Se(O,27,P)),y.fov=Se(Se(40,58,U),Se(42,60,U),P),y.up.set(0,1,0);let Q=Se(Se(47,60,U),2.7+8.4,P);y.position.x+=P*U*4.1,y.lookAt(G+Se(0,1,N)+P*U*4.1,Q,Se(-200,-20,P)),D(0,0),n.rotation.set(0,0,0),v.uWave.value=i.still?2:lt(.02,.3,w)*1.12,s.turn(0),y.updateMatrixWorld(),M.set(Se(0,.05,N),.34*Se(1,1.12,U),-1);let se=Math.tan(y.fov*Math.PI/360);return M.set(0,Se(.66,.5,U)*se,-1).applyQuaternion(y.quaternion),_.position.copy(y.position).addScaledVector(M,3e3),_.quaternion.copy(y.quaternion),_.scale.setScalar(3e3*se*1.25),E.position.copy(y.position).add(new B(-60,260,-140)),E.target.position.set(y.position.x,0,0),p.visible=G<560,f.visible=G>90,f.userData.hens.forEach((k,F)=>{k.children.forEach(ie=>{});let X=i.still?0:Math.max(0,Math.sin(m*(1.1+F*.23)+F*2));k.rotation.x=X>.72?(X-.72)*2.4:0}),{exposure:1.75,bloom:.13,vignette:.34,grain:.032}},before(m,S){s.root.position.copy(y.position),s.time(m,S),d.uT.value=i.still?0:m,v.uT.value=i.still?0:m,v.uPx.value=S,v.uH.value=t.domElement.height}}}function Rd(i){let{low:e,renderer:t}=i,n=new zt;n.fog=new Un(new Ye(.86,.5,.28),.0125),n.add(Qs([.46,.42,.4],[.8,.56,.38],[1.25,.7,.36]));let s=new zt;s.add(Qs([.42,.42,.44],[.8,.58,.42],[1.6,.8,.36]));let r=new Qn(t),o=t.getRenderTarget();n.environment=r.fromScene(s,0,.1,400,{size:128}).texture,t.setRenderTarget(o),n.environmentIntensity=.55;let a=new Xe({color:16777215,roughness:.34,metalness:0});a.onBeforeCompile=X=>{X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; ${en} float ln(float d, float w){ float a = fwidth(d); return 1. - smoothstep(w - a, w + a, abs(d)); }`).replace("#include <color_fragment>",`#include <color_fragment>
    { vec2 p = vW.xz; float b = floor(p.x / .085); float ofs = h11(b) * 2.4; float seg = floor((p.y + ofs) / 1.6); float t = h21(vec2(b, seg)); float gr = n2(vec2(p.x * 90., p.y * 3.) + t * 40.); vec3 w = mix(vec3(.62, .355, .165), vec3(.80, .50, .255), t) * (.86 + .24 * gr); float fx = fract(p.x / .085), fa = fwidth(p.x / .085); w *= 1. - .45 * (1. - smoothstep(0., .05 + fa, min(fx, 1. - fx))) * clamp(.35 / fa, 0., 1.);
      vec2 h = p - vec2(0., -8.4); float key = step(abs(p.x), 2.44) * step(p.y, -4.0); w = mix(w, vec3(.42, .06, .05) * (.8 + .3 * gr), key * .92); float l = ln(abs(p.x) - 2.44, .025) * step(p.y, -4.0) + ln(p.y + 4.0, .025) * step(abs(p.x), 2.44); l += ln(length(p - vec2(0., -4.0)) - 1.83, .025) * step(-4.0, p.y); l += ln(length(h) - 7.24, .025) * step(-8.4, p.y - 1.); l += ln(p.y - 4.6, .03) + ln(length(p - vec2(0., 4.6)) - 1.83, .025); w = mix(w, vec3(.93, .90, .84), clamp(l, 0., 1.)); diffuseColor.rgb = w; }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor += (n2(vW.xz * 2.) - .5) * .16;`)};let c=new je(new Ht(90,90).rotateX(-Math.PI/2),a);c.receiveShadow=!0,n.add(c);let l=-8.4,h=(X,ie,ae=!0)=>{let j=new je(X,ie);return j.castShadow=ae,j.receiveShadow=!0,n.add(j),j},p=new Xe({color:2500138,roughness:.5,metalness:.5}),u=new Xe({color:15221532,roughness:.35,metalness:.35});h(Ne([de(.24,3.2,.24,0,1.6,l-3.4),bt([0,3.1,l-3.4],[0,3.55,l-.5],.16),bt([0,2.1,l-3.4],[0,3.3,l-.5],.1),de(1.5,.5,1.6,0,.25,l-3.6)]),p);let g=new je(de(1.83,1.07,.03,0,3.52,l-.38),new Xe({color:16777215,transparent:!0,opacity:.22,roughness:.05,metalness:.1}));n.add(g);let x=new Xe({color:16777215,roughness:.5});h(Ne([de(1.87,.05,.05,0,2.99,l-.36),de(1.87,.05,.05,0,4.05,l-.36),de(.05,1.1,.05,-.92,3.52,l-.36),de(.05,1.1,.05,.92,3.52,l-.36),de(.6,.045,.04,0,3.62,l-.35),de(.6,.045,.04,0,3.19,l-.35),de(.045,.45,.04,-.29,3.41,l-.35),de(.045,.45,.04,.29,3.41,l-.35)]),x);let v=new on(.235,.017,10,60).rotateX(Math.PI/2).translate(0,3.05,l+.02),f=h(Ne([v,de(.16,.06,.14,0,3.05,l-.29)]),u);{let X=[];for(let ie=0;ie<12;ie++)for(let ae=0;ae<5;ae++){let j=Ie=>.235-.085*lt(0,3.4,Ie),fe=(ie+ae*.5)/12*6.2832,De=(Ie,Be)=>[Math.cos(Ie)*j(Be),3.04-Be*.088,l+.02+Math.sin(Ie)*j(Be)];X.push(bt(De(fe,ae),De(fe+.2618,ae+1),.009),bt(De(fe,ae),De(fe-.2618,ae+1),.009))}h(Ne(X),x)}{let X=[],ie=[];for(let fe=0;fe<9;fe++){X.push(de(40,.46,.95,0,.23+fe*.46,l-6-fe*.95));for(let De=0;De<62;De++)Math.abs(De-21)>1&&Math.abs(De-41)>1&&ie.push(ct(-18.6+De*.61,.46+fe*.46,l-5.9-fe*.95))}h(Ne(X),new Xe({color:10127994,roughness:.9}));let ae=ft(Ne([de(.5,.06,.42,0,.24,0),de(.5,.5,.05,0,.5,-.2)]),new Xe({color:9181975,roughness:.6}),ie);ae.castShadow=ae.receiveShadow=!0,n.add(ae),h(de(60,16,.4,0,8,l-15),new Xe({color:13215880,roughness:1}));let j=[];for(let fe=-6;fe<=6;fe++)j.push(de(.5,16,.6,fe*4.6,8,l-14.7));for(let fe of[6.2,10.4])j.push(de(60,.4,.7,0,fe,l-14.7));h(Ne(j),new Xe({color:11109480,roughness:1})),h(de(40,1,.08,0,.5,l-4.6),new Xe({color:3806482,roughness:.5}))}let d=new Xe({color:16777215,roughness:.62});d.onBeforeCompile=X=>{X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO = normalize(position);`),X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO; ${en}`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 q = vO; float a = min(abs(q.x), abs(q.y)); float c = abs(length(q.yz - vec2(0., 0.)) - .0); float e = abs(abs(q.z) - .62 + .32 * q.x * q.x * -1.); float d = min(a, e); float w = fwidth(d); float s = 1. - smoothstep(.022 - w, .022 + w, d); float peb = n3(q * 46.); diffuseColor.rgb = mix(vec3(.72, .235, .055) * (.78 + .4 * peb), vec3(.03, .02, .02), s); }`)};let _=new je(new ut(.121,40,28),d);_.castShadow=!0,n.add(_);let E=X=>{let ie=new at,ae=new Xe({color:2236962}),j=X/2,fe=oe=>{let Me=new je(oe,ae);return Me.castShadow=!0,Me},De=fe(Ne([new rn(.17*j,.5*j,6,12).scale(1.25,1,.8).translate(0,1.32*j,0),new ut(.115*j,16,12).scale(.92,1.15,1).translate(0,1.86*j,0),dt(.05*j,.06*j,.12*j,8,0,1.7*j,0),de(.44*j,.4*j,.26*j,0,.88*j,0)]));ie.add(De);let Ie=(oe,Me)=>fe(new rn(Me*j,oe*j,4,10).translate(0,-oe*j*.5,0));ie.userData={k:j};let Be=[-1,1].map(oe=>{let Me=new at,Te=new at;return Me.position.set(oe*.12*j,.86*j,0),Me.add(Ie(.36,.085)),Te.position.y=-.42*j,Te.add(Ie(.38,.06)),Me.add(Te),ie.add(Me),[Me,Te]}),$e=[-1,1].map(oe=>{let Me=new at,Te=new at;return Me.position.set(oe*.24*j,1.58*j,0),Me.add(Ie(.24,.055)),Te.position.y=-.29*j,Te.add(Ie(.27,.045)),Me.add(Te),ie.add(Me),[Me,Te]});return ie.userData={legs:Be,arms:$e,body:De},n.add(ie),ie},y=E(2.05),w=E(1.88),M=90;new ht().setAttribute("position",new Yt(new Float32Array(M*3),3));let S=ft(new ut(.026,8,6),new Wt({color:new Ye(2.6,2.3,1.9)}),Array.from({length:M},()=>ct(0,-5,0)));S.frustumCulled=!1,n.add(S);let R=new dn(16756842,7.2);R.position.set(-6.4,8,18),R.target.position.set(0,0,-4),R.castShadow=!0,R.shadow.mapSize.set(e?1024:2048,e?1024:2048),Object.assign(R.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:1,far:60}),R.shadow.bias=-4e-4,R.shadow.normalBias=.02,R.shadow.radius=3,n.add(R,R.target,new On(16769732,9062946,.9));let T=.9,D=new B(-.55,2.75,-1.2),U=new B(.16,3.05+.13,l+.27),P=9.81,L=1.02,N=new B((U.x-D.x)/L,(U.y-D.y+.5*P*L*L)/L,(U.z-D.z)/L),V=new B(1.15,2.9,2.1),O=(X,ie)=>{if(X<T){let De=lt(0,T,X);return ie.set(D.x,Se(1.25,D.y,De),D.z-0)}if(X-=T,X<L)return ie.set(D.x+N.x*X,D.y+N.y*X-.5*P*X*X,D.z+N.z*X);X-=L;let ae=U.x+V.x*X,j=U.z+V.z*X,fe=U.y+V.y*X-.5*P*X*X;if(fe<.121){let De=(V.y+Math.sqrt(V.y*V.y+2*P*(U.y-.121)))/P,Ie=Math.sqrt(V.y*V.y+2*P*(U.y-.121))*.72,Be=X-De;for(;Be>2*Ie/P&&Ie>.4;)Be-=2*Ie/P,Ie*=.72;fe=.121+Math.max(0,Ie*Be-.5*P*Be*Be)}return ie.set(ae,fe,j)},W=new It(36,1,.1,400),G=new B,Q=new pt,se=0,Y=!0,k=5.2;return{scene:n,cam:W,act(X){X==="shoot"&&(se=0,Y=!1,i.still&&i.dirty())},frame({dt:X,aspect:ie,shift:ae,p:j}){i.still?se=T+L*.8:(Y&&j>.22&&(Y=!1,se=0),Y||(se+=X),se>k+2.4&&(se=0));let fe=Math.min(se,k);O(fe,_.position),_.rotation.set(-fe*9,.4,fe*(fe>T+L?5:.6)),_.visible=!0;let De=fe-T-L;f.position.y=De>0?Math.sin(De*48)*.012*Math.exp(-De*7):0;let Ie=0;for(let z=0;z<M;z++){let J=T+z/M*(L+.62);if(J<fe-.03){O(J,G);let $=z%3===2?0:1;Q.makeScale($,$,$),Q.setPosition(G),Ie++}else Q.setPosition(0,-9,0);S.setMatrixAt(z,Q)}S.instanceMatrix.needsUpdate=!0;let Be=lt(.35,T,fe)*(1-lt(T+.28,T+.62,fe)),$e=lt(0,.7,fe)*(1-lt(T+.8,T+1.5,fe)),oe=y.userData,Me=w.userData;y.position.set(-.55,Be*.52,-.9),y.rotation.y=.12,oe.arms.forEach(([z,J],$)=>{z.rotation.x=Se(-.5,-2.75,$e),z.rotation.z=($?1:-1)*Se(.12,.02,$e),J.rotation.x=Se(-1.1,-.35+.3*lt(T-.1,T+.1,fe),$e)}),oe.legs.forEach(([z,J],$)=>{let me=lt(0,.35,fe)*(1-lt(.35,.6,fe));z.rotation.x=-.5*me-.12*$*Be,J.rotation.x=.9*me+.5*Be});let Te=lt(.5,T+.08,fe)*(1-lt(T+.3,T+.6,fe));w.position.set(.52,Te*.42,-2.05),w.rotation.y=.2,Me.arms.forEach(([z,J],$)=>{z.rotation.x=$?Se(-.9,-2.95,lt(.3,.9,fe)*(1-lt(2,2.6,fe))):-.7,z.rotation.z=$?.1:-.75,J.rotation.x=$?-.08:-.3}),Me.legs.forEach(([z,J],$)=>{z.rotation.z=($?1:-1)*.22*(1-Te),z.rotation.x=-.2,J.rotation.x=.35+.5*Te});let Z=Ct((1.15-ie)/.65);return W.position.set(Se(-2.3,-1.1,Z),Se(3.1,3.6,Z),Se(2.1,3.6,Z)),W.fov=Se(47,58,Z),W.lookAt(Se(.75,.25,Z),Se(1.75,1.9,Z),l+.6),ae(0,0),F(W),{exposure:.86,bloom:.1,vignette:.26,grain:.028,focus:6.2,aperture:.6}}};function F(){for(let X of[y,w])X.traverse(ie=>{ie.isMesh&&(ie.material.colorWrite=!1,ie.material.depthWrite=!1)})}}function Cd(i){let{low:e,renderer:t}=i,n=new zt;n.add(Qs([.62,.66,.7],[.7,.7,.7],[.8,.76,.7]));{let L=new zt;L.add(new je(new ut(40,16,12),new Wt({side:Ut,color:new Ye(.34,.35,.37)})));let N=(W,G,Q,se,Y,k,F)=>{let X=new je(new Ht(W,G),new Wt({side:Kt,color:new Ye(...k).multiplyScalar(F)}));X.position.set(Q,se,Y),X.lookAt(0,0,0),L.add(X)};N(14,8,-12,12,12,[1,.95,.88],5),N(3,22,15,2,12,[1,.86,.7],3),N(26,6,0,-14,14,[.55,.36,.22],1.2),N(2,16,-4,0,20,[.1,.1,.12],.3);let V=new Qn(t),O=t.getRenderTarget();n.environment=V.fromScene(L,.02,.1,100,{size:256}).texture,t.setRenderTarget(O)}let s=(L,N)=>{let V=new Xe({metalness:.92,roughness:.32,...L});return V.onBeforeCompile=O=>{O.vertexShader=O.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO = position;`),O.fragmentShader=O.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO; ${en}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
{ float a = atan(vO.y, vO.x), r = length(vO.xy); float g = ${N?"n3(vec3(cos(a) * 2.4, sin(a) * 2.4, r * 120.))":"n2(vec2(vO.x * 2.5, vO.y * 130.))"}; roughnessFactor = clamp(roughnessFactor + (g - .5) * .30 + (fbm2(vO.xy * 1.3) - .5) * .14, .08, 1.); }`)},V.customProgramCacheKey=()=>"br"+!!N,V},r=s({color:12041410,roughness:.42}),o=s({color:14277855,roughness:.26},!0),a=new Xe({color:15264492,metalness:1,roughness:.14}),c=new Xe({color:11541276,metalness:.2,roughness:.35}),l=new Wt({color:328966}),h=new Xe({color:14724421,metalness:1,roughness:.24}),p=(L,N,V=n)=>{let O=new je(L,N);return O.castShadow=O.receiveShadow=!0,V.add(O),O},u=1.42,g=-1.02,x=.27;{let L=new Fn;L.moveTo(-14,-9),L.lineTo(14,-9),L.lineTo(14,9),L.lineTo(-14,9);let N=new Li;N.absarc(0,0,3.1,0,Math.PI*2,!0),L.holes.push(N),p(new Lr(L,90).translate(0,0,-.35),r);let V=[];for(let G of[-9.6,-6.4,-3.9,3.9,6.4,9.6])for(let Q=-9;Q<10;Q++)V.push(ct(G,Q*.8+.3,-.33));let O=ft(new ut(.075,12,8),a,V);O.castShadow=!0,n.add(O);let W=[];for(let G of[-8,-5.1,5.1,8])W.push(de(.03,18,.02,G,0,-.345));p(Ne(W),l)}let v=new at;n.add(v);{let L=[[3.1,-.6],[3.1,0],[2.98,.1],[2.62,.1],[2.56,.02],[2.5,.02],[2.44,.14],[.01,.14]].map(([Y,k])=>new Ce(Y,k)),N=new Fn;N.absarc(0,0,2.44,0,Math.PI*2);let V=new Li;V.absarc(u,g,x,0,Math.PI*2,!0),N.holes.push(V),p(new yi(N,{depth:.22,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,curveSegments:90}).translate(0,0,-.08),o,v);let O=new ts(L.slice(0,7).reverse(),128);O.rotateX(Math.PI/2),p(O,o,v),p(new Qi(x+.02,40).translate(u,g,-.075),l,v);let W=[];for(let Y=0;Y<24;Y++){let k=Y/24*6.28318,F=dt(.11,.11,.1,6);F.rotateX(Math.PI/2),F.rotateZ(k),F.translate(Math.cos(k)*2.8,Math.sin(k)*2.8,.14),W.push(F)}p(Ne(W),a,v);for(let Y of[1.95,1.05])p(new on(Y,.012,6,120).translate(0,0,.155),l,v);let G=new at;G.position.set(-.35,.3,.5),v.add(G),v.userData.w=G;let Q=[new on(.86,.06,14,80)];for(let Y=0;Y<5;Y++){let k=Y/5*6.28318+.3;Q.push(bt([0,0,0],[Math.cos(k)*1.02,Math.sin(k)*1.02,0],.075),new ut(.085,14,10).translate(Math.cos(k)*1.04,Math.sin(k)*1.04,0))}let se=dt(.2,.26,.5,30);se.rotateX(Math.PI/2),se.translate(0,0,-.12),Q.push(se),p(Ne(Q),a,G),p(dt(.12,.12,.05,24).rotateX(Math.PI/2).translate(0,0,.15),c,G)}p(new on(x+.008,.014,10,60).translate(u,g,.155),new Xe({color:3876128,roughness:.8,metalness:.4}));let f=new at;f.position.set(u,g+.78,.2),n.add(f);{let L=dt(.4,.4,.07,48);L.rotateX(Math.PI/2),L.translate(0,-.78,0),p(Ne([L,de(.2,.62,.07,0,-.3,0)]),c,f),p(dt(.1,.1,.16,20).rotateX(Math.PI/2),a,f);let N=[];for(let V=0;V<6;V++){let O=V*1.0472;N.push(new ut(.032,10,8).translate(Math.cos(O)*.32,-.78+Math.sin(O)*.32,.035))}p(Ne(N),a,f)}let d=e?130:260,_=Ne([dt(.1,.1,.016,28),new on(.094,.0095,6,32).rotateX(Math.PI/2)]),E=ft(_,h,Array.from({length:d},()=>ct(0,-99,0)));E.castShadow=!0,E.frustumCulled=!1,n.add(E);let y=Jt(77),w=Array.from({length:d},(L,N)=>({o:N/d,a:y()*6.28,q:Math.sqrt(y())*.13,vx:.75+y()*.5,vy:.55+y()*.5,vz:2+y()*.9,rx:y()*9,ry:y()*9,rz:y()*9,born:0})),M=new dn(16768954,3);M.position.set(-6,7,9),M.castShadow=!0,M.shadow.mapSize.set(1024,1024),Object.assign(M.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:30}),M.shadow.normalBias=.02,M.shadow.radius=4,n.add(M,new is(16777215,.25));let m=new It(32,1,.05,300),S=new Zt,R=0,T=0,D=3,U=2.3,P=new Float32Array(d).fill(-1);return{scene:n,cam:m,act(L){L==="plug"&&(T=T?0:1,i.tell("vault",{shut:T}),i.still&&(R=T),i.dirty())},frame({dt:L,t:N,aspect:V,shift:O,p:W}){i.still||(D+=L),R+=Ct(T-R,-L*1.5,L*1.5);let G=R*R*(3-2*R);f.rotation.z=(1-G)*2.25,v.userData.w.rotation.z=Math.sin(N*.2)*.1*(i.still?0:1)-G*1.4;for(let se=0;se<d;se++){let Y=w[se],k=D/U+Y.o,F=Math.floor(k),X=(k-F)*U;P[se]!==F&&(P[se]=F,Y.on=R<.45),!Y.on||i.still&&R>.5?S.position.set(0,-99,0):S.position.set(u+Math.cos(Y.a)*Y.q+Y.vx*X*.9,g+Math.sin(Y.a)*Y.q+Y.vy*X-1.35*X*X,.02+Y.vz*X),S.rotation.set(Y.rx+X*5+1.2,Y.ry+X*3,Y.rz+X*4),S.updateMatrix(),E.setMatrixAt(se,S.matrix)}E.instanceMatrix.needsUpdate=!0;let Q=Ct((1.15-V)/.65);return m.position.set(Se(3.9,3.2,Q),Se(-1.5,-1.3,Q),Se(8.4,10.8,Q)),m.fov=Se(33,40,Q),m.lookAt(Se(.75,.7,Q),Se(-.25,-.2,Q),0),O(0,0),{exposure:.62,bloom:.08,vignette:.24,grain:.026,focus:9.2,aperture:6.5}}}}function Id(i){let{renderer:e,low:t}=i,n=new zt,s=cs({renderer:e,low:t,still:i.still,dry:i.dirty,stars:t?5e3:12e3,seed:21,galaxy:{at:[.55,-.1,-1],tilt:-.7}});n.add(s.root),s.hour("night");for(let L of["uZen","uMid","uHor"])s.U[L].value.set(.0022,.0022,.0032);s.U.uGlow.value.set(0,0,0),s.U.uMilky.value=1.1;{let L=new zt,N=(W,G,Q,se,Y,k,F)=>{let X=new je(new Ht(W,G),new Wt({color:new Ye(...k).multiplyScalar(F),side:Kt}));X.position.set(Q,se,Y),X.lookAt(0,0,0),L.add(X)};L.add(new je(new ut(40,24,16),new Wt({color:new Ye(.13,.095,.08),side:Ut}))),N(7,16,19,6,2,[1,.86,.68],3.4),N(2.2,20,15,0,13,[1,.95,.88],6),N(9,5,17,-9,8,[1,.42,.2],1.5),N(5,9,21,9,-9,[.75,.84,1],1.8),N(16,5,-4,17,12,[1,.93,.82],3),N(1.4,14,-14,3,13,[.7,.82,1],2.4),N(12,2,8,-15,9,[1,.6,.35],1.2),N(3,3,11,14,10,[1,1,1],5),N(18,3,-3,12,-17,[1,.72,.62],2.6),N(20,1.6,4,19,-14,[.8,.82,1],3),N(5,9,-14,9,-14,[.7,.62,.9],1.6);let V=new Qn(e),O=e.getRenderTarget();n.environment=V.fromScene(L,.015,.1,100,{size:256}).texture,e.setRenderTarget(O)}let r=new Xe({color:16757820,metalness:1,roughness:.085,envMapIntensity:1.35}),o=new Xe({color:2500395,metalness:.6,roughness:.55}),a=new Xe({color:10132899,metalness:.5,roughness:.5}),c=new at;n.add(c);let l=1.32/Math.sqrt(3),h=()=>{let L=new Fn;for(let N=0;N<6;N++){let V=N*60*St,O=l*.972;N?L.lineTo(Math.cos(V)*O,Math.sin(V)*O):L.moveTo(O,0)}return L.closePath(),new yi(L,{depth:.045,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:2})},p=[];for(let L=-2;L<=2;L++)for(let N=-2;N<=2;N++)Math.abs(L+N)<=2&&(L||N)&&p.push([1.5*l*L,1.32*(N+L/2),L]);let u={"-2":new at,0:new at,2:new at},g=1.5*l+.75*l;u[-2].position.x=-g,u[2].position.x=g;let x=Jt(4);for(let L of[-2,0,2]){c.add(u[L]);let N=[],V=[];for(let[O,W,G]of p){if((Math.abs(G)===2?G:0)!==L)continue;let Q=O*O+W*W,se=h();se.rotateX(Math.atan(W/15)*.9+(x()-.5)*.012),se.rotateY(-Math.atan(O/15)*.9+(x()-.5)*.012),se.translate(O-u[L].position.x,W,Q/31),N.push(se);let Y=new Dt(l*.8,l*.55,.16,6);Y.rotateX(Math.PI/2),Y.rotateZ(Math.PI/6),Y.translate(O-u[L].position.x,W,Q/31-.13),V.push(Y)}u[L].add(new je(Ne(N),r),new je(Ne(V),o))}{let L=[];for(let V of[-1.6,-.55,.55,1.6])L.push(bt([V,-2.6,-.32],[V,2.6,-.32],.09));for(let V of[-2.1,-.7,.7,2.1])L.push(bt([-1.7,V,-.36],[1.7,V,-.36],.09));L.push(de(2.3,2.2,1.5,0,-.3,-1.25)),c.add(new je(Ne(L),o));let N=new je(new Dt(.2,.42,1.1,24),o);N.rotation.x=Math.PI/2,N.position.z=.55,c.add(N)}let v=new at;c.add(v);{let L=[0,0,6.6],N=[];for(let[W,G]of[[0,3.1],[-2,-2.5],[2,-2.5]])N.push(bt([W,G,.1],[L[0]+W*.09,L[1]+G*.09,L[2]],.075));v.add(new je(Ne(N),a));let V=new je(new Dt(.37,.37,.06,40),r);V.rotation.x=Math.PI/2,V.position.set(0,0,6.58),v.add(V);let O=new je(new Dt(.42,.34,.24,32),o);O.rotation.x=Math.PI/2,O.position.set(0,0,6.76),v.add(O)}let f=new at;c.add(f),f.position.set(0,-3.55,-.9);for(let L=0;L<5;L++){let O=[],W=[],G=1-L*.03;for(let se=0;se<=40;se++)for(let Y=0;Y<=24;Y++){let k=se/40*2-1,F=Y/24*2-1,X=10.2*G,ae=6.3*G*(1-Math.pow(Math.abs(k),1.35)*.93)*(1-.055*Math.cos(k*9.4));if(O.push(F*ae,-L*(.15+.17*Math.abs(k)+.1*Math.abs(F))+.42*Math.pow(Math.abs(k),2)*.5+.045*(In(se*.3+3,Y*.4+L*9)-.5)+.028*Math.sin(F*8+k*2),k*X),se<40&&Y<24){let j=se*25+Y;W.push(j,j+1,j+24+1,j+1,j+24+2,j+24+1)}}let Q=new ht;Q.setAttribute("position",new Ge(O,3)),Q.setIndex(W),Q.computeVertexNormals(),f.add(new je(Q,new Xe({color:L?12160904:9407644,metalness:.95,roughness:.26,side:Kt,envMapIntensity:1})))}c.add(new je(Ne([de(1.5,1.1,1.5,0,-5.3,-.9),dt(.1,.1,1.6,10,0,-3.1,-.9)]),a));let d=t?260:700,_=new Float32Array(d*3),E=Jt(6);for(let L=0;L<d;L++){let N=p[E()*18|0],V=E()*6.28,O=Math.sqrt(E())*.56;_[L*3]=N[0]+Math.cos(V)*O,_[L*3+1]=N[1]+Math.sin(V)*O,_[L*3+2]=E()}let y={uT:{value:0},uPx:{value:1},uA:{value:1}},w=new ht;w.setAttribute("position",new Yt(_,3));let M=new Mn(w,new Rt({transparent:!0,depthWrite:!1,blending:Sn,uniforms:y,vertexShader:"uniform float uT, uPx; varying vec3 vC; void main(){ float f = fract(position.z + uT * .085); vec3 m = vec3(position.xy, dot(position.xy, position.xy) / 31. + .08); vec3 p; float a; if (f < .8) { float k = f / .8; p = m + vec3(0., 0., (1. - k) * 26.); a = smoothstep(0., .5, k); vC = mix(vec3(1., .10, .04), vec3(1., .22, .08), k) * a; } else { float k = (f - .8) / .2; p = mix(m, vec3(m.xy * .08, 6.55), k); a = 1. - smoothstep(.85, 1., k); vC = vec3(1.4, .55, .2) * a; } vec4 q = modelViewMatrix * vec4(p, 1.); gl_PointSize = uPx * clamp(26. / -q.z, 1.2, 4.2); gl_Position = projectionMatrix * q; }",fragmentShader:"uniform float uA; varying vec3 vC; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vC * uA * 1.5 * exp(-r * r * 4.), 1.); }"}));M.frustumCulled=!1,c.add(M);let m=new dn(16773341,2.4);m.position.set(-6,10,12),n.add(m,new is(6713480,.25));let S=new It(34,1,.1,4e3),R=i.still?1:0,T=1,D=0,U=0,P=!1;return{scene:n,cam:S,act(L,N){L==="fold"&&(T=T?0:1,i.still&&(R=T),i.tell("webb",{open:T}),i.dirty()),L==="drag"&&(D+=N,U=N*24,i.dirty())},frame({t:L,dt:N,aspect:V,shift:O,p:W}){i.still||(W>.2&&(P=!0),R+=Ct((P?T:0)-R,-N*.24,N*.24),Math.abs(U)>.001&&(D+=U*N,U*=Math.exp(-N*1.6)));let G=(F,X)=>{let ie=Ct((R-F)/(X-F));return ie*ie*(3-2*ie)},Q=1-G(.42,.95),se=1-G(0,.5);u[-2].rotation.y=Q*98*St,u[2].rotation.y=-Q*98*St,v.rotation.x=-se*1.45,v.scale.setScalar(Se(1,.86,se)),f.scale.set(Se(.2,1,G(0,.45)),1,Se(.34,1,G(0,.35))),y.uA.value=G(.8,1);let Y=i.still?0:Math.sin(L*.13)*.16;c.rotation.set(.1,.52+D+Y-(W-.5)*.4,0);let k=V<.8?24/Math.max(.42,V)*.6:18.5;return S.fov=34,S.position.set(0,2.2,k),S.lookAt(.7,-.7,0),O(0,0),{exposure:1.75,bloom:.13,vignette:.35,grain:.032}},before(L,N){s.root.position.copy(S.position),s.time(L,N),y.uT.value=i.still?3:L,y.uPx.value=N}}}var Pd=[[-66,62],[-64.4,60.2],[-61.6,57],[-57.6,54.7],[-55.8,52.6],[-58.6,51.3],[-60,50.2],[-64.5,49.2],[-66.5,49.1],[-69.5,47.4],[-65.2,48.1],[-64.6,47.2],[-64.4,46.3],[-62.6,45.7],[-61.4,45.8],[-60.6,47],[-59.9,46],[-61.2,45.2],[-63.5,44.5],[-65.6,43.5],[-66.2,44.2],[-64.9,45.2],[-66.2,45.1],[-67.1,44.7],[-68.2,44.3],[-69,44],[-70.2,43.6],[-70.7,42.9],[-70.9,42.3],[-70.6,41.95],[-70.05,42.05],[-69.95,41.65],[-70.7,41.5],[-71.4,41.45],[-72.9,41.22],[-73.7,40.9],[-72.1,41.1],[-72,40.95],[-73.9,40.55],[-74.1,39.7],[-74.9,38.95],[-75.5,39.4],[-75.1,38.5],[-75.95,37.1],[-76.2,39.1],[-76.5,38.2],[-76.3,37],[-75.9,36.6],[-75.5,35.25],[-76.6,34.65],[-77.9,33.9],[-79.2,33.15],[-80.9,32],[-81.4,30.7],[-81,29.2],[-80.55,28.4],[-80.05,26.8],[-80.35,25.3],[-81.1,25.15],[-81.8,26.2],[-82.75,27.7],[-82.8,29],[-84,30.05],[-85.3,29.7],[-86.5,30.4],[-88.5,30.35],[-89.4,29.1],[-91,29.3],[-93.5,29.75],[-95,29.2],[-97,27.8],[-97.4,26],[-97.8,22],[-112,20],[-112,70],[-66,70]],i_=[[-81.2,42.2,2.3,.45,.32],[-77.8,43.65,1.75,.36,.06],[-87,43.8,.72,2.2,-.05],[-82.4,44.8,1.1,1.5,.5],[-87.6,47.6,3.4,.75,.15]],qr=[[-74,40.7,10],[-75.2,40,6],[-71.1,42.35,6],[-77,38.9,6],[-76.6,39.3,4.5],[-80.2,25.8,6],[-84.4,33.75,6],[-87.7,41.85,8],[-83.1,42.35,6],[-79.4,43.7,6.5],[-73.6,45.5,5.5],[-71.2,46.8,3],[-75.7,45.4,3.5],[-82.45,28,4.5],[-81.4,28.5,4.5],[-81.65,30.3,3.5],[-80.85,35.2,4],[-78.7,35.8,3.8],[-76.3,36.9,3.6],[-77.45,37.55,3],[-80,40.45,4],[-81.7,41.5,4],[-83,40,3.8],[-84.5,39.1,3.6],[-86.15,39.8,3.6],[-85.75,38.25,3],[-86.8,36.15,3.4],[-90.05,35.15,3],[-90.2,38.65,4],[-86.8,33.5,3],[-90.1,29.95,3.4],[-95.4,29.8,6],[-96.8,32.8,6.5],[-98.5,29.4,4],[-94.6,39.1,3.6],[-93.3,45,4.4],[-87.9,43,3.2],[-73.75,42.65,2.6],[-76.15,43.05,2.2],[-77.6,43.15,2.4],[-78.9,42.9,2.8],[-72.7,41.75,3],[-71.4,41.8,3],[-71.45,42.95,2],[-70.3,43.65,2.2],[-68.8,44.8,1.5],[-69.8,44.3,1.2],[-70.2,44.1,1.3],[-73.2,44.5,1.6],[-63.6,44.65,2],[-66.1,45.3,1.4],[-64.8,46.1,1.4],[-79.95,32.8,2.4],[-81.1,32.05,1.9],[-81,34,2.4],[-82.4,34.85,2.4],[-79.8,36.1,2.8],[-83.9,35.95,2.4],[-81.6,38.35,1.6],[-75.9,41.3,2.2],[-76.9,40.25,2.2],[-85.7,43,2.2],[-83.7,41.65,2.2],[-97.5,35.5,3.2],[-89.65,39.8,1.4],[-88.05,30.7,1.8],[-84.3,30.45,1.6],[-86.25,32.4,1.5],[-81.95,33.45,1.6]];function Ld(i){let{renderer:e,low:t}=i,n=new zt,s=t?1024:2048,r=-100,o=-50,a=20,c=64,l=Y=>(Y-r)/(o-r)*s,h=Y=>(1-(Y-a)/(c-a))*s,p=document.createElement("canvas");p.width=p.height=s;let u=p.getContext("2d");u.fillStyle="#000",u.fillRect(0,0,s,s);let g=()=>{u.beginPath(),Pd.forEach(([Y,k],F)=>{if(!F)return u.moveTo(l(Y),h(k));let[X,ie]=Pd[F-1],ae=Math.hypot(Y-X,k-ie),j=ae>.5&&ae<8?7:1;for(let fe=1;fe<=j;fe++){let De=fe/j,Ie=fe<j?.16:0;u.lineTo(l(Se(X,Y,De)+(In(F*7.1+fe,3)-.5)*Ie*2),h(Se(ie,k,De)+(In(F*5.3,fe*1.7)-.5)*Ie*2))}}),u.closePath()};u.fillStyle="#f00",g(),u.fill(),u.fillStyle="#000";for(let[Y,k,F,X,ie]of i_){u.save(),u.translate(l(Y),h(k)),u.rotate(-ie),u.beginPath();for(let ae=0;ae<=60;ae++){let j=ae/60*6.28318,fe=.72+.62*In(4+Math.cos(j)*2.4+Y,4+Math.sin(j)*2.4+k);u.lineTo(Math.cos(j)*(F/50)*s*fe,Math.sin(j)*(X/44)*s*fe)}u.fill(),u.restore()}u.fillStyle="#f00",u.beginPath();for(let Y=0;Y<=70;Y++){let k=Y/70*6.28318,F=.6+.8*In(9+Math.cos(k)*2.6,9+Math.sin(k)*2.6);u.lineTo(l(-56.2)+Math.cos(k)*s*.052*F,h(48.9)+Math.sin(k)*s*.05*F)}u.fill(),u.fillStyle="#000",u.fillStyle="#f00",u.save(),u.translate(l(-72.9),h(40.85)),u.rotate(-.17),u.beginPath(),u.ellipse(0,0,1/50*s,.13/44*s,0,0,7),u.fill(),u.restore();let x=u.getImageData(0,0,s,s).data,v=(Y,k)=>{let F=((h(k)|0)*s+(l(Y)|0))*4;return x[F]>100};u.globalCompositeOperation="lighter";let f=Jt(19),d=(Y,k,F,X)=>{let ie=l(Y),ae=h(k),j=F/50*s,fe=u.createRadialGradient(ie,ae,0,ie,ae,j);fe.addColorStop(0,`rgba(0,255,0,${X})`),fe.addColorStop(.35,`rgba(0,255,0,${X*.35})`),fe.addColorStop(1,"rgba(0,255,0,0)"),u.fillStyle=fe,u.fillRect(ie-j,ae-j,2*j,2*j)},_=[];for(let[Y,k,F]of qr){d(Y,k,.16+F*.085,Math.min(1,.25+F*.09));let X=Math.round(F*26);for(let ie=0;ie<X;ie++){let ae=f()*6.28,j=Math.pow(f(),1.7)*(.35+F*.24),fe=Y+Math.cos(ae)*j*1.25,De=k+Math.sin(ae)*j;v(fe,De)&&_.push([fe,De,.035+f()*.05,.35+f()*.5])}}for(let Y=0;Y<5200;Y++){let k=-99+f()*40,F=25+f()*23,X=lt(-101,-84,k)*(F>47?.12:1);f()<.55*X&&v(k,F)&&_.push([k,F,.03+f()*.03,.12+f()*.32])}for(let Y of _)d(...Y);u.strokeStyle="rgba(0,255,0,.10)",u.lineWidth=s/1600;for(let Y=0;Y<qr.length;Y++)for(let k=Y+1;k<qr.length;k++){let[F,X]=qr[Y],[ie,ae]=qr[k];Math.hypot(F-ie,X-ae)<4.2&&(u.beginPath(),u.moveTo(l(F),h(X)),u.quadraticCurveTo(l((F+ie)/2+(f()-.5)*.5),h((X+ae)/2+(f()-.5)*.5),l(ie),h(ae)),u.stroke())}let E=new Ki(p);E.anisotropy=8,E.generateMipmaps=!0,E.minFilter=Ei;let y=100,w=(Y,k,F=y)=>{let X=Y*St,ie=k*St;return new B(Math.cos(ie)*Math.cos(X),Math.sin(ie),-Math.cos(ie)*Math.sin(X)).multiplyScalar(F)},M={tL:{value:E},uOut:{value:1},uT:{value:0},uSt:{value:w(-68,42.5,1)}},m=`${en} const vec4 B = vec4(${r}., ${a}., ${o-r}., ${c-a}.); vec2 geo(vec3 n){ return vec2(-atan(n.z, n.x), asin(n.y)) * 57.29578; }
    uniform vec3 uSt; uniform float uT; float clouds(vec3 n){ vec3 e = normalize(cross(vec3(0., 1., 0.), uSt)), u = cross(uSt, e); vec2 q = vec2(dot(n, e), dot(n, u)) * 57.3; float r = length(q), a = atan(q.y, q.x); float sw = a + 5.2 / (.55 + r * .16) + uT * .02; float arm = sin(sw * 2. - r * .42) * .5 + .5; vec2 s = vec2(cos(sw), sin(sw)) * r; float f = fbm2(s * .42 + 11.); float g = fbm2(q * .9 + f * 2.);
      float body = smoothstep(15., 3., r) * (.42 + .72 * arm) + .16 * smoothstep(26., 8., r); float eye = smoothstep(.3, 1.5, r); float tail = exp(-pow((q.x + 1.5 + q.y * .32) / 2.3, 2.)) * smoothstep(2., -4., q.y) * smoothstep(-26., -12., q.y); float d = (body + tail * .75) * eye * (f * 1.05 + g * .55) ; return smoothstep(.40, 1.12, d) * (.70 + .42 * g) + .10 * smoothstep(.62, .8, fbm2(n.xz * 26. + 3.)); }`,S=new je(new ut(y,160,110),new Rt({uniforms:M,vertexShader:"varying vec3 n, w; void main(){ n = normalize(position); w = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 n, w; uniform sampler2D tL; uniform float uOut; ${m}
    void main(){ vec3 N = normalize(n); vec2 g = geo(N); vec2 uv = (g - B.xy) / B.zw; float inb = step(0., uv.x) * step(uv.x, 1.) * step(0., uv.y) * step(uv.y, 1.); vec4 t = texture2D(tL, uv); float land = mix(step(g.x, -66.), t.r, inb), L = t.g * inb; vec3 V = normalize(cameraPosition - w); float fr = pow(1. - max(dot(N, V), 0.), 3.);
      float rel = fbm2(g * 1.9), rel2 = fbm2(g * 6.); vec3 sea = vec3(.0045, .0085, .017) * (1. + .5 * rel), soil = vec3(.0085, .0092, .0095) * (.45 + 1.2 * rel2); float snow = smoothstep(40.5, 45.5, g.y + 3. * rel) * .85; soil = mix(soil, vec3(.021, .025, .033) * (.45 + 1.05 * rel2), snow); soil *= .5 + .75 * fbm2(g * 2.6 + 7.) + .5 * n2(g * 15.) * rel; vec3 c = mix(sea, soil, smoothstep(.35, .65, land));
      float moon = max(dot(N, normalize(vec3(.35, .7, .62))), 0.); c *= .35 + 1.6 * moon; vec3 Hh = normalize(V + normalize(vec3(.35, .7, .62))); c += (1. - land) * vec3(.10, .12, .16) * pow(max(dot(N, Hh), 0.), 70.) * (.5 + rel);
      // where the power is out, the towns go dark
      float d = length((g - vec2(-69.6, 44.9)) * vec2(.72, 1.)); float dark = smoothstep(3.6, 1.6, d + .8 * (rel - .5)) + .45 * smoothstep(3., 1., length((g - vec2(-72.3, 42.6)) * vec2(.72, 1.)));
      L *= 1. - clamp(dark, 0., 1.) * mix(.45, .93, uOut); float cl = clouds(N); float shade = clouds(normalize(N + vec3(.004, .010, .004))); vec3 li = mix(vec3(1., .52, .18), vec3(1., .82, .55), smoothstep(.25, .9, L)); c += li * pow(L, 1.35) * 1.75 * (1. - .82 * cl) * (.9 + .2 * sin(uT * 3. + h21(floor(uv * 900.)) * 6.28));
      vec3 cc = vec3(.080, .096, .130) * (.35 + 1.25 * moon) * (1.75 - 1.6 * shade) + li * L * .35; c = mix(c, cc, clamp(cl, 0., .95)); c += vec3(.03, .07, .15) * fr * .75; gl_FragColor = vec4(c, 1.); }`}));n.add(S),n.add(new je(new ut(y*1.022,120,80),new Rt({side:Ut,transparent:!0,depthWrite:!1,blending:Sn,vertexShader:"varying vec3 n, w; void main(){ n = normalize(position); w = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 n, w; void main(){ vec3 V = normalize(w - cameraPosition); float b = dot(cameraPosition, V); float h = sqrt(max(dot(cameraPosition, cameraPosition) - b * b, 0.)); float k = (h - ${y}.) / 2.2; if (k < 0.) discard; vec3 c = mix(vec3(.10, .24, .52), vec3(.16, .34, .20), smoothstep(.10, .5, k)) * exp(-k * 4.2) + vec3(.22, .30, .10) * exp(-pow((k - .42) / .05, 2.)) * .22; gl_FragColor = vec4(c * .9, 1.); }`})));let R=cs({renderer:e,low:t,still:i.still,dry:i.dirty,stars:t?2500:6e3,seed:31,galaxy:{at:[.4,.5,-1],tilt:.8}});n.add(R.root),R.hour("night");for(let Y of["uZen","uMid","uHor"])R.U[Y].value.set(8e-4,9e-4,.0014);R.U.uGlow.value.set(0,0,0),R.U.uMilky.value=.28;let T=[],D=[],U=Jt(88),P=(Y,k,F)=>{let X=0,ie=[];for(;X<Y;){let ae=Se(F[0],F[1],U()),j=Se(F[2],F[3],U());if(!v(ae,j)||F[4]&&!F[4](ae,j)||ie.some(([De,Ie])=>Math.hypot((De-ae)*.72,Ie-j)<F[5]))continue;ie.push([ae,j]);let fe=w(ae,j,y*1.0035);T.push(fe.x,fe.y,fe.z),D.push(X<k?2:U()),X++}};P(118,56,[-71,-67,43.2,47.4,(Y,k)=>Y>-71+(k>45.3?(k-45.3)*.5:0)&&k<47.3&&Y>-70.75-(k-43.2)*.12,.17]),P(82,34,[-75.5,-70.7,41.2,45,(Y,k)=>Y<-70.9,.2]);let L={uK:{value:0},uPx:{value:1},uT:M.uT},N=new ht;N.setAttribute("position",new Ge(T,3)),N.setAttribute("aA",new Ge(D,1));let V=new Mn(N,new Rt({transparent:!0,depthWrite:!1,uniforms:L,vertexShader:"attribute float aA; varying vec3 vC; uniform float uK, uPx, uT; void main(){ float on = aA > 1.5 ? 0. : smoothstep(aA * .8, aA * .8 + .14, uK); float fl = smoothstep(0., .4, on) * (1. - smoothstep(.55, 1., on)); vC = mix(vec3(1.25, .035, .022) * (.85 + .15 * sin(uT * 2. + aA * 40.)), vec3(1.5, 1.02, .56) * .9, on) + fl * 2.2; vec4 q = modelViewMatrix * vec4(position, 1.); gl_PointSize = uPx * (4.4 + fl * 3.) * clamp(62. / -q.z, .8, 1.7); gl_Position = projectionMatrix * q; }",fragmentShader:"varying vec3 vC; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vC, smoothstep(1., .55, r)); }"}));V.frustumCulled=!1,n.add(V);let O=new It(36,1,.5,5e3),W=i.still?1:0,G=0,Q=!1,se=new B;return{scene:n,cam:O,act(Y,k){Y==="night"&&(G=k?1:0,Q=!0,i.still&&(W=G),i.tell("storm",{night:G}),i.dirty())},frame({dt:Y,aspect:k,shift:F,p:X}){!Q&&!i.still&&X>.52&&!G&&(G=1,Q=!0,i.tell("storm",{night:1})),W+=Ct(G-W,-Y*.3,Y*.3),i.still&&!Q&&(W=1),L.uK.value=W,M.uOut.value=1-W,M.uSt.value.copy(w(Se(-65.6,-59.5,W),Se(41.6,45.6,W),1));let ie=Ct((1.15-k)/.65),ae=w(Se(-73.6,-72,ie),Se(31.5,33.2,ie),y+Se(23,30,ie));return O.position.copy(ae).addScaledVector(w(-70,40,1),(X-.5)*2),O.up.copy(se.copy(ae).normalize()),O.fov=Se(40,52,ie),O.lookAt(w(Se(-72.2,-71,ie),Se(44.5,43.4,ie),y*Se(1.028,1.01,ie))),F(0,0),{exposure:1.7,bloom:.14,vignette:.34,grain:.032}},before(Y,k){R.root.position.copy(O.position),R.time(Y,k),M.uT.value=i.still?2:Y,L.uPx.value=k}}}var hs=document.getElementById("film"),Yr=matchMedia("(prefers-reduced-motion: reduce)").matches,ul=matchMedia("(pointer: coarse)").matches||innerWidth<700||(navigator.hardwareConcurrency||8)<4,Dd={flight:.985,star:.3,end:1,webb:.5,storm:.6,court:.5,vault:.5},s_={city:1,forest:1,speed:.88,webb:.8,storm:.88,court:.9,vault:.86,wheels:.85},r_=["star","flight","end"];function o_(){let i=new rl({canvas:hs,antialias:!1,alpha:!0,powerPreference:"high-performance"});i.toneMapping=Bn,i.outputColorSpace=$i,i.shadowMap.enabled=!0,i.shadowMap.type=ss,i.autoClear=!0;let e=vd(i,{low:ul}),t=!0,n=Math.min(devicePixelRatio||1,ul?1.6:innerWidth>1700?1.5:2),s=0,r=0,a={renderer:i,low:ul,still:Yr,dirty:()=>{t=!0},tell:(M,m)=>{let S=window.filmHears;S&&S(M,m)},listeners:{}},c=Object.assign({},hl(a),wd(a),{star:Gi(Ad,a),webb:Gi(Id,a),storm:Gi(Ld,a),court:Gi(Rd,a),vault:Gi(Cd,a)}),l=[...document.querySelectorAll("[data-shot]")].map(M=>({el:M,name:M.dataset.shot,shot:c[M.dataset.shot],ready:!1})).filter(M=>M.shot);function h(){let M=hs.clientWidth,m=hs.clientHeight;M===s&&m===r&&i.getPixelRatio()===n||(s=M,r=m,i.setPixelRatio(n),i.setSize(M,m,!1),e.size(hs.width,hs.height),t=!0)}let p=!1,u=["hero","flight","speed","end"],g=M=>M.el.clientWidth/(Math.min(r,innerHeight)||1);function x(M){if(M.ready||M.asked||p)return;M.asked=p=!0;let m=performance.now(),S=()=>{p=!1;try{e.main.scissorTest=!0,e.main.scissor.set(0,0,8,8),i.setRenderTarget(e.main),i.render(M.shot.scene,M.shot.cam),i.setRenderTarget(null)}catch{}M.took=[Math.round(R-m),Math.round(performance.now()-m)],M.ready=!0,u.includes(M.name)&&l.forEach(T=>{u.includes(T.name)&&(T.ready=!0)}),t=!0},R=m;try{let T=M.shot.scene,D=M.shot.cam;R=performance.now(),M.shot.frame({t:d,dt:0,p:0,aspect:g(M),H:r,W:s,shift(){},el:M.el,warm:!0}),i.setRenderTarget(e.main);let U=i.compileAsync(T,D);i.setRenderTarget(null);let P=!1,L=()=>{P||(P=!0,S())};U.then(L,L),setTimeout(L,M.name==="hero"?6e3:2500)}catch(T){p=!1,console.warn("One picture stays still:",M.name,T)}}let v=0;addEventListener("scroll",()=>{v=performance.now()},{passive:!0});let f=0,d=0,_=0,E=0,y=-1;function w(M){requestAnimationFrame(w);let m=(M-f)/1e3;f=M;let S=Math.min(.05,m);if(h(),!s||!r)return;if(Yr){if(!t&&scrollY===y)return;y=scrollY,t=!1}i.setRenderTarget(null),i.setScissorTest(!1),i.setClearColor(0,0),i.clear(),d+=S;let R=0,T=null,D=1e9;for(let U of l){let P=U.el.getBoundingClientRect();if(!U.ready){let Be=P.top>r?P.top-r:P.bottom<0?-P.bottom*1.5:0;Be<D&&(D=Be,T=U)}let L=Math.max(0,P.top),N=Math.min(r,P.bottom);if(N-L<2||P.width<2){U.on=!1;continue}if(!U.ready||R++>1)continue;let V=innerHeight,O=P.height>V*1.3?Math.min(1,Math.max(0,-P.top/(P.height-V))):Math.min(1,Math.max(0,(V-P.top)/(V+P.height))),W=U.shot;Yr&&Dd[U.name]!==void 0&&(O=Dd[U.name]);let G=W.cam,Q=P.left+P.width/2,se=0,Y=0,k=(Be,$e)=>{se=Be,Y=$e},F=W.frame({t:d,dt:S,p:O,aspect:P.width/Math.min(r,innerHeight),H:r,W:P.width,shift:k,el:U.el,first:!U.on});G.aspect=s/r;let X=Math.min(r,V),ie=r_.includes(U.name)?-.85*(P.top>0?P.top:Math.min(0,P.bottom-X)):(s_[U.name]||0)*(X/2-(P.top+P.height/2));G.setViewOffset(s,r,s/2-Q+se*P.width,Y*r+ie,s,r),G.updateProjectionMatrix(),G.updateMatrixWorld(),W.before&&W.before(d,n);let ae=n,j=Math.max(0,Math.floor(P.left*ae)),fe=Math.min(hs.width,Math.ceil(P.right*ae)),De=Math.max(0,Math.floor((r-N)*ae)),Ie=Math.min(hs.height,Math.ceil((r-L)*ae));fe<=j||Ie<=De||(F.seed=Yr?0:d*61%97,F.frame=[j,0,fe-j,r*ae],e.shoot(W.scene,G,[j,De,fe-j,Ie-De],F),U.live||(U.live=!0,U.el.classList.add("live")),U.on=!0)}if(R&&!document.documentElement.classList.contains("film-on")&&document.documentElement.classList.add("film-on"),T&&!p&&(D<r*.7||D<r*2.6&&M-v>160||d>13&&M-v>700)&&x(T),R&&!Yr&&!p&&m<.4&&d>.6&&(E++,_+=m,E>=28)){let U=_/E;U>.0235&&n>.7&&(n=Math.max(.7,n*Math.max(.6,Math.sqrt(.0175/U)))),E=_=0}}window.FILM={act(M,m,S){c[M]?.act?.(m,S)},get info(){return{took:l.map(M=>M.name+":"+M.took),calls:i.info.render.calls,tris:i.info.render.triangles,ratio:n,low:ul}},shots:c},document.fonts?.ready.then(()=>{t=!0}),requestAnimationFrame(M=>{f=M,w(M)})}try{o_()}catch(i){console.warn("The moving picture could not start, so the drawn stills stay.",i),document.documentElement.classList.add("film-off")}})();
