var Ut={biber:105046,falter:135446,frosch:88710,gull:32002,harbor:2186810,items:131270,items2:96474,items3:107606,knips:139346,lobby:295706,mondzeug:37330,moon:106682,office:352378,praxis:360022,rohr:32310,stelz:127834,strand:732882,tako:133162,tilda:171794,tower:470058,tusche:124154,wald:945866,wolf:137942};var Af=0,qh=1,Rf=2;var jh=1,wc=2,Ti=3,ii=0,tn=1,pn=2,ai=0,Hi=1,Zi=2,Yh=3,Zh=4,Cf=5,us=100,If=101,kf=102,Pf=103,Df=104,Lf=200,Ff=201,Nf=202,Uf=203,sc=204,rc=205,zf=206,Of=207,Bf=208,Hf=209,Gf=210,Vf=211,Wf=212,Kf=213,Xf=214,Sc=0,Tc=1,Ec=2,Bs=3,Ac=4,Rc=5,Cc=6,Ic=7,kc=0,qf=1,jf=2,Ji=0,Pc=1,Dc=2,Lc=3,Zs=4,Fc=5,Nc=6,Uc=7,Fh="attached",Yf="detached",Jh=300,Js=301,Qs=302,zc=303,Oc=304,so=306,_i=1e3,bi=1001,Hr=1002,Xt=1003,Bc=1004;var $s=1005;var _n=1006,ea=1007;var oi=1008;var ci=1009,Qh=1010,$h=1011,ta=1012,Hc=1013,xs=1014,qn=1015,yn=1016,Gc=1017,Vc=1018,na=1020,eu=35902,tu=35899,nu=1021,iu=1022,zn=1023,Gr=1026,ia=1027,Wc=1028,Kc=1029,su=1030,Xc=1031;var qc=1033,ro=33776,ao=33777,oo=33778,co=33779,jc=35840,Yc=35841,Zc=35842,Jc=35843,Qc=36196,$c=37492,el=37496,tl=37808,nl=37809,il=37810,sl=37811,rl=37812,al=37813,ol=37814,cl=37815,ll=37816,hl=37817,ul=37818,dl=37819,fl=37820,pl=37821,ml=36492,gl=36494,bl=36495,xl=36283,_l=36284,vl=36285,yl=36286;var Hs=2300,Gs=2301,ic=2302,Nh=2400,Uh=2401,zh=2402,Zf=2500;var ru=0,lo=1,sa=2,Jf=3200,Qf=3201;var Ml=0,$f=1,Qi="",zt="srgb",rn="srgb-linear",ka="linear",ot="srgb";var Os=7680;var Oh=519,ep=512,tp=513,np=514,au=515,ip=516,sp=517,rp=518,ap=519,ac=35044;var ou="300 es",ti=2e3,Pa=2001;var Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bd=1234567,Ca=Math.PI/180,Vs=180/Math.PI;function ni(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function cu(i,e){return(i%e+e)%e}function bg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function xg(i,e,t){return i!==e?(t-i)/(e-i):0}function Ia(i,e,t){return(1-t)*i+t*e}function _g(i,e,t,n){return Ia(i,e,1-Math.exp(-t*n))}function vg(i,e=1){return e-Math.abs(cu(i,e*2)-e)}function yg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Mg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function wg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Sg(i,e){return i+Math.random()*(e-i)}function Tg(i){return i*(.5-Math.random())}function Eg(i){i!==void 0&&(Bd=i);let e=Bd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ag(i){return i*Ca}function Rg(i){return i*Vs}function Cg(i){return(i&i-1)===0&&i!==0}function Ig(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*d,o*l);break;case"YZY":i.set(c*d,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*d,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ei(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var lu={DEG2RAD:Ca,RAD2DEG:Vs,generateUUID:ni,clamp:Ze,euclideanModulo:cu,mapLinear:bg,inverseLerp:xg,lerp:Ia,damp:_g,pingpong:vg,smoothstep:yg,smootherstep:Mg,randInt:wg,randFloat:Sg,randFloatSpread:Tg,seededRandom:Eg,degToRad:Ag,radToDeg:Rg,isPowerOfTwo:Cg,ceilPowerOfTwo:Ig,floorPowerOfTwo:kg,setQuaternionFromProperEuler:Pg,normalize:dt,denormalize:ei},xe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=b;return}if(h!==b||c!==d||l!==p||u!==g){let m=1-o,f=c*d+l*p+u*g+h*b,M=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){let v=Math.sqrt(w),E=Math.atan2(v,f*M);m=Math.sin(m*E)/v,o=Math.sin(o*E)/v}let x=o*M;if(c=c*m+d*x,l=l*m+p*x,u=u*m+g*x,h=h*m+b*x,m===1-o){let v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*p-l*d,e[t+1]=c*g+u*d+l*h-o*p,e[t+2]=l*g+u*p+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"YZX":this._x=d*u*h+l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h-d*p*g;break;case"XZY":this._x=d*u*h-l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oh.copy(this).projectOnVector(e),this.sub(oh)}reflect(e){return this.sub(oh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oh=new I,Hd=new Tn,Ge=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],p=n[5],g=n[8],b=s[0],m=s[3],f=s[6],M=s[1],w=s[4],x=s[7],v=s[2],E=s[5],R=s[8];return r[0]=a*b+o*M+c*v,r[3]=a*m+o*w+c*E,r[6]=a*f+o*x+c*R,r[1]=l*b+u*M+h*v,r[4]=l*m+u*w+h*E,r[7]=l*f+u*x+h*R,r[2]=d*b+p*M+g*v,r[5]=d*m+p*w+g*E,r[8]=d*f+p*x+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,p=l*r-a*c,g=t*h+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(s*l-u*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ch.makeScale(e,t)),this}rotate(e){return this.premultiply(ch.makeRotation(-e)),this}translate(e,t){return this.premultiply(ch.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ch=new Ge;function hu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function op(){let i=Vr("canvas");return i.style.display="block",i}var Gd={};function Wr(i){i in Gd||(Gd[i]=!0,console.warn(i))}function cp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Vd=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dg(){let i={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rn]:{primaries:e,whitePoint:n,transfer:ka,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),i}var qe=Dg();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mr,oc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Mr===void 0&&(Mr=Vr("canvas")),Mr.width=e.width,Mr.height=e.height;let s=Mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lg=0,Kr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lh(s[a].image)):r.push(lh(s[a]))}else r=lh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function lh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fg=0,hh=new I,Yt=class i extends Gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bi,s=bi,r=_n,a=oi,o=zn,c=ci,l=i.DEFAULT_ANISOTROPY,u=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=ni(),this.name="",this.source=new Kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hh).x}get height(){return this.source.getSize(hh).y}get depth(){return this.source.getSize(hh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _i:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case Hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _i:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case Hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Jh;Yt.DEFAULT_ANISOTROPY=1;var rt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],g=c[9],b=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,x=(p+1)/2,v=(f+1)/2,E=(u+d)/4,R=(h+b)/4,L=(g+m)/4;return w>x&&w>v?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=R/n):x>v?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=L/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=R/r,s=L/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-b)/M,this.z=(d-u)/M,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cc=class extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Yt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Kr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends cc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Da=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lc=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(e.matrixWorld),this.union(Io)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xa),ko.subVectors(this.max,xa),wr.subVectors(e.a,xa),Sr.subVectors(e.b,xa),Tr.subVectors(e.c,xa),rs.subVectors(Sr,wr),as.subVectors(Tr,Sr),Fs.subVectors(wr,Tr);let t=[0,-rs.z,rs.y,0,-as.z,as.y,0,-Fs.z,Fs.y,rs.z,0,-rs.x,as.z,0,-as.x,Fs.z,0,-Fs.x,-rs.y,rs.x,0,-as.y,as.x,0,-Fs.y,Fs.x,0];return!uh(t,wr,Sr,Tr,ko)||(t=[1,0,0,0,1,0,0,0,1],!uh(t,wr,Sr,Tr,ko))?!1:(Po.crossVectors(rs,as),t=[Po.x,Po.y,Po.z],uh(t,wr,Sr,Tr,ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new I,new I,new I,new I,new I,new I,new I,new I],Jn=new I,Io=new vn,wr=new I,Sr=new I,Tr=new I,rs=new I,as=new I,Fs=new I,xa=new I,ko=new I,Po=new I,Ns=new I;function uh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ns.fromArray(i,r);let o=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),c=e.dot(Ns),l=t.dot(Ns),u=n.dot(Ns);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Ng=new vn,_a=new I,dh=new I,En=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ng.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);let t=_a.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_a,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add(dh)),this.expandByPoint(_a.copy(e.center).sub(dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Li=new I,fh=new I,Do=new I,os=new I,ph=new I,Lo=new I,mh=new I,ds=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fh.copy(e).add(t).multiplyScalar(.5),Do.copy(t).sub(e).normalize(),os.copy(this.origin).sub(fh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Do),o=os.dot(this.direction),c=-os.dot(Do),l=os.lengthSq(),u=Math.abs(1-a*a),h,d,p,g;if(u>0)if(h=a*c-o,d=a*o-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let b=1/u;h*=b,d*=b,p=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(fh).addScaledVector(Do,d),p}intersectSphere(e,t){Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,s,r){ph.subVectors(t,e),Lo.subVectors(n,e),mh.crossVectors(ph,Lo);let a=this.direction.dot(mh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;os.subVectors(this.origin,e);let c=o*this.direction.dot(Lo.crossVectors(os,Lo));if(c<0)return null;let l=o*this.direction.dot(ph.cross(os));if(l<0||c+l>a)return null;let u=-o*os.dot(mh);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class i{constructor(e,t,n,s,r,a,o,c,l,u,h,d,p,g,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,d,p,g,b,m)}set(e,t,n,s,r,a,o,c,l,u,h,d,p,g,b,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=b,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Er.setFromMatrixColumn(e,0).length(),r=1/Er.setFromMatrixColumn(e,1).length(),a=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,p=a*h,g=o*u,b=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,p=c*h,g=l*u,b=l*h;t[0]=d+b*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,p=c*h,g=l*u,b=l*h;t[0]=d-b*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,p=a*h,g=o*u,b=o*h;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+b,t[1]=c*h,t[5]=b*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=b-d*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+g,t[10]=d-b*h}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+b,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ug,e,zg)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),cs.crossVectors(n,Fn),cs.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),cs.crossVectors(n,Fn)),cs.normalize(),Fo.crossVectors(Fn,cs),s[0]=cs.x,s[4]=Fo.x,s[8]=Fn.x,s[1]=cs.y,s[5]=Fo.y,s[9]=Fn.y,s[2]=cs.z,s[6]=Fo.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],p=n[13],g=n[2],b=n[6],m=n[10],f=n[14],M=n[3],w=n[7],x=n[11],v=n[15],E=s[0],R=s[4],L=s[8],T=s[12],S=s[1],k=s[5],D=s[9],z=s[13],H=s[2],X=s[6],V=s[10],te=s[14],G=s[3],ae=s[7],de=s[11],Ae=s[15];return r[0]=a*E+o*S+c*H+l*G,r[4]=a*R+o*k+c*X+l*ae,r[8]=a*L+o*D+c*V+l*de,r[12]=a*T+o*z+c*te+l*Ae,r[1]=u*E+h*S+d*H+p*G,r[5]=u*R+h*k+d*X+p*ae,r[9]=u*L+h*D+d*V+p*de,r[13]=u*T+h*z+d*te+p*Ae,r[2]=g*E+b*S+m*H+f*G,r[6]=g*R+b*k+m*X+f*ae,r[10]=g*L+b*D+m*V+f*de,r[14]=g*T+b*z+m*te+f*Ae,r[3]=M*E+w*S+x*H+v*G,r[7]=M*R+w*k+x*X+v*ae,r[11]=M*L+w*D+x*V+v*de,r[15]=M*T+w*z+x*te+v*Ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],b=e[7],m=e[11],f=e[15];return g*(+r*c*h-s*l*h-r*o*d+n*l*d+s*o*p-n*c*p)+b*(+t*c*p-t*l*d+r*a*d-s*a*p+s*l*u-r*c*u)+m*(+t*l*h-t*o*p-r*a*h+n*a*p+r*o*u-n*l*u)+f*(-s*o*u-t*c*h+t*o*d+s*a*h-n*a*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],b=e[13],m=e[14],f=e[15],M=h*m*l-b*d*l+b*c*p-o*m*p-h*c*f+o*d*f,w=g*d*l-u*m*l-g*c*p+a*m*p+u*c*f-a*d*f,x=u*b*l-g*h*l+g*o*p-a*b*p-u*o*f+a*h*f,v=g*h*c-u*b*c-g*o*d+a*b*d+u*o*m-a*h*m,E=t*M+n*w+s*x+r*v;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=M*R,e[1]=(b*d*r-h*m*r-b*s*p+n*m*p+h*s*f-n*d*f)*R,e[2]=(o*m*r-b*c*r+b*s*l-n*m*l-o*s*f+n*c*f)*R,e[3]=(h*c*r-o*d*r-h*s*l+n*d*l+o*s*p-n*c*p)*R,e[4]=w*R,e[5]=(u*m*r-g*d*r+g*s*p-t*m*p-u*s*f+t*d*f)*R,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*f-t*c*f)*R,e[7]=(a*d*r-u*c*r+u*s*l-t*d*l-a*s*p+t*c*p)*R,e[8]=x*R,e[9]=(g*h*r-u*b*r-g*n*p+t*b*p+u*n*f-t*h*f)*R,e[10]=(a*b*r-g*o*r+g*n*l-t*b*l-a*n*f+t*o*f)*R,e[11]=(u*o*r-a*h*r-u*n*l+t*h*l+a*n*p-t*o*p)*R,e[12]=v*R,e[13]=(u*b*s-g*h*s+g*n*d-t*b*d-u*n*m+t*h*m)*R,e[14]=(g*o*s-a*b*s-g*n*c+t*b*c+a*n*m-t*o*m)*R,e[15]=(a*h*s-u*o*s+u*n*c-t*h*c-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,p=r*u,g=r*h,b=a*u,m=a*h,f=o*h,M=c*l,w=c*u,x=c*h,v=n.x,E=n.y,R=n.z;return s[0]=(1-(b+f))*v,s[1]=(p+x)*v,s[2]=(g-w)*v,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(d+f))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(g+w)*R,s[9]=(m-M)*R,s[10]=(1-(d+b))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Er.set(s[0],s[1],s[2]).length(),a=Er.set(s[4],s[5],s[6]).length(),o=Er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);let l=1/r,u=1/a,h=1/o;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,t.setFromRotationMatrix(Qn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ti,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,b;if(c)g=r/(a-r),b=a*r/(a-r);else if(o===ti)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Pa)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ti,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,b;if(c)g=1/(a-r),b=a/(a-r);else if(o===ti)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===Pa)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Er=new I,Qn=new Be,Ug=new I(0,0,0),zg=new I(1,1,1),cs=new I,Fo=new I,Fn=new I,Kd=new Be,Xd=new Tn,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xd.setFromEuler(this),this.setFromQuaternion(Xd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Og=0,qd=new I,Ar=new Tn,Fi=new Be,No=new I,va=new I,Bg=new I,Hg=new Tn,jd=new I(1,0,0),Yd=new I(0,1,0),Zd=new I(0,0,1),Jd={type:"added"},Gg={type:"removed"},Rr={type:"childadded",child:null},gh={type:"childremoved",child:null},St=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Xn,n=new Tn,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ge}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.premultiply(Ar),this}rotateX(e){return this.rotateOnAxis(jd,e)}rotateY(e){return this.rotateOnAxis(Yd,e)}rotateZ(e){return this.rotateOnAxis(Zd,e)}translateOnAxis(e,t){return qd.copy(e).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jd,e)}translateY(e){return this.translateOnAxis(Yd,e)}translateZ(e){return this.translateOnAxis(Zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?No.copy(e):No.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(va,No,this.up):Fi.lookAt(No,va,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(Fi),this.quaternion.premultiply(Ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jd),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gg),gh.child=e,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jd),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,e,Bg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,Hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};St.DEFAULT_UP=new I(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new I,Ni=new I,bh=new I,Ui=new I,Cr=new I,Ir=new I,Qd=new I,xh=new I,_h=new I,vh=new I,yh=new rt,Mh=new rt,wh=new rt,Oi=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),Ni.subVectors(n,t),bh.subVectors(e,t);let a=$n.dot($n),o=$n.dot(Ni),c=$n.dot(bh),l=Ni.dot(Ni),u=Ni.dot(bh),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ui.x),c.addScaledVector(a,Ui.y),c.addScaledVector(o,Ui.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return yh.setScalar(0),Mh.setScalar(0),wh.setScalar(0),yh.fromBufferAttribute(e,t),Mh.fromBufferAttribute(e,n),wh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yh,r.x),a.addScaledVector(Mh,r.y),a.addScaledVector(wh,r.z),a}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),Ni.subVectors(e,t),$n.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),$n.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Cr.subVectors(s,n),Ir.subVectors(r,n),xh.subVectors(e,n);let c=Cr.dot(xh),l=Ir.dot(xh);if(c<=0&&l<=0)return t.copy(n);_h.subVectors(e,s);let u=Cr.dot(_h),h=Ir.dot(_h);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Cr,a);vh.subVectors(e,r);let p=Cr.dot(vh),g=Ir.dot(vh);if(g>=0&&p<=g)return t.copy(r);let b=p*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ir,o);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Qd.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Qd,o);let f=1/(m+b+d);return a=b*f,o=d*f,t.copy(n).addScaledVector(Cr,a).addScaledVector(Ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Sh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=qe.workingColorSpace){if(e=cu(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Sh(a,r,e+1/3),this.g=Sh(a,r,e),this.b=Sh(a,r,e-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=lp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return qe.workingToColorSpace(dn.copy(this),e),Math.round(Ze(dn.r*255,0,255))*65536+Math.round(Ze(dn.g*255,0,255))*256+Math.round(Ze(dn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=zt){qe.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(Uo);let n=Ia(ls.h,Uo.h,t),s=Ia(ls.s,Uo.s,t),r=Ia(ls.l,Uo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new oe;oe.NAMES=lp;var Vg=0,fn=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=Hi,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sc,this.blendDst=rc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sc&&(n.blendSrc=this.blendSrc),this.blendDst!==rc&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pt=class extends fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new I,zo=new xe,Wg=0,kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ac,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ac&&(e.usage=this.usage),e}};var La=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fa=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Kg=0,Wn=new Be,Th=new St,kr=new I,Nn=new vn,ya=new vn,en=new I,Ot=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hu(e)?Fa:La)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return Th.lookAt(e),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ya.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Nn.min,ya.min),Nn.expandByPoint(en),en.addVectors(Nn.max,ya.max),Nn.expandByPoint(en)):(Nn.expandByPoint(ya.min),Nn.expandByPoint(ya.max))}Nn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)en.fromBufferAttribute(o,l),c&&(kr.fromBufferAttribute(e,l),en.add(kr)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new I,c[L]=new I;let l=new I,u=new I,h=new I,d=new xe,p=new xe,g=new xe,b=new I,m=new I;function f(L,T,S){l.fromBufferAttribute(n,L),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,S),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,S),u.sub(l),h.sub(l),p.sub(d),g.sub(d);let k=1/(p.x*g.y-g.x*p.y);isFinite(k)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(k),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(k),o[L].add(b),o[T].add(b),o[S].add(b),c[L].add(m),c[T].add(m),c[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,T=M.length;L<T;++L){let S=M[L],k=S.start,D=S.count;for(let z=k,H=k+D;z<H;z+=3)f(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let w=new I,x=new I,v=new I,E=new I;function R(L){v.fromBufferAttribute(s,L),E.copy(v);let T=o[L];w.copy(T),w.sub(v.multiplyScalar(v.dot(T))).normalize(),x.crossVectors(E,T);let k=x.dot(c[L])<0?-1:1;a.setXYZW(L,w.x,w.y,w.z,k)}for(let L=0,T=M.length;L<T;++L){let S=M[L],k=S.start,D=S.count;for(let z=k,H=k+D;z<H;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,u=new I,h=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),p=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?p=c[b]*o.data.stride+o.offset:p=c[b]*u;for(let f=0;f<u;f++)d[g++]=l[p++]}return new kt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$d=new Be,Us=new ds,Oo=new En,ef=new I,Bo=new I,Ho=new I,Go=new I,Eh=new I,Vo=new I,tf=new I,Wo=new I,at=class extends St{constructor(e=new Ot,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Vo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(Eh.fromBufferAttribute(h,e),a?Vo.addScaledVector(Eh,u):Vo.addScaledVector(Eh.sub(t),u))}t.add(Vo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(Oo.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Oo,ef)===null||Us.origin.distanceToSquared(ef)>(e.far-e.near)**2))&&($d.copy(r).invert(),Us.copy(e.ray).applyMatrix4($d),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,v=w;x<v;x+=3){let E=o.getX(x),R=o.getX(x+1),L=o.getX(x+2);s=Ko(this,f,e,n,l,u,h,E,R,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=g,f=b;m<f;m+=3){let M=o.getX(m),w=o.getX(m+1),x=o.getX(m+2);s=Ko(this,a,e,n,l,u,h,M,w,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),w=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,v=w;x<v;x+=3){let E=x,R=x+1,L=x+2;s=Ko(this,f,e,n,l,u,h,E,R,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let m=g,f=b;m<f;m+=3){let M=m,w=m+1,x=m+2;s=Ko(this,a,e,n,l,u,h,M,w,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Xg(i,e,t,n,s,r,a,o){let c;if(e.side===tn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ii,o),c===null)return null;Wo.copy(o),Wo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Wo);return l<t.near||l>t.far?null:{distance:l,point:Wo.clone(),object:i}}function Ko(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Bo),i.getVertexPosition(c,Ho),i.getVertexPosition(l,Go);let u=Xg(i,e,t,n,Bo,Ho,Go,tf);if(u){let h=new I;Oi.getBarycoord(tf,Bo,Ho,Go,h),s&&(u.uv=Oi.getInterpolatedAttribute(s,o,c,l,h,new xe)),r&&(u.uv1=Oi.getInterpolatedAttribute(r,o,c,l,h,new xe)),a&&(u.normal=Oi.getInterpolatedAttribute(a,o,c,l,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new I,materialIndex:0};Oi.getNormal(Bo,Ho,Go,d.normal),u.face=d,u.barycoord=h}return u}var qr=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(h,2));function g(b,m,f,M,w,x,v,E,R,L,T){let S=x/R,k=v/L,D=x/2,z=v/2,H=E/2,X=R+1,V=L+1,te=0,G=0,ae=new I;for(let de=0;de<V;de++){let Ae=de*k-z;for(let Ye=0;Ye<X;Ye++){let _t=Ye*S-D;ae[b]=_t*M,ae[m]=Ae*w,ae[f]=H,l.push(ae.x,ae.y,ae.z),ae[b]=0,ae[m]=0,ae[f]=E>0?1:-1,u.push(ae.x,ae.y,ae.z),h.push(Ye/R),h.push(1-de/L),te+=1}}for(let de=0;de<L;de++)for(let Ae=0;Ae<R;Ae++){let Ye=d+Ae+X*de,_t=d+Ae+X*(de+1),Et=d+(Ae+1)+X*(de+1),lt=d+(Ae+1)+X*de;c.push(Ye,_t,lt),c.push(_t,Et,lt),G+=6}o.addGroup(p,G,T),p+=G,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=er(i[t]);for(let s in n)e[s]=n[s]}return e}function qg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var $i={clone:er,merge:mn},jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jg,this.fragmentShader=Yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=qg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Na=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new I,nf=new xe,sf=new xe,Wt=class extends Na{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,nf,sf),t.subVectors(sf,nf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ca*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pr=-90,Dr=1,hc=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(Pr,Dr,e,t);s.layers=this.layers,this.add(s);let r=new Wt(Pr,Dr,e,t);r.layers=this.layers,this.add(r);let a=new Wt(Pr,Dr,e,t);a.layers=this.layers,this.add(a);let o=new Wt(Pr,Dr,e,t);o.layers=this.layers,this.add(o);let c=new Wt(Pr,Dr,e,t);c.layers=this.layers,this.add(c);let l=new Wt(Pr,Dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ua=class extends Yt{constructor(e=[],t=Js,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uc=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ua(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qr(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:ai});r.uniforms.tEquirect.value=t;let a=new at(s,r),o=t.minFilter;return t.minFilter===oi&&(t.minFilter=_n),new hc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},sn=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zg={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),f=this._getHandJoint(l,b);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},za=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new oe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fs=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ws=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ac,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new I,ps=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ei(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Vi=class extends fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lr,Ma=new I,Fr=new I,Nr=new I,Ur=new xe,wa=new xe,hp=new Be,Xo=new I,Sa=new I,qo=new I,rf=new xe,Ah=new xe,af=new xe,ms=class extends St{constructor(e=new Vi){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ws(t,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new ps(n,3,0,!1)),Lr.setAttribute("uv",new ps(n,2,3,!1))}this.geometry=Lr,this.material=e,this.center=new xe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fr.setFromMatrixScale(this.matrixWorld),hp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fr.multiplyScalar(-Nr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;jo(Xo.set(-.5,-.5,0),Nr,a,Fr,s,r),jo(Sa.set(.5,-.5,0),Nr,a,Fr,s,r),jo(qo.set(.5,.5,0),Nr,a,Fr,s,r),rf.set(0,0),Ah.set(1,0),af.set(1,1);let o=e.ray.intersectTriangle(Xo,Sa,qo,!1,Ma);if(o===null&&(jo(Sa.set(-.5,.5,0),Nr,a,Fr,s,r),Ah.set(0,1),o=e.ray.intersectTriangle(Xo,qo,Sa,!1,Ma),o===null))return;let c=e.ray.origin.distanceTo(Ma);c<e.near||c>e.far||t.push({distance:c,point:Ma.clone(),uv:Oi.getInterpolation(Ma,Xo,Sa,qo,rf,Ah,af,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function jo(i,e,t,n,s,r){Ur.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(wa.x=r*Ur.x-s*Ur.y,wa.y=s*Ur.x+r*Ur.y):wa.copy(Ur),i.copy(e),i.x+=wa.x,i.y+=wa.y,i.applyMatrix4(hp)}var of=new I,cf=new rt,lf=new rt,Jg=new I,hf=new Be,Yo=new I,Rh=new En,uf=new Be,Ch=new ds,Oa=class extends at{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fh,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Yo),this.boundingBox.expandByPoint(Yo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new En),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Yo),this.boundingSphere.expandByPoint(Yo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rh.copy(this.boundingSphere),Rh.applyMatrix4(s),e.ray.intersectsSphere(Rh)!==!1&&(uf.copy(s).invert(),Ch.copy(e.ray).applyMatrix4(uf),!(this.boundingBox!==null&&Ch.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ch)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;cf.fromBufferAttribute(s.attributes.skinIndex,e),lf.fromBufferAttribute(s.attributes.skinWeight,e),of.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=lf.getComponent(r);if(a!==0){let o=cf.getComponent(r);hf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Jg.copy(of).applyMatrix4(hf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Yr=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ba=class extends Yt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Xt,u=Xt,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},df=new Be,Qg=new Be,Ha=class i{constructor(e=[],t=[]){this.uuid=ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Qg;df.multiplyMatrices(o,t[r]),df.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ba(t,e,e,zn,qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Yr),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},gs=class extends kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zr=new Be,ff=new Be,Zo=[],pf=new vn,$g=new Be,Ta=new at,Ea=new En,Ga=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$g)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zr),pf.copy(e.boundingBox).applyMatrix4(zr),this.boundingBox.union(pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zr),Ea.copy(e.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(n),e.ray.intersectsSphere(Ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),ff.multiplyMatrices(n,zr),Ta.matrixWorld=ff,Ta.raycast(e,Zo);for(let a=0,o=Zo.length;a<o;a++){let c=Zo[a];c.instanceId=r,c.object=this,t.push(c)}Zo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ba(new Float32Array(s*this.count),s,this.count,Wc,qn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ih=new I,eb=new I,tb=new Ge,Kn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ih.subVectors(n,t).cross(eb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ih),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tb.getNormalMatrix(e),s=this.coplanarPoint(Ih).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zs=new En,nb=new xe(.5,.5),Jo=new I,Zr=class{constructor(e=new Kn,t=new Kn,n=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],b=r[9],m=r[10],f=r[11],M=r[12],w=r[13],x=r[14],v=r[15];if(s[0].setComponents(l-a,p-u,f-g,v-M).normalize(),s[1].setComponents(l+a,p+u,f+g,v+M).normalize(),s[2].setComponents(l+o,p+h,f+b,v+w).normalize(),s[3].setComponents(l-o,p-h,f-b,v-w).normalize(),n)s[4].setComponents(c,d,m,x).normalize(),s[5].setComponents(l-c,p-d,f-m,v-x).normalize();else if(s[4].setComponents(l-c,p-d,f-m,v-x).normalize(),t===ti)s[5].setComponents(l+c,p+d,f+m,v+x).normalize();else if(t===Pa)s[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){zs.center.set(0,0,0);let t=nb.distanceTo(e.center);return zs.radius=.7071067811865476+t,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Jo.x=s.normal.x>0?e.max.x:e.min.x,Jo.y=s.normal.y>0?e.max.y:e.min.y,Jo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Jr=class extends fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},dc=new I,fc=new I,mf=new Be,Aa=new ds,Qo=new En,kh=new I,gf=new I,Ks=class extends St{constructor(e=new Ot,t=new Jr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)dc.fromBufferAttribute(t,s-1),fc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=dc.distanceTo(fc);e.setAttribute("lineDistance",new bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,e.ray.intersectsSphere(Qo)===!1)return;mf.copy(s).invert(),Aa.copy(e.ray).applyMatrix4(mf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let f=u.getX(b),M=u.getX(b+1),w=$o(this,e,Aa,c,f,M,b);w&&t.push(w)}if(this.isLineLoop){let b=u.getX(g-1),m=u.getX(p),f=$o(this,e,Aa,c,b,m,g-1);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let f=$o(this,e,Aa,c,b,b+1,b);f&&t.push(f)}if(this.isLineLoop){let b=$o(this,e,Aa,c,g-1,p,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $o(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(dc.fromBufferAttribute(o,s),fc.fromBufferAttribute(o,r),t.distanceSqToSegment(dc,fc,kh,gf)>n)return;kh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(kh);if(!(l<e.near||l>e.far))return{distance:l,point:gf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var bf=new I,xf=new I,Va=class extends Ks{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)bf.fromBufferAttribute(t,s),xf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bf.distanceTo(xf);e.setAttribute("lineDistance",new bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wa=class extends Ks{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Wi=class extends fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_f=new Be,Bh=new ds,ec=new En,tc=new I,bs=class extends St{constructor(e=new Ot,t=new Wi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(s),ec.radius+=r,e.ray.intersectsSphere(ec)===!1)return;_f.copy(s).invert(),Bh.copy(e.ray).applyMatrix4(_f);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=d,b=p;g<b;g++){let m=l.getX(g);tc.fromBufferAttribute(h,m),vf(tc,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,b=p;g<b;g++)tc.fromBufferAttribute(h,g),vf(tc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vf(i,e,t,n,s,r,a){let o=Bh.distanceSqToPoint(i);if(o<t){let c=new I;Bh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var si=class extends Yt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ka=class extends Yt{constructor(e,t,n=xs,s,r,a,o=Xt,c=Xt,l,u=Gr,h=1){if(u!==Gr&&u!==ia)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xa=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var qa=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,u=new xe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let p=n+h/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(o,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Un=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,p=[],g=[],b=[],m=[];for(let f=0;f<u;f++){let M=f*d-a;for(let w=0;w<l;w++){let x=w*h-r;g.push(x,-M,0),b.push(0,0,1),m.push(w/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<o;M++){let w=M+l*f,x=M+l*(f+1),v=M+1+l*(f+1),E=M+1+l*f;p.push(w,x,E),p.push(x,v,E)}this.setIndex(p),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(b,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xs=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new I,d=new I,p=[],g=[],b=[],m=[];for(let f=0;f<=n;f++){let M=[],w=f/n,x=0;f===0&&a===0?x=.5/t:f===n&&c===Math.PI&&(x=-.5/t);for(let v=0;v<=t;v++){let E=v/t;h.x=-e*Math.cos(s+E*r)*Math.sin(a+w*o),h.y=e*Math.cos(a+w*o),h.z=e*Math.sin(s+E*r)*Math.sin(a+w*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),b.push(d.x,d.y,d.z),m.push(E+x,1-w),M.push(l++)}u.push(M)}for(let f=0;f<n;f++)for(let M=0;M<t;M++){let w=u[f][M+1],x=u[f][M],v=u[f+1][M],E=u[f+1][M+1];(f!==0||a>0)&&p.push(w,x,E),(f!==n-1||c<Math.PI)&&p.push(x,v,E)}this.setIndex(p),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(b,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ja=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],u=new I,h=new I,d=new I;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let b=g/s*r,m=p/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(b),h.y=(e+t*Math.cos(m))*Math.sin(b),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let b=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,M=(s+1)*p+g;a.push(b,m,M),a.push(m,f,M)}this.setIndex(a),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ya=class extends Tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vi=class extends fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends vi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Za=class extends fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pc=class extends fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mc=class extends fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ib(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sb(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function yf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function up(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gc=class extends Ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uh:r=e,o=2*t-n;break;case zh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Uh:a=e,c=2*n-t;break;case zh:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,f=-d*m+2*d*b-d*g,M=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*g+1,w=(-1-p)*m+(1.5+p)*b+.5*g,x=p*m-p*b;for(let v=0;v!==o;++v)r[v]=f*a[u+v]+M*a[l+v]+w*a[c+v]+x*a[h+v];return r}},bc=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},xc=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nc(t,this.TimeBufferType),this.values=nc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nc(e.times,Array),values:nc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hs:t=this.InterpolantFactoryMethodDiscrete;break;case Gs:t=this.InterpolantFactoryMethodLinear;break;case ic:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&ib(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ic,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,d=h-n,p=h+n;for(let g=0;g!==n;++g){let b=t[h+g];if(b!==t[d+g]||b!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Gs;var Xi=class extends Rn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Hs;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Ja.prototype.ValueTypeName="color";var yi=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};yi.prototype.ValueTypeName="number";var _c=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Tn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Mi=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}};Mi.prototype.ValueTypeName="quaternion";Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Rn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Hs;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};wi.prototype.ValueTypeName="vector";var Qa=class{constructor(e="",t=-1,n=[],s=Zf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(ab(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Rn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=sb(c);c=yf(c,1,u),l=yf(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new yi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,p,g,b){if(p.length!==0){let m=[],f=[];up(p,m,f,g),m.length!==0&&b.push(new h(d,m,f))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let b=0;b<d[g].morphTargets.length;b++)p[d[g].morphTargets[b]]=-1;for(let b in p){let m=[],f=[];for(let M=0;M!==d[g].morphTargets.length;++M){let w=d[g];m.push(w.time),f.push(w.morphTarget===b?1:0)}s.push(new yi(".morphTargetInfluence["+b+"]",m,f))}c=p.length*a}else{let p=".bones["+t[h].name+"]";n(wi,p+".position",d,"pos",s),n(Mi,p+".quaternion",d,"rot",s),n(wi,p+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function rb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return yi;case"vector":case"vector2":case"vector3":case"vector4":return wi;case"color":return Ja;case"quaternion":return Mi;case"bool":case"boolean":return Xi;case"string":return qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ab(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=rb(i.type);if(i.times===void 0){let t=[],n=[];up(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var xi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},vc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},dp=new vc,Si=class{constructor(e){this.manager=e!==void 0?e:dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Si.DEFAULT_MATERIAL_NAME="__DEFAULT";var zi={},Hh=class extends Error{constructor(e,t){super(e),this.response=t}},Qr=class extends Si{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=xi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(zi[e]!==void 0){zi[e].push({onLoad:t,onProgress:n,onError:s});return}zi[e]=[],zi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=zi[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,b=0,m=new ReadableStream({start(f){M();function M(){h.read().then(({done:w,value:x})=>{if(w)f.close();else{b+=x.byteLength;let v=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:p});for(let E=0,R=u.length;E<R;E++){let L=u[E];L.onProgress&&L.onProgress(v)}f.enqueue(x),M()}},w=>{f.error(w)})}}});return new Response(m)}else throw new Hh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{xi.add(`file:${e}`,l);let u=zi[e];delete zi[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=zi[e];if(u===void 0)throw this.manager.itemError(e),l;delete zi[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Or=new WeakMap,yc=class extends Si{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=xi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Or.get(a);h===void 0&&(h=[],Or.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Vr("img");function c(){u(),t&&t(this);let h=Or.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}Or.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),xi.remove(`image:${e}`);let d=Or.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(h)}Or.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),xi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var qs=class extends Si{constructor(e){super(e)}load(e,t,n,s){let r=new Yt,a=new yc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},js=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$r=class extends js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ph=new Be,Mf=new I,wf=new I,$a=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mf),wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wf),t.updateMatrixWorld(),Ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ph,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gh=class extends $a{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Vs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},eo=class extends js{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Gh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Sf=new Be,Ra=new I,Dh=new I,Vh=class extends $a{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ra.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ra),Dh.copy(n.position),Dh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Dh),n.updateMatrixWorld(),s.makeTranslation(-Ra.x,-Ra.y,-Ra.z),Sf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sf,n.coordinateSystem,n.reversedDepth)}},Ys=class extends js{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ri=class extends Na{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wh=class extends $a{constructor(){super(new ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ji=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Wh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Yi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Lh=new WeakMap,to=class extends Si{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=xi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(Lh.has(a)===!0)s&&s(Lh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return xi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Lh.set(c,l),xi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});xi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Mc=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},no=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var du="\\[\\]\\.:\\/",ob=new RegExp("["+du+"]","g"),fu="[^"+du+"]",cb="[^"+du.replace("\\.","")+"]",lb=/((?:WC+[\/:])*)/.source.replace("WC",fu),hb=/(WCOD+)?/.source.replace("WCOD",cb),ub=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fu),db=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fu),fb=new RegExp("^"+lb+hb+ub+db+"$"),pb=["material","materials","bones","map"],Kh=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ob,"")}static parseTrackName(e){let t=fb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Kh;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xM=new Float32Array(1);var Tf=new Be,io=class{constructor(e,t,n=0,s=1/0){this.ray=new ds(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tf),this}intersectObject(e,t=!0,n=[]){return Xh(e,this,n,t),n.sort(Ef),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xh(e[s],this,n,t);return n.sort(Ef),n}};function Ef(i,e){return i.distance-e.distance}function Xh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Xh(r[a],e,t,!0)}}function pu(i,e,t,n){let s=mb(n);switch(t){case nu:return i*e;case Wc:return i*e/s.components*s.byteLength;case Kc:return i*e/s.components*s.byteLength;case su:return i*e*2/s.components*s.byteLength;case Xc:return i*e*2/s.components*s.byteLength;case iu:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case qc:return i*e*4/s.components*s.byteLength;case ro:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:case Jc:return Math.max(i,16)*Math.max(e,8)/4;case jc:case Zc:return Math.max(i,8)*Math.max(e,8)/2;case Qc:case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ml:case gl:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xl:case _l:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vl:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mb(i){switch(i){case ci:case Qh:return{byteLength:1,components:1};case ta:case $h:case yn:return{byteLength:2,components:1};case Gc:case Vc:return{byteLength:2,components:4};case xs:case Hc:case qn:return{byteLength:4,components:1};case eu:case tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Np(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function bb(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],b=h[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,h[d]=b)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let b=h[p];i.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var xb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_b=`#ifdef USE_ALPHAHASH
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
#endif`,vb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Tb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eb=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ab=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ib=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kb=`#ifdef USE_IRIDESCENCE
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
#endif`,Pb=`#ifdef USE_BUMPMAP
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
#endif`,Db=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ub=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ob=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Hb=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Gb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Vb=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Jb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qb=`#ifdef USE_ENVMAP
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
#endif`,$b=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,a0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,h0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,g0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,b0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,x0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,nx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ux=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xx=`uniform sampler2D t2D;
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`#include <common>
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
}`,Sx=`#if DEPTH_PACKING == 3200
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
}`,Tx=`#define DISTANCE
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
}`,Ex=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`uniform float scale;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,Px=`uniform vec3 diffuse;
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
}`,Dx=`#define LAMBERT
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
}`,Lx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Fx=`#define MATCAP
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
}`,Nx=`#define MATCAP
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
}`,Ux=`#define NORMAL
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
}`,zx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ox=`#define PHONG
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
}`,Bx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Hx=`#define STANDARD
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
}`,Gx=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Vx=`#define TOON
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
}`,Wx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Kx=`uniform float size;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,jx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Yx=`uniform float rotation;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:xb,alphahash_pars_fragment:_b,alphamap_fragment:vb,alphamap_pars_fragment:yb,alphatest_fragment:Mb,alphatest_pars_fragment:wb,aomap_fragment:Sb,aomap_pars_fragment:Tb,batching_pars_vertex:Eb,batching_vertex:Ab,begin_vertex:Rb,beginnormal_vertex:Cb,bsdfs:Ib,iridescence_fragment:kb,bumpmap_pars_fragment:Pb,clipping_planes_fragment:Db,clipping_planes_pars_fragment:Lb,clipping_planes_pars_vertex:Fb,clipping_planes_vertex:Nb,color_fragment:Ub,color_pars_fragment:zb,color_pars_vertex:Ob,color_vertex:Bb,common:Hb,cube_uv_reflection_fragment:Gb,defaultnormal_vertex:Vb,displacementmap_pars_vertex:Wb,displacementmap_vertex:Kb,emissivemap_fragment:Xb,emissivemap_pars_fragment:qb,colorspace_fragment:jb,colorspace_pars_fragment:Yb,envmap_fragment:Zb,envmap_common_pars_fragment:Jb,envmap_pars_fragment:Qb,envmap_pars_vertex:$b,envmap_physical_pars_fragment:h0,envmap_vertex:e0,fog_vertex:t0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:s0,gradientmap_pars_fragment:r0,lightmap_pars_fragment:a0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:c0,lights_pars_begin:l0,lights_toon_fragment:u0,lights_toon_pars_fragment:d0,lights_phong_fragment:f0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:b0,lights_fragment_maps:x0,lights_fragment_end:_0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:w0,map_fragment:S0,map_pars_fragment:T0,map_particle_fragment:E0,map_particle_pars_fragment:A0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:C0,morphinstance_vertex:I0,morphcolor_vertex:k0,morphnormal_vertex:P0,morphtarget_pars_vertex:D0,morphtarget_vertex:L0,normal_fragment_begin:F0,normal_fragment_maps:N0,normal_pars_fragment:U0,normal_pars_vertex:z0,normal_vertex:O0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:W0,opaque_fragment:K0,packing:X0,premultiplied_alpha_fragment:q0,project_vertex:j0,dithering_fragment:Y0,dithering_pars_fragment:Z0,roughnessmap_fragment:J0,roughnessmap_pars_fragment:Q0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:ex,shadowmap_vertex:tx,shadowmask_pars_fragment:nx,skinbase_vertex:ix,skinning_pars_vertex:sx,skinning_vertex:rx,skinnormal_vertex:ax,specularmap_fragment:ox,specularmap_pars_fragment:cx,tonemapping_fragment:lx,tonemapping_pars_fragment:hx,transmission_fragment:ux,transmission_pars_fragment:dx,uv_pars_fragment:fx,uv_pars_vertex:px,uv_vertex:mx,worldpos_vertex:gx,background_vert:bx,background_frag:xx,backgroundCube_vert:_x,backgroundCube_frag:vx,cube_vert:yx,cube_frag:Mx,depth_vert:wx,depth_frag:Sx,distanceRGBA_vert:Tx,distanceRGBA_frag:Ex,equirect_vert:Ax,equirect_frag:Rx,linedashed_vert:Cx,linedashed_frag:Ix,meshbasic_vert:kx,meshbasic_frag:Px,meshlambert_vert:Dx,meshlambert_frag:Lx,meshmatcap_vert:Fx,meshmatcap_frag:Nx,meshnormal_vert:Ux,meshnormal_frag:zx,meshphong_vert:Ox,meshphong_frag:Bx,meshphysical_vert:Hx,meshphysical_frag:Gx,meshtoon_vert:Vx,meshtoon_frag:Wx,points_vert:Kx,points_frag:Xx,shadow_vert:qx,shadow_frag:jx,sprite_vert:Yx,sprite_frag:Zx},ce={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Ei={basic:{uniforms:mn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:mn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new oe(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:mn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:mn([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:mn([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new oe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:mn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:mn([ce.points,ce.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:mn([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:mn([ce.common,ce.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:mn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:mn([ce.sprite,ce.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:mn([ce.common,ce.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:mn([ce.lights,ce.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Ei.physical={uniforms:mn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var wl={r:0,b:0,g:0},tr=new Xn,Jx=new Be;function Qx(i,e,t,n,s,r,a){let o=new oe(0),c=r===!0?0:1,l,u,h=null,d=0,p=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?t:e).get(x)),x}function b(w){let x=!1,v=g(w);v===null?f(o,c):v&&v.isColor&&(f(v,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,x){let v=g(x);v&&(v.isCubeTexture||v.mapping===so)?(u===void 0&&(u=new at(new qr(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:er(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),tr.copy(x.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(tr)),u.material.toneMapped=qe.getTransfer(v.colorSpace)!==ot,(h!==v||d!==v.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=v,d=v.version,p=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new at(new Un(2,2),new Tt({name:"BackgroundMaterial",uniforms:er(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=qe.getTransfer(v.colorSpace)!==ot,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,p=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,x){w.getRGB(wl,uu(i)),n.buffers.color.setClear(wl.r,wl.g,wl.b,x,a)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,x=1){o.set(w),c=x,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(o,c)},render:b,addToRenderList:m,dispose:M}}function $x(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(S,k,D,z,H){let X=!1,V=h(z,D,k);r!==V&&(r=V,l(r.object)),X=p(S,z,D,H),X&&g(S,z,D,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,x(S,k,D,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,k,D){let z=D.wireframe===!0,H=n[S.id];H===void 0&&(H={},n[S.id]=H);let X=H[k.id];X===void 0&&(X={},H[k.id]=X);let V=X[z];return V===void 0&&(V=d(c()),X[z]=V),V}function d(S){let k=[],D=[],z=[];for(let H=0;H<t;H++)k[H]=0,D[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:D,attributeDivisors:z,object:S,attributes:{},index:null}}function p(S,k,D,z){let H=r.attributes,X=k.attributes,V=0,te=D.getAttributes();for(let G in te)if(te[G].location>=0){let de=H[G],Ae=X[G];if(Ae===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(Ae=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(Ae=S.instanceColor)),de===void 0||de.attribute!==Ae||Ae&&de.data!==Ae.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function g(S,k,D,z){let H={},X=k.attributes,V=0,te=D.getAttributes();for(let G in te)if(te[G].location>=0){let de=X[G];de===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(de=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(de=S.instanceColor));let Ae={};Ae.attribute=de,de&&de.data&&(Ae.data=de.data),H[G]=Ae,V++}r.attributes=H,r.attributesNum=V,r.index=z}function b(){let S=r.newAttributes;for(let k=0,D=S.length;k<D;k++)S[k]=0}function m(S){f(S,0)}function f(S,k){let D=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;D[S]=1,z[S]===0&&(i.enableVertexAttribArray(S),z[S]=1),H[S]!==k&&(i.vertexAttribDivisor(S,k),H[S]=k)}function M(){let S=r.newAttributes,k=r.enabledAttributes;for(let D=0,z=k.length;D<z;D++)k[D]!==S[D]&&(i.disableVertexAttribArray(D),k[D]=0)}function w(S,k,D,z,H,X,V){V===!0?i.vertexAttribIPointer(S,k,D,H,X):i.vertexAttribPointer(S,k,D,z,H,X)}function x(S,k,D,z){b();let H=z.attributes,X=D.getAttributes(),V=k.defaultAttributeValues;for(let te in X){let G=X[te];if(G.location>=0){let ae=H[te];if(ae===void 0&&(te==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),te==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),ae!==void 0){let de=ae.normalized,Ae=ae.itemSize,Ye=e.get(ae);if(Ye===void 0)continue;let _t=Ye.buffer,Et=Ye.type,lt=Ye.bytesPerElement,j=Et===i.INT||Et===i.UNSIGNED_INT||ae.gpuType===Hc;if(ae.isInterleavedBufferAttribute){let Q=ae.data,me=Q.stride,ze=ae.offset;if(Q.isInstancedInterleavedBuffer){for(let Ee=0;Ee<G.locationSize;Ee++)f(G.location+Ee,Q.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ee=0;Ee<G.locationSize;Ee++)m(G.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let Ee=0;Ee<G.locationSize;Ee++)w(G.location+Ee,Ae/G.locationSize,Et,de,me*lt,(ze+Ae/G.locationSize*Ee)*lt,j)}else{if(ae.isInstancedBufferAttribute){for(let Q=0;Q<G.locationSize;Q++)f(G.location+Q,ae.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Q=0;Q<G.locationSize;Q++)m(G.location+Q);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let Q=0;Q<G.locationSize;Q++)w(G.location+Q,Ae/G.locationSize,Et,de,Ae*lt,Ae/G.locationSize*Q*lt,j)}}else if(V!==void 0){let de=V[te];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(G.location,de);break;case 3:i.vertexAttrib3fv(G.location,de);break;case 4:i.vertexAttrib4fv(G.location,de);break;default:i.vertexAttrib1fv(G.location,de)}}}}M()}function v(){L();for(let S in n){let k=n[S];for(let D in k){let z=k[D];for(let H in z)u(z[H].object),delete z[H];delete k[D]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;let k=n[S.id];for(let D in k){let z=k[D];for(let H in z)u(z[H].object),delete z[H];delete k[D]}delete n[S.id]}function R(S){for(let k in n){let D=n[k];if(D[S.id]===void 0)continue;let z=D[S.id];for(let H in z)u(z[H].object),delete z[H];delete D[S.id]}}function L(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:T,dispose:v,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:b,enableAttribute:m,disableUnusedAttributes:M}}function e_(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function c(l,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let b=0;b<h;b++)g+=u[b]*d[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function t_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==zn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let L=R===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ci&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==qn&&!L)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:v,maxSamples:E}}function n_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Kn,o=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let M=r?0:n,w=M*4,x=f.clippingState||null;c.value=x,x=u(g,d,w,p);for(let v=0;v!==w;++v)x[v]=t[v];f.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,g){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let f=p+b*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,x=p;w!==b;++w,x+=4)a.copy(h[w]).applyMatrix4(M,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function i_(i){let e=new WeakMap;function t(a,o){return o===zc?a.mapping=Js:o===Oc&&(a.mapping=Qs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===zc||o===Oc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new uc(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var aa=4,fp=[.125,.215,.35,.446,.526,.582],sr=20,mu=new ri,pp=new oe,gu=null,bu=0,xu=0,_u=!1,ir=(1+Math.sqrt(5))/2,ra=1/ir,mp=[new I(-ir,ra,0),new I(ir,ra,0),new I(-ra,0,ir),new I(ra,0,ir),new I(0,ir,-ra),new I(0,ir,ra),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],s_=new I,El=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=s_}=r;gu=this._renderer.getRenderTarget(),bu=this._renderer.getActiveCubeFace(),xu=this._renderer.getActiveMipmapLevel(),_u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gu,bu,xu),this._renderer.xr.enabled=_u,e.scissorTest=!1,Sl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===Qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gu=this._renderer.getRenderTarget(),bu=this._renderer.getActiveCubeFace(),xu=this._renderer.getActiveMipmapLevel(),_u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:yn,format:zn,colorSpace:rn,depthBuffer:!1},s=gp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r_(r)),this._blurMaterial=a_(r,e,t)}return s}_compileMaterial(e){let t=new at(this._lodPlanes[0],e);this._renderer.compile(t,mu)}_sceneToCubeUV(e,t,n,s,r){let c=new Wt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(pp),h.toneMapping=Ji,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let b=new Pt({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new at(new qr,b),f=!1,M=e.background;M?M.isColor&&(b.color.copy(M),e.background=null,f=!0):(b.color.copy(pp),f=!0);for(let w=0;w<6;w++){let x=w%3;x===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[w],r.y,r.z)):x===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[w]));let v=this._cubeSize;Sl(s,x*v,w>2?v:0,v,v),h.setRenderTarget(s),f&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Js||e.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new at(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Sl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,mu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=mp[(s-r-1)%mp.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new at(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*sr-1),b=r/g,m=isFinite(r)?1+Math.floor(u*b):sr;m>sr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${sr}`);let f=[],M=0;for(let R=0;R<sr;++R){let L=R/b,T=Math.exp(-L*L/2);f.push(T),R===0?M+=T:R<m&&(M+=2*T)}for(let R=0;R<f.length;R++)f[R]=f[R]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let x=this._sizeLods[s],v=3*x*(s>w-aa?s-w+aa:0),E=4*(this._cubeSize-x);Sl(t,v,E,3*x,2*x),c.setRenderTarget(t),c.render(h,mu)}};function r_(i){let e=[],t=[],n=[],s=i,r=i-aa+1+fp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-aa?c=fp[a-i+aa-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,b=3,m=2,f=1,M=new Float32Array(b*g*p),w=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let E=0;E<p;E++){let R=E%3*2/3-1,L=E>2?0:-1,T=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];M.set(T,b*g*E),w.set(d,m*g*E);let S=[E,E,E,E,E,E];x.set(S,f*g*E)}let v=new Ot;v.setAttribute("position",new kt(M,b)),v.setAttribute("uv",new kt(w,m)),v.setAttribute("faceIndex",new kt(x,f)),e.push(v),s>aa&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function gp(i,e,t){let n=new qt(i,e,t);return n.texture.mapping=so,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function a_(i,e,t){let n=new Float32Array(sr),s=new I(0,1,0);return new Tt({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function bp(){return new Tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function xp(){return new Tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Cu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function o_(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===zc||c===Oc,u=c===Js||c===Qs;if(l||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new El(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new El(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function c_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function l_(i,e,t,n){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function l(h){let d=[],p=h.index,g=h.attributes.position,b=0;if(p!==null){let M=p.array;b=p.version;for(let w=0,x=M.length;w<x;w+=3){let v=M[w+0],E=M[w+1],R=M[w+2];d.push(v,E,E,R,R,v)}}else if(g!==void 0){let M=g.array;b=g.version;for(let w=0,x=M.length/3-1;w<x;w+=3){let v=w+0,E=w+1,R=w+2;d.push(v,E,E,R,R,v)}}else return;let m=new(hu(d)?Fa:La)(d,1);m.version=b;let f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function h_(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function h(d,p,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],b[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,b,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*b[M];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function u_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function d_(i,e,t){let n=new WeakMap,s=new rt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let T=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),b===!0&&(w=3);let x=o.attributes.position.count*w,v=1;x>e.maxTextureSize&&(v=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*v*4*h),R=new Da(E,x,v,h);R.type=qn,R.needsUpdate=!0;let L=w*4;for(let S=0;S<h;S++){let k=m[S],D=f[S],z=M[S],H=x*v*4*S;for(let X=0;X<k.count;X++){let V=X*L;p===!0&&(s.fromBufferAttribute(k,X),E[H+V+0]=s.x,E[H+V+1]=s.y,E[H+V+2]=s.z,E[H+V+3]=0),g===!0&&(s.fromBufferAttribute(D,X),E[H+V+4]=s.x,E[H+V+5]=s.y,E[H+V+6]=s.z,E[H+V+7]=0),b===!0&&(s.fromBufferAttribute(z,X),E[H+V+8]=s.x,E[H+V+9]=s.y,E[H+V+10]=s.z,E[H+V+11]=z.itemSize===4?s.w:1)}}d={count:h,texture:R,size:new xe(x,v)},n.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function f_(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Up=new Yt,_p=new Ka(1,1),zp=new Da,Op=new lc,Bp=new Ua,vp=[],yp=[],Mp=new Float32Array(16),wp=new Float32Array(9),Sp=new Float32Array(4);function ca(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vp[s];if(r===void 0&&(r=new Float32Array(s),vp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Al(i,e){let t=yp[e];t===void 0&&(t=new Int32Array(e),yp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function p_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function g_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function x_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Sp.set(n),i.uniformMatrix2fv(this.addr,!1,Sp),Jt(t,n)}}function __(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;wp.set(n),i.uniformMatrix3fv(this.addr,!1,wp),Jt(t,n)}}function v_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Mp.set(n),i.uniformMatrix4fv(this.addr,!1,Mp),Jt(t,n)}}function y_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function M_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function w_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function S_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function T_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function C_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_p.compareFunction=au,r=_p):r=Up,t.setTexture2D(e||r,s)}function I_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Op,s)}function k_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Bp,s)}function P_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zp,s)}function D_(i){switch(i){case 5126:return p_;case 35664:return m_;case 35665:return g_;case 35666:return b_;case 35674:return x_;case 35675:return __;case 35676:return v_;case 5124:case 35670:return y_;case 35667:case 35671:return M_;case 35668:case 35672:return w_;case 35669:case 35673:return S_;case 5125:return T_;case 36294:return E_;case 36295:return A_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return P_}}function L_(i,e){i.uniform1fv(this.addr,e)}function F_(i,e){let t=ca(e,this.size,2);i.uniform2fv(this.addr,t)}function N_(i,e){let t=ca(e,this.size,3);i.uniform3fv(this.addr,t)}function U_(i,e){let t=ca(e,this.size,4);i.uniform4fv(this.addr,t)}function z_(i,e){let t=ca(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function O_(i,e){let t=ca(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function B_(i,e){let t=ca(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function H_(i,e){i.uniform1iv(this.addr,e)}function G_(i,e){i.uniform2iv(this.addr,e)}function V_(i,e){i.uniform3iv(this.addr,e)}function W_(i,e){i.uniform4iv(this.addr,e)}function K_(i,e){i.uniform1uiv(this.addr,e)}function X_(i,e){i.uniform2uiv(this.addr,e)}function q_(i,e){i.uniform3uiv(this.addr,e)}function j_(i,e){i.uniform4uiv(this.addr,e)}function Y_(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Up,r[a])}function Z_(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Op,r[a])}function J_(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Bp,r[a])}function Q_(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zp,r[a])}function $_(i){switch(i){case 5126:return L_;case 35664:return F_;case 35665:return N_;case 35666:return U_;case 35674:return z_;case 35675:return O_;case 35676:return B_;case 5124:case 35670:return H_;case 35667:case 35671:return G_;case 35668:case 35672:return V_;case 35669:case 35673:return W_;case 5125:return K_;case 36294:return X_;case 36295:return q_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return Q_}}var yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=D_(t.type)}},Mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$_(t.type)}},wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},vu=/(\w+)(\])?(\[|\.)?/g;function Tp(i,e){i.seq.push(e),i.map[e.id]=e}function ev(i,e,t){let n=i.name,s=n.length;for(vu.lastIndex=0;;){let r=vu.exec(n),a=vu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Tp(t,l===void 0?new yu(o,i,e):new Mu(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new wu(o),Tp(t,h)),t=h}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);ev(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ep(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var tv=37297,nv=0;function iv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ap=new Ge;function sv(i){qe._getMatrix(Ap,qe.workingColorSpace,i);let e=`mat3( ${Ap.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case ka:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+iv(i.getShaderSource(e),o)}else return r}function rv(i,e){let t=sv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function av(i,e){let t;switch(e){case Pc:t="Linear";break;case Dc:t="Reinhard";break;case Lc:t="Cineon";break;case Zs:t="ACESFilmic";break;case Nc:t="AgX";break;case Uc:t="Neutral";break;case Fc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tl=new I;function ov(){qe.getLuminanceCoefficients(Tl);let i=Tl.x.toFixed(4),e=Tl.y.toFixed(4),t=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function lv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ho(i){return i!==""}function Cp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ip(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(i){return i.replace(uv,fv)}var dv=new Map;function fv(i,e){let t=Ke[e];if(t===void 0){let n=dv.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Su(t)}var pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kp(i){return i.replace(pv,mv)}function mv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function gv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===jh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===wc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function bv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Js:case Qs:e="ENVMAP_TYPE_CUBE";break;case so:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qs&&(e="ENVMAP_MODE_REFRACTION"),e}function _v(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case kc:e="ENVMAP_BLENDING_MULTIPLY";break;case qf:e="ENVMAP_BLENDING_MIX";break;case jf:e="ENVMAP_BLENDING_ADD";break}return e}function vv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function yv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=gv(t),l=bv(t),u=xv(t),h=_v(t),d=vv(t),p=cv(t),g=lv(r),b=s.createProgram(),m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ho).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ho).join(`
`),f.length>0&&(f+=`
`)):(m=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),f=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Ji?av("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,rv("linearToOutputTexel",t.outputColorSpace),ov(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),a=Su(a),a=Cp(a,t),a=Ip(a,t),o=Su(o),o=Cp(o,t),o=Ip(o,t),a=kp(a),o=kp(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=M+m+a,x=M+f+o,v=Ep(s,s.VERTEX_SHADER,w),E=Ep(s,s.FRAGMENT_SHADER,x);s.attachShader(b,v),s.attachShader(b,E),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function R(k){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(b)||"",z=s.getShaderInfoLog(v)||"",H=s.getShaderInfoLog(E)||"",X=D.trim(),V=z.trim(),te=H.trim(),G=!0,ae=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,v,E);else{let de=Rp(s,v,"vertex"),Ae=Rp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+X+`
`+de+`
`+Ae)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(V===""||te==="")&&(ae=!1);ae&&(k.diagnostics={runnable:G,programLog:X,vertexShader:{log:V,prefix:m},fragmentShader:{log:te,prefix:f}})}s.deleteShader(v),s.deleteShader(E),L=new oa(s,b),T=hv(s,b)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(b,tv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=v,this.fragmentShader=E,this}var Mv=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eu(e),t.set(e,n)),n}},Eu=class{constructor(e){this.id=Mv++,this.code=e,this.usedTimes=0}};function wv(i,e,t,n,s,r,a){let o=new Xr,c=new Tu,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,S,k,D,z){let H=D.fog,X=z.geometry,V=T.isMeshStandardMaterial?D.environment:null,te=(T.isMeshStandardMaterial?t:e).get(T.envMap||V),G=te&&te.mapping===so?te.image.height:null,ae=g[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let de=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ae=de!==void 0?de.length:0,Ye=0;X.morphAttributes.position!==void 0&&(Ye=1),X.morphAttributes.normal!==void 0&&(Ye=2),X.morphAttributes.color!==void 0&&(Ye=3);let _t,Et,lt,j;if(ae){let ht=Ei[ae];_t=ht.vertexShader,Et=ht.fragmentShader}else _t=T.vertexShader,Et=T.fragmentShader,c.update(T),lt=c.getVertexShaderID(T),j=c.getFragmentShaderID(T);let Q=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),ze=z.isInstancedMesh===!0,Ee=z.isBatchedMesh===!0,et=!!T.map,hn=!!T.matcap,C=!!te,At=!!T.aoMap,He=!!T.lightMap,Fe=!!T.bumpMap,_e=!!T.normalMap,Rt=!!T.displacementMap,ve=!!T.emissiveMap,We=!!T.metalnessMap,$t=!!T.roughnessMap,Vt=T.anisotropy>0,A=T.clearcoat>0,_=T.dispersion>0,U=T.iridescence>0,K=T.sheen>0,Z=T.transmission>0,W=Vt&&!!T.anisotropyMap,Se=A&&!!T.clearcoatMap,se=A&&!!T.clearcoatNormalMap,ye=A&&!!T.clearcoatRoughnessMap,Me=U&&!!T.iridescenceMap,ne=U&&!!T.iridescenceThicknessMap,ue=K&&!!T.sheenColorMap,Le=K&&!!T.sheenRoughnessMap,we=!!T.specularMap,le=!!T.specularColorMap,Ve=!!T.specularIntensityMap,P=Z&&!!T.transmissionMap,ie=Z&&!!T.thicknessMap,re=!!T.gradientMap,pe=!!T.alphaMap,$=T.alphaTest>0,Y=!!T.alphaHash,be=!!T.extensions,Oe=Ji;T.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Oe=i.toneMapping);let vt={shaderID:ae,shaderType:T.type,shaderName:T.name,vertexShader:_t,fragmentShader:Et,defines:T.defines,customVertexShaderID:lt,customFragmentShaderID:j,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Ee,batchingColor:Ee&&z._colorsTexture!==null,instancing:ze,instancingColor:ze&&z.instanceColor!==null,instancingMorph:ze&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:rn,alphaToCoverage:!!T.alphaToCoverage,map:et,matcap:hn,envMap:C,envMapMode:C&&te.mapping,envMapCubeUVHeight:G,aoMap:At,lightMap:He,bumpMap:Fe,normalMap:_e,displacementMap:d&&Rt,emissiveMap:ve,normalMapObjectSpace:_e&&T.normalMapType===$f,normalMapTangentSpace:_e&&T.normalMapType===Ml,metalnessMap:We,roughnessMap:$t,anisotropy:Vt,anisotropyMap:W,clearcoat:A,clearcoatMap:Se,clearcoatNormalMap:se,clearcoatRoughnessMap:ye,dispersion:_,iridescence:U,iridescenceMap:Me,iridescenceThicknessMap:ne,sheen:K,sheenColorMap:ue,sheenRoughnessMap:Le,specularMap:we,specularColorMap:le,specularIntensityMap:Ve,transmission:Z,transmissionMap:P,thicknessMap:ie,gradientMap:re,opaque:T.transparent===!1&&T.blending===Hi&&T.alphaToCoverage===!1,alphaMap:pe,alphaTest:$,alphaHash:Y,combine:T.combine,mapUv:et&&b(T.map.channel),aoMapUv:At&&b(T.aoMap.channel),lightMapUv:He&&b(T.lightMap.channel),bumpMapUv:Fe&&b(T.bumpMap.channel),normalMapUv:_e&&b(T.normalMap.channel),displacementMapUv:Rt&&b(T.displacementMap.channel),emissiveMapUv:ve&&b(T.emissiveMap.channel),metalnessMapUv:We&&b(T.metalnessMap.channel),roughnessMapUv:$t&&b(T.roughnessMap.channel),anisotropyMapUv:W&&b(T.anisotropyMap.channel),clearcoatMapUv:Se&&b(T.clearcoatMap.channel),clearcoatNormalMapUv:se&&b(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&b(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&b(T.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&b(T.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&b(T.sheenColorMap.channel),sheenRoughnessMapUv:Le&&b(T.sheenRoughnessMap.channel),specularMapUv:we&&b(T.specularMap.channel),specularColorMapUv:le&&b(T.specularColorMap.channel),specularIntensityMapUv:Ve&&b(T.specularIntensityMap.channel),transmissionMapUv:P&&b(T.transmissionMap.channel),thicknessMapUv:ie&&b(T.thicknessMap.channel),alphaMapUv:pe&&b(T.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(_e||Vt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(et||pe),fog:!!H,useFog:T.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Ye,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:et&&T.map.isVideoTexture===!0&&qe.getTransfer(T.map.colorSpace)===ot,decodeVideoTextureEmissive:ve&&T.emissiveMap.isVideoTexture===!0&&qe.getTransfer(T.emissiveMap.colorSpace)===ot,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===pn,flipSided:T.side===tn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:be&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&T.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function f(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let k in T.defines)S.push(k),S.push(T.defines[k]);return T.isRawShaderMaterial===!1&&(M(S,T),w(S,T),S.push(i.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function M(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function w(T,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),T.push(o.mask)}function x(T){let S=g[T.type],k;if(S){let D=Ei[S];k=$i.clone(D.uniforms)}else k=T.uniforms;return k}function v(T,S){let k;for(let D=0,z=u.length;D<z;D++){let H=u[D];if(H.cacheKey===S){k=H,++k.usedTimes;break}}return k===void 0&&(k=new yv(i,S,T,r),u.push(k)),k}function E(T){if(--T.usedTimes===0){let S=u.indexOf(T);u[S]=u[u.length-1],u.pop(),T.destroy()}}function R(T){c.remove(T)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:v,releaseProgram:E,releaseShaderCache:R,programs:u,dispose:L}}function Sv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Tv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Dp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,d,p,g,b,m){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:b,group:m},i[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=b,f.group=m),e++,f}function o(h,d,p,g,b,m){let f=a(h,d,p,g,b,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(h,d,p,g,b,m){let f=a(h,d,p,g,b,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||Tv),n.length>1&&n.sort(d||Dp),s.length>1&&s.sort(d||Dp)}function u(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function Ev(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Lp,i.set(n,[a])):s>=r.length?(a=new Lp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Av(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new oe};break;case"SpotLight":t={position:new I,direction:new I,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":t={color:new oe,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function Rv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Cv=0;function Iv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kv(i){let e=new Av,t=Rv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new Be,a=new Be;function o(l){let u=0,h=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,g=0,b=0,m=0,f=0,M=0,w=0,x=0,v=0,E=0,R=0;l.sort(Iv);for(let T=0,S=l.length;T<S;T++){let k=l[T],D=k.color,z=k.intensity,H=k.distance,X=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=D.r*z,h+=D.g*z,d+=D.b*z;else if(k.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(k.sh.coefficients[V],z);R++}else if(k.isDirectionalLight){let V=e.get(k);if(V.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let te=k.shadow,G=t.get(k);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=k.shadow.matrix,M++}n.directional[p]=V,p++}else if(k.isSpotLight){let V=e.get(k);V.position.setFromMatrixPosition(k.matrixWorld),V.color.copy(D).multiplyScalar(z),V.distance=H,V.coneCos=Math.cos(k.angle),V.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),V.decay=k.decay,n.spot[b]=V;let te=k.shadow;if(k.map&&(n.spotLightMap[v]=k.map,v++,te.updateMatrices(k),k.castShadow&&E++),n.spotLightMatrix[b]=te.matrix,k.castShadow){let G=t.get(k);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,n.spotShadow[b]=G,n.spotShadowMap[b]=X,x++}b++}else if(k.isRectAreaLight){let V=e.get(k);V.color.copy(D).multiplyScalar(z),V.halfWidth.set(k.width*.5,0,0),V.halfHeight.set(0,k.height*.5,0),n.rectArea[m]=V,m++}else if(k.isPointLight){let V=e.get(k);if(V.color.copy(k.color).multiplyScalar(k.intensity),V.distance=k.distance,V.decay=k.decay,k.castShadow){let te=k.shadow,G=t.get(k);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,G.shadowCameraNear=te.camera.near,G.shadowCameraFar=te.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=k.shadow.matrix,w++}n.point[g]=V,g++}else if(k.isHemisphereLight){let V=e.get(k);V.skyColor.copy(k.color).multiplyScalar(z),V.groundColor.copy(k.groundColor).multiplyScalar(z),n.hemi[f]=V,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==b||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==M||L.numPointShadows!==w||L.numSpotShadows!==x||L.numSpotMaps!==v||L.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=x+v-E,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,L.directionalLength=p,L.pointLength=g,L.spotLength=b,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=M,L.numPointShadows=w,L.numSpotShadows=x,L.numSpotMaps=v,L.numLightProbes=R,n.version=Cv++)}function c(l,u){let h=0,d=0,p=0,g=0,b=0,m=u.matrixWorldInverse;for(let f=0,M=l.length;f<M;f++){let w=l[f];if(w.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(w.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let x=n.hemi[b];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:n}}function Fp(i){let e=new kv(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Pv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Fp(i),e.set(s,[o])):r>=a.length?(o=new Fp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Fv(i,e,t){let n=new Zr,s=new xe,r=new xe,a=new rt,o=new pc({depthPacking:Qf}),c=new mc,l={},u=t.maxTextureSize,h={[ii]:tn,[tn]:ii,[pn]:pn},d=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:Dv,fragmentShader:Lv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new at(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jh;let f=this.type;this.render=function(E,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let T=i.getRenderTarget(),S=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ai),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let z=f!==Ti&&this.type===Ti,H=f===Ti&&this.type!==Ti;for(let X=0,V=E.length;X<V;X++){let te=E[X],G=te.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ae=G.getFrameExtents();if(s.multiply(ae),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ae.x),s.x=r.x*ae.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ae.y),s.y=r.y*ae.y,G.mapSize.y=r.y)),G.map===null||z===!0||H===!0){let Ae=this.type!==Ti?{minFilter:Xt,magFilter:Xt}:{};G.map!==null&&G.map.dispose(),G.map=new qt(s.x,s.y,Ae),G.map.texture.name=te.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let de=G.getViewportCount();for(let Ae=0;Ae<de;Ae++){let Ye=G.getViewport(Ae);a.set(r.x*Ye.x,r.y*Ye.y,r.x*Ye.z,r.y*Ye.w),D.viewport(a),G.updateMatrices(te,Ae),n=G.getFrustum(),x(R,L,G.camera,te,this.type)}G.isPointLightShadow!==!0&&this.type===Ti&&M(G,L),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(T,S,k)};function M(E,R){let L=e.update(b);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new qt(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,L,d,b,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,L,p,b,null)}function w(E,R,L,T){let S=null,k=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(k!==void 0)S=k;else if(S=L.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=S.uuid,z=R.uuid,H=l[D];H===void 0&&(H={},l[D]=H);let X=H[z];X===void 0&&(X=S.clone(),H[z]=X,R.addEventListener("dispose",v)),S=X}if(S.visible=R.visible,S.wireframe=R.wireframe,T===Ti?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:h[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=i.properties.get(S);D.light=L}return S}function x(E,R,L,T,S){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Ti)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let z=e.update(E),H=E.material;if(Array.isArray(H)){let X=z.groups;for(let V=0,te=X.length;V<te;V++){let G=X[V],ae=H[G.materialIndex];if(ae&&ae.visible){let de=w(E,ae,T,S);E.onBeforeShadow(i,E,R,L,z,de,G),i.renderBufferDirect(L,null,z,de,E,G),E.onAfterShadow(i,E,R,L,z,de,G)}}}else if(H.visible){let X=w(E,H,T,S);E.onBeforeShadow(i,E,R,L,z,X,null),i.renderBufferDirect(L,null,z,X,E,null),E.onAfterShadow(i,E,R,L,z,X,null)}}let D=E.children;for(let z=0,H=D.length;z<H;z++)x(D[z],R,L,T,S)}function v(E){E.target.removeEventListener("dispose",v);for(let L in l){let T=l[L],S=E.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var Nv={[Sc]:Tc,[Ec]:Cc,[Ac]:Ic,[Bs]:Rc,[Tc]:Sc,[Cc]:Ec,[Ic]:Ac,[Rc]:Bs};function Uv(i,e){function t(){let P=!1,ie=new rt,re=null,pe=new rt(0,0,0,0);return{setMask:function($){re!==$&&!P&&(i.colorMask($,$,$,$),re=$)},setLocked:function($){P=$},setClear:function($,Y,be,Oe,vt){vt===!0&&($*=Oe,Y*=Oe,be*=Oe),ie.set($,Y,be,Oe),pe.equals(ie)===!1&&(i.clearColor($,Y,be,Oe),pe.copy(ie))},reset:function(){P=!1,re=null,pe.set(-1,0,0,0)}}}function n(){let P=!1,ie=!1,re=null,pe=null,$=null;return{setReversed:function(Y){if(ie!==Y){let be=e.get("EXT_clip_control");Y?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ie=Y;let Oe=$;$=null,this.setClear(Oe)}},getReversed:function(){return ie},setTest:function(Y){Y?Q(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(Y){re!==Y&&!P&&(i.depthMask(Y),re=Y)},setFunc:function(Y){if(ie&&(Y=Nv[Y]),pe!==Y){switch(Y){case Sc:i.depthFunc(i.NEVER);break;case Tc:i.depthFunc(i.ALWAYS);break;case Ec:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case Ac:i.depthFunc(i.EQUAL);break;case Rc:i.depthFunc(i.GEQUAL);break;case Cc:i.depthFunc(i.GREATER);break;case Ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Y}},setLocked:function(Y){P=Y},setClear:function(Y){$!==Y&&(ie&&(Y=1-Y),i.clearDepth(Y),$=Y)},reset:function(){P=!1,re=null,pe=null,$=null,ie=!1}}}function s(){let P=!1,ie=null,re=null,pe=null,$=null,Y=null,be=null,Oe=null,vt=null;return{setTest:function(ht){P||(ht?Q(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(ht){ie!==ht&&!P&&(i.stencilMask(ht),ie=ht)},setFunc:function(ht,Pi,gi){(re!==ht||pe!==Pi||$!==gi)&&(i.stencilFunc(ht,Pi,gi),re=ht,pe=Pi,$=gi)},setOp:function(ht,Pi,gi){(Y!==ht||be!==Pi||Oe!==gi)&&(i.stencilOp(ht,Pi,gi),Y=ht,be=Pi,Oe=gi)},setLocked:function(ht){P=ht},setClear:function(ht){vt!==ht&&(i.clearStencil(ht),vt=ht)},reset:function(){P=!1,ie=null,re=null,pe=null,$=null,Y=null,be=null,Oe=null,vt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,p=[],g=null,b=!1,m=null,f=null,M=null,w=null,x=null,v=null,E=null,R=new oe(0,0,0),L=0,T=!1,S=null,k=null,D=null,z=null,H=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,te=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=te>=1):G.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=te>=2);let ae=null,de={},Ae=i.getParameter(i.SCISSOR_BOX),Ye=i.getParameter(i.VIEWPORT),_t=new rt().fromArray(Ae),Et=new rt().fromArray(Ye);function lt(P,ie,re,pe){let $=new Uint8Array(4),Y=i.createTexture();i.bindTexture(P,Y),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<re;be++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,$):i.texImage2D(ie+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$);return Y}let j={};j[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(Bs),Fe(!1),_e(qh),Q(i.CULL_FACE),At(ai);function Q(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function me(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function ze(P,ie){return h[P]!==ie?(i.bindFramebuffer(P,ie),h[P]=ie,P===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ie),P===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function Ee(P,ie){let re=p,pe=!1;if(P){re=d.get(ie),re===void 0&&(re=[],d.set(ie,re));let $=P.textures;if(re.length!==$.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Y=0,be=$.length;Y<be;Y++)re[Y]=i.COLOR_ATTACHMENT0+Y;re.length=$.length,pe=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,pe=!0);pe&&i.drawBuffers(re)}function et(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let hn={[us]:i.FUNC_ADD,[If]:i.FUNC_SUBTRACT,[kf]:i.FUNC_REVERSE_SUBTRACT};hn[Pf]=i.MIN,hn[Df]=i.MAX;let C={[Lf]:i.ZERO,[Ff]:i.ONE,[Nf]:i.SRC_COLOR,[sc]:i.SRC_ALPHA,[Gf]:i.SRC_ALPHA_SATURATE,[Bf]:i.DST_COLOR,[zf]:i.DST_ALPHA,[Uf]:i.ONE_MINUS_SRC_COLOR,[rc]:i.ONE_MINUS_SRC_ALPHA,[Hf]:i.ONE_MINUS_DST_COLOR,[Of]:i.ONE_MINUS_DST_ALPHA,[Vf]:i.CONSTANT_COLOR,[Wf]:i.ONE_MINUS_CONSTANT_COLOR,[Kf]:i.CONSTANT_ALPHA,[Xf]:i.ONE_MINUS_CONSTANT_ALPHA};function At(P,ie,re,pe,$,Y,be,Oe,vt,ht){if(P===ai){b===!0&&(me(i.BLEND),b=!1);return}if(b===!1&&(Q(i.BLEND),b=!0),P!==Cf){if(P!==m||ht!==T){if((f!==us||x!==us)&&(i.blendEquation(i.FUNC_ADD),f=us,x=us),ht)switch(P){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zi:i.blendFunc(i.ONE,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}M=null,w=null,v=null,E=null,R.set(0,0,0),L=0,m=P,T=ht}return}$=$||ie,Y=Y||re,be=be||pe,(ie!==f||$!==x)&&(i.blendEquationSeparate(hn[ie],hn[$]),f=ie,x=$),(re!==M||pe!==w||Y!==v||be!==E)&&(i.blendFuncSeparate(C[re],C[pe],C[Y],C[be]),M=re,w=pe,v=Y,E=be),(Oe.equals(R)===!1||vt!==L)&&(i.blendColor(Oe.r,Oe.g,Oe.b,vt),R.copy(Oe),L=vt),m=P,T=!1}function He(P,ie){P.side===pn?me(i.CULL_FACE):Q(i.CULL_FACE);let re=P.side===tn;ie&&(re=!re),Fe(re),P.blending===Hi&&P.transparent===!1?At(ai):At(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let pe=P.stencilWrite;o.setTest(pe),pe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ve(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(P){S!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),S=P)}function _e(P){P!==Af?(Q(i.CULL_FACE),P!==k&&(P===qh?i.cullFace(i.BACK):P===Rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),k=P}function Rt(P){P!==D&&(V&&i.lineWidth(P),D=P)}function ve(P,ie,re){P?(Q(i.POLYGON_OFFSET_FILL),(z!==ie||H!==re)&&(i.polygonOffset(ie,re),z=ie,H=re)):me(i.POLYGON_OFFSET_FILL)}function We(P){P?Q(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function $t(P){P===void 0&&(P=i.TEXTURE0+X-1),ae!==P&&(i.activeTexture(P),ae=P)}function Vt(P,ie,re){re===void 0&&(ae===null?re=i.TEXTURE0+X-1:re=ae);let pe=de[re];pe===void 0&&(pe={type:void 0,texture:void 0},de[re]=pe),(pe.type!==P||pe.texture!==ie)&&(ae!==re&&(i.activeTexture(re),ae=re),i.bindTexture(P,ie||j[P]),pe.type=P,pe.texture=ie)}function A(){let P=de[ae];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function U(){try{i.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function K(){try{i.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Z(){try{i.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function se(){try{i.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ye(){try{i.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Me(){try{i.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ne(){try{i.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ue(P){_t.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),_t.copy(P))}function Le(P){Et.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Et.copy(P))}function we(P,ie){let re=l.get(ie);re===void 0&&(re=new WeakMap,l.set(ie,re));let pe=re.get(P);pe===void 0&&(pe=i.getUniformBlockIndex(ie,P.name),re.set(P,pe))}function le(P,ie){let pe=l.get(ie).get(P);c.get(ie)!==pe&&(i.uniformBlockBinding(ie,pe,P.__bindingPointIndex),c.set(ie,pe))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ae=null,de={},h={},d=new WeakMap,p=[],g=null,b=!1,m=null,f=null,M=null,w=null,x=null,v=null,E=null,R=new oe(0,0,0),L=0,T=!1,S=null,k=null,D=null,z=null,H=null,_t.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:me,bindFramebuffer:ze,drawBuffers:Ee,useProgram:et,setBlending:At,setMaterial:He,setFlipSided:Fe,setCullFace:_e,setLineWidth:Rt,setPolygonOffset:ve,setScissorTest:We,activeTexture:$t,bindTexture:Vt,unbindTexture:A,compressedTexImage2D:_,compressedTexImage3D:U,texImage2D:Me,texImage3D:ne,updateUBOMapping:we,uniformBlockBinding:le,texStorage2D:se,texStorage3D:ye,texSubImage2D:K,texSubImage3D:Z,compressedTexSubImage2D:W,compressedTexSubImage3D:Se,scissor:ue,viewport:Le,reset:Ve}}function zv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,_){return p?new OffscreenCanvas(A,_):Vr("canvas")}function b(A,_,U){let K=1,Z=Vt(A);if((Z.width>U||Z.height>U)&&(K=U/Math.max(Z.width,Z.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let W=Math.floor(K*Z.width),Se=Math.floor(K*Z.height);h===void 0&&(h=g(W,Se));let se=_?g(W,Se):h;return se.width=W,se.height=Se,se.getContext("2d").drawImage(A,0,0,W,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+W+"x"+Se+")."),se}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,_,U,K,Z=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let W=_;if(_===i.RED&&(U===i.FLOAT&&(W=i.R32F),U===i.HALF_FLOAT&&(W=i.R16F),U===i.UNSIGNED_BYTE&&(W=i.R8)),_===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.R8UI),U===i.UNSIGNED_SHORT&&(W=i.R16UI),U===i.UNSIGNED_INT&&(W=i.R32UI),U===i.BYTE&&(W=i.R8I),U===i.SHORT&&(W=i.R16I),U===i.INT&&(W=i.R32I)),_===i.RG&&(U===i.FLOAT&&(W=i.RG32F),U===i.HALF_FLOAT&&(W=i.RG16F),U===i.UNSIGNED_BYTE&&(W=i.RG8)),_===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RG8UI),U===i.UNSIGNED_SHORT&&(W=i.RG16UI),U===i.UNSIGNED_INT&&(W=i.RG32UI),U===i.BYTE&&(W=i.RG8I),U===i.SHORT&&(W=i.RG16I),U===i.INT&&(W=i.RG32I)),_===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RGB8UI),U===i.UNSIGNED_SHORT&&(W=i.RGB16UI),U===i.UNSIGNED_INT&&(W=i.RGB32UI),U===i.BYTE&&(W=i.RGB8I),U===i.SHORT&&(W=i.RGB16I),U===i.INT&&(W=i.RGB32I)),_===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),U===i.UNSIGNED_INT&&(W=i.RGBA32UI),U===i.BYTE&&(W=i.RGBA8I),U===i.SHORT&&(W=i.RGBA16I),U===i.INT&&(W=i.RGBA32I)),_===i.RGB&&(U===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),_===i.RGBA){let Se=Z?ka:qe.getTransfer(K);U===i.FLOAT&&(W=i.RGBA32F),U===i.HALF_FLOAT&&(W=i.RGBA16F),U===i.UNSIGNED_BYTE&&(W=Se===ot?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function x(A,_){let U;return A?_===null||_===xs||_===na?U=i.DEPTH24_STENCIL8:_===qn?U=i.DEPTH32F_STENCIL8:_===ta&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===xs||_===na?U=i.DEPTH_COMPONENT24:_===qn?U=i.DEPTH_COMPONENT32F:_===ta&&(U=i.DEPTH_COMPONENT16),U}function v(A,_){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Xt&&A.minFilter!==_n?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function E(A){let _=A.target;_.removeEventListener("dispose",E),L(_),_.isVideoTexture&&u.delete(_)}function R(A){let _=A.target;_.removeEventListener("dispose",R),S(_)}function L(A){let _=n.get(A);if(_.__webglInit===void 0)return;let U=A.source,K=d.get(U);if(K){let Z=K[_.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&T(A),Object.keys(K).length===0&&d.delete(U)}n.remove(A)}function T(A){let _=n.get(A);i.deleteTexture(_.__webglTexture);let U=A.source,K=d.get(U);delete K[_.__cacheKey],a.memory.textures--}function S(A){let _=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(_.__webglFramebuffer[K]))for(let Z=0;Z<_.__webglFramebuffer[K].length;Z++)i.deleteFramebuffer(_.__webglFramebuffer[K][Z]);else i.deleteFramebuffer(_.__webglFramebuffer[K]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[K])}else{if(Array.isArray(_.__webglFramebuffer))for(let K=0;K<_.__webglFramebuffer.length;K++)i.deleteFramebuffer(_.__webglFramebuffer[K]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let K=0;K<_.__webglColorRenderbuffer.length;K++)_.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[K]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let U=A.textures;for(let K=0,Z=U.length;K<Z;K++){let W=n.get(U[K]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(U[K])}n.remove(A)}let k=0;function D(){k=0}function z(){let A=k;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),k+=1,A}function H(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function X(A,_){let U=n.get(A);if(A.isVideoTexture&&We(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&U.__version!==A.version){let K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(U,A,_);return}}else A.isExternalTexture&&(U.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+_)}function V(A,_){let U=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){j(U,A,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+_)}function te(A,_){let U=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){j(U,A,_);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+_)}function G(A,_){let U=n.get(A);if(A.version>0&&U.__version!==A.version){Q(U,A,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+_)}let ae={[_i]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Hr]:i.MIRRORED_REPEAT},de={[Xt]:i.NEAREST,[Bc]:i.NEAREST_MIPMAP_NEAREST,[$s]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[ea]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},Ae={[ep]:i.NEVER,[ap]:i.ALWAYS,[tp]:i.LESS,[au]:i.LEQUAL,[np]:i.EQUAL,[rp]:i.GEQUAL,[ip]:i.GREATER,[sp]:i.NOTEQUAL};function Ye(A,_){if(_.type===qn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===_n||_.magFilter===ea||_.magFilter===$s||_.magFilter===oi||_.minFilter===_n||_.minFilter===ea||_.minFilter===$s||_.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ae[_.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ae[_.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ae[_.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,de[_.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,de[_.minFilter]),_.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ae[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Xt||_.minFilter!==$s&&_.minFilter!==oi||_.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function _t(A,_){let U=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",E));let K=_.source,Z=d.get(K);Z===void 0&&(Z={},d.set(K,Z));let W=H(_);if(W!==A.__cacheKey){Z[W]===void 0&&(Z[W]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),Z[W].usedTimes++;let Se=Z[A.__cacheKey];Se!==void 0&&(Z[A.__cacheKey].usedTimes--,Se.usedTimes===0&&T(_)),A.__cacheKey=W,A.__webglTexture=Z[W].texture}return U}function Et(A,_,U){return Math.floor(Math.floor(A/U)/_)}function lt(A,_,U,K){let W=A.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,U,K,_.data);else{W.sort((ne,ue)=>ne.start-ue.start);let Se=0;for(let ne=1;ne<W.length;ne++){let ue=W[Se],Le=W[ne],we=ue.start+ue.count,le=Et(Le.start,_.width,4),Ve=Et(ue.start,_.width,4);Le.start<=we+1&&le===Ve&&Et(Le.start+Le.count-1,_.width,4)===le?ue.count=Math.max(ue.count,Le.start+Le.count-ue.start):(++Se,W[Se]=Le)}W.length=Se+1;let se=i.getParameter(i.UNPACK_ROW_LENGTH),ye=i.getParameter(i.UNPACK_SKIP_PIXELS),Me=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let ne=0,ue=W.length;ne<ue;ne++){let Le=W[ne],we=Math.floor(Le.start/4),le=Math.ceil(Le.count/4),Ve=we%_.width,P=Math.floor(we/_.width),ie=le,re=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,P),t.texSubImage2D(i.TEXTURE_2D,0,Ve,P,ie,re,U,K,_.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function j(A,_,U){let K=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(K=i.TEXTURE_3D);let Z=_t(A,_),W=_.source;t.bindTexture(K,A.__webglTexture,i.TEXTURE0+U);let Se=n.get(W);if(W.version!==Se.__version||Z===!0){t.activeTexture(i.TEXTURE0+U);let se=qe.getPrimaries(qe.workingColorSpace),ye=_.colorSpace===Qi?null:qe.getPrimaries(_.colorSpace),Me=_.colorSpace===Qi||se===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let ne=b(_.image,!1,s.maxTextureSize);ne=$t(_,ne);let ue=r.convert(_.format,_.colorSpace),Le=r.convert(_.type),we=w(_.internalFormat,ue,Le,_.colorSpace,_.isVideoTexture);Ye(K,_);let le,Ve=_.mipmaps,P=_.isVideoTexture!==!0,ie=Se.__version===void 0||Z===!0,re=W.dataReady,pe=v(_,ne);if(_.isDepthTexture)we=x(_.format===ia,_.type),ie&&(P?t.texStorage2D(i.TEXTURE_2D,1,we,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,we,ne.width,ne.height,0,ue,Le,null));else if(_.isDataTexture)if(Ve.length>0){P&&ie&&t.texStorage2D(i.TEXTURE_2D,pe,we,Ve[0].width,Ve[0].height);for(let $=0,Y=Ve.length;$<Y;$++)le=Ve[$],P?re&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,le.width,le.height,ue,Le,le.data):t.texImage2D(i.TEXTURE_2D,$,we,le.width,le.height,0,ue,Le,le.data);_.generateMipmaps=!1}else P?(ie&&t.texStorage2D(i.TEXTURE_2D,pe,we,ne.width,ne.height),re&&lt(_,ne,ue,Le)):t.texImage2D(i.TEXTURE_2D,0,we,ne.width,ne.height,0,ue,Le,ne.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){P&&ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,we,Ve[0].width,Ve[0].height,ne.depth);for(let $=0,Y=Ve.length;$<Y;$++)if(le=Ve[$],_.format!==zn)if(ue!==null)if(P){if(re)if(_.layerUpdates.size>0){let be=pu(le.width,le.height,_.format,_.type);for(let Oe of _.layerUpdates){let vt=le.data.subarray(Oe*be/le.data.BYTES_PER_ELEMENT,(Oe+1)*be/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,Oe,le.width,le.height,1,ue,vt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,le.width,le.height,ne.depth,ue,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,we,le.width,le.height,ne.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,le.width,le.height,ne.depth,ue,Le,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,we,le.width,le.height,ne.depth,0,ue,Le,le.data)}else{P&&ie&&t.texStorage2D(i.TEXTURE_2D,pe,we,Ve[0].width,Ve[0].height);for(let $=0,Y=Ve.length;$<Y;$++)le=Ve[$],_.format!==zn?ue!==null?P?re&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,le.width,le.height,ue,le.data):t.compressedTexImage2D(i.TEXTURE_2D,$,we,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?re&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,le.width,le.height,ue,Le,le.data):t.texImage2D(i.TEXTURE_2D,$,we,le.width,le.height,0,ue,Le,le.data)}else if(_.isDataArrayTexture)if(P){if(ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,we,ne.width,ne.height,ne.depth),re)if(_.layerUpdates.size>0){let $=pu(ne.width,ne.height,_.format,_.type);for(let Y of _.layerUpdates){let be=ne.data.subarray(Y*$/ne.data.BYTES_PER_ELEMENT,(Y+1)*$/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,ne.width,ne.height,1,ue,Le,be)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ue,Le,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,ne.width,ne.height,ne.depth,0,ue,Le,ne.data);else if(_.isData3DTexture)P?(ie&&t.texStorage3D(i.TEXTURE_3D,pe,we,ne.width,ne.height,ne.depth),re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ue,Le,ne.data)):t.texImage3D(i.TEXTURE_3D,0,we,ne.width,ne.height,ne.depth,0,ue,Le,ne.data);else if(_.isFramebufferTexture){if(ie)if(P)t.texStorage2D(i.TEXTURE_2D,pe,we,ne.width,ne.height);else{let $=ne.width,Y=ne.height;for(let be=0;be<pe;be++)t.texImage2D(i.TEXTURE_2D,be,we,$,Y,0,ue,Le,null),$>>=1,Y>>=1}}else if(Ve.length>0){if(P&&ie){let $=Vt(Ve[0]);t.texStorage2D(i.TEXTURE_2D,pe,we,$.width,$.height)}for(let $=0,Y=Ve.length;$<Y;$++)le=Ve[$],P?re&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ue,Le,le):t.texImage2D(i.TEXTURE_2D,$,we,ue,Le,le);_.generateMipmaps=!1}else if(P){if(ie){let $=Vt(ne);t.texStorage2D(i.TEXTURE_2D,pe,we,$.width,$.height)}re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Le,ne)}else t.texImage2D(i.TEXTURE_2D,0,we,ue,Le,ne);m(_)&&f(K),Se.__version=W.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function Q(A,_,U){if(_.image.length!==6)return;let K=_t(A,_),Z=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+U);let W=n.get(Z);if(Z.version!==W.__version||K===!0){t.activeTexture(i.TEXTURE0+U);let Se=qe.getPrimaries(qe.workingColorSpace),se=_.colorSpace===Qi?null:qe.getPrimaries(_.colorSpace),ye=_.colorSpace===Qi||Se===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Me=_.isCompressedTexture||_.image[0].isCompressedTexture,ne=_.image[0]&&_.image[0].isDataTexture,ue=[];for(let Y=0;Y<6;Y++)!Me&&!ne?ue[Y]=b(_.image[Y],!0,s.maxCubemapSize):ue[Y]=ne?_.image[Y].image:_.image[Y],ue[Y]=$t(_,ue[Y]);let Le=ue[0],we=r.convert(_.format,_.colorSpace),le=r.convert(_.type),Ve=w(_.internalFormat,we,le,_.colorSpace),P=_.isVideoTexture!==!0,ie=W.__version===void 0||K===!0,re=Z.dataReady,pe=v(_,Le);Ye(i.TEXTURE_CUBE_MAP,_);let $;if(Me){P&&ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ve,Le.width,Le.height);for(let Y=0;Y<6;Y++){$=ue[Y].mipmaps;for(let be=0;be<$.length;be++){let Oe=$[be];_.format!==zn?we!==null?P?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be,0,0,Oe.width,Oe.height,we,Oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be,Ve,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be,0,0,Oe.width,Oe.height,we,le,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be,Ve,Oe.width,Oe.height,0,we,le,Oe.data)}}}else{if($=_.mipmaps,P&&ie){$.length>0&&pe++;let Y=Vt(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ve,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(ne){P?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ue[Y].width,ue[Y].height,we,le,ue[Y].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ve,ue[Y].width,ue[Y].height,0,we,le,ue[Y].data);for(let be=0;be<$.length;be++){let vt=$[be].image[Y].image;P?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be+1,0,0,vt.width,vt.height,we,le,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be+1,Ve,vt.width,vt.height,0,we,le,vt.data)}}else{P?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,we,le,ue[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ve,we,le,ue[Y]);for(let be=0;be<$.length;be++){let Oe=$[be];P?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be+1,0,0,we,le,Oe.image[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be+1,Ve,we,le,Oe.image[Y])}}}m(_)&&f(i.TEXTURE_CUBE_MAP),W.__version=Z.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function me(A,_,U,K,Z,W){let Se=r.convert(U.format,U.colorSpace),se=r.convert(U.type),ye=w(U.internalFormat,Se,se,U.colorSpace),Me=n.get(_),ne=n.get(U);if(ne.__renderTarget=_,!Me.__hasExternalTextures){let ue=Math.max(1,_.width>>W),Le=Math.max(1,_.height>>W);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,W,ye,ue,Le,_.depth,0,Se,se,null):t.texImage2D(Z,W,ye,ue,Le,0,Se,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ve(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Z,ne.__webglTexture,0,Rt(_)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Z,ne.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(A,_,U){if(i.bindRenderbuffer(i.RENDERBUFFER,A),_.depthBuffer){let K=_.depthTexture,Z=K&&K.isDepthTexture?K.type:null,W=x(_.stencilBuffer,Z),Se=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=Rt(_);ve(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,W,_.width,_.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,W,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,W,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,A)}else{let K=_.textures;for(let Z=0;Z<K.length;Z++){let W=K[Z],Se=r.convert(W.format,W.colorSpace),se=r.convert(W.type),ye=w(W.internalFormat,Se,se,W.colorSpace),Me=Rt(_);U&&ve(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,ye,_.width,_.height):ve(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,ye,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ye,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(A,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(_.depthTexture);K.__renderTarget=_,(!K.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),X(_.depthTexture,0);let Z=K.__webglTexture,W=Rt(_);if(_.depthTexture.format===Gr)ve(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(_.depthTexture.format===ia)ve(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function et(A){let _=n.get(A),U=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let K=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),K){let Z=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,K.removeEventListener("dispose",Z)};K.addEventListener("dispose",Z),_.__depthDisposeCallback=Z}_.__boundDepthTexture=K}if(A.depthTexture&&!_.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let K=A.texture.mipmaps;K&&K.length>0?Ee(_.__webglFramebuffer[0],A):Ee(_.__webglFramebuffer,A)}else if(U){_.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[K]),_.__webglDepthbuffer[K]===void 0)_.__webglDepthbuffer[K]=i.createRenderbuffer(),ze(_.__webglDepthbuffer[K],A,!1);else{let Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=_.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,W)}}else{let K=A.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ze(_.__webglDepthbuffer,A,!1);else{let Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function hn(A,_,U){let K=n.get(A);_!==void 0&&me(K.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&et(A)}function C(A){let _=A.texture,U=n.get(A),K=n.get(_);A.addEventListener("dispose",R);let Z=A.textures,W=A.isWebGLCubeRenderTarget===!0,Se=Z.length>1;if(Se||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=_.version,a.memory.textures++),W){U.__webglFramebuffer=[];for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer[se]=[];for(let ye=0;ye<_.mipmaps.length;ye++)U.__webglFramebuffer[se][ye]=i.createFramebuffer()}else U.__webglFramebuffer[se]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer=[];for(let se=0;se<_.mipmaps.length;se++)U.__webglFramebuffer[se]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(Se)for(let se=0,ye=Z.length;se<ye;se++){let Me=n.get(Z[se]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ve(A)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let se=0;se<Z.length;se++){let ye=Z[se];U.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[se]);let Me=r.convert(ye.format,ye.colorSpace),ne=r.convert(ye.type),ue=w(ye.internalFormat,Me,ne,ye.colorSpace,A.isXRRenderTarget===!0),Le=Rt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,ue,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,U.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),ze(U.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,_);for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0)for(let ye=0;ye<_.mipmaps.length;ye++)me(U.__webglFramebuffer[se][ye],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye);else me(U.__webglFramebuffer[se],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(_)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let se=0,ye=Z.length;se<ye;se++){let Me=Z[se],ne=n.get(Me),ue=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ue=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,ne.__webglTexture),Ye(ue,Me),me(U.__webglFramebuffer,A,Me,i.COLOR_ATTACHMENT0+se,ue,0),m(Me)&&f(ue)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(se=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,K.__webglTexture),Ye(se,_),_.mipmaps&&_.mipmaps.length>0)for(let ye=0;ye<_.mipmaps.length;ye++)me(U.__webglFramebuffer[ye],A,_,i.COLOR_ATTACHMENT0,se,ye);else me(U.__webglFramebuffer,A,_,i.COLOR_ATTACHMENT0,se,0);m(_)&&f(se),t.unbindTexture()}A.depthBuffer&&et(A)}function At(A){let _=A.textures;for(let U=0,K=_.length;U<K;U++){let Z=_[U];if(m(Z)){let W=M(A),Se=n.get(Z).__webglTexture;t.bindTexture(W,Se),f(W),t.unbindTexture()}}}let He=[],Fe=[];function _e(A){if(A.samples>0){if(ve(A)===!1){let _=A.textures,U=A.width,K=A.height,Z=i.COLOR_BUFFER_BIT,W=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(A),se=_.length>1;if(se)for(let Me=0;Me<_.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let ye=A.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Me=0;Me<_.length;Me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);let ne=n.get(_[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,U,K,0,0,U,K,Z,i.NEAREST),c===!0&&(He.length=0,Fe.length=0,He.push(i.COLOR_ATTACHMENT0+Me),A.depthBuffer&&A.resolveDepthBuffer===!1&&(He.push(W),Fe.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Fe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Me=0;Me<_.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);let ne=n.get(_[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let _=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Rt(A){return Math.min(s.maxSamples,A.samples)}function ve(A){let _=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function We(A){let _=a.render.frame;u.get(A)!==_&&(u.set(A,_),A.update())}function $t(A,_){let U=A.colorSpace,K=A.format,Z=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||U!==rn&&U!==Qi&&(qe.getTransfer(U)===ot?(K!==zn||Z!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),_}function Vt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=te,this.setTextureCube=G,this.rebindTextures=hn,this.setupRenderTarget=C,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ve}function Ov(i,e){function t(n,s=Qi){let r,a=qe.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===Gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qh)return i.BYTE;if(n===$h)return i.SHORT;if(n===ta)return i.UNSIGNED_SHORT;if(n===Hc)return i.INT;if(n===xs)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===nu)return i.ALPHA;if(n===iu)return i.RGB;if(n===zn)return i.RGBA;if(n===Gr)return i.DEPTH_COMPONENT;if(n===ia)return i.DEPTH_STENCIL;if(n===Wc)return i.RED;if(n===Kc)return i.RED_INTEGER;if(n===su)return i.RG;if(n===Xc)return i.RG_INTEGER;if(n===qc)return i.RGBA_INTEGER;if(n===ro||n===ao||n===oo||n===co)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jc||n===Yc||n===Zc||n===Jc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qc||n===$c||n===el)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qc||n===$c)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===el)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===cl||n===ll||n===hl||n===ul||n===dl||n===fl||n===pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ml||n===gl||n===bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ml)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xl||n===_l||n===vl||n===yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===na?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hv=`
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

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:Bv,fragmentShader:Hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends Gi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,g=null,b=typeof XRWebGLBinding<"u",m=new Au,f={},M=t.getContextAttributes(),w=null,x=null,v=[],E=[],R=new xe,L=null,T=new Wt;T.viewport=new rt;let S=new Wt;S.viewport=new rt;let k=[T,S],D=new Mc,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Q=v[j];return Q===void 0&&(Q=new jr,v[j]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(j){let Q=v[j];return Q===void 0&&(Q=new jr,v[j]=Q),Q.getGripSpace()},this.getHand=function(j){let Q=v[j];return Q===void 0&&(Q=new jr,v[j]=Q),Q.getHandSpace()};function X(j){let Q=E.indexOf(j.inputSource);if(Q===-1)return;let me=v[Q];me!==void 0&&(me.update(j.inputSource,j.frame,l||a),me.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",te);for(let j=0;j<v.length;j++){let Q=E[j];Q!==null&&(E[j]=null,v[j].disconnect(Q))}z=null,H=null,m.reset();for(let j in f)delete f[j];e.setRenderTarget(w),p=null,d=null,h=null,s=null,x=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",V),s.addEventListener("inputsourceschange",te),M.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(R),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,ze=null,Ee=null;M.depth&&(Ee=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=M.stencil?ia:Gr,ze=M.stencil?na:xs);let et={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(et),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new qt(d.textureWidth,d.textureHeight,{format:zn,type:ci,depthTexture:new Ka(d.textureWidth,d.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new qt(p.framebufferWidth,p.framebufferHeight,{format:zn,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(j){for(let Q=0;Q<j.removed.length;Q++){let me=j.removed[Q],ze=E.indexOf(me);ze>=0&&(E[ze]=null,v[ze].disconnect(me))}for(let Q=0;Q<j.added.length;Q++){let me=j.added[Q],ze=E.indexOf(me);if(ze===-1){for(let et=0;et<v.length;et++)if(et>=E.length){E.push(me),ze=et;break}else if(E[et]===null){E[et]=me,ze=et;break}if(ze===-1)break}let Ee=v[ze];Ee&&Ee.connect(me)}}let G=new I,ae=new I;function de(j,Q,me){G.setFromMatrixPosition(Q.matrixWorld),ae.setFromMatrixPosition(me.matrixWorld);let ze=G.distanceTo(ae),Ee=Q.projectionMatrix.elements,et=me.projectionMatrix.elements,hn=Ee[14]/(Ee[10]-1),C=Ee[14]/(Ee[10]+1),At=(Ee[9]+1)/Ee[5],He=(Ee[9]-1)/Ee[5],Fe=(Ee[8]-1)/Ee[0],_e=(et[8]+1)/et[0],Rt=hn*Fe,ve=hn*_e,We=ze/(-Fe+_e),$t=We*-Fe;if(Q.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX($t),j.translateZ(We),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ee[10]===-1)j.projectionMatrix.copy(Q.projectionMatrix),j.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Vt=hn+We,A=C+We,_=Rt-$t,U=ve+(ze-$t),K=At*C/A*Vt,Z=He*C/A*Vt;j.projectionMatrix.makePerspective(_,U,K,Z,Vt,A),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Ae(j,Q){Q===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Q.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Q=j.near,me=j.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(me=m.depthFar)),D.near=S.near=T.near=Q,D.far=S.far=T.far=me,(z!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,H=D.far),D.layers.mask=j.layers.mask|6,T.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;let ze=j.parent,Ee=D.cameras;Ae(D,ze);for(let et=0;et<Ee.length;et++)Ae(Ee[et],ze);Ee.length===2?de(D,T,S):D.projectionMatrix.copy(T.projectionMatrix),Ye(j,D,ze)};function Ye(j,Q,me){me===null?j.matrix.copy(Q.matrixWorld):(j.matrix.copy(me.matrixWorld),j.matrix.invert(),j.matrix.multiply(Q.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Q.projectionMatrix),j.projectionMatrixInverse.copy(Q.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Vs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(j){return f[j]};let _t=null;function Et(j,Q){if(u=Q.getViewerPose(l||a),g=Q,u!==null){let me=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ze=!1;me.length!==D.cameras.length&&(D.cameras.length=0,ze=!0);for(let C=0;C<me.length;C++){let At=me[C],He=null;if(p!==null)He=p.getViewport(At);else{let _e=h.getViewSubImage(d,At);He=_e.viewport,C===0&&(e.setRenderTargetTextures(x,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(x))}let Fe=k[C];Fe===void 0&&(Fe=new Wt,Fe.layers.enable(C),Fe.viewport=new rt,k[C]=Fe),Fe.matrix.fromArray(At.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(At.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(He.x,He.y,He.width,He.height),C===0&&(D.matrix.copy(Fe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ze===!0&&D.cameras.push(Fe)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let C=h.getDepthInformation(me[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(Ee&&Ee.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let C=0;C<me.length;C++){let At=me[C].camera;if(At){let He=f[At];He||(He=new Xa,f[At]=He);let Fe=h.getCameraImage(At);He.sourceTexture=Fe}}}}for(let me=0;me<v.length;me++){let ze=E[me],Ee=v[me];ze!==null&&Ee!==void 0&&Ee.update(ze,Q,l||a)}_t&&_t(j,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let lt=new Np;lt.setAnimationLoop(Et),this.setAnimationLoop=function(j){_t=j},this.dispose=function(){}}},nr=new Xn,Gv=new Be;function Vv(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,uu(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,w,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),b(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,M,w):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===tn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===tn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=e.get(f),w=M.envMap,x=M.envMapRotation;w&&(m.envMap.value=w,nr.copy(x),nr.x*=-1,nr.y*=-1,nr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),m.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(nr)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,M,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=w*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===tn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function b(m,f){let M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wv(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,w){let x=w.program;n.uniformBlockBinding(M,x)}function l(M,w){let x=s[M.id];x===void 0&&(g(M),x=u(M),s[M.id]=x,M.addEventListener("dispose",m));let v=w.program;n.updateUBOMapping(M,v);let E=e.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function u(M){let w=h();M.__bindingPointIndex=w;let x=i.createBuffer(),v=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,x),x}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let w=s[M.id],x=M.uniforms,v=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,R=x.length;E<R;E++){let L=Array.isArray(x[E])?x[E]:[x[E]];for(let T=0,S=L.length;T<S;T++){let k=L[T];if(p(k,E,T,v)===!0){let D=k.__offset,z=Array.isArray(k.value)?k.value:[k.value],H=0;for(let X=0;X<z.length;X++){let V=z[X],te=b(V);typeof V=="number"||typeof V=="boolean"?(k.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,D+H,k.__data)):V.isMatrix3?(k.__data[0]=V.elements[0],k.__data[1]=V.elements[1],k.__data[2]=V.elements[2],k.__data[3]=0,k.__data[4]=V.elements[3],k.__data[5]=V.elements[4],k.__data[6]=V.elements[5],k.__data[7]=0,k.__data[8]=V.elements[6],k.__data[9]=V.elements[7],k.__data[10]=V.elements[8],k.__data[11]=0):(V.toArray(k.__data,H),H+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,w,x,v){let E=M.value,R=w+"_"+x;if(v[R]===void 0)return typeof E=="number"||typeof E=="boolean"?v[R]=E:v[R]=E.clone(),!0;{let L=v[R];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return v[R]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(M){let w=M.uniforms,x=0,v=16;for(let R=0,L=w.length;R<L;R++){let T=Array.isArray(w[R])?w[R]:[w[R]];for(let S=0,k=T.length;S<k;S++){let D=T[S],z=Array.isArray(D.value)?D.value:[D.value];for(let H=0,X=z.length;H<X;H++){let V=z[H],te=b(V),G=x%v,ae=G%te.boundary,de=G+ae;x+=ae,de!==0&&v-de<te.storage&&(x+=v-de),D.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=te.storage}}}let E=x%v;return E>0&&(x+=v-E),M.__size=x,M.__cache={},this}function b(M){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function m(M){let w=M.target;w.removeEventListener("dispose",m);let x=a.indexOf(w.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var uo=class{constructor(e={}){let{canvas:t=op(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,f=null,M=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,v=!1;this._outputColorSpace=zt;let E=0,R=0,L=null,T=-1,S=null,k=new rt,D=new rt,z=null,H=new oe(0),X=0,V=t.width,te=t.height,G=1,ae=null,de=null,Ae=new rt(0,0,V,te),Ye=new rt(0,0,V,te),_t=!1,Et=new Zr,lt=!1,j=!1,Q=new Be,me=new I,ze=new rt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function hn(){return L===null?G:1}let C=n;function At(y,F){return t.getContext(y,F)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",$,!1),C===null){let F="webgl2";if(C=At(F,y),C===null)throw At(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let He,Fe,_e,Rt,ve,We,$t,Vt,A,_,U,K,Z,W,Se,se,ye,Me,ne,ue,Le,we,le,Ve;function P(){He=new c_(C),He.init(),we=new Ov(C,He),Fe=new t_(C,He,e,we),_e=new Uv(C,He),Fe.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),Rt=new u_(C),ve=new Sv,We=new zv(C,He,_e,ve,Fe,we,Rt),$t=new i_(x),Vt=new o_(x),A=new bb(C),le=new $x(C,A),_=new l_(C,A,Rt,le),U=new f_(C,_,A,Rt),ne=new d_(C,Fe,We),se=new n_(ve),K=new wv(x,$t,Vt,He,Fe,le,se),Z=new Vv(x,ve),W=new Ev,Se=new Pv(He),Me=new Qx(x,$t,Vt,_e,U,p,c),ye=new Fv(x,U,Fe),Ve=new Wv(C,Rt,Fe,_e),ue=new e_(C,He,Rt),Le=new h_(C,He,Rt),Rt.programs=K.programs,x.capabilities=Fe,x.extensions=He,x.properties=ve,x.renderLists=W,x.shadowMap=ye,x.state=_e,x.info=Rt}P();let ie=new Ru(x,C);this.xr=ie,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let y=He.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=He.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(y){y!==void 0&&(G=y,this.setSize(V,te,!1))},this.getSize=function(y){return y.set(V,te)},this.setSize=function(y,F,O=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=y,te=F,t.width=Math.floor(y*G),t.height=Math.floor(F*G),O===!0&&(t.style.width=y+"px",t.style.height=F+"px"),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(V*G,te*G).floor()},this.setDrawingBufferSize=function(y,F,O){V=y,te=F,G=O,t.width=Math.floor(y*O),t.height=Math.floor(F*O),this.setViewport(0,0,y,F)},this.getCurrentViewport=function(y){return y.copy(k)},this.getViewport=function(y){return y.copy(Ae)},this.setViewport=function(y,F,O,B){y.isVector4?Ae.set(y.x,y.y,y.z,y.w):Ae.set(y,F,O,B),_e.viewport(k.copy(Ae).multiplyScalar(G).round())},this.getScissor=function(y){return y.copy(Ye)},this.setScissor=function(y,F,O,B){y.isVector4?Ye.set(y.x,y.y,y.z,y.w):Ye.set(y,F,O,B),_e.scissor(D.copy(Ye).multiplyScalar(G).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(y){_e.setScissorTest(_t=y)},this.setOpaqueSort=function(y){ae=y},this.setTransparentSort=function(y){de=y},this.getClearColor=function(y){return y.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,O=!0){let B=0;if(y){let N=!1;if(L!==null){let ee=L.texture.format;N=ee===qc||ee===Xc||ee===Kc}if(N){let ee=L.texture.type,he=ee===ci||ee===xs||ee===ta||ee===na||ee===Gc||ee===Vc,ge=Me.getClearColor(),fe=Me.getClearAlpha(),De=ge.r,Ne=ge.g,Ce=ge.b;he?(g[0]=De,g[1]=Ne,g[2]=Ce,g[3]=fe,C.clearBufferuiv(C.COLOR,0,g)):(b[0]=De,b[1]=Ne,b[2]=Ce,b[3]=fe,C.clearBufferiv(C.COLOR,0,b))}else B|=C.COLOR_BUFFER_BIT}F&&(B|=C.DEPTH_BUFFER_BIT),O&&(B|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",$,!1),Me.dispose(),W.dispose(),Se.dispose(),ve.dispose(),$t.dispose(),Vt.dispose(),U.dispose(),le.dispose(),Ve.dispose(),K.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",gi),ie.removeEventListener("sessionend",Ld),Ds.stop()};function re(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let y=Rt.autoReset,F=ye.enabled,O=ye.autoUpdate,B=ye.needsUpdate,N=ye.type;P(),Rt.autoReset=y,ye.enabled=F,ye.autoUpdate=O,ye.needsUpdate=B,ye.type=N}function $(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Y(y){let F=y.target;F.removeEventListener("dispose",Y),be(F)}function be(y){Oe(y),ve.remove(y)}function Oe(y){let F=ve.get(y).programs;F!==void 0&&(F.forEach(function(O){K.releaseProgram(O)}),y.isShaderMaterial&&K.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,O,B,N,ee){F===null&&(F=Ee);let he=N.isMesh&&N.matrixWorld.determinant()<0,ge=hg(y,F,O,B,N);_e.setMaterial(B,he);let fe=O.index,De=1;if(B.wireframe===!0){if(fe=_.getWireframeAttribute(O),fe===void 0)return;De=2}let Ne=O.drawRange,Ce=O.attributes.position,Qe=Ne.start*De,pt=(Ne.start+Ne.count)*De;ee!==null&&(Qe=Math.max(Qe,ee.start*De),pt=Math.min(pt,(ee.start+ee.count)*De)),fe!==null?(Qe=Math.max(Qe,0),pt=Math.min(pt,fe.count)):Ce!=null&&(Qe=Math.max(Qe,0),pt=Math.min(pt,Ce.count));let Nt=pt-Qe;if(Nt<0||Nt===1/0)return;le.setup(N,B,ge,O,fe);let wt,mt=ue;if(fe!==null&&(wt=A.get(fe),mt=Le,mt.setIndex(wt)),N.isMesh)B.wireframe===!0?(_e.setLineWidth(B.wireframeLinewidth*hn()),mt.setMode(C.LINES)):mt.setMode(C.TRIANGLES);else if(N.isLine){let ke=B.linewidth;ke===void 0&&(ke=1),_e.setLineWidth(ke*hn()),N.isLineSegments?mt.setMode(C.LINES):N.isLineLoop?mt.setMode(C.LINE_LOOP):mt.setMode(C.LINE_STRIP)}else N.isPoints?mt.setMode(C.POINTS):N.isSprite&&mt.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))mt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let ke=N._multiDrawStarts,Ct=N._multiDrawCounts,st=N._multiDrawCount,Dn=fe?A.get(fe).bytesPerElement:1,yr=ve.get(B).currentProgram.getUniforms();for(let Ln=0;Ln<st;Ln++)yr.setValue(C,"_gl_DrawID",Ln),mt.render(ke[Ln]/Dn,Ct[Ln])}else if(N.isInstancedMesh)mt.renderInstances(Qe,Nt,N.count);else if(O.isInstancedBufferGeometry){let ke=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Ct=Math.min(O.instanceCount,ke);mt.renderInstances(Qe,Nt,Ct)}else mt.render(Qe,Nt)};function vt(y,F,O){y.transparent===!0&&y.side===pn&&y.forceSinglePass===!1?(y.side=tn,y.needsUpdate=!0,Co(y,F,O),y.side=ii,y.needsUpdate=!0,Co(y,F,O),y.side=pn):Co(y,F,O)}this.compile=function(y,F,O=null){O===null&&(O=y),f=Se.get(O),f.init(F),w.push(f),O.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),y!==O&&y.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let B=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ee=N.material;if(ee)if(Array.isArray(ee))for(let he=0;he<ee.length;he++){let ge=ee[he];vt(ge,O,N),B.add(ge)}else vt(ee,O,N),B.add(ee)}),f=w.pop(),B},this.compileAsync=function(y,F,O=null){let B=this.compile(y,F,O);return new Promise(N=>{function ee(){if(B.forEach(function(he){ve.get(he).currentProgram.isReady()&&B.delete(he)}),B.size===0){N(y);return}setTimeout(ee,10)}He.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let ht=null;function Pi(y){ht&&ht(y)}function gi(){Ds.stop()}function Ld(){Ds.start()}let Ds=new Np;Ds.setAnimationLoop(Pi),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(y){ht=y,ie.setAnimationLoop(y),y===null?Ds.stop():Ds.start()},ie.addEventListener("sessionstart",gi),ie.addEventListener("sessionend",Ld),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(F),F=ie.getCamera()),y.isScene===!0&&y.onBeforeRender(x,y,F,L),f=Se.get(y,w.length),f.init(F),w.push(f),Q.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Et.setFromProjectionMatrix(Q,ti,F.reversedDepth),j=this.localClippingEnabled,lt=se.init(this.clippingPlanes,j),m=W.get(y,M.length),m.init(),M.push(m),ie.enabled===!0&&ie.isPresenting===!0){let ee=x.xr.getDepthSensingMesh();ee!==null&&rh(ee,F,-1/0,x.sortObjects)}rh(y,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ae,de),et=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,et&&Me.addToRenderList(m,y),this.info.render.frame++,lt===!0&&se.beginShadows();let O=f.state.shadowsArray;ye.render(O,y,F),lt===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=m.opaque,N=m.transmissive;if(f.setupLights(),F.isArrayCamera){let ee=F.cameras;if(N.length>0)for(let he=0,ge=ee.length;he<ge;he++){let fe=ee[he];Nd(B,N,y,fe)}et&&Me.render(y);for(let he=0,ge=ee.length;he<ge;he++){let fe=ee[he];Fd(m,y,fe,fe.viewport)}}else N.length>0&&Nd(B,N,y,F),et&&Me.render(y),Fd(m,y,F);L!==null&&R===0&&(We.updateMultisampleRenderTarget(L),We.updateRenderTargetMipmap(L)),y.isScene===!0&&y.onAfterRender(x,y,F),le.resetDefaultState(),T=-1,S=null,w.pop(),w.length>0?(f=w[w.length-1],lt===!0&&se.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function rh(y,F,O,B){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)O=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Et.intersectsSprite(y)){B&&ze.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Q);let he=U.update(y),ge=y.material;ge.visible&&m.push(y,he,ge,O,ze.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Et.intersectsObject(y))){let he=U.update(y),ge=y.material;if(B&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ze.copy(y.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),ze.copy(he.boundingSphere.center)),ze.applyMatrix4(y.matrixWorld).applyMatrix4(Q)),Array.isArray(ge)){let fe=he.groups;for(let De=0,Ne=fe.length;De<Ne;De++){let Ce=fe[De],Qe=ge[Ce.materialIndex];Qe&&Qe.visible&&m.push(y,he,Qe,O,ze.z,Ce)}}else ge.visible&&m.push(y,he,ge,O,ze.z,null)}}let ee=y.children;for(let he=0,ge=ee.length;he<ge;he++)rh(ee[he],F,O,B)}function Fd(y,F,O,B){let N=y.opaque,ee=y.transmissive,he=y.transparent;f.setupLightsView(O),lt===!0&&se.setGlobalState(x.clippingPlanes,O),B&&_e.viewport(k.copy(B)),N.length>0&&Ro(N,F,O),ee.length>0&&Ro(ee,F,O),he.length>0&&Ro(he,F,O),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Nd(y,F,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[B.id]===void 0&&(f.state.transmissionRenderTarget[B.id]=new qt(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?yn:ci,minFilter:oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let ee=f.state.transmissionRenderTarget[B.id],he=B.viewport||k;ee.setSize(he.z*x.transmissionResolutionScale,he.w*x.transmissionResolutionScale);let ge=x.getRenderTarget(),fe=x.getActiveCubeFace(),De=x.getActiveMipmapLevel();x.setRenderTarget(ee),x.getClearColor(H),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),et&&Me.render(O);let Ne=x.toneMapping;x.toneMapping=Ji;let Ce=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),f.setupLightsView(B),lt===!0&&se.setGlobalState(x.clippingPlanes,B),Ro(y,O,B),We.updateMultisampleRenderTarget(ee),We.updateRenderTargetMipmap(ee),He.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let pt=0,Nt=F.length;pt<Nt;pt++){let wt=F[pt],mt=wt.object,ke=wt.geometry,Ct=wt.material,st=wt.group;if(Ct.side===pn&&mt.layers.test(B.layers)){let Dn=Ct.side;Ct.side=tn,Ct.needsUpdate=!0,Ud(mt,O,B,ke,Ct,st),Ct.side=Dn,Ct.needsUpdate=!0,Qe=!0}}Qe===!0&&(We.updateMultisampleRenderTarget(ee),We.updateRenderTargetMipmap(ee))}x.setRenderTarget(ge,fe,De),x.setClearColor(H,X),Ce!==void 0&&(B.viewport=Ce),x.toneMapping=Ne}function Ro(y,F,O){let B=F.isScene===!0?F.overrideMaterial:null;for(let N=0,ee=y.length;N<ee;N++){let he=y[N],ge=he.object,fe=he.geometry,De=he.group,Ne=he.material;Ne.allowOverride===!0&&B!==null&&(Ne=B),ge.layers.test(O.layers)&&Ud(ge,F,O,fe,Ne,De)}}function Ud(y,F,O,B,N,ee){y.onBeforeRender(x,F,O,B,N,ee),y.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(x,F,O,B,y,ee),N.transparent===!0&&N.side===pn&&N.forceSinglePass===!1?(N.side=tn,N.needsUpdate=!0,x.renderBufferDirect(O,F,B,N,y,ee),N.side=ii,N.needsUpdate=!0,x.renderBufferDirect(O,F,B,N,y,ee),N.side=pn):x.renderBufferDirect(O,F,B,N,y,ee),y.onAfterRender(x,F,O,B,N,ee)}function Co(y,F,O){F.isScene!==!0&&(F=Ee);let B=ve.get(y),N=f.state.lights,ee=f.state.shadowsArray,he=N.state.version,ge=K.getParameters(y,N.state,ee,F,O),fe=K.getProgramCacheKey(ge),De=B.programs;B.environment=y.isMeshStandardMaterial?F.environment:null,B.fog=F.fog,B.envMap=(y.isMeshStandardMaterial?Vt:$t).get(y.envMap||B.environment),B.envMapRotation=B.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,De===void 0&&(y.addEventListener("dispose",Y),De=new Map,B.programs=De);let Ne=De.get(fe);if(Ne!==void 0){if(B.currentProgram===Ne&&B.lightsStateVersion===he)return Od(y,ge),Ne}else ge.uniforms=K.getUniforms(y),y.onBeforeCompile(ge,x),Ne=K.acquireProgram(ge,fe),De.set(fe,Ne),B.uniforms=ge.uniforms;let Ce=B.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ce.clippingPlanes=se.uniform),Od(y,ge),B.needsLights=dg(y),B.lightsStateVersion=he,B.needsLights&&(Ce.ambientLightColor.value=N.state.ambient,Ce.lightProbe.value=N.state.probe,Ce.directionalLights.value=N.state.directional,Ce.directionalLightShadows.value=N.state.directionalShadow,Ce.spotLights.value=N.state.spot,Ce.spotLightShadows.value=N.state.spotShadow,Ce.rectAreaLights.value=N.state.rectArea,Ce.ltc_1.value=N.state.rectAreaLTC1,Ce.ltc_2.value=N.state.rectAreaLTC2,Ce.pointLights.value=N.state.point,Ce.pointLightShadows.value=N.state.pointShadow,Ce.hemisphereLights.value=N.state.hemi,Ce.directionalShadowMap.value=N.state.directionalShadowMap,Ce.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ce.spotShadowMap.value=N.state.spotShadowMap,Ce.spotLightMatrix.value=N.state.spotLightMatrix,Ce.spotLightMap.value=N.state.spotLightMap,Ce.pointShadowMap.value=N.state.pointShadowMap,Ce.pointShadowMatrix.value=N.state.pointShadowMatrix),B.currentProgram=Ne,B.uniformsList=null,Ne}function zd(y){if(y.uniformsList===null){let F=y.currentProgram.getUniforms();y.uniformsList=oa.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function Od(y,F){let O=ve.get(y);O.outputColorSpace=F.outputColorSpace,O.batching=F.batching,O.batchingColor=F.batchingColor,O.instancing=F.instancing,O.instancingColor=F.instancingColor,O.instancingMorph=F.instancingMorph,O.skinning=F.skinning,O.morphTargets=F.morphTargets,O.morphNormals=F.morphNormals,O.morphColors=F.morphColors,O.morphTargetsCount=F.morphTargetsCount,O.numClippingPlanes=F.numClippingPlanes,O.numIntersection=F.numClipIntersection,O.vertexAlphas=F.vertexAlphas,O.vertexTangents=F.vertexTangents,O.toneMapping=F.toneMapping}function hg(y,F,O,B,N){F.isScene!==!0&&(F=Ee),We.resetTextureUnits();let ee=F.fog,he=B.isMeshStandardMaterial?F.environment:null,ge=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:rn,fe=(B.isMeshStandardMaterial?Vt:$t).get(B.envMap||he),De=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ne=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ce=!!O.morphAttributes.position,Qe=!!O.morphAttributes.normal,pt=!!O.morphAttributes.color,Nt=Ji;B.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Nt=x.toneMapping);let wt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,mt=wt!==void 0?wt.length:0,ke=ve.get(B),Ct=f.state.lights;if(lt===!0&&(j===!0||y!==S)){let bn=y===S&&B.id===T;se.setState(B,y,bn)}let st=!1;B.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Ct.state.version||ke.outputColorSpace!==ge||N.isBatchedMesh&&ke.batching===!1||!N.isBatchedMesh&&ke.batching===!0||N.isBatchedMesh&&ke.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&ke.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&ke.instancing===!1||!N.isInstancedMesh&&ke.instancing===!0||N.isSkinnedMesh&&ke.skinning===!1||!N.isSkinnedMesh&&ke.skinning===!0||N.isInstancedMesh&&ke.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&ke.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&ke.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&ke.instancingMorph===!1&&N.morphTexture!==null||ke.envMap!==fe||B.fog===!0&&ke.fog!==ee||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==se.numPlanes||ke.numIntersection!==se.numIntersection)||ke.vertexAlphas!==De||ke.vertexTangents!==Ne||ke.morphTargets!==Ce||ke.morphNormals!==Qe||ke.morphColors!==pt||ke.toneMapping!==Nt||ke.morphTargetsCount!==mt)&&(st=!0):(st=!0,ke.__version=B.version);let Dn=ke.currentProgram;st===!0&&(Dn=Co(B,F,N));let yr=!1,Ln=!1,ba=!1,It=Dn.getUniforms(),Gn=ke.uniforms;if(_e.useProgram(Dn.program)&&(yr=!0,Ln=!0,ba=!0),B.id!==T&&(T=B.id,Ln=!0),yr||S!==y){_e.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),It.setValue(C,"projectionMatrix",y.projectionMatrix),It.setValue(C,"viewMatrix",y.matrixWorldInverse);let Sn=It.map.cameraPosition;Sn!==void 0&&Sn.setValue(C,me.setFromMatrixPosition(y.matrixWorld)),Fe.logarithmicDepthBuffer&&It.setValue(C,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&It.setValue(C,"isOrthographic",y.isOrthographicCamera===!0),S!==y&&(S=y,Ln=!0,ba=!0)}if(N.isSkinnedMesh){It.setOptional(C,N,"bindMatrix"),It.setOptional(C,N,"bindMatrixInverse");let bn=N.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),It.setValue(C,"boneTexture",bn.boneTexture,We))}N.isBatchedMesh&&(It.setOptional(C,N,"batchingTexture"),It.setValue(C,"batchingTexture",N._matricesTexture,We),It.setOptional(C,N,"batchingIdTexture"),It.setValue(C,"batchingIdTexture",N._indirectTexture,We),It.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&It.setValue(C,"batchingColorTexture",N._colorsTexture,We));let Vn=O.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&ne.update(N,O,Dn),(Ln||ke.receiveShadow!==N.receiveShadow)&&(ke.receiveShadow=N.receiveShadow,It.setValue(C,"receiveShadow",N.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Gn.envMap.value=fe,Gn.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&F.environment!==null&&(Gn.envMapIntensity.value=F.environmentIntensity),Ln&&(It.setValue(C,"toneMappingExposure",x.toneMappingExposure),ke.needsLights&&ug(Gn,ba),ee&&B.fog===!0&&Z.refreshFogUniforms(Gn,ee),Z.refreshMaterialUniforms(Gn,B,G,te,f.state.transmissionRenderTarget[y.id]),oa.upload(C,zd(ke),Gn,We)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(oa.upload(C,zd(ke),Gn,We),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&It.setValue(C,"center",N.center),It.setValue(C,"modelViewMatrix",N.modelViewMatrix),It.setValue(C,"normalMatrix",N.normalMatrix),It.setValue(C,"modelMatrix",N.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let bn=B.uniformsGroups;for(let Sn=0,ah=bn.length;Sn<ah;Sn++){let Ls=bn[Sn];Ve.update(Ls,Dn),Ve.bind(Ls,Dn)}}return Dn}function ug(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function dg(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(y,F,O){let B=ve.get(y);B.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),ve.get(y.texture).__webglTexture=F,ve.get(y.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:O,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){let O=ve.get(y);O.__webglFramebuffer=F,O.__useDefaultFramebuffer=F===void 0};let fg=C.createFramebuffer();this.setRenderTarget=function(y,F=0,O=0){L=y,E=F,R=O;let B=!0,N=null,ee=!1,he=!1;if(y){let fe=ve.get(y);if(fe.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(C.FRAMEBUFFER,null),B=!1;else if(fe.__webglFramebuffer===void 0)We.setupRenderTarget(y);else if(fe.__hasExternalTextures)We.rebindTextures(y,ve.get(y.texture).__webglTexture,ve.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ce=y.depthTexture;if(fe.__boundDepthTexture!==Ce){if(Ce!==null&&ve.has(Ce)&&(y.width!==Ce.image.width||y.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(y)}}let De=y.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(he=!0);let Ne=ve.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ne[F])?N=Ne[F][O]:N=Ne[F],ee=!0):y.samples>0&&We.useMultisampledRTT(y)===!1?N=ve.get(y).__webglMultisampledFramebuffer:Array.isArray(Ne)?N=Ne[O]:N=Ne,k.copy(y.viewport),D.copy(y.scissor),z=y.scissorTest}else k.copy(Ae).multiplyScalar(G).floor(),D.copy(Ye).multiplyScalar(G).floor(),z=_t;if(O!==0&&(N=fg),_e.bindFramebuffer(C.FRAMEBUFFER,N)&&B&&_e.drawBuffers(y,N),_e.viewport(k),_e.scissor(D),_e.setScissorTest(z),ee){let fe=ve.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,fe.__webglTexture,O)}else if(he){let fe=F;for(let De=0;De<y.textures.length;De++){let Ne=ve.get(y.textures[De]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+De,Ne.__webglTexture,O,fe)}}else if(y!==null&&O!==0){let fe=ve.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,fe.__webglTexture,O)}T=-1},this.readRenderTargetPixels=function(y,F,O,B,N,ee,he,ge=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=ve.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&he!==void 0&&(fe=fe[he]),fe){_e.bindFramebuffer(C.FRAMEBUFFER,fe);try{let De=y.textures[ge],Ne=De.format,Ce=De.type;if(!Fe.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-B&&O>=0&&O<=y.height-N&&(y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ge),C.readPixels(F,O,B,N,we.convert(Ne),we.convert(Ce),ee))}finally{let De=L!==null?ve.get(L).__webglFramebuffer:null;_e.bindFramebuffer(C.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(y,F,O,B,N,ee,he,ge=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=ve.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&he!==void 0&&(fe=fe[he]),fe)if(F>=0&&F<=y.width-B&&O>=0&&O<=y.height-N){_e.bindFramebuffer(C.FRAMEBUFFER,fe);let De=y.textures[ge],Ne=De.format,Ce=De.type;if(!Fe.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Qe),C.bufferData(C.PIXEL_PACK_BUFFER,ee.byteLength,C.STREAM_READ),y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ge),C.readPixels(F,O,B,N,we.convert(Ne),we.convert(Ce),0);let pt=L!==null?ve.get(L).__webglFramebuffer:null;_e.bindFramebuffer(C.FRAMEBUFFER,pt);let Nt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await cp(C,Nt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Qe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ee),C.deleteBuffer(Qe),C.deleteSync(Nt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,O=0){let B=Math.pow(2,-O),N=Math.floor(y.image.width*B),ee=Math.floor(y.image.height*B),he=F!==null?F.x:0,ge=F!==null?F.y:0;We.setTexture2D(y,0),C.copyTexSubImage2D(C.TEXTURE_2D,O,0,0,he,ge,N,ee),_e.unbindTexture()};let pg=C.createFramebuffer(),mg=C.createFramebuffer();this.copyTextureToTexture=function(y,F,O=null,B=null,N=0,ee=null){ee===null&&(N!==0?(Wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=N,N=0):ee=0);let he,ge,fe,De,Ne,Ce,Qe,pt,Nt,wt=y.isCompressedTexture?y.mipmaps[ee]:y.image;if(O!==null)he=O.max.x-O.min.x,ge=O.max.y-O.min.y,fe=O.isBox3?O.max.z-O.min.z:1,De=O.min.x,Ne=O.min.y,Ce=O.isBox3?O.min.z:0;else{let Vn=Math.pow(2,-N);he=Math.floor(wt.width*Vn),ge=Math.floor(wt.height*Vn),y.isDataArrayTexture?fe=wt.depth:y.isData3DTexture?fe=Math.floor(wt.depth*Vn):fe=1,De=0,Ne=0,Ce=0}B!==null?(Qe=B.x,pt=B.y,Nt=B.z):(Qe=0,pt=0,Nt=0);let mt=we.convert(F.format),ke=we.convert(F.type),Ct;F.isData3DTexture?(We.setTexture3D(F,0),Ct=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(We.setTexture2DArray(F,0),Ct=C.TEXTURE_2D_ARRAY):(We.setTexture2D(F,0),Ct=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);let st=C.getParameter(C.UNPACK_ROW_LENGTH),Dn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),yr=C.getParameter(C.UNPACK_SKIP_PIXELS),Ln=C.getParameter(C.UNPACK_SKIP_ROWS),ba=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,wt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,wt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,De),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ne),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ce);let It=y.isDataArrayTexture||y.isData3DTexture,Gn=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){let Vn=ve.get(y),bn=ve.get(F),Sn=ve.get(Vn.__renderTarget),ah=ve.get(bn.__renderTarget);_e.bindFramebuffer(C.READ_FRAMEBUFFER,Sn.__webglFramebuffer),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,ah.__webglFramebuffer);for(let Ls=0;Ls<fe;Ls++)It&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.get(y).__webglTexture,N,Ce+Ls),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.get(F).__webglTexture,ee,Nt+Ls)),C.blitFramebuffer(De,Ne,he,ge,Qe,pt,he,ge,C.DEPTH_BUFFER_BIT,C.NEAREST);_e.bindFramebuffer(C.READ_FRAMEBUFFER,null),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(N!==0||y.isRenderTargetTexture||ve.has(y)){let Vn=ve.get(y),bn=ve.get(F);_e.bindFramebuffer(C.READ_FRAMEBUFFER,pg),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,mg);for(let Sn=0;Sn<fe;Sn++)It?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Vn.__webglTexture,N,Ce+Sn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Vn.__webglTexture,N),Gn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bn.__webglTexture,ee,Nt+Sn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,bn.__webglTexture,ee),N!==0?C.blitFramebuffer(De,Ne,he,ge,Qe,pt,he,ge,C.COLOR_BUFFER_BIT,C.NEAREST):Gn?C.copyTexSubImage3D(Ct,ee,Qe,pt,Nt+Sn,De,Ne,he,ge):C.copyTexSubImage2D(Ct,ee,Qe,pt,De,Ne,he,ge);_e.bindFramebuffer(C.READ_FRAMEBUFFER,null),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Gn?y.isDataTexture||y.isData3DTexture?C.texSubImage3D(Ct,ee,Qe,pt,Nt,he,ge,fe,mt,ke,wt.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(Ct,ee,Qe,pt,Nt,he,ge,fe,mt,wt.data):C.texSubImage3D(Ct,ee,Qe,pt,Nt,he,ge,fe,mt,ke,wt):y.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ee,Qe,pt,he,ge,mt,ke,wt.data):y.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ee,Qe,pt,wt.width,wt.height,mt,wt.data):C.texSubImage2D(C.TEXTURE_2D,ee,Qe,pt,he,ge,mt,ke,wt);C.pixelStorei(C.UNPACK_ROW_LENGTH,st),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Dn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,yr),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ln),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ba),ee===0&&F.generateMipmaps&&C.generateMipmap(Ct),_e.unbindTexture()},this.initRenderTarget=function(y){ve.get(y).__webglFramebuffer===void 0&&We.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?We.setTextureCube(y,0):y.isData3DTexture?We.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?We.setTexture2DArray(y,0):We.setTexture2D(y,0),_e.unbindTexture()},this.resetState=function(){E=0,R=0,L=null,_e.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};function Iu(i,e){if(e===ru)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===sa||e===lo){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===sa)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Rl=class extends Si{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Uu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Ju(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Yi.extractUrlBase(e);a=Yi.resolveURL(l,this.path)}else a=Yi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Qr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Kp){try{a[Je.KHR_BINARY_GLTF]=new Qu(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new rd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Je.KHR_MATERIALS_UNLIT:a[h]=new Fu;break;case Je.KHR_DRACO_MESH_COMPRESSION:a[h]=new $u(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:a[h]=new ed;break;case Je.KHR_MESH_QUANTIZATION:a[h]=new td;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Xv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Lu=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new oe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],rn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ji(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ys(u),l.distance=h;break;case"spot":l=new eo(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ai(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Fu=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return Pt}extendParams(e,t,n){let s=[];e.color=new oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],rn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,zt))}return Promise.all(s)}},Nu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Uu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(o,o)}return Promise.all(r)}},zu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ou=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Bu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new oe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],rn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,zt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Hu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Gu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new oe().setRGB(o[0],o[1],o[2],rn),Promise.all(r)}},Vu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Wu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new oe().setRGB(o[0],o[1],o[2],rn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,zt)),Promise.all(r)}},Ku=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Xu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},qu=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},ju=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Yu=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Zu=class{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,d,s.mode,s.filter),p})})}else return null}},Ju=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==jn.TRIANGLES&&l.mode!==jn.TRIANGLE_STRIP&&l.mode!==jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,p=[];for(let g of h){let b=new Be,m=new I,f=new Tn,M=new I(1,1,1),w=new Ga(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,x),c.SCALE&&M.fromBufferAttribute(c.SCALE,x),w.setMatrixAt(x,b.compose(m,f,M));for(let x in c)if(x==="_COLOR_0"){let v=c[x];w.instanceColor=new gs(v.array,v.itemSize,v.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);St.prototype.copy.call(w,g),this.parser.assignFinalMaterial(w),p.push(w)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Kp="glTF",fo=12,Hp={JSON:1313821514,BIN:5130562},Qu=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,fo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Kp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-fo,r=new DataView(e,fo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Hp.JSON){let l=new Uint8Array(e,fo+a,o);this.content=n.decode(l)}else if(c===Hp.BIN){let l=fo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},$u=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=id[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=id[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],p=la[d.componentType];l[h]=p.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(p){for(let g in p.attributes){let b=p.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}h(p)},o,l,rn,d)})})}},ed=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},td=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},Cl=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(n-t)/u,d=h*h,p=d*h,g=e*l,b=g-l,m=-2*p+3*d,f=p-d,M=1-m,w=f-d+h;for(let x=0;x!==o;x++){let v=a[b+x+o],E=a[b+x+c]*u,R=a[g+x+o],L=a[g+x]*u;r[x]=M*v+w*E+m*R+f*L}return r}},qv=new Tn,nd=class extends Cl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return qv.fromArray(r).normalize().toArray(r),r}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},la={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gp={9728:Xt,9729:_n,9984:Bc,9985:ea,9986:$s,9987:oi},Vp={33071:bi,33648:Hr,10497:_i},ku={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},id={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jv={CUBICSPLINE:void 0,LINEAR:Gs,STEP:Hs},Pu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new vi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ii})),i.DefaultMaterial}function rr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ai(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Zv(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Jv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Qv(i){let e,t=i.extensions&&i.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Du(t.attributes):e=i.indices+":"+Du(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Du(i.targets[n]);return e}function Du(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function sd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $v(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ey=new Be,rd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Xv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new qs(this.options.manager):this.textureLoader=new to(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return rr(r,o,s),Ai(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Yi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=ku[s.type],o=la[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new kt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=ku[s.type],l=la[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,m;if(p&&p!==h){let f=Math.floor(d/p),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,w=t.cache.get(M);w||(b=new l(o,f*p,s.count*p/u),w=new Ws(b,p/u),t.cache.add(M,w)),m=new ps(w,c,d%p/u,g)}else o===null?b=new l(s.count*c):b=new l(o,d,s.count*c),m=new kt(b,c,g);if(s.sparse!==void 0){let f=ku.SCALAR,M=la[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,v=new M(a[1],w,s.sparse.count*f),E=new l(a[2],x,s.sparse.count*c);o!==null&&(m=new kt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,L=v.length;R<L;R++){let T=v[R];if(m.setX(T,E[R*c]),c>=2&&m.setY(T,E[R*c+1]),c>=3&&m.setZ(T,E[R*c+2]),c>=4&&m.setW(T,E[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Gp[d.magFilter]||_n,u.minFilter=Gp[d.minFilter]||oi,u.wrapS=Vp[d.wrapS]||_i,u.wrapT=Vp[d.wrapT]||_i,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Xt&&u.minFilter!==_n,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(b){let m=new Yt(b);m.needsUpdate=!0,d(m)}),t.load(Yi.resolveURL(h,r.path),g,void 0,p)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),Ai(h,a),h.userData.mimeType=a.mimeType||$v(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Wi,fn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Jr,fn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return vi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Je.KHR_MATERIALS_UNLIT]){let h=s[Je.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new oe(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],rn),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,zt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=pn);let u=r.alphaMode||Pu.OPAQUE;if(u===Pu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Pu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Pt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new xe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Pt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Pt){let h=r.emissiveFactor;o.emissive=new oe().setRGB(h[0],h[1],h[2],rn)}return r.emissiveTexture!==void 0&&a!==Pt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,zt)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Ai(h,r),t.associations.set(h,{materials:e}),r.extensions&&rr(s,h,r),h})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Wp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=Qv(l),h=s[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Wp(new Ot,l,t),s[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?Yv(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let p=0,g=u.length;p<g;p++){let b=u[p],m=a[p],f,M=l[p];if(m.mode===jn.TRIANGLES||m.mode===jn.TRIANGLE_STRIP||m.mode===jn.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new Oa(b,M):new at(b,M),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===jn.TRIANGLE_STRIP?f.geometry=Iu(f.geometry,lo):m.mode===jn.TRIANGLE_FAN&&(f.geometry=Iu(f.geometry,sa));else if(m.mode===jn.LINES)f=new Va(b,M);else if(m.mode===jn.LINE_STRIP)f=new Ks(b,M);else if(m.mode===jn.LINE_LOOP)f=new Wa(b,M);else if(m.mode===jn.POINTS)f=new bs(b,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&Jv(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Ai(f,r),m.extensions&&rr(s,f,m),t.assignFinalMaterial(f),h.push(f)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&rr(s,h[0],r),h[0];let d=new sn;r.extensions&&rr(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt(lu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ri(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let d=new Be;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ha(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let p=s.channels[h],g=s.samplers[p.sampler],b=p.target,m=b.node,f=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",M)),l.push(g),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],p=h[1],g=h[2],b=h[3],m=h[4],f=[];for(let w=0,x=d.length;w<x;w++){let v=d[w],E=p[w],R=g[w],L=b[w],T=m[w];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let S=n._createAnimationTracks(v,E,R,L,T);if(S)for(let k=0;k<S.length;k++)f.push(S[k])}let M=new Qa(r,void 0,f);return Ai(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,ey)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new Yr:l.length>1?u=new sn:l.length===1?u=l[0]:u=new St,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Ai(u,r),r.extensions&&rr(n,u,r),r.matrix!==void 0){let h=new Be;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new sn;n.name&&(r.name=s.createUniqueName(n.name)),Ai(r,n),n.extensions&&rr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,p]of s.associations)(d instanceof fn||d instanceof Yt)&&h.set(d,p);return u.traverse(d=>{let p=s.associations.get(d);p!=null&&h.set(d,p)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];_s[r.path]===_s.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(_s[r.path]){case _s.weights:l=yi;break;case _s.rotation:l=Mi;break;case _s.translation:case _s.scale:l=wi;break;default:n.itemSize===1?l=yi:l=wi;break}let u=s.interpolation!==void 0?jv[s.interpolation]:Gs,h=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let g=new l(c[d]+"."+_s[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=sd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Mi?nd:Cl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ty(i,e,t){let n=e.attributes,s=new vn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){let u=sd(la[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,c=new I;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let b=sd(la[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new En;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Wp(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=id[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return qe.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qe.workingColorSpace}" not supported.`),Ai(i,e),ty(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Zv(i,e.targets,t):i})}var Xp=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var M=new Uint8Array(f.length),w=0;w<f.length;++w){var x=f.charCodeAt(w);M[w]=x>96?x-97:x>64?x-39:x+4}for(var v=0,w=0;w<f.length;++w)M[v++]=M[w]<60?n[M[w]]:(M[w]-60)*64+M[++w];return M.buffer.slice(0,v)}function c(f,M,w,x,v,E,R){var L=f.exports.sbrk,T=x+3&-4,S=L(T*v),k=L(E.length),D=new Uint8Array(f.exports.memory.buffer);D.set(E,k);var z=M(S,x,v,k,E.length);if(z==0&&R&&R(S,T,v),w.set(D.subarray(S,S+x*v)),L(S-L(0)),z!=0)throw new Error("Malformed buffer data: "+z)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function p(f){var M={object:new Worker(f),pending:0,requests:{}};return M.object.onmessage=function(w){var x=w.data;M.pending-=x.count,M.requests[x.id][x.action](x.value),delete M.requests[x.id]},M}function g(f){for(var M="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),w=new Blob([M],{type:"text/javascript"}),x=URL.createObjectURL(w),v=h.length;v<f;++v)h[v]=p(x);for(var v=f;v<h.length;++v)h[v].object.postMessage({});h.length=f,URL.revokeObjectURL(x)}function b(f,M,w,x,v){for(var E=h[0],R=1;R<h.length;++R)h[R].pending<E.pending&&(E=h[R]);return new Promise(function(L,T){var S=new Uint8Array(w),k=++d;E.pending+=f,E.requests[k]={resolve:L,reject:T},E.object.postMessage({id:k,count:f,size:M,source:S,mode:x,filter:v},[S.buffer])})}function m(f){var M=f.data;if(!M.id)return self.close();self.ready.then(function(w){try{var x=new Uint8Array(M.count*M.size);c(w,w.exports[M.mode],x,M.count,M.size,M.source,w.exports[M.filter]),self.postMessage({id:M.id,count:M.count,action:"resolve",value:x},[x.buffer])}catch(v){self.postMessage({id:M.id,count:M.count,action:"reject",value:v})}})}return{ready:a,supported:!0,useWorkers:function(f){g(f)},decodeVertexBuffer:function(f,M,w,x,v){c(r,r.exports.meshopt_decodeVertexBuffer,f,M,w,x,r.exports[l[v]])},decodeIndexBuffer:function(f,M,w,x){c(r,r.exports.meshopt_decodeIndexBuffer,f,M,w,x)},decodeIndexSequence:function(f,M,w,x){c(r,r.exports.meshopt_decodeIndexSequence,f,M,w,x)},decodeGltfBuffer:function(f,M,w,x,v,E){c(r,r.exports[u[v]],f,M,w,x,r.exports[l[E]])},decodeGltfBufferAsync:function(f,M,w,x,v){return h.length>0?b(f,M,w,u[x],l[v]):a.then(function(){var E=new Uint8Array(f*M);return c(r,r.exports[u[x]],E,f,M,w,r.exports[l[v]]),E})}}})();var ha={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var On=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ny=new ri(-1,1,1,-1,0,1),ad=class extends Ot{constructor(){super(),this.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new bt([0,2,0,0,2,0],2))}},iy=new ad,vs=class{constructor(e){this._mesh=new at(iy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ny)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Il=class extends On{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Tt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=$i.clone(e.uniforms),this.material=new Tt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new vs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var po=class extends On{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},kl=class extends On{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Pl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new xe);this._width=n.width,this._height=n.height,t=new qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Il(ha),this.copyPass.material.blending=ai,this.clock=new no}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}po!==void 0&&(a instanceof po?n=!0:a instanceof kl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Dl=class extends On{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new oe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var qp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new oe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ua=class i extends On{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new xe(e.x,e.y):new xe(256,256),this.clearColor=new oe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new qt(r,a,{type:yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new qt(r,a,{type:yn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new qt(r,a,{type:yn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=qp;this.highPassUniforms=$i.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Tt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new xe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$i.clone(ha.uniforms),this.blendMaterial=new Tt({uniforms:this.copyUniforms,vertexShader:ha.vertexShader,fragmentShader:ha.fragmentShader,blending:Zi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new oe,this._oldClearAlpha=1,this._basic=new Pt,this._fsQuad=new vs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new xe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Tt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new xe(.5,.5)},direction:{value:new xe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new Tt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};ua.BlurDirectionX=new xe(1,0);ua.BlurDirectionY=new xe(0,1);var mo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ll=class extends On{constructor(){super(),this.uniforms=$i.clone(mo.uniforms),this.material=new Ya({name:mo.name,uniforms:this.uniforms,vertexShader:mo.vertexShader,fragmentShader:mo.fragmentShader}),this._fsQuad=new vs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},qe.getTransfer(this._outputColorSpace)===ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Pc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Dc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Lc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Uc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Fc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fl={T:"Tilda",K:"Zollkrebs Knips",D:"Fräulein Tusche",F:"Frau Falter",M:"Der Mond",X:"Ein Paket",Y:"Stimme hinter der Tür"},li={bucket:{n:"Eimer",l:["T","Ein Eimer ohne Loch. In dieser Stadt gilt das als Luxusgut."]},bucketfull:{n:"Voller Eimer",l:["T","Zehn Liter Wasser. Der größte See im Umkreis von drei Tagesreisen."]},crank:{n:"Pumpenkurbel",l:["T","Eine Kurbel. Sie passt vermutlich überall, wo sie nicht hingehört."]},sail:{n:"Löchriges Segel",l:["T","Groß genug für einen Himmelskörper. Leider mit Lüftung."]},sock:{n:"Wollsocke",l:["T","Reine Schurwolle. Drei Jahre gereift. Sie steht von allein.","shock"]},needle:{n:"Nadel mit Geduldsfaden",l:["T","Ein echter Geduldsfaden. Bloß nicht dran ziehen."]},blanket:{n:"Monddecke",l:["T","Geflickt, gefüttert und nur ganz leicht nach Fisch riechend."]},ink:{n:"Muschel voll Tinte",l:["T","Feinste Diven-Tinte. Mit einem Hauch Drama.","smug"]},form:{n:"Urlaubsschein 27 b",l:["T","Formular 27 b, Urlaub für Himmelskörper. Ohne Stempel ist das nur ein trauriges Blatt Papier."]},stamped:{n:"Gestempelter Urlaubsschein",l:["T","Genehmigt, gestempelt, geknickt. Amtlicher wird es nicht."]},box:{n:"Spieluhr ohne Kurbel",l:["T","Eine Spieluhr. Wo die Kurbel sein sollte, ist ein Loch und ein bisschen Enttäuschung."]},boxok:{n:"Spieluhr",l:["T","Mit Pumpenkurbel. Klingt wie ein Schlaflied, das kurz im Maschinenraum war."]}};function jp(i){let{F:e,say:t,has:n,give:s,take:r,ask:a,sfx:o,go:c,show:l,save:u}=i,h=[["T","Das hilft keinem von uns."],["T","Nein. Und ich glaube, das wusstest du."],["T","Interessante Idee. Schlechte, aber interessante."],["T","Wenn ich das tue, muss ich danach umziehen."],["T","Großartig. Und als Nächstes lecke ich an der Pumpe.","roll"],["T","Ich mache das nicht. Nicht aus Vernunft. Aus Stil.","smug"],["T","Habe ich mal probiert. Daher die Narbe.","sad"],["T","Wer hat dich eigentlich ans Steuer gelassen?","cam"]],d=0;i.nope=()=>t(h[d++%h.length]),i.combine=async(v,E)=>{let R=(L,T)=>v==L&&E==T||v==T&&E==L;if(R("sail","needle")){r("sail"),r("needle"),o("sew"),s("blanket"),await t(["T","Rein, raus, rein, raus. Fertig. Eine Decke für jemanden mit dreitausend Kilometern Durchmesser.","smug"]);return}if(R("box","crank")){r("box"),r("crank"),o("crank"),s("boxok"),await t(["T","Passt! Sie spielt wieder. Etwas rostig, aber das bin ich um diese Uhrzeit auch.","happy"]);return}await i.nope()},i.tasks=()=>{let v=[];return e.moon?(v.push([1,"Den Mond finden. (Er sitzt auf dem Leuchtturm und schmollt.)"]),v.push([!!e.gForm,"Einen gestempelten Urlaubsschein besorgen"]),v.push([!!e.gBlanket,"Etwas Warmes für seinen kalten Rücken"]),v.push([!!e.gBox,"Ein Schlaflied. Er bekommt nie eins."])):v.push([0,"Herausfinden, warum der Mond nicht aufgeht. Vom Leuchtturm aus sieht man am meisten."]),v},i.hint=()=>e.moon?!e.gBlanket&&!n("blanket")?!n("sock")&&!e.traded?"An der gestrandeten Grätje hängt eine Wollsocke. Irgendwer in der Stadt hat bestimmt Appetit auf Wolle.":e.traded?n("sail")?"Nimm die Nadel mit dem Geduldsfaden und benutze sie mit dem löchrigen Segel.":"Das Segel der Grätje wäre groß genug für einen Mond.":"Motten lieben Wolle. Gib die Socke Frau Falter im Fundbüro.":!e.gForm&&!n("stamped")?n("form")?!n("ink")&&!e.ink?e.watered?"Fräulein Tusche schuldet dir einen Gefallen. Rede noch einmal mit ihr.":!n("bucket")&&!n("bucketfull")?"Das Stempelkissen ist trocken. Fräulein Tusche in der Pfütze hat Tinte, aber zu wenig Wasser. Am Kai steht ein Eimer.":n("bucketfull")?"Gieß das Wasser in die Pfütze von Fräulein Tusche.":"Füll den Eimer an der Pumpe.":e.ink?"Lass Knips das Formular ausfüllen. Der Mond hat dir gesagt, was ihm fehlt: Sein Rücken ist kalt.":"Gib die Tinte dem Zollkrebs für sein Stempelkissen.":"Zollkrebs Knips verwaltet jedes Formular der Stadt. Frag ihn nach dem Urlaubsschein.":!e.gBox&&!n("boxok")?n("box")?n("crank")?"Benutze die Pumpenkurbel mit der Spieluhr.":e.pumped?"Der Spieluhr fehlt eine Kurbel. Die Pumpe am Hafen hat eine und braucht sie gerade nicht.":"Füll erst den Eimer an der Pumpe. Danach ist ihre Kurbel übrig.":e.traded?"Frag Frau Falter nach der Spieluhr im Regal.":"Im Fundbüro steht eine Spieluhr. Frau Falter tauscht gern gegen etwas Wolliges.":"Bring dem Mond auf dem Leuchtturm alles, was du für ihn hast.":"Geh am Wegweiser links hinten zum Leuchtturm und rede mit dem Mond.";let p=async v=>{e.gull&&!e["gull"+v]&&(e["gull"+v]=1,await t(...{K:[["K","Eine Möwe! Auf dem Kopf! Haben Sie die angemeldet?","shock"],["T","Die trage ich nur."],["K","Dann ist das Einfuhr als Kopfbedeckung. Formular dreizehn. Und sie schuldet mir noch zwei Mark.","smug"]],F:[["F","Tiere nehmen wir nicht an. Hüte schon. Ist das ein Hut?"],["T","Kommt drauf an, was Sie zahlen.","smug"]],M:[["M","Sie haben da eine Möwe."],["T","Ich weiß."],["M","Auf dem Kopf."],["T","Ich weiß!","angry"]],D:[["D","Wer ist denn der Vogel da oben? Doch nicht etwa meine Zweitbesetzung?","shock"]]}[v])),v=="M"&&e.eye&&!e.eyeM&&(e.eyeM=1,await t(["M","Sie haben da was."],["T","Wo?"],["M","Im Gesicht. Überall.","smug"],["T","Das ist Absicht. Das ist Mode.","roll"])),v!="K"&&e.stampface&&!e["st"+v]&&(e["st"+v]=1,await t(...{M:[["M","Auf Ihrer Wange steht »JA!«."],["T","Ich bin jetzt ein Dokument. Reden wir nicht darüber.","roll"]],D:[["D","Ein Autogramm! Auf der Wange! Von wem?","happy"],["T","Vom Zoll."],["D","Kenne ich nicht. Spielt der Oboe?"]],F:[["F","Sie tragen einen Stempel. Wurden Sie abgegeben?"],["T","Fühlt sich so an.","sad"]]}[v]))},g=async()=>{if(!e.moon){await t(["T","Entschuldigung? Sind Sie … der Mond?"],["M","Kommt drauf an. Sind Sie von der Gewerkschaft?","smug"],["T","Ich bin von den Laternen. Ich mache seit drei Wochen Ihre Schicht."],["M","Dann wissen Sie ja, wie das ist. Jede Nacht raus. Bei jedem Wetter. Seit vier Milliarden Jahren. Ohne einen einzigen Urlaubstag!","angry"],["T","Und deshalb liegen Sie auf unserem Leuchtturm.","roll"],["M","Ich streike. Mit Schild. Es ist ein sehr gutes Schild.","smug"]),e.moon=1,u(),await t(["M","Meine Forderungen! Erstens: ein Urlaubsschein. Gestempelt! Zweitens: etwas Warmes für den Rücken. Meine Rückseite liegt immer im Dunkeln, wissen Sie, wie kalt das ist?","angry"],["M","Und drittens …"],["T","Drittens?"],["M","Alle bekommen ein Schlaflied, wenn ich aufgehe. Nur mir hat noch nie jemand eins vorgespielt.","sad"],["T","Ach, Mensch. Mond. Na gut. Ich kümmere mich.","sad"]);return}await p("M"),await a([{t:"[Einfühlsam auf ihn eingehen]",w:()=>!e.rude,f:async()=>{e.rude=1,await t(["T","Du bist ein Stein, der im Kreis fliegt! Reiß dich zusammen, verdammt noch mal!","angry"]),i.moonTurn(1),await t(["M","Ich rede nicht mehr mit Ihnen.","sad"],["T","»Einfühlsam« stand da. Ich habe mein Bestes gegeben.","cam"],["T","Herr Mond? Von hinten sehen Sie sehr … rund aus.","smug"]),i.moonTurn(0),await t(["M","Finden Sie wirklich?","happy"])}},{t:"Was genau wollen Sie noch mal?",f:async()=>{let v=[];e.gForm||v.push(["M","Den Urlaubsschein. Mit Stempel. Ich kenne meine Rechte, ich habe sie von oben gelesen.","angry"]),e.gBlanket||v.push(["M","Etwas Warmes für hinten. Mein Rücken ist kalt. Schreiben Sie das ruhig auf, das ist der Grund für alles."]),e.gBox||v.push(["M","Und das Schlaflied. Aber sagen Sie niemandem, dass ich gefragt habe.","sad"]),await t(...v)}},{t:"Fehlt Ihnen die Arbeit nicht?",f:()=>t(["M","Die Eulen fehlen mir. Und die Leute, die nachts am Fenster stehen und glauben, sie wären allein.","sad"],["T","Das ist jetzt unfair rührend.","cam"],["M","Ich bin der Mond. Das ist mein Beruf.","smug"])},{t:"Woher haben Sie das Schild?",f:()=>t(["M","Selbst gemalt. Ohne Hände. Fragen Sie nicht.","smug"])},{t:"Ich muss weiter.",end:1,f:()=>t(["M","Ich bin hier. Genau das ist ja der Punkt."])}])},b=async()=>{e.gForm&&e.gBlanket&&e.gBox&&(await t(["M","Ein Schein. Eine Decke. Ein Lied. Ich … habe Staub im Krater.","sad"],["T","Also? Gehen Sie wieder auf?"],["M","Tilda Zunder, treten Sie einen Schritt zurück. Das hier wird groß.","happy"]),await i.finale())},m={stamped:async()=>{r("stamped"),e.gForm=1,o("good"),u(),await t(["M","Ein Stempel! Ein echter! Vierzehn Tage Urlaub, ab nächstem Neumond. Da falle ich gar nicht auf.","shock"],["T","Das ist das Klügste, was heute jemand gesagt hat.","roll"]),await b()},blanket:async()=>{r("blanket"),e.gBlanket=1,o("good"),l("moonblanket",1),u(),await t(["M","Oh. Oh, ist das warm. Riecht das nach Kabeljau?","happy"],["T","Das ist Seeluft. Im weitesten Sinne.","smug"],["M","Vier Milliarden Jahre Rückenschmerzen. Weg. Einfach weg.","happy"]),await b()},boxok:async()=>{r("boxok"),e.gBox=1,u(),await i.lullaby(),await t(["M","Das war … für mich?","sad"],["T","Nur für dich. Die Pumpe vermisst übrigens ihre Kurbel, also genieß es."]),await b()},form:()=>t(["M","Kein Stempel. Ich mag aus Gestein sein, aber ich bin nicht blöd.","angry"]),sail:()=>t(["M","Da sind Löcher drin. Löcher habe ich selbst genug.","roll"]),box:()=>t(["M","Sie macht kein Geräusch. Das kann ich auch."]),sock:()=>t(["M","Eine Socke. Ich habe keine Füße. Wollen Sie mich verletzen?","shock"])},f=async()=>{e.knips||(e.knips=1,await t(["K","Halt! Haben Sie Waren anzumelden? Obst? Schmuggelgut? Gefühle?","angry"],["T","Knips, du kennst mich. Ich zünde seit zehn Jahren deine Laterne an.","roll"],["K","Das kann jede behaupten. Der Hafen ist geschlossen, bis wieder Hafen da ist.","smug"])),await p("K"),await a([{t:"Ich brauche einen Urlaubsschein. Für den Mond.",w:()=>e.moon&&!n("form")&&!n("stamped")&&!e.gForm,f:async()=>{await t(["K","Himmelskörper, Himmelskörper … Formular siebenundzwanzig b! Dass ich das noch erleben darf!","happy"]),s("form"),await t(["K","Aber der Stempel, der Stempel ist trocken wie der Hafen. Ohne Tinte bin ich nur eine Krabbe mit Mütze.","sad"],["T","Du bist auch mit Tinte eine Krabbe mit Mütze.","smug"],["K","Das war unnötig.","sad"])}},{t:"Kannst du das Formular jetzt ausfüllen?",w:()=>n("form")&&e.ink,f:M},{t:"Wo bekomme ich Tinte her?",w:()=>n("form")&&!e.ink&&!n("ink"),f:()=>t(["K","Früher hatten wir eine Lieferantin. Sehr begabt, sehr laut. Sie wohnt jetzt in der Pfütze vor dem Kai."])},{t:"[Höflich nachfragen]",w:()=>!e.rudeK,f:async()=>{e.rudeK=1,await t(["T","Sag mal, Knips, bist du so geschlüpft, oder gab es dafür eine Ausbildung?","smug"],["K","Sechs Jahre Fachhochschule für Verweigerung! Mit Auszeichnung! Die Auszeichnung hat man mir verweigert.","happy"],["T","Ich spüre, wie ich älter werde.","roll"])}},{t:"Was machst du ohne Schiffe eigentlich den ganzen Tag?",f:()=>t(["K","Gestern habe ich eine Möwe verzollt. Zweimal. Sie kam zurück.","angry"],["T","Und was kostet eine Möwe?"],["K","Nerven."])},{t:"Warum hängt da »Heute geschlossen«?",f:()=>t(["K","Damit die Leute wissen, woran sie sind. Service, Fräulein Zunder!","smug"])},{t:"Weitermachen, Knips.",end:1,f:()=>t(["K","Ich mache immer weiter. Seitwärts, aber weiter."])}])};async function M(){await t(["K","Dann wollen wir mal. Feld eins: Name des Antragstellers."]),await i.quiz([{t:"Mond",ok:1},{t:"Großer Käse",l:["K","Käse ist Formular neunzehn. Noch mal.","angry"]},{t:"Tilda Zunder",l:["K","Sie sind kein Himmelskörper. Bei allem Respekt.","roll"]}]),await t(["K","Feld zwei: Beschäftigt seit?"]),await i.quiz([{t:"Vier Milliarden Jahren",ok:1},{t:"Letztem Dienstag",l:["K","Dann wäre er noch in der Probezeit."]},{t:"Dem Mittelalter",l:["K","Da war er schon Abteilungsleiter. Bitte ernsthaft."]}]),await t(["K","Feld drei, das wichtigste: Grund des Antrags. In drei Worten!"]),await i.quiz([{t:"Keine Lust mehr",l:["K","Das schreiben alle. Abgelehnt. Nächster Versuch."]},{t:"Sein Rücken friert",ok:1},{t:"Hat mich angelächelt",l:["K","Rührend. Aber kein Feld dafür."]}]),await t(["K","Rückseite, dauerhaft unbeheizt. Das ist ja ein Arbeitsschutzfall! Achtung, Ohren zu!","shock"]),r("form"),i.stamp(0),await i.wait(1.1),s("stamped"),await t(["K","Ah. Dieses Geräusch. Dafür bin ich geschlüpft.","happy"],["K","Und noch einmal, der Form halber!","smug"]),e.stampface=1,i.stamp(1),await i.wait(.9),await t(["T","Du hast mir ins Gesicht gestempelt!","shock"],["K","Damit sind Sie amtlich. Gültig bis auf Widerruf oder Seife."],["T","Drei Wochen Nachtschicht. Und jetzt bin ich ein Dokument.","cam"])}return{start:"harbor",scenes:{harbor:{title:"Hafen von Quallenau",file:"harbor",music:"harbor",spawn:[0,1.2],from:{office:[7.4,.4],tower:[-1.2,-3.6]},cam:{p:[1.6,4.5,12.2],t:[1.6,1.35,-2.2],fov:37,track:[-2.6,3.4]},walk:[-2.15,10.2,-4.1,4.2],blocks:[[2,-2.8,1.15],[3.2,-2.9,1.15],[6.1,-.75,.95],[4.85,-3.5,.75],[.6,-3.35,.8],[10.2,-2.8,2.5],[9.2,2.1,.75],[-1,2.1,.33,()=>!e.gotBucket],[-1.2,3.4,.45],[7.6,1.2,.25],[-1.75,-4.7,.3],[4.9,-3.3,.3]],actors:[["knips",[2.75,.62,-3.15],8,.95],["tusche",[-4.6,-1.38,1.5],62,1]],spots:[{id:"knips",n:"Zollkrebs Knips",p:[2.7,1.5,-3],r:.85,w:[2.5,-1.35],v:"Reden",look:()=>t(["T","Knips. Beamter mit Leib und Panzer."]),use:f,items:{ink:async()=>{if(!n("form"))return t(["K","Tinte? Wofür? Hier liegt kein Antrag vor!","angry"]);r("ink"),e.ink=1,o("squirt"),u(),await t(["K","Mitternachtsblau! Das Kissen trinkt! Es lebt!","shock"],["T","Dann bitte einmal Formular siebenundzwanzig b."]),await M()},form:async()=>e.ink?M():t(["K","Kein Stempel ohne Tinte. Keine Tinte ohne … nun, ich habe keine Tinte."]),bucketfull:()=>t(["K","Flüssigkeiten über einem Liter sind anzumelden!","angry"]),sock:()=>t(["K","Das ist kein Schmuggelgut. Das ist ein Hilferuf.","shock"])}},{id:"tusche",n:"Fräulein Tusche",p:[-4.6,-.7,1.5],r:.85,w:[-2.1,1.7],v:"Reden",look:()=>t(["T","Acht Arme, eine Perlenkette und mehr Bühnenpräsenz als der ganze Stadtrat."]),use:async()=>{e.tusche||(e.tusche=1,await t(["D","Publikum! Endlich! Setz dich, Schätzchen, die Vorstellung läuft seit drei Wochen.","happy"],["T","Fräulein Tusche? Die Fräulein Tusche? Aus der Hafenoper?"],["D","Die einzige. Ich sang vor vollem Haus. Nun singe ich vor einer halben Pfütze.","sad"])),await p("D"),await a([{t:"Ich bräuchte etwas Tinte.",w:()=>(n("form")||e.watered)&&!n("ink")&&!e.ink,f:async()=>{if(!e.watered)return t(["D","Tinte? In diesem Zustand? Ich sitze auf dem Trockenen! Eine Künstlerin braucht Wasser bis zum Dekolleté!","angry"]);o("squirt"),await i.wait(.5),s("ink"),await t(["D","Für dich, mein Engel, einmal Mitternachtsblau. Mit Autogramm."],["T","Das ist Tinte. Das Autogramm ist überall.","roll"])}},{t:"[Ehrliches Kompliment machen]",w:()=>!e.rudeD,f:async()=>{e.rudeD=1,await t(["T","Für jemanden, der in einer Pfütze wohnt, sind Sie erstaunlich eingebildet.","smug"],["D","Schätzchen, ich habe drei Herzen, und du hast gerade in keinem davon Platz.","angry"],["T","Drei Herzen, acht Arme, null Selbstzweifel. Beneidenswert."])}},{t:"Sing doch mal etwas!",f:async()=>{o("aria"),await i.wait(3.4),await t(["T","Das war … sehr nass.","cam"],["D","Danke. Das hat die Presse auch geschrieben.","smug"])}},{t:"Was fehlt dir am meisten?",f:()=>t(["D","Die Flut, natürlich. Sie kam jeden Abend zweimal und ist nie vor der Pause gegangen."])},{t:"Bravo. Ich muss los.",end:1,f:()=>t(["D","Geh nur! Alle gehen. Außer mir. Ich klebe fest.","sad"])}])},items:{bucketfull:async()=>{r("bucketfull"),s("bucket"),e.watered=1,o("splash"),i.puddle(),u(),await t(["D","Ah! Wasser! Kalt! Herrlich! Zugabe!","shock"],["T","Mehr gibt die Pumpe nicht her."],["D","Du hast eine Karriere gerettet, Schätzchen. Was immer du brauchst, frag mich."])},bucket:()=>t(["D","Ein leerer Eimer. Wie mein Terminkalender.","sad"]),sock:()=>t(["D","Ich habe acht Füße und keiner davon ist so verzweifelt."])}},{id:"boat",n:"Die gestrandete Grätje",p:[-5.6,-.7,-1.6],r:.8,w:[-2.1,-.9],v:"Klopfen",look:()=>t(["T","Die Grätje. Vor drei Wochen ein Schiff, jetzt ein sehr schiefes Haus.","roll"]),use:()=>t(["T","Niemand zu Hause. Der Kapitän sucht vermutlich das Meer."]),items:{bucketfull:()=>t(["T","Ein Eimer reicht nicht ganz. Ich habe nachgerechnet."])}},{id:"sail",n:"Segel",p:[-5.6,1.35,-1.9],r:.85,w:[-2.1,-.6],v:"Nehmen",when:()=>!e.gotSail,look:()=>t(["T","Ein Segel mit mehr Loch als Tuch. Aber es ist groß. Sehr groß."]),use:async()=>{if(!e.moon)return t(["T","Was soll ich mit einem kaputten Segel? Ich habe schon eine kaputte Regenjacke."]);e.gotSail=1,l("sail",0),o("cloth"),s("sail"),await t(["T","Ich leihe es mir aus. Der Wind braucht es gerade nicht."],["T","Zwölf Quadratmeter Segel. In die Hosentasche. Frag nicht, wie. Ich habe auch Fragen.","cam"])}},{id:"sock",n:"Socke an der Leine",p:[-6.75,.15,-1],r:.5,w:[-2.1,-.1],v:"Nehmen",when:()=>!e.gotSock,look:()=>t(["T","Eine einsame Socke auf der Wäscheleine. Echte Wolle. Echter Geruch."]),use:async()=>{e.gotSock=1,l("sock",0),o("take"),s("sock"),await t(["T","Mit dem Laternenstab kriege ich sie. Zum Glück ist der lang. Sehr lang.","smug"])}},{id:"bucket",n:"Eimer",p:[-1,.25,2.1],r:.5,w:[-.5,1.6],v:"Nehmen",when:()=>!e.gotBucket,look:()=>t(["T","Ein Eimer. Er sieht aus, als hätte er noch Träume."]),use:async()=>{e.gotBucket=1,l("bucket",0),o("take"),s("bucket"),await t(["T","Komm mit, Eimer. Wir zwei machen heute was mit Wasser."]),await i.bucketHead(1),await t(["T","Ich wollte nur nachsehen, ob er dicht ist. Er ist dicht. Und jetzt ist es dunkel."]),await i.bucketHead(0),await t(["T","Das hat niemand gesehen. Niemand!","cam"])}},{id:"pump",n:"Pumpe",p:[6.1,.95,-.6],r:.75,w:[5.4,.45],v:"Pumpen",look:()=>(e.pl=!e.pl,e.pl?t(["T","Die Stadtpumpe. Sie quietscht in e-Moll."]):t(["T","Früher war das ein Wunschbrunnen. Bis sich jemand eine Pumpe gewünscht hat.","smug"])),use:async()=>{if(e.gotCrank)return t(["T","Ohne Kurbel ist das eine Skulptur.","roll"]);if(!e.pumped)return t(["T","Ich brauche etwas, wo das Wasser hinein kann. Meine Stiefel sind schon voll."]);e.gotCrank=1,l("crank",0),o("crank"),s("crank"),await t(["T","Ich schraube die Kurbel ab. Nur geliehen. So wie alles heute."])},items:{bucket:async()=>{if(e.gotCrank)return t(["T","Ohne Kurbel ist das eine Skulptur.","roll"]);if(e.watered)return t(["T","Fräulein Tusche ist versorgt. Mehr gibt die Pumpe heute nicht her."]);o("pump"),i.spin("crank"),await i.wait(2.2),await i.splashFace(),r("bucket"),s("bucketfull"),e.pumped=1,u(),await t(["T","Pfft! Das war im Mund! Das war alles im Mund!","shock"],["T","Der letzte Rest Wasser der Stadt. Und die Kurbel wackelt. Gut zu wissen."])},box:()=>t(["T","Andersherum. Die Kurbel muss zur Uhr, nicht die Uhr zur Pumpe."])}},{id:"crates",n:"Kisten",p:[.6,.6,-3.3],r:.6,w:[.7,-2.2],v:"Öffnen",look:()=>t(["T","Beschriftung: »Oben«. Der Pfeil zeigt nach unten."]),use:async()=>{let v=e.crate=(e.crate||0)+1;return o("step0"),await i.wait(.25),o("step0"),v==1?t(["T","Vernagelt. Es klopft von innen. Ich klopfe höflich zurück und gehe.","shock"]):v==2?t(["X","Hallo? Sind wir schon auf Mallorca?"],["T","Äh. Nein. Quallenau.","shock"],["X","Dann bitte wieder zumachen."]):v==3?t(["X","Gibt es hier wenigstens ein Buffet?"],["T","Es gibt Schlamm."],["X","Warm oder kalt?"],["T","Wer verschickt sich denn selbst als Paket?","cam"]):v==4?t(["X","Ich habe Vollpension bezahlt! Ich will den Geschäftsführer sprechen!"],["T","Der liegt auf dem Leuchtturm und streikt.","roll"],["X","Also genau wie bei der letzten Reise."]):t(["X","Zimmerservice bitte erst ab zehn."])}},{id:"houses",n:"Schiefe Häuser",p:[3.2,3.4,-5],r:.9,w:[4.1,-2.2],v:"Klingeln",look:()=>(e.hl=!e.hl,e.hl?t(["T","In Quallenau baut man nach Augenmaß. Und der Architekt schielte."]):t(["T","Ich war mal hinter den Häusern. Da ist nichts. Kein Garten, kein Zaun. Da hat jemand einfach aufgehört zu bauen.","cam"])),use:async()=>{let v=e.ring=(e.ring||0)+1;return o("take"),await i.wait(.4),v%4==1?t(["T","Alle schlafen nicht. Sie tun nur so. Seit drei Wochen.","roll"]):v%4==2?t(["Y","Wir kaufen keine Äpfel!"],["T","Ich verkaufe gar keine."],["Y","Das sagen sie alle, und dann liegt wieder jemand im Glassarg!"],["T","Nette Nachbarschaft.","cam"]):v%4==3?t(["Y","Großmutter ist nicht da! Und wenn doch, dann hat sie sehr große Zähne!"],["T","Da wohnt ein Wolf. Eindeutig. Aber das ist nicht meine Abteilung.","shock"]):t(["Y","Heute wird kein Haar heruntergelassen! Waschtag!"],["T","Das Haus hat nur einen Stock.","roll"],["Y","Man kann ja wohl noch träumen!"])}},{id:"gull",n:"Möwe",p:[-2.3,.85,1],r:.42,w:[-1.65,.75],v:"Reden",when:()=>!e.gull,look:()=>t(["T","Eine Möwe. Sie schaut, als hätte sie meine Steuererklärung gelesen."]),use:async()=>{let v=e.gn=(e.gn||0)+1;if(v==1)return await t(["T","Na, du?"]),i.gull("say"),await i.wait(1.3),t(["T","Das war jetzt sehr persönlich.","shock"]);if(v==2)return await t(["T","Hör mal, das mit dem Zoll tut mir leid."]),i.gull("say"),await i.wait(1.3),t(["T","Und wer soll das bezahlen? Ich? Ich werde in Kerzenstummeln entlohnt!","angry"]);await t(["T","Pass auf, wir vergessen das Ganze, und jede geht ihrer Wege."]),await i.gull("fly"),e.gull=1,u(),await t(["T","Sie sitzt auf meinem Kopf, oder?","cam"],["T","Nicht antworten.","roll"])},items:{sock:()=>t(["T","Nein. Selbst sie hat Standards."]),form:()=>t(["T","Sie hat schon genug Papierkram."])}},{id:"toOffice",n:"Zum Fundbüro",p:[8.7,1.2,-1.5],r:.95,w:[8,0],exit:"office"},{id:"toTower",n:"Zum Leuchtturm",p:[-2.2,1.5,-4.9],r:1,w:[-1.4,-3.9],exit:"tower"}]},office:{title:"Fundbüro",file:"office",music:"office",indoor:1,spawn:[-3,.8],from:{harbor:[-3.2,.7]},cam:{p:[.1,2.7,6.6],t:[.1,1.55,-2],fov:41,track:[-.7,.7]},walk:[-3.8,3.7,-.05,2.2],blocks:[[3.35,-.6,.6]],actors:[["falter",[.35,.12,-1.75],0,1]],spots:[{id:"falter",n:"Frau Falter",p:[.35,1.6,-1.6],r:.6,w:[.2,.35],v:"Reden",look:()=>t(["T","Frau Falter. Leitet das Fundbüro, seit sie selbst dort abgegeben wurde."]),use:async()=>{e.falter||(e.falter=1,await t(["F","Willkommen im Fundbüro. Was haben Sie verloren? Schirm? Schlüssel? Den Glauben an die Menschheit? Regal vier.","smug"],["T","Eher den Mond.","roll"],["F","Oh, der war nie abgegeben. Das hätte ich gemerkt. Ich hätte ihn angestarrt. Stundenlang."])),await p("F"),await a([{t:"Haben Sie Nadel und Faden?",w:()=>!e.traded,f:()=>t(["F","Ich habe Hunger. Seit Wochen nur Baumwolle! Bringen Sie mir etwas aus echter Wolle, dann reden wir über Nadeln.","sad"])},{t:"Was ist mit der Spieluhr da im Regal?",w:()=>e.moon&&!n("box")&&!n("boxok")&&!e.gBox,f:async()=>{if(!e.traded)return t(["F","Fundstück Nummer acht. Gebe ich nur an Freunde des Hauses. Freunde des Hauses bringen Wolle mit."]);await t(["F","Hat nie jemand abgeholt. Nehmen Sie sie. Ein Lied, das niemand hört, ist auch ein verlorener Gegenstand."]),l("musicbox",0),e.boxTaken=1,s("box")}},{t:"[Ein ganz normales Gespräch führen]",w:()=>!e.rudeF,f:async()=>{e.rudeF=1,await t(["T","Mal ehrlich, wird man als Motte geboren, oder ist beim Schmetterling einfach das Geld ausgegangen?","smug"],["F","Ich war einmal eine Prinzessin! Dann hat mich jemand geküsst.","sad"],["T","Müsste das nicht andersherum laufen?"],["F","Das habe ich ihm auch gesagt!","angry"])}},{t:"Was ist in der Kiste »Verlorene Geduld«?",f:()=>t(["F","Geduldsfäden. Meist gerissen. Eltern, Lehrer, ein ganzer Gemeinderat."])},{t:"Sie schauen immer diese Lampe an.",f:()=>t(["F","Welche Lampe? Ich schaue keine … sie ist so schön rund.","shock"],["T","Frau Falter?","roll"],["F","Hm? Ach, Sie sind ja noch da."])},{t:"Ich lasse Sie zwei mal allein.",end:1,f:()=>t(["F","Diskret. Das schätze ich."])}])},items:{sock:async()=>{r("sock"),e.traded=1,o("munch"),await i.wait(1.5),await t(["F","Schurwolle! Jahrgang vor drei Jahren! Dieser Abgang!","happy"],["T","Sie haben gerade eine Socke gegessen.","shock"],["F","Und ich würde es wieder tun. Hier, meine beste Nadel. Mit echtem Geduldsfaden. Der reißt nie.","smug"]),s("needle"),u()},sail:()=>t(["F","Leinen. Igitt. Das ist ja quasi Salat.","shock"]),blanket:()=>t(["F","Nehmen Sie das weg, bevor ich hineinbeiße."]),form:()=>t(["F","Formulare bitte nebenan. Bei dem Herrn mit den Scheren."])}},{id:"musicbox",n:"Spieluhr",p:[-1.45,1.35,-2.8],r:.4,w:[-1.4,.2],v:"Nehmen",when:()=>!e.boxTaken,look:()=>t(["T","Eine kleine Spieluhr mit einem Mond obendrauf. Wenn das kein Zufall ist, ist es ein Rätsel."]),use:()=>t(["F","Finger weg! Erst fragen, dann finden.","angry"])},{id:"lamp",n:"Lampe",p:[1.95,1.65,-.8],r:.38,w:[1.8,.35],v:"Ausknipsen",look:()=>t(["T","Eine Schreibtischlampe. Die beiden sind offenbar ein Paar."]),use:async()=>{if(e.dark)return t(["F","Einmal war ein Versehen. Zweimal ist Krieg.","angry"]);e.dark=1,await t(["F","Wagen Sie es nicht!","shock"],["T","Klick.","smug"]),i.dark(1),o("click"),await i.wait(.6),await t(["F","Licht! Licht! Ich sehe meine eigenen Gefühle!","shock"]),o("crash"),await i.wait(1.2),await t(["T","Autsch. Das war mein Schienbein. Oder eine Vase. Oder beides."]),i.lampHug(),i.dark(0),o("click"),await i.wait(.5),await t(["F","Nie wieder. Nie. Wieder.","sad"],["T","Ich bin ein schlechter Mensch. Aber es war sehr befriedigend.","cam"])}},{id:"patience",n:"Kiste »Verlorene Geduld«",p:[-2.4,.45,-1.8],r:.5,w:[-2.2,.1],v:"Öffnen",look:()=>t(["T","Randvoll. War eine harte Woche für die Stadt."]),use:()=>t(["T","Ich warte lieber, bis sie von selbst … ach, vergiss es."])},{id:"globe",n:"Globus",p:[3.35,1.15,-.6],r:.5,w:[2.9,.6],v:"Drehen",look:()=>t(["T","Jemand hat die ganze Welt verloren. Und nie nachgefragt."]),use:async()=>{o("crank"),await t(["T","Quallenau ist nicht drauf. Nur ein Fleck. Vermutlich Marmelade."])}},{id:"shelf",n:"Regal",p:[.6,2.7,-2.9],r:.75,w:[.8,.2],v:"Stöbern",look:()=>t(["T","Hüte, Pokale, ein Glas mit der Aufschrift »Faden, roter«."]),use:async()=>{let v=e.shelf=(e.shelf||0)+1;return v%4==1?t(["T","Mein Regenschirm von neulich! Und der von davor. Ich sage lieber nichts.","shock"]):v%4==2?t(["T","Ein gläserner Schuh. Größe siebenundvierzig. Das erklärt, warum ihn niemand abholt.","smug"]):v%4==3?t(["T","Ein Frosch mit Krone. Er behauptet, er sei ein Prinz.","roll"],["T","Behaupten sie alle. Und nach drei Wochen sitzt man dann in einem Teich.","cam"]):t(["T","Sieben kleine Mützen. Acht Haken."],["T","Ich stelle dazu keine Fragen.","cam"])}},{id:"umbrella",n:"Schirmständer",p:[-3.4,.7,-1.9],r:.42,w:[-3.1,.1],v:"Nehmen",look:()=>t(["T","Sechs Schirme. In einer Stadt ohne Wasser. Das ist Optimismus."]),use:()=>t(["T","Ich nehme nur, was ich brauche. Und was nicht festgeschraubt ist."])},{id:"toHarbor",n:"Zum Hafen",p:[-3.95,1.1,.6],r:.75,w:[-3.4,.7],exit:"harbor"}]},tower:{title:"Auf dem Leuchtturm",file:"tower",music:"tower",spawn:[-.6,2.5],from:{harbor:[-.6,2.5]},cam:{p:[.3,3.3,10.6],t:[.3,1.75,-1.5],fov:39,track:[-.8,.8]},walk:[-3.6,3.4,-.2,2.8],blocks:[[2.3,-1,1.75],[-2,-1.6,1.45],[-3.3,1.3,.6],[3.95,1.75,.4]],actors:[["moon",[2.3,.28,-1.1],-14,1]],spots:[{id:"moon",n:"Der Mond",p:[2.3,1.9,-.9],r:1.6,w:[.7,1],v:"Reden",look:()=>t(["T","Von Nahem ist er kleiner. Und beleidigter."]),use:g,items:m},{id:"sign",n:"Streikschild",p:[3.95,1.9,1.75],r:.6,w:[3.2,2.3],v:"Wackeln",look:()=>t(["T","»Der Mond bleibt liegen.« Kurz, klar, orthografisch einwandfrei."]),use:()=>t(["M","Das ist ein Arbeitskampfmittel! Anfassen verboten!","angry"])},{id:"scope",n:"Fernrohr",p:[-3.3,1.3,1.3],r:.6,w:[-2.6,1.9],v:"Durchsehen",look:()=>t(["T","Ein Fernrohr. Damit sucht man normalerweise den Mond."]),use:()=>t(["T","Schlamm, Schlamm, Schiff, Schlamm. Oh, eine Möwe. Sie wirkt verzollt."]).then(async()=>{e.eye||(e.eye=1,i.marks(),await t(["T","Was guckst du so? Habe ich was im Gesicht?","cam"]))})},{id:"lens",n:"Leuchtfeuer",p:[-2,1.9,-1.6],r:1,w:[-1.2,.3],v:"Anzünden",look:()=>t(["T","Aus. Der Wärter meinte, ohne Meer brauche es auch keinen Leuchtturm. Logisch, aber deprimierend."]),use:()=>t(["T","Ich könnte. Aber es ist meine erste freie Laterne seit drei Wochen."])},{id:"tea",n:"Teekanne",p:[.1,.75,-2.2],r:.4,w:[.1,.3],v:"Trinken",look:()=>t(["T","Der Mond trinkt Kamillentee. Das erklärt einiges."]),use:()=>t(["M","Das ist meiner!","angry"],["T","Er ist kalt."],["M","Ich auch!","sad"])},{id:"down",n:"Treppe nach unten",p:[-.6,.3,3.6],r:.7,w:[-.6,2.6],exit:"harbor"}]}}}}var Yp=[["D","Die Flut! Sie ist wieder da! Und sie hat Publikum mitgebracht!","happy"],["K","Achtung, einlaufendes Meer! Bitte links anstellen!"],["F","Oh. Oh, ist der schön rund.","happy"],["X","Ist das das Meer? Na endlich! Kellner!"],["T","Der Stempel geht nicht ab. Natürlich geht der Stempel nicht ab.","cam"],["T","Gute Nacht, Mond."],["M","Gute Nacht, Tilda. Mach das Licht aus. Ich übernehme."]],Zp=[["T","Halb zehn abends. Oder morgens. Seit der Mond nicht mehr aufgeht, ist die Uhrzeit eher eine Meinung.","roll"],["T","Kein Mond, keine Gezeiten. Keine Gezeiten, kein Hafen. Nur sehr viel Schlamm mit Booten drin."],["T","Und ich zünde Laternen an. Seit drei Wochen. Ohne Pause. Ich habe mich beim Betriebsrat beschwert. Der Betriebsrat bin ich.","roll"],["T","Ja, du da, hinter der Scheibe. Du steuerst mich jetzt also. Na großartig. Dann bin ich wenigstens nicht mehr selbst schuld.","cam"]],Jp=[["T","Ich stehe hier nur so. Ist ja nicht so, dass der Himmel kaputt wäre.","cam"],["T","Holst du dir gerade was zu essen? Bring mir was mit.","cam"],["T","Soll ich was Interessantes machen? Ich kann mit den Ohren wackeln. Nein. Kann ich nicht.","cam"],["T","Nimm dir Zeit. Der Untergang der Küstenwirtschaft wartet gern.","roll"],["T","Im Notizbuch stehen Tipps. Ich sage das nur, weil du so ratlos guckst.","cam"]],Qp={talk:[["T","Hallo? Hm. Es antwortet nicht. Endlich mal jemand mit Manieren.","smug"],["T","Ich rede nicht mit Sachen. Nicht vor Publikum.","cam"]],take:[["T","Das ist angeschraubt, angeklebt oder lebendig.","roll"],["T","Meine Taschen sind tief. Aber nicht so tief.","shock"]],use:[["T","Wir kennen uns dafür nicht gut genug.","shock"],["T","Ich fasse das nicht an. Ich weiß, wo das war.","angry"]]};var Nl=[["moewe","Möwenfrisur","Eine Möwe dauerhaft auf dem Kopf getragen"],["amt","Amtlich","Im Gesicht gestempelt worden"],["mode","Das ist Mode","Durch ein sehr schmutziges Fernrohr geschaut"],["reise","Reiseleitung","Dem Paket im Hafen vier Mal zugehört"],["wald","Fünf Sterne, ruhige Lage","Dem Paket auch im Wald beigestanden"],["licht","Schlechter Mensch","Einer Motte das Licht ausgemacht"],["klingel","Klingelstreich","Die ganze Nachbarschaft durchgeklingelt"],["takt","Taktgefühl eines Ambosses","In Quallenau alle vier beleidigt"],["wild","Auch im Wald kein Benehmen","Wolf, Biber und Frosch beleidigt"],["kram","Stöbertante","Das ganze Regal durchwühlt"],["pilz","Champignon","Pilze mit Witzen zum Leuchten gebracht"],["unfug","Forschung und Unfug","Zehn sinnlose Kombinationen probiert"],["stups","Finger weg","Tilda fünf Mal angestupst"],["warten","Rumgestanden","Tilda so lange warten lassen, bis sie sich beschwert"],["duell","Dichter dran","Das Reklamationsduell ohne einen Patzer gewonnen"],["nuss","Harte Nuss","Mit dem Kopf eine Kokosnuss geerntet"],["bell","Bitte nur einmal drücken","Sechs Mal geklingelt"],["insel","Beleidigend erholt","Mond, Krake und Flamingo beleidigt"],["post","Dienstweg","Zehn Dinge durch die Rohrpost gejagt"],["ende3","Rückenwind","Kapitel 3 geschafft"],["ende1","Gute Nacht, Quallenau","Kapitel 1 geschafft"],["ende2","Alles Käse","Kapitel 2 geschafft"]],$p={moewe:(i,e)=>e==1&&i.gull,amt:(i,e)=>e==1&&i.stampface,mode:i=>i.eye,reise:i=>i.crate>=4,wald:i=>i.pk>=4,licht:(i,e)=>e==1&&i.dark,klingel:i=>i.ring>=4,takt:i=>i.rude&&i.rudeK&&i.rudeD&&i.rudeF,wild:i=>i.rudeW&&i.rudeB&&i.rudeQ,kram:i=>i.shelf>=4,pilz:i=>i.lit,unfug:(i,e,t)=>t.unfug>=10,stups:(i,e,t)=>t.stups>=5,warten:(i,e,t)=>t.warten>0,duell:i=>i.duelpur,nuss:i=>i.nuss,bell:i=>i.bell>=6,insel:i=>i.rudeM&&i.rudeO&&i.rudeG,post:(i,e,t)=>t.post>=10,ende3:(i,e,t)=>t.ende3,ende1:(i,e,t)=>t.ende1,ende2:(i,e,t)=>t.ende2},Dt=(i,e)=>[i,e].sort().join("+"),em={[Dt("sock","bucket")]:[["T","Einweichen. Seit drei Jahren überfällig. Der Eimer hat Nein gesagt.","shock"]],[Dt("sock","bucketfull")]:[["T","Wenn ich die Socke da reinlege, haben wir Suppe. Und danach keine Freunde mehr.","shock"]],[Dt("sock","form")]:[["T","Grund des Antrags: siehe Anlage. Anlage: Socke. Das würde sogar durchgehen.","smug"]],[Dt("sock","ink")]:[["T","Eine tintenblaue Socke. Dann erkennt man wenigstens die Füße im Dunkeln."]],[Dt("sock","needle")]:[["T","Ich stopfe keine fremden Socken. Ich habe Prinzipien. Zwei. Das ist die eine.","roll"]],[Dt("sock","box")]:[["T","Die Spieluhr dämpfen? Dann klingt das Schlaflied nach Fuß.","shock"]],[Dt("sock","sail")]:[["T","Eine Socke mit Segel. Das schnellste Boot im Schlamm.","happy"]],[Dt("crank","bucket")]:[["T","Ein Eimer zum Kurbeln. Ich habe gerade die Waschmaschine erfunden und verstehe sie nicht.","smug"]],[Dt("crank","form")]:[["T","Ein Formular mit Kurbel. Bitte sag das niemals Knips.","shock"]],[Dt("crank","sail")]:[["T","Segel plus Kurbel ist gleich Markise. Wir sind hier nicht am Zollhäuschen.","roll"]],[Dt("bucket","sail")]:[["T","Ein Eimer unter Segeln. In dieser Stadt wäre ich damit Admiral.","happy"]],[Dt("bucketfull","form")]:[["T","Ein aufgeweichter Antrag. Der erste, der hier flüssig bearbeitet wird.","smug"]],[Dt("ink","form")]:[["T","Ich könnte den Stempel selbst malen. Aber Urkundenfälschung ist wieder ein eigenes Formular.","cam"]],[Dt("ink","blanket")]:[["T","Die Decke färben? Der Mond will es warm, nicht modisch."]],[Dt("needle","form")]:[["T","Genähte Anträge halten länger. Sagt nur keiner.","smug"]],[Dt("blanket","box")]:[["T","Decke, Schlaflied. Wenn mir jetzt noch jemand Tee bringt, ist die Geschichte hier zu Ende.","sad"]],[Dt("nachtmuetze","kaeselaib")]:[["T","Käse mit Mütze. Er sieht aus wie mein Onkel.","shock"]],[Dt("nachtmuetze","leuchtpilz")]:[["T","Horst mit Mütze. Jetzt kichert er gedämpft."]],[Dt("nachtmuetze","garn")]:[["T","Nein. Am Ende habe ich eine Mütze mit Schal und muss einen Wolf adoptieren.","cam"]],[Dt("paste","leuchtpilz")]:[["T","Leuchtende Zahnpasta. Dann finde ich nachts endlich meinen Mund.","happy"]],[Dt("garn","leuchtpilz")]:[["T","Horst an der Leine. Er findet das lustig. Er findet alles lustig.","roll"]],[Dt("paste","garn")]:[["T","Zahnseide. Ich habe gerade Zahnseide gemacht. Sag dem Biber nichts.","shock"]],[Dt("paste","gluehkaese")]:[["T","Er ist schon strahlend. Mehr Strahlen wäre eitel.","smug"]]},go={tako:["rudeO",[["O","Arm sechs und Arm sieben haben sich ausgesprochen. Deinetwegen!","happy"],["T","Und? Geht es jetzt schneller?"],["O","Nein. Jetzt halten sie Händchen.","sad"]]],stelz:["rudeG",[["G","Ich habe nachgesehen. Es sind wirklich die Krabben.","sad"],["T","Ich sage es keinem."],["G","Sagen Sie es dem Zollkrebs nicht!","shock"]]],knips:["rudeK",[["K","Ach, Sie. Die mit der Ausbildungsfrage.","angry"],["T","Ich stehe dazu."],["K","Ich habe einen Vermerk gemacht. In Rot. Mit zwei Ausrufezeichen!","smug"]]],tusche:["rudeD",[["D","Da ist ja meine Kritikerin! Ich habe deinetwegen zwei Lieder umgeschrieben.","angry"],["T","Sind sie jetzt besser?"],["D","Lauter!","smug"]]],falter:["rudeF",[["F","Ich habe über das mit dem Geld nachgedacht. Nachts. Unter der Lampe.","sad"],["T","Jetzt tut es mir fast leid. Fast.","cam"]]],moon:["rude",[["M","Sie haben mich einen Stein genannt.","sad"],["T","Einen sehr schönen."],["M","Das steht jetzt in meinem Tagebuch. Ich nenne es Nachtbuch.","smug"]]],wolf:["rudeW",[["W","Großmutter lässt grüßen. Sie hat schon wieder beim Bingo gewonnen."],["T","Moment. Sie lebt?","shock"],["W","Ja! Das sage ich doch die ganze Zeit!","angry"]]],biber:["rudeB",[["B","Ich habe es versucht. Der Brief in der Nachbarstadt ist jetzt offen.","happy"],["T","Das war ein Witz!","shock"],["B","Es war eine Rechnung. Gern geschehen.","smug"]]],frosch:["rudeQ",[["Q","Huldige mir noch einmal! Das von vorhin war sehr gut!","happy"],["T","Oh großer Grüner."],["Q","Und weiter? Das war alles? Früher haben sich die Leute noch Mühe gegeben!","angry"]]]},od=[[["T","He. Das kitzelt.","shock"]],[["T","Fass die Kulisse an, nicht mich.","angry"]],[["T","Noch einmal, und ich gehe in ein anderes Spiel.","roll"]],[["T","Ich sage es der Möwe. Die kennt Leute.","smug"]],[["T","Fünf Mal. Du hast fünf Mal auf eine erschöpfte Frau gedrückt. Bist du jetzt stolz?","cam"]],[["T","Autsch! Das war mein Gewissen. Glaube ich.","shock"]]],cd=[[["K","Unterlassen Sie das! Ich bin im Dienst!","angry"]],[["K","Das war mein Panzer. Der ist Staatseigentum.","smug"]],[["K","Noch einmal, und ich stelle Ihnen eine Quittung aus.","angry"]],[["K","Nun gut. Einmal noch. Aber mittig.","cam"]]],tm={talk:[["K","Es verweigert die Aussage. Verdächtig.","angry"],["K","Ich verhöre keine Gegenstände mehr. Seit dem Vorfall mit der Laterne.","sad"]],take:[["K","Beschlagnahmen? Dafür fehlt mir ein Regal.","roll"],["K","Das ist zu schwer, zu nass oder zu rechtmäßig.","sad"]],use:[["K","Mit diesen Scheren? Hinterher sind es zwei.","smug"],["K","Ohne Dienstanweisung fasse ich nichts an.","angry"]]},nm=[["K","Ich warte. Das kann ich. Ich bin Beamter.","smug"],["K","Der Käse tropft. Ich zähle mit. Vierzehn.","roll"],["K","Falls Sie etwas zu verzollen haben: Ich hätte Zeit.","sad"],["K","Früher war hier Meer. Da hatte ich wenigstens Aussicht auf Beförderung.","cam"],["K","Im Notizbuch steht ein Tipp. Ich habe ihn abgestempelt.","smug"]];var im={W:"Herr Sanft",B:"Dr. Plombe",Q:"Prinz Quappe",P:"Die Pilze"},sm={paste:{n:"Zahnpasta »Blitz«",l:["T","Zahnpasta. Extra stark. Warnhinweis: »Nicht auf Zähne auftragen.«","shock"]},nachtmuetze:{n:"Schlafmütze",l:["T","Eine Schlafmütze mit eingesticktem Namen: »Großmutter, falls jemand fragt«.","smug"]},kaeselaib:{n:"Käselaib",l:["T","Rund, gelb, voller Löcher. Aus der Ferne ein Himmelskörper. Aus der Nähe ein Problem."]},leuchtpilz:{n:"Leuchtpilz",l:["T","Er kichert immer noch. Ich habe Angst, ihn zu essen, und er hat Angst, dass ich es tue.","shock"]},gluehkaese:{n:"Glühender Käse",l:["T","Käse, der leuchtet. In jeder anderen Küche wäre das ein Fall für die Behörde.","smug"]},garn:{n:"Wollknäuel",l:["T","Reißfeste Wolfswolle. Handgesponnen. Pfotengesponnen."]},kaesemond:{n:"Käsemond am Faden",l:["T","Ein Mond. Fast. Wenn man die Augen zukneift und die Nase zuhält.","happy"]}};function rm(i){let{F:e,say:t,has:n,give:s,take:r,ask:a,sfx:o,show:c,save:l}=i,u=[["T","Nein. Selbst für diesen Wald ist das zu dumm.","roll"],["T","Ich könnte. Aber dann stünde es morgen in einem Märchen.","cam"],["T","Das passt nicht zusammen. Wie die meisten Paare hier."],["T","Wer hat dich eigentlich ans Steuer gelassen?","cam"]],h=0;i.nope=()=>t(u[h++%u.length]),i.combine=async(x,v)=>{let E=(R,L)=>x==R&&v==L||x==L&&v==R;if(E("kaeselaib","leuchtpilz"))return r("kaeselaib"),r("leuchtpilz"),o("squirt"),s("gluehkaese"),t(["T","Einreiben. Überall. Auch in die Löcher. Ich hatte mal Träume, weißt du.","cam"],["T","Er leuchtet! Und er riecht jetzt nach Pilz und Käse. Also nach Zug.","shock"]);if(E("gluehkaese","garn"))return r("gluehkaese"),r("garn"),o("sew"),s("kaesemond"),t(["T","Faden dran, Gesicht drauf, fertig ist die Urlaubsvertretung.","happy"]);if(E("kaeselaib","garn"))return t(["T","Ein Käse an der Leine. Süß. Aber er leuchtet nicht, und er kann kein Sitz.","smug"]);if(E("paste","kaeselaib"))return t(["T","Zahnpasta auf Käse. Irgendwo weint gerade ein ganzes Land.","shock"]);if(E("paste","nachtmuetze"))return t(["T","Die Mütze ist schon weiß. Und ich bin müde.","roll"]);await i.nope()},i.tasks=()=>{let x=[[!!e.plan,"Eine Urlaubsvertretung für den Mond finden"]];return e.plan&&(x.push([n("kaeselaib")||n("gluehkaese")||n("kaesemond"),"Etwas Großes, Rundes, Gelbes"]),x.push([n("leuchtpilz")||n("gluehkaese")||n("kaesemond"),"Etwas, das leuchtet"]),x.push([n("garn")||n("kaesemond"),"Etwas, woran man es aufhängt"]),x.push([!1,"Und dann irgendwie: nach oben damit"])),x},i.hint=()=>e.plan?n("kaesemond")?"Die Birke rechts ist herrlich biegsam. Benutze den Käsemond mit ihr.":!n("leuchtpilz")&&!n("gluehkaese")?"Die Pilze vorne im Wald leuchten nur, wenn sie lachen. Nimm immer den schlechtesten Witz.":!n("kaeselaib")&&!n("gluehkaese")?e.healed?"Dr. Plombe schuldet dir einen Käse. Hol ihn in der Praxis ab.":e.käse?e.brave?"Der Wolf ist beim Zahnarzt. Schau in der Praxis vorbei.":n("nachtmuetze")?"Gib dem Wolf seine Schlafmütze zurück. Ohne sie traut er sich nicht zum Zahnarzt.":n("paste")?"Mit der Zahnpasta kann man auch Kronen polieren. Zum Beispiel die von Prinz Quappe.":e.wolfcap?"Die Mütze des Wolfs hängt am Schilf im Teich. Rede mit dem Frosch.":"Dr. Plombe braucht einen Patienten. Der Wolf hat Zahnweh. Rede mit ihm.":"In der Praxis von Dr. Plombe steht ein riesiger Käse. Frag ihn, was er dafür will.":n("garn")?n("kaeselaib")?"Reib den Käse mit dem Leuchtpilz ein.":"Verbinde den glühenden Käse mit dem Wollknäuel.":"Rede mit dem Wolf, jetzt, wo er keine Schmerzen mehr hat. Er strickt mit sehr reißfester Wolle.":"Rede mit dem Wolf auf der Bank. Er hört nachts viel und hat eine Idee.";let d=async()=>{if(e.wolf||(e.wolf=1,await t(["T","Ein Wolf. Mit Stricknadeln. Natürlich.","cam"],["W","Bitte nicht schreien. Alle schreien. Ich habe extra ein Schild bestellt, auf dem »Vegetarier« steht.","sad"],["T","Ich schreie nicht. Ich bin nur zu müde, um überrascht zu sein."],["W","Dann setz dich. Zwei rechts, zwei links, eine Träne fallen lassen."])),!e.plan){e.plan=1,l(),await t(["T","Der Mond ist im Urlaub. Ich suche jemanden, der zwei Wochen für ihn einspringt."],["W","Rund, gelb, hängt oben und sagt nichts? Das merkt doch keiner, wenn das ein Käse ist.","smug"],["T","Ein Käse.","cam"],["W","Ein großer. Mit Beleuchtung. Und einem Faden dran. Au! Mein Zahn!","shock"]);return}await a([{t:"Was ist mit deinem Zahn?",w:()=>!e.healed&&!e.brave,f:async()=>{e.wolfcap=1,await t(["W","Ich habe an Dr. Plombes Haus geknabbert. Früher war das Lebkuchen. Jetzt ist es Knäckebrot.","sad"],["T","Dann geh zu ihm. Er ist Zahnarzt."],["W","Ohne meine Schlafmütze? Niemals! Die hat mir Großmutter geschenkt. Freiwillig! Und jetzt hat sie der Frosch.","shock"])}},{t:"[Taktvoll nach Großmutter fragen]",w:()=>!e.rudeW,f:async()=>{e.rudeW=1,await t(["T","Sag mal, hast du sie nun gefressen oder nicht?","smug"],["W","Wir haben zusammen Bingo gespielt! Einmal! Und dann schreibt da jemand ein Märchen draus!","angry"],["T","Die Presse.","roll"],["W","Zwei Brüder waren das. Zwei! Ich kenne ihre Adresse."])}},{t:"Kann ich etwas von deiner Wolle haben?",w:()=>e.healed&&!n("garn")&&!n("kaesemond"),f:async()=>{await t(["W","Für dich? Das rote Knäuel. Reißfest. Damit habe ich mal eine Kutsche aus dem Moor gezogen.","happy"]),s("garn"),await t(["T","Waren da Leute drin?"],["W","Hinterher nicht mehr. Die sind sehr schnell gelaufen.","sad"])}},{t:"Was strickst du da?",f:()=>t(["W","Einen Schal. Seit neun Jahren. Ich weiß nicht, wie man aufhört.","sad"],["T","Das kenne ich. Bei mir ist es der Beruf.","cam"])},{t:"Ich muss weiter.",end:1,f:()=>t(["W","Geh nur. Bleib auf dem Weg. Oder nicht, ich habe da keine Aktien drin."])}])},p=async()=>{e.biber||(e.biber=1,await t(["B","Der Nächste, bitte! Mund auf! Weiter! Noch weiter! Danke, das war nur Neugier.","happy"],["T","Ich bin keine Patientin."],["B","Das sagen sie alle, bevor ich den Bohrer finde.","smug"])),await a([{t:"Wohnte hier nicht mal jemand anderes?",f:()=>t(["B","Die Vorbesitzerin hatte ein Ofenproblem. Ich habe alles saniert. Der Lebkuchen ist raus, das Knäckebrot ist drin."],["T","Und die Kinder?"],["B","Kommen nicht mehr. Seltsam, nicht wahr?","sad"])},{t:"Was kostet der Käse da?",w:()=>!e.healed&&!e.käse,f:async()=>{e.käse=1,l(),await t(["B","Der ist unverkäuflich! Mein Lockmittel. Käse ist gut für die Zähne. Nur lockt er keinen.","angry"],["T","Und wenn ich dir einen Patienten bringe?"],["B","Einen echten? Mit Zähnen? Dann gehört der Käse dir. Mit Schleife.","shock"])}},{t:"Hast du eine Gratisprobe?",w:()=>!n("paste")&&!e.polished,f:async()=>{await t(["B","Selbstverständlich! Zahnpasta »Blitz«. Putzt alles. Zähne, Silber, Erinnerungen.","happy"]),o("take"),s("paste")}},{t:"[Etwas Nettes über seine Zähne sagen]",w:()=>!e.rudeB,f:async()=>{e.rudeB=1,await t(["T","Mit den Dingern könntest du einen Brief öffnen. In der Nachbarstadt.","smug"],["B","Das ist ein Werkzeug! Damit habe ich studiert! Den Hörsaal habe ich danach gegessen.","angry"],["T","Summa cum Laubholz.","cam"])}},{t:"Ich nehme jetzt den Käse mit.",w:()=>e.healed&&!e.gotKäse,f:g},{t:"Ich bin schon weg.",end:1,f:()=>t(["B","Zweimal täglich! Und nach jedem Märchen!"])}])};async function g(){e.gotKäse=1,c("kaese",0),o("cloth"),s("kaeselaib"),await t(["B","Versprochen ist versprochen. Grüß ihn von mir. Ich habe ihm nie einen Namen gegeben, das macht es leichter.","sad"],["T","Vierzig Kilo Käse. In die Jackentasche. Wir reden nicht darüber.","cam"])}let b=async()=>{e.frosch||(e.frosch=1,await t(["Q","Halt! Du stehst vor Prinz Quappe dem Ersten, Herrscher über diesen Teich und Teile des Schilfs!","smug"],["T","Du bist ein Frosch."],["Q","Verwunschen! Ein verwunschener Prinz!","angry"],["T","Und was warst du vorher?"],["Q","Kaulquappe."],["T","Ah.","cam"])),await a([{t:"Muss ich dich jetzt küssen?",f:()=>t(["Q","Untersteh dich! Letzte Woche waren es drei! Eine hatte Lippenherpes!","shock"],["T","Ich bin noch nie so gern abgewiesen worden.","happy"])},{t:"Gib mir bitte die Schlafmütze.",w:()=>e.wolfcap&&!e.gotCap,f:async()=>{if(e.polished)return m();e.froschwill=1,await t(["Q","Das ist meine Flagge! Ein Reich braucht eine Flagge! Meine Krone glänzt ja schon nicht mehr.","sad"],["T","Und wenn sie wieder glänzt?"],["Q","Dann wird jeder auf die Krone schauen und keiner auf die Flagge. Du bist klug für jemanden mit Beinen.","smug"])}},{t:"[Ihm huldigen]",w:()=>!e.rudeQ,f:async()=>{e.rudeQ=1,await t(["T","Oh großer König der Pfütze, Beherrscher der Mücken, Gebieter über nichts!","smug"],["Q","Na bitte. Es geht doch.","happy"],["T","Er hat es nicht gemerkt.","cam"])}},{t:"Regierst du hier allein?",f:()=>t(["Q","Ich habe ein Parlament. Vierhundert Mücken. Gestern habe ich es aufgelöst.","smug"],["T","Womit?"],["Q","Mit der Zunge."])},{t:"Majestät, ich gehe.",end:1,f:()=>t(["Q","Rückwärts bitte! Und verbeugen! Sie geht einfach. Unerhört.","angry"])}])};async function m(){e.gotCap=1,c("schlafmuetze",0),s("nachtmuetze"),l(),await t(["Q","Nimm den Lappen. Ein Prinz mit so einer Krone braucht keine Flagge.","smug"])}let f=[{q:["P","Erzähl uns einen Witz! Aber einen schlechten! Einen richtig schlechten!","happy"],o:[{t:"Eine feinsinnige Bemerkung über das Wetter",l:["P","Buh! Zu klug! Runter von der Lichtung!","angry"]},{t:"Was ist braun und klebt? Ein Stock.",ok:1},{t:"Ein Zitat eines toten Dichters",l:["P","Da schimmeln wir ja im Stehen!","sad"]}]},{q:["P","Hihi! Stock! Noch einen! Noch schlechter!","happy"],o:[{t:"Eine Satire auf die Verwaltung",l:["P","Haben wir gelesen. Das Buch war besser.","roll"]},{t:"Ein Witz mit Aufbau und Pointe",l:["P","Aufbau! Sie sagt Aufbau! Igitt!","shock"]},{t:"Treffen sich zwei Pilze. Sagt der eine: Na, du Glückspilz?",ok:1}]},{q:["P","Glückspilz! Ich kann nicht mehr! Einen noch! Den allerschlimmsten!","happy"],o:[{t:"Geht ein Pilz in die Kneipe. Kein Platz. Sagt er: Dann stelle ich mich in die Ecke, ich bin ja so ein Champignon.",ok:1},{t:"Schweigen. Mit Haltung.",l:["P","Das ist Kunst! Pfui!","angry"]},{t:"Eine Geschichte mit Moral",l:["P","Moral? In diesem Wald?","shock"]}]}],M=async()=>{if(e.lit)return t(["P","Champignon! Hihihi! Champignon!","happy"],["T","Ich habe etwas Furchtbares angerichtet.","cam"]);e.pilz||(e.pilz=1,await t(["T","Pilze. Grau und traurig. Wie ein Montag."],["P","Wir leuchten nur, wenn wir lachen! Und hier ist seit Jahren nichts mehr lustig!","sad"]));for(let x of f)await t(x.q),await i.quiz(x.o),i.giggle(),await i.wait(1.1);e.lit=1,c("pilzAus",0),c("pilzAn",1),c("pilzGlow",1),o("good"),l(),await t(["P","Champignon! Champignon! Wir leuchten! Wir kriegen keine Luft!","happy"],["T","Drei Wochen Nachtschicht, und das war mein größter Erfolg vor Publikum.","cam"])};return{start:"wald",intro:[["T","Der Mond hat Urlaub. Genehmigt, gestempelt, vierzehn Tage. Und was fällt jetzt aus? Richtig. Die Nacht.","roll"],["T","Er hat gesagt: Such dir halt eine Vertretung. Im Nebelwald, da wohnen Fachkräfte.","cam"],["T","Fachkräfte wofür, hat er nicht gesagt.","sad"]],endTitle:"Alles Käse, Quallenau",endText:"Kapitel 2: Der Nebelwald. Mit Tilda Zunder, Herrn Sanft, Dr. Plombe, Prinz Quappe, den Pilzen und einem Paket.",epilog:[["Q","Ein Käse! Am Himmel! Ich beanspruche ihn für die Krone!","shock"],["W","Er ist wunderschön. Mir kommen die Tränen. Und ein bisschen Hunger.","sad"],["B","Regelmäßiges Essen von Käse stärkt den Zahnschmelz! Leider hängt er jetzt da oben!","angry"],["X","Ist das die Sonne? Endlich! Wo ist mein Handtuch?","happy"],["T","Er hängt schief, er riecht, und bei Regen tropft er vermutlich.","cam"],["T","Bestes Einstellungsgespräch meines Lebens. Gute Nacht.","happy"]],scenes:{wald:{title:"Nebelwald",file:"wald",music:"wald",dark:.66,fog:["#24506e",.034],spawn:[-1.4,.9],from:{praxis:[5,-1]},pond:[-4.6,-.13,1.3,1.5],lamps:[[1.9,2.3,-4.3],[4.4,1.6,-1.7],[-5.8,2,-2.6],[2.6,1,3.2]],cam:{p:[1.4,4,11.8],t:[1.4,1.45,-2.2],fov:38,track:[-3,3]},walk:[-2.7,9,-2,3.6],blocks:[[0,-2.8,1.1],[1.15,-2.3,.4],[5.6,-3.7,2.1],[2.75,2.85,.8],[8,-.9,.45],[3.4,-2,.62],[-4.6,1.3,1.75],[8.9,2,.9]],actors:[["wolf",[0,.02,-2.62],6,1,()=>!(e.brave&&!e.healed)],["frosch",[-4.55,-.06,1.2],52,1]],spots:[{id:"wolf",n:"Wolf auf der Bank",p:[0,1.2,-2.5],r:.8,w:[.2,-1.3],v:"Reden",when:()=>!(e.brave&&!e.healed),look:()=>t(["T","Große Augen, große Ohren, große Schachtel Stricknadeln."]),use:d,items:{nachtmuetze:async()=>{r("nachtmuetze"),e.brave=1,c("muetze",1,"wolf"),o("cloth"),l(),await t(["W","Meine Mütze! Sie riecht nach Großmutter! Und nach Frosch.","happy"],["W","Jetzt habe ich Mut. Ich gehe zum Zahnarzt. Wenn ich nicht wiederkomme: Der Schal ist für dich.","shock"]),await i.leave("wolf"),await t(["T","Ich habe gerade einen Wolf zum Zahnarzt geschickt. Mama wäre stolz.","cam"])},paste:()=>t(["W","Dafür ist es zu spät. Der Zahn und ich, wir reden nicht mehr miteinander.","sad"]),kaeselaib:()=>t(["W","Der wäre perfekt. Reib ihn mit irgendwas Leuchtendem ein. Aber nicht mit mir."]),leuchtpilz:()=>t(["W","Er kichert. Ich esse nichts, was kichert. Das ist mein ganzer Kodex.","smug"])}},{id:"frosch",n:"Prinz Quappe",p:[-4.5,.35,1.25],r:.65,w:[-2.4,1.4],v:"Reden",look:()=>t(["T","Ein Frosch mit Krone und Umhang. Entweder Adel oder Fasching.","smug"]),use:b,items:{paste:async()=>{if(!e.wolfcap)return t(["Q","Bewirb dich schriftlich, bevor du mich eincremst!","shock"]);r("paste"),e.polished=1,o("squirt"),i.polish(),await i.wait(1.2),await t(["Q","Sie glänzt! Ich kann mich darin sehen! Bin das ich? Ich bin ja grün!","shock"],["T","Das ist jetzt der Moment, wo du es erfährst?","cam"]),await m()},nachtmuetze:()=>t(["Q","Behalte die Flagge. Ich habe jetzt Glanz.","smug"])}},{id:"schlafmuetze",n:"Schlafmütze am Schilf",p:[-3.2,1.45,.6],r:.42,w:[-2.4,.7],v:"Nehmen",when:()=>!e.gotCap,look:()=>t(["T","Eine Schlafmütze auf einem Schilfrohr. Weht stolz im Nebel."]),use:()=>t(["Q","Hände weg von der Staatsflagge!","angry"],["T","Der meint das ernst.","cam"])},{id:"pilze",n:"Graue Pilze",p:[2.6,.55,2.9],r:.7,w:[1.6,2.2],v:"Reden",look:()=>e.lit?t(["T","Sie leuchten. Und sie kichern. Ich werde nie wieder in Ruhe in den Wald gehen."]):t(["T","Vier Pilze mit der Ausstrahlung eines Wartezimmers.","roll"]),use:async()=>{if(!e.lit||n("leuchtpilz")||n("gluehkaese")||n("kaesemond"))return M();o("take"),s("leuchtpilz"),await t(["P","Nimm Horst mit! Horst ist der Lustigste!","happy"],["T","Komm, Horst.","sad"])},items:{paste:()=>t(["P","Wir haben keine Zähne! Hihi! Nein, das war nicht lustig.","sad"])}},{id:"birke",n:"Biegsame Birke",p:[8.4,1.9,-.6],r:.9,w:[7.2,.2],v:"Biegen",look:()=>t(["T","Eine Birke. Jung, biegsam und für jeden Unsinn zu haben. So war ich auch mal.","sad"]),use:async()=>{i.boing(),await t(["T","Federt hervorragend. Wenn man etwas sehr weit werfen wollte. Nur so als Gedanke.","cam"])},items:{kaesemond:async()=>{r("kaesemond"),await i.finale2()},kaeselaib:()=>t(["T","Noch nicht. Ein dunkler Käse am Himmel ist nur schlechtes Wetter.","roll"]),gluehkaese:()=>t(["T","Ohne Faden fliegt er einfach weiter. Dann hat jemand anderes meinen Käse.","roll"]),garn:()=>t(["T","Ich fessle keine Bäume. Nicht beim ersten Treffen.","smug"])}},{id:"paket",n:"Paket",p:[3.4,.45,-1.9],r:.55,w:[3.2,-.9],v:"Klopfen",look:()=>t(["T","»Mallorca, eilig«. Und irgendwer hat es in einem Wald abgestellt.","roll"]),use:async()=>{let x=e.pk=(e.pk||0)+1;return o("step0"),await i.wait(.25),o("step0"),x%4==1?t(["X","Oh, es riecht nach Pinien! Sind wir da?"],["T","Sie schon wieder?","shock"],["X","Ist das der Transfer zum Hotel?"]):x%4==2?t(["X","Ich höre ein Rauschen. Das Meer!"],["T","Das ist ein weinender Wolf.","cam"],["X","Animationsprogramm! Wunderbar!"]):x%4==3?t(["X","Könnten Sie mir den Rücken eincremen?"],["T","Sie sind in einer Kiste.","roll"],["X","Eben. Ich komme nicht dran."]):t(["X","Fünf Sterne! Sehr ruhige Lage! Bisschen dunkel."])},items:{kaeselaib:()=>t(["X","Ist das das Frühstück?"]),paste:()=>t(["X","Sonnencreme! Endlich! Einfach durchs Loch bitte!"],["T","Ich tue das jetzt nicht.","cam"])}},{id:"schild",n:"Wegweiser",p:[-2.4,1.55,-2.85],r:.55,w:[-1.9,-1.4],v:"Lesen",look:()=>t(["T","Links geht es nach Quallenau. rechts nach »Verlaufen«. Sie sind hier sehr ehrlich."]),use:()=>t(["T","Zurück? Zu wem? Da ist es dunkel, und Knips will Formulare.","roll"])},{id:"toPraxis",n:"In die Zahnarztpraxis",p:[5.6,1.2,-2.4],r:1,w:[5.2,-1.2],exit:"praxis"}]},praxis:{title:"Praxis Dr. Plombe",file:"praxis",music:"praxis",indoor:1,spawn:[-3,.8],from:{wald:[-3.2,.7]},lamps:[[1,2.2,-.3],[-1.8,2.75,.4],[0,2.4,-2.4]],cam:{p:[.1,2.7,6.6],t:[.1,1.5,-2],fov:41,track:[-.7,.7]},walk:[-3.8,3.7,-.3,2.2],blocks:[[.9,-.9,.95],[3.1,-1.7,.8]],actors:[["biber",[-.55,0,-.95],16,1],["wolf",[1.02,.3,-.92],-20,.92,()=>e.brave&&!e.healed]],spots:[{id:"biber",n:"Dr. Plombe",p:[-.55,1.2,-.8],r:.62,w:[-1.1,.4],v:"Reden",look:()=>t(["T","Ein Biber mit Stirnspiegel und Bohrer. Ich presse unwillkürlich die Lippen zusammen.","shock"]),use:async()=>{if(e.brave&&!e.healed)return w();await p()},items:{nachtmuetze:()=>t(["B","Schlafen? Ich? Karies schläft auch nicht!","angry"]),leuchtpilz:()=>t(["B","Leuchtende Pilze im Mund? Das behandle ich nicht, das veröffentliche ich.","smug"])}},{id:"patient",n:"Herr Sanft",p:[1.05,1.6,-.8],r:.6,w:[1.4,.5],v:"Reden",when:()=>e.brave&&!e.healed,look:()=>t(["T","Er zittert so sehr, dass der Stuhl mitklappert."]),use:()=>w()},{id:"kaese",n:"Riesiger Käse",p:[3.1,1.15,-1.6],r:.6,w:[2.5,-.1],v:"Nehmen",when:()=>!e.gotKäse,look:()=>t(["T","Ein Käse, so groß wie ein kleiner Mond. Moment.","shock"]),use:async()=>e.healed?g():(e.käse=1,t(["B","Finger weg! Erst ein Patient, dann der Käse!","angry"]))},{id:"stuhl",n:"Behandlungsstuhl",p:[.9,1,-1],r:.6,w:[1.2,.4],v:"Hinsetzen",when:()=>!(e.brave&&!e.healed),look:()=>t(["T","Ein Zahnarztstuhl. Die Armlehnen haben Fingernagelspuren."]),use:()=>t(["T","Ich setze mich da nicht hin. Ich habe seit drei Wochen nicht gelegen, ich stehe nie wieder auf.","sad"])},{id:"gebiss",n:"Regal mit Gebissen",p:[-2.4,2.4,-3],r:.75,w:[-2.2,.1],v:"Stöbern",look:()=>t(["T","Vier Gebisse. Eins davon hat mir gerade zugezwinkert.","shock"]),use:async()=>{o("munch"),await i.wait(1.2),await t(["T","Es hat mich gebissen! Das Regal hat mich gebissen!","shock"],["B","Das ist Gerda. Sie ist noch in der Eingewöhnung.","smug"])}},{id:"plakat",n:"Plakat",p:[2.35,2.45,-3.2],r:.6,w:[2.1,-.1],v:"Lesen",look:()=>t(["T","»Zucker ist auch nur Teufelssand.« Darunter ein lächelnder Zahn. Er wirkt nicht glücklich."]),use:()=>t(["T","Ich habe es gelesen. Jetzt will ich Kuchen.","cam"])},{id:"bohrer",n:"Bohrer",p:[-.75,1.7,-2.2],r:.42,w:[-1.5,.1],v:"Anschalten",look:()=>t(["T","Ein Bohrer mit Fußpedal. Handwerk von früher, Schmerzen von heute."]),use:async()=>{o("pump"),await i.wait(1),await t(["B","Nicht spielen! Der ist noch vom letzten Mal warm!","angry"],["T","Das ist der schlimmste Satz, den ich je gehört habe.","cam"])}},{id:"toWald",n:"Zurück in den Wald",p:[-3.95,1.1,.6],r:.75,w:[-3.4,.7],exit:"wald"}]}}};async function w(){await t(["W","Ich habe es mir anders überlegt! Ich habe gar keine Zähne! Das sind Attrappen!","shock"],["B","Entspannen Sie sich. Es tut nur weh, wenn ich es mache.","smug"],["T","Soll ich deine Pfote halten?"],["W","Ja bitte.","sad"]),await i.dark(1),o("pump"),await i.wait(1.6),o("crash"),await i.wait(1.3),o("bonk"),await i.wait(.7),e.healed=1,c("verband",0,"wolf"),await i.dark(0),o("good"),l(),await t(["B","Geschafft! Ein Prachtexemplar! Und der Zahn war auch dabei!","happy"],["W","Es ist weg! Es tut nicht mehr weh! Ich könnte die ganze Welt umarmen!","happy"],["T","Er hat meine Hand gebrochen. Zweimal.","cam"],["B","Der Käse gehört dir. Ich bin ein Biber, ein Wort.","smug"]),await i.leave("wolf")}}var am={O:"Don Tako",G:"Direktorin von Stelz"},ld={karte:{n:"Ansichtskarte",l:["T","»Das Wetter ist schön, wir auch.« Mehr steht da nicht. Mehr stimmt auch nicht.","smug"],k:["K","Eine Karte ohne Marke! Ich sollte sie beschlagnahmen. Ach, der Sonnenuntergang.","sad"]},liebeskarte:{n:"Liebeskarte von Don Tako",l:["T","Acht Unterschriften. Eine pro Arm. Das ist entweder Liebe oder ein Vertrag.","smug"],k:["K","Ein Herz mit acht Armen. Ich lese keine fremde Post. Ich habe sie nur kontrolliert. Zweimal.","shock"]},zollform:{n:"Freigabeformular 44 c",l:["T","»Unterschrift des Himmelskörpers«. Es gibt dafür ein eigenes Feld. Natürlich gibt es dafür ein eigenes Feld.","cam"],k:["K","Formular 44 c. Der Empfänger muss unterschreiben. Mein liebstes Formular. Es hat Durchschlag.","happy"]},zollok:{n:"Formular mit Mondabdruck",l:["T","Er hat mit dem Gesicht unterschrieben. Amtlicher wird es heute nicht mehr."],k:["K","Ein Abdruck mit Kratern! Fälschungssicher! Mir wird ganz feierlich.","happy"]},kabeljau:{n:"Tiefkühlkabeljau",l:["T","Hart gefroren. Er schaut mich an, als wäre ich schuld.","shock"],k:["K","Ein Kabeljau ohne Ausfuhrschein. Eiskalt, der Bursche. In jeder Hinsicht.","smug"]},zange:{n:"Zollzange",l:["T","Schneidet alles. Ketten, Schlösser, Gespräche."],k:["K","Meine Dienstzange. Ja, ich habe selbst zwei. Diese hier ist für besondere Anlässe.","smug"]},brause:{n:"Prickelpulver",l:["T","»Eine Messerspitze genügt.« Es ist eine ganze Tüte. Ich sehe da kein Problem.","happy"],k:["K","Prickelpulver. Für Bühneneffekte. Ich habe daran geleckt. Dienstlich.","shock"]},cocktail:{n:"Cocktail »Blauer Montag«",l:["T","Blau, klebrig, mit Schirmchen. Schmeckt wie ein Schwimmbad mit Meinung.","roll"],k:["K","Alkohol im Dienst! Nein! Ist da ein Schirmchen drin?"]},vulkan:{n:"Cocktail »Blubberblitz«",l:["T","Er brodelt. Er knurrt. Ich glaube, er hat gerade das Schirmchen gegessen.","shock"],k:["K","Das ist kein Getränk. Das ist ein Gefahrguttransport.","shock"]}};function om(i){let{F:e,say:t,has:n,give:s,take:r,ask:a,sfx:o,show:c,save:l}=i,u=()=>i.who()=="K",h=D=>n(D)||i.other(D),d=[["T","Nein. Und die Hitze ist keine Ausrede.","roll"],["T","Das wäre selbst für einen Pauschalurlaub zu blöd.","cam"],["T","Ich könnte es probieren. Aber dann müsste ich es hinterher erklären."],["T","Schöne Idee. Schreib sie auf eine Karte und wirf sie ins Meer.","smug"]],p=[["K","Das ist nicht vorgesehen. Von niemandem. Nirgends.","angry"],["K","Dafür brauche ich ein Formular, das es nicht gibt. Ich habe nachgesehen.","sad"],["K","Abgelehnt! Oh, das tat gut.","happy"],["K","Ich notiere: Vorschlag war blöd. Uhrzeit, Datum, Stempel.","smug"]],g=0;i.nope=()=>t((u()?p:d)[g++%4]),i.combine=async(D,z)=>{let H=(X,V)=>D==X&&z==V||D==V&&z==X;if(H("cocktail","brause"))return r("cocktail"),r("brause"),o("blubber"),s("vulkan"),u()?t(["K","Es schäumt! Es schäumt vorschriftswidrig!","shock"]):t(["T","Die ganze Tüte. Rühren. Und jetzt niemand mehr atmen.","shock"],["T","Es hat mich angeknurrt.","cam"]);if(H("karte","kabeljau"))return t(["T","»Grüße aus dem Eisfach.« Das versteht zu Hause keiner.","smug"]);if(H("zange","karte"))return t(["K","Eine Karte in zwei Hälften. Halbes Porto! Ich bin ein Genie.","smug"]);if(H("zollform","kabeljau"))return t(["T","Der Fisch unterschreibt nicht. Er hat auch keinen Stift.","roll"]);if(H("kabeljau","cocktail"))return t(["T","Ein Cocktail mit Kabeljau. Hier nennt man das Halbpension.","shock"]);if(H("kabeljau","brause"))return t(["T","Prickelnder Fisch. Der wäre dann auch noch gut gelaunt.","shock"]);await i.nope()},i.tasks=()=>{let D=[[!!e.mond,"Mit dem Mond reden. Er liegt nicht zu übersehen herum."]];return e.mond&&(D.push([!!e.knips,"Jemanden in Quallenau erreichen. Da steht so ein Rohr."]),D.push([!!e.cool,"Etwas Eiskaltes für den Sonnenbrand"]),D.push([!!e.duel,"Den Mond aus dem Hotel auschecken"]),D.push([!!e.cut,"Das Bändchen von der Nase schneiden"]),D.push([h("vulkan"),"Etwas, das ordentlich Auftrieb gibt"]),D.push([!1,"Mond zurück an den Himmel, bevor der Käse runterkommt"])),D},i.hint=()=>{let D=u(),z=(X,V)=>n(X)?V:"Das Richtige hat gerade "+(D?"Tilda":"Knips")+" in der Tasche. Wechsle die Figur und schick es mit der Rohrpost.",H=(X,V)=>D==(X=="K")?V:"Wechsle zu "+(X=="K"?"Knips":"Tilda")+". "+V;return e.mond?e.knips?e.cool?e.duel?e.cut?h("vulkan")?D?z("vulkan","Schick den Cocktail zu Tilda."):z("vulkan","Gib dem Mond den Blubberblitz. Und dann geh einen Schritt zurück."):h("brause")?h("cocktail")?n("brause")&&n("cocktail")?"Verbinde das Prickelpulver mit dem Cocktail.":"Das Prickelpulver und der Cocktail müssen in dieselbe Tasche. Die Rohrpost hilft.":H("T","Frag Don Tako nach einem Getränk."):h("liebeskarte")?D?z("liebeskarte","Gib Fräulein Tusche die Liebeskarte."):z("liebeskarte","Schick die Liebeskarte mit der Rohrpost zu Knips. Er kennt die Empfängerin."):h("karte")?D?z("karte","Schick die Karte zurück zu Tilda."):z("karte","Gib Don Tako die Ansichtskarte. Er ist verliebt, aber er hat kein Papier."):e.tako?e.ohr?H("T","Im Hotel steht ein Ständer mit Ansichtskarten. Jetzt schaut keiner hin."):H("T","Im Hotel gibt es Ansichtskarten. Die Direktorin passt auf. Vielleicht nervt sie die Klingel."):H("T","Rede mit Don Tako an der Bar. Er hat ein gebrochenes Herz. Genauer gesagt drei."):h("zange")?D?z("zange","Schick die Zollzange mit der Rohrpost zu Tilda."):z("zange","Benutze die Zollzange mit dem Bändchen an der Nase des Mondes."):H("K","Im Zollhäuschen liegt noch eine Zange, die alles schneidet."):H("T","Rede im Hotel mit der Direktorin und fordere sie zum Reklamieren heraus. Die richtige Antwort reimt sich auf ihren Satz."):h("kabeljau")?D?z("kabeljau","Schick den Kabeljau mit der Rohrpost zu Tilda."):z("kabeljau","Leg dem Mond den gefrorenen Kabeljau auf den Sonnenbrand."):h("zollok")?D?z("zollok","Benutze das unterschriebene Formular mit der beschlagnahmten Kiste."):z("zollok","Schick das unterschriebene Formular mit der Rohrpost zu Knips."):h("zollform")?D?z("zollform","Schick das Formular mit der Rohrpost zu Tilda. Der Mond muss unterschreiben."):z("zollform","Lass den Mond das Formular unterschreiben."):H("K","In der beschlagnahmten Kiste ist etwas Eiskaltes. Das passende Formular liegt im Zollhäuschen."):"Das Messingrohr am Strand ist eine Rohrpost. Benutze sie.":"Rede mit dem Mond auf der großen Liege."};let b=async()=>{if(!e.mond){e.mond=1,l(),await t(["T","Herr Mond. Sie sehen … gesund aus.","shock"],["M","Aua. Nicht so laut. Meine Haut hört mit.","sad"],["T","Sie sind rot wie ein Briefkasten."],["M","Ich habe vier Milliarden Jahre das Licht der Sonne zurückgeworfen. Niemand hat gesagt, dass man davon Farbe kriegt!","angry"],["T","Zu Hause hängt ein Käse am Himmel. Er tropft. Die Leute mögen ihn trotzdem."],["M","Lieber als mich?","shock"],["T","Er hat einen Fanklub. Es gibt Mützen.","smug"],["M","Mützen! Ich will sofort nach Hause! Aber ich klebe an der Liege, ich habe ein Bändchen an der Nase, und hochkommen tue ich auch nicht mehr. Es gab ein Büfett.","sad"]);return}await a([{t:"Was tut am meisten weh?",w:()=>!e.cool,f:()=>t(["M","Der Bauch. Und der Rücken. Bei mir ist das dieselbe Stelle, ich bin rund.","sad"],["T","Etwas Kaltes müsste her."],["M","Hier ist alles warm. Sogar das Eis. Man trinkt es."])},{t:"Was ist das für ein Bändchen?",w:()=>!e.cut,f:()=>t(["M","»Alles inklusive«. Sie wollten es mir ums Handgelenk machen."],["T","Sie haben kein Handgelenk."],["M","Das haben wir dann auch gemerkt.","roll"],...e.duel?[["M","Jetzt, wo ich ausgecheckt bin, darf es ab. Nur womit?"]]:[["M","Wer es ohne Auschecken abreißt, zahlt bis ans Ende der Zeit. Ich habe das Kleingedruckte gelesen. Es war sehr klein.","shock"]])},{t:"Wie kommen wir Sie wieder da hoch?",w:()=>!h("vulkan"),f:()=>t(["M","Früher hatte ich Auftrieb. Jetzt habe ich Nachtisch.","sad"],["T","Also brauchen wir etwas mit sehr viel Kohlensäure.","cam"],["M","Mir gefällt nicht, wie Sie das sagen."])},{t:"[Tröstende Worte finden]",w:()=>!e.rudeM,f:async()=>{e.rudeM=1,await t(["T","Sehen Sie es positiv. Von Weitem hält man Sie jetzt für einen Sonnenuntergang.","smug"],["M","Finden Sie?","happy"],["T","Einen, der sich hingelegt hat."],["M","Sie waren bestimmt der Liebling Ihrer Lehrer.","angry"])}},{t:"Ich kümmere mich.",end:1,f:()=>t(["M","Beeilen Sie sich. Um sechs ist Wassergymnastik.","shock"])}])},m={zollform:async()=>{r("zollform"),await t(["T","Hier unterschreiben, bitte."],["M","Womit? Ich habe keine Hände!","angry"],["T","Moment. Ich helfe.","smug"]),o("stamp"),i.emo("moon","shock"),await i.wait(.9),s("zollok"),await t(["M","Sie haben mir ein Formular ins Gesicht gedrückt!","shock"],["T","Und Sie haben sehr leserlich unterschrieben.","cam"])},zollok:()=>t(["M","Noch einmal unterschreibe ich nicht. Ich habe noch Papier in der Nase.","angry"]),kabeljau:async()=>{r("kabeljau"),e.cool=1,o("zisch"),i.cool(),await i.wait(1.6),l(),await t(["M","Aaaah. Das ist … das ist ein Fisch.","shock"],["T","Ein sehr kalter Fisch."],["M","Ich möchte ihn behalten. Ich nenne ihn Neil.","happy"],["T","Der Ton hat gezischt. Haben Sie das gehört? Er hat gezischt.","cam"])},zange:async()=>{if(!e.duel)return t(["M","Halt! Erst auschecken! Sonst zahle ich vierhundert Taler, und zwar täglich, und ich lebe sehr lange!","shock"]);e.cut=1,r("zange"),await t(["T","Stillhalten. Ich ziele auf das Bändchen.","smug"],["M","Und wenn Sie danebenschneiden?","shock"],["T","Dann nennt man Sie Halbmond."]),o("bonk"),i.snip(),await i.wait(.8),l(),await t(["M","Ich kann wieder riechen! Oh. Oh nein. Ich kann wieder riechen.","shock"],["T","Das ist das Büfett.","roll"])},cocktail:()=>t(["M","Davon hatte ich vierhundertzwölf. Noch einer, und ich singe.","sad"]),karte:()=>t(["M","Wem soll ich schreiben? Ich habe keine Freunde. Ich habe Satelliten.","sad"]),brause:()=>t(["M","Pur? Sind Sie wahnsinnig? Man mischt das in ein Getränk!","angry"]),vulkan:async()=>{if(!e.cool)return t(["M","Mit diesem Sonnenbrand? Ich klebe an der Liege! Dann fliegt die Liege mit!","shock"]);if(!e.cut)return t(["M","Mit dem Bändchen komme ich nicht hoch. Das andere Ende hängt am Büfett.","sad"]);r("vulkan"),await i.finale3()}},f=async()=>{e.tako||(e.tako=1,l(),await t(["O","Willkommen bei Don Tako! Acht Arme, acht Getränke, null Trinkgeld! Womit betäuben wir uns heute?","happy"],["T","Ich suche nur einen Mond."],["O","Den großen Roten? Der ist mein bester Gast. Und mein einziger, der hier drei Schatten wirft."],["O","Verzeih, wenn ich weine. Ich habe drei Herzen, und alle drei sind gebrochen.","sad"])),await a([{t:"Wer hat dir die drei Herzen gebrochen?",w:()=>!h("brause")&&!e.tuscheOk,f:async()=>{e.liebe=1,await t(["O","Eine Sängerin! Ich habe ihre Stimme einmal im Radio gehört. Fräulein Tusche, die Nachtigall von Quallenau!","happy"],["T","Fräulein Tusche. Laut, lila, Perlenkette?"],["O","Du kennst sie?","shock"],["T","Sie hat mir ein Glas zersungen. Ich hatte es in der Hand.","cam"],["O","Ich würde ihr so gern schreiben! Aber mein Papier ist nass. Alles an mir ist nass.","sad"])}},{t:"Einmal etwas ohne Zitrone, bitte.",w:()=>!h("cocktail")&&!h("vulkan"),f:async()=>{o("blubber"),await i.wait(.7),s("cocktail"),await t(["O","Ein Blauer Montag! Geschüttelt, gerührt, gekniffen und einmal streng angeschaut.","smug"],["T","Was ist da drin?"],["O","Hoffnung. Und Reiniger.","sad"])}},{t:"[Fachgespräch unter Kollegen]",w:()=>!e.rudeO,f:async()=>{e.rudeO=1,await t(["T","Acht Arme, und trotzdem dauert mein Getränk zwanzig Minuten. Woran liegt das?","smug"],["O","Zwei schütteln, zwei wischen, zwei winken."],["T","Und die anderen beiden?"],["O","Die können sich nicht leiden.","angry"])}},{t:"Wie ist die Chefin so?",f:()=>t(["O","Die Direktorin? Steht den ganzen Tag auf einem Bein und wartet auf Beschwerden. Reimen muss man können, sonst hört sie gar nicht zu."],["T","Reimen?","shock"],["O","Sie war früher beim Theater. Man hat sie gebeten zu gehen.","smug"])},{t:"Ich muss wieder.",end:1,f:()=>t(["O","Geh nur. Alle gehen. Außer der Flut, die kommt.","sad"])}])},M=[{g:["G","An unserem Strand ist jeder entspannt!","smug"],a:{t:"Kein Wunder. Die Hälfte hat Sonnenbrand!"}},{g:["G","Das Büfett ist frisch und adrett!","smug"],a:{t:"Das Schnitzel von gestern lag heute im Bett!"}},{g:["G","Die Zimmer glänzen heute wie immer!","happy"],a:{t:"Das ist nur der Schimmel. Nachts leuchtet er schlimmer!"}},{g:["G","Bei uns wird jeder Gast verwöhnt!","happy"],a:{t:"Der Aufzug hat die ganze Nacht gestöhnt!"}},{g:["G","Fünf Sterne! Die Leute kommen gerne!","smug"],a:{t:"Und winken uns dann aus sicherer Ferne!"}},{g:["G","Unser Service ist schnell und fein!","angry"],a:{t:"Ich kam als Kind zur Tür herein!"}}],w=[["G","Das reimt sich nicht. Beschwerde abgewiesen!","happy"],["G","Holprig! Ich habe Schulkinder besser reklamieren hören!","smug"],["G","Kein Reim, kein Recht. Hausordnung, Seite eins!","angry"]],x=[["G","Das war mein guter Fuß!","shock"],["G","Unerhört! Und auch noch sauber im Versmaß!","angry"],["G","Mir wackelt das Bein!","shock"]],v=async()=>{let D=0,z=0,H=e.dz||0;for(await t(["T","Ich möchte einen Gast auschecken. Den runden."],["G","Auschecken? Bei uns checkt niemand aus. Bei uns wird reklamiert! Drei Treffer, und er ist frei. Gereimt, wenn ich bitten darf!","smug"]),i.musik("duell"),i.score(0);D<3;){let X=M[H%6],V=[X,M[(H+1+z%2)%6],M[(H+3)%6]].map(G=>({t:G.a.t,q:G}));V.push({t:["Selber!","Das sage ich meiner Möwe!","Ich kenne Ihre Mutter!"][H%3]});for(let G=V.length-1;G>0;G--){let ae=(H*7+G*5)%(G+1);[V[G],V[ae]]=[V[ae],V[G]]}e.dz=++H,await t(X.g);let te=await i.pick([...V,{t:"[Aufgeben und später weiterschimpfen]",end:1}]);if(te.end)return i.score(null),i.musik(),t(["G","Aufgeben! Das machen hier fast alle. Meistens beim Frühstück.","happy"]);await t(["T",te.t,"smug"]),te.q==X?(o(D==2?"tusch":"stamp"),i.wobble(),i.score(D+1),await t(x[D++])):await t(w[z++%3])}i.score(null),i.musik(),e.duel=1,z||(e.duelpur=1),l(),o("good"),await t(["G","Genug! Ich habe seit dem Theater nicht mehr so gelitten!","shock"],["G","Ihr Mond ist ausgecheckt. Das Bändchen dürfen Sie selbst entfernen. Wir haben keine Schere, die das kann.","sad"],["T","Gereimt beschimpft und trotzdem höflich verabschiedet. So muss Urlaub sein.","cam"])},E=async()=>{if(e.stelz||(e.stelz=1,await t(["G","Willkommen im Hotel zur Ebbe! Direktorin von Stelz. Haben Sie reserviert?","happy"],["T","Nein."],["G","Wunderbar. Dann kann auch nichts schiefgehen.","smug"])),e.ohr&&!e.duel&&!e.ohrweg)return t(["G","La la la, ich höre nichts! Die Klingel ist in meinem Kopf!","sad"]).then(async()=>{e.ohrweg=1,await t(["T","Dann bediene ich mich mal."])});await a([{t:"Ich möchte mich beschweren!",w:()=>e.mond&&!e.duel,f:v},{t:"Warum stehen Sie auf einem Bein?",f:()=>t(["G","Das andere hat Urlaub.","smug"],["T","Und wann wechseln die?"],["G","Es gibt da einen Betriebsrat.","roll"])},{t:"Wo ist denn das ganze Personal?",w:()=>!e.personal,f:async()=>{e.personal=1,await t(["G","Ich bin das Personal. Vormittags Koch, mittags Bademeister, abends Animation. Nachts bin ich der Geist im Flügel.","sad"],["T","Es gibt einen Flügel?"],["G","Ich habe sogar zwei.","happy"],["T","Auf den hat sie seit Jahren gewartet.","cam"])}},{t:"[Ein Kompliment machen]",w:()=>!e.rudeG,f:async()=>{e.rudeG=1,await t(["T","Dieses Rosa. Ist das Natur, oder hat jemand Krabben mit Ihnen gewaschen?","smug"],["G","Das kommt von innen!","angry"],["T","Das sagt man bei Sodbrennen auch."])}},{t:"Ich sehe mich nur um.",end:1,f:()=>t(["G","Umsehen kostet nichts. Zurückblicken auch nicht. Das Dazwischen steht auf der Rechnung.","smug"])}])},R={T:[["K","Post! Mit Meerwasser dran! Das gibt ein Aktenzeichen!","shock"],["K","Angekommen. Es riecht nach Sonnencreme. Unmöglich. Herrlich.","happy"]],K:[["T","Plopp. Und da ist es. Schneller als jede Behörde, und das ist eine Behörde.","smug"],["T","Es kam mit einer Quittung. Und mit einer Mahnung für die Quittung.","roll"]]},L=0,T=async()=>{if(!e.mond)return t(["T","Ein Messingrohr mitten am Strand. Darauf steht »Rohrpost«. Ich hätte gerade gar nichts zu verschicken."]);if(!e.knips){e.knips=1,await t(["T","Hallo? Ist da jemand?"]),o("rohr"),await i.wait(.8),await t(["K","Zollstation Quallenau, Rohr eins, Knips am Apparat! Haben Sie etwas zu verzollen?","shock"],["T","Knips! Hier ist Tilda! Ich brauche Ihre Hilfe!"],["K","Hilfe ist Formular neun.","smug"],["T","Knips.","cam"],["K","Schon gut. Ich bin ganz Schere.","happy"],["T","Alles, was wir uns schicken, geht durch dieses Rohr. Oben rechts kann man zwischen uns wechseln. Fragen Sie nicht, wer das macht.","cam"]),l(),i.hud();return}return u()?t(["K","Die Rohrpost. Was ich hineinstecke, kommt bei Tilda heraus. Der Rest ist Druckluft und Vertrauen."]):t(["T","Einfach etwas aus der Tasche hineinstecken, und Knips hat es. Hoffentlich ohne Kratzer."])},S=D=>async()=>{if(!e.knips)return T();if(D=="kabeljau"&&!u())return t(["T","Den schicke ich nicht zurück. Er hat gerade erst angefangen zu tauen."]);let z=i.who();i.mail(D),o("rohr"),await i.wait(.9),await t(R[z][L++%2])},k=(D,z)=>({id:"rohr",n:"Rohrpost",p:D,r:.6,w:z,v:"Benutzen",look:()=>u()?t(["K","Mein Dienstrohr. Poliert, geprüft, geliebt.","happy"]):t(["T","Ein Rohr, das in den Himmel geht. Wer bezahlt so was? Ach so. Wir alle.","roll"]),use:T,items:Object.fromEntries(Object.keys(ld).map(H=>[H,S(H)]))});return{start:"strand",intro:[["T","Drei Tage im Paketwagen. Neben einer Kiste, die mitsingt.","roll"],["T","Mallorca. Sonne, Strand und das komplette Meer. Alles hier. Klar. Es läuft ihm hinterher.","shock"],["T","Da liegt er. Der Mond. In Rot.","cam"]],endTitle:"Wieder da, Quallenau",endText:"Kapitel 3: Der Mond am Strand. Mit Tilda Zunder, Zollkrebs Knips, Don Tako, Direktorin von Stelz, Fräulein Tusche, Frau Falter, dem Mond und einem Paket. Danke fürs Spielen!",epilog:[["K","Einlaufender Mond! Einlaufendes Meer! Und keiner hat etwas angemeldet!","shock"],["D","Mein Publikum! Mein Meer! Und eine Karte mit Herz! Ich singe!","happy"],["F","Zwei Runde an einem Abend. Mir ist ganz schwindelig.","happy"],["M","Entschuldigung. Das war der Cocktail.","smug"],["T","Ich bin auf einem rülpsenden Mond über Frankreich geflogen. Ohne Gurt.","shock"],["T","Und jetzt mache ich vierzehn Tage Urlaub. Zu Hause. Im Dunkeln.","cam"],["M","Gute Nacht, Tilda. Riecht es hier nach Käse?"]],scenes:{strand:{title:"Strand",file:"strand",music:"strand",tag:1,lampK:.28,fog:["#f0a888",.01],spawn:[-1.2,1.3],from:{lobby:[7.6,-1.4]},meer:-.3,rohr:[-1.35,-1.1,14],amb:"meer",lamps:[[-3.6,2.3,-.6],[8.2,2.2,-1.8]],cam:{p:[2,4.1,12],t:[2,1.5,-2.2],fov:38,track:[-3.2,3.2]},walk:[-5.4,9.4,-2.4,2.9],blocks:[[-3.9,-1.9,1.5],[-2.9,-1.6,.9],[-4.9,-1.4,1],[-1.35,-1.1,.45],[1.4,-1.2,1.25],[2.5,-1.2,1.35],[3.6,-1.2,1.25],[5,-.75,.4],[8.6,-3,1.7],[7.2,-2.2,.5],[6.9,1,.65],[-.9,3.5,.9],[.35,3.7,.9],[5.6,3.2,.75],[-1.6,-3,.4]],actors:[["moon",[2.5,.47,-1.15],-6,.92],["tako",[-3.95,.66,-1.75],22,1]],spots:[{id:"moon",n:"Der Mond",p:[2.5,1.7,-.4],r:1.45,w:[.35,.55],v:"Reden",look:()=>e.cool?t(["T","Wieder fast weiß. Mit Fischabdruck.","smug"]):t(["T","Er ist rot. Er dampft. Eine Sonnenbrille macht das nicht besser.","shock"]),use:b,items:m},{id:"tako",n:"Don Tako",p:[-3.9,1.6,-1.4],r:.75,w:[-2.25,.15],v:"Reden",look:()=>t(["T","Ein Krake mit Strohhut und Schnauzbart. Er wischt drei Gläser gleichzeitig mit demselben Lappen.","roll"]),use:f,items:{karte:async()=>{if(!e.liebe)return t(["O","Eine Karte! Für mich? Nein. Nie ist etwas für mich.","sad"]);r("karte"),o("sew"),await i.wait(1),s("liebeskarte"),await t(["O","»Geliebte Tusche! Ich bin ganz Ohr und acht Arme. Dein Don Tako.« Zu direkt?","happy"],["T","Für eine Frau, die Gläser zersingt? Genau richtig.","smug"],["O","Bring sie zu ihr! Schnell! Bevor ich nachdenke!","shock"])},liebeskarte:()=>t(["O","Nicht zurückgeben! Abschicken!","shock"]),brause:()=>t(["O","Prickelpulver? In meinen Cocktails? Das ist verboten! Mach du es. Ich gucke weg.","smug"]),kabeljau:()=>t(["O","Das ist mein Cousin.","shock"],["T","Oh Gott.","shock"],["O","Nein. Doch nicht. Von vorne alle gleich."])}},k([-1.35,1.15,-1.1],[-1,-.1]),{id:"nuss",n:"Kokosnuss",p:[6.35,3.95,-2.1],r:.5,w:[6.3,-1.1],v:"Schütteln",when:()=>!e.nuss,look:()=>t(["T","Eine Kokosnuss. Sie schaut zurück. Sie wartet auf etwas."]),use:async()=>{e.nuss=1,await t(["T","Ich rüttle nur ganz leicht."]),await i.nuss(),await t(["T","Au! Mein Kopf klingt hohl! Oder das war die Nuss!","shock"],["T","Bitte sag, dass es die Nuss war.","cam"])}},{id:"meer",n:"Das Meer",p:[-.3,.4,-5.2],r:.9,w:[-.2,-2.1],v:"Schimpfen",look:()=>t(["T","Das ganze Meer. Es liegt dem Mond zu Füßen wie ein nasser Hund."]),use:async()=>(e.mz=(e.mz||0)+1,e.mz%2?t(["T","Drei Wochen hat man dich zu Hause gesucht!","angry"]).then(async()=>{o("splash"),await t(["T","Komm mir jetzt nicht mit Wellen.","cam"])}):t(["T","Komm. Komm! Bei Fuß!","happy"],["T","Es hört nicht. Es ist aber auch sehr laut.","roll"]))},{id:"tuch",n:"Reservierte Liegen",p:[-.3,.55,3.4],r:.8,w:[-.3,2.4],v:"Hinlegen",look:()=>t(["T","Zwei Handtücher auf zwei Liegen. Darauf ein Zettel: »Besetzt seit 1987«."]),use:async()=>{e.tuch=1,await t(["T","Ich lege mich nur ganz kurz … "]),o("bonk"),i.hopp(),await t(["T","Das Handtuch hat mich gebissen!","shock"],["T","Um diese Liegen ist schon Blut geflossen. Das spürt man.","cam"])}},{id:"burg",n:"Sandburg",p:[5.6,.7,3.2],r:.6,w:[4.7,2.4],v:"Klopfen",look:()=>t(["T","Eine Sandburg mit Zinnen, Fahne und einem winzigen Briefkasten."]),use:async()=>{let D=e.burg=(e.burg||0)+1;return o("step0"),await i.wait(.3),D%3==1?t(["Y","Wer stört?"],["T","Da wohnt jemand!","shock"],["Y","Ja, und zwar zur Miete. Vorsicht mit den Füßen!"]):D%3==2?t(["Y","Die Flut kommt um acht. Ich ziehe um halb neun aus."],["T","Das ist zu spät.","shock"],["Y","Das sage ich auch immer hinterher."]):t(["Y","Kein Interesse! Wir haben schon einen Glauben!"],["T","Ich wollte nur … schon gut.","roll"])}},{id:"paket",n:"Paket",p:[6.9,.45,1],r:.6,w:[5.9,1.3],v:"Klopfen",look:()=>t(["T","Das Paket. Es trägt Sonnenbrille. Es ist angekommen. Wenigstens einer von uns.","smug"]),use:async()=>{let D=e.px=(e.px||0)+1;return o("step0"),await i.wait(.25),o("step0"),D%4==1?t(["T","Wir sind da. Mallorca. Diesmal wirklich.","happy"],["X","Ach. Ich hatte mir das heller vorgestellt."],["T","Soll ich Sie vielleicht mal aufmachen?"],["X","Um Gottes willen! Es zieht!"]):D%4==2?t(["X","Fräulein! Mir ist langweilig!"],["T","Sie sind am Meer."],["X","Das höre ich. Hat es auch etwas Leiseres?"]):D%4==3?t(["X","Wissen Sie, was das Schönste an der Reise war?"],["T","Was denn?"],["X","Der Wald. Der Wolf hat so schön geweint."],["T","Das wird ihn freuen. Oder zerstören.","cam"]):t(["X","Bitte an den Absender zurück. Ich habe zu Hause das Licht angelassen."],["T","Sie sind ein Paket!","angry"],["X","Eben. Portofrei."])},items:{karte:()=>t(["X","Eine Karte! Durch das Loch bitte! Oh. Da bin ja ich drauf."]),cocktail:()=>t(["X","Haben Sie auch einen Strohhalm? Mindestens vierzig Zentimeter."]),kabeljau:()=>t(["X","Ist das die Klimaanlage? Herrlich!"])}},{id:"schild",n:"Schild",p:[-1.6,1.25,-2.95],r:.5,w:[-2,-1.9],v:"Lesen",look:()=>t(["T","»Meer. Bitte Abstand halten.« Es ist nicht klar, für wen das Schild gedacht ist."]),use:()=>t(["T","Das Meer hat es gelesen. Es kommt trotzdem jeden Tag ein bisschen näher.","shock"])},{id:"toLobby",n:"Ins Hotel zur Ebbe",p:[8.4,1.2,-2.7],r:.95,w:[7.5,-1.2],exit:"lobby"}]},lobby:{title:"Hotel zur Ebbe",file:"lobby",music:"lobby",indoor:1,spawn:[-3,.8],from:{strand:[-3.2,.7]},lamps:[[.9,3,-.2],[-2.4,2.4,-1.4],[2.9,1.5,.8]],cam:{p:[.1,2.7,6.6],t:[.1,1.5,-2],fov:41,track:[-.7,.7]},walk:[-3.8,2.7,-.4,2.2],blocks:[[.9,-1,.6],[-.2,-1.1,.6],[2,-1,.6]],actors:[["stelz",[.95,.12,-1.95],-4,1]],spots:[{id:"stelz",n:"Direktorin von Stelz",p:[.95,2,-1.7],r:.62,w:[-.75,.2],v:"Reden",look:()=>t(["T","Ein Flamingo mit Brille, Perlenkette und Klemmbrett. Sie steht auf einem Bein, als wäre das Arbeitsrecht."]),use:E,items:{zollform:()=>t(["G","Fremde Formulare? In meinem Haus? Ich habe eigene, und die sind länger!","angry"]),kabeljau:()=>t(["G","Endlich, der Küchenchef!","happy"],["T","Das ist ein Fisch."],["G","Er wäre der erste mit Erfahrung.","smug"]),zange:()=>t(["G","Legen Sie das weg! Ich habe nur noch dieses eine Bein im Dienst!","shock"]),karte:()=>t(["G","Haben Sie die bezahlt?","angry"],["T","Welche Karte?","cam"])}},{id:"glocke",n:"Klingel",p:[.1,1.32,-.9],r:.3,w:[0,.3],v:"Klingeln",look:()=>t(["T","Eine Tischklingel. »Bitte nur einmal drücken.« Das ist ja quasi eine Einladung.","smug"]),use:async()=>{let D=e.bell=(e.bell||0)+1;if(o("glocke"),D>=3)for(let z=0;z<Math.min(D,6);z++)await i.wait(.16),o("glocke");return i.wobble(),await i.wait(.3),e.ohr?t(["G","Ich höre nichts! Ich bin nicht da! Ich bin ein Strandkorb!","shock"]):D==1?t(["G","Ich stehe direkt vor Ihnen.","angry"],["T","Ich wollte nur sichergehen."]):D==2?t(["G","Einmal genügt!","angry"],["T","Das war ja auch nur einmal. Zweimal.","smug"]):(e.ohr=1,l(),t(["G","Aufhören! Dieser Ton! Das war die Pausenklingel im Theater! Direkt bevor sie mit Obst geworfen haben!","shock"],["T","Sie steckt den Kopf unter den Flügel. Jetzt oder nie.","cam"]))}},{id:"karten",n:"Ansichtskarten",p:[-1.25,1.25,-1.8],r:.55,w:[-1.2,-.2],v:"Nehmen",look:()=>t(["T","Ansichtskarten. Auf allen ist das Hotel zu sehen. Auf keiner von vorn.","smug"]),use:async()=>{if(i.dreh(),o("crank"),h("karte")||e.karte)return t(["T","Eine reicht. Ich kenne nicht so viele Leute, die ich beneiden lassen will.","roll"]);if(!e.ohr)return t(["G","Karten nur für Gäste! Ich sehe alles!","angry"],["T","Wenn sie doch nur mal kurz abgelenkt wäre. Oder taub.","cam"]);e.karte=1,s("karte"),await t(["T","Eine Ansichtskarte. Ich nenne das Mitbringsel. Vor Gericht nenne ich es anders.","smug"])}},{id:"aufzug",n:"Aufzug",p:[-2.95,1.4,-3.1],r:.8,w:[-2.6,-.2],v:"Drücken",look:()=>t(["T","»Kaputt seit der Eröffnung.« Das ist wenigstens Beständigkeit."]),use:async()=>{let D=e.lift=(e.lift||0)+1;return o("glocke"),await i.wait(.5),D%2?t(["Y","Sie haben den Aufzug gerufen. Er möchte das nicht."],["T","Er redet!","shock"],["Y","Bitte benutzen Sie die Treppe. Es gibt keine."]):t(["Y","Ihre Position in der Warteschlange ist: hoffnungslos."],["T","Kenne ich. So heißt bei uns die Behörde.","roll"])}},{id:"fisch",n:"Aquarium",p:[3,1.35,.4],r:.55,w:[2.3,.7],v:"Klopfen",look:()=>t(["T","Ein Fisch im Glas mit Blick aufs Meer. Das ist entweder Luxus oder Grausamkeit."]),use:async()=>{i.fisch(),o("blubber"),await t(["T","Blinzelt der? Er blinzelt. Einmal kurz, einmal lang.","shock"],["G","Das ist Herr Brenner, Zimmer zwölf. Er hat Halbpension.","smug"],["T","Er buchstabiert Hilfe.","cam"])},items:{kabeljau:()=>t(["T","Ich zeige ihm das lieber nicht. Er hat es schon schwer genug.","sad"])}},{id:"schluessel",n:"Schlüsselbrett",p:[2.1,2.6,-3.15],r:.65,w:[2,.2],v:"Zählen",look:()=>t(["T","Achtzehn Haken, ein Schlüssel. »Zimmer frei: Nein.«"]),use:()=>t(["T","Ein Schlüssel für alle Zimmer. Entweder Generalschlüssel oder ein sehr geselliges Hotel.","smug"],["G","Man lernt sich kennen!","happy"])},{id:"fenster",n:"Fenster",p:[-.6,2.6,-3.2],r:.6,w:[-.5,-.1],v:"Öffnen",look:()=>t(["T","Meerblick. Man sieht das Meer. Und das Meer sieht einen."]),use:()=>t(["T","Aufgemalt. Der Meerblick ist aufgemalt. Dabei liegt das Meer direkt daneben!","shock"],["G","Das echte ist im Zuschlag nicht enthalten.","smug"])},{id:"toStrand",n:"Zurück an den Strand",p:[-3.95,1.1,.6],r:.75,w:[-3.4,.7],exit:"strand"}]},harbor:{title:"Hafen von Quallenau",file:"harbor",music:"hafennacht",spawn:[1.6,-.9],from:{},dark:.92,kaese:1,rohr:[-.95,-1,0],cam:{p:[1.6,4.5,12.2],t:[1.6,1.6,-2.2],fov:37,track:[-2.6,3.4]},walk:[-2.15,10.2,-4.1,4.2],blocks:[[2,-2.8,1.15],[3.2,-2.9,1.15],[6.1,-.75,.95],[4.85,-3.5,.75],[.6,-3.35,.8],[10.2,-2.8,2.5],[9.2,2.1,.75],[-1.2,3.4,.45],[7.6,1.2,.25],[-1.75,-4.7,.3],[4.9,-3.3,.3],[-.95,-1,.45],[5.9,2.2,.5]],actors:[["tusche",[-4.6,-1.38,1.5],62,1],["falter",[5.9,0,2.2],-50,1]],spots:[{id:"tusche",n:"Fräulein Tusche",p:[-4.6,-.7,1.5],r:.85,w:[-1.9,1.7],v:"Reden",look:()=>t(["K","Fräulein Tusche. Unangemeldete Kunst. Ich drücke seit Wochen ein Auge zu. Es ist das mit dem Monokel."]),use:async()=>{e.tk||(e.tk=1,await t(["K","Fräulein Tusche. Ihre Pfütze ist kleiner geworden.","sad"],["D","Und mein Publikum auch! Gestern hat ein Stein gegähnt!","angry"])),await a([{t:"Haben Sie noch Requisiten von früher?",w:()=>!h("brause")&&!e.tuscheOk,f:()=>t(["D","Eine Tüte Prickelpulver, für den großen Auftritt mit Blasen! Aber wozu? Niemand schreibt mir. Niemand liebt mich.","sad"],["K","Ich könnte Ihnen einen Bescheid schicken."],["D","Raus aus meiner Pfütze!","angry"])},{t:"[Dienstlich mitfühlen]",w:()=>!e.rudeKT,f:async()=>{e.rudeKT=1,await t(["K","Ihr Gesang wurde heute elfmal gemeldet. Achtmal als Unfall.","smug"],["D","Und dreimal?","shock"],["K","Das war ich. Ich wollte eine Zugabe.","sad"],["D","Ach, Knips!","happy"])}},{t:"Ich gehe wieder auf Posten.",end:1,f:()=>t(["D","Geh, du Mann aus Panzer und Papier!"])}])},items:{liebeskarte:async()=>{r("liebeskarte"),e.tuscheOk=1,await t(["K","Post für Sie. Ich habe sie nicht gelesen. Die Rechtschreibung ist gut."],["D","»Ich bin ganz Ohr und acht Arme.« Acht! Er hat acht!","shock"]),o("aria"),i.emo("tusche","happy"),await i.wait(1.6),s("brause"),await t(["D","Nimm das Prickelpulver, Knips! Nimm alles! Ich brauche keine Blasen mehr, ich habe Schmetterlinge!","happy"],["K","Lebende Tiere sind anzumelden.","cam"])},karte:()=>t(["D","Eine leere Karte. Wie mein Briefkasten. Wie mein Leben.","sad"]),kabeljau:()=>t(["D","Der saß früher in der ersten Reihe!","shock"]),cocktail:()=>t(["D","Mit Schirmchen! Man denkt noch an mich! Aber nein, ich singe nüchtern. Leider.","smug"])}},{id:"falter",n:"Frau Falter",p:[5.9,1.3,2.2],r:.7,w:[4.7,2],v:"Reden",look:()=>t(["K","Frau Falter vom Fundbüro. Sie starrt seit Tagen den Käse an. Ohne zu blinzeln."]),use:async()=>{let D=e.fk=(e.fk||0)+1;return D%3==1?t(["F","Er ist so rund. Und er riecht. Ein Licht, das riecht, Herr Knips!","happy"],["K","Er tropft auf mein Dach.","angry"],["F","Er weint. Ich weine auch."]):D%3==2?t(["F","Gestern bin ich hochgeflogen und habe abgebissen.","sad"],["K","Sie haben den Mond gegessen?","shock"],["F","Nur den Rand. Er schmeckt nach Pilz."]):t(["K","Haben Sie im Fundbüro etwas gegen tropfende Himmelskörper?"],["F","Einen Regenschirm. Er gehört aber einem Knirps."],["K","Dann warten wir, bis er wächst.","smug"])},items:{kabeljau:()=>t(["F","Kalt! Und er leuchtet nicht! Wozu ist er dann gut?","shock"])}},{id:"kiste",n:"Beschlagnahmte Kiste",p:[.6,.6,-3.3],r:.6,w:[.7,-2],v:"Öffnen",look:()=>t(["K","Beschlagnahmte Ware. Ein tiefgekühlter Kabeljau. Empfänger: »Der Mond, wo immer er gerade ist«."]),use:async()=>h("kabeljau")||e.fisch?t(["K","Leer. Nur noch Reif und Reue.","sad"]):t(["K","Halt! Ohne unterschriebenes Formular 44 c darf ich nicht einmal mich selbst hineinlassen!","angry"],["K","Ich bin sehr streng mit mir. Es ist kaum auszuhalten.","sad"]),items:{zollform:()=>t(["K","Da fehlt die Unterschrift vom Empfänger. Und der Empfänger liegt am Strand.","angry"]),zange:()=>t(["K","Aufbrechen? Meine eigene Kiste? Dann müsste ich mich festnehmen!","shock"]),zollok:async()=>{r("zollok"),e.fisch=1,o("stamp"),await i.wait(.6),o("crash",.5),s("kabeljau"),await t(["K","Geprüft! Genehmigt! Freigegeben! Oh, wie das kribbelt!","happy"],["K","Ein Kabeljau, minus zwanzig Grad. Er klebt an meiner Schere. Bitte. Schnell. Rohrpost.","shock"])}}},{id:"huette",n:"Zollhäuschen",p:[2.7,1.5,-3],r:.95,w:[2.5,-1.3],v:"Kramen",look:()=>t(["K","Mein Zollhäuschen. Zwei Quadratmeter Ordnung in einer Welt voller Schlamm.","happy"]),use:async()=>!h("zollform")&&!h("zollok")&&!e.fisch?(o("take"),s("zollform"),t(["K","Schublade eins: Formular 44 c, Freigabe von Tiefkühlgut an Himmelskörper. Ich wusste, dieser Tag kommt.","happy"])):!h("zange")&&!e.cut?(s("zange"),t(["K","Schublade zwei: die Zollzange. Schneidet Ketten, Draht und jede Ausrede.","smug"])):t(["K","Schublade drei: mein Pausenbrot von 1994. Es ist inzwischen Beweismaterial.","cam"])},k([-.95,1.15,-1],[-.2,-.1]),{id:"himmel",n:"Der Käse am Himmel",p:[-1.6,6.1,-9],r:1.3,w:[-.6,-.6],v:"Verwarnen",look:()=>t(["K","Ein Käse. Am Himmel. Ohne Fluggenehmigung. Ich habe ihm drei Bescheide geschickt."]),use:async()=>{await t(["K","Sie da oben! Sie hängen im Halteverbot!","angry"]),await i.tropf(),await t(["K","Er hat mich angetropft. Das ist Widerstand gegen die Staatsgewalt.","shock"],["K","Schmeckt gut.","cam"])}},{id:"boat",n:"Die gestrandete Grätje",p:[-5.6,-.7,-1.6],r:.8,w:[-2,-.9],v:"Klopfen",look:()=>t(["K","Die Grätje. Parkt seit Wochen schief. Ich habe ihr Knöllchen an den Bug genagelt."]),use:()=>t(["K","Aufmachen! Zoll! Nichts. Die letzten vierzig Male auch nicht. Man gibt ja nicht auf.","sad"])},{id:"houses",n:"Schiefe Häuser",p:[3.2,3.9,-5],r:.9,w:[4.1,-2],v:"Klingeln",look:()=>t(["K","Statisch ist das nicht genehmigungsfähig. Statisch ist hier niemand genehmigungsfähig."]),use:async()=>{let D=e.kr=(e.kr||0)+1;return o("take"),await i.wait(.4),D%2?t(["K","Zoll! Haben Sie etwas anzumelden?"],["Y","Ja! Bedenken!"],["K","Endlich mal ein ehrlicher Bürger.","happy"]):t(["Y","Ist der Mond jetzt aus Käse?"],["K","Vorübergehend."],["Y","Dann esse ich mein Brot heute draußen."])}}]}}}}Object.assign(Fl,am);Object.assign(li,ld);Object.assign(Fl,im);Object.assign(li,sm);var J=i=>document.getElementById(i),cn=(i,e,t)=>new I(i,e,t),jt=(i,e,t)=>Math.min(t,Math.max(e,i)),ct=(i,e,t)=>i+(e-i)*t,da="mondstreik1",Hn={get(){try{return JSON.parse(localStorage.getItem(da))}catch{return null}},set(i){try{localStorage.setItem(da,JSON.stringify(i))}catch{}},cfg(i){try{return i&&localStorage.setItem(da+"cfg",JSON.stringify(i)),JSON.parse(localStorage.getItem(da+"cfg"))}catch{return null}}},Pn=/test/.test(location.search),it=Object.assign({v:1,m:.55,s:.7,q:"auto",fps:!1,px:!1},Hn.cfg()),Gt=0,an=0,Cm=()=>{let i="";try{let e=document.createElement("canvas").getContext("webgl"),t=e.getExtension("WEBGL_debug_renderer_info");i=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):"",e.getExtension("WEBGL_lose_context")?.loseContext()}catch{}return/swiftshader|llvmpipe|basic render|software/i.test(i)?0:/HD Graphics|GMA|Mali-[4T]|Adreno \(TM\) [345]\d\d|PowerVR/i.test(i)?1:/Intel|UHD|Iris|Vega|Radeon\(TM\) Graphics|Mali|Adreno/i.test(i)||matchMedia("(pointer:coarse)").matches||(navigator.hardwareConcurrency||8)<=4?2:3},je=it.q=="auto"?it.aq??Cm():+it.q,Ms=1,ut=new uo({canvas:J("c"),antialias:je==2||je==1,powerPreference:"high-performance"});ut.shadowMap.enabled=!0;ut.shadowMap.type=wc;ut.toneMapping=Zs;ut.toneMappingExposure=1.12;var Re=new fs,tt=new Wt(38,1,.1,260);Re.fog=new za("#b8627c",.018);var ui=new $r("#ffb9a8","#5a3a78",1.5),Ht=new ji("#ffc3a0",2.2);Ht.castShadow=!0;Ht.shadow.mapSize.set(2048,2048);Ht.shadow.bias=-6e-4;Ht.shadow.normalBias=.03;Object.assign(Ht.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:45});var yo=new ji("#8fe3cb",1.1);Re.add(ui,Ht,Ht.target,yo,yo.target);var wd=[...Array(4)].map(()=>{let i=new Ys("#ffa868",0,9,1.7);return Re.add(i),i}),di={v:0},Sd=new qt(512,256,{depthBuffer:!1,wrapS:_i}),Im={t:{value:0}},Td=new fs,Wl=new ri(-1,1,1,-1,0,1);Td.add(new at(new Un(2,2),new Tt({depthTest:!1,depthWrite:!1,uniforms:Im,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=0.,b=.5;for(int i=0;i<5;i++){a+=b*ns(p);p=p*2.03+7.;b*=.5;}return a;}
void main(){vec2 a=vec2((u.x-.5)*6.2832,u.y*.8-.05);gl_FragColor=vec4(fb(vec2(a.x*2.2+t*.006,a.y*9.-t*.004)+fb(vec2(a.x*3.,a.y*6.+t*.01))*1.4));}`})));var Kl=1e9;function sy(){if(++Kl<(je>2?6:je>1?20:240))return;Kl=0,Im.t.value=$e;let i=ut.getRenderTarget();ut.setRenderTarget(Sd),ut.render(Td,Wl),ut.setRenderTarget(i)}var ns=new at(new Xs(200,24,16),new Tt({side:tn,depthWrite:!1,fog:!1,uniforms:{t:{value:0},n:{value:0},b:{value:0},cl:{value:Sd.texture}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float t,n,b;uniform sampler2D cl;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
void main(){vec3 D=normalize(d);float y=D.y;vec2 a=vec2(atan(D.x,-D.z),y);
vec3 du=mix(vec3(1.,.40,.10),vec3(.72,.10,.36),smoothstep(-.02,.13,y));du=mix(du,vec3(.17,.06,.50),smoothstep(.07,.30,y));du=mix(du,vec3(.03,.03,.22),smoothstep(.26,.72,y));
vec3 ni=mix(vec3(.10,.33,.38),vec3(.06,.13,.28),smoothstep(0.,.25,y));ni=mix(ni,vec3(.03,.03,.11),smoothstep(.2,.8,y));
vec3 da=mix(vec3(1.,.46,.24),vec3(.92,.60,.38),smoothstep(-.02,.05,y));da=mix(da,vec3(.10,.50,.62),smoothstep(.03,.17,y));da=mix(da,vec3(.02,.16,.52),smoothstep(.15,.55,y));
vec3 c=mix(mix(du,da,b),ni,n);float w=texture2D(cl,vec2(a.x/6.2832+.5,(y+.05)/.8)).r;
float k=smoothstep(.45,.82,w)*smoothstep(-.02,.1,y)*(1.-smoothstep(.35,.7,y));
c=mix(c,mix(vec3(1.,.38,.45),vec3(.30,.55,.56),n)*mix(vec3(1.),vec3(1.2,2.1,1.9),b)*mix(1.,.62,smoothstep(.05,.4,y)),k*.55);
if(y>.1&&b<.5){vec2 g=vec2(a.x*46.,y*60.),ig=floor(g);float s=h(ig);if(s>.86){vec2 o=vec2(h(ig+3.1),h(ig+7.7))*.7+.15;c+=smoothstep(.13*fract(s*77.)+.03,.0,length(fract(g)-o))*(.6+.4*sin(t*2.+s*99.))*vec3(1.,.93,.82)*smoothstep(.12,.5,y)*(1.-k);}}
c*=mix(mix(.80,1.,b),1.,n);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));ns.renderOrder=5;Re.add(ns);var mr=new Pl(ut,new qt(4,4,{type:yn,samples:4})),km=new ua(new xe(400,300),.42,.7,.86);mr.addPass(new Dl(Re,tt));mr.addPass(km);mr.addPass(new Ll);var ry=236,eh=new qt(4,4,{type:yn,minFilter:Xt,magFilter:Xt}),Ed=new fs;Ed.add(new at(new Un(2,2),new Tt({depthTest:!1,depthWrite:!1,uniforms:{m:{value:eh.texture}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D m;
float by(vec2 p){vec2 a=mod(floor(p),4.);float x=a.x,y=a.y;float q=mod(x+y*2.,4.);return (mod(x*2.+y*3.,4.)*4.+mod(q*1.+floor(x*.5)+floor(y*.5)*2.,4.)+.5)/16.;}
void main(){gl_FragColor=vec4(texture2D(m,u).rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
vec3 c=gl_FragColor.rgb;float l=dot(c,vec3(.3,.55,.15));c=clamp((l+(c-l)*1.28-.5)*1.1+.5,0.,1.);const float L=8.;gl_FragColor=vec4(floor(c*L+by(gl_FragCoord.xy))/L,1.);}`})));var Rs=innerHeight;function ga(){let i=innerWidth,e=Rs=innerHeight-(an&&!Gt?J("bar").offsetHeight:0);J("c").style.height=e+"px",J("c").classList.toggle("px",!!it.px);let t=it.px?ry/e:Pn&&!window.PR?1:Math.min(devicePixelRatio,[.7,1,1.25,1.75][je])*Ms;ut.setPixelRatio(t),ut.setSize(i,e,!1),it.px&&eh.setSize(Math.floor(i*t),Math.floor(e*t)),je>2&&!it.px&&(mr.setPixelRatio(t),mr.setSize(i,e),km.setSize(i*t/2,e*t/2)),tt.aspect=i/e,tt.updateProjectionMatrix()}addEventListener("resize",ga);var Hl=new Map,Ad=i=>{if(!i.isMeshStandardMaterial)return i;if(!Hl.has(i)){let e=new Za({vertexColors:!0,side:i.side,emissive:i.emissive,emissiveIntensity:i.emissiveIntensity,fog:i.fog});Hl.set(i,e)}return Hl.get(i)},gr=i=>i.traverse(e=>{!e.isMesh||!e.material||e.userData.keep||(e.userData.hi??=e.material,e.userData.hi.isMeshStandardMaterial&&(e.material=je<2?Ad(e.userData.hi):e.userData.hi))}),Xl=[];function ay(i){let e=new at(new Un(1,1),new Pt({map:Mo(),color:"#1a0b26",transparent:!0,opacity:.55,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.userData.keep=1,e.a=i,Xl.push(e),Re.add(e)}var hd,Mo=()=>{if(hd)return hd;let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);return t.addColorStop(0,"#fff"),t.addColorStop(.5,"#fffa"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.fillRect(0,0,64,64),hd=new si(i)};function wo(){Zm.value=je<2?1:0,Ht.castShadow=je>1;let i=je>2?2048:1024;Ht.shadow.mapSize.x!=i&&(Ht.shadow.mapSize.set(i,i),Ht.shadow.map?.dispose(),Ht.shadow.map=null),ut.shadowMap.autoUpdate=je>2,ut.shadowMap.needsUpdate=!0,wd.forEach((e,t)=>e.visible=je>1||t<2),yo.visible=je>1,Re.traverse(e=>{e.userData.ink&&(e.visible=je>0)}),Kl=1e9,gr(Re),To.visible=je>0,Lt&&typeof Yl=="function"&&(Yl(Lt),Km(Lt)),ga()}var ss=new vi({vertexColors:!0,roughness:.82}),Cs=ss.clone();for(let[i,e]of[[ss,0],[Cs,1]])i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
vWP=${e?"position*2.2":"(modelMatrix*vec4(position,1.)).xyz"};`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;float hh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float nn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float b1=nn(vWP*vec3(3.,9.,3.)),b2=nn(vWP*vec3(17.,40.,17.));diffuseColor.rgb*=.86+.2*b1+.1*b2;`).replace("#include <opaque_fragment>",`float rm=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);outgoingLight+=diffuseColor.rgb*rm*${e?"vec3(1.1,.75,.7)":"vec3(.22,.16,.2)"};
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"p"+e;var Pm=new Pt({vertexColors:!0,color:new oe(1.5,1.35,1.2)}),Dm=i=>{let e=new Pt({color:"#160a2c",side:tn});return e.onBeforeCompile=t=>t.vertexShader=t.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position+normalize(normal)*"+i+";"),e.customProgramCacheKey=()=>"ink"+i,e},oy=Dm(".011"),cy=Dm(".028"),Ft=new(window.AudioContext||window.webkitAudioContext),Ts={};for(let i of["v","m","s"])Ts[i]=Ft.createGain(),Ts[i].gain.value=it[i],Ts[i].connect(Ft.destination);var th=Ft.createAnalyser();th.fftSize=512;th.connect(Ts.v);var cm=new Uint8Array(256),ly={},nh=i=>ly[i]??=fetch(i).then(e=>e.ok?e.arrayBuffer():Promise.reject(i)).then(e=>Ft.decodeAudioData(e)).catch(()=>null),hy=i=>{let e=5381;for(let t of i)e=(Math.imul(e,33)^t.codePointAt(0))>>>0;return e.toString(16)},Lm={O:"tako",G:"stelz",W:"wolf",B:"biber",Q:"frosch",P:"pilze",Y:"tuer",X:"paket",T:"tilda",K:"knips",D:"tusche",F:"falter",M:"mond"},uy={},lm,Fm=i=>uy[i]??=fetch(`audio/stimme-${Lm[i]}.mp3`).then(e=>e.arrayBuffer());async function dy(i){try{lm??=fetch("voices.json").then(s=>s.json());let[e,t,n]=(await lm)[i];return await Ft.decodeAudioData((await Fm(e)).slice(t,t+n))}catch{return null}}async function Ue(i,e=1){let t=await nh(`audio/${i}.mp3`);if(!t)return;let n=Ft.createBufferSource(),s=Ft.createGain();return s.gain.value=e,n.buffer=t,n.connect(s).connect(Ts.s),n.start(),n}var In={};async function Is(i,e=!0){if(In.n==i)return;let t=In;if(In={n:i},t.g&&(t.g.gain.setTargetAtTime(0,Ft.currentTime,.5),setTimeout(()=>t.s.stop(),2500)),!i)return;let n=In,s=await nh(`audio/${i}.mp3`);!s||In!=n||(n.s=Ft.createBufferSource(),n.g=Ft.createGain(),n.s.buffer=s,n.s.loop=e,n.g.gain.value=0,n.g.gain.setTargetAtTime(1,Ft.currentTime,.6),n.s.connect(n.g).connect(Ts.m),n.s.start())}var Ul={},hm=()=>fi.scenes[Lt]?.amb||(Lt=="wald"?"nacht":"wind");async function fy(i){let e=i?hm():null;for(let r in Ul)Ul[r].gain.setTargetAtTime(r==e?.5:0,Ft.currentTime,.7);if(!e||Ul[e])return;let t=Ul[e]=Ft.createGain();t.gain.value=0,t.connect(Ts.s);let n=await nh(`audio/${e}.mp3`);if(!n)return;let s=Ft.createBufferSource();s.buffer=n,s.loop=!0,s.connect(t),s.start(),t.gain.setTargetAtTime(hm()==e&&!xt?.d.indoor?.5:0,Ft.currentTime,.7)}var py=new Rl().setMeshoptDecoder(Xp),ln={},um=typeof Ut>"u"?{}:Ut,Nm={},dm={},ql=null;async function my(i){let e=await fetch(`models/${i}.json`);if(!e.ok)throw Error("Modell "+i);if(!e.body||!ql)return e.text();let t=e.body.getReader(),n=new TextDecoder,s="",r=0;for(;;){let{done:a,value:o}=await t.read();if(a)return s;s+=n.decode(o,{stream:!0}),Nm[i]=r+=o.length,ql?.()}}var gy=i=>{let e=i.indexOf('"',6)+1,t=i.slice(e,i.lastIndexOf('"'));if(Uint8Array.fromBase64)return Uint8Array.fromBase64(t);let n=atob(t),s=new Uint8Array(n.length);for(let r=0;r<n.length;r++)s[r]=n.charCodeAt(r);return s},Ci=i=>dm[i]??=by(i).catch(e=>{throw delete dm[i],e});async function by(i){let e=(await py.parseAsync(gy(await my(i)).buffer,"")).scene,t=["tilda","knips","tusche","falter","moon","gull","wolf","biber","frosch","tako","stelz","mondzeug"].includes(i);if(e.P={},e.traverse(n=>{if(e.P[n.name]=n,n.isMesh){let s=n.material.name=="Glow";n.material=s?Pm:t?Cs:ss,n.castShadow=!s,n.receiveShadow=!s,s||xy(n.geometry)}}),t){let n=[];e.traverse(s=>{s.isMesh&&n.push(s)});for(let s of n){if(/Lid|mouth|lashes|monocle|strick|spiegel|hut|brille|band/.test(s.name))continue;let r=new at(s.geometry,i=="moon"?cy:oy);r.userData.keep=r.userData.ink=1,r.castShadow=!1,s.add(r)}}return ln[i]=e}function xy(i){let e=i.attributes.color;if(!e||i.viv)return;i.viv=1;let t=e.data?.array||e.array,n=e.data?.stride||e.itemSize,s=e.offset||0,r=e.normalized?t instanceof Uint8Array?255:65535:1,a=e.count,o=r>1?.5:0;for(let c=0,l=s;c<a;c++,l+=n)for(let u=t[l],h=t[l+1],d=t[l+2],p=(u*.3+h*.55+d*.15)*-.42,g=0;g<3;g++){let b=((g?g>1?d:h:u)*1.42+p)*1.04+o;t[l+g]=b<0?0:b>r?r:b}e.needsUpdate=!0}var Pe={},ks=(i,e,t)=>({id:i,g:e,P:e.P,talk:0,blink:Math.random()*4,ph:Math.random()*9,look:0,rate:t}),q,is,Rd,So={};async function _y(){if(!/icons/.test(location.search)){So=await(await fetch("icons.json")).json();return}let i=await Ci("items"),e=await Ci("items2"),t=await Ci("items3"),n=new uo({alpha:!0,antialias:!0});n.setSize(144,144),n.toneMapping=Zs;let s=new fs,r=new Wt(24,1,.1,20);s.add(new $r("#fff4e8","#7a5a98",2.6));let a=new ji("#ffe0c0",3.2);a.position.set(2,3,3),s.add(a);for(let o of[...i.children,...e.children,...t.children]){if(!li[o.name])continue;s.add(o),o.rotation.set(0,-.45,0);let c=new vn().setFromObject(o),l=c.getCenter(cn()),u=c.getSize(cn()).length();r.position.set(l.x,l.y+u*.5,l.z+u*1.62),r.lookAt(l),n.render(s,r),So[o.name]=n.domElement.toDataURL("image/webp",.9),s.remove(o)}n.dispose(),n.forceContextLoss()}var Ie={},Zn=[],Lt=null,xt=null,Te=0,yt=null,hr=null,Ii=null,mi=()=>{an&&br(),an&&!Gt&&Hn.set({ch:wn,F:{...Ie},inv:[...Zn],s:Lt,p:[q.g.position.x,q.g.position.z]})},Mn=i=>new Promise(e=>setTimeout(e,(Pn?.02:1)*i*1e3)),vy={angry:{br:-.05,lid:.3,hx:.26,sh:1,sq:-.07,es:.12,mo:.7,mw:.35,sym:"puff",arm:[-1.9,.35,-.5,-.75],os:.55,of:19},shock:{br:.12,es:.85,hx:-.22,hop:1.3,sq:.17,mo:2.6,sym:"!",arm:[-.35,2.35,-.35,-2.35],os:.16,of:34},smug:{br:.07,lid:.52,hz:.3,hx:-.14,mw:.5,sq:.03,arm:[-.1,.75,-2.15,.42],os:.05,of:2},roll:{br:.08,ex:-1.05,lid:.12,hz:-.34,hx:-.16,es:.18,sq:-.04,arm:[-.55,1.15,-.55,-1.15],os:.06,of:3},sad:{br:.075,lid:.5,hx:.5,hz:.12,sq:-.16,es:.14,mw:-.3,arm:[-.25,-.05,-.25,.05],os:.03,of:1.5},happy:{br:.09,es:.32,hop:1,hz:.1,sq:.06,mo:1.3,mw:.6,arm:[-.2,2.6,-.2,-2.6],os:.4,of:11},cam:{br:-.012,lid:.5,sq:-.05,mw:-.2,sym:"…",arm:[-.95,.95,-.95,-.95],os:.04,of:2}},yy=[[-1.55,.12,.1,-.1,.18,5],[-.9,.5,-.9,-.5,.35,6],[-.1,.8,-1.3,-.15,.3,4.5],[-2.3,.25,-.3,-.7,.2,7]],My={tilda:.058,knips:.098,tusche:.102,falter:.091,moon:.275,wolf:.069,biber:.078,frosch:.089,tako:.109,stelz:.065},ih={tilda:2,knips:1.7,tusche:1.35,falter:2.25,moon:3.7,wolf:2.05,biber:1.85,frosch:.95,tako:1.65,stelz:2.45},ud={};function wy(i){if(ud[i])return ud[i];let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");if(t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",i=="puff"){t.fillStyle="#fff0dc";for(let[n,s,r]of[[42,74,22],[68,58,28],[92,76,20]])t.beginPath(),t.arc(n,s,r,0,7),t.fill()}else t.font="700 104px Georgia,serif",t.lineWidth=16,t.strokeStyle="#2a1736",t.strokeText(i,64,i=="…"?44:66),t.fillStyle=i=="!"?"#ff8a6e":"#fff0dc",t.fillText(i,64,i=="…"?44:66);return ud[i]=new si(e)}function Um(i,e){let t=new ms(new Vi({map:wy(e),transparent:!0,depthTest:!1}));t.userData.keep=1;let n=i.id=="moon"?1.1:.5;Re.add(t),nt(1.1,s=>{let r=Math.min(1,s*7),a=1+.35*Math.sin(Math.min(1,s*5)*Math.PI);t.scale.setScalar(n*r*a),t.position.copy(i.g.position),t.position.y+=ih[i.id]*i.g.scale.x+.12+s*.12+(Ie.gull&&i.id=="tilda"?.45:0),t.material.opacity=s>.75?(1-s)*4:1}).then(()=>Re.remove(t))}function nn(i,e){i.E=vy[e]||{},i.E.hop&&(i.hop=i.E.hop),i.E.sym&&Um(i,i.E.sym)}var fm={O:"tako",G:"stelz",W:"wolf",B:"biber",Q:"frosch",T:"tilda",K:"knips",D:"tusche",F:"falter",M:"moon"},Sy={T:"#a5f0da",K:"#ffb3a0",D:"#f3b8e6",F:"#ffe0a8",M:"#fff6d8",X:"#d8c0ae",Y:"#b9c8ff",W:"#c9d2ff",B:"#ffcf9a",Q:"#c4f08a",P:"#8ff5e0",O:"#ffc27a",G:"#ffa8c8"},Ty=i=>q&&q.id==fm[i]?q:Pe[fm[i]];async function Qt(...i){Te++;for(let[e,t,n]of i){let s=Ty(e);J("sub").hidden=!1,J("sub").innerHTML="";let r=document.createElement("b");r.textContent=Fl[e],J("sub").style.color=Sy[e],J("sub").append(r,t),J("sub").dataset.w=e,J("sub").classList.toggle("x",e=="X"||e=="Y"),zm=s,Bm(),s&&(pa=s,s.talk=1,nn(s,n),n=="shock"&&$e-pm>14?(pm=$e,Ue("tusch",.55)):n=="cam"&&$e-mm>40?(mm=$e,Ue("womp",.35)):gm[n]&&$e-bm>7&&(bm=$e,Ue(gm[n],.32)),n=="cam"||n=="shock"||n=="angry"&&t.length<70?(_o=n=="angry"?.6:1,cr=s):_o=0,s.gest=(t.length*7+t.charCodeAt(3))%4,n=="cam"&&(s.back=s.g.rotation.y,s.want=Math.atan2(tt.position.x-s.g.position.x,tt.position.z-s.g.position.z))),s&&s!=q&&Lt&&!Gt&&Eo(q,s.g.position),In.g&&In.g.gain.setTargetAtTime(.45,Ft.currentTime,.15);let a=Pn?null:await Promise.race([dy(hy(e+t)),Mn(2.5).then(()=>null)]),o;await new Promise(c=>{let l,u=()=>{clearTimeout(l),Ii=null;try{o?.stop()}catch{}c()};a&&Ft.state=="running"?(o=Ft.createBufferSource(),o.buffer=a,o.connect(th),o.start(),l=setTimeout(u,a.duration*1e3+280)):l=setTimeout(u,Pn?5:900+t.length*58),Ii=u,Pn&&Om.push(e+": "+t)}),s&&(s.talk=0,n=="cam"&&await Mn(.45),nn(s,null),n=="cam"&&s.back!=null&&!Gt&&(s.want=s.back)),pa=null}_o=0,J("sub").hidden=!0,In.g&&In.g.gain.setTargetAtTime(1,Ft.currentTime,.5),Te--}var pa=null,zm=null,pm=-99,mm=-99,Om=[],Ey={strand:"sand",wald:"gras",office:"holz",tower:"holz",praxis:"holz"},gm={shock:"boing",angry:"grummel",happy:"kling",roll:"pfeif",smug:"wusch"},Ay={harbor:["horn","knarz","gull"],tower:["horn","knarz"],wald:["knack","knack"],strand:["gull","splash"],lobby:["tick","tick"],office:["tick","knarz"],praxis:["tick"]},bm=-9,xm=9;function Bm(){let i=J("sub");if(i.hidden)return;let e,t=zm;t&&!(Gt&&Lt=="harbor"&&t.id=="moon")?(e=cn().copy(t.g.position),e.y+=ih[t.id]*t.g.scale.y+(Ie.gull&&t.id=="tilda"?.5:.1),e=As([e.x,e.y,e.z])):e=i.dataset.w=="P"?As([2.6,1.15,2.9]):Gt?[innerWidth/2,Rs*.52]:As(Lt=="wald"?[3.4,1.2,-2]:Lt=="strand"?ma>6?[6.9,1.3,1]:[5.6,1.5,3.2]:Lt=="lobby"?[-2.9,2.9,-3]:wn==3&&Lt=="harbor"?[3.2,4.2,-4.6]:[.6,1.6,-3.3]);let n=i.offsetWidth/2+10,s=i.offsetHeight;i.style.left=jt(e[0],n,innerWidth-n)+"px",i.style.top=jt(e[1]-s,innerWidth<700?64:14,Rs-s-8)+"px"}function Cd(i){return new Promise(e=>{let t=J("ask");t.innerHTML="";for(let n of i){let s=document.createElement("button");s.textContent=n.t,s.onclick=()=>{t.hidden=!0,Ue("click"),e(n)},t.append(s)}t.hidden=!1,Xe()})}async function Ry(i){Te++;try{for(;;){let e=await Cd(i.filter(t=>!t.w||t.w()));if(await e.f?.(),e.end)break}}finally{Te--,Xe()}}async function Cy(i){Te++;try{return await Cd(i)}finally{Te--,Xe()}}async function Iy(i){for(;;){let e=await Cd(i);if(e.ok)return;await Qt(e.l)}}var Hm=i=>Zn.includes(i),ky=i=>{Hm(i)||Zn.push(i),i!="needle"&&Ue("take",.8),pi(i),mi()},Gm=i=>{Zn=Zn.filter(e=>e!=i),yt==i&&(yt=null),pi(),mi()},Py=(i,e,t)=>{let n=t?Pe[t]?.P[i]:i=="moonblanket"?Vm():xt?.g.P[i];n&&(n.visible=!!e)},Cn;function Vm(){if(Cn)return Cn;let i=Pe.moon;if(!i)return;let e=new Xs(1.72,44,26,0,Math.PI*2,0,Math.PI*.6),t=e.attributes.position,n=[],s=["#f4e3cd","#e8d0ba","#f2705c","#f4e3cd","#59c2ab","#f4e3cd","#d978a8"].map(r=>new oe(r));for(let r=0;r<t.count;r++){let a=t.getX(r),o=t.getY(r),c=t.getZ(r),l=Math.atan2(a,c),u=1+.02*Math.sin(l*14)*(1.2-o/1.7);t.setXYZ(r,a*u,o*u,c*u);let h=s[(Math.floor(l*3.2+20)*3+Math.floor(o*2.4+9)*5)%7];n.push(h.r,h.g,h.b)}return e.setAttribute("color",new bt(n,3)),e.computeVertexNormals(),Cn=new at(e,Object.assign(ss.clone(),{side:pn,onBeforeCompile:ss.onBeforeCompile})),Cn.rotation.x=-1.18,Cn.position.set(0,0,-.03),Cn.castShadow=!0,i.P.body.add(Cn),Cn}var ft={F:null,pick:Cy,say:Qt,has:Hm,give:ky,take:Gm,ask:Ry,quiz:Iy,sfx:Ue,wait:Mn,save:mi,show:Py,go:eg,nope(){},spin(i){let e=xt.g.P[i];e&&nt(2.1,t=>{e.rotation.x=t*Math.PI*8})},puddle(){nt(1.5,i=>{hi&&hi.scale.setScalar(1+i*.35)})},async lullaby(){Te++;let i=In.n;Is(null);let e=await Ue("lullaby",1.5),t=Pe.moon;t.sleepy=1,await Promise.race([Mn(11),new Promise(n=>Ii=()=>{Ii=null,n()})]),Ii=null;try{e?.stop()}catch{}t.sleepy=0,Is(i),Te--},finale:aM},on={got:[],unfug:0,stups:0,warten:0};try{on=Object.assign(on,JSON.parse(localStorage.getItem(da+"orden")))}catch{}var Dy=()=>{try{localStorage.setItem(da+"orden",JSON.stringify(on))}catch{}},_m=Promise.resolve();function br(){for(let[i,e]of Nl)on.got.includes(i)||!$p[i](Ie,wn,on)||(on.got.push(i),_m=_m.then(async()=>{let t=J("toast");t.lastElementChild.textContent=e,t.classList.add("on"),Ue("solve",.8),await Mn(3.4),t.classList.remove("on"),await Mn(.5)}));Dy()}var Mt=null,Yn=null,jl=0,gn=null,ur=(i,e,t,n)=>{let s=new Float32Array(e*3),r=[];for(let c=0;c<e;c++)s.set(i,c*3),r.push([n[0]+(Math.random()-.5)*1.6,n[1]+Math.random()*2.2,n[2]+(Math.random()-.5)*1.6]);let a=new Ot;a.setAttribute("position",new kt(s,3));let o=new bs(a,new Wi({size:.13,map:Mo(),color:t,transparent:!0,depthWrite:!1}));return Re.add(o),nt(1.1,c=>{let l=c*1.1;for(let u=0;u<e;u++)s[u*3]=i[0]+r[u][0]*l,s[u*3+1]=Math.max(.03,i[1]+r[u][1]*l-4.9*l*l),s[u*3+2]=i[2]+r[u][2]*l;a.attributes.position.needsUpdate=!0,o.material.opacity=1-c*c}).then(()=>Re.remove(o))},Es=(i=.05,e=.35)=>{Bn=i,setTimeout(()=>Bn=0,e*1e3)};ft.stamp=async i=>{let e=Pe.knips;await nt(.45,t=>e.arm=-t*.9),nt(.12,t=>e.arm=-.9+t*1.5).then(()=>{Ue("stamp"),Es(.07),i&&(q.hop=1,nn(q,"shock"),Id())}),await Mn(.75),nt(.3,t=>e.arm=.6*(1-t))};ft.marks=Id;function Id(){let i=is;if(!Yn){Yn={};let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.strokeStyle=t.fillStyle="#2c3f9a",t.lineWidth=9,t.beginPath(),t.arc(64,64,54,0,7),t.stroke(),t.font="700 50px Georgia,serif",t.textAlign="center",t.textBaseline="middle",t.fillText("JA!",64,68),Yn.st=new at(new Un(.125,.125),new Pt({map:new si(e),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-4})),Yn.st.position.set(-.137,.178,.243),Yn.st.rotation.set(.05,-.45,-.25,"YXZ"),Yn.eye=new at(new ja(.068,.013,8,24),new Pt({color:"#1d1226"})),Yn.eye.position.set(.088,.245,.212);for(let n of[Yn.st,Yn.eye])n.userData.keep=1,i.P.head.add(n)}Yn.st.visible=!!Ie.stampface,Yn.eye.visible=!!Ie.eye}ft.bucketHead=async i=>{gn||(gn=ln.harbor.P.bucket.clone(),gn.visible=!0,gn.traverse(e=>{e.userData.ink||(e.userData={},e.isMesh&&(e.material=ss))}),gr(gn),q.P.head.add(gn),gn.position.set(0,1.5,0),gn.rotation.set(Math.PI,0,0),gn.scale.setScalar(1.6),gn.visible=!1),gn.visible=!0,Mt&&(Mt.g.visible=!i||!Ie.gull),i?(await nt(.4,e=>gn.position.y=1.5-.83*e*e),Ue("bonk"),Es(.04),q.hop=1,q.blind=1):(q.blind=0,Ue("squirt"),await nt(.35,e=>{gn.position.y=.67+e*1.1,gn.rotation.z=e*2}),gn.visible=!1,gn.rotation.z=0)};ft.splashFace=async()=>{Eo(q,cn(6.1,0,-.4)),Ue("splash");let i=q.g.position;ur([6.1,.8,-.35],je>0?70:30,"#bff0e2",[(i.x-6.1)*1.3,2.6,(i.z+.35)*1.3]),await Mn(.3),nn(q,"shock"),Es(.03),await Mn(.5)};ft.moonTurn=i=>{let e=Pe.moon;e.want=e.ry+(i?Math.PI*.97:0),Ue(i?"cloth":"good",.5)};ft.dark=i=>nt(i?.08:.25,e=>jl=i?e:1-e);ft.lampHug=()=>{let i=Pe.falter;i.g.position.set(1.38,.12,-1.35),i.want=.5};ft.gull=async i=>{if(!Mt)return;if(Ue("gull"),i=="say"){Mt.say=1.2;return}let e=Mt.g,t=e.position.clone(),n=cn();Mt.fly=1,q.want=null,await nt(1.5,s=>{q.P.head.getWorldPosition(n),n.y+=.6,e.position.lerpVectors(t,n,s*s*(3-2*s)),e.position.y+=Math.sin(s*Math.PI)*1.1,e.rotation.y=2.2-s*2.2}),Mt.fly=0,qm(),Ue("bonk",.4),q.hop=.6};var Ly={harbor:{smoke:[[1.2,5.3,-5.7],[4.1,6.2,-6],[6.75,5,-5.7]],birds:4},tower:{birds:5},wald:{mist:[[-5,.35,-4],[1,.3,-4.6],[6.5,.35,-5.2],[10,.4,-1],[-3,.2,3.4],[5,.2,3.6]],rays:[[-2.1,-3.8],[2,-4.8],[7.6,-4.2]],fly:"#d8ff7a"},get strand(){return{birds:5,hops:1,smoke:Ie.cool?[]:[[2.2,3.5,-1.3],[3,3.4,-1.2]]}},lobby:{fly:"#fff0c0"},office:{fly:"#ffd9a0"},praxis:{fly:"#fff0c0"}},fa=new sn;fa.userData.keep=1;Re.add(fa);var ar=[],Wm=[...Array(6)].map(()=>{let i=new ms(new Vi({map:Mo(),color:"#d8c8e8",transparent:!0,opacity:0,depthWrite:!1}));return i.userData.keep=1,i.life=0,Re.add(i),i}),Fy=0,Ny=(i,e)=>{if(je<1)return;let t=Wm[Fy++%6];t.life=1,t.position.set(i,.08,e)},Uy=(()=>{let i=document.createElement("canvas");i.width=64,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#fff9"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.fillRect(0,0,64,128),e.globalCompositeOperation="destination-in";let n=e.createLinearGradient(0,0,64,0);return n.addColorStop(0,"#0000"),n.addColorStop(.5,"#000"),n.addColorStop(1,"#0000"),e.fillStyle=n,e.fillRect(0,0,64,128),new si(i)})(),zy=(()=>{let i=document.createElement("canvas");i.width=64,i.height=32;let e=i.getContext("2d");return e.strokeStyle="#fff3e8",e.lineWidth=5,e.lineCap="round",e.beginPath(),e.moveTo(4,8),e.quadraticCurveTo(20,2,32,20),e.quadraticCurveTo(44,2,60,8),e.stroke(),new si(i)})();function Yl(i){fa.clear(),J("duell").hidden=!0,ar=[];let e=Ly[i]||{};if(To.material.color.set(e.fly||"#ffd0a0"),To.material.size=i=="wald"?.12:.075,je<1)return;let t=(n,s,r,a)=>{let o=new ms(new Vi({map:n,color:s,transparent:!0,opacity:r,depthWrite:!1,blending:a?Zi:Hi}));return o.userData.keep=1,fa.add(o),o};for(let n of e.smoke||[])for(let s=0;s<5;s++){let r=t(Mo(),"#cdb8e6",0),a=s/5;ar.push(o=>{let c=(o*.13+a)%1;r.position.set(n[0]+Math.sin(o*.6+a*6)*.12+c*c*1.1,n[1]+c*2.3,n[2]),r.scale.setScalar(.25+c*1.1),r.material.opacity=.42*Math.sin(c*Math.PI)})}if(je>1)for(let[n,s]of(e.mist||[]).entries()){let r=t(Mo(),"#9fd8e8",.13);r.scale.set(8,1.5,1),ar.push(a=>{r.position.set(s[0]+Math.sin(a*.09+n*2)*1.6,s[1]+.08*Math.sin(a*.4+n),s[2]),r.material.opacity=.13+.05*Math.sin(a*.3+n*1.7)})}for(let[n,s]of(e.rays||[]).entries()){let r=new at(new Un(2,8.5),new Pt({map:Uy,color:"#9fe8ff",transparent:!0,opacity:.2,depthWrite:!1,blending:Zi,side:pn,fog:!1}));r.userData.keep=1,r.position.set(s[0],4.1,s[1]),r.rotation.z=.32,fa.add(r),ar.push(a=>{r.material.opacity=.17+.09*Math.sin(a*.35+n*2.1)})}if(e.hops)for(let n=0;n<2;n++){let s=ln.items3.P.kabeljau.clone();s.traverse(r=>{r.isMesh&&(r.userData={keep:1},r.material=je<2?Ad(ss):ss,r.castShadow=!1)}),fa.add(s),ar.push(r=>{let a=(r*.11+n*.47)%1*7;if(s.visible=a<1,!s.visible)return;let o=[-1.6,6.2][n];s.position.set(o+a*2.2-1.1,-.5+Math.sin(a*Math.PI)*2.1,-10-n*3),s.scale.setScalar(1.5),s.rotation.z=1.1-a*2.2,s.rotation.y=Math.PI})}for(let n=0;n<(e.birds||0);n++){let s=t(zy,"#fff3e8",.85),r=n*1.9;s.material.fog=!1,ar.push(a=>{let o=(a*.022+n*.03+.2)%1;s.position.set(-24+o*52,9.5+Math.sin(a*.4+r)*.7+n%3*.8,-24-n%2*2),s.scale.set(1,.5*(.55+.45*Math.sin(a*7+r)),1)})}}var Oy={harbor:[["laterne",-1,1,.5],["tau",1,-1,.36]],tower:[["tau",-1,-1,.4]],wald:[["farn",-1,-1,.56],["farn",1,-1,.44],["ast",-1,1,.5]],strand:[["palme",-1,1,.6],["farn",1,-1,.32]],lobby:[["pflanze",-1,-1,.5]],praxis:[["pflanze",1,-1,.42]],office:[["tau",1,-1,.36]]},dd={},By=i=>{if(dd[i])return dd[i];let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.lineCap=t.lineJoin="round";let n=(o,c,l,u,h,d=.5)=>{let p=g=>{let b=l+d*g*g;return[o+Math.cos(l)*u*g+Math.cos(b+1.57)*u*d*g*g*.35,c+Math.sin(l)*u*g+Math.sin(b+1.57)*u*d*g*g*.35,b]};t.beginPath();for(let g=0;g<=20;g++){let b=p(g/20);t.lineTo(b[0],b[1])}t.lineWidth=11,t.stroke();for(let g=1;g<=20;g++){let b=g/20,[m,f,M]=p(b),w=h*Math.pow(Math.sin(Math.PI*Math.min(1,.14+b*.86)),.8)+10;for(let x of[-1,1]){let v=M+x*(1.12-b*.55);t.beginPath(),t.moveTo(m,f),t.quadraticCurveTo(m+Math.cos(v-x*.28)*w*.6,f+Math.sin(v-x*.28)*w*.6,m+Math.cos(v)*w,f+Math.sin(v)*w),t.quadraticCurveTo(m+Math.cos(v+x*.3)*w*.55,f+Math.sin(v+x*.3)*w*.55,m,f),t.fill()}}},s=(o,c)=>{if(t.fillStyle=t.strokeStyle=o,t.save(),t.translate(c,i=="farn"||i=="tau"||i=="pflanze"?-c:c),i=="farn")for(let[l,u,h,d]of[[-1.5,300,95,.7],[-1.1,390,110,.7],[-.72,420,110,.6],[-.35,360,95,.45],[-1.85,200,70,-.5]])n(70,540,l,u,h,d);if(i=="pflanze"){for(let[l,u,h,d]of[[-1.55,330,80,.6],[-1.15,340,85,.75],[-.75,300,80,.7],[-1.95,240,70,-.6]])n(110,400,l,u,h,d);t.beginPath(),t.moveTo(20,390),t.lineTo(210,390),t.lineTo(180,560),t.lineTo(50,560),t.fill(),t.beginPath(),t.roundRect(8,372,214,34,12),t.fill()}if(i=="palme")for(let[l,u,h,d]of[[.02,430,120,.55],[.38,430,125,.5],[.8,360,115,.35],[1.25,260,95,.1]])n(-30,-20,l,u,h,d);if(i=="ast")for(let[l,u,h,d]of[[0,420,70,.4],[.35,340,80,.4],[.85,250,75,.3]])n(-20,-10,l,u,h,d);if(i=="laterne"&&(t.lineWidth=15,t.beginPath(),t.moveTo(-10,46),t.bezierCurveTo(130,20,230,40,250,120),t.stroke(),t.beginPath(),t.moveTo(198,158),t.lineTo(302,158),t.lineTo(282,282),t.lineTo(218,282),t.closePath(),t.fill(),t.beginPath(),t.moveTo(180,162),t.lineTo(250,106),t.lineTo(320,162),t.fill(),t.fillRect(208,282,84,14),t.lineWidth=6,t.beginPath(),t.moveTo(-10,150),t.quadraticCurveTo(60,190,130,60),t.stroke()),i=="tau"){for(let l=0;l<4;l++)t.lineWidth=30,t.beginPath(),t.ellipse(190,470-l*36,170-l*14,44,0,0,7),t.stroke();t.fillRect(20,470,340,80),t.lineWidth=24,t.beginPath(),t.moveTo(330,430),t.bezierCurveTo(390,350,430,470,540,500),t.stroke()}t.restore()};s("#7a4ab8",5),s("#170a33",0);let r=t.createLinearGradient(0,0,0,512),a=new si(e);return a.colorSpace=zt,dd[i]=a},dr=new sn;dr.userData.keep=1;Re.add(dr);function Km(i){if(dr.clear(),!(je<1))for(let[e,t,n,s]of Oy[i]||[]){let r=new at(new Un(1,1),new Pt({map:By(e),transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,side:pn}));r.renderOrder=20,r.userData={keep:1,ax:t,ay:n,z:s,k:e,fl:t>0?-1:1},dr.add(r)}}var vm=cn();function Hy(){if(dr.visible=!!an&&!Gt&&or<.25,!dr.visible)return;let i=2.4,e=Math.tan(tt.fov*Math.PI/360)*i,t=e*tt.aspect,n=Math.min(1,tt.aspect*.75+.12),s=tt.position.x-xt.d.cam.p[0];for(let r of dr.children){let a=r.userData,o=a.z*n*2*e,c=a.k=="pflanze"||a.k=="tau"?0:.012*Math.sin($e*.9+a.ax*2);r.scale.set(o*a.fl,o,1),vm.set(a.ax*(t-o*.5+o*.1+Math.max(0,a.ax*-s)*0)+jt(-s*.05,-o*.1,o*.1)+c,a.ay*(e-o*.5+o*.06),-i).applyMatrix4(tt.matrixWorld),r.position.copy(vm),r.quaternion.copy(tt.quaternion),c&&r.rotateZ(c*1.6)}}ft.leave=async i=>{let e=Pe[i];if(!e)return;Te++;let t=e.g.position.clone(),n=Lt=="wald"?[5.3,-1.6]:[-3.8,.7];e.want=Math.atan2(n[0]-t.x,n[1]-t.z),await nt(1.7,s=>{e.g.position.set(ct(t.x,n[0],s),Math.abs(Math.sin(s*22))*.12,ct(t.z,n[1],s))}),Ue("door"),Re.remove(e.g),delete Pe[i],Pd(),Te--};ft.giggle=()=>{Ue("squirt"),Ue("gull",.25);let i=xt.g.P.pilzAus;nt(1,e=>{i.rotation.z=.12*Math.sin(e*40)*(1-e),i.scale.y=1+.25*Math.sin(e*30)*(1-e)}),Es(.02,.5)};var Xm=i=>{let e=new vi({color:"#ffd23a",metalness:.55,roughness:.25,emissive:"#ff9a00",emissiveIntensity:.35});i.P.krone.traverse(t=>{t.isMesh&&!t.userData.ink&&(t.userData.keep=1,t.material=e)})};ft.polish=()=>{let i=Pe.frosch;i.shine=9,Xm(i),Um(i,"!"),setTimeout(()=>i.shine=.5,1500)};ft.boing=(i=.35)=>{let e=xt.g.P.birke;Ue("cloth"),nt(1.3,t=>e.rotation.z=.12-i*Math.sin(t*Math.PI*7)*(1-t)*(1-t))};ft.finale2=async()=>{Te++;let i=xt.g.P.birke;await Qt(["T","Käse, Faden, Birke. Wenn das klappt, streiche ich »Physik« von der Liste der Feinde.","smug"]);let e=ln.items2.P.kaesemond.clone(),t=new sn;e.position.set(0,-.34,0),t.add(e),gr(t),Re.add(t);let n=cn(),s=()=>{i.updateMatrixWorld(),n.set(0,4,0).applyMatrix4(i.matrixWorld),t.position.copy(n)};Ue("crank"),await nt(2.2,o=>{i.rotation.z=.12+o*o*1.22,s(),t.scale.setScalar(1.25)}),await Qt(["T","Zurücktreten. Alle. Auch du.","cam"]),Gt=1,Xe(),ga(),Hn.set(null),Ue("rise"),Ue("crash",.4),Bn=.09,setTimeout(()=>Bn=0,500),nt(1.6,o=>i.rotation.z=1.34*Math.cos(o*26)*(1-o)*(1-o));let r=t.position.clone(),a=new Pt({vertexColors:!0,color:new oe(1.35,1.3,1.1),fog:!1});t.traverse(o=>{o.isMesh&&(o.userData.keep=1,o.material=a)}),Is("finale"),await nt(5,o=>{let c=1-(1-o)**2.4;t.position.set(ct(r.x,-1.65,c),ct(r.y,5,c)+Math.sin(o*Math.PI)*2.6,ct(r.z,-4.6,c)),t.rotation.z=(1-o)*(1-o)*18,t.scale.setScalar(1.25+c*2.3),di.v=.66+c*.3,ts=c*.75,ui.b=1.5+c*.8,Ht.b=2.2+c*1.2}),Ue("good"),vo=t;for(let o of["wolf","biber"]){if(Pe[o])continue;let c=await Ci(o);c.position.set(o=="wolf"?-.2:4.3,0,o=="wolf"?-2.62:.3),c.rotation.y=o=="wolf"?.1:-.2,c.scale.setScalar(1),Re.add(c),Pe[o]=ks(o,c),gr(c)}{let o=Pe.wolf.P;o.verband.visible=!1,o.strick.visible=o.muetze.visible=!0}await Qt(...fi.epilog),J("end").querySelector("h1").textContent=fi.endTitle,J("end").querySelector("p").textContent=fi.endText,J("bNext").hidden=!1,J("bNext").textContent="Weiter: Kapitel 3, Der Mond am Strand",on.ende2=1,br(),J("end").hidden=!1,Te--};function qm(){let i=is;Mt.g.rotation.set(0,.5,0),Mt.g.position.set(.02,.545,-.02),Mt.g.scale.setScalar(.95),i.P.head.add(Mt.g)}function Gy(){Mt||(Mt={g:ln.gull,P:ln.gull.P,say:0}),Ie.gull?qm():Lt=="harbor"&&wn<3?(Mt.g.position.set(-2.3,.6,1),Mt.g.rotation.set(0,1.1,0),Mt.g.scale.setScalar(1.15),Re.add(Mt.g)):Mt.g.removeFromParent(),Mt.g.visible=!0}function Vy(i){if(!Mt)return;let e=Mt.P,t=$e;Mt.say=Math.max(0,Mt.say-i);let n=Math.floor(t*1.3);e.ghead.rotation.y=ct(e.ghead.rotation.y,Math.sin(n*12.9)*.9,.25),e.ghead.rotation.z=ct(e.ghead.rotation.z,Math.sin(n*7.1)*.4,.2),e.ghead.rotation.x=Mt.say?-.5+.25*Math.sin(t*28):0;let s=Mt.fly?1.2+.9*Math.sin(t*26):Mt.say?.3+.3*Math.sin(t*18):0;e.gwingL.rotation.z=s,e.gwingR.rotation.z=-s}var fi,wn=1;function jm(i){wn=i?.ch||1,Ie=i?.F||{},Zn=i?.inv||[],ft.F=new Proxy({},{get:(n,s)=>Ie[s],set:(n,s,r)=>(Ie[s]=r,!0)}),fi=(wn==3?om:wn==2?rm:jp)(ft),is&&(q?.g.removeFromParent(),q=Ie.wer=="K"?Rd:is);let e=ft.combine,t=ft.nope;ft.nope=()=>(on.unfug++,br(),t()),ft.combine=async(n,s)=>{let r=em[[n,s].sort().join("+")];if(!r)return e(n,s);on.unfug++,await Qt(...r),br()}}Object.assign(ft,{who:()=>q.id=="knips"?"K":"T",other:i=>!!Ie.p2?.inv.includes(i),emo:(i,e)=>{let t=Pe[i];t&&(nn(t,e),setTimeout(()=>nn(t,null),Pn?20:1500))},hud:()=>Xe(),mail(i){qy(i),Gm(i),Ie.p2.inv.push(i),on.post=(on.post||0)+1,mi()},wobble(){Pe.stelz&&(Pe.stelz.wob=1)},hopp(){q.hop=1.3,Es(.05),nn(q,"shock")},dreh(){let i=xt.g.P.karten,e=i.rotation.y;nt(1.4,t=>i.rotation.y=e+(1-(1-t)**3)*Math.PI*4)},fisch(){let i=xt.g.P.fisch,e=i.userData.z0??=i.position.z;nt(1.6,t=>{i.position.z=e+Math.sin(t*Math.PI*2)*.32,i.rotation.y=Math.sin(t*Math.PI)*.5})},async nuss(){let i=xt.g.P.nuss,e=i.position.clone(),t=ih.tilda;q.want=0,await nt(.35,s=>i.rotation.z=.5*Math.sin(s*30));let n=q.g.position;await nt(.5,s=>i.position.set(ct(e.x,n.x,s),ct(e.y,t,s*s),ct(e.z,n.z,s))),Ue("bonk"),Es(.08),q.hop=1,nn(q,"shock"),await nt(.7,s=>{i.position.set(n.x+s*1.6,Math.max(.17,t+Math.sin(s*Math.PI)*.9-s*s*t),n.z+s*1.1),i.rotation.z=s*9})},async tropf(){let i=new at(new Xs(.16,14,10),$m.clone());i.material.vertexColors=!1,i.material.color.set("#8ff0d8"),i.userData.keep=1,Re.add(i);let e=q.g.position;await nt(.9,t=>{i.position.set(ct(-1.6,e.x,t),ct(5.2,1.75,t*t),ct(-9,e.z,t)),i.scale.y=1.5}),Re.remove(i),Ue("squirt"),q.hop=1,nn(q,"shock"),ur([e.x,1.7,e.z],je>0?26:12,"#8ff0d8",[0,1.6,0]),await Mn(.5)},snip(){let i=Pe.moon.g.band;Es(.04),nn(Pe.moon,"shock"),nt(1.1,e=>{i.position.set(e*1.6,Math.sin(e*Math.PI)*1.2-e*2.4,e*1.4),i.rotation.z=e*7}).then(()=>{i.visible=!1,nn(Pe.moon,null)})},cool(){let i=Pe.moon.g;ur([2.5,2.2,.4],je>0?80:30,"#e8ffff",[0,1.8,1]),i.fisch.visible=!0,nt(.5,e=>i.fisch.scale.setScalar(2.1*(e<.7?e/.7*1.25:1.25-(e-.7)/.3*.25))),nt(2.2,e=>Ym(e)).then(()=>Yl("strand"))},finale3:Zy});var xr=Cs.clone();xr.onBeforeCompile=Cs.onBeforeCompile;xr.customProgramCacheKey=()=>"p1";var Wy=new oe("#ff6a58"),Ky=new oe("#fff4e4"),Ym=i=>{for(let e of[xr,Hl.get(xr)])e&&e.color.lerpColors(Wy,Ky,i)},Xy={};function qy(i){let e=Xy[i]??=new qs().load(So[i]),t=new ms(new Vi({map:e,transparent:!0,depthTest:!1,fog:!1}));e.colorSpace=zt,t.userData.keep=1,Re.add(t);let n=q.g.position,s=[n.x,1,n.z],r=xt.d.rohr,a=[r[0],1.75,r[1]];nt(.55,o=>{t.position.set(ct(s[0],a[0],o),ct(s[1],a[1],o)+Math.sin(o*Math.PI)*1.1,ct(s[2],a[2],o)),t.scale.setScalar(.75-.35*o*o),t.material.rotation=o*7}).then(()=>(ur([a[0],1.5,a[2]],16,"#ffe0a0",[0,1.4,.3]),Es(.02,.25),nt(.5,o=>{t.position.set(a[0]-.62,1.2+o*o*9,a[2]-.05),t.scale.set(.26,.5,1),t.material.rotation=0}))).then(()=>Re.remove(t))}ft.score=i=>{let e=J("duell");e.hidden=i==null,i!=null&&[...e.children].forEach((t,n)=>{let s=n<i;s&&!t.classList.contains("on")&&(t.classList.remove("neu"),t.offsetWidth,t.classList.add("neu")),t.classList.toggle("on",s)}),i!=null&&setTimeout(()=>jy(i),60)};ft.musik=i=>Is(i||xt.d.music);var jy=i=>{In.s&&In.s.playbackRate.setTargetAtTime(1+.055*i,Ft.currentTime,.25)};async function Yy(){let i=ln.moon;if(!i.band){let e=await Ci("mondzeug");for(let t of["brille","band"])i[t]=e.P[t],i.P.body.add(i[t]);i.traverse(t=>{t.isMesh&&!t.userData.ink&&t.name!="eyes"&&!t.name.startsWith("eyes_")&&t.parent!=i.brille&&t.parent!=i.band&&t!=i.brille&&t!=i.band&&t!=Cn&&!/mouth/.test(t.name)&&!/mouth/.test(t.parent?.name||"")&&(t.userData.hi=t.material=xr)})}if(!i.fisch){let e=ln.items3.P.kabeljau.clone(),t=new sn;e.position.set(0,-.2,0),t.add(e),t.traverse(n=>{n.isMesh&&(n.material=ss)}),t.position.set(.12,1.5,.62),t.rotation.set(-.5,.25,.1),t.scale.setScalar(2.1),i.P.body.add(t),i.fisch=t}i.fisch.visible=!!Ie.cool,i.brille.visible=!0,i.brille.position.set(0,Ie.cool?.62:0,Ie.cool?-.28:0),i.band.position.set(0,0,0),i.band.rotation.set(0,0,0),i.band.visible=!Ie.cut,Ad(xr),Ym(Ie.cool?1:0)}async function kd(){if(Te||wn!=3||!Ie.knips||Gt)return;Te++,Xe(),Ue("rohr",.6),vr(null),yt=null,await ki(1);let i=Jm("",Qy[q==is?"K":"T"][(ym++>>1)%4],ym<5?1.7:1.1),e=Ie.p2;Ie.p2={s:Lt,p:[q.g.position.x,q.g.position.z],inv:[...Zn]},q.g.removeFromParent(),q.path=[],Ie.wer=q==is?"K":"T",q=Ie.wer=="K"?Rd:is,Zn=e.inv,pi(),await _r(e.s,e.p),mi(),await i,Qm(),await ki(0),Te--,Xe()}async function Zy(){let i=Pe.moon,e=i.g;Te++,Ue("blubber"),await Qt(["M","Prost. Mhm. Prickelt. Prickelt sehr. Prickelt überall.","happy"]),i.E={},await nt(1.8,g=>{e.scale.set(.92*(1+g*.24+.03*Math.sin(g*60)*g),.92*(1+g*.1),.92*(1+g*.24)),Bn=g*.05}),Ue("blubber"),await Qt(["M","Tilda. Da kommt etwas.","shock"],["T","Und wie komme ich jetzt eigentlich nach Hau…","cam"]),Gt=1,Xe(),ga(),Hn.set(null),Ue("ruelps",1.4),Bn=.16,nn(q,"shock"),nn(i,"shock");for(let g of Object.values(Pe))g.hop=1.3;let t=e.position.clone(),n=q.g.position.clone();e.brille.visible=!1;for(let g=0;g<4;g++)setTimeout(()=>ur([e.position.x,Math.max(.4,e.position.y),e.position.z+.6],je>0?70:24,g%2?"#ff9ad8":"#fff0fa",[0,1.2,1.4]),Pn?1:g*260);await nt(3.2,g=>{let b=g*g;e.position.set(t.x+Math.sin(g*9)*.5*g,t.y+b*17,t.z-b*6),e.rotation.z=Math.sin(g*14)*.35*g;let m=Math.min(1,g*5);q.g.position.set(ct(n.x,e.position.x+.2,m),ct(n.y,e.position.y+2.5,m),ct(n.z,e.position.z+.9,m)),q.g.rotation.z=Math.sin(g*30)*.4,ts=b*5,Bn=.16*(1-g)}),Bn=0,q.g.rotation.z=0,await ki(1),ts=0,q.g.removeFromParent(),q=is,di.v=.7,await _r("harbor",[-1.2,1.2]),di.v=.7,Is("finale"),Xe(),q.want=-2.2,q.g.rotation.y=-1.6,q.g.visible=!1,Re.remove(Zl[0]);let s=ln.knips;s.position.set(1.7,0,.5),s.rotation.y=-.7,s.scale.setScalar(.95),Re.add(s),Pe.knips=ks("knips",s);let r=Pe.falter.g;r.position.set(4.3,0,-.1),r.rotation.y=-.9;let a=ln.moon;Re.add(a),a.scale.setScalar(2.6),a.rotation.set(0,.12,0);let o=Cs.clone();o.onBeforeCompile=Cs.onBeforeCompile,o.emissive.set("#ffe9b8"),o.emissiveIntensity=.42,o.fog=!1,a.traverse(g=>{g.isMesh&&g.userData.hi==xr&&(g.userData.hi=g.material=o)}),gr(a),Ao=1,a.brille.visible=a.band.visible=!1,kn=xo(0),Re.add(kn),kn.position.y=-1.9;let c=xt.g.P.boat,l=c.position.y,u=Pe.tusche,h=lr,d=h.position.clone();Re.fog.density=.012,Pe.moon=ks("moon",a),Pe.moon.ry=.12,nn(Pe.moon,"shock"),a.position.set(26,17,-30),await ki(0),Ue("rise");let p=0;await nt(3.4,g=>{let b=g*g*(3-2*g);if(a.position.set(ct(26,-10,b),ct(17,7.2,b)+Math.sin(g*Math.PI)*3,-30),a.rotation.z=(1-b)*7,g>.62){p||(p=1,h.weg=1,Ue("bonk"),Ue("crash",.6),Bn=.1,setTimeout(()=>Bn=0,400));let m=(g-.62)/.38;h.position.set(d.x+m*7.2,d.y+Math.sin(m*2.2)*2.4-m*m*7.5,d.z+m*3.2),h.rotation.z=m*9}}),a.rotation.z=0,h.visible=!1,Ue("squirt"),ur([4,3.4,-5],je>0?80:30,"#8ff0d8",[0,2.6,1.2]),q.g.visible=!0,q.g.position.set(-1.2,0,1.2),q.hop=1.4,Ue("bonk"),nn(Pe.moon,null),nn(q,"shock"),ur([-1.2,.3,1.2],30,"#d8c8e8",[0,1,0]),Ue("splash",.6),await nt(6.5,g=>{let b=g*g*(3-2*g);di.v=.75+.25*b,kn.position.y=-1.9+b*1.45,kn.material.uniforms.md.value.set(-10,11,-30).sub(tt.position),c.position.y=l+b*.75,u.g.position.y=-1.38+b*.72}),nn(q,null),es={b:c,y:c.position.y,tu:u,ty:u.g.position.y},await Qt(...fi.epilog),J("end").querySelector("h1").textContent=fi.endTitle,J("end").querySelector("p").textContent=fi.endText,J("bNext").hidden=!0,on.ende3=1,br(),J("end").hidden=!1,Te=0,J("bStart").disabled=!1}var hi,kn,ws,Gl=[],nt=(i,e)=>new Promise(t=>{Gl.push({t:0,d:Pn?.05:i,f:e,r:t})}),ki=async i=>{let e=J("iris"),t=q?.g.parent?As([q.g.position.x,1.3,q.g.position.z]):[innerWidth/2,innerHeight/2],n=Math.hypot(innerWidth,innerHeight)*2.1;e.style.left=t[0]+"px",e.style.top=t[1]+"px";let s=(r,a)=>{e.style.transition=`width ${a}ms cubic-bezier(.5,0,.4,1),height ${a}ms cubic-bezier(.5,0,.4,1)`,e.style.width=e.style.height=r+"px"};e.hidden=!1,i?(s(n,0),e.offsetWidth,s(150,430),await Mn(.52),s(0,150),await Mn(.2)):(s(0,0),e.offsetWidth,s(n,620),await Mn(.6),e.hidden=!0)},Zm={value:0},Jm=async(i,e,t)=>{let n=J("tafel");n.innerHTML="";let s=document.createElement("b"),r=document.createElement("span");s.textContent=i,r.textContent=e,n.append(s,r),n.hidden=!1,n.classList.remove("an"),n.offsetWidth,n.classList.add("an"),await Mn(t)},Qm=()=>{J("tafel").hidden=!0},Jy=[["Kapitel 1","Der Hafen ohne Meer"],["Kapitel 2","Der Nebelwald"],["Kapitel 3","Der Mond am Strand"]],Qy={K:["Währenddessen, an einem Ort mit deutlich weniger Sonne …","Zur selben Zeit, bei Käselicht …","Derweil in Quallenau. Es ist immer noch dunkel.","Inzwischen hat der Zoll wieder geöffnet. Aus Versehen."],T:["Währenddessen, bei dreißig Grad im Schatten des Mondes …","Zur selben Zeit am Büfett …","Derweil auf Mallorca. Jemand hat das Handtuch verschoben.","Inzwischen am Strand. Das Meer ist näher gekommen."]},ym=0,xo=i=>{let e=new at(i?new qa(i,48):new Un(260,260,1,1),new Tt({transparent:!0,fog:!1,uniforms:{lq:Zm,t:ns.material.uniforms.t,n:ns.material.uniforms.n,b:ns.material.uniforms.b,md:{value:cn(-.4,.35,-1)},r:{value:i||0}},vertexShader:"varying vec3 w;varying vec2 u;void main(){u=uv*2.-1.;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`varying vec3 w;varying vec2 u;uniform float t,n,r,b,lq;uniform vec3 md;
void main(){vec2 p=w.xz;if(lq>.5&&b>.5){float f=.5+.5*sin(p.y*2.4-t*1.3+sin(p.x*.9)*.8);vec3 c=mix(vec3(.0,.27,.33),vec3(.05,.42,.50),smoothstep(-4.,-26.,p.y))+f*(.03+.16*smoothstep(-7.2,-3.6,p.y));gl_FragColor=vec4(c,.95);
#include <colorspace_fragment>
return;}vec3 N=normalize(vec3(sin(p.x*1.7+t*1.1)*.05+sin(p.x*4.3-p.y*3.+t*1.9)*.035,1.,cos(p.y*2.1-t*.9)*.06+sin(p.y*6.+p.x*2.-t*2.3)*.03));vec3 V=normalize(cameraPosition-w),Q=reflect(-V,N);float fr=.12+.88*pow(1.-max(dot(V,N),0.),4.);
vec3 s=mix(mix(vec3(1.,.42,.16),vec3(.20,.09,.52),smoothstep(0.,.5,Q.y)),mix(vec3(.12,.36,.41),vec3(.04,.08,.2),smoothstep(0.,.5,Q.y)),n);vec3 c=mix(mix(vec3(.12,.30,.36),vec3(.02,.11,.17),n),s,fr);
c=mix(c,mix(vec3(.0,.30,.36),vec3(.06,.44,.54),fr)+.10*smoothstep(.72,1.,sin(p.x*1.3+sin(p.y*1.9+t*.6)*1.4+t*.5)*sin(p.y*2.2-t*.8+sin(p.x*.8)))+.22*smoothstep(-7.2,-3.6,p.y)*(.5+.5*sin(p.y*3.2-t*1.4+sin(p.x*.9))),b*(1.-n));
float sp=pow(max(dot(Q,normalize(md)),0.),90.);c+=n*sp*vec3(1.6,1.45,1.05);c+=n*pow(max(dot(Q,normalize(md)),0.),12.)*vec3(.22,.24,.2);
float a=.93;if(r>0.){float e=length(u)+.06*sin(atan(u.y,u.x)*5.)+.03*sin(atan(u.y,u.x)*9.+1.);a=smoothstep(1.,.9,e)*.9;c+=smoothstep(.8,.92,e)*.12;}else{float d=length(w-cameraPosition);c=mix(c,mix(mix(vec3(.62,.24,.27),vec3(.12,.46,.55),b),vec3(.09,.25,.30),n),1.-exp(-d*d*.00022));}
gl_FragColor=vec4(c,a);
#include <colorspace_fragment>
}`}));return e.rotation.x=-Math.PI/2,e},To=(()=>{let e=new Float32Array(390);for(let o=0;o<130;o++)e.set([Math.random()*22-9,Math.random()*5,Math.random()*13-7],o*3);let t=new Ot;t.setAttribute("position",new kt(e,3));let n=document.createElement("canvas");n.width=n.height=32;let s=n.getContext("2d"),r=s.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,"#fff"),r.addColorStop(1,"#fff0"),s.fillStyle=r,s.fillRect(0,0,32,32);let a=new bs(t,new Wi({size:.075,map:new si(n),transparent:!0,depthWrite:!1,color:"#ffd0a0",opacity:.7,blending:Zi}));return Re.add(a),a})(),$y={harbor:[[3.5,2.3,-1.9],[-1.7,2.4,3.6],[5.24,2.4,-3.2],[7.94,2.4,1.2]],office:[[1.93,1.5,-.55],[-.9,2.75,.3],[3,2.4,-2.4]],tower:[[-3.66,1.9,-.9]]},Zl=[],Mm=i=>(Zl.push(i),Re.add(i),i),$m=new Pt({vertexColors:!0,color:new oe(1.25,1.25,1),fog:!1}),lr=null;async function _r(i,e){let t=fi.scenes[i],n=await Ci(t.file);if(await Promise.all(t.actors.map(a=>Ci(a[0]))),xt){Re.remove(xt.g);for(let a in Pe)Re.remove(Pe[a].g),delete Pe[a]}for(let a of[hi,kn])a&&Re.remove(a);hi=kn=null;for(let a in go)Ie[go[a][0]]&&(Ie["o"+go[a][0]]=1);Lt=i,xt={d:t,g:n},Re.add(n);for(let[a,o,c,l,u]of t.actors){if(u&&!u())continue;let h=ln[a];h.position.set(...o),h.rotation.y=c*Math.PI/180,h.scale.setScalar(l),Re.add(h),Pe[a]=ks(a,h),Pe[a].ry=h.rotation.y}let s=e&&t.from[e]||t.spawn;q.g.position.set(Array.isArray(e)?e[0]:s[0],0,Array.isArray(e)?e[1]:s[1]),q.path=[],q.g.rotation.y=.3,Re.add(q.g);let r=!!t.indoor;ui.intensity=r||t.tag?1.25:1.5,Ht.intensity=r?1:t.tag?1.75:2.2,yo.intensity=r?.8:2,Re.fog.density=r?.004:i=="tower"?.012:.018,Ht.position.set(r?3:-9,9,7),Ht.target.position.set(2,0,-1),yo.position.set(4,6,-10),To.visible=je>0,vd=t.fog?new oe(t.fog[0]):null,t.fog&&(Re.fog.density=t.fog[1]),Gt||(di.v=t.dark||0),wd.forEach((a,o)=>{let c=(t.lamps||$y[i])[o];a.base=c?(r?13:17)*(t.lampK||1):0,c&&a.position.set(...c)});for(let a of Zl)Re.remove(a);if(Zl.length=0,lr=null,ns.material.uniforms.b.value=t.tag?1:0,Kl=1e9,t.meer!=null&&(kn=xo(0),kn.position.y=t.meer,Re.add(kn)),t.rohr){let a=(await Ci("rohr")).clone();a.position.set(t.rohr[0],0,t.rohr[1]),a.rotation.y=t.rohr[2]*Math.PI/180,Mm(a)}if(t.kaese){let a=new sn,o=ln.items2.P.kaesemond.clone();o.position.set(0,-.34,0),a.add(o),o.traverse(c=>{c.isMesh&&(c.userData={keep:1},c.material=$m)}),a.position.set(-1.6,6.1,-9),a.scale.setScalar(2.9),Mm(a),lr=a}if(i=="strand"&&await Yy(),i=="harbor"){hi=xo(1.35),hi.position.set(-4.6,-1.23,1.5),Ie.watered&&hi.scale.setScalar(1.35),Re.add(hi);for(let[a,o]of[["sail","gotSail"],["sock","gotSock"],["bucket","gotBucket"],["crank","gotCrank"]])n.P[a]&&(n.P[a].visible=wn<3&&!Ie[o])}if(t.pond&&(hi=xo(t.pond[3]),hi.position.set(t.pond[0],t.pond[1],t.pond[2]),Re.add(hi)),i=="wald"&&(n.P.pilzAus.visible=!Ie.lit,n.P.pilzAn.visible=n.P.pilzGlow.visible=!!Ie.lit,n.P.schlafmuetze.visible=!Ie.gotCap,n.P.birke.rotation.z=.12),i=="praxis"&&(n.P.kaese.visible=!Ie.gotKäse),Pe.wolf){let a=Pe.wolf.P;a.verband.visible=!Ie.healed,a.muetze.visible=!!Ie.brave,a.strick.visible=i=="wald"}i=="office"&&(n.P.musicbox.visible=!Ie.boxTaken),i=="tower"&&Ie.gBlanket?Vm().visible=!0:Cn&&(Cn.visible=!1),ma=null,Yl(i),Km(i),Gy(),(Ie.stampface||Ie.eye||Yn)&&Id(),jl=0;for(let a of Xl)Re.remove(a);Xl.length=0;for(let a of[q,...Object.values(Pe)])a.id!="tusche"&&ay(a);Pe.frosch&&Ie.polished&&(Xm(Pe.frosch),Pe.frosch.shine=.5),gr(Re),ut.shadowMap.needsUpdate=!0,ui.b=ui.intensity,Ht.b=Ht.intensity,Pd(),ys=jt(q.g.position.x*.5,...t.cam.track),Is(t.music),fy(!r),Xe(),await eM()}var xd=0;async function eM(){xd++;try{let i=it.px?eh:je>2?mr.renderTarget1:null;ut.setRenderTarget(i);let e=[ut.compileAsync(Re,tt)];ut.setRenderTarget(Sd),e.push(ut.compileAsync(Td,Wl)),ut.setRenderTarget(null),it.px&&e.push(ut.compileAsync(Ed,Wl)),await Promise.race([Promise.all(e),new Promise(t=>setTimeout(t,12e3))])}catch(i){console.warn(i)}ut.setRenderTarget(null),xd--}var tM=0;async function eg(i){Te++,Ue("door"),Ue("uebergang"+tM++%3,.5),await ki(1),await _r(i,Lt),mi(),await ki(0),Te--}var Ss=.2,Jl,Ql,Bt,fr;function Pd(){let[i,e,t,n]=xt.d.walk;Jl=i,Ql=t,Bt=Math.ceil((e-i)/Ss)+1,fr=Math.ceil((n-t)/Ss)+1,ws=new Uint8Array(Bt*fr);for(let s=0;s<fr;s++)for(let r=0;r<Bt;r++){let a=Jl+r*Ss,o=Ql+s*Ss;for(let[c,l,u,h]of xt.d.blocks)if((!h||h())&&Math.hypot(a-c,o-l)<u+.16){ws[s*Bt+r]=1;break}}}var tg=(i,e)=>[jt(Math.round((i-Jl)/Ss),0,Bt-1),jt(Math.round((e-Ql)/Ss),0,fr-1)];function wm(i,e){let[t,n]=tg(i,e);if(!ws[n*Bt+t])return[t,n];let s,r=1e9;for(let a=0;a<fr;a++)for(let o=0;o<Bt;o++)if(!ws[a*Bt+o]){let c=(o-t)**2+(a-n)**2;c<r&&(r=c,s=[o,a])}return s}function nM(i,e){Pd();let t=wm(q.g.position.x,q.g.position.z),n=wm(i,e),s=Bt*fr,r=new Float32Array(s).fill(1e9),a=new Int32Array(s).fill(-1),o=[],c=t[1]*Bt+t[0],l=n[1]*Bt+n[0];r[c]=0,o.push([0,c]);let u=m=>Math.hypot(m%Bt-n[0],(m/Bt|0)-n[1]);for(;o.length;){let m=0;for(let x=1;x<o.length;x++)o[x][0]<o[m][0]&&(m=x);let[,f]=o.splice(m,1)[0];if(f==l)break;let M=f%Bt,w=f/Bt|0;for(let x=-1;x<2;x++)for(let v=-1;v<2;v++){if(!x&&!v)continue;let E=M+x,R=w+v;if(E<0||R<0||E>=Bt||R>=fr)continue;let L=R*Bt+E;if(ws[L]||x&&v&&(ws[w*Bt+E]||ws[R*Bt+M]))continue;let T=r[f]+Math.hypot(x,v);T<r[L]&&(r[L]=T,a[L]=f,o.push([T+u(L),L]))}}if(a[l]<0)return[];let h=[],d=l;for(;d>=0&&d!=c;)h.unshift([Jl+d%Bt*Ss,Ql+(d/Bt|0)*Ss]),d=a[d];let p=(m,f)=>{let M=Math.ceil(Math.hypot(f[0]-m[0],f[1]-m[1])/.08);for(let w=0;w<=M;w++){let[x,v]=tg(ct(m[0],f[0],w/M),ct(m[1],f[1],w/M));if(ws[v*Bt+x])return!1}return!0},g=[],b=[q.g.position.x,q.g.position.z];for(;h.length;){let m=h.length-1;for(;m>0&&!p(b,h[m]);)m--;b=h[m],g.push(b),h=h.slice(m+1)}return g}function Dd(i,e){return q.arr?.(!1),new Promise(t=>{if(q.path=nM(i,e),Pn&&q.path.length){let n=q.path.at(-1);q.g.position.set(n[0],0,n[1]),q.path=[]}if(!q.path.length)return t(!0);q.arr=n=>{q.arr=null,t(n)}})}var Eo=(i,e)=>{i.want=Math.atan2(e.x-i.g.position.x,e.z-i.g.position.z)},$l=()=>xt?xt.d.spots.filter(i=>!i.when||i.when()):[],As=i=>{let e=cn(...i).project(tt);return[(e.x+1)/2*innerWidth,(1-e.y)/2*Rs,e.z]};function sh(i,e){let t,n=1;for(let s of $l()){let r=As(s.p),a=cn(...s.p).distanceTo(tt.position),o=Math.max(24,s.r/a/Math.tan(tt.fov*Math.PI/360)*Rs/2),c=Math.hypot(i-r[0],e-r[1])/o;c<n&&(n=c,t=s)}return t}var Sm=new io,iM=new Kn(cn(0,1,0),0);async function pr(i,e,t){ma=i.p[0],Te++,Xe();try{if(e!="look"||i.exit){if(!await Dd(...i.w))return;Eo(q,cn(...i.p)),await Mn(.15)}else Eo(q,cn(...i.p));if(i.exit)await eg(i.exit);else if(t){let n=i.items?.[t];await(n?n():ft.nope())}else{let n=e=="use"&&go[i.id];n&&Ie["o"+n[0]]&&!Ie["m"+n[0]]&&(Ie["m"+n[0]]=1,await Qt(...n[1])),await i[e]()}}catch(n){console.error(n)}finally{Te--,Xe(),mi()}}var fd={look:"Begaffe",talk:"Quatsche an",take:"Sacke ein",use:"Fummle an"},Ri=null,sM=0,_d=i=>i.exit?"go":i.v=="Reden"?"talk":i.v=="Nehmen"?"take":"use";function vr(i){Ri=i,document.querySelectorAll("#verbs button").forEach(e=>e.classList.toggle("on",e.dataset.v==i))}async function rM(i,e){let t=e||_d(i);if(vr(null),i.exit)return pr(i);if(t=="look")return pr(i,"look");if(t==_d(i))return pr(i,"use");Te++,Xe();try{if(!await Dd(...i.w))return;Eo(q,cn(...i.p)),await Qt((q.id=="knips"?tm:Qp)[t][sM++%2])}finally{Te--,Xe()}}document.querySelectorAll("#verbs button").forEach(i=>i.onclick=()=>{Te||(Ue("click"),yt&&(yt=null,pi()),vr(Ri==i.dataset.v?null:i.dataset.v),Xe())});J("c").addEventListener("pointermove",i=>{ag=i.clientX/innerWidth-.5,og=i.clientY/innerHeight-.5,i.pointerType=="mouse"&&(hr=Te||!an?null:sh(i.clientX,i.clientY),Xe())});J("c").addEventListener("contextmenu",i=>{if(i.preventDefault(),yt){yt=null,pi(),Xe();return}let e=!Te&&an&&sh(i.clientX,i.clientY);e&&!e.exit&&pr(e,"look")});J("c").addEventListener("pointerdown",i=>{if(i.button)return;if(Ft.resume(),Ii&&an){Ii();return}if(Te||!an||Gt)return;let e=sh(i.clientX,i.clientY);if(hr=e,e){if(e.exit)return pr(e);if(yt){let n=yt;return yt=null,pi(),pr(e,"use",n)}return rM(e,Ri)}{let n=As([q.g.position.x,1.25,q.g.position.z]),s=Rs*.055*(9/Math.max(4,q.g.position.distanceTo(tt.position)))*1.5;if(Math.abs(i.clientX-n[0])<s&&Math.abs(i.clientY-n[1])<s*1.9){vr(null);let r=on.stups++;Te++,Xe(),q.hop=1,Ue("bonk",.35),Qt(...(q.id=="knips"?cd:od)[r%(q.id=="knips"?cd:od).length]).then(()=>{Te--,Xe(),mi()});return}}vr(null),Sm.setFromCamera({x:i.clientX/innerWidth*2-1,y:1-i.clientY/Rs*2},tt);let t=Sm.ray.intersectPlane(iM,cn());ma=null,t&&Dd(t.x,t.z).then(mi)});addEventListener("keydown",i=>{i.target.matches("input")||(i.code=="Space"&&an&&!i.target.matches("button")&&(i.preventDefault(),Ii?Ii():ng()),i.code=="Escape"&&(vr(null),yt=null,pi(),Xe(),document.querySelectorAll(".panel").forEach(e=>e.hidden=!0)))});function ng(){if(!Te){document.querySelectorAll(".pt").forEach(i=>i.remove());for(let i of $l()){let e=As(i.p),t=document.createElement("div");t.className="pt",t.style.left=jt(e[0],12,innerWidth-12)+"px",t.style.top=jt(e[1],20,Rs-40)+"px";let n=document.createElement("span");n.textContent=i.n,t.append(n),document.body.append(t),setTimeout(()=>t.remove(),2600)}}}function Xe(){let i=!an||Gt;J("top").classList.toggle("off",i),J("bar").classList.toggle("off",i),J("bar").classList.toggle("dim",Te>0),J("bSwap").hidden=!(wn==3&&Ie.knips),J("bSwap").textContent=q?.id=="knips"?"Zu Tilda":"Zu Knips",J("bSwap").disabled=Te>0;let e=Te?null:hr;J("lab").textContent=Te?"":yt?e?`Benutze ${li[yt].n} mit ${e.n}`:`Benutze ${li[yt].n} mit …`:Ri?`${fd[Ri].split(" ")[0]} ${e?.n??"…"}${fd[Ri].split(" ")[1]?" "+fd[Ri].split(" ")[1]:""}`:e?e.exit?"Gehe: "+e.n:e.n:"Gehe zu",document.querySelectorAll("#verbs button").forEach(t=>t.classList.toggle("hint",!Ri&&!yt&&!!e?.p&&!e.exit&&_d(e)==t.dataset.v)),J("c").dataset.z=Te?"warte":hr?"heiss":"kreuz"}var pd=i=>q.id=="knips"&&li[i].k||li[i].l;function pi(i){let e=J("inv");if(e.innerHTML="",!Zn.length){let t=document.createElement("p");t.textContent="Deine Taschen sind leer.",e.append(t)}for(let t of Zn){let n=document.createElement("button");n.title=n.ariaLabel=li[t].n,yt==t&&(n.className="on");let s=new Image;s.alt="",s.src=So[t]||"",n.append(s),n.onclick=async()=>{if(!Te){if(Ri&&!yt){let r=Ri;if(vr(null),r=="look"||r=="talk"){Te++,Xe(),await Qt(pd(t)),Te--,Xe();return}}if(yt==t){yt=null,pi(),Te++,Xe(),await Qt(pd(t)),Te--,Xe();return}if(yt){let r=yt;yt=null,pi(),Te++,Xe(),await ft.combine(r,t),Te--,Xe(),mi();return}yt=t,Ue("click"),pi(),Xe()}},n.oncontextmenu=async r=>{r.preventDefault(),!Te&&(Te++,Xe(),await Qt(pd(t)),Te--,Xe())},n.onpointerenter=()=>{!yt&&!Te?(hr={n:li[t].n},Xe()):yt&&yt!=t&&(hr={n:li[t].n},Xe())},n.onpointerleave=()=>{hr=null,Xe()},e.append(n)}}J("bSwap").onclick=()=>kd();addEventListener("keydown",i=>{i.code=="KeyW"&&an&&!i.target.matches("input")&&kd()});J("bShow").onclick=()=>ng();J("bNote").onclick=()=>{J("tasks").innerHTML="";for(let[i,e]of ft.tasks()){let t=document.createElement("li");t.textContent=e,i&&(t.className="d"),J("tasks").append(t)}J("orden").innerHTML="";for(let[i,e,t]of Nl){let n=document.createElement("li"),s=on.got.includes(i);n.className=s?"ja":"";let r=document.createElement("b");r.textContent=s?e:"???",n.append(r,s?t:"Noch nicht entdeckt"),J("orden").append(n)}J("oz").textContent=`Orden für Unfug: ${on.got.length} von ${Nl.length}`,J("hint").hidden=!0,J("note").hidden=!1};J("bHint").onclick=()=>{J("hint").textContent=ft.hint(),J("hint").hidden=!1};J("bSet").onclick=()=>J("set").hidden=!1;document.querySelectorAll(".panel").forEach(i=>i.onclick=e=>{(e.target==i||e.target.hasAttribute("data-x"))&&(i.hidden=!0)});for(let[i,e]of[["vV","v"],["vM","m"],["vS","s"]])J(i).value=it[e],J(i).oninput=t=>{it[e]=+t.target.value,Ts[e].gain.value=it[e],Hn.cfg(it)};J("gq").value=it.q;J("gq").onchange=i=>{it.q=i.target.value,Ms=1,it.q=="auto"?(delete it.aq,je=Cm()):je=+it.q,Hn.cfg(it),wo()};var ig=i=>{it.px=i,J("gx").checked=i,Hn.cfg(it),wo()};J("gx").checked=it.px;J("gx").onchange=i=>ig(i.target.checked);addEventListener("keydown",i=>{i.code=="KeyP"&&an&&!i.target.matches("input")&&(ig(!it.px),Ue("glocke",.4))});J("gf").checked=it.fps;J("gf").onchange=i=>{it.fps=i.target.checked,Hn.cfg(it),J("fpsv").hidden=!it.fps};J("fpsv").hidden=!it.fps;async function Ps(i){if(Ft.resume(),J("bStart").disabled=J("bCont").disabled=J("bCh2").disabled=J("bCh3").disabled=!0,J("title").style.transition="opacity .5s",J("title").style.opacity=0,await ki(1),J("title").hidden=!0,J("end").hidden=!0,es||Ao||vo||wn==3&&Pe.moon){try{sessionStorage.setItem("ms_start",JSON.stringify(i||{}))}catch{}return location.reload()}Gt=0,di.v=0,Te=0,jm(i);let e=!i||i.neu,t=e?(Ue("kapitel"),Jm(...Jy[wn-1],3.1)):null;await Vl.catch(()=>{}),pi(),await _r(i?.s||fi.start,i?.p),await t,Qm(),an=1,Te=1,Xe(),ga(),await ki(0),(!i||i.neu)&&await Qt(...fi.intro||Zp),Te=0,Xe(),mi()}var sg=()=>({ch:2,neu:1,F:{gull:1,stampface:1},inv:[],s:"wald"}),rg=()=>({ch:3,neu:1,F:{gull:1,stampface:1,wer:"T",watered:1,p2:{s:"harbor",p:[1.6,-.9],inv:[]}},inv:[],s:"strand"});J("bCh2").onclick=()=>Ps(sg());J("bCh3").onclick=()=>Ps(rg());J("bNext").onclick=()=>Ps(wn==2?rg():sg());J("bStart").onclick=()=>Ps(null);J("bCont").onclick=()=>Ps(Hn.get());J("bAgain").onclick=()=>Ps(null);J("bReset").onclick=()=>{Hn.set(null),location.reload()};async function aM(){Gt=1,Xe(),ga(),Te++,Hn.set(null);let i=Pe.moon,e=i.g.position.y;Is("finale"),Ue("rise"),Bn=.06,await nt(6.5,u=>{let h=u*u*(3-2*u);i.g.position.y=e+h*11,i.g.position.x=2.3-h*1.5,i.g.position.z=-1.1-h*5,di.v=h*.75,ts=h*2.6}),Bn=0,await ki(1),ts=0,await _r("harbor"),Is("finale"),Xe(),q.g.position.set(-1.2,0,1.2),q.want=-2.2,q.g.rotation.y=-1.6;let t=ln.moon;Re.add(t),Cn&&(Cn.visible=!0),t.scale.setScalar(2.6),t.rotation.y=.12;let n=Cs.clone();n.onBeforeCompile=Cs.onBeforeCompile,n.emissive.set("#ffe9b8"),n.emissiveIntensity=.42,n.fog=!1,t.traverse(u=>{u.isMesh&&!u.userData.ink&&u.name!="eyes"&&!u.name.startsWith("eyes_")&&u!=Cn&&(u.userData.hi=u.material=n)}),gr(t),Ao=1,kn=xo(0),Re.add(kn);let s=xt.g.P.boat,r=s.quaternion.clone(),a=s.position.clone(),o=new Tn,c=Pe.tusche;s.updateMatrixWorld(),Re.fog.density=.012,await ki(0),Ue("splash",.6),await nt(8,u=>{let h=u*u*(3-2*u);di.v=.75+.25*h,kn.position.y=-1.9+h*1.45,t.position.set(-10,-6+h*13.2,-30),kn.material.uniforms.md.value.set(-10,t.position.y+4,-30).sub(tt.position),s.position.y=a.y+h*.75;let d=r.clone().slerp(o,h*0);s.quaternion.copy(d),s.userData.lv=h,c.g.position.y=-1.38+h*.72}),es={b:s,y:s.position.y,tu:c,ty:c.g.position.y};let l=oM();await Qt(...Yp),l(),on.ende1=1,br(),J("end").hidden=!1,Te=0,J("bStart").disabled=!1}function oM(){Pe.moon=ks("moon",ln.moon);let i=ln.falter;return i.position.set(3.9,0,-.2),i.rotation.y=-.9,i.scale.setScalar(1),Re.add(i),Pe.falter=ks("falter",i),Pe.falter.ry=-.9,Pe.moon.ry=.12,Pe.moon.fix=1,()=>{}}var or=0,_o=0,cr=null,vd=null,vo=null,zl=0,cM=0,ma=null,es=null,Ao=0,ag=0,og=0,ys=0,ts=0,Bn=0,Tm=performance.now(),$e=0,bo=0,md=0,Em=[new oe("#5b3aa6"),new oe("#1d4a58")],lM=[new oe("#9c9cff"),new oe("#9fd6e0")],hM=[new oe("#45238a"),new oe("#2a3a68")],uM=[new oe("#ffae66"),new oe("#cfeee6")];function dM(i,e){let t=i.P,n=$e+i.ph,s=i.talk?bo:0;t.mouth&&t.mouth.scale.set(1+s*.1,.28+s*1.25,1),i.blink-=e;let r=i.sleepy||i.blink<.13;i.blink<0&&(i.blink=2+Math.random()*4);let a=i.e??={br:0,lid:0,es:0,ex:0,hx:0,hz:0,sh:0,sq:0,mo:0,mw:0,a0:0,a1:0,a2:0,a3:0},o=i.v??={},c=i.E||{},l=c.arm||(i.talk?yy[i.gest||0]:null),u=c.arm?c.os:l?l[4]:0,h=c.arm?c.of:l?l[5]:0,d=u*Math.sin($e*h),p=Math.min(e,.034);for(let v in a){let E=v[0]=="a"?l?l[+v[1]]+(v=="a0"||v=="a1"?d:-d)*(+v[1]%2?.6:1):0:c[v]||0;for(let R=0;R<2;R++)o[v]=((o[v]||0)+(E-a[v])*230*p/2)*Math.exp(-15*p/2),a[v]+=o[v]*p/2}let g=i.id=="moon"?4.2:1,b=My[i.id],m=r?1:jt(a.lid,0,1);t.eyes&&(t.eyes.scale.set(1+a.es*.42,Math.max(.3,1+a.es),1+a.es*.7),t.eyes.rotation.x=a.ex*(.8+.2*Math.sin($e*5))),t.eyesLid&&(i.ly??=i.g.ly0??=t.eyesLid.position.y,t.eyesLid.visible=m>.05,t.eyesLid.scale.set(t.eyes?t.eyes.scale.x:1,Math.max(.05,m)*(t.eyes?t.eyes.scale.y:1),t.eyes?t.eyes.scale.z*1.02:1),t.eyesLid.position.y=i.ly+b*(1-m)*(t.eyes?t.eyes.scale.y:1)),t.mouth&&(t.mouth.scale.y+=Math.max(0,a.mo)*(.55+.45*s),t.mouth.scale.x*=1+a.mw+Math.max(0,a.mo)*.12);let f=1+a.sq+(i.talk?.018*Math.sin($e*11):0),M=1/Math.sqrt(Math.max(.5,f));i.hop=Math.max(0,(i.hop||0)-e*3.2);let w=Math.sin(Math.min(1,i.hop)*Math.PI)*.16*g*(i.hop>0?1:0),x=a.sh*Math.sin($e*46)*.022;if(i.id=="tilda"){let v=i.path?.length?1:0;i.w=ct(i.w||0,v,1-Math.exp(-e*12));let E=Math.sin(i.st||0)*i.w;t.legL.rotation.x=E*.75,t.legR.rotation.x=-E*.75,t.armL.rotation.set(-E*.6-(i.talk?.45+.3*Math.sin(n*3.1):0),0,.02*Math.sin(n*1.6)+(i.talk?.12:0)),t.armR.rotation.set(E*.6,0,-.02*Math.sin(n*1.6)),t.body.position.y=i.by+Math.abs(Math.cos(i.st||0))*.05*i.w+Math.sin(n*1.8)*.006+w,t.body.position.x=x,t.armL.rotation.set(-E*.6+a.a0,0,.02*Math.sin(n*1.6)+a.a1),t.armR.rotation.set(E*.6+a.a2,0,-.02*Math.sin(n*1.6)+a.a3),t.body.scale.set(M,f,M),t.legL.scale.y=t.legR.scale.y=1/f,t.head.scale.setScalar(1+Math.abs(a.sq)*.5),t.body.rotation.x=a.hx*.35,i.blind&&(t.armL.rotation.x=-1.2+.3*Math.sin(n*7),t.armR.rotation.x=-1.2-.3*Math.sin(n*6)),t.body.rotation.z=E*.035,t.head.rotation.set(.03*Math.sin(n*1.1)+s*.05+Math.min(a.hx,.24),i.look*.6,(i.talk?.05*Math.sin(n*2.3):0)+a.hz),t.brows.position.y=i.bry+(i.talk?.008*Math.sin(n*2.7):0)+a.br}if(i.id=="knips"&&(i.w=ct(i.w||0,i.path?.length?1:0,1-Math.exp(-e*12)),t.body.position.y=i.by+.02*Math.sin(n*2)+w+Math.abs(Math.sin((i.st||0)*1.3))*.09*i.w,t.body.position.x=x,t.body.rotation.z=.11*Math.sin((i.st||0)*1.3)*i.w,t.head.rotation.set(a.hx*.6,0,.05*Math.sin(n*.9)+a.hz),i.my??=i.g.my0??=t.monocle.position.y,i.mv=ct(i.mv||0,a.es>.15?1:0,1-Math.exp(-e*(a.es>.15?16:5))),t.monocle.position.y=i.my-i.mv*.42,t.monocle.rotation.z=i.mv*.6*Math.sin(n*9),t.body.scale.set(M,f,M),t.head.scale.y=jt(1+a.sq*3.4,.55,1.75),t.moustache.scale.set(1+a.mw*.5,1+a.mo*.2,1),t.armR.rotation.x=i.arm||0,t.armL.rotation.set(0,0,.08*Math.sin(n*1.3)+(i.talk?.25*Math.sin(n*4.2):0)),t.armR.rotation.set(i.arm||0,0,-.08*Math.sin(n*1.1)-(i.talk?.2*Math.sin(n*3.7):0)-jt(a.a1,-.3,1.1)*.75),t.armL.rotation.z+=jt(a.a1,-.3,1.1)*.75,t.pinchL.rotation.z=-.28*Math.max(0,Math.sin(n*(i.talk?9:1.4))),t.pinchR.rotation.z=.28*Math.max(0,Math.sin(n*(i.talk?8:1.1)+2)),t.moustache.rotation.z=s*.12*Math.sin(n*14)),i.id=="tusche"||i.id=="tako"){t.body.position.y=i.by+w,t.body.position.x=x,t.body.rotation.set(a.hx*.5,.12*Math.sin(n*.7),.06*Math.sin(n*1.2)+(i.talk?.05*Math.sin(n*3):0)+a.hz*.7),t.body.scale.set((1+.015*Math.sin(n*2))*M,(1-.02*Math.sin(n*2))*(1+(f-1)*1.5),(1+.015*Math.sin(n*2))*M);for(let v=0;v<8;v++){let E=t["ten"+v],R=(i.talk&&v%3==0?.7:0)+jt(a.a1,0,2.4)*.42;E.rotation.set(.1*Math.sin(n*1.3+v),.16*Math.sin(n*1.1+v*1.7),.1*Math.cos(n*1.5+v)+R*(.5+.5*Math.sin(n*3+v))*Math.sign(Math.cos(v*Math.PI/4+.2)))}t.lashes&&(t.lashes.visible=!r),i.id=="tako"&&(t.brows.position.y=i.bry+a.br,t.hut.rotation.z=.05*Math.sin(n*1.3)+a.hz*.4,t.hut.position.y=(i.hy??=t.hut.position.y)+Math.max(0,a.es)*.22,t.moustache.rotation.z=s*.14*Math.sin(n*13))}if(i.id=="falter"){let v=i.talk?7:1.6;t.wingL.rotation.y=.35+.22*Math.sin(n*v),t.wingR.rotation.y=-.35-.22*Math.sin(n*v),t.body.position.y=i.by+.03*Math.sin(n*1.5)+w,t.body.position.x=x,t.head.rotation.set(s*.04+a.hx,i.talk?0:.42+.05*Math.sin(n*.6),.04*Math.sin(n*1.2)+a.hz);let E=a.es*1.6-a.hx*1.8;t.antL.rotation.z=.1*Math.sin(n*2.1)+E*.6,t.antR.rotation.z=-.1*Math.sin(n*2.4)-E*.6,t.wingL.rotation.y-=a.es*.9,t.wingR.rotation.y+=a.es*.9,t.body.scale.set(M,f,M),t.head.scale.setScalar(1+Math.abs(a.sq)*.6),t.armL.rotation.x=i.talk?-.25*Math.max(0,Math.sin(n*2.6)):0,t.armR.rotation.x=i.talk?-.2*Math.max(0,Math.sin(n*2.1+2)):0,t.armL.rotation.z=jt(a.a1,-.2,2)*.6,t.armR.rotation.z=jt(a.a3,-2,.2)*.6,t.body.rotation.x=a.hx*.4}if(i.id=="wolf"||i.id=="biber"||i.id=="frosch"||i.id=="stelz"){let v=i.id=="frosch",E=jt;t.body.position.y=i.by+w+.012*Math.sin(n*1.7)+(v?.05*Math.max(0,Math.sin(n*.9))**6:0),t.body.position.x=x,t.body.scale.set(M,f,M),t.body.rotation.x=a.hx*.3,v&&(t.body.rotation.z=a.hz*.8),t.head&&(t.head.rotation.set(Math.min(a.hx,.3)*.8+s*.06,.12*Math.sin(n*.6),a.hz+.03*Math.sin(n*1.1)),t.head.scale.setScalar(1+Math.abs(a.sq)*.5)),t.brows&&(t.brows.position.y=i.bry+a.br*1.1),t.tail&&t.tail.rotation.set(i.id=="biber"?.12*Math.sin(n*3)+(i.talk?.25*Math.sin(n*9):0):0,.25*Math.sin(n*1.4),0);let R=i.id=="wolf"&&!i.talk&&!c.arm?.09*Math.sin(n*7):0;t.armL.rotation.set(E(a.a0,-1.4,.6)*.55+R,0,E(a.a1,-.3,2.2)*.55),t.armR.rotation.set(E(a.a2,-1.6,.6)*.55-R,0,E(a.a3,-2.2,.3)*.55),i.id=="stelz"&&(t.body.rotation.z=.035*Math.sin(n*.9)+(i.wob||0)*.22*Math.sin(n*22),i.wob=Math.max(0,(i.wob||0)-e*.9)),i.shine&&(t.krone.rotation.y+=e*i.shine)}if(i.id=="moon"){t.body.rotation.set(.02*Math.sin(n*.8)+a.hx*.5,.05*Math.sin(n*.5),.03*Math.sin(n*.7)+a.hz*.8),t.body.position.x=x*3,t.body.position.y=i.by+w;{let E=1+.006*Math.sin(n*1.3);t.body.scale.set(E*M,E*f,E*M)}t.brows.position.y=i.bry+(i.talk?.05*Math.sin(n*2.4):-.05*!Ie.gBox)+Ao*.14+a.br*g*.8,t.mouth.scale.x*=1+Ao*.25,t.brows.scale.y=1;let v=i.g;if(v.brille?.visible&&wn==3&&!Gt){let E=Math.max(0,a.es)*.75;v.brille.position.y=(Ie.cool?.62:0)+(Ie.cool?0:E),v.brille.position.z=(Ie.cool?-.28:0)-(Ie.cool?0:E*.38)}v.fisch?.visible&&(v.fisch.rotation.z=.1+.07*Math.sin(n*2.1)+s*.09*Math.sin(n*15),v.fisch.position.y=1.5+Math.max(0,a.es)*.35)}if(i.want!=null){let v=((i.want-i.g.rotation.y+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;i.g.rotation.y+=v*(1-Math.exp(-e*9))}}function fM(i){i.by=i.P.body.position.y,i.bry=i.P.brows?.position.y,i.i=1}function yd(i){$e+=i,ns.material.uniforms.t.value=$e,ns.material.uniforms.n.value=di.v;let e=di.v;vd?Re.fog.color.copy(vd).lerp(Em[1],Math.max(0,e-.66)*.8):Re.fog.color.lerpColors(...Em,e),ui.color.lerpColors(...lM,e),ui.groundColor.lerpColors(...hM,e),Ht.color.lerpColors(...uM,e),xt?.d.tag&&(ui.color.set("#ffe9d0"),ui.groundColor.set("#d08a78"),Ht.color.set("#fff0c4")),lr&&!lr.weg&&(lr.rotation.z=.12*Math.sin($e*.8),lr.position.y=6.1+.15*Math.sin($e*1.1));for(let n of[...Gl])n.t=Math.min(1,n.t+i/n.d),n.f(n.t),n.t>=1&&(Gl.splice(Gl.indexOf(n),1),n.r());if(pa&&Ft.state=="running"&&Ii){th.getByteTimeDomainData(cm);let n=0;for(let r of cm)n+=(r-128)**2;let s=jt(Math.sqrt(n/256)/24,0,1);bo=ct(bo,s||.3+.3*Math.sin($e*17)*0,.45)}else bo=pa?.45+.45*Math.sin($e*16):bo*.8;if(q?.g.parent){let n=q.g.position;if(q.path?.length){let[s,r]=q.path[0],a=s-n.x,o=r-n.z,c=Math.hypot(a,o),l=2.9*i;q.want=Math.atan2(a,o)+(q.id=="knips"?1.35:0),q.st=(q.st||0)+i*10.5,md+=i,md>.3&&(md=0,Ue((Ey[Lt]||"step")+(Math.random()*3|0),.5),xt.d.indoor||Ny(n.x,n.z)),c<=l?(n.x=s,n.z=r,q.path.shift(),q.path.length||(q.id=="knips"&&(q.want-=1.35),q.arr?.(!0))):(n.x+=a/c*l,n.z+=o/c*l)}for(let s of[q,...Object.values(Pe)])s.i||(s.g.i0==null?(fM(s),s.g.i0=[s.by,s.bry]):([s.by,s.bry]=s.g.i0,s.i=1)),dM(s,i)}for(let n of ar)n($e);for(let n of Wm){if(n.life<=0){n.visible=!1;continue}n.visible=!0,n.life-=i*2.2,n.position.y+=i*.25,n.scale.setScalar(.45+(1-n.life)*.55),n.material.opacity=.34*Math.max(0,n.life)}if(an&&!Gt&&!Pn&&(xm-=i)<0){xm=13+Math.random()*20;let n=Ay[Lt];n&&!pa&&Ue(n[Math.random()*n.length|0],.22)}Vy(i);let t=1-.93*jl;ui.intensity=(ui.b||1.5)*t,Ht.intensity=(Ht.b||2)*(1-jl),Pm.color.setRGB(1.5*t,1.35*t,1.2*t);for(let n of Xl){n.visible=je<2&&n.a.g.visible;let s=n.a.id=="moon"?3.6:n.a.id=="tilda"?1:1.5;n.scale.set(s,s,1),n.position.set(n.a.g.position.x,.05,n.a.g.position.z)}if(an&&!Te&&!Gt&&!Pn?(zl+=i,zl>40&&!q.path.length&&(zl=0,on.warten++,br(),Te++,Xe(),Qt((q.id=="knips"?nm:Jp)[cM++%5]).then(()=>{Te--,Xe()}))):zl=0,wd.forEach((n,s)=>{n.intensity=t*n.base*(.92+.08*Math.sin($e*9+s*2)+.05*Math.sin($e*23+s*5))}),je>0){let n=To.geometry.attributes.position;for(let s=0;s<n.count;s++)n.array[s*3]+=Math.sin($e*.4+s)*.0022,n.array[s*3+1]+=.0016+.001*Math.sin($e+s),n.array[s*3+1]>5&&(n.array[s*3+1]=0);n.needsUpdate=!0}if(xt?.g.P.lens&&Lt=="tower"&&(xt.g.P.lens.rotation.y=$e*.2),vo&&(vo.rotation.z=.12*Math.sin($e*.8),vo.position.y=5+.12*Math.sin($e*1.1)),es&&(es.b.position.y=es.y+.06*Math.sin($e*1.2),es.b.rotation.z=.02*Math.sin($e*.9),es.tu.g.position.y=es.ty+.05*Math.sin($e*1.5)),xt){let n=xt.d.cam,s=jt(1.25/tt.aspect,1,2.4);ys=ct(ys,s>1.15?jt((ma==null?q.g.position.x:ct(q.g.position.x,ma,.55))-n.t[0],n.t[0]>1?-5.8:-3,n.t[0]>1?6.6:2.6):jt((q.g.position.x-n.t[0])*.62,...n.track),1-Math.exp(-i*2.2)),an||(ys=0),tt.fov=n.fov*(1+(s-1)*.32),tt.updateProjectionMatrix();let r=Gt&&Lt=="harbor",a=Bn;if(r)tt.position.set(1.2+Math.sin($e*.1)*.3,3.1,11.5),tt.lookAt(-2.2,3.1,-6);else if(tt.position.set(n.p[0]+ys+ag*.5+a*Math.sin($e*40),n.p[1]-og*.3+ts*.3+a*Math.cos($e*47),n.p[2]),cr&&!Gt)if(or=ct(or,_o,1-Math.exp(-i*(_o?9:5))),or>.01){let o=cn().copy(cr.g.position);o.y+=ih[cr.id]*cr.g.scale.y*.74;let c=cn(n.t[0]+ys*.92,n.t[1]+ts,n.t[2]).lerp(o,or*.86);tt.position.lerp(o,or*(cr.id=="moon"?.22:.42)),tt.lookAt(c),tt.rotation.z+=or*.045*(cr.id=="tilda"?-1:1)}else tt.lookAt(n.t[0]+ys*.92,n.t[1]+ts,n.t[2]);else tt.lookAt(n.t[0]+ys*.92,n.t[1]+ts,n.t[2]);tt.updateMatrixWorld(),Hy(),Bm()}}var pM=0,Md=()=>{sy(),je==2&&!(pM++&1)&&(ut.shadowMap.needsUpdate=!0),it.px?(ut.setRenderTarget(eh),ut.render(Re,tt),ut.setRenderTarget(null),ut.render(Ed,Wl)):je>2?mr.render():ut.render(Re,tt)},Ol=0,Bl=0,gd=0;function mM(i){if(it.fps&&(bd=ct(bd,i,.06),$e-Am>.4&&(Am=$e,J("fpsv").textContent=Math.round(1e3/bd)+" fps · Stufe "+["sehr niedrig","niedrig","mittel","hoch"][je]+" · "+Math.round(Ms*100)+" %")),it.q!="auto"||Te&&!pa||i>400){Ol=Bl=0;return}if(Ol+=i,++Bl<40)return;let e=Ol/Bl;if(Ol=Bl=0,e<24){gd=0;return}if(!(++gd<2)){if(gd=0,Ms>.75)Ms-=.15;else if(je>0)je--,Ms=1,it.aq=je,Hn.cfg(it);else if(Ms>.5)Ms-=.1;else return;wo()}}var bd=16,Am=0;function cg(){requestAnimationFrame(cg);let i=performance.now(),e=i-Tm;Tm=i,!(document.hidden||xd)&&(yd(Math.min(.05,e/1e3)),Md(),mM(e))}var Rm=()=>new Promise(i=>setTimeout(i,16)),Vl=Promise.resolve(),lg,gM=new Promise(i=>lg=i);(async()=>{try{wo(),jm(null);let i=["harbor","tilda","knips","tusche","gull"],e=i.reduce((a,o)=>a+(um[o]||3e5),0),t=0,n=["Der Mond wird höflich gebeten …","Das Meer wird gesucht …","Die Möwe wird bestochen …","Pflastersteine werden einzeln verärgert …","Der Zoll macht Mittagspause …","Pixel werden von Hand entstaubt …"],s=setInterval(()=>J("lt").textContent=n[++t%n.length],2200),r=a=>J("lb").style.width=Math.round(a*100)+"%";ql=()=>{let a=0;for(let o of i)a+=Math.min(Nm[o]||0,um[o]||3e5);r(.05+.8*a/e)},await Promise.all(i.map(Ci)),ql=null,r(.88),await Rm(),Vl=(async()=>{await gM,await _y();for(let a of["items2","items3","moon","falter"])await Ci(a),await Rm();for(let a of["take","click","step0","step1","step2","door","good"])nh(`audio/${a}.mp3`);(async()=>{for(let a in Lm)await Fm(a).catch(()=>{})})()})(),Vl.catch(()=>{}),q=is=ks("tilda",ln.tilda),Rd=ks("knips",ln.knips),In.n="x",await _r("harbor"),In={},q.g.position.set(1,0,1),q.g.rotation.y=.1,r(1),clearInterval(s),Pn||(yd(.02),Md()),J("lade").classList.add("weg"),setTimeout(()=>J("lade").hidden=!0,700),J("ladt").hidden=!0,J("knoepfe").hidden=!1,lg(),Pn&&await Vl,J("bStart").disabled=J("bCh2").disabled=J("bCh3").disabled=!1,Hn.get()?.s&&(J("bCont").hidden=!1),window.claude?.hot?.snapshot?.(()=>an&&!Gt?{ch:wn,F:{...Ie},inv:[...Zn],s:Lt,p:[q.g.position.x,q.g.position.z]}:null),Pn?window.G={icons:()=>So,swap:kd,sky:ns,pl:()=>q.id,say:Qt,emo:nn,g:ft,setQ:a=>{je=a,wo()},R:ut,info:()=>({calls:ut.info.render.calls,tri:ut.info.render.triangles}),LOG:Om,step:yd,draw:Md,act:pr,enter:_r,begin:Ps,S:Re,cam:tt,spots:()=>$l().map(a=>a.id),spot:a=>$l().find(o=>o.id==a),combine:(a,o)=>ft.combine(a,o),st:()=>({F:Ie,inv:Zn,cur:Lt,busy:Te,ending:Gt}),til:q,night:di,actors:Pe,hint:()=>ft.hint(),setF:a=>Object.assign(Ie,a),hud:Xe,hit:sh,proj:As}:cg(),J("fade").style.opacity=0;try{let a=sessionStorage.getItem("ms_start");if(sessionStorage.removeItem("ms_start"),a){let o=JSON.parse(a);Ps(o.ch?o:null)}}catch{}}catch(i){console.error(i),J("fade").style.opacity=0,J("lt").textContent="Laden fehlgeschlagen. Bitte die Seite neu laden."}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
