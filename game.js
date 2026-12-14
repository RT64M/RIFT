(()=>{var _p=Object.defineProperty;var yv=(t,e,n)=>e in t?_p(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var _v=(t,e)=>{for(var n in e)_p(t,n,{get:e[n],enumerable:!0})};var so=(t,e,n)=>yv(t,typeof e!="symbol"?e+"":e,n);var Hp=0,hf=1,Gp=2;var uf=1,Wp=2,Ti=3,li=0,ln=1,Pt=2,ji=0,qi=1,Hn=2,ff=3,df=4,Xp=5,Ls=100,qp=101,Yp=102,Zp=103,$p=104,Jp=200,Kp=201,jp=202,Qp=203,Zl=204,$l=205,em=206,tm=207,nm=208,im=209,sm=210,rm=211,am=212,om=213,lm=214,Sc=0,wc=1,Tc=2,ar=3,Ec=4,Ac=5,bc=6,Cc=7,pf=0,cm=1,hm=2,Qi=0,um=1,fm=2,dm=3,pm=4,mm=5,gm=6,xm=7;var mf=300,ur=301,fr=302,Rc=303,Ic=304,Uo=306,Jl=1e3,Is=1001,Kl=1002,Cn=1003,vm=1004;var No=1005;var ci=1006,Pc=1007;var Fs=1008;var Ei=1009,gf=1010,xf=1011,xa=1012,Lc=1013,ks=1014,hi=1015,va=1016,Dc=1017,Uc=1018,ya=1020,vf=35902,yf=35899,_f=1021,Mf=1022,Kn=1023,ha=1026,_a=1027,Nc=1028,zc=1029,Sf=1030,Fc=1031;var kc=1033,zo=33776,Fo=33777,ko=33778,Oo=33779,Oc=35840,Bc=35841,Vc=35842,Hc=35843,Gc=36196,Wc=37492,Xc=37496,qc=37808,Yc=37809,Zc=37810,$c=37811,Jc=37812,Kc=37813,jc=37814,Qc=37815,eh=37816,th=37817,nh=37818,ih=37819,sh=37820,rh=37821,ah=36492,oh=36494,lh=36495,ch=36283,hh=36284,uh=36285,fh=36286;var mo=2300,jl=2301,Yl=2302,rf=2400,af=2401,of=2402;var ym=3200,_m=3201;var Mm=0,Sm=1,es="",en="srgb",or="srgb-linear",go="linear",pt="srgb";var rr=7680;var lf=519,wm=512,Tm=513,Em=514,wf=515,Am=516,bm=517,Cm=518,Rm=519,Ql=35044,dh=35048;var Tf="300 es",oi=2e3,xo=2001;var Yi=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pu=Math.PI/180,ec=180/Math.PI;function Ps(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[t&255]+pn[t>>8&255]+pn[t>>16&255]+pn[t>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[n&63|128]+pn[n>>8&255]+"-"+pn[n>>16&255]+pn[n>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function rt(t,e,n){return Math.max(e,Math.min(n,t))}function Mv(t,e){return(t%e+e)%e}function Lu(t,e,n){return(1-n)*t+n*e}function _i(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function xt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Ze=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=rt(this.x,e.x,n.x),this.y=rt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=rt(this.x,e,n),this.y=rt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zi=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],f=r[a+0],h=r[a+1],p=r[a+2],x=r[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=u,e[n+3]=d;return}if(o===1){e[n+0]=f,e[n+1]=h,e[n+2]=p,e[n+3]=x;return}if(d!==x||l!==f||c!==h||u!==p){let g=1-o,m=l*f+c*h+u*p+d*x,v=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let S=Math.sqrt(y),E=Math.atan2(S,m*v);g=Math.sin(g*E)/S,o=Math.sin(o*E)/S}let _=o*v;if(l=l*g+f*_,c=c*g+h*_,u=u*g+p*_,d=d*g+x*_,g===1-o){let S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],f=r[a+1],h=r[a+2],p=r[a+3];return e[n]=o*p+u*d+l*h-c*f,e[n+1]=l*p+u*f+c*d-o*h,e[n+2]=c*p+u*h+o*f-l*d,e[n+3]=u*p-o*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),f=l(i/2),h=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"YZX":this._x=f*u*d+c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d-f*h*p;break;case"XZY":this._x=f*u*d-c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d+f*h*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],u=n[6],d=n[10],f=i+o+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(i>o&&i>d){let h=2*Math.sqrt(1+i-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>d){let h=2*Math.sqrt(1+o-i-d);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-i-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-n;return this._w=h*a+n*this._w,this._x=h*i+n*this._x,this._y=h*s+n*this._y,this._z=h*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-n)*u)/c,f=Math.sin(n*u)/c;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Mp.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Mp.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*n-r*s),d=2*(r*i-a*n);return this.x=n+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=rt(this.x,e.x,n.x),this.y=rt(this.y,e.y,n.y),this.z=rt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=rt(this.x,e,n),this.y=rt(this.y,e,n),this.z=rt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Du.copy(this).projectOnVector(e),this.sub(Du)}reflect(e){return this.sub(Du.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Du=new V,Mp=new Zi,Qe=class t{constructor(e,n,i,s,r,a,o,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=n,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],p=i[8],x=s[0],g=s[3],m=s[6],v=s[1],y=s[4],_=s[7],S=s[2],E=s[5],A=s[8];return r[0]=a*x+o*v+l*S,r[3]=a*g+o*y+l*E,r[6]=a*m+o*_+l*A,r[1]=c*x+u*v+d*S,r[4]=c*g+u*y+d*E,r[7]=c*m+u*_+d*A,r[2]=f*x+h*v+p*S,r[5]=f*g+h*y+p*E,r[8]=f*m+h*_+p*A,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return n*a*u-n*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*r,h=c*r-a*l,p=n*d+i*f+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(u*n-s*l)*x,e[5]=(s*r-o*n)*x,e[6]=h*x,e[7]=(i*l-c*n)*x,e[8]=(a*n-i*r)*x,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Uu.makeScale(e,n)),this}rotate(e){return this.premultiply(Uu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Uu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uu=new Qe;function Ef(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function vo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Im(){let t=vo("canvas");return t.style.display="block",t}var Sp={};function ua(t){t in Sp||(Sp[t]=!0,console.warn(t))}function Pm(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var wp=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tp=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sv(){let t={enabled:!0,workingColorSpace:or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=ca(s.r),s.g=ca(s.g),s.b=ca(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ua("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ua("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[or]:{primaries:e,whitePoint:i,transfer:go,toXYZ:wp,fromXYZ:Tp,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:wp,fromXYZ:Tp,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),t}var ct=Sv();function Xi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ca(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var qr,tc=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qr===void 0&&(qr=vo("canvas")),qr.width=e.width,qr.height=e.height;let s=qr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=qr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=vo("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Xi(n[i]/255)*255):n[i]=Xi(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wv=0,fa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wv++}),this.uuid=Ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nu(s[a].image)):r.push(Nu(s[a]))}else r=Nu(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function Nu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?tc.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tv=0,zu=new V,wn=class t extends Yi{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Is,s=Is,r=ci,a=Fs,o=Kn,l=Ei,c=t.DEFAULT_ANISOTROPY,u=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=Ps(),this.name="",this.source=new fa(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zu).x}get height(){return this.source.getSize(zu).y}get depth(){return this.source.getSize(zu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jl:e.x=e.x-Math.floor(e.x);break;case Is:e.x=e.x<0?0:1;break;case Kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jl:e.y=e.y-Math.floor(e.y);break;case Is:e.y=e.y<0?0:1;break;case Kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=mf;wn.DEFAULT_ANISOTROPY=1;var Ht=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(c+1)/2,_=(h+1)/2,S=(m+1)/2,E=(u+f)/4,A=(d+x)/4,I=(p+g)/4;return y>_&&y>S?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=A/i):_>S?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=I/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=A/r,s=I/r),this.set(i,s,r,n),this}let v=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(d-x)/v,this.z=(f-u)/v,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=rt(this.x,e.x,n.x),this.y=rt(this.y,e.y,n.y),this.z=rt(this.z,e.z,n.z),this.w=rt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=rt(this.x,e,n),this.y=rt(this.y,e,n),this.z=rt(this.z,e,n),this.w=rt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nc=class extends Yi{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ht(0,0,e,n),this.scissorTest=!1,this.viewport=new Ht(0,0,e,n);let s={width:e,height:n,depth:i.depth},r=new wn(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let n={minFilter:ci,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new fa(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends nc{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},yo=class extends wn{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ic=class extends wn{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=class{constructor(e=new V(1/0,1/0,1/0),n=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(si.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(si.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=si.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tl.copy(i.boundingBox)),Tl.applyMatrix4(e.matrixWorld),this.union(Tl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),El.subVectors(this.max,ro),Yr.subVectors(e.a,ro),Zr.subVectors(e.b,ro),$r.subVectors(e.c,ro),Ts.subVectors(Zr,Yr),Es.subVectors($r,Zr),tr.subVectors(Yr,$r);let n=[0,-Ts.z,Ts.y,0,-Es.z,Es.y,0,-tr.z,tr.y,Ts.z,0,-Ts.x,Es.z,0,-Es.x,tr.z,0,-tr.x,-Ts.y,Ts.x,0,-Es.y,Es.x,0,-tr.y,tr.x,0];return!Fu(n,Yr,Zr,$r,El)||(n=[1,0,0,0,1,0,0,0,1],!Fu(n,Yr,Zr,$r,El))?!1:(Al.crossVectors(Ts,Es),n=[Al.x,Al.y,Al.z],Fu(n,Yr,Zr,$r,El))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new V,new V,new V,new V,new V,new V,new V,new V],si=new V,Tl=new Mi,Yr=new V,Zr=new V,$r=new V,Ts=new V,Es=new V,tr=new V,ro=new V,El=new V,Al=new V,nr=new V;function Fu(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){nr.fromArray(t,r);let o=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),l=e.dot(nr),c=n.dot(nr),u=i.dot(nr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ev=new Mi,ao=new V,ku=new V,Si=class{constructor(e=new V,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):Ev.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let n=ao.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(ao,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ku.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(ku)),this.expandByPoint(ao.copy(e.center).sub(ku))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vi=new V,Ou=new V,bl=new V,As=new V,Bu=new V,Cl=new V,Vu=new V,sc=class{constructor(e=new V,n=new V(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Vi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,n),Vi.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Ou.copy(e).add(n).multiplyScalar(.5),bl.copy(n).sub(e).normalize(),As.copy(this.origin).sub(Ou);let r=e.distanceTo(n)*.5,a=-this.direction.dot(bl),o=As.dot(this.direction),l=-As.dot(bl),c=As.lengthSq(),u=Math.abs(1-a*a),d,f,h,p;if(u>0)if(d=a*l-o,f=a*o-l,p=r*u,d>=0)if(f>=-p)if(f<=p){let x=1/u;d*=x,f*=x,h=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),h=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ou).addScaledVector(bl,f),h}intersectSphere(e,n){Vi.subVectors(e.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,n,i,s,r){Bu.subVectors(n,e),Cl.subVectors(i,e),Vu.crossVectors(Bu,Cl);let a=this.direction.dot(Vu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;As.subVectors(this.origin,e);let l=o*this.direction.dot(Cl.crossVectors(As,Cl));if(l<0)return null;let c=o*this.direction.dot(Bu.cross(As));if(c<0||l+c>a)return null;let u=-o*As.dot(Vu);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vt=class t{constructor(e,n,i,s,r,a,o,l,c,u,d,f,h,p,x,g){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,u,d,f,h,p,x,g)}set(e,n,i,s,r,a,o,l,c,u,d,f,h,p,x,g){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=f,m[3]=h,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/Jr.setFromMatrixColumn(e,0).length(),r=1/Jr.setFromMatrixColumn(e,1).length(),a=1/Jr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*u,h=a*d,p=o*u,x=o*d;n[0]=l*u,n[4]=-l*d,n[8]=c,n[1]=h+p*c,n[5]=f-x*c,n[9]=-o*l,n[2]=x-f*c,n[6]=p+h*c,n[10]=a*l}else if(e.order==="YXZ"){let f=l*u,h=l*d,p=c*u,x=c*d;n[0]=f+x*o,n[4]=p*o-h,n[8]=a*c,n[1]=a*d,n[5]=a*u,n[9]=-o,n[2]=h*o-p,n[6]=x+f*o,n[10]=a*l}else if(e.order==="ZXY"){let f=l*u,h=l*d,p=c*u,x=c*d;n[0]=f-x*o,n[4]=-a*d,n[8]=p+h*o,n[1]=h+p*o,n[5]=a*u,n[9]=x-f*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let f=a*u,h=a*d,p=o*u,x=o*d;n[0]=l*u,n[4]=p*c-h,n[8]=f*c+x,n[1]=l*d,n[5]=x*c+f,n[9]=h*c-p,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let f=a*l,h=a*c,p=o*l,x=o*c;n[0]=l*u,n[4]=x-f*d,n[8]=p*d+h,n[1]=d,n[5]=a*u,n[9]=-o*u,n[2]=-c*u,n[6]=h*d+p,n[10]=f-x*d}else if(e.order==="XZY"){let f=a*l,h=a*c,p=o*l,x=o*c;n[0]=l*u,n[4]=-d,n[8]=c*u,n[1]=f*d+x,n[5]=a*u,n[9]=h*d-p,n[2]=p*d-h,n[6]=o*u,n[10]=x*d+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Av,e,bv)}lookAt(e,n,i){let s=this.elements;return On.subVectors(e,n),On.lengthSq()===0&&(On.z=1),On.normalize(),bs.crossVectors(i,On),bs.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),bs.crossVectors(i,On)),bs.normalize(),Rl.crossVectors(On,bs),s[0]=bs.x,s[4]=Rl.x,s[8]=On.x,s[1]=bs.y,s[5]=Rl.y,s[9]=On.y,s[2]=bs.z,s[6]=Rl.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],y=i[7],_=i[11],S=i[15],E=s[0],A=s[4],I=s[8],T=s[12],M=s[1],R=s[5],b=s[9],U=s[13],k=s[2],F=s[6],O=s[10],B=s[14],W=s[3],q=s[7],K=s[11],ne=s[15];return r[0]=a*E+o*M+l*k+c*W,r[4]=a*A+o*R+l*F+c*q,r[8]=a*I+o*b+l*O+c*K,r[12]=a*T+o*U+l*B+c*ne,r[1]=u*E+d*M+f*k+h*W,r[5]=u*A+d*R+f*F+h*q,r[9]=u*I+d*b+f*O+h*K,r[13]=u*T+d*U+f*B+h*ne,r[2]=p*E+x*M+g*k+m*W,r[6]=p*A+x*R+g*F+m*q,r[10]=p*I+x*b+g*O+m*K,r[14]=p*T+x*U+g*B+m*ne,r[3]=v*E+y*M+_*k+S*W,r[7]=v*A+y*R+_*F+S*q,r[11]=v*I+y*b+_*O+S*K,r[15]=v*T+y*U+_*B+S*ne,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*l*d-s*c*d-r*o*f+i*c*f+s*o*h-i*l*h)+x*(+n*l*h-n*c*f+r*a*f-s*a*h+s*c*u-r*l*u)+g*(+n*c*d-n*o*h-r*a*d+i*a*h+r*o*u-i*c*u)+m*(-s*o*u-n*l*d+n*o*f+s*a*d-i*a*f+i*l*u)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],p=e[12],x=e[13],g=e[14],m=e[15],v=d*g*c-x*f*c+x*l*h-o*g*h-d*l*m+o*f*m,y=p*f*c-u*g*c-p*l*h+a*g*h+u*l*m-a*f*m,_=u*x*c-p*d*c+p*o*h-a*x*h-u*o*m+a*d*m,S=p*d*l-u*x*l-p*o*f+a*x*f+u*o*g-a*d*g,E=n*v+i*y+s*_+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=v*A,e[1]=(x*f*r-d*g*r-x*s*h+i*g*h+d*s*m-i*f*m)*A,e[2]=(o*g*r-x*l*r+x*s*c-i*g*c-o*s*m+i*l*m)*A,e[3]=(d*l*r-o*f*r-d*s*c+i*f*c+o*s*h-i*l*h)*A,e[4]=y*A,e[5]=(u*g*r-p*f*r+p*s*h-n*g*h-u*s*m+n*f*m)*A,e[6]=(p*l*r-a*g*r-p*s*c+n*g*c+a*s*m-n*l*m)*A,e[7]=(a*f*r-u*l*r+u*s*c-n*f*c-a*s*h+n*l*h)*A,e[8]=_*A,e[9]=(p*d*r-u*x*r-p*i*h+n*x*h+u*i*m-n*d*m)*A,e[10]=(a*x*r-p*o*r+p*i*c-n*x*c-a*i*m+n*o*m)*A,e[11]=(u*o*r-a*d*r-u*i*c+n*d*c+a*i*h-n*o*h)*A,e[12]=S*A,e[13]=(u*x*s-p*d*s+p*i*f-n*x*f-u*i*g+n*d*g)*A,e[14]=(p*o*s-a*x*s-p*i*l+n*x*l+a*i*g-n*o*g)*A,e[15]=(a*d*s-u*o*s+u*i*l-n*d*l-a*i*f+n*o*f)*A,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,u=a+a,d=o+o,f=r*c,h=r*u,p=r*d,x=a*u,g=a*d,m=o*d,v=l*c,y=l*u,_=l*d,S=i.x,E=i.y,A=i.z;return s[0]=(1-(x+m))*S,s[1]=(h+_)*S,s[2]=(p-y)*S,s[3]=0,s[4]=(h-_)*E,s[5]=(1-(f+m))*E,s[6]=(g+v)*E,s[7]=0,s[8]=(p+y)*A,s[9]=(g-v)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=Jr.set(s[0],s[1],s[2]).length(),a=Jr.set(s[4],s[5],s[6]).length(),o=Jr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ri.copy(this);let c=1/r,u=1/a,d=1/o;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=u,ri.elements[5]*=u,ri.elements[6]*=u,ri.elements[8]*=d,ri.elements[9]*=d,ri.elements[10]*=d,n.setFromRotationMatrix(ri),i.x=r,i.y=a,i.z=o,this}makePerspective(e,n,i,s,r,a,o=oi,l=!1){let c=this.elements,u=2*r/(n-e),d=2*r/(i-s),f=(n+e)/(n-e),h=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===oi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===xo)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=oi,l=!1){let c=this.elements,u=2/(n-e),d=2/(i-s),f=-(n+e)/(n-e),h=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===oi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===xo)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Jr=new V,ri=new vt,Av=new V(0,0,0),bv=new V(1,1,1),bs=new V,Rl=new V,On=new V,Ep=new vt,Ap=new Zi,wi=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],h=s[10];switch(n){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Ep.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ep,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Ap.setFromEuler(this),this.setFromQuaternion(Ap,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var _o=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cv=0,bp=new V,Kr=new Zi,Hi=new vt,Il=new V,oo=new V,Rv=new V,Iv=new Zi,Cp=new V(1,0,0),Rp=new V(0,1,0),Ip=new V(0,0,1),Pp={type:"added"},Pv={type:"removed"},jr={type:"childadded",child:null},Hu={type:"childremoved",child:null},Tn=class t extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new V,n=new wi,i=new Zi,s=new V(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new Qe}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Kr.setFromAxisAngle(e,n),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,n){return Kr.setFromAxisAngle(e,n),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(Cp,e)}rotateY(e){return this.rotateOnAxis(Rp,e)}rotateZ(e){return this.rotateOnAxis(Ip,e)}translateOnAxis(e,n){return bp.copy(e).applyQuaternion(this.quaternion),this.position.add(bp.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Cp,e)}translateY(e){return this.translateOnAxis(Rp,e)}translateZ(e){return this.translateOnAxis(Ip,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Il.copy(e):Il.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(oo,Il,this.up):Hi.lookAt(Il,oo,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),Kr.setFromRotationMatrix(Hi),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pp),jr.child=e,this.dispatchEvent(jr),jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Pv),Hu.child=e,this.dispatchEvent(Hu),Hu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pp),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,Rv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,Iv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),h=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Tn.DEFAULT_UP=new V(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new V,Gi=new V,Gu=new V,Wi=new V,Qr=new V,ea=new V,Lp=new V,Wu=new V,Xu=new V,qu=new V,Yu=new Ht,Zu=new Ht,$u=new Ht,$n=class t{constructor(e=new V,n=new V,i=new V){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),ai.subVectors(e,n),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){ai.subVectors(s,n),Gi.subVectors(i,n),Gu.subVectors(e,n);let a=ai.dot(ai),o=ai.dot(Gi),l=ai.dot(Gu),c=Gi.dot(Gi),u=Gi.dot(Gu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,h=(c*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-h-p,p,h)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return Yu.setScalar(0),Zu.setScalar(0),$u.setScalar(0),Yu.fromBufferAttribute(e,n),Zu.fromBufferAttribute(e,i),$u.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yu,r.x),a.addScaledVector(Zu,r.y),a.addScaledVector($u,r.z),a}static isFrontFacing(e,n,i,s){return ai.subVectors(i,n),Gi.subVectors(e,n),ai.cross(Gi).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),ai.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;Qr.subVectors(s,i),ea.subVectors(r,i),Wu.subVectors(e,i);let l=Qr.dot(Wu),c=ea.dot(Wu);if(l<=0&&c<=0)return n.copy(i);Xu.subVectors(e,s);let u=Qr.dot(Xu),d=ea.dot(Xu);if(u>=0&&d<=u)return n.copy(s);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),n.copy(i).addScaledVector(Qr,a);qu.subVectors(e,r);let h=Qr.dot(qu),p=ea.dot(qu);if(p>=0&&h<=p)return n.copy(r);let x=h*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),n.copy(i).addScaledVector(ea,o);let g=u*p-h*d;if(g<=0&&d-u>=0&&h-p>=0)return Lp.subVectors(r,s),o=(d-u)/(d-u+(h-p)),n.copy(s).addScaledVector(Lp,o);let m=1/(g+x+f);return a=x*m,o=f*m,n.copy(i).addScaledVector(Qr,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},Pl={h:0,s:0,l:0};function Ju(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var $e=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=ct.workingColorSpace){return this.r=e,this.g=n,this.b=i,ct.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=ct.workingColorSpace){if(e=Mv(e,1),n=rt(n,0,1),i=rt(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=Ju(a,r,e+1/3),this.g=Ju(a,r,e),this.b=Ju(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,n=en){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=en){let i=Lm[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return ct.workingToColorSpace(mn.copy(this),e),Math.round(rt(mn.r*255,0,255))*65536+Math.round(rt(mn.g*255,0,255))*256+Math.round(rt(mn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ct.workingColorSpace){ct.workingToColorSpace(mn.copy(this),n);let i=mn.r,s=mn.g,r=mn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=ct.workingColorSpace){return ct.workingToColorSpace(mn.copy(this),n),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=en){ct.workingToColorSpace(mn.copy(this),e);let n=mn.r,i=mn.g,s=mn.b;return e!==en?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Cs),this.setHSL(Cs.h+e,Cs.s+n,Cs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Cs),e.getHSL(Pl);let i=Lu(Cs.h,Pl.h,n),s=Lu(Cs.s,Pl.s,n),r=Lu(Cs.l,Pl.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new $e;$e.NAMES=Lm;var Lv=0,Ds=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=qi,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=$l,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(i.blending=this.blending),this.side!==li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zl&&(i.blendSrc=this.blendSrc),this.blendDst!==$l&&(i.blendDst=this.blendDst),this.blendEquation!==Ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$i=class extends Ds{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=pf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new V,Ll=new Ze,Dv=0,kt=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dv++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Ql,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ll.fromBufferAttribute(this,n),Ll.applyMatrix3(e),this.setXY(n,Ll.x,Ll.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix3(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix4(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyNormalMatrix(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.transformDirection(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=_i(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=xt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=_i(n,this.array)),n}setX(e,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=_i(n,this.array)),n}setY(e,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=_i(n,this.array)),n}setZ(e,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=_i(n,this.array)),n}setW(e,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ql&&(e.usage=this.usage),e}};var Mo=class extends kt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var So=class extends kt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var It=class extends kt{constructor(e,n,i){super(new Float32Array(e),n,i)}},Uv=0,Zn=new vt,Ku=new Tn,ta=new V,Bn=new Mi,lo=new Mi,Qt=new V,Dt=class t extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ef(e)?So:Mo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,n,i){return Zn.makeTranslation(e,n,i),this.applyMatrix4(Zn),this}scale(e,n,i){return Zn.makeScale(e,n,i),this.applyMatrix4(Zn),this}lookAt(e){return Ku.lookAt(e),Ku.updateMatrix(),this.applyMatrix4(Ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ta).negate(),this.translate(ta.x,ta.y,ta.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];lo.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(Bn.min,lo.min),Bn.expandByPoint(Qt),Qt.addVectors(Bn.max,lo.max),Bn.expandByPoint(Qt)):(Bn.expandByPoint(lo.min),Bn.expandByPoint(lo.max))}Bn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qt));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Qt.fromBufferAttribute(o,c),l&&(ta.fromBufferAttribute(e,c),Qt.add(ta)),s=Math.max(s,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new V,l[I]=new V;let c=new V,u=new V,d=new V,f=new Ze,h=new Ze,p=new Ze,x=new V,g=new V;function m(I,T,M){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,M),f.fromBufferAttribute(r,I),h.fromBufferAttribute(r,T),p.fromBufferAttribute(r,M),u.sub(c),d.sub(c),h.sub(f),p.sub(f);let R=1/(h.x*p.y-p.x*h.y);isFinite(R)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(d,-h.y).multiplyScalar(R),g.copy(d).multiplyScalar(h.x).addScaledVector(u,-p.x).multiplyScalar(R),o[I].add(x),o[T].add(x),o[M].add(x),l[I].add(g),l[T].add(g),l[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,T=v.length;I<T;++I){let M=v[I],R=M.start,b=M.count;for(let U=R,k=R+b;U<k;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new V,_=new V,S=new V,E=new V;function A(I){S.fromBufferAttribute(s,I),E.copy(S);let T=o[I];y.copy(T),y.sub(S.multiplyScalar(S.dot(T))).normalize(),_.crossVectors(E,T);let R=_.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,R)}for(let I=0,T=v.length;I<T;++I){let M=v[I],R=M.start,b=M.count;for(let U=R,k=R+b;U<k;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,u=new V,d=new V;if(e)for(let f=0,h=e.count;f<h;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,h=n.count;f<h;f+=3)s.fromBufferAttribute(n,f+0),r.fromBufferAttribute(n,f+1),a.fromBufferAttribute(n,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Qt.fromBufferAttribute(e,n),Qt.normalize(),e.setXYZ(n,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),h=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*u;for(let m=0;m<u;m++)f[p++]=c[h++]}return new kt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=e(f,i);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(n))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dp=new vt,ir=new sc,Dl=new Si,Up=new V,Ul=new V,Nl=new V,zl=new V,ju=new V,Fl=new V,Np=new V,kl=new V,Ot=class extends Tn{constructor(e=new Dt,n=new $i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Fl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(ju.fromBufferAttribute(d,e),a?Fl.addScaledVector(ju,u):Fl.addScaledVector(ju.sub(n),u))}n.add(Fl)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dl.copy(i.boundingSphere),Dl.applyMatrix4(r),ir.copy(e.ray).recast(e.near),!(Dl.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Dl,Up)===null||ir.origin.distanceToSquared(Up)>(e.far-e.near)**2))&&(Dp.copy(r).invert(),ir.copy(e.ray).applyMatrix4(Dp),!(i.boundingBox!==null&&ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ir)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],v=Math.max(g.start,h.start),y=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let _=v,S=y;_<S;_+=3){let E=o.getX(_),A=o.getX(_+1),I=o.getX(_+2);s=Ol(this,m,e,i,c,u,d,E,A,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let p=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);s=Ol(this,a,e,i,c,u,d,v,y,_),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],v=Math.max(g.start,h.start),y=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let _=v,S=y;_<S;_+=3){let E=_,A=_+1,I=_+2;s=Ol(this,m,e,i,c,u,d,E,A,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let p=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let g=p,m=x;g<m;g+=3){let v=g,y=g+1,_=g+2;s=Ol(this,a,e,i,c,u,d,v,y,_),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function Nv(t,e,n,i,s,r,a,o){let l;if(e.side===ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===li,o),l===null)return null;kl.copy(o),kl.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(kl);return c<n.near||c>n.far?null:{distance:c,point:kl.clone(),object:t}}function Ol(t,e,n,i,s,r,a,o,l,c){t.getVertexPosition(o,Ul),t.getVertexPosition(l,Nl),t.getVertexPosition(c,zl);let u=Nv(t,e,n,i,Ul,Nl,zl,Np);if(u){let d=new V;$n.getBarycoord(Np,Ul,Nl,zl,d),s&&(u.uv=$n.getInterpolatedAttribute(s,o,l,c,d,new Ze)),r&&(u.uv1=$n.getInterpolatedAttribute(r,o,l,c,d,new Ze)),a&&(u.normal=$n.getInterpolatedAttribute(a,o,l,c,d,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new V,materialIndex:0};$n.getNormal(Ul,Nl,zl,f.normal),u.face=f,u.barycoord=d}return u}var da=class t extends Dt{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=0,h=0;p("z","y","x",-1,-1,i,n,e,a,r,0),p("z","y","x",1,-1,i,n,-e,a,r,1),p("x","z","y",1,1,e,i,n,s,a,2),p("x","z","y",1,-1,e,i,-n,s,a,3),p("x","y","z",1,-1,e,n,i,s,r,4),p("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(d,2));function p(x,g,m,v,y,_,S,E,A,I,T){let M=_/A,R=S/I,b=_/2,U=S/2,k=E/2,F=A+1,O=I+1,B=0,W=0,q=new V;for(let K=0;K<O;K++){let ne=K*R-U;for(let me=0;me<F;me++){let se=me*M-b;q[x]=se*v,q[g]=ne*y,q[m]=k,c.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[m]=E>0?1:-1,u.push(q.x,q.y,q.z),d.push(me/A),d.push(1-K/I),B+=1}}for(let K=0;K<I;K++)for(let ne=0;ne<A;ne++){let me=f+ne+F*K,se=f+ne+F*(K+1),Ee=f+(ne+1)+F*(K+1),we=f+(ne+1)+F*K;l.push(me,se,we),l.push(se,Ee,we),W+=6}o.addGroup(h,W,T),h+=W,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function dr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function xn(t){let e={};for(let n=0;n<t.length;n++){let i=dr(t[n]);for(let s in i)e[s]=i[s]}return e}function zv(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Af(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Dm={clone:dr,merge:xn},Fv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Ds{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fv,this.fragmentShader=kv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=zv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},wo=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rs=new V,zp=new Ze,Fp=new Ze,tn=class extends wo{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=ec*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ec*2*Math.atan(Math.tan(Pu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,n){return this.getViewBounds(e,zp,Fp),n.subVectors(Fp,zp)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Pu*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},na=-90,ia=1,rc=class extends Tn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(na,ia,e,n);s.layers=this.layers,this.add(s);let r=new tn(na,ia,e,n);r.layers=this.layers,this.add(r);let a=new tn(na,ia,e,n);a.layers=this.layers,this.add(a);let o=new tn(na,ia,e,n);o.layers=this.layers,this.add(o);let l=new tn(na,ia,e,n);l.layers=this.layers,this.add(l);let c=new tn(na,ia,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,a),e.setRenderTarget(i,2,s),e.render(n,o),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(n,u),e.setRenderTarget(d,f,h),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},To=class extends wn{constructor(e=[],n=ur,i,s,r,a,o,l,c,u){super(e,n,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ac=class extends Jn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new To(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new da(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:ji});r.uniforms.tEquirect.value=n;let a=new Ot(s,r),o=n.minFilter;return n.minFilter===Fs&&(n.minFilter=ci),new rc(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},gn=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ov={type:"move"},pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=n.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ov)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new gn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}};var lr=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},ma=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Ql,this.updateRanges=[],this.version=0,this.uuid=Ps()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ps()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ps()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new V,cr=class t{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.applyMatrix4(e),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.applyNormalMatrix(e),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.transformDirection(e),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=_i(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=xt(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=_i(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=_i(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=_i(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=_i(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=xt(n,this.array),i=xt(i,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new kt(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ji=class extends Ds{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sa,co=new V,ra=new V,aa=new V,oa=new Ze,ho=new Ze,Um=new vt,Bl=new V,uo=new V,Vl=new V,kp=new Ze,Qu=new Ze,Op=new Ze,Us=class extends Tn{constructor(e=new Ji){if(super(),this.isSprite=!0,this.type="Sprite",sa===void 0){sa=new Dt;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ma(n,5);sa.setIndex([0,1,2,0,2,3]),sa.setAttribute("position",new cr(i,3,0,!1)),sa.setAttribute("uv",new cr(i,2,3,!1))}this.geometry=sa,this.material=e,this.center=new Ze(.5,.5),this.count=1}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ra.setFromMatrixScale(this.matrixWorld),Um.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),aa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ra.multiplyScalar(-aa.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Hl(Bl.set(-.5,-.5,0),aa,a,ra,s,r),Hl(uo.set(.5,-.5,0),aa,a,ra,s,r),Hl(Vl.set(.5,.5,0),aa,a,ra,s,r),kp.set(0,0),Qu.set(1,0),Op.set(1,1);let o=e.ray.intersectTriangle(Bl,uo,Vl,!1,co);if(o===null&&(Hl(uo.set(-.5,.5,0),aa,a,ra,s,r),Qu.set(0,1),o=e.ray.intersectTriangle(Bl,Vl,uo,!1,co),o===null))return;let l=e.ray.origin.distanceTo(co);l<e.near||l>e.far||n.push({distance:l,point:co.clone(),uv:$n.getInterpolation(co,Bl,uo,Vl,kp,Qu,Op,new Ze),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Hl(t,e,n,i,s,r){oa.subVectors(t,n).addScalar(.5).multiply(i),s!==void 0?(ho.x=r*oa.x-s*oa.y,ho.y=s*oa.x+r*oa.y):ho.copy(oa),t.copy(e),t.x+=ho.x,t.y+=ho.y,t.applyMatrix4(Um)}var oc=class extends wn{constructor(e=null,n=1,i=1,s,r,a,o,l,c=Cn,u=Cn,d,f){super(null,a,o,l,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Eo=class extends kt{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},la=new vt,Bp=new vt,Gl=[],Vp=new Mi,Bv=new vt,fo=new Ot,po=new Si,Ao=class extends Ot{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Eo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Bv)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,la),Vp.copy(e.boundingBox).applyMatrix4(la),this.boundingBox.union(Vp)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,la),po.copy(e.boundingSphere).applyMatrix4(la),this.boundingSphere.union(po)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,n){let i=this.matrixWorld,s=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(i),e.ray.intersectsSphere(po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,la),Bp.multiplyMatrices(i,la),fo.matrixWorld=Bp,fo.raycast(e,Gl);for(let a=0,o=Gl.length;a<o;a++){let l=Gl[a];l.instanceId=r,l.object=this,n.push(l)}Gl.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Eo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new oc(new Float32Array(s*this.count),s,this.count,Nc,hi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ef=new V,Vv=new V,Hv=new Qe,yi=class{constructor(e=new V(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=ef.subVectors(i,n).cross(Vv.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(ef),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||Hv.getNormalMatrix(e),s=this.coplanarPoint(ef).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new Si,Gv=new Ze(.5,.5),Wl=new V,bo=class{constructor(e=new yi,n=new yi,i=new yi,s=new yi,r=new yi,a=new yi){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=oi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],f=r[6],h=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],y=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-a,h-u,m-p,S-v).normalize(),s[1].setComponents(c+a,h+u,m+p,S+v).normalize(),s[2].setComponents(c+o,h+d,m+x,S+y).normalize(),s[3].setComponents(c-o,h-d,m-x,S-y).normalize(),i)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(c-l,h-f,m-g,S-_).normalize();else if(s[4].setComponents(c-l,h-f,m-g,S-_).normalize(),n===oi)s[5].setComponents(c+l,h+f,m+g,S+_).normalize();else if(n===xo)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);let n=Gv.distanceTo(e.center);return sr.radius=.7071067811865476+n,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Wl.x=s.normal.x>0?e.max.x:e.min.x,Wl.y=s.normal.y>0?e.max.y:e.min.y,Wl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wl)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ki=class extends wn{constructor(e,n,i,s,r,a,o,l,c){super(e,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Co=class extends wn{constructor(e,n,i=ks,s,r,a,o=Cn,l=Cn,c,u=ha,d=1){if(u!==ha&&u!==_a)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:n,depth:d};super(f,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Ro=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var lc=class t extends Dt{constructor(e=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new It(r,3)),this.setAttribute("normal",new It(r.slice(),3)),this.setAttribute("uv",new It(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new V,_=new V,S=new V;for(let E=0;E<n.length;E+=3)h(n[E+0],y),h(n[E+1],_),h(n[E+2],S),l(y,_,S,v)}function l(v,y,_,S){let E=S+1,A=[];for(let I=0;I<=E;I++){A[I]=[];let T=v.clone().lerp(_,I/E),M=y.clone().lerp(_,I/E),R=E-I;for(let b=0;b<=R;b++)b===0&&I===E?A[I][b]=T:A[I][b]=T.clone().lerp(M,b/R)}for(let I=0;I<E;I++)for(let T=0;T<2*(E-I)-1;T++){let M=Math.floor(T/2);T%2===0?(f(A[I][M+1]),f(A[I+1][M]),f(A[I][M])):(f(A[I][M+1]),f(A[I+1][M+1]),f(A[I+1][M]))}}function c(v){let y=new V;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){let v=new V;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=g(v)/2/Math.PI+.5,S=m(v)/Math.PI+.5;a.push(_,1-S)}p(),d()}function d(){for(let v=0;v<a.length;v+=6){let y=a[v+0],_=a[v+2],S=a[v+4],E=Math.max(y,_,S),A=Math.min(y,_,S);E>.9&&A<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function h(v,y){let _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function p(){let v=new V,y=new V,_=new V,S=new V,E=new Ze,A=new Ze,I=new Ze;for(let T=0,M=0;T<r.length;T+=9,M+=6){v.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),E.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),I.set(a[M+4],a[M+5]),S.copy(v).add(y).add(_).divideScalar(3);let R=g(S);x(E,M+0,v,R),x(A,M+2,y,R),x(I,M+4,_,R)}}function x(v,y,_,S){S<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=S/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var cc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,h=(a-u)/f;return(s+h)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new Ze:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new V,s=[],r=[],a=[],o=new V,l=new vt;for(let h=0;h<=e;h++){let p=h/e;s[h]=this.getTangentAt(p,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(rt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,p))}a[h].crossVectors(s[h],r[h])}if(n===!0){let h=Math.acos(rt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],h*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function bf(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,h*=u,s(a,o,f,h)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var Xl=new V,tf=new bf,nf=new bf,sf=new bf,Io=class extends cc{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new V){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Xl.subVectors(s[0],s[1]).add(s[0]),c=Xl);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Xl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Xl),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(u),h);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),tf.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,p,x,g),nf.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,p,x,g),sf.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(tf.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),nf.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),sf.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(tf.calc(l),nf.calc(l),sf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Po=class t extends lc{constructor(e=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},En=class t extends Dt{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,f=n/l,h=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let v=m*f-a;for(let y=0;y<c;y++){let _=y*d-r;p.push(_,-v,0),x.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let y=v+c*m,_=v+c*(m+1),S=v+1+c*(m+1),E=v+1+c*m;h.push(y,_,E),h.push(_,S,E)}this.setIndex(h),this.setAttribute("position",new It(p,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var Lo=class t extends Dt{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new V,f=new V,h=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],y=m/i,_=0;m===0&&a===0?_=.5/n:m===i&&l===Math.PI&&(_=-.5/n);for(let S=0;S<=n;S++){let E=S/n;d.x=-e*Math.cos(s+E*r)*Math.sin(a+y*o),d.y=e*Math.cos(a+y*o),d.z=e*Math.sin(s+E*r)*Math.sin(a+y*o),p.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),g.push(E+_,1-y),v.push(c++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<n;v++){let y=u[m][v+1],_=u[m][v],S=u[m+1][v],E=u[m+1][v+1];(m!==0||a>0)&&h.push(y,_,E),(m!==i-1||l<Math.PI)&&h.push(_,S,E)}this.setIndex(h),this.setAttribute("position",new It(p,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hc=class extends Ds{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ym,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uc=class extends Ds{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ql(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Wv(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var hr=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break e}a=n.length;break t}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fc=class extends hr{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rf,endingEnd:rf}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case af:r=e,o=2*n-i;break;case of:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case af:a=e,l=2*i-n;break;case of:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(i-n)/(s-n),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,y=(-1-h)*g+(1.5+h)*x+.5*p,_=h*g-h*x;for(let S=0;S!==o;++S)r[S]=m*a[u+S]+v*a[c+S]+y*a[l+S]+_*a[d+S];return r}},dc=class extends hr{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-n)/(s-n),d=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*u;return r}},pc=class extends hr{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ql(n,this.TimeBufferType),this.values=ql(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:ql(e.times,Array),values:ql(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case mo:n=this.InterpolantFactoryMethodDiscrete;break;case jl:n=this.InterpolantFactoryMethodLinear;break;case Yl:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return jl;case this.InterpolantFactoryMethodSmooth:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Wv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Yl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,f=d-i,h=d+i;for(let p=0;p!==i;++p){let x=n[d+p];if(x!==n[f+p]||x!==n[h+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,f=a*i;for(let h=0;h!==i;++h)n[f+h]=n[d+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=jl;var Ns=class extends Vn{constructor(e,n,i){super(e,n,i)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=mo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Vn{constructor(e,n,i,s){super(e,n,i,s)}};mc.prototype.ValueTypeName="color";var gc=class extends Vn{constructor(e,n,i,s){super(e,n,i,s)}};gc.prototype.ValueTypeName="number";var xc=class extends hr{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=e*o;for(let u=c+o;c!==u;c+=4)Zi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Do=class extends Vn{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends Vn{constructor(e,n,i){super(e,n,i)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=mo;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends Vn{constructor(e,n,i,s){super(e,n,i,s)}};vc.prototype.ValueTypeName="vector";var yc=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],p=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Nm=new yc,_c=class{constructor(e){this.manager=e!==void 0?e:Nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};_c.DEFAULT_MATERIAL_NAME="__DEFAULT";var ga=class extends wo{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var Mc=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Cf="\\[\\]\\.:\\/",Xv=new RegExp("["+Cf+"]","g"),Rf="[^"+Cf+"]",qv="[^"+Cf.replace("\\.","")+"]",Yv=/((?:WC+[\/:])*)/.source.replace("WC",Rf),Zv=/(WCOD+)?/.source.replace("WCOD",qv),$v=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rf),Jv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rf),Kv=new RegExp("^"+Yv+Zv+$v+Jv+"$"),jv=["material","materials","bones","map"],cf=class{constructor(e,n,i){let s=i||Rt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Rt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xv,"")}static parseTrackName(e){let n=Kv.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);jv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=cf;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s2=new Float32Array(1);function If(t,e,n,i){let s=Qv(i);switch(n){case _f:return t*e;case Nc:return t*e/s.components*s.byteLength;case zc:return t*e/s.components*s.byteLength;case Sf:return t*e*2/s.components*s.byteLength;case Fc:return t*e*2/s.components*s.byteLength;case Mf:return t*e*3/s.components*s.byteLength;case Kn:return t*e*4/s.components*s.byteLength;case kc:return t*e*4/s.components*s.byteLength;case zo:case Fo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ko:case Oo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Bc:case Hc:return Math.max(t,16)*Math.max(e,8)/4;case Oc:case Vc:return Math.max(t,8)*Math.max(e,8)/2;case Gc:case Wc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Xc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case $c:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case jc:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case eh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case th:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case nh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case ih:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case sh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case rh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case ah:case oh:case lh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case ch:case hh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case uh:case fh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Qv(t){switch(t){case Ei:case gf:return{byteLength:1,components:1};case xa:case xf:case va:return{byteLength:2,components:1};case Dc:case Uc:return{byteLength:2,components:4};case ks:case Lc:case hi:return{byteLength:4,components:1};case vf:case yf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function r0(){let t=null,e=!1,n=null,i=null;function s(r,a){n(r,a),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function ty(t){let e=new WeakMap;function n(o,l){let c=o.array,u=o.usage,d=c.byteLength,f=t.createBuffer();t.bindBuffer(l,f),t.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=t.SHORT;else if(c instanceof Uint32Array)h=t.UNSIGNED_INT;else if(c instanceof Int32Array)h=t.INT;else if(c instanceof Int8Array)h=t.BYTE;else if(c instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(t.bindBuffer(c,o),d.length===0)t.bufferSubData(c,0,u);else{d.sort((h,p)=>h.start-p.start);let f=0;for(let h=1;h<d.length;h++){let p=d[f],x=d[h];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,d[f]=x)}d.length=f+1;for(let h=0,p=d.length;h<p;h++){let x=d[h];t.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ny=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iy=`#ifdef USE_ALPHAHASH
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
#endif`,sy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ry=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ay=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ly=`#ifdef USE_AOMAP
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
#endif`,cy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hy=`#ifdef USE_BATCHING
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
#endif`,uy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,py=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,my=`#ifdef USE_IRIDESCENCE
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
#endif`,gy=`#ifdef USE_BUMPMAP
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
#endif`,xy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_y=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,My=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ty=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ey=`#define PI 3.141592653589793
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
} // validated`,Ay=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,by=`vec3 transformedNormal = objectNormal;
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
#endif`,Cy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ry=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Iy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Py=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ly="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uy=`#ifdef USE_ENVMAP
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
#endif`,Ny=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zy=`#ifdef USE_ENVMAP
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
#endif`,Fy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ky=`#ifdef USE_ENVMAP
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
#endif`,Oy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,By=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gy=`#ifdef USE_GRADIENTMAP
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
}`,Wy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yy=`uniform bool receiveShadow;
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
#endif`,Zy=`#ifdef USE_ENVMAP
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
#endif`,$y=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ky=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qy=`PhysicalMaterial material;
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
#endif`,e_=`struct PhysicalMaterial {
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
}`,t_=`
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
#endif`,n_=`#if defined( RE_IndirectDiffuse )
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u_=`#if defined( USE_POINTS_UV )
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
#endif`,f_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`#ifdef USE_MORPHTARGETS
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
#endif`,v_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,__=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T_=`#ifdef USE_NORMALMAP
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
#endif`,E_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B_=`float getShadowMask() {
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
}`,V_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,G_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W_=`#ifdef USE_SKINNING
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
#endif`,X_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$_=`#ifdef USE_TRANSMISSION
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
#endif`,J_=`#ifdef USE_TRANSMISSION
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n1=`uniform sampler2D t2D;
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`#include <common>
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
}`,l1=`#if DEPTH_PACKING == 3200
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
}`,c1=`#define DISTANCE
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
}`,h1=`#define DISTANCE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`uniform float scale;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#define LAMBERT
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
}`,v1=`#define LAMBERT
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
}`,y1=`#define MATCAP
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
}`,_1=`#define MATCAP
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
}`,M1=`#define NORMAL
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
}`,S1=`#define NORMAL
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
}`,w1=`#define PHONG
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
}`,T1=`#define PHONG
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
}`,E1=`#define STANDARD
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
}`,A1=`#define STANDARD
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
}`,b1=`#define TOON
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
}`,C1=`#define TOON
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
}`,R1=`uniform float size;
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
}`,I1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,L1=`uniform vec3 color;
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
}`,D1=`uniform float rotation;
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
}`,U1=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:ny,alphahash_pars_fragment:iy,alphamap_fragment:sy,alphamap_pars_fragment:ry,alphatest_fragment:ay,alphatest_pars_fragment:oy,aomap_fragment:ly,aomap_pars_fragment:cy,batching_pars_vertex:hy,batching_vertex:uy,begin_vertex:fy,beginnormal_vertex:dy,bsdfs:py,iridescence_fragment:my,bumpmap_pars_fragment:gy,clipping_planes_fragment:xy,clipping_planes_pars_fragment:vy,clipping_planes_pars_vertex:yy,clipping_planes_vertex:_y,color_fragment:My,color_pars_fragment:Sy,color_pars_vertex:wy,color_vertex:Ty,common:Ey,cube_uv_reflection_fragment:Ay,defaultnormal_vertex:by,displacementmap_pars_vertex:Cy,displacementmap_vertex:Ry,emissivemap_fragment:Iy,emissivemap_pars_fragment:Py,colorspace_fragment:Ly,colorspace_pars_fragment:Dy,envmap_fragment:Uy,envmap_common_pars_fragment:Ny,envmap_pars_fragment:zy,envmap_pars_vertex:Fy,envmap_physical_pars_fragment:Zy,envmap_vertex:ky,fog_vertex:Oy,fog_pars_vertex:By,fog_fragment:Vy,fog_pars_fragment:Hy,gradientmap_pars_fragment:Gy,lightmap_pars_fragment:Wy,lights_lambert_fragment:Xy,lights_lambert_pars_fragment:qy,lights_pars_begin:Yy,lights_toon_fragment:$y,lights_toon_pars_fragment:Jy,lights_phong_fragment:Ky,lights_phong_pars_fragment:jy,lights_physical_fragment:Qy,lights_physical_pars_fragment:e_,lights_fragment_begin:t_,lights_fragment_maps:n_,lights_fragment_end:i_,logdepthbuf_fragment:s_,logdepthbuf_pars_fragment:r_,logdepthbuf_pars_vertex:a_,logdepthbuf_vertex:o_,map_fragment:l_,map_pars_fragment:c_,map_particle_fragment:h_,map_particle_pars_fragment:u_,metalnessmap_fragment:f_,metalnessmap_pars_fragment:d_,morphinstance_vertex:p_,morphcolor_vertex:m_,morphnormal_vertex:g_,morphtarget_pars_vertex:x_,morphtarget_vertex:v_,normal_fragment_begin:y_,normal_fragment_maps:__,normal_pars_fragment:M_,normal_pars_vertex:S_,normal_vertex:w_,normalmap_pars_fragment:T_,clearcoat_normal_fragment_begin:E_,clearcoat_normal_fragment_maps:A_,clearcoat_pars_fragment:b_,iridescence_pars_fragment:C_,opaque_fragment:R_,packing:I_,premultiplied_alpha_fragment:P_,project_vertex:L_,dithering_fragment:D_,dithering_pars_fragment:U_,roughnessmap_fragment:N_,roughnessmap_pars_fragment:z_,shadowmap_pars_fragment:F_,shadowmap_pars_vertex:k_,shadowmap_vertex:O_,shadowmask_pars_fragment:B_,skinbase_vertex:V_,skinning_pars_vertex:H_,skinning_vertex:G_,skinnormal_vertex:W_,specularmap_fragment:X_,specularmap_pars_fragment:q_,tonemapping_fragment:Y_,tonemapping_pars_fragment:Z_,transmission_fragment:$_,transmission_pars_fragment:J_,uv_pars_fragment:K_,uv_pars_vertex:j_,uv_vertex:Q_,worldpos_vertex:e1,background_vert:t1,background_frag:n1,backgroundCube_vert:i1,backgroundCube_frag:s1,cube_vert:r1,cube_frag:a1,depth_vert:o1,depth_frag:l1,distanceRGBA_vert:c1,distanceRGBA_frag:h1,equirect_vert:u1,equirect_frag:f1,linedashed_vert:d1,linedashed_frag:p1,meshbasic_vert:m1,meshbasic_frag:g1,meshlambert_vert:x1,meshlambert_frag:v1,meshmatcap_vert:y1,meshmatcap_frag:_1,meshnormal_vert:M1,meshnormal_frag:S1,meshphong_vert:w1,meshphong_frag:T1,meshphysical_vert:E1,meshphysical_frag:A1,meshtoon_vert:b1,meshtoon_frag:C1,points_vert:R1,points_frag:I1,shadow_vert:P1,shadow_frag:L1,sprite_vert:D1,sprite_frag:U1},pe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Ai={basic:{uniforms:xn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:xn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new $e(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:xn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:xn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:xn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new $e(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:xn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:xn([pe.points,pe.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:xn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:xn([pe.common,pe.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:xn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:xn([pe.sprite,pe.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:xn([pe.common,pe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:xn([pe.lights,pe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Ai.physical={uniforms:xn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var ph={r:0,b:0,g:0},pr=new wi,N1=new vt;function z1(t,e,n,i,s,r,a){let o=new $e(0),l=r===!0?0:1,c,u,d=null,f=0,h=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?n:e).get(_)),_}function x(y){let _=!1,S=p(y);S===null?m(o,l):S&&S.isColor&&(m(S,1),_=!0);let E=t.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(y,_){let S=p(_);S&&(S.isCubeTexture||S.mapping===Uo)?(u===void 0&&(u=new Ot(new da(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:dr(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),pr.copy(_.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(N1.makeRotationFromEuler(pr)),u.material.toneMapped=ct.getTransfer(S.colorSpace)!==pt,(d!==S||f!==S.version||h!==t.toneMapping)&&(u.material.needsUpdate=!0,d=S,f=S.version,h=t.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ot(new En(2,2),new on({name:"BackgroundMaterial",uniforms:dr(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ct.getTransfer(S.colorSpace)!==pt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||f!==S.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,d=S,f=S.version,h=t.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,_){y.getRGB(ph,Af(t)),i.buffers.color.setClear(ph.r,ph.g,ph.b,_,a)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(o,l)},render:x,addToRenderList:g,dispose:v}}function F1(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(M,R,b,U,k){let F=!1,O=d(U,b,R);r!==O&&(r=O,c(r.object)),F=h(M,U,b,k),F&&p(M,U,b,k),k!==null&&e.update(k,t.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,_(M,R,b,U),k!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return t.createVertexArray()}function c(M){return t.bindVertexArray(M)}function u(M){return t.deleteVertexArray(M)}function d(M,R,b){let U=b.wireframe===!0,k=i[M.id];k===void 0&&(k={},i[M.id]=k);let F=k[R.id];F===void 0&&(F={},k[R.id]=F);let O=F[U];return O===void 0&&(O=f(l()),F[U]=O),O}function f(M){let R=[],b=[],U=[];for(let k=0;k<n;k++)R[k]=0,b[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:b,attributeDivisors:U,object:M,attributes:{},index:null}}function h(M,R,b,U){let k=r.attributes,F=R.attributes,O=0,B=b.getAttributes();for(let W in B)if(B[W].location>=0){let K=k[W],ne=F[W];if(ne===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor)),K===void 0||K.attribute!==ne||ne&&K.data!==ne.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function p(M,R,b,U){let k={},F=R.attributes,O=0,B=b.getAttributes();for(let W in B)if(B[W].location>=0){let K=F[W];K===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(K=M.instanceColor));let ne={};ne.attribute=K,K&&K.data&&(ne.data=K.data),k[W]=ne,O++}r.attributes=k,r.attributesNum=O,r.index=U}function x(){let M=r.newAttributes;for(let R=0,b=M.length;R<b;R++)M[R]=0}function g(M){m(M,0)}function m(M,R){let b=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;b[M]=1,U[M]===0&&(t.enableVertexAttribArray(M),U[M]=1),k[M]!==R&&(t.vertexAttribDivisor(M,R),k[M]=R)}function v(){let M=r.newAttributes,R=r.enabledAttributes;for(let b=0,U=R.length;b<U;b++)R[b]!==M[b]&&(t.disableVertexAttribArray(b),R[b]=0)}function y(M,R,b,U,k,F,O){O===!0?t.vertexAttribIPointer(M,R,b,k,F):t.vertexAttribPointer(M,R,b,U,k,F)}function _(M,R,b,U){x();let k=U.attributes,F=b.getAttributes(),O=R.defaultAttributeValues;for(let B in F){let W=F[B];if(W.location>=0){let q=k[B];if(q===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),q!==void 0){let K=q.normalized,ne=q.itemSize,me=e.get(q);if(me===void 0)continue;let se=me.buffer,Ee=me.type,we=me.bytesPerElement,Y=Ee===t.INT||Ee===t.UNSIGNED_INT||q.gpuType===Lc;if(q.isInterleavedBufferAttribute){let Q=q.data,fe=Q.stride,Ce=q.offset;if(Q.isInstancedInterleavedBuffer){for(let Se=0;Se<W.locationSize;Se++)m(W.location+Se,Q.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Se=0;Se<W.locationSize;Se++)g(W.location+Se);t.bindBuffer(t.ARRAY_BUFFER,se);for(let Se=0;Se<W.locationSize;Se++)y(W.location+Se,ne/W.locationSize,Ee,K,fe*we,(Ce+ne/W.locationSize*Se)*we,Y)}else{if(q.isInstancedBufferAttribute){for(let Q=0;Q<W.locationSize;Q++)m(W.location+Q,q.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Q=0;Q<W.locationSize;Q++)g(W.location+Q);t.bindBuffer(t.ARRAY_BUFFER,se);for(let Q=0;Q<W.locationSize;Q++)y(W.location+Q,ne/W.locationSize,Ee,K,ne*we,ne/W.locationSize*Q*we,Y)}}else if(O!==void 0){let K=O[B];if(K!==void 0)switch(K.length){case 2:t.vertexAttrib2fv(W.location,K);break;case 3:t.vertexAttrib3fv(W.location,K);break;case 4:t.vertexAttrib4fv(W.location,K);break;default:t.vertexAttrib1fv(W.location,K)}}}}v()}function S(){I();for(let M in i){let R=i[M];for(let b in R){let U=R[b];for(let k in U)u(U[k].object),delete U[k];delete R[b]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let b in R){let U=R[b];for(let k in U)u(U[k].object),delete U[k];delete R[b]}delete i[M.id]}function A(M){for(let R in i){let b=i[R];if(b[M.id]===void 0)continue;let U=b[M.id];for(let k in U)u(U[k].object),delete U[k];delete b[M.id]}}function I(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function k1(t,e,n){let i;function s(c){i=c}function r(c,u){t.drawArrays(i,c,u),n.update(u,i,1)}function a(c,u,d){d!==0&&(t.drawArraysInstanced(i,c,u,d),n.update(u,i,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let h=0;for(let p=0;p<d;p++)h+=u[p];n.update(h,i,1)}function l(c,u,d,f){if(d===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<c.length;p++)a(c[p],u[p],f[p]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let p=0;for(let x=0;x<d;x++)p+=u[x]*f[x];n.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function O1(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Kn&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let I=A===va&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ei&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==hi&&!I)}function l(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,E=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:S,maxSamples:E}}function B1(t){let e=this,n=null,i=0,s=!1,r=!1,a=new yi,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||i!==0||s;return s=f,i=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){n=u(d,f,0)},this.setState=function(d,f,h){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=t.get(d);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let v=r?0:i,y=v*4,_=m.clippingState||null;l.value=_,_=u(p,f,y,h);for(let S=0;S!==y;++S)_[S]=n[S];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=h+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=h;y!==x;++y,_+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function V1(t){let e=new WeakMap;function n(a,o){return o===Rc?a.mapping=ur:o===Ic&&(a.mapping=fr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Rc||o===Ic)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ac(l.height);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Sa=4,zm=[.125,.215,.35,.446,.526,.582],xr=20,Pf=new ga,Fm=new $e,Lf=null,Df=0,Uf=0,Nf=!1,gr=(1+Math.sqrt(5))/2,Ma=1/gr,km=[new V(-gr,Ma,0),new V(gr,Ma,0),new V(-Ma,0,gr),new V(Ma,0,gr),new V(0,gr,-Ma),new V(0,gr,Ma),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],H1=new V,xh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=H1}=r;Lf=this._renderer.getRenderTarget(),Df=this._renderer.getActiveCubeFace(),Uf=this._renderer.getActiveMipmapLevel(),Nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lf,Df,Uf),this._renderer.xr.enabled=Nf,e.scissorTest=!1,mh(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===ur||e.mapping===fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lf=this._renderer.getRenderTarget(),Df=this._renderer.getActiveCubeFace(),Uf=this._renderer.getActiveMipmapLevel(),Nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:va,format:Kn,colorSpace:or,depthBuffer:!1},s=Om(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Om(e,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G1(r)),this._blurMaterial=W1(r,e,n)}return s}_compileMaterial(e){let n=new Ot(this._lodPlanes[0],e);this._renderer.compile(n,Pf)}_sceneToCubeUV(e,n,i,s,r){let l=new tn(90,1,n,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(Fm),d.toneMapping=Qi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new $i({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new Ot(new da,x),m=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,m=!0):(x.color.copy(Fm),m=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let S=this._cubeSize;mh(s,_*S,y>2?S:0,S,S),d.setRenderTarget(s),m&&d.render(g,l),d.render(e,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=h,d.autoClear=f,e.background=v}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===ur||e.mapping===fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ot(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;mh(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Pf)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=km[(s-r-1)%km.length];this._blur(e,r-1,r,a,o)}n.autoClear=i}_blur(e,n,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Ot(this._lodPlanes[s],c),f=c.uniforms,h=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*xr-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):xr;g>xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xr}`);let m=[],v=0;for(let A=0;A<xr;++A){let I=A/x,T=Math.exp(-I*I/2);m.push(T),A===0?v+=T:A<g&&(v+=2*T)}for(let A=0;A<m.length;A++)m[A]=m[A]/v;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-i;let _=this._sizeLods[s],S=3*_*(s>y-Sa?s-y+Sa:0),E=4*(this._cubeSize-_);mh(n,S,E,3*_,2*_),l.setRenderTarget(n),l.render(d,Pf)}};function G1(t){let e=[],n=[],i=[],s=t,r=t-Sa+1+zm.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;a>t-Sa?l=zm[a-t+Sa-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*h),y=new Float32Array(g*p*h),_=new Float32Array(m*p*h);for(let E=0;E<h;E++){let A=E%3*2/3-1,I=E>2?0:-1,T=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];v.set(T,x*p*E),y.set(f,g*p*E);let M=[E,E,E,E,E,E];_.set(M,m*p*E)}let S=new Dt;S.setAttribute("position",new kt(v,x)),S.setAttribute("uv",new kt(y,g)),S.setAttribute("faceIndex",new kt(_,m)),e.push(S),s>Sa&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Om(t,e,n){let i=new Jn(t,e,n);return i.texture.mapping=Uo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function mh(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function W1(t,e,n){let i=new Float32Array(xr),s=new V(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xf(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Bm(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xf(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Vm(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Xf(){return`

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
	`}function X1(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Rc||l===Ic,u=l===ur||l===fr;if(c||u){let d=e.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return n===null&&(n=new xh(t)),d=c?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let h=o.image;return c&&h&&h.height>0||u&&h&&s(h)?(n===null&&(n=new xh(t)),d=c?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function q1(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&ua("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Y1(t,e,n,i){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete s[f.id];let h=r.get(f);h&&(e.remove(h),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,n.memory.geometries++),f}function l(d){let f=d.attributes;for(let h in f)e.update(f[h],t.ARRAY_BUFFER)}function c(d){let f=[],h=d.index,p=d.attributes.position,x=0;if(h!==null){let v=h.array;x=h.version;for(let y=0,_=v.length;y<_;y+=3){let S=v[y+0],E=v[y+1],A=v[y+2];f.push(S,E,E,A,A,S)}}else if(p!==void 0){let v=p.array;x=p.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let S=y+0,E=y+1,A=y+2;f.push(S,E,E,A,A,S)}}else return;let g=new(Ef(f)?So:Mo)(f,1);g.version=x;let m=r.get(d);m&&e.remove(m),r.set(d,g)}function u(d){let f=r.get(d);if(f){let h=d.index;h!==null&&f.version<h.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Z1(t,e,n){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){t.drawElements(i,h,r,f*a),n.update(h,i,1)}function c(f,h,p){p!==0&&(t.drawElementsInstanced(i,h,r,f*a,p),n.update(h,i,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=h[m];n.update(g,i,1)}function d(f,h,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/a,h[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,h,0,r,f,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=h[v]*x[v];n.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function $1(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function J1(t,e,n){let i=new WeakMap,s=new Ht;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let T=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;h===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*S*4*d),A=new yo(E,_,S,d);A.type=hi,A.needsUpdate=!0;let I=y*4;for(let M=0;M<d;M++){let R=g[M],b=m[M],U=v[M],k=_*S*4*M;for(let F=0;F<R.count;F++){let O=F*I;h===!0&&(s.fromBufferAttribute(R,F),E[k+O+0]=s.x,E[k+O+1]=s.y,E[k+O+2]=s.z,E[k+O+3]=0),p===!0&&(s.fromBufferAttribute(b,F),E[k+O+4]=s.x,E[k+O+5]=s.y,E[k+O+6]=s.z,E[k+O+7]=0),x===!0&&(s.fromBufferAttribute(U,F),E[k+O+8]=s.x,E[k+O+9]=s.y,E[k+O+10]=s.z,E[k+O+11]=U.itemSize===4?s.w:1)}}f={count:d,texture:A,size:new Ze(_,S)},i.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let p=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",p),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:r}}function K1(t,e,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:a}}var a0=new wn,Hm=new Co(1,1),o0=new yo,l0=new ic,c0=new To,Gm=[],Wm=[],Xm=new Float32Array(16),qm=new Float32Array(9),Ym=new Float32Array(4);function Ta(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Gm[s];if(r===void 0&&(r=new Float32Array(s),Gm[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function $t(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Jt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function yh(t,e){let n=Wm[e];n===void 0&&(n=new Int32Array(e),Wm[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function j1(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Q1(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2fv(this.addr,e),Jt(n,e)}}function eM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if($t(n,e))return;t.uniform3fv(this.addr,e),Jt(n,e)}}function tM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4fv(this.addr,e),Jt(n,e)}}function nM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Jt(n,e)}else{if($t(n,i))return;Ym.set(i),t.uniformMatrix2fv(this.addr,!1,Ym),Jt(n,i)}}function iM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Jt(n,e)}else{if($t(n,i))return;qm.set(i),t.uniformMatrix3fv(this.addr,!1,qm),Jt(n,i)}}function sM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Jt(n,e)}else{if($t(n,i))return;Xm.set(i),t.uniformMatrix4fv(this.addr,!1,Xm),Jt(n,i)}}function rM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function aM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2iv(this.addr,e),Jt(n,e)}}function oM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if($t(n,e))return;t.uniform3iv(this.addr,e),Jt(n,e)}}function lM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4iv(this.addr,e),Jt(n,e)}}function cM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function hM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2uiv(this.addr,e),Jt(n,e)}}function uM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if($t(n,e))return;t.uniform3uiv(this.addr,e),Jt(n,e)}}function fM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4uiv(this.addr,e),Jt(n,e)}}function dM(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(Hm.compareFunction=wf,r=Hm):r=a0,n.setTexture2D(e||r,s)}function pM(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||l0,s)}function mM(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||c0,s)}function gM(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||o0,s)}function xM(t){switch(t){case 5126:return j1;case 35664:return Q1;case 35665:return eM;case 35666:return tM;case 35674:return nM;case 35675:return iM;case 35676:return sM;case 5124:case 35670:return rM;case 35667:case 35671:return aM;case 35668:case 35672:return oM;case 35669:case 35673:return lM;case 5125:return cM;case 36294:return hM;case 36295:return uM;case 36296:return fM;case 35678:case 36198:case 36298:case 36306:case 35682:return dM;case 35679:case 36299:case 36307:return pM;case 35680:case 36300:case 36308:case 36293:return mM;case 36289:case 36303:case 36311:case 36292:return gM}}function vM(t,e){t.uniform1fv(this.addr,e)}function yM(t,e){let n=Ta(e,this.size,2);t.uniform2fv(this.addr,n)}function _M(t,e){let n=Ta(e,this.size,3);t.uniform3fv(this.addr,n)}function MM(t,e){let n=Ta(e,this.size,4);t.uniform4fv(this.addr,n)}function SM(t,e){let n=Ta(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function wM(t,e){let n=Ta(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function TM(t,e){let n=Ta(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function EM(t,e){t.uniform1iv(this.addr,e)}function AM(t,e){t.uniform2iv(this.addr,e)}function bM(t,e){t.uniform3iv(this.addr,e)}function CM(t,e){t.uniform4iv(this.addr,e)}function RM(t,e){t.uniform1uiv(this.addr,e)}function IM(t,e){t.uniform2uiv(this.addr,e)}function PM(t,e){t.uniform3uiv(this.addr,e)}function LM(t,e){t.uniform4uiv(this.addr,e)}function DM(t,e,n){let i=this.cache,s=e.length,r=yh(n,s);$t(i,r)||(t.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)n.setTexture2D(e[a]||a0,r[a])}function UM(t,e,n){let i=this.cache,s=e.length,r=yh(n,s);$t(i,r)||(t.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||l0,r[a])}function NM(t,e,n){let i=this.cache,s=e.length,r=yh(n,s);$t(i,r)||(t.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)n.setTextureCube(e[a]||c0,r[a])}function zM(t,e,n){let i=this.cache,s=e.length,r=yh(n,s);$t(i,r)||(t.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||o0,r[a])}function FM(t){switch(t){case 5126:return vM;case 35664:return yM;case 35665:return _M;case 35666:return MM;case 35674:return SM;case 35675:return wM;case 35676:return TM;case 5124:case 35670:return EM;case 35667:case 35671:return AM;case 35668:case 35672:return bM;case 35669:case 35673:return CM;case 5125:return RM;case 36294:return IM;case 36295:return PM;case 36296:return LM;case 35678:case 36198:case 36298:case 36306:case 35682:return DM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return NM;case 36289:case 36303:case 36311:case 36292:return zM}}var Ff=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=xM(n.type)}},kf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=FM(n.type)}},Of=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},zf=/(\w+)(\])?(\[|\.)?/g;function Zm(t,e){t.seq.push(e),t.map[e.id]=e}function kM(t,e,n){let i=t.name,s=i.length;for(zf.lastIndex=0;;){let r=zf.exec(i),a=zf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zm(n,c===void 0?new Ff(o,t,e):new kf(o,t,e));break}else{let d=n.map[o];d===void 0&&(d=new Of(o),Zm(n,d)),n=d}}}var wa=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),a=e.getUniformLocation(n,r.name);kM(r,a,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};function $m(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var OM=37297,BM=0;function VM(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Jm=new Qe;function HM(t){ct._getMatrix(Jm,ct.workingColorSpace,t);let e=`mat3( ${Jm.elements.map(n=>n.toFixed(4))} )`;switch(ct.getTransfer(t)){case go:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Km(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+VM(t.getShaderSource(e),o)}else return r}function GM(t,e){let n=HM(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function WM(t,e){let n;switch(e){case um:n="Linear";break;case fm:n="Reinhard";break;case dm:n="Cineon";break;case pm:n="ACESFilmic";break;case gm:n="AgX";break;case xm:n="Neutral";break;case mm:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var gh=new V;function XM(){ct.getLuminanceCoefficients(gh);let t=gh.x.toFixed(4),e=gh.y.toFixed(4),n=gh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qM(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function YM(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function ZM(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Bo(t){return t!==""}function jm(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $M=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bf(t){return t.replace($M,KM)}var JM=new Map;function KM(t,e){let n=it[e];if(n===void 0){let i=JM.get(e);if(i!==void 0)n=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Bf(n)}var jM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e0(t){return t.replace(jM,QM)}function QM(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function t0(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function eS(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===uf?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Wp?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function tS(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case ur:case fr:e="ENVMAP_TYPE_CUBE";break;case Uo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function nS(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case fr:e="ENVMAP_MODE_REFRACTION";break}return e}function iS(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case pf:e="ENVMAP_BLENDING_MULTIPLY";break;case cm:e="ENVMAP_BLENDING_MIX";break;case hm:e="ENVMAP_BLENDING_ADD";break}return e}function sS(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function rS(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=eS(n),c=tS(n),u=nS(n),d=iS(n),f=sS(n),h=qM(n),p=YM(r),x=s.createProgram(),g,m,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Bo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Bo).join(`
`),m.length>0&&(m+=`
`)):(g=[t0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),m=[t0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Qi?"#define TONE_MAPPING":"",n.toneMapping!==Qi?it.tonemapping_pars_fragment:"",n.toneMapping!==Qi?WM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,GM("linearToOutputTexel",n.outputColorSpace),XM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Bo).join(`
`)),a=Bf(a),a=jm(a,n),a=Qm(a,n),o=Bf(o),o=jm(o,n),o=Qm(o,n),a=e0(a),o=e0(o),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",n.glslVersion===Tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=v+g+a,_=v+m+o,S=$m(s,s.VERTEX_SHADER,y),E=$m(s,s.FRAGMENT_SHADER,_);s.attachShader(x,S),s.attachShader(x,E),n.index0AttributeName!==void 0?s.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(R){if(t.debug.checkShaderErrors){let b=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(S)||"",k=s.getShaderInfoLog(E)||"",F=b.trim(),O=U.trim(),B=k.trim(),W=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,x,S,E);else{let K=Km(s,S,"vertex"),ne=Km(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+K+`
`+ne)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||B==="")&&(q=!1);q&&(R.diagnostics={runnable:W,programLog:F,vertexShader:{log:O,prefix:g},fragmentShader:{log:B,prefix:m}})}s.deleteShader(S),s.deleteShader(E),I=new wa(s,x),T=ZM(s,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let M=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,OM)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=BM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=E,this}var aS=0,Vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Hf(e),n.set(e,i)),i}},Hf=class{constructor(e){this.id=aS++,this.code=e,this.usedTimes=0}};function oS(t,e,n,i,s,r,a){let o=new _o,l=new Vf,c=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,h=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,M,R,b,U){let k=b.fog,F=U.geometry,O=T.isMeshStandardMaterial?b.environment:null,B=(T.isMeshStandardMaterial?n:e).get(T.envMap||O),W=B&&B.mapping===Uo?B.image.height:null,q=p[T.type];T.precision!==null&&(h=s.getMaxPrecision(T.precision),h!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",h,"instead."));let K=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ne=K!==void 0?K.length:0,me=0;F.morphAttributes.position!==void 0&&(me=1),F.morphAttributes.normal!==void 0&&(me=2),F.morphAttributes.color!==void 0&&(me=3);let se,Ee,we,Y;if(q){let dt=Ai[q];se=dt.vertexShader,Ee=dt.fragmentShader}else se=T.vertexShader,Ee=T.fragmentShader,l.update(T),we=l.getVertexShaderID(T),Y=l.getFragmentShaderID(T);let Q=t.getRenderTarget(),fe=t.state.buffers.depth.getReversed(),Ce=U.isInstancedMesh===!0,Se=U.isBatchedMesh===!0,nt=!!T.map,Ye=!!T.matcap,P=!!B,je=!!T.aoMap,He=!!T.lightMap,ke=!!T.bumpMap,Ae=!!T.normalMap,Ne=!!T.displacementMap,ue=!!T.emissiveMap,ze=!!T.metalnessMap,wt=!!T.roughnessMap,Tt=T.anisotropy>0,L=T.clearcoat>0,w=T.dispersion>0,X=T.iridescence>0,j=T.sheen>0,re=T.transmission>0,J=Tt&&!!T.anisotropyMap,De=L&&!!T.clearcoatMap,ae=L&&!!T.clearcoatNormalMap,Re=L&&!!T.clearcoatRoughnessMap,Le=X&&!!T.iridescenceMap,ce=X&&!!T.iridescenceThicknessMap,ye=j&&!!T.sheenColorMap,We=j&&!!T.sheenRoughnessMap,Ue=!!T.specularMap,xe=!!T.specularColorMap,tt=!!T.specularIntensityMap,N=re&&!!T.transmissionMap,he=re&&!!T.thicknessMap,de=!!T.gradientMap,be=!!T.alphaMap,oe=T.alphaTest>0,ie=!!T.alphaHash,Pe=!!T.extensions,Ke=Qi;T.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ke=t.toneMapping);let Et={shaderID:q,shaderType:T.type,shaderName:T.name,vertexShader:se,fragmentShader:Ee,defines:T.defines,customVertexShaderID:we,customFragmentShaderID:Y,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:h,batching:Se,batchingColor:Se&&U._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&U.instanceColor!==null,instancingMorph:Ce&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?t.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:or,alphaToCoverage:!!T.alphaToCoverage,map:nt,matcap:Ye,envMap:P,envMapMode:P&&B.mapping,envMapCubeUVHeight:W,aoMap:je,lightMap:He,bumpMap:ke,normalMap:Ae,displacementMap:f&&Ne,emissiveMap:ue,normalMapObjectSpace:Ae&&T.normalMapType===Sm,normalMapTangentSpace:Ae&&T.normalMapType===Mm,metalnessMap:ze,roughnessMap:wt,anisotropy:Tt,anisotropyMap:J,clearcoat:L,clearcoatMap:De,clearcoatNormalMap:ae,clearcoatRoughnessMap:Re,dispersion:w,iridescence:X,iridescenceMap:Le,iridescenceThicknessMap:ce,sheen:j,sheenColorMap:ye,sheenRoughnessMap:We,specularMap:Ue,specularColorMap:xe,specularIntensityMap:tt,transmission:re,transmissionMap:N,thicknessMap:he,gradientMap:de,opaque:T.transparent===!1&&T.blending===qi&&T.alphaToCoverage===!1,alphaMap:be,alphaTest:oe,alphaHash:ie,combine:T.combine,mapUv:nt&&x(T.map.channel),aoMapUv:je&&x(T.aoMap.channel),lightMapUv:He&&x(T.lightMap.channel),bumpMapUv:ke&&x(T.bumpMap.channel),normalMapUv:Ae&&x(T.normalMap.channel),displacementMapUv:Ne&&x(T.displacementMap.channel),emissiveMapUv:ue&&x(T.emissiveMap.channel),metalnessMapUv:ze&&x(T.metalnessMap.channel),roughnessMapUv:wt&&x(T.roughnessMap.channel),anisotropyMapUv:J&&x(T.anisotropyMap.channel),clearcoatMapUv:De&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:We&&x(T.sheenRoughnessMap.channel),specularMapUv:Ue&&x(T.specularMap.channel),specularColorMapUv:xe&&x(T.specularColorMap.channel),specularIntensityMapUv:tt&&x(T.specularIntensityMap.channel),transmissionMapUv:N&&x(T.transmissionMap.channel),thicknessMapUv:he&&x(T.thicknessMap.channel),alphaMapUv:be&&x(T.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ae||Tt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(nt||be),fog:!!k,useFog:T.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:U.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:me,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ke,decodeVideoTexture:nt&&T.map.isVideoTexture===!0&&ct.getTransfer(T.map.colorSpace)===pt,decodeVideoTextureEmissive:ue&&T.emissiveMap.isVideoTexture===!0&&ct.getTransfer(T.emissiveMap.colorSpace)===pt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Pt,flipSided:T.side===ln,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Pe&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&T.extensions.multiDraw===!0||Se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function m(T){let M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(let R in T.defines)M.push(R),M.push(T.defines[R]);return T.isRawShaderMaterial===!1&&(v(M,T),y(M,T),M.push(t.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function v(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function y(T,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),T.push(o.mask)}function _(T){let M=p[T.type],R;if(M){let b=Ai[M];R=Dm.clone(b.uniforms)}else R=T.uniforms;return R}function S(T,M){let R;for(let b=0,U=u.length;b<U;b++){let k=u[b];if(k.cacheKey===M){R=k,++R.usedTimes;break}}return R===void 0&&(R=new rS(t,M,T,r),u.push(R)),R}function E(T){if(--T.usedTimes===0){let M=u.indexOf(T);u[M]=u[u.length-1],u.pop(),T.destroy()}}function A(T){l.remove(T)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:S,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:I}}function lS(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function cS(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function n0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function i0(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(d,f,h,p,x,g){let m=t[e];return m===void 0?(m={id:d.id,object:d,geometry:f,material:h,groupOrder:p,renderOrder:d.renderOrder,z:x,group:g},t[e]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=h,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=x,m.group=g),e++,m}function o(d,f,h,p,x,g){let m=a(d,f,h,p,x,g);h.transmission>0?i.push(m):h.transparent===!0?s.push(m):n.push(m)}function l(d,f,h,p,x,g){let m=a(d,f,h,p,x,g);h.transmission>0?i.unshift(m):h.transparent===!0?s.unshift(m):n.unshift(m)}function c(d,f){n.length>1&&n.sort(d||cS),i.length>1&&i.sort(f||n0),s.length>1&&s.sort(f||n0)}function u(){for(let d=e,f=t.length;d<f;d++){let h=t[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function hS(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new i0,t.set(i,[a])):s>=r.length?(a=new i0,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function uS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new V,color:new $e};break;case"SpotLight":n={position:new V,direction:new V,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new $e,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":n={color:new $e,position:new V,halfWidth:new V,halfHeight:new V};break}return t[e.id]=n,n}}}function fS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var dS=0;function pS(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function mS(t){let e=new uS,n=fS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new vt,a=new vt;function o(c){let u=0,d=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let h=0,p=0,x=0,g=0,m=0,v=0,y=0,_=0,S=0,E=0,A=0;c.sort(pS);for(let T=0,M=c.length;T<M;T++){let R=c[T],b=R.color,U=R.intensity,k=R.distance,F=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=b.r*U,d+=b.g*U,f+=b.b*U;else if(R.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(R.sh.coefficients[O],U);A++}else if(R.isDirectionalLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,W=n.get(R);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,i.directionalShadow[h]=W,i.directionalShadowMap[h]=F,i.directionalShadowMatrix[h]=R.shadow.matrix,v++}i.directional[h]=O,h++}else if(R.isSpotLight){let O=e.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(b).multiplyScalar(U),O.distance=k,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,i.spot[x]=O;let B=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,B.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[x]=B.matrix,R.castShadow){let W=n.get(R);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=F,_++}x++}else if(R.isRectAreaLight){let O=e.get(R);O.color.copy(b).multiplyScalar(U),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=O,g++}else if(R.isPointLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let B=R.shadow,W=n.get(R);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,W.shadowCameraNear=B.camera.near,W.shadowCameraFar=B.camera.far,i.pointShadow[p]=W,i.pointShadowMap[p]=F,i.pointShadowMatrix[p]=R.shadow.matrix,y++}i.point[p]=O,p++}else if(R.isHemisphereLight){let O=e.get(R);O.skyColor.copy(R.color).multiplyScalar(U),O.groundColor.copy(R.groundColor).multiplyScalar(U),i.hemi[m]=O,m++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let I=i.hash;(I.directionalLength!==h||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==v||I.numPointShadows!==y||I.numSpotShadows!==_||I.numSpotMaps!==S||I.numLightProbes!==A)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,I.directionalLength=h,I.pointLength=p,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=v,I.numPointShadows=y,I.numSpotShadows=_,I.numSpotMaps=S,I.numLightProbes=A,i.version=dS++)}function l(c,u){let d=0,f=0,h=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let y=c[m];if(y.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(y.isSpotLight){let _=i.spot[h];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(y.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(y.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function s0(t){let e=new mS(t),n=[],i=[];function s(u){c.camera=u,n.length=0,i.length=0}function r(u){n.push(u)}function a(u){i.push(u)}function o(){e.setup(n)}function l(u){e.setupView(n,u)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function gS(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;return a===void 0?(o=new s0(t),e.set(s,[o])):r>=a.length?(o=new s0(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var xS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vS=`uniform sampler2D shadow_pass;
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
}`;function yS(t,e,n){let i=new bo,s=new Ze,r=new Ze,a=new Ht,o=new hc({depthPacking:_m}),l=new uc,c={},u=n.maxTextureSize,d={[li]:ln,[ln]:li,[Pt]:Pt},f=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:xS,fragmentShader:vS}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let p=new Dt;p.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ot(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uf;let m=this.type;this.render=function(E,A,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let T=t.getRenderTarget(),M=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),b=t.state;b.setBlending(ji),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let U=m!==Ti&&this.type===Ti,k=m===Ti&&this.type!==Ti;for(let F=0,O=E.length;F<O;F++){let B=E[F],W=B.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let q=W.getFrameExtents();if(s.multiply(q),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,W.mapSize.y=r.y)),W.map===null||U===!0||k===!0){let ne=this.type!==Ti?{minFilter:Cn,magFilter:Cn}:{};W.map!==null&&W.map.dispose(),W.map=new Jn(s.x,s.y,ne),W.map.texture.name=B.name+".shadowMap",W.camera.updateProjectionMatrix()}t.setRenderTarget(W.map),t.clear();let K=W.getViewportCount();for(let ne=0;ne<K;ne++){let me=W.getViewport(ne);a.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),b.viewport(a),W.updateMatrices(B,ne),i=W.getFrustum(),_(A,I,W.camera,B,this.type)}W.isPointLightShadow!==!0&&this.type===Ti&&v(W,I),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,t.setRenderTarget(T,M,R)};function v(E,A){let I=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Jn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(A,null,I,f,x,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(A,null,I,h,x,null)}function y(E,A,I,T){let M=null,R=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)M=R;else if(M=I.isPointLight===!0?l:o,t.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let b=M.uuid,U=A.uuid,k=c[b];k===void 0&&(k={},c[b]=k);let F=k[U];F===void 0&&(F=M.clone(),k[U]=F,A.addEventListener("dispose",S)),M=F}if(M.visible=A.visible,M.wireframe=A.wireframe,T===Ti?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let b=t.properties.get(M);b.light=I}return M}function _(E,A,I,T,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Ti)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let U=e.update(E),k=E.material;if(Array.isArray(k)){let F=U.groups;for(let O=0,B=F.length;O<B;O++){let W=F[O],q=k[W.materialIndex];if(q&&q.visible){let K=y(E,q,T,M);E.onBeforeShadow(t,E,A,I,U,K,W),t.renderBufferDirect(I,null,U,K,E,W),E.onAfterShadow(t,E,A,I,U,K,W)}}}else if(k.visible){let F=y(E,k,T,M);E.onBeforeShadow(t,E,A,I,U,F,null),t.renderBufferDirect(I,null,U,F,E,null),E.onAfterShadow(t,E,A,I,U,F,null)}}let b=E.children;for(let U=0,k=b.length;U<k;U++)_(b[U],A,I,T,M)}function S(E){E.target.removeEventListener("dispose",S);for(let I in c){let T=c[I],M=E.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}var _S={[Sc]:wc,[Tc]:bc,[Ec]:Cc,[ar]:Ac,[wc]:Sc,[bc]:Tc,[Cc]:Ec,[Ac]:ar};function MS(t,e){function n(){let N=!1,he=new Ht,de=null,be=new Ht(0,0,0,0);return{setMask:function(oe){de!==oe&&!N&&(t.colorMask(oe,oe,oe,oe),de=oe)},setLocked:function(oe){N=oe},setClear:function(oe,ie,Pe,Ke,Et){Et===!0&&(oe*=Ke,ie*=Ke,Pe*=Ke),he.set(oe,ie,Pe,Ke),be.equals(he)===!1&&(t.clearColor(oe,ie,Pe,Ke),be.copy(he))},reset:function(){N=!1,de=null,be.set(-1,0,0,0)}}}function i(){let N=!1,he=!1,de=null,be=null,oe=null;return{setReversed:function(ie){if(he!==ie){let Pe=e.get("EXT_clip_control");ie?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),he=ie;let Ke=oe;oe=null,this.setClear(Ke)}},getReversed:function(){return he},setTest:function(ie){ie?Q(t.DEPTH_TEST):fe(t.DEPTH_TEST)},setMask:function(ie){de!==ie&&!N&&(t.depthMask(ie),de=ie)},setFunc:function(ie){if(he&&(ie=_S[ie]),be!==ie){switch(ie){case Sc:t.depthFunc(t.NEVER);break;case wc:t.depthFunc(t.ALWAYS);break;case Tc:t.depthFunc(t.LESS);break;case ar:t.depthFunc(t.LEQUAL);break;case Ec:t.depthFunc(t.EQUAL);break;case Ac:t.depthFunc(t.GEQUAL);break;case bc:t.depthFunc(t.GREATER);break;case Cc:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}be=ie}},setLocked:function(ie){N=ie},setClear:function(ie){oe!==ie&&(he&&(ie=1-ie),t.clearDepth(ie),oe=ie)},reset:function(){N=!1,de=null,be=null,oe=null,he=!1}}}function s(){let N=!1,he=null,de=null,be=null,oe=null,ie=null,Pe=null,Ke=null,Et=null;return{setTest:function(dt){N||(dt?Q(t.STENCIL_TEST):fe(t.STENCIL_TEST))},setMask:function(dt){he!==dt&&!N&&(t.stencilMask(dt),he=dt)},setFunc:function(dt,Oi,vi){(de!==dt||be!==Oi||oe!==vi)&&(t.stencilFunc(dt,Oi,vi),de=dt,be=Oi,oe=vi)},setOp:function(dt,Oi,vi){(ie!==dt||Pe!==Oi||Ke!==vi)&&(t.stencilOp(dt,Oi,vi),ie=dt,Pe=Oi,Ke=vi)},setLocked:function(dt){N=dt},setClear:function(dt){Et!==dt&&(t.clearStencil(dt),Et=dt)},reset:function(){N=!1,he=null,de=null,be=null,oe=null,ie=null,Pe=null,Ke=null,Et=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},f=new WeakMap,h=[],p=null,x=!1,g=null,m=null,v=null,y=null,_=null,S=null,E=null,A=new $e(0,0,0),I=0,T=!1,M=null,R=null,b=null,U=null,k=null,F=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,B=0,W=t.getParameter(t.VERSION);W.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=B>=1):W.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=B>=2);let q=null,K={},ne=t.getParameter(t.SCISSOR_BOX),me=t.getParameter(t.VIEWPORT),se=new Ht().fromArray(ne),Ee=new Ht().fromArray(me);function we(N,he,de,be){let oe=new Uint8Array(4),ie=t.createTexture();t.bindTexture(N,ie),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Pe=0;Pe<de;Pe++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(he,0,t.RGBA,1,1,be,0,t.RGBA,t.UNSIGNED_BYTE,oe):t.texImage2D(he+Pe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,oe);return ie}let Y={};Y[t.TEXTURE_2D]=we(t.TEXTURE_2D,t.TEXTURE_2D,1),Y[t.TEXTURE_CUBE_MAP]=we(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[t.TEXTURE_2D_ARRAY]=we(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Y[t.TEXTURE_3D]=we(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(t.DEPTH_TEST),a.setFunc(ar),ke(!1),Ae(hf),Q(t.CULL_FACE),je(ji);function Q(N){u[N]!==!0&&(t.enable(N),u[N]=!0)}function fe(N){u[N]!==!1&&(t.disable(N),u[N]=!1)}function Ce(N,he){return d[N]!==he?(t.bindFramebuffer(N,he),d[N]=he,N===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=he),N===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=he),!0):!1}function Se(N,he){let de=h,be=!1;if(N){de=f.get(he),de===void 0&&(de=[],f.set(he,de));let oe=N.textures;if(de.length!==oe.length||de[0]!==t.COLOR_ATTACHMENT0){for(let ie=0,Pe=oe.length;ie<Pe;ie++)de[ie]=t.COLOR_ATTACHMENT0+ie;de.length=oe.length,be=!0}}else de[0]!==t.BACK&&(de[0]=t.BACK,be=!0);be&&t.drawBuffers(de)}function nt(N){return p!==N?(t.useProgram(N),p=N,!0):!1}let Ye={[Ls]:t.FUNC_ADD,[qp]:t.FUNC_SUBTRACT,[Yp]:t.FUNC_REVERSE_SUBTRACT};Ye[Zp]=t.MIN,Ye[$p]=t.MAX;let P={[Jp]:t.ZERO,[Kp]:t.ONE,[jp]:t.SRC_COLOR,[Zl]:t.SRC_ALPHA,[sm]:t.SRC_ALPHA_SATURATE,[nm]:t.DST_COLOR,[em]:t.DST_ALPHA,[Qp]:t.ONE_MINUS_SRC_COLOR,[$l]:t.ONE_MINUS_SRC_ALPHA,[im]:t.ONE_MINUS_DST_COLOR,[tm]:t.ONE_MINUS_DST_ALPHA,[rm]:t.CONSTANT_COLOR,[am]:t.ONE_MINUS_CONSTANT_COLOR,[om]:t.CONSTANT_ALPHA,[lm]:t.ONE_MINUS_CONSTANT_ALPHA};function je(N,he,de,be,oe,ie,Pe,Ke,Et,dt){if(N===ji){x===!0&&(fe(t.BLEND),x=!1);return}if(x===!1&&(Q(t.BLEND),x=!0),N!==Xp){if(N!==g||dt!==T){if((m!==Ls||_!==Ls)&&(t.blendEquation(t.FUNC_ADD),m=Ls,_=Ls),dt)switch(N){case qi:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Hn:t.blendFunc(t.ONE,t.ONE);break;case ff:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case df:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case qi:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Hn:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case ff:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case df:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,y=null,S=null,E=null,A.set(0,0,0),I=0,g=N,T=dt}return}oe=oe||he,ie=ie||de,Pe=Pe||be,(he!==m||oe!==_)&&(t.blendEquationSeparate(Ye[he],Ye[oe]),m=he,_=oe),(de!==v||be!==y||ie!==S||Pe!==E)&&(t.blendFuncSeparate(P[de],P[be],P[ie],P[Pe]),v=de,y=be,S=ie,E=Pe),(Ke.equals(A)===!1||Et!==I)&&(t.blendColor(Ke.r,Ke.g,Ke.b,Et),A.copy(Ke),I=Et),g=N,T=!1}function He(N,he){N.side===Pt?fe(t.CULL_FACE):Q(t.CULL_FACE);let de=N.side===ln;he&&(de=!de),ke(de),N.blending===qi&&N.transparent===!1?je(ji):je(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let be=N.stencilWrite;o.setTest(be),be&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ue(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Q(t.SAMPLE_ALPHA_TO_COVERAGE):fe(t.SAMPLE_ALPHA_TO_COVERAGE)}function ke(N){M!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),M=N)}function Ae(N){N!==Hp?(Q(t.CULL_FACE),N!==R&&(N===hf?t.cullFace(t.BACK):N===Gp?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):fe(t.CULL_FACE),R=N}function Ne(N){N!==b&&(O&&t.lineWidth(N),b=N)}function ue(N,he,de){N?(Q(t.POLYGON_OFFSET_FILL),(U!==he||k!==de)&&(t.polygonOffset(he,de),U=he,k=de)):fe(t.POLYGON_OFFSET_FILL)}function ze(N){N?Q(t.SCISSOR_TEST):fe(t.SCISSOR_TEST)}function wt(N){N===void 0&&(N=t.TEXTURE0+F-1),q!==N&&(t.activeTexture(N),q=N)}function Tt(N,he,de){de===void 0&&(q===null?de=t.TEXTURE0+F-1:de=q);let be=K[de];be===void 0&&(be={type:void 0,texture:void 0},K[de]=be),(be.type!==N||be.texture!==he)&&(q!==de&&(t.activeTexture(de),q=de),t.bindTexture(N,he||Y[N]),be.type=N,be.texture=he)}function L(){let N=K[q];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function w(){try{t.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{t.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{t.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{t.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{t.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(){try{t.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{t.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{t.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Le(){try{t.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{t.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(N){se.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),se.copy(N))}function We(N){Ee.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),Ee.copy(N))}function Ue(N,he){let de=c.get(he);de===void 0&&(de=new WeakMap,c.set(he,de));let be=de.get(N);be===void 0&&(be=t.getUniformBlockIndex(he,N.name),de.set(N,be))}function xe(N,he){let be=c.get(he).get(N);l.get(he)!==be&&(t.uniformBlockBinding(he,be,N.__bindingPointIndex),l.set(he,be))}function tt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},q=null,K={},d={},f=new WeakMap,h=[],p=null,x=!1,g=null,m=null,v=null,y=null,_=null,S=null,E=null,A=new $e(0,0,0),I=0,T=!1,M=null,R=null,b=null,U=null,k=null,se.set(0,0,t.canvas.width,t.canvas.height),Ee.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:fe,bindFramebuffer:Ce,drawBuffers:Se,useProgram:nt,setBlending:je,setMaterial:He,setFlipSided:ke,setCullFace:Ae,setLineWidth:Ne,setPolygonOffset:ue,setScissorTest:ze,activeTexture:wt,bindTexture:Tt,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:X,texImage2D:Le,texImage3D:ce,updateUBOMapping:Ue,uniformBlockBinding:xe,texStorage2D:ae,texStorage3D:Re,texSubImage2D:j,texSubImage3D:re,compressedTexSubImage2D:J,compressedTexSubImage3D:De,scissor:ye,viewport:We,reset:tt}}function SS(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,u=new WeakMap,d,f=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,w){return h?new OffscreenCanvas(L,w):vo("canvas")}function x(L,w,X){let j=1,re=Tt(L);if((re.width>X||re.height>X)&&(j=X/Math.max(re.width,re.height)),j<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let J=Math.floor(j*re.width),De=Math.floor(j*re.height);d===void 0&&(d=p(J,De));let ae=w?p(J,De):d;return ae.width=J,ae.height=De,ae.getContext("2d").drawImage(L,0,0,J,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+J+"x"+De+")."),ae}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){t.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?t.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function y(L,w,X,j,re=!1){if(L!==null){if(t[L]!==void 0)return t[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let J=w;if(w===t.RED&&(X===t.FLOAT&&(J=t.R32F),X===t.HALF_FLOAT&&(J=t.R16F),X===t.UNSIGNED_BYTE&&(J=t.R8)),w===t.RED_INTEGER&&(X===t.UNSIGNED_BYTE&&(J=t.R8UI),X===t.UNSIGNED_SHORT&&(J=t.R16UI),X===t.UNSIGNED_INT&&(J=t.R32UI),X===t.BYTE&&(J=t.R8I),X===t.SHORT&&(J=t.R16I),X===t.INT&&(J=t.R32I)),w===t.RG&&(X===t.FLOAT&&(J=t.RG32F),X===t.HALF_FLOAT&&(J=t.RG16F),X===t.UNSIGNED_BYTE&&(J=t.RG8)),w===t.RG_INTEGER&&(X===t.UNSIGNED_BYTE&&(J=t.RG8UI),X===t.UNSIGNED_SHORT&&(J=t.RG16UI),X===t.UNSIGNED_INT&&(J=t.RG32UI),X===t.BYTE&&(J=t.RG8I),X===t.SHORT&&(J=t.RG16I),X===t.INT&&(J=t.RG32I)),w===t.RGB_INTEGER&&(X===t.UNSIGNED_BYTE&&(J=t.RGB8UI),X===t.UNSIGNED_SHORT&&(J=t.RGB16UI),X===t.UNSIGNED_INT&&(J=t.RGB32UI),X===t.BYTE&&(J=t.RGB8I),X===t.SHORT&&(J=t.RGB16I),X===t.INT&&(J=t.RGB32I)),w===t.RGBA_INTEGER&&(X===t.UNSIGNED_BYTE&&(J=t.RGBA8UI),X===t.UNSIGNED_SHORT&&(J=t.RGBA16UI),X===t.UNSIGNED_INT&&(J=t.RGBA32UI),X===t.BYTE&&(J=t.RGBA8I),X===t.SHORT&&(J=t.RGBA16I),X===t.INT&&(J=t.RGBA32I)),w===t.RGB&&(X===t.UNSIGNED_INT_5_9_9_9_REV&&(J=t.RGB9_E5),X===t.UNSIGNED_INT_10F_11F_11F_REV&&(J=t.R11F_G11F_B10F)),w===t.RGBA){let De=re?go:ct.getTransfer(j);X===t.FLOAT&&(J=t.RGBA32F),X===t.HALF_FLOAT&&(J=t.RGBA16F),X===t.UNSIGNED_BYTE&&(J=De===pt?t.SRGB8_ALPHA8:t.RGBA8),X===t.UNSIGNED_SHORT_4_4_4_4&&(J=t.RGBA4),X===t.UNSIGNED_SHORT_5_5_5_1&&(J=t.RGB5_A1)}return(J===t.R16F||J===t.R32F||J===t.RG16F||J===t.RG32F||J===t.RGBA16F||J===t.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(L,w){let X;return L?w===null||w===ks||w===ya?X=t.DEPTH24_STENCIL8:w===hi?X=t.DEPTH32F_STENCIL8:w===xa&&(X=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ks||w===ya?X=t.DEPTH_COMPONENT24:w===hi?X=t.DEPTH_COMPONENT32F:w===xa&&(X=t.DEPTH_COMPONENT16),X}function S(L,w){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Cn&&L.minFilter!==ci?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function E(L){let w=L.target;w.removeEventListener("dispose",E),I(w),w.isVideoTexture&&u.delete(w)}function A(L){let w=L.target;w.removeEventListener("dispose",A),M(w)}function I(L){let w=i.get(L);if(w.__webglInit===void 0)return;let X=L.source,j=f.get(X);if(j){let re=j[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&T(L),Object.keys(j).length===0&&f.delete(X)}i.remove(L)}function T(L){let w=i.get(L);t.deleteTexture(w.__webglTexture);let X=L.source,j=f.get(X);delete j[w.__cacheKey],a.memory.textures--}function M(L){let w=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let re=0;re<w.__webglFramebuffer[j].length;re++)t.deleteFramebuffer(w.__webglFramebuffer[j][re]);else t.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)t.deleteFramebuffer(w.__webglFramebuffer[j]);else t.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&t.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&t.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&t.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let X=L.textures;for(let j=0,re=X.length;j<re;j++){let J=i.get(X[j]);J.__webglTexture&&(t.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(X[j])}i.remove(L)}let R=0;function b(){R=0}function U(){let L=R;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),R+=1,L}function k(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function F(L,w){let X=i.get(L);if(L.isVideoTexture&&ze(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let j=L.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(X,L,w);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,X.__webglTexture,t.TEXTURE0+w)}function O(L,w){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){Y(X,L,w);return}n.bindTexture(t.TEXTURE_2D_ARRAY,X.__webglTexture,t.TEXTURE0+w)}function B(L,w){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){Y(X,L,w);return}n.bindTexture(t.TEXTURE_3D,X.__webglTexture,t.TEXTURE0+w)}function W(L,w){let X=i.get(L);if(L.version>0&&X.__version!==L.version){Q(X,L,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,X.__webglTexture,t.TEXTURE0+w)}let q={[Jl]:t.REPEAT,[Is]:t.CLAMP_TO_EDGE,[Kl]:t.MIRRORED_REPEAT},K={[Cn]:t.NEAREST,[vm]:t.NEAREST_MIPMAP_NEAREST,[No]:t.NEAREST_MIPMAP_LINEAR,[ci]:t.LINEAR,[Pc]:t.LINEAR_MIPMAP_NEAREST,[Fs]:t.LINEAR_MIPMAP_LINEAR},ne={[wm]:t.NEVER,[Rm]:t.ALWAYS,[Tm]:t.LESS,[wf]:t.LEQUAL,[Em]:t.EQUAL,[Cm]:t.GEQUAL,[Am]:t.GREATER,[bm]:t.NOTEQUAL};function me(L,w){if(w.type===hi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===ci||w.magFilter===Pc||w.magFilter===No||w.magFilter===Fs||w.minFilter===ci||w.minFilter===Pc||w.minFilter===No||w.minFilter===Fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(L,t.TEXTURE_WRAP_S,q[w.wrapS]),t.texParameteri(L,t.TEXTURE_WRAP_T,q[w.wrapT]),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,q[w.wrapR]),t.texParameteri(L,t.TEXTURE_MAG_FILTER,K[w.magFilter]),t.texParameteri(L,t.TEXTURE_MIN_FILTER,K[w.minFilter]),w.compareFunction&&(t.texParameteri(L,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(L,t.TEXTURE_COMPARE_FUNC,ne[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Cn||w.minFilter!==No&&w.minFilter!==Fs||w.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");t.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function se(L,w){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",E));let j=w.source,re=f.get(j);re===void 0&&(re={},f.set(j,re));let J=k(w);if(J!==L.__cacheKey){re[J]===void 0&&(re[J]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,X=!0),re[J].usedTimes++;let De=re[L.__cacheKey];De!==void 0&&(re[L.__cacheKey].usedTimes--,De.usedTimes===0&&T(w)),L.__cacheKey=J,L.__webglTexture=re[J].texture}return X}function Ee(L,w,X){return Math.floor(Math.floor(L/X)/w)}function we(L,w,X,j){let J=L.updateRanges;if(J.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,w.width,w.height,X,j,w.data);else{J.sort((ce,ye)=>ce.start-ye.start);let De=0;for(let ce=1;ce<J.length;ce++){let ye=J[De],We=J[ce],Ue=ye.start+ye.count,xe=Ee(We.start,w.width,4),tt=Ee(ye.start,w.width,4);We.start<=Ue+1&&xe===tt&&Ee(We.start+We.count-1,w.width,4)===xe?ye.count=Math.max(ye.count,We.start+We.count-ye.start):(++De,J[De]=We)}J.length=De+1;let ae=t.getParameter(t.UNPACK_ROW_LENGTH),Re=t.getParameter(t.UNPACK_SKIP_PIXELS),Le=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,w.width);for(let ce=0,ye=J.length;ce<ye;ce++){let We=J[ce],Ue=Math.floor(We.start/4),xe=Math.ceil(We.count/4),tt=Ue%w.width,N=Math.floor(Ue/w.width),he=xe,de=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,tt),t.pixelStorei(t.UNPACK_SKIP_ROWS,N),n.texSubImage2D(t.TEXTURE_2D,0,tt,N,he,de,X,j,w.data)}L.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,ae),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(t.UNPACK_SKIP_ROWS,Le)}}function Y(L,w,X){let j=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=t.TEXTURE_3D);let re=se(L,w),J=w.source;n.bindTexture(j,L.__webglTexture,t.TEXTURE0+X);let De=i.get(J);if(J.version!==De.__version||re===!0){n.activeTexture(t.TEXTURE0+X);let ae=ct.getPrimaries(ct.workingColorSpace),Re=w.colorSpace===es?null:ct.getPrimaries(w.colorSpace),Le=w.colorSpace===es||ae===Re?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ce=x(w.image,!1,s.maxTextureSize);ce=wt(w,ce);let ye=r.convert(w.format,w.colorSpace),We=r.convert(w.type),Ue=y(w.internalFormat,ye,We,w.colorSpace,w.isVideoTexture);me(j,w);let xe,tt=w.mipmaps,N=w.isVideoTexture!==!0,he=De.__version===void 0||re===!0,de=J.dataReady,be=S(w,ce);if(w.isDepthTexture)Ue=_(w.format===_a,w.type),he&&(N?n.texStorage2D(t.TEXTURE_2D,1,Ue,ce.width,ce.height):n.texImage2D(t.TEXTURE_2D,0,Ue,ce.width,ce.height,0,ye,We,null));else if(w.isDataTexture)if(tt.length>0){N&&he&&n.texStorage2D(t.TEXTURE_2D,be,Ue,tt[0].width,tt[0].height);for(let oe=0,ie=tt.length;oe<ie;oe++)xe=tt[oe],N?de&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,xe.width,xe.height,ye,We,xe.data):n.texImage2D(t.TEXTURE_2D,oe,Ue,xe.width,xe.height,0,ye,We,xe.data);w.generateMipmaps=!1}else N?(he&&n.texStorage2D(t.TEXTURE_2D,be,Ue,ce.width,ce.height),de&&we(w,ce,ye,We)):n.texImage2D(t.TEXTURE_2D,0,Ue,ce.width,ce.height,0,ye,We,ce.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){N&&he&&n.texStorage3D(t.TEXTURE_2D_ARRAY,be,Ue,tt[0].width,tt[0].height,ce.depth);for(let oe=0,ie=tt.length;oe<ie;oe++)if(xe=tt[oe],w.format!==Kn)if(ye!==null)if(N){if(de)if(w.layerUpdates.size>0){let Pe=If(xe.width,xe.height,w.format,w.type);for(let Ke of w.layerUpdates){let Et=xe.data.subarray(Ke*Pe/xe.data.BYTES_PER_ELEMENT,(Ke+1)*Pe/xe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,Ke,xe.width,xe.height,1,ye,Et)}w.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,xe.width,xe.height,ce.depth,ye,xe.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,oe,Ue,xe.width,xe.height,ce.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?de&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,xe.width,xe.height,ce.depth,ye,We,xe.data):n.texImage3D(t.TEXTURE_2D_ARRAY,oe,Ue,xe.width,xe.height,ce.depth,0,ye,We,xe.data)}else{N&&he&&n.texStorage2D(t.TEXTURE_2D,be,Ue,tt[0].width,tt[0].height);for(let oe=0,ie=tt.length;oe<ie;oe++)xe=tt[oe],w.format!==Kn?ye!==null?N?de&&n.compressedTexSubImage2D(t.TEXTURE_2D,oe,0,0,xe.width,xe.height,ye,xe.data):n.compressedTexImage2D(t.TEXTURE_2D,oe,Ue,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?de&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,xe.width,xe.height,ye,We,xe.data):n.texImage2D(t.TEXTURE_2D,oe,Ue,xe.width,xe.height,0,ye,We,xe.data)}else if(w.isDataArrayTexture)if(N){if(he&&n.texStorage3D(t.TEXTURE_2D_ARRAY,be,Ue,ce.width,ce.height,ce.depth),de)if(w.layerUpdates.size>0){let oe=If(ce.width,ce.height,w.format,w.type);for(let ie of w.layerUpdates){let Pe=ce.data.subarray(ie*oe/ce.data.BYTES_PER_ELEMENT,(ie+1)*oe/ce.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ie,ce.width,ce.height,1,ye,We,Pe)}w.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ye,We,ce.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ue,ce.width,ce.height,ce.depth,0,ye,We,ce.data);else if(w.isData3DTexture)N?(he&&n.texStorage3D(t.TEXTURE_3D,be,Ue,ce.width,ce.height,ce.depth),de&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ye,We,ce.data)):n.texImage3D(t.TEXTURE_3D,0,Ue,ce.width,ce.height,ce.depth,0,ye,We,ce.data);else if(w.isFramebufferTexture){if(he)if(N)n.texStorage2D(t.TEXTURE_2D,be,Ue,ce.width,ce.height);else{let oe=ce.width,ie=ce.height;for(let Pe=0;Pe<be;Pe++)n.texImage2D(t.TEXTURE_2D,Pe,Ue,oe,ie,0,ye,We,null),oe>>=1,ie>>=1}}else if(tt.length>0){if(N&&he){let oe=Tt(tt[0]);n.texStorage2D(t.TEXTURE_2D,be,Ue,oe.width,oe.height)}for(let oe=0,ie=tt.length;oe<ie;oe++)xe=tt[oe],N?de&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,ye,We,xe):n.texImage2D(t.TEXTURE_2D,oe,Ue,ye,We,xe);w.generateMipmaps=!1}else if(N){if(he){let oe=Tt(ce);n.texStorage2D(t.TEXTURE_2D,be,Ue,oe.width,oe.height)}de&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ye,We,ce)}else n.texImage2D(t.TEXTURE_2D,0,Ue,ye,We,ce);g(w)&&m(j),De.__version=J.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Q(L,w,X){if(w.image.length!==6)return;let j=se(L,w),re=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+X);let J=i.get(re);if(re.version!==J.__version||j===!0){n.activeTexture(t.TEXTURE0+X);let De=ct.getPrimaries(ct.workingColorSpace),ae=w.colorSpace===es?null:ct.getPrimaries(w.colorSpace),Re=w.colorSpace===es||De===ae?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Le=w.isCompressedTexture||w.image[0].isCompressedTexture,ce=w.image[0]&&w.image[0].isDataTexture,ye=[];for(let ie=0;ie<6;ie++)!Le&&!ce?ye[ie]=x(w.image[ie],!0,s.maxCubemapSize):ye[ie]=ce?w.image[ie].image:w.image[ie],ye[ie]=wt(w,ye[ie]);let We=ye[0],Ue=r.convert(w.format,w.colorSpace),xe=r.convert(w.type),tt=y(w.internalFormat,Ue,xe,w.colorSpace),N=w.isVideoTexture!==!0,he=J.__version===void 0||j===!0,de=re.dataReady,be=S(w,We);me(t.TEXTURE_CUBE_MAP,w);let oe;if(Le){N&&he&&n.texStorage2D(t.TEXTURE_CUBE_MAP,be,tt,We.width,We.height);for(let ie=0;ie<6;ie++){oe=ye[ie].mipmaps;for(let Pe=0;Pe<oe.length;Pe++){let Ke=oe[Pe];w.format!==Kn?Ue!==null?N?de&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,0,0,Ke.width,Ke.height,Ue,Ke.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,tt,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,0,0,Ke.width,Ke.height,Ue,xe,Ke.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,tt,Ke.width,Ke.height,0,Ue,xe,Ke.data)}}}else{if(oe=w.mipmaps,N&&he){oe.length>0&&be++;let ie=Tt(ye[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,be,tt,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ce){N?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ye[ie].width,ye[ie].height,Ue,xe,ye[ie].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,tt,ye[ie].width,ye[ie].height,0,Ue,xe,ye[ie].data);for(let Pe=0;Pe<oe.length;Pe++){let Et=oe[Pe].image[ie].image;N?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,0,0,Et.width,Et.height,Ue,xe,Et.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,tt,Et.width,Et.height,0,Ue,xe,Et.data)}}else{N?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ue,xe,ye[ie]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,tt,Ue,xe,ye[ie]);for(let Pe=0;Pe<oe.length;Pe++){let Ke=oe[Pe];N?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,0,0,Ue,xe,Ke.image[ie]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,tt,Ue,xe,Ke.image[ie])}}}g(w)&&m(t.TEXTURE_CUBE_MAP),J.__version=re.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function fe(L,w,X,j,re,J){let De=r.convert(X.format,X.colorSpace),ae=r.convert(X.type),Re=y(X.internalFormat,De,ae,X.colorSpace),Le=i.get(w),ce=i.get(X);if(ce.__renderTarget=w,!Le.__hasExternalTextures){let ye=Math.max(1,w.width>>J),We=Math.max(1,w.height>>J);re===t.TEXTURE_3D||re===t.TEXTURE_2D_ARRAY?n.texImage3D(re,J,Re,ye,We,w.depth,0,De,ae,null):n.texImage2D(re,J,Re,ye,We,0,De,ae,null)}n.bindFramebuffer(t.FRAMEBUFFER,L),ue(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,j,re,ce.__webglTexture,0,Ne(w)):(re===t.TEXTURE_2D||re>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,j,re,ce.__webglTexture,J),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ce(L,w,X){if(t.bindRenderbuffer(t.RENDERBUFFER,L),w.depthBuffer){let j=w.depthTexture,re=j&&j.isDepthTexture?j.type:null,J=_(w.stencilBuffer,re),De=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ae=Ne(w);ue(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ae,J,w.width,w.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,ae,J,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,J,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,De,t.RENDERBUFFER,L)}else{let j=w.textures;for(let re=0;re<j.length;re++){let J=j[re],De=r.convert(J.format,J.colorSpace),ae=r.convert(J.type),Re=y(J.internalFormat,De,ae,J.colorSpace),Le=Ne(w);X&&ue(w)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Le,Re,w.width,w.height):ue(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Le,Re,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,Re,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Se(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),F(w.depthTexture,0);let re=j.__webglTexture,J=Ne(w);if(w.depthTexture.format===ha)ue(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0);else if(w.depthTexture.format===_a)ue(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function nt(L){let w=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let j=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){let re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",re)};j.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=j}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let j=L.texture.mipmaps;j&&j.length>0?Se(w.__webglFramebuffer[0],L):Se(w.__webglFramebuffer,L)}else if(X){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=t.createRenderbuffer(),Ce(w.__webglDepthbuffer[j],L,!1);else{let re=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[j];t.bindRenderbuffer(t.RENDERBUFFER,J),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,J)}}else{let j=L.texture.mipmaps;if(j&&j.length>0?n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=t.createRenderbuffer(),Ce(w.__webglDepthbuffer,L,!1);else{let re=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,J),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,J)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ye(L,w,X){let j=i.get(L);w!==void 0&&fe(j.__webglFramebuffer,L,L.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),X!==void 0&&nt(L)}function P(L){let w=L.texture,X=i.get(L),j=i.get(w);L.addEventListener("dispose",A);let re=L.textures,J=L.isWebGLCubeRenderTarget===!0,De=re.length>1;if(De||(j.__webglTexture===void 0&&(j.__webglTexture=t.createTexture()),j.__version=w.version,a.memory.textures++),J){X.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[ae]=[];for(let Re=0;Re<w.mipmaps.length;Re++)X.__webglFramebuffer[ae][Re]=t.createFramebuffer()}else X.__webglFramebuffer[ae]=t.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let ae=0;ae<w.mipmaps.length;ae++)X.__webglFramebuffer[ae]=t.createFramebuffer()}else X.__webglFramebuffer=t.createFramebuffer();if(De)for(let ae=0,Re=re.length;ae<Re;ae++){let Le=i.get(re[ae]);Le.__webglTexture===void 0&&(Le.__webglTexture=t.createTexture(),a.memory.textures++)}if(L.samples>0&&ue(L)===!1){X.__webglMultisampledFramebuffer=t.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ae=0;ae<re.length;ae++){let Re=re[ae];X.__webglColorRenderbuffer[ae]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,X.__webglColorRenderbuffer[ae]);let Le=r.convert(Re.format,Re.colorSpace),ce=r.convert(Re.type),ye=y(Re.internalFormat,Le,ce,Re.colorSpace,L.isXRRenderTarget===!0),We=Ne(L);t.renderbufferStorageMultisample(t.RENDERBUFFER,We,ye,L.width,L.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ae,t.RENDERBUFFER,X.__webglColorRenderbuffer[ae])}t.bindRenderbuffer(t.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=t.createRenderbuffer(),Ce(X.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(J){n.bindTexture(t.TEXTURE_CUBE_MAP,j.__webglTexture),me(t.TEXTURE_CUBE_MAP,w);for(let ae=0;ae<6;ae++)if(w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)fe(X.__webglFramebuffer[ae][Re],L,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re);else fe(X.__webglFramebuffer[ae],L,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);g(w)&&m(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(De){for(let ae=0,Re=re.length;ae<Re;ae++){let Le=re[ae],ce=i.get(Le),ye=t.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ye=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ye,ce.__webglTexture),me(ye,Le),fe(X.__webglFramebuffer,L,Le,t.COLOR_ATTACHMENT0+ae,ye,0),g(Le)&&m(ye)}n.unbindTexture()}else{let ae=t.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ae=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ae,j.__webglTexture),me(ae,w),w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)fe(X.__webglFramebuffer[Re],L,w,t.COLOR_ATTACHMENT0,ae,Re);else fe(X.__webglFramebuffer,L,w,t.COLOR_ATTACHMENT0,ae,0);g(w)&&m(ae),n.unbindTexture()}L.depthBuffer&&nt(L)}function je(L){let w=L.textures;for(let X=0,j=w.length;X<j;X++){let re=w[X];if(g(re)){let J=v(L),De=i.get(re).__webglTexture;n.bindTexture(J,De),m(J),n.unbindTexture()}}}let He=[],ke=[];function Ae(L){if(L.samples>0){if(ue(L)===!1){let w=L.textures,X=L.width,j=L.height,re=t.COLOR_BUFFER_BIT,J=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,De=i.get(L),ae=w.length>1;if(ae)for(let Le=0;Le<w.length;Le++)n.bindFramebuffer(t.FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,De.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Re=L.texture.mipmaps;Re&&Re.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Le=0;Le<w.length;Le++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(re|=t.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(re|=t.STENCIL_BUFFER_BIT)),ae){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,De.__webglColorRenderbuffer[Le]);let ce=i.get(w[Le]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ce,0)}t.blitFramebuffer(0,0,X,j,0,0,X,j,re,t.NEAREST),l===!0&&(He.length=0,ke.length=0,He.push(t.COLOR_ATTACHMENT0+Le),L.depthBuffer&&L.resolveDepthBuffer===!1&&(He.push(J),ke.push(J),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,ke)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,He))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ae)for(let Le=0;Le<w.length;Le++){n.bindFramebuffer(t.FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.RENDERBUFFER,De.__webglColorRenderbuffer[Le]);let ce=i.get(w[Le]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,De.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.TEXTURE_2D,ce,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let w=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[w])}}}function Ne(L){return Math.min(s.maxSamples,L.samples)}function ue(L){let w=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ze(L){let w=a.render.frame;u.get(L)!==w&&(u.set(L,w),L.update())}function wt(L,w){let X=L.colorSpace,j=L.format,re=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==or&&X!==es&&(ct.getTransfer(X)===pt?(j!==Kn||re!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}function Tt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=b,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=B,this.setTextureCube=W,this.rebindTextures=Ye,this.setupRenderTarget=P,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ue}function wS(t,e){function n(i,s=es){let r,a=ct.getTransfer(s);if(i===Ei)return t.UNSIGNED_BYTE;if(i===Dc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Uc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===vf)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===yf)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===gf)return t.BYTE;if(i===xf)return t.SHORT;if(i===xa)return t.UNSIGNED_SHORT;if(i===Lc)return t.INT;if(i===ks)return t.UNSIGNED_INT;if(i===hi)return t.FLOAT;if(i===va)return t.HALF_FLOAT;if(i===_f)return t.ALPHA;if(i===Mf)return t.RGB;if(i===Kn)return t.RGBA;if(i===ha)return t.DEPTH_COMPONENT;if(i===_a)return t.DEPTH_STENCIL;if(i===Nc)return t.RED;if(i===zc)return t.RED_INTEGER;if(i===Sf)return t.RG;if(i===Fc)return t.RG_INTEGER;if(i===kc)return t.RGBA_INTEGER;if(i===zo||i===Fo||i===ko||i===Oo)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oc||i===Bc||i===Vc||i===Hc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gc||i===Wc||i===Xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gc||i===Wc)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qc||i===Yc||i===Zc||i===$c||i===Jc||i===Kc||i===jc||i===Qc||i===eh||i===th||i===nh||i===ih||i===sh||i===rh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$c)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===eh)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===th)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nh)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ih)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sh)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rh)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ah||i===oh||i===lh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ah)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ch||i===hh||i===uh||i===fh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ch)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ya?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var TS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ES=`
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

}`,Gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new Ro(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new on({vertexShader:TS,fragmentShader:ES,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ot(new En(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wf=class extends Yi{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,p=null,x=typeof XRWebGLBinding<"u",g=new Gf,m={},v=n.getContextAttributes(),y=null,_=null,S=[],E=[],A=new Ze,I=null,T=new tn;T.viewport=new Ht;let M=new tn;M.viewport=new Ht;let R=[T,M],b=new Mc,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=S[Y];return Q===void 0&&(Q=new pa,S[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=S[Y];return Q===void 0&&(Q=new pa,S[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=S[Y];return Q===void 0&&(Q=new pa,S[Y]=Q),Q.getHandSpace()};function F(Y){let Q=E.indexOf(Y.inputSource);if(Q===-1)return;let fe=S[Q];fe!==void 0&&(fe.update(Y.inputSource,Y.frame,c||a),fe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",B);for(let Y=0;Y<S.length;Y++){let Q=E[Y];Q!==null&&(E[Y]=null,S[Y].disconnect(Q))}U=null,k=null,g.reset();for(let Y in m)delete m[Y];e.setRenderTarget(y),h=null,f=null,d=null,s=null,_=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await n.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Ce=null,Se=null;v.depth&&(Se=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,fe=v.stencil?_a:ha,Ce=v.stencil?ya:ks);let nt={colorFormat:n.RGBA8,depthFormat:Se,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(nt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Jn(f.textureWidth,f.textureHeight,{format:Kn,type:Ei,depthTexture:new Co(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,n,fe),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new Jn(h.framebufferWidth,h.framebufferHeight,{format:Kn,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),we.setContext(s),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(Y){for(let Q=0;Q<Y.removed.length;Q++){let fe=Y.removed[Q],Ce=E.indexOf(fe);Ce>=0&&(E[Ce]=null,S[Ce].disconnect(fe))}for(let Q=0;Q<Y.added.length;Q++){let fe=Y.added[Q],Ce=E.indexOf(fe);if(Ce===-1){for(let nt=0;nt<S.length;nt++)if(nt>=E.length){E.push(fe),Ce=nt;break}else if(E[nt]===null){E[nt]=fe,Ce=nt;break}if(Ce===-1)break}let Se=S[Ce];Se&&Se.connect(fe)}}let W=new V,q=new V;function K(Y,Q,fe){W.setFromMatrixPosition(Q.matrixWorld),q.setFromMatrixPosition(fe.matrixWorld);let Ce=W.distanceTo(q),Se=Q.projectionMatrix.elements,nt=fe.projectionMatrix.elements,Ye=Se[14]/(Se[10]-1),P=Se[14]/(Se[10]+1),je=(Se[9]+1)/Se[5],He=(Se[9]-1)/Se[5],ke=(Se[8]-1)/Se[0],Ae=(nt[8]+1)/nt[0],Ne=Ye*ke,ue=Ye*Ae,ze=Ce/(-ke+Ae),wt=ze*-ke;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(wt),Y.translateZ(ze),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Se[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Tt=Ye+ze,L=P+ze,w=Ne-wt,X=ue+(Ce-wt),j=je*P/L*Tt,re=He*P/L*Tt;Y.projectionMatrix.makePerspective(w,X,j,re,Tt,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ne(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Q=Y.near,fe=Y.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),b.near=M.near=T.near=Q,b.far=M.far=T.far=fe,(U!==b.near||k!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),U=b.near,k=b.far),b.layers.mask=Y.layers.mask|6,T.layers.mask=b.layers.mask&3,M.layers.mask=b.layers.mask&5;let Ce=Y.parent,Se=b.cameras;ne(b,Ce);for(let nt=0;nt<Se.length;nt++)ne(Se[nt],Ce);Se.length===2?K(b,T,M):b.projectionMatrix.copy(T.projectionMatrix),me(Y,b,Ce)};function me(Y,Q,fe){fe===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(fe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ec*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)},this.getCameraTexture=function(Y){return m[Y]};let se=null;function Ee(Y,Q){if(u=Q.getViewerPose(c||a),p=Q,u!==null){let fe=u.views;h!==null&&(e.setRenderTargetFramebuffer(_,h.framebuffer),e.setRenderTarget(_));let Ce=!1;fe.length!==b.cameras.length&&(b.cameras.length=0,Ce=!0);for(let P=0;P<fe.length;P++){let je=fe[P],He=null;if(h!==null)He=h.getViewport(je);else{let Ae=d.getViewSubImage(f,je);He=Ae.viewport,P===0&&(e.setRenderTargetTextures(_,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(_))}let ke=R[P];ke===void 0&&(ke=new tn,ke.layers.enable(P),ke.viewport=new Ht,R[P]=ke),ke.matrix.fromArray(je.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(je.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(He.x,He.y,He.width,He.height),P===0&&(b.matrix.copy(ke.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Ce===!0&&b.cameras.push(ke)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let P=d.getDepthInformation(fe[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(Se&&Se.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let P=0;P<fe.length;P++){let je=fe[P].camera;if(je){let He=m[je];He||(He=new Ro,m[je]=He);let ke=d.getCameraImage(je);He.sourceTexture=ke}}}}for(let fe=0;fe<S.length;fe++){let Ce=E[fe],Se=S[fe];Ce!==null&&Se!==void 0&&Se.update(Ce,Q,c||a)}se&&se(Y,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),p=null}let we=new r0;we.setAnimationLoop(Ee),this.setAnimationLoop=function(Y){se=Y},this.dispose=function(){}}},mr=new wi,AS=new vt;function bS(t,e){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Af(t)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&h(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,mr.copy(_),mr.x*=-1,mr.y*=-1,mr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),g.envMapRotation.value.setFromMatrix4(AS.makeRotationFromEuler(mr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function CS(t,e,n,i){let s={},r={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;i.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(p(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",g));let S=y.program;i.updateUBOMapping(v,S);let E=e.render.frame;r[v.id]!==E&&(f(v),r[v.id]=E)}function u(v){let y=d();v.__bindingPointIndex=y;let _=t.createBuffer(),S=v.__size,E=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,S,E),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,y,_),_}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,S=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let E=0,A=_.length;E<A;E++){let I=Array.isArray(_[E])?_[E]:[_[E]];for(let T=0,M=I.length;T<M;T++){let R=I[T];if(h(R,E,T,S)===!0){let b=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],k=0;for(let F=0;F<U.length;F++){let O=U[F],B=x(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,t.bufferSubData(t.UNIFORM_BUFFER,b+k,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,k),k+=B.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,b,R.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(v,y,_,S){let E=v.value,A=y+"_"+_;if(S[A]===void 0)return typeof E=="number"||typeof E=="boolean"?S[A]=E:S[A]=E.clone(),!0;{let I=S[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return S[A]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function p(v){let y=v.uniforms,_=0,S=16;for(let A=0,I=y.length;A<I;A++){let T=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,R=T.length;M<R;M++){let b=T[M],U=Array.isArray(b.value)?b.value:[b.value];for(let k=0,F=U.length;k<F;k++){let O=U[k],B=x(O),W=_%S,q=W%B.boundary,K=W+q;_+=q,K!==0&&S-K<B.storage&&(_+=S-K),b.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=_,_+=B.storage}}}let E=_%S;return E>0&&(_+=S-E),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),t.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let v in s)t.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var vh=class{constructor(e={}){let{canvas:n=Im(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=en;let E=0,A=0,I=null,T=-1,M=null,R=new Ht,b=new Ht,U=null,k=new $e(0),F=0,O=n.width,B=n.height,W=1,q=null,K=null,ne=new Ht(0,0,O,B),me=new Ht(0,0,O,B),se=!1,Ee=new bo,we=!1,Y=!1,Q=new vt,fe=new V,Ce=new Ht,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function Ye(){return I===null?W:1}let P=i;function je(C,H){return n.getContext(C,H)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",de,!1),n.addEventListener("webglcontextrestored",be,!1),n.addEventListener("webglcontextcreationerror",oe,!1),P===null){let H="webgl2";if(P=je(H,C),P===null)throw je(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let He,ke,Ae,Ne,ue,ze,wt,Tt,L,w,X,j,re,J,De,ae,Re,Le,ce,ye,We,Ue,xe,tt;function N(){He=new q1(P),He.init(),Ue=new wS(P,He),ke=new O1(P,He,e,Ue),Ae=new MS(P,He),ke.reversedDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),Ne=new $1(P),ue=new lS,ze=new SS(P,He,Ae,ue,ke,Ue,Ne),wt=new V1(_),Tt=new X1(_),L=new ty(P),xe=new F1(P,L),w=new Y1(P,L,Ne,xe),X=new K1(P,w,L,Ne),ce=new J1(P,ke,ze),ae=new B1(ue),j=new oS(_,wt,Tt,He,ke,xe,ae),re=new bS(_,ue),J=new hS,De=new gS(He),Le=new z1(_,wt,Tt,Ae,X,h,l),Re=new yS(_,X,ke),tt=new CS(P,Ne,ke,Ae),ye=new k1(P,He,Ne),We=new Z1(P,He,Ne),Ne.programs=j.programs,_.capabilities=ke,_.extensions=He,_.properties=ue,_.renderLists=J,_.shadowMap=Re,_.state=Ae,_.info=Ne}N();let he=new Wf(_,P);this.xr=he,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=He.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=He.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(O,B,!1))},this.getSize=function(C){return C.set(O,B)},this.setSize=function(C,H,Z=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,B=H,n.width=Math.floor(C*W),n.height=Math.floor(H*W),Z===!0&&(n.style.width=C+"px",n.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(O*W,B*W).floor()},this.setDrawingBufferSize=function(C,H,Z){O=C,B=H,W=Z,n.width=Math.floor(C*Z),n.height=Math.floor(H*Z),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(ne)},this.setViewport=function(C,H,Z,$){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,H,Z,$),Ae.viewport(R.copy(ne).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(me)},this.setScissor=function(C,H,Z,$){C.isVector4?me.set(C.x,C.y,C.z,C.w):me.set(C,H,Z,$),Ae.scissor(b.copy(me).multiplyScalar(W).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(C){Ae.setScissorTest(se=C)},this.setOpaqueSort=function(C){q=C},this.setTransparentSort=function(C){K=C},this.getClearColor=function(C){return C.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,Z=!0){let $=0;if(C){let G=!1;if(I!==null){let le=I.texture.format;G=le===kc||le===Fc||le===zc}if(G){let le=I.texture.type,ve=le===Ei||le===ks||le===xa||le===ya||le===Dc||le===Uc,Ie=Le.getClearColor(),Te=Le.getClearAlpha(),Ge=Ie.r,qe=Ie.g,Oe=Ie.b;ve?(p[0]=Ge,p[1]=qe,p[2]=Oe,p[3]=Te,P.clearBufferuiv(P.COLOR,0,p)):(x[0]=Ge,x[1]=qe,x[2]=Oe,x[3]=Te,P.clearBufferiv(P.COLOR,0,x))}else $|=P.COLOR_BUFFER_BIT}H&&($|=P.DEPTH_BUFFER_BIT),Z&&($|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",de,!1),n.removeEventListener("webglcontextrestored",be,!1),n.removeEventListener("webglcontextcreationerror",oe,!1),Le.dispose(),J.dispose(),De.dispose(),ue.dispose(),wt.dispose(),Tt.dispose(),X.dispose(),xe.dispose(),tt.dispose(),j.dispose(),he.dispose(),he.removeEventListener("sessionstart",vi),he.removeEventListener("sessionend",pp),Qs.stop()};function de(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let C=Ne.autoReset,H=Re.enabled,Z=Re.autoUpdate,$=Re.needsUpdate,G=Re.type;N(),Ne.autoReset=C,Re.enabled=H,Re.autoUpdate=Z,Re.needsUpdate=$,Re.type=G}function oe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ie(C){let H=C.target;H.removeEventListener("dispose",ie),Pe(H)}function Pe(C){Ke(C),ue.remove(C)}function Ke(C){let H=ue.get(C).programs;H!==void 0&&(H.forEach(function(Z){j.releaseProgram(Z)}),C.isShaderMaterial&&j.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,Z,$,G,le){H===null&&(H=Se);let ve=G.isMesh&&G.matrixWorld.determinant()<0,Ie=dv(C,H,Z,$,G);Ae.setMaterial($,ve);let Te=Z.index,Ge=1;if($.wireframe===!0){if(Te=w.getWireframeAttribute(Z),Te===void 0)return;Ge=2}let qe=Z.drawRange,Oe=Z.attributes.position,at=qe.start*Ge,gt=(qe.start+qe.count)*Ge;le!==null&&(at=Math.max(at,le.start*Ge),gt=Math.min(gt,(le.start+le.count)*Ge)),Te!==null?(at=Math.max(at,0),gt=Math.min(gt,Te.count)):Oe!=null&&(at=Math.max(at,0),gt=Math.min(gt,Oe.count));let Vt=gt-at;if(Vt<0||Vt===1/0)return;xe.setup(G,$,Ie,Z,Te);let Ct,St=ye;if(Te!==null&&(Ct=L.get(Te),St=We,St.setIndex(Ct)),G.isMesh)$.wireframe===!0?(Ae.setLineWidth($.wireframeLinewidth*Ye()),St.setMode(P.LINES)):St.setMode(P.TRIANGLES);else if(G.isLine){let Be=$.linewidth;Be===void 0&&(Be=1),Ae.setLineWidth(Be*Ye()),G.isLineSegments?St.setMode(P.LINES):G.isLineLoop?St.setMode(P.LINE_LOOP):St.setMode(P.LINE_STRIP)}else G.isPoints?St.setMode(P.POINTS):G.isSprite&&St.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ua("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))St.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Be=G._multiDrawStarts,zt=G._multiDrawCounts,ut=G._multiDrawCount,Fn=Te?L.get(Te).bytesPerElement:1,Xr=ue.get($).currentProgram.getUniforms();for(let kn=0;kn<ut;kn++)Xr.setValue(P,"_gl_DrawID",kn),St.render(Be[kn]/Fn,zt[kn])}else if(G.isInstancedMesh)St.renderInstances(at,Vt,G.count);else if(Z.isInstancedBufferGeometry){let Be=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,zt=Math.min(Z.instanceCount,Be);St.renderInstances(at,Vt,zt)}else St.render(at,Vt)};function Et(C,H,Z){C.transparent===!0&&C.side===Pt&&C.forceSinglePass===!1?(C.side=ln,C.needsUpdate=!0,wl(C,H,Z),C.side=li,C.needsUpdate=!0,wl(C,H,Z),C.side=Pt):wl(C,H,Z)}this.compile=function(C,H,Z=null){Z===null&&(Z=C),m=De.get(Z),m.init(H),y.push(m),Z.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),C!==Z&&C.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let $=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let le=G.material;if(le)if(Array.isArray(le))for(let ve=0;ve<le.length;ve++){let Ie=le[ve];Et(Ie,Z,G),$.add(Ie)}else Et(le,Z,G),$.add(le)}),m=y.pop(),$},this.compileAsync=function(C,H,Z=null){let $=this.compile(C,H,Z);return new Promise(G=>{function le(){if($.forEach(function(ve){ue.get(ve).currentProgram.isReady()&&$.delete(ve)}),$.size===0){G(C);return}setTimeout(le,10)}He.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let dt=null;function Oi(C){dt&&dt(C)}function vi(){Qs.stop()}function pp(){Qs.start()}let Qs=new r0;Qs.setAnimationLoop(Oi),typeof self<"u"&&Qs.setContext(self),this.setAnimationLoop=function(C){dt=C,he.setAnimationLoop(C),C===null?Qs.stop():Qs.start()},he.addEventListener("sessionstart",vi),he.addEventListener("sessionend",pp),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(H),H=he.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,H,I),m=De.get(C,y.length),m.init(H),y.push(m),Q.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Ee.setFromProjectionMatrix(Q,oi,H.reversedDepth),Y=this.localClippingEnabled,we=ae.init(this.clippingPlanes,Y),g=J.get(C,v.length),g.init(),v.push(g),he.enabled===!0&&he.isPresenting===!0){let le=_.xr.getDepthSensingMesh();le!==null&&Ru(le,H,-1/0,_.sortObjects)}Ru(C,H,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(q,K),nt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,nt&&Le.addToRenderList(g,C),this.info.render.frame++,we===!0&&ae.beginShadows();let Z=m.state.shadowsArray;Re.render(Z,C,H),we===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,G=g.transmissive;if(m.setupLights(),H.isArrayCamera){let le=H.cameras;if(G.length>0)for(let ve=0,Ie=le.length;ve<Ie;ve++){let Te=le[ve];gp($,G,C,Te)}nt&&Le.render(C);for(let ve=0,Ie=le.length;ve<Ie;ve++){let Te=le[ve];mp(g,C,Te,Te.viewport)}}else G.length>0&&gp($,G,C,H),nt&&Le.render(C),mp(g,C,H);I!==null&&A===0&&(ze.updateMultisampleRenderTarget(I),ze.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(_,C,H),xe.resetDefaultState(),T=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],we===!0&&ae.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Ru(C,H,Z,$){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Ee.intersectsSprite(C)){$&&Ce.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Q);let ve=X.update(C),Ie=C.material;Ie.visible&&g.push(C,ve,Ie,Z,Ce.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Ee.intersectsObject(C))){let ve=X.update(C),Ie=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ce.copy(C.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ce.copy(ve.boundingSphere.center)),Ce.applyMatrix4(C.matrixWorld).applyMatrix4(Q)),Array.isArray(Ie)){let Te=ve.groups;for(let Ge=0,qe=Te.length;Ge<qe;Ge++){let Oe=Te[Ge],at=Ie[Oe.materialIndex];at&&at.visible&&g.push(C,ve,at,Z,Ce.z,Oe)}}else Ie.visible&&g.push(C,ve,Ie,Z,Ce.z,null)}}let le=C.children;for(let ve=0,Ie=le.length;ve<Ie;ve++)Ru(le[ve],H,Z,$)}function mp(C,H,Z,$){let G=C.opaque,le=C.transmissive,ve=C.transparent;m.setupLightsView(Z),we===!0&&ae.setGlobalState(_.clippingPlanes,Z),$&&Ae.viewport(R.copy($)),G.length>0&&Sl(G,H,Z),le.length>0&&Sl(le,H,Z),ve.length>0&&Sl(ve,H,Z),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function gp(C,H,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new Jn(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?va:Ei,minFilter:Fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let le=m.state.transmissionRenderTarget[$.id],ve=$.viewport||R;le.setSize(ve.z*_.transmissionResolutionScale,ve.w*_.transmissionResolutionScale);let Ie=_.getRenderTarget(),Te=_.getActiveCubeFace(),Ge=_.getActiveMipmapLevel();_.setRenderTarget(le),_.getClearColor(k),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),nt&&Le.render(Z);let qe=_.toneMapping;_.toneMapping=Qi;let Oe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),we===!0&&ae.setGlobalState(_.clippingPlanes,$),Sl(C,Z,$),ze.updateMultisampleRenderTarget(le),ze.updateRenderTargetMipmap(le),He.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let gt=0,Vt=H.length;gt<Vt;gt++){let Ct=H[gt],St=Ct.object,Be=Ct.geometry,zt=Ct.material,ut=Ct.group;if(zt.side===Pt&&St.layers.test($.layers)){let Fn=zt.side;zt.side=ln,zt.needsUpdate=!0,xp(St,Z,$,Be,zt,ut),zt.side=Fn,zt.needsUpdate=!0,at=!0}}at===!0&&(ze.updateMultisampleRenderTarget(le),ze.updateRenderTargetMipmap(le))}_.setRenderTarget(Ie,Te,Ge),_.setClearColor(k,F),Oe!==void 0&&($.viewport=Oe),_.toneMapping=qe}function Sl(C,H,Z){let $=H.isScene===!0?H.overrideMaterial:null;for(let G=0,le=C.length;G<le;G++){let ve=C[G],Ie=ve.object,Te=ve.geometry,Ge=ve.group,qe=ve.material;qe.allowOverride===!0&&$!==null&&(qe=$),Ie.layers.test(Z.layers)&&xp(Ie,H,Z,Te,qe,Ge)}}function xp(C,H,Z,$,G,le){C.onBeforeRender(_,H,Z,$,G,le),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(_,H,Z,$,C,le),G.transparent===!0&&G.side===Pt&&G.forceSinglePass===!1?(G.side=ln,G.needsUpdate=!0,_.renderBufferDirect(Z,H,$,G,C,le),G.side=li,G.needsUpdate=!0,_.renderBufferDirect(Z,H,$,G,C,le),G.side=Pt):_.renderBufferDirect(Z,H,$,G,C,le),C.onAfterRender(_,H,Z,$,G,le)}function wl(C,H,Z){H.isScene!==!0&&(H=Se);let $=ue.get(C),G=m.state.lights,le=m.state.shadowsArray,ve=G.state.version,Ie=j.getParameters(C,G.state,le,H,Z),Te=j.getProgramCacheKey(Ie),Ge=$.programs;$.environment=C.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(C.isMeshStandardMaterial?Tt:wt).get(C.envMap||$.environment),$.envMapRotation=$.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Ge===void 0&&(C.addEventListener("dispose",ie),Ge=new Map,$.programs=Ge);let qe=Ge.get(Te);if(qe!==void 0){if($.currentProgram===qe&&$.lightsStateVersion===ve)return yp(C,Ie),qe}else Ie.uniforms=j.getUniforms(C),C.onBeforeCompile(Ie,_),qe=j.acquireProgram(Ie,Te),Ge.set(Te,qe),$.uniforms=Ie.uniforms;let Oe=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Oe.clippingPlanes=ae.uniform),yp(C,Ie),$.needsLights=mv(C),$.lightsStateVersion=ve,$.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.lightProbe.value=G.state.probe,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.directionalShadowMap.value=G.state.directionalShadowMap,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotShadowMap.value=G.state.spotShadowMap,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMap.value=G.state.pointShadowMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=qe,$.uniformsList=null,qe}function vp(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=wa.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function yp(C,H){let Z=ue.get(C);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function dv(C,H,Z,$,G){H.isScene!==!0&&(H=Se),ze.resetTextureUnits();let le=H.fog,ve=$.isMeshStandardMaterial?H.environment:null,Ie=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:or,Te=($.isMeshStandardMaterial?Tt:wt).get($.envMap||ve),Ge=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,qe=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Oe=!!Z.morphAttributes.position,at=!!Z.morphAttributes.normal,gt=!!Z.morphAttributes.color,Vt=Qi;$.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Vt=_.toneMapping);let Ct=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,St=Ct!==void 0?Ct.length:0,Be=ue.get($),zt=m.state.lights;if(we===!0&&(Y===!0||C!==M)){let Mn=C===M&&$.id===T;ae.setState($,C,Mn)}let ut=!1;$.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==zt.state.version||Be.outputColorSpace!==Ie||G.isBatchedMesh&&Be.batching===!1||!G.isBatchedMesh&&Be.batching===!0||G.isBatchedMesh&&Be.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Be.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Be.instancing===!1||!G.isInstancedMesh&&Be.instancing===!0||G.isSkinnedMesh&&Be.skinning===!1||!G.isSkinnedMesh&&Be.skinning===!0||G.isInstancedMesh&&Be.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Be.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Be.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Be.instancingMorph===!1&&G.morphTexture!==null||Be.envMap!==Te||$.fog===!0&&Be.fog!==le||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ae.numPlanes||Be.numIntersection!==ae.numIntersection)||Be.vertexAlphas!==Ge||Be.vertexTangents!==qe||Be.morphTargets!==Oe||Be.morphNormals!==at||Be.morphColors!==gt||Be.toneMapping!==Vt||Be.morphTargetsCount!==St)&&(ut=!0):(ut=!0,Be.__version=$.version);let Fn=Be.currentProgram;ut===!0&&(Fn=wl($,H,G));let Xr=!1,kn=!1,io=!1,Ft=Fn.getUniforms(),qn=Be.uniforms;if(Ae.useProgram(Fn.program)&&(Xr=!0,kn=!0,io=!0),$.id!==T&&(T=$.id,kn=!0),Xr||M!==C){Ae.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ft.setValue(P,"projectionMatrix",C.projectionMatrix),Ft.setValue(P,"viewMatrix",C.matrixWorldInverse);let bn=Ft.map.cameraPosition;bn!==void 0&&bn.setValue(P,fe.setFromMatrixPosition(C.matrixWorld)),ke.logarithmicDepthBuffer&&Ft.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ft.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,kn=!0,io=!0)}if(G.isSkinnedMesh){Ft.setOptional(P,G,"bindMatrix"),Ft.setOptional(P,G,"bindMatrixInverse");let Mn=G.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ft.setValue(P,"boneTexture",Mn.boneTexture,ze))}G.isBatchedMesh&&(Ft.setOptional(P,G,"batchingTexture"),Ft.setValue(P,"batchingTexture",G._matricesTexture,ze),Ft.setOptional(P,G,"batchingIdTexture"),Ft.setValue(P,"batchingIdTexture",G._indirectTexture,ze),Ft.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&Ft.setValue(P,"batchingColorTexture",G._colorsTexture,ze));let Yn=Z.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&ce.update(G,Z,Fn),(kn||Be.receiveShadow!==G.receiveShadow)&&(Be.receiveShadow=G.receiveShadow,Ft.setValue(P,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(qn.envMap.value=Te,qn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(qn.envMapIntensity.value=H.environmentIntensity),kn&&(Ft.setValue(P,"toneMappingExposure",_.toneMappingExposure),Be.needsLights&&pv(qn,io),le&&$.fog===!0&&re.refreshFogUniforms(qn,le),re.refreshMaterialUniforms(qn,$,W,B,m.state.transmissionRenderTarget[C.id]),wa.upload(P,vp(Be),qn,ze)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(wa.upload(P,vp(Be),qn,ze),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ft.setValue(P,"center",G.center),Ft.setValue(P,"modelViewMatrix",G.modelViewMatrix),Ft.setValue(P,"normalMatrix",G.normalMatrix),Ft.setValue(P,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Mn=$.uniformsGroups;for(let bn=0,Iu=Mn.length;bn<Iu;bn++){let er=Mn[bn];tt.update(er,Fn),tt.bind(er,Fn)}}return Fn}function pv(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function mv(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,H,Z){let $=ue.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ue.get(C.texture).__webglTexture=H,ue.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let Z=ue.get(C);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0};let gv=P.createFramebuffer();this.setRenderTarget=function(C,H=0,Z=0){I=C,E=H,A=Z;let $=!0,G=null,le=!1,ve=!1;if(C){let Te=ue.get(C);if(Te.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(P.FRAMEBUFFER,null),$=!1;else if(Te.__webglFramebuffer===void 0)ze.setupRenderTarget(C);else if(Te.__hasExternalTextures)ze.rebindTextures(C,ue.get(C.texture).__webglTexture,ue.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Oe=C.depthTexture;if(Te.__boundDepthTexture!==Oe){if(Oe!==null&&ue.has(Oe)&&(C.width!==Oe.image.width||C.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(C)}}let Ge=C.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(ve=!0);let qe=ue.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qe[H])?G=qe[H][Z]:G=qe[H],le=!0):C.samples>0&&ze.useMultisampledRTT(C)===!1?G=ue.get(C).__webglMultisampledFramebuffer:Array.isArray(qe)?G=qe[Z]:G=qe,R.copy(C.viewport),b.copy(C.scissor),U=C.scissorTest}else R.copy(ne).multiplyScalar(W).floor(),b.copy(me).multiplyScalar(W).floor(),U=se;if(Z!==0&&(G=gv),Ae.bindFramebuffer(P.FRAMEBUFFER,G)&&$&&Ae.drawBuffers(C,G),Ae.viewport(R),Ae.scissor(b),Ae.setScissorTest(U),le){let Te=ue.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+H,Te.__webglTexture,Z)}else if(ve){let Te=H;for(let Ge=0;Ge<C.textures.length;Ge++){let qe=ue.get(C.textures[Ge]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ge,qe.__webglTexture,Z,Te)}}else if(C!==null&&Z!==0){let Te=ue.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Te.__webglTexture,Z)}T=-1},this.readRenderTargetPixels=function(C,H,Z,$,G,le,ve,Ie=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te){Ae.bindFramebuffer(P.FRAMEBUFFER,Te);try{let Ge=C.textures[Ie],qe=Ge.format,Oe=Ge.type;if(!ke.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-$&&Z>=0&&Z<=C.height-G&&(C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ie),P.readPixels(H,Z,$,G,Ue.convert(qe),Ue.convert(Oe),le))}finally{let Ge=I!==null?ue.get(I).__webglFramebuffer:null;Ae.bindFramebuffer(P.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(C,H,Z,$,G,le,ve,Ie=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve]),Te)if(H>=0&&H<=C.width-$&&Z>=0&&Z<=C.height-G){Ae.bindFramebuffer(P.FRAMEBUFFER,Te);let Ge=C.textures[Ie],qe=Ge.format,Oe=Ge.type;if(!ke.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,at),P.bufferData(P.PIXEL_PACK_BUFFER,le.byteLength,P.STREAM_READ),C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ie),P.readPixels(H,Z,$,G,Ue.convert(qe),Ue.convert(Oe),0);let gt=I!==null?ue.get(I).__webglFramebuffer:null;Ae.bindFramebuffer(P.FRAMEBUFFER,gt);let Vt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Pm(P,Vt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,at),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,le),P.deleteBuffer(at),P.deleteSync(Vt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,Z=0){let $=Math.pow(2,-Z),G=Math.floor(C.image.width*$),le=Math.floor(C.image.height*$),ve=H!==null?H.x:0,Ie=H!==null?H.y:0;ze.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,Z,0,0,ve,Ie,G,le),Ae.unbindTexture()};let xv=P.createFramebuffer(),vv=P.createFramebuffer();this.copyTextureToTexture=function(C,H,Z=null,$=null,G=0,le=null){le===null&&(G!==0?(ua("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=G,G=0):le=0);let ve,Ie,Te,Ge,qe,Oe,at,gt,Vt,Ct=C.isCompressedTexture?C.mipmaps[le]:C.image;if(Z!==null)ve=Z.max.x-Z.min.x,Ie=Z.max.y-Z.min.y,Te=Z.isBox3?Z.max.z-Z.min.z:1,Ge=Z.min.x,qe=Z.min.y,Oe=Z.isBox3?Z.min.z:0;else{let Yn=Math.pow(2,-G);ve=Math.floor(Ct.width*Yn),Ie=Math.floor(Ct.height*Yn),C.isDataArrayTexture?Te=Ct.depth:C.isData3DTexture?Te=Math.floor(Ct.depth*Yn):Te=1,Ge=0,qe=0,Oe=0}$!==null?(at=$.x,gt=$.y,Vt=$.z):(at=0,gt=0,Vt=0);let St=Ue.convert(H.format),Be=Ue.convert(H.type),zt;H.isData3DTexture?(ze.setTexture3D(H,0),zt=P.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ze.setTexture2DArray(H,0),zt=P.TEXTURE_2D_ARRAY):(ze.setTexture2D(H,0),zt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,H.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,H.unpackAlignment);let ut=P.getParameter(P.UNPACK_ROW_LENGTH),Fn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Xr=P.getParameter(P.UNPACK_SKIP_PIXELS),kn=P.getParameter(P.UNPACK_SKIP_ROWS),io=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ct.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ct.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ge),P.pixelStorei(P.UNPACK_SKIP_ROWS,qe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Oe);let Ft=C.isDataArrayTexture||C.isData3DTexture,qn=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let Yn=ue.get(C),Mn=ue.get(H),bn=ue.get(Yn.__renderTarget),Iu=ue.get(Mn.__renderTarget);Ae.bindFramebuffer(P.READ_FRAMEBUFFER,bn.__webglFramebuffer),Ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,Iu.__webglFramebuffer);for(let er=0;er<Te;er++)Ft&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ue.get(C).__webglTexture,G,Oe+er),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ue.get(H).__webglTexture,le,Vt+er)),P.blitFramebuffer(Ge,qe,ve,Ie,at,gt,ve,Ie,P.DEPTH_BUFFER_BIT,P.NEAREST);Ae.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(G!==0||C.isRenderTargetTexture||ue.has(C)){let Yn=ue.get(C),Mn=ue.get(H);Ae.bindFramebuffer(P.READ_FRAMEBUFFER,xv),Ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,vv);for(let bn=0;bn<Te;bn++)Ft?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Yn.__webglTexture,G,Oe+bn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Yn.__webglTexture,G),qn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mn.__webglTexture,le,Vt+bn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Mn.__webglTexture,le),G!==0?P.blitFramebuffer(Ge,qe,ve,Ie,at,gt,ve,Ie,P.COLOR_BUFFER_BIT,P.NEAREST):qn?P.copyTexSubImage3D(zt,le,at,gt,Vt+bn,Ge,qe,ve,Ie):P.copyTexSubImage2D(zt,le,at,gt,Ge,qe,ve,Ie);Ae.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else qn?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(zt,le,at,gt,Vt,ve,Ie,Te,St,Be,Ct.data):H.isCompressedArrayTexture?P.compressedTexSubImage3D(zt,le,at,gt,Vt,ve,Ie,Te,St,Ct.data):P.texSubImage3D(zt,le,at,gt,Vt,ve,Ie,Te,St,Be,Ct):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,le,at,gt,ve,Ie,St,Be,Ct.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,le,at,gt,Ct.width,Ct.height,St,Ct.data):P.texSubImage2D(P.TEXTURE_2D,le,at,gt,ve,Ie,St,Be,Ct);P.pixelStorei(P.UNPACK_ROW_LENGTH,ut),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Fn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Xr),P.pixelStorei(P.UNPACK_SKIP_ROWS,kn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,io),le===0&&H.generateMipmaps&&P.generateMipmap(zt),Ae.unbindTexture()},this.initRenderTarget=function(C){ue.get(C).__webglFramebuffer===void 0&&ze.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ze.setTextureCube(C,0):C.isData3DTexture?ze.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ze.setTexture2DArray(C,0):ze.setTexture2D(C,0),Ae.unbindTexture()},this.resetState=function(){E=0,A=0,I=null,Ae.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),n.unpackColorSpace=ct._getUnpackColorSpace()}};var ee=V,te=(t,e,n)=>Math.max(e,Math.min(t,n)),Ea=(t,e)=>(t%e+e)%e,ts=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),jn=Math.PI*2,Gt=480,_h=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i);var At=140,ht=Gt-At,yt=8,Mh=20,Aa=Math.PI*At/2,vn=2*ht+Aa,Qn=4*vn,vr=Math.PI*yt/2;function bt(t,e){let n=Math.abs(t)-ht,i=Math.abs(e)-ht;return At-(n<=0||i<=0?Math.max(n,i):Math.sqrt(n*n+i*i))}function Os(t,e){if(Math.abs(t)>ht&&Math.abs(e)>ht){let n=Math.atan2(t-Math.sign(t)*ht,Math.sign(e)*ht-e),i=n<0?n+Math.PI*2:n,s=Math.floor(i*2/Math.PI)%4;return s*vn+2*ht+(i-s*Math.PI/2)*At}return Math.abs(t)>Math.abs(e)?t>0?vn+ht+e:3*vn+ht-e:e>0?2*vn+ht-t:ht+t}function qt(t){let e=Ea(t,Qn),n=Math.floor(e/vn),i=e-n*vn,s=i>=2*ht,r=Math.PI/2*n,a=Math.sin(r),o=Math.cos(r),l=r+(s?(i-2*ht)/At:0),c=-Math.sin(l),u=Math.cos(l),d=s?ht:i-ht;return{x:d*o+ht*a-c*At,z:d*a-ht*o-u*At,dx:c,dz:u,bend:s,q:n}}function qf(t){let e=te(t/yt,0,Math.PI/2),n=Math.sin(e),i=Math.cos(e);return{inset:yt*(1-n),y:yt*(1-i)+Math.max(t-vr,0),s:n,c:i}}function h0(t,e,n=0){let i=qt(t),s=qf(e);return new ee(i.x+(s.inset+n*s.s)*i.dx,s.y+n*s.c,i.z+(s.inset+n*s.s)*i.dz)}function Sh(t){let e=te(yt-t,0,yt);return yt-Math.sqrt(Math.max(0,yt*yt-e*e))}function u0(t,e){let n=bt(t.x,t.z);if(n>=e)return;let i=qt(Os(t.x,t.z));t.x+=i.dx*(e-n),t.z+=i.dz*(e-n)}var Cb=[Gt-yt-15,70-ht,.34];var Rn=17,fi=16,Yf=74,Pb=[0,fi,2*fi],bi={inner:186,outer:300},is=bi.inner-Yf,Kt={x0:-84,x1:-30,near:212,far:274},yr=24,f0=[],_r=0,d0=0;var Mr=[],Zf=[],ns=(t,e,n)=>{for(let i=0;i<t;i++)[e,n]=[-n,e];return[e,n]};function RS(t,e,n,i,s,r,a,o){let l=-s,c=i,u=Yf,d={id:t,dx:i,dz:s,nx:l,nz:c,span:u,low:Math.min(r,a),high:Math.max(r,a),...o,s:(m,v)=>(m-e)*i+(v-n)*s,w:(m,v)=>(m-e)*l+(v-n)*c,point:(m,v=0,y=0)=>new ee(e+i*m+l*v,y,n+s*m+c*v),heightAt:m=>{let v=te(m/u,0,1);return r+(a-r)*v*v*(3-2*v)}},f=d.point(0),h=d.point(u),p=Math.abs(l)*Rn,x=Math.abs(c)*Rn,g={road:d,code:"RAMP",h:r,end:a,axis:"d",a:0,b:u,solid:!0,x0:Math.min(f.x,h.x)-p,x1:Math.max(f.x,h.x)+p,z0:Math.min(f.z,h.z)-x,z1:Math.max(f.z,h.z)+x,contains(m,v){if(m<this.x0-1e-4||m>this.x1+1e-4||v<this.z0-1e-4||v>this.z1+1e-4)return!1;let y=d.s(m,v);return y>=-1e-5&&y<=u+1e-5&&Math.abs(d.w(m,v))<=Rn+1e-5},height:(m,v)=>d.heightAt(d.s(m,v)),up(m,v){let y=te(d.s(m,v)/u,0,1),_=(r-a)*6*y*(1-y)/u;return new ee(i*_,1,s*_).normalize()},separation(m,v,y){let _=d.w(m,v),S=Math.sign(_);return Math.abs(_)>Rn?[l*S,c*S,Rn-S*d.w(y.x,y.z)]:[0,0,0]},point(m,v,y=0){let _=d.point(v,m);return _.y=d.heightAt(v)+y,_}};return d.parts=[g],Zf.push(g),Mr.push(d),d}var ba=["N","E","S","W"];for(let t=0;t<4;t++){let e=(s,r,a,o,l)=>{let[c,u]=ns(t,s,r),[d,f]=ns(t,0,1);return RS(Mr.length+1,c,u,d,f,a,o,{side:t,...l})},{inner:n,outer:i}=bi;for(let s of[-110,110])e(s,-i-Yf,0,fi,{kind:"climb",label:"\u767B\u53F0\u5761 "+ba[t],sign:"LIFT   /   "+ba[t]+(s<0?"1":"2")});e(0,-n,fi,2*fi,{kind:"bridge",label:"\u738B\u5EA7\u5F15\u6865 "+ba[t],sign:"CROWN   /   "+ba[t]}),e(60,-n,fi,0,{kind:"drop",label:"\u5185\u5EAD\u5761 "+ba[t],sign:"COURT   /   "+ba[t]})}var Vo=Mr.flatMap(t=>[1,-1].map(e=>{let n=e===1?0:t.span,i=t.point(n),s=t.heightAt(n);return{road:t,dir:e,x:i.x,z:i.z,y:s,fx:e*t.dx,fz:e*t.dz,up:s===t.low}}));function Ho(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var ss=["\u8F66\u961F\u6218","\u5355\u8F66\u7A81\u56F4","\u81EA\u7531\u751F\u5B58"],p0=["#ff521e","#19eaff","#f141a9","#a77bff"],m0=["YOU","NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX","SOL","IVY","RUNE","ZEN"],rs=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df","#ffe07a","#7dffb0","#b88cff","#ff9b5c"];function g0(t,e){let n=Ho(e*43367+45);if(t===1){let i=n()<.5?1:-1,s=(n()<.5?1:-1)*(74+n()*36),r=[[-146*i,s,i*Math.PI/2]],a=[];for(let o of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(o)<20&&Math.abs(l)>122||Math.hypot(o+146*i,l-s)<57||a.push([o,l]);for(;r.length<5;){let o=Math.floor(n()*a.length),[l,c]=a.splice(o,1)[0],u=Math.atan2(-78*i-l,c-s);Math.abs(l)>136&&Math.abs(c)===43&&(u=-Math.sign(l)*Math.PI/2),r.push([l,c,u])}return r}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var x0=(t,e)=>t===1?+(e>0):t>=2?e:Math.floor(e/4);var In=[];function M0(t,e,n,i,s,r,a=!0){let o={code:t,x0:e,x1:n,z0:i,z1:s,h:r,end:r,axis:"",solid:a,contains(l,c){return l>=e-1e-5&&l<=n+1e-5&&c>=i-1e-5&&c<=s+1e-5},height:()=>r,up:()=>new ee(0,1,0)};return In.push(o),o}var IS=M0("BASE",-Gt,Gt,-Gt,Gt,0,!1);function wh(t,e,n,i,s,r,a){let o=ns(e,n,s),l=ns(e,i,r),c=M0(t,Math.min(o[0],l[0]),Math.max(o[0],l[0]),Math.min(o[1],l[1]),Math.max(o[1],l[1]),a);return c.side=e,c}function S0(t,e,[n,i,s,r],[a,o,l,c],u){return[wh(t,e,n,a,s,r,u),wh(t,e,o,i,s,r,u),wh(t,e,a,o,s,l,u),wh(t,e,a,o,c,r,u)]}var PS=[];for(let t=0;t<4;t++){let{inner:e,outer:n}=bi,i=t%2===0?n:e;PS.push(...S0("TERRACE",t,[-i,i,-n,-e],[Kt.x0,Kt.x1,-Kt.far,-Kt.near],fi))}var Fb=S0("CROWN",0,[-is,is,-is,is],[-yr,yr,-yr,yr],2*fi);In.push(...Zf);function Th(t,e,n){let i=null,s=-1/0;for(let r of In){if(t<r.x0-1e-4||t>r.x1+1e-4||e<r.z0-1e-4||e>r.z1+1e-4||!r.contains(t,e))continue;let a=r.height(t,e);a<=n+1e-5&&a>s&&(i=r,s=a)}return i||IS}var w0=Math.PI/2,$f=(t,e,n)=>{let[i,s]=ns(t,e,n);return[i,s,w0+t*Math.PI/2,0]},v0=[0,1,2,3].flatMap(t=>[$f(t,-220,-418),$f(t,170,-418),$f(t,-100,-60)]);function y0(t){return[0,1,2,3].map(e=>{let[n,i]=ns(t,-e*3,-418+(e-1.5)*12);return[n,i,w0+t*Math.PI/2,0]})}function _0(t,e){for(let n=t.length-1;n>0;n--){let i=Math.floor(e()*(n+1));[t[n],t[i]]=[t[i],t[n]]}return t}function T0(t,e){let n=Ho(e*43367+45),i=_0([0,1,2,3],n);if(t===0)return i.flatMap(y0);let s=_0(v0.map(r=>[...r]),n);if(t===1){let r=i[0],a=v0.filter((o,l)=>Math.floor(l/3)!==r);return[[...a[Math.floor(n()*a.length)]],...y0(r)]}return s}var{sign:LS,sin:Eh,cos:Ah,atan2:Jf,max:bh,sqrt:E0}=Math,Kf=40;function A0(t){let e=t.bank,n=qt(e.s),i=qf(e.l);e.dx=n.dx,e.dz=n.dz,e.tx=n.dz*e.dir,e.tz=-n.dx*e.dir,e.bend=n.bend,e.roll=i.s,e.up=i.c,e.inset=i.inset;let s=E0(bh(0,t.speed*t.speed-e.climb*e.climb));e.vx=s*e.tx-n.dx*i.c*e.climb,e.vz=s*e.tz-n.dz*i.c*e.climb,t.x=n.x+n.dx*i.inset,t.z=n.z+n.dz*i.inset,t.y=i.y,t.yaw=Jf(e.vx,-e.vz),t.vy=i.s*e.climb,t.vh=0,t.h=t.y,t.top=bh(t.top,t.y)}function b0(t,e){if(t.air||t.y>.5||t.y<-.01||t.bankLock>0||t.deck.axis||t.speed<Kf)return!1;let n=bt(t.x,t.z);if(n>yt||n<-.01)return!1;let i=Os(t.x,t.z),s=qt(i),r=Eh(t.yaw),a=-Ah(t.yaw),o=-(s.dx*r+s.dz*a);if(o<.012||o>.82)return!1;let l=LS(r*s.dz-a*s.dx)||1;return t.bank={s:i,l:yt*Math.asin(te((yt-n)/yt,0,1)),dir:l,age:0,climb:te(t.speed*o,5.5,26),travel:0},t.turn=0,t.lean*=.5,A0(t),t.i||e("\u8D34\u58C1\u75BE\u884C","pass"),!0}function C0(t){let e=t.bank;return new ee(e.dx*e.roll,e.up,e.dz*e.roll)}function jf(t,e,n){if(t.bank)return;let i=bt(t.x,t.z);if(i>yt)return;let s=Sh(t.y)+.24;if(i>s)return;let r=qt(Os(t.x,t.z)),a=Eh(t.yaw),o=-Ah(t.yaw),l=-(r.dx*a+r.dz*o);if(i<-.01||l>.82){n(t,null,"\u6B63\u649E\u5916\u5899");return}let c=s-i+.05;t.x+=r.dx*c,t.z+=r.dz*c,l>0&&(t.yaw=Jf(a+r.dx*(l+.17),-o-r.dz*(l+.17)),t.turn*=.16,t.cool<=0&&(t.impact=.22,t.cool=.2,t.spark=new ee(t.x,t.y+.24,t.z),t.impactDir=new ee(r.dx,0,r.dz),e(t.i?"":"\u6CBF\u5899\u6ED1\u5F00","graze",t)))}function R0(t,e,n,i){let s=t.bank,r=-(n.steer||0)*s.dir,a=n.jump&&t.energy>=.32&&t.jumpLock<=0,o=s.age>.19&&r<-.55;if(a||o||t.speed<34){a&&(t.energy-=.32,t.jumpLock=6,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:!0});let f=a?.7:o?.59:.41;return t.yaw=Jf(s.tx*Ah(f)+s.dx*Eh(f),-s.tz*Ah(f)-s.dz*Eh(f)),t.x+=s.dx*.34,t.z+=s.dz*.34,t.vy=a?10:te(t.vy,-7,4),t.releaseTilt=s.dir*Math.asin(s.roll),t.releaseTime=0,t.air=!0,t.bank=null,t.bankLock=.6,t.turn=0,t.i||i(a?"\u8E6C\u58C1\u8DC3\u51FA":"\u8131\u79BB\u5899\u9762",a?"pad":"land"),!1}s.age+=e;let l=te((t.speed-36)/9,0,1),c=vr+1.6+7.6*bh(0,r)+te((t.speed-45)*.13,0,1.55),u=te((c-s.l)*2.5,-11,15.3);s.climb=ts(s.climb,l*u-(1-l)*8,5,e),s.l=te(s.l+s.climb*e,0,vr+Mh-yt-2.3);let d=e*E0(bh(0,t.speed*t.speed-s.climb*s.climb));return s.s=Ea(s.s+d*s.dir*(s.bend?At/(At-s.inset):1),Qn),s.travel+=d,A0(t),s.l<=0&&s.climb<0&&(t.bank=null,t.bankLock=.36,t.turn=0,t.vy=0),!0}var{abs:Ca,min:D0,max:Ra,sin:I0,cos:P0,sqrt:Go}=Math,L0=[[1.24,.586,.56,.214,.58],[-1.22,.655,.635,.248,.647],[.89,1.08,.56,.391,.32],[-1.31,1.34,.57,.34,.19],[-.55,.76,.58,.5,.5],[.23,.86,.54,.52,.57],[-.36,1.44,.55,.36,.33],[.4,1.76,.36,.285,.299]];function Ia(t){let e=t.parts??(t.parts=L0.map(()=>({}))),n=te(t.vh*.016,-.19,.22),i=t.lean+(t.sway||0),s=P0(i),r=I0(i),a=P0(n),o=I0(n);for(let l=0;l<e.length;l++){let c=L0[l],u=e[l],d=c[1]*s,f=c[0]*a-d*o,h=a*d+c[0]*o+.095*(1-s)-(t.landing||0)*.05,p=c[1]*r;if(u.x=t.x+f*t.f.x+h*t.u.x+p*t.r.x,u.y=t.y+f*t.f.y+h*t.u.y+p*t.r.y,u.z=t.z+f*t.f.z+h*t.u.z+p*t.r.z,u.f=c[2],u.r=c[3],u.h=c[4],t.bank||t.air&&t.releaseTilt){let x=1-t.u.y**2;u.h=Go(c[4]**2*(1-x)+c[3]**2*x),u.r=Go(c[3]**2*(1-x)+c[4]**2*x)}}return e}function Wo(t,e,n,i,s,r){let a=Ra(s-t.y,t.y-r,0),o=e.air?.065:.012;if(a>=t.h-o)return 0;let l=Ca(e.f.x*n+e.f.z*i),c=Go(Ra(0,t.r*t.r+(t.f*t.f-t.r*t.r)*l*l));return Ra(0,(c+.03)*Go(1-(a/t.h)**2)-o)}function Qf(t,e,n){t.rollRate=te((t.rollRate||0)+e*n*10,-13,13),t.stress=te((t.stress||0)+n,0,1.5),t.impact=Ra(t.impact,D0(1,n*.94))}function U0(t,e){t.stress=Ra(0,(t.stress||0)-e*.63),t.sway=t.sway||0,t.rollRate=((t.rollRate||0)-e*t.sway*132)*Math.exp(-e*5.9),t.sway=te(t.sway+e*t.rollRate,-.85,.85)}function N0(t,e,n,i,s,r){if(Ca(t.y-e.y)>2.38||Ca(t.x-e.x)>4.4||Ca(t.z-e.z)>4.4)return;let a=Ia(t),o=Ia(e),l=0,c=0,u=0,d=0,f=0,h=0;for(let m of a)for(let v of o){let y=m.x-v.x,_=m.z-v.z,S=Ca(m.y-v.y),E=m.h+v.h-.06;if(S>=E||y*y+_*_>1.75)continue;let A=Math.hypot(y,_),I=A?y/A:1,T=A?_/A:0,M=(Wo(m,t,I,T,m.y,m.y)+Wo(v,e,I,T,v.y,v.y))*Go(1-(S/E)**2)-A;M>l&&(l=M,c=I,u=T,d=(m.x+v.x)*.5,f=(m.y+v.y)*.5,h=(m.z+v.z)*.5)}if(!l)return;let p=Ra(0,(e.f.x*e.speed-t.f.x*t.speed)*c+(e.f.z*e.speed-t.f.z*t.speed)*u),x=new ee(d,f,h),g=p*.58;for(let[m,v,y]of[[t,1,e],[e,-1,t]]){let _=c*m.r.x+u*m.r.z;m.bank||(m.x+=v*c*(l+.018)*.5,m.z+=v*u*(l+.018)*.5);let S=m.f.x*m.speed+c*v*g,E=m.f.z*m.speed+u*v*g,A=Math.atan2(S*m.r.x+E*m.r.z,S*m.f.x+E*m.f.z);if(m.bank||(m.yaw+=te(A,-.38,.38)),m.speed=te(Math.hypot(S,E),s,D0(r,m.speed+3)),p<2.5||m.bodyLock>0)continue;m.bodyLock=.2;let I=p*(.0125+.012*Ca(_))*(m.air?1.12:1);Qf(m,Math.sign(v*_)||v,I),m.spark=x.clone(),m.impactDir=new ee(c*v,0,u*v),m.stress>=1?(m.fall={side:Math.sign(_*v)||v,point:x.clone()},i(m,y,"\u8F66\u8EAB\u91CD\u649E \xB7 \u5931\u8861\u6454\u8F66")):n(m.i?"":I>.53?"\u5931\u8861\u3000\xB7\u3000\u7A33\u4F4F\u65B9\u5411":"\u8F66\u8EAB\u78B0\u649E","bump",m)}}function Sr(t){let e=Math.max(.14,.34-t.jumpLock*.088);return t.boost?t.energy>e:!(t.clock<t.boostAfter)&&t.energy>=e+.17}function wr(t,e,n,i,s){let r=e?25:n?57:i?45:36,a=e?11.5:n?4.7:i?3.2:2.4;return Math.max(25,r+(Math.max(25,t)-r)*Math.exp(-a*s))}function ei(t,e,n){if(e)return .69;let i=n>0?.43*Math.max(0,1-n/.32):0;return Math.max(1.72,2.42+(45-t)*.048)+i}var yn=[],cn=3.25,DS=6,ti=7;function di(t,e,n,i,s,r,a="",o=r){let l=n-e,c=s-i,u=(h,p)=>a==="x"?(h-e)/l:a==="z"?(p-i)/c:0;function d(h,p){let x=te(u(h,p),0,1);return r+(o-r)*x*x*(3-2*x)}let f={code:t,x0:e,x1:n,z0:i,z1:s,h:r,end:o,axis:a,height:d,sample:u,contains:(h,p)=>h>=e-1e-5&&h<=n+1e-5&&p>=i-1e-5&&p<=s+1e-5,up(h,p){let x=te(u(h,p),0,1),g=6*x*(1-x)*(r-o);return new ee(a==="x"?g/l:0,1,a==="z"?g/c:0).normalize()}};return yn.push(f),f}var qo=di("BASE",-156,156,-156,156,0);for(let t of[-43,43])di("LINK",-90,90,t-16,t+16,13),di("R1",-135,-90,t-16,t+16,0,"x",13),di("R1",90,135,t-16,t+16,13,"x",0);di("WEST",-90,-58,-27,27,13);di("EAST",58,90,-27,27,13);di("R2",-58,-20,-14,14,13,"x",26);di("R2",20,58,-14,14,26,"x",13);di("CROWN",-20,20,-76,76,26);di("R3",-20,20,76,138,26,"z",0);di("R3",-20,20,-138,-76,0,"z",26);function US(t,e,n){let i=qo,s=0;for(let r=1;r<yn.length;r++){let a=yn[r];if(!a.contains(t,e))continue;let o=a.height(t,e);o>s&&o<=n&&(i=a,s=o)}return i}var k0=t=>t<6.5?0:t<19.5?1:2;function ed(t,e,n){for(let i of yn){if(!i.axis||!i.contains(t,e))continue;let s=i.height(t,e)-n;if(s>.6&&s<3.36)return i}return null}function O0(t,e=[0,150,0,0]){let[n,i,s,r=0]=e;Object.assign(t,{x:n,z:i,yaw:s,y:r,deck:qo,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,brakeTime:0,stress:0,sway:0,rollRate:0,bank:null,bankLock:0,releaseTilt:0,releaseTime:0,bodyLock:0,decision:0,top:0,plan:null,climbs:0}),as(t)}function as(t){let e=t.bank?C0(t):t.air?new ee(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);if(t.bank?t.f.set(t.bank.vx,t.vy,t.bank.vz).normalize():t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.air&&t.releaseTilt){let s=te(t.releaseTime/.34,0,1);t.u.applyAxisAngle(t.f,t.releaseTilt*(1-s*s*(3-2*s)))}t.r.crossVectors(t.f,t.u).normalize()}function os(t,e,n,i){return t.district?Th(e,n,i):US(e,n,i)}function td(t){return t.district?In:yn}function nd(t,e,n,i){let s=1/0;for(let r of td(t)){if(r.solid===!1||r===qo||!r.contains(e,n))continue;let a=r.height(e,n);a>i+.57&&(s=Math.min(s,a-1.15))}return s}function NS(t,e,n,i){let s=t.deck,r=t.y,a=os(t,t.x,t.z,r+(t.air?.015:.56)),o=a.height(t.x,t.z);!t.air&&o<r-.58&&(t.air=!0,t.vy=te(t.vy,-7,8)),t.air&&(t.vy-=26*e,t.y+=t.vy*e);for(let l of td(t)){if(l===qo||!l.contains(t.x,t.z))continue;let c=l.height(t.x,t.z),u=l.contains(t.p.x,t.p.z),d=u?l.height(t.p.x,t.p.z):c;if((u&&r>=d-.005||!u&&t.vy<=0&&r>=c-.18)&&c>=t.y&&c>=o&&t.air&&(a=l,o=c,t.vy=Math.min(t.vy,0)),l.solid===!1||l===a&&!t.air)continue;let f=c-3.36;if(r<=d-3.36+.005&&t.y>f&&c>o+.57&&t.air)t.y=Math.max(o,f),t.vy=-Math.abs(t.vy)*.21,t.impact=.34,t.spark=new ee(t.x,c-1.15,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":"\u89E6\u78B0\u6865\u5E95","ceiling",t));else if(c>t.y+(t.air?.015:.56)&&t.y>f+.002&&c>o+.56){if(u&&t.air&&r>=d-.005)continue;if(t.air&&t.vy<=0&&!u){t.x=t.p.x,t.z=t.p.z,t.speed*=.97,t.impact=.34,t.spark=new ee(t.x,t.y,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":"\u64E6\u8FC7\u5E73\u53F0\u8FB9\u6CBF","ceiling",t));continue}if(i){i(t,null,"\u649E\u4E0A\u6865\u6881\u4FA7\u58C1");return}}}t.air&&t.y<=o+.001&&t.vy<=0&&(t.landing=te(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land")),t.air||(t.y=o,t.vy=(o-r)/e,t.deck=a,s!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.top,t.y),t.h=t.air?Math.max(0,t.y-o):0,t.vh=t.air?t.vy:0}var ls=(t,e)=>Math.floor(t/7)+256*Math.floor(e/7);function Ch(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>ti||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function zS(t,e,n){let i=t.trail,s=t.p.clone();s.addScaledVector(t.f,-1.62),s.cap=te(nd(t,s.x,s.z,s.y)-s.y-.04,0,cn),(t.bank||t.air&&t.releaseTilt)&&(s.normal=t.u.clone()),s.age=e,s.d=t.distance;let r=i.length<2||i[i.length-2].distanceToSquared(s)>1.21;if(r?i.push(s):i[i.length-1]=s,Ch(t,e),i.length<2||!n)return;let a=i[i.length-2];if(r){a.rider=t;let o=a.normal||s.normal?8:5.8;for(let l=Math.floor((a.x-o)/7);l<=Math.floor((a.x+o)/7);l++)for(let c=Math.floor((a.z-o)/7);c<=Math.floor((a.z+o)/7);c++){let u=l+256*c,d=n.get(u);d||(d=[],n.set(u,d)),d.push(a)}}a.to=s,a.dx=s.x-a.x,a.dz=s.z-a.z,a.inv=1/(a.dx*a.dx+a.dz*a.dz+1e-6)}var La=t=>te(.43+t*.16,.43,1);function B0(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}var z0=new ee(0,1,0),V0=new ee,id=new ee,sd=new ee,H0=new ee,Pa=new ee,Tr=new ee,FS=new $n(V0,sd,id),kS=new $n(id,sd,H0);function OS(t,e,n,i,s,r,a,o){if(Math.abs(t.y-n.y)>6)return null;let l=n.normal||z0,c=i.normal||z0;V0.copy(n).addScaledVector(l,.034),id.copy(i).addScaledVector(c,.034),sd.copy(n).addScaledVector(l,s),H0.copy(i).addScaledVector(c,r);let u=null;for(let d of a)for(let f of[FS,kS]){f.closestPointToPoint(d,Pa);let h=Tr.subVectors(d,Pa).length();if(h<3.1&&e!==t&&(t.near=!0),h<4.5&&(!t.shine||h<t.shine.d)&&(t.shine={d:h,owner:e,at:Pa.clone()}),h>.8)continue;h>1e-5?Tr.multiplyScalar(1/h):(f.getNormal(Tr),Tr.dot(t.f)>0&&Tr.negate());let{x:p,y:x,z:g}=Tr,m=Math.hypot(p,g),v=m>1e-5?Wo(d,t,p/m,g/m,d.y,d.y):0,y=Math.hypot(v*m,x*(d.h-(t.air?.065:.012)))-h;if(y<=o)continue;let _=-Tr.dot(t.f)-(t.air?x*t.vy/Math.max(1,t.speed):0);o=y,u={owner:e,y:n.y,impactY:Pa.y,age:n.age,nx:p,ny:x,nz:g,into:_,x:Pa.x,z:Pa.z,depth:o}}return u}function Yo(t,e,n,i,s,r){if(!t.alive)return;let a=Ia(t),o=Math.sin(t.yaw),l=-Math.cos(t.yaw),c=e?.trail,u=null,d=0;for(let _=r?r.length:c.length-1;_>0;_--){let S=r?r[_-1]:c[_-1],E=r?S.to:c[_];if(r&&(e=S.rider,c=e.trail,!c.length||S.age<c[0].age)||(e===t||e===t.simulation)&&t.distance-S.d<5.4||Math.abs(t.x-S.x)>(S.normal||E.normal?7.9:5.6)||Math.abs(t.z-S.z)>(S.normal||E.normal?7.9:5.6))continue;let A=E.x-S.x,I=E.z-S.z,T=A*A+I*I;if(T<1e-7)continue;let M=Math.sqrt(T),R=c[c.length-1].d,b=Math.min(S.cap??cn,cn*La(R-S.d)),U=Math.min(E.cap??cn,cn*La(R-E.d));if(S.normal||E.normal){let k=OS(t,e,S,E,b,U,a,d);k&&(d=k.depth,u=k);continue}for(let k of a){let F=k.x-S.x,O=k.z-S.z,B=te((F*A+O*I)/T,0,1),W=F-B*A,q=O-B*I,K=S.y+(E.y-S.y)*B+.034,ne=S.y+(E.y-S.y)*B+b+(U-b)*B;if(k.y-k.h>=ne||k.y+k.h<=K||ne<K+.04)continue;let me=Math.sqrt(W*W+q*q);if(me<3.1&&e!==t&&(t.near=!0),me<4.5&&(!t.shine||me<t.shine.d)&&(t.shine={d:me,owner:e,at:new ee(S.x+A*B,(ne+K)*.5,S.z+I*B)}),me>.8)continue;let se=-I/M,Ee=A/M;se*W+Ee*q<0&&(se=-se,Ee=-Ee),(B===0&&S===c[0]||B===1&&E===c[c.length-1])&&me>.001&&Math.abs(o*se+l*Ee)>.535&&(se=W/me,Ee=q/me);let Y=Wo(k,t,se,Ee,K,ne)-me;if(Y<=d)continue;let Q=-(o*se+l*Ee);d=Y,u={owner:e,y:K-.034,impactY:te(k.y,K,ne),age:S.age+(E.age-S.age)*B,nx:se,nz:Ee,into:Q,x:S.x+A*B,z:S.z+I*B}}}if(!u)return;e=u.owner;let{nx:f,nz:h,into:p,x,z:g,impactY:m}=u,v=p>.535&&p*t.speed>7.5;if(t.spark=new ee(x,m,g),t.impactDir=new ee(f,u.ny||0,h),t.simulation||(e.flare={at:t.spark.clone(),remaining:.44,power:v?2.45:.9}),v){t.strike={...u,owner:e.i},t.impact=1,s(t,e);return}let y=Math.max(0,p)*1.09;y>0&&(t.bank||(t.yaw=Math.atan2(o+f*y,-l-h*y)),t.turn*=.24,t.speed=Math.max(25,t.speed*Math.sqrt(Math.max(0,1-p*p))*.996)),t.bank||(t.x+=f*(d+.032),t.z+=h*(d+.032)),t.grind=.22,t.near=!0,t.cool<=0&&(t.cool=.093,p>.09&&Qf(t,Math.sign(f*t.r.x+h*t.r.z)||1,Math.min(.18,p*.36)),i(t.i?"":"\u4FA7\u64E6  \xB7  \u6ED1\u79BB","graze",t)),as(t)}function G0(t,e,n=0){if(t.bank)return;let i,s=!1;for(let r of td(t))if(!(r===qo||r.solid===!1||!t.air&&(t.deck===r||r.road&&t.deck.road===r.road))&&!(Math.max(r.end,r.h)<t.y+.57||Math.min(r.end,r.h)>t.y+3.89)&&!(t.x<r.x0-2||t.x>r.x1+2||t.z<r.z0-2||t.z>r.z1+2)){i??(i=Ia(t));for(let a of i){if(!r.contains(a.x,a.z))continue;let o=r.height(a.x,a.z),l=a.y+a.h-(o-1.15);if(o<=t.y+.57||l<.001)continue;let c=0,u=0,d=0;if(r.road?[c,u,d]=r.separation(t.x,t.z,a):t.x<r.x0?(c=-1,d=a.x-r.x0):t.x>r.x1?(c=1,d=r.x1-a.x):t.z<r.z0?(u=-1,d=a.z-r.z0):t.z>r.z1&&(u=1,d=r.z1-a.z),!c&&!u)if(t.air&&l<t.h&&l<.58)t.y-=l+.008,t.vy=Math.min(t.vy,-.4),t.h=Math.max(0,t.h-l-.008);else{let h=r.up(a.x,a.z),p=Math.hypot(h.x,h.z);if(p<.01)continue;c=-h.x/p,u=-h.z/p,d=Math.min(.55,l*h.y/p)}t.cool<=0&&(t.cool=.16,t.spark=new ee(a.x,o-1.15,a.z),t.impactDir=new ee(c,c||u?0:-1,u),t.impact=.22,e(t.i?"":"\u6865\u6CBF\u64E6\u78B0","ceiling",t));let f=t.f.x*c+t.f.z*u;if(f<0){let h=Math.atan2(t.f.x-f*c*1.04,-t.f.z+f*u*1.04);t.yaw+=te(Math.atan2(Math.sin(h-t.yaw),Math.cos(h-t.yaw)),-.34,.34),t.turn*=.45}t.x+=c*(d+.074),t.z+=u*(d+.074),as(t),Ia(t),s=!0}}s&&n<3&&G0(t,e,n+1)}function W0(t,e,n,i){for(let s of t.bikes){if(!s.alive){Ch(s,t.time);continue}s.near=!1,s.shine=null;for(let a of t.bikes)s.alive&&a.alive&&s.i<a.i&&N0(s,a,n,i,25,57);if(!s.alive)continue;as(s);let r=t.grid.get(ls(s.x,s.z));if(r&&Yo(s,null,e,n,i,r),!!s.alive){if(as(s),G0(s,n),s.district&&!s.bank&&bt(s.x,s.z)<=yt){if(jf(s,n,i),!s.alive)continue;as(s)}zS(s,t.time,t.grid)}}}function Da(t,e,n,i,s){if(t.cool=Math.max(0,t.cool-e),t.bodyLock=Math.max(0,t.bodyLock-e),t.bankLock=Math.max(0,t.bankLock-e),t.releaseTilt&&(!t.air||(t.releaseTime+=e)>=.34)&&(t.releaseTilt=0),U0(t,e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.bank&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=DS,t.energy-=.32;let l=t.y>=7&&!t.deck.axis&&os(t,t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?"\u98DE\u964D":"\u8DC3\u5347","pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=te(t.energy+e*(t.boost?-.34:.088),0,1);let r=n.steer||0;if(t.turn=ts(t.turn,r,t.turn*r<0?15:10,e),t.brakeTime=t.braking?t.brakeTime+e:0,t.speed=wr(t.speed,t.braking,t.boost,n.gas,e),t.bank&&R0(t,e,n,i)){t.roll+=e*t.speed,t.distance+=e*t.speed,t.lean=ts(t.lean,0,12,e),as(t);return}let a=ei(t.speed,t.air,t.brakeTime);t.yaw+=e*(t.turn*a+t.sway*1.16),t.lean=ts(t.lean,t.turn*(t.air?.29:.81),9,e);let o=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*o,t.z-=Math.cos(t.yaw)*o,t.roll+=e*t.speed,t.distance+=e*t.speed,b0(t,i)){as(t);return}if(NS(t,e,i,s),!!t.alive&&(jf(t,i,s),!!t.alive&&(as(t),!t.district&&!t.air&&ed(t.x,t.z,t.y)))){s(t,null,"\u649E\u4E0A\u5761\u9053\u4FA7\u58C1");return}}function BS(t,e,n){if(!e.air||e.h<2||e.bank)return;let i=e.x-n.x,s=e.z-n.z;for(let r of t.grid.get(ls(e.x,e.z))||[]){if(r.rider.team===e.team||r.normal||r.to.normal||t.time-r.age>Math.min(1.6,ti))continue;let a=i*r.dz-s*r.dx;if(Math.abs(a)<1e-6)continue;let o=r.x-n.x,l=r.z-n.z,c=(o*r.dz-l*r.dx)/a,u=(o*s-l*i)/a;if(c<0||c>1||u<0||u>1)continue;let d=r.y+(r.to.y-r.y)*u,f=h=>Math.min(h.cap??cn,cn*La(r.rider.distance-h.d));if(Math.abs(d-(e.y-e.h))<1.5&&e.y>d+f(r)*(1-u)+f(r.to)*u)return r.rider}}function X0(t,e){let n=t.bikes.map(o=>({x:o.x,z:o.z})),i=new Map,s=new Map;function r(o,l){if(t.classic||t.mode===0||t.mode===1&&o.i!==0)return;let c=n[o.i],u=o.alive&&BS(t,o,c);if(c.x=o.x,c.z=o.z,!o.alive){i.delete(o);return}if(u&&!i.has(o)){let f=t.bikes.filter(h=>h!==u&&h.alive&&h.team!==o.team&&o.p.distanceToSquared(h.p)<484);i.set(o,{at:l,kind:"vault",team:u.team,target:o.i,ids:[u.i,...f.map(h=>h.i)],score:(t.mode===1?73:44)+Math.min(30,f.length*15)})}let d=i.get(o);d&&!o.air&&l-d.at>=54&&(e.push(d),i.delete(o))}function a(o,l,c){if(t.mode!==2&&!(t.mode===1&&o.i===0)||!o.alive||t.classic)return;let u=s.get(o);u&&c.at-u.at<=1200&&e.push({kind:"chain",final:c.final,doubleAir:u.kind==="air"&&c.kind==="air",airAt:u.kind==="air"?u.at:c.kind==="air"?c.at:null,at:c.at,opening:u.at,team:o.team,target:o.i,ids:[u.target,l.i],score:132+(10-(c.at-u.at)/120)*3+(c.final?30:0)}),s.set(o,c)}return{observe:r,finish:a}}var{abs:hn,sin:Ua,cos:Er,hypot:Rh,min:Ih,max:Vs,sign:Zo}=Math,Wt=(t,e)=>(e.x-t.x)*Ua(t.yaw)-(e.z-t.z)*Er(t.yaw),Bt=(t,e)=>(e.x-t.x)*Er(t.yaw)+(e.z-t.z)*Ua(t.yaw),Ut=(t,e)=>Rh(e.x-t.x,e.z-t.z)+hn(t.y-e.y)*2,pi=(t,e,n)=>[t.x+Ua(t.yaw)*e+Er(t.yaw)*n,t.z-Er(t.yaw)*e+Ua(t.yaw)*n],Pn=t=>te(t.speed,25,57),Hs=t=>!t.air&&!t.bank&&t.energy>=.32&&t.jumpLock<=0,$o=26,q0=15.8,Y0=2*q0/$o;function Bs(t,e,n=0){let i=t.turn*ei(Pn(t),t.air,t.brakeTime)*Ih(e*.5,.22),s=Pn(t)*e;return pi(t,Er(i)*s,Ua(i)*s+n)}function VS(t){let e=Y0;for(let n=0;n<3;n++){let[i,s]=Bs(t,e),r=os(t,i,s,t.y+.1).height(i,s);e=(t.vy+Math.sqrt(Vs(0,t.vy**2+2*$o*(t.y-r))))/$o}return te(e,0,2.4)}function HS(t,e,n,i){let s=e.target,r=f=>Ih(...n.map(h=>Ut(h,f))),a=r(s),l=i.filter(f=>f!==s).map(f=>{let h=r(f),p=n.some(x=>x.task&&x.target===f);return{o:f,distance:h,cost:h+(f.team===s.team?0:12)-(p?25:0)}}).sort((f,h)=>f.cost-h.cost).filter(f=>f.cost<155||i.length===2&&a>100),c=l[0],u=n.length;return!c||e.order>t.time?[[s,u]]:a<60&&c.distance>105&&Ut(s,c.o)>110?[[s,u]]:u===2?[[s,1],[c.o,1]]:u===3?[[s,2],[c.o,1]]:l[1]?.cost<105?[[s,2],[c.o,1],[l[1].o,1]]:c.cost>85||!Hs(s)&&!s.air&&Hs(c.o)?[[s,3],[c.o,1]]:[[s,2],[c.o,2]]}function GS(t,e,n,i){if(e===1)return["mark"];if(e===2)return i?["press","drop"]:t.air?["press","catch"]:n.every(r=>Wt(t,r)<-8)?["left","right"]:["press","cross"];let s=["press","cross",t.air||Hs(t)?"catch":"seal"];return i&&(e===4||t.air||Hs(t))&&(s[2]="drop"),e===4&&s.push(i&&(Hs(t)||t.air)?"catch":s[2]==="seal"?"reserve":"seal"),s}function WS(t,{role:e,o:n}){let i=Wt(n,t),s=Bt(n,t),r={mark:15,press:-3,cross:27,catch:55,seal:18,reserve:62,drop:35,left:10,right:10}[e],a=e==="left"?-6:e==="right"?6:0,o=Rh(i-r,s-a)+hn(n.y-t.y)*2;return e==="press"&&(o+=18*(1-Er(n.yaw-t.yaw))+hn(s)*.45),(e==="cross"||e==="catch")&&(o+=Vs(0,6-i)*.72+hn(hn(s)-14)*.3,o+=Vs(0,-Wt(t,n)-r)*.2,e==="catch"&&!Hs(t)&&!t.air&&(o+=10),e==="cross"&&t.air&&(o+=35)),e==="drop"&&(o+=t.y>n.y+7||t.air&&t.takeoff?.dive?-100:85),(t.bank||t.deck.axis)&&(o+=e==="press"||e==="cross"?24:0),t.target===n&&(o-=12,t.role===e&&(o-=t.task?.until>t.clock?75:15)),o}function XS(t,e){let n=e.map(o=>t.map(l=>WS(l,o))),i=1/0,s,r=[];function a(o,l,c){if(o===e.length){c<i&&(i=c,s=r.slice());return}for(let u=0;u<t.length;u++)l&1<<u||(r[o]=t[u],a(o+1,l|1<<u,c+n[o][u]))}return a(0,0,0),s}function rd(t,e,n,i,s,r){let a=e.target===n&&e.role===i.role&&e.task;if(a?.until>t.time&&a.phase===r&&Er(a.heading-n.yaw)>.8){Object.assign(i,{goal:a.goal,until:a.until,heading:a.heading,phase:r,meet:a.meet});return}let o=Bt(n,e),[l,c]=Bs(n,s),u=Rh(l-e.x,c-e.z),d=te(14/Vs(u,1),.2,2);i.goal=[l+(l-e.x)*d,c+(c-e.z)*d],i.phase=r,i.meet=t.time+s,i.boost=u>Pn(e)*(s-.18),u<26&&hn(o)>3&&s>.15&&(i.until=t.time+te(u/Pn(e)+.13,.24,.65),i.heading=n.yaw)}function qS(t,e,n,i){let s=VS(n);if(Hs(e)&&!e.deck.axis&&hn(e.y-n.y)<6&&s>.48)for(let r=.36;r<Ih(s,.96);r+=.05){let[a,o]=Bs(n,r),l=a-e.x,c=o-e.z,u=Rh(l,c),d=u/Pn(e);if(d<.16||d>r-.09||d>.78||bt(a,o)<24||(l*e.f.x+c*e.f.z)/u<.965||hn(Ua(e.yaw-n.yaw))<.43)continue;let h=n.y+n.vy*r-.5*$o*r*r,p=e.y+q0*d-.5*$o*d*d;if(!(h<e.y+cn||p>h+.9||p+cn<h+.35)){rd(t,e,n,i,r,"leap"),i.jump=!0,i.boost=!1;return}}if(e.air&&e.task?.phase==="leap"&&e.target===n&&e.task.meet>t.time){i.phase="leap",i.goal=e.task.goal,i.meet=e.task.meet;return}rd(t,e,n,i,Vs(.18,s),"landing")}function Z0(t,e,n){let i=d=>n.find(f=>f.role===d)?.b,s=i("catch")||i("drop"),r=i("press"),o=(r&&r.role==="press"&&r.target===e&&hn(Bt(e,r))<1.6?r.task?.wing:Zo(r&&Bt(e,r)))||1,l=i("cross"),c=s&&Ut(s,e)<110&&Wt(e,s)>10,u=.7;if(l){let d=Wt(e,l),f=Bt(e,l);u=te(Vs(d/Pn(e),hn(f)/Pn(l)+.28),.25,1.65),l.target===e&&l.task?.phase==="cut"&&l.task.until>t.time&&(u=Vs(.08,l.task.meet-t.time))}for(let{b:d,role:f}of n){let h=d.target===e&&d.role===f&&d.task,p=Wt(e,d),x=Bt(e,d),g=Ut(d,e),m={role:f,phase:"approach",wing:o,boost:!1,coast:!1,slow:!1};if(f==="break"){m.phase="escape";let v=Zo(Bt(e,d))||1;m.goal=pi(d,38,v*14),m.boost=!0}else if(f==="relief")m.phase="rescue",m.goal=Bs(e,.65,-(Zo(x)||1)*6),m.boost=p<10;else if(f==="press")m.phase="shadow",m.goal=Bs(e,te((p+14)/Pn(e),.2,.68),o*3.8),m.boost=p<-7||e.boost&&p<0,m.coast=p>-2||d.speed>e.speed+4&&p>-6,m.slow=p>1&&d.speed>e.speed-2;else if(f==="cross"||f==="mark"){let v=f==="cross"&&s&&!c&&Hs(e);m.since=h?.since??t.time;let y=v&&t.time-m.since<.55&&p<24,_=Zo(x)||-o;if(!y&&(h?.phase==="cut"&&h.until>t.time||p>5&&hn(x)<65&&p>hn(x)*.45&&g<95)){let S=f==="cross"?u:te(Vs(p/Pn(e),hn(x)/Pn(d)+.23),.25,1.5);rd(t,d,e,m,S,"cut")}else m.phase=y?"wait":"overtake",m.goal=Bs(e,te((p+40)/Pn(e),.6,2),_*(f==="mark"?5:10)),m.boost=p<12,m.coast=y&&p>14}else if(f==="catch")if(e.air)qS(t,d,e,m);else{let v=u+Y0-.4;m.phase="cover",m.goal=Bs(e,v,(Zo(x)||-o)*te(10+p-Pn(e)*v,8,24)),m.boost=p<Pn(e)*v-28,m.coast=p>Pn(e)*v-10}else if(f==="seal"||f==="reserve"){let v=f==="reserve";m.phase=v?"backstop":"squeeze",m.goal=Bs(e,v?1.55:.65,v?o*12:-o*6),m.boost=p<(v?32:4),m.coast=!v&&p>12}m.active=!!m.goal&&g<145&&!e.bank&&!d.bank&&!d.deck.axis&&hn(d.y-e.y)<7&&bt(...m.goal)>12,(d.target!==e||d.role!==f||d.task?.phase!==m.phase||d.task?.active!==m.active)&&(d.decision=0,d.counter=null,d.cut=null),d.target=e,d.role=f,d.task=m}}function YS(t,e,n,i){if(n.length!==2||i.length<3||e.order>t.time)return!1;for(let s of n){let r=n.find(l=>l!==s);if(Ut(r,s)>65||s.bank||r.bank||hn(s.y-r.y)>4)continue;let a=i.filter(l=>Ut(s,l)<38&&hn(s.y-l.y)<3&&Wt(l,s)>4&&hn(Bt(l,s))<14&&s.f.dot(l.f)>.7);if(a.length<2)continue;a.sort((l,c)=>Ut(r,l)-Ut(r,c));let o=a[0];return Z0(t,o,[{role:"break",b:s},{role:"relief",b:r}]),!0}return!1}function $0(t,e,n,i){if(!t.district||n.length<2)return!1;if(YS(t,e,n,i))return!0;let s=Ih(...n.map(c=>Ut(c,e.target)));if(!(e.commandUntil>t.time)&&s>(n.some(c=>c.task)?185:155)&&i.length>2)return!1;let r=HS(t,e,n,i),a=new Set(n),o=r.flatMap(([c,u])=>{let d=u>1&&n.find(h=>a.has(h)&&h.y-c.y>7&&Ut(h,c)<115&&!h.bank),f=GS(c,u,n,d);return f.includes("drop")&&a.delete(d),f.map(h=>({role:h,o:c}))}),l=XS(n,o);o.forEach((c,u)=>c.b=l[u]);for(let[c]of r)Z0(t,c,o.filter(u=>u.o===c));return!0}function Ph({tape:t,tasks:e}){let n=t.map(()=>0),i=e.map(()=>0);return(s,r)=>{let a=s.i,o=e[a][i[a]];if(o?.[0]===r.stepN){i[a]++;let[,d,f,h,p,x]=o;s.target=r.bikes[d],s.role=f,s.task=h?{active:!0,phase:h,goal:p==null?null:[p,x]}:null}let l=t[a][n[a]];if(l?.[0]!==r.stepN)return s.intent;n[a]++;let[,c,u]=l;return{steer:c,gas:!!(u&1),brake:!!(u&2),boost:!!(u&4),jump:!!(u&8)}}}var{abs:nn,sign:Na,min:od,max:J0,hypot:Q0,sin:K0,cos:j0,atan2:ZS}=Math,$S=(t,e)=>t.f.x*e.dz-t.f.z*e.dx,cs=(t,e)=>Q0(t.x-e.x,t.z-e.z),Jo=(t,e)=>t.f.x*(e.x-t.x)+t.f.z*(e.z-t.z);function Lh(t){if(t.bank||t.y<-.1||t.y>6||t.deck.road)return null;let e=bt(t.x,t.z);if(e<15||e>119)return null;let n=Os(t.x,t.z),i=qt(n),s=$S(t,i);return nn(s)<.77?null:{s:n,d:e,p:i,dir:Na(s)}}function Dh(t,e,n){let i=2*ht+Aa*(1-n/At),s=t.s-t.p.q*vn,r=t.p.q*i+od(2*ht,s)+J0(0,s-2*ht)*(1-n/At),a=Ea(r+e*t.dir,4*i),o=a%i,l=Math.floor(a/i)*vn+od(o,2*ht)+J0(0,o-2*ht)/(1-n/At),c=qt(l);return{x:c.x+c.dx*n,z:c.z+c.dz*n}}var ld=(t,e,n=0,i=0)=>t.point(e===1?n:_r-n,i),eg=(t,e)=>e.dir===1?e.road.s(t.x,t.z):_r-e.road.s(t.x,t.z);function tg(t,e,n,i){let s=e.runner;if(s?.alive&&s.shortcut){let u=s.shortcut;if(eg(s,u)>=0||u.enemy.alive&&Lh(u.enemy)&&(!(e.order>t.time)||i===u.enemy))return;s.shortcut=null}if(e.runner=null,n.length<2||!i||!t.district)return;let r=Lh(i);if(!r||r.p.bend||r.d>95||!n.some(u=>u!==s&&cs(u,i)<110&&u.f.dot(i.f)>.68))return;let o=1/0,l=null,c;for(let u of f0)for(let d of[-1,1]){let f=ld(u,d),h=ld(u,-d),p=Jo(i,f);if(p>175||p<-208||cs(i,f)>231)continue;let x=d===1?u.sx:0,g=d===1?0:u.sz;if(x*i.f.x+g*i.f.z<.87)continue;let v=(2*(ht-d0)+Math.PI*.5*(At-r.d)+p)/te(i.speed,38,53);for(let y of n){if(!y.i&&!t.autopilot||y.air||y.bank||y.deck.road||t.time<y.noCutUntil)continue;let _=bt(y.x,y.z),S=Jo(y,f);if(_<52||_>104||S<36||S>200||y.f.dot(i.f)<.84)continue;let E=cs(y,f);if(E>218||E-S>28)continue;let A=0;for(let M of t.bikes){if(!M.alive||M===y||cs(y,M)>52)continue;let R=bt(M.x,M.z);R>_+1&&R<101&&Jo(y,M)>-7&&A++}let I=v-(E+_r+38)/te(y.speed,41,52);if(I<.45||A>1)continue;let T=A*48+(100-_)*1.6+nn(I-2.7)*6-(y.elite?5:0);T<o&&(o=T,l=y,c={road:u,dir:d,enemy:i,issued:t.time,gain:I,exit:h,offset:te((_-84)*.45,-8,8)*d})}}l&&(e.runner=l,l.shortcut=c,l.plan=null,l.counter=null)}function Ar(t,e,n=!1,i=!1){let s=e.x-t.x,r=e.z-t.z,a=ZS(s*j0(t.yaw)+r*K0(t.yaw),s*K0(t.yaw)-r*j0(t.yaw));return{steer:te(a*1.98-t.turn*.16,-1,1),gas:!i,boost:n&&nn(a)<.45}}function ad(t,e){t.shortcut=null,t.noCutUntil=e.time+3,t.squad.runner===t&&(t.squad.runner=null)}function JS(t,e){let n=t.shortcut;if(!n)return null;let i=eg(t,n),s=n.road.w(t.x,t.z);if(t.bank||t.y<-.01||e.time-n.issued>21||!n.arrived&&i>20&&i<_r-10&&nn(s)>Rn+5)return ad(t,e),null;if(!n.arrived&&i<_r-1){let l=i<-46?-24:i<-19?4:i+41;return Ar(t,ld(n.road,n.dir,l,n.offset),i>16&&i<_r-95&&n.gain<2&&(t.boost||t.energy>.54))}n.arrived=!0;let r=1/0,a=null,o;for(let l of e.bikes){if(!l.alive||l.team===t.team||l.bank||l.deck.road||l.y>5)continue;let c=Lh(l);if(!c)continue;let u=n.dir===1?-l.f.z*n.road.sz:-l.f.x*n.road.sx,d=cs(t,l);if(u<.43||d>350||Jo(l,t)<-25)continue;let f=t.squad.some(p=>p.alive&&p!==t&&cs(p,l)<58&&p.f.dot(l.f)>.6),h=d-(f?80:0)-(n.enemy===l?28:0)-(t.squad.target===l?22:0);h<r&&(r=h,a=l,o=c)}if(a){n.enemy=a;let l=cs(t,a);if(l<49){let u=Na(bt(t.x,t.z)-o.d)||1,d=Dh(o,te(l*.52+5,9,26),te(o.d-u*13,23,95));return ad(t,e),t.intercept=a,t.interceptPoint=d,t.interceptUntil=e.time+od(.77,l/45),Ar(t,d,!0)}let c=te(o.d+15,31,96);return Ar(t,Dh(o,te(l*.52+12,14,145),c))}return ad(t,e),null}function ng(t,e){if(!e.district)return null;if(t.shortcut){let x=JS(t,e);if(x)return x}if(t.bank||t.air)return null;if(t.deck.road){let x=t.deck.road,g=Na(t.f.x*x.dx+t.f.z*x.dz)||1,m=x.s(t.x,t.z);return Ar(t,x.point(m+43*g,te(x.w(t.x,t.z),-10,10)),t.boost||t.energy>.65)}if(t.role==="duel")return null;let n=Lh(t);if(!n)return null;if(t.interceptUntil>e.time&&t.intercept?.alive)return Ar(t,t.interceptPoint,!0);let i=null,s=1/0,r=0,a=0,o=0,{d:l,dir:c,p:u}=n;for(let x of e.bikes){if(!x.alive||t===x||x.bank||nn(x.y-t.y)>4)continue;let g=x.x-t.x,m=x.z-t.z;if(Q0(g,m)>155||x.f.dot(t.f)<.56||(o++,x.team===t.team))continue;let y=(g*u.dz-m*u.dx)*c,_=bt(x.x,x.z)-l,S=nn(y-5)*.51+nn(_)-(x===t.target?t.squad.order>e.time?36:6:0);S<s&&(s=S,i=x,r=y,a=_)}if(!i&&!(o&&t.squad.runner?.alive))return t.paceStart=null,null;if(t.squad.order>e.time&&t.target?.alive&&t.target!==i||t.distance<t.attackThrough)return null;(t.paceStart==null||t.distance-t.lastAlong>130)&&(t.paceStart=t.distance),t.lastAlong=t.distance;let d=te(195+o*173+80*t.style,210,1370);if(t.distance-t.paceStart>d&&!u.bend&&!t.squad.runner?.alive)return t.paceStart=null,t.attackThrough=t.distance+te(760-52*o,320,680),null;let f=te(l,29,84),h=!1,p=!1;if(i){let x=nn(r)<24&&nn(a)<26,g=t.squad.some(_=>_!==t&&_.alive&&nn(_.y-t.y)<3&&cs(_,i)<37&&_.f.dot(t.f)>.81&&(bt(_.x,_.z)-bt(i.x,i.z))*a>0),m=g?3.35:5.25,v=Na(a||t.style)*(nn(a)-m);if(f=te(l+te(v,-3.3,3.3),29,84),h=r>13&&(nn(a)>3||r>39),x&&nn(a)<2.9&&(f=te(l-Na(a||1)*4.5,26,86)),x&&i.boost&&r>0&&(h=!0),t.role==="evade"&&nn(a)<7&&r>-12&&(h=!0),r<-6&&r>-19&&nn(a)<11&&nn(a)>2.7&&(g||t.elite||t.role==="cross")&&!u.bend&&!t.squad.some(S=>S!==t&&S.alive&&cs(S,t)<28&&Jo(t,S)<6&&(bt(S.x,S.z)-l)*a>0&&nn(bt(S.x,S.z)-l)<nn(a)+3)){let S=Dh(n,19,te(l+a+Na(a)*5,22,88));return Ar(t,S,!0)}r<-28&&i.speed<39&&l>36&&(p=!0)}return Ar(t,Dh(n,u.bend?29:38,f),h,p)}var ig=()=>{};function sg(t){t.alive=!1}function rg(t,e,n,i){let s={...t,p:t.p.clone(),u:new ee,r:t.r.clone(),f:t.f.clone(),parts:null,flare:null,simulation:t},r=1/60;for(let a=0;a<i;a++){if(a===9&&n.brake&&(n={...n,brake:!1}),n.hook&&a===Math.ceil(n.hook*60)&&(n={steer:-n.steer,gas:!0,brake:!0}),Da(s,r,n,ig,sg),!s.alive)return a;let o=e.grid.get(ls(s.x,s.z));if(o&&Yo(s,null,r,ig,sg,o),!s.alive)return a}return 1/0}function ag(t,e,n,i,s){if(t.bank||t.lookAgain>e.time&&!n.jump&&!n.hook)return n;t.lookAgain=e.time+.064;let r=n.jump?68:t.air?47:35,a=rg(t,e,n,r);if(a===1/0||a>31&&!n.jump)return n;let o=a,l=n,c=!t.air&&t.jumpLock<=0&&t.energy>=.32;for(let u of[n.steer,0,-1,1,-.53,.53]){for(let d=0;d<4;d++){if(d===2&&!c||d===3&&!Sr(t)||d===1&&t.brakeTime>.15)continue;let f={steer:u,gas:!0,brake:d===1,jump:d===2,boost:d===3},h=s(t,e,f,i);if(h.at<.15&&a>14)continue;let p=rg(t,e,f,f.jump?64:38),x=(p===1/0?54:p)-Math.min(11,h.cost*.18)-Math.abs(n.steer-u)*2-(f.jump?4:0)-(f.brake?1:0);if(x>o&&(o=x,l=f),x>53)break}if(o>53)break}return l!==n&&(t.counter=null,t.escapeUntil=e.time+.098,t.escapes=(t.escapes||0)+1),l}var{abs:Uh,cos:cd,sin:hd,max:KS,min:og}=Math,Ln=.05,lg=21;function ud(t){let e=[];for(let n of[t.turn,0,-1,1,-.65,.65]){let i=t.x,s=t.z,r=t.yaw,a=t.speed,o=t.turn,l=[];for(let c=1;c<=lg;c++){let u=Uh(n)===.65&&c<=4;a=wr(a,u,t.boost&&c<10,!0,Ln),o+=(n-o)*(o*n<0?.53:.39),r+=o*ei(a,!1,u?c*Ln:0)*Ln;let d=hd(r),f=-cd(r);i+=d*Ln*a,s+=f*Ln*a,l.push({x:i+d*1.25,z:s+f*1.25,dx:d,dz:f})}e.push(l)}return e}function fd(t,e,n){let i=t.x,s=t.z,r=t.yaw,a=t.turn,o=t.speed,l=i-1.62*hd(r),c=s+1.62*cd(r),u=0,d=0;for(let f=0;f<15;f++){let h=e.hook?(f+1)*Ln>=e.hook&&(f+1)*Ln<e.hook+.13:e.brake&&f<4;o=wr(o,h,e.boost,e.gas,Ln);let p=e.hook?(f+1)*Ln<e.hook?e.steer:(f+1)*Ln<2*e.hook+.06?-e.steer:0:f<9?e.steer:0;a+=(p-a)*(a*p<0?.53:.39),r+=a*ei(o,!1,h?(f+1)*Ln:0)*Ln;let x=hd(r),g=-cd(r);i+=x*Ln*o,s+=g*Ln*o;let m=i-1.62*x,v=s-1.62*g,y=m-l,_=v-c,S=1/(y*y+_*_);for(let E=0;E<n.length;E++){if(d>>E&1)continue;let A=n[E];for(let I=f+1;I<lg;I++){let T=A[I],M=T.x-l,R=T.z-c;if(Uh(M)>4.4||Uh(R)>4.4)continue;let b=KS(0,og(1,(M*y+R*_)*S));if((M-b*y)**2+(R-b*_)**2>1.82)continue;let U=Uh(x*T.dz-g*T.dx);if(!(U<.48)){u+=(1.31-I*.04)*(E===0?1.7:1)*og(1,U*1.28)*(I-f<6?1.3:1),d|=1<<E;break}}}l=m,c=v}return u}var{abs:br,sin:hs,cos:Gs,hypot:jS,min:QS,max:cg,sign:dd,atan2:ew}=Math;function Nh(t,e,n,i,s){if(t.bank){let u=qt(t.bank.s+(t.speed*e+s)*t.bank.dir),d=te(12+i*t.bank.dir,10,26);return[u.x+d*u.dx,u.z+d*u.dz]}let r=QS(e,.83),a=n*r*.5,o=t.speed*r*(br(a)<.001?1:hs(a)/a),l=t.yaw+2*a,c=t.speed*(e-r)+s;return[t.x+o*hs(t.yaw+a)+c*hs(l)+i*Gs(l),t.z-o*Gs(t.yaw+a)-c*Gs(l)+i*hs(l)]}function pd(t,e,n,i,s,r){let a=n.time,o=a-(n.duelSince||0),l=Sr(t),c=Gs(e.yaw-t.yaw),u=br(s),d=e.jumpLock>1.25,f=dd(s)||(t.style>0?1:-1),h=br(t.y-e.y)<4;t.curve=.53*(t.curve||0)+.47*e.turn*ei(e.speed,e.air,e.brakeTime);let p=br(t.curve)>.32?t.curve*.84:0;if(t.push&&c>.55&&br(i)<44&&u<28&&!t.air){let T=-dd(t.x*Gs(t.yaw)+t.z*hs(t.yaw)),M=bt(t.x,t.z)<61;if(!t.gambit||t.gambit.recover<a){let R=M?T:i<0?f:-f;t.gambit={goal:Nh(e,0,p,R*54,i-12),slow:!0,until:a+.86,recover:a+1.9}}if(a<t.gambit.until)return t.gambit}if(t.slash?.until>a&&h)return t.slash;if(h&&c>.42&&i>4&&i<30&&u<19&&!t.air){let T=Nh(e,0,p,-f*18,i-4);return t.slash={goal:T,slow:i>7||u<9,until:a+.43},t.slash}if(h&&i>4.8&&i<29&&u<17&&c>-.35&&(c>.64||s*hs(t.yaw-e.yaw)<0)&&!t.air){let T=te(u/32+.14,.22,.59),M=Nh(e,T,p,-f*13,6);return t.slash={goal:M,boost:l&&i<14,until:a+T*.88},t.slash}let x=i<3&&c>.42,g=x&&u<21,m=x?f*(d?4.8:7.3):0;x&&p&&u>8&&(m=dd(p)*5.5),c<-.6&&u<18&&(m=f*(3.4+1.25*t.style));let v=g||r>45&&c>-.35||d&&r<67,y=l&&v,_=cg(32,(y?57:45)*.76+t.speed*.24),S=(d?5:9)+t.style*2,E,A=1/0;for(let T=1;T<=16;T++){let M=T*.125,R=Nh(e,M,p,m,S),b=R[0]-t.x,U=R[1]-t.z,k=br(ew(b*Gs(t.yaw)+U*hs(t.yaw),b*hs(t.yaw)-U*Gs(t.yaw))),F=jS(b,U)/_+.14*k*k,O=br(F-M)+.105*M+cg(0,9-bt(R[0],R[1]))*.053;O<A&&(A=O,E=R)}if(r>54){let T=Gt-(o>9?44:27);if(E=E.map(M=>te(M,-T,T)),o>8&&!g){let M=(Math.floor(o/4+t.style)%2?1:-1)*12;E[0]+=Gs(e.yaw)*M,E[1]+=hs(e.yaw)*M}}let I=h&&i>3&&i<18&&u>7&&u<21&&c>.7&&t.speed>e.speed+6;return{goal:E,boost:y,slow:I}}var Gn=V,mt=(t,e,n)=>Math.max(e,Math.min(t,n)),us=(t,e)=>(t%e+e)%e,fs=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),ug=Math.PI*2,Fa=15,Ws=156,gd=2,tw=new Gn(0,1,0),nw=[[0,0,180],[0,0,73],[0,0,-80],[25,3,-170],[117,15,-237],[234,26,-234],[319,34,-164],[336,32,-60],[267,34,8],[143,38,12],[0,34,0],[-132,24,16],[-238,15,104],[-246,6,210],[-174,1,279],[-92,-3,255],[-83,-5,166],[-139,-5,63],[-205,3,-62],[-200,16,-172],[-287,31,-218],[-393,42,-153],[-410,49,-6],[-349,54,149],[-360,59,277],[-305,62,381],[-173,58,427],[-32,44,378],[2,21,293]],Fh=new Io(nw.map(t=>new Gn(...t)),!0);Fh.arcLengthDivisions=6e3;Fh.updateArcLengths();var un=Fh.getLength(),za=Math.round(un/2),md=un/za,Ko=t=>Fh.getPointAt(us(t,za)/za),hg=Array.from({length:za},(t,e)=>{let n=Ko(e),i=Ko(e+1).sub(Ko(e-1)).normalize(),s=i.clone().cross(tw).normalize(),r=Ko(e+5).add(Ko(e-5)).addScaledVector(n,-2).dot(s)/(25*md*md),a=mt(r*17,-.26,.26);return s.applyAxisAngle(i,a),{p:n,f:i,r:s,u:s.clone().cross(i).normalize(),k:r}});function kh(t){let e=us(t,un)/md,n=Math.floor(e)%za,i=hg[n],s=hg[(n+1)%za];return e%=1,{p:i.p.clone().lerp(s.p,e),f:i.f.clone().lerp(s.f,e).normalize(),r:i.r.clone().lerp(s.r,e).normalize(),u:i.u.clone().lerp(s.u,e).normalize(),k:i.k+(s.k-i.k)*e}}var fg=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i),iw=Array.from({length:15},(t,e)=>({s:64+un*e/15,x:[0,7,-6,-8,5,8,0,-7,7,-5,0,6,-6,5,-4][e],jump:e==3||e==10}));function xd(t){return iw[us(Math.round((us(t,un)-64)*15/un),15)]}var jo=[],vd=3.25,sw=6,rw=13;function mi(t,e,n,i,s,r,a="",o=r){let l=n-e,c=s-i,u=(h,p)=>a==="x"?(h-e)/l:a==="z"?(p-i)/c:0;function d(h,p){let x=mt(u(h,p),0,1);return r+(o-r)*x*x*(3-2*x)}let f={code:t,x0:e,x1:n,z0:i,z1:s,h:r,end:o,axis:a,height:d,sample:u,contains:(h,p)=>h>=e-1e-5&&h<=n+1e-5&&p>=i-1e-5&&p<=s+1e-5,up(h,p){let x=mt(u(h,p),0,1),g=6*x*(1-x)*(r-o);return new Gn(a==="x"?g/l:0,1,a==="z"?g/c:0).normalize()}};return jo.push(f),f}var dg=mi("BASE",-Ws,Ws,-Ws,Ws,0);for(let t of[-43,43])mi("LINK",-90,90,t-16,t+16,13),mi("R1",-135,-90,t-16,t+16,0,"x",13),mi("R1",90,135,t-16,t+16,13,"x",0);mi("WEST",-90,-58,-27,27,13);mi("EAST",58,90,-27,27,13);mi("R2",-58,-20,-14,14,13,"x",26);mi("R2",20,58,-14,14,26,"x",13);mi("CROWN",-20,20,-76,76,26);mi("R3",-20,20,76,138,26,"z",0);mi("R3",-20,20,-138,-76,0,"z",26);function Qo(t,e,n){let i=dg,s=0;for(let r=1;r<jo.length;r++){let a=jo[r];if(!a.contains(t,e))continue;let o=a.height(t,e);o>s&&o<=n&&(i=a,s=o)}return i}function yd(t,e,n){for(let i of jo){if(!i.axis||!i.contains(t,e))continue;let s=i.height(t,e)-n;if(s>.6&&s<3.36)return i}return null}function pg(t,e=[0,150,0,0]){let[n,i,s,r=0]=e;Object.assign(t,{x:n,z:i,yaw:s,y:r,deck:dg,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,decision:0,top:0,plan:null,climbs:0}),el(t)}function el(t){let e=t.air?new Gn(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.r.crossVectors(t.f,t.u).normalize()}function aw(t,e,n){let i=t.deck,s=t.y,r=Qo(t.x,t.z,s+(t.air?.015:.56)),a=r.height(t.x,t.z);if(!t.air&&a<s-.58&&(t.air=!0,t.vy=mt(t.vy,-7,8)),t.air){t.vy-=26*e,t.y+=e*t.vy;for(let o of jo){if(!o.axis||!o.contains(t.x,t.z))continue;let l=o.height(t.x,t.z),c=o.height(t.p.x,t.p.z);l>=t.y&&l>=a&&s>=c-.001&&o.contains(t.p.x,t.p.z)?(r=o,a=l,t.vy=Math.min(t.vy,0)):s<=c-3.36&&l-t.y<3.36&&o.contains(t.p.x,t.p.z)&&(t.y=Math.max(a,l-3.36),t.vy=-Math.abs(t.vy)*.28,t.impact=.18)}t.y<=a+.001&&t.vy<=0&&(t.landing=mt(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land"))}t.air||(t.y=a,t.vy=(a-s)/e,t.deck=r,i!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.y,t.top),t.h=t.air?t.y-a:0,t.vh=t.air?t.vy:0}var _d=(t,e)=>Math.floor(t/7)+64*Math.floor(e/7);function mg(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>rw||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function ow(t,e,n){let i=t.trail,s=t.p.clone();s.addScaledVector(t.f,-1.62),s.age=e,s.d=t.distance;let r=i.length<2||i[i.length-2].distanceToSquared(s)>1.21;if(r?i.push(s):i[i.length-1]=s,mg(t,e),i.length<2||!n)return;let a=i[i.length-2];if(r){a.rider=t;for(let o=Math.floor((a.x-5.8)/7);o<=Math.floor((a.x+5.8)/7);o++)for(let l=Math.floor((a.z-5.8)/7);l<=Math.floor((a.z+5.8)/7);l++){let c=o+64*l,u=n.get(c);u||(u=[],n.set(c,u)),u.push(a)}}a.to=s,a.dx=s.x-a.x,a.dz=s.z-a.z,a.inv=1/(a.dx*a.dx+a.dz*a.dz+1e-6)}var lw=t=>mt(.43+t*.16,.43,1);function gg(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}function cw(t,e,n,i,s,r){if(!t.alive)return;let a=e?.trail,o=Math.sin(t.yaw),l=-Math.cos(t.yaw),c=null,u=0;for(let m=r?r.length:a.length-1;m>0;m--){let v=r?r[m-1]:a[m-1],y=r?v.to:a[m];if(r&&(e=v.rider,a=e.trail,!a.length||v.age<a[0].age)||e===t&&t.distance-v.d<5.4||Math.abs(t.x-v.x)>6||Math.abs(t.z-v.z)>6)continue;let _=y.x-v.x,S=y.z-v.z,E=_*_+S*S;if(E<1e-7)continue;let A=Math.sqrt(E);for(let I of[1.32,.66,0,-.66,-1.32]){let T=t.x+I*o-v.x,M=t.z+I*l-v.z,R=mt((T*_+M*S)/E,0,1),b=T-R*_,U=M-R*S,k=v.y+(y.y-v.y)*R,F=t.y+I*t.f.y,O=a[a.length-1].d-v.d-(y.d-v.d)*R;if(F>k+vd*lw(O)-.06||F+1.86<k+.08)continue;let B=Math.hypot(b,U);B<3.1&&e!==t&&(t.near=!0),B<4.5&&(!t.shine||B<t.shine.d)&&(t.shine={d:B,owner:e,at:new Gn(v.x+_*R,k+1.35,v.z+S*R)});let W=.535-B;if(W<=u)continue;let q=-S/A,K=_/A;q*b+K*U<0&&(q=-q,K=-K),(R===0&&v===a[0]||R===1&&y===a[a.length-1])&&B>.001&&Math.abs(o*q+l*K)>.535&&(q=b/B,K=U/B);let me=-(o*q+l*K);u=W,c={owner:e,y:k,age:v.age+(y.age-v.age)*R,nx:q,nz:K,into:me,x:v.x+_*R,z:v.z+S*R}}}if(!c)return;e=c.owner;let{nx:d,nz:f,into:h,x:p,z:x}=c;if(e.flare={at:new Gn(p,t.y+.68,x),remaining:.44},h>.535&&h*t.speed>7.5){t.strike={...c,owner:e.i},s(t,e);return}let g=Math.max(0,h)*1.09;g>0&&(t.yaw=Math.atan2(o+d*g,-l-f*g),t.turn*=.24,t.speed*=Math.max(.63,Math.sqrt(Math.max(0,1-h*h))*.996)),t.x+=d*(u+.032),t.z+=f*(u+.032),t.grind=.22,t.near=!0,t.spark=new Gn(p,t.y+.68,x),t.cool<=0&&(t.cool=.18,i(t.i?"":"\u4FA7\u64E6  \xB7  \u6ED1\u79BB","graze",t)),el(t)}function hw(t,e,n){let i=t.x-e.x,s=t.z-e.z;if(Math.abs(t.y-e.y)>1.78||Math.hypot(i,s)>4)return;let r=1.07,a,o;for(let c of[-1.17,0,1.17])for(let u of[-1.17,0,1.17]){let d=i+c*t.f.x-u*e.f.x,f=s+c*t.f.z-u*e.f.z,h=Math.hypot(d,f);h<r&&(r=h,a=h?d/h:1,o=h?f/h:0)}if(r>=1.07)return;let l=Math.max(0,((e.f.x*e.speed-t.f.x*t.speed)*a+(e.f.z*e.speed-t.f.z*t.speed)*o)*.56);for(let[c,u]of[[t,1],[e,-1]]){c.x+=u*a*(1.08-r)*.5,c.z+=u*o*(1.08-r)*.5;let d=c.f.x*c.speed+a*u*l,f=c.f.z*c.speed+o*u*l,h=Math.atan2(d*c.r.x+f*c.r.z,d*c.f.x+f*c.f.z);c.yaw+=mt(h,-.21,.21),c.speed=Math.max(5,Math.min(c.speed+2,Math.hypot(d,f))),c.cool<=0&&l>2&&(n(c.i?"":"\u8F66\u8EAB\u78B0\u649E","hit",c),c.cool=.37,c.impact=.22),el(c)}}function xg(t,e,n,i){for(let s of t.bikes){if(!s.alive){mg(s,t.time);continue}s.near=!1,s.shine=null;for(let a of t.bikes)a.alive&&s.i<a.i&&hw(s,a,n);let r=t.grid.get(_d(s.x,s.z));r&&cw(s,null,e,n,i,r),s.alive&&(el(s),ow(s,t.time,t.grid))}}function Oh(t,e,n,i,s){if(t.cool=Math.max(0,t.cool-e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=sw,t.energy-=.32;let l=t.y>=7&&!t.deck.axis&&Qo(t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?"\u98DE\u964D":"\u8DC3\u5347","pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=mt(t.energy+e*(t.boost?-.34:.088),0,1);let r=n.steer||0;t.turn=fs(t.turn,r,t.turn*r<0?15:10,e);let a=n.brake?12:t.boost?42:n.gas?33:22;t.speed=fs(t.speed,a,t.braking?5.8:t.boost?3.5:1.75,e),t.yaw+=e*t.turn*(t.air?.62:n.brake?3.1:t.boost?1.52:2.08),t.lean=fs(t.lean,t.turn*(t.air?.29:.81),9,e);let o=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*o,t.z-=Math.cos(t.yaw)*o,t.roll+=e*t.speed,t.distance+=e*t.speed,aw(t,e,i),el(t),Math.max(Math.abs(t.x),Math.abs(t.z))>Ws-.54){s(t);return}if(!t.air&&yd(t.x,t.z,t.y)){s(t,null,"\u649E\u4E0A\u5761\u9053\u4FA7\u58C1");return}}var vg=()=>{};function tl(t,e,n){let i={...t,p:t.p.clone(),f:t.f.clone(),u:t.u.clone(),r:t.r.clone(),bank:t.bank?{...t.bank}:null,parts:null,flare:null,simulation:t,shortcut:t.shortcut?{...t.shortcut}:null,climb:t.climb?{...t.climb}:null},s=e.classic?Oh:Da,r=[];function a(){let p=i.p.clone().set(i.x,i.y,i.z);n&&(p.right=i.r.clone(),p.up=i.u.clone()),r.push(p)}a();let o={...t.intent},l,c;n&&(i.squad=Object.assign([],t.squad),i.squad[i.squad.indexOf(t)]=i,l={...e,me:i,autopilot:!0,bikes:e.bikes.map(p=>p===t?i:p)},t.target?.alive&&(c=tl(t.target,e),i.target={...t.target,p:t.target.p.clone()},l.bikes[i.target.i]=i.target),i.plan=null,i.decision=0);let u=t.task?.active&&t.task.goal,d=u&&["shadow","overtake","squeeze","cover","backstop","wait"].includes(t.task.phase),f=()=>{i.alive=!1},h=1/60;for(let p=0;p<120&&i.alive;p++){if(i.clock=e.time+p*h,n&&p%12===0){if(l.time=i.clock,c){let x=c[Math.min(p/2,c.length-1)],g=l.bikes[t.target.i];g.p.copy(x),g.x=x.x,g.y=x.y,g.z=x.z,d&&(i.task={...t.task,goal:[u[0]+x.x-t.target.x,u[1]+x.z-t.target.z]})}o={...n(i,l)}}else if(p>0&&(o.jump=!1),p%12===10&&(o.brake=!1),!n&&p>=21&&!i.bank&&(o.steer=0,u)){let x=u[0]-i.x,g=u[1]-i.z,m=x*Math.sin(i.yaw)-g*Math.cos(i.yaw);m>4&&(o.steer=te(1.94*Math.atan2(x*Math.cos(i.yaw)+g*Math.sin(i.yaw),m)-i.turn*.16,-1,1))}if(s(i,h,o,vg,f),!e.classic&&i.alive){let x=e.grid.get(ls(i.x,i.z));x&&Yo(i,null,h,vg,f,x.filter(g=>i.clock-g.age<=ti))}i.alive&&p%2===1&&a()}return r}var{abs:ge,sin:ka,cos:Oa,hypot:Ri,min:Xs,max:fn,sign:Ci,atan2:uw}=Math,fw=(t,e,n)=>uw((e-t.x)*Oa(t.yaw)+(n-t.z)*ka(t.yaw),(e-t.x)*ka(t.yaw)-(n-t.z)*Oa(t.yaw));function Vh(t){if(t.air)return null;for(let e of Vo){if(!e.up||ge(e.y-t.y)>1)continue;let n=e.x-t.x,i=e.z-t.z,s=n*e.fx+i*e.fz,r=ge(n*e.fz-i*e.fx);if(s>-2&&s<70&&r<12&&t.f.x*e.fx+t.f.z*e.fz>.88)return e}return null}var yg=[0,1,2,1,2,1,0,2,1,0,1,2],dw=[[0,0],...[0,1,2,3].map(t=>ns(t,(Kt.x0+Kt.x1)/2,-(Kt.near+Kt.far)/2))];function pw(t,e){let n=t.deck;if(n.road||n.h<1)return null;let i=1/0,s=null;for(let[r,a]of[[n.x0-16,e.z],[n.x1+16,e.z],[e.x,n.z0-16],[e.x,n.z1+16],...dw]){if(os(t,r,a,t.y+.1).height(r,a)>t.y-4)continue;let o=Ri(r-t.x,a-t.z)+Ri(r-e.x,a-e.z)*.7;o<i&&(i=o,s=[r,a])}return s}function Sg(t,e){t.climb=null,t.climbAfter=e.time+ti,t.perchAt=e.time+12}function _g(t,e,n){if(n.time<t.climbAfter)return null;let i=t.climb;if(i&&(ge(i.m.y-t.y)>1||n.time-i.seen>1.6)&&(i=t.climb=null),!i){let f=1/0,h=null;for(let g of Vo){if(!g.up||ge(g.y-t.y)>1)continue;let m=Ri(g.x-t.x,g.z-t.z)+Ri(g.x-e.x,g.z-e.z)*.6;m<f&&(f=m,h=g)}if(!h)return null;let p=te(t.f.x*h.fx+t.f.z*h.fz,0,1),x=45+55*(1-p);i=t.climb={m:h,x:te(h.x-h.fx*x,-440,440),z:te(h.z-h.fz*x,-440,440),best:1/0,lined:!1}}i.seen=n.time;let s=i.m,r=s.x-t.x,a=s.z-t.z,o=r*s.fx+a*s.fz,l=ge(r*s.fz-a*s.fx),c=Ri(i.x-t.x,i.z-t.z),u=t.speed/ei(t.speed,!1,0);!i.lined&&o>15&&(c<fn(22,u+5)||l<10&&t.f.x*s.fx+t.f.z*s.fz>.5)&&(i.lined=!0,i.best=1/0);let d=i.lined?Ri(r,a):c;return d<i.best-5&&(i.best=d,i.progressAt=n.time),n.time-i.progressAt>1.8||i.lined&&o<-4?(Sg(t,n),null):i.lined?[s.x+s.fx*60,s.z+s.fz*60]:[i.x,i.z]}function mw(t,e){if(!t.district||t.bank||t.air||t.deck.axis||!t.target?.alive)return!1;if(t.task?.active||Ut(t,t.target)<85)return t.regroupUntil=0,!1;if(e.time<t.regroupUntil)return!0;if(e.time<t.nextLoopCheck||t.trail.length<2)return!1;t.nextLoopCheck=e.time+.25;let n=t.trail.find(i=>e.time-i.age<=4.5);return!n||t.distance-n.d<145||ge(n.y-t.y)>5||Ri(n.x-t.x,n.z-t.z)>(t.distance-n.d)*.24||e.bikes.some(i=>i.alive&&t.team!==i.team&&Ut(t,i)<55)?!1:(Sg(t,e),t.regroupUntil=e.time+2.8,t.counter=t.cut=null,!0)}function wg(t){return t.district?!t.air&&(!!t.deck.axis&&t.f.y>0||!!Vh(t)):t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:ge(t.x)>135&&ge(ge(t.z)-43)<15&&t.x*t.f.x<-85||ge(t.z)>138&&ge(t.x)<18&&t.z*t.f.z<-85}var Bh=(t,e,n,i)=>nd(t,e,n,i)<i+3;function Tg(t){let e=t.me,n=e.squad;if(t.broadcast||t.mode!==0||!t.district||t.over||!e.alive||t.left<=2)return;let i=n.commandUntil>t.time&&n.target?.alive;if(!i){let r=1/0;for(let a of t.bikes){if(!a.alive||e.team===a.team)continue;let o=Ut(e,a)+.65*ge(Bt(e,a))+fn(0,-Wt(e,a))*1.4;o<r&&(r=o,n.target=a)}}let s=i&&!(n.order>t.time);n.askAt=t.time,n.replan=n.commandUntil=t.time+5,n.order=s?n.commandUntil:0;for(let r of n)r.decision=0,r.counter=null;return Sd(t,n),s?"\u96C6\u4E2D\u56F4\u5835":"\u534F\u540C\u5206\u5DE5"}function Sd(t,e){let n=t.bikes.filter(i=>i.alive);if(n.length===2&&n[0].team!==n[1].team){t.duelSince??(t.duelSince=t.time);for(let i=0;i<2;i++){let s=n[i];s.task&&(s.counter=null),s.task=null,s.shortcut=null,s.squad.runner=null,s.target=n[1-i],s.role!=="duel"&&(s.decision=0),s.squad.target=s.target,s.role="duel"}return}for(let i of t.squads){let l=function(c,u){let d=1/0,f;for(let h of o){let p=u(h)-(h.previous===c?23:0);p<d&&(d=p,f=h)}return f&&(f.role=c,o.splice(o.indexOf(f),1)),f};if(e&&e!==i)continue;let s=i.filter(c=>c.alive),r=n.filter(c=>c.team!==i[0].team);if(!s.length||!r.length)continue;if(!i.target?.alive||t.time>=i.replan){i.order=i.commandUntil=0;let c=1/0;for(let u of r){let d=s.map(h=>Ut(h,u)).sort((h,p)=>h-p),f=d[0]+(d[1]||0)*.62+r.filter(h=>h!==u&&h.team===u.team&&Ut(h,u)<24).length*8;u===i.target&&(f-=22),f<c&&(c=f,i.target=u)}i.replan=t.time+.85}i.target!==i.struck&&(i.struck=i.target,i.strikeAt=t.time);let a=i.target;tg(t,i,s,a);let o=s.filter(c=>!c.shortcut);if($0(t,i,o,r)){i.runner&&(i.runner.role="runner",i.runner.task=null,i.runner.target=a);continue}for(let c of s)(c.task||c.target!==a)&&(c.decision=0,c.task=null,c.counter=null,c.cut=null),c.target=a,c.previous=c.role,c.role=c.shortcut?"runner":"hunt";if(s.length>1){let c=l("drop",u=>u.y>a.y+6||wg(u)||u.air&&u.takeoff?.dive?Ut(u,a)-u.y*4:1/0);if(o.length>=2){let u,d=1/0,f=(h,p)=>ge(Wt(a,h)-8)*.88+ge(Bt(a,h)-p*10)+fn(0,-p*Bt(a,h))*.85+(h.previous===(p<0?"left":"right")?-24:0);for(let h of o)for(let p of o)if(h!==p){let x=f(h,-1)+f(p,1);x<d&&(d=x,u=[h,p])}u[0].role="left",u[1].role="right",o=o.filter(h=>!u.includes(h))}o.length&&l("cross",u=>ge(Wt(a,u)-38)+ge(Bt(a,u)))}for(let c of s){if(c.role==="hunt"&&s.length===1&&r.length>1){let u=r.reduce((d,f)=>Ut(d,c)<Ut(f,c)?d:f);r.some(d=>d.team===u.team&&d!==u&&d.alive)&&(c.role="evade"),c.target=u}c.role!==c.previous&&(c.decision=0)}}}function Hh(t,e,n,i,s){let r=t.grid.get(ls(n,i));if(!r)return 1/0;let a=1/0;for(let o of r){if(t.time-o.age>ti||(o.rider===e||o.rider===e.simulation)&&e.distance-o.d<4)continue;let l=n-o.x,c=i-o.z,u=te((l*o.dx+c*o.dz)*o.inv,0,1),d=s-o.y-(o.to.y-o.y)*u,f=o.normal||o.to.normal;if(f){let h=l-u*o.dx,p=c-u*o.dz,x=d+.95,g=te(h*f.x+x*f.y+p*f.z,0,cn);a=Xs(a,(h-f.x*g)**2+(p-f.z*g)**2+(x-f.y*g)**2);continue}d>cn||d<-1.84||(a=Xs(a,(l-u*o.dx)**2+(c-u*o.dz)**2))}return a}function Md(t,e,n){let i=fn(24,e.speed),s=Wt(e,t),r=Bt(e,t),a=Ci(r)||1,o=te((ge(r)-2)/fn(26,t.speed),.1,3);for(let c=0;c<4;c++){let u=te(i*o+n-s,-70,70);o=te(Ri(u,r)/fn(29,t.speed),.12,3.8)}let l=i*o+n;return pi(e,l,-a*te(10-ge(r)*.35,0,9))}function gw(t,e){let n=t.target||e.me,i=Ut(t,n),s=Wt(n,t),r=Bt(n,t),a=!1,o=!1,l=!1,c=!1,u;if(t.elite&&t.role==="evade")u=pi(t,38,0);else if(t.role==="evade"){let h=1/0,p=1/0,x=1/0;for(let g of e.bikes)if(g.alive&&g.team!==t.team&&ge(g.y-t.y)<4){let m=Wt(t,g),v=Bt(t,g);if(m<-12||m>25)continue;v<0?h=Xs(h,ge(v)):p=Xs(p,v),m>0&&ge(v)<4&&(x=Xs(x,m))}(h<12&&p<12||Xs(h,p)<5.2&&x<21)&&(t.runUntil=e.time+1.25),a=t.runUntil>e.time,x<8&&Xs(h,p)<3&&(a=!1),u=pi(t,38,0),bt(...u)<yt+4&&(u=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>1.8){let h=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),p=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-h))))/26,x=ge(r)/Math.max(.055,p),g=ge(ka(t.yaw-n.yaw)),m=x/fn(.54,g);o=t.speed>m+2.4,l=m<36,a=m>46,u=pi(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let h=t.deck;u=h.axis==="x"?[t.f.x>0?h.x1+8:h.x0-8,(h.z0+h.z1)/2]:[(h.x0+h.x1)/2,t.f.z>0?h.z1+8:h.z0-8]}else if(t.role==="drop"&&wg(t)){let h=t.district&&Vh(t);u=t.district?h?[h.x+h.fx*90,h.z+h.fz*90]:pi(t,40,0):ge(t.x)>135?[Ci(t.x)*71,Ci(t.z)*43]:[0,Ci(t.z)*55]}else if(t.role==="drop"&&t.y>n.y+5){let h=(3.4+Math.sqrt(11.559999999999999+52*fn(0,t.y-n.y-4.4)))/26,p=Md(t,n,25+t.style*3),x=Wt(n,t),g=x/fn(23,n.speed),m=ka(t.yaw-n.yaw),v=ge(m)>.46,y=t.deck;if(!t.air&&g>h+1.48&&!v){if(u=pi(t,34,0),y.road){let _=y.road,S=Ci(t.f.x*_.dx+t.f.z*_.dz)||1,E=_.point(_.s(t.x,t.z)+34*S,te(_.w(t.x,t.z),-9,9));u=[E.x,E.z]}}else{u=p;let _=t.x+t.f.x*4.85,S=t.z+t.f.z*4.85;!t.air&&os(t,_,S,t.y+.1).height(_,S)<t.y-5&&(c=ge(r)>14&&ge(r)<64,o=ge(r)<24,a=ge(r)>38)}}else if(t.task?.active)u=t.task.goal,a=t.task.boost,l=t.task.coast,o=t.task.slow,c=!!t.task.jump&&!t.air&&t.jumpLock<=0&&t.energy>=.32;else if(t.role==="duel"){let h=pd(t,n,e,s,r,i);u=h.goal,a=h.boost,o=h.slow}else if(t.role==="left"||t.role==="right"){let h=t.role==="left"?-1:1,p=te(2.35+fn(0,i-6)*.18,2.4,10.5),x=te((ge(r)-p)/30+.32,.28,1.8),g=fn(23,n.speed)*x+5;s>g-2&&ge(r)>9&&(g=s+fn(3,18-ge(r)*.3)),u=pi(n,g,p*h),o=s>7&&ge(r)<13&&t.speed>n.speed+3,l=s>5&&ge(r)<14&&n.speed<40,a=s<-7&&i>15}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(u=Md(t,n,15+3*t.style),ge(r)<9&&s>4&&ge(ka(n.yaw-t.yaw))>.48&&(t.cut={goal:pi(t,33,0),until:e.time+.56,target:n})):u=t.cut.goal,a=ge(r)>48&&s<35):(u=Md(t,n,5+3*t.style),a=i>44&&s<0);if(!t.district&&!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let h=Ci(t.x)||1,p=Ci(t.z)||1;ge(t.x)>70?u=ge(t.x)>129&&ge(ge(t.z)-43)<16?[h*71,p*43]:[h*146,p*43]:u=ge(t.z)>129&&ge(t.x)<18?[0,p*66]:[0,p*146]}if(t.elite&&!t.task?.active&&!t.air&&!t.deck.axis&&t.role!=="duel"&&t.role!=="evade"&&ge(t.y-n.y)<3)if(i<50&&(s>3||t.role==="hunt"||t.role==="cross")){let h=pd(t,n,e,s,r,i);u=h.goal,a=h.boost,o=!!h.slow}else s<0&&i>25&&(a=!0);if(t.dropOK=!1,t.district&&!t.air&&!t.deck.axis&&!(e.time<t.regroupUntil)){let h=Math.round(t.y/16);t.perch??(t.perch=yg[t.i%yg.length]),t.tier!==void 0&&h<t.tier&&(t.perchAt=e.time+12),t.tier=h;let p=!t.task?.active&&h<t.perch&&e.time>(t.perchAt||0)&&i>45,x=n.y<t.y-8&&Ri(n.x-t.x,n.z-t.z)<50+(t.y-n.y)*1.5;if(p&&n.y<t.y+8&&!x){let g=Vh(t);g?u=[g.x+g.fx*60,g.z+g.fz*60]:u=_g(t,n,e)||u}else if(n.y>t.y+8&&!(n.air&&n.vy<0)){let g=Vh(t);g?u=[g.x+g.fx*60,g.z+g.fz*60]:u=_g(t,n,e)||u}else if(n.y<t.y-8&&t.deck.h>1){let g=Ri(n.x-t.x,n.z-t.z),m=t.deck;g<(h===t.perch?30:50)+(t.y-n.y)*1.5?(t.dropOK=!0,t.role!=="drop"&&(u=pw(t,n)||u)):os(t,n.x,n.z,t.y+.1).height(n.x,n.z)>t.y-1?u=[n.x,n.z]:u=[te(n.x,m.x0+14,m.x1-14),te(n.z,m.z0+14,m.z1-14)]}}if(n.bank&&!t.air&&t.y>=0){let h=te(i/fn(34,t.speed),.28,3.8)*n.speed+24,p=qt(n.bank.s+h*n.bank.dir);u=[p.x+p.dx*5,p.z+p.dz*5],a=i>68,o=l=!1}t.aim=u;let d=fw(t,...u),f=te(d*1.94-t.turn*.16,-1,1);return!t.air&&ge(d)>1.24&&t.speed>38&&(o=!0),(t.brakeTime>=.165||e.time<t.releaseUntil||t.speed<30)&&(o=!1),a=a&&(t.air||ge(d)<.8),t.brakeTime&&!o&&!t.air&&(l=!1),{steer:f,gas:!l,brake:!!o,boost:a&&!o,jump:c}}var xw=yn.filter(t=>t.axis);function Mg(t,e,n){if(n>17||fn(ge(t),ge(e))<108&&n<8)return!1;for(let i of xw){if(t<i.x0-1.6||t>i.x1+1.6||e<i.z0-1.6||e>i.z1+1.6)continue;let s=i.height(t,e)-n;if(s>.46&&s<4.6)return!0}return!1}function Dn(t,e,n,i){let s=t.x,r=t.z,a=t.yaw,o=t.speed,l=t.turn,c=t.y,u=n.jump?15.8:t.vy,d=t.air||n.jump,f=.04,h=t.brakeTime,p=t.f.y,x=n.jump?34:t.elite?30:26,g=0,m=!t.district||t.dropOK||t.y<8||t.air;for(let v=1;v<=x;v++){let y=v*f,_=n.hook?y<n.hook?n.steer:y<n.hook*2+.06?-n.steer:0:v<=(n.bend?21:11)?n.steer:0;l+=(_-l)*(_*l<0?.45:.33);let S=n.hook?y>=n.hook&&y<n.hook+.13:n.brake&&h<.18&&v<=5;h=S?h+f:0,o=wr(o,S,n.boost,n.gas,f),a+=l*ei(o,d,h)*f;let E=ka(a),A=-Oa(a),I=s,T=r,M=c,R=o*f*(d?1:Math.sqrt(fn(.52,1-p*p)));s+=E*R,r+=A*R;let b=os(t,s,r,c+(d?.12:1.54)),U=b.height(s,r),k=U>c+.57&&!d&&b.axis&&!b.contains(I,T);d||U<c-1.82?(d=!0,u-=26*f,c+=u*f,u<0&&c<U&&(c=U,d=!1,u=0)):(c=U,p=(c-M)/(f*o),u=te((c-M)/f,-7,8));let F=bt(s,r)-yt;!m&&c<t.y-4&&(m=!0,g+=10),t.elite&&(!t.district&&v>6&&Mg(s+E*4,r+A*4,c)&&(g+=9),F<28&&v>8&&(g+=(28-F)*.045));let O=Xs(Hh(e,t,s+E*1.3,r+A*1.3,c),Hh(e,t,(s+I)*.5+E,(r+T)*.5+A,(c+M)*.5));if(O<.89||F<2.4||k||(t.district?Bh(t,s,r,c)||Bh(t,s+E*1.7,r+A*1.7,c)||Bh(t,s-A*1.2,r+E*1.2,c)||Bh(t,s+A*1.2,r-E*1.2,c):!d&&(ed(s,r,c)||Mg(s,r,c))))return{cost:g+40+(x+1-v)*7,at:y,wall:O<.89};(F<7||O<4)&&(g+=.53),!t.elite&&t.role==="duel"&&F<21&&v>10&&(g+=(21-F)*.027);for(let B of i){if(ge(B.y-c)>3.1||t.role==="evade"&&t.f.dot(B.f)>.73&&ge(Bt(t,B))>2.05)continue;let W=(s-B.x)*B.f.x+(r-B.z)*B.f.z,q=ge((s-B.x)*B.f.z-(r-B.z)*B.f.x);if(B.team===t.team&&y<.69&&q<2.1&&W>B.speed*y+1.6&&W<B.speed*(y+.43)&&ge(E*B.f.z-A*B.f.x)>.46&&(g+=7),!(q>3.1||W<-2.7)){if(q<(t.elite?1.7:1.04)&&W<B.speed*y-1.2&&W>0&&y<(t.elite?.76:.67))return{cost:g+42+(x+1-v)*5,at:y,wall:!0};ge(W-B.speed*y)<3.2&&y<.52&&(g+=q<1.22?11:1.25)}}}return{cost:g,at:1/0}}function wd(t,e){let n=vw(t,e),i=n.boost&&!n.brake&&Sr(t);return t.boost&&!i&&(t.boostAfter=e.time+(e.time<t.burstUntil?1.2:.6),t.boostRequest=null),!t.boost&&i&&(t.burstUntil=e.time+.3),n.boost&&!i?{...n,boost:!1}:n}function vw(t,e){if(t.bank){let f=t.bank,h=t.target,p=(h?.x??0)-t.x,x=(h?.z??0)-t.z,g=p*f.dx+x*f.dz,m=p*f.tx+x*f.tz,v=f.age>1.1&&g>14&&g<114&&m>0&&ge(m-g)<39,y=qt(f.s+f.dir*t.speed*.36),_=Hh(e,t,y.x,y.z,t.y)<1.9;return v||_||f.age>5.3||f.age>1.7&&m<-40&&!f.bend?(t.plan=null,{gas:!0,steer:f.dir,jump:(_||v&&g>34)&&t.jumpLock<=0&&t.energy>=.32}):{gas:!0,steer:0,boost:t.elite&&(t.boost||t.energy>.68)}}if(!t.air&&t.district&&t.speed>Kf&&t.bankLock<=0&&Math.abs(t.y)<.05){let f=bt(t.x,t.z);if(f<34){let h=qt(Os(t.x,t.z)),p=-t.f.x*h.dx-t.f.z*h.dz;if(p>.15&&p<.73&&(t.target?.bank||t.role==="evade"||f<23||t.elite)){let x=Ci(t.f.x*h.dz-t.f.z*h.dx),g=te((p-.44)*x*2,-.48,.48);if(Hh(e,t,t.x+t.f.x*9,t.z+t.f.z*9,t.y)>2)return t.plan=null,{gas:!0,steer:g}}}}if(t.plan&&e.time<t.decision)return t.plan;if(!t.task&&t.elite&&t.role!=="duel"&&!(t.squad.order>e.time)){let f=t.target,h=f?.alive?Ut(t,f)-10:1/0;for(let p of e.bikes)if(p.alive&&p.team!==t.team){let x=Ut(t,p)-(p.jumpLock>2?12:0);x<h&&x<49&&(f=p,h=x)}t.target=f}if(t.push=t.role==="duel"&&e.time-e.duelSince>(t.elite?7:9)||!!t.elite&&t.role==="hunt",t.counter&&e.time>=t.counter.at&&e.time<t.counter.end&&!t.air){let f={steer:t.counter.steer,brake:e.time<t.counter.at+.13,gas:!0};if(Dn(t,e,f,[]).at>.28)return t.decision=e.time+.045,t.plan=f}let n=mw(t,e),i=t.task?.active||n?null:ng(t,e),s=i||gw(t,e),r=Sr(t);t.boost&&e.time<t.burstUntil&&s.gas&&!s.brake&&!s.jump&&!t.task?.active&&ge(s.steer)<.6&&(s.boost=!0),(!r||s.brake)&&(s.boost=!1);let a=e.bikes.filter(f=>f.alive&&f!==t&&ge(f.x-t.x)<72&&ge(f.z-t.z)<72),o=Dn(t,e,s,a),l=s,c=o.cost,u=!t.air&&t.jumpLock<=0&&t.energy>.32;if(o.wall&&o.at>.49&&u&&t.role==="evade"&&(c=0),t.role==="evade"&&o.at===1/0&&c<10&&(c=0),o.wall&&o.at<=.49&&o.at>=(t.elite?.3:.21)&&u){let f={...s,jump:!0,brake:!1};Dn(t,e,f,a).at>1.12&&(l=f,c=0)}if(c>4){for(let f of[-1,-.54,0,.54,1])for(let h of[!1,!0]){if(h&&(t.brakeTime>=.19||t.speed<29||e.time<t.releaseUntil&&o.at>.36))continue;let p={steer:f,brake:h,gas:!0},x=Dn(t,e,p,a).cost+ge(s.steer-f)*3+(h?3:0)+ge(t.turn-f)*.75;x<c&&(l=p,c=x)}if(c>18&&u&&t.role!=="evade")for(let f of[s.steer,-1,1]){let h={steer:f,jump:!0,gas:!0},p=Dn(t,e,h,a).cost+12+ge(s.steer-f)*2;p<c&&(c=p,l=h)}}let d=t.target;if(!i&&(t.role==="duel"||t.elite&&!t.task?.active)&&!t.air&&!d.air&&!t.deck.axis&&!d.deck.axis&&!l.jump&&ge(t.y-d.y)<2&&Ut(t,d)<50&&c<25){let f=ud(d),h=x=>fd(t,x,f)*4.6-.42*ge(x.steer-t.turn)-.5*ge(x.steer-s.steer),p=fn(.48,h(l));for(let x of t.elite?[-1,-.82,-.62,-.35,0,.35,.62,.82,1]:[-1,-.55,0,.55,1])for(let g=0;g<3;g++){if(g===1&&(!r||t.speed>55)||g===2&&(t.speed<33||t.brakeTime>=.165||e.time<t.releaseUntil))continue;let m={steer:x,gas:!0,boost:g===1,brake:g===2},v=h(m);if(v<=p+.05)continue;let y=Dn(t,e,m,a);if(y.at!==1/0||y.cost>9)continue;let _=v-.36*y.cost;_>p+.05&&(l=m,p=_)}}if(!t.elite&&t.push&&!l.jump&&!t.air&&ge(t.y-d.y)<3){let f=Wt(d,t),h=Bt(d,t);if(f>4&&f<32&&ge(h)<22&&Oa(d.yaw-t.yaw)>.2){let p={steer:-Ci(h||1),gas:!0,brake:t.speed>32&&t.brakeTime<.15,boost:!1};Dn(t,e,p,a).at>.75&&(l=p)}}if(!i&&(t.role==="duel"||t.elite&&!t.task?.active)&&!l.jump&&!t.air&&ge(t.y-d.y)<2&&!t.deck.axis&&!d.air){let f=Wt(d,t),h=Bt(d,t);if(f>5&&f<34&&ge(h)>2.25&&ge(h)<17&&Oa(d.yaw-t.yaw)>.86&&!(e.time<t.rearm)){let p=ud(d),x=1.15;for(let g of[.27,.32,.37,.42,.47,.52]){let m={steer:-Ci(h),gas:!0,hook:g},v=fd(t,m,p);v>x&&Dn(t,e,m,a).at===1/0&&(l=m,x=v)}l.hook&&(t.counter={steer:-l.steer,at:e.time+l.hook,end:e.time+l.hook*2},t.rearm=t.counter.end+.35)}}if(t.role==="duel"&&!l.jump&&!t.air&&ge(t.y-d.y)<2&&Oa(d.yaw-t.yaw)>.86&&Wt(d,t)<8&&Wt(d,t)>-38&&ge(Bt(d,t))<19&&r&&!l.brake&&ge(l.steer)<.48){let f={...l,boost:!0,gas:!0};Dn(t,e,f,a).at===1/0&&(l=f)}if(!i&&!t.task?.active&&t.elite&&!t.air&&!l.jump&&!l.hook&&!l.brake&&ge(s.steer)<.48&&r&&Ut(t,d)<65){let f={...l,gas:!0,boost:!0};Dn(t,e,f,a).at===1/0&&(l=f)}if(t.elite&&!l.hook&&!t.deck.axis){let f=Dn(t,e,l,a);if(f.at<.94||l.jump||f.cost>6||t.air&&t.vy<0){let h=x=>{let g=Dn(t,e,x,a),m=ge(x.steer-t.turn)*.47+ge(x.steer-s.steer)*1.8;return(g.at===1/0?Math.min(g.cost,22):85+145*fn(0,1.42-g.at))+m+(x.jump?8:0)+(x.brake?2:0)},p=h(l);if(p>5)for(let x of[-1,-.82,-.6,-.33,0,.33,.6,.82,1])for(let g=0;g<4;g++){if(g===1&&(t.speed<30||t.brakeTime>.16)||g===2&&!u||g===3&&(t.air||Math.abs(x)<.8))continue;let m={steer:x,gas:!0,brake:g===1,jump:g===2,bend:g===3},v=h(m);v<p&&(p=v,l=m)}}}if(!t.boost&&l.boost&&!l.jump&&t.role!=="evade"){if(t.boostRequest??(t.boostRequest=e.time),e.time-t.boostRequest<.1){let f={...l,boost:!1};Dn(t,e,f,a).at===1/0&&(l=f)}}else t.boostRequest=null;return t.elite&&(l=ag(t,e,l,a,Dn)),t.braking&&!l.brake&&(t.releaseUntil=e.time+.39),t.decision=e.time+(o.wall||l.brake||t.role==="duel"?.048:.084)+.009*t.style,t.elite&&(t.decision=e.time+(t.decision-e.time)*.7),t.escapeUntil>e.time&&(t.decision=t.escapeUntil),l.hook&&(t.decision=t.counter.at),t.plan=l}var Gh={duel:["\u6B8B\u5C40\u5BF9\u51B3",16,0],break:["\u62C9\u5F00\u7A81\u56F4",38,14],relief:["\u63A9\u62A4\u622A\u51FB",30,0],press:["\u8D34\u8EAB\u538B\u8FEB",10,4],catch:["\u843D\u70B9\u622A\u51FB",55,0],seal:["\u4FA7\u8DEF\u5C01\u9501",26,-6],mark:["\u5206\u5934\u76EF\u9632",18,5],reserve:["\u7EB5\u6DF1\u8865\u9632",66,12],left:["\u5DE6\u7FFC\u5305\u5939",26,-13],right:["\u53F3\u7FFC\u5305\u5939",26,13],cross:["\u524D\u65B9\u6A2A\u5207",46,0],drop:["\u9AD8\u5904\u98DE\u964D",18,0],runner:["\u7ED5\u8DEF\u622A\u51FB",70,0],hunt:["\u6B63\u9762\u8FFD\u51FB",14,0],evade:["\u62C9\u5F00\u8DDD\u79BB",-40,0]};function Eg(t,e,n=t.role){let i=t.target;if(!t.alive||!i?.alive||i.team===t.team||!t.district)return null;let[s]=Gh[n]||Gh.hunt;return{label:n===t.role&&t.task?.phase==="leap"?"\u7A7A\u4E2D\u622A\u51FB":n===t.role&&t.task?.phase==="wait"?"\u7B49\u5F85\u63A5\u5E94":s,points:tl(t,e,wd),target:i}}var yw=Math.sin,_w=Math.cos;function Mw(t,e){let n=t*jn/6,i={i:t,alive:!0,x:yw(n)*64,z:_w(n)*64,yaw:-n+(t?.69:.06),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new ee,f:new ee,r:new ee,u:new ee(0,1,0),kills:0};return O0(i,e),i}function Ba(t=!0,e=()=>{},n=0,i=0,s=1){var u,d;if(!t)throw new RangeError("Racing has been removed");if(![0,1,2].includes(i))throw new RangeError("Unknown survival format");let a=(s?T0(i,n):g0(i,n)).map((f,h)=>Mw(h,f)),o=a[0],l={bikes:a,me:o,seed:n,mode:i,district:s,grid:new Map,stepN:0,left:a.length,squads:[],time:0,arena:t,rank:6,over:!1};for(let f of a)f.district=s,s&&(f.deck=Th(f.x,f.z,f.y+.01)),f.style=Math.sin(n*.609+f.i*4.43),f.team=x0(i,f.i),f.dye=i!==2?p0[f.team]:rs[f.i],f.name=m0[f.i],f.squad=(u=l.squads)[d=f.team]??(u[d]=[]),f.squad.push(f);l.teams=l.squads.length;{let f=Ho(n*136713+17^2781490191),h=p=>{let x=p.filter(m=>m.i);if(!x.length)return;let g=x[Math.floor(f()*x.length)];g.elite=!0,g.name="\u2726 "+g.name};if(i===0)for(let p of l.squads)h(p);else i===2?(h(a.slice(1,6)),h(a.slice(6))):h(a);l.elites=a.filter(p=>p.elite)}l.focus=o;function c(f,h,p){f.alive&&(B0(f),f.killer=h?.i??-1,f.cause=p||null,f.deadAt=l.time,f.impact=1,!f.fall&&!f.strike&&(f.spark=f.p.clone().addScaledVector(f.u,.9)),h&&h.team!==f.team&&(h.kills++,h.i||e("\u5C01\u9501\u6210\u529F  +1","pass")),e(f.fall?f.i?f.name+"\u3000\u5931\u8861\u6454\u8F66":"\u91CD\u649E "+h.name+" \xB7 \u5931\u8861\u6454\u8F66":f.i?f.name+"  \u51FA\u5C40":h?h===f?"\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899":(h.team===f.team?"\u961F\u53CB ":"")+h.name+"  \u5C01\u9501\u4E86\u4F60":p||"\u649E\u4E0A\u8FB9\u754C","crash",f))}return l.step=(f,h)=>{if(!l.over){l.broadcast&&(h=null),l.time+=f,l.autopilot=h==null,l.stepN++;for(let p of a)Ch(p,l.time);if(!l.replay&&(l.stepN%12===1||l.plannedCount!==l.left)&&(Sd(l),l.plannedCount=l.left),l.stepN%120===0)for(let[p,x]of l.grid){let g=0;for(;g<x.length&&x[g].age<l.time-ti;)g++;g===x.length?l.grid.delete(p):g&&x.splice(0,g)}for(let p of a)p.alive&&(p.clock=l.time,p.intent=l.replay?l.replay(p,l):p.i||h==null?wd(p,l):h);for(let p of a)p.alive&&Da(p,f,p.intent,e,c);W0(l,f,e,c),l.left=a.filter(p=>p.alive).length,l.teams=l.squads.filter(p=>p.some(x=>x.alive)).length,l.allies=o.squad.filter(p=>p.alive).length,l.rank=l.allies?1:l.teams+1,l.focus.alive||(l.focus=(l.broadcast?l.focus.squad:o.squad).find(p=>p.alive)||l.broadcast&&a.find(p=>p.alive)||l.focus),(!l.broadcast&&!l.allies||l.teams<=1)&&(l.over=!0)}},l}var{abs:Ve,sin:Ii,cos:Ir,hypot:bg,min:Cr,max:ni,sign:Va,atan2:Sw}=Math;function Wa(t,e){return(e.x-t.x)*Ii(t.yaw)-(e.z-t.z)*Ir(t.yaw)}function Rr(t,e){return(e.x-t.x)*Ir(t.yaw)+(e.z-t.z)*Ii(t.yaw)}function Ha(t,e){return bg(e.x-t.x,e.z-t.z)+Ve(t.y-e.y)*2}var ww=(t,e,n)=>Sw((e-t.x)*Ir(t.yaw)+(n-t.z)*Ii(t.yaw),(e-t.x)*Ii(t.yaw)-(n-t.z)*Ir(t.yaw));function Ga(t,e,n){return[t.x+Ii(t.yaw)*e+Ir(t.yaw)*n,t.z-Ir(t.yaw)*e+Ii(t.yaw)*n]}function Cg(t){return t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:Ve(t.x)>135&&Ve(Ve(t.z)-43)<15&&t.x*t.f.x<-85||Ve(t.z)>138&&Ve(t.x)<18&&t.z*t.f.z<-85}function Rg(t){let e=t.bikes.filter(n=>n.alive);for(let n of t.squads){let o=function(l,c){let u=1/0,d;for(let f of a){let h=c(f)-(f.previous===l?23:0);h<u&&(u=h,d=f)}return d&&(d.role=l,a.splice(a.indexOf(d),1)),d},i=n.filter(l=>l.alive),s=e.filter(l=>l.team!==n[0].team);if(!i.length||!s.length)continue;if(!n.target?.alive||t.time>=n.replan){n.order=0;let l=1/0;for(let c of s){let u=i.map(f=>Ha(f,c)).sort((f,h)=>f-h),d=u[0]+(u[1]||0)*.62+s.filter(f=>f!==c&&f.team===c.team&&Ha(f,c)<24).length*8;c===n.target&&(d-=22),d<l&&(l=d,n.target=c)}n.replan=t.time+.85}let r=n.target,a=i.slice();for(let l of i)l.target=r,l.previous=l.role,l.role="hunt";if(i.length>1){let l=o("drop",c=>c.y>r.y+6||Cg(c)||c.air&&c.takeoff?.dive?Ha(c,r)-c.y*4:1/0);if(a.length>=2){let c,u=1/0,d=(f,h)=>Ve(Wa(r,f)-8)*.88+Ve(Rr(r,f)-h*10)+ni(0,-h*Rr(r,f))*.85+(f.previous===(h<0?"left":"right")?-24:0);for(let f of a)for(let h of a)if(f!==h){let p=d(f,-1)+d(h,1);p<u&&(u=p,c=[f,h])}c[0].role="left",c[1].role="right",a=a.filter(f=>!c.includes(f))}a.length&&o("cross",c=>Ve(Wa(r,c)-38)+Ve(Rr(r,c)))}for(let l of i){if(l.role==="hunt"&&i.length===1&&s.length>1){let c=s.reduce((u,d)=>Ha(u,l)<Ha(d,l)?u:d);s.some(u=>u.team===c.team&&u!==c&&u.alive)&&(l.role="evade"),l.target=c}l.role!==l.previous&&(l.decision=0)}}}function Ag(t,e,n,i,s){let r=t.grid.get(_d(n,i));if(!r)return 1/0;let a=1/0;for(let o of r){if(t.time-o.age>13||o.rider===e&&e.distance-o.d<4)continue;let l=n-o.x,c=i-o.z,u=mt((l*o.dx+c*o.dz)*o.inv,0,1),d=s-o.y-(o.to.y-o.y)*u;d>vd||d<-1.84||(a=Cr(a,(l-u*o.dx)**2+(c-u*o.dz)**2))}return a}function Td(t,e,n){let i=ni(24,e.speed),s=Wa(e,t),r=Rr(e,t),a=Va(r)||1,o=mt((Ve(r)-2)/ni(26,t.speed),.1,3);for(let c=0;c<4;c++){let u=mt(i*o+n-s,-70,70);o=mt(bg(u,r)/ni(29,t.speed),.12,3.8)}let l=i*o+n;return Ga(e,l,-a*mt(10-Ve(r)*.35,0,9))}function Tw(t,e){let n=t.target||e.me,i=Ha(t,n),s=Wa(n,t),r=Rr(n,t),a=!1,o=!1,l=!1,c=!1,u;if(t.role==="evade"){let h=1/0,p=1/0,x=1/0;for(let g of e.bikes)if(g.alive&&g.team!==t.team&&Ve(g.y-t.y)<4){let m=Wa(t,g),v=Rr(t,g);if(m<-12||m>25)continue;v<0?h=Cr(h,Ve(v)):p=Cr(p,v),m>0&&Ve(v)<4&&(x=Cr(x,m))}(h<12&&p<12||Cr(h,p)<5.2&&x<21)&&(t.runUntil=e.time+1.25),a=t.runUntil>e.time&&t.energy>.38,l=!a&&Cr(h,p)>14&&i>28,u=Ga(t,38,0),ni(Ve(u[0]),Ve(u[1]))>146&&(u=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>1.8){let h=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),p=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-h))))/26,x=Ve(r)/Math.max(.055,p),g=Ve(Ii(t.yaw-n.yaw)),m=x/ni(.54,g);o=t.speed>m+2.4,l=m<27,a=m>36,u=Ga(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let h=t.deck;u=h.axis==="x"?[t.f.x>0?h.x1+8:h.x0-8,(h.z0+h.z1)/2]:[(h.x0+h.x1)/2,t.f.z>0?h.z1+8:h.z0-8]}else if(t.role==="drop"&&Cg(t))u=Ve(t.x)>135?[Va(t.x)*71,Va(t.z)*43]:[0,Va(t.z)*55];else if(t.role==="drop"&&t.y>n.y+5){let h=(3.4+Math.sqrt(11.559999999999999+52*ni(0,t.y-n.y-4.4)))/26,p=Td(t,n,25+t.style*3),x=Wa(n,t),g=x/ni(23,n.speed),m=Ii(t.yaw-n.yaw),v=Ve(m)>.46,y=t.deck;if(!t.air&&g>h+1.48&&!v)u=Ga(t,34,0),y.code==="LINK"&&(u[1]=(y.z0+y.z1)/2),y.code==="CROWN"&&(u[0]=0);else{u=p;let _=t.x+t.f.x*4.85,S=t.z+t.f.z*4.85;!t.air&&Qo(_,S,t.y+.1).height(_,S)<t.y-5&&(c=Ve(r)>14&&Ve(r)<64,o=Ve(r)<24,a=Ve(r)>38)}}else if(t.role==="left"||t.role==="right"){let h=t.role==="left"?-1:1,p=mt(2.35+ni(0,i-6)*.18,2.4,10.5),x=mt((Ve(r)-p)/30+.32,.28,1.8),g=ni(23,n.speed)*x+5;s>g-2&&Ve(r)>9&&(g=s+ni(3,18-Ve(r)*.3)),u=Ga(n,g,p*h),o=s>5&&Ve(r)<13&&n.speed<35,l=s>2&&Ve(r)<14,a=s<-13&&i>23}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(u=Td(t,n,15+3*t.style),Ve(r)<9&&s>4&&Ve(Ii(n.yaw-t.yaw))>.48&&(t.cut={goal:Ga(t,33,0),until:e.time+.56,target:n})):u=t.cut.goal,a=Ve(r)>48&&s<35):(u=Td(t,n,5+3*t.style),a=i>44&&s<0);if(!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let h=Va(t.x)||1,p=Va(t.z)||1;Ve(t.x)>70?u=Ve(t.x)>129&&Ve(Ve(t.z)-43)<16?[h*71,p*43]:[h*146,p*43]:u=Ve(t.z)>129&&Ve(t.x)<18?[0,p*66]:[0,p*146]}let d=ww(t,...u),f=mt(d*1.94-t.turn*.16,-1,1);return Ve(d)>1.3&&!t.air&&(o=!0),{steer:f,gas:!l,brake:!!o,boost:a&&t.energy>.18&&!o,jump:c}}function Wh(t,e,n,i){let s=t.x,r=t.z,a=t.yaw,o=t.speed,l=t.turn,c=t.y,u=n.jump?15.8:t.vy,d=t.air||n.jump,f=.056,h=1/0,p=0;for(let x=1;x<=20;x++){let g=x*f;l+=((x<9?n.steer:0)-l)*.46;let m=n.brake&&x<10;o+=((m?12:n.boost?42:n.gas?33:22)-o)*(m?.28:n.boost?.18:.095),a+=l*(d?.62:m?3.1:n.boost?1.52:2.08)*f;let v=Ii(a),y=-Ir(a),_=s,S=r,E=c;s+=v*o*f,r+=y*o*f;let A=Qo(s,r,c+(d?.12:1.75)),I=A.height(s,r),T=I>c+.57&&!d&&A.axis&&!A.contains(_,S);d||I<c-1.82?(d=!0,u-=26*f,c+=u*f,u<0&&c<I&&(c=I,d=!1,u=0)):(c=I,u=mt((c-E)/f,-7,7));let M=Ws-ni(Ve(s),Ve(r)),R=Cr(Ag(e,t,s+v*1.3,r+y*1.3,c),Ag(e,t,(s+_)*.5+v,(r+S)*.5+y,(c+E)*.5));if(R<.89||M<1.6||T||!d&&yd(s,r,c))return{cost:p+40+(21-x)*7,at:g,wall:R<.89};(M<5||R<4)&&(p+=.46);for(let b of i){if(Ve(b.y-c)>3.1||t.role==="evade"&&t.f.dot(b.f)>.73&&Ve(Rr(t,b))>2.05)continue;let U=(s-b.x)*b.f.x+(r-b.z)*b.f.z,k=Ve((s-b.x)*b.f.z-(r-b.z)*b.f.x);if(!(k>3.1||U<-2.7)){if(k<1.04&&U<b.speed*g-1.2&&U>0&&g<.67)return{cost:p+42+(21-x)*5,at:g,wall:!0};Ve(U-b.speed*g)<3.2&&g<.52&&(p+=k<1.22?11:1.25)}}}return{cost:p,at:h}}function Ig(t,e){if(t.plan&&e.time<t.decision)return t.plan;let n=Tw(t,e),i=e.bikes.filter(l=>l.alive&&l!==t&&Ve(l.x-t.x)<52&&Ve(l.z-t.z)<52),s=Wh(t,e,n,i),r=n,a=s.cost,o=!t.air&&t.jumpLock<=0&&t.energy>.32;if(s.wall&&s.at>.49&&o&&t.role==="evade"&&(a=0),t.role==="evade"&&s.at===1/0&&a<10&&(a=0),s.wall&&s.at<=.49&&s.at>=.23&&o){let l={...n,jump:!0,brake:!1};Wh(t,e,l,i).at>.7&&(r=l,a=0)}if(a>4){for(let l of[-1,-.54,0,.54,1])for(let c of[!1,!0]){let u={steer:l,brake:c,gas:!0},d=Wh(t,e,u,i).cost+Ve(n.steer-l)*3+(c?3:0)+Ve(t.turn-l)*.75;d<a&&(r=u,a=d)}if(a>18&&o&&t.role!=="evade")for(let l of[n.steer,-1,1]){let c={steer:l,jump:!0,gas:!0},u=Wh(t,e,c,i).cost+12;u<a&&(a=u,r=c)}}return t.decision=e.time+(s.wall?.052:.091)+.011*t.style,t.plan=r}function Ew(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var Pg=["#ff521e","#19eaff","#f141a9"],Xh=["YOU","NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX"],Lg=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df"];function Dg(t,e){let n=Ew(e*43367+45);if(t===1){let i=n()<.5?1:-1,s=(n()<.5?1:-1)*(74+n()*36),r=[[-146*i,s,i*Math.PI/2]],a=[];for(let o of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(o)<20&&Math.abs(l)>122||Math.hypot(o+146*i,l-s)<57||a.push([o,l]);for(;r.length<5;){let o=Math.floor(n()*a.length),[l,c]=a.splice(o,1)[0],u=Math.atan2(-78*i-l,c-s);Math.abs(l)>136&&Math.abs(c)===43&&(u=-Math.sign(l)*Math.PI/2),r.push([l,c,u])}return r}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var Ug=(t,e)=>t===1?+(e>0):t===2?e:Math.floor(e/4);var nl=Math.sin,Ng=Math.cos,Pr=Math.abs;function zg(t,e){{let n=kh(t.s);t.p=fg(n,t.x,t.h),t.u=n.u;let i=Math.asin(mt(t.vx/Math.max(1,t.speed),-.45,.45));t.f=n.f.clone().multiplyScalar(Ng(i)).addScaledVector(n.r,nl(i)),t.r=t.f.clone().cross(n.u).normalize()}}function Aw(t,e,n){let i=t*ug/6,s={i:t,alive:!0,s:[0,7,10,16,19,25][t],x:e?nl(i)*64:[0,6,-6,11,-11,2][t],z:Ng(i)*64,yaw:-i+(e?t?.69:.06:.12),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new Gn,f:new Gn,r:new Gn,u:new Gn(0,1,0),kills:0};return e?pg(s,n):zg(s,e),s}function qh(t=!1,e=()=>{},n=0,i=0){var d,f;let r=(t?Dg(i,n):Array(6).fill(null)).map((h,p)=>Aw(p,t,h)),a=r[0],o={bikes:r,me:a,seed:n,mode:i,grid:new Map,stepN:0,left:r.length,squads:[],time:0,arena:t,rank:6,over:!1,lap:1,splits:[],last:0};for(let h of r)h.style=Math.sin(n*.609+h.i*4.43),h.team=t?Ug(i,h.i):h.i,h.dye=t&&i!==2?Pg[h.team]:Lg[h.i],h.name=Xh[h.i],h.squad=(d=o.squads)[f=h.team]??(d[f]=[]),h.squad.push(h);o.teams=o.squads.length,o.focus=a;function l(h,p,x){h.alive&&(gg(h),h.killer=p?.i??-1,h.deadAt=o.time,p&&p.team!==h.team&&(p.kills++,p.i||e("\u5C01\u9501\u6210\u529F  +1","pass")),e(h.i?Xh[h.i]+"  \u51FA\u5C40":p?p===h?"\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899":(p.team===h.team?"\u961F\u53CB ":"")+Xh[p.i]+"  \u5C01\u9501\u4E86\u4F60":x||"\u649E\u4E0A\u8FB9\u754C","crash",h))}function c(h,p,x){let g=h.i!==0,m=x.steer,v=x.brake,y=x.gas,_=x.boost;if(h.cool=Math.max(0,h.cool-p),h.shield=Math.max(0,h.shield-p),h.pulse=Math.max(0,h.pulse-p),h.impact=Math.max(0,h.impact-2.6*p),g){let I=xd(h.s+48),T=us(I.s-h.s+un/2,un)-un/2,M=T<100&&T>0&&(h.i+Math.floor(I.s))%3?I.x:9*nl(.0067*h.s+h.i*1.36);for(let R of r)R!==h&&R.s>h.s&&R.s-h.s<38&&Pr(R.x-h.x)<3.8&&(M=mt(R.x+(h.x>R.x?5:-5),-12,12));m=mt((M-h.x)*.175-h.vx*.028+kh(h.s+6).k*15,-1,1),v=!1,y=!0,_=nl(h.s*.016+h.i*1.9)>.8&&h.energy>.08}h.braking=v,h.boost=!v&&_&&h.energy>(h.boost?0:.14),h.energy=mt(h.energy+p*(h.boost?-.31:t?.11:.056),0,1),h.turn=fs(h.turn,m,m*h.turn<0?15:10,p);let S=h.boost||h.pulse>0,E=(v?30:g?73.3-h.i*1.5+mt((a.s-h.s)*.021,-3,3)+nl(h.s*.015+h.i)*1.6:y?78:60)+(S&&!v?26:0);h.speed=fs(h.speed,E,v?4.6:S?3.5:h.speed<E?1.32:1.75,p),h.roll+=p*h.speed;{let I=kh(h.s),T=-I.k*h.speed*h.speed*.079,M=h.turn*Math.min(h.speed*.42,v?19:22)+T;h.vx=fs(h.vx,M,v?12:h.h>0?3.2:7.7,p),h.x+=h.vx*p,Pr(h.x)>Fa-.66&&(h.x=Math.sign(h.x)*(Fa-.67),h.cool<=0&&(h.speed*=.68,h.cool=.65,h.impact=1,g||e("\u64E6\u78B0\u62A4\u680F","hit",h)),h.vx=-Math.sign(h.x)*7);let R=h.s;h.s+=p*Math.sqrt(Math.max(0,h.speed*h.speed-h.vx*h.vx))/mt(1-I.k*h.x,.88,1.14),h.lean=fs(h.lean,mt(h.turn*.51+I.k*h.speed*.38,-.88,.88),9,p),h.vh-=25*p,h.h=Math.max(0,h.h+h.vh*p),h.h||(h.vh<-5&&!g&&e("","land"),h.vh=0);let b=xd(h.s);us(R,un)<b.s&&us(h.s,un)>=b.s&&Pr(h.x-b.x)<3.3&&(h.energy=Math.min(1,h.energy+.38),h.pulse=1.36,b.jump&&(h.vh=14),g||e(b.jump?"\u817E\u8DC3  //  AIR":"\u52A0\u901F\u5E26  //  RUSH","pad")),!h.finish&&h.s>=gd*un&&(h.finish=o.time)}zg(h,t);let A=h.trail;if(!A.length||h.p.distanceToSquared(A[A.length-1])>(t?1:1.69)){let I=h.p.clone();I.age=o.time,I.s=h.s,I.xLane=h.x,A.push(I)}for(;A.length&&(o.time-A[0].age>(t?8:1.1)||A.length>355);)A.shift()}function u(h,p){let x=!1;if(!h.h)for(let g of r){if(h===g)continue;let m=us(g.s-h.s+un/2,un)-un/2;if(m<0||m>115||g.finish)continue;if(m<3.45&&Pr(g.x-h.x)<1.02&&g.h<1.6){let S=h.x>g.x?1:-1;Pr(h.x+S*.8)>Fa-.7&&(S*=-1),h.vx+=S*p*100,h.x=mt(h.x+S*p*3,-Fa+.67,Fa-.67),!h.boost&&!h.pulse&&!h.cool&&(h.speed=Math.min(h.speed,g.speed*.95))}let v=g.trail;if(!v.length||g.s-v[0].s<m)continue;let y=v[v.length-1];for(let S=v.length-1;S>=0&&(y=v[S],!(g.s-y.s>=m));S--);let _=Pr(y.xLane-h.x);Pr(y.y-h.p.y)>2||(_<(m<3?1.18:.86)&&!h.cool&&!h.boost&&!h.pulse?(h.speed*=.77,h.impact=1,h.cool=.97,h.i||e("\u5149\u8F68\u5E72\u6270","hit",h)):_>=.9&&_<3.6&&(x=!0))}h.near=x}return o.step=(h,p)=>{if(!o.over){if(o.time+=h,t){if(o.stepN++,o.autopilot=p==null,!o.replay&&o.stepN%12===1&&Rg(o),o.stepN%120===0)for(let[x,g]of o.grid){let m=0;for(;m<g.length&&g[m].age<o.time-13;)m++;m===g.length?o.grid.delete(x):m&&g.splice(0,m)}for(let x of r)x.alive&&(x.clock=o.time,x.intent=o.replay?o.replay(x,o):x.i||p==null?Ig(x,o):p);for(let x of r)x.alive&&Oh(x,h,x.intent,e,l);xg(o,h,e,l)}else{for(let x of r)x.alive&&c(x,h,p);for(let x of r)x.alive&&u(x,h)}if(t){let x=r.filter(g=>g.alive).length;o.left=x,o.teams=o.squads.filter(g=>g.some(m=>m.alive)).length,o.allies=a.squad.filter(g=>g.alive).length,o.rank=o.allies?1:o.teams+1,o.focus.alive||(o.focus=a.squad.find(g=>g.alive)||o.focus),(!o.allies||o.teams<=1)&&(o.over=!0)}else o.rank=1+r.filter(x=>x.s>a.s).length,a.s>=o.lap*un&&(o.splits.push(o.time-o.last),o.last=o.time,o.lap===gd?o.over=!0:(o.lap++,e("\u6700\u540E\u4E00\u5708","pass")))}},o}var Pi=120,Yh={coop:"\u534F\u540C\u4F5C\u6218",pinch:"\u4E24\u7FFC\u5939\u903C",air:"\u7A7A\u4E2D\u62E6\u622A",hit:"\u8FD1\u8DDD\u5C01\u9501",vault:"\u8DC3\u5899\u7A81\u56F4",chain:"\u8FDE\u7EED\u5C01\u9501",counter:"\u7A81\u56F4\u53CD\u51FB",final:"\u51B3\u80DC\u5C01\u9501",crowd:"\u6DF7\u6218\u622A\u51FB"};function Fg(t){let e=t.bikes.map(()=>[]),n=t.bikes.map(()=>new Uint8Array(Pi)),i=new Map,s=[],r=X0(t,s),a=0;function o(){if(!(t.stepN<=a)){a=t.stepN;for(let u of t.bikes)n[u.i][a%Pi]=+(u.air&&u.h>.25);for(let u of t.bikes){if(!u.alive&&u.deadAt!==t.time)continue;r.observe(u,a);let d=u.intent;if(d){let f=e[u.i],h=f.at(-1),p=+!!d.gas+2*!!d.brake+4*!!d.boost+8*!!d.jump;(!h||h[1]!==d.steer||h[2]!==p)&&f.push([a,d.steer,p])}if(!u.alive){let f=t.bikes[u.killer];if(!f||f.team===u.team)continue;let h=u.strike,p=h?t.time-h.age:0;if(h?h.owner!==f.i||p<0||p>.85:!u.fall)continue;let x=h?n[f.i][Math.round(h.age*Pi)%Pi]:f.air&&f.h>.5,g=u.air&&u.h>1.25&&x,m=t.mode===2,v=t.mode===1&&f.i===0,y=!t.classic&&t.over&&f.alive;if(!g&&(!f.alive||p>(m||v||y?.8:.5)))continue;let _=m&&t.bikes.some(A=>A.alive&&A!==f&&u.p.distanceToSquared(A.p)<16**2),E={kind:g?"air":v?"counter":y?"final":_?"crowd":"hit",final:y,at:a,target:u.i,team:f.team,ids:[f.i],score:(g?110:v?82:y?67:_?54:14)+Math.round(10*(1-p))+(y?10:0)};s.push(E),r.finish(f,u,E)}}if(!(a%12||t.mode===2))for(let u of t.bikes){if(!u.alive)continue;let d=t.bikes.filter(f=>f.alive&&f.team!==u.team&&(f.target===u||!f.i&&t.autopilot===!1)&&Math.abs(f.y-u.y)<=5.5&&f.p.distanceToSquared(u.p)<27**2);for(let f=0;f<d.length;f++)for(let h=f+1;h<d.length;h++){let p=d[f],x=d[h];if(p.team!==x.team||p.target!==u&&x.target!==u)continue;let g=Bt(u,p),m=Bt(u,x),v=Wt(u,p),y=Wt(u,x),_=Math.min(p.p.distanceTo(u.p),x.p.distanceTo(u.p));if(_>13)continue;let S=g*m<0&&Math.min(Math.abs(g),Math.abs(m))>1.5&&Math.max(Math.abs(v),Math.abs(y))<18;if(!S&&!(Math.max(v,y)>1&&Math.min(v,y)<0&&Math.abs(v-y)>7||Math.abs(g-m)>6&&p.role!==x.role&&Math.max(v,y)>-3))continue;let E=(u.i*32+p.i)*32+x.i,A=i.get(E);(!A||a-A.last>12)&&(A={start:a,streak:0},i.set(E,A)),A.last=a,A.streak=S?A.streak+1:0;let I=A.streak>=4?"pinch":"coop";if(a-A.start<48&&I==="coop")continue;let T=(I==="pinch"?60:32)+Math.min(14,(a-A.start)/24)+13-_;(!A.event||a-A.event.at>Pi*10)&&(A.event={target:u.i,team:p.team,ids:[p.i,x.i],score:0},s.push(A.event)),T>A.event.score&&Object.assign(A.event,{kind:I,at:a,score:T})}}}}function l(){let u=[];for(let f of s.slice().sort((h,p)=>h.at-p.at)){let h=u.findLast(p=>p.target===f.target&&f.kind!=="chain"&&!p.kinds.includes("chain")&&p.team===f.team&&f.at-p.first<=Pi*13&&f.ids.some(x=>p.ids.includes(x)));h||(h={first:f.opening??f.at,target:f.target,team:f.team,ids:[],marks:[]},u.push(h)),h.ids=[...new Set([...h.ids,...f.ids])],h.marks.push(f),h.start=Math.max(0,h.first-4*Pi),h.end=Math.min(a,f.at+(["coop","pinch","vault"].includes(f.kind)?2*Pi:Pi)),h.kinds=[...new Set(h.marks.map(p=>p.kind))],h.score=Math.max(...h.marks.map(p=>p.score))+h.kinds.length*10+(h.kinds.includes("pinch")&&h.kinds.includes("air")?50:0),f.kind==="chain"&&(h.chain=!0),h.title=h.kinds.filter(p=>p!=="coop"||!h.kinds.includes("pinch")).filter(p=>p!=="hit"||h.kinds.length===1).slice(0,3).map(p=>Yh[p]).join(" \xB7 "),f.kind==="chain"&&(f.doubleAir?h.title="\u7A7A\u4E2D\u53CC\u622A":f.airAt?h.title="\u7A7A\u4E2D\u62E6\u622A \xB7 \u8FDE\u7EED\u5C01\u9501":f.final&&(h.title="\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC"))}let d=[];for(let f of u.sort((h,p)=>p.score-h.score))d.length>=6||d.length>=2&&f.kinds.length===1&&f.kinds[0]==="hit"||d.some(h=>h.chain&&h.ids.includes(f.target)&&f.ids.includes(h.target)&&f.first>=h.first&&f.first<=h.marks.at(-1).at)||d.some(h=>h.target===f.target&&Math.min(h.end,f.end)-Math.max(h.start,f.start)>Pi)||d.push(f);return d}function c(u){let d=(t.classic?qh:Ba)(!0,u,t.seed,t.mode,t.district);return d.broadcast=t.broadcast,d.classic=t.classic,d.me.name=t.me.name,d.replay=Ph({tape:e,tasks:e.map(()=>[])}),d}return{sample:o,clips:l,restore:c,tape:e}}function kg(t,e){let n=[],i=t.marks.filter(s=>s.kind!=="coop");t.chain&&i.push({at:t.first}),i.length||i.push(t.marks.at(-1));for(let s=t.start;s<t.end;){let r=e&&i.some(a=>s>=a.at-132&&s<a.at+48);n.push({tick:s,half:r}),s+=r?1:2}for(let s=0;s<(t.end-t.marks.at(-1).at<48?40:1);s++)n.push({tick:t.end,half:!1});return n}function Zh(t,e){let n=e.bikes[t.target],i=t.ids.map(x=>e.bikes[x]),s=t.marks.find(x=>x.kind==="air")?.at??t.marks[0].airAt,r=new ee,a=t.chain||t.kinds.includes("counter"),o=a?48:30,l=new ee,c=new ee,u=new ee,d=0;function f(x){return te((o+20-x.p.distanceTo(n.p))/20,0,1)*te(1-(e.time-(x.deadAt??e.time))*2,0,1)}function h(x=!0){x&&(e.focus=n),u.copy(n.p);let g=1;for(let S of i){let E=f(S);u.addScaledVector(S.p,E),g+=E}u.divideScalar(g),u.y+=1.2,l.lerp(u,d?.17:1);let m=0;for(let S of[n,...i]){let E=S===n?1:f(S);m=Math.max(m,S.p.distanceTo(l)*E)}let v=s?te((e.stepN-s+260)/160,0,1):0,y=v*v*(3-2*v);if(c.set(-10-9*y,23-11*y,16-21*y).normalize(),e.district){r.set(-Math.sign(l.x)*Math.max(0,Math.abs(l.x)-372),0,-Math.sign(l.z)*Math.max(0,Math.abs(l.z)-372));let S=te(r.length()/65,0,1);r.normalize(),r.y=.82,c.lerp(r.normalize(),S*S*(3-2*S)).normalize()}let _=Math.max(26-6*y,Math.min(a?67:49,(m+3)*2.35));d+=(_-d)*(d?.08:1)}function p(x){x.up.set(0,1,0),x.position.copy(l).addScaledVector(c,d*Math.max(1,1/x.aspect)),x.lookAt(l),x.fov=60}return{update:h,direct:p}}function Og(t,e){let n=s=>e.bikes[s].name,i=t.ids.map(n).join(" + ");return t.chain?n(t.target)+" \u2192 "+i:t.kinds[0]==="vault"?n(t.target)+" \u8D8A\u8FC7 "+n(t.marks[0].ids[0])+" \u7684\u5149\u5899":i+" \u2192 "+n(t.target)}function Ed(t,e){let n=t.marks.at(-1);if(t.chain)return e<t.first-130?"\u8FFD\u9010":e<t.first?n.airAt===t.first?"\u7A7A\u4E2D\u62E6\u622A":"\u62A2\u5360\u524D\u8DEF":e<n.at?n.doubleAir?"\u7A7A\u4E2D\u62E6\u622A \xB7 \u9996\u6B21\u547D\u4E2D":"\u9996\u6B21\u5C01\u9501 \xB7 \u518D\u6B21\u51FA\u51FB":n.doubleAir?"\u7A7A\u4E2D\u53CC\u622A":n.final?"\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC":"\u8FDE\u7EED\u5C01\u9501";let i=t.marks.find(s=>s.kind!=="coop"&&s.at>=e-36)??n;return e>=n.at&&["hit","air","counter","final","crowd"].includes(n.kind)?Yh[n.kind]+"\u6210\u529F":e>=i.at-155&&e<=i.at+72?Yh[i.kind]:t.ids.length>1&&bw(t)?"\u534F\u540C\u8FFD\u51FB":"\u8FFD\u9010"}function bw(t){return t.kinds.some(e=>e==="pinch"||e==="coop")}function Bg(t,e,n,i,s,r,a){let o=s.tick,l=n.marks.find(_=>_.at>=o-36&&_.kind!=="coop")??n.marks.at(-1),c=o>=l.at-155?l.ids:n.ids,u=_=>_.team?_.dye:a,d='Arial,"PingFang SC","Microsoft YaHei",sans-serif',f=(_,S,E,A,I,T="left",M=d)=>(t.font="bold "+A+"px "+M,t.fillStyle=I,t.textAlign=T,t.fillText(_,S,E),t.measureText(_).width);t.drawImage(e,0,0,1920,1080);let h=t.createLinearGradient(0,0,0,1080);h.addColorStop(0,"#020a18db"),h.addColorStop(.17,"#020a1800"),h.addColorStop(.73,"#020a1800"),h.addColorStop(1,"#020a18ef"),t.fillStyle=h,t.fillRect(0,0,1920,1080),f("RIFT",62,82,48,"#ff6638","left","Arial Black,Arial"),f((i.classic?"\u7ECF\u5178\u56DE\u653E":ss[i.mode])+"   /   #"+i.seed,218,79,28,"#edf5ff"),f(r(o/120),1858,82,38,"#fff","right","Menlo,monospace");let p=l.kind==="vault",x=n.chain||p?[n.target]:c,g=n.chain?c:p?[l.ids[0]]:[n.target],m=u(i.bikes[x[0]]),v=x.map(_=>i.bikes[_].name).join("  +  "),y=92+f(v,92,938,30,m);y+=f(p?"   \u2191   ":"   \u2192   ",y,938,30,"#fff");for(let[_,S]of g.entries())_&&(y+=f("   +   ",y,938,30,"#fff")),y+=f(i.bikes[S].name,y,938,30,u(i.bikes[S]));t.fillStyle=m,t.fillRect(63,912,7,100),f(Ed(n,o),92,1009,53,"#fff"),s.half&&f("0.5\xD7   \u6162\u52A8\u4F5C",1858,1005,32,"#83fff2","right"),t.fillStyle="#73f7e3",t.fillRect(0,1075,1920*(o-n.start)/(n.end-n.start),5)}var zd=(t,e,n)=>{if(!e.has(t))throw TypeError("Cannot "+n)},D=(t,e,n)=>(zd(t,e,"read from private field"),n?n.call(t):e.get(t)),st=(t,e,n)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,n)},rn=(t,e,n,i)=>(zd(t,e,"write to private field"),i?i.call(t,n):e.set(t,n),n),Cw=(t,e,n,i)=>({set _(s){rn(t,e,s,n)},get _(){return D(t,e,i)}}),ot=(t,e,n)=>(zd(t,e,"access private method"),n),lt=new Uint8Array(8),Ni=new DataView(lt.buffer),jt=t=>[(t%256+256)%256],ft=t=>(Ni.setUint16(0,t,!1),[lt[0],lt[1]]),Rw=t=>(Ni.setInt16(0,t,!1),[lt[0],lt[1]]),Hg=t=>(Ni.setUint32(0,t,!1),[lt[1],lt[2],lt[3]]),Me=t=>(Ni.setUint32(0,t,!1),[lt[0],lt[1],lt[2],lt[3]]),Iw=t=>(Ni.setInt32(0,t,!1),[lt[0],lt[1],lt[2],lt[3]]),Fr=t=>(Ni.setUint32(0,Math.floor(t/2**32),!1),Ni.setUint32(4,t,!1),[lt[0],lt[1],lt[2],lt[3],lt[4],lt[5],lt[6],lt[7]]),Fd=t=>(Ni.setInt16(0,2**8*t,!1),[lt[0],lt[1]]),Di=t=>(Ni.setInt32(0,2**16*t,!1),[lt[0],lt[1],lt[2],lt[3]]),Ad=t=>(Ni.setInt32(0,2**30*t,!1),[lt[0],lt[1],lt[2],lt[3]]),ii=(t,e=!1)=>{let n=Array(t.length).fill(null).map((i,s)=>t.charCodeAt(s));return e&&n.push(0),n},eu=t=>t&&t[t.length-1],kd=t=>{let e;for(let n of t)(!e||n.presentationTimestamp>e.presentationTimestamp)&&(e=n);return e},Ui=(t,e,n=!0)=>{let i=t*e;return n?Math.round(i):i},Gg=t=>{let e=t*(Math.PI/180),n=Math.cos(e),i=Math.sin(e);return[n,i,0,-i,n,0,0,0,1]},Wg=Gg(0),Xg=t=>[Di(t[0]),Di(t[1]),Ad(t[2]),Di(t[3]),Di(t[4]),Ad(t[5]),Di(t[6]),Di(t[7]),Ad(t[8])],rl=t=>!t||typeof t!="object"?t:Array.isArray(t)?t.map(rl):Object.fromEntries(Object.entries(t).map(([e,n])=>[e,rl(n)])),Za=t=>t>=0&&t<2**32,Yt=(t,e,n)=>({type:t,contents:e&&new Uint8Array(e.flat(10)),children:n}),Lt=(t,e,n,i,s)=>Yt(t,[jt(e),Hg(n),i??[]],s),Pw=t=>{let e=512;return t.fragmented?Yt("ftyp",[ii("iso5"),Me(e),ii("iso5"),ii("iso6"),ii("mp41")]):Yt("ftyp",[ii("isom"),Me(e),ii("isom"),t.holdsAvc?ii("avc1"):[],ii("mp41")])},bd=t=>({type:"mdat",largeSize:t}),Lw=t=>({type:"free",size:t}),$h=(t,e,n=!1)=>Yt("moov",null,[Dw(e,t),...t.map(i=>Uw(i,e)),n?uT(t):null]),Dw=(t,e)=>{let n=Ui(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=kd(a.samples);return o.presentationTimestamp+o.duration})),Id),i=Math.max(...e.map(a=>a.id))+1,s=!Za(t)||!Za(n),r=s?Fr:Me;return Lt("mvhd",+s,0,[r(t),r(t),Me(Id),r(n),Di(1),Fd(1),Array(10).fill(0),Xg(Wg),Array(24).fill(0),Me(i)])},Uw=(t,e)=>Yt("trak",null,[Nw(t,e),zw(t,e)]),Nw=(t,e)=>{let n=kd(t.samples),i=Ui(n?n.presentationTimestamp+n.duration:0,Id),s=!Za(e)||!Za(i),r=s?Fr:Me,a;return t.info.type==="video"?a=typeof t.info.rotation=="number"?Gg(t.info.rotation):t.info.rotation:a=Wg,Lt("tkhd",+s,3,[r(e),r(e),Me(t.id),Me(0),r(i),Array(8).fill(0),ft(0),ft(0),Fd(t.info.type==="audio"?1:0),ft(0),Xg(a),Di(t.info.type==="video"?t.info.width:0),Di(t.info.type==="video"?t.info.height:0)])},zw=(t,e)=>Yt("mdia",null,[Fw(t,e),kw(t.info.type==="video"?"vide":"soun"),Ow(t)]),Fw=(t,e)=>{let n=kd(t.samples),i=Ui(n?n.presentationTimestamp+n.duration:0,t.timescale),s=!Za(e)||!Za(i),r=s?Fr:Me;return Lt("mdhd",+s,0,[r(e),r(e),Me(t.timescale),r(i),ft(21956),ft(0)])},kw=t=>Lt("hdlr",0,0,[ii("mhlr"),ii(t),Me(0),Me(0),Me(0),ii("mp4-muxer-hdlr",!0)]),Ow=t=>Yt("minf",null,[t.info.type==="video"?Bw():Vw(),Hw(),Xw(t)]),Bw=()=>Lt("vmhd",0,1,[ft(0),ft(0),ft(0),ft(0)]),Vw=()=>Lt("smhd",0,0,[ft(0),ft(0)]),Hw=()=>Yt("dinf",null,[Gw()]),Gw=()=>Lt("dref",0,0,[Me(1)],[Ww()]),Ww=()=>Lt("url ",0,1),Xw=t=>{let e=t.compositionTimeOffsetTable.length>1||t.compositionTimeOffsetTable.some(n=>n.sampleCompositionTimeOffset!==0);return Yt("stbl",null,[qw(t),rT(t),aT(t),oT(t),lT(t),cT(t),e?hT(t):null])},qw=t=>Lt("stsd",0,0,[Me(1)],[t.info.type==="video"?Yw(MT[t.info.codec],t):nT(wT[t.info.codec],t)]),Yw=(t,e)=>Yt(t,[Array(6).fill(0),ft(1),ft(0),ft(0),Array(12).fill(0),ft(e.info.width),ft(e.info.height),Me(4718592),Me(4718592),Me(0),ft(1),Array(32).fill(0),ft(24),Rw(65535)],[ST[e.info.codec](e),e.info.decoderConfig.colorSpace?Kw(e):null]),Zw={bt709:1,bt470bg:5,smpte170m:6},$w={bt709:1,smpte170m:6,"iec61966-2-1":13},Jw={rgb:0,bt709:1,bt470bg:5,smpte170m:6},Kw=t=>Yt("colr",[ii("nclx"),ft(Zw[t.info.decoderConfig.colorSpace.primaries]),ft($w[t.info.decoderConfig.colorSpace.transfer]),ft(Jw[t.info.decoderConfig.colorSpace.matrix]),jt((t.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),jw=t=>t.info.decoderConfig&&Yt("avcC",[...new Uint8Array(t.info.decoderConfig.description)]),Qw=t=>t.info.decoderConfig&&Yt("hvcC",[...new Uint8Array(t.info.decoderConfig.description)]),eT=t=>{if(!t.info.decoderConfig)return null;let e=t.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let n=e.codec.split("."),i=Number(n[1]),s=Number(n[2]),o=(Number(n[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return Lt("vpcC",1,0,[jt(i),jt(s),jt(o),jt(2),jt(2),jt(2),ft(0)])},tT=()=>{let n=(1<<7)+1;return Yt("av1C",[n,0,0,0])},nT=(t,e)=>Yt(t,[Array(6).fill(0),ft(1),ft(0),ft(0),Me(0),ft(e.info.numberOfChannels),ft(16),ft(0),ft(0),Di(e.info.sampleRate)],[TT[e.info.codec](e)]),iT=t=>{let e=new Uint8Array(t.info.decoderConfig.description);return Lt("esds",0,0,[Me(58753152),jt(32+e.byteLength),ft(1),jt(0),Me(75530368),jt(18+e.byteLength),jt(64),jt(21),Hg(0),Me(130071),Me(130071),Me(92307584),jt(e.byteLength),...e,Me(109084800),jt(1),jt(2)])},sT=t=>{let e=3840,n=0,i=t.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=s.getUint16(10,!0),n=s.getInt16(14,!0)}return Yt("dOps",[jt(0),jt(t.info.numberOfChannels),ft(e),Me(t.info.sampleRate),Fd(n),jt(0)])},rT=t=>Lt("stts",0,0,[Me(t.timeToSampleTable.length),t.timeToSampleTable.map(e=>[Me(e.sampleCount),Me(e.sampleDelta)])]),aT=t=>{if(t.samples.every(n=>n.type==="key"))return null;let e=[...t.samples.entries()].filter(([,n])=>n.type==="key");return Lt("stss",0,0,[Me(e.length),e.map(([n])=>Me(n+1))])},oT=t=>Lt("stsc",0,0,[Me(t.compactlyCodedChunkTable.length),t.compactlyCodedChunkTable.map(e=>[Me(e.firstChunk),Me(e.samplesPerChunk),Me(1)])]),lT=t=>Lt("stsz",0,0,[Me(0),Me(t.samples.length),t.samples.map(e=>Me(e.size))]),cT=t=>t.finalizedChunks.length>0&&eu(t.finalizedChunks).offset>=2**32?Lt("co64",0,0,[Me(t.finalizedChunks.length),t.finalizedChunks.map(e=>Fr(e.offset))]):Lt("stco",0,0,[Me(t.finalizedChunks.length),t.finalizedChunks.map(e=>Me(e.offset))]),hT=t=>Lt("ctts",0,0,[Me(t.compositionTimeOffsetTable.length),t.compositionTimeOffsetTable.map(e=>[Me(e.sampleCount),Me(e.sampleCompositionTimeOffset)])]),uT=t=>Yt("mvex",null,t.map(fT)),fT=t=>Lt("trex",0,0,[Me(t.id),Me(1),Me(0),Me(0),Me(0)]),Vg=(t,e)=>Yt("moof",null,[dT(t),...e.map(pT)]),dT=t=>Lt("mfhd",0,0,[Me(t)]),qg=t=>{let e=0,n=0,i=0,s=0,r=t.type==="delta";return n|=+r,r?e|=1:e|=2,e<<24|n<<16|i<<8|s},pT=t=>Yt("traf",null,[mT(t),gT(t),xT(t)]),mT=t=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let n=t.currentChunk.samples[1]??t.currentChunk.samples[0],i={duration:n.timescaleUnitsToNextSample,size:n.size,flags:qg(n)};return Lt("tfhd",0,e,[Me(t.id),Me(i.duration),Me(i.size),Me(i.flags)])},gT=t=>Lt("tfdt",1,0,[Fr(Ui(t.currentChunk.startTimestamp,t.timescale))]),xT=t=>{let e=t.currentChunk.samples.map(x=>x.timescaleUnitsToNextSample),n=t.currentChunk.samples.map(x=>x.size),i=t.currentChunk.samples.map(qg),s=t.currentChunk.samples.map(x=>Ui(x.presentationTimestamp-x.decodeTimestamp,t.timescale)),r=new Set(e),a=new Set(n),o=new Set(i),l=new Set(s),c=o.size===2&&i[0]!==i[1],u=r.size>1,d=a.size>1,f=!c&&o.size>1,h=l.size>1||[...l].some(x=>x!==0),p=0;return p|=1,p|=4*+c,p|=256*+u,p|=512*+d,p|=1024*+f,p|=2048*+h,Lt("trun",1,p,[Me(t.currentChunk.samples.length),Me(t.currentChunk.offset-t.currentChunk.moofOffset||0),c?Me(i[0]):[],t.currentChunk.samples.map((x,g)=>[u?Me(e[g]):[],d?Me(n[g]):[],f?Me(i[g]):[],h?Iw(s[g]):[]])])},vT=t=>Yt("mfra",null,[...t.map(yT),_T()]),yT=(t,e)=>Lt("tfra",1,0,[Me(t.id),Me(63),Me(t.finalizedChunks.length),t.finalizedChunks.map(i=>[Fr(Ui(i.startTimestamp,t.timescale)),Fr(i.moofOffset),Me(e+1),Me(1),Me(1)])]),_T=()=>Lt("mfro",0,0,[Me(0)]),MT={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},ST={avc:jw,hevc:Qw,vp9:eT,av1:tT},wT={aac:"mp4a",opus:"Opus"},TT={aac:iT,opus:sT},g3=Symbol("isTarget"),au=class{},Od=class extends au{constructor(){super(...arguments),this.buffer=null}},Yg=class extends au{constructor(t){if(super(),this.options=t,typeof t!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(t.onData){if(typeof t.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(t.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(t.chunked!==void 0&&typeof t.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},ET=class extends au{constructor(t,e){if(super(),this.stream=t,this.options=e,!(t instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},Lr,Xa,Zg=class{constructor(){this.pos=0,st(this,Lr,new Uint8Array(8)),st(this,Xa,new DataView(D(this,Lr).buffer)),this.offsets=new WeakMap}seek(t){this.pos=t}writeU32(t){D(this,Xa).setUint32(0,t,!1),this.write(D(this,Lr).subarray(0,4))}writeU64(t){D(this,Xa).setUint32(0,Math.floor(t/2**32),!1),D(this,Xa).setUint32(4,t,!1),this.write(D(this,Lr).subarray(0,8))}writeAscii(t){for(let e=0;e<t.length;e++)D(this,Xa).setUint8(e%8,t.charCodeAt(e)),e%8===7&&this.write(D(this,Lr));t.length%8!==0&&this.write(D(this,Lr).subarray(0,t.length%8))}writeBox(t){if(this.offsets.set(t,this.pos),t.contents&&!t.children)this.writeBoxHeader(t,t.size??t.contents.byteLength+8),this.write(t.contents);else{let e=this.pos;if(this.writeBoxHeader(t,0),t.contents&&this.write(t.contents),t.children)for(let s of t.children)s&&this.writeBox(s);let n=this.pos,i=t.size??n-e;this.seek(e),this.writeBoxHeader(t,i),this.seek(n)}}writeBoxHeader(t,e){this.writeU32(t.largeSize?1:e),this.writeAscii(t.type),t.largeSize&&this.writeU64(e)}measureBoxHeader(t){return 8+(t.largeSize?8:0)}patchBox(t){let e=this.pos;this.seek(this.offsets.get(t)),this.writeBox(t),this.seek(e)}measureBox(t){if(t.contents&&!t.children)return this.measureBoxHeader(t)+t.contents.byteLength;{let e=this.measureBoxHeader(t);if(t.contents&&(e+=t.contents.byteLength),t.children)for(let n of t.children)n&&(e+=this.measureBox(n));return e}}};Lr=new WeakMap;Xa=new WeakMap;var Jh,zr,hl,il,Kh,Cd,AT=class extends Zg{constructor(t){super(),st(this,Kh),st(this,Jh,void 0),st(this,zr,new ArrayBuffer(2**16)),st(this,hl,new Uint8Array(D(this,zr))),st(this,il,0),rn(this,Jh,t)}write(t){ot(this,Kh,Cd).call(this,this.pos+t.byteLength),D(this,hl).set(t,this.pos),this.pos+=t.byteLength,rn(this,il,Math.max(D(this,il),this.pos))}finalize(){ot(this,Kh,Cd).call(this,this.pos),D(this,Jh).buffer=D(this,zr).slice(0,Math.max(D(this,il),this.pos))}};Jh=new WeakMap;zr=new WeakMap;hl=new WeakMap;il=new WeakMap;Kh=new WeakSet;Cd=function(t){let e=D(this,zr).byteLength;for(;e<t;)e*=2;if(e===D(this,zr).byteLength)return;let n=new ArrayBuffer(e),i=new Uint8Array(n);i.set(D(this,hl),0),rn(this,zr,n),rn(this,hl,i)};var bT=2**24,CT=2,al,Dr,sl,ps,Xn,tu,Rd,Bd,$g,Vd,Jg,ol,nu,Hd=class extends Zg{constructor(t){super(),st(this,tu),st(this,Bd),st(this,Vd),st(this,ol),st(this,al,void 0),st(this,Dr,[]),st(this,sl,void 0),st(this,ps,void 0),st(this,Xn,[]),rn(this,al,t),rn(this,sl,t.options?.chunked??!1),rn(this,ps,t.options?.chunkSize??bT)}write(t){D(this,Dr).push({data:t.slice(),start:this.pos}),this.pos+=t.byteLength}flush(){if(D(this,Dr).length===0)return;let t=[],e=[...D(this,Dr)].sort((n,i)=>n.start-i.start);t.push({start:e[0].start,size:e[0].data.byteLength});for(let n=1;n<e.length;n++){let i=t[t.length-1],s=e[n];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):t.push({start:s.start,size:s.data.byteLength})}for(let n of t){n.data=new Uint8Array(n.size);for(let i of D(this,Dr))n.start<=i.start&&i.start<n.start+n.size&&n.data.set(i.data,i.start-n.start);D(this,sl)?(ot(this,tu,Rd).call(this,n.data,n.start),ot(this,ol,nu).call(this)):D(this,al).options.onData?.(n.data,n.start)}D(this,Dr).length=0}finalize(){D(this,sl)&&ot(this,ol,nu).call(this,!0)}};al=new WeakMap;Dr=new WeakMap;sl=new WeakMap;ps=new WeakMap;Xn=new WeakMap;tu=new WeakSet;Rd=function(t,e){let n=D(this,Xn).findIndex(o=>o.start<=e&&e<o.start+D(this,ps));n===-1&&(n=ot(this,Vd,Jg).call(this,e));let i=D(this,Xn)[n],s=e-i.start,r=t.subarray(0,Math.min(D(this,ps)-s,t.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(ot(this,Bd,$g).call(this,i,a),i.written[0].start===0&&i.written[0].end===D(this,ps)&&(i.shouldFlush=!0),D(this,Xn).length>CT){for(let o=0;o<D(this,Xn).length-1;o++)D(this,Xn)[o].shouldFlush=!0;ot(this,ol,nu).call(this)}r.byteLength<t.byteLength&&ot(this,tu,Rd).call(this,t.subarray(r.byteLength),e+r.byteLength)};Bd=new WeakSet;$g=function(t,e){let n=0,i=t.written.length-1,s=-1;for(;n<=i;){let r=Math.floor(n+(i-n+1)/2);t.written[r].start<=e.start?(n=r+1,s=r):i=r-1}for(t.written.splice(s+1,0,e),(s===-1||t.written[s].end<e.start)&&s++;s<t.written.length-1&&t.written[s].end>=t.written[s+1].start;)t.written[s].end=Math.max(t.written[s].end,t.written[s+1].end),t.written.splice(s+1,1)};Vd=new WeakSet;Jg=function(t){let n={start:Math.floor(t/D(this,ps))*D(this,ps),data:new Uint8Array(D(this,ps)),written:[],shouldFlush:!1};return D(this,Xn).push(n),D(this,Xn).sort((i,s)=>i.start-s.start),D(this,Xn).indexOf(n)};ol=new WeakSet;nu=function(t=!1){for(let e=0;e<D(this,Xn).length;e++){let n=D(this,Xn)[e];if(!(!n.shouldFlush&&!t)){for(let i of n.written)D(this,al).options.onData?.(n.data.subarray(i.start,i.end),n.start+i.start);D(this,Xn).splice(e--,1)}}};var RT=class extends Hd{constructor(t){super(new Yg({onData:(e,n)=>t.stream.write({type:"write",data:e,position:n}),chunked:!0,chunkSize:t.options?.chunkSize}))}},Id=1e3,IT=["avc","hevc","vp9","av1"],PT=["aac","opus"],LT=2082844800,DT=["strict","offset","cross-track-offset"],Fe,Xe,iu,Wn,dn,sn,qa,Ya,Gd,Ur,Nr,ll,Pd,Kg,Ld,jg,Wd,Qg,Dd,ex,Xd,tx,jh,Ud,Li,ds,qd,nx,cl,su,ru,Yd,$a,ul,Qh,Nd,ix=class{constructor(t){if(st(this,Pd),st(this,Ld),st(this,Wd),st(this,Dd),st(this,Xd),st(this,jh),st(this,Li),st(this,qd),st(this,cl),st(this,ru),st(this,$a),st(this,Qh),st(this,Fe,void 0),st(this,Xe,void 0),st(this,iu,void 0),st(this,Wn,void 0),st(this,dn,null),st(this,sn,null),st(this,qa,Math.floor(Date.now()/1e3)+LT),st(this,Ya,[]),st(this,Gd,1),st(this,Ur,[]),st(this,Nr,[]),st(this,ll,!1),ot(this,Pd,Kg).call(this,t),t.video=rl(t.video),t.audio=rl(t.audio),t.fastStart=rl(t.fastStart),this.target=t.target,rn(this,Fe,{firstTimestampBehavior:"strict",...t}),t.target instanceof Od)rn(this,Xe,new AT(t.target));else if(t.target instanceof Yg)rn(this,Xe,new Hd(t.target));else if(t.target instanceof ET)rn(this,Xe,new RT(t.target));else throw new Error(`Invalid target: ${t.target}`);ot(this,Dd,ex).call(this),ot(this,Ld,jg).call(this)}addVideoChunk(t,e,n,i){if(!(t instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(t.byteLength);t.copyTo(s),this.addVideoChunkRaw(s,t.type,n??t.timestamp,t.duration,e,i)}addVideoChunkRaw(t,e,n,i,s,r){if(!(t instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(ot(this,Qh,Nd).call(this),!D(this,Fe).video)throw new Error("No video track declared.");if(typeof D(this,Fe).fastStart=="object"&&D(this,dn).samples.length===D(this,Fe).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${D(this,Fe).fastStart.expectedVideoChunks}).`);let a=ot(this,jh,Ud).call(this,D(this,dn),t,e,n,i,s,r);if(D(this,Fe).fastStart==="fragmented"&&D(this,sn)){for(;D(this,Nr).length>0&&D(this,Nr)[0].decodeTimestamp<=a.decodeTimestamp;){let o=D(this,Nr).shift();ot(this,Li,ds).call(this,D(this,sn),o)}a.decodeTimestamp<=D(this,sn).lastDecodeTimestamp?ot(this,Li,ds).call(this,D(this,dn),a):D(this,Ur).push(a)}else ot(this,Li,ds).call(this,D(this,dn),a)}addAudioChunk(t,e,n){if(!(t instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(t.byteLength);t.copyTo(i),this.addAudioChunkRaw(i,t.type,n??t.timestamp,t.duration,e)}addAudioChunkRaw(t,e,n,i,s){if(!(t instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(ot(this,Qh,Nd).call(this),!D(this,Fe).audio)throw new Error("No audio track declared.");if(typeof D(this,Fe).fastStart=="object"&&D(this,sn).samples.length===D(this,Fe).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${D(this,Fe).fastStart.expectedAudioChunks}).`);let r=ot(this,jh,Ud).call(this,D(this,sn),t,e,n,i,s);if(D(this,Fe).fastStart==="fragmented"&&D(this,dn)){for(;D(this,Ur).length>0&&D(this,Ur)[0].decodeTimestamp<=r.decodeTimestamp;){let a=D(this,Ur).shift();ot(this,Li,ds).call(this,D(this,dn),a)}r.decodeTimestamp<=D(this,dn).lastDecodeTimestamp?ot(this,Li,ds).call(this,D(this,sn),r):D(this,Nr).push(r)}else ot(this,Li,ds).call(this,D(this,sn),r)}finalize(){if(D(this,ll))throw new Error("Cannot finalize a muxer more than once.");if(D(this,Fe).fastStart==="fragmented"){for(let e of D(this,Ur))ot(this,Li,ds).call(this,D(this,dn),e);for(let e of D(this,Nr))ot(this,Li,ds).call(this,D(this,sn),e);ot(this,ru,Yd).call(this,!1)}else D(this,dn)&&ot(this,cl,su).call(this,D(this,dn)),D(this,sn)&&ot(this,cl,su).call(this,D(this,sn));let t=[D(this,dn),D(this,sn)].filter(Boolean);if(D(this,Fe).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let s=$h(t,D(this,qa)),r=D(this,Xe).measureBox(s);e=D(this,Xe).measureBox(D(this,Wn));let a=D(this,Xe).pos+r+e;for(let o of D(this,Ya)){o.offset=a;for(let{data:l}of o.samples)a+=l.byteLength,e+=l.byteLength}if(a<2**32)break;e>=2**32&&(D(this,Wn).largeSize=!0)}let n=$h(t,D(this,qa));D(this,Xe).writeBox(n),D(this,Wn).size=e,D(this,Xe).writeBox(D(this,Wn));for(let i of D(this,Ya))for(let s of i.samples)D(this,Xe).write(s.data),s.data=null}else if(D(this,Fe).fastStart==="fragmented"){let e=D(this,Xe).pos,n=vT(t);D(this,Xe).writeBox(n);let i=D(this,Xe).pos-e;D(this,Xe).seek(D(this,Xe).pos-4),D(this,Xe).writeU32(i)}else{let e=D(this,Xe).offsets.get(D(this,Wn)),n=D(this,Xe).pos-e;D(this,Wn).size=n,D(this,Wn).largeSize=n>=2**32,D(this,Xe).patchBox(D(this,Wn));let i=$h(t,D(this,qa));if(typeof D(this,Fe).fastStart=="object"){D(this,Xe).seek(D(this,iu)),D(this,Xe).writeBox(i);let s=e-D(this,Xe).pos;D(this,Xe).writeBox(Lw(s))}else D(this,Xe).writeBox(i)}ot(this,$a,ul).call(this),D(this,Xe).finalize(),rn(this,ll,!0)}};Fe=new WeakMap;Xe=new WeakMap;iu=new WeakMap;Wn=new WeakMap;dn=new WeakMap;sn=new WeakMap;qa=new WeakMap;Ya=new WeakMap;Gd=new WeakMap;Ur=new WeakMap;Nr=new WeakMap;ll=new WeakMap;Pd=new WeakSet;Kg=function(t){if(typeof t!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(t.target instanceof au))throw new TypeError("The target must be provided and an instance of Target.");if(t.video){if(!IT.includes(t.video.codec))throw new TypeError(`Unsupported video codec: ${t.video.codec}`);if(!Number.isInteger(t.video.width)||t.video.width<=0)throw new TypeError(`Invalid video width: ${t.video.width}. Must be a positive integer.`);if(!Number.isInteger(t.video.height)||t.video.height<=0)throw new TypeError(`Invalid video height: ${t.video.height}. Must be a positive integer.`);let e=t.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(n=>typeof n!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(t.video.frameRate!==void 0&&(!Number.isInteger(t.video.frameRate)||t.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${t.video.frameRate}. Must be a positive integer.`)}if(t.audio){if(!PT.includes(t.audio.codec))throw new TypeError(`Unsupported audio codec: ${t.audio.codec}`);if(!Number.isInteger(t.audio.numberOfChannels)||t.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${t.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(t.audio.sampleRate)||t.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${t.audio.sampleRate}. Must be a positive integer.`)}if(t.firstTimestampBehavior&&!DT.includes(t.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${t.firstTimestampBehavior}`);if(typeof t.fastStart=="object"){if(t.video){if(t.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(t.fastStart.expectedVideoChunks)||t.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(t.audio){if(t.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(t.fastStart.expectedAudioChunks)||t.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(t.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(t.minFragmentDuration!==void 0&&(!Number.isFinite(t.minFragmentDuration)||t.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};Ld=new WeakSet;jg=function(){if(D(this,Xe).writeBox(Pw({holdsAvc:D(this,Fe).video?.codec==="avc",fragmented:D(this,Fe).fastStart==="fragmented"})),rn(this,iu,D(this,Xe).pos),D(this,Fe).fastStart==="in-memory")rn(this,Wn,bd(!1));else if(D(this,Fe).fastStart!=="fragmented"){if(typeof D(this,Fe).fastStart=="object"){let t=ot(this,Wd,Qg).call(this);D(this,Xe).seek(D(this,Xe).pos+t)}rn(this,Wn,bd(!0)),D(this,Xe).writeBox(D(this,Wn))}ot(this,$a,ul).call(this)};Wd=new WeakSet;Qg=function(){if(typeof D(this,Fe).fastStart!="object")return;let t=0,e=[D(this,Fe).fastStart.expectedVideoChunks,D(this,Fe).fastStart.expectedAudioChunks];for(let n of e)n&&(t+=8*Math.ceil(2/3*n),t+=4*n,t+=12*Math.ceil(2/3*n),t+=4*n,t+=8*n);return t+=4096,t};Dd=new WeakSet;ex=function(){if(D(this,Fe).video&&rn(this,dn,{id:1,info:{type:"video",codec:D(this,Fe).video.codec,width:D(this,Fe).video.width,height:D(this,Fe).video.height,rotation:D(this,Fe).video.rotation??0,decoderConfig:null},timescale:D(this,Fe).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),D(this,Fe).audio&&(rn(this,sn,{id:D(this,Fe).video?2:1,info:{type:"audio",codec:D(this,Fe).audio.codec,numberOfChannels:D(this,Fe).audio.numberOfChannels,sampleRate:D(this,Fe).audio.sampleRate,decoderConfig:null},timescale:D(this,Fe).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),D(this,Fe).audio.codec==="aac")){let t=ot(this,Xd,tx).call(this,2,D(this,Fe).audio.sampleRate,D(this,Fe).audio.numberOfChannels);D(this,sn).info.decoderConfig={codec:D(this,Fe).audio.codec,description:t,numberOfChannels:D(this,Fe).audio.numberOfChannels,sampleRate:D(this,Fe).audio.sampleRate}}};Xd=new WeakSet;tx=function(t,e,n){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),r=n,a="";a+=t.toString(2).padStart(5,"0"),a+=s.toString(2).padStart(4,"0"),s===15&&(a+=e.toString(2).padStart(24,"0")),a+=r.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let l=new Uint8Array(a.length/8);for(let c=0;c<a.length;c+=8)l[c/8]=parseInt(a.slice(c,c+8),2);return l};jh=new WeakSet;Ud=function(t,e,n,i,s,r,a){let o=i/1e6,l=(i-(a??0))/1e6,c=s/1e6,u=ot(this,qd,nx).call(this,o,l,t);return o=u.presentationTimestamp,l=u.decodeTimestamp,r?.decoderConfig&&(t.info.decoderConfig===null?t.info.decoderConfig=r.decoderConfig:Object.assign(t.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:l,duration:c,data:e,size:e.byteLength,type:n,timescaleUnitsToNextSample:Ui(c,t.timescale)}};Li=new WeakSet;ds=function(t,e){D(this,Fe).fastStart!=="fragmented"&&t.samples.push(e);let n=Ui(e.presentationTimestamp-e.decodeTimestamp,t.timescale);if(t.lastTimescaleUnits!==null){let s=Ui(e.decodeTimestamp,t.timescale,!1),r=Math.round(s-t.lastTimescaleUnits);if(t.lastTimescaleUnits+=r,t.lastSample.timescaleUnitsToNextSample=r,D(this,Fe).fastStart!=="fragmented"){let a=eu(t.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=r,a.sampleCount++):a.sampleDelta===r?a.sampleCount++:(a.sampleCount--,t.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let o=eu(t.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===n?o.sampleCount++:t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n})}}else t.lastTimescaleUnits=0,D(this,Fe).fastStart!=="fragmented"&&(t.timeToSampleTable.push({sampleCount:1,sampleDelta:Ui(e.duration,t.timescale)}),t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n}));t.lastSample=e;let i=!1;if(!t.currentChunk)i=!0;else{let s=e.presentationTimestamp-t.currentChunk.startTimestamp;if(D(this,Fe).fastStart==="fragmented"){let r=D(this,dn)??D(this,sn),a=D(this,Fe).minFragmentDuration??1;t===r&&e.type==="key"&&s>=a&&(i=!0,ot(this,ru,Yd).call(this))}else i=s>=.5}i&&(t.currentChunk&&ot(this,cl,su).call(this,t),t.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),t.currentChunk.samples.push(e)};qd=new WeakSet;nx=function(t,e,n){let i=D(this,Fe).firstTimestampBehavior==="strict",s=n.lastDecodeTimestamp===-1;if(i&&s&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(D(this,Fe).firstTimestampBehavior==="offset"||D(this,Fe).firstTimestampBehavior==="cross-track-offset"){n.firstDecodeTimestamp===void 0&&(n.firstDecodeTimestamp=e);let a;D(this,Fe).firstTimestampBehavior==="offset"?a=n.firstDecodeTimestamp:a=Math.min(D(this,dn)?.firstDecodeTimestamp??1/0,D(this,sn)?.firstDecodeTimestamp??1/0),e-=a,t-=a}if(e<n.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${n.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return n.lastDecodeTimestamp=e,{presentationTimestamp:t,decodeTimestamp:e}};cl=new WeakSet;su=function(t){if(D(this,Fe).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(t.currentChunk){if(t.finalizedChunks.push(t.currentChunk),D(this,Ya).push(t.currentChunk),(t.compactlyCodedChunkTable.length===0||eu(t.compactlyCodedChunkTable).samplesPerChunk!==t.currentChunk.samples.length)&&t.compactlyCodedChunkTable.push({firstChunk:t.finalizedChunks.length,samplesPerChunk:t.currentChunk.samples.length}),D(this,Fe).fastStart==="in-memory"){t.currentChunk.offset=0;return}t.currentChunk.offset=D(this,Xe).pos;for(let e of t.currentChunk.samples)D(this,Xe).write(e.data),e.data=null;ot(this,$a,ul).call(this)}};ru=new WeakSet;Yd=function(t=!0){if(D(this,Fe).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[D(this,dn),D(this,sn)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let n=Cw(this,Gd)._++;if(n===1){let o=$h(e,D(this,qa),!0);D(this,Xe).writeBox(o)}let i=D(this,Xe).pos,s=Vg(n,e);D(this,Xe).writeBox(s);{let o=bd(!1),l=0;for(let u of e)for(let d of u.currentChunk.samples)l+=d.size;let c=D(this,Xe).measureBox(o)+l;c>=2**32&&(o.largeSize=!0,c=D(this,Xe).measureBox(o)+l),o.size=c,D(this,Xe).writeBox(o)}for(let o of e){o.currentChunk.offset=D(this,Xe).pos,o.currentChunk.moofOffset=i;for(let l of o.currentChunk.samples)D(this,Xe).write(l.data),l.data=null}let r=D(this,Xe).pos;D(this,Xe).seek(D(this,Xe).offsets.get(s));let a=Vg(n,e);D(this,Xe).writeBox(a),D(this,Xe).seek(r);for(let o of e)o.finalizedChunks.push(o.currentChunk),D(this,Ya).push(o.currentChunk),o.currentChunk=null;t&&ot(this,$a,ul).call(this)};$a=new WeakSet;ul=function(){D(this,Xe)instanceof Hd&&D(this,Xe).flush()};Qh=new WeakSet;Nd=function(){if(D(this,ll))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var cu={};_v(cu,{createMixer:()=>ou,init:()=>Zd,mix:()=>gs,mute:()=>lu,sound:()=>ms});function ou(t){let e=0,n=()=>t?e:i.currentTime,i,s,r,a,o,l,c,u=0,d=0,f=!1;function h(){if(i){i.resume();return}try{i=t||new AudioContext,s=i.createGain();let v=i.createDynamicsCompressor();s.connect(v),v.connect(i.destination),s.gain.value=.52,r=i.createGain(),r.gain.value=0,r.connect(s),a=[1,1.008,2.01,3.98].map((S,E)=>{let A=i.createOscillator(),I=i.createGain();return I.gain.value=[.21,.1,.047,.02][E],A.type=E?"sine":"triangle",A.connect(I),I.connect(r),A.start(),A});let y=i.createBuffer(1,i.sampleRate*2,i.sampleRate),_=y.getChannelData(0);for(let S=0;S<_.length;S++)_[S]=Math.random()*2-1;l=i.createBufferSource(),l.buffer=y,l.loop=!0,c=i.createBiquadFilter(),o=i.createGain(),l.connect(c),c.connect(o),o.connect(s),o.gain.value=0,l.start()}catch{i=null}}function p(v,y,_,S,E="sine",A=n()){let I=E==="noise"?i.createBufferSource():i.createOscillator(),T=i.createGain();E==="noise"?I.buffer=l.buffer:(I.type=E,I.frequency.setValueAtTime(v,A),I.frequency.exponentialRampToValueAtTime(y,A+_)),T.gain.setValueAtTime(1e-4,A),T.gain.exponentialRampToValueAtTime(S,A+.009),T.gain.exponentialRampToValueAtTime(1e-4,A+_),I.connect(T),T.connect(s),I.start(A),I.stop(A+_+.01)}function x(v){if(i){if(v==="bump"||v==="ceiling"){p(196,37,.28,.46,"triangle"),p(0,0,.19,.28,"noise"),p(690,91,.125,.11,"sawtooth");return}if(v==="graze"){p(0,0,.17,.12,"noise"),p(1020,174,.22,.076,"triangle");return}if(v==="hit"||v==="crash"||v==="land")p(124,29,.46,.39,"triangle"),p(0,0,v==="crash"?.73:.24,.23,"noise");else if(v==="pad"||v==="pass")p(330,1320,.39,.17),p(660,1980,.52,.064);else if(v==="go"||v==="win")for(let y=0;y<3;y++)p([440,660,880][y],880,.52,.2,"sine",n()+.072*y);else p(v==="tick"?440:770,v==="tick"?440:500,.19,.16)}}function g(v){i&&s.gain.setTargetAtTime(v?0:.52,n(),.025)}function m(v,y=!1){if(!i)return;let _=n(),S=v?.focus||v?.me,E=S?S.speed/(v.arena?v.classic?42:57:100):0,A=S?.alive&&!y&&!v.broadcast;if(r.gain.setTargetAtTime(A?.29+.52*E:0,_,.07),o.gain.setTargetAtTime(A?.24*E*E:0,_,.09),c.frequency.setTargetAtTime(420+E*1260,_,.11),a.forEach((I,T)=>I.frequency.setTargetAtTime((57+E*147+(S?.boost?28:0)+Math.sin(_*6)*1.34)*[1,1.008,2.01,3.98][T],_,.04)),!S){f=!1;return}for(f||(u=0,d=_,f=!0),d<_&&(d=_);d<_+.12;){let I=u%16,T=[55,55,43.654,48.999][(u>>4)%4];if(I%4===0&&p(133,34,.34,.47,"sine",d),I%8===4&&p(0,0,.2,.11,"noise",d),I%2===0&&p(0,0,.052,.045,"noise",d),(I%4===2||I===7||I===13)&&p(T,T,.31,.29,"triangle",d),u>=32&&I%2===1){let M=T*[4,6,8,12,8,6,8,6][I>>1];p(M,M,.33,.045,"triangle",d)}d+=60/132/4,u++}}return{init:h,sound:x,mix:m,mute:g,at(v){e=v}}}var{init:Zd,sound:ms,mix:gs,mute:lu}=ou();var sx=()=>new Promise(t=>setTimeout(t,0)),fl=48e3,$d=1;async function UT(){if(!(!globalThis.AudioEncoder||!globalThis.OfflineAudioContext))for(let t of["mp4a.40.2","opus"]){let e={codec:t,sampleRate:fl,numberOfChannels:$d,bitrate:128e3};if((await AudioEncoder.isConfigSupported(e).catch(()=>null))?.supported)return e}}async function NT(t,e,n,i){let s=(await t.startRendering()).getChannelData(0),r=e.codec==="opus"?960:1024,a,o=new AudioEncoder({output:(l,c)=>{try{n.addAudioChunk(l,c)}catch(u){a=u}},error:l=>a=l});try{o.configure(e);for(let l=0;l<s.length;l+=r){i.throwIfAborted();let c=s.subarray(l,l+r),u=new AudioData({format:"f32",numberOfFrames:c.length,numberOfChannels:$d,sampleRate:fl,data:c,timestamp:Math.round(l*1e6/fl)});try{o.encode(u)}finally{u.close()}for(;o.encodeQueueSize>=48;)await sx(),i.throwIfAborted();if(a)throw a}if(await o.flush(),a)throw a}finally{o.state!=="closed"&&o.close()}}async function rx(t,e,n,i,s,r){let a=t.width,o=t.height,l={codec:"avc1.64002a",width:a,height:o,bitrate:22e6,framerate:60,latencyMode:"realtime",avc:{format:"avc"}};if(!globalThis.VideoEncoder||!(await VideoEncoder.isConfigSupported(l)).supported)throw new Error("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u7F16\u7801 H.264\uFF0C\u8BF7\u7528\u652F\u6301\u786C\u4EF6\u52A0\u901F\u7684 Edge \u6216 Chrome \u6253\u5F00\u6E38\u620F\u3002");let c=r?null:await UT(),u=c&&new OfflineAudioContext(1,e*800,fl),d=u&&ou(u);d?.init();let f=new Od,h=new ix({target:f,video:{codec:"avc",width:a,height:o,frameRate:60},audio:c?{codec:c.codec==="opus"?"opus":"aac",sampleRate:fl,numberOfChannels:$d}:void 0,fastStart:"in-memory",firstTimestampBehavior:"offset"}),p,x=0,g=new VideoEncoder({output:(m,v)=>{try{h.addVideoChunk(m,v),x++}catch(y){p=y}},error:m=>p=m});try{g.configure(l);for(let m=0;m<e;m++){s.throwIfAborted(),d?.at(m/60),n(m,d);let v=new VideoFrame(t,{timestamp:Math.round(m*1e6/60),duration:Math.round(1e6/60)});try{g.encode(v,{keyFrame:m%60===0})}finally{v.close()}if((g.encodeQueueSize>=6||m%60===59)&&await g.flush(),m%8===0&&(i(Math.floor(m*98/e)),await sx()),p)throw p}if(await g.flush(),p)throw p;if(x!==e)throw new Error("\u89C6\u9891\u7F16\u7801\u65F6\u4E22\u5E27\uFF0C\u8BF7\u5173\u95ED\u5176\u4ED6\u89C6\u9891\u5E94\u7528\u540E\u91CD\u8BD5\u3002")}finally{g.state!=="closed"&&g.close()}return i(99),c&&await NT(u,c,h,s),s.throwIfAborted(),h.finalize(),{blob:new Blob([f.buffer],{type:"video/mp4"}),sound:!!c}}var an=t=>document.getElementById(t),zT=()=>new Promise(t=>setTimeout(t,0));function ax(t,e,n){let i=an("cinema"),s=an("footage"),r=an("moments"),a=an("saveMovie"),o=an("playClip"),l=an("clipSpeed"),c=an("exportClip"),u=an("clipInfo"),d=s.getContext("2d",{alpha:!1}),f,h,p,x,g=!0,m=!1,v=!1,y=!1,_=0;function S(){x&&URL.revokeObjectURL(x),x=null,a.hidden=!0,a.removeAttribute("href")}function E(){p?.abort(),cancelAnimationFrame(_),gs(null),S()}function A(){if(y)return T();v=!v,o.textContent=v?"\u7EE7\u7EED":"\u6682\u505C",v&&gs(null)}function I(b){an("watchFull").disabled=m,o.disabled=b||m,l.disabled=an("restartClip").disabled=m,c.textContent=m?"\u53D6\u6D88\u5BFC\u51FA":"\u5BFC\u51FA MP4";for(let U of r.children)U.disabled=m}async function T(b=!1){E(),p=new AbortController;let{signal:U}=p,{reel:k,dye:F}=f;v=y=!1,m=b,I(!0),o.textContent="\u6682\u505C",l.textContent=g?"\u91CD\u70B9\u6162\u653E":"\u5168\u7A0B\u539F\u901F",u.textContent="\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u2026";let O=h,B=kg(O,g),W=[...O.ids,O.target],q=null,K=(Y,Q,fe)=>{ne.stepN<O.start||!fe||(["crash","bump","graze","hit","ceiling"].includes(Q)&&t.explode(fe,Q==="crash"?140:Q==="graze"?21:43),W.includes(fe.i)&&q?.sound(Q))},ne=k.restore(K),me=Zh(O,ne),se="1080p  /  60 FPS\u3000\xB7\u3000"+(B.length/60).toFixed(1)+" \u79D2",Ee=Y=>{U.aborted||(gs(null),m=!1,y=!0,o.textContent="\u91CD\u64AD",u.textContent=Y,I(!1))},we=Y=>Ee("\u672A\u5B8C\u6210\u3000"+Y.message);try{let Q=function(Ye,P){let je=B[Ye];for(q=P;ne.stepN<je.tick;){if(ne.over)throw new Error("\u56DE\u653E\u4E0E\u539F\u5C40\u4E0D\u4E00\u81F4");ne.step(1/120,null),me.update(),t.track(ne)}P?.mix(ne,!0),t.render(ne,Math.max(1,ne.stepN-Y)/120,2,ne.time,me.direct),Y=ne.stepN,Bg(d,an("world"),O,ne,je,e,F)},nt=function(Ye){if(!U.aborted){if(!v&&!document.hidden){fe+=Ce===null?0:Math.min(100,Ye-Ce);let P=Math.min(B.length-1,Math.floor(fe*.06));if(P!==Se){try{Q(P,cu)}catch(je){we(je);return}Se=P}if(P===B.length-1){Ee(se);return}}Ce=Ye,_=requestAnimationFrame(nt)}};for(t.reset(),d.fillStyle="#06101b",d.fillRect(0,0,s.width,s.height);ne.stepN<O.start;){let Ye=performance.now()+15;for(;ne.stepN<O.start&&performance.now()<Ye;){if(ne.over)throw new Error("\u56DE\u653E\u63D0\u524D\u7ED3\u675F");ne.step(1/120,null)}u.textContent="\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u3000"+Math.round(100*ne.stepN/O.start)+"%",await zT(),U.throwIfAborted()}me.update();let Y=ne.stepN;if(b){let Ye=je=>u.textContent="\u6B63\u5728\u5BFC\u51FA MP4\u3000"+je+"%",P=await rx(s,B.length,Q,Ye,U,n());U.throwIfAborted(),a.href=x=URL.createObjectURL(P.blob),a.download="RIFT-"+ne.seed+"-"+O.title.replaceAll(" \xB7 ","-")+"-"+Math.floor(O.start/120)+"s-"+(g?"\u6162\u653E":"\u539F\u901F")+".mp4",a.hidden=!1,Ee("\u5DF2\u751F\u6210 "+(P.blob.size/1048576).toFixed(1)+" MB"+(P.sound?"":" \xB7 \u65E0\u58F0")),a.click();return}I(!1),u.textContent=se;let fe=0,Ce=null,Se=-1;_=requestAnimationFrame(nt)}catch(Y){we(Y)}}function M(b,U,k,F,O){if(!(i.open||!k.length)){f={reel:U,dye:F,fullMatch:O},an("filmTitle").textContent=O?ss[b.mode]+" \xB7 \u7CBE\u5F69\u56DE\u653E":"\u7CBE\u5F69\u56DE\u653E",an("watchFull").hidden=!O,an("exitCinema").textContent=O?"\u8FD4\u56DE\u8F66\u5E93\u3000ESC":"\u8FD4\u56DE\u7ED3\u7B97\u3000ESC",r.replaceChildren(),an("matchNo").textContent="#"+b.seed+"\u3000/\u3000"+k.length+" \u6BB5";for(let B of k){let W=document.createElement("button"),q=document.createElement("time"),K=document.createElement("strong"),ne=document.createElement("span");q.textContent=e(B.start/120).slice(0,5)+" \u2013 "+e(Math.ceil(B.end/120)).slice(0,5),K.textContent=B.title,ne.textContent=Og(B,b),W.append(q,K,ne),W.onclick=()=>{for(let me of r.children)me.setAttribute("aria-pressed",String(me===W));h=B,T()},r.append(W)}i.showModal(),t.film(!0),r.firstChild.click()}}o.onclick=A,c.onclick=()=>T(!m),l.onclick=()=>{g=!g,T()},an("restartClip").onclick=()=>T();function R(){E(),i.close(),t.film(!1),t.reset(),r.replaceChildren(),f=h=null}return i.oncancel=b=>{b.preventDefault(),R()},an("watchFull").onclick=()=>{let b=f.fullMatch;R(),b()},an("exitCinema").onclick=R,{open:M,visible:()=>i.open}}function ox(t){let e=Fg(t),n=t.bikes.map(()=>[]),i=1/30,s=0,r=0;function a(){e.sample();let o=t.time+1e-6>=s;if(!(!o&&!t.over&&r===t.left)){o&&(s=t.time+i),r=t.left;for(let l of t.bikes){let c=n[l.i];c.at(-1)?.out||!o&&!t.over&&l.alive||c.push({t:t.time,x:l.x,z:l.z,y:l.y,out:!l.alive})}if(n.some(l=>l.length>=12e3)){i*=2;for(let l=0;l<n.length;l++)n[l]=n[l].filter((c,u,d)=>!(u%2)||u===d.length-1)}}}return a(),{sample:a,tracks:n,reel:e}}function hu(t,e){let n=0,i=t.length;for(;n<i;){let s=n+i>>1;t[s].t<=e+1e-6?n=s+1:i=s}return n}function Jd(t){if(!t.alive)return"\u5DF2\u51FA\u5C40";if(t.task?.active){let e={leap:"\u7A7A\u4E2D\u622A\u51FB",landing:"\u5C01\u5835\u843D\u70B9",wait:"\u7B49\u5F85\u63A5\u5E94",cover:"\u9884\u5224\u8DF3\u8DC3"};if(e[t.task.phase])return e[t.task.phase]}return Gh[t.role]?.[0]||"\u5F85\u547D"}function lx(t){for(let e=1;e<=t.bikes.length;e++){let n=t.bikes[(t.focus.i+e)%t.bikes.length];if(n.alive){t.focus=n;return}}}function cx(t,e,n){return t.bikes.filter(i=>i.team!==e.team&&i.killer===e.i&&i.deadAt<=n+1e-6).length}var _t=t=>document.getElementById(t),uu=t=>String(t.i+1).padStart(2,"0"),hx=t=>t.name.replace("\u2726 ",""),zi=(t,e)=>{t.textContent!==e&&(t.textContent=e)},ux=(t,e)=>{let n=document.createElement("button");return n.textContent=t,n.onclick=()=>{e(),n.blur()},n};function fx(t){let e=_t("board"),n=_t("plot"),i=n.getContext("2d"),s,r,a,o,l,c,u,d,f,h,p,x,g,m=()=>!e.hidden;function v(M){p=p===M?-1:M,x=-1,a&&p>=0&&s.bikes[p].alive&&(s.directed=!1,s.focus=s.bikes[p]),I()}n.onclick=M=>{let R=n.getBoundingClientRect(),b=Math.min(R.width,R.height),U=(M.clientX-R.left-R.width/2)*1e3/b+500,k=(M.clientY-R.top-R.height/2)*1e3/b+500,F=h.findLast(O=>Math.hypot(O.x-U,O.z-k)<24);F&&v(F.i)};function y(){o=!o,!a&&o&&l>=s.time&&(l=0),I()}_t("boardPause").onclick=y,_t("exitBoard").onclick=S,_t("entire").onclick=()=>{o=!1,l=s.time,I()},_t("timeline").oninput=M=>{l=+M.target.value,o=!1,I()};function _(M,R,b,U){s=M,r=R,a=b,g=document.activeElement,e.hidden=!1,_t("hud").inert=_t("layer").inert=!0,_t("exitBoard").focus(),o=a,p=x=-1,l=s.time,c=-1,f=F=>F.team===0?U:F.dye,zi(_t("boardTitle"),a?"\u5B9E\u65F6\u6218\u672F":"\u672C\u5C40\u8DEF\u7EBF\u56FE"),zi(_t("boardMode"),ss[s.mode]+"\u3000/\u3000#"+s.seed),zi(_t("jobTitle"),a?"\u5F53\u524D\u5206\u5DE5":"\u5B58\u6D3B\u65F6\u95F4"),zi(_t("targetTitle"),a?"\u9501\u5B9A\u76EE\u6807":"\u5C01\u9501\u6570"),_t("scrub").hidden=a,_t("timeline").max=s.time,_t("timeline").step="any",_t("boardMeta").hidden=!a,_t("legend").innerHTML=a?"<span><b>\u2501</b>\u8FD1 3 \u79D2</span><span><b>\u2504\u27A4</b>\u9884\u8BA1 2 \u79D2</span><span><b>\u25CE</b>\u9009\u4E2D\u76EE\u6807</span>":"<span><b>\u25CB</b>\u8D77\u70B9</span><span><b>\xD7</b>\u51FA\u5C40</span><span><b>\u25CF</b>\u5F53\u524D\u4F4D\u7F6E</span>";let k=[[-1,"\u5168\u573A"]];!a&&!s.broadcast&&k.push([-2,"\u4E2A\u4EBA"]),s.mode!==2&&s.squads.forEach((F,O)=>k.push([O,s.mode===1?["\u72EC\u884C","\u8FFD\u51FB\u961F"][O]:["A \u961F","B \u961F","C \u961F","D \u961F"][O]])),d=k.map(([F,O])=>{let B=ux(O,()=>{p=F===-2?0:-1,x=F<0?-1:F,I()});if(F>=0){let W=document.createElement("i");W.style.color=f(s.squads[F][0]),B.prepend(W)}return{id:F,el:B}}),_t("teams").replaceChildren(...d.map(F=>F.el)),u=s.bikes.map(F=>{let O=ux("",()=>v(F.i));O.className="rider",O.style.setProperty("--ink",f(F)),O.innerHTML="<b></b><strong></strong><span></span><em></em>";let[B,W,q,K]=O.children;return B.textContent=uu(F),W.textContent=F.name,{el:O,role:q,target:K}}),_t("roster").replaceChildren(...u.map(F=>F.el)),I()}function S(){m()&&(e.hidden=!0,_t("hud").inert=_t("layer").inert=!1,g?.isConnected&&g.focus(),s=r=g=f=null)}function E(M){m()&&(a?l=s.time:o&&(l=Math.min(s.time,l+M*2),l>=s.time&&(o=!1)),(Math.abs(l-c)>=.08||l!==c&&(!o||s.over))&&I())}function A(M){if(!m())return!1;if(M.code==="Tab"){let R=[...e.querySelectorAll("button,input")].filter(U=>!U.closest("[hidden]")),b=R.indexOf(document.activeElement);R[(b+(M.shiftKey?-1:1)+R.length)%R.length].focus()}else{if(M.code==="Enter"&&document.activeElement?.tagName==="BUTTON")return!0;if(M.code.startsWith("Arrow")&&M.target===_t("timeline"))return!0;M.repeat||(["Escape","KeyZ","KeyL"].includes(M.code)&&S(),["Space","KeyP"].includes(M.code)&&y())}return M.preventDefault(),!0}function I(){c=l,zi(_t("boardTime"),t(l)),zi(_t("boardPause"),a?o?"\u6682\u505C":"\u7EE7\u7EED":o?"\u6682\u505C":"\u56DE\u653E \xD72"),a||(_t("timeline").value=l),zi(_t("boardMeta"),(o?"LIVE":"HOLD")+"\u3000/\u3000"+s.left+" \u8F86\u5B58\u6D3B");for(let{id:F,el:O}of d)O.setAttribute("aria-pressed",String(F===-2?p===0:p<0&&x===F));a&&p>=0&&!s.bikes[p].alive&&(p=-1);let M=s.bikes[p],R=a&&M?.alive&&M.target?.alive?M.target:null,b=F=>R&&F.alive&&F.team===M.team&&F.target===R,U=F=>p>=0?F===M||b(F):x<0||F.team===x;for(let F of s.bikes){let{el:O,role:B,target:W}=u[F.i],q=a&&F.alive&&F.target?.alive?F.target:null;O.hidden=x>=0&&F.team!==x,O.disabled=a&&!F.alive,O.classList.toggle("linked",!!b(F)),O.classList.toggle("out",!F.alive&&(a||l>=F.deadAt)),O.setAttribute("aria-pressed",String(F===M)),zi(B,a?Jd(F):t(Math.min(l,F.deadAt??l))),zi(W,a?q?"\u2192 "+hx(q):"\u2014":String(cx(s,F,l))),O.style.setProperty("--to",q?f(q):"#b2c4d5")}let k=M&&r.tracks[M.i];zi(_t("boardHint"),M?uu(M)+" "+M.name+"\u3000"+(a?M.alive?Jd(M)+"\u3000"+Math.round(M.y)+" m"+(R?"\u3000\u2192 "+uu(R)+" "+hx(R)+"\u3000\xB7\u3000"+s.bikes.filter(b).length+" \u4EBA\u534F\u540C":""):"\u5DF2\u51FA\u5C40":(M.deadAt<=l?"\u5DF2\u51FA\u5C40":"\u5B58\u6D3B")+"\u3000\xB7\u3000\u9AD8\u5EA6 "+k[hu(k,l)-1].y.toFixed(1)+" m\u3000\xB7\u3000\u518D\u6B21\u70B9\u51FB\u663E\u793A\u5168\u573A"):a?"\u70B9\u9009\u8F66\u624B\u8DDF\u968F\uFF0C\u7A81\u51FA\u663E\u793A\u5171\u540C\u56F4\u5835\u7684\u961F\u53CB\u4E0E\u76EE\u6807":"\u70B9\u9009\u8F66\u624B\u67E5\u770B\u4E2A\u4EBA\u8DEF\u7EBF\uFF0C\u62D6\u52A8\u65F6\u95F4\u8F74\u56DE\u770B\u672C\u5C40"),T(U,R)}function T(M,R){let b=i,U=444/(s.district?Gt:156),k=q=>500+q*U;b.setTransform(n.width/1e3,0,0,n.height/1e3,0,0),b.clearRect(0,0,1e3,1e3),b.lineJoin=b.lineCap="round",b.beginPath(),b.roundRect(56,56,888,888,s.district?At*U:0),b.fillStyle="#081727",b.fill(),b.strokeStyle="#6999b4",b.lineWidth=2,b.stroke(),b.save(),b.clip(),b.lineWidth=1,b.strokeStyle="#213449";for(let q=1;q<16;q++){let K=56+q*55.5;b.beginPath(),b.moveTo(K,56),b.lineTo(K,944),b.moveTo(56,K),b.lineTo(944,K),b.stroke()}for(let q of s.district?In:yn){if(q.code==="BASE"||q.road)continue;let K=q.axis?"#c5ed76":Math.max(q.h,q.end)>20?"#b497ff":"#55eaca";b.fillStyle=K+"12",b.strokeStyle=K+"42";let ne=[k(q.x0),k(q.z0),(q.x1-q.x0)*U,(q.z1-q.z0)*U];b.fillRect(...ne),b.strokeRect(...ne)}b.restore();function F(q,K,ne,me,se,Ee=[]){if(!(ne-K<2)){b.setLineDash(Ee),b.strokeStyle=me,b.lineWidth=se,b.beginPath();for(let we=K;we<ne;we++){let Y=q[we];b.lineTo(k(Y.x),k(Y.z))}b.stroke(),b.setLineDash([])}}function O(q,K,ne,me,se){b.strokeStyle=me,b.lineWidth=se,b.beginPath(),b.arc(q,K,ne,0,Math.PI*2),b.stroke()}let B=[];for(let q of s.bikes){let K=r.tracks[q.i],ne=hu(K,l);if(!ne)continue;let me=M(q),se=f(q),Ee=a?q:K[ne-1];if(!me&&!a||a&&!q.alive)continue;let we=p===q.i||!a&&!s.broadcast&&p<0&&q.i===0;if(b.globalAlpha=me?we?1:a?.6:.72:.11,a||O(k(K[0].x),k(K[0].z),7,se,3),F(K,a?hu(K,l-3):0,ne,se,we?5:3),a&&(me||q===R)){let Y=tl(q,s);if(b.globalAlpha=me?1:.65,F(Y,0,Y.length,se,we?5:3.7,[9,8]),Y.length>1){let Q=Y.at(-1),fe=Y.at(-2);b.save(),b.translate(k(Q.x),k(Q.z)),b.rotate(Math.atan2(Q.z-fe.z,Q.x-fe.x)),b.fillStyle=se,b.beginPath(),b.moveTo(4,0),b.lineTo(-11,-7),b.lineTo(-9,0),b.lineTo(-11,7),b.fill(),b.restore()}}b.globalAlpha=1,B.push({i:q.i,x:k(Ee.x),z:k(Ee.z),color:se,active:me||q===R,out:!a&&Ee.out})}R&&O(k(R.x),k(R.z),17,"#ffe990",3),h=[...B];let W=[];for(let q of B){let{x:K,z:ne,color:me,i:se}=q;if(b.globalAlpha=q.active?1:.27,b.fillStyle=me,b.strokeStyle="#08121c",b.lineWidth=2.5,b.beginPath(),q.out?(b.moveTo(K-7,ne-7),b.lineTo(K+7,ne+7),b.moveTo(K-7,ne+7),b.lineTo(K+7,ne-7),b.strokeStyle=me,b.lineWidth=4):(b.arc(K,ne,7,0,Math.PI*2),b.fill()),b.stroke(),!q.active)continue;let Ee,we;for(let Y=0;Y<48;Y++){let Q=Y*2.4-.8,fe=32+Math.floor(Y/8)*28;if(Ee=te(K+Math.cos(Q)*fe,24,976),we=te(ne+Math.sin(Q)*fe,20,980),W.every(Ce=>Math.abs(Ce.x-Ee)>46||Math.abs(Ce.z-we)>33)&&B.every(Ce=>Math.abs(Ce.x-Ee)>28||Math.abs(Ce.z-we)>22))break}W.push({x:Ee,z:we,i:se}),b.strokeStyle=me,b.lineWidth=1.5,b.beginPath(),b.moveTo(K,ne),b.lineTo(Ee,we),b.stroke(),b.fillStyle=p===se?me:"#051221",b.beginPath(),b.roundRect(Ee-20,we-14,40,28,5),b.fill(),b.stroke(),b.fillStyle=p===se?"#051221":me,b.font="bold 21px Menlo,monospace",b.textAlign="center",b.textBaseline="middle",b.fillText(uu(s.bikes[se]),Ee,we+1)}h.push(...W),b.globalAlpha=1}return{open:_,close:S,visible:m,tick:E,key:A,paused:()=>m()&&a&&!o}}var dx=globalThis.riftData["best-team"];var px=globalThis.riftData["best-hunt"];var mx=globalThis.riftData["best-solo"];var Kd=globalThis.riftData["team-3"];var jd=[[0,0,2],[19,0,1],[31,1,2],[39,1,1],[43.6,6,1],[48,3,2],[54,3,1,"ONYX \u7D27\u8FFD YUKI"],[55.6,0,1,"APEX \u4ECE\u4FA7\u9762\u5207\u5165"],[57.5,0,.5,"\u4E24\u7FFC\u5939\u51FB\u3000\xB7\u3000APEX \u8D34\u9632\uFF0CONYX \u6A2A\u5207"],[60.5,0,1],[66.4,0,1,"ONYX \u62A2\u5230\u524D\u65B9"],[68.85,0,.5,"YUKI \u8D77\u8DF3\u7A81\u56F4"],[69.5,0,.25,"ONYX \u8D77\u8DF3\u622A\u51FB"],[70.4,3,1],[72,3,4],[89,10,4],[108,10,1],[114,4,2],[121,4,1],[124.65,8,4],[151,1,2],[158,1,4],[180,10,4],[201,10,1],[207.5,8,4],[232,8,1,"\u4E8C\u5BF9\u4E00\u3000\xB7\u3000ARC \u4E0E ECHO \u8FFD\u51FB RAI"],[239.5,8,.5,"ARC \u6A2A\u5207\u5C01\u8DEF"]];function gx(t){let e=jd.length-1;for(;e&&t<jd[e][0];)e--;return jd[e]}function xx(t,e){let n=t.time,i=n>=56.75&&n<61,s=n>=66.4&&n<70.4;if(!i&&!s)return;let[r,,,a,,o]=t.bikes,l=new ee().copy(r.p).add(a.p).add(o.p).multiplyScalar(1/3);l.y+=1.15;let c=te((n-67.7)/1.1,0,1),u=c*c*(3-2*c),d=i?new ee(-10,23,16):new ee(-27+u*10,18-u*7,-6);e.up.set(0,1,0),e.position.copy(l).add(d),e.lookAt(l);let f=e.quaternion.clone().invert(),h=Math.tan(Math.PI/6),p=0;for(let x of[r,a,o]){let g=x.p.clone().sub(e.position).applyQuaternion(f),m=Math.max((Math.abs(g.x)+2.5)/e.aspect,Math.abs(g.y)+2.5);p=Math.max(p,g.z+m/(.8*h))}e.position.addScaledVector(d.normalize(),p),e.fov=60}var dl=[dx,px,mx],fu=["team","hunt","solo"],Qd=Kd;function ep(t,e){let n=Ba(!0,e,t.seed,t.mode??0);return n.broadcast=!0,n.me.name="APEX",n.replay=Ph(t),n}function vx(t,e){if(e===Kd)return{jump:6480,at:()=>gx(t.time),lens:d=>xx(t,d),update:()=>{}};let n=e.clips,i=e.results.map(([d,f],h)=>({attacker:d,tick:f,victim:h})).filter(d=>d.tick>0).sort((d,f)=>d.tick-f.tick),s=e.results.findIndex(([,d])=>d===0),r,a,o=-1;function l(){return n.find(d=>t.stepN>=d.start&&t.stepN<=d.end)}function c(){let d=l();if(d){let v=d.marks.some(_=>_.at-t.stepN<=132&&_.at-t.stepN>=-48)||d.chain&&Math.abs(t.stepN-d.first)<125,y=[d.target,...d.ids].find(_=>t.bikes[_].alive)??t.focus.i;return[d.start/120,y,v?.5:1,Ed(d,t.stepN)]}let f=i.find(v=>v.tick>=t.stepN),h=f?f.tick-t.stepN:1/0,p=f&&h<600,x=t.mode===1?0:s,g=p?f.victim:x,m=h<100?.5:p?1:h<1440?2:4;return[t.time,t.bikes[g]?.alive?g:t.focus.i,m]}function u(){let d=l();(d!==r||t.stepN-o>1)&&(r=d,a=d?Zh(d,t):null),o=t.stepN,a?.update(!1)}return{cutaway:!0,jump:n[0].start,at:c,update:u,get lens(){return a?.direct}}}var yx=globalThis.riftData.road;var _x=globalThis.riftData.mid;var Mx=globalThis.riftData.far;var Sx=globalThis.riftData.strix;var Nn=t=>new $e(t).convertLinearToSRGB(),tp={value:0},np={value:-2e3},ip={value:2e3},sp={value:0},FT={value:new ee(.93,.158,-.52).normalize()},du={value:new ee},gi={value:Nn(rs[0])},pu={value:0},wx=`
varying vec3 wp,vn;varying vec2 st;
uniform vec3 sun,player,paint;
uniform float time,night,cutY,filmY;
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
vec3 mist(vec3 c){
 vec3 d=wp-cameraPosition;float l=length(d);float h=pow(max(0.,dot(normalize(d),sun)),5.);
 vec3 fog=mix(vec3(.33,.51,.64),vec3(1.,.61,.39),h);
 fog=mix(fog,vec3(.068,.147,.258),night);return mix(c,fog,1.-exp(-.00195*max(0.,l-26.)-.017*max(0.,-wp.y-6.))); }
`;function _n(t,e={},n={},i="",s=""){return new on({uniforms:{time:sp,night:tp,cutY:np,filmY:ip,sun:FT,player:du,paint:gi,...n},vertexShader:wx+s+"void main(){wp=(modelMatrix*vec4(position,1)).xyz;vn=mat3(modelMatrix)*normal;st=uv;"+i+"gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:wx+s.replace(/attribute [^;]+;/g,"")+t.replace(/void main\(\)\s*\{/,"void main(){if(wp.y<cutY)discard;"),...e})}function Un(t,e,n){let i=new Ot(e,n);return t.add(i),i}function Ax(t){let e=Un(t,new Lo(1600,48,32),_n(`
 void main(){
 vec3 d=normalize(wp-cameraPosition);float y=max(.001,d.y),s=length(d-sun),w=exp(-s*2.7);
 vec3 c=mix(vec3(.66,.81,.88),vec3(.11,.23,.39),smoothstep(.0,.56,y));
 c=mix(c,vec3(.025,.055,.16),smoothstep(.47,1.,y));
 c=mix(c,vec3(1.,.53,.34),min(1.,w*1.6+.17*exp(-7.*y)));
 vec2 q=d.xz/(y+.043)*vec2(1.,5.);
 float n=noise(q*2.+time*.008)*.58+noise(q*5.)*.26+noise(q*12.)*.13+noise(q*27.)*.03;
 c+=smoothstep(.38,.72,n)*vec3(.21,.16,.12)*(1.-smoothstep(.02,.66,y));
 c+=vec3(.22,.225,.13)*exp(-s*4.)+vec3(.1,.13,.06)*exp(-s*9.);
 float r=.118;
 c=mix(c,vec3(1.42,1.26,.94),1.-smoothstep(r-.0007,r+.0007,s));
 c+=vec3(1.,.82,.46)*(.4*exp(-abs(s-r*1.21)*650.)+.16*exp(-abs(s-r*1.26)*900.));
 float stars=hash(floor(d.xz*1034.));c+=step(.998,stars)*smoothstep(.25,.68,y)*.6;

 if(night>.5){
  vec3 moon=normalize(vec3(.27,.315,-1.));float a=distance(d,moon);
  c=mix(vec3(.012,.019,.075),vec3(.043,.235,.41),exp(-5.*y));
  c+=vec3(.19,.07,.29)*n*n+vec3(.14,.28,.49)*exp(-abs(a-.13)*6.);
  c+=vec3(.24,.68,.95)*exp(-abs(a-.13)*67.);
  c+=step(.9982,stars)*.94;
  c=mix(vec3(.011,.026,.067)+vec3(.046,.089,.22)*pow(a/.13,4.),c,smoothstep(.128,.13,a));
  c+=vec3(.86,.95,1.)*exp(-abs(a-.13)*612.);
  c+=vec3(.4,.68,.91)*exp(-abs(a-.154)*1050.);
 }
 gl_FragColor=vec4(c,1.);}
 `,{side:ln,depthWrite:!1}));return e.renderOrder=-10,e}var Tx=2,An=()=>(Tx=Math.imul(Tx,1664525)+1013904223>>>0)/4294967296,Zt=class{constructor(){so(this,"p",[]);so(this,"c",[]);so(this,"uv",[]);so(this,"idx",[])}quad(e,n,i,s,r,a=1,o=1){let l=this.p.length/3,c=typeof r=="string"?Nn(r):r;for(let u of[e,n,i,s])this.p.push(u.x,u.y,u.z),this.c.push(c.r,c.g,c.b);this.uv.push(0,0,a,0,a,o,0,o),this.idx.push(l,l+1,l+2,l,l+2,l+3)}box(e,n,i,s,r,a){let o=n.clone().sub(e).normalize(),l=a?a.clone():o.clone().cross(Math.abs(o.y)>.999?new ee(0,0,1):new ee(0,1,0)).normalize(),c=l.clone().cross(o).normalize(),u=[e,n].flatMap(d=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([f,h])=>d.clone().addScaledVector(l,f*i*.5).addScaledVector(c,h*s*.5)));for(let d=0;d<4;d++){let f=(d+1)%4;this.quad(u[d],u[f],u[f+4],u[d+4],r)}this.quad(u[0],u[1],u[2],u[3],r),this.quad(u[7],u[6],u[5],u[4],r)}build(e,n="gl_FragColor=vec4(mist(vCol),1.);"){let i=new Dt;for(let[s,r,a]of[["position",this.p,3],["uv",this.uv,2],["aCol",this.c,3]])i.setAttribute(s,new It(r,a));return i.setIndex(this.idx),i.computeVertexNormals(),Un(e,i,_n("void main(){"+n+"}",{side:Pt},{},"vCol=aCol;","attribute vec3 aCol;varying vec3 vCol;"))}},kr="#58e9ff",Ja="#ff5629",bx="#ddffff",Or="#101928",rp="#233347";function Cx(t){let e=new Zt,n=new Zt;function i(s,r,a,o,l,c){let u=l+120,d=Nn(["#091629","#172439","#1c3249","#0d1928","#121a2d"][c]),f=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([h,p])=>new ee(s+h*a*.5,l,r+p*o*.5));for(let h=0;h<4;h++){let p=f[h],x=f[(h+1)%4],g=m=>new ee(m.x,-120,m.z);e.quad(g(p),g(x),x,p,d.clone().multiplyScalar(h%2?.76:1.13),h%2?o:a,u)}if(n.quad(...f,rp),a>12&&l>5){let h=An()<.56?Ja:kr,p=(m,v)=>f[m].clone().add(new ee(0,v,0));if(An()<.68)for(let m of[0,2])n.box(p(m,-u*.5),p(m,-3),.54,.48,h);n.box(p(2,-1),p(3,-1),.26,.5,bx);let x=new ee(s,l,r),g=x.clone();g.y+=An()*35+6,n.box(x,g,.72,.72,Or),n.box(g,g.clone().add(new ee(0,1.6,0)),1,1,Ja)}}for(let s=0;s<1e3;s++){let r=An()*2160-1080,a=An()*2160-1080,o=An()*38+13,l=An()*35+13;if(Math.abs(r)<Gt+46&&Math.abs(a)<Gt+46)continue;let c=8+Math.pow(An(),3)*223;r>0&&a<0&&Math.abs(a/r+.55)<.235&&(c=Math.min(48,c*.22));let u=Math.floor(An()*5);i(r,a,o,l,c,u),c>60&&i(r+.09*o,a,o*.67,l*.82,c+An()*39,u)}for(let s=0;s<650;s++)i(1500*An()-750,1500*An()-750,17+An()*30,22+An()*24,-28-An()*64,0);e.build(t,`
  vec2 p=st*vec2(.57,.84);vec2 id=floor(p);float n=hash(id);vec2 f=fract(p);
  float col=hash(vec2(id.x,13.));float panel=hash(floor(p/vec2(3.,16.)));
  float win=step(.24,f.y)*step(.26,f.x)*step(.67,n)*step(.46,panel);
  vec3 c=vCol*(.65+.5*col+step(.84,f.y)*.25+panel*.4)+vec3(.018,.04,.055)*step(.94,f.x);
  c+=mix(vec3(.21,.66,.9),vec3(1.,.55,.29),step(.74,panel))*win*col;
  c+=vec3(.27,.53,.74)*step(.985,col)*step(.49,panel);
  c+=.34*vec3(1.,.41,.2)*pow(max(0.,dot(normalize(wp-cameraPosition),sun)),14.)*col;
  gl_FragColor=vec4(mist(c),1.);`);for(let s=0;s<5;s++){let r=727+s*51;for(let a=0;a<128;a++){let o=(l,c,u)=>new ee((r+c)*Math.cos(jn*l/128),92+s*14+Math.sin(l*jn/128+s)*68+u,(r+c)*Math.sin(jn*l/128));n.box(o(a,0,0),o(a+1,0,0),11,3.8,Or),n.box(o(a,-5.7,1),o(a+1,-5.7,1),.6,.9,s%2?kr:Ja),a%8||n.box(o(a,0,-200),o(a,0,-2),5,7,Or)}}n.build(t)}var kT=`
float stripe(float x,float w){float f=max(fwidth(x)*.68,.0002);return 1.-smoothstep(w-f,w+f,abs(x));}
float grid(float x,float scale,float width){return stripe((fract(x/scale+.5)-.5)*scale,width);}
`;function OT(t,e){let n=e===0,i=n?54:Gt*2,s=new En(i,i).rotateX(-Math.PI/2),r={value:null},a={value:new Ze},o=_n(kT+`
 uniform sampler2D reflection;uniform vec2 size;
 void main(){
 vec2 a=wp.xz;float x=abs(a.x),z=a.y;
 vec3 v=normalize(cameraPosition-wp);
 float dist=length(cameraPosition-wp);
 float n=noise(a*vec2(18.,3.))*.65+noise(a*41.)*.24+hash(floor(a*210.))*.11;
 vec3 r=reflect(-v,normalize(vn+vec3(dFdx(n)*.014,0.,dFdy(n)*.015)));
 float fres=pow(max(0.,1.-abs(dot(v,normalize(vn)))),3.);
 vec3 c=vec3(.042,.065,.102)+vec3(.075,.107,.136)*n+vec3(.075,.113,.156)*fres;
 c+=vec3(1.,.45,.21)*pow(max(0.,dot(sun,r)),14.)*(.08+n*.38);
 c*=1.-.39*max(grid(a.x,3.75,.026),grid(a.y,6.,.028));
 c+=.044*(grid(a.x+.045,3.75,.008)+grid(a.y+.058,6.,.008));
 `+(n?`
 vec2 co=gl_FragCoord.xy/size;co.y=1.-co.y;
 co+=vec2(.006,.026)*(n-.5)*smoothstep(.001,.49,co.y);
 vec3 ref=texture2D(reflection,co).rgb;
 c=mix(c,ref,.31+.29*fres);
 c+=vec3(.41,.49,.5)*stripe(x-1.42,.03);
 c+=vec3(.83,.27,.12)*stripe(x-1.63,.092)*step(.18,fract((z+x)*3.));
 c+=vec3(.44,.55,.57)*stripe(x-4.1,.12);
 `:`
 c+=vec3(.02,.11,.14)*max(grid(x,4.,.027),grid(z,4.,.027));
 c+=vec3(.12,.34,.39)*(grid(x,16.,.052)+grid(z,16.,.052));
 c+=vec3(.72,.19,.04)*stripe(max(x,abs(z))-85.,.15);
 c+=vec3(.09,.4,.47)*stripe(length(a)-55.,.09);
 `)+`
 float d=distance(wp,player);c+=paint*exp(-d*1.22)*(.54+n*.22);
 gl_FragColor=vec4(mist(c),1.);}
 `,{side:Pt},{reflection:r,size:a});return{obj:Un(t,s,o),rt:r,res:a}}var BT={Groove:["#04070b",.025],Ceramic:["#f5f2e9",.44],Livery:["#f42",.38],Carbon:["#161e2d",.29],Rubber:["#141622",.08],Titanium:["#53606c",.66],Alloy:["#bdc9cd",.65],Leather:["#333746",.13],Glass:["#0e2036",.81],Visor:["#fa4516",.97],Arc:["#ff5016",-1],Beam:["#cfffff",-1],Core:["#fff0ae",-1],Tail:["#ff2411",-1]},Ka={};function Ex(t){if(Ka[t])return Ka[t];let e=[Mx,_x,yx,Sx][t],n=new Dt,i=0,s=Object.entries(e).map(([l,c])=>{let[u,d]=l.split("_"),[f,h]=BT[u],p=Nn(f),x=c instanceof Int16Array?c:new Int16Array(Uint8Array.from(atob(c),g=>g.charCodeAt(0)).buffer);return i+=x.length/6,[x,[p.r,p.g,p.b,h,+(u==="Livery"||u==="Arc"||u==="Visor"),+(u==="Tail"),d==="front"?1:d==="rear"?-1:0]]}),r=new Float32Array(i*13),a=0;for(let[l,c]of s)for(let u=0;u<l.length;u+=6){for(let d=0;d<6;d++)r[a++]=l[u+d]/12e3;for(let d=0;d<7;d++)r[a++]=c[d]}let o=new ma(r,13);for(let[l,c]of["position","normal","aCol","props","wheel"].entries())n.setAttribute(c,new cr(o,l===4?1:3,l*3));return n.boundingSphere=new Si(new ee(0,1,0),2.52),Ka[t]=n,n}function ap(t,e){let n=new gn;t.add(n);let i=e?{value:Nn(rs[e])}:gi,s=_n(`
 uniform vec3 livery,spill,source;uniform float brake;
 void main(){
 vec3 n=normalize(vn),v=normalize(cameraPosition-wp),r=reflect(-v,n);
 float h=max(0.,dot(n,v)),f=pow(1.-h,3.);
 vec3 c=mix(vCol,livery,fp.y);float spec=fp.x;
 if(spec<0.){gl_FragColor=vec4(c*(1.37+fp.z*brake)+.087,1.);return;}
 vec3 env=mix(vec3(.015,.032,.05),vec3(.69,.86,1.),smoothstep(.01,.17,r.y));
 env*=1.-.67*smoothstep(.27,.8,r.y);
 env+=vec3(.99,.31,.11)*pow(max(0.,dot(r,sun)),6.);
 env+=vec3(.96,.93,.9)*exp(-abs(r.y-.53)*55.);
 env+=vec3(.18,.59,.98)*exp(-abs(r.y+.18)*23.);
 float tower=hash(vec2(floor(atan(r.x,r.z)*42.),0.));
 env*=1.-.67*step(.48,tower)*(1.-smoothstep(.0,.45,abs(r.y-.24)));
 env+=vec3(.12,.23,.31)*exp(-abs(r.y-.115)*65.);
 float top=max(0.,dot(n,normalize(vec3(-.43,1.,.32))));
 float hi=max(0.,dot(n,sun));
 vec3 base=c*(vec3(.16,.22,.33)+vec3(.62,.67,.76)*top+vec3(.75,.45,.32)*hi);
 base+=env*(.018+spec*.29+f*.42)*(.23+spec);
 base+=vec3(.44,.67,1.)*pow(max(0.,dot(r,normalize(vec3(-.65,.45,.28)))),32.)*spec;
 base+=livery*max(0.,-.64*n.y+.09)*spec*.54;
 if(abs(spec-.29)<.005||abs(spec-.13)<.005){
  vec2 tex=vec2(loc.x+loc.z,loc.y+.32*loc.z)*322.;
  float weave=sin(tex.x*1.6+tex.y)*sin(tex.y*1.6-tex.x);
  base+=.028*weave*(1.-smoothstep(4.,12.,length(cameraPosition-wp)));
 }
 if(abs(spec-.08)<.005){
  float rubber=noise(loc.xz*430.);
  base+=vec3(.023,.026,.032)*rubber;
 }
 if(abs(spec-.97)<.005){
  base=mix(base,vec3(.015,.026,.05),.66)+env*vec3(.9,.48,.25);
 }
 float occ=.56+.44*smoothstep(.02,.77,loc.y);
 base*=occ;
 base+=night*vec3(.1,.38,.55)*(f+.13)*max(0.,n.y+.18);
 vec3 ray=source-wp;
 float gap=length(ray);vec3 L=ray/max(gap,.001);
 float reflection=pow(max(0.,dot(r,L)),9.)*spec;
 base+=spill*(.11+.54*max(dot(L,n),0.)+reflection+.29*f)/(1.+gap*.81);
 gl_FragColor=vec4(mist(base),1.);}
 `,{},{livery:i,spill:{value:new $e(0)},source:{value:new ee},brake:e?{value:0}:pu,distanceRolled:{value:0}},`
 vec3 pos=position,n=normal;
 loc=pos;vCol=aCol;fp=props;
 if(abs(wheel)>.5){
   vec2 axle=wheel>0.?vec2(.586,-1.24):vec2(.655,1.22);
   float a=-distanceRolled/axle.x;
   mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
   pos.yz=rot*(pos.yz-axle)+axle;n.yz=rot*n.yz;
 }
 wp=(modelMatrix*vec4(pos,1)).xyz;vn=mat3(modelMatrix)*n;
 `,"uniform float distanceRolled;attribute float wheel;attribute vec3 aCol;attribute vec3 props;varying vec3 vCol,fp,loc;"),r=Un(n,Ex(e?0:3),s);r.userData.lod=l=>{r.geometry=Ex(l)};let a=Un(n,new En(3.2,5.3).rotateX(-Math.PI/2),_n("void main(){float a=length((st-.5)*2.);gl_FragColor=vec4(.001,.003,.012,.94*(1.-smoothstep(.31,1.,a)));}",{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));a.position.y=.036;let o=[];if(!Ka.glow){let l=document.createElement("canvas");l.width=l.height=128;let c=l.getContext("2d"),u=c.createRadialGradient(64,64,0,64,64,64);for(let[d,f]of[[0,1],[.06,.68],[.18,.27],[.5,.064],[1,0]])u.addColorStop(d,"rgba(255,255,255,"+f+")");c.fillStyle=u,c.fillRect(0,0,128,128),Ka.glow=new Ki(l)}for(let l of[-1,1]){let c=new Us(new Ji({map:Ka.glow,color:16721928,depthWrite:!1,transparent:!0,blending:Hn}));c.position.set(l*.265,1.495,1.85),c.scale.set(1.52,.68,1),r.add(c),o.push(c)}return{group:n,body:r,shadow:a,lights:o}}function pl(t,e,n,i,s,r,a="#ff5524"){let o=document.createElement("canvas");o.width=1024,o.height=128;let l=o.getContext("2d");l.fillStyle="#080e1a",l.fillRect(0,0,1024,128),l.font="italic 1000 88px Arial",l.textAlign="center",l.fillStyle="#f9ffff",l.fillText(n,512,96,675);for(let f of[-1,1])for(let h=0;h<4;h++)l.fillStyle=h===3?"white":a,l.setTransform(1,0,-.35,1,51,0),l.fillRect(f<0?h*32:856+h*32,0,18,128);let c=new Ki(o);c.colorSpace=en,c.anisotropy=4;let u=Un(t,new En(i,s),new $i({map:c,side:li}));u.position.copy(_h(e,0,r)),u.quaternion.setFromRotationMatrix(new vt().makeBasis(e.r,e.u,e.f.clone().negate()));let d=u.clone();d.rotateY(Math.PI),t.add(d)}function Rx(t){let e=new Zt,n=new Zt,i=new Zt;for(let s=0;s<4;s++){let r=s*jn/4,a=new ee(Math.sin(r),0,-Math.cos(r)),o=new ee(Math.cos(r),0,Math.sin(r)),l=new ee(0,1,0),c={p:a.clone().multiplyScalar(156),f:a,r:o,u:l},u=(d,f,h=0)=>_h(c,d,f,h);for(let d=0;d<3;d++){let f=8+14*d,h=1+7*d;n.quad(u(-156-f,h,f),u(156+f,h,f),u(168+f,h+6,f+12),u(-168-f,h+6,f+12),"#20315a",130+d*24,9),e.box(u(-156-f,h,f),u(156+f,h,f),1,1.3,Or),e.box(u(-156-f,h+.68,f),u(156+f,h+.68,f),.7,.32,d%2?"#8766ff":kr)}for(let d=-8;d<=8;d++){let f=d*15,h=33+10*Math.cos(d*.76),p=d%4?"#9b69f5":bx;e.box(u(f,16,45),u(f*.93,h,38),3.7,2.4,Or),e.box(u(f,16,43),u(f*.93,h,36),1.2,.7,p),d%2===0&&e.box(u(f*.93,h,38),u(f*.156,h+2,29),3.4,.74,kr)}i.quad(u(-156,.08),u(156,.08),u(156,5.6),u(-156,5.6),kr,312,5.6)}n.build(t,`
  vec2 q=st*vec2(2.,2.);
  float n=hash(floor(q));
  float point=1.-smoothstep(.07,.38,length(fract(q)-.5));
  vec3 c=mix(vec3(.39,.75,.98),vec3(1.,.51,.34),step(.74,n));
  gl_FragColor=vec4(mist(vCol*.41+c*step(.38,n)*point*(.75+.3*sin(time*4.+n*20.))),1.);`),i.build(t,`
  float k=fract((st.x-st.y*.5)*.24+time*.4);
  vec3 c=mix(vec3(.07,.14,.27),vec3(.21,.5,.75),step(.94,k)*.62+exp(-st.y));
  gl_FragColor=vec4(mist(c),1.);`);for(let s=0;s<4;s++){let r=s*jn/4,a=new ee(Math.sin(r),0,-Math.cos(r)),o=new ee(Math.cos(r),0,Math.sin(r)),l=new ee(0,1,0),c={p:a.clone().multiplyScalar(156),f:a,r:o,u:l},u=(d,f,h=0)=>_h(c,d,f,h);for(let d of[0,2.8,5.6])e.box(u(-156,d),u(156,d),.3,.14,d===0?Ja:kr);for(let d=-156;d<=156;d+=8)e.box(u(d,0,.7),u(d,6,.7),.74,1,Or),e.box(u(d,.1),u(d,5.6),.23,.23,Ja),d%32===0&&e.box(u(d,0,2.1),u(d,18,4),2,3,rp);pl(t,c,"ZONE    /    0"+(s+1),32,4,10)}e.build(t)}function Ix(t){let e=OT(t,0),n=new Zt;for(let i of[-1,1])n.box(new ee(12,.25,i*16),new ee(12,.25,-i*16),.32,.3,Or),n.box(new ee(11.9,.45,i*16),new ee(11.9,.45,-i*16),.18,.06,kr);for(let i=-24;i<=24;i+=3)n.box(new ee(12,0,i),new ee(12,.62,i),.38,.21,rp),n.box(new ee(12,.58,i),new ee(12,.69,i),.38,.21,Ja);return n.build(t),e}var VT=`
float band(float x,float r){
  float aa=clamp(fwidth(x)*.63,.002,.22);
  return 1.-smoothstep(r-aa,r+aa,abs(x));
}
float repeatBand(float x,float span,float r){
  return band((fract(x/span+.5)-.5)*span,r);
}
void main(){
  float s=st.x*(3520./${Qn.toFixed(5)}),h=st.y;
  vec3 eye=normalize(cameraPosition-wp);
  float facing=abs(dot(eye,normalize(vn)));
  float sheen=pow(max(0.,1.-facing),3.);
  vec3 ice=vec3(.07,.79,1.);
  vec3 amber=vec3(1.,.285,.053);
  // One continuous colour wave round the loop: violet at the middle of
  // each bend, ice blue on the straights, with no hard boundary.
  float bend=pow(.5+.5*cos(6.2831853*(s-772.5)/880.),3.);
  vec3 accent=mix(ice,vec3(.47,.35,1.),bend);
  float grit=noise(st*vec2(4.,65.))*.66+noise(st*vec2(18.,12.))*.34;
  float seam=repeatBand(s+.25*h,8.,.028)+repeatBand(h,2.,.018);
  float plate=hash(floor(vec2((s+.25*h)/8.,h*.5)));
  vec3 col=vec3(.018,.045,.086)+vec3(.029,.053,.08)*(grit+plate*.45+sheen);
  col+=accent*(.095*seam+.04*exp(-abs(h-10.))+.086*sheen);
  float track=abs(h-14.2);
  float lane=abs(track-4.1);
  float flash=.44+.56*smoothstep(.57,.98,cos(6.28318*s/40.));
  col+=accent*(.22*exp(-.56*lane)+.74*band(lane,.067)+.47*band(lane-.28,.028));
  col+=vec3(.8,1.,1.)*.56*band(lane,.032);
  col+=accent*step(.52,fract(s*.125))*band(track-1.98,.034)*.41;
  col+=accent*.64*repeatBand(s,20.,.11)*band(lane-.87,.31);
  col+=accent*repeatBand(s,2.,.06)*band(lane-.9,.195)*.42;
  col+=accent*band(track,.07)*step(.82,fract(s/20.))*.35;
  float upArrow=repeatBand(h+.66*abs(mod(s,10.)-5.)-6.5,24.,.25)*band(mod(s,10.)-5.,3.4);
  col+=accent*(.43+.32*flash)*upArrow;
  col+=ice*.35*band(h-1.67,.07)*step(.38,fract(s*.05));
  col+=amber*(.27*exp(-abs(h-.5))+.86*band(h-.54,.082)+.55*band(h-.94,.025));
  col+=amber*band(h-21.4,.53)*step(.58,fract((s+h)*.5))*.66;
  col+=ice*(.5*band(h-22.8,.08)+.15*exp(-abs(h-22.8)));
  col+=vec3(.76,.97,1.)*band(h-23.9,.13)*(.53+.45*step(.35,fract(s*.125)));
  col+=paint*(.71*exp(-.81*distance(player,wp)));
  gl_FragColor=vec4(mist(col),1.);
}`,HT=t=>{let e=t*3520/Qn,n=(.5+.5*Math.cos(2*Math.PI*(e-772.5)/880))**3;return"#"+new $e("#4ff1ff").lerp(new $e("#ac80ff"),n).getHexString()};function Px(t){let e=[],n=[],i=[],s=[];for(let v=0;v<4;v++){for(let y=0;y<118;y++)s.push(v*vn+y*2*ht/118);for(let y=0;y<144;y++)s.push(v*vn+2*ht+y*Aa/144)}s.push(Qn);let r=Array.from({length:17},(v,y)=>y*vr/16);r.push(vr+Mh-yt);let a=r.length;for(let v=0;v<s.length;v++)for(let y=0;y<a;y++){let _=h0(s[v],r[y]);e.push(_.x,_.y,_.z),n.push(s[v],r[y]);let S=v*a+y;v&&y&&i.push(S-a-1,S-a,S-1,S-1,S-a,S)}let o=new Dt;o.setAttribute("position",new It(e,3)),o.setAttribute("uv",new It(n,2)),o.setIndex(i),o.computeVertexNormals();let l=o.getAttribute("normal"),c=(s.length-1)*a;for(let v=0;v<a;v++){let y=new ee().fromBufferAttribute(l,v).add(new ee().fromBufferAttribute(l,c+v));y.normalize(),l.setXYZ(v,y.x,y.y,y.z),l.setXYZ(c+v,y.x,y.y,y.z)}Un(t,o,_n(VT,{side:Pt}));let u=new Zt,d=new Zt,f=new Zt,h=(v,y,_=0)=>{let S=qt(v);return new ee(S.x-S.dx*_,y,S.z-S.dz*_)},p="#0b192c",x="#4ff1ff",g="#ff6630",m="#bffaff";for(let v=0;v<384;v++){let y=v*Qn/384,_=(v+1)*Qn/384,S=HT((y+_)/2);u.box(h(y,20.36,1),h(_,20.36,1),2.1,.79,p),d.box(h(y,20.13),h(_,20.13),.18,.19,S);for(let E=0;E<2;E++){let A=3+E*11,I=20.1+E*6;f.quad(h(y,I,A),h(_,I,A),h(_,I+5,A+10),h(y,I+5,A+10),S,7,5),u.quad(h(y,I+5,A+10),h(_,I+5,A+10),h(_,I+6,A+10),h(y,I+6,A+10),p),d.box(h(y,I+5.25,A+10),h(_,I+5.25,A+10),.3,.23,v%8===0?m:S)}if(v%4===0&&(u.box(h(y,20,2),h(y,32.4,24),1.2,.53,p),d.box(h(y,20.5,2),h(y,32.9,24),.2,.14,v%16?S:g)),v%16===0){u.box(h(y,29,25),h(y,39,14),1.9,1.3,p),u.box(h(y-11,39,14),h(y+11,39,14),2.6,.89,p);for(let E=-2;E<3;E++)d.box(h(y-1.7+E*4,38.52,13),h(y+1.7+E*4,38.52,13),.53,.39,m)}}for(let v=0;v<4;v++){let y=v*vn+2*ht+Aa*.5,_=qt(y);pl(t,{p:h(y,0,8),u:new ee(0,1,0),r:new ee(_.dz,0,-_.dx),f:new ee(-_.dx,0,-_.dz)},"ARC   /   0"+(v+1),32,4,26.8,v%2?g:x)}u.build(t),d.build(t,"gl_FragColor=vec4(mist(vCol*1.4),1.);"),f.build(t,`
   vec2 tile=st*vec2(1.7,1.5);
   float n=hash(floor(tile)+floor(wp.xz*.08));
   float dots=step(.49,n)*(1.-smoothstep(.26,.42,length(fract(tile)-.5)));
   vec3 tint=mix(vCol,vec3(1.,.38,.14),step(.8,n));
   gl_FragColor=vec4(mist(vec3(.016,.04,.081)+tint*dots*(.5+.25*sin(time*2.+n*28.))),1.);
 `)}var qs=156;var GT="#1b3555",Lx="#82faff";var WT="#ff9f3c";function Dx(t){let e=new Zt,n=new Zt;for(let i=0;i<4;i++){let s=i*Math.PI/2,r=Math.cos(s),a=Math.sin(s),o=(l,c,u=0)=>new ee(r*(qs+u)+a*l,c,a*(qs+u)-r*l);e.quad(o(-qs,0,-.1),o(qs,0,-.1),o(qs,13,-.1),o(-qs,13,-.1),GT,312,13);for(let l of[.1,1.15,8.5,12.85])n.box(o(-qs,l,-.14),o(qs,l,-.14),.12,.14,l===8.5?Lx:WT);for(let l=-144;l<=144;l+=12)n.box(o(l,11.86,-.15),o(l+5.9,11.86,-.15),.13,.14,Lx)}e.build(t,`
   vec2 f=abs(fract(st*vec2(.16667,.5))-.5);
   vec3 c=vec3(.017,.041,.087)+vCol*(.12+step(.48,max(f.x,f.y))*.55);
   float y=abs(st.y-5.);float stripes=step(.73,fract((st.x-y*.86)/6.0))*step(y,2.4);
   float energy=exp(-abs(fract(st.x*.024-time*.6)-.5)*7.);
   c+=vec3(.16,.88,.97)*stripes*(.28+energy*.68);
   c+=vec3(1.,.32,.04)*step(.84,fract(st.x*.62+st.y*.62))*step(9.2,st.y)*step(st.y,10.);
   c+=vec3(.16,.74,.92)*.26*exp(-abs(st.y-1.6));
   gl_FragColor=vec4(mist(c),1.);`),n.build(t,"gl_FragColor=vec4(mist(vCol*1.35),1.);")}function Ux(t){let e=[],n=new ee(0,0,1),i=0,s=new En(2,2);for(let r=0;r<14;r++){let a=new on({transparent:!0,blending:Hn,side:Pt,depthWrite:!1,uniforms:{phase:{value:0},ink:{value:new $e}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform vec3 ink;uniform float phase;
    void main(){
      float t=phase,r=length(p),a=atan(p.y,p.x);
      float s=fract(91.738*sin(floor(a*23.)*47.23));
      float m=1.-pow(1.-t,2.);
      float trail=exp(-abs(r-m*(.52+s*.4))*38.)*step(.61,s);
      float shock=exp(-abs(r-.78*m)*67.)+.47*exp(-abs(r-.6*m)*97.);
      float glow=exp(-9.*r)*3.*(1.-m);
      float rays=step(.82,s)*smoothstep(m*.2,m*.36+.02,r)*(1.-smoothstep(m*.46,m*.85+.01,r));
      vec3 color=mix(ink,vec3(1.,.98,.86),.32+.67*exp(-r*6.));
      gl_FragColor=vec4(color,(shock+glow+rays+trail)*(1.-t)*(1.-t));
    }`}),o=new Ot(s,a);o.renderOrder=10,o.visible=!1,o.frustumCulled=!1,t.add(o),e.push(o)}return{fire(r,a,o){if(!r.spark)return;let l=e[i++%e.length],c=r.impactDir||r.r;l.position.copy(r.spark).addScaledVector(c,.075),l.quaternion.setFromUnitVectors(n,c),l.scale.setScalar(a>80?6.2:a>=30?3.7:1.55),l.duration=a>80?.57:a>=30?.37:.25,l.visible=!0,l.material.uniforms.phase.value=.001,l.material.uniforms.ink.value.copy(o)},update(r){for(let a of e)if(a.visible){let o=a.material.uniforms.phase;o.value+=r/a.duration,o.value>=1&&(a.visible=!1)}},reset(){for(let r of e)r.visible=!1}}}function Nx(t){let e=document.createElement("canvas");e.width=128,e.height=64;let n=e.getContext("2d");n.shadowColor="#ff9633",n.shadowBlur=6,n.fillStyle="#ffdc78";for(let a of[0,1])n.beginPath(),n.moveTo(29,9+16*a),n.lineTo(64,21+16*a),n.lineTo(99,9+16*a),n.lineTo(99,20+16*a),n.lineTo(64,34+16*a),n.lineTo(29,20+16*a),n.fill();let i=new Ki(e);i.colorSpace=en;let s=Array.from({length:3},()=>{let a=new Us(new Ji({map:i,depthWrite:!1,transparent:!0}));return a.visible=!1,t.add(a),a.renderOrder=6,a}),r=["#ffffff","#c4ff63"].map(a=>{let o=document.createElement("canvas");o.width=o.height=96;let l=o.getContext("2d");l.lineWidth=7,l.lineJoin="round",l.strokeStyle="#071529",l.fillStyle=a,l.beginPath(),l.moveTo(11,14),l.lineTo(85,14),l.lineTo(48,77),l.closePath(),l.stroke(),l.fill();let c=new Ki(o);c.colorSpace=en;let u=new Us(new Ji({map:c,transparent:!0,depthWrite:!1,depthTest:!1}));return u.renderOrder=18,t.add(u),u});return a=>{for(let l=0;l<2;l++){let c=r[l],u=l?a.focus.squad?.runner:a.focus;if(c.visible=!!(a.overview&&u?.alive&&(!l||u!==a.focus&&u.shortcut)),!c.visible)continue;let d=o(a.eyeHeight||86);c.scale.setScalar(d),c.position.copy(u.p),c.position.y+=1,c.position.z-=d*.94}function o(l){return Math.max(2.4,Math.min(18,l*.036))}for(let l=0;l<s.length;l++){let c=s[l],u=a.elites?.[l];if(c.visible=!!(!a.overview&&u?.alive&&u!==a.focus),!c.visible)continue;let d=u.p.distanceTo(a.focus.p),f=Math.min(8,1.65+d*.065);c.position.copy(u.p).addScaledVector(u.u,2.78+f*.16),c.scale.set(f,.5*f,1),c.material.opacity=Math.max(.15,Math.min(1,1.8-d/132))}}}function zx(t){let e=Ux(t),n=920,i=new Ao(new Po(1),new $i({transparent:!0,blending:Hn,depthWrite:!1}),n);i.frustumCulled=!1,i.count=0,i.renderOrder=8,t.add(i);let s=new Tn,r=new $e,a=new ee(0,0,1),o=new ee,l=[];function c(d,f){let h=f>80,p=d.team?Nn(d.dye):gi.value;e.fire(d,f,p);for(let x=0;x<f*(h?2:1);x++){let g=Math.random()>.4,m=d.spark?d.spark.clone():d.p.clone().addScaledVector(d.u,.9);h&&!d.spark&&m.addScaledVector(d.f,(Math.random()-.5)*2.85).addScaledVector(d.u,Math.random()-.55);let v=new ee(Math.random()-.5,Math.random()-(h?.38:.05),Math.random()-.5);v.multiplyScalar((h?38:14)*(.25+.75*Math.random())).addScaledVector(d.f,Math.min(4,d.speed*.13)),d.impactDir&&v.addScaledVector(d.impactDir,Math.random()*(h?20:8)),f<26&&v.addScaledVector(d.f,-d.speed*(.22+.48*Math.random()));let y=(.6+Math.random())*(h?1:.4),_=(h?.32:.12)+Math.random()*(h?.68:.22);l.push({p:m,v,life:_,time:_,paint:Math.random()>.68?new $e(1,.72,.28):p.clone(),size:y,line:g,j:x})}}function u(d){e.update(d),l=l.filter(f=>f.life>0).slice(-n),i.count=l.length;for(let f=0;f<l.length;f++){let h=l[f],p=te(h.life*3,0,1),x=h.time-h.life;h.p.addScaledVector(h.v,d),h.v.y-=d*18,h.v.multiplyScalar(Math.exp(-d*1.25)),h.life-=d,s.position.copy(h.p),h.line?(s.quaternion.setFromUnitVectors(a,o.copy(h.v).normalize()),s.scale.set(.023,.018,.025*h.v.length()+.045)):(s.rotation.set(h.j+x*9,.74*h.j+x*17,h.j),s.scale.set(.086,.048,.155)),s.scale.multiplyScalar(h.size*p),s.updateMatrix(),i.setMatrixAt(f,s.matrix),r.copy(h.paint).lerp(new $e(1,.85,.58),Math.exp(-x*17)).multiplyScalar(p),i.setColorAt(f,r)}l.length&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}return{draw:u,burst:c,reset(){e.reset(),l=[],i.count=0}}}var XT=`
 uniform vec3 neon,impactPoint;uniform float force,ripple,kind,headD,tailD,owner;
 void main(){
 float s=st.x,h=st.y,d=distance(wp,cameraPosition);
 float fade=(.48+.52*smoothstep(.0,1.55,s-tailD))*smoothstep(.72,2.1,d);
 fade*=1.-smoothstep(filmY-1.,filmY+1.,wp.y);
 float end=max(0.,headD-s);
 if(kind>1.5)fade*=smoothstep(.0,1.9,end);
 if(owner>.5&&kind<1.5)fade*=(.055+.945*smoothstep(3.2,8.5,end))*smoothstep(1.7,3.8,d);
 if(kind>.5){
   float glow=pow(max(0.,1.-abs(h)),3.);
   float alpha=kind>1.5?.92:.65;
   gl_FragColor=vec4(neon*1.23+.085,glow*fade*alpha);return;
 }
 float y=clamp(h,0.,1.);
 float edge=min(y,1.-y);
 float weave=noise(vec2(s*.28-time*.77,y*7.));
 float flow=noise(vec2(s*.083+time*.8,y*43.+weave*.57));
 float spark=pow(max(0.,cos(s*1.34+y*3.+time*14.)),34.);
 float rib=exp(-edge*11.)+.57*exp(-edge*50.);
 float tube=1.-smoothstep(.005,.024+min(.045,fwidth(y)),edge);
 float bands=pow(.5+.5*sin(y*190.+weave*4.),4.);
 float fine=1.-smoothstep(.006,.013,abs(edge-.067));
 float flash=exp(-end*.87);
 vec3 c=neon*(.22+.39*flow+.13*weave+.08*bands+.86*rib)+neon*neon*.075;
 c+=vec3(1.,.96,.89)*(.95*tube+.31*fine+.19*spark*rib+.38*flash);
 float alpha=.45+.21*flow+.44*rib+.2*flash;
 if(ripple>.0){
    float gap=distance(wp,impactPoint);
    float t=.44-ripple;
    float wave=exp(-abs(gap-t*15.)*6.)+.4*exp(-abs(gap-t*8.)*10.);
    float heat=ripple*(2.*wave+2.6*exp(-gap*1.65));
    float split=step(.79,hash(floor(vec2(wp.x+wp.z,wp.y)*6.)))*exp(-abs(gap-t*10.)*2.);
    c+=force*(heat*mix(neon,vec3(1.),.66)+split*vec3(1.,.71,.36));alpha+=heat*.7;
 }
 if(owner>.5)alpha*=mix(.32,1.,smoothstep(4.,8.,end));
 gl_FragColor=vec4(mist(c),fade*min(1.,alpha));
 }`;function Fx(t,e){let n={neon:e?{value:Nn(rs[e])}:gi,headD:{value:0},impactPoint:{value:new ee},ripple:{value:0},force:{value:1},tailD:{value:0},owner:{value:e?0:1}},i=[];for(let s of[0,1,2]){let r=s===0?4:s===1?6:3,a=new Dt,o=new kt(new Float32Array(r*880*3),3),l=new kt(new Float32Array(r*880*2),2),c=[];for(let f=0;f<879;f++)for(let h=0;h<r-1;h++){if(s===1&&h===2)continue;let p=f*r+h,x=p+r;c.push(p,p+1,x,x,p+1,x+1)}a.setIndex(c),a.setAttribute("position",o),a.setAttribute("uv",l);let u=_n(XT,{side:Pt,transparent:!0,depthWrite:!1,forceSinglePass:!0,blending:s?Hn:qi},{...n,kind:{value:s}}),d=Un(t,a,u);d.frustumCulled=!1,d.renderOrder=s===0?4:5,i.push({g:a,pts:o,uv:l,o:d,stride:c.length/879,k:0})}return(s,r,a)=>{n.owner.value=+(r===s),e&&a&&n.neon.value.copy(a);let o=s.trail,l=o.length;for(let d of i)d.o.visible=l>1,d.k=0;if(l<2)return;let c=o[l-1],u=l;n.ripple.value=s.flare?s.flare.remaining:0,n.force.value=s.flare?.power||1,s.flare&&n.impactPoint.value.copy(s.flare.at),n.headD.value=c.d,n.tailD.value=o[0].d;for(let d=0;d<u;d++){let I=function(T,M,R,b){let U=i[T],k=U.k++;_?U.pts.setXYZ(k,f.x+_.x*M+S.x*b,f.y+_.y*M+S.y*b,f.z+_.z*M+S.z*b):U.pts.setXYZ(k,f.x+v*b,f.y+M,f.z+y*b),U.uv.setXY(k,E,R)},f=d===u-1?c:o[d],h=o[Math.max(0,d-1)],p=d>=u-2?c:o[d+1],x=p.x-h.x,g=p.z-h.z,m=Math.hypot(x,g)||1,v=-g/m,y=x/m,_=f.normal,S=_?new ee(x,p.y-h.y,g).cross(_).normalize():null,E=f.d,A=Math.min(f.cap??cn,cn*La(n.headD.value-E));I(0,.034,0,-.037),I(0,A,1,-.037),I(0,A,1,.037),I(0,.034,0,.037);for(let T of[0,A])I(1,T-.56,-1,0),I(1,T,0,0),I(1,T+.56,1,0);for(let T of[-1,0,1])I(2,.061,T,T*2.7)}for(let d of i)d.g.setDrawRange(0,(u-1)*d.stride),d.pts.clearUpdateRanges(),d.uv.clearUpdateRanges(),d.pts.addUpdateRange(0,d.k*3),d.uv.addUpdateRange(0,d.k*2),d.pts.needsUpdate=d.uv.needsUpdate=!0}}var ml=160,qT=.6,mu=.09,YT=`
 uniform vec3 hue;uniform float fade,length;
 void main(){
   float d=st.x,edge=abs(st.y);
   float on=step(.5,fract(d/4.-time*1.6));
   float tip=smoothstep(length-14.,length,d);
   float head=1.-smoothstep(0.,6.,d);
   float a=fade*(on*(.8+.2*tip)*(1.-head*.7))*(1.-smoothstep(.6,1.,edge));
   gl_FragColor=vec4(mist(hue*(1.7+.8*tip)+.2),a);
 }`,ZT=`
 uniform vec3 hue;uniform float fade;
 void main(){
   float r=length(st-.5)*2.;
   float pulse=fract(time*.9);
   float a=fade*(smoothstep(.06,0.,abs(r-.82))+.7*smoothstep(.06,0.,abs(r-pulse))*(1.-pulse));
   gl_FragColor=vec4(mist(hue*1.4+.1),a);
 }`;function kx(t){let e={hue:{value:new $e},fade:{value:0},length:{value:1}},n={transparent:!0,depthWrite:!1,side:Pt},i=new Dt,s=new kt(new Float32Array(ml*2*3),3),r=new kt(new Float32Array(ml*2*2),2),a=[];for(let c=1;c<ml;c++){let u=c*2;a.push(u-2,u-1,u,u,u-1,u+1)}s.setUsage(dh),r.setUsage(dh),i.setAttribute("position",s),i.setAttribute("uv",r),i.setIndex(a);let o=new Ot(i,_n(YT,n,e)),l=new Ot(new En(9,9).rotateX(-Math.PI/2),_n(ZT,n,{hue:e.hue,fade:e.fade}));for(let c of[o,l])c.frustumCulled=!1,c.renderOrder=5,c.visible=!1,t.add(c);return function(u,d,f){let h=Math.min(u?.length||0,ml);if(o.visible=l.visible=f>.01&&h>1,!o.visible)return;e.hue.value.set(d),e.fade.value=f;let p=0;for(let g=0;g<ml;g++){let m=Math.min(g,h-1),v=u[m];g&&g<h&&(p+=v.distanceTo(u[m-1]));for(let y of[-1,1]){let _=g*2+(y>0),S=qT*y;s.setXYZ(_,v.x+v.right.x*S+v.up.x*mu,v.y+v.right.y*S+v.up.y*mu,v.z+v.right.z*S+v.up.z*mu),r.setXY(_,p,y)}}e.length.value=p,s.needsUpdate=r.needsUpdate=!0;let x=u[h-1];l.position.copy(x).addScaledVector(x.up,mu),l.quaternion.setFromUnitVectors(new V(0,1,0),x.up)}}var Ox="#32eeff",gu="#e1ffff",Bx="#ff814b",ja="#080f21",xu="#2b4965",op="if(wp.y>filmY)discard;",$T=`
 uniform sampler2D reflection;uniform vec2 size;
 uniform float activeY; uniform vec3 rim; uniform float veil;
 float stroke(float x,float w){float f=max(fwidth(x)*.63,.0005);return 1.-smoothstep(w-f,w+f,abs(x));}
 float grid(float x,float span,float w){return stroke((fract(x/span+.5)-.5)*span,w);}
 // Distance along the outer wall, continuous round the whole loop and
 // scaled to 3520 so every rim pattern repeats a whole number of times.
 float loopS(vec2 p){
   float H=${ht.toFixed(1)},C=${At.toFixed(1)},S=${vn.toFixed(4)},s;
   if(abs(p.x)>H&&abs(p.y)>H){
     float a=atan(p.x-sign(p.x)*H,sign(p.y)*H-p.y);
     if(a<0.)a+=6.2831853;
     float q=floor(a/1.5707963);
     s=q*S+2.*H+(a-q*1.5707963)*C;
   }else if(abs(p.x)>abs(p.y))s=p.x>0.?S+H+p.y:3.*S+H-p.y;
   else s=p.y>0.?2.*S+H-p.x:H+p.x;
   return mod(s,${Qn.toFixed(4)})*(3520./${Qn.toFixed(4)});
 }
 void main(){
   ${op}
   vec2 p=wp.xz;float dist=distance(wp,cameraPosition);
   vec3 view=normalize(cameraPosition-wp);
   float nm=noise(p*vec2(11.,52.))*.44+noise(p*vec2(2.,6.))*.39+.17*hash(floor(p*210.));
   float fres=pow(max(0.,1.-abs(dot(view,normalize(vn)))),2.);
   vec3 col=vec3(.019,.046,.078)+vec3(.03,.065,.09)*(nm+fres);
   float tier=local.x;
   vec3 tone=mix(vec3(.06,.68,1.),vec3(.0,1.,.84),step(.5,tier));
   tone=mix(tone,vec3(.86,.61,1.),step(1.5,tier));
   if(tier>2.5)tone=tier<3.5?vec3(.66,1.,.19):vec3(1.,.42,.09);
   if(abs(activeY-wp.y)<.06&&cutY< -500.){
    vec2 uv=gl_FragCoord.xy/size;
    uv.y=1.-uv.y;uv.y+=.013*(nm-.47);
    vec3 env=texture2D(reflection,uv).rgb*.44+texture2D(reflection,uv+vec2(.0003,.004)).rgb*.28+texture2D(reflection,uv-vec2(.001,.002)).rgb*.28;
    col+=env*(.21+fres*.28)*(.6+nm*.57);
   }
   vec2 q=abs(fract(p/6.+.5)-.5)*6.;
   float line=max(grid(p.x,6.,.017),grid(p.y,6.,.017));
   col+=line*tone*.19;
   col+=tone*.105*step(.91,fract(p.x+p.y))*max(grid(p.y,24.,.058),grid(p.x,24.,.058));
   col+=vec3(.22,.40,.48)*max(stroke(q.x,.032)*stroke(q.y,.31),stroke(q.y,.032)*stroke(q.x,.31));
   float u=st.x,z=st.y;
   float x=abs(u),edge=local.y-x;
   if(tier>.1){
    col+=tone*(.22*exp(-abs(edge)*.67)+.68*stroke(edge-.32,.089)+.51*stroke(edge-1.,.03));
    col+=tone*.36*stroke(edge-1.6,.15)*step(.5,fract(z*.73+x*.32));
    col+=tone*.27*grid(u,8.,.047)*step(.6,fract(z*.1));
    if(tier>2.5&&tier<3.5){
      col+=tone*(.55*grid(u,8.,.063)*step(.5,fract(z/9.))+.18*exp(-abs(edge-1.)*.55));
      col+=vec3(.83,.97,.94)*.5*stroke(edge-1.6,.1)*step(.75,fract(z*.14));
    }
    float ramp=local.z;
    if(abs(ramp)>.3){
     float arrow=z*sign(ramp)+abs(u)*.56;
     float pulse=fract(arrow*.14-time*.63);
     float chevron=grid(arrow,7.,.37)*step(x,5.);
     if(tier>2.5 && tier<3.5){
        chevron=grid(arrow,10.,.18)*step(x,2.85);
        col+=tone*.09*(.3+.7*step(.51,fract(z*.29)))*step(4.4,x);
     }
     col+=tone*(.78+.22*sin(time*4.+z*.32))*chevron+tone*exp(-abs(pulse-.5)*8.)*.095;
     col+=tone*(.8*stroke(x-6.,.09)+.26*stroke(x-6.28,.032));
    }
   }else{
    float radius=length(p);
    if(rim.z>0.){
      vec2 qR=abs(p)-rim.xx;
      float inset=rim.y-length(max(qR,vec2(0.)))-min(0.,max(qR.x,qR.y));
      if(inset<rim.z-.06)discard;
      float lane=inset-rim.z;
      float station=loopS(p);
      float wide=abs(inset-60.);
      float stripe=step(.49,fract(station/11.));
      vec3 mint=vec3(.11,.87,.94);
      vec3 lime=vec3(.64,1.,.18);
      if(wide<32.){
        float guide=grid(inset-60.,9.4,.046);
        col+=mint*(.28*guide*stripe+.095*guide);
        col+=mint*(.42*stroke(wide-28.,.09)+.26*stroke(wide-27.46,.036));
        col+=mix(mint,lime,step(61.,inset))*.64*stroke(wide-29.4,.46)*step(.73,fract((station+inset)*.3125));
        col+=vec3(.91,.97,1.)*.39*grid(station,80.,.1)*stroke(wide-25.,1.4);
      }
      col+=mint*(.32*stroke(inset-158.,.065)+.31*stroke(inset-160.,.11)*stripe);
      col+=mint*.44*stroke(inset-155.,.4)*grid(station,5.,.075);

      vec3 copper=vec3(1.,.29,.047);
      col+=copper*(.23*exp(-abs(lane)*.38)+.7*stroke(lane-1.6,.083)+.43*stroke(lane-1.92,.025));
      col+=tone*(.56*stroke(lane-12.,.08)+.19*exp(-abs(lane-12.)*.72)+.41*stroke(lane-30.,.055));
      float dots=step(.49,fract(station/11.));
      col+=tone*.62*stroke(lane-21.,.087)*dots;
      float a=abs(mod(station+5.5,11.)-5.5);
      col+=copper*stroke(lane-5.8-a*.77,.18)*step(a,3.);
      // Inner court: a ring around the crown and the footprints of the
      // levels above, so riders on the ground can read the tiers overhead.
      vec3 ice=vec3(.16,.86,1.);
      vec3 violet=vec3(.72,.5,1.);
      float ax=abs(p.x),az=abs(p.y),box=max(ax,az),lo=min(ax,az);
      col+=ice*(.5*stroke(radius-150.,.07)+.3*stroke(radius-154.,.16)*step(.5,fract(atan(p.y,p.x)*15.279)));
      col+=ice*.14*exp(-abs(radius-152.)*.35);
      float under=step(box,${is.toFixed(1)});
      col*=1.-.32*under;
      col+=violet*(.55*stroke(box-${is.toFixed(1)},.1)+.16*exp(-abs(box-${is.toFixed(1)})*.5));
      float deck=step(${bi.inner.toFixed(1)},box)*step(box,${bi.outer.toFixed(1)});
      col*=1.-.26*deck;
      col+=mint*(.42*stroke(box-${bi.outer.toFixed(1)},.1)+.42*stroke(box-${bi.inner.toFixed(1)},.1));
      // Landing zones under the drop shafts, so riders below see where
      // attackers can fall through.
      float zone=0.;
      for(int k=0;k<4;k++){
        vec2 l=k==0?p:k==1?vec2(p.y,-p.x):k==2?-p:vec2(-p.y,p.x);
        vec2 c=vec2(${((Kt.x0+Kt.x1)/2).toFixed(1)},${(-(Kt.near+Kt.far)/2).toFixed(1)});
        vec2 hs=vec2(${((Kt.x1-Kt.x0)/2).toFixed(1)},${((Kt.far-Kt.near)/2).toFixed(1)});
        vec2 d=abs(l-c)-hs;
        zone=max(zone,1.-smoothstep(0.,1.,length(max(d,0.))+min(max(d.x,d.y),0.)+.5));
        col+=lime*(.6*stroke(max(d.x,d.y),.12)+.2*stroke(max(d.x,d.y)+3.,.06));
      }
      float core=box-${yr.toFixed(1)};
      zone=max(zone,step(core,0.));
      col+=lime*(.6*stroke(core,.12)+.2*stroke(core+3.,.06));
      col+=lime*zone*(.05+.08*grid(box+lo-time*4.,8.,.6));
      // Diagonal guides through the corners under the ring, towards the court.
      float diag=abs(ax-az)*.70710678;
      col+=lime*deck*step(${bi.inner.toFixed(1)},lo)*(.45*grid((ax+az)*.70710678-time*6.,14.,.5)*step(diag,14.)+.35*stroke(diag-15.,.07));
    }else{
      col+=tone*.63*max(stroke(radius-83.,.043),stroke(radius-85.,.09));
      col+=vec3(1.,.23,.06)*stroke(max(abs(p.x),abs(p.y))-152.,.36);
      col+=tone*.51*stroke(abs(radius-47.),.063);
      col*=.62+.38*smoothstep(12.,38.,min(abs(p.x),abs(abs(p.y)-43.)));
    }
   }
   col+=paint*exp(-distance(player,wp)*1.3)*.51;
   // Upper decks are glass: the dark body lets the levels below show
   // through, the lit grid and edges stay nearly opaque.
   if(veil>0.)col+=tone*(.045+.05*fres);
   float alpha=veil>0.?clamp(.3+dot(col,vec3(.9,1.2,.9))*1.1,.3,.94):1.;
   gl_FragColor=vec4(mist(col),alpha);
 }`;function lp(t,e=0){let n={value:null},i={value:new Ze},s={value:0},r=_n($T,{side:Pt},{reflection:n,size:i,activeY:s,rim:{value:new ee(ht,At,e?yt:0)}},"local=surface;","attribute vec3 surface;varying vec3 local;"),a=r.clone();a.uniforms={...r.uniforms,veil:{value:1}},r.uniforms.veil={value:0},Object.assign(a,{transparent:!0,depthWrite:!1});let o=new Zt,l=new Zt,c=new gn;t.add(c);for(let h of e?In:yn){let v=function(M,R,b=0){if(h.road)return h.point(M,R,b);let U=h.x0+(p?R:M+x),k=h.z0+(p?M+x:R);return new ee(U,h.height(U,k)+b,k)},p=h.axis==="x"||!h.axis&&(h.code==="LINK"||h.code==="CROWN"),x=(p?h.z1-h.z0:h.x1-h.x0)/2,g=p?h.x1-h.x0:h.z1-h.z0;h.road&&(x=Rn,g=h.b-h.a);let m=h.road?Math.ceil(g/(h.axis?2:6)):h.axis?Math.ceil(g):Math.ceil(g/6),y=h.road?3:h.code==="SUB"||h.code==="SINK"?4:Math.max(h.h,h.end)/(e?fi:13),_=y===3?"#bdff62":y===4?"#ff8b38":y===2?"#c298ff":"#25f6d8",S=[],E=[],A=[],I=[];for(let M=0;M<=m;M++){let R=g*M/m;for(let O of[-1,1])S.push(...v(x*O,R).toArray()),E.push(x*O,R),A.push(y,x,Math.sign(h.end-h.h));if(!M)continue;let b=M*2;if(I.push(b-2,b-1,b,b,b-1,b+1),!y&&!h.solid)continue;let U=g*(M-1)/m,k=e&&!h.road&&y>0,F=O=>y>0&&y<=3&&h.height(v(0,O).x,v(0,O).z)<3.47?-3.5:-.72;for(let O of[-1,1]){let B=(W,q,K=0)=>v((x+K)*O,W,q);o.quad(B(U,0),B(R,0),B(R,F(R)),B(U,F(U)),ja),o.quad(B(U,-.69),B(R,-.69),B(R,-1.03,-1),B(U,-1.03,-1),xu),l.quad(B(U,-.055,.02),B(R,-.055,.02),B(R,-.21,.02),B(U,-.21,.02),_),l.quad(B(U,-.56,.02),B(R,-.56,.02),B(R,-.62,.02),B(U,-.62,.02),gu),M%2===0&&o.box(B(U,-.34,.04),B((U+R)*.5,-.34,.04),.19,.13,xu),h.axis&&F(R)<-2&&l.box(B(U,-1,.056),B(R,-1,.056),.18,.18,Bx)}if(!k){o.quad(v(-x,U,-.75),v(x,U,-.75),v(x,R,-.75),v(-x,R,-.75),ja);for(let O of[-.72,.72]){let B=x*O;o.box(v(B,U,-.81),v(B,R,-.81),.84,.39,xu),l.box(v(B,U,-1.025),v(B,R,-1.025),.24,.048,_)}M%(h.axis?6:1)===0&&o.box(v(1-x,R,-1.04),v(x-1,R,-1.04),.43,.2,ja)}}if(!h.road&&!h.axis&&y>0)for(let M of[0,g]){let R=M?1:-1,b=(U,k,F=0)=>v(U,M+R*F,k);o.quad(b(-x,0),b(x,0),b(x,-.72),b(-x,-.72),ja),o.quad(b(-x,-.69),b(x,-.69),b(x,-1.03,-1),b(-x,-1.03,-1),xu),l.quad(b(-x,-.055,.02),b(x,-.055,.02),b(x,-.21,.02),b(-x,-.21,.02),_),l.quad(b(-x,-.56,.02),b(x,-.56,.02),b(x,-.62,.02),b(-x,-.62,.02),gu)}let T=new Dt;for(let[M,R,b]of[["position",S,3],["uv",E,2],["surface",A,3]])T.setAttribute(M,new It(R,b));T.setIndex(I),T.computeVertexNormals(),Un(c,T,e&&!h.road&&y>0?a:r)}if(e)for(let h of Mr){let p=h.heightAt(0)<h.heightAt(h.span)?1:-1;for(let x of[-1,1]){let g=x===1?0:h.span,m=h.heightAt(g),v=(S,E,A)=>h.point(g+x*S,E,m+A),y=new ee(h.dx*x,0,h.dz*x),_=new ee(-y.z,0,y.x);for(let S of[-1,1])l.box(v(-2,S*17.4,0),v(-2,S*17.4,6),.3,.3,"#baff43"),l.box(v(-2,S*17.4,6),v(-2,S*11,6),.26,.26,gu);if(x===p){pl(t,{p:v(-3,0,0),f:y,r:_,u:new ee(0,1,0)},h.sign,26,3.15,10.8,"#bcff58");for(let S of[-1,1])for(let E=0;E<6;E++){let A=-6-E*5;l.box(v(A,S*16,.04),v(A-2,S*16,.04),.26,.04,"#baff43")}for(let S=0;S<5;S++){let E=-6-S*7;for(let A of[-1,1])l.box(v(E,0,.045),v(E-2,A*3,.045),.52,.045,"#c1ff63")}}}}let u=new gn,d=new Zt,f=new Zt;t.add(u);for(let h=0;h<4;h++){let p=h*jn/4,x=(g,m,v)=>new ee(g*Math.cos(p)-v*Math.sin(p),m,g*Math.sin(p)+v*Math.cos(p));for(let g of[-1,1]){let m=(v,y,_)=>x(v*g,y,_+(e?Gt-156:0));for(let v=0;v<4;v++){let y=54+v*26,_=45+24*Math.sin(v*1.1);o.box(m(y,-4,184),m(y-15,_,167),4.8,6,ja),l.box(m(y,.1,180),m(y-15,_,163),.66,.44,h%2?Ox:"#b386ff");for(let S=0;S<3;S++)l.box(m(y-16,_-S*1.23,163),m(y-14,_-S*1.23,163),.3,.52,gu)}}for(let g=0;g<90;g++){let y=function(E,A,I){return new ee(A*Math.cos(E),I,A*Math.sin(E))},m=g*jn/90,v=m+jn/90,_=86+h*12,S=76+7*h;d.box(y(m,_,S),y(v,_,S),3.7,1.3,ja),f.box(y(m,_,S-.73),y(v,_,S-.73),.41,.2,h%2?Ox:Bx)}}return d.build(u),f.build(u,"gl_FragColor=vec4(mist(vCol*1.23),1.);"),o.build(t,op+"gl_FragColor=vec4(mist(vCol),1.);"),l.build(t,op+"gl_FragColor=vec4(mist(vCol*1.23),1.);"),{rt:n,res:i,active:s,plates:c,crown:u,cutY:np,arena:!0,height:0}}function Vx(){let t=new ee,e=new ee,n,i,s,r;function a(o){let l=o.focus||o.me,c=o.time-i,u=n!==l||c<0||c>.25;r=u?l.speed:ts(r,l.speed,9,c);let d=te(o.classic?(r-33)/9:(r-45)/12,0,1),f=d*d*(3-2*d);if(u)t.copy(l.f),e.copy(l.u),s=f;else if(c>0){let h=te((l.speed-36)/21,0,1),p=te((1-t.dot(l.f))*14,0,1);t.lerp(l.f,1-Math.exp(-c*(12+6*h+12*p))).normalize();let x=t.dot(l.f);x<Math.cos(.28)&&(t.addScaledVector(l.f,-x).setLength(Math.sin(.28)),t.addScaledVector(l.f,Math.cos(.28)).normalize()),e.lerp(l.u,1-Math.exp(-c*(7+4*h))).normalize(),s=ts(s,f,6,c)}return n=l,i=o.time,s}return{forward:t,up:e,track:a,get speed(){return r}}}function Hx(t){let e=(m=!0)=>new Jn(1,1,{depthBuffer:m}),n=new lr,i=new ga(-1,1,1,-1,0,1),s=e(),r=e(!1),a=e(!1),o=e(),l=new Ot(new En(2,2));l.frustumCulled=!1,n.add(l);let c=m=>new on({vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1,uniforms:{src:{value:s.texture},glow:{value:r.texture},delta:{value:new Ze},boost:{value:0},hit:{value:0},time:{value:0}},fragmentShader:"varying vec2 v;uniform sampler2D src,glow;uniform vec2 delta;uniform float boost,hit,time; void main(){"+m+"}"}),u=c(`
 vec3 c=vec3(0.);
 for(int i=0;i<4;i++){vec2 p=v+(vec2(float(i/2),float(i%2))-.5)*delta*1.6;
 vec3 k=texture2D(src,p).rgb;c+=k*smoothstep(.72,1.,max(max(k.x,k.y),k.z))*.25;}
 gl_FragColor=vec4(c,1.);`),d=c(`
 vec3 c=texture2D(src,v).rgb*.2;
 for(int i=1;i<=4;i++){float d=float(i)*1.6; c+=(texture2D(src,v+delta*d).rgb+texture2D(src,v-delta*d).rgb)*(.2-.04*float(i));}
 gl_FragColor=vec4(c,1.);`),f=c(`
 vec2 p=v-.5;float r=dot(p,p);vec2 d=p*r*(.007+.021*boost);
 vec3 c=texture2D(src,v).rgb;
 c.r=texture2D(src,v+d).r;c.b=texture2D(src,v-d).b;
 if(boost>.02){
 vec3 b=vec3(0.);
 for(int i=0;i<5;i++)b+=texture2D(src,v-p*r*.029*float(i)).rgb;
 c=mix(c,b*.2,boost*smoothstep(.035,.22,r));
 float angle=atan(p.x,p.y);float z=fract(sin(floor(angle*330.))*3942.6);
 c+=vec3(.62,.85,1.)*smoothstep(.21,.38,r)*step(.89,z)*boost*(.4+.31*sin(z*45.+time*32.+r*22.));
 }
 vec3 glowC=texture2D(glow,v).rgb;
 c+=glowC*.54*(1.-c*.44);
 c=(c-.4)*1.07+.395;
 c*=1.-r*.67;
 c+=vec3(1.,.092,.014)*r*hit*2.3;
 c+=.026*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5);
 gl_FragColor=vec4(c,1.);`);function h(m,v,y,_,S){l.material=m,m.uniforms.src.value=y.texture,m.uniforms.delta.value.set(_,S),t.setRenderTarget(v),t.render(n,i)}function p(m,v,y=2){t.setSize(m,v,!1),s.samples!==y&&s.dispose(),s.samples=y,s.setSize(m,v),o.setSize(Math.ceil(m*.4),Math.ceil(v*.4)),r.setSize(Math.ceil(m/3),Math.ceil(v/3)),a.setSize(r.width,r.height)}let x=new tn;function g(m,v,y,_,S,E){if(y){x.copy(v),x.view&&(x.view.offsetY*=-1),x.updateProjectionMatrix(),x.position.y=(y.height||0)*2-x.position.y,x.up.set(-v.up.x,v.up.y,-v.up.z);let A=v.getWorldDirection(new V);A.y*=-1,x.lookAt(x.position.clone().add(A)),y.rt.value=null,y.arena?(y.cutY.value=y.height+.06,y.plates.visible=!1):y.obj.visible=!1,t.setRenderTarget(o),t.render(m,x),y.arena?(y.cutY.value=-2e3,y.plates.visible=!0):y.obj.visible=!0,y.rt.value=o.texture,y.res.value.set(s.width,s.height)}t.setRenderTarget(s),t.render(m,v),h(u,r,s,1/s.width,1/s.height),h(d,a,r,1/r.width,0),h(d,r,a,0,1/r.height);for(let[A,I]of Object.entries({time:_,boost:S,hit:E}))f.uniforms[A].value=I;h(f,null,s,0,0)}return{resize:p,draw:g}}function JT(t){let e=[-1,1].map(n=>{let i=new Dt,s=new kt(new Float32Array(144),3),r=[],a=[];for(let c=0;c<24;c++){r.push(c/23,0,c/23,1);let u=c*2;c&&a.push(u-2,u-1,u,u,u-1,u+1)}i.setAttribute("position",s),i.setAttribute("uv",new It(r,2)),i.setIndex(a);let o=_n(`
   uniform float intensity;
   void main(){
    float x=abs(st.y-.5)*2.;
    float core=1.-smoothstep(.0,.16,x);
    float fall=(1.-smoothstep(.32,1.,st.x));
    vec3 col=paint*1.1+vec3(.69,.46,.24)*core;
    gl_FragColor=vec4(col,fall*(.92*core+.75*exp(-x*3.))*(.63+intensity*.36));}
  `,{side:Pt,transparent:!0,depthWrite:!1,blending:Hn,forceSinglePass:!0},{intensity:{value:0}}),l=Un(t,i,o);return l.frustumCulled=!1,(c,u)=>{if(l.visible=c.speed>6&&c.alive,!l.visible)return;o.uniforms.intensity.value=u;let d=Math.cos(c.lean),f=Math.sin(c.lean);for(let h=0;h<24;h++){let p=h/23,x=p*(3.25+u*2.35),g=n*.298*d+1.49*f,m=1.49*d-n*.298*f,v=c.p.clone().addScaledVector(c.r,g+n*x*.058-c.turn*x*x*.016).addScaledVector(c.u,m-.113*x).addScaledVector(c.f,-1.84-x),y=.158+u*.18+p*.16;for(let _=0;_<2;_++){let S=v.clone().addScaledVector(c.u,(_-.5)*y*2).addScaledVector(c.r,(_-.5)*y*n*.78);s.setXYZ(h*2+_,S.x,S.y,S.z)}}s.needsUpdate=!0}});return(n,i)=>e.forEach(s=>s(n,i))}function Gx(t){let e=new vh({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1}),n=new lr,i=new tn(54,1,.082,2300),s=Hx(e);function r(){let se=new gn;return n.add(se),se}let a=r(),o=r(),l=r(),c=Ax(n),u=Ix(a),d=ap(a,0);Cx(n);let f=Nx(l),h=kx(l),p=new gn,x=new gn;o.add(p,x),Rx(p),Dx(p),Px(x);let g=lp(p),m=lp(x,1),v=JT(l),y=rs.map((se,Ee)=>({...ap(l,Ee),trail:Fx(l,Ee)})),_=zx(l),S=_.burst,E=new ee,A=0,I,T=Vx(),{forward:M,up:R,track:b}=T,U=new vt,k=new ee,F=0,O=0,B=0,W=1,q=0,K=!1;function ne(){let se=K?1920:innerWidth,Ee=K?1080:innerHeight,we=K?1:Math.min(1.5,devicePixelRatio,Math.sqrt([15e5,87e4,25e5][q]/(se*Ee)))*(q===0?W:1);s.resize(Math.floor(se*we),Math.floor(Ee*we),K?2:q===2?4:q===1||W<.85?0:2),i.aspect=se/Ee,i.updateProjectionMatrix()}ne(),addEventListener("resize",ne);function me(se,Ee,we,Y,Q){let fe=!se,Ce=!fe,Se=se?.district?m:g,nt=K||!!(Q&&se?.program?.cutaway);if(ip.value=nt&&se?se.focus.y+6.5:2e3,Se.crown.visible=!nt&&!se?.overview,p.visible=!se?.district,x.visible=!!se?.district,a.visible=fe,o.visible=!fe&&Ce,l.visible=!fe,sp.value=Y,tp.value=Ce?1:0,fe){let Ye=B+Math.sin(Y*.23)*.091;d.group.rotation.y=Ye;let P=i.aspect<1.17;i.fov=P?44:32;let je=P?Math.max(6,5.75/i.aspect):Math.max(5.85,11.27/i.aspect);i.position.set(-.83*je,1.83+.146*Math.sin(Y*.36),.558*je),i.up.set(0,1,0),i.lookAt(0,1.07,0),i.setViewOffset(innerWidth,innerHeight,P?0:-innerWidth*.146,P?-innerHeight*.057:-innerHeight*.019,innerWidth,innerHeight),du.value.set(0,0,0),F=0,pu.value=0}else{i.clearViewOffset();let Ye=!se.overview&&we===3,P=se.focus||se.me;du.value.copy(P.p),pu.value=+P.braking,F=b(se),v(P,F),f(se),h(se.guide?.points,se.guide?.color,se.guide?.fade||0),P.alive||(P.impact=Math.max(0,P.impact-Ee*1.6)),O=Math.max(O-Ee*3,P.impact*.63,0),y.forEach(({group:Ne,body:ue,shadow:ze,trail:wt,lights:Tt},L)=>{let w=se.bikes[L];if(!w){Ne.visible=!1,wt({trail:[]});return}let X=w.team===0?gi.value:w.rgb??(w.rgb=Nn(w.dye));L&&ue.material.uniforms.livery.value.copy(X),w.fall&&(w.fall.elapsed=(w.fall.elapsed||0)+Ee);let j=!!w.fall&&w.fall.elapsed<.68;if(Ne.visible=(w.alive||j)&&!(Ye&&P===w&&!se.intro)&&w.p.distanceToSquared(P.p)<(se.district?805:380)**2,Ne.visible){Ne.position.copy(w.p);let re=w.p.distanceToSquared(P.p);ue.userData.lod(re<1?q===1?1:q===2?3:2:re<484?1:0),Ne.quaternion.setFromRotationMatrix(U.makeBasis(w.r,w.u,k.copy(w.f).negate())),ue.material.uniforms.distanceRolled.value=w.roll;let{spill:J,source:De}=ue.material.uniforms;if(w.shine?.owner){let ae=w.shine.owner.i;De.value.copy(w.shine.at),J.value.copy(se.bikes[ae].team===0?gi.value:Nn(se.bikes[ae].dye)).multiplyScalar(1.13-w.shine.d*.25)}else J.value.setRGB(0,0,0);if(ue.position.y=.095*(1-Math.cos(w.lean))-(w.landing||0)*.05,ue.rotation.z=-w.lean-(w.sway||0),ue.rotation.y=0,L&&(ue.material.uniforms.brake.value=+!!w.braking),ue.rotation.x=te(w.vh*.016,-.19,.22),ze.position.y=.045-w.h,ze.visible=!w.air&&!w.bank,j){let ae=w.fall.elapsed,Re=te(ae/.28,0,1),Le=Re*1.52+.21*Math.sin(19*ae)*Math.exp(-ae*3);Ne.position.addScaledVector(w.f,Math.min(w.speed,37)*(1-Math.exp(-4.2*ae))*.16),ue.position.y=.48*Re+Math.abs(Math.sin(ae*18))*.17,ue.rotation.z=-w.fall.side*Le,ue.rotation.y=w.fall.side*ae*1.48,ue.rotation.x=.1*Math.sin(ae*13)}for(let ae of Tt)ae.scale.set(w.braking?3:1.6,w.boost?1.35:.69,1)}wt(w,P,X)}),_.draw(Ee);let je=te(T.speed/(se.classic?35:53),0,1),He=Ye?-.68:we===2?11.2:we?5.15:7.32+je*.54,ke=Ye?1.68:we===2?9.5:we?2.08:4.25,Ae=P.f;if(i.position.copy(P.p).addScaledVector(M,-He).addScaledVector(R,ke),Ce){se.district||(i.position.x=te(i.position.x,-155.7,155.7),i.position.z=te(i.position.z,-155.7,155.7)),Se.height=P.deck.height(P.x,P.z),Se.active.value=P.deck.axis||P.air||P.bank||q===1||q===0&&W<.85?-100:Se.height;for(let Ne of se.district?In:yn){if(!Ne.contains(i.position.x,i.position.z))continue;let ue=Ne.height(i.position.x,i.position.z);ue>P.y+2.6&&ue<i.position.y+1.6&&Ne!==P.deck&&(i.position.y=Math.max(P.y+1.5,ue-1.6))}i.position.y-=.32*P.landing;for(let Ne=1;Ne<=16;Ne++){let ue=Ne/16,ze=P.x+(i.position.x-P.x)*ue,wt=P.z+(i.position.z-P.z)*ue,Tt=!1;for(let L of se.district?In:yn){if(L===P.deck&&!P.air||!L.contains(ze,wt))continue;let w=L.height(ze,wt);if(!(w<=P.y+1.6)&&w<P.y+1.4+(i.position.y-P.y-1.4)*ue+1.05){let X=Math.max(.12,(Ne-1)/16);i.position.x=P.x+X*(i.position.x-P.x),i.position.z=P.z+X*(i.position.z-P.z),i.position.y=Math.max(P.y+1.55,Math.min(i.position.y,w-1.24)),Tt=!0;break}}if(Tt)break}}if(P.bank||P.air&&P.releaseTilt){let Ne=new ee(P.u.x,0,P.u.z);i.position.addScaledVector(Ne,Ye?.25:we===2?0:we?-.1:-.55),i.position.y+=Ne.length()*(Ye?.18:we?1.38:1.75)}if(i.position.y+=(Math.random()-.5)*.1*O,Ce&&se.district&&(P.y>=0&&(i.position.y=Math.max(.85,i.position.y)),u0(i.position,Sh(i.position.y)+.65)),i.up.copy(R).lerp(new ee(0,1,0),P.bank?.54:.55).addScaledVector(P.r,P.lean*(Ye?.14:.073)+(P.sway||0)*.24).normalize(),k.copy(P.p).addScaledVector(M,2).addScaledVector(Ae,4).addScaledVector(R,.36),Ye&&k.copy(i.position).addScaledVector(Ae,25).addScaledVector(P.r,P.turn*2.7).addScaledVector(R,-1.34),P.bank){let Ne=P.bank,ue=Ye?25:12,ze=qt(Ne.s+Ne.dir*ue),wt=(1-Ne.dx*ze.dx-Ne.dz*ze.dz)*At;k.addScaledVector(new ee(Ne.dx,0,Ne.dz),wt)}if(i.lookAt(k),Ce&&se.intro>0){let Ne=se.intro*se.intro*(3-2*se.intro);i.position.lerp(se.district?new ee(330,300,420):new ee(116,102,171),Ne),i.up.lerp(new ee(0,1,0),Ne),k.lerp(new ee(0,12,0),Ne),i.lookAt(k)}i.fov=(Ye?73:we===2?63:we?61:56)+je*9+F*7+(i.aspect<1?9:0)}if(se?.overview){let Ye=se.focus,P=Ye.x,je=Ye.x,He=Ye.z,ke=Ye.z;for(let ze of se.bikes)!ze.alive||ze.p.distanceToSquared(Ye.p)>400*400||(P=Math.min(P,ze.x),je=Math.max(je,ze.x),He=Math.min(He,ze.z),ke=Math.max(ke,ze.z));let Ae=new ee((P+je)/2,Math.max(0,Ye.y*.4),(He+ke)/2),Ne=te(Math.max((je-P+46)/i.aspect,ke-He+44)*.98,59,620),ue=A&&I===Ye?1-Math.exp(-Ee*4.8):1;I=Ye,E.lerp(Ae,ue),A+=(Ne-A)*ue,se.eyeHeight=A,i.position.copy(E),i.position.y+=A,i.position.z+=A*.41,i.up.set(0,1,0),i.lookAt(E),i.fov=65,Se.active.value=-100}else A=0;Q&&Q(i),i.updateProjectionMatrix(),c.position.copy(i.position),s.draw(n,i,fe?u:Ce&&Se.active.value>-90&&!(se.intro>.01)?Se:null,Y,F,se?.focus.impact||0)}return{render:me,film(se){K=se,ne()},track:b,explode:S,reset(){A=0,I=null,_.reset(),O=F=0},orbit(se){B+=se},grade(se){q=se,W=1,ne()},quality(se){q||(W=se,ne())}}}var _e=t=>document.getElementById(t),Je=(t,e)=>{_e(t).textContent!==e&&(_e(t).textContent=e)},xi;try{xi=Gx(_e("world"))}catch(t){throw Je("loading","\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F"),t}var $s=0,Hr=0,et="home",z=null,Js=0,Zs=!1,Br=0,eo=0,_s=0,gl=0,Zx="",_u="",Tu="",Eu=0,Ms=new Set,Vr=[],KT=_e("map").getContext("2d"),Ss=["#ff521e","#70ffbc","#ffca32","#efeaff"],jT="\u5149\u5899\u6301\u7EED 7 \u79D2\uFF0C\u53CB\u519B\u4E5F\u4F1A\u53D7\u4F24\u3002\u4E09\u5C42\u4E92\u901A\uFF1A\u9EC4\u7EFF\u8272\u5761\u9053\u4E0A\u4E0B\u5C42\uFF0C\u4EFB\u610F\u8FB9\u6CBF\u6216\u6D1E\u53E3\u6309\u7A7A\u683C\u98DE\u964D\u622A\u51FB\u3002Q \u534F\u540C\u5206\u5DE5\uFF0C\u518D\u6309\u96C6\u4E2D\u56F4\u5835\uFF0CX \u6218\u672F\u4FEF\u89C6\uFF0C\u6309\u4F4F W \u659C\u5207\u4E0A\u5899\uFF0C\u7A7A\u683C\u8E6C\u79BB\u3002";function to(t){let e=Math.floor(t*100),n=i=>String(i).padStart(2,"0");return n(Math.floor(e/6e3))+":"+n(Math.floor(e/100)%60)+"."+n(e%100)}function vs(){Zd(),lu(Zs)}var Gr=fx(to),Au=ax(xi,to,()=>Zs),xs=[];function $x(){if(et!=="home")return;vs();let t=dl[Mt],e=n=>ep(t,n);Au.open(e(),{restore:e},t.clips,Ss[_s],()=>ys(t,!0))}function Jx(){et==="result"&&xs.length&&(vs(),Au.open(z,Ks.reel,xs,Ss[_s]))}var Ks,zn=!1;function Kx(){ws||et!=="ride"||!Nt&&z.me.alive||Gr.open(z,Ks,!0,Ss[_s])}function jx(){et==="result"&&Gr.open(z,Ks,!1,Ss[_s])}function Qx(){et!=="ride"||!Nt&&z.me.alive||(z.directed=!1,lx(z))}var no=1,ws=!1;function ev(){return no||z.program.at()[2]}function tv(){if(et!=="ride"||!Nt&&z.me.alive)return;let t=z.replay?[0,1,2,4,.5,.25]:[1,2,4,.5];no=t[(t.indexOf(no)+1)%t.length]}function Mu(){if(!z.directed)return;let t=z.bikes[z.program.at()[1]];t.alive&&(z.focus=t),z.program.update()}function nv(){!z?.replay||et!=="ride"||(z.overview&&Cu(),z.directed=!z.directed,z.directed&&(Js=2),Mu())}function iv(){ws||!z?.replay||et!=="ride"||(Wr(Fi.seed,!0),js("ride"),z.intro=0,xl=0,Je("count","\u5B9A\u4F4D\u4E2D"))}var Mt=0,vu=0,Nt=!1,Fi=!1,yu=-1;function ki(t){Mt=t,lv()}function sv(){vu=(vu+1)%3,Ys=1,fp=0,vl=.016,xi.grade(vu),Je("grade","\u753B\u8D28\u3000"+["\u81EA\u52A8","\u6D41\u7545","\u7CBE\u7EC6"][vu])}function ys(t=!1,e=!1,n){zn=e,t===!0&&ki(1),Fi=t,Nt=!0,Wr(n)}var Wx=5,yl=null;function rv(){let t=z.me.squad,e=Math.max(t.strikeAt??-1/0,t.askAt??-1/0),n=z.time-e;if(Mt!==0||Nt||!z.me.alive||z.left<=2||z.classic||n>Wx||z.time<1&&!t.askAt){z.guide=null;return}let i=z.guide;if(!i||yl!==e||i.role!==z.me.role||i.target!==z.me.target||z.time-i.at>=.1){let s=Eg(z.me,z);if(!s){z.guide=null;return}yl!==e&&(yl=e,Tu=(t.commandUntil>z.time?t.order>z.time?"\u96C6\u4E2D\u56F4\u5835":"\u534F\u540C\u5206\u5DE5":"\u961F\u53CB\u534F\u540C")+"\u3000\xB7\u3000"+s.label+"\u3000"+s.target.name,Eu=z.time+1.6),z.guide={...s,color:Ss[_s],at:z.time,role:z.me.role}}z.guide.fade=Math.min(1,n/.18,(Wx-n)/.55)}function av(){et!=="ride"||Nt||Tg(z)&&(yl=null,rv(),ms("pass"))}function ov(){zn||!["ride","start","pause"].includes(et)||!Nt||!z||!z.me.alive||(Nt=!1,no=1,z.focus=z.me,_e("hud").classList.remove("observing"),_e("broadcastBar").hidden=!0,z.me.squad.runner===z.me&&(z.me.shortcut=null,z.me.squad.runner=null),Fi=!1,z.assisted=!0,_e("watching").hidden=!0,_e("order").hidden=Mt!==0||z.left===2)}function lv(){Je("reelTitle",dl[Mt].clips[0].title),Je("reelSeed","#"+dl[Mt].seed),Je("track","\u6DF1\u7A7A\u67A2\u7EBD\u3000/\u3000960 M"),["squad","hunt","solo"].forEach((t,e)=>_e(t).classList.toggle("on",e===Mt)),_e("info").innerHTML=["\u5168\u5458\u5730\u9762\u51FA\u53D1",["4 \u961F \xD7 4 \u4EBA","1 \u5BF9 4","12 \u4EBA\u6DF7\u6218"][Mt],["\u53CB\u4F24\u5F00\u542F","\u7A81\u7834\u56F4\u5835","\u5404\u81EA\u4E3A\u6218"][Mt]].join('<i class="sep"></i>')}Ss.forEach((t,e)=>{let n=document.createElement("button");n.className="swatch"+(e?"":" on"),n.style.setProperty("--ink",t),n.title=["\u7194\u6A59","\u8584\u8377","\u7425\u73C0","\u51B0\u767D"][e],n.setAttribute("aria-label",n.title),n.onclick=()=>{_s=e,gi.value.copy(Nn(t)),document.querySelectorAll(".swatch").forEach((i,s)=>i.classList.toggle("on",s===e)),ms("ui")},_e("paints").append(n)});function js(t){Gr.close(),Hr=$s=0,et=t,Ms.clear(),document.querySelectorAll(".down").forEach(e=>e.classList.remove("down")),_e("home").hidden=!["home","guide"].includes(t),_e("tools").hidden=t!=="home",_e("hud").hidden=!["start","ride","end"].includes(t),_e("layer").hidden=!["guide","pause","result"].includes(t),t!=="ride"&&gs(null)}function cp(t,e,n){ws||(zn&&(e==="crash"?t=n.name+"\u3000\u51FA\u5C40":n||(t="")),(!n||!n.i||e==="crash")&&ms(e),n&&["crash","bump","graze","hit","ceiling"].includes(e)&&xi.explode(n,e==="crash"?140:e==="graze"?21:43),e==="crash"?n.i===0?(_u=t,Vr.push({text:t,at:z.time})):Vr.push({text:t,at:z.time}):t&&(Tu=t,Eu=z.time+.82))}function Wr(t,e=!1){ws=e,vs();let n=Fi===!0,i=!!Fi&&!n;no=i?0:1,z=n?qh(!0,cp,598945,1):i?ep(Fi,cp):Ba(!0,cp,t??1+Math.floor(Math.random()*9999999),Mt,1),z.classic=n,z.broadcast=zn,i&&(z.program=vx(z,Fi),z.directed=!0,Mu(),Je("jumpClip",Fi===Qd?"\u770B\u5939\u51FB [J]":"\u8DF3\u5230\u7CBE\u5F69\u65F6\u523B [J]")),_e("autoCam").hidden=_e("jumpClip").hidden=!i,zn&&(z.me.name="APEX"),xs=[],Ks=ox(z),yl=null,_e("hud").classList.toggle("observing",Nt),_e("watching").disabled=zn,_e("broadcastBar").hidden=!0,_e("sign").hidden=!0,_e("sign").label=null,_e("scope").hidden=!z.district,Je("scope","\u6218\u672F\u4FEF\u89C6\u3000[X]"),z.assisted=Nt,yu=-1,_e("watching").hidden=!Nt,_e("order").hidden=Mt!==0||Nt,Je("watching",zn?"\u7EAF\u89C2\u6218\u3000/\u3000"+z.focus.name:(n?"\u7ECF\u5178\u56DE\u653E 3.0\u3000#":"AI \u89C2\u6218\u3000#")+z.seed+"\u3000/\u3000T \u63A5\u7BA1"),Je("total","/ "+z.bikes.length),Fi&&(Js=2),xi.reset(),z.intro=1,_e("jumpKey").hidden=_e("jumpTouch").hidden=!1,_e("tier").hidden=_e("ready").hidden=!1,js("start"),Br=2.95,eo=performance.now(),gl=0,_u="",Tu="",Eu=0,Vr.length=0,Je("posLabel","\u5B58\u6D3B  /  ALIVE"),Je("note",""),Je("count","3"),ws||ms("tick"),fv()}function Su(t,e,n,i){Je("tag",t),Je("title",e),_e("copy").innerHTML=n,_e("resume").firstElementChild.textContent=i,_e("again").hidden=et!=="pause",_e("highlights").hidden=et!=="result",_e("review").hidden=et!=="result",_e("back").hidden=et==="guide",_e("back").querySelector("small").textContent=et==="pause"?"B":"ESC"}function cv(){js("guide"),Su("PILOT MANUAL","\u9A7E\u9A76\u6307\u5357",`
 <article><b>\u5149\u5899\u751F\u5B58</b>\u3000\u540C\u8272\u4E3A\u961F\u53CB\uFF0C\u53CB\u519B\u5149\u5899\u540C\u6837\u81F4\u547D\u3002\u6BCF\u6BB5\u5899\u4FDD\u7559 ${ti} \u79D2\uFF0C\u51FA\u5C40\u540E\u4ECD\u7136\u6709\u6548\u3002\u6D45\u89D2\u53EF\u6ED1\u5F00\uFF0C\u6B63\u649E\u5916\u5899\u6216\u9AD8\u901F\u649E\u5165\u5149\u5899\u4F1A\u51FA\u5C40\u3002\u6309\u7A7A\u683C\u8DC3\u5347\uFF0C\u9760\u8FD1\u9AD8\u53F0\u8FB9\u6CBF\u6309\u7A7A\u683C\u98DE\u964D\u3002\u6D88\u8017 32% \u80FD\u91CF\uFF0C\u51B7\u5374 6 \u79D2\u3002</article>
 <article><b>\u63A7\u901F</b>\u3000\u751F\u5B58\u6A21\u5F0F\u4E0B\uFF0C\u677E\u6CB9\u95E8\u4EE5 130 km/h \u5DE1\u822A\u3002\u6309\u4F4F W \u63D0\u5230 162\uFF0C\u51B2\u523A\u6700\u9AD8 205\u3002\u5165\u5F2F\u70B9\u5239 S \u6536\u7D27\u8F6C\u5F2F\uFF0C\u6309\u4F4F\u964D\u81F3 90\u3002\u5239\u8F66\u4F18\u5148\u4E8E\u51B2\u523A\u3002</article>
 <article><b>\u6DF1\u7A7A\u67A2\u7EBD</b>\u3000${2*Gt} \xD7 ${2*Gt} \u7C73\u7684\u4E09\u5C42\u7ACB\u4F53\u7ADE\u6280\u573A\uFF1A\u5730\u9762\u300116 \u7C73\u4E2D\u5C42\u300132 \u7C73\u9876\u5C42\u3002\u6240\u6709\u8F66\u961F\u548C\u8F66\u624B\u90FD\u4ECE\u5730\u9762\u51FA\u53D1\uFF0C\u5404\u81EA\u7AD9\u5728\u573A\u5730\u56DB\u5468\u4E0D\u540C\u7684\u4F4D\u7F6E\u3002\u4E2D\u5C42\u662F\u4E00\u5708\u5BBD 114 \u7C73\u7684\u73AF\u5F62\u5E73\u53F0\uFF0C\u9876\u5C42\u738B\u5EA7\u60AC\u5728\u4E2D\u592E\u5185\u5EAD\u4E0A\u7A7A\uFF0C\u4E24\u5C42\u90FD\u662F\u534A\u900F\u660E\u7684\u7F51\u683C\u73BB\u7483\uFF0C\u4E0A\u4E0B\u5C42\u7684\u8F66\u548C\u5149\u5899\u4E92\u76F8\u770B\u5F97\u89C1\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u5404\u5C42\uFF1A\u5916\u5708\u5730\u9762\u767B\u4E0A\u4E2D\u5C42\uFF0C\u4E2D\u5C42\u5F15\u6865\u767B\u4E0A\u738B\u5EA7\uFF0C\u5185\u5EAD\u5761\u5728\u4E2D\u5C42\u4E0E\u5185\u5EAD\u5730\u9762\u4E4B\u95F4\u5F80\u8FD4\u3002\u4E2D\u5C42\u6BCF\u8FB9\u548C\u738B\u5EA7\u4E2D\u592E\u5404\u6709\u4E00\u4E2A\u6D1E\u53E3\uFF0C\u5730\u9762\u4E0A\u7684\u9EC4\u7EFF\u8272\u65B9\u6846\u6807\u51FA\u843D\u70B9\uFF1B\u4EFB\u4F55\u8FB9\u6CBF\u548C\u6D1E\u53E3\u90FD\u80FD\u76F4\u63A5\u843D\u4E0B\uFF0C\u9760\u8FD1\u65F6\u6309\u7A7A\u683C\u98DE\u964D\uFF0C\u4ECE\u9AD8\u5904\u622A\u51FB\u4E0B\u65B9\u7684\u5BF9\u624B\u3002\u5916\u5708\u5F27\u5F62\u5899\u53EF\u4EE5\u8D34\u58C1\uFF1A\u65F6\u901F\u8FBE\u5230 144 km/h \u540E\u659C\u5207\u5916\u6CBF\uFF0C\u5411\u573A\u5185\u8F6C\u5411\u79BB\u5899\uFF0C\u6216\u6309\u7A7A\u683C\u8E6C\u79BB\u3002\u8F66\u961F\u6218\u6309 Q \u534F\u540C\u5206\u5DE5\uFF0C\u518D\u6309\u96C6\u4E2D\u56F4\u5835\uFF0C\u961F\u53CB\u4F1A\u7528\u865A\u7EBF\u6807\u51FA\u5E0C\u671B\u4F60\u53BB\u7684\u4F4D\u7F6E\u548C\u8DEF\u7EBF\uFF1B\u961F\u53CB\u51C6\u5907\u534F\u540C\u51FA\u51FB\u65F6\u4E5F\u4F1A\u81EA\u52A8\u663E\u793A\u3002\u6309 X \u5207\u6362\u6218\u672F\u4FEF\u89C6\u3002</article>
 <article><b>\u78B0\u649E</b>\u3000\u91D1\u6807\u4E3A\u968F\u673A\u7CBE\u82F1\u8F66\u624B\u3002\u4FA7\u649E\u4F1A\u6270\u52A8\u91CD\u5FC3\uFF0C\u677E\u5F00\u65B9\u5411\u952E\u8BA9\u8F66\u8EAB\u56DE\u7A33\u3002\u731B\u70C8\u6216\u8FDE\u7EED\u649E\u8F66\u80FD\u4F7F\u53CC\u65B9\u6454\u5012\u51FA\u5C40\u3002</article>
 <article>\u80FD\u91CF\u81EA\u7136\u6062\u590D\uFF0C\u4FA7\u64E6\u4E0D\u56DE\u80FD\u3002\u8F66\u961F\u4F1A\u5206\u5934\u76EF\u9632\u6216\u96C6\u4E2D\u56F4\u5835\u3002\u4E09\u4EBA\u56F4\u5835\u65F6\uFF0C\u4E00\u4EBA\u8D34\u8EAB\u3001\u4E00\u4EBA\u6A2A\u5207\u3001\u4E00\u4EBA\u9884\u5224\u8DF3\u8DC3\u548C\u843D\u70B9\u3002\u5BF9\u624B\u65E0\u6CD5\u8D77\u8DF3\u65F6\uFF0C\u7B2C\u4E09\u4EBA\u4F1A\u5C01\u4F4F\u4FA7\u8DEF\u3002O \u5F00\u5C40\u7EAF\u89C2\u6218\uFF0CV \u89C2\u6218\u53EF\u7528 T \u63A5\u7BA1\u3002\u89C2\u6218\u6309 Z \u6253\u5F00\u6218\u672F\u677F\uFF0CN \u5207\u6362\u8F66\u624B\uFF0C\u8D5B\u540E\u6309 L \u67E5\u770B\u672C\u5C40\u8DEF\u7EBF\uFF0C\u6309 H \u56DE\u770B\u7CBE\u5F69\u7247\u6BB5\u5E76\u5BFC\u51FA MP4\u3002C \u53EF\u5207\u81F3\u5934\u76D4\u89C6\u89D2\u3002\u9996\u9875\u5207\u6362\u8D5B\u5236\u540E\u70B9\u300C\u7CBE\u5F69\u56DE\u653E\u300D\u770B\u672C\u6A21\u5F0F\u7CBE\u9009\uFF0C\u70B9\u300C\u89C2\u770B\u5168\u5C40\u300D\u8DDF\u968F\u5BFC\u64AD\uFF0C\u6309 J \u8DF3\u5230\u7CBE\u5F69\u65F6\u523B\u3002\u56DE\u770B\u6CBF\u7528\u5F55\u5236\u65F6\u89C4\u5219\u3002</article>
 <div class="row">\u8F6C\u5411\u3000\uFF0F\u3000\u52A0\u901F\u3000\uFF0F\u3000\u5239\u8F66<strong>A D\u3000/\u3000W\u3000/\u3000S</strong></div>
 <div class="row">\u817E\u8DC3\u3000\uFF0F\u3000\u51B2\u523A\u3000\uFF0F\u3000\u5207\u6362\u89C6\u89D2<strong>\u7A7A\u683C\u3000/\u3000Shift\u3000/\u3000C</strong></div>
 <div class="row">\u8F66\u961F\u6218\u5206\u5DE5 \uFF0F \u96C6\u4E2D\u56F4\u5835<strong>Q</strong></div>
 <div class="row">\u6682\u505C\u3000\uFF0F\u3000\u91CD\u5F00\u3000\uFF0F\u3000\u58F0\u97F3<strong>Esc\u3000/\u3000R\u3000/\u3000M</strong></div>`,"\u8FD4\u56DE\u8F66\u5E93")}function bu(){["ride","start"].includes(et)&&(Zx=et,js("pause"),Su("SESSION PAUSED","\u6BD4\u8D5B\u6682\u505C",`<article>${(z.district?"\u6DF1\u7A7A\u67A2\u7EBD":"\u7ECF\u5178\u56DE\u653E")+"\u3000 /\u3000\u5269\u4F59 "+z.left+" \u8F86"}\u3000 \xB7\u3000${to(z.time)}</article>
 <article>${Nt?(zn?"\u7EAF\u89C2\u6218\uFF0C\u5168\u573A\u7531 AI \u9A7E\u9A76\u3002":"AI \u89C2\u6218\uFF0C\u6309 T \u63A5\u7BA1\u539F\u8F66\u624B\u3002")+"\u6309 Z \u663E\u793A\u5B9E\u65F6\u6218\u672F\uFF0CN \u5207\u6362\u8F66\u624B\uFF0CC \u5207\u6362\u89C6\u89D2\u3002":z.classic?"\u7ECF\u5178 3.0 \u56DE\u653E\u4FDD\u7559\u539F\u59CB\u573A\u5730\u4E0E 13 \u79D2\u5149\u5899\u3002":jT}</article>
 <div class="row">\u58F0\u97F3 <button id="sMute">${Zs?"\u5173\u95ED":"\u5F00\u542F"}\u3000 [ M ]</button></div><div class="row">\u89C6\u89D2 <button id="sCam">${["\u8FFD\u8F66","\u8FD1\u8DDD","\u9AD8\u4F4D","\u5934\u76D4"][Js]}\u3000 [ C ]</button></div>`,"\u7EE7\u7EED\u6BD4\u8D5B"),_e("sMute").onclick=dp,_e("sCam").onclick=hv)}function dp(){Zs=!Zs,vs(),lu(Zs),_e("wave").setAttribute("d",Zs?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14"),_e("sMute")&&Je("sMute",(Zs?"\u5173\u95ED":"\u5F00\u542F")+"\u3000 [ M ]")}function hv(){z&&(z.directed=!1),z?.overview&&Cu(),Js=(Js+1)%4,_e("sCam")&&Je("sCam",["\u8FFD\u8F66","\u8FD1\u8DDD","\u9AD8\u4F4D","\u5934\u76D4"][Js]+"\u3000 [ C ]")}function QT(){js("result"),xs=Ks.reel.clips(),_e("highlights").disabled=!xs.length,_e("highlights").firstElementChild.textContent=xs.length?"\u7CBE\u5F69\u56DE\u653E\u3000\xB7\u3000"+xs.length+" \u6BB5":"\u672C\u5C40\u6682\u65E0\u7CBE\u5F69\u7247\u6BB5",_e("highlights").lastElementChild.hidden=!xs.length;let t=!zn&&z.rank===1&&z.allies>0;t&&ms("win");let e=(r,a)=>'<div class="row">'+r+"<strong>"+a+"</strong></div>",n=0,i=!1;try{let r="rift.1.wins."+Mt;n=+localStorage.getItem(r),!z.assisted&&t&&(n=n+1,localStorage.setItem(r,String(n)),i=!0)}catch{n=0}if(zn){let r=z.bikes.find(o=>o.alive),a=r?Mt===0?["A \u961F","B \u961F","C \u961F","D \u961F"][r.team]:Mt===1?r.team?"\u8FFD\u51FB\u961F":"\u72EC\u884C\u8F66\u624B":r.name:"";Su(ss[Mt]+"   /   \u7EAF\u89C2\u6218",r?a+"\u83B7\u80DC":"\u5168\u5458\u51FA\u5C40",e("\u6BD4\u8D5B\u65F6\u957F",to(z.time))+e("\u5B58\u6D3B\u8F66\u624B",z.left+" / "+z.bikes.length)+e("\u5BF9\u5C40\u7F16\u53F7","#"+z.seed),z.replay?"\u91CD\u770B\u672C\u5C40":"\u518D\u770B\u4E00\u5C40");return}let s=e("\u4E2A\u4EBA\u5B58\u6D3B",to(z.me.deadAt??z.time))+e(Mt===0?"\u5168\u961F\u5C01\u9501":"\u5C01\u9501\u5BF9\u624B",z.me.squad.reduce((r,a)=>r+a.kills,0))+e("\u5BF9\u5C40\u7F16\u53F7","#"+z.seed)+(n?e("\u7D2F\u8BA1\u80DC\u573A",n):"");Su((z.classic?"\u7ECF\u5178 3.0":ss[Mt])+"   /   "+(Nt?"AI \u89C2\u6218":"SURVIVAL"),t?Mt===0?"\u8F66\u961F\u80DC\u5229":"\u6700\u540E\u751F\u8FD8":z.left?Mt===1?"\u7A81\u56F4\u5931\u8D25":(Mt===0?"\u8F66\u961F":"")+"\u7B2C "+z.rank+" \u540D":"\u5168\u5458\u51FA\u5C40",(_u?"<article>"+_u+"</article>":"")+s,Nt?"\u518D\u6B21\u89C2\u6218":"\u518D\u6765\u4E00\u5C40")}function wu(){ws=!1,zn=Nt=Fi=!1,xs=[],Ks=null,_e("watching").hidden=!0,Js=0,js("home"),z=null,xi.reset()}function up(){et==="pause"?(js(Zx),eo=performance.now(),vs()):et==="guide"?wu():["home","result"].includes(et)&&Wr()}function uv(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>_e("full").hidden=!0):document.documentElement.webkitRequestFullscreen?.()}for(let[t,e]of Object.entries({start:Wr,hold:bu,order:av,arena:Wr,observe:()=>ys(!1,!0),intel:Kx,switchCam:Qx,rate:tv,autoCam:nv,jumpClip:iv,highlights:Jx,review:jx,scope:Cu,grade:sv,watch:()=>ys(),featured:()=>ys(!0),spotlight:$x,watching:ov,squad:()=>ki(0),hunt:()=>ki(1),solo:()=>ki(2),resume:up,help:cv,again:Wr,back:wu,audio:dp,full:uv}))_e(t).onclick=()=>{e(),_e(t).blur()};var _l=null;_e("garage").onpointerdown=t=>{_l=t.clientX,t.currentTarget.setPointerCapture(t.pointerId)};_e("garage").onpointermove=t=>{_l!==null&&(xi.orbit((t.clientX-_l)*.009),_l=t.clientX)};_e("garage").onlostpointercapture=()=>_l=null;for(let t of document.querySelectorAll("[data-key]")){let e=t.dataset.key;t.onpointerdown=n=>{n.preventDefault(),t.setPointerCapture(n.pointerId),Ms.add(e),e==="KeyS"&&!z?.classic&&et==="ride"&&($s=.067),(e==="Space"||e==="KeyE")&&(Hr=.17),t.classList.add("down")},t.onlostpointercapture=()=>{Ms.delete(e),t.classList.remove("down")}}addEventListener("keydown",t=>{let e=t.code;if(!(t.metaKey||t.altKey||t.ctrlKey)&&!(Au.visible()||Gr.key(t))){if(e==="KeyH"&&et==="result"){Jx();return}e==="Enter"&&document.activeElement?.tagName==="BUTTON"&&document.activeElement.matches(":focus-visible")&&!document.activeElement.closest("[hidden]")||((e.startsWith("Arrow")||["Space","Enter","Escape"].includes(e))&&t.preventDefault(),Ms.add(e),!t.repeat&&((e==="KeyS"||e==="ArrowDown")&&et==="ride"&&!z.classic&&($s=.067),(e==="Space"||e==="KeyE")&&et==="ride"&&(Hr=.17),e==="KeyZ"&&Kx(),e==="KeyL"&&jx(),e==="KeyN"&&Qx(),e==="KeyY"&&tv(),e==="KeyD"&&nv(),e==="KeyJ"&&iv(),e==="KeyO"&&et==="home"&&ys(!1,!0),e==="KeyT"&&ov(),e==="KeyQ"&&av(),e==="KeyX"&&Cu(),e==="KeyV"&&et==="home"&&ys(),e==="KeyG"&&sv(),e==="KeyM"&&dp(),e==="KeyF"&&uv(),e==="KeyC"&&hv(),e==="Enter"&&up(),e==="KeyR"&&["pause","ride","result","end","start"].includes(et)&&Wr(),e==="KeyB"&&et==="pause"&&wu(),(e==="Escape"||e==="KeyP")&&(et==="pause"?up():["guide","result"].includes(et)?wu():bu()),et==="home"&&(["KeyA","ArrowLeft"].includes(e)&&ki((Mt+2)%3),["KeyD","ArrowRight"].includes(e)&&ki((Mt+1)%3),e==="KeyH"&&cv())))}});addEventListener("keyup",t=>Ms.delete(t.code));addEventListener("blur",()=>{Ms.clear(),bu()});document.addEventListener("visibilitychange",()=>{document.hidden&&bu(),eo=performance.now()});function e2(){let t=(...e)=>e.some(n=>Ms.has(n));return{steer:+t("ArrowRight","KeyD")-t("ArrowLeft","KeyA"),gas:t("ArrowUp","KeyW"),brake:t("ArrowDown","KeyS")||$s>0,jump:Hr>0,boost:t("ShiftLeft","ShiftRight")}}function t2(){let t=KT,e=176/(z.district?Gt:156);t.clearRect(0,0,430,430),t.lineJoin="round",t.lineCap="round";{if(t.fillStyle="#06132291",t.beginPath(),t.roundRect(39,39,352,352,z.district?At*e:0),t.fill(),t.strokeStyle="#ffcb9c",t.lineWidth=3,t.stroke(),z.district){t.strokeStyle="#42ebff99";let n=yt*e;t.beginPath(),t.roundRect(39+n,39+n,352-2*n,352-2*n,At*e-n),t.lineWidth=2,t.stroke()}for(let n of z.district?In:yn.slice(1)){if(n.code==="BASE"||n.road)continue;let i=Math.abs(n.height(z.focus.x,z.focus.z)-z.focus.y)<4;t.fillStyle=z.district?n.h>20?"#b18fff66":"#28e9c94a":n.axis?"#ffb9797a":Math.max(n.h,n.end)>15?"#b18fff51":"#28cfe942",t.strokeStyle=i?"#e7fcffcc":z.district?"#7dffe066":"#79e5ff55",t.lineWidth=1.5;let s=[215+n.x0*e,215+n.z0*e,(n.x1-n.x0)*e,(n.z1-n.z0)*e];t.fillRect(...s),t.strokeRect(...s)}if(z.district){t.lineWidth=1.6,t.strokeStyle="#7dbcde88",t.beginPath();let n=60*e;t.roundRect(39+n,39+n,352-2*n,352-2*n,(At-60)*e),t.stroke();for(let i of Mr){t.beginPath();for(let[r,a]of[[0,-Rn],[i.span,-Rn],[i.span,Rn],[0,Rn]]){let o=i.point(r,a);t.lineTo(215+o.x*e,215+o.z*e)}t.closePath();let s=i===z.focus.deck.road||i===z.focus.squad.runner?.shortcut?.road;t.fillStyle=s?"#c3ff586e":"#c3ff5825",t.strokeStyle=s?"#d7ff71":"#cdff7788",t.fill(),t.stroke()}}}for(let n=z.bikes.length-1;n>=0;n--){let i=z.bikes[n],s=i.team?i.dye:Ss[_s],r=215+i.x*e,a=215+i.z*e;{t.globalAlpha=Math.abs(i.y-z.focus.y)>5?.4:1,t.strokeStyle=s;for(let o of[!1,!0]){t.globalAlpha=o?.98:.19,t.lineWidth=o?4:2,t.beginPath();let l=!1;for(let c of i.trail)Math.abs(c.y-z.focus.y)<4===o?(t[l?"lineTo":"moveTo"](215+c.x*e,215+c.z*e),l=!0):l=!1;t.stroke()}t.globalAlpha=Math.abs(i.y-z.focus.y)>5?.52:1}if(!i.alive){t.globalAlpha=1;continue}Mt===0&&i===(Nt||!z.me.alive?z.focus.target:z.me.target||z.me.squad.target)&&(t.globalAlpha=1,t.strokeStyle="#fff4c6",t.lineWidth=2.8,t.beginPath(),t.arc(r,a,15+2*Math.sin(z.time*7),0,Math.PI*2),t.stroke()),i.elite&&(t.strokeStyle="#ffdc6b",t.lineWidth=3.6,t.beginPath(),t.moveTo(r,a-16),t.lineTo(r+15,a),t.lineTo(r,a+16),t.lineTo(r-15,a),t.closePath(),t.stroke()),t.save(),t.translate(r,a),t.rotate(Math.atan2(i.f.x,-i.f.z)),t.beginPath(),n!==z.focus.i?t.arc(0,0,8,0,Math.PI*2):(t.moveTo(0,-18),t.lineTo(13,14),t.lineTo(0,9),t.lineTo(-13,14),t.closePath()),t.lineWidth=n?3:4,t.fillStyle=s,t.strokeStyle=n?"#0c1327":"white",t.fill(),t.stroke(),t.restore(),t.globalAlpha=1}}function Cu(){!z?.district||!["start","ride","pause"].includes(et)||(z.directed=!1,z.overview=!z.overview,Je("scope",z.overview?"\u8FD4\u56DE\u9A91\u884C\u3000[X]":"\u6218\u672F\u4FEF\u89C6\u3000[X]"))}function n2(t){let e=_e("sign"),n="";if(!t.bank&&t.alive){if(t.deck.road&&!t.air){let s=t.deck.road,r=s.s(t.x,t.z),a=t.f.x*s.dx+t.f.z*s.dz>0?s.span-r:r;n=s.label+"\u3000 /\u3000 \u51FA\u53E3 "+Math.max(0,Math.round(a))+" M"}else if(!t.air&&t.y>=-.01){let s=165;for(let r of Vo){let a=r.x-t.x,o=r.z-t.z,l=a*t.f.x+o*t.f.z,c=a*t.r.x+o*t.r.z;l>24&&l<s&&Math.abs(c)<85&&l>Math.abs(c)*.65&&t.f.x*r.fx+t.f.z*r.fz>.38&&(s=l,n=(c<-9?"\u2196\u3000\u5DE6\u5207":c>9?"\u53F3\u5207\u3000\u2197":"\u2191\u3000\u76F4\u4E0A")+"\u3000 /\u3000 "+r.road.label+"\u3000 "+Math.round(Math.hypot(a,o))+" M")}}}let i=t.squad.runner;if(!n&&i?.alive&&i.shortcut&&i!==t&&Mt!==2){let s=i.shortcut;n=i.name+(s.arrived?"\u3000\u524D\u65B9\u62E6\u622A\u3000":"\u3000\u659C\u6865\u8FC2\u56DE\u3000")+s.enemy.name}e.hidden===!!n&&(e.hidden=!n),n&&(e.dataset.kind!=="chord"&&(e.dataset.kind="chord",e.label=null,e.replaceChildren(document.createElement("b"))),e.firstChild.textContent!==n&&(e.firstChild.textContent=n))}function fv(){let t=z.focus,e=z.elites?.filter(a=>a.alive).map(a=>a.name).join("\u3000");Je("elite",e?"\u7CBE\u82F1\u3000"+e:"");let n=t.alive&&(t.stress>.28||Math.abs(t.sway||0)>.19);_e("recovery").classList.toggle("onRail",!!t.bank&&!n),_e("recovery").hidden=!n&&!t.bank,(n||t.bank)&&Je("recovery",n?"\u5E73\u8861\u3000"+Math.round(Math.max(0,1-t.stress)*100)+"%":t.bank.bend?"\u8D34\u58C1\u8FC7\u5F2F\u3000/\u3000\u7A7A\u683C \u8E6C\u79BB":"\u8D34\u58C1\u884C\u9A76\u3000/\u3000\u7A7A\u683C \u8E6C\u79BB");let i=z.left===2&&z.teams===2&&t.alive&&!z.classic;if(i){let a=z.bikes.find(o=>o.alive&&o!==t);Je("status","\u6700\u7EC8\u5BF9\u51B3\u3000/\u3000"+a.name+"\u3000"+Math.round(t.p.distanceTo(a.p))+" M")}else Mt===0?_e("status").innerHTML=z.squads.map((a,o)=>'<span style="color:'+(o?a[0].dye:Ss[_s])+'">'+(zn?["A \u961F","B \u961F","C \u961F","D \u961F"]:["\u6211\u65B9","\u9752\u961F","\u73AB\u961F","\u7D2B\u961F"])[o]+" "+a.filter(l=>l.alive).length+"</span>").join(""):Je("status",z.classic?"\u7ECF\u5178 3.0\u3000/\u3000#598945":"");_e("broadcastBar").hidden=ws||!(et==="ride"&&(Nt||!z.me.alive)),_e("broadcastBar").hidden||(Je("rate",(no?"":"\u81EA\u52A8 ")+ev()+"\xD7 [Y]"),z.replay&&Je("autoCam",(z.directed?"\u5BFC\u64AD\u4E2D":"\u6062\u590D\u5BFC\u64AD")+" [D]")),_e("hud").classList.toggle("observing",Nt||!z.me.alive),zn?Je("watching",(z.replay?"\u7CBE\u9009\u56DE\u653E":"\u7EAF\u89C2\u6218")+"\u3000/\u3000"+t.name+"\u3000#"+z.seed):Nt&&z.me.alive&&!z.classic?Je("watching","\u89C2\u6218\u3000/\u3000"+t.name+"\u3000\xB7\u3000T \u63A5\u7BA1 YOU"):!z.me.alive&&t.alive&&(_e("watching").hidden=!1,Je("watching","\u5DF2\u51FA\u5C40\u3000/\u3000\u8DDF\u968F "+t.name)),Je("tier",(t.bank?"\u8D34\u58C1":t.air?"\u817E\u7A7A":t.deck.road?t.deck.road.label:t.deck.axis?"\u5761\u9053":["\u5730\u9762","\u4E2D\u5C42","\u9876\u5C42"][k0(t.y)])+"  /  "+Math.round(t.y)+" M"),z.directed?_e("sign").hidden=!0:z.district&&n2(t),Je("rank",z.left),Je("elapsed",to(z.time)),Je("speed",String(Math.round((t.alive?t.speed:0)*3.6)).padStart(3,"0"));let s=z.me.target||z.me.squad.target;Mt===0&&z.guide?Je("order",z.guide.label+"\u3000"+z.guide.target.name+(z.me.squad.commandUntil>z.time?z.me.squad.order>z.time?"\u3000[Q \u5206\u5DE5]":"\u3000[Q \u96C6\u706B]":"\u3000[Q \u534F\u540C]")):Mt===0&&s?.alive?Je("order","\u76EE\u6807\u3000"+s.name+"\u3000[Q \u534F\u540C]"):Je("order","Q\u3000\u534F\u540C\u5206\u5DE5"),(!z.me.alive||i)&&(_e("order").hidden=!0),Je("lap","\u5C01\u9501  "+(Nt||!z.me.alive?t:z.me).kills),_e("power").style.width=t.energy*100+"%",_e("power").style.background=t.team===0?Ss[_s]:t.dye,Je("burn",t.braking?"\u5236\u52A8  //  BRAKE":t.boost?"\u51B2\u523A  //  BOOST":t.grind>0?"\u4FA7\u64E6\u6ED1\u884C":t.energy<=.14?"\u6062\u590D\u4E2D":"BOOST");let r=t.braking?"brake":t.boost?"boost":"drive";if(_e("dash").dataset.gear!==r&&(_e("dash").dataset.gear=r),Je("percent",Math.round(t.energy*100)+"%"),Je("ready",t.alive?t.jumpLock>0?"\u8DC3\u5347\u51B7\u5374 "+t.jumpLock.toFixed(1)+"s":t.energy<.32?"\u8DC3\u5347 \xB7 \u80FD\u91CF\u4E0D\u8DB3":"\u7A7A\u683C   /   \u8DC3\u5347\u5C31\u7EEA":""),_e("ready").style.color=t.energy>=.32&&t.jumpLock<=0?"#99fffa":"#ffb581",et==="ride"){let a=z.time<1.65&&!Nt?["\u540C\u8272\u961F\u53CB\u3000\xB7\u3000\u53CB\u4F24\u5F00\u542F","\u7A81\u7834\u8F66\u961F\u5C01\u9501","\u5404\u81EA\u4E3A\u6218"][Mt]:"";for(Je("note",z.directed&&z.program.at()[3]||(z.time<Eu?Tu:a));Vr.length&&Vr[0].at+2<z.time;)Vr.shift();_e("ticker").innerHTML=Vr.map(o=>o.text).join("<br>")}else Je("ticker","");(yu<0||z.time-yu>.045||z.over)&&(t2(),yu=z.time)}var xl=0,Xx=0,vl=.016,Ys=1,fp=0;function Qa(t){let e=(t-eo)/1e3,n=te(e,0,.1);if(eo=t,document.hidden){requestAnimationFrame(Qa);return}if(Au.visible()){requestAnimationFrame(Qa);return}if(Gr.paused()){gs(null),requestAnimationFrame(Qa);return}if(et==="ride"&&ws){let s=performance.now()+16;for(;z.stepN<z.program.jump&&!z.over&&performance.now()<s;)z.step(1/120,null),Ks.sample();if(z.stepN<z.program.jump&&!z.over){requestAnimationFrame(Qa);return}ws=!1,Mu(),n=0}let i=z?.time;if(Xx+=n,et==="start"){let s=Math.ceil(Br);Br-=n,z.intro=te((Br-.5)/2.45,0,1),Br<=0?(et="ride",xl=0,ms("go"),Je("count","GO")):Math.ceil(Br)!==s&&(Je("count",Math.ceil(Br)),ms("tick"))}else if(et==="ride"){xl+=Math.min(n*ev(),.15);let s=e2();for(;xl>=1/120&&!z.over;)z.step(1/120,Nt?null:s),Mu(),xi.track(z),Ks.sample(),$s>0&&($s=Math.max(0,$s-1/120),$s||(s.brake=Ms.has("KeyS")||Ms.has("ArrowDown"))),s.jump&&(Hr=Math.max(0,Hr-1/120),z.me.jumpLock>5.96&&(Hr=0,s.jump=!1)),xl-=1/120;z.time>.67&&Je("count",""),rv(),fv(),gs(z,Nt||!z.me.alive),z.over&&(gl=.84,js("end"),Je("note",""),Je("count",""),_e("watching").hidden=!0)}else et==="end"&&(gl-=n,gl<.55&&Je("count",zn?"FINISH":z.allies?"WIN":"OUT"),gl<0&&QT());if(Gr.tick(n),!Gr.visible()&&et!=="pause"&&et!=="result"){let s=z&&z.time>i?z.time-i:n;if(xi.render(z,s,Js,Xx,z?.directed&&!z.intro?z.program.lens:null),e>0&&e<.6&&(vl=.94*vl+.06*e,++fp>48)){let r=Ys;vl>.0215?Ys=Math.max(.56,Ys-.15):vl<.0178&&(Ys=Math.min(1,Ys+.08)),Ys!==r&&xi.quality(Ys),fp=0}}requestAnimationFrame(Qa)}lv();xi.render(null,0,0,0);_e("loading").hidden=!0;var Ml=new URLSearchParams(location.hash.slice(1)),qx=fu.indexOf(Ml.get("watch")),Yx=fu.indexOf(Ml.get("highlights")),hp=fu.indexOf(Ml.get("replay"));if(Ml.get("replay")==="team-3")ki(0),ys(Qd,!0),addEventListener("pointerdown",vs,{once:!0});else if(Yx>=0)ki(Yx),$x(),addEventListener("pointerdown",vs,{once:!0});else if(hp>=0)ki(hp),ys(dl[hp],!0),addEventListener("pointerdown",vs,{once:!0});else if(qx>=0){ki(qx);let t=Number(Ml.get("seed"));ys(!1,!0,Number.isInteger(t)&&t>0&&t<=9999999?t:void 0),addEventListener("pointerdown",vs,{once:!0})}eo=performance.now();requestAnimationFrame(Qa);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
