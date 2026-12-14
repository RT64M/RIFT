(()=>{var Ep=Object.defineProperty;var Tv=(t,e,n)=>e in t?Ep(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var Ev=(t,e)=>{for(var n in e)Ep(t,n,{get:e[n],enumerable:!0})};var no=(t,e,n)=>Tv(t,typeof e!="symbol"?e+"":e,n);function Ap(t,e,n){let i=new Set,s=new Map,r=0,a=0;function o(c){(c==="KeyS"||c==="ArrowDown")&&n()&&(a=.067),(c==="Space"||c==="KeyE")&&(r=.17)}function l(c){e()&&(i.add(c),o(c))}function h(c,m){if(i.has(c)||i.has(m))return!0;for(let{dataset:x}of s.values())if(x.key===c||x.key===m)return!0;return!1}for(let c of t){c.onpointerdown=x=>{x.preventDefault(),e()&&(c.setPointerCapture(x.pointerId),s.set(x.pointerId,c),o(c.dataset.key),c.classList.add("down"))};let m=x=>{s.get(x.pointerId)===c&&(s.delete(x.pointerId),[...s.values()].includes(c)||c.classList.remove("down"))};c.onpointerup=c.onpointercancel=c.onlostpointercapture=m}function u(){a=r=0,i.clear();for(let c of s.values())c.classList.remove("down");s.clear()}function d(){return{steer:+h("ArrowRight","KeyD")-h("ArrowLeft","KeyA"),gas:h("ArrowUp","KeyW"),brake:h("ArrowDown","KeyS")||a>0,jump:r>0,boost:h("ShiftLeft","ShiftRight")}}function f(c,m,x){a>0&&(a=Math.max(0,a-m),a||(c.brake=h("KeyS","ArrowDown"))),c.jump&&(r=x>5.96?0:Math.max(0,r-m),c.jump=r>0)}return{down:l,up:c=>i.delete(c),clear:u,read:d,advance:f}}var Zp=0,df=1,$p=2;var pf=1,Jp=2,Ei=3,hi=0,ln=1,Pt=2,Qi=0,Yi=1,Hn=2,mf=3,gf=4,Kp=5,Ps=100,jp=101,Qp=102,em=103,tm=104,nm=200,im=201,sm=202,rm=203,Jl=204,Kl=205,am=206,om=207,lm=208,cm=209,hm=210,um=211,fm=212,dm=213,pm=214,Tc=0,Ec=1,Ac=2,rr=3,bc=4,Cc=5,Rc=6,Ic=7,xf=0,mm=1,gm=2,es=0,xm=1,vm=2,ym=3,_m=4,Mm=5,Sm=6,wm=7;var vf=300,hr=301,ur=302,Pc=303,Lc=304,Lo=306,jl=1e3,Rs=1001,Ql=1002,Cn=1003,Tm=1004;var Do=1005;var ui=1006,Dc=1007;var zs=1008;var Ai=1009,yf=1010,_f=1011,pa=1012,Uc=1013,Fs=1014,fi=1015,ma=1016,Nc=1017,zc=1018,ga=1020,Mf=35902,Sf=35899,wf=1021,Tf=1022,jn=1023,oa=1026,xa=1027,Fc=1028,kc=1029,Ef=1030,Oc=1031;var Bc=1033,Uo=33776,No=33777,zo=33778,Fo=33779,Vc=35840,Hc=35841,Gc=35842,Wc=35843,Xc=36196,qc=37492,Yc=37496,Zc=37808,$c=37809,Jc=37810,Kc=37811,jc=37812,Qc=37813,eh=37814,th=37815,nh=37816,ih=37817,sh=37818,rh=37819,ah=37820,oh=37821,lh=36492,ch=36494,hh=36495,uh=36283,fh=36284,dh=36285,ph=36286;var fo=2300,ec=2301,$l=2302,lf=2400,cf=2401,hf=2402;var Em=3200,Am=3201;var bm=0,Cm=1,ts="",en="srgb",ar="srgb-linear",po="linear",xt="srgb";var sr=7680;var uf=519,Rm=512,Im=513,Pm=514,Af=515,Lm=516,Dm=517,Um=518,Nm=519,tc=35044,mh=35048;var bf="300 es",ci=2e3,mo=2001;var Zi=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uu=Math.PI/180,nc=180/Math.PI;function Is(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[t&255]+pn[t>>8&255]+pn[t>>16&255]+pn[t>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[n&63|128]+pn[n>>8&255]+"-"+pn[n>>16&255]+pn[n>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function st(t,e,n){return Math.max(e,Math.min(n,t))}function Av(t,e){return(t%e+e)%e}function Nu(t,e,n){return(1-n)*t+n*e}function Mi(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function _t(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Ze=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$i=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],h=i[s+1],u=i[s+2],d=i[s+3],f=r[a+0],c=r[a+1],m=r[a+2],x=r[a+3];if(o===0){e[n+0]=l,e[n+1]=h,e[n+2]=u,e[n+3]=d;return}if(o===1){e[n+0]=f,e[n+1]=c,e[n+2]=m,e[n+3]=x;return}if(d!==x||l!==f||h!==c||u!==m){let g=1-o,p=l*f+h*c+u*m+d*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let M=Math.sqrt(y),E=Math.atan2(M,p*v);g=Math.sin(g*E)/M,o=Math.sin(o*E)/M}let _=o*v;if(l=l*g+f*_,h=h*g+c*_,u=u*g+m*_,d=d*g+x*_,g===1-o){let M=1/Math.sqrt(l*l+h*h+u*u+d*d);l*=M,h*=M,u*=M,d*=M}}e[n]=l,e[n+1]=h,e[n+2]=u,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a],f=r[a+1],c=r[a+2],m=r[a+3];return e[n]=o*m+u*d+l*c-h*f,e[n+1]=l*m+u*f+h*d-o*c,e[n+2]=h*m+u*c+o*f-l*d,e[n+3]=u*m-o*d-l*f-h*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),u=o(s/2),d=o(r/2),f=l(i/2),c=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*u*d+h*c*m,this._y=h*c*d-f*u*m,this._z=h*u*m+f*c*d,this._w=h*u*d-f*c*m;break;case"YXZ":this._x=f*u*d+h*c*m,this._y=h*c*d-f*u*m,this._z=h*u*m-f*c*d,this._w=h*u*d+f*c*m;break;case"ZXY":this._x=f*u*d-h*c*m,this._y=h*c*d+f*u*m,this._z=h*u*m+f*c*d,this._w=h*u*d-f*c*m;break;case"ZYX":this._x=f*u*d-h*c*m,this._y=h*c*d+f*u*m,this._z=h*u*m-f*c*d,this._w=h*u*d+f*c*m;break;case"YZX":this._x=f*u*d+h*c*m,this._y=h*c*d+f*u*m,this._z=h*u*m-f*c*d,this._w=h*u*d-f*c*m;break;case"XZY":this._x=f*u*d-h*c*m,this._y=h*c*d-f*u*m,this._z=h*u*m+f*c*d,this._w=h*u*d+f*c*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],h=n[2],u=n[6],d=n[10],f=i+o+d;if(f>0){let c=.5/Math.sqrt(f+1);this._w=.25/c,this._x=(u-l)*c,this._y=(r-h)*c,this._z=(a-s)*c}else if(i>o&&i>d){let c=2*Math.sqrt(1+i-o-d);this._w=(u-l)/c,this._x=.25*c,this._y=(s+a)/c,this._z=(r+h)/c}else if(o>d){let c=2*Math.sqrt(1+o-i-d);this._w=(r-h)/c,this._x=(s+a)/c,this._y=.25*c,this._z=(l+u)/c}else{let c=2*Math.sqrt(1+d-i-o);this._w=(a-s)/c,this._x=(r+h)/c,this._y=(l+u)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,h=n._z,u=n._w;return this._x=i*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-i*h,this._z=r*u+a*h+i*l-s*o,this._w=a*u-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let c=1-n;return this._w=c*a+n*this._w,this._x=c*i+n*this._x,this._y=c*s+n*this._y,this._z=c*r+n*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,o),d=Math.sin((1-n)*u)/h,f=Math.sin(n*u)/h;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(bp.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(bp.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*i),u=2*(o*n-r*s),d=2*(r*i-a*n);return this.x=n+l*h+a*d-o*u,this.y=i+l*u+o*h-r*d,this.z=s+l*d+r*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this.z=st(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this.z=st(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zu.copy(this).projectOnVector(e),this.sub(zu)}reflect(e){return this.sub(zu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zu=new H,bp=new $i,je=class t{constructor(e,n,i,s,r,a,o,l,h){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,h)}set(e,n,i,s,r,a,o,l,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=n,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],u=i[4],d=i[7],f=i[2],c=i[5],m=i[8],x=s[0],g=s[3],p=s[6],v=s[1],y=s[4],_=s[7],M=s[2],E=s[5],A=s[8];return r[0]=a*x+o*v+l*M,r[3]=a*g+o*y+l*E,r[6]=a*p+o*_+l*A,r[1]=h*x+u*v+d*M,r[4]=h*g+u*y+d*E,r[7]=h*p+u*_+d*A,r[2]=f*x+c*v+m*M,r[5]=f*g+c*y+m*E,r[8]=f*p+c*_+m*A,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8];return n*a*u-n*o*h-i*r*u+i*o*l+s*r*h-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],d=u*a-o*h,f=o*l-u*r,c=h*r-a*l,m=n*d+i*f+s*c;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(s*h-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(u*n-s*l)*x,e[5]=(s*r-o*n)*x,e[6]=c*x,e[7]=(i*l-h*n)*x,e[8]=(a*n-i*r)*x,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Fu.makeScale(e,n)),this}rotate(e){return this.premultiply(Fu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Fu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fu=new je;function Cf(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function go(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function zm(){let t=go("canvas");return t.style.display="block",t}var Cp={};function la(t){t in Cp||(Cp[t]=!0,console.warn(t))}function Fm(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Rp=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ip=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bv(){let t={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=aa(s.r),s.g=aa(s.g),s.b=aa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return la("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return la("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[ar]:{primaries:e,whitePoint:i,transfer:po,toXYZ:Rp,fromXYZ:Ip,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Rp,fromXYZ:Ip,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),t}var ut=bv();function qi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function aa(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Gr,ic=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gr===void 0&&(Gr=go("canvas")),Gr.width=e.width,Gr.height=e.height;let s=Gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Gr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=go("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(qi(n[i]/255)*255):n[i]=qi(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cv=0,ca=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=Is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ku(s[a].image)):r.push(ku(s[a]))}else r=ku(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function ku(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?ic.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rv=0,Ou=new H,wn=class t extends Zi{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Rs,s=Rs,r=ui,a=zs,o=jn,l=Ai,h=t.DEFAULT_ANISOTROPY,u=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=Is(),this.name="",this.source=new ca(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ou).x}get height(){return this.source.getSize(Ou).y}get depth(){return this.source.getSize(Ou).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jl:e.x=e.x-Math.floor(e.x);break;case Rs:e.x=e.x<0?0:1;break;case Ql:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jl:e.y=e.y-Math.floor(e.y);break;case Rs:e.y=e.y<0?0:1;break;case Ql:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=vf;wn.DEFAULT_ANISOTROPY=1;var Ht=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,h=l[0],u=l[4],d=l[8],f=l[1],c=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(h+c+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(h+1)/2,_=(c+1)/2,M=(p+1)/2,E=(u+f)/4,A=(d+x)/4,C=(m+g)/4;return y>_&&y>M?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=A/i):_>M?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=C/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=A/r,s=C/r),this.set(i,s,r,n),this}let v=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-x)/v,this.z=(f-u)/v,this.w=Math.acos((h+c+p-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this.z=st(this.z,e.z,n.z),this.w=st(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this.z=st(this.z,e,n),this.w=st(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends Zi{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ht(0,0,e,n),this.scissorTest=!1,this.viewport=new Ht(0,0,e,n);let s={width:e,height:n,depth:i.depth},r=new wn(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let n={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new ca(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends sc{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},xo=class extends wn{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var rc=class extends wn{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(e=new H(1/0,1/0,1/0),n=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ai.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ai.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=ai.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Al.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Al.copy(i.boundingBox)),Al.applyMatrix4(e.matrixWorld),this.union(Al)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(io),bl.subVectors(this.max,io),Wr.subVectors(e.a,io),Xr.subVectors(e.b,io),qr.subVectors(e.c,io),ws.subVectors(Xr,Wr),Ts.subVectors(qr,Xr),er.subVectors(Wr,qr);let n=[0,-ws.z,ws.y,0,-Ts.z,Ts.y,0,-er.z,er.y,ws.z,0,-ws.x,Ts.z,0,-Ts.x,er.z,0,-er.x,-ws.y,ws.x,0,-Ts.y,Ts.x,0,-er.y,er.x,0];return!Bu(n,Wr,Xr,qr,bl)||(n=[1,0,0,0,1,0,0,0,1],!Bu(n,Wr,Xr,qr,bl))?!1:(Cl.crossVectors(ws,Ts),n=[Cl.x,Cl.y,Cl.z],Bu(n,Wr,Xr,qr,bl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new H,new H,new H,new H,new H,new H,new H,new H],ai=new H,Al=new Si,Wr=new H,Xr=new H,qr=new H,ws=new H,Ts=new H,er=new H,io=new H,bl=new H,Cl=new H,tr=new H;function Bu(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){tr.fromArray(t,r);let o=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=e.dot(tr),h=n.dot(tr),u=i.dot(tr);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var Iv=new Si,so=new H,Vu=new H,wi=class{constructor(e=new H,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):Iv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let n=so.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(so,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(Vu)),this.expandByPoint(so.copy(e.center).sub(Vu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hi=new H,Hu=new H,Rl=new H,Es=new H,Gu=new H,Il=new H,Wu=new H,ac=class{constructor(e=new H,n=new H(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Hi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,n),Hi.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Hu.copy(e).add(n).multiplyScalar(.5),Rl.copy(n).sub(e).normalize(),Es.copy(this.origin).sub(Hu);let r=e.distanceTo(n)*.5,a=-this.direction.dot(Rl),o=Es.dot(this.direction),l=-Es.dot(Rl),h=Es.lengthSq(),u=Math.abs(1-a*a),d,f,c,m;if(u>0)if(d=a*l-o,f=a*o-l,m=r*u,d>=0)if(f>=-m)if(f<=m){let x=1/u;d*=x,f*=x,c=d*(d+a*f+2*o)+f*(a*d+f+2*l)+h}else f=r,d=Math.max(0,-(a*f+o)),c=-d*d+f*(f+2*l)+h;else f=-r,d=Math.max(0,-(a*f+o)),c=-d*d+f*(f+2*l)+h;else f<=-m?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),c=-d*d+f*(f+2*l)+h):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),c=f*(f+2*l)+h):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),c=-d*d+f*(f+2*l)+h);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),c=-d*d+f*(f+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Hu).addScaledVector(Rl,f),c}intersectSphere(e,n){Hi.subVectors(e.center,this.origin);let i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(i=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(i=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,n,i,s,r){Gu.subVectors(n,e),Il.subVectors(i,e),Wu.crossVectors(Gu,Il);let a=this.direction.dot(Wu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Es.subVectors(this.origin,e);let l=o*this.direction.dot(Il.crossVectors(Es,Il));if(l<0)return null;let h=o*this.direction.dot(Gu.cross(Es));if(h<0||l+h>a)return null;let u=-o*Es.dot(Wu);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class t{constructor(e,n,i,s,r,a,o,l,h,u,d,f,c,m,x,g){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,h,u,d,f,c,m,x,g)}set(e,n,i,s,r,a,o,l,h,u,d,f,c,m,x,g){let p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=u,p[10]=d,p[14]=f,p[3]=c,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/Yr.setFromMatrixColumn(e,0).length(),r=1/Yr.setFromMatrixColumn(e,1).length(),a=1/Yr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*u,c=a*d,m=o*u,x=o*d;n[0]=l*u,n[4]=-l*d,n[8]=h,n[1]=c+m*h,n[5]=f-x*h,n[9]=-o*l,n[2]=x-f*h,n[6]=m+c*h,n[10]=a*l}else if(e.order==="YXZ"){let f=l*u,c=l*d,m=h*u,x=h*d;n[0]=f+x*o,n[4]=m*o-c,n[8]=a*h,n[1]=a*d,n[5]=a*u,n[9]=-o,n[2]=c*o-m,n[6]=x+f*o,n[10]=a*l}else if(e.order==="ZXY"){let f=l*u,c=l*d,m=h*u,x=h*d;n[0]=f-x*o,n[4]=-a*d,n[8]=m+c*o,n[1]=c+m*o,n[5]=a*u,n[9]=x-f*o,n[2]=-a*h,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let f=a*u,c=a*d,m=o*u,x=o*d;n[0]=l*u,n[4]=m*h-c,n[8]=f*h+x,n[1]=l*d,n[5]=x*h+f,n[9]=c*h-m,n[2]=-h,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let f=a*l,c=a*h,m=o*l,x=o*h;n[0]=l*u,n[4]=x-f*d,n[8]=m*d+c,n[1]=d,n[5]=a*u,n[9]=-o*u,n[2]=-h*u,n[6]=c*d+m,n[10]=f-x*d}else if(e.order==="XZY"){let f=a*l,c=a*h,m=o*l,x=o*h;n[0]=l*u,n[4]=-d,n[8]=h*u,n[1]=f*d+x,n[5]=a*u,n[9]=c*d-m,n[2]=m*d-c,n[6]=o*u,n[10]=x*d+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pv,e,Lv)}lookAt(e,n,i){let s=this.elements;return On.subVectors(e,n),On.lengthSq()===0&&(On.z=1),On.normalize(),As.crossVectors(i,On),As.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),As.crossVectors(i,On)),As.normalize(),Pl.crossVectors(On,As),s[0]=As.x,s[4]=Pl.x,s[8]=On.x,s[1]=As.y,s[5]=Pl.y,s[9]=On.y,s[2]=As.z,s[6]=Pl.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],u=i[1],d=i[5],f=i[9],c=i[13],m=i[2],x=i[6],g=i[10],p=i[14],v=i[3],y=i[7],_=i[11],M=i[15],E=s[0],A=s[4],C=s[8],w=s[12],S=s[1],I=s[5],L=s[9],U=s[13],P=s[2],Y=s[6],V=s[10],O=s[14],z=s[3],Z=s[7],re=s[11],K=s[15];return r[0]=a*E+o*S+l*P+h*z,r[4]=a*A+o*I+l*Y+h*Z,r[8]=a*C+o*L+l*V+h*re,r[12]=a*w+o*U+l*O+h*K,r[1]=u*E+d*S+f*P+c*z,r[5]=u*A+d*I+f*Y+c*Z,r[9]=u*C+d*L+f*V+c*re,r[13]=u*w+d*U+f*O+c*K,r[2]=m*E+x*S+g*P+p*z,r[6]=m*A+x*I+g*Y+p*Z,r[10]=m*C+x*L+g*V+p*re,r[14]=m*w+x*U+g*O+p*K,r[3]=v*E+y*S+_*P+M*z,r[7]=v*A+y*I+_*Y+M*Z,r[11]=v*C+y*L+_*V+M*re,r[15]=v*w+y*U+_*O+M*K,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],u=e[2],d=e[6],f=e[10],c=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*d-s*h*d-r*o*f+i*h*f+s*o*c-i*l*c)+x*(+n*l*c-n*h*f+r*a*f-s*a*c+s*h*u-r*l*u)+g*(+n*h*d-n*o*c-r*a*d+i*a*c+r*o*u-i*h*u)+p*(-s*o*u-n*l*d+n*o*f+s*a*d-i*a*f+i*l*u)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],d=e[9],f=e[10],c=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=d*g*h-x*f*h+x*l*c-o*g*c-d*l*p+o*f*p,y=m*f*h-u*g*h-m*l*c+a*g*c+u*l*p-a*f*p,_=u*x*h-m*d*h+m*o*c-a*x*c-u*o*p+a*d*p,M=m*d*l-u*x*l-m*o*f+a*x*f+u*o*g-a*d*g,E=n*v+i*y+s*_+r*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=v*A,e[1]=(x*f*r-d*g*r-x*s*c+i*g*c+d*s*p-i*f*p)*A,e[2]=(o*g*r-x*l*r+x*s*h-i*g*h-o*s*p+i*l*p)*A,e[3]=(d*l*r-o*f*r-d*s*h+i*f*h+o*s*c-i*l*c)*A,e[4]=y*A,e[5]=(u*g*r-m*f*r+m*s*c-n*g*c-u*s*p+n*f*p)*A,e[6]=(m*l*r-a*g*r-m*s*h+n*g*h+a*s*p-n*l*p)*A,e[7]=(a*f*r-u*l*r+u*s*h-n*f*h-a*s*c+n*l*c)*A,e[8]=_*A,e[9]=(m*d*r-u*x*r-m*i*c+n*x*c+u*i*p-n*d*p)*A,e[10]=(a*x*r-m*o*r+m*i*h-n*x*h-a*i*p+n*o*p)*A,e[11]=(u*o*r-a*d*r-u*i*h+n*d*h+a*i*c-n*o*c)*A,e[12]=M*A,e[13]=(u*x*s-m*d*s+m*i*f-n*x*f-u*i*g+n*d*g)*A,e[14]=(m*o*s-a*x*s-m*i*l+n*x*l+a*i*g-n*o*g)*A,e[15]=(a*d*s-u*o*s+u*i*l-n*d*l-a*i*f+n*o*f)*A,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,u=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+i,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,h=r+r,u=a+a,d=o+o,f=r*h,c=r*u,m=r*d,x=a*u,g=a*d,p=o*d,v=l*h,y=l*u,_=l*d,M=i.x,E=i.y,A=i.z;return s[0]=(1-(x+p))*M,s[1]=(c+_)*M,s[2]=(m-y)*M,s[3]=0,s[4]=(c-_)*E,s[5]=(1-(f+p))*E,s[6]=(g+v)*E,s[7]=0,s[8]=(m+y)*A,s[9]=(g-v)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=Yr.set(s[0],s[1],s[2]).length(),a=Yr.set(s[4],s[5],s[6]).length(),o=Yr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],oi.copy(this);let h=1/r,u=1/a,d=1/o;return oi.elements[0]*=h,oi.elements[1]*=h,oi.elements[2]*=h,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,n.setFromRotationMatrix(oi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,n,i,s,r,a,o=ci,l=!1){let h=this.elements,u=2*r/(n-e),d=2*r/(i-s),f=(n+e)/(n-e),c=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===ci)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===mo)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=d,h[9]=c,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=ci,l=!1){let h=this.elements,u=2/(n-e),d=2/(i-s),f=-(n+e)/(n-e),c=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===ci)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===mo)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=d,h[9]=0,h[13]=c,h[2]=0,h[6]=0,h[10]=m,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Yr=new H,oi=new Mt,Pv=new H(0,0,0),Lv=new H(1,1,1),As=new H,Pl=new H,On=new H,Pp=new Mt,Lp=new $i,Ti=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],d=s[2],f=s[6],c=s[10];switch(n){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,c),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,c),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,c),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,c));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,c),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Pp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pp,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Lp.setFromEuler(this),this.setFromQuaternion(Lp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dv=0,Dp=new H,Zr=new $i,Gi=new Mt,Ll=new H,ro=new H,Uv=new H,Nv=new $i,Up=new H(1,0,0),Np=new H(0,1,0),zp=new H(0,0,1),Fp={type:"added"},zv={type:"removed"},$r={type:"childadded",child:null},Xu={type:"childremoved",child:null},Tn=class t extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new H,n=new Ti,i=new $i,s=new H(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new je}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Zr.setFromAxisAngle(e,n),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,n){return Zr.setFromAxisAngle(e,n),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(Up,e)}rotateY(e){return this.rotateOnAxis(Np,e)}rotateZ(e){return this.rotateOnAxis(zp,e)}translateOnAxis(e,n){return Dp.copy(e).applyQuaternion(this.quaternion),this.position.add(Dp.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Up,e)}translateY(e){return this.translateOnAxis(Np,e)}translateZ(e){return this.translateOnAxis(zp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ll.copy(e):Ll.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(ro,Ll,this.up):Gi.lookAt(Ll,ro,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(Gi),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fp),$r.child=e,this.dispatchEvent($r),$r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(zv),Xu.child=e,this.dispatchEvent(Xu),Xu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fp),$r.child=e,this.dispatchEvent($r),$r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,e,Uv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,Nv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let d=l[h];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),c=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),c.length>0&&(i.animations=c),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Tn.DEFAULT_UP=new H(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new H,Wi=new H,qu=new H,Xi=new H,Jr=new H,Kr=new H,kp=new H,Yu=new H,Zu=new H,$u=new H,Ju=new Ht,Ku=new Ht,ju=new Ht,Jn=class t{constructor(e=new H,n=new H,i=new H){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),li.subVectors(e,n),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){li.subVectors(s,n),Wi.subVectors(i,n),qu.subVectors(e,n);let a=li.dot(li),o=li.dot(Wi),l=li.dot(qu),h=Wi.dot(Wi),u=Wi.dot(qu),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,c=(h*l-o*u)*f,m=(a*u-o*l)*f;return r.set(1-c-m,m,c)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(a,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return Ju.setScalar(0),Ku.setScalar(0),ju.setScalar(0),Ju.fromBufferAttribute(e,n),Ku.fromBufferAttribute(e,i),ju.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ju,r.x),a.addScaledVector(Ku,r.y),a.addScaledVector(ju,r.z),a}static isFrontFacing(e,n,i,s){return li.subVectors(i,n),Wi.subVectors(e,n),li.cross(Wi).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),li.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;Jr.subVectors(s,i),Kr.subVectors(r,i),Yu.subVectors(e,i);let l=Jr.dot(Yu),h=Kr.dot(Yu);if(l<=0&&h<=0)return n.copy(i);Zu.subVectors(e,s);let u=Jr.dot(Zu),d=Kr.dot(Zu);if(u>=0&&d<=u)return n.copy(s);let f=l*d-u*h;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),n.copy(i).addScaledVector(Jr,a);$u.subVectors(e,r);let c=Jr.dot($u),m=Kr.dot($u);if(m>=0&&c<=m)return n.copy(r);let x=c*h-l*m;if(x<=0&&h>=0&&m<=0)return o=h/(h-m),n.copy(i).addScaledVector(Kr,o);let g=u*m-c*d;if(g<=0&&d-u>=0&&c-m>=0)return kp.subVectors(r,s),o=(d-u)/(d-u+(c-m)),n.copy(s).addScaledVector(kp,o);let p=1/(g+x+f);return a=x*p,o=f*p,n.copy(i).addScaledVector(Jr,a).addScaledVector(Kr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},km={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Dl={h:0,s:0,l:0};function Qu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var $e=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=ut.workingColorSpace){return this.r=e,this.g=n,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=ut.workingColorSpace){if(e=Av(e,1),n=st(n,0,1),i=st(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=Qu(a,r,e+1/3),this.g=Qu(a,r,e),this.b=Qu(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,n=en){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=en){let i=km[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return ut.workingToColorSpace(mn.copy(this),e),Math.round(st(mn.r*255,0,255))*65536+Math.round(st(mn.g*255,0,255))*256+Math.round(st(mn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ut.workingColorSpace){ut.workingToColorSpace(mn.copy(this),n);let i=mn.r,s=mn.g,r=mn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let d=a-o;switch(h=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,n=ut.workingColorSpace){return ut.workingToColorSpace(mn.copy(this),n),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=en){ut.workingToColorSpace(mn.copy(this),e);let n=mn.r,i=mn.g,s=mn.b;return e!==en?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+n,bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(bs),e.getHSL(Dl);let i=Nu(bs.h,Dl.h,n),s=Nu(bs.s,Dl.s,n),r=Nu(bs.l,Dl.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new $e;$e.NAMES=km;var Fv=0,Ls=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=Yi,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=Kl,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(i.blending=this.blending),this.side!==hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jl&&(i.blendSrc=this.blendSrc),this.blendDst!==Kl&&(i.blendDst=this.blendDst),this.blendEquation!==Ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ji=class extends Ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=xf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new H,Ul=new Ze,kv=0,kt=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kv++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=tc,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ul.fromBufferAttribute(this,n),Ul.applyMatrix3(e),this.setXY(n,Ul.x,Ul.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix3(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix4(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyNormalMatrix(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.transformDirection(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Mi(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=_t(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Mi(n,this.array)),n}setX(e,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Mi(n,this.array)),n}setY(e,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Mi(n,this.array)),n}setZ(e,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Mi(n,this.array)),n}setW(e,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=_t(n,this.array),i=_t(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=_t(n,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=_t(n,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tc&&(e.usage=this.usage),e}};var yo=class extends kt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var _o=class extends kt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var It=class extends kt{constructor(e,n,i){super(new Float32Array(e),n,i)}},Ov=0,$n=new Mt,ef=new Tn,jr=new H,Bn=new Si,ao=new Si,Qt=new H,Dt=class t extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cf(e)?_o:yo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,n,i){return $n.makeTranslation(e,n,i),this.applyMatrix4($n),this}scale(e,n,i){return $n.makeScale(e,n,i),this.applyMatrix4($n),this}lookAt(e){return ef.lookAt(e),ef.updateMatrix(),this.applyMatrix4(ef.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];ao.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(Bn.min,ao.min),Bn.expandByPoint(Qt),Qt.addVectors(Bn.max,ao.max),Bn.expandByPoint(Qt)):(Bn.expandByPoint(ao.min),Bn.expandByPoint(ao.max))}Bn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qt));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Qt.fromBufferAttribute(o,h),l&&(jr.fromBufferAttribute(e,h),Qt.add(jr)),s=Math.max(s,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new H,l[C]=new H;let h=new H,u=new H,d=new H,f=new Ze,c=new Ze,m=new Ze,x=new H,g=new H;function p(C,w,S){h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,S),f.fromBufferAttribute(r,C),c.fromBufferAttribute(r,w),m.fromBufferAttribute(r,S),u.sub(h),d.sub(h),c.sub(f),m.sub(f);let I=1/(c.x*m.y-m.x*c.y);isFinite(I)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(d,-c.y).multiplyScalar(I),g.copy(d).multiplyScalar(c.x).addScaledVector(u,-m.x).multiplyScalar(I),o[C].add(x),o[w].add(x),o[S].add(x),l[C].add(g),l[w].add(g),l[S].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,w=v.length;C<w;++C){let S=v[C],I=S.start,L=S.count;for(let U=I,P=I+L;U<P;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new H,_=new H,M=new H,E=new H;function A(C){M.fromBufferAttribute(s,C),E.copy(M);let w=o[C];y.copy(w),y.sub(M.multiplyScalar(M.dot(w))).normalize(),_.crossVectors(E,w);let I=_.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,I)}for(let C=0,w=v.length;C<w;++C){let S=v[C],I=S.start,L=S.count;for(let U=I,P=I+L;U<P;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,c=i.count;f<c;f++)i.setXYZ(f,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,h=new H,u=new H,d=new H;if(e)for(let f=0,c=e.count;f<c;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(n,m),r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,g),o.add(u),l.add(u),h.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,c=n.count;f<c;f+=3)s.fromBufferAttribute(n,f+0),r.fromBufferAttribute(n,f+1),a.fromBufferAttribute(n,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Qt.fromBufferAttribute(e,n),Qt.normalize(),e.setXYZ(n,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,l){let h=o.array,u=o.itemSize,d=o.normalized,f=new h.constructor(l.length*u),c=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?c=l[x]*o.data.stride+o.offset:c=l[x]*u;for(let p=0;p<u;p++)f[m++]=h[c++]}return new kt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,i);n.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,d=h.length;u<d;u++){let f=h[u],c=e(f,i);l.push(c)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];n.addGroup(h.start,h.count,h.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let d=0,f=h.length;d<f;d++){let c=h[d];u.push(c.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(n))}let r=e.morphAttributes;for(let h in r){let u=[],d=r[h];for(let f=0,c=d.length;f<c;f++)u.push(d[f].clone(n));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,u=a.length;h<u;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Op=new Mt,nr=new ac,Nl=new wi,Bp=new H,zl=new H,Fl=new H,kl=new H,tf=new H,Ol=new H,Vp=new H,Bl=new H,Ot=class extends Tn{constructor(e=new Dt,n=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ol.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=o[l],d=r[l];u!==0&&(tf.fromBufferAttribute(d,e),a?Ol.addScaledVector(tf,u):Ol.addScaledVector(tf.sub(n),u))}n.add(Ol)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nl.copy(i.boundingSphere),Nl.applyMatrix4(r),nr.copy(e.ray).recast(e.near),!(Nl.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Nl,Bp)===null||nr.origin.distanceToSquared(Bp)>(e.far-e.near)**2))&&(Op.copy(r).invert(),nr.copy(e.ray).applyMatrix4(Op),!(i.boundingBox!==null&&nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,nr)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,c=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],v=Math.max(g.start,c.start),y=Math.min(o.count,Math.min(g.start+g.count,c.start+c.count));for(let _=v,M=y;_<M;_+=3){let E=o.getX(_),A=o.getX(_+1),C=o.getX(_+2);s=Vl(this,p,e,i,h,u,d,E,A,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let m=Math.max(0,c.start),x=Math.min(o.count,c.start+c.count);for(let g=m,p=x;g<p;g+=3){let v=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);s=Vl(this,a,e,i,h,u,d,v,y,_),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],v=Math.max(g.start,c.start),y=Math.min(l.count,Math.min(g.start+g.count,c.start+c.count));for(let _=v,M=y;_<M;_+=3){let E=_,A=_+1,C=_+2;s=Vl(this,p,e,i,h,u,d,E,A,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let m=Math.max(0,c.start),x=Math.min(l.count,c.start+c.count);for(let g=m,p=x;g<p;g+=3){let v=g,y=g+1,_=g+2;s=Vl(this,a,e,i,h,u,d,v,y,_),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function Bv(t,e,n,i,s,r,a,o){let l;if(e.side===ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===hi,o),l===null)return null;Bl.copy(o),Bl.applyMatrix4(t.matrixWorld);let h=n.ray.origin.distanceTo(Bl);return h<n.near||h>n.far?null:{distance:h,point:Bl.clone(),object:t}}function Vl(t,e,n,i,s,r,a,o,l,h){t.getVertexPosition(o,zl),t.getVertexPosition(l,Fl),t.getVertexPosition(h,kl);let u=Bv(t,e,n,i,zl,Fl,kl,Vp);if(u){let d=new H;Jn.getBarycoord(Vp,zl,Fl,kl,d),s&&(u.uv=Jn.getInterpolatedAttribute(s,o,l,h,d,new Ze)),r&&(u.uv1=Jn.getInterpolatedAttribute(r,o,l,h,d,new Ze)),a&&(u.normal=Jn.getInterpolatedAttribute(a,o,l,h,d,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new H,materialIndex:0};Jn.getNormal(zl,Fl,kl,f.normal),u.face=f,u.barycoord=d}return u}var ha=class t extends Dt{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],d=[],f=0,c=0;m("z","y","x",-1,-1,i,n,e,a,r,0),m("z","y","x",1,-1,i,n,-e,a,r,1),m("x","z","y",1,1,e,i,n,s,a,2),m("x","z","y",1,-1,e,i,-n,s,a,3),m("x","y","z",1,-1,e,n,i,s,r,4),m("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new It(h,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(d,2));function m(x,g,p,v,y,_,M,E,A,C,w){let S=_/A,I=M/C,L=_/2,U=M/2,P=E/2,Y=A+1,V=C+1,O=0,z=0,Z=new H;for(let re=0;re<V;re++){let K=re*I-U;for(let oe=0;oe<Y;oe++){let Ae=oe*S-L;Z[x]=Ae*v,Z[g]=K*y,Z[p]=P,h.push(Z.x,Z.y,Z.z),Z[x]=0,Z[g]=0,Z[p]=E>0?1:-1,u.push(Z.x,Z.y,Z.z),d.push(oe/A),d.push(1-re/C),O+=1}}for(let re=0;re<C;re++)for(let K=0;K<A;K++){let oe=f+K+Y*re,Ae=f+K+Y*(re+1),Ue=f+(K+1)+Y*(re+1),Ne=f+(K+1)+Y*re;l.push(oe,Ae,Ne),l.push(Ae,Ue,Ne),z+=6}o.addGroup(c,z,w),c+=z,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function xn(t){let e={};for(let n=0;n<t.length;n++){let i=fr(t[n]);for(let s in i)e[s]=i[s]}return e}function Vv(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Rf(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Om={clone:fr,merge:xn},Hv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hv,this.fragmentShader=Gv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=Vv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Mo=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cs=new H,Hp=new Ze,Gp=new Ze,tn=class extends Mo{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=nc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nc*2*Math.atan(Math.tan(Uu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,n){return this.getViewBounds(e,Hp,Gp),n.subVectors(Gp,Hp)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Uu*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Qr=-90,ea=1,oc=class extends Tn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Qr,ea,e,n);s.layers=this.layers,this.add(s);let r=new tn(Qr,ea,e,n);r.layers=this.layers,this.add(r);let a=new tn(Qr,ea,e,n);a.layers=this.layers,this.add(a);let o=new tn(Qr,ea,e,n);o.layers=this.layers,this.add(o);let l=new tn(Qr,ea,e,n);l.layers=this.layers,this.add(l);let h=new tn(Qr,ea,e,n);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let h of n)this.remove(h);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of n)this.add(h),h.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,a),e.setRenderTarget(i,2,s),e.render(n,o),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,h),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(n,u),e.setRenderTarget(d,f,c),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},So=class extends wn{constructor(e=[],n=hr,i,s,r,a,o,l,h,u){super(e,n,i,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lc=class extends Kn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new So(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ha(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Qi});r.uniforms.tEquirect.value=n;let a=new Ot(s,r),o=n.minFilter;return n.minFilter===zs&&(n.minFilter=ui),new oc(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},gn=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wv={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let x of e.hand.values()){let g=n.getJointPose(x,i),p=this._getHandJoint(h,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=u.position.distanceTo(d.position),c=.02,m=.005;h.inputState.pinching&&f>c+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=c-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new gn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}};var or=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},fa=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=tc,this.updateRanges=[],this.version=0,this.uuid=Is()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Is()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Is()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new H,lr=class t{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.applyMatrix4(e),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.applyNormalMatrix(e),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.transformDirection(e),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=Mi(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=_t(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=Mi(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=Mi(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=Mi(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=Mi(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=_t(n,this.array),i=_t(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=_t(n,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=_t(n,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new kt(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ki=class extends Ls{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ta,oo=new H,na=new H,ia=new H,sa=new Ze,lo=new Ze,Bm=new Mt,Hl=new H,co=new H,Gl=new H,Wp=new Ze,nf=new Ze,Xp=new Ze,Ds=class extends Tn{constructor(e=new Ki){if(super(),this.isSprite=!0,this.type="Sprite",ta===void 0){ta=new Dt;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new fa(n,5);ta.setIndex([0,1,2,0,2,3]),ta.setAttribute("position",new lr(i,3,0,!1)),ta.setAttribute("uv",new lr(i,2,3,!1))}this.geometry=ta,this.material=e,this.center=new Ze(.5,.5),this.count=1}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),na.setFromMatrixScale(this.matrixWorld),Bm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ia.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&na.multiplyScalar(-ia.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Wl(Hl.set(-.5,-.5,0),ia,a,na,s,r),Wl(co.set(.5,-.5,0),ia,a,na,s,r),Wl(Gl.set(.5,.5,0),ia,a,na,s,r),Wp.set(0,0),nf.set(1,0),Xp.set(1,1);let o=e.ray.intersectTriangle(Hl,co,Gl,!1,oo);if(o===null&&(Wl(co.set(-.5,.5,0),ia,a,na,s,r),nf.set(0,1),o=e.ray.intersectTriangle(Hl,Gl,co,!1,oo),o===null))return;let l=e.ray.origin.distanceTo(oo);l<e.near||l>e.far||n.push({distance:l,point:oo.clone(),uv:Jn.getInterpolation(oo,Hl,co,Gl,Wp,nf,Xp,new Ze),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Wl(t,e,n,i,s,r){sa.subVectors(t,n).addScalar(.5).multiply(i),s!==void 0?(lo.x=r*sa.x-s*sa.y,lo.y=s*sa.x+r*sa.y):lo.copy(sa),t.copy(e),t.x+=lo.x,t.y+=lo.y,t.applyMatrix4(Bm)}var cc=class extends wn{constructor(e=null,n=1,i=1,s,r,a,o,l,h=Cn,u=Cn,d,f){super(null,a,o,l,h,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wo=class extends kt{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ra=new Mt,qp=new Mt,Xl=[],Yp=new Si,Xv=new Mt,ho=new Ot,uo=new wi,To=class extends Ot{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new wo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Xv)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ra),Yp.copy(e.boundingBox).applyMatrix4(ra),this.boundingBox.union(Yp)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ra),uo.copy(e.boundingSphere).applyMatrix4(ra),this.boundingSphere.union(uo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,n){let i=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(i),e.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ra),qp.multiplyMatrices(i,ra),ho.matrixWorld=qp,ho.raycast(e,Xl);for(let a=0,o=Xl.length;a<o;a++){let l=Xl[a];l.instanceId=r,l.object=this,n.push(l)}Xl.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new wo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new cc(new Float32Array(s*this.count),s,this.count,Fc,fi));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sf=new H,qv=new H,Yv=new je,_i=class{constructor(e=new H(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=sf.subVectors(i,n).cross(qv.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(sf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||Yv.getNormalMatrix(e),s=this.coplanarPoint(sf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new wi,Zv=new Ze(.5,.5),ql=new H,Eo=class{constructor(e=new _i,n=new _i,i=new _i,s=new _i,r=new _i,a=new _i){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=ci,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],d=r[5],f=r[6],c=r[7],m=r[8],x=r[9],g=r[10],p=r[11],v=r[12],y=r[13],_=r[14],M=r[15];if(s[0].setComponents(h-a,c-u,p-m,M-v).normalize(),s[1].setComponents(h+a,c+u,p+m,M+v).normalize(),s[2].setComponents(h+o,c+d,p+x,M+y).normalize(),s[3].setComponents(h-o,c-d,p-x,M-y).normalize(),i)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(h-l,c-f,p-g,M-_).normalize();else if(s[4].setComponents(h-l,c-f,p-g,M-_).normalize(),n===ci)s[5].setComponents(h+l,c+f,p+g,M+_).normalize();else if(n===mo)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let n=Zv.distanceTo(e.center);return ir.radius=.7071067811865476+n,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(ql.x=s.normal.x>0?e.max.x:e.min.x,ql.y=s.normal.y>0?e.max.y:e.min.y,ql.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ql)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ji=class extends wn{constructor(e,n,i,s,r,a,o,l,h){super(e,n,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ao=class extends wn{constructor(e,n,i=Fs,s,r,a,o=Cn,l=Cn,h,u=oa,d=1){if(u!==oa&&u!==xa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:n,depth:d};super(f,s,r,a,o,l,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ca(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},bo=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var hc=class t extends Dt{constructor(e=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:s};let r=[],a=[];o(s),h(i),u(),this.setAttribute("position",new It(r,3)),this.setAttribute("normal",new It(r.slice(),3)),this.setAttribute("uv",new It(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new H,_=new H,M=new H;for(let E=0;E<n.length;E+=3)c(n[E+0],y),c(n[E+1],_),c(n[E+2],M),l(y,_,M,v)}function l(v,y,_,M){let E=M+1,A=[];for(let C=0;C<=E;C++){A[C]=[];let w=v.clone().lerp(_,C/E),S=y.clone().lerp(_,C/E),I=E-C;for(let L=0;L<=I;L++)L===0&&C===E?A[C][L]=w:A[C][L]=w.clone().lerp(S,L/I)}for(let C=0;C<E;C++)for(let w=0;w<2*(E-C)-1;w++){let S=Math.floor(w/2);w%2===0?(f(A[C][S+1]),f(A[C+1][S]),f(A[C][S])):(f(A[C][S+1]),f(A[C+1][S+1]),f(A[C+1][S]))}}function h(v){let y=new H;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){let v=new H;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=g(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;a.push(_,1-M)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){let y=a[v+0],_=a[v+2],M=a[v+4],E=Math.max(y,_,M),A=Math.min(y,_,M);E>.9&&A<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),M<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function c(v,y){let _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function m(){let v=new H,y=new H,_=new H,M=new H,E=new Ze,A=new Ze,C=new Ze;for(let w=0,S=0;w<r.length;w+=9,S+=6){v.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),E.set(a[S+0],a[S+1]),A.set(a[S+2],a[S+3]),C.set(a[S+4],a[S+5]),M.copy(v).add(y).add(_).divideScalar(3);let I=g(M);x(E,S+0,v,I),x(A,S+2,y,I),x(C,S+4,_,I)}}function x(v,y,_,M){M<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=M/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var uc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=e*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,c=(a-u)/f;return(s+c)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new Ze:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new H,s=[],r=[],a=[],o=new H,l=new Mt;for(let c=0;c<=e;c++){let m=c/e;s[c]=this.getTangentAt(m,new H)}r[0]=new H,a[0]=new H;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),d<=h&&(h=d,i.set(0,1,0)),f<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let c=1;c<=e;c++){if(r[c]=r[c-1].clone(),a[c]=a[c-1].clone(),o.crossVectors(s[c-1],s[c]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(st(s[c-1].dot(s[c]),-1,1));r[c].applyMatrix4(l.makeRotationAxis(o,m))}a[c].crossVectors(s[c],r[c])}if(n===!0){let c=Math.acos(st(r[0].dot(r[e]),-1,1));c/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(c=-c);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],c*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function If(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,u,d){let f=(a-r)/h-(o-r)/(h+u)+(o-a)/u,c=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,c*=u,s(a,o,f,c)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var Yl=new H,rf=new If,af=new If,of=new If,Co=class extends uc{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new H){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(Yl.subVectors(s[0],s[1]).add(s[0]),h=Yl);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Yl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Yl),this.curveType==="centripetal"||this.curveType==="chordal"){let c=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(d),c),x=Math.pow(d.distanceToSquared(f),c),g=Math.pow(f.distanceToSquared(u),c);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),rf.initNonuniformCatmullRom(h.x,d.x,f.x,u.x,m,x,g),af.initNonuniformCatmullRom(h.y,d.y,f.y,u.y,m,x,g),of.initNonuniformCatmullRom(h.z,d.z,f.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(rf.initCatmullRom(h.x,d.x,f.x,u.x,this.tension),af.initCatmullRom(h.y,d.y,f.y,u.y,this.tension),of.initCatmullRom(h.z,d.z,f.z,u.z,this.tension));return i.set(rf.calc(l),af.calc(l),of.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ro=class t extends hc{constructor(e=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},En=class t extends Dt{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),h=o+1,u=l+1,d=e/o,f=n/l,c=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let v=p*f-a;for(let y=0;y<h;y++){let _=y*d-r;m.push(_,-v,0),x.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let y=v+h*p,_=v+h*(p+1),M=v+1+h*(p+1),E=v+1+h*p;c.push(y,_,E),c.push(_,M,E)}this.setIndex(c),this.setAttribute("position",new It(m,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var Io=class t extends Dt{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,u=[],d=new H,f=new H,c=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let v=[],y=p/i,_=0;p===0&&a===0?_=.5/n:p===i&&l===Math.PI&&(_=-.5/n);for(let M=0;M<=n;M++){let E=M/n;d.x=-e*Math.cos(s+E*r)*Math.sin(a+y*o),d.y=e*Math.cos(a+y*o),d.z=e*Math.sin(s+E*r)*Math.sin(a+y*o),m.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),g.push(E+_,1-y),v.push(h++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<n;v++){let y=u[p][v+1],_=u[p][v],M=u[p+1][v],E=u[p+1][v+1];(p!==0||a>0)&&c.push(y,_,E),(p!==i-1||l<Math.PI)&&c.push(_,M,E)}this.setIndex(c),this.setAttribute("position",new It(m,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fc=class extends Ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dc=class extends Ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zl(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function $v(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var cr=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break e}a=n.length;break t}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pc=class extends cr{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lf,endingEnd:lf}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cf:r=e,o=2*n-i;break;case hf:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case cf:a=e,l=2*i-n;break;case hf:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let h=(i-n)*.5,u=this.valueSize;this._weightPrev=h/(n-o),this._weightNext=h/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,c=this._weightNext,m=(i-n)/(s-n),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-c)*g+(1.5+c)*x+.5*m,_=c*g-c*x;for(let M=0;M!==o;++M)r[M]=p*a[u+M]+v*a[h+M]+y*a[l+M]+_*a[d+M];return r}},mc=class extends cr{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=(i-n)/(s-n),d=1-u;for(let f=0;f!==o;++f)r[f]=a[h+f]*d+a[l+f]*u;return r}},gc=class extends cr{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zl(n,this.TimeBufferType),this.values=Zl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Zl(e.times,Array),values:Zl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case fo:n=this.InterpolantFactoryMethodDiscrete;break;case ec:n=this.InterpolantFactoryMethodLinear;break;case $l:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return ec;case this.InterpolantFactoryMethodSmooth:return $l}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&$v(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$l,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],u=e[o+1];if(h!==u&&(o!==1||h!==e[0]))if(s)l=!0;else{let d=o*i,f=d-i,c=d+i;for(let m=0;m!==i;++m){let x=n[d+m];if(x!==n[f+m]||x!==n[c+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,f=a*i;for(let c=0;c!==i;++c)n[f+c]=n[d+c]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)n[l+h]=n[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=ec;var Us=class extends Vn{constructor(e,n,i){super(e,n,i)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=fo;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends Vn{constructor(e,n,i,s){super(e,n,i,s)}};xc.prototype.ValueTypeName="color";var vc=class extends Vn{constructor(e,n,i,s){super(e,n,i,s)}};vc.prototype.ValueTypeName="number";var yc=class extends cr{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),h=e*o;for(let u=h+o;h!==u;h+=4)$i.slerpFlat(r,0,a,h-o,a,h,l);return r}},Po=class extends Vn{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends Vn{constructor(e,n,i){super(e,n,i)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=fo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends Vn{constructor(e,n,i,s){super(e,n,i,s)}};_c.prototype.ValueTypeName="vector";var Mc=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=h.length;d<f;d+=2){let c=h[d],m=h[d+1];if(c.global&&(c.lastIndex=0),c.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vm=new Mc,Sc=class{constructor(e){this.manager=e!==void 0?e:Vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var da=class extends Mo{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var wc=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Pf="\\[\\]\\.:\\/",Jv=new RegExp("["+Pf+"]","g"),Lf="[^"+Pf+"]",Kv="[^"+Pf.replace("\\.","")+"]",jv=/((?:WC+[\/:])*)/.source.replace("WC",Lf),Qv=/(WCOD+)?/.source.replace("WCOD",Kv),ey=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lf),ty=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lf),ny=new RegExp("^"+jv+Qv+ey+ty+"$"),iy=["material","materials","bones","map"],ff=class{constructor(e,n,i){let s=i||Rt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Rt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jv,"")}static parseTrackName(e){let n=ny.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);iy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=ff;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h2=new Float32Array(1);function Df(t,e,n,i){let s=sy(i);switch(n){case wf:return t*e;case Fc:return t*e/s.components*s.byteLength;case kc:return t*e/s.components*s.byteLength;case Ef:return t*e*2/s.components*s.byteLength;case Oc:return t*e*2/s.components*s.byteLength;case Tf:return t*e*3/s.components*s.byteLength;case jn:return t*e*4/s.components*s.byteLength;case Bc:return t*e*4/s.components*s.byteLength;case Uo:case No:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case zo:case Fo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Hc:case Wc:return Math.max(t,16)*Math.max(e,8)/4;case Vc:case Gc:return Math.max(t,8)*Math.max(e,8)/2;case Xc:case qc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Yc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case jc:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case eh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case th:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case nh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case ih:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case sh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case rh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case ah:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case oh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case lh:case ch:case hh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case uh:case fh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case dh:case ph:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function sy(t){switch(t){case Ai:case yf:return{byteLength:1,components:1};case pa:case _f:case ma:return{byteLength:2,components:1};case Nc:case zc:return{byteLength:2,components:4};case Fs:case Uc:case fi:return{byteLength:4,components:1};case Mf:case Sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function u0(){let t=null,e=!1,n=null,i=null;function s(r,a){n(r,a),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function ay(t){let e=new WeakMap;function n(o,l){let h=o.array,u=o.usage,d=h.byteLength,f=t.createBuffer();t.bindBuffer(l,f),t.bufferData(l,h,u),o.onUploadCallback();let c;if(h instanceof Float32Array)c=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)c=t.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?c=t.HALF_FLOAT:c=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)c=t.SHORT;else if(h instanceof Uint32Array)c=t.UNSIGNED_INT;else if(h instanceof Int32Array)c=t.INT;else if(h instanceof Int8Array)c=t.BYTE;else if(h instanceof Uint8Array)c=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)c=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:c,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,h){let u=l.array,d=l.updateRanges;if(t.bindBuffer(h,o),d.length===0)t.bufferSubData(h,0,u);else{d.sort((c,m)=>c.start-m.start);let f=0;for(let c=1;c<d.length;c++){let m=d[f],x=d[c];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,d[f]=x)}d.length=f+1;for(let c=0,m=d.length;c<m;c++){let x=d[c];t.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,n(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var oy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ly=`#ifdef USE_ALPHAHASH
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
#endif`,cy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dy=`#ifdef USE_AOMAP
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
#endif`,py=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,my=`#ifdef USE_BATCHING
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
#endif`,gy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_y=`#ifdef USE_IRIDESCENCE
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
#endif`,My=`#ifdef USE_BUMPMAP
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
#endif`,Sy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ty=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ey=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ay=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,by=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ry=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Iy=`#define PI 3.141592653589793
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
} // validated`,Py=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ly=`vec3 transformedNormal = objectNormal;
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
#endif`,Dy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ny=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ky=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Oy=`#ifdef USE_ENVMAP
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
#endif`,By=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vy=`#ifdef USE_ENVMAP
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
#endif`,Hy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gy=`#ifdef USE_ENVMAP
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
#endif`,Wy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zy=`#ifdef USE_GRADIENTMAP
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
}`,$y=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jy=`uniform bool receiveShadow;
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
#endif`,Qy=`#ifdef USE_ENVMAP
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
#endif`,e_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s_=`PhysicalMaterial material;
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
#endif`,r_=`struct PhysicalMaterial {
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
}`,a_=`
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
#endif`,o_=`#if defined( RE_IndirectDiffuse )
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
#endif`,l_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g_=`#if defined( USE_POINTS_UV )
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
#endif`,x_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,__=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`#ifdef USE_MORPHTARGETS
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
#endif`,w_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R_=`#ifdef USE_NORMALMAP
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
#endif`,I_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X_=`float getShadowMask() {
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
}`,q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y_=`#ifdef USE_SKINNING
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
#endif`,Z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$_=`#ifdef USE_SKINNING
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
#endif`,J_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o1=`uniform sampler2D t2D;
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`#include <common>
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
}`,d1=`#if DEPTH_PACKING == 3200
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
}`,p1=`#define DISTANCE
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
}`,m1=`#define DISTANCE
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`uniform float scale;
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
}`,y1=`uniform vec3 diffuse;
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
}`,_1=`#include <common>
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
}`,M1=`uniform vec3 diffuse;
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
}`,S1=`#define LAMBERT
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
}`,w1=`#define LAMBERT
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
}`,T1=`#define MATCAP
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
}`,E1=`#define MATCAP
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
}`,A1=`#define NORMAL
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
}`,b1=`#define NORMAL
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
}`,C1=`#define PHONG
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
}`,R1=`#define PHONG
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
}`,I1=`#define STANDARD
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
}`,P1=`#define STANDARD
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
}`,L1=`#define TOON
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
}`,D1=`#define TOON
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
}`,U1=`uniform float size;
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
}`,N1=`uniform vec3 diffuse;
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
}`,z1=`#include <common>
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
}`,F1=`uniform vec3 color;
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
}`,k1=`uniform float rotation;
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
}`,O1=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:oy,alphahash_pars_fragment:ly,alphamap_fragment:cy,alphamap_pars_fragment:hy,alphatest_fragment:uy,alphatest_pars_fragment:fy,aomap_fragment:dy,aomap_pars_fragment:py,batching_pars_vertex:my,batching_vertex:gy,begin_vertex:xy,beginnormal_vertex:vy,bsdfs:yy,iridescence_fragment:_y,bumpmap_pars_fragment:My,clipping_planes_fragment:Sy,clipping_planes_pars_fragment:wy,clipping_planes_pars_vertex:Ty,clipping_planes_vertex:Ey,color_fragment:Ay,color_pars_fragment:by,color_pars_vertex:Cy,color_vertex:Ry,common:Iy,cube_uv_reflection_fragment:Py,defaultnormal_vertex:Ly,displacementmap_pars_vertex:Dy,displacementmap_vertex:Uy,emissivemap_fragment:Ny,emissivemap_pars_fragment:zy,colorspace_fragment:Fy,colorspace_pars_fragment:ky,envmap_fragment:Oy,envmap_common_pars_fragment:By,envmap_pars_fragment:Vy,envmap_pars_vertex:Hy,envmap_physical_pars_fragment:Qy,envmap_vertex:Gy,fog_vertex:Wy,fog_pars_vertex:Xy,fog_fragment:qy,fog_pars_fragment:Yy,gradientmap_pars_fragment:Zy,lightmap_pars_fragment:$y,lights_lambert_fragment:Jy,lights_lambert_pars_fragment:Ky,lights_pars_begin:jy,lights_toon_fragment:e_,lights_toon_pars_fragment:t_,lights_phong_fragment:n_,lights_phong_pars_fragment:i_,lights_physical_fragment:s_,lights_physical_pars_fragment:r_,lights_fragment_begin:a_,lights_fragment_maps:o_,lights_fragment_end:l_,logdepthbuf_fragment:c_,logdepthbuf_pars_fragment:h_,logdepthbuf_pars_vertex:u_,logdepthbuf_vertex:f_,map_fragment:d_,map_pars_fragment:p_,map_particle_fragment:m_,map_particle_pars_fragment:g_,metalnessmap_fragment:x_,metalnessmap_pars_fragment:v_,morphinstance_vertex:y_,morphcolor_vertex:__,morphnormal_vertex:M_,morphtarget_pars_vertex:S_,morphtarget_vertex:w_,normal_fragment_begin:T_,normal_fragment_maps:E_,normal_pars_fragment:A_,normal_pars_vertex:b_,normal_vertex:C_,normalmap_pars_fragment:R_,clearcoat_normal_fragment_begin:I_,clearcoat_normal_fragment_maps:P_,clearcoat_pars_fragment:L_,iridescence_pars_fragment:D_,opaque_fragment:U_,packing:N_,premultiplied_alpha_fragment:z_,project_vertex:F_,dithering_fragment:k_,dithering_pars_fragment:O_,roughnessmap_fragment:B_,roughnessmap_pars_fragment:V_,shadowmap_pars_fragment:H_,shadowmap_pars_vertex:G_,shadowmap_vertex:W_,shadowmask_pars_fragment:X_,skinbase_vertex:q_,skinning_pars_vertex:Y_,skinning_vertex:Z_,skinnormal_vertex:$_,specularmap_fragment:J_,specularmap_pars_fragment:K_,tonemapping_fragment:j_,tonemapping_pars_fragment:Q_,transmission_fragment:e1,transmission_pars_fragment:t1,uv_pars_fragment:n1,uv_pars_vertex:i1,uv_vertex:s1,worldpos_vertex:r1,background_vert:a1,background_frag:o1,backgroundCube_vert:l1,backgroundCube_frag:c1,cube_vert:h1,cube_frag:u1,depth_vert:f1,depth_frag:d1,distanceRGBA_vert:p1,distanceRGBA_frag:m1,equirect_vert:g1,equirect_frag:x1,linedashed_vert:v1,linedashed_frag:y1,meshbasic_vert:_1,meshbasic_frag:M1,meshlambert_vert:S1,meshlambert_frag:w1,meshmatcap_vert:T1,meshmatcap_frag:E1,meshnormal_vert:A1,meshnormal_frag:b1,meshphong_vert:C1,meshphong_frag:R1,meshphysical_vert:I1,meshphysical_frag:P1,meshtoon_vert:L1,meshtoon_frag:D1,points_vert:U1,points_frag:N1,shadow_vert:z1,shadow_frag:F1,sprite_vert:k1,sprite_frag:O1},ge={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},bi={basic:{uniforms:xn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:xn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new $e(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:xn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:xn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:xn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new $e(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:xn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:xn([ge.points,ge.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:xn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:xn([ge.common,ge.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:xn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:xn([ge.sprite,ge.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:xn([ge.common,ge.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:xn([ge.lights,ge.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};bi.physical={uniforms:xn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var gh={r:0,b:0,g:0},dr=new Ti,B1=new Mt;function V1(t,e,n,i,s,r,a){let o=new $e(0),l=r===!0?0:1,h,u,d=null,f=0,c=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?n:e).get(_)),_}function x(y){let _=!1,M=m(y);M===null?p(o,l):M&&M.isColor&&(p(M,1),_=!0);let E=t.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(y,_){let M=m(_);M&&(M.isCubeTexture||M.mapping===Lo)?(u===void 0&&(u=new Ot(new ha(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:fr(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),dr.copy(_.backgroundRotation),dr.x*=-1,dr.y*=-1,dr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(B1.makeRotationFromEuler(dr)),u.material.toneMapped=ut.getTransfer(M.colorSpace)!==xt,(d!==M||f!==M.version||c!==t.toneMapping)&&(u.material.needsUpdate=!0,d=M,f=M.version,c=t.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new Ot(new En(2,2),new on({name:"BackgroundMaterial",uniforms:fr(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=ut.getTransfer(M.colorSpace)!==xt,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||f!==M.version||c!==t.toneMapping)&&(h.material.needsUpdate=!0,d=M,f=M.version,c=t.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function p(y,_){y.getRGB(gh,Rf(t)),i.buffers.color.setClear(gh.r,gh.g,gh.b,_,a)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:x,addToRenderList:g,dispose:v}}function H1(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(S,I,L,U,P){let Y=!1,V=d(U,L,I);r!==V&&(r=V,h(r.object)),Y=c(S,U,L,P),Y&&m(S,U,L,P),P!==null&&e.update(P,t.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(S,I,L,U),P!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return t.createVertexArray()}function h(S){return t.bindVertexArray(S)}function u(S){return t.deleteVertexArray(S)}function d(S,I,L){let U=L.wireframe===!0,P=i[S.id];P===void 0&&(P={},i[S.id]=P);let Y=P[I.id];Y===void 0&&(Y={},P[I.id]=Y);let V=Y[U];return V===void 0&&(V=f(l()),Y[U]=V),V}function f(S){let I=[],L=[],U=[];for(let P=0;P<n;P++)I[P]=0,L[P]=0,U[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:U,object:S,attributes:{},index:null}}function c(S,I,L,U){let P=r.attributes,Y=I.attributes,V=0,O=L.getAttributes();for(let z in O)if(O[z].location>=0){let re=P[z],K=Y[z];if(K===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),re===void 0||re.attribute!==K||K&&re.data!==K.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function m(S,I,L,U){let P={},Y=I.attributes,V=0,O=L.getAttributes();for(let z in O)if(O[z].location>=0){let re=Y[z];re===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(re=S.instanceColor));let K={};K.attribute=re,re&&re.data&&(K.data=re.data),P[z]=K,V++}r.attributes=P,r.attributesNum=V,r.index=U}function x(){let S=r.newAttributes;for(let I=0,L=S.length;I<L;I++)S[I]=0}function g(S){p(S,0)}function p(S,I){let L=r.newAttributes,U=r.enabledAttributes,P=r.attributeDivisors;L[S]=1,U[S]===0&&(t.enableVertexAttribArray(S),U[S]=1),P[S]!==I&&(t.vertexAttribDivisor(S,I),P[S]=I)}function v(){let S=r.newAttributes,I=r.enabledAttributes;for(let L=0,U=I.length;L<U;L++)I[L]!==S[L]&&(t.disableVertexAttribArray(L),I[L]=0)}function y(S,I,L,U,P,Y,V){V===!0?t.vertexAttribIPointer(S,I,L,P,Y):t.vertexAttribPointer(S,I,L,U,P,Y)}function _(S,I,L,U){x();let P=U.attributes,Y=L.getAttributes(),V=I.defaultAttributeValues;for(let O in Y){let z=Y[O];if(z.location>=0){let Z=P[O];if(Z===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),Z!==void 0){let re=Z.normalized,K=Z.itemSize,oe=e.get(Z);if(oe===void 0)continue;let Ae=oe.buffer,Ue=oe.type,Ne=oe.bytesPerElement,$=Ue===t.INT||Ue===t.UNSIGNED_INT||Z.gpuType===Uc;if(Z.isInterleavedBufferAttribute){let B=Z.data,ae=B.stride,Me=Z.offset;if(B.isInstancedInterleavedBuffer){for(let ve=0;ve<z.locationSize;ve++)p(z.location+ve,B.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ve=0;ve<z.locationSize;ve++)g(z.location+ve);t.bindBuffer(t.ARRAY_BUFFER,Ae);for(let ve=0;ve<z.locationSize;ve++)y(z.location+ve,K/z.locationSize,Ue,re,ae*Ne,(Me+K/z.locationSize*ve)*Ne,$)}else{if(Z.isInstancedBufferAttribute){for(let B=0;B<z.locationSize;B++)p(z.location+B,Z.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let B=0;B<z.locationSize;B++)g(z.location+B);t.bindBuffer(t.ARRAY_BUFFER,Ae);for(let B=0;B<z.locationSize;B++)y(z.location+B,K/z.locationSize,Ue,re,K*Ne,K/z.locationSize*B*Ne,$)}}else if(V!==void 0){let re=V[O];if(re!==void 0)switch(re.length){case 2:t.vertexAttrib2fv(z.location,re);break;case 3:t.vertexAttrib3fv(z.location,re);break;case 4:t.vertexAttrib4fv(z.location,re);break;default:t.vertexAttrib1fv(z.location,re)}}}}v()}function M(){C();for(let S in i){let I=i[S];for(let L in I){let U=I[L];for(let P in U)u(U[P].object),delete U[P];delete I[L]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;let I=i[S.id];for(let L in I){let U=I[L];for(let P in U)u(U[P].object),delete U[P];delete I[L]}delete i[S.id]}function A(S){for(let I in i){let L=i[I];if(L[S.id]===void 0)continue;let U=L[S.id];for(let P in U)u(U[P].object),delete U[P];delete L[S.id]}}function C(){w(),a=!0,r!==s&&(r=s,h(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function G1(t,e,n){let i;function s(h){i=h}function r(h,u){t.drawArrays(i,h,u),n.update(u,i,1)}function a(h,u,d){d!==0&&(t.drawArraysInstanced(i,h,u,d),n.update(u,i,d))}function o(h,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,d);let c=0;for(let m=0;m<d;m++)c+=u[m];n.update(c,i,1)}function l(h,u,d,f){if(d===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let m=0;m<h.length;m++)a(h[m],u[m],f[m]);else{c.multiDrawArraysInstancedWEBGL(i,h,0,u,0,f,0,d);let m=0;for(let x=0;x<d;x++)m+=u[x]*f[x];n.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function W1(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==jn&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let C=A===ma&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ai&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==fi&&!C)}function l(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=n.precision!==void 0?n.precision:"highp",u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,E=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:c,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:M,maxSamples:E}}function X1(t){let e=this,n=null,i=0,s=!1,r=!1,a=new _i,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let c=d.length!==0||f||i!==0||s;return s=f,i=d.length,c},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){n=u(d,f,0)},this.setState=function(d,f,c){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=t.get(d);if(!s||m===null||m.length===0||r&&!g)r?u(null):h();else{let v=r?0:i,y=v*4,_=p.clippingState||null;l.value=_,_=u(m,f,y,c);for(let M=0;M!==y;++M)_[M]=n[M];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,c,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=c+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=c;y!==x;++y,_+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function q1(t){let e=new WeakMap;function n(a,o){return o===Pc?a.mapping=hr:o===Lc&&(a.mapping=ur),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Pc||o===Lc)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new lc(l.height);return h.fromEquirectangularTexture(t,a),e.set(a,h),a.addEventListener("dispose",s),n(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ya=4,Hm=[.125,.215,.35,.446,.526,.582],gr=20,Uf=new da,Gm=new $e,Nf=null,zf=0,Ff=0,kf=!1,mr=(1+Math.sqrt(5))/2,va=1/mr,Wm=[new H(-mr,va,0),new H(mr,va,0),new H(-va,0,mr),new H(va,0,mr),new H(0,mr,-va),new H(0,mr,va),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Y1=new H,yh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=Y1}=r;Nf=this._renderer.getRenderTarget(),zf=this._renderer.getActiveCubeFace(),Ff=this._renderer.getActiveMipmapLevel(),kf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nf,zf,Ff),this._renderer.xr.enabled=kf,e.scissorTest=!1,xh(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===hr||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nf=this._renderer.getRenderTarget(),zf=this._renderer.getActiveCubeFace(),Ff=this._renderer.getActiveMipmapLevel(),kf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:ma,format:jn,colorSpace:ar,depthBuffer:!1},s=Xm(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xm(e,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Z1(r)),this._blurMaterial=$1(r,e,n)}return s}_compileMaterial(e){let n=new Ot(this._lodPlanes[0],e);this._renderer.compile(n,Uf)}_sceneToCubeUV(e,n,i,s,r){let l=new tn(90,1,n,i),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,c=d.toneMapping;d.getClearColor(Gm),d.toneMapping=es,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new Ji({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new Ot(new ha,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(Gm),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,h[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):_===1?(l.up.set(0,0,h[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,h[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let M=this._cubeSize;xh(s,_*M,y>2?M:0,M,M),d.setRenderTarget(s),p&&d.render(g,l),d.render(e,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=c,d.autoClear=f,e.background=v}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===hr||e.mapping===ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ym()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ot(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;xh(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Uf)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wm[(s-r-1)%Wm.length];this._blur(e,r-1,r,a,o)}n.autoClear=i}_blur(e,n,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Ot(this._lodPlanes[s],h),f=h.uniforms,c=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*c):2*Math.PI/(2*gr-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):gr;g>gr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${gr}`);let p=[],v=0;for(let A=0;A<gr;++A){let C=A/x,w=Math.exp(-C*C/2);p.push(w),A===0?v+=w:A<g&&(v+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-i;let _=this._sizeLods[s],M=3*_*(s>y-ya?s-y+ya:0),E=4*(this._cubeSize-_);xh(n,M,E,3*_,2*_),l.setRenderTarget(n),l.render(d,Uf)}};function Z1(t){let e=[],n=[],i=[],s=t,r=t-ya+1+Hm.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;a>t-ya?l=Hm[a-t+ya-1]:a===0&&(l=0),i.push(l);let h=1/(o-2),u=-h,d=1+h,f=[u,u,d,u,d,d,u,u,d,d,u,d],c=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*c),y=new Float32Array(g*m*c),_=new Float32Array(p*m*c);for(let E=0;E<c;E++){let A=E%3*2/3-1,C=E>2?0:-1,w=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];v.set(w,x*m*E),y.set(f,g*m*E);let S=[E,E,E,E,E,E];_.set(S,p*m*E)}let M=new Dt;M.setAttribute("position",new kt(v,x)),M.setAttribute("uv",new kt(y,g)),M.setAttribute("faceIndex",new kt(_,p)),e.push(M),s>ya&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Xm(t,e,n){let i=new Kn(t,e,n);return i.texture.mapping=Lo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xh(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function $1(t,e,n){let i=new Float32Array(gr),s=new H(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zf(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function qm(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zf(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Ym(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Zf(){return`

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
	`}function J1(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Pc||l===Lc,u=l===hr||l===ur;if(h||u){let d=e.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return n===null&&(n=new yh(t)),d=h?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let c=o.image;return h&&c&&c.height>0||u&&c&&s(c)?(n===null&&(n=new yh(t)),d=h?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function K1(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&la("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function j1(t,e,n,i){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];let c=r.get(f);c&&(e.remove(c),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,n.memory.geometries++),f}function l(d){let f=d.attributes;for(let c in f)e.update(f[c],t.ARRAY_BUFFER)}function h(d){let f=[],c=d.index,m=d.attributes.position,x=0;if(c!==null){let v=c.array;x=c.version;for(let y=0,_=v.length;y<_;y+=3){let M=v[y+0],E=v[y+1],A=v[y+2];f.push(M,E,E,A,A,M)}}else if(m!==void 0){let v=m.array;x=m.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let M=y+0,E=y+1,A=y+2;f.push(M,E,E,A,A,M)}}else return;let g=new(Cf(f)?_o:yo)(f,1);g.version=x;let p=r.get(d);p&&e.remove(p),r.set(d,g)}function u(d){let f=r.get(d);if(f){let c=d.index;c!==null&&f.version<c.version&&h(d)}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Q1(t,e,n){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,c){t.drawElements(i,c,r,f*a),n.update(c,i,1)}function h(f,c,m){m!==0&&(t.drawElementsInstanced(i,c,r,f*a,m),n.update(c,i,m))}function u(f,c,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=c[p];n.update(g,i,1)}function d(f,c,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)h(f[p]/a,c[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,c,0,r,f,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=c[v]*x[v];n.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function eM(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function tM(t,e,n){let i=new WeakMap,s=new Ht;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let w=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let c=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;c===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*M*4*d),A=new xo(E,_,M,d);A.type=fi,A.needsUpdate=!0;let C=y*4;for(let S=0;S<d;S++){let I=g[S],L=p[S],U=v[S],P=_*M*4*S;for(let Y=0;Y<I.count;Y++){let V=Y*C;c===!0&&(s.fromBufferAttribute(I,Y),E[P+V+0]=s.x,E[P+V+1]=s.y,E[P+V+2]=s.z,E[P+V+3]=0),m===!0&&(s.fromBufferAttribute(L,Y),E[P+V+4]=s.x,E[P+V+5]=s.y,E[P+V+6]=s.z,E[P+V+7]=0),x===!0&&(s.fromBufferAttribute(U,Y),E[P+V+8]=s.x,E[P+V+9]=s.y,E[P+V+10]=s.z,E[P+V+11]=U.itemSize===4?s.w:1)}}f={count:d,texture:A,size:new Ze(_,M)},i.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let c=0;for(let x=0;x<h.length;x++)c+=h[x];let m=o.morphTargetsRelative?1:1-c;l.getUniforms().setValue(t,"morphTargetBaseInfluence",m),l.getUniforms().setValue(t,"morphTargetInfluences",h)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:r}}function nM(t,e,n,i){let s=new WeakMap;function r(l){let h=i.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:r,dispose:a}}var f0=new wn,Zm=new Ao(1,1),d0=new xo,p0=new rc,m0=new So,$m=[],Jm=[],Km=new Float32Array(16),jm=new Float32Array(9),Qm=new Float32Array(4);function Ma(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=$m[s];if(r===void 0&&(r=new Float32Array(s),$m[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function $t(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Jt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Mh(t,e){let n=Jm[e];n===void 0&&(n=new Int32Array(e),Jm[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function iM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function sM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2fv(this.addr,e),Jt(n,e)}}function rM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if($t(n,e))return;t.uniform3fv(this.addr,e),Jt(n,e)}}function aM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4fv(this.addr,e),Jt(n,e)}}function oM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Jt(n,e)}else{if($t(n,i))return;Qm.set(i),t.uniformMatrix2fv(this.addr,!1,Qm),Jt(n,i)}}function lM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Jt(n,e)}else{if($t(n,i))return;jm.set(i),t.uniformMatrix3fv(this.addr,!1,jm),Jt(n,i)}}function cM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Jt(n,e)}else{if($t(n,i))return;Km.set(i),t.uniformMatrix4fv(this.addr,!1,Km),Jt(n,i)}}function hM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function uM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2iv(this.addr,e),Jt(n,e)}}function fM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if($t(n,e))return;t.uniform3iv(this.addr,e),Jt(n,e)}}function dM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4iv(this.addr,e),Jt(n,e)}}function pM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function mM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2uiv(this.addr,e),Jt(n,e)}}function gM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if($t(n,e))return;t.uniform3uiv(this.addr,e),Jt(n,e)}}function xM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4uiv(this.addr,e),Jt(n,e)}}function vM(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(Zm.compareFunction=Af,r=Zm):r=f0,n.setTexture2D(e||r,s)}function yM(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||p0,s)}function _M(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||m0,s)}function MM(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||d0,s)}function SM(t){switch(t){case 5126:return iM;case 35664:return sM;case 35665:return rM;case 35666:return aM;case 35674:return oM;case 35675:return lM;case 35676:return cM;case 5124:case 35670:return hM;case 35667:case 35671:return uM;case 35668:case 35672:return fM;case 35669:case 35673:return dM;case 5125:return pM;case 36294:return mM;case 36295:return gM;case 36296:return xM;case 35678:case 36198:case 36298:case 36306:case 35682:return vM;case 35679:case 36299:case 36307:return yM;case 35680:case 36300:case 36308:case 36293:return _M;case 36289:case 36303:case 36311:case 36292:return MM}}function wM(t,e){t.uniform1fv(this.addr,e)}function TM(t,e){let n=Ma(e,this.size,2);t.uniform2fv(this.addr,n)}function EM(t,e){let n=Ma(e,this.size,3);t.uniform3fv(this.addr,n)}function AM(t,e){let n=Ma(e,this.size,4);t.uniform4fv(this.addr,n)}function bM(t,e){let n=Ma(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function CM(t,e){let n=Ma(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function RM(t,e){let n=Ma(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function IM(t,e){t.uniform1iv(this.addr,e)}function PM(t,e){t.uniform2iv(this.addr,e)}function LM(t,e){t.uniform3iv(this.addr,e)}function DM(t,e){t.uniform4iv(this.addr,e)}function UM(t,e){t.uniform1uiv(this.addr,e)}function NM(t,e){t.uniform2uiv(this.addr,e)}function zM(t,e){t.uniform3uiv(this.addr,e)}function FM(t,e){t.uniform4uiv(this.addr,e)}function kM(t,e,n){let i=this.cache,s=e.length,r=Mh(n,s);$t(i,r)||(t.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)n.setTexture2D(e[a]||f0,r[a])}function OM(t,e,n){let i=this.cache,s=e.length,r=Mh(n,s);$t(i,r)||(t.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||p0,r[a])}function BM(t,e,n){let i=this.cache,s=e.length,r=Mh(n,s);$t(i,r)||(t.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)n.setTextureCube(e[a]||m0,r[a])}function VM(t,e,n){let i=this.cache,s=e.length,r=Mh(n,s);$t(i,r)||(t.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||d0,r[a])}function HM(t){switch(t){case 5126:return wM;case 35664:return TM;case 35665:return EM;case 35666:return AM;case 35674:return bM;case 35675:return CM;case 35676:return RM;case 5124:case 35670:return IM;case 35667:case 35671:return PM;case 35668:case 35672:return LM;case 35669:case 35673:return DM;case 5125:return UM;case 36294:return NM;case 36295:return zM;case 36296:return FM;case 35678:case 36198:case 36298:case 36306:case 35682:return kM;case 35679:case 36299:case 36307:return OM;case 35680:case 36300:case 36308:case 36293:return BM;case 36289:case 36303:case 36311:case 36292:return VM}}var Bf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=SM(n.type)}},Vf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=HM(n.type)}},Hf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},Of=/(\w+)(\])?(\[|\.)?/g;function e0(t,e){t.seq.push(e),t.map[e.id]=e}function GM(t,e,n){let i=t.name,s=i.length;for(Of.lastIndex=0;;){let r=Of.exec(i),a=Of.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){e0(n,h===void 0?new Bf(o,t,e):new Vf(o,t,e));break}else{let d=n.map[o];d===void 0&&(d=new Hf(o),e0(n,d)),n=d}}}var _a=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),a=e.getUniformLocation(n,r.name);GM(r,a,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};function t0(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var WM=37297,XM=0;function qM(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var n0=new je;function YM(t){ut._getMatrix(n0,ut.workingColorSpace,t);let e=`mat3( ${n0.elements.map(n=>n.toFixed(4))} )`;switch(ut.getTransfer(t)){case po:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function i0(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+qM(t.getShaderSource(e),o)}else return r}function ZM(t,e){let n=YM(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function $M(t,e){let n;switch(e){case xm:n="Linear";break;case vm:n="Reinhard";break;case ym:n="Cineon";break;case _m:n="ACESFilmic";break;case Sm:n="AgX";break;case wm:n="Neutral";break;case Mm:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var vh=new H;function JM(){ut.getLuminanceCoefficients(vh);let t=vh.x.toFixed(4),e=vh.y.toFixed(4),n=vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KM(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function jM(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function QM(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function ko(t){return t!==""}function s0(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function r0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var eS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gf(t){return t.replace(eS,nS)}var tS=new Map;function nS(t,e){let n=tt[e];if(n===void 0){let i=tS.get(e);if(i!==void 0)n=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Gf(n)}var iS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a0(t){return t.replace(iS,sS)}function sS(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function o0(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function rS(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===pf?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Jp?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Ei&&(e="SHADOWMAP_TYPE_VSM"),e}function aS(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case hr:case ur:e="ENVMAP_TYPE_CUBE";break;case Lo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function oS(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case ur:e="ENVMAP_MODE_REFRACTION";break}return e}function lS(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case xf:e="ENVMAP_BLENDING_MULTIPLY";break;case mm:e="ENVMAP_BLENDING_MIX";break;case gm:e="ENVMAP_BLENDING_ADD";break}return e}function cS(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function hS(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=rS(n),h=aS(n),u=oS(n),d=lS(n),f=cS(n),c=KM(n),m=jM(r),x=s.createProgram(),g,p,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(ko).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(ko).join(`
`),p.length>0&&(p+=`
`)):(g=[o0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),p=[o0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==es?"#define TONE_MAPPING":"",n.toneMapping!==es?tt.tonemapping_pars_fragment:"",n.toneMapping!==es?$M("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,ZM("linearToOutputTexel",n.outputColorSpace),JM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ko).join(`
`)),a=Gf(a),a=s0(a,n),a=r0(a,n),o=Gf(o),o=s0(o,n),o=r0(o,n),a=a0(a),o=a0(o),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",n.glslVersion===bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+g+a,_=v+p+o,M=t0(s,s.VERTEX_SHADER,y),E=t0(s,s.FRAGMENT_SHADER,_);s.attachShader(x,M),s.attachShader(x,E),n.index0AttributeName!==void 0?s.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(I){if(t.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(E)||"",Y=L.trim(),V=U.trim(),O=P.trim(),z=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,x,M,E);else{let re=i0(s,M,"vertex"),K=i0(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+re+`
`+K)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(V===""||O==="")&&(Z=!1);Z&&(I.diagnostics={runnable:z,programLog:Y,vertexShader:{log:V,prefix:g},fragmentShader:{log:O,prefix:p}})}s.deleteShader(M),s.deleteShader(E),C=new _a(s,x),w=QM(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,WM)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=XM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=E,this}var uS=0,Wf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Xf(e),n.set(e,i)),i}},Xf=class{constructor(e){this.id=uS++,this.code=e,this.usedTimes=0}};function fS(t,e,n,i,s,r,a){let o=new vo,l=new Wf,h=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,c=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return h.add(w),w===0?"uv":`uv${w}`}function g(w,S,I,L,U){let P=L.fog,Y=U.geometry,V=w.isMeshStandardMaterial?L.environment:null,O=(w.isMeshStandardMaterial?n:e).get(w.envMap||V),z=O&&O.mapping===Lo?O.image.height:null,Z=m[w.type];w.precision!==null&&(c=s.getMaxPrecision(w.precision),c!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",c,"instead."));let re=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,K=re!==void 0?re.length:0,oe=0;Y.morphAttributes.position!==void 0&&(oe=1),Y.morphAttributes.normal!==void 0&&(oe=2),Y.morphAttributes.color!==void 0&&(oe=3);let Ae,Ue,Ne,$;if(Z){let mt=bi[Z];Ae=mt.vertexShader,Ue=mt.fragmentShader}else Ae=w.vertexShader,Ue=w.fragmentShader,l.update(w),Ne=l.getVertexShaderID(w),$=l.getFragmentShaderID(w);let B=t.getRenderTarget(),ae=t.state.buffers.depth.getReversed(),Me=U.isInstancedMesh===!0,ve=U.isBatchedMesh===!0,Oe=!!w.map,lt=!!w.matcap,D=!!O,it=!!w.aoMap,Je=!!w.lightMap,we=!!w.bumpMap,ee=!!w.normalMap,ct=!!w.displacementMap,Se=!!w.emissiveMap,qe=!!w.metalnessMap,Nt=!!w.roughnessMap,Fe=w.anisotropy>0,R=w.clearcoat>0,T=w.dispersion>0,q=w.iridescence>0,Q=w.sheen>0,se=w.transmission>0,W=Fe&&!!w.anisotropyMap,Ce=R&&!!w.clearcoatMap,fe=R&&!!w.clearcoatNormalMap,Re=R&&!!w.clearcoatRoughnessMap,Pe=q&&!!w.iridescenceMap,ce=q&&!!w.iridescenceThicknessMap,de=Q&&!!w.sheenColorMap,Be=Q&&!!w.sheenRoughnessMap,De=!!w.specularMap,ye=!!w.specularColorMap,et=!!w.specularIntensityMap,k=se&&!!w.transmissionMap,ue=se&&!!w.thicknessMap,me=!!w.gradientMap,be=!!w.alphaMap,le=w.alphaTest>0,ie=!!w.alphaHash,Le=!!w.extensions,Ke=es;w.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ke=t.toneMapping);let Et={shaderID:Z,shaderType:w.type,shaderName:w.name,vertexShader:Ae,fragmentShader:Ue,defines:w.defines,customVertexShaderID:Ne,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:c,batching:ve,batchingColor:ve&&U._colorsTexture!==null,instancing:Me,instancingColor:Me&&U.instanceColor!==null,instancingMorph:Me&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:B===null?t.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ar,alphaToCoverage:!!w.alphaToCoverage,map:Oe,matcap:lt,envMap:D,envMapMode:D&&O.mapping,envMapCubeUVHeight:z,aoMap:it,lightMap:Je,bumpMap:we,normalMap:ee,displacementMap:f&&ct,emissiveMap:Se,normalMapObjectSpace:ee&&w.normalMapType===Cm,normalMapTangentSpace:ee&&w.normalMapType===bm,metalnessMap:qe,roughnessMap:Nt,anisotropy:Fe,anisotropyMap:W,clearcoat:R,clearcoatMap:Ce,clearcoatNormalMap:fe,clearcoatRoughnessMap:Re,dispersion:T,iridescence:q,iridescenceMap:Pe,iridescenceThicknessMap:ce,sheen:Q,sheenColorMap:de,sheenRoughnessMap:Be,specularMap:De,specularColorMap:ye,specularIntensityMap:et,transmission:se,transmissionMap:k,thicknessMap:ue,gradientMap:me,opaque:w.transparent===!1&&w.blending===Yi&&w.alphaToCoverage===!1,alphaMap:be,alphaTest:le,alphaHash:ie,combine:w.combine,mapUv:Oe&&x(w.map.channel),aoMapUv:it&&x(w.aoMap.channel),lightMapUv:Je&&x(w.lightMap.channel),bumpMapUv:we&&x(w.bumpMap.channel),normalMapUv:ee&&x(w.normalMap.channel),displacementMapUv:ct&&x(w.displacementMap.channel),emissiveMapUv:Se&&x(w.emissiveMap.channel),metalnessMapUv:qe&&x(w.metalnessMap.channel),roughnessMapUv:Nt&&x(w.roughnessMap.channel),anisotropyMapUv:W&&x(w.anisotropyMap.channel),clearcoatMapUv:Ce&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Be&&x(w.sheenRoughnessMap.channel),specularMapUv:De&&x(w.specularMap.channel),specularColorMapUv:ye&&x(w.specularColorMap.channel),specularIntensityMapUv:et&&x(w.specularIntensityMap.channel),transmissionMapUv:k&&x(w.transmissionMap.channel),thicknessMapUv:ue&&x(w.thicknessMap.channel),alphaMapUv:be&&x(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ee||Fe),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Y.attributes.uv&&(Oe||be),fog:!!P,useFog:w.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:U.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:oe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Oe&&w.map.isVideoTexture===!0&&ut.getTransfer(w.map.colorSpace)===xt,decodeVideoTextureEmissive:Se&&w.emissiveMap.isVideoTexture===!0&&ut.getTransfer(w.emissiveMap.colorSpace)===xt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Pt,flipSided:w.side===ln,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Le&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&w.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Et.vertexUv1s=h.has(1),Et.vertexUv2s=h.has(2),Et.vertexUv3s=h.has(3),h.clear(),Et}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)S.push(I),S.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(v(S,w),y(S,w),S.push(t.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function v(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function y(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){let S=m[w.type],I;if(S){let L=bi[S];I=Om.clone(L.uniforms)}else I=w.uniforms;return I}function M(w,S){let I;for(let L=0,U=u.length;L<U;L++){let P=u[L];if(P.cacheKey===S){I=P,++I.usedTimes;break}}return I===void 0&&(I=new hS(t,S,w,r),u.push(I)),I}function E(w){if(--w.usedTimes===0){let S=u.indexOf(w);u[S]=u[u.length-1],u.pop(),w.destroy()}}function A(w){l.remove(w)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:M,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:C}}function dS(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function pS(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function l0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function c0(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(d,f,c,m,x,g){let p=t[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:c,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},t[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=c,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),e++,p}function o(d,f,c,m,x,g){let p=a(d,f,c,m,x,g);c.transmission>0?i.push(p):c.transparent===!0?s.push(p):n.push(p)}function l(d,f,c,m,x,g){let p=a(d,f,c,m,x,g);c.transmission>0?i.unshift(p):c.transparent===!0?s.unshift(p):n.unshift(p)}function h(d,f){n.length>1&&n.sort(d||pS),i.length>1&&i.sort(f||l0),s.length>1&&s.sort(f||l0)}function u(){for(let d=e,f=t.length;d<f;d++){let c=t[d];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:h}}function mS(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new c0,t.set(i,[a])):s>=r.length?(a=new c0,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function gS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new H,color:new $e};break;case"SpotLight":n={position:new H,direction:new H,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new H,color:new $e,distance:0,decay:0};break;case"HemisphereLight":n={direction:new H,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":n={color:new $e,position:new H,halfWidth:new H,halfHeight:new H};break}return t[e.id]=n,n}}}function xS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var vS=0;function yS(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function _S(t){let e=new gS,n=xS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new H);let s=new H,r=new Mt,a=new Mt;function o(h){let u=0,d=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let c=0,m=0,x=0,g=0,p=0,v=0,y=0,_=0,M=0,E=0,A=0;h.sort(yS);for(let w=0,S=h.length;w<S;w++){let I=h[w],L=I.color,U=I.intensity,P=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=L.r*U,d+=L.g*U,f+=L.b*U;else if(I.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(I.sh.coefficients[V],U);A++}else if(I.isDirectionalLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,z=n.get(I);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,i.directionalShadow[c]=z,i.directionalShadowMap[c]=Y,i.directionalShadowMatrix[c]=I.shadow.matrix,v++}i.directional[c]=V,c++}else if(I.isSpotLight){let V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(L).multiplyScalar(U),V.distance=P,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,i.spot[x]=V;let O=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,O.updateMatrices(I),I.castShadow&&E++),i.spotLightMatrix[x]=O.matrix,I.castShadow){let z=n.get(I);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=Y,_++}x++}else if(I.isRectAreaLight){let V=e.get(I);V.color.copy(L).multiplyScalar(U),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=V,g++}else if(I.isPointLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let O=I.shadow,z=n.get(I);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=I.shadow.matrix,y++}i.point[m]=V,m++}else if(I.isHemisphereLight){let V=e.get(I);V.skyColor.copy(I.color).multiplyScalar(U),V.groundColor.copy(I.groundColor).multiplyScalar(U),i.hemi[p]=V,p++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==c||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==M||C.numLightProbes!==A)&&(i.directional.length=c,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,C.directionalLength=c,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=M,C.numLightProbes=A,i.version=vS++)}function l(h,u){let d=0,f=0,c=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,v=h.length;p<v;p++){let y=h[p];if(y.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(y.isSpotLight){let _=i.spot[c];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),c++}else if(y.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function h0(t){let e=new _S(t),n=[],i=[];function s(u){h.camera=u,n.length=0,i.length=0}function r(u){n.push(u)}function a(u){i.push(u)}function o(){e.setup(n)}function l(u){e.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function MS(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;return a===void 0?(o=new h0(t),e.set(s,[o])):r>=a.length?(o=new h0(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var SS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wS=`uniform sampler2D shadow_pass;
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
}`;function TS(t,e,n){let i=new Eo,s=new Ze,r=new Ze,a=new Ht,o=new fc({depthPacking:Am}),l=new dc,h={},u=n.maxTextureSize,d={[hi]:ln,[ln]:hi,[Pt]:Pt},f=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:SS,fragmentShader:wS}),c=f.clone();c.defines.HORIZONTAL_PASS=1;let m=new Dt;m.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ot(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pf;let p=this.type;this.render=function(E,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let w=t.getRenderTarget(),S=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),L=t.state;L.setBlending(Qi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=p!==Ei&&this.type===Ei,P=p===Ei&&this.type!==Ei;for(let Y=0,V=E.length;Y<V;Y++){let O=E[Y],z=O.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Z=z.getFrameExtents();if(s.multiply(Z),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,z.mapSize.y=r.y)),z.map===null||U===!0||P===!0){let K=this.type!==Ei?{minFilter:Cn,magFilter:Cn}:{};z.map!==null&&z.map.dispose(),z.map=new Kn(s.x,s.y,K),z.map.texture.name=O.name+".shadowMap",z.camera.updateProjectionMatrix()}t.setRenderTarget(z.map),t.clear();let re=z.getViewportCount();for(let K=0;K<re;K++){let oe=z.getViewport(K);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),L.viewport(a),z.updateMatrices(O,K),i=z.getFrustum(),_(A,C,z.camera,O,this.type)}z.isPointLightShadow!==!0&&this.type===Ei&&v(z,C),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,t.setRenderTarget(w,S,I)};function v(E,A){let C=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,c.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,c.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Kn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(A,null,C,f,x,null),c.uniforms.shadow_pass.value=E.mapPass.texture,c.uniforms.resolution.value=E.mapSize,c.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(A,null,C,c,x,null)}function y(E,A,C,w){let S=null,I=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)S=I;else if(S=C.isPointLight===!0?l:o,t.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=S.uuid,U=A.uuid,P=h[L];P===void 0&&(P={},h[L]=P);let Y=P[U];Y===void 0&&(Y=S.clone(),P[U]=Y,A.addEventListener("dispose",M)),S=Y}if(S.visible=A.visible,S.wireframe=A.wireframe,w===Ei?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:d[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let L=t.properties.get(S);L.light=C}return S}function _(E,A,C,w,S){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Ei)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let U=e.update(E),P=E.material;if(Array.isArray(P)){let Y=U.groups;for(let V=0,O=Y.length;V<O;V++){let z=Y[V],Z=P[z.materialIndex];if(Z&&Z.visible){let re=y(E,Z,w,S);E.onBeforeShadow(t,E,A,C,U,re,z),t.renderBufferDirect(C,null,U,re,E,z),E.onAfterShadow(t,E,A,C,U,re,z)}}}else if(P.visible){let Y=y(E,P,w,S);E.onBeforeShadow(t,E,A,C,U,Y,null),t.renderBufferDirect(C,null,U,Y,E,null),E.onAfterShadow(t,E,A,C,U,Y,null)}}let L=E.children;for(let U=0,P=L.length;U<P;U++)_(L[U],A,C,w,S)}function M(E){E.target.removeEventListener("dispose",M);for(let C in h){let w=h[C],S=E.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var ES={[Tc]:Ec,[Ac]:Rc,[bc]:Ic,[rr]:Cc,[Ec]:Tc,[Rc]:Ac,[Ic]:bc,[Cc]:rr};function AS(t,e){function n(){let k=!1,ue=new Ht,me=null,be=new Ht(0,0,0,0);return{setMask:function(le){me!==le&&!k&&(t.colorMask(le,le,le,le),me=le)},setLocked:function(le){k=le},setClear:function(le,ie,Le,Ke,Et){Et===!0&&(le*=Ke,ie*=Ke,Le*=Ke),ue.set(le,ie,Le,Ke),be.equals(ue)===!1&&(t.clearColor(le,ie,Le,Ke),be.copy(ue))},reset:function(){k=!1,me=null,be.set(-1,0,0,0)}}}function i(){let k=!1,ue=!1,me=null,be=null,le=null;return{setReversed:function(ie){if(ue!==ie){let Le=e.get("EXT_clip_control");ie?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ue=ie;let Ke=le;le=null,this.setClear(Ke)}},getReversed:function(){return ue},setTest:function(ie){ie?B(t.DEPTH_TEST):ae(t.DEPTH_TEST)},setMask:function(ie){me!==ie&&!k&&(t.depthMask(ie),me=ie)},setFunc:function(ie){if(ue&&(ie=ES[ie]),be!==ie){switch(ie){case Tc:t.depthFunc(t.NEVER);break;case Ec:t.depthFunc(t.ALWAYS);break;case Ac:t.depthFunc(t.LESS);break;case rr:t.depthFunc(t.LEQUAL);break;case bc:t.depthFunc(t.EQUAL);break;case Cc:t.depthFunc(t.GEQUAL);break;case Rc:t.depthFunc(t.GREATER);break;case Ic:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}be=ie}},setLocked:function(ie){k=ie},setClear:function(ie){le!==ie&&(ue&&(ie=1-ie),t.clearDepth(ie),le=ie)},reset:function(){k=!1,me=null,be=null,le=null,ue=!1}}}function s(){let k=!1,ue=null,me=null,be=null,le=null,ie=null,Le=null,Ke=null,Et=null;return{setTest:function(mt){k||(mt?B(t.STENCIL_TEST):ae(t.STENCIL_TEST))},setMask:function(mt){ue!==mt&&!k&&(t.stencilMask(mt),ue=mt)},setFunc:function(mt,Bi,yi){(me!==mt||be!==Bi||le!==yi)&&(t.stencilFunc(mt,Bi,yi),me=mt,be=Bi,le=yi)},setOp:function(mt,Bi,yi){(ie!==mt||Le!==Bi||Ke!==yi)&&(t.stencilOp(mt,Bi,yi),ie=mt,Le=Bi,Ke=yi)},setLocked:function(mt){k=mt},setClear:function(mt){Et!==mt&&(t.clearStencil(mt),Et=mt)},reset:function(){k=!1,ue=null,me=null,be=null,le=null,ie=null,Le=null,Ke=null,Et=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,h=new WeakMap,u={},d={},f=new WeakMap,c=[],m=null,x=!1,g=null,p=null,v=null,y=null,_=null,M=null,E=null,A=new $e(0,0,0),C=0,w=!1,S=null,I=null,L=null,U=null,P=null,Y=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,O=0,z=t.getParameter(t.VERSION);z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(z)[1]),V=O>=1):z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),V=O>=2);let Z=null,re={},K=t.getParameter(t.SCISSOR_BOX),oe=t.getParameter(t.VIEWPORT),Ae=new Ht().fromArray(K),Ue=new Ht().fromArray(oe);function Ne(k,ue,me,be){let le=new Uint8Array(4),ie=t.createTexture();t.bindTexture(k,ie),t.texParameteri(k,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(k,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Le=0;Le<me;Le++)k===t.TEXTURE_3D||k===t.TEXTURE_2D_ARRAY?t.texImage3D(ue,0,t.RGBA,1,1,be,0,t.RGBA,t.UNSIGNED_BYTE,le):t.texImage2D(ue+Le,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,le);return ie}let $={};$[t.TEXTURE_2D]=Ne(t.TEXTURE_2D,t.TEXTURE_2D,1),$[t.TEXTURE_CUBE_MAP]=Ne(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[t.TEXTURE_2D_ARRAY]=Ne(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),$[t.TEXTURE_3D]=Ne(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),B(t.DEPTH_TEST),a.setFunc(rr),we(!1),ee(df),B(t.CULL_FACE),it(Qi);function B(k){u[k]!==!0&&(t.enable(k),u[k]=!0)}function ae(k){u[k]!==!1&&(t.disable(k),u[k]=!1)}function Me(k,ue){return d[k]!==ue?(t.bindFramebuffer(k,ue),d[k]=ue,k===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=ue),k===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=ue),!0):!1}function ve(k,ue){let me=c,be=!1;if(k){me=f.get(ue),me===void 0&&(me=[],f.set(ue,me));let le=k.textures;if(me.length!==le.length||me[0]!==t.COLOR_ATTACHMENT0){for(let ie=0,Le=le.length;ie<Le;ie++)me[ie]=t.COLOR_ATTACHMENT0+ie;me.length=le.length,be=!0}}else me[0]!==t.BACK&&(me[0]=t.BACK,be=!0);be&&t.drawBuffers(me)}function Oe(k){return m!==k?(t.useProgram(k),m=k,!0):!1}let lt={[Ps]:t.FUNC_ADD,[jp]:t.FUNC_SUBTRACT,[Qp]:t.FUNC_REVERSE_SUBTRACT};lt[em]=t.MIN,lt[tm]=t.MAX;let D={[nm]:t.ZERO,[im]:t.ONE,[sm]:t.SRC_COLOR,[Jl]:t.SRC_ALPHA,[hm]:t.SRC_ALPHA_SATURATE,[lm]:t.DST_COLOR,[am]:t.DST_ALPHA,[rm]:t.ONE_MINUS_SRC_COLOR,[Kl]:t.ONE_MINUS_SRC_ALPHA,[cm]:t.ONE_MINUS_DST_COLOR,[om]:t.ONE_MINUS_DST_ALPHA,[um]:t.CONSTANT_COLOR,[fm]:t.ONE_MINUS_CONSTANT_COLOR,[dm]:t.CONSTANT_ALPHA,[pm]:t.ONE_MINUS_CONSTANT_ALPHA};function it(k,ue,me,be,le,ie,Le,Ke,Et,mt){if(k===Qi){x===!0&&(ae(t.BLEND),x=!1);return}if(x===!1&&(B(t.BLEND),x=!0),k!==Kp){if(k!==g||mt!==w){if((p!==Ps||_!==Ps)&&(t.blendEquation(t.FUNC_ADD),p=Ps,_=Ps),mt)switch(k){case Yi:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Hn:t.blendFunc(t.ONE,t.ONE);break;case mf:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case gf:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Yi:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Hn:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case mf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,y=null,M=null,E=null,A.set(0,0,0),C=0,g=k,w=mt}return}le=le||ue,ie=ie||me,Le=Le||be,(ue!==p||le!==_)&&(t.blendEquationSeparate(lt[ue],lt[le]),p=ue,_=le),(me!==v||be!==y||ie!==M||Le!==E)&&(t.blendFuncSeparate(D[me],D[be],D[ie],D[Le]),v=me,y=be,M=ie,E=Le),(Ke.equals(A)===!1||Et!==C)&&(t.blendColor(Ke.r,Ke.g,Ke.b,Et),A.copy(Ke),C=Et),g=k,w=!1}function Je(k,ue){k.side===Pt?ae(t.CULL_FACE):B(t.CULL_FACE);let me=k.side===ln;ue&&(me=!me),we(me),k.blending===Yi&&k.transparent===!1?it(Qi):it(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let be=k.stencilWrite;o.setTest(be),be&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Se(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?B(t.SAMPLE_ALPHA_TO_COVERAGE):ae(t.SAMPLE_ALPHA_TO_COVERAGE)}function we(k){S!==k&&(k?t.frontFace(t.CW):t.frontFace(t.CCW),S=k)}function ee(k){k!==Zp?(B(t.CULL_FACE),k!==I&&(k===df?t.cullFace(t.BACK):k===$p?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ae(t.CULL_FACE),I=k}function ct(k){k!==L&&(V&&t.lineWidth(k),L=k)}function Se(k,ue,me){k?(B(t.POLYGON_OFFSET_FILL),(U!==ue||P!==me)&&(t.polygonOffset(ue,me),U=ue,P=me)):ae(t.POLYGON_OFFSET_FILL)}function qe(k){k?B(t.SCISSOR_TEST):ae(t.SCISSOR_TEST)}function Nt(k){k===void 0&&(k=t.TEXTURE0+Y-1),Z!==k&&(t.activeTexture(k),Z=k)}function Fe(k,ue,me){me===void 0&&(Z===null?me=t.TEXTURE0+Y-1:me=Z);let be=re[me];be===void 0&&(be={type:void 0,texture:void 0},re[me]=be),(be.type!==k||be.texture!==ue)&&(Z!==me&&(t.activeTexture(me),Z=me),t.bindTexture(k,ue||$[k]),be.type=k,be.texture=ue)}function R(){let k=re[Z];k!==void 0&&k.type!==void 0&&(t.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function T(){try{t.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{t.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{t.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{t.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function W(){try{t.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{t.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function fe(){try{t.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{t.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(){try{t.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{t.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(k){Ae.equals(k)===!1&&(t.scissor(k.x,k.y,k.z,k.w),Ae.copy(k))}function Be(k){Ue.equals(k)===!1&&(t.viewport(k.x,k.y,k.z,k.w),Ue.copy(k))}function De(k,ue){let me=h.get(ue);me===void 0&&(me=new WeakMap,h.set(ue,me));let be=me.get(k);be===void 0&&(be=t.getUniformBlockIndex(ue,k.name),me.set(k,be))}function ye(k,ue){let be=h.get(ue).get(k);l.get(ue)!==be&&(t.uniformBlockBinding(ue,be,k.__bindingPointIndex),l.set(ue,be))}function et(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},Z=null,re={},d={},f=new WeakMap,c=[],m=null,x=!1,g=null,p=null,v=null,y=null,_=null,M=null,E=null,A=new $e(0,0,0),C=0,w=!1,S=null,I=null,L=null,U=null,P=null,Ae.set(0,0,t.canvas.width,t.canvas.height),Ue.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:B,disable:ae,bindFramebuffer:Me,drawBuffers:ve,useProgram:Oe,setBlending:it,setMaterial:Je,setFlipSided:we,setCullFace:ee,setLineWidth:ct,setPolygonOffset:Se,setScissorTest:qe,activeTexture:Nt,bindTexture:Fe,unbindTexture:R,compressedTexImage2D:T,compressedTexImage3D:q,texImage2D:Pe,texImage3D:ce,updateUBOMapping:De,uniformBlockBinding:ye,texStorage2D:fe,texStorage3D:Re,texSubImage2D:Q,texSubImage3D:se,compressedTexSubImage2D:W,compressedTexSubImage3D:Ce,scissor:de,viewport:Be,reset:et}}function bS(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ze,u=new WeakMap,d,f=new WeakMap,c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,T){return c?new OffscreenCanvas(R,T):go("canvas")}function x(R,T,q){let Q=1,se=Fe(R);if((se.width>q||se.height>q)&&(Q=q/Math.max(se.width,se.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let W=Math.floor(Q*se.width),Ce=Math.floor(Q*se.height);d===void 0&&(d=m(W,Ce));let fe=T?m(W,Ce):d;return fe.width=W,fe.height=Ce,fe.getContext("2d").drawImage(R,0,0,W,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+W+"x"+Ce+")."),fe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){t.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function y(R,T,q,Q,se=!1){if(R!==null){if(t[R]!==void 0)return t[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let W=T;if(T===t.RED&&(q===t.FLOAT&&(W=t.R32F),q===t.HALF_FLOAT&&(W=t.R16F),q===t.UNSIGNED_BYTE&&(W=t.R8)),T===t.RED_INTEGER&&(q===t.UNSIGNED_BYTE&&(W=t.R8UI),q===t.UNSIGNED_SHORT&&(W=t.R16UI),q===t.UNSIGNED_INT&&(W=t.R32UI),q===t.BYTE&&(W=t.R8I),q===t.SHORT&&(W=t.R16I),q===t.INT&&(W=t.R32I)),T===t.RG&&(q===t.FLOAT&&(W=t.RG32F),q===t.HALF_FLOAT&&(W=t.RG16F),q===t.UNSIGNED_BYTE&&(W=t.RG8)),T===t.RG_INTEGER&&(q===t.UNSIGNED_BYTE&&(W=t.RG8UI),q===t.UNSIGNED_SHORT&&(W=t.RG16UI),q===t.UNSIGNED_INT&&(W=t.RG32UI),q===t.BYTE&&(W=t.RG8I),q===t.SHORT&&(W=t.RG16I),q===t.INT&&(W=t.RG32I)),T===t.RGB_INTEGER&&(q===t.UNSIGNED_BYTE&&(W=t.RGB8UI),q===t.UNSIGNED_SHORT&&(W=t.RGB16UI),q===t.UNSIGNED_INT&&(W=t.RGB32UI),q===t.BYTE&&(W=t.RGB8I),q===t.SHORT&&(W=t.RGB16I),q===t.INT&&(W=t.RGB32I)),T===t.RGBA_INTEGER&&(q===t.UNSIGNED_BYTE&&(W=t.RGBA8UI),q===t.UNSIGNED_SHORT&&(W=t.RGBA16UI),q===t.UNSIGNED_INT&&(W=t.RGBA32UI),q===t.BYTE&&(W=t.RGBA8I),q===t.SHORT&&(W=t.RGBA16I),q===t.INT&&(W=t.RGBA32I)),T===t.RGB&&(q===t.UNSIGNED_INT_5_9_9_9_REV&&(W=t.RGB9_E5),q===t.UNSIGNED_INT_10F_11F_11F_REV&&(W=t.R11F_G11F_B10F)),T===t.RGBA){let Ce=se?po:ut.getTransfer(Q);q===t.FLOAT&&(W=t.RGBA32F),q===t.HALF_FLOAT&&(W=t.RGBA16F),q===t.UNSIGNED_BYTE&&(W=Ce===xt?t.SRGB8_ALPHA8:t.RGBA8),q===t.UNSIGNED_SHORT_4_4_4_4&&(W=t.RGBA4),q===t.UNSIGNED_SHORT_5_5_5_1&&(W=t.RGB5_A1)}return(W===t.R16F||W===t.R32F||W===t.RG16F||W===t.RG32F||W===t.RGBA16F||W===t.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function _(R,T){let q;return R?T===null||T===Fs||T===ga?q=t.DEPTH24_STENCIL8:T===fi?q=t.DEPTH32F_STENCIL8:T===pa&&(q=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Fs||T===ga?q=t.DEPTH_COMPONENT24:T===fi?q=t.DEPTH_COMPONENT32F:T===pa&&(q=t.DEPTH_COMPONENT16),q}function M(R,T){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Cn&&R.minFilter!==ui?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function E(R){let T=R.target;T.removeEventListener("dispose",E),C(T),T.isVideoTexture&&u.delete(T)}function A(R){let T=R.target;T.removeEventListener("dispose",A),S(T)}function C(R){let T=i.get(R);if(T.__webglInit===void 0)return;let q=R.source,Q=f.get(q);if(Q){let se=Q[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&w(R),Object.keys(Q).length===0&&f.delete(q)}i.remove(R)}function w(R){let T=i.get(R);t.deleteTexture(T.__webglTexture);let q=R.source,Q=f.get(q);delete Q[T.__cacheKey],a.memory.textures--}function S(R){let T=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let se=0;se<T.__webglFramebuffer[Q].length;se++)t.deleteFramebuffer(T.__webglFramebuffer[Q][se]);else t.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)t.deleteFramebuffer(T.__webglFramebuffer[Q]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let q=R.textures;for(let Q=0,se=q.length;Q<se;Q++){let W=i.get(q[Q]);W.__webglTexture&&(t.deleteTexture(W.__webglTexture),a.memory.textures--),i.remove(q[Q])}i.remove(R)}let I=0;function L(){I=0}function U(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function P(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function Y(R,T){let q=i.get(R);if(R.isVideoTexture&&qe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(q,R,T);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,q.__webglTexture,t.TEXTURE0+T)}function V(R,T){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){$(q,R,T);return}n.bindTexture(t.TEXTURE_2D_ARRAY,q.__webglTexture,t.TEXTURE0+T)}function O(R,T){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){$(q,R,T);return}n.bindTexture(t.TEXTURE_3D,q.__webglTexture,t.TEXTURE0+T)}function z(R,T){let q=i.get(R);if(R.version>0&&q.__version!==R.version){B(q,R,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,q.__webglTexture,t.TEXTURE0+T)}let Z={[jl]:t.REPEAT,[Rs]:t.CLAMP_TO_EDGE,[Ql]:t.MIRRORED_REPEAT},re={[Cn]:t.NEAREST,[Tm]:t.NEAREST_MIPMAP_NEAREST,[Do]:t.NEAREST_MIPMAP_LINEAR,[ui]:t.LINEAR,[Dc]:t.LINEAR_MIPMAP_NEAREST,[zs]:t.LINEAR_MIPMAP_LINEAR},K={[Rm]:t.NEVER,[Nm]:t.ALWAYS,[Im]:t.LESS,[Af]:t.LEQUAL,[Pm]:t.EQUAL,[Um]:t.GEQUAL,[Lm]:t.GREATER,[Dm]:t.NOTEQUAL};function oe(R,T){if(T.type===fi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ui||T.magFilter===Dc||T.magFilter===Do||T.magFilter===zs||T.minFilter===ui||T.minFilter===Dc||T.minFilter===Do||T.minFilter===zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(R,t.TEXTURE_WRAP_S,Z[T.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,Z[T.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,Z[T.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,re[T.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,re[T.minFilter]),T.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,K[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Cn||T.minFilter!==Do&&T.minFilter!==zs||T.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ae(R,T){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",E));let Q=T.source,se=f.get(Q);se===void 0&&(se={},f.set(Q,se));let W=P(T);if(W!==R.__cacheKey){se[W]===void 0&&(se[W]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,q=!0),se[W].usedTimes++;let Ce=se[R.__cacheKey];Ce!==void 0&&(se[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&w(T)),R.__cacheKey=W,R.__webglTexture=se[W].texture}return q}function Ue(R,T,q){return Math.floor(Math.floor(R/q)/T)}function Ne(R,T,q,Q){let W=R.updateRanges;if(W.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,q,Q,T.data);else{W.sort((ce,de)=>ce.start-de.start);let Ce=0;for(let ce=1;ce<W.length;ce++){let de=W[Ce],Be=W[ce],De=de.start+de.count,ye=Ue(Be.start,T.width,4),et=Ue(de.start,T.width,4);Be.start<=De+1&&ye===et&&Ue(Be.start+Be.count-1,T.width,4)===ye?de.count=Math.max(de.count,Be.start+Be.count-de.start):(++Ce,W[Ce]=Be)}W.length=Ce+1;let fe=t.getParameter(t.UNPACK_ROW_LENGTH),Re=t.getParameter(t.UNPACK_SKIP_PIXELS),Pe=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let ce=0,de=W.length;ce<de;ce++){let Be=W[ce],De=Math.floor(Be.start/4),ye=Math.ceil(Be.count/4),et=De%T.width,k=Math.floor(De/T.width),ue=ye,me=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,et),t.pixelStorei(t.UNPACK_SKIP_ROWS,k),n.texSubImage2D(t.TEXTURE_2D,0,et,k,ue,me,q,Q,T.data)}R.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,fe),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(t.UNPACK_SKIP_ROWS,Pe)}}function $(R,T,q){let Q=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=t.TEXTURE_3D);let se=Ae(R,T),W=T.source;n.bindTexture(Q,R.__webglTexture,t.TEXTURE0+q);let Ce=i.get(W);if(W.version!==Ce.__version||se===!0){n.activeTexture(t.TEXTURE0+q);let fe=ut.getPrimaries(ut.workingColorSpace),Re=T.colorSpace===ts?null:ut.getPrimaries(T.colorSpace),Pe=T.colorSpace===ts||fe===Re?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ce=x(T.image,!1,s.maxTextureSize);ce=Nt(T,ce);let de=r.convert(T.format,T.colorSpace),Be=r.convert(T.type),De=y(T.internalFormat,de,Be,T.colorSpace,T.isVideoTexture);oe(Q,T);let ye,et=T.mipmaps,k=T.isVideoTexture!==!0,ue=Ce.__version===void 0||se===!0,me=W.dataReady,be=M(T,ce);if(T.isDepthTexture)De=_(T.format===xa,T.type),ue&&(k?n.texStorage2D(t.TEXTURE_2D,1,De,ce.width,ce.height):n.texImage2D(t.TEXTURE_2D,0,De,ce.width,ce.height,0,de,Be,null));else if(T.isDataTexture)if(et.length>0){k&&ue&&n.texStorage2D(t.TEXTURE_2D,be,De,et[0].width,et[0].height);for(let le=0,ie=et.length;le<ie;le++)ye=et[le],k?me&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,ye.width,ye.height,de,Be,ye.data):n.texImage2D(t.TEXTURE_2D,le,De,ye.width,ye.height,0,de,Be,ye.data);T.generateMipmaps=!1}else k?(ue&&n.texStorage2D(t.TEXTURE_2D,be,De,ce.width,ce.height),me&&Ne(T,ce,de,Be)):n.texImage2D(t.TEXTURE_2D,0,De,ce.width,ce.height,0,de,Be,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){k&&ue&&n.texStorage3D(t.TEXTURE_2D_ARRAY,be,De,et[0].width,et[0].height,ce.depth);for(let le=0,ie=et.length;le<ie;le++)if(ye=et[le],T.format!==jn)if(de!==null)if(k){if(me)if(T.layerUpdates.size>0){let Le=Df(ye.width,ye.height,T.format,T.type);for(let Ke of T.layerUpdates){let Et=ye.data.subarray(Ke*Le/ye.data.BYTES_PER_ELEMENT,(Ke+1)*Le/ye.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,Ke,ye.width,ye.height,1,de,Et)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,0,ye.width,ye.height,ce.depth,de,ye.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,le,De,ye.width,ye.height,ce.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?me&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,0,ye.width,ye.height,ce.depth,de,Be,ye.data):n.texImage3D(t.TEXTURE_2D_ARRAY,le,De,ye.width,ye.height,ce.depth,0,de,Be,ye.data)}else{k&&ue&&n.texStorage2D(t.TEXTURE_2D,be,De,et[0].width,et[0].height);for(let le=0,ie=et.length;le<ie;le++)ye=et[le],T.format!==jn?de!==null?k?me&&n.compressedTexSubImage2D(t.TEXTURE_2D,le,0,0,ye.width,ye.height,de,ye.data):n.compressedTexImage2D(t.TEXTURE_2D,le,De,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?me&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,ye.width,ye.height,de,Be,ye.data):n.texImage2D(t.TEXTURE_2D,le,De,ye.width,ye.height,0,de,Be,ye.data)}else if(T.isDataArrayTexture)if(k){if(ue&&n.texStorage3D(t.TEXTURE_2D_ARRAY,be,De,ce.width,ce.height,ce.depth),me)if(T.layerUpdates.size>0){let le=Df(ce.width,ce.height,T.format,T.type);for(let ie of T.layerUpdates){let Le=ce.data.subarray(ie*le/ce.data.BYTES_PER_ELEMENT,(ie+1)*le/ce.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ie,ce.width,ce.height,1,de,Be,Le)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,de,Be,ce.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,De,ce.width,ce.height,ce.depth,0,de,Be,ce.data);else if(T.isData3DTexture)k?(ue&&n.texStorage3D(t.TEXTURE_3D,be,De,ce.width,ce.height,ce.depth),me&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,de,Be,ce.data)):n.texImage3D(t.TEXTURE_3D,0,De,ce.width,ce.height,ce.depth,0,de,Be,ce.data);else if(T.isFramebufferTexture){if(ue)if(k)n.texStorage2D(t.TEXTURE_2D,be,De,ce.width,ce.height);else{let le=ce.width,ie=ce.height;for(let Le=0;Le<be;Le++)n.texImage2D(t.TEXTURE_2D,Le,De,le,ie,0,de,Be,null),le>>=1,ie>>=1}}else if(et.length>0){if(k&&ue){let le=Fe(et[0]);n.texStorage2D(t.TEXTURE_2D,be,De,le.width,le.height)}for(let le=0,ie=et.length;le<ie;le++)ye=et[le],k?me&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,de,Be,ye):n.texImage2D(t.TEXTURE_2D,le,De,de,Be,ye);T.generateMipmaps=!1}else if(k){if(ue){let le=Fe(ce);n.texStorage2D(t.TEXTURE_2D,be,De,le.width,le.height)}me&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,de,Be,ce)}else n.texImage2D(t.TEXTURE_2D,0,De,de,Be,ce);g(T)&&p(Q),Ce.__version=W.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function B(R,T,q){if(T.image.length!==6)return;let Q=Ae(R,T),se=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+q);let W=i.get(se);if(se.version!==W.__version||Q===!0){n.activeTexture(t.TEXTURE0+q);let Ce=ut.getPrimaries(ut.workingColorSpace),fe=T.colorSpace===ts?null:ut.getPrimaries(T.colorSpace),Re=T.colorSpace===ts||Ce===fe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Pe=T.isCompressedTexture||T.image[0].isCompressedTexture,ce=T.image[0]&&T.image[0].isDataTexture,de=[];for(let ie=0;ie<6;ie++)!Pe&&!ce?de[ie]=x(T.image[ie],!0,s.maxCubemapSize):de[ie]=ce?T.image[ie].image:T.image[ie],de[ie]=Nt(T,de[ie]);let Be=de[0],De=r.convert(T.format,T.colorSpace),ye=r.convert(T.type),et=y(T.internalFormat,De,ye,T.colorSpace),k=T.isVideoTexture!==!0,ue=W.__version===void 0||Q===!0,me=se.dataReady,be=M(T,Be);oe(t.TEXTURE_CUBE_MAP,T);let le;if(Pe){k&&ue&&n.texStorage2D(t.TEXTURE_CUBE_MAP,be,et,Be.width,Be.height);for(let ie=0;ie<6;ie++){le=de[ie].mipmaps;for(let Le=0;Le<le.length;Le++){let Ke=le[Le];T.format!==jn?De!==null?k?me&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le,0,0,Ke.width,Ke.height,De,Ke.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le,et,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le,0,0,Ke.width,Ke.height,De,ye,Ke.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le,et,Ke.width,Ke.height,0,De,ye,Ke.data)}}}else{if(le=T.mipmaps,k&&ue){le.length>0&&be++;let ie=Fe(de[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,be,et,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ce){k?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,de[ie].width,de[ie].height,De,ye,de[ie].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,et,de[ie].width,de[ie].height,0,De,ye,de[ie].data);for(let Le=0;Le<le.length;Le++){let Et=le[Le].image[ie].image;k?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le+1,0,0,Et.width,Et.height,De,ye,Et.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le+1,et,Et.width,Et.height,0,De,ye,Et.data)}}else{k?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,De,ye,de[ie]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,et,De,ye,de[ie]);for(let Le=0;Le<le.length;Le++){let Ke=le[Le];k?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le+1,0,0,De,ye,Ke.image[ie]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le+1,et,De,ye,Ke.image[ie])}}}g(T)&&p(t.TEXTURE_CUBE_MAP),W.__version=se.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ae(R,T,q,Q,se,W){let Ce=r.convert(q.format,q.colorSpace),fe=r.convert(q.type),Re=y(q.internalFormat,Ce,fe,q.colorSpace),Pe=i.get(T),ce=i.get(q);if(ce.__renderTarget=T,!Pe.__hasExternalTextures){let de=Math.max(1,T.width>>W),Be=Math.max(1,T.height>>W);se===t.TEXTURE_3D||se===t.TEXTURE_2D_ARRAY?n.texImage3D(se,W,Re,de,Be,T.depth,0,Ce,fe,null):n.texImage2D(se,W,Re,de,Be,0,Ce,fe,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),Se(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Q,se,ce.__webglTexture,0,ct(T)):(se===t.TEXTURE_2D||se>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,Q,se,ce.__webglTexture,W),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Me(R,T,q){if(t.bindRenderbuffer(t.RENDERBUFFER,R),T.depthBuffer){let Q=T.depthTexture,se=Q&&Q.isDepthTexture?Q.type:null,W=_(T.stencilBuffer,se),Ce=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=ct(T);Se(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,fe,W,T.width,T.height):q?t.renderbufferStorageMultisample(t.RENDERBUFFER,fe,W,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,W,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ce,t.RENDERBUFFER,R)}else{let Q=T.textures;for(let se=0;se<Q.length;se++){let W=Q[se],Ce=r.convert(W.format,W.colorSpace),fe=r.convert(W.type),Re=y(W.internalFormat,Ce,fe,W.colorSpace),Pe=ct(T);q&&Se(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Pe,Re,T.width,T.height):Se(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Pe,Re,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Re,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ve(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(T.depthTexture);Q.__renderTarget=T,(!Q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Y(T.depthTexture,0);let se=Q.__webglTexture,W=ct(T);if(T.depthTexture.format===oa)Se(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,se,0,W):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,se,0);else if(T.depthTexture.format===xa)Se(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,se,0,W):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Oe(R){let T=i.get(R),q=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let Q=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){let se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",se)};Q.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=Q}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let Q=R.texture.mipmaps;Q&&Q.length>0?ve(T.__webglFramebuffer[0],R):ve(T.__webglFramebuffer,R)}else if(q){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=t.createRenderbuffer(),Me(T.__webglDepthbuffer[Q],R,!1);else{let se=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,W=T.__webglDepthbuffer[Q];t.bindRenderbuffer(t.RENDERBUFFER,W),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,W)}}else{let Q=R.texture.mipmaps;if(Q&&Q.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Me(T.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,W=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,W),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,W)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function lt(R,T,q){let Q=i.get(R);T!==void 0&&ae(Q.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),q!==void 0&&Oe(R)}function D(R){let T=R.texture,q=i.get(R),Q=i.get(T);R.addEventListener("dispose",A);let se=R.textures,W=R.isWebGLCubeRenderTarget===!0,Ce=se.length>1;if(Ce||(Q.__webglTexture===void 0&&(Q.__webglTexture=t.createTexture()),Q.__version=T.version,a.memory.textures++),W){q.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[fe]=[];for(let Re=0;Re<T.mipmaps.length;Re++)q.__webglFramebuffer[fe][Re]=t.createFramebuffer()}else q.__webglFramebuffer[fe]=t.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let fe=0;fe<T.mipmaps.length;fe++)q.__webglFramebuffer[fe]=t.createFramebuffer()}else q.__webglFramebuffer=t.createFramebuffer();if(Ce)for(let fe=0,Re=se.length;fe<Re;fe++){let Pe=i.get(se[fe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=t.createTexture(),a.memory.textures++)}if(R.samples>0&&Se(R)===!1){q.__webglMultisampledFramebuffer=t.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let fe=0;fe<se.length;fe++){let Re=se[fe];q.__webglColorRenderbuffer[fe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,q.__webglColorRenderbuffer[fe]);let Pe=r.convert(Re.format,Re.colorSpace),ce=r.convert(Re.type),de=y(Re.internalFormat,Pe,ce,Re.colorSpace,R.isXRRenderTarget===!0),Be=ct(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,Be,de,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,q.__webglColorRenderbuffer[fe])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=t.createRenderbuffer(),Me(q.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(W){n.bindTexture(t.TEXTURE_CUBE_MAP,Q.__webglTexture),oe(t.TEXTURE_CUBE_MAP,T);for(let fe=0;fe<6;fe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)ae(q.__webglFramebuffer[fe][Re],R,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Re);else ae(q.__webglFramebuffer[fe],R,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(T)&&p(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ce){for(let fe=0,Re=se.length;fe<Re;fe++){let Pe=se[fe],ce=i.get(Pe),de=t.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(de,ce.__webglTexture),oe(de,Pe),ae(q.__webglFramebuffer,R,Pe,t.COLOR_ATTACHMENT0+fe,de,0),g(Pe)&&p(de)}n.unbindTexture()}else{let fe=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(fe=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(fe,Q.__webglTexture),oe(fe,T),T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)ae(q.__webglFramebuffer[Re],R,T,t.COLOR_ATTACHMENT0,fe,Re);else ae(q.__webglFramebuffer,R,T,t.COLOR_ATTACHMENT0,fe,0);g(T)&&p(fe),n.unbindTexture()}R.depthBuffer&&Oe(R)}function it(R){let T=R.textures;for(let q=0,Q=T.length;q<Q;q++){let se=T[q];if(g(se)){let W=v(R),Ce=i.get(se).__webglTexture;n.bindTexture(W,Ce),p(W),n.unbindTexture()}}}let Je=[],we=[];function ee(R){if(R.samples>0){if(Se(R)===!1){let T=R.textures,q=R.width,Q=R.height,se=t.COLOR_BUFFER_BIT,W=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ce=i.get(R),fe=T.length>1;if(fe)for(let Pe=0;Pe<T.length;Pe++)n.bindFramebuffer(t.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ce.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let Re=R.texture.mipmaps;Re&&Re.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Pe=0;Pe<T.length;Pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=t.STENCIL_BUFFER_BIT)),fe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ce.__webglColorRenderbuffer[Pe]);let ce=i.get(T[Pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ce,0)}t.blitFramebuffer(0,0,q,Q,0,0,q,Q,se,t.NEAREST),l===!0&&(Je.length=0,we.length=0,Je.push(t.COLOR_ATTACHMENT0+Pe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Je.push(W),we.push(W),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,we)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Je))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),fe)for(let Pe=0;Pe<T.length;Pe++){n.bindFramebuffer(t.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.RENDERBUFFER,Ce.__webglColorRenderbuffer[Pe]);let ce=i.get(T[Pe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ce.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.TEXTURE_2D,ce,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let T=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function ct(R){return Math.min(s.maxSamples,R.samples)}function Se(R){let T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qe(R){let T=a.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function Nt(R,T){let q=R.colorSpace,Q=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==ar&&q!==ts&&(ut.getTransfer(q)===xt?(Q!==jn||se!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}function Fe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=Y,this.setTexture2DArray=V,this.setTexture3D=O,this.setTextureCube=z,this.rebindTextures=lt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Se}function CS(t,e){function n(i,s=ts){let r,a=ut.getTransfer(s);if(i===Ai)return t.UNSIGNED_BYTE;if(i===Nc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===zc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Mf)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Sf)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===yf)return t.BYTE;if(i===_f)return t.SHORT;if(i===pa)return t.UNSIGNED_SHORT;if(i===Uc)return t.INT;if(i===Fs)return t.UNSIGNED_INT;if(i===fi)return t.FLOAT;if(i===ma)return t.HALF_FLOAT;if(i===wf)return t.ALPHA;if(i===Tf)return t.RGB;if(i===jn)return t.RGBA;if(i===oa)return t.DEPTH_COMPONENT;if(i===xa)return t.DEPTH_STENCIL;if(i===Fc)return t.RED;if(i===kc)return t.RED_INTEGER;if(i===Ef)return t.RG;if(i===Oc)return t.RG_INTEGER;if(i===Bc)return t.RGBA_INTEGER;if(i===Uo||i===No||i===zo||i===Fo)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vc||i===Hc||i===Gc||i===Wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xc||i===qc||i===Yc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xc||i===qc)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zc||i===$c||i===Jc||i===Kc||i===jc||i===Qc||i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===ah||i===oh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$c)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===eh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===th)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ih)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ah)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lh||i===ch||i===hh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===lh)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uh||i===fh||i===dh||i===ph)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===uh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ga?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var RS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IS=`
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

}`,qf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new bo(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new on({vertexShader:RS,fragmentShader:IS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ot(new En(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yf=class extends Zi{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,d=null,f=null,c=null,m=null,x=typeof XRWebGLBinding<"u",g=new qf,p={},v=n.getContextAttributes(),y=null,_=null,M=[],E=[],A=new Ze,C=null,w=new tn;w.viewport=new Ht;let S=new tn;S.viewport=new Ht;let I=[w,S],L=new wc,U=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let B=M[$];return B===void 0&&(B=new ua,M[$]=B),B.getTargetRaySpace()},this.getControllerGrip=function($){let B=M[$];return B===void 0&&(B=new ua,M[$]=B),B.getGripSpace()},this.getHand=function($){let B=M[$];return B===void 0&&(B=new ua,M[$]=B),B.getHandSpace()};function Y($){let B=E.indexOf($.inputSource);if(B===-1)return;let ae=M[B];ae!==void 0&&(ae.update($.inputSource,$.frame,h||a),ae.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",O);for(let $=0;$<M.length;$++){let B=E[$];B!==null&&(E[$]=null,M[$].disconnect(B))}U=null,P=null,g.reset();for(let $ in p)delete p[$];e.setRenderTarget(y),c=null,f=null,d=null,s=null,_=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return f!==null?f:c},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",V),s.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await n.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Me=null,ve=null;v.depth&&(ve=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ae=v.stencil?xa:oa,Me=v.stencil?ga:Fs);let Oe={colorFormat:n.RGBA8,depthFormat:ve,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Kn(f.textureWidth,f.textureHeight,{format:jn,type:Ai,depthTexture:new Ao(f.textureWidth,f.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};c=new XRWebGLLayer(s,n,ae),s.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),_=new Kn(c.framebufferWidth,c.framebufferHeight,{format:jn,type:Ai,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O($){for(let B=0;B<$.removed.length;B++){let ae=$.removed[B],Me=E.indexOf(ae);Me>=0&&(E[Me]=null,M[Me].disconnect(ae))}for(let B=0;B<$.added.length;B++){let ae=$.added[B],Me=E.indexOf(ae);if(Me===-1){for(let Oe=0;Oe<M.length;Oe++)if(Oe>=E.length){E.push(ae),Me=Oe;break}else if(E[Oe]===null){E[Oe]=ae,Me=Oe;break}if(Me===-1)break}let ve=M[Me];ve&&ve.connect(ae)}}let z=new H,Z=new H;function re($,B,ae){z.setFromMatrixPosition(B.matrixWorld),Z.setFromMatrixPosition(ae.matrixWorld);let Me=z.distanceTo(Z),ve=B.projectionMatrix.elements,Oe=ae.projectionMatrix.elements,lt=ve[14]/(ve[10]-1),D=ve[14]/(ve[10]+1),it=(ve[9]+1)/ve[5],Je=(ve[9]-1)/ve[5],we=(ve[8]-1)/ve[0],ee=(Oe[8]+1)/Oe[0],ct=lt*we,Se=lt*ee,qe=Me/(-we+ee),Nt=qe*-we;if(B.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Nt),$.translateZ(qe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ve[10]===-1)$.projectionMatrix.copy(B.projectionMatrix),$.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let Fe=lt+qe,R=D+qe,T=ct-Nt,q=Se+(Me-Nt),Q=it*D/R*Fe,se=Je*D/R*Fe;$.projectionMatrix.makePerspective(T,q,Q,se,Fe,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function K($,B){B===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(B.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let B=$.near,ae=$.far;g.texture!==null&&(g.depthNear>0&&(B=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),L.near=S.near=w.near=B,L.far=S.far=w.far=ae,(U!==L.near||P!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,P=L.far),L.layers.mask=$.layers.mask|6,w.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;let Me=$.parent,ve=L.cameras;K(L,Me);for(let Oe=0;Oe<ve.length;Oe++)K(ve[Oe],Me);ve.length===2?re(L,w,S):L.projectionMatrix.copy(w.projectionMatrix),oe($,L,Me)};function oe($,B,ae){ae===null?$.matrix.copy(B.matrixWorld):($.matrix.copy(ae.matrixWorld),$.matrix.invert(),$.matrix.multiply(B.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(B.projectionMatrix),$.projectionMatrixInverse.copy(B.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=nc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&c===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function($){return p[$]};let Ae=null;function Ue($,B){if(u=B.getViewerPose(h||a),m=B,u!==null){let ae=u.views;c!==null&&(e.setRenderTargetFramebuffer(_,c.framebuffer),e.setRenderTarget(_));let Me=!1;ae.length!==L.cameras.length&&(L.cameras.length=0,Me=!0);for(let D=0;D<ae.length;D++){let it=ae[D],Je=null;if(c!==null)Je=c.getViewport(it);else{let ee=d.getViewSubImage(f,it);Je=ee.viewport,D===0&&(e.setRenderTargetTextures(_,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(_))}let we=I[D];we===void 0&&(we=new tn,we.layers.enable(D),we.viewport=new Ht,I[D]=we),we.matrix.fromArray(it.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(it.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Je.x,Je.y,Je.width,Je.height),D===0&&(L.matrix.copy(we.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Me===!0&&L.cameras.push(we)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let D=d.getDepthInformation(ae[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let D=0;D<ae.length;D++){let it=ae[D].camera;if(it){let Je=p[it];Je||(Je=new bo,p[it]=Je);let we=d.getCameraImage(it);Je.sourceTexture=we}}}}for(let ae=0;ae<M.length;ae++){let Me=E[ae],ve=M[ae];Me!==null&&ve!==void 0&&ve.update(Me,B,h||a)}Ae&&Ae($,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),m=null}let Ne=new u0;Ne.setAnimationLoop(Ue),this.setAnimationLoop=function($){Ae=$},this.dispose=function(){}}},pr=new Ti,PS=new Mt;function LS(t,e){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Rf(t)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&c(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,y):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ln&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ln&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,pr.copy(_),pr.x*=-1,pr.y*=-1,pr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),g.envMapRotation.value.setFromMatrix4(PS.makeRotationFromEuler(pr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function c(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function DS(t,e,n,i){let s={},r={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;i.uniformBlockBinding(v,_)}function h(v,y){let _=s[v.id];_===void 0&&(m(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",g));let M=y.program;i.updateUBOMapping(v,M);let E=e.render.frame;r[v.id]!==E&&(f(v),r[v.id]=E)}function u(v){let y=d();v.__bindingPointIndex=y;let _=t.createBuffer(),M=v.__size,E=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,M,E),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,y,_),_}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,M=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let E=0,A=_.length;E<A;E++){let C=Array.isArray(_[E])?_[E]:[_[E]];for(let w=0,S=C.length;w<S;w++){let I=C[w];if(c(I,E,w,M)===!0){let L=I.__offset,U=Array.isArray(I.value)?I.value:[I.value],P=0;for(let Y=0;Y<U.length;Y++){let V=U[Y],O=x(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,t.bufferSubData(t.UNIFORM_BUFFER,L+P,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,P),P+=O.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,L,I.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function c(v,y,_,M){let E=v.value,A=y+"_"+_;if(M[A]===void 0)return typeof E=="number"||typeof E=="boolean"?M[A]=E:M[A]=E.clone(),!0;{let C=M[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return M[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function m(v){let y=v.uniforms,_=0,M=16;for(let A=0,C=y.length;A<C;A++){let w=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,I=w.length;S<I;S++){let L=w[S],U=Array.isArray(L.value)?L.value:[L.value];for(let P=0,Y=U.length;P<Y;P++){let V=U[P],O=x(V),z=_%M,Z=z%O.boundary,re=z+Z;_+=Z,re!==0&&M-re<O.storage&&(_+=M-re),L.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=O.storage}}}let E=_%M;return E>0&&(_+=M-E),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),t.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)t.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}var _h=class{constructor(e={}){let{canvas:n=zm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let c;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=i.getContextAttributes().alpha}else c=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,v=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=en;let E=0,A=0,C=null,w=-1,S=null,I=new Ht,L=new Ht,U=null,P=new $e(0),Y=0,V=n.width,O=n.height,z=1,Z=null,re=null,K=new Ht(0,0,V,O),oe=new Ht(0,0,V,O),Ae=!1,Ue=new Eo,Ne=!1,$=!1,B=new Mt,ae=new H,Me=new Ht,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function lt(){return C===null?z:1}let D=i;function it(b,G){return n.getContext(b,G)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",me,!1),n.addEventListener("webglcontextrestored",be,!1),n.addEventListener("webglcontextcreationerror",le,!1),D===null){let G="webgl2";if(D=it(G,b),D===null)throw it(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Je,we,ee,ct,Se,qe,Nt,Fe,R,T,q,Q,se,W,Ce,fe,Re,Pe,ce,de,Be,De,ye,et;function k(){Je=new K1(D),Je.init(),De=new CS(D,Je),we=new W1(D,Je,e,De),ee=new AS(D,Je),we.reversedDepthBuffer&&f&&ee.buffers.depth.setReversed(!0),ct=new eM(D),Se=new dS,qe=new bS(D,Je,ee,Se,we,De,ct),Nt=new q1(_),Fe=new J1(_),R=new ay(D),ye=new H1(D,R),T=new j1(D,R,ct,ye),q=new nM(D,T,R,ct),ce=new tM(D,we,qe),fe=new X1(Se),Q=new fS(_,Nt,Fe,Je,we,ye,fe),se=new LS(_,Se),W=new mS,Ce=new MS(Je),Pe=new V1(_,Nt,Fe,ee,q,c,l),Re=new TS(_,q,we),et=new DS(D,ct,we,ee),de=new G1(D,Je,ct),Be=new Q1(D,Je,ct),ct.programs=Q.programs,_.capabilities=we,_.extensions=Je,_.properties=Se,_.renderLists=W,_.shadowMap=Re,_.state=ee,_.info=ct}k();let ue=new Yf(_,D);this.xr=ue,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=Je.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Je.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(b){b!==void 0&&(z=b,this.setSize(V,O,!1))},this.getSize=function(b){return b.set(V,O)},this.setSize=function(b,G,J=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=b,O=G,n.width=Math.floor(b*z),n.height=Math.floor(G*z),J===!0&&(n.style.width=b+"px",n.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(V*z,O*z).floor()},this.setDrawingBufferSize=function(b,G,J){V=b,O=G,z=J,n.width=Math.floor(b*J),n.height=Math.floor(G*J),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(K)},this.setViewport=function(b,G,J,j){b.isVector4?K.set(b.x,b.y,b.z,b.w):K.set(b,G,J,j),ee.viewport(I.copy(K).multiplyScalar(z).round())},this.getScissor=function(b){return b.copy(oe)},this.setScissor=function(b,G,J,j){b.isVector4?oe.set(b.x,b.y,b.z,b.w):oe.set(b,G,J,j),ee.scissor(L.copy(oe).multiplyScalar(z).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(b){ee.setScissorTest(Ae=b)},this.setOpaqueSort=function(b){Z=b},this.setTransparentSort=function(b){re=b},this.getClearColor=function(b){return b.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(b=!0,G=!0,J=!0){let j=0;if(b){let X=!1;if(C!==null){let he=C.texture.format;X=he===Bc||he===Oc||he===kc}if(X){let he=C.texture.type,_e=he===Ai||he===Fs||he===pa||he===ga||he===Nc||he===zc,Ie=Pe.getClearColor(),Ee=Pe.getClearAlpha(),Ge=Ie.r,Ye=Ie.g,ke=Ie.b;_e?(m[0]=Ge,m[1]=Ye,m[2]=ke,m[3]=Ee,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=Ge,x[1]=Ye,x[2]=ke,x[3]=Ee,D.clearBufferiv(D.COLOR,0,x))}else j|=D.COLOR_BUFFER_BIT}G&&(j|=D.DEPTH_BUFFER_BIT),J&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",me,!1),n.removeEventListener("webglcontextrestored",be,!1),n.removeEventListener("webglcontextcreationerror",le,!1),Pe.dispose(),W.dispose(),Ce.dispose(),Se.dispose(),Nt.dispose(),Fe.dispose(),q.dispose(),ye.dispose(),et.dispose(),Q.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",yi),ue.removeEventListener("sessionend",yp),js.stop()};function me(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let b=ct.autoReset,G=Re.enabled,J=Re.autoUpdate,j=Re.needsUpdate,X=Re.type;k(),ct.autoReset=b,Re.enabled=G,Re.autoUpdate=J,Re.needsUpdate=j,Re.type=X}function le(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ie(b){let G=b.target;G.removeEventListener("dispose",ie),Le(G)}function Le(b){Ke(b),Se.remove(b)}function Ke(b){let G=Se.get(b).programs;G!==void 0&&(G.forEach(function(J){Q.releaseProgram(J)}),b.isShaderMaterial&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,J,j,X,he){G===null&&(G=ve);let _e=X.isMesh&&X.matrixWorld.determinant()<0,Ie=vv(b,G,J,j,X);ee.setMaterial(j,_e);let Ee=J.index,Ge=1;if(j.wireframe===!0){if(Ee=T.getWireframeAttribute(J),Ee===void 0)return;Ge=2}let Ye=J.drawRange,ke=J.attributes.position,at=Ye.start*Ge,yt=(Ye.start+Ye.count)*Ge;he!==null&&(at=Math.max(at,he.start*Ge),yt=Math.min(yt,(he.start+he.count)*Ge)),Ee!==null?(at=Math.max(at,0),yt=Math.min(yt,Ee.count)):ke!=null&&(at=Math.max(at,0),yt=Math.min(yt,ke.count));let Vt=yt-at;if(Vt<0||Vt===1/0)return;ye.setup(X,j,Ie,J,Ee);let Ct,wt=de;if(Ee!==null&&(Ct=R.get(Ee),wt=Be,wt.setIndex(Ct)),X.isMesh)j.wireframe===!0?(ee.setLineWidth(j.wireframeLinewidth*lt()),wt.setMode(D.LINES)):wt.setMode(D.TRIANGLES);else if(X.isLine){let Ve=j.linewidth;Ve===void 0&&(Ve=1),ee.setLineWidth(Ve*lt()),X.isLineSegments?wt.setMode(D.LINES):X.isLineLoop?wt.setMode(D.LINE_LOOP):wt.setMode(D.LINE_STRIP)}else X.isPoints?wt.setMode(D.POINTS):X.isSprite&&wt.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)la("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Je.get("WEBGL_multi_draw"))wt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ve=X._multiDrawStarts,zt=X._multiDrawCounts,dt=X._multiDrawCount,Fn=Ee?R.get(Ee).bytesPerElement:1,Hr=Se.get(j).currentProgram.getUniforms();for(let kn=0;kn<dt;kn++)Hr.setValue(D,"_gl_DrawID",kn),wt.render(Ve[kn]/Fn,zt[kn])}else if(X.isInstancedMesh)wt.renderInstances(at,Vt,X.count);else if(J.isInstancedBufferGeometry){let Ve=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,zt=Math.min(J.instanceCount,Ve);wt.renderInstances(at,Vt,zt)}else wt.render(at,Vt)};function Et(b,G,J){b.transparent===!0&&b.side===Pt&&b.forceSinglePass===!1?(b.side=ln,b.needsUpdate=!0,El(b,G,J),b.side=hi,b.needsUpdate=!0,El(b,G,J),b.side=Pt):El(b,G,J)}this.compile=function(b,G,J=null){J===null&&(J=b),p=Ce.get(J),p.init(G),y.push(p),J.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),b!==J&&b.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let j=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let he=X.material;if(he)if(Array.isArray(he))for(let _e=0;_e<he.length;_e++){let Ie=he[_e];Et(Ie,J,X),j.add(Ie)}else Et(he,J,X),j.add(he)}),p=y.pop(),j},this.compileAsync=function(b,G,J=null){let j=this.compile(b,G,J);return new Promise(X=>{function he(){if(j.forEach(function(_e){Se.get(_e).currentProgram.isReady()&&j.delete(_e)}),j.size===0){X(b);return}setTimeout(he,10)}Je.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let mt=null;function Bi(b){mt&&mt(b)}function yi(){js.stop()}function yp(){js.start()}let js=new u0;js.setAnimationLoop(Bi),typeof self<"u"&&js.setContext(self),this.setAnimationLoop=function(b){mt=b,ue.setAnimationLoop(b),b===null?js.stop():js.start()},ue.addEventListener("sessionstart",yi),ue.addEventListener("sessionend",yp),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(G),G=ue.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,G,C),p=Ce.get(b,y.length),p.init(G),y.push(p),B.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Ue.setFromProjectionMatrix(B,ci,G.reversedDepth),$=this.localClippingEnabled,Ne=fe.init(this.clippingPlanes,$),g=W.get(b,v.length),g.init(),v.push(g),ue.enabled===!0&&ue.isPresenting===!0){let he=_.xr.getDepthSensingMesh();he!==null&&Lu(he,G,-1/0,_.sortObjects)}Lu(b,G,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Z,re),Oe=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Oe&&Pe.addToRenderList(g,b),this.info.render.frame++,Ne===!0&&fe.beginShadows();let J=p.state.shadowsArray;Re.render(J,b,G),Ne===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,X=g.transmissive;if(p.setupLights(),G.isArrayCamera){let he=G.cameras;if(X.length>0)for(let _e=0,Ie=he.length;_e<Ie;_e++){let Ee=he[_e];Mp(j,X,b,Ee)}Oe&&Pe.render(b);for(let _e=0,Ie=he.length;_e<Ie;_e++){let Ee=he[_e];_p(g,b,Ee,Ee.viewport)}}else X.length>0&&Mp(j,X,b,G),Oe&&Pe.render(b),_p(g,b,G);C!==null&&A===0&&(qe.updateMultisampleRenderTarget(C),qe.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(_,b,G),ye.resetDefaultState(),w=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],Ne===!0&&fe.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Lu(b,G,J,j){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)J=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ue.intersectsSprite(b)){j&&Me.setFromMatrixPosition(b.matrixWorld).applyMatrix4(B);let _e=q.update(b),Ie=b.material;Ie.visible&&g.push(b,_e,Ie,J,Me.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ue.intersectsObject(b))){let _e=q.update(b),Ie=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Me.copy(b.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Me.copy(_e.boundingSphere.center)),Me.applyMatrix4(b.matrixWorld).applyMatrix4(B)),Array.isArray(Ie)){let Ee=_e.groups;for(let Ge=0,Ye=Ee.length;Ge<Ye;Ge++){let ke=Ee[Ge],at=Ie[ke.materialIndex];at&&at.visible&&g.push(b,_e,at,J,Me.z,ke)}}else Ie.visible&&g.push(b,_e,Ie,J,Me.z,null)}}let he=b.children;for(let _e=0,Ie=he.length;_e<Ie;_e++)Lu(he[_e],G,J,j)}function _p(b,G,J,j){let X=b.opaque,he=b.transmissive,_e=b.transparent;p.setupLightsView(J),Ne===!0&&fe.setGlobalState(_.clippingPlanes,J),j&&ee.viewport(I.copy(j)),X.length>0&&Tl(X,G,J),he.length>0&&Tl(he,G,J),_e.length>0&&Tl(_e,G,J),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Mp(b,G,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Kn(1,1,{generateMipmaps:!0,type:Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float")?ma:Ai,minFilter:zs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let he=p.state.transmissionRenderTarget[j.id],_e=j.viewport||I;he.setSize(_e.z*_.transmissionResolutionScale,_e.w*_.transmissionResolutionScale);let Ie=_.getRenderTarget(),Ee=_.getActiveCubeFace(),Ge=_.getActiveMipmapLevel();_.setRenderTarget(he),_.getClearColor(P),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),Oe&&Pe.render(J);let Ye=_.toneMapping;_.toneMapping=es;let ke=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Ne===!0&&fe.setGlobalState(_.clippingPlanes,j),Tl(b,J,j),qe.updateMultisampleRenderTarget(he),qe.updateRenderTargetMipmap(he),Je.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let yt=0,Vt=G.length;yt<Vt;yt++){let Ct=G[yt],wt=Ct.object,Ve=Ct.geometry,zt=Ct.material,dt=Ct.group;if(zt.side===Pt&&wt.layers.test(j.layers)){let Fn=zt.side;zt.side=ln,zt.needsUpdate=!0,Sp(wt,J,j,Ve,zt,dt),zt.side=Fn,zt.needsUpdate=!0,at=!0}}at===!0&&(qe.updateMultisampleRenderTarget(he),qe.updateRenderTargetMipmap(he))}_.setRenderTarget(Ie,Ee,Ge),_.setClearColor(P,Y),ke!==void 0&&(j.viewport=ke),_.toneMapping=Ye}function Tl(b,G,J){let j=G.isScene===!0?G.overrideMaterial:null;for(let X=0,he=b.length;X<he;X++){let _e=b[X],Ie=_e.object,Ee=_e.geometry,Ge=_e.group,Ye=_e.material;Ye.allowOverride===!0&&j!==null&&(Ye=j),Ie.layers.test(J.layers)&&Sp(Ie,G,J,Ee,Ye,Ge)}}function Sp(b,G,J,j,X,he){b.onBeforeRender(_,G,J,j,X,he),b.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(_,G,J,j,b,he),X.transparent===!0&&X.side===Pt&&X.forceSinglePass===!1?(X.side=ln,X.needsUpdate=!0,_.renderBufferDirect(J,G,j,X,b,he),X.side=hi,X.needsUpdate=!0,_.renderBufferDirect(J,G,j,X,b,he),X.side=Pt):_.renderBufferDirect(J,G,j,X,b,he),b.onAfterRender(_,G,J,j,X,he)}function El(b,G,J){G.isScene!==!0&&(G=ve);let j=Se.get(b),X=p.state.lights,he=p.state.shadowsArray,_e=X.state.version,Ie=Q.getParameters(b,X.state,he,G,J),Ee=Q.getProgramCacheKey(Ie),Ge=j.programs;j.environment=b.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(b.isMeshStandardMaterial?Fe:Nt).get(b.envMap||j.environment),j.envMapRotation=j.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,Ge===void 0&&(b.addEventListener("dispose",ie),Ge=new Map,j.programs=Ge);let Ye=Ge.get(Ee);if(Ye!==void 0){if(j.currentProgram===Ye&&j.lightsStateVersion===_e)return Tp(b,Ie),Ye}else Ie.uniforms=Q.getUniforms(b),b.onBeforeCompile(Ie,_),Ye=Q.acquireProgram(Ie,Ee),Ge.set(Ee,Ye),j.uniforms=Ie.uniforms;let ke=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ke.clippingPlanes=fe.uniform),Tp(b,Ie),j.needsLights=_v(b),j.lightsStateVersion=_e,j.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.directionalShadowMap.value=X.state.directionalShadowMap,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotShadowMap.value=X.state.spotShadowMap,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMap.value=X.state.pointShadowMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=Ye,j.uniformsList=null,Ye}function wp(b){if(b.uniformsList===null){let G=b.currentProgram.getUniforms();b.uniformsList=_a.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function Tp(b,G){let J=Se.get(b);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function vv(b,G,J,j,X){G.isScene!==!0&&(G=ve),qe.resetTextureUnits();let he=G.fog,_e=j.isMeshStandardMaterial?G.environment:null,Ie=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ar,Ee=(j.isMeshStandardMaterial?Fe:Nt).get(j.envMap||_e),Ge=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ye=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ke=!!J.morphAttributes.position,at=!!J.morphAttributes.normal,yt=!!J.morphAttributes.color,Vt=es;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Vt=_.toneMapping);let Ct=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,wt=Ct!==void 0?Ct.length:0,Ve=Se.get(j),zt=p.state.lights;if(Ne===!0&&($===!0||b!==S)){let Mn=b===S&&j.id===w;fe.setState(j,b,Mn)}let dt=!1;j.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==zt.state.version||Ve.outputColorSpace!==Ie||X.isBatchedMesh&&Ve.batching===!1||!X.isBatchedMesh&&Ve.batching===!0||X.isBatchedMesh&&Ve.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ve.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ve.instancing===!1||!X.isInstancedMesh&&Ve.instancing===!0||X.isSkinnedMesh&&Ve.skinning===!1||!X.isSkinnedMesh&&Ve.skinning===!0||X.isInstancedMesh&&Ve.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ve.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ve.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ve.instancingMorph===!1&&X.morphTexture!==null||Ve.envMap!==Ee||j.fog===!0&&Ve.fog!==he||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==fe.numPlanes||Ve.numIntersection!==fe.numIntersection)||Ve.vertexAlphas!==Ge||Ve.vertexTangents!==Ye||Ve.morphTargets!==ke||Ve.morphNormals!==at||Ve.morphColors!==yt||Ve.toneMapping!==Vt||Ve.morphTargetsCount!==wt)&&(dt=!0):(dt=!0,Ve.__version=j.version);let Fn=Ve.currentProgram;dt===!0&&(Fn=El(j,G,X));let Hr=!1,kn=!1,to=!1,Ft=Fn.getUniforms(),Yn=Ve.uniforms;if(ee.useProgram(Fn.program)&&(Hr=!0,kn=!0,to=!0),j.id!==w&&(w=j.id,kn=!0),Hr||S!==b){ee.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ft.setValue(D,"projectionMatrix",b.projectionMatrix),Ft.setValue(D,"viewMatrix",b.matrixWorldInverse);let bn=Ft.map.cameraPosition;bn!==void 0&&bn.setValue(D,ae.setFromMatrixPosition(b.matrixWorld)),we.logarithmicDepthBuffer&&Ft.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ft.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,kn=!0,to=!0)}if(X.isSkinnedMesh){Ft.setOptional(D,X,"bindMatrix"),Ft.setOptional(D,X,"bindMatrixInverse");let Mn=X.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ft.setValue(D,"boneTexture",Mn.boneTexture,qe))}X.isBatchedMesh&&(Ft.setOptional(D,X,"batchingTexture"),Ft.setValue(D,"batchingTexture",X._matricesTexture,qe),Ft.setOptional(D,X,"batchingIdTexture"),Ft.setValue(D,"batchingIdTexture",X._indirectTexture,qe),Ft.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&Ft.setValue(D,"batchingColorTexture",X._colorsTexture,qe));let Zn=J.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&ce.update(X,J,Fn),(kn||Ve.receiveShadow!==X.receiveShadow)&&(Ve.receiveShadow=X.receiveShadow,Ft.setValue(D,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Yn.envMap.value=Ee,Yn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(Yn.envMapIntensity.value=G.environmentIntensity),kn&&(Ft.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ve.needsLights&&yv(Yn,to),he&&j.fog===!0&&se.refreshFogUniforms(Yn,he),se.refreshMaterialUniforms(Yn,j,z,O,p.state.transmissionRenderTarget[b.id]),_a.upload(D,wp(Ve),Yn,qe)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(_a.upload(D,wp(Ve),Yn,qe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ft.setValue(D,"center",X.center),Ft.setValue(D,"modelViewMatrix",X.modelViewMatrix),Ft.setValue(D,"normalMatrix",X.normalMatrix),Ft.setValue(D,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Mn=j.uniformsGroups;for(let bn=0,Du=Mn.length;bn<Du;bn++){let Qs=Mn[bn];et.update(Qs,Fn),et.bind(Qs,Fn)}}return Fn}function yv(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function _v(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,G,J){let j=Se.get(b);j.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Se.get(b.texture).__webglTexture=G,Se.get(b.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:J,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,G){let J=Se.get(b);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0};let Mv=D.createFramebuffer();this.setRenderTarget=function(b,G=0,J=0){C=b,E=G,A=J;let j=!0,X=null,he=!1,_e=!1;if(b){let Ee=Se.get(b);if(Ee.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(D.FRAMEBUFFER,null),j=!1;else if(Ee.__webglFramebuffer===void 0)qe.setupRenderTarget(b);else if(Ee.__hasExternalTextures)qe.rebindTextures(b,Se.get(b.texture).__webglTexture,Se.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ke=b.depthTexture;if(Ee.__boundDepthTexture!==ke){if(ke!==null&&Se.has(ke)&&(b.width!==ke.image.width||b.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(b)}}let Ge=b.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(_e=!0);let Ye=Se.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ye[G])?X=Ye[G][J]:X=Ye[G],he=!0):b.samples>0&&qe.useMultisampledRTT(b)===!1?X=Se.get(b).__webglMultisampledFramebuffer:Array.isArray(Ye)?X=Ye[J]:X=Ye,I.copy(b.viewport),L.copy(b.scissor),U=b.scissorTest}else I.copy(K).multiplyScalar(z).floor(),L.copy(oe).multiplyScalar(z).floor(),U=Ae;if(J!==0&&(X=Mv),ee.bindFramebuffer(D.FRAMEBUFFER,X)&&j&&ee.drawBuffers(b,X),ee.viewport(I),ee.scissor(L),ee.setScissorTest(U),he){let Ee=Se.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ee.__webglTexture,J)}else if(_e){let Ee=G;for(let Ge=0;Ge<b.textures.length;Ge++){let Ye=Se.get(b.textures[Ge]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ge,Ye.__webglTexture,J,Ee)}}else if(b!==null&&J!==0){let Ee=Se.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ee.__webglTexture,J)}w=-1},this.readRenderTargetPixels=function(b,G,J,j,X,he,_e,Ie=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee){ee.bindFramebuffer(D.FRAMEBUFFER,Ee);try{let Ge=b.textures[Ie],Ye=Ge.format,ke=Ge.type;if(!we.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-j&&J>=0&&J<=b.height-X&&(b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ie),D.readPixels(G,J,j,X,De.convert(Ye),De.convert(ke),he))}finally{let Ge=C!==null?Se.get(C).__webglFramebuffer:null;ee.bindFramebuffer(D.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(b,G,J,j,X,he,_e,Ie=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee)if(G>=0&&G<=b.width-j&&J>=0&&J<=b.height-X){ee.bindFramebuffer(D.FRAMEBUFFER,Ee);let Ge=b.textures[Ie],Ye=Ge.format,ke=Ge.type;if(!we.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,at),D.bufferData(D.PIXEL_PACK_BUFFER,he.byteLength,D.STREAM_READ),b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ie),D.readPixels(G,J,j,X,De.convert(Ye),De.convert(ke),0);let yt=C!==null?Se.get(C).__webglFramebuffer:null;ee.bindFramebuffer(D.FRAMEBUFFER,yt);let Vt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Fm(D,Vt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,at),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,he),D.deleteBuffer(at),D.deleteSync(Vt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,G=null,J=0){let j=Math.pow(2,-J),X=Math.floor(b.image.width*j),he=Math.floor(b.image.height*j),_e=G!==null?G.x:0,Ie=G!==null?G.y:0;qe.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,J,0,0,_e,Ie,X,he),ee.unbindTexture()};let Sv=D.createFramebuffer(),wv=D.createFramebuffer();this.copyTextureToTexture=function(b,G,J=null,j=null,X=0,he=null){he===null&&(X!==0?(la("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=X,X=0):he=0);let _e,Ie,Ee,Ge,Ye,ke,at,yt,Vt,Ct=b.isCompressedTexture?b.mipmaps[he]:b.image;if(J!==null)_e=J.max.x-J.min.x,Ie=J.max.y-J.min.y,Ee=J.isBox3?J.max.z-J.min.z:1,Ge=J.min.x,Ye=J.min.y,ke=J.isBox3?J.min.z:0;else{let Zn=Math.pow(2,-X);_e=Math.floor(Ct.width*Zn),Ie=Math.floor(Ct.height*Zn),b.isDataArrayTexture?Ee=Ct.depth:b.isData3DTexture?Ee=Math.floor(Ct.depth*Zn):Ee=1,Ge=0,Ye=0,ke=0}j!==null?(at=j.x,yt=j.y,Vt=j.z):(at=0,yt=0,Vt=0);let wt=De.convert(G.format),Ve=De.convert(G.type),zt;G.isData3DTexture?(qe.setTexture3D(G,0),zt=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(qe.setTexture2DArray(G,0),zt=D.TEXTURE_2D_ARRAY):(qe.setTexture2D(G,0),zt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);let dt=D.getParameter(D.UNPACK_ROW_LENGTH),Fn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Hr=D.getParameter(D.UNPACK_SKIP_PIXELS),kn=D.getParameter(D.UNPACK_SKIP_ROWS),to=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ct.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ct.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ge),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ye),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ke);let Ft=b.isDataArrayTexture||b.isData3DTexture,Yn=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){let Zn=Se.get(b),Mn=Se.get(G),bn=Se.get(Zn.__renderTarget),Du=Se.get(Mn.__renderTarget);ee.bindFramebuffer(D.READ_FRAMEBUFFER,bn.__webglFramebuffer),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,Du.__webglFramebuffer);for(let Qs=0;Qs<Ee;Qs++)Ft&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(b).__webglTexture,X,ke+Qs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(G).__webglTexture,he,Vt+Qs)),D.blitFramebuffer(Ge,Ye,_e,Ie,at,yt,_e,Ie,D.DEPTH_BUFFER_BIT,D.NEAREST);ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||Se.has(b)){let Zn=Se.get(b),Mn=Se.get(G);ee.bindFramebuffer(D.READ_FRAMEBUFFER,Sv),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,wv);for(let bn=0;bn<Ee;bn++)Ft?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Zn.__webglTexture,X,ke+bn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Zn.__webglTexture,X),Yn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mn.__webglTexture,he,Vt+bn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Mn.__webglTexture,he),X!==0?D.blitFramebuffer(Ge,Ye,_e,Ie,at,yt,_e,Ie,D.COLOR_BUFFER_BIT,D.NEAREST):Yn?D.copyTexSubImage3D(zt,he,at,yt,Vt+bn,Ge,Ye,_e,Ie):D.copyTexSubImage2D(zt,he,at,yt,Ge,Ye,_e,Ie);ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Yn?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(zt,he,at,yt,Vt,_e,Ie,Ee,wt,Ve,Ct.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(zt,he,at,yt,Vt,_e,Ie,Ee,wt,Ct.data):D.texSubImage3D(zt,he,at,yt,Vt,_e,Ie,Ee,wt,Ve,Ct):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,he,at,yt,_e,Ie,wt,Ve,Ct.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,he,at,yt,Ct.width,Ct.height,wt,Ct.data):D.texSubImage2D(D.TEXTURE_2D,he,at,yt,_e,Ie,wt,Ve,Ct);D.pixelStorei(D.UNPACK_ROW_LENGTH,dt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Fn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Hr),D.pixelStorei(D.UNPACK_SKIP_ROWS,kn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,to),he===0&&G.generateMipmaps&&D.generateMipmap(zt),ee.unbindTexture()},this.initRenderTarget=function(b){Se.get(b).__webglFramebuffer===void 0&&qe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?qe.setTextureCube(b,0):b.isData3DTexture?qe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?qe.setTexture2DArray(b,0):qe.setTexture2D(b,0),ee.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,ee.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),n.unpackColorSpace=ut._getUnpackColorSpace()}};var te=H,ne=(t,e,n)=>Math.max(e,Math.min(t,n)),Sa=(t,e)=>(t%e+e)%e,ns=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),Qn=Math.PI*2,Gt=480,Sh=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i);var At=140,ft=Gt-At,St=8,wh=20,wa=Math.PI*At/2,vn=2*ft+wa,ei=4*vn,xr=Math.PI*St/2;function bt(t,e){let n=Math.abs(t)-ft,i=Math.abs(e)-ft;return At-(n<=0||i<=0?Math.max(n,i):Math.sqrt(n*n+i*i))}function ks(t,e){if(Math.abs(t)>ft&&Math.abs(e)>ft){let n=Math.atan2(t-Math.sign(t)*ft,Math.sign(e)*ft-e),i=n<0?n+Math.PI*2:n,s=Math.floor(i*2/Math.PI)%4;return s*vn+2*ft+(i-s*Math.PI/2)*At}return Math.abs(t)>Math.abs(e)?t>0?vn+ft+e:3*vn+ft-e:e>0?2*vn+ft-t:ft+t}function qt(t){let e=Sa(t,ei),n=Math.floor(e/vn),i=e-n*vn,s=i>=2*ft,r=Math.PI/2*n,a=Math.sin(r),o=Math.cos(r),l=r+(s?(i-2*ft)/At:0),h=-Math.sin(l),u=Math.cos(l),d=s?ft:i-ft;return{x:d*o+ft*a-h*At,z:d*a-ft*o-u*At,dx:h,dz:u,bend:s,q:n}}function $f(t){let e=ne(t/St,0,Math.PI/2),n=Math.sin(e),i=Math.cos(e);return{inset:St*(1-n),y:St*(1-i)+Math.max(t-xr,0),s:n,c:i}}function g0(t,e,n=0){let i=qt(t),s=$f(e);return new te(i.x+(s.inset+n*s.s)*i.dx,s.y+n*s.c,i.z+(s.inset+n*s.s)*i.dz)}function Th(t){let e=ne(St-t,0,St);return St-Math.sqrt(Math.max(0,St*St-e*e))}function x0(t,e){let n=bt(t.x,t.z);if(n>=e)return;let i=qt(ks(t.x,t.z));t.x+=i.dx*(e-n),t.z+=i.dz*(e-n)}var Ub=[Gt-St-15,70-ft,.34];var Rn=17,pi=16,Jf=74,Fb=[0,pi,2*pi],Ci={inner:186,outer:300},ss=Ci.inner-Jf,Kt={x0:-84,x1:-30,near:212,far:274},vr=24,v0=[],yr=0,y0=0;var _r=[],Kf=[],is=(t,e,n)=>{for(let i=0;i<t;i++)[e,n]=[-n,e];return[e,n]};function US(t,e,n,i,s,r,a,o){let l=-s,h=i,u=Jf,d={id:t,dx:i,dz:s,nx:l,nz:h,span:u,low:Math.min(r,a),high:Math.max(r,a),...o,s:(p,v)=>(p-e)*i+(v-n)*s,w:(p,v)=>(p-e)*l+(v-n)*h,point:(p,v=0,y=0)=>new te(e+i*p+l*v,y,n+s*p+h*v),heightAt:p=>{let v=ne(p/u,0,1);return r+(a-r)*v*v*(3-2*v)}},f=d.point(0),c=d.point(u),m=Math.abs(l)*Rn,x=Math.abs(h)*Rn,g={road:d,code:"RAMP",h:r,end:a,axis:"d",a:0,b:u,solid:!0,x0:Math.min(f.x,c.x)-m,x1:Math.max(f.x,c.x)+m,z0:Math.min(f.z,c.z)-x,z1:Math.max(f.z,c.z)+x,contains(p,v){if(p<this.x0-1e-4||p>this.x1+1e-4||v<this.z0-1e-4||v>this.z1+1e-4)return!1;let y=d.s(p,v);return y>=-1e-5&&y<=u+1e-5&&Math.abs(d.w(p,v))<=Rn+1e-5},height:(p,v)=>d.heightAt(d.s(p,v)),up(p,v){let y=ne(d.s(p,v)/u,0,1),_=(r-a)*6*y*(1-y)/u;return new te(i*_,1,s*_).normalize()},separation(p,v,y){let _=d.w(p,v),M=Math.sign(_);return Math.abs(_)>Rn?[l*M,h*M,Rn-M*d.w(y.x,y.z)]:[0,0,0]},point(p,v,y=0){let _=d.point(v,p);return _.y=d.heightAt(v)+y,_}};return d.parts=[g],Kf.push(g),_r.push(d),d}var Ta=["N","E","S","W"];for(let t=0;t<4;t++){let e=(s,r,a,o,l)=>{let[h,u]=is(t,s,r),[d,f]=is(t,0,1);return US(_r.length+1,h,u,d,f,a,o,{side:t,...l})},{inner:n,outer:i}=Ci;for(let s of[-110,110])e(s,-i-Jf,0,pi,{kind:"climb",label:"\u767B\u53F0\u5761 "+Ta[t],sign:"LIFT   /   "+Ta[t]+(s<0?"1":"2")});e(0,-n,pi,2*pi,{kind:"bridge",label:"\u738B\u5EA7\u5F15\u6865 "+Ta[t],sign:"CROWN   /   "+Ta[t]}),e(60,-n,pi,0,{kind:"drop",label:"\u5185\u5EAD\u5761 "+Ta[t],sign:"COURT   /   "+Ta[t]})}var Oo=_r.flatMap(t=>[1,-1].map(e=>{let n=e===1?0:t.span,i=t.point(n),s=t.heightAt(n);return{road:t,dir:e,x:i.x,z:i.z,y:s,fx:e*t.dx,fz:e*t.dz,up:s===t.low}}));function Bo(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var rs=["\u8F66\u961F\u6218","\u5355\u8F66\u7A81\u56F4","\u81EA\u7531\u751F\u5B58"],_0=["#ff521e","#19eaff","#f141a9","#a77bff"],M0=["YOU","NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX","SOL","IVY","RUNE","ZEN"],as=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df","#ffe07a","#7dffb0","#b88cff","#ff9b5c"];function S0(t,e){let n=Bo(e*43367+45);if(t===1){let i=n()<.5?1:-1,s=(n()<.5?1:-1)*(74+n()*36),r=[[-146*i,s,i*Math.PI/2]],a=[];for(let o of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(o)<20&&Math.abs(l)>122||Math.hypot(o+146*i,l-s)<57||a.push([o,l]);for(;r.length<5;){let o=Math.floor(n()*a.length),[l,h]=a.splice(o,1)[0],u=Math.atan2(-78*i-l,h-s);Math.abs(l)>136&&Math.abs(h)===43&&(u=-Math.sign(l)*Math.PI/2),r.push([l,h,u])}return r}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var w0=(t,e)=>t===1?+(e>0):t>=2?e:Math.floor(e/4);var In=[];function b0(t,e,n,i,s,r,a=!0){let o={code:t,x0:e,x1:n,z0:i,z1:s,h:r,end:r,axis:"",solid:a,contains(l,h){return l>=e-1e-5&&l<=n+1e-5&&h>=i-1e-5&&h<=s+1e-5},height:()=>r,up:()=>new te(0,1,0)};return In.push(o),o}var NS=b0("BASE",-Gt,Gt,-Gt,Gt,0,!1);function Eh(t,e,n,i,s,r,a){let o=is(e,n,s),l=is(e,i,r),h=b0(t,Math.min(o[0],l[0]),Math.max(o[0],l[0]),Math.min(o[1],l[1]),Math.max(o[1],l[1]),a);return h.side=e,h}function C0(t,e,[n,i,s,r],[a,o,l,h],u){return[Eh(t,e,n,a,s,r,u),Eh(t,e,o,i,s,r,u),Eh(t,e,a,o,s,l,u),Eh(t,e,a,o,h,r,u)]}var zS=[];for(let t=0;t<4;t++){let{inner:e,outer:n}=Ci,i=t%2===0?n:e;zS.push(...C0("TERRACE",t,[-i,i,-n,-e],[Kt.x0,Kt.x1,-Kt.far,-Kt.near],pi))}var Gb=C0("CROWN",0,[-ss,ss,-ss,ss],[-vr,vr,-vr,vr],2*pi);In.push(...Kf);function Ah(t,e,n){let i=null,s=-1/0;for(let r of In){if(t<r.x0-1e-4||t>r.x1+1e-4||e<r.z0-1e-4||e>r.z1+1e-4||!r.contains(t,e))continue;let a=r.height(t,e);a<=n+1e-5&&a>s&&(i=r,s=a)}return i||NS}var R0=Math.PI/2,jf=(t,e,n)=>{let[i,s]=is(t,e,n);return[i,s,R0+t*Math.PI/2,0]},T0=[0,1,2,3].flatMap(t=>[jf(t,-220,-418),jf(t,170,-418),jf(t,-100,-60)]);function E0(t){return[0,1,2,3].map(e=>{let[n,i]=is(t,-e*3,-418+(e-1.5)*12);return[n,i,R0+t*Math.PI/2,0]})}function A0(t,e){for(let n=t.length-1;n>0;n--){let i=Math.floor(e()*(n+1));[t[n],t[i]]=[t[i],t[n]]}return t}function I0(t,e){let n=Bo(e*43367+45),i=A0([0,1,2,3],n);if(t===0)return i.flatMap(E0);let s=A0(T0.map(r=>[...r]),n);if(t===1){let r=i[0],a=T0.filter((o,l)=>Math.floor(l/3)!==r);return[[...a[Math.floor(n()*a.length)]],...E0(r)]}return s}var{sign:FS,sin:bh,cos:Ch,atan2:Qf,max:Rh,sqrt:P0}=Math,ed=40;function L0(t){let e=t.bank,n=qt(e.s),i=$f(e.l);e.dx=n.dx,e.dz=n.dz,e.tx=n.dz*e.dir,e.tz=-n.dx*e.dir,e.bend=n.bend,e.roll=i.s,e.up=i.c,e.inset=i.inset;let s=P0(Rh(0,t.speed*t.speed-e.climb*e.climb));e.vx=s*e.tx-n.dx*i.c*e.climb,e.vz=s*e.tz-n.dz*i.c*e.climb,t.x=n.x+n.dx*i.inset,t.z=n.z+n.dz*i.inset,t.y=i.y,t.yaw=Qf(e.vx,-e.vz),t.vy=i.s*e.climb,t.vh=0,t.h=t.y,t.top=Rh(t.top,t.y)}function D0(t,e){if(t.air||t.y>.5||t.y<-.01||t.bankLock>0||t.deck.axis||t.speed<ed)return!1;let n=bt(t.x,t.z);if(n>St||n<-.01)return!1;let i=ks(t.x,t.z),s=qt(i),r=bh(t.yaw),a=-Ch(t.yaw),o=-(s.dx*r+s.dz*a);if(o<.012||o>.82)return!1;let l=FS(r*s.dz-a*s.dx)||1;return t.bank={s:i,l:St*Math.asin(ne((St-n)/St,0,1)),dir:l,age:0,climb:ne(t.speed*o,5.5,26),travel:0},t.turn=0,t.lean*=.5,L0(t),t.i||e("\u8D34\u58C1\u75BE\u884C","pass"),!0}function U0(t){let e=t.bank;return new te(e.dx*e.roll,e.up,e.dz*e.roll)}function td(t,e,n){if(t.bank)return;let i=bt(t.x,t.z);if(i>St)return;let s=Th(t.y)+.24;if(i>s)return;let r=qt(ks(t.x,t.z)),a=bh(t.yaw),o=-Ch(t.yaw),l=-(r.dx*a+r.dz*o);if(i<-.01||l>.82){n(t,null,"\u6B63\u649E\u5916\u5899");return}let h=s-i+.05;t.x+=r.dx*h,t.z+=r.dz*h,l>0&&(t.yaw=Qf(a+r.dx*(l+.17),-o-r.dz*(l+.17)),t.turn*=.16,t.cool<=0&&(t.impact=.22,t.cool=.2,t.spark=new te(t.x,t.y+.24,t.z),t.impactDir=new te(r.dx,0,r.dz),e(t.i?"":"\u6CBF\u5899\u6ED1\u5F00","graze",t)))}function N0(t,e,n,i){let s=t.bank,r=-(n.steer||0)*s.dir,a=n.jump&&t.energy>=.32&&t.jumpLock<=0,o=s.age>.19&&r<-.55;if(a||o||t.speed<34){a&&(t.energy-=.32,t.jumpLock=6,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:!0});let f=a?.7:o?.59:.41;return t.yaw=Qf(s.tx*Ch(f)+s.dx*bh(f),-s.tz*Ch(f)-s.dz*bh(f)),t.x+=s.dx*.34,t.z+=s.dz*.34,t.vy=a?10:ne(t.vy,-7,4),t.releaseTilt=s.dir*Math.asin(s.roll),t.releaseTime=0,t.air=!0,t.bank=null,t.bankLock=.6,t.turn=0,t.i||i(a?"\u8E6C\u58C1\u8DC3\u51FA":"\u8131\u79BB\u5899\u9762",a?"pad":"land"),!1}s.age+=e;let l=ne((t.speed-36)/9,0,1),h=xr+1.6+7.6*Rh(0,r)+ne((t.speed-45)*.13,0,1.55),u=ne((h-s.l)*2.5,-11,15.3);s.climb=ns(s.climb,l*u-(1-l)*8,5,e),s.l=ne(s.l+s.climb*e,0,xr+wh-St-2.3);let d=e*P0(Rh(0,t.speed*t.speed-s.climb*s.climb));return s.s=Sa(s.s+d*s.dir*(s.bend?At/(At-s.inset):1),ei),s.travel+=d,L0(t),s.l<=0&&s.climb<0&&(t.bank=null,t.bankLock=.36,t.turn=0,t.vy=0),!0}var{abs:Ea,min:O0,max:Aa,sin:z0,cos:F0,sqrt:Vo}=Math,k0=[[1.24,.586,.56,.214,.58],[-1.22,.655,.635,.248,.647],[.89,1.08,.56,.391,.32],[-1.31,1.34,.57,.34,.19],[-.55,.76,.58,.5,.5],[.23,.86,.54,.52,.57],[-.36,1.44,.55,.36,.33],[.4,1.76,.36,.285,.299]];function ba(t){let e=t.parts??(t.parts=k0.map(()=>({}))),n=ne(t.vh*.016,-.19,.22),i=t.lean+(t.sway||0),s=F0(i),r=z0(i),a=F0(n),o=z0(n);for(let l=0;l<e.length;l++){let h=k0[l],u=e[l],d=h[1]*s,f=h[0]*a-d*o,c=a*d+h[0]*o+.095*(1-s)-(t.landing||0)*.05,m=h[1]*r;if(u.x=t.x+f*t.f.x+c*t.u.x+m*t.r.x,u.y=t.y+f*t.f.y+c*t.u.y+m*t.r.y,u.z=t.z+f*t.f.z+c*t.u.z+m*t.r.z,u.f=h[2],u.r=h[3],u.h=h[4],t.bank||t.air&&t.releaseTilt){let x=1-t.u.y**2;u.h=Vo(h[4]**2*(1-x)+h[3]**2*x),u.r=Vo(h[3]**2*(1-x)+h[4]**2*x)}}return e}function Ho(t,e,n,i,s,r){let a=Aa(s-t.y,t.y-r,0),o=e.air?.065:.012;if(a>=t.h-o)return 0;let l=Ea(e.f.x*n+e.f.z*i),h=Vo(Aa(0,t.r*t.r+(t.f*t.f-t.r*t.r)*l*l));return Aa(0,(h+.03)*Vo(1-(a/t.h)**2)-o)}function nd(t,e,n){t.rollRate=ne((t.rollRate||0)+e*n*10,-13,13),t.stress=ne((t.stress||0)+n,0,1.5),t.impact=Aa(t.impact,O0(1,n*.94))}function B0(t,e){t.stress=Aa(0,(t.stress||0)-e*.63),t.sway=t.sway||0,t.rollRate=((t.rollRate||0)-e*t.sway*132)*Math.exp(-e*5.9),t.sway=ne(t.sway+e*t.rollRate,-.85,.85)}function V0(t,e,n,i,s,r){if(Ea(t.y-e.y)>2.38||Ea(t.x-e.x)>4.4||Ea(t.z-e.z)>4.4)return;let a=ba(t),o=ba(e),l=0,h=0,u=0,d=0,f=0,c=0;for(let p of a)for(let v of o){let y=p.x-v.x,_=p.z-v.z,M=Ea(p.y-v.y),E=p.h+v.h-.06;if(M>=E||y*y+_*_>1.75)continue;let A=Math.hypot(y,_),C=A?y/A:1,w=A?_/A:0,S=(Ho(p,t,C,w,p.y,p.y)+Ho(v,e,C,w,v.y,v.y))*Vo(1-(M/E)**2)-A;S>l&&(l=S,h=C,u=w,d=(p.x+v.x)*.5,f=(p.y+v.y)*.5,c=(p.z+v.z)*.5)}if(!l)return;let m=Aa(0,(e.f.x*e.speed-t.f.x*t.speed)*h+(e.f.z*e.speed-t.f.z*t.speed)*u),x=new te(d,f,c),g=m*.58;for(let[p,v,y]of[[t,1,e],[e,-1,t]]){let _=h*p.r.x+u*p.r.z;p.bank||(p.x+=v*h*(l+.018)*.5,p.z+=v*u*(l+.018)*.5);let M=p.f.x*p.speed+h*v*g,E=p.f.z*p.speed+u*v*g,A=Math.atan2(M*p.r.x+E*p.r.z,M*p.f.x+E*p.f.z);if(p.bank||(p.yaw+=ne(A,-.38,.38)),p.speed=ne(Math.hypot(M,E),s,O0(r,p.speed+3)),m<2.5||p.bodyLock>0)continue;p.bodyLock=.2;let C=m*(.0125+.012*Ea(_))*(p.air?1.12:1);nd(p,Math.sign(v*_)||v,C),p.spark=x.clone(),p.impactDir=new te(h*v,0,u*v),p.stress>=1?(p.fall={side:Math.sign(_*v)||v,point:x.clone()},i(p,y,"\u8F66\u8EAB\u91CD\u649E \xB7 \u5931\u8861\u6454\u8F66")):n(p.i?"":C>.53?"\u5931\u8861\u3000\xB7\u3000\u7A33\u4F4F\u65B9\u5411":"\u8F66\u8EAB\u78B0\u649E","bump",p)}}function Mr(t){let e=Math.max(.14,.34-t.jumpLock*.088);return t.boost?t.energy>e:!(t.clock<t.boostAfter)&&t.energy>=e+.17}function Sr(t,e,n,i,s){let r=e?25:n?57:i?45:36,a=e?11.5:n?4.7:i?3.2:2.4;return Math.max(25,r+(Math.max(25,t)-r)*Math.exp(-a*s))}function ti(t,e,n){if(e)return .69;let i=n>0?.43*Math.max(0,1-n/.32):0;return Math.max(1.72,2.42+(45-t)*.048)+i}var yn=[],cn=3.25,kS=6,ni=7;function mi(t,e,n,i,s,r,a="",o=r){let l=n-e,h=s-i,u=(c,m)=>a==="x"?(c-e)/l:a==="z"?(m-i)/h:0;function d(c,m){let x=ne(u(c,m),0,1);return r+(o-r)*x*x*(3-2*x)}let f={code:t,x0:e,x1:n,z0:i,z1:s,h:r,end:o,axis:a,height:d,sample:u,contains:(c,m)=>c>=e-1e-5&&c<=n+1e-5&&m>=i-1e-5&&m<=s+1e-5,up(c,m){let x=ne(u(c,m),0,1),g=6*x*(1-x)*(r-o);return new te(a==="x"?g/l:0,1,a==="z"?g/h:0).normalize()}};return yn.push(f),f}var Wo=mi("BASE",-156,156,-156,156,0);for(let t of[-43,43])mi("LINK",-90,90,t-16,t+16,13),mi("R1",-135,-90,t-16,t+16,0,"x",13),mi("R1",90,135,t-16,t+16,13,"x",0);mi("WEST",-90,-58,-27,27,13);mi("EAST",58,90,-27,27,13);mi("R2",-58,-20,-14,14,13,"x",26);mi("R2",20,58,-14,14,26,"x",13);mi("CROWN",-20,20,-76,76,26);mi("R3",-20,20,76,138,26,"z",0);mi("R3",-20,20,-138,-76,0,"z",26);function OS(t,e,n){let i=Wo,s=0;for(let r=1;r<yn.length;r++){let a=yn[r];if(!a.contains(t,e))continue;let o=a.height(t,e);o>s&&o<=n&&(i=a,s=o)}return i}var W0=t=>t<6.5?0:t<19.5?1:2;function id(t,e,n){for(let i of yn){if(!i.axis||!i.contains(t,e))continue;let s=i.height(t,e)-n;if(s>.6&&s<3.36)return i}return null}function X0(t,e=[0,150,0,0]){let[n,i,s,r=0]=e;Object.assign(t,{x:n,z:i,yaw:s,y:r,deck:Wo,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,brakeTime:0,stress:0,sway:0,rollRate:0,bank:null,bankLock:0,releaseTilt:0,releaseTime:0,bodyLock:0,decision:0,top:0,plan:null,climbs:0}),os(t)}function os(t){let e=t.bank?U0(t):t.air?new te(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);if(t.bank?t.f.set(t.bank.vx,t.vy,t.bank.vz).normalize():t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.air&&t.releaseTilt){let s=ne(t.releaseTime/.34,0,1);t.u.applyAxisAngle(t.f,t.releaseTilt*(1-s*s*(3-2*s)))}t.r.crossVectors(t.f,t.u).normalize()}function ls(t,e,n,i){return t.district?Ah(e,n,i):OS(e,n,i)}function sd(t){return t.district?In:yn}function rd(t,e,n,i){let s=1/0;for(let r of sd(t)){if(r.solid===!1||r===Wo||!r.contains(e,n))continue;let a=r.height(e,n);a>i+.57&&(s=Math.min(s,a-1.15))}return s}function BS(t,e,n,i){let s=t.deck,r=t.y,a=ls(t,t.x,t.z,r+(t.air?.015:.56)),o=a.height(t.x,t.z);!t.air&&o<r-.58&&(t.air=!0,t.vy=ne(t.vy,-7,8)),t.air&&(t.vy-=26*e,t.y+=t.vy*e);for(let l of sd(t)){if(l===Wo||!l.contains(t.x,t.z))continue;let h=l.height(t.x,t.z),u=l.contains(t.p.x,t.p.z),d=u?l.height(t.p.x,t.p.z):h;if((u&&r>=d-.005||!u&&t.vy<=0&&r>=h-.18)&&h>=t.y&&h>=o&&t.air&&(a=l,o=h,t.vy=Math.min(t.vy,0)),l.solid===!1||l===a&&!t.air)continue;let f=h-3.36;if(r<=d-3.36+.005&&t.y>f&&h>o+.57&&t.air)t.y=Math.max(o,f),t.vy=-Math.abs(t.vy)*.21,t.impact=.34,t.spark=new te(t.x,h-1.15,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":"\u89E6\u78B0\u6865\u5E95","ceiling",t));else if(h>t.y+(t.air?.015:.56)&&t.y>f+.002&&h>o+.56){if(u&&t.air&&r>=d-.005)continue;if(t.air&&t.vy<=0&&!u){t.x=t.p.x,t.z=t.p.z,t.speed*=.97,t.impact=.34,t.spark=new te(t.x,t.y,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":"\u64E6\u8FC7\u5E73\u53F0\u8FB9\u6CBF","ceiling",t));continue}if(i){i(t,null,"\u649E\u4E0A\u6865\u6881\u4FA7\u58C1");return}}}t.air&&t.y<=o+.001&&t.vy<=0&&(t.landing=ne(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land")),t.air||(t.y=o,t.vy=(o-r)/e,t.deck=a,s!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.top,t.y),t.h=t.air?Math.max(0,t.y-o):0,t.vh=t.air?t.vy:0}var cs=(t,e)=>Math.floor(t/7)+256*Math.floor(e/7);function Ih(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>ni||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function VS(t,e,n){let i=t.trail,s=t.p.clone();s.addScaledVector(t.f,-1.62),s.cap=ne(rd(t,s.x,s.z,s.y)-s.y-.04,0,cn),(t.bank||t.air&&t.releaseTilt)&&(s.normal=t.u.clone()),s.age=e,s.d=t.distance;let r=i.length<2||i[i.length-2].distanceToSquared(s)>1.21;if(r?i.push(s):i[i.length-1]=s,Ih(t,e),i.length<2||!n)return;let a=i[i.length-2];if(r){a.rider=t;let o=a.normal||s.normal?8:5.8;for(let l=Math.floor((a.x-o)/7);l<=Math.floor((a.x+o)/7);l++)for(let h=Math.floor((a.z-o)/7);h<=Math.floor((a.z+o)/7);h++){let u=l+256*h,d=n.get(u);d||(d=[],n.set(u,d)),d.push(a)}}a.to=s,a.dx=s.x-a.x,a.dz=s.z-a.z,a.inv=1/(a.dx*a.dx+a.dz*a.dz+1e-6)}var Ra=t=>ne(.43+t*.16,.43,1);function q0(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}var H0=new te(0,1,0),Y0=new te,ad=new te,od=new te,Z0=new te,Ca=new te,wr=new te,HS=new Jn(Y0,od,ad),GS=new Jn(ad,od,Z0);function WS(t,e,n,i,s,r,a,o){if(Math.abs(t.y-n.y)>6)return null;let l=n.normal||H0,h=i.normal||H0;Y0.copy(n).addScaledVector(l,.034),ad.copy(i).addScaledVector(h,.034),od.copy(n).addScaledVector(l,s),Z0.copy(i).addScaledVector(h,r);let u=null;for(let d of a)for(let f of[HS,GS]){f.closestPointToPoint(d,Ca);let c=wr.subVectors(d,Ca).length();if(c<3.1&&e!==t&&(t.near=!0),c<4.5&&(!t.shine||c<t.shine.d)&&(t.shine={d:c,owner:e,at:Ca.clone()}),c>.8)continue;c>1e-5?wr.multiplyScalar(1/c):(f.getNormal(wr),wr.dot(t.f)>0&&wr.negate());let{x:m,y:x,z:g}=wr,p=Math.hypot(m,g),v=p>1e-5?Ho(d,t,m/p,g/p,d.y,d.y):0,y=Math.hypot(v*p,x*(d.h-(t.air?.065:.012)))-c;if(y<=o)continue;let _=-wr.dot(t.f)-(t.air?x*t.vy/Math.max(1,t.speed):0);o=y,u={owner:e,y:n.y,impactY:Ca.y,age:n.age,nx:m,ny:x,nz:g,into:_,x:Ca.x,z:Ca.z,depth:o}}return u}function Xo(t,e,n,i,s,r){if(!t.alive)return;let a=ba(t),o=Math.sin(t.yaw),l=-Math.cos(t.yaw),h=e?.trail,u=null,d=0;for(let _=r?r.length:h.length-1;_>0;_--){let M=r?r[_-1]:h[_-1],E=r?M.to:h[_];if(r&&(e=M.rider,h=e.trail,!h.length||M.age<h[0].age)||(e===t||e===t.simulation)&&t.distance-M.d<5.4||Math.abs(t.x-M.x)>(M.normal||E.normal?7.9:5.6)||Math.abs(t.z-M.z)>(M.normal||E.normal?7.9:5.6))continue;let A=E.x-M.x,C=E.z-M.z,w=A*A+C*C;if(w<1e-7)continue;let S=Math.sqrt(w),I=h[h.length-1].d,L=Math.min(M.cap??cn,cn*Ra(I-M.d)),U=Math.min(E.cap??cn,cn*Ra(I-E.d));if(M.normal||E.normal){let P=WS(t,e,M,E,L,U,a,d);P&&(d=P.depth,u=P);continue}for(let P of a){let Y=P.x-M.x,V=P.z-M.z,O=ne((Y*A+V*C)/w,0,1),z=Y-O*A,Z=V-O*C,re=M.y+(E.y-M.y)*O+.034,K=M.y+(E.y-M.y)*O+L+(U-L)*O;if(P.y-P.h>=K||P.y+P.h<=re||K<re+.04)continue;let oe=Math.sqrt(z*z+Z*Z);if(oe<3.1&&e!==t&&(t.near=!0),oe<4.5&&(!t.shine||oe<t.shine.d)&&(t.shine={d:oe,owner:e,at:new te(M.x+A*O,(K+re)*.5,M.z+C*O)}),oe>.8)continue;let Ae=-C/S,Ue=A/S;Ae*z+Ue*Z<0&&(Ae=-Ae,Ue=-Ue),(O===0&&M===h[0]||O===1&&E===h[h.length-1])&&oe>.001&&Math.abs(o*Ae+l*Ue)>.535&&(Ae=z/oe,Ue=Z/oe);let $=Ho(P,t,Ae,Ue,re,K)-oe;if($<=d)continue;let B=-(o*Ae+l*Ue);d=$,u={owner:e,y:re-.034,impactY:ne(P.y,re,K),age:M.age+(E.age-M.age)*O,nx:Ae,nz:Ue,into:B,x:M.x+A*O,z:M.z+C*O}}}if(!u)return;e=u.owner;let{nx:f,nz:c,into:m,x,z:g,impactY:p}=u,v=m>.535&&m*t.speed>7.5;if(t.spark=new te(x,p,g),t.impactDir=new te(f,u.ny||0,c),t.simulation||(e.flare={at:t.spark.clone(),remaining:.44,power:v?2.45:.9}),v){t.strike={...u,owner:e.i},t.impact=1,s(t,e);return}let y=Math.max(0,m)*1.09;y>0&&(t.bank||(t.yaw=Math.atan2(o+f*y,-l-c*y)),t.turn*=.24,t.speed=Math.max(25,t.speed*Math.sqrt(Math.max(0,1-m*m))*.996)),t.bank||(t.x+=f*(d+.032),t.z+=c*(d+.032)),t.grind=.22,t.near=!0,t.cool<=0&&(t.cool=.093,m>.09&&nd(t,Math.sign(f*t.r.x+c*t.r.z)||1,Math.min(.18,m*.36)),i(t.i?"":"\u4FA7\u64E6  \xB7  \u6ED1\u79BB","graze",t)),os(t)}function $0(t,e,n=0){if(t.bank)return;let i,s=!1;for(let r of sd(t))if(!(r===Wo||r.solid===!1||!t.air&&(t.deck===r||r.road&&t.deck.road===r.road))&&!(Math.max(r.end,r.h)<t.y+.57||Math.min(r.end,r.h)>t.y+3.89)&&!(t.x<r.x0-2||t.x>r.x1+2||t.z<r.z0-2||t.z>r.z1+2)){i??(i=ba(t));for(let a of i){if(!r.contains(a.x,a.z))continue;let o=r.height(a.x,a.z),l=a.y+a.h-(o-1.15);if(o<=t.y+.57||l<.001)continue;let h=0,u=0,d=0;if(r.road?[h,u,d]=r.separation(t.x,t.z,a):t.x<r.x0?(h=-1,d=a.x-r.x0):t.x>r.x1?(h=1,d=r.x1-a.x):t.z<r.z0?(u=-1,d=a.z-r.z0):t.z>r.z1&&(u=1,d=r.z1-a.z),!h&&!u)if(t.air&&l<t.h&&l<.58)t.y-=l+.008,t.vy=Math.min(t.vy,-.4),t.h=Math.max(0,t.h-l-.008);else{let c=r.up(a.x,a.z),m=Math.hypot(c.x,c.z);if(m<.01)continue;h=-c.x/m,u=-c.z/m,d=Math.min(.55,l*c.y/m)}t.cool<=0&&(t.cool=.16,t.spark=new te(a.x,o-1.15,a.z),t.impactDir=new te(h,h||u?0:-1,u),t.impact=.22,e(t.i?"":"\u6865\u6CBF\u64E6\u78B0","ceiling",t));let f=t.f.x*h+t.f.z*u;if(f<0){let c=Math.atan2(t.f.x-f*h*1.04,-t.f.z+f*u*1.04);t.yaw+=ne(Math.atan2(Math.sin(c-t.yaw),Math.cos(c-t.yaw)),-.34,.34),t.turn*=.45}t.x+=h*(d+.074),t.z+=u*(d+.074),os(t),ba(t),s=!0}}s&&n<3&&$0(t,e,n+1)}function J0(t,e,n,i){for(let s of t.bikes){if(!s.alive){Ih(s,t.time);continue}s.near=!1,s.shine=null;for(let a of t.bikes)s.alive&&a.alive&&s.i<a.i&&V0(s,a,n,i,25,57);if(!s.alive)continue;os(s);let r=t.grid.get(cs(s.x,s.z));if(r&&Xo(s,null,e,n,i,r),!!s.alive){if(os(s),$0(s,n),s.district&&!s.bank&&bt(s.x,s.z)<=St){if(td(s,n,i),!s.alive)continue;os(s)}VS(s,t.time,t.grid)}}}function Ia(t,e,n,i,s){if(t.cool=Math.max(0,t.cool-e),t.bodyLock=Math.max(0,t.bodyLock-e),t.bankLock=Math.max(0,t.bankLock-e),t.releaseTilt&&(!t.air||(t.releaseTime+=e)>=.34)&&(t.releaseTilt=0),B0(t,e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.bank&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=kS,t.energy-=.32;let l=t.y>=7&&!t.deck.axis&&ls(t,t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?"\u98DE\u964D":"\u8DC3\u5347","pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=ne(t.energy+e*(t.boost?-.34:.088),0,1);let r=n.steer||0;if(t.turn=ns(t.turn,r,t.turn*r<0?15:10,e),t.brakeTime=t.braking?t.brakeTime+e:0,t.speed=Sr(t.speed,t.braking,t.boost,n.gas,e),t.bank&&N0(t,e,n,i)){t.roll+=e*t.speed,t.distance+=e*t.speed,t.lean=ns(t.lean,0,12,e),os(t);return}let a=ti(t.speed,t.air,t.brakeTime);t.yaw+=e*(t.turn*a+t.sway*1.16),t.lean=ns(t.lean,t.turn*(t.air?.29:.81),9,e);let o=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*o,t.z-=Math.cos(t.yaw)*o,t.roll+=e*t.speed,t.distance+=e*t.speed,D0(t,i)){os(t);return}if(BS(t,e,i,s),!!t.alive&&(td(t,i,s),!!t.alive&&(os(t),!t.district&&!t.air&&id(t.x,t.z,t.y)))){s(t,null,"\u649E\u4E0A\u5761\u9053\u4FA7\u58C1");return}}function XS(t,e,n){if(!e.air||e.h<2||e.bank)return;let i=e.x-n.x,s=e.z-n.z;for(let r of t.grid.get(cs(e.x,e.z))||[]){if(r.rider.team===e.team||r.normal||r.to.normal||t.time-r.age>Math.min(1.6,ni))continue;let a=i*r.dz-s*r.dx;if(Math.abs(a)<1e-6)continue;let o=r.x-n.x,l=r.z-n.z,h=(o*r.dz-l*r.dx)/a,u=(o*s-l*i)/a;if(h<0||h>1||u<0||u>1)continue;let d=r.y+(r.to.y-r.y)*u,f=c=>Math.min(c.cap??cn,cn*Ra(r.rider.distance-c.d));if(Math.abs(d-(e.y-e.h))<1.5&&e.y>d+f(r)*(1-u)+f(r.to)*u)return r.rider}}function K0(t,e){let n=t.bikes.map(o=>({x:o.x,z:o.z})),i=new Map,s=new Map;function r(o,l){if(t.classic||t.mode===0||t.mode===1&&o.i!==0)return;let h=n[o.i],u=o.alive&&XS(t,o,h);if(h.x=o.x,h.z=o.z,!o.alive){i.delete(o);return}if(u&&!i.has(o)){let f=t.bikes.filter(c=>c!==u&&c.alive&&c.team!==o.team&&o.p.distanceToSquared(c.p)<484);i.set(o,{at:l,kind:"vault",team:u.team,target:o.i,ids:[u.i,...f.map(c=>c.i)],score:(t.mode===1?73:44)+Math.min(30,f.length*15)})}let d=i.get(o);d&&!o.air&&l-d.at>=54&&(e.push(d),i.delete(o))}function a(o,l,h){if(t.mode!==2&&!(t.mode===1&&o.i===0)||!o.alive||t.classic)return;let u=s.get(o);u&&h.at-u.at<=1200&&e.push({kind:"chain",final:h.final,doubleAir:u.kind==="air"&&h.kind==="air",airAt:u.kind==="air"?u.at:h.kind==="air"?h.at:null,at:h.at,opening:u.at,team:o.team,target:o.i,ids:[u.target,l.i],score:132+(10-(h.at-u.at)/120)*3+(h.final?30:0)}),s.set(o,h)}return{observe:r,finish:a}}var{abs:hn,sin:Pa,cos:Tr,hypot:Ph,min:Lh,max:Bs,sign:qo}=Math,Wt=(t,e)=>(e.x-t.x)*Pa(t.yaw)-(e.z-t.z)*Tr(t.yaw),Bt=(t,e)=>(e.x-t.x)*Tr(t.yaw)+(e.z-t.z)*Pa(t.yaw),Ut=(t,e)=>Ph(e.x-t.x,e.z-t.z)+hn(t.y-e.y)*2,gi=(t,e,n)=>[t.x+Pa(t.yaw)*e+Tr(t.yaw)*n,t.z-Tr(t.yaw)*e+Pa(t.yaw)*n],Pn=t=>ne(t.speed,25,57),Vs=t=>!t.air&&!t.bank&&t.energy>=.32&&t.jumpLock<=0,Yo=26,j0=15.8,Q0=2*j0/Yo;function Os(t,e,n=0){let i=t.turn*ti(Pn(t),t.air,t.brakeTime)*Lh(e*.5,.22),s=Pn(t)*e;return gi(t,Tr(i)*s,Pa(i)*s+n)}function qS(t){let e=Q0;for(let n=0;n<3;n++){let[i,s]=Os(t,e),r=ls(t,i,s,t.y+.1).height(i,s);e=(t.vy+Math.sqrt(Bs(0,t.vy**2+2*Yo*(t.y-r))))/Yo}return ne(e,0,2.4)}function YS(t,e,n,i){let s=e.target,r=f=>Lh(...n.map(c=>Ut(c,f))),a=r(s),l=i.filter(f=>f!==s).map(f=>{let c=r(f),m=n.some(x=>x.task&&x.target===f);return{o:f,distance:c,cost:c+(f.team===s.team?0:12)-(m?25:0)}}).sort((f,c)=>f.cost-c.cost).filter(f=>f.cost<155||i.length===2&&a>100),h=l[0],u=n.length;return!h||e.order>t.time?[[s,u]]:a<60&&h.distance>105&&Ut(s,h.o)>110?[[s,u]]:u===2?[[s,1],[h.o,1]]:u===3?[[s,2],[h.o,1]]:l[1]?.cost<105?[[s,2],[h.o,1],[l[1].o,1]]:h.cost>85||!Vs(s)&&!s.air&&Vs(h.o)?[[s,3],[h.o,1]]:[[s,2],[h.o,2]]}function ZS(t,e,n,i){if(e===1)return["mark"];if(e===2)return i?["press","drop"]:t.air?["press","catch"]:n.every(r=>Wt(t,r)<-8)?["left","right"]:["press","cross"];let s=["press","cross",t.air||Vs(t)?"catch":"seal"];return i&&(e===4||t.air||Vs(t))&&(s[2]="drop"),e===4&&s.push(i&&(Vs(t)||t.air)?"catch":s[2]==="seal"?"reserve":"seal"),s}function $S(t,{role:e,o:n}){let i=Wt(n,t),s=Bt(n,t),r={mark:15,press:-3,cross:27,catch:55,seal:18,reserve:62,drop:35,left:10,right:10}[e],a=e==="left"?-6:e==="right"?6:0,o=Ph(i-r,s-a)+hn(n.y-t.y)*2;return e==="press"&&(o+=18*(1-Tr(n.yaw-t.yaw))+hn(s)*.45),(e==="cross"||e==="catch")&&(o+=Bs(0,6-i)*.72+hn(hn(s)-14)*.3,o+=Bs(0,-Wt(t,n)-r)*.2,e==="catch"&&!Vs(t)&&!t.air&&(o+=10),e==="cross"&&t.air&&(o+=35)),e==="drop"&&(o+=t.y>n.y+7||t.air&&t.takeoff?.dive?-100:85),(t.bank||t.deck.axis)&&(o+=e==="press"||e==="cross"?24:0),t.target===n&&(o-=12,t.role===e&&(o-=t.task?.until>t.clock?75:15)),o}function JS(t,e){let n=e.map(o=>t.map(l=>$S(l,o))),i=1/0,s,r=[];function a(o,l,h){if(o===e.length){h<i&&(i=h,s=r.slice());return}for(let u=0;u<t.length;u++)l&1<<u||(r[o]=t[u],a(o+1,l|1<<u,h+n[o][u]))}return a(0,0,0),s}function ld(t,e,n,i,s,r){let a=e.target===n&&e.role===i.role&&e.task;if(a?.until>t.time&&a.phase===r&&Tr(a.heading-n.yaw)>.8){Object.assign(i,{goal:a.goal,until:a.until,heading:a.heading,phase:r,meet:a.meet});return}let o=Bt(n,e),[l,h]=Os(n,s),u=Ph(l-e.x,h-e.z),d=ne(14/Bs(u,1),.2,2);i.goal=[l+(l-e.x)*d,h+(h-e.z)*d],i.phase=r,i.meet=t.time+s,i.boost=u>Pn(e)*(s-.18),u<26&&hn(o)>3&&s>.15&&(i.until=t.time+ne(u/Pn(e)+.13,.24,.65),i.heading=n.yaw)}function KS(t,e,n,i){let s=qS(n);if(Vs(e)&&!e.deck.axis&&hn(e.y-n.y)<6&&s>.48)for(let r=.36;r<Lh(s,.96);r+=.05){let[a,o]=Os(n,r),l=a-e.x,h=o-e.z,u=Ph(l,h),d=u/Pn(e);if(d<.16||d>r-.09||d>.78||bt(a,o)<24||(l*e.f.x+h*e.f.z)/u<.965||hn(Pa(e.yaw-n.yaw))<.43)continue;let c=n.y+n.vy*r-.5*Yo*r*r,m=e.y+j0*d-.5*Yo*d*d;if(!(c<e.y+cn||m>c+.9||m+cn<c+.35)){ld(t,e,n,i,r,"leap"),i.jump=!0,i.boost=!1;return}}if(e.air&&e.task?.phase==="leap"&&e.target===n&&e.task.meet>t.time){i.phase="leap",i.goal=e.task.goal,i.meet=e.task.meet;return}ld(t,e,n,i,Bs(.18,s),"landing")}function eg(t,e,n){let i=d=>n.find(f=>f.role===d)?.b,s=i("catch")||i("drop"),r=i("press"),o=(r&&r.role==="press"&&r.target===e&&hn(Bt(e,r))<1.6?r.task?.wing:qo(r&&Bt(e,r)))||1,l=i("cross"),h=s&&Ut(s,e)<110&&Wt(e,s)>10,u=.7;if(l){let d=Wt(e,l),f=Bt(e,l);u=ne(Bs(d/Pn(e),hn(f)/Pn(l)+.28),.25,1.65),l.target===e&&l.task?.phase==="cut"&&l.task.until>t.time&&(u=Bs(.08,l.task.meet-t.time))}for(let{b:d,role:f}of n){let c=d.target===e&&d.role===f&&d.task,m=Wt(e,d),x=Bt(e,d),g=Ut(d,e),p={role:f,phase:"approach",wing:o,boost:!1,coast:!1,slow:!1};if(f==="break"){p.phase="escape";let v=qo(Bt(e,d))||1;p.goal=gi(d,38,v*14),p.boost=!0}else if(f==="relief")p.phase="rescue",p.goal=Os(e,.65,-(qo(x)||1)*6),p.boost=m<10;else if(f==="press")p.phase="shadow",p.goal=Os(e,ne((m+14)/Pn(e),.2,.68),o*3.8),p.boost=m<-7||e.boost&&m<0,p.coast=m>-2||d.speed>e.speed+4&&m>-6,p.slow=m>1&&d.speed>e.speed-2;else if(f==="cross"||f==="mark"){let v=f==="cross"&&s&&!h&&Vs(e);p.since=c?.since??t.time;let y=v&&t.time-p.since<.55&&m<24,_=qo(x)||-o;if(!y&&(c?.phase==="cut"&&c.until>t.time||m>5&&hn(x)<65&&m>hn(x)*.45&&g<95)){let M=f==="cross"?u:ne(Bs(m/Pn(e),hn(x)/Pn(d)+.23),.25,1.5);ld(t,d,e,p,M,"cut")}else p.phase=y?"wait":"overtake",p.goal=Os(e,ne((m+40)/Pn(e),.6,2),_*(f==="mark"?5:10)),p.boost=m<12,p.coast=y&&m>14}else if(f==="catch")if(e.air)KS(t,d,e,p);else{let v=u+Q0-.4;p.phase="cover",p.goal=Os(e,v,(qo(x)||-o)*ne(10+m-Pn(e)*v,8,24)),p.boost=m<Pn(e)*v-28,p.coast=m>Pn(e)*v-10}else if(f==="seal"||f==="reserve"){let v=f==="reserve";p.phase=v?"backstop":"squeeze",p.goal=Os(e,v?1.55:.65,v?o*12:-o*6),p.boost=m<(v?32:4),p.coast=!v&&m>12}p.active=!!p.goal&&g<145&&!e.bank&&!d.bank&&!d.deck.axis&&hn(d.y-e.y)<7&&bt(...p.goal)>12,(d.target!==e||d.role!==f||d.task?.phase!==p.phase||d.task?.active!==p.active)&&(d.decision=0,d.counter=null,d.cut=null),d.target=e,d.role=f,d.task=p}}function jS(t,e,n,i){if(n.length!==2||i.length<3||e.order>t.time)return!1;for(let s of n){let r=n.find(l=>l!==s);if(Ut(r,s)>65||s.bank||r.bank||hn(s.y-r.y)>4)continue;let a=i.filter(l=>Ut(s,l)<38&&hn(s.y-l.y)<3&&Wt(l,s)>4&&hn(Bt(l,s))<14&&s.f.dot(l.f)>.7);if(a.length<2)continue;a.sort((l,h)=>Ut(r,l)-Ut(r,h));let o=a[0];return eg(t,o,[{role:"break",b:s},{role:"relief",b:r}]),!0}return!1}function tg(t,e,n,i){if(!t.district||n.length<2)return!1;if(jS(t,e,n,i))return!0;let s=Lh(...n.map(h=>Ut(h,e.target)));if(!(e.commandUntil>t.time)&&s>(n.some(h=>h.task)?185:155)&&i.length>2)return!1;let r=YS(t,e,n,i),a=new Set(n),o=r.flatMap(([h,u])=>{let d=u>1&&n.find(c=>a.has(c)&&c.y-h.y>7&&Ut(c,h)<115&&!c.bank),f=ZS(h,u,n,d);return f.includes("drop")&&a.delete(d),f.map(c=>({role:c,o:h}))}),l=JS(n,o);o.forEach((h,u)=>h.b=l[u]);for(let[h]of r)eg(t,h,o.filter(u=>u.o===h));return!0}function Dh({tape:t,tasks:e}){let n=t.map(()=>0),i=e.map(()=>0);return(s,r)=>{let a=s.i,o=e[a][i[a]];if(o?.[0]===r.stepN){i[a]++;let[,d,f,c,m,x]=o;s.target=r.bikes[d],s.role=f,s.task=c?{active:!0,phase:c,goal:m==null?null:[m,x]}:null}let l=t[a][n[a]];if(l?.[0]!==r.stepN)return s.intent;n[a]++;let[,h,u]=l;return{steer:h,gas:!!(u&1),brake:!!(u&2),boost:!!(u&4),jump:!!(u&8)}}}var{abs:nn,sign:La,min:hd,max:ng,hypot:rg,sin:ig,cos:sg,atan2:QS}=Math,ew=(t,e)=>t.f.x*e.dz-t.f.z*e.dx,hs=(t,e)=>rg(t.x-e.x,t.z-e.z),Zo=(t,e)=>t.f.x*(e.x-t.x)+t.f.z*(e.z-t.z);function Uh(t){if(t.bank||t.y<-.1||t.y>6||t.deck.road)return null;let e=bt(t.x,t.z);if(e<15||e>119)return null;let n=ks(t.x,t.z),i=qt(n),s=ew(t,i);return nn(s)<.77?null:{s:n,d:e,p:i,dir:La(s)}}function Nh(t,e,n){let i=2*ft+wa*(1-n/At),s=t.s-t.p.q*vn,r=t.p.q*i+hd(2*ft,s)+ng(0,s-2*ft)*(1-n/At),a=Sa(r+e*t.dir,4*i),o=a%i,l=Math.floor(a/i)*vn+hd(o,2*ft)+ng(0,o-2*ft)/(1-n/At),h=qt(l);return{x:h.x+h.dx*n,z:h.z+h.dz*n}}var ud=(t,e,n=0,i=0)=>t.point(e===1?n:yr-n,i),ag=(t,e)=>e.dir===1?e.road.s(t.x,t.z):yr-e.road.s(t.x,t.z);function og(t,e,n,i){let s=e.runner;if(s?.alive&&s.shortcut){let u=s.shortcut;if(ag(s,u)>=0||u.enemy.alive&&Uh(u.enemy)&&(!(e.order>t.time)||i===u.enemy))return;s.shortcut=null}if(e.runner=null,n.length<2||!i||!t.district)return;let r=Uh(i);if(!r||r.p.bend||r.d>95||!n.some(u=>u!==s&&hs(u,i)<110&&u.f.dot(i.f)>.68))return;let o=1/0,l=null,h;for(let u of v0)for(let d of[-1,1]){let f=ud(u,d),c=ud(u,-d),m=Zo(i,f);if(m>175||m<-208||hs(i,f)>231)continue;let x=d===1?u.sx:0,g=d===1?0:u.sz;if(x*i.f.x+g*i.f.z<.87)continue;let v=(2*(ft-y0)+Math.PI*.5*(At-r.d)+m)/ne(i.speed,38,53);for(let y of n){if(!y.i&&!t.autopilot||y.air||y.bank||y.deck.road||t.time<y.noCutUntil)continue;let _=bt(y.x,y.z),M=Zo(y,f);if(_<52||_>104||M<36||M>200||y.f.dot(i.f)<.84)continue;let E=hs(y,f);if(E>218||E-M>28)continue;let A=0;for(let S of t.bikes){if(!S.alive||S===y||hs(y,S)>52)continue;let I=bt(S.x,S.z);I>_+1&&I<101&&Zo(y,S)>-7&&A++}let C=v-(E+yr+38)/ne(y.speed,41,52);if(C<.45||A>1)continue;let w=A*48+(100-_)*1.6+nn(C-2.7)*6-(y.elite?5:0);w<o&&(o=w,l=y,h={road:u,dir:d,enemy:i,issued:t.time,gain:C,exit:c,offset:ne((_-84)*.45,-8,8)*d})}}l&&(e.runner=l,l.shortcut=h,l.plan=null,l.counter=null)}function Er(t,e,n=!1,i=!1){let s=e.x-t.x,r=e.z-t.z,a=QS(s*sg(t.yaw)+r*ig(t.yaw),s*ig(t.yaw)-r*sg(t.yaw));return{steer:ne(a*1.98-t.turn*.16,-1,1),gas:!i,boost:n&&nn(a)<.45}}function cd(t,e){t.shortcut=null,t.noCutUntil=e.time+3,t.squad.runner===t&&(t.squad.runner=null)}function tw(t,e){let n=t.shortcut;if(!n)return null;let i=ag(t,n),s=n.road.w(t.x,t.z);if(t.bank||t.y<-.01||e.time-n.issued>21||!n.arrived&&i>20&&i<yr-10&&nn(s)>Rn+5)return cd(t,e),null;if(!n.arrived&&i<yr-1){let l=i<-46?-24:i<-19?4:i+41;return Er(t,ud(n.road,n.dir,l,n.offset),i>16&&i<yr-95&&n.gain<2&&(t.boost||t.energy>.54))}n.arrived=!0;let r=1/0,a=null,o;for(let l of e.bikes){if(!l.alive||l.team===t.team||l.bank||l.deck.road||l.y>5)continue;let h=Uh(l);if(!h)continue;let u=n.dir===1?-l.f.z*n.road.sz:-l.f.x*n.road.sx,d=hs(t,l);if(u<.43||d>350||Zo(l,t)<-25)continue;let f=t.squad.some(m=>m.alive&&m!==t&&hs(m,l)<58&&m.f.dot(l.f)>.6),c=d-(f?80:0)-(n.enemy===l?28:0)-(t.squad.target===l?22:0);c<r&&(r=c,a=l,o=h)}if(a){n.enemy=a;let l=hs(t,a);if(l<49){let u=La(bt(t.x,t.z)-o.d)||1,d=Nh(o,ne(l*.52+5,9,26),ne(o.d-u*13,23,95));return cd(t,e),t.intercept=a,t.interceptPoint=d,t.interceptUntil=e.time+hd(.77,l/45),Er(t,d,!0)}let h=ne(o.d+15,31,96);return Er(t,Nh(o,ne(l*.52+12,14,145),h))}return cd(t,e),null}function lg(t,e){if(!e.district)return null;if(t.shortcut){let x=tw(t,e);if(x)return x}if(t.bank||t.air)return null;if(t.deck.road){let x=t.deck.road,g=La(t.f.x*x.dx+t.f.z*x.dz)||1,p=x.s(t.x,t.z);return Er(t,x.point(p+43*g,ne(x.w(t.x,t.z),-10,10)),t.boost||t.energy>.65)}if(t.role==="duel")return null;let n=Uh(t);if(!n)return null;if(t.interceptUntil>e.time&&t.intercept?.alive)return Er(t,t.interceptPoint,!0);let i=null,s=1/0,r=0,a=0,o=0,{d:l,dir:h,p:u}=n;for(let x of e.bikes){if(!x.alive||t===x||x.bank||nn(x.y-t.y)>4)continue;let g=x.x-t.x,p=x.z-t.z;if(rg(g,p)>155||x.f.dot(t.f)<.56||(o++,x.team===t.team))continue;let y=(g*u.dz-p*u.dx)*h,_=bt(x.x,x.z)-l,M=nn(y-5)*.51+nn(_)-(x===t.target?t.squad.order>e.time?36:6:0);M<s&&(s=M,i=x,r=y,a=_)}if(!i&&!(o&&t.squad.runner?.alive))return t.paceStart=null,null;if(t.squad.order>e.time&&t.target?.alive&&t.target!==i||t.distance<t.attackThrough)return null;(t.paceStart==null||t.distance-t.lastAlong>130)&&(t.paceStart=t.distance),t.lastAlong=t.distance;let d=ne(195+o*173+80*t.style,210,1370);if(t.distance-t.paceStart>d&&!u.bend&&!t.squad.runner?.alive)return t.paceStart=null,t.attackThrough=t.distance+ne(760-52*o,320,680),null;let f=ne(l,29,84),c=!1,m=!1;if(i){let x=nn(r)<24&&nn(a)<26,g=t.squad.some(_=>_!==t&&_.alive&&nn(_.y-t.y)<3&&hs(_,i)<37&&_.f.dot(t.f)>.81&&(bt(_.x,_.z)-bt(i.x,i.z))*a>0),p=g?3.35:5.25,v=La(a||t.style)*(nn(a)-p);if(f=ne(l+ne(v,-3.3,3.3),29,84),c=r>13&&(nn(a)>3||r>39),x&&nn(a)<2.9&&(f=ne(l-La(a||1)*4.5,26,86)),x&&i.boost&&r>0&&(c=!0),t.role==="evade"&&nn(a)<7&&r>-12&&(c=!0),r<-6&&r>-19&&nn(a)<11&&nn(a)>2.7&&(g||t.elite||t.role==="cross")&&!u.bend&&!t.squad.some(M=>M!==t&&M.alive&&hs(M,t)<28&&Zo(t,M)<6&&(bt(M.x,M.z)-l)*a>0&&nn(bt(M.x,M.z)-l)<nn(a)+3)){let M=Nh(n,19,ne(l+a+La(a)*5,22,88));return Er(t,M,!0)}r<-28&&i.speed<39&&l>36&&(m=!0)}return Er(t,Nh(n,u.bend?29:38,f),c,m)}var cg=()=>{};function hg(t){t.alive=!1}function ug(t,e,n,i){let s={...t,p:t.p.clone(),u:new te,r:t.r.clone(),f:t.f.clone(),parts:null,flare:null,simulation:t},r=1/60;for(let a=0;a<i;a++){if(a===9&&n.brake&&(n={...n,brake:!1}),n.hook&&a===Math.ceil(n.hook*60)&&(n={steer:-n.steer,gas:!0,brake:!0}),Ia(s,r,n,cg,hg),!s.alive)return a;let o=e.grid.get(cs(s.x,s.z));if(o&&Xo(s,null,r,cg,hg,o),!s.alive)return a}return 1/0}function fg(t,e,n,i,s){if(t.bank||t.lookAgain>e.time&&!n.jump&&!n.hook)return n;t.lookAgain=e.time+.064;let r=n.jump?68:t.air?47:35,a=ug(t,e,n,r);if(a===1/0||a>31&&!n.jump)return n;let o=a,l=n,h=!t.air&&t.jumpLock<=0&&t.energy>=.32;for(let u of[n.steer,0,-1,1,-.53,.53]){for(let d=0;d<4;d++){if(d===2&&!h||d===3&&!Mr(t)||d===1&&t.brakeTime>.15)continue;let f={steer:u,gas:!0,brake:d===1,jump:d===2,boost:d===3},c=s(t,e,f,i);if(c.at<.15&&a>14)continue;let m=ug(t,e,f,f.jump?64:38),x=(m===1/0?54:m)-Math.min(11,c.cost*.18)-Math.abs(n.steer-u)*2-(f.jump?4:0)-(f.brake?1:0);if(x>o&&(o=x,l=f),x>53)break}if(o>53)break}return l!==n&&(t.counter=null,t.escapeUntil=e.time+.098,t.escapes=(t.escapes||0)+1),l}var{abs:zh,cos:fd,sin:dd,max:nw,min:dg}=Math,Ln=.05,pg=21;function pd(t){let e=[];for(let n of[t.turn,0,-1,1,-.65,.65]){let i=t.x,s=t.z,r=t.yaw,a=t.speed,o=t.turn,l=[];for(let h=1;h<=pg;h++){let u=zh(n)===.65&&h<=4;a=Sr(a,u,t.boost&&h<10,!0,Ln),o+=(n-o)*(o*n<0?.53:.39),r+=o*ti(a,!1,u?h*Ln:0)*Ln;let d=dd(r),f=-fd(r);i+=d*Ln*a,s+=f*Ln*a,l.push({x:i+d*1.25,z:s+f*1.25,dx:d,dz:f})}e.push(l)}return e}function md(t,e,n){let i=t.x,s=t.z,r=t.yaw,a=t.turn,o=t.speed,l=i-1.62*dd(r),h=s+1.62*fd(r),u=0,d=0;for(let f=0;f<15;f++){let c=e.hook?(f+1)*Ln>=e.hook&&(f+1)*Ln<e.hook+.13:e.brake&&f<4;o=Sr(o,c,e.boost,e.gas,Ln);let m=e.hook?(f+1)*Ln<e.hook?e.steer:(f+1)*Ln<2*e.hook+.06?-e.steer:0:f<9?e.steer:0;a+=(m-a)*(a*m<0?.53:.39),r+=a*ti(o,!1,c?(f+1)*Ln:0)*Ln;let x=dd(r),g=-fd(r);i+=x*Ln*o,s+=g*Ln*o;let p=i-1.62*x,v=s-1.62*g,y=p-l,_=v-h,M=1/(y*y+_*_);for(let E=0;E<n.length;E++){if(d>>E&1)continue;let A=n[E];for(let C=f+1;C<pg;C++){let w=A[C],S=w.x-l,I=w.z-h;if(zh(S)>4.4||zh(I)>4.4)continue;let L=nw(0,dg(1,(S*y+I*_)*M));if((S-L*y)**2+(I-L*_)**2>1.82)continue;let U=zh(x*w.dz-g*w.dx);if(!(U<.48)){u+=(1.31-C*.04)*(E===0?1.7:1)*dg(1,U*1.28)*(C-f<6?1.3:1),d|=1<<E;break}}}l=p,h=v}return u}var{abs:Ar,sin:us,cos:Hs,hypot:iw,min:sw,max:mg,sign:gd,atan2:rw}=Math;function Fh(t,e,n,i,s){if(t.bank){let u=qt(t.bank.s+(t.speed*e+s)*t.bank.dir),d=ne(12+i*t.bank.dir,10,26);return[u.x+d*u.dx,u.z+d*u.dz]}let r=sw(e,.83),a=n*r*.5,o=t.speed*r*(Ar(a)<.001?1:us(a)/a),l=t.yaw+2*a,h=t.speed*(e-r)+s;return[t.x+o*us(t.yaw+a)+h*us(l)+i*Hs(l),t.z-o*Hs(t.yaw+a)-h*Hs(l)+i*us(l)]}function xd(t,e,n,i,s,r){let a=n.time,o=a-(n.duelSince||0),l=Mr(t),h=Hs(e.yaw-t.yaw),u=Ar(s),d=e.jumpLock>1.25,f=gd(s)||(t.style>0?1:-1),c=Ar(t.y-e.y)<4;t.curve=.53*(t.curve||0)+.47*e.turn*ti(e.speed,e.air,e.brakeTime);let m=Ar(t.curve)>.32?t.curve*.84:0;if(t.push&&h>.55&&Ar(i)<44&&u<28&&!t.air){let w=-gd(t.x*Hs(t.yaw)+t.z*us(t.yaw)),S=bt(t.x,t.z)<61;if(!t.gambit||t.gambit.recover<a){let I=S?w:i<0?f:-f;t.gambit={goal:Fh(e,0,m,I*54,i-12),slow:!0,until:a+.86,recover:a+1.9}}if(a<t.gambit.until)return t.gambit}if(t.slash?.until>a&&c)return t.slash;if(c&&h>.42&&i>4&&i<30&&u<19&&!t.air){let w=Fh(e,0,m,-f*18,i-4);return t.slash={goal:w,slow:i>7||u<9,until:a+.43},t.slash}if(c&&i>4.8&&i<29&&u<17&&h>-.35&&(h>.64||s*us(t.yaw-e.yaw)<0)&&!t.air){let w=ne(u/32+.14,.22,.59),S=Fh(e,w,m,-f*13,6);return t.slash={goal:S,boost:l&&i<14,until:a+w*.88},t.slash}let x=i<3&&h>.42,g=x&&u<21,p=x?f*(d?4.8:7.3):0;x&&m&&u>8&&(p=gd(m)*5.5),h<-.6&&u<18&&(p=f*(3.4+1.25*t.style));let v=g||r>45&&h>-.35||d&&r<67,y=l&&v,_=mg(32,(y?57:45)*.76+t.speed*.24),M=(d?5:9)+t.style*2,E,A=1/0;for(let w=1;w<=16;w++){let S=w*.125,I=Fh(e,S,m,p,M),L=I[0]-t.x,U=I[1]-t.z,P=Ar(rw(L*Hs(t.yaw)+U*us(t.yaw),L*us(t.yaw)-U*Hs(t.yaw))),Y=iw(L,U)/_+.14*P*P,V=Ar(Y-S)+.105*S+mg(0,9-bt(I[0],I[1]))*.053;V<A&&(A=V,E=I)}if(r>54){let w=Gt-(o>9?44:27);if(E=E.map(S=>ne(S,-w,w)),o>8&&!g){let S=(Math.floor(o/4+t.style)%2?1:-1)*12;E[0]+=Hs(e.yaw)*S,E[1]+=us(e.yaw)*S}}let C=c&&i>3&&i<18&&u>7&&u<21&&h>.7&&t.speed>e.speed+6;return{goal:E,boost:y,slow:C}}var Gn=H,vt=(t,e,n)=>Math.max(e,Math.min(t,n)),fs=(t,e)=>(t%e+e)%e,ds=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),xg=Math.PI*2,Ua=15,Gs=156,yd=2,aw=new Gn(0,1,0),ow=[[0,0,180],[0,0,73],[0,0,-80],[25,3,-170],[117,15,-237],[234,26,-234],[319,34,-164],[336,32,-60],[267,34,8],[143,38,12],[0,34,0],[-132,24,16],[-238,15,104],[-246,6,210],[-174,1,279],[-92,-3,255],[-83,-5,166],[-139,-5,63],[-205,3,-62],[-200,16,-172],[-287,31,-218],[-393,42,-153],[-410,49,-6],[-349,54,149],[-360,59,277],[-305,62,381],[-173,58,427],[-32,44,378],[2,21,293]],Oh=new Co(ow.map(t=>new Gn(...t)),!0);Oh.arcLengthDivisions=6e3;Oh.updateArcLengths();var un=Oh.getLength(),Da=Math.round(un/2),vd=un/Da,$o=t=>Oh.getPointAt(fs(t,Da)/Da),gg=Array.from({length:Da},(t,e)=>{let n=$o(e),i=$o(e+1).sub($o(e-1)).normalize(),s=i.clone().cross(aw).normalize(),r=$o(e+5).add($o(e-5)).addScaledVector(n,-2).dot(s)/(25*vd*vd),a=vt(r*17,-.26,.26);return s.applyAxisAngle(i,a),{p:n,f:i,r:s,u:s.clone().cross(i).normalize(),k:r}});function Bh(t){let e=fs(t,un)/vd,n=Math.floor(e)%Da,i=gg[n],s=gg[(n+1)%Da];return e%=1,{p:i.p.clone().lerp(s.p,e),f:i.f.clone().lerp(s.f,e).normalize(),r:i.r.clone().lerp(s.r,e).normalize(),u:i.u.clone().lerp(s.u,e).normalize(),k:i.k+(s.k-i.k)*e}}var vg=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i),lw=Array.from({length:15},(t,e)=>({s:64+un*e/15,x:[0,7,-6,-8,5,8,0,-7,7,-5,0,6,-6,5,-4][e],jump:e==3||e==10}));function _d(t){return lw[fs(Math.round((fs(t,un)-64)*15/un),15)]}var Jo=[],Md=3.25,cw=6,hw=13;function xi(t,e,n,i,s,r,a="",o=r){let l=n-e,h=s-i,u=(c,m)=>a==="x"?(c-e)/l:a==="z"?(m-i)/h:0;function d(c,m){let x=vt(u(c,m),0,1);return r+(o-r)*x*x*(3-2*x)}let f={code:t,x0:e,x1:n,z0:i,z1:s,h:r,end:o,axis:a,height:d,sample:u,contains:(c,m)=>c>=e-1e-5&&c<=n+1e-5&&m>=i-1e-5&&m<=s+1e-5,up(c,m){let x=vt(u(c,m),0,1),g=6*x*(1-x)*(r-o);return new Gn(a==="x"?g/l:0,1,a==="z"?g/h:0).normalize()}};return Jo.push(f),f}var yg=xi("BASE",-Gs,Gs,-Gs,Gs,0);for(let t of[-43,43])xi("LINK",-90,90,t-16,t+16,13),xi("R1",-135,-90,t-16,t+16,0,"x",13),xi("R1",90,135,t-16,t+16,13,"x",0);xi("WEST",-90,-58,-27,27,13);xi("EAST",58,90,-27,27,13);xi("R2",-58,-20,-14,14,13,"x",26);xi("R2",20,58,-14,14,26,"x",13);xi("CROWN",-20,20,-76,76,26);xi("R3",-20,20,76,138,26,"z",0);xi("R3",-20,20,-138,-76,0,"z",26);function Ko(t,e,n){let i=yg,s=0;for(let r=1;r<Jo.length;r++){let a=Jo[r];if(!a.contains(t,e))continue;let o=a.height(t,e);o>s&&o<=n&&(i=a,s=o)}return i}function Sd(t,e,n){for(let i of Jo){if(!i.axis||!i.contains(t,e))continue;let s=i.height(t,e)-n;if(s>.6&&s<3.36)return i}return null}function _g(t,e=[0,150,0,0]){let[n,i,s,r=0]=e;Object.assign(t,{x:n,z:i,yaw:s,y:r,deck:yg,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,decision:0,top:0,plan:null,climbs:0}),jo(t)}function jo(t){let e=t.air?new Gn(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.r.crossVectors(t.f,t.u).normalize()}function uw(t,e,n){let i=t.deck,s=t.y,r=Ko(t.x,t.z,s+(t.air?.015:.56)),a=r.height(t.x,t.z);if(!t.air&&a<s-.58&&(t.air=!0,t.vy=vt(t.vy,-7,8)),t.air){t.vy-=26*e,t.y+=e*t.vy;for(let o of Jo){if(!o.axis||!o.contains(t.x,t.z))continue;let l=o.height(t.x,t.z),h=o.height(t.p.x,t.p.z);l>=t.y&&l>=a&&s>=h-.001&&o.contains(t.p.x,t.p.z)?(r=o,a=l,t.vy=Math.min(t.vy,0)):s<=h-3.36&&l-t.y<3.36&&o.contains(t.p.x,t.p.z)&&(t.y=Math.max(a,l-3.36),t.vy=-Math.abs(t.vy)*.28,t.impact=.18)}t.y<=a+.001&&t.vy<=0&&(t.landing=vt(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land"))}t.air||(t.y=a,t.vy=(a-s)/e,t.deck=r,i!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.y,t.top),t.h=t.air?t.y-a:0,t.vh=t.air?t.vy:0}var wd=(t,e)=>Math.floor(t/7)+64*Math.floor(e/7);function Mg(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>hw||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function fw(t,e,n){let i=t.trail,s=t.p.clone();s.addScaledVector(t.f,-1.62),s.age=e,s.d=t.distance;let r=i.length<2||i[i.length-2].distanceToSquared(s)>1.21;if(r?i.push(s):i[i.length-1]=s,Mg(t,e),i.length<2||!n)return;let a=i[i.length-2];if(r){a.rider=t;for(let o=Math.floor((a.x-5.8)/7);o<=Math.floor((a.x+5.8)/7);o++)for(let l=Math.floor((a.z-5.8)/7);l<=Math.floor((a.z+5.8)/7);l++){let h=o+64*l,u=n.get(h);u||(u=[],n.set(h,u)),u.push(a)}}a.to=s,a.dx=s.x-a.x,a.dz=s.z-a.z,a.inv=1/(a.dx*a.dx+a.dz*a.dz+1e-6)}var dw=t=>vt(.43+t*.16,.43,1);function Sg(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}function pw(t,e,n,i,s,r){if(!t.alive)return;let a=e?.trail,o=Math.sin(t.yaw),l=-Math.cos(t.yaw),h=null,u=0;for(let p=r?r.length:a.length-1;p>0;p--){let v=r?r[p-1]:a[p-1],y=r?v.to:a[p];if(r&&(e=v.rider,a=e.trail,!a.length||v.age<a[0].age)||e===t&&t.distance-v.d<5.4||Math.abs(t.x-v.x)>6||Math.abs(t.z-v.z)>6)continue;let _=y.x-v.x,M=y.z-v.z,E=_*_+M*M;if(E<1e-7)continue;let A=Math.sqrt(E);for(let C of[1.32,.66,0,-.66,-1.32]){let w=t.x+C*o-v.x,S=t.z+C*l-v.z,I=vt((w*_+S*M)/E,0,1),L=w-I*_,U=S-I*M,P=v.y+(y.y-v.y)*I,Y=t.y+C*t.f.y,V=a[a.length-1].d-v.d-(y.d-v.d)*I;if(Y>P+Md*dw(V)-.06||Y+1.86<P+.08)continue;let O=Math.hypot(L,U);O<3.1&&e!==t&&(t.near=!0),O<4.5&&(!t.shine||O<t.shine.d)&&(t.shine={d:O,owner:e,at:new Gn(v.x+_*I,P+1.35,v.z+M*I)});let z=.535-O;if(z<=u)continue;let Z=-M/A,re=_/A;Z*L+re*U<0&&(Z=-Z,re=-re),(I===0&&v===a[0]||I===1&&y===a[a.length-1])&&O>.001&&Math.abs(o*Z+l*re)>.535&&(Z=L/O,re=U/O);let oe=-(o*Z+l*re);u=z,h={owner:e,y:P,age:v.age+(y.age-v.age)*I,nx:Z,nz:re,into:oe,x:v.x+_*I,z:v.z+M*I}}}if(!h)return;e=h.owner;let{nx:d,nz:f,into:c,x:m,z:x}=h;if(e.flare={at:new Gn(m,t.y+.68,x),remaining:.44},c>.535&&c*t.speed>7.5){t.strike={...h,owner:e.i},s(t,e);return}let g=Math.max(0,c)*1.09;g>0&&(t.yaw=Math.atan2(o+d*g,-l-f*g),t.turn*=.24,t.speed*=Math.max(.63,Math.sqrt(Math.max(0,1-c*c))*.996)),t.x+=d*(u+.032),t.z+=f*(u+.032),t.grind=.22,t.near=!0,t.spark=new Gn(m,t.y+.68,x),t.cool<=0&&(t.cool=.18,i(t.i?"":"\u4FA7\u64E6  \xB7  \u6ED1\u79BB","graze",t)),jo(t)}function mw(t,e,n){let i=t.x-e.x,s=t.z-e.z;if(Math.abs(t.y-e.y)>1.78||Math.hypot(i,s)>4)return;let r=1.07,a,o;for(let h of[-1.17,0,1.17])for(let u of[-1.17,0,1.17]){let d=i+h*t.f.x-u*e.f.x,f=s+h*t.f.z-u*e.f.z,c=Math.hypot(d,f);c<r&&(r=c,a=c?d/c:1,o=c?f/c:0)}if(r>=1.07)return;let l=Math.max(0,((e.f.x*e.speed-t.f.x*t.speed)*a+(e.f.z*e.speed-t.f.z*t.speed)*o)*.56);for(let[h,u]of[[t,1],[e,-1]]){h.x+=u*a*(1.08-r)*.5,h.z+=u*o*(1.08-r)*.5;let d=h.f.x*h.speed+a*u*l,f=h.f.z*h.speed+o*u*l,c=Math.atan2(d*h.r.x+f*h.r.z,d*h.f.x+f*h.f.z);h.yaw+=vt(c,-.21,.21),h.speed=Math.max(5,Math.min(h.speed+2,Math.hypot(d,f))),h.cool<=0&&l>2&&(n(h.i?"":"\u8F66\u8EAB\u78B0\u649E","hit",h),h.cool=.37,h.impact=.22),jo(h)}}function wg(t,e,n,i){for(let s of t.bikes){if(!s.alive){Mg(s,t.time);continue}s.near=!1,s.shine=null;for(let a of t.bikes)a.alive&&s.i<a.i&&mw(s,a,n);let r=t.grid.get(wd(s.x,s.z));r&&pw(s,null,e,n,i,r),s.alive&&(jo(s),fw(s,t.time,t.grid))}}function Vh(t,e,n,i,s){if(t.cool=Math.max(0,t.cool-e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=cw,t.energy-=.32;let l=t.y>=7&&!t.deck.axis&&Ko(t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?"\u98DE\u964D":"\u8DC3\u5347","pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=vt(t.energy+e*(t.boost?-.34:.088),0,1);let r=n.steer||0;t.turn=ds(t.turn,r,t.turn*r<0?15:10,e);let a=n.brake?12:t.boost?42:n.gas?33:22;t.speed=ds(t.speed,a,t.braking?5.8:t.boost?3.5:1.75,e),t.yaw+=e*t.turn*(t.air?.62:n.brake?3.1:t.boost?1.52:2.08),t.lean=ds(t.lean,t.turn*(t.air?.29:.81),9,e);let o=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*o,t.z-=Math.cos(t.yaw)*o,t.roll+=e*t.speed,t.distance+=e*t.speed,uw(t,e,i),jo(t),Math.max(Math.abs(t.x),Math.abs(t.z))>Gs-.54){s(t);return}if(!t.air&&Sd(t.x,t.z,t.y)){s(t,null,"\u649E\u4E0A\u5761\u9053\u4FA7\u58C1");return}}var Tg=()=>{};function Qo(t,e,n){let i={...t,p:t.p.clone(),f:t.f.clone(),u:t.u.clone(),r:t.r.clone(),bank:t.bank?{...t.bank}:null,parts:null,flare:null,simulation:t,shortcut:t.shortcut?{...t.shortcut}:null,climb:t.climb?{...t.climb}:null},s=e.classic?Vh:Ia,r=[];function a(){let m=i.p.clone().set(i.x,i.y,i.z);n&&(m.right=i.r.clone(),m.up=i.u.clone()),r.push(m)}a();let o={...t.intent},l,h;n&&(i.squad=Object.assign([],t.squad),i.squad[i.squad.indexOf(t)]=i,l={...e,me:i,autopilot:!0,bikes:e.bikes.map(m=>m===t?i:m)},t.target?.alive&&(h=Qo(t.target,e),i.target={...t.target,p:t.target.p.clone()},l.bikes[i.target.i]=i.target),i.plan=null,i.decision=0);let u=t.task?.active&&t.task.goal,d=u&&["shadow","overtake","squeeze","cover","backstop","wait"].includes(t.task.phase),f=()=>{i.alive=!1},c=1/60;for(let m=0;m<120&&i.alive;m++){if(i.clock=e.time+m*c,n&&m%12===0){if(l.time=i.clock,h){let x=h[Math.min(m/2,h.length-1)],g=l.bikes[t.target.i];g.p.copy(x),g.x=x.x,g.y=x.y,g.z=x.z,d&&(i.task={...t.task,goal:[u[0]+x.x-t.target.x,u[1]+x.z-t.target.z]})}o={...n(i,l)}}else if(m>0&&(o.jump=!1),m%12===10&&(o.brake=!1),!n&&m>=21&&!i.bank&&(o.steer=0,u)){let x=u[0]-i.x,g=u[1]-i.z,p=x*Math.sin(i.yaw)-g*Math.cos(i.yaw);p>4&&(o.steer=ne(1.94*Math.atan2(x*Math.cos(i.yaw)+g*Math.sin(i.yaw),p)-i.turn*.16,-1,1))}if(s(i,c,o,Tg,f),!e.classic&&i.alive){let x=e.grid.get(cs(i.x,i.z));x&&Xo(i,null,c,Tg,f,x.filter(g=>i.clock-g.age<=ni))}i.alive&&m%2===1&&a()}return r}var{abs:xe,sin:Na,cos:za,hypot:Ii,min:Ws,max:fn,sign:Ri,atan2:gw}=Math,xw=(t,e,n)=>gw((e-t.x)*za(t.yaw)+(n-t.z)*Na(t.yaw),(e-t.x)*Na(t.yaw)-(n-t.z)*za(t.yaw));function Gh(t){if(t.air)return null;for(let e of Oo){if(!e.up||xe(e.y-t.y)>1)continue;let n=e.x-t.x,i=e.z-t.z,s=n*e.fx+i*e.fz,r=xe(n*e.fz-i*e.fx);if(s>-2&&s<70&&r<12&&t.f.x*e.fx+t.f.z*e.fz>.88)return e}return null}var Eg=[0,1,2,1,2,1,0,2,1,0,1,2],vw=[[0,0],...[0,1,2,3].map(t=>is(t,(Kt.x0+Kt.x1)/2,-(Kt.near+Kt.far)/2))];function yw(t,e){let n=t.deck;if(n.road||n.h<1)return null;let i=1/0,s=null;for(let[r,a]of[[n.x0-16,e.z],[n.x1+16,e.z],[e.x,n.z0-16],[e.x,n.z1+16],...vw]){if(ls(t,r,a,t.y+.1).height(r,a)>t.y-4)continue;let o=Ii(r-t.x,a-t.z)+Ii(r-e.x,a-e.z)*.7;o<i&&(i=o,s=[r,a])}return s}function Cg(t,e){t.climb=null,t.climbAfter=e.time+ni,t.perchAt=e.time+12}function Ag(t,e,n){if(n.time<t.climbAfter)return null;let i=t.climb;if(i&&(xe(i.m.y-t.y)>1||n.time-i.seen>1.6)&&(i=t.climb=null),!i){let f=1/0,c=null;for(let g of Oo){if(!g.up||xe(g.y-t.y)>1)continue;let p=Ii(g.x-t.x,g.z-t.z)+Ii(g.x-e.x,g.z-e.z)*.6;p<f&&(f=p,c=g)}if(!c)return null;let m=ne(t.f.x*c.fx+t.f.z*c.fz,0,1),x=45+55*(1-m);i=t.climb={m:c,x:ne(c.x-c.fx*x,-440,440),z:ne(c.z-c.fz*x,-440,440),best:1/0,lined:!1}}i.seen=n.time;let s=i.m,r=s.x-t.x,a=s.z-t.z,o=r*s.fx+a*s.fz,l=xe(r*s.fz-a*s.fx),h=Ii(i.x-t.x,i.z-t.z),u=t.speed/ti(t.speed,!1,0);!i.lined&&o>15&&(h<fn(22,u+5)||l<10&&t.f.x*s.fx+t.f.z*s.fz>.5)&&(i.lined=!0,i.best=1/0);let d=i.lined?Ii(r,a):h;return d<i.best-5&&(i.best=d,i.progressAt=n.time),n.time-i.progressAt>1.8||i.lined&&o<-4?(Cg(t,n),null):i.lined?[s.x+s.fx*60,s.z+s.fz*60]:[i.x,i.z]}function _w(t,e){if(!t.district||t.bank||t.air||t.deck.axis||!t.target?.alive)return!1;if(t.task?.active||Ut(t,t.target)<85)return t.regroupUntil=0,!1;if(e.time<t.regroupUntil)return!0;if(e.time<t.nextLoopCheck||t.trail.length<2)return!1;t.nextLoopCheck=e.time+.25;let n=t.trail.find(i=>e.time-i.age<=4.5);return!n||t.distance-n.d<145||xe(n.y-t.y)>5||Ii(n.x-t.x,n.z-t.z)>(t.distance-n.d)*.24||e.bikes.some(i=>i.alive&&t.team!==i.team&&Ut(t,i)<55)?!1:(Cg(t,e),t.regroupUntil=e.time+2.8,t.counter=t.cut=null,!0)}function Rg(t){return t.district?!t.air&&(!!t.deck.axis&&t.f.y>0||!!Gh(t)):t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:xe(t.x)>135&&xe(xe(t.z)-43)<15&&t.x*t.f.x<-85||xe(t.z)>138&&xe(t.x)<18&&t.z*t.f.z<-85}var Hh=(t,e,n,i)=>rd(t,e,n,i)<i+3;function Ig(t){let e=t.me,n=e.squad;if(t.broadcast||t.mode!==0||!t.district||t.over||!e.alive||t.left<=2)return;let i=n.commandUntil>t.time&&n.target?.alive;if(!i){let r=1/0;for(let a of t.bikes){if(!a.alive||e.team===a.team)continue;let o=Ut(e,a)+.65*xe(Bt(e,a))+fn(0,-Wt(e,a))*1.4;o<r&&(r=o,n.target=a)}}let s=i&&!(n.order>t.time);n.askAt=t.time,n.replan=n.commandUntil=t.time+5,n.order=s?n.commandUntil:0;for(let r of n)r.decision=0,r.counter=null;return Ed(t,n),s?"\u96C6\u4E2D\u56F4\u5835":"\u534F\u540C\u5206\u5DE5"}function Ed(t,e){let n=t.bikes.filter(i=>i.alive);if(n.length===2&&n[0].team!==n[1].team){t.duelSince??(t.duelSince=t.time);for(let i=0;i<2;i++){let s=n[i];s.task&&(s.counter=null),s.task=null,s.shortcut=null,s.squad.runner=null,s.target=n[1-i],s.role!=="duel"&&(s.decision=0),s.squad.target=s.target,s.role="duel"}return}for(let i of t.squads){let l=function(h,u){let d=1/0,f;for(let c of o){let m=u(c)-(c.previous===h?23:0);m<d&&(d=m,f=c)}return f&&(f.role=h,o.splice(o.indexOf(f),1)),f};if(e&&e!==i)continue;let s=i.filter(h=>h.alive),r=n.filter(h=>h.team!==i[0].team);if(!s.length||!r.length)continue;if(!i.target?.alive||t.time>=i.replan){i.order=i.commandUntil=0;let h=1/0;for(let u of r){let d=s.map(c=>Ut(c,u)).sort((c,m)=>c-m),f=d[0]+(d[1]||0)*.62+r.filter(c=>c!==u&&c.team===u.team&&Ut(c,u)<24).length*8;u===i.target&&(f-=22),f<h&&(h=f,i.target=u)}i.replan=t.time+.85}i.target!==i.struck&&(i.struck=i.target,i.strikeAt=t.time);let a=i.target;og(t,i,s,a);let o=s.filter(h=>!h.shortcut);if(tg(t,i,o,r)){i.runner&&(i.runner.role="runner",i.runner.task=null,i.runner.target=a);continue}for(let h of s)(h.task||h.target!==a)&&(h.decision=0,h.task=null,h.counter=null,h.cut=null),h.target=a,h.previous=h.role,h.role=h.shortcut?"runner":"hunt";if(s.length>1){let h=l("drop",u=>u.y>a.y+6||Rg(u)||u.air&&u.takeoff?.dive?Ut(u,a)-u.y*4:1/0);if(o.length>=2){let u,d=1/0,f=(c,m)=>xe(Wt(a,c)-8)*.88+xe(Bt(a,c)-m*10)+fn(0,-m*Bt(a,c))*.85+(c.previous===(m<0?"left":"right")?-24:0);for(let c of o)for(let m of o)if(c!==m){let x=f(c,-1)+f(m,1);x<d&&(d=x,u=[c,m])}u[0].role="left",u[1].role="right",o=o.filter(c=>!u.includes(c))}o.length&&l("cross",u=>xe(Wt(a,u)-38)+xe(Bt(a,u)))}for(let h of s){if(h.role==="hunt"&&s.length===1&&r.length>1){let u=r.reduce((d,f)=>Ut(d,h)<Ut(f,h)?d:f);r.some(d=>d.team===u.team&&d!==u&&d.alive)&&(h.role="evade"),h.target=u}h.role!==h.previous&&(h.decision=0)}}}function Wh(t,e,n,i,s){let r=t.grid.get(cs(n,i));if(!r)return 1/0;let a=1/0;for(let o of r){if(t.time-o.age>ni||(o.rider===e||o.rider===e.simulation)&&e.distance-o.d<4)continue;let l=n-o.x,h=i-o.z,u=ne((l*o.dx+h*o.dz)*o.inv,0,1),d=s-o.y-(o.to.y-o.y)*u,f=o.normal||o.to.normal;if(f){let c=l-u*o.dx,m=h-u*o.dz,x=d+.95,g=ne(c*f.x+x*f.y+m*f.z,0,cn);a=Ws(a,(c-f.x*g)**2+(m-f.z*g)**2+(x-f.y*g)**2);continue}d>cn||d<-1.84||(a=Ws(a,(l-u*o.dx)**2+(h-u*o.dz)**2))}return a}function Td(t,e,n){let i=fn(24,e.speed),s=Wt(e,t),r=Bt(e,t),a=Ri(r)||1,o=ne((xe(r)-2)/fn(26,t.speed),.1,3);for(let h=0;h<4;h++){let u=ne(i*o+n-s,-70,70);o=ne(Ii(u,r)/fn(29,t.speed),.12,3.8)}let l=i*o+n;return gi(e,l,-a*ne(10-xe(r)*.35,0,9))}function Mw(t,e){let n=t.target||e.me,i=Ut(t,n),s=Wt(n,t),r=Bt(n,t),a=!1,o=!1,l=!1,h=!1,u;if(t.elite&&t.role==="evade")u=gi(t,38,0);else if(t.role==="evade"){let c=1/0,m=1/0,x=1/0;for(let g of e.bikes)if(g.alive&&g.team!==t.team&&xe(g.y-t.y)<4){let p=Wt(t,g),v=Bt(t,g);if(p<-12||p>25)continue;v<0?c=Ws(c,xe(v)):m=Ws(m,v),p>0&&xe(v)<4&&(x=Ws(x,p))}(c<12&&m<12||Ws(c,m)<5.2&&x<21)&&(t.runUntil=e.time+1.25),a=t.runUntil>e.time,x<8&&Ws(c,m)<3&&(a=!1),u=gi(t,38,0),bt(...u)<St+4&&(u=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>1.8){let c=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),m=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-c))))/26,x=xe(r)/Math.max(.055,m),g=xe(Na(t.yaw-n.yaw)),p=x/fn(.54,g);o=t.speed>p+2.4,l=p<36,a=p>46,u=gi(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let c=t.deck;u=c.axis==="x"?[t.f.x>0?c.x1+8:c.x0-8,(c.z0+c.z1)/2]:[(c.x0+c.x1)/2,t.f.z>0?c.z1+8:c.z0-8]}else if(t.role==="drop"&&Rg(t)){let c=t.district&&Gh(t);u=t.district?c?[c.x+c.fx*90,c.z+c.fz*90]:gi(t,40,0):xe(t.x)>135?[Ri(t.x)*71,Ri(t.z)*43]:[0,Ri(t.z)*55]}else if(t.role==="drop"&&t.y>n.y+5){let c=(3.4+Math.sqrt(11.559999999999999+52*fn(0,t.y-n.y-4.4)))/26,m=Td(t,n,25+t.style*3),x=Wt(n,t),g=x/fn(23,n.speed),p=Na(t.yaw-n.yaw),v=xe(p)>.46,y=t.deck;if(!t.air&&g>c+1.48&&!v){if(u=gi(t,34,0),y.road){let _=y.road,M=Ri(t.f.x*_.dx+t.f.z*_.dz)||1,E=_.point(_.s(t.x,t.z)+34*M,ne(_.w(t.x,t.z),-9,9));u=[E.x,E.z]}}else{u=m;let _=t.x+t.f.x*4.85,M=t.z+t.f.z*4.85;!t.air&&ls(t,_,M,t.y+.1).height(_,M)<t.y-5&&(h=xe(r)>14&&xe(r)<64,o=xe(r)<24,a=xe(r)>38)}}else if(t.task?.active)u=t.task.goal,a=t.task.boost,l=t.task.coast,o=t.task.slow,h=!!t.task.jump&&!t.air&&t.jumpLock<=0&&t.energy>=.32;else if(t.role==="duel"){let c=xd(t,n,e,s,r,i);u=c.goal,a=c.boost,o=c.slow}else if(t.role==="left"||t.role==="right"){let c=t.role==="left"?-1:1,m=ne(2.35+fn(0,i-6)*.18,2.4,10.5),x=ne((xe(r)-m)/30+.32,.28,1.8),g=fn(23,n.speed)*x+5;s>g-2&&xe(r)>9&&(g=s+fn(3,18-xe(r)*.3)),u=gi(n,g,m*c),o=s>7&&xe(r)<13&&t.speed>n.speed+3,l=s>5&&xe(r)<14&&n.speed<40,a=s<-7&&i>15}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(u=Td(t,n,15+3*t.style),xe(r)<9&&s>4&&xe(Na(n.yaw-t.yaw))>.48&&(t.cut={goal:gi(t,33,0),until:e.time+.56,target:n})):u=t.cut.goal,a=xe(r)>48&&s<35):(u=Td(t,n,5+3*t.style),a=i>44&&s<0);if(!t.district&&!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let c=Ri(t.x)||1,m=Ri(t.z)||1;xe(t.x)>70?u=xe(t.x)>129&&xe(xe(t.z)-43)<16?[c*71,m*43]:[c*146,m*43]:u=xe(t.z)>129&&xe(t.x)<18?[0,m*66]:[0,m*146]}if(t.elite&&!t.task?.active&&!t.air&&!t.deck.axis&&t.role!=="duel"&&t.role!=="evade"&&xe(t.y-n.y)<3)if(i<50&&(s>3||t.role==="hunt"||t.role==="cross")){let c=xd(t,n,e,s,r,i);u=c.goal,a=c.boost,o=!!c.slow}else s<0&&i>25&&(a=!0);if(t.dropOK=!1,t.district&&!t.air&&!t.deck.axis&&!(e.time<t.regroupUntil)){let c=Math.round(t.y/16);t.perch??(t.perch=Eg[t.i%Eg.length]),t.tier!==void 0&&c<t.tier&&(t.perchAt=e.time+12),t.tier=c;let m=!t.task?.active&&c<t.perch&&e.time>(t.perchAt||0)&&i>45,x=n.y<t.y-8&&Ii(n.x-t.x,n.z-t.z)<50+(t.y-n.y)*1.5;if(m&&n.y<t.y+8&&!x){let g=Gh(t);g?u=[g.x+g.fx*60,g.z+g.fz*60]:u=Ag(t,n,e)||u}else if(n.y>t.y+8&&!(n.air&&n.vy<0)){let g=Gh(t);g?u=[g.x+g.fx*60,g.z+g.fz*60]:u=Ag(t,n,e)||u}else if(n.y<t.y-8&&t.deck.h>1){let g=Ii(n.x-t.x,n.z-t.z),p=t.deck;g<(c===t.perch?30:50)+(t.y-n.y)*1.5?(t.dropOK=!0,t.role!=="drop"&&(u=yw(t,n)||u)):ls(t,n.x,n.z,t.y+.1).height(n.x,n.z)>t.y-1?u=[n.x,n.z]:u=[ne(n.x,p.x0+14,p.x1-14),ne(n.z,p.z0+14,p.z1-14)]}}if(n.bank&&!t.air&&t.y>=0){let c=ne(i/fn(34,t.speed),.28,3.8)*n.speed+24,m=qt(n.bank.s+c*n.bank.dir);u=[m.x+m.dx*5,m.z+m.dz*5],a=i>68,o=l=!1}t.aim=u;let d=xw(t,...u),f=ne(d*1.94-t.turn*.16,-1,1);return!t.air&&xe(d)>1.24&&t.speed>38&&(o=!0),(t.brakeTime>=.165||e.time<t.releaseUntil||t.speed<30)&&(o=!1),a=a&&(t.air||xe(d)<.8),t.brakeTime&&!o&&!t.air&&(l=!1),{steer:f,gas:!l,brake:!!o,boost:a&&!o,jump:h}}var Sw=yn.filter(t=>t.axis);function bg(t,e,n){if(n>17||fn(xe(t),xe(e))<108&&n<8)return!1;for(let i of Sw){if(t<i.x0-1.6||t>i.x1+1.6||e<i.z0-1.6||e>i.z1+1.6)continue;let s=i.height(t,e)-n;if(s>.46&&s<4.6)return!0}return!1}function Dn(t,e,n,i){let s=t.x,r=t.z,a=t.yaw,o=t.speed,l=t.turn,h=t.y,u=n.jump?15.8:t.vy,d=t.air||n.jump,f=.04,c=t.brakeTime,m=t.f.y,x=n.jump?34:t.elite?30:26,g=0,p=!t.district||t.dropOK||t.y<8||t.air;for(let v=1;v<=x;v++){let y=v*f,_=n.hook?y<n.hook?n.steer:y<n.hook*2+.06?-n.steer:0:v<=(n.bend?21:11)?n.steer:0;l+=(_-l)*(_*l<0?.45:.33);let M=n.hook?y>=n.hook&&y<n.hook+.13:n.brake&&c<.18&&v<=5;c=M?c+f:0,o=Sr(o,M,n.boost,n.gas,f),a+=l*ti(o,d,c)*f;let E=Na(a),A=-za(a),C=s,w=r,S=h,I=o*f*(d?1:Math.sqrt(fn(.52,1-m*m)));s+=E*I,r+=A*I;let L=ls(t,s,r,h+(d?.12:1.54)),U=L.height(s,r),P=U>h+.57&&!d&&L.axis&&!L.contains(C,w);d||U<h-1.82?(d=!0,u-=26*f,h+=u*f,u<0&&h<U&&(h=U,d=!1,u=0)):(h=U,m=(h-S)/(f*o),u=ne((h-S)/f,-7,8));let Y=bt(s,r)-St;!p&&h<t.y-4&&(p=!0,g+=10),t.elite&&(!t.district&&v>6&&bg(s+E*4,r+A*4,h)&&(g+=9),Y<28&&v>8&&(g+=(28-Y)*.045));let V=Ws(Wh(e,t,s+E*1.3,r+A*1.3,h),Wh(e,t,(s+C)*.5+E,(r+w)*.5+A,(h+S)*.5));if(V<.89||Y<2.4||P||(t.district?Hh(t,s,r,h)||Hh(t,s+E*1.7,r+A*1.7,h)||Hh(t,s-A*1.2,r+E*1.2,h)||Hh(t,s+A*1.2,r-E*1.2,h):!d&&(id(s,r,h)||bg(s,r,h))))return{cost:g+40+(x+1-v)*7,at:y,wall:V<.89};(Y<7||V<4)&&(g+=.53),!t.elite&&t.role==="duel"&&Y<21&&v>10&&(g+=(21-Y)*.027);for(let O of i){if(xe(O.y-h)>3.1||t.role==="evade"&&t.f.dot(O.f)>.73&&xe(Bt(t,O))>2.05)continue;let z=(s-O.x)*O.f.x+(r-O.z)*O.f.z,Z=xe((s-O.x)*O.f.z-(r-O.z)*O.f.x);if(O.team===t.team&&y<.69&&Z<2.1&&z>O.speed*y+1.6&&z<O.speed*(y+.43)&&xe(E*O.f.z-A*O.f.x)>.46&&(g+=7),!(Z>3.1||z<-2.7)){if(Z<(t.elite?1.7:1.04)&&z<O.speed*y-1.2&&z>0&&y<(t.elite?.76:.67))return{cost:g+42+(x+1-v)*5,at:y,wall:!0};xe(z-O.speed*y)<3.2&&y<.52&&(g+=Z<1.22?11:1.25)}}}return{cost:g,at:1/0}}function Ad(t,e){let n=ww(t,e),i=n.boost&&!n.brake&&Mr(t);return t.boost&&!i&&(t.boostAfter=e.time+(e.time<t.burstUntil?1.2:.6),t.boostRequest=null),!t.boost&&i&&(t.burstUntil=e.time+.3),n.boost&&!i?{...n,boost:!1}:n}function ww(t,e){if(t.bank){let f=t.bank,c=t.target,m=(c?.x??0)-t.x,x=(c?.z??0)-t.z,g=m*f.dx+x*f.dz,p=m*f.tx+x*f.tz,v=f.age>1.1&&g>14&&g<114&&p>0&&xe(p-g)<39,y=qt(f.s+f.dir*t.speed*.36),_=Wh(e,t,y.x,y.z,t.y)<1.9;return v||_||f.age>5.3||f.age>1.7&&p<-40&&!f.bend?(t.plan=null,{gas:!0,steer:f.dir,jump:(_||v&&g>34)&&t.jumpLock<=0&&t.energy>=.32}):{gas:!0,steer:0,boost:t.elite&&(t.boost||t.energy>.68)}}if(!t.air&&t.district&&t.speed>ed&&t.bankLock<=0&&Math.abs(t.y)<.05){let f=bt(t.x,t.z);if(f<34){let c=qt(ks(t.x,t.z)),m=-t.f.x*c.dx-t.f.z*c.dz;if(m>.15&&m<.73&&(t.target?.bank||t.role==="evade"||f<23||t.elite)){let x=Ri(t.f.x*c.dz-t.f.z*c.dx),g=ne((m-.44)*x*2,-.48,.48);if(Wh(e,t,t.x+t.f.x*9,t.z+t.f.z*9,t.y)>2)return t.plan=null,{gas:!0,steer:g}}}}if(t.plan&&e.time<t.decision)return t.plan;if(!t.task&&t.elite&&t.role!=="duel"&&!(t.squad.order>e.time)){let f=t.target,c=f?.alive?Ut(t,f)-10:1/0;for(let m of e.bikes)if(m.alive&&m.team!==t.team){let x=Ut(t,m)-(m.jumpLock>2?12:0);x<c&&x<49&&(f=m,c=x)}t.target=f}if(t.push=t.role==="duel"&&e.time-e.duelSince>(t.elite?7:9)||!!t.elite&&t.role==="hunt",t.counter&&e.time>=t.counter.at&&e.time<t.counter.end&&!t.air){let f={steer:t.counter.steer,brake:e.time<t.counter.at+.13,gas:!0};if(Dn(t,e,f,[]).at>.28)return t.decision=e.time+.045,t.plan=f}let n=_w(t,e),i=t.task?.active||n?null:lg(t,e),s=i||Mw(t,e),r=Mr(t);t.boost&&e.time<t.burstUntil&&s.gas&&!s.brake&&!s.jump&&!t.task?.active&&xe(s.steer)<.6&&(s.boost=!0),(!r||s.brake)&&(s.boost=!1);let a=e.bikes.filter(f=>f.alive&&f!==t&&xe(f.x-t.x)<72&&xe(f.z-t.z)<72),o=Dn(t,e,s,a),l=s,h=o.cost,u=!t.air&&t.jumpLock<=0&&t.energy>.32;if(o.wall&&o.at>.49&&u&&t.role==="evade"&&(h=0),t.role==="evade"&&o.at===1/0&&h<10&&(h=0),o.wall&&o.at<=.49&&o.at>=(t.elite?.3:.21)&&u){let f={...s,jump:!0,brake:!1};Dn(t,e,f,a).at>1.12&&(l=f,h=0)}if(h>4){for(let f of[-1,-.54,0,.54,1])for(let c of[!1,!0]){if(c&&(t.brakeTime>=.19||t.speed<29||e.time<t.releaseUntil&&o.at>.36))continue;let m={steer:f,brake:c,gas:!0},x=Dn(t,e,m,a).cost+xe(s.steer-f)*3+(c?3:0)+xe(t.turn-f)*.75;x<h&&(l=m,h=x)}if(h>18&&u&&t.role!=="evade")for(let f of[s.steer,-1,1]){let c={steer:f,jump:!0,gas:!0},m=Dn(t,e,c,a).cost+12+xe(s.steer-f)*2;m<h&&(h=m,l=c)}}let d=t.target;if(!i&&(t.role==="duel"||t.elite&&!t.task?.active)&&!t.air&&!d.air&&!t.deck.axis&&!d.deck.axis&&!l.jump&&xe(t.y-d.y)<2&&Ut(t,d)<50&&h<25){let f=pd(d),c=x=>md(t,x,f)*4.6-.42*xe(x.steer-t.turn)-.5*xe(x.steer-s.steer),m=fn(.48,c(l));for(let x of t.elite?[-1,-.82,-.62,-.35,0,.35,.62,.82,1]:[-1,-.55,0,.55,1])for(let g=0;g<3;g++){if(g===1&&(!r||t.speed>55)||g===2&&(t.speed<33||t.brakeTime>=.165||e.time<t.releaseUntil))continue;let p={steer:x,gas:!0,boost:g===1,brake:g===2},v=c(p);if(v<=m+.05)continue;let y=Dn(t,e,p,a);if(y.at!==1/0||y.cost>9)continue;let _=v-.36*y.cost;_>m+.05&&(l=p,m=_)}}if(!t.elite&&t.push&&!l.jump&&!t.air&&xe(t.y-d.y)<3){let f=Wt(d,t),c=Bt(d,t);if(f>4&&f<32&&xe(c)<22&&za(d.yaw-t.yaw)>.2){let m={steer:-Ri(c||1),gas:!0,brake:t.speed>32&&t.brakeTime<.15,boost:!1};Dn(t,e,m,a).at>.75&&(l=m)}}if(!i&&(t.role==="duel"||t.elite&&!t.task?.active)&&!l.jump&&!t.air&&xe(t.y-d.y)<2&&!t.deck.axis&&!d.air){let f=Wt(d,t),c=Bt(d,t);if(f>5&&f<34&&xe(c)>2.25&&xe(c)<17&&za(d.yaw-t.yaw)>.86&&!(e.time<t.rearm)){let m=pd(d),x=1.15;for(let g of[.27,.32,.37,.42,.47,.52]){let p={steer:-Ri(c),gas:!0,hook:g},v=md(t,p,m);v>x&&Dn(t,e,p,a).at===1/0&&(l=p,x=v)}l.hook&&(t.counter={steer:-l.steer,at:e.time+l.hook,end:e.time+l.hook*2},t.rearm=t.counter.end+.35)}}if(t.role==="duel"&&!l.jump&&!t.air&&xe(t.y-d.y)<2&&za(d.yaw-t.yaw)>.86&&Wt(d,t)<8&&Wt(d,t)>-38&&xe(Bt(d,t))<19&&r&&!l.brake&&xe(l.steer)<.48){let f={...l,boost:!0,gas:!0};Dn(t,e,f,a).at===1/0&&(l=f)}if(!i&&!t.task?.active&&t.elite&&!t.air&&!l.jump&&!l.hook&&!l.brake&&xe(s.steer)<.48&&r&&Ut(t,d)<65){let f={...l,gas:!0,boost:!0};Dn(t,e,f,a).at===1/0&&(l=f)}if(t.elite&&!l.hook&&!t.deck.axis){let f=Dn(t,e,l,a);if(f.at<.94||l.jump||f.cost>6||t.air&&t.vy<0){let c=x=>{let g=Dn(t,e,x,a),p=xe(x.steer-t.turn)*.47+xe(x.steer-s.steer)*1.8;return(g.at===1/0?Math.min(g.cost,22):85+145*fn(0,1.42-g.at))+p+(x.jump?8:0)+(x.brake?2:0)},m=c(l);if(m>5)for(let x of[-1,-.82,-.6,-.33,0,.33,.6,.82,1])for(let g=0;g<4;g++){if(g===1&&(t.speed<30||t.brakeTime>.16)||g===2&&!u||g===3&&(t.air||Math.abs(x)<.8))continue;let p={steer:x,gas:!0,brake:g===1,jump:g===2,bend:g===3},v=c(p);v<m&&(m=v,l=p)}}}if(!t.boost&&l.boost&&!l.jump&&t.role!=="evade"){if(t.boostRequest??(t.boostRequest=e.time),e.time-t.boostRequest<.1){let f={...l,boost:!1};Dn(t,e,f,a).at===1/0&&(l=f)}}else t.boostRequest=null;return t.elite&&(l=fg(t,e,l,a,Dn)),t.braking&&!l.brake&&(t.releaseUntil=e.time+.39),t.decision=e.time+(o.wall||l.brake||t.role==="duel"?.048:.084)+.009*t.style,t.elite&&(t.decision=e.time+(t.decision-e.time)*.7),t.escapeUntil>e.time&&(t.decision=t.escapeUntil),l.hook&&(t.decision=t.counter.at),t.plan=l}var Xh={duel:["\u6B8B\u5C40\u5BF9\u51B3",16,0],break:["\u62C9\u5F00\u7A81\u56F4",38,14],relief:["\u63A9\u62A4\u622A\u51FB",30,0],press:["\u8D34\u8EAB\u538B\u8FEB",10,4],catch:["\u843D\u70B9\u622A\u51FB",55,0],seal:["\u4FA7\u8DEF\u5C01\u9501",26,-6],mark:["\u5206\u5934\u76EF\u9632",18,5],reserve:["\u7EB5\u6DF1\u8865\u9632",66,12],left:["\u5DE6\u7FFC\u5305\u5939",26,-13],right:["\u53F3\u7FFC\u5305\u5939",26,13],cross:["\u524D\u65B9\u6A2A\u5207",46,0],drop:["\u9AD8\u5904\u98DE\u964D",18,0],runner:["\u7ED5\u8DEF\u622A\u51FB",70,0],hunt:["\u6B63\u9762\u8FFD\u51FB",14,0],evade:["\u62C9\u5F00\u8DDD\u79BB",-40,0]};function Pg(t,e,n=t.role){let i=t.target;if(!t.alive||!i?.alive||i.team===t.team||!t.district)return null;let[s]=Xh[n]||Xh.hunt;return{label:n===t.role&&t.task?.phase==="leap"?"\u7A7A\u4E2D\u622A\u51FB":n===t.role&&t.task?.phase==="wait"?"\u7B49\u5F85\u63A5\u5E94":s,points:Qo(t,e,Ad),target:i}}var Tw=Math.sin,Ew=Math.cos;function Aw(t,e){let n=t*Qn/6,i={i:t,alive:!0,x:Tw(n)*64,z:Ew(n)*64,yaw:-n+(t?.69:.06),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new te,f:new te,r:new te,u:new te(0,1,0),kills:0};return X0(i,e),i}function Fa(t=!0,e=()=>{},n=0,i=0,s=1){var u,d;if(!t)throw new RangeError("Racing has been removed");if(![0,1,2].includes(i))throw new RangeError("Unknown survival format");let a=(s?I0(i,n):S0(i,n)).map((f,c)=>Aw(c,f)),o=a[0],l={bikes:a,me:o,seed:n,mode:i,district:s,grid:new Map,stepN:0,left:a.length,squads:[],time:0,arena:t,rank:6,over:!1};for(let f of a)f.district=s,s&&(f.deck=Ah(f.x,f.z,f.y+.01)),f.style=Math.sin(n*.609+f.i*4.43),f.team=w0(i,f.i),f.dye=i!==2?_0[f.team]:as[f.i],f.name=M0[f.i],f.squad=(u=l.squads)[d=f.team]??(u[d]=[]),f.squad.push(f);l.teams=l.squads.length;{let f=Bo(n*136713+17^2781490191),c=m=>{let x=m.filter(p=>p.i);if(!x.length)return;let g=x[Math.floor(f()*x.length)];g.elite=!0,g.name="\u2726 "+g.name};if(i===0)for(let m of l.squads)c(m);else i===2?(c(a.slice(1,6)),c(a.slice(6))):c(a);l.elites=a.filter(m=>m.elite)}l.focus=o;function h(f,c,m){f.alive&&(q0(f),f.killer=c?.i??-1,f.cause=m||null,f.deadAt=l.time,f.impact=1,!f.fall&&!f.strike&&(f.spark=f.p.clone().addScaledVector(f.u,.9)),c&&c.team!==f.team&&(c.kills++,c.i||e("\u5C01\u9501\u6210\u529F  +1","pass")),e(f.fall?f.i?f.name+"\u3000\u5931\u8861\u6454\u8F66":"\u91CD\u649E "+c.name+" \xB7 \u5931\u8861\u6454\u8F66":f.i?f.name+"  \u51FA\u5C40":c?c===f?"\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899":(c.team===f.team?"\u961F\u53CB ":"")+c.name+"  \u5C01\u9501\u4E86\u4F60":m||"\u649E\u4E0A\u8FB9\u754C","crash",f))}return l.step=(f,c)=>{if(!l.over){l.broadcast&&(c=null),l.time+=f,l.autopilot=c==null,l.stepN++;for(let m of a)Ih(m,l.time);if(!l.replay&&(l.stepN%12===1||l.plannedCount!==l.left)&&(Ed(l),l.plannedCount=l.left),l.stepN%120===0)for(let[m,x]of l.grid){let g=0;for(;g<x.length&&x[g].age<l.time-ni;)g++;g===x.length?l.grid.delete(m):g&&x.splice(0,g)}for(let m of a)m.alive&&(m.clock=l.time,m.intent=l.replay?l.replay(m,l):m.i||c==null?Ad(m,l):c);for(let m of a)m.alive&&Ia(m,f,m.intent,e,h);J0(l,f,e,h),l.left=a.filter(m=>m.alive).length,l.teams=l.squads.filter(m=>m.some(x=>x.alive)).length,l.allies=o.squad.filter(m=>m.alive).length,l.rank=l.allies?1:l.teams+1,l.focus.alive||(l.focus=(l.broadcast?l.focus.squad:o.squad).find(m=>m.alive)||l.broadcast&&a.find(m=>m.alive)||l.focus),(!l.broadcast&&!l.allies||l.teams<=1)&&(l.over=!0)}},l}var{abs:He,sin:Pi,cos:Rr,hypot:Dg,min:br,max:ii,sign:ka,atan2:bw}=Math;function Va(t,e){return(e.x-t.x)*Pi(t.yaw)-(e.z-t.z)*Rr(t.yaw)}function Cr(t,e){return(e.x-t.x)*Rr(t.yaw)+(e.z-t.z)*Pi(t.yaw)}function Oa(t,e){return Dg(e.x-t.x,e.z-t.z)+He(t.y-e.y)*2}var Cw=(t,e,n)=>bw((e-t.x)*Rr(t.yaw)+(n-t.z)*Pi(t.yaw),(e-t.x)*Pi(t.yaw)-(n-t.z)*Rr(t.yaw));function Ba(t,e,n){return[t.x+Pi(t.yaw)*e+Rr(t.yaw)*n,t.z-Rr(t.yaw)*e+Pi(t.yaw)*n]}function Ug(t){return t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:He(t.x)>135&&He(He(t.z)-43)<15&&t.x*t.f.x<-85||He(t.z)>138&&He(t.x)<18&&t.z*t.f.z<-85}function Ng(t){let e=t.bikes.filter(n=>n.alive);for(let n of t.squads){let o=function(l,h){let u=1/0,d;for(let f of a){let c=h(f)-(f.previous===l?23:0);c<u&&(u=c,d=f)}return d&&(d.role=l,a.splice(a.indexOf(d),1)),d},i=n.filter(l=>l.alive),s=e.filter(l=>l.team!==n[0].team);if(!i.length||!s.length)continue;if(!n.target?.alive||t.time>=n.replan){n.order=0;let l=1/0;for(let h of s){let u=i.map(f=>Oa(f,h)).sort((f,c)=>f-c),d=u[0]+(u[1]||0)*.62+s.filter(f=>f!==h&&f.team===h.team&&Oa(f,h)<24).length*8;h===n.target&&(d-=22),d<l&&(l=d,n.target=h)}n.replan=t.time+.85}let r=n.target,a=i.slice();for(let l of i)l.target=r,l.previous=l.role,l.role="hunt";if(i.length>1){let l=o("drop",h=>h.y>r.y+6||Ug(h)||h.air&&h.takeoff?.dive?Oa(h,r)-h.y*4:1/0);if(a.length>=2){let h,u=1/0,d=(f,c)=>He(Va(r,f)-8)*.88+He(Cr(r,f)-c*10)+ii(0,-c*Cr(r,f))*.85+(f.previous===(c<0?"left":"right")?-24:0);for(let f of a)for(let c of a)if(f!==c){let m=d(f,-1)+d(c,1);m<u&&(u=m,h=[f,c])}h[0].role="left",h[1].role="right",a=a.filter(f=>!h.includes(f))}a.length&&o("cross",h=>He(Va(r,h)-38)+He(Cr(r,h)))}for(let l of i){if(l.role==="hunt"&&i.length===1&&s.length>1){let h=s.reduce((u,d)=>Oa(u,l)<Oa(d,l)?u:d);s.some(u=>u.team===h.team&&u!==h&&u.alive)&&(l.role="evade"),l.target=h}l.role!==l.previous&&(l.decision=0)}}}function Lg(t,e,n,i,s){let r=t.grid.get(wd(n,i));if(!r)return 1/0;let a=1/0;for(let o of r){if(t.time-o.age>13||o.rider===e&&e.distance-o.d<4)continue;let l=n-o.x,h=i-o.z,u=vt((l*o.dx+h*o.dz)*o.inv,0,1),d=s-o.y-(o.to.y-o.y)*u;d>Md||d<-1.84||(a=br(a,(l-u*o.dx)**2+(h-u*o.dz)**2))}return a}function bd(t,e,n){let i=ii(24,e.speed),s=Va(e,t),r=Cr(e,t),a=ka(r)||1,o=vt((He(r)-2)/ii(26,t.speed),.1,3);for(let h=0;h<4;h++){let u=vt(i*o+n-s,-70,70);o=vt(Dg(u,r)/ii(29,t.speed),.12,3.8)}let l=i*o+n;return Ba(e,l,-a*vt(10-He(r)*.35,0,9))}function Rw(t,e){let n=t.target||e.me,i=Oa(t,n),s=Va(n,t),r=Cr(n,t),a=!1,o=!1,l=!1,h=!1,u;if(t.role==="evade"){let c=1/0,m=1/0,x=1/0;for(let g of e.bikes)if(g.alive&&g.team!==t.team&&He(g.y-t.y)<4){let p=Va(t,g),v=Cr(t,g);if(p<-12||p>25)continue;v<0?c=br(c,He(v)):m=br(m,v),p>0&&He(v)<4&&(x=br(x,p))}(c<12&&m<12||br(c,m)<5.2&&x<21)&&(t.runUntil=e.time+1.25),a=t.runUntil>e.time&&t.energy>.38,l=!a&&br(c,m)>14&&i>28,u=Ba(t,38,0),ii(He(u[0]),He(u[1]))>146&&(u=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>1.8){let c=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),m=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-c))))/26,x=He(r)/Math.max(.055,m),g=He(Pi(t.yaw-n.yaw)),p=x/ii(.54,g);o=t.speed>p+2.4,l=p<27,a=p>36,u=Ba(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let c=t.deck;u=c.axis==="x"?[t.f.x>0?c.x1+8:c.x0-8,(c.z0+c.z1)/2]:[(c.x0+c.x1)/2,t.f.z>0?c.z1+8:c.z0-8]}else if(t.role==="drop"&&Ug(t))u=He(t.x)>135?[ka(t.x)*71,ka(t.z)*43]:[0,ka(t.z)*55];else if(t.role==="drop"&&t.y>n.y+5){let c=(3.4+Math.sqrt(11.559999999999999+52*ii(0,t.y-n.y-4.4)))/26,m=bd(t,n,25+t.style*3),x=Va(n,t),g=x/ii(23,n.speed),p=Pi(t.yaw-n.yaw),v=He(p)>.46,y=t.deck;if(!t.air&&g>c+1.48&&!v)u=Ba(t,34,0),y.code==="LINK"&&(u[1]=(y.z0+y.z1)/2),y.code==="CROWN"&&(u[0]=0);else{u=m;let _=t.x+t.f.x*4.85,M=t.z+t.f.z*4.85;!t.air&&Ko(_,M,t.y+.1).height(_,M)<t.y-5&&(h=He(r)>14&&He(r)<64,o=He(r)<24,a=He(r)>38)}}else if(t.role==="left"||t.role==="right"){let c=t.role==="left"?-1:1,m=vt(2.35+ii(0,i-6)*.18,2.4,10.5),x=vt((He(r)-m)/30+.32,.28,1.8),g=ii(23,n.speed)*x+5;s>g-2&&He(r)>9&&(g=s+ii(3,18-He(r)*.3)),u=Ba(n,g,m*c),o=s>5&&He(r)<13&&n.speed<35,l=s>2&&He(r)<14,a=s<-13&&i>23}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(u=bd(t,n,15+3*t.style),He(r)<9&&s>4&&He(Pi(n.yaw-t.yaw))>.48&&(t.cut={goal:Ba(t,33,0),until:e.time+.56,target:n})):u=t.cut.goal,a=He(r)>48&&s<35):(u=bd(t,n,5+3*t.style),a=i>44&&s<0);if(!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let c=ka(t.x)||1,m=ka(t.z)||1;He(t.x)>70?u=He(t.x)>129&&He(He(t.z)-43)<16?[c*71,m*43]:[c*146,m*43]:u=He(t.z)>129&&He(t.x)<18?[0,m*66]:[0,m*146]}let d=Cw(t,...u),f=vt(d*1.94-t.turn*.16,-1,1);return He(d)>1.3&&!t.air&&(o=!0),{steer:f,gas:!l,brake:!!o,boost:a&&t.energy>.18&&!o,jump:h}}function qh(t,e,n,i){let s=t.x,r=t.z,a=t.yaw,o=t.speed,l=t.turn,h=t.y,u=n.jump?15.8:t.vy,d=t.air||n.jump,f=.056,c=1/0,m=0;for(let x=1;x<=20;x++){let g=x*f;l+=((x<9?n.steer:0)-l)*.46;let p=n.brake&&x<10;o+=((p?12:n.boost?42:n.gas?33:22)-o)*(p?.28:n.boost?.18:.095),a+=l*(d?.62:p?3.1:n.boost?1.52:2.08)*f;let v=Pi(a),y=-Rr(a),_=s,M=r,E=h;s+=v*o*f,r+=y*o*f;let A=Ko(s,r,h+(d?.12:1.75)),C=A.height(s,r),w=C>h+.57&&!d&&A.axis&&!A.contains(_,M);d||C<h-1.82?(d=!0,u-=26*f,h+=u*f,u<0&&h<C&&(h=C,d=!1,u=0)):(h=C,u=vt((h-E)/f,-7,7));let S=Gs-ii(He(s),He(r)),I=br(Lg(e,t,s+v*1.3,r+y*1.3,h),Lg(e,t,(s+_)*.5+v,(r+M)*.5+y,(h+E)*.5));if(I<.89||S<1.6||w||!d&&Sd(s,r,h))return{cost:m+40+(21-x)*7,at:g,wall:I<.89};(S<5||I<4)&&(m+=.46);for(let L of i){if(He(L.y-h)>3.1||t.role==="evade"&&t.f.dot(L.f)>.73&&He(Cr(t,L))>2.05)continue;let U=(s-L.x)*L.f.x+(r-L.z)*L.f.z,P=He((s-L.x)*L.f.z-(r-L.z)*L.f.x);if(!(P>3.1||U<-2.7)){if(P<1.04&&U<L.speed*g-1.2&&U>0&&g<.67)return{cost:m+42+(21-x)*5,at:g,wall:!0};He(U-L.speed*g)<3.2&&g<.52&&(m+=P<1.22?11:1.25)}}}return{cost:m,at:c}}function zg(t,e){if(t.plan&&e.time<t.decision)return t.plan;let n=Rw(t,e),i=e.bikes.filter(l=>l.alive&&l!==t&&He(l.x-t.x)<52&&He(l.z-t.z)<52),s=qh(t,e,n,i),r=n,a=s.cost,o=!t.air&&t.jumpLock<=0&&t.energy>.32;if(s.wall&&s.at>.49&&o&&t.role==="evade"&&(a=0),t.role==="evade"&&s.at===1/0&&a<10&&(a=0),s.wall&&s.at<=.49&&s.at>=.23&&o){let l={...n,jump:!0,brake:!1};qh(t,e,l,i).at>.7&&(r=l,a=0)}if(a>4){for(let l of[-1,-.54,0,.54,1])for(let h of[!1,!0]){let u={steer:l,brake:h,gas:!0},d=qh(t,e,u,i).cost+He(n.steer-l)*3+(h?3:0)+He(t.turn-l)*.75;d<a&&(r=u,a=d)}if(a>18&&o&&t.role!=="evade")for(let l of[n.steer,-1,1]){let h={steer:l,jump:!0,gas:!0},u=qh(t,e,h,i).cost+12;u<a&&(a=u,r=h)}}return t.decision=e.time+(s.wall?.052:.091)+.011*t.style,t.plan=r}function Iw(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var Fg=["#ff521e","#19eaff","#f141a9"],Yh=["YOU","NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX"],kg=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df"];function Og(t,e){let n=Iw(e*43367+45);if(t===1){let i=n()<.5?1:-1,s=(n()<.5?1:-1)*(74+n()*36),r=[[-146*i,s,i*Math.PI/2]],a=[];for(let o of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(o)<20&&Math.abs(l)>122||Math.hypot(o+146*i,l-s)<57||a.push([o,l]);for(;r.length<5;){let o=Math.floor(n()*a.length),[l,h]=a.splice(o,1)[0],u=Math.atan2(-78*i-l,h-s);Math.abs(l)>136&&Math.abs(h)===43&&(u=-Math.sign(l)*Math.PI/2),r.push([l,h,u])}return r}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var Bg=(t,e)=>t===1?+(e>0):t===2?e:Math.floor(e/4);var el=Math.sin,Vg=Math.cos,Ir=Math.abs;function Hg(t,e){{let n=Bh(t.s);t.p=vg(n,t.x,t.h),t.u=n.u;let i=Math.asin(vt(t.vx/Math.max(1,t.speed),-.45,.45));t.f=n.f.clone().multiplyScalar(Vg(i)).addScaledVector(n.r,el(i)),t.r=t.f.clone().cross(n.u).normalize()}}function Pw(t,e,n){let i=t*xg/6,s={i:t,alive:!0,s:[0,7,10,16,19,25][t],x:e?el(i)*64:[0,6,-6,11,-11,2][t],z:Vg(i)*64,yaw:-i+(e?t?.69:.06:.12),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new Gn,f:new Gn,r:new Gn,u:new Gn(0,1,0),kills:0};return e?_g(s,n):Hg(s,e),s}function Zh(t=!1,e=()=>{},n=0,i=0){var d,f;let r=(t?Og(i,n):Array(6).fill(null)).map((c,m)=>Pw(m,t,c)),a=r[0],o={bikes:r,me:a,seed:n,mode:i,grid:new Map,stepN:0,left:r.length,squads:[],time:0,arena:t,rank:6,over:!1,lap:1,splits:[],last:0};for(let c of r)c.style=Math.sin(n*.609+c.i*4.43),c.team=t?Bg(i,c.i):c.i,c.dye=t&&i!==2?Fg[c.team]:kg[c.i],c.name=Yh[c.i],c.squad=(d=o.squads)[f=c.team]??(d[f]=[]),c.squad.push(c);o.teams=o.squads.length,o.focus=a;function l(c,m,x){c.alive&&(Sg(c),c.killer=m?.i??-1,c.deadAt=o.time,m&&m.team!==c.team&&(m.kills++,m.i||e("\u5C01\u9501\u6210\u529F  +1","pass")),e(c.i?Yh[c.i]+"  \u51FA\u5C40":m?m===c?"\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899":(m.team===c.team?"\u961F\u53CB ":"")+Yh[m.i]+"  \u5C01\u9501\u4E86\u4F60":x||"\u649E\u4E0A\u8FB9\u754C","crash",c))}function h(c,m,x){let g=c.i!==0,p=x.steer,v=x.brake,y=x.gas,_=x.boost;if(c.cool=Math.max(0,c.cool-m),c.shield=Math.max(0,c.shield-m),c.pulse=Math.max(0,c.pulse-m),c.impact=Math.max(0,c.impact-2.6*m),g){let C=_d(c.s+48),w=fs(C.s-c.s+un/2,un)-un/2,S=w<100&&w>0&&(c.i+Math.floor(C.s))%3?C.x:9*el(.0067*c.s+c.i*1.36);for(let I of r)I!==c&&I.s>c.s&&I.s-c.s<38&&Ir(I.x-c.x)<3.8&&(S=vt(I.x+(c.x>I.x?5:-5),-12,12));p=vt((S-c.x)*.175-c.vx*.028+Bh(c.s+6).k*15,-1,1),v=!1,y=!0,_=el(c.s*.016+c.i*1.9)>.8&&c.energy>.08}c.braking=v,c.boost=!v&&_&&c.energy>(c.boost?0:.14),c.energy=vt(c.energy+m*(c.boost?-.31:t?.11:.056),0,1),c.turn=ds(c.turn,p,p*c.turn<0?15:10,m);let M=c.boost||c.pulse>0,E=(v?30:g?73.3-c.i*1.5+vt((a.s-c.s)*.021,-3,3)+el(c.s*.015+c.i)*1.6:y?78:60)+(M&&!v?26:0);c.speed=ds(c.speed,E,v?4.6:M?3.5:c.speed<E?1.32:1.75,m),c.roll+=m*c.speed;{let C=Bh(c.s),w=-C.k*c.speed*c.speed*.079,S=c.turn*Math.min(c.speed*.42,v?19:22)+w;c.vx=ds(c.vx,S,v?12:c.h>0?3.2:7.7,m),c.x+=c.vx*m,Ir(c.x)>Ua-.66&&(c.x=Math.sign(c.x)*(Ua-.67),c.cool<=0&&(c.speed*=.68,c.cool=.65,c.impact=1,g||e("\u64E6\u78B0\u62A4\u680F","hit",c)),c.vx=-Math.sign(c.x)*7);let I=c.s;c.s+=m*Math.sqrt(Math.max(0,c.speed*c.speed-c.vx*c.vx))/vt(1-C.k*c.x,.88,1.14),c.lean=ds(c.lean,vt(c.turn*.51+C.k*c.speed*.38,-.88,.88),9,m),c.vh-=25*m,c.h=Math.max(0,c.h+c.vh*m),c.h||(c.vh<-5&&!g&&e("","land"),c.vh=0);let L=_d(c.s);fs(I,un)<L.s&&fs(c.s,un)>=L.s&&Ir(c.x-L.x)<3.3&&(c.energy=Math.min(1,c.energy+.38),c.pulse=1.36,L.jump&&(c.vh=14),g||e(L.jump?"\u817E\u8DC3  //  AIR":"\u52A0\u901F\u5E26  //  RUSH","pad")),!c.finish&&c.s>=yd*un&&(c.finish=o.time)}Hg(c,t);let A=c.trail;if(!A.length||c.p.distanceToSquared(A[A.length-1])>(t?1:1.69)){let C=c.p.clone();C.age=o.time,C.s=c.s,C.xLane=c.x,A.push(C)}for(;A.length&&(o.time-A[0].age>(t?8:1.1)||A.length>355);)A.shift()}function u(c,m){let x=!1;if(!c.h)for(let g of r){if(c===g)continue;let p=fs(g.s-c.s+un/2,un)-un/2;if(p<0||p>115||g.finish)continue;if(p<3.45&&Ir(g.x-c.x)<1.02&&g.h<1.6){let M=c.x>g.x?1:-1;Ir(c.x+M*.8)>Ua-.7&&(M*=-1),c.vx+=M*m*100,c.x=vt(c.x+M*m*3,-Ua+.67,Ua-.67),!c.boost&&!c.pulse&&!c.cool&&(c.speed=Math.min(c.speed,g.speed*.95))}let v=g.trail;if(!v.length||g.s-v[0].s<p)continue;let y=v[v.length-1];for(let M=v.length-1;M>=0&&(y=v[M],!(g.s-y.s>=p));M--);let _=Ir(y.xLane-c.x);Ir(y.y-c.p.y)>2||(_<(p<3?1.18:.86)&&!c.cool&&!c.boost&&!c.pulse?(c.speed*=.77,c.impact=1,c.cool=.97,c.i||e("\u5149\u8F68\u5E72\u6270","hit",c)):_>=.9&&_<3.6&&(x=!0))}c.near=x}return o.step=(c,m)=>{if(!o.over){if(o.time+=c,t){if(o.stepN++,o.autopilot=m==null,!o.replay&&o.stepN%12===1&&Ng(o),o.stepN%120===0)for(let[x,g]of o.grid){let p=0;for(;p<g.length&&g[p].age<o.time-13;)p++;p===g.length?o.grid.delete(x):p&&g.splice(0,p)}for(let x of r)x.alive&&(x.clock=o.time,x.intent=o.replay?o.replay(x,o):x.i||m==null?zg(x,o):m);for(let x of r)x.alive&&Vh(x,c,x.intent,e,l);wg(o,c,e,l)}else{for(let x of r)x.alive&&h(x,c,m);for(let x of r)x.alive&&u(x,c)}if(t){let x=r.filter(g=>g.alive).length;o.left=x,o.teams=o.squads.filter(g=>g.some(p=>p.alive)).length,o.allies=a.squad.filter(g=>g.alive).length,o.rank=o.allies?1:o.teams+1,o.focus.alive||(o.focus=a.squad.find(g=>g.alive)||o.focus),(!o.allies||o.teams<=1)&&(o.over=!0)}else o.rank=1+r.filter(x=>x.s>a.s).length,a.s>=o.lap*un&&(o.splits.push(o.time-o.last),o.last=o.time,o.lap===yd?o.over=!0:(o.lap++,e("\u6700\u540E\u4E00\u5708","pass")))}},o}var Li=120,$h={coop:"\u534F\u540C\u4F5C\u6218",pinch:"\u4E24\u7FFC\u5939\u903C",air:"\u7A7A\u4E2D\u62E6\u622A",hit:"\u8FD1\u8DDD\u5C01\u9501",vault:"\u8DC3\u5899\u7A81\u56F4",chain:"\u8FDE\u7EED\u5C01\u9501",counter:"\u7A81\u56F4\u53CD\u51FB",final:"\u51B3\u80DC\u5C01\u9501",crowd:"\u6DF7\u6218\u622A\u51FB"};function Gg(t){let e=t.bikes.map(()=>[]),n=t.bikes.map(()=>new Uint8Array(Li)),i=new Map,s=[],r=K0(t,s),a=0;function o(){if(!(t.stepN<=a)){a=t.stepN;for(let u of t.bikes)n[u.i][a%Li]=+(u.air&&u.h>.25);for(let u of t.bikes){if(!u.alive&&u.deadAt!==t.time)continue;r.observe(u,a);let d=u.intent;if(d){let f=e[u.i],c=f.at(-1),m=+!!d.gas+2*!!d.brake+4*!!d.boost+8*!!d.jump;(!c||c[1]!==d.steer||c[2]!==m)&&f.push([a,d.steer,m])}if(!u.alive){let f=t.bikes[u.killer];if(!f||f.team===u.team)continue;let c=u.strike,m=c?t.time-c.age:0;if(c?c.owner!==f.i||m<0||m>.85:!u.fall)continue;let x=c?n[f.i][Math.round(c.age*Li)%Li]:f.air&&f.h>.5,g=u.air&&u.h>1.25&&x,p=t.mode===2,v=t.mode===1&&f.i===0,y=!t.classic&&t.over&&f.alive;if(!g&&(!f.alive||m>(p||v||y?.8:.5)))continue;let _=p&&t.bikes.some(A=>A.alive&&A!==f&&u.p.distanceToSquared(A.p)<16**2),E={kind:g?"air":v?"counter":y?"final":_?"crowd":"hit",final:y,at:a,target:u.i,team:f.team,ids:[f.i],score:(g?110:v?82:y?67:_?54:14)+Math.round(10*(1-m))+(y?10:0)};s.push(E),r.finish(f,u,E)}}if(!(a%12||t.mode===2))for(let u of t.bikes){if(!u.alive)continue;let d=t.bikes.filter(f=>f.alive&&f.team!==u.team&&(f.target===u||!f.i&&t.autopilot===!1)&&Math.abs(f.y-u.y)<=5.5&&f.p.distanceToSquared(u.p)<27**2);for(let f=0;f<d.length;f++)for(let c=f+1;c<d.length;c++){let m=d[f],x=d[c];if(m.team!==x.team||m.target!==u&&x.target!==u)continue;let g=Bt(u,m),p=Bt(u,x),v=Wt(u,m),y=Wt(u,x),_=Math.min(m.p.distanceTo(u.p),x.p.distanceTo(u.p));if(_>13)continue;let M=g*p<0&&Math.min(Math.abs(g),Math.abs(p))>1.5&&Math.max(Math.abs(v),Math.abs(y))<18;if(!M&&!(Math.max(v,y)>1&&Math.min(v,y)<0&&Math.abs(v-y)>7||Math.abs(g-p)>6&&m.role!==x.role&&Math.max(v,y)>-3))continue;let E=(u.i*32+m.i)*32+x.i,A=i.get(E);(!A||a-A.last>12)&&(A={start:a,streak:0},i.set(E,A)),A.last=a,A.streak=M?A.streak+1:0;let C=A.streak>=4?"pinch":"coop";if(a-A.start<48&&C==="coop")continue;let w=(C==="pinch"?60:32)+Math.min(14,(a-A.start)/24)+13-_;(!A.event||a-A.event.at>Li*10)&&(A.event={target:u.i,team:m.team,ids:[m.i,x.i],score:0},s.push(A.event)),w>A.event.score&&Object.assign(A.event,{kind:C,at:a,score:w})}}}}function l(){let u=[];for(let f of s.slice().sort((c,m)=>c.at-m.at)){let c=u.findLast(m=>m.target===f.target&&f.kind!=="chain"&&!m.kinds.includes("chain")&&m.team===f.team&&f.at-m.first<=Li*13&&f.ids.some(x=>m.ids.includes(x)));c||(c={first:f.opening??f.at,target:f.target,team:f.team,ids:[],marks:[]},u.push(c)),c.ids=[...new Set([...c.ids,...f.ids])],c.marks.push(f),c.start=Math.max(0,c.first-4*Li),c.end=Math.min(a,f.at+(["coop","pinch","vault"].includes(f.kind)?2*Li:Li)),c.kinds=[...new Set(c.marks.map(m=>m.kind))],c.score=Math.max(...c.marks.map(m=>m.score))+c.kinds.length*10+(c.kinds.includes("pinch")&&c.kinds.includes("air")?50:0),f.kind==="chain"&&(c.chain=!0),c.title=c.kinds.filter(m=>m!=="coop"||!c.kinds.includes("pinch")).filter(m=>m!=="hit"||c.kinds.length===1).slice(0,3).map(m=>$h[m]).join(" \xB7 "),f.kind==="chain"&&(f.doubleAir?c.title="\u7A7A\u4E2D\u53CC\u622A":f.airAt?c.title="\u7A7A\u4E2D\u62E6\u622A \xB7 \u8FDE\u7EED\u5C01\u9501":f.final&&(c.title="\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC"))}let d=[];for(let f of u.sort((c,m)=>m.score-c.score))d.length>=6||d.length>=2&&f.kinds.length===1&&f.kinds[0]==="hit"||d.some(c=>c.chain&&c.ids.includes(f.target)&&f.ids.includes(c.target)&&f.first>=c.first&&f.first<=c.marks.at(-1).at)||d.some(c=>c.target===f.target&&Math.min(c.end,f.end)-Math.max(c.start,f.start)>Li)||d.push(f);return d}function h(u){let d=(t.classic?Zh:Fa)(!0,u,t.seed,t.mode,t.district);return d.broadcast=t.broadcast,d.classic=t.classic,d.me.name=t.me.name,d.replay=Dh({tape:e,tasks:e.map(()=>[])}),d}return{sample:o,clips:l,restore:h,tape:e}}function Wg(t,e){let n=[],i=t.marks.filter(s=>s.kind!=="coop");t.chain&&i.push({at:t.first}),i.length||i.push(t.marks.at(-1));for(let s=t.start;s<t.end;){let r=e&&i.some(a=>s>=a.at-132&&s<a.at+48);n.push({tick:s,half:r}),s+=r?1:2}for(let s=0;s<(t.end-t.marks.at(-1).at<48?40:1);s++)n.push({tick:t.end,half:!1});return n}function Jh(t,e){let n=e.bikes[t.target],i=t.ids.map(x=>e.bikes[x]),s=t.marks.find(x=>x.kind==="air")?.at??t.marks[0].airAt,r=new te,a=t.chain||t.kinds.includes("counter"),o=a?48:30,l=new te,h=new te,u=new te,d=0;function f(x){return ne((o+20-x.p.distanceTo(n.p))/20,0,1)*ne(1-(e.time-(x.deadAt??e.time))*2,0,1)}function c(x=!0){x&&(e.focus=n),u.copy(n.p);let g=1;for(let M of i){let E=f(M);u.addScaledVector(M.p,E),g+=E}u.divideScalar(g),u.y+=1.2,l.lerp(u,d?.17:1);let p=0;for(let M of[n,...i]){let E=M===n?1:f(M);p=Math.max(p,M.p.distanceTo(l)*E)}let v=s?ne((e.stepN-s+260)/160,0,1):0,y=v*v*(3-2*v);if(h.set(-10-9*y,23-11*y,16-21*y).normalize(),e.district){r.set(-Math.sign(l.x)*Math.max(0,Math.abs(l.x)-372),0,-Math.sign(l.z)*Math.max(0,Math.abs(l.z)-372));let M=ne(r.length()/65,0,1);r.normalize(),r.y=.82,h.lerp(r.normalize(),M*M*(3-2*M)).normalize()}let _=Math.max(26-6*y,Math.min(a?67:49,(p+3)*2.35));d+=(_-d)*(d?.08:1)}function m(x){x.up.set(0,1,0),x.position.copy(l).addScaledVector(h,d*Math.max(1,1/x.aspect)),x.lookAt(l),x.fov=60}return{update:c,direct:m}}function Xg(t,e){let n=s=>e.bikes[s].name,i=t.ids.map(n).join(" + ");return t.chain?n(t.target)+" \u2192 "+i:t.kinds[0]==="vault"?n(t.target)+" \u8D8A\u8FC7 "+n(t.marks[0].ids[0])+" \u7684\u5149\u5899":i+" \u2192 "+n(t.target)}function Cd(t,e){let n=t.marks.at(-1);if(t.chain)return e<t.first-130?"\u8FFD\u9010":e<t.first?n.airAt===t.first?"\u7A7A\u4E2D\u62E6\u622A":"\u62A2\u5360\u524D\u8DEF":e<n.at?n.doubleAir?"\u7A7A\u4E2D\u62E6\u622A \xB7 \u9996\u6B21\u547D\u4E2D":"\u9996\u6B21\u5C01\u9501 \xB7 \u518D\u6B21\u51FA\u51FB":n.doubleAir?"\u7A7A\u4E2D\u53CC\u622A":n.final?"\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC":"\u8FDE\u7EED\u5C01\u9501";let i=t.marks.find(s=>s.kind!=="coop"&&s.at>=e-36)??n;return e>=n.at&&["hit","air","counter","final","crowd"].includes(n.kind)?$h[n.kind]+"\u6210\u529F":e>=i.at-155&&e<=i.at+72?$h[i.kind]:t.ids.length>1&&Lw(t)?"\u534F\u540C\u8FFD\u51FB":"\u8FFD\u9010"}function Lw(t){return t.kinds.some(e=>e==="pinch"||e==="coop")}function qg(t,e,n,i,s,r,a){let o=s.tick,l=n.marks.find(_=>_.at>=o-36&&_.kind!=="coop")??n.marks.at(-1),h=o>=l.at-155?l.ids:n.ids,u=_=>_.team?_.dye:a,d='Arial,"PingFang SC","Microsoft YaHei",sans-serif',f=(_,M,E,A,C,w="left",S=d)=>(t.font="bold "+A+"px "+S,t.fillStyle=C,t.textAlign=w,t.fillText(_,M,E),t.measureText(_).width);t.drawImage(e,0,0,1920,1080);let c=t.createLinearGradient(0,0,0,1080);c.addColorStop(0,"#020a18db"),c.addColorStop(.17,"#020a1800"),c.addColorStop(.73,"#020a1800"),c.addColorStop(1,"#020a18ef"),t.fillStyle=c,t.fillRect(0,0,1920,1080),f("RIFT",62,82,48,"#ff6638","left","Arial Black,Arial"),f((i.classic?"\u7ECF\u5178\u56DE\u653E":rs[i.mode])+"   /   #"+i.seed,218,79,28,"#edf5ff"),f(r(o/120),1858,82,38,"#fff","right","Menlo,monospace");let m=l.kind==="vault",x=n.chain||m?[n.target]:h,g=n.chain?h:m?[l.ids[0]]:[n.target],p=u(i.bikes[x[0]]),v=x.map(_=>i.bikes[_].name).join("  +  "),y=92+f(v,92,938,30,p);y+=f(m?"   \u2191   ":"   \u2192   ",y,938,30,"#fff");for(let[_,M]of g.entries())_&&(y+=f("   +   ",y,938,30,"#fff")),y+=f(i.bikes[M].name,y,938,30,u(i.bikes[M]));t.fillStyle=p,t.fillRect(63,912,7,100),f(Cd(n,o),92,1009,53,"#fff"),s.half&&f("0.5\xD7   \u6162\u52A8\u4F5C",1858,1005,32,"#83fff2","right"),t.fillStyle="#73f7e3",t.fillRect(0,1075,1920*(o-n.start)/(n.end-n.start),5)}var Od=(t,e,n)=>{if(!e.has(t))throw TypeError("Cannot "+n)},F=(t,e,n)=>(Od(t,e,"read from private field"),n?n.call(t):e.get(t)),nt=(t,e,n)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,n)},rn=(t,e,n,i)=>(Od(t,e,"write to private field"),i?i.call(t,n):e.set(t,n),n),Dw=(t,e,n,i)=>({set _(s){rn(t,e,s,n)},get _(){return F(t,e,i)}}),ot=(t,e,n)=>(Od(t,e,"access private method"),n),ht=new Uint8Array(8),zi=new DataView(ht.buffer),jt=t=>[(t%256+256)%256],pt=t=>(zi.setUint16(0,t,!1),[ht[0],ht[1]]),Uw=t=>(zi.setInt16(0,t,!1),[ht[0],ht[1]]),Zg=t=>(zi.setUint32(0,t,!1),[ht[1],ht[2],ht[3]]),Te=t=>(zi.setUint32(0,t,!1),[ht[0],ht[1],ht[2],ht[3]]),Nw=t=>(zi.setInt32(0,t,!1),[ht[0],ht[1],ht[2],ht[3]]),zr=t=>(zi.setUint32(0,Math.floor(t/2**32),!1),zi.setUint32(4,t,!1),[ht[0],ht[1],ht[2],ht[3],ht[4],ht[5],ht[6],ht[7]]),Bd=t=>(zi.setInt16(0,2**8*t,!1),[ht[0],ht[1]]),Ui=t=>(zi.setInt32(0,2**16*t,!1),[ht[0],ht[1],ht[2],ht[3]]),Rd=t=>(zi.setInt32(0,2**30*t,!1),[ht[0],ht[1],ht[2],ht[3]]),si=(t,e=!1)=>{let n=Array(t.length).fill(null).map((i,s)=>t.charCodeAt(s));return e&&n.push(0),n},nu=t=>t&&t[t.length-1],Vd=t=>{let e;for(let n of t)(!e||n.presentationTimestamp>e.presentationTimestamp)&&(e=n);return e},Ni=(t,e,n=!0)=>{let i=t*e;return n?Math.round(i):i},$g=t=>{let e=t*(Math.PI/180),n=Math.cos(e),i=Math.sin(e);return[n,i,0,-i,n,0,0,0,1]},Jg=$g(0),Kg=t=>[Ui(t[0]),Ui(t[1]),Rd(t[2]),Ui(t[3]),Ui(t[4]),Rd(t[5]),Ui(t[6]),Ui(t[7]),Rd(t[8])],il=t=>!t||typeof t!="object"?t:Array.isArray(t)?t.map(il):Object.fromEntries(Object.entries(t).map(([e,n])=>[e,il(n)])),Xa=t=>t>=0&&t<2**32,Yt=(t,e,n)=>({type:t,contents:e&&new Uint8Array(e.flat(10)),children:n}),Lt=(t,e,n,i,s)=>Yt(t,[jt(e),Zg(n),i??[]],s),zw=t=>{let e=512;return t.fragmented?Yt("ftyp",[si("iso5"),Te(e),si("iso5"),si("iso6"),si("mp41")]):Yt("ftyp",[si("isom"),Te(e),si("isom"),t.holdsAvc?si("avc1"):[],si("mp41")])},Id=t=>({type:"mdat",largeSize:t}),Fw=t=>({type:"free",size:t}),Kh=(t,e,n=!1)=>Yt("moov",null,[kw(e,t),...t.map(i=>Ow(i,e)),n?gT(t):null]),kw=(t,e)=>{let n=Ni(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=Vd(a.samples);return o.presentationTimestamp+o.duration})),Dd),i=Math.max(...e.map(a=>a.id))+1,s=!Xa(t)||!Xa(n),r=s?zr:Te;return Lt("mvhd",+s,0,[r(t),r(t),Te(Dd),r(n),Ui(1),Bd(1),Array(10).fill(0),Kg(Jg),Array(24).fill(0),Te(i)])},Ow=(t,e)=>Yt("trak",null,[Bw(t,e),Vw(t,e)]),Bw=(t,e)=>{let n=Vd(t.samples),i=Ni(n?n.presentationTimestamp+n.duration:0,Dd),s=!Xa(e)||!Xa(i),r=s?zr:Te,a;return t.info.type==="video"?a=typeof t.info.rotation=="number"?$g(t.info.rotation):t.info.rotation:a=Jg,Lt("tkhd",+s,3,[r(e),r(e),Te(t.id),Te(0),r(i),Array(8).fill(0),pt(0),pt(0),Bd(t.info.type==="audio"?1:0),pt(0),Kg(a),Ui(t.info.type==="video"?t.info.width:0),Ui(t.info.type==="video"?t.info.height:0)])},Vw=(t,e)=>Yt("mdia",null,[Hw(t,e),Gw(t.info.type==="video"?"vide":"soun"),Ww(t)]),Hw=(t,e)=>{let n=Vd(t.samples),i=Ni(n?n.presentationTimestamp+n.duration:0,t.timescale),s=!Xa(e)||!Xa(i),r=s?zr:Te;return Lt("mdhd",+s,0,[r(e),r(e),Te(t.timescale),r(i),pt(21956),pt(0)])},Gw=t=>Lt("hdlr",0,0,[si("mhlr"),si(t),Te(0),Te(0),Te(0),si("mp4-muxer-hdlr",!0)]),Ww=t=>Yt("minf",null,[t.info.type==="video"?Xw():qw(),Yw(),Jw(t)]),Xw=()=>Lt("vmhd",0,1,[pt(0),pt(0),pt(0),pt(0)]),qw=()=>Lt("smhd",0,0,[pt(0),pt(0)]),Yw=()=>Yt("dinf",null,[Zw()]),Zw=()=>Lt("dref",0,0,[Te(1)],[$w()]),$w=()=>Lt("url ",0,1),Jw=t=>{let e=t.compositionTimeOffsetTable.length>1||t.compositionTimeOffsetTable.some(n=>n.sampleCompositionTimeOffset!==0);return Yt("stbl",null,[Kw(t),hT(t),uT(t),fT(t),dT(t),pT(t),e?mT(t):null])},Kw=t=>Lt("stsd",0,0,[Te(1)],[t.info.type==="video"?jw(AT[t.info.codec],t):oT(CT[t.info.codec],t)]),jw=(t,e)=>Yt(t,[Array(6).fill(0),pt(1),pt(0),pt(0),Array(12).fill(0),pt(e.info.width),pt(e.info.height),Te(4718592),Te(4718592),Te(0),pt(1),Array(32).fill(0),pt(24),Uw(65535)],[bT[e.info.codec](e),e.info.decoderConfig.colorSpace?nT(e):null]),Qw={bt709:1,bt470bg:5,smpte170m:6},eT={bt709:1,smpte170m:6,"iec61966-2-1":13},tT={rgb:0,bt709:1,bt470bg:5,smpte170m:6},nT=t=>Yt("colr",[si("nclx"),pt(Qw[t.info.decoderConfig.colorSpace.primaries]),pt(eT[t.info.decoderConfig.colorSpace.transfer]),pt(tT[t.info.decoderConfig.colorSpace.matrix]),jt((t.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),iT=t=>t.info.decoderConfig&&Yt("avcC",[...new Uint8Array(t.info.decoderConfig.description)]),sT=t=>t.info.decoderConfig&&Yt("hvcC",[...new Uint8Array(t.info.decoderConfig.description)]),rT=t=>{if(!t.info.decoderConfig)return null;let e=t.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let n=e.codec.split("."),i=Number(n[1]),s=Number(n[2]),o=(Number(n[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return Lt("vpcC",1,0,[jt(i),jt(s),jt(o),jt(2),jt(2),jt(2),pt(0)])},aT=()=>{let n=(1<<7)+1;return Yt("av1C",[n,0,0,0])},oT=(t,e)=>Yt(t,[Array(6).fill(0),pt(1),pt(0),pt(0),Te(0),pt(e.info.numberOfChannels),pt(16),pt(0),pt(0),Ui(e.info.sampleRate)],[RT[e.info.codec](e)]),lT=t=>{let e=new Uint8Array(t.info.decoderConfig.description);return Lt("esds",0,0,[Te(58753152),jt(32+e.byteLength),pt(1),jt(0),Te(75530368),jt(18+e.byteLength),jt(64),jt(21),Zg(0),Te(130071),Te(130071),Te(92307584),jt(e.byteLength),...e,Te(109084800),jt(1),jt(2)])},cT=t=>{let e=3840,n=0,i=t.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=s.getUint16(10,!0),n=s.getInt16(14,!0)}return Yt("dOps",[jt(0),jt(t.info.numberOfChannels),pt(e),Te(t.info.sampleRate),Bd(n),jt(0)])},hT=t=>Lt("stts",0,0,[Te(t.timeToSampleTable.length),t.timeToSampleTable.map(e=>[Te(e.sampleCount),Te(e.sampleDelta)])]),uT=t=>{if(t.samples.every(n=>n.type==="key"))return null;let e=[...t.samples.entries()].filter(([,n])=>n.type==="key");return Lt("stss",0,0,[Te(e.length),e.map(([n])=>Te(n+1))])},fT=t=>Lt("stsc",0,0,[Te(t.compactlyCodedChunkTable.length),t.compactlyCodedChunkTable.map(e=>[Te(e.firstChunk),Te(e.samplesPerChunk),Te(1)])]),dT=t=>Lt("stsz",0,0,[Te(0),Te(t.samples.length),t.samples.map(e=>Te(e.size))]),pT=t=>t.finalizedChunks.length>0&&nu(t.finalizedChunks).offset>=2**32?Lt("co64",0,0,[Te(t.finalizedChunks.length),t.finalizedChunks.map(e=>zr(e.offset))]):Lt("stco",0,0,[Te(t.finalizedChunks.length),t.finalizedChunks.map(e=>Te(e.offset))]),mT=t=>Lt("ctts",0,0,[Te(t.compositionTimeOffsetTable.length),t.compositionTimeOffsetTable.map(e=>[Te(e.sampleCount),Te(e.sampleCompositionTimeOffset)])]),gT=t=>Yt("mvex",null,t.map(xT)),xT=t=>Lt("trex",0,0,[Te(t.id),Te(1),Te(0),Te(0),Te(0)]),Yg=(t,e)=>Yt("moof",null,[vT(t),...e.map(yT)]),vT=t=>Lt("mfhd",0,0,[Te(t)]),jg=t=>{let e=0,n=0,i=0,s=0,r=t.type==="delta";return n|=+r,r?e|=1:e|=2,e<<24|n<<16|i<<8|s},yT=t=>Yt("traf",null,[_T(t),MT(t),ST(t)]),_T=t=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let n=t.currentChunk.samples[1]??t.currentChunk.samples[0],i={duration:n.timescaleUnitsToNextSample,size:n.size,flags:jg(n)};return Lt("tfhd",0,e,[Te(t.id),Te(i.duration),Te(i.size),Te(i.flags)])},MT=t=>Lt("tfdt",1,0,[zr(Ni(t.currentChunk.startTimestamp,t.timescale))]),ST=t=>{let e=t.currentChunk.samples.map(x=>x.timescaleUnitsToNextSample),n=t.currentChunk.samples.map(x=>x.size),i=t.currentChunk.samples.map(jg),s=t.currentChunk.samples.map(x=>Ni(x.presentationTimestamp-x.decodeTimestamp,t.timescale)),r=new Set(e),a=new Set(n),o=new Set(i),l=new Set(s),h=o.size===2&&i[0]!==i[1],u=r.size>1,d=a.size>1,f=!h&&o.size>1,c=l.size>1||[...l].some(x=>x!==0),m=0;return m|=1,m|=4*+h,m|=256*+u,m|=512*+d,m|=1024*+f,m|=2048*+c,Lt("trun",1,m,[Te(t.currentChunk.samples.length),Te(t.currentChunk.offset-t.currentChunk.moofOffset||0),h?Te(i[0]):[],t.currentChunk.samples.map((x,g)=>[u?Te(e[g]):[],d?Te(n[g]):[],f?Te(i[g]):[],c?Nw(s[g]):[]])])},wT=t=>Yt("mfra",null,[...t.map(TT),ET()]),TT=(t,e)=>Lt("tfra",1,0,[Te(t.id),Te(63),Te(t.finalizedChunks.length),t.finalizedChunks.map(i=>[zr(Ni(i.startTimestamp,t.timescale)),zr(i.moofOffset),Te(e+1),Te(1),Te(1)])]),ET=()=>Lt("mfro",0,0,[Te(0)]),AT={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},bT={avc:iT,hevc:sT,vp9:rT,av1:aT},CT={aac:"mp4a",opus:"Opus"},RT={aac:lT,opus:cT},S3=Symbol("isTarget"),lu=class{},Hd=class extends lu{constructor(){super(...arguments),this.buffer=null}},Qg=class extends lu{constructor(t){if(super(),this.options=t,typeof t!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(t.onData){if(typeof t.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(t.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(t.chunked!==void 0&&typeof t.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},IT=class extends lu{constructor(t,e){if(super(),this.stream=t,this.options=e,!(t instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},Pr,Ha,ex=class{constructor(){this.pos=0,nt(this,Pr,new Uint8Array(8)),nt(this,Ha,new DataView(F(this,Pr).buffer)),this.offsets=new WeakMap}seek(t){this.pos=t}writeU32(t){F(this,Ha).setUint32(0,t,!1),this.write(F(this,Pr).subarray(0,4))}writeU64(t){F(this,Ha).setUint32(0,Math.floor(t/2**32),!1),F(this,Ha).setUint32(4,t,!1),this.write(F(this,Pr).subarray(0,8))}writeAscii(t){for(let e=0;e<t.length;e++)F(this,Ha).setUint8(e%8,t.charCodeAt(e)),e%8===7&&this.write(F(this,Pr));t.length%8!==0&&this.write(F(this,Pr).subarray(0,t.length%8))}writeBox(t){if(this.offsets.set(t,this.pos),t.contents&&!t.children)this.writeBoxHeader(t,t.size??t.contents.byteLength+8),this.write(t.contents);else{let e=this.pos;if(this.writeBoxHeader(t,0),t.contents&&this.write(t.contents),t.children)for(let s of t.children)s&&this.writeBox(s);let n=this.pos,i=t.size??n-e;this.seek(e),this.writeBoxHeader(t,i),this.seek(n)}}writeBoxHeader(t,e){this.writeU32(t.largeSize?1:e),this.writeAscii(t.type),t.largeSize&&this.writeU64(e)}measureBoxHeader(t){return 8+(t.largeSize?8:0)}patchBox(t){let e=this.pos;this.seek(this.offsets.get(t)),this.writeBox(t),this.seek(e)}measureBox(t){if(t.contents&&!t.children)return this.measureBoxHeader(t)+t.contents.byteLength;{let e=this.measureBoxHeader(t);if(t.contents&&(e+=t.contents.byteLength),t.children)for(let n of t.children)n&&(e+=this.measureBox(n));return e}}};Pr=new WeakMap;Ha=new WeakMap;var jh,Nr,ll,tl,Qh,Pd,PT=class extends ex{constructor(t){super(),nt(this,Qh),nt(this,jh,void 0),nt(this,Nr,new ArrayBuffer(2**16)),nt(this,ll,new Uint8Array(F(this,Nr))),nt(this,tl,0),rn(this,jh,t)}write(t){ot(this,Qh,Pd).call(this,this.pos+t.byteLength),F(this,ll).set(t,this.pos),this.pos+=t.byteLength,rn(this,tl,Math.max(F(this,tl),this.pos))}finalize(){ot(this,Qh,Pd).call(this,this.pos),F(this,jh).buffer=F(this,Nr).slice(0,Math.max(F(this,tl),this.pos))}};jh=new WeakMap;Nr=new WeakMap;ll=new WeakMap;tl=new WeakMap;Qh=new WeakSet;Pd=function(t){let e=F(this,Nr).byteLength;for(;e<t;)e*=2;if(e===F(this,Nr).byteLength)return;let n=new ArrayBuffer(e),i=new Uint8Array(n);i.set(F(this,ll),0),rn(this,Nr,n),rn(this,ll,i)};var LT=2**24,DT=2,sl,Lr,nl,ms,Xn,iu,Ld,Gd,tx,Wd,nx,rl,su,Xd=class extends ex{constructor(t){super(),nt(this,iu),nt(this,Gd),nt(this,Wd),nt(this,rl),nt(this,sl,void 0),nt(this,Lr,[]),nt(this,nl,void 0),nt(this,ms,void 0),nt(this,Xn,[]),rn(this,sl,t),rn(this,nl,t.options?.chunked??!1),rn(this,ms,t.options?.chunkSize??LT)}write(t){F(this,Lr).push({data:t.slice(),start:this.pos}),this.pos+=t.byteLength}flush(){if(F(this,Lr).length===0)return;let t=[],e=[...F(this,Lr)].sort((n,i)=>n.start-i.start);t.push({start:e[0].start,size:e[0].data.byteLength});for(let n=1;n<e.length;n++){let i=t[t.length-1],s=e[n];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):t.push({start:s.start,size:s.data.byteLength})}for(let n of t){n.data=new Uint8Array(n.size);for(let i of F(this,Lr))n.start<=i.start&&i.start<n.start+n.size&&n.data.set(i.data,i.start-n.start);F(this,nl)?(ot(this,iu,Ld).call(this,n.data,n.start),ot(this,rl,su).call(this)):F(this,sl).options.onData?.(n.data,n.start)}F(this,Lr).length=0}finalize(){F(this,nl)&&ot(this,rl,su).call(this,!0)}};sl=new WeakMap;Lr=new WeakMap;nl=new WeakMap;ms=new WeakMap;Xn=new WeakMap;iu=new WeakSet;Ld=function(t,e){let n=F(this,Xn).findIndex(o=>o.start<=e&&e<o.start+F(this,ms));n===-1&&(n=ot(this,Wd,nx).call(this,e));let i=F(this,Xn)[n],s=e-i.start,r=t.subarray(0,Math.min(F(this,ms)-s,t.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(ot(this,Gd,tx).call(this,i,a),i.written[0].start===0&&i.written[0].end===F(this,ms)&&(i.shouldFlush=!0),F(this,Xn).length>DT){for(let o=0;o<F(this,Xn).length-1;o++)F(this,Xn)[o].shouldFlush=!0;ot(this,rl,su).call(this)}r.byteLength<t.byteLength&&ot(this,iu,Ld).call(this,t.subarray(r.byteLength),e+r.byteLength)};Gd=new WeakSet;tx=function(t,e){let n=0,i=t.written.length-1,s=-1;for(;n<=i;){let r=Math.floor(n+(i-n+1)/2);t.written[r].start<=e.start?(n=r+1,s=r):i=r-1}for(t.written.splice(s+1,0,e),(s===-1||t.written[s].end<e.start)&&s++;s<t.written.length-1&&t.written[s].end>=t.written[s+1].start;)t.written[s].end=Math.max(t.written[s].end,t.written[s+1].end),t.written.splice(s+1,1)};Wd=new WeakSet;nx=function(t){let n={start:Math.floor(t/F(this,ms))*F(this,ms),data:new Uint8Array(F(this,ms)),written:[],shouldFlush:!1};return F(this,Xn).push(n),F(this,Xn).sort((i,s)=>i.start-s.start),F(this,Xn).indexOf(n)};rl=new WeakSet;su=function(t=!1){for(let e=0;e<F(this,Xn).length;e++){let n=F(this,Xn)[e];if(!(!n.shouldFlush&&!t)){for(let i of n.written)F(this,sl).options.onData?.(n.data.subarray(i.start,i.end),n.start+i.start);F(this,Xn).splice(e--,1)}}};var UT=class extends Xd{constructor(t){super(new Qg({onData:(e,n)=>t.stream.write({type:"write",data:e,position:n}),chunked:!0,chunkSize:t.options?.chunkSize}))}},Dd=1e3,NT=["avc","hevc","vp9","av1"],zT=["aac","opus"],FT=2082844800,kT=["strict","offset","cross-track-offset"],ze,We,ru,Wn,dn,sn,Ga,Wa,qd,Dr,Ur,al,Ud,ix,Nd,sx,Yd,rx,zd,ax,Zd,ox,eu,Fd,Di,ps,$d,lx,ol,au,ou,Jd,qa,cl,tu,kd,cx=class{constructor(t){if(nt(this,Ud),nt(this,Nd),nt(this,Yd),nt(this,zd),nt(this,Zd),nt(this,eu),nt(this,Di),nt(this,$d),nt(this,ol),nt(this,ou),nt(this,qa),nt(this,tu),nt(this,ze,void 0),nt(this,We,void 0),nt(this,ru,void 0),nt(this,Wn,void 0),nt(this,dn,null),nt(this,sn,null),nt(this,Ga,Math.floor(Date.now()/1e3)+FT),nt(this,Wa,[]),nt(this,qd,1),nt(this,Dr,[]),nt(this,Ur,[]),nt(this,al,!1),ot(this,Ud,ix).call(this,t),t.video=il(t.video),t.audio=il(t.audio),t.fastStart=il(t.fastStart),this.target=t.target,rn(this,ze,{firstTimestampBehavior:"strict",...t}),t.target instanceof Hd)rn(this,We,new PT(t.target));else if(t.target instanceof Qg)rn(this,We,new Xd(t.target));else if(t.target instanceof IT)rn(this,We,new UT(t.target));else throw new Error(`Invalid target: ${t.target}`);ot(this,zd,ax).call(this),ot(this,Nd,sx).call(this)}addVideoChunk(t,e,n,i){if(!(t instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(t.byteLength);t.copyTo(s),this.addVideoChunkRaw(s,t.type,n??t.timestamp,t.duration,e,i)}addVideoChunkRaw(t,e,n,i,s,r){if(!(t instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(ot(this,tu,kd).call(this),!F(this,ze).video)throw new Error("No video track declared.");if(typeof F(this,ze).fastStart=="object"&&F(this,dn).samples.length===F(this,ze).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${F(this,ze).fastStart.expectedVideoChunks}).`);let a=ot(this,eu,Fd).call(this,F(this,dn),t,e,n,i,s,r);if(F(this,ze).fastStart==="fragmented"&&F(this,sn)){for(;F(this,Ur).length>0&&F(this,Ur)[0].decodeTimestamp<=a.decodeTimestamp;){let o=F(this,Ur).shift();ot(this,Di,ps).call(this,F(this,sn),o)}a.decodeTimestamp<=F(this,sn).lastDecodeTimestamp?ot(this,Di,ps).call(this,F(this,dn),a):F(this,Dr).push(a)}else ot(this,Di,ps).call(this,F(this,dn),a)}addAudioChunk(t,e,n){if(!(t instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(t.byteLength);t.copyTo(i),this.addAudioChunkRaw(i,t.type,n??t.timestamp,t.duration,e)}addAudioChunkRaw(t,e,n,i,s){if(!(t instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(ot(this,tu,kd).call(this),!F(this,ze).audio)throw new Error("No audio track declared.");if(typeof F(this,ze).fastStart=="object"&&F(this,sn).samples.length===F(this,ze).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${F(this,ze).fastStart.expectedAudioChunks}).`);let r=ot(this,eu,Fd).call(this,F(this,sn),t,e,n,i,s);if(F(this,ze).fastStart==="fragmented"&&F(this,dn)){for(;F(this,Dr).length>0&&F(this,Dr)[0].decodeTimestamp<=r.decodeTimestamp;){let a=F(this,Dr).shift();ot(this,Di,ps).call(this,F(this,dn),a)}r.decodeTimestamp<=F(this,dn).lastDecodeTimestamp?ot(this,Di,ps).call(this,F(this,sn),r):F(this,Ur).push(r)}else ot(this,Di,ps).call(this,F(this,sn),r)}finalize(){if(F(this,al))throw new Error("Cannot finalize a muxer more than once.");if(F(this,ze).fastStart==="fragmented"){for(let e of F(this,Dr))ot(this,Di,ps).call(this,F(this,dn),e);for(let e of F(this,Ur))ot(this,Di,ps).call(this,F(this,sn),e);ot(this,ou,Jd).call(this,!1)}else F(this,dn)&&ot(this,ol,au).call(this,F(this,dn)),F(this,sn)&&ot(this,ol,au).call(this,F(this,sn));let t=[F(this,dn),F(this,sn)].filter(Boolean);if(F(this,ze).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let s=Kh(t,F(this,Ga)),r=F(this,We).measureBox(s);e=F(this,We).measureBox(F(this,Wn));let a=F(this,We).pos+r+e;for(let o of F(this,Wa)){o.offset=a;for(let{data:l}of o.samples)a+=l.byteLength,e+=l.byteLength}if(a<2**32)break;e>=2**32&&(F(this,Wn).largeSize=!0)}let n=Kh(t,F(this,Ga));F(this,We).writeBox(n),F(this,Wn).size=e,F(this,We).writeBox(F(this,Wn));for(let i of F(this,Wa))for(let s of i.samples)F(this,We).write(s.data),s.data=null}else if(F(this,ze).fastStart==="fragmented"){let e=F(this,We).pos,n=wT(t);F(this,We).writeBox(n);let i=F(this,We).pos-e;F(this,We).seek(F(this,We).pos-4),F(this,We).writeU32(i)}else{let e=F(this,We).offsets.get(F(this,Wn)),n=F(this,We).pos-e;F(this,Wn).size=n,F(this,Wn).largeSize=n>=2**32,F(this,We).patchBox(F(this,Wn));let i=Kh(t,F(this,Ga));if(typeof F(this,ze).fastStart=="object"){F(this,We).seek(F(this,ru)),F(this,We).writeBox(i);let s=e-F(this,We).pos;F(this,We).writeBox(Fw(s))}else F(this,We).writeBox(i)}ot(this,qa,cl).call(this),F(this,We).finalize(),rn(this,al,!0)}};ze=new WeakMap;We=new WeakMap;ru=new WeakMap;Wn=new WeakMap;dn=new WeakMap;sn=new WeakMap;Ga=new WeakMap;Wa=new WeakMap;qd=new WeakMap;Dr=new WeakMap;Ur=new WeakMap;al=new WeakMap;Ud=new WeakSet;ix=function(t){if(typeof t!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(t.target instanceof lu))throw new TypeError("The target must be provided and an instance of Target.");if(t.video){if(!NT.includes(t.video.codec))throw new TypeError(`Unsupported video codec: ${t.video.codec}`);if(!Number.isInteger(t.video.width)||t.video.width<=0)throw new TypeError(`Invalid video width: ${t.video.width}. Must be a positive integer.`);if(!Number.isInteger(t.video.height)||t.video.height<=0)throw new TypeError(`Invalid video height: ${t.video.height}. Must be a positive integer.`);let e=t.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(n=>typeof n!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(t.video.frameRate!==void 0&&(!Number.isInteger(t.video.frameRate)||t.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${t.video.frameRate}. Must be a positive integer.`)}if(t.audio){if(!zT.includes(t.audio.codec))throw new TypeError(`Unsupported audio codec: ${t.audio.codec}`);if(!Number.isInteger(t.audio.numberOfChannels)||t.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${t.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(t.audio.sampleRate)||t.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${t.audio.sampleRate}. Must be a positive integer.`)}if(t.firstTimestampBehavior&&!kT.includes(t.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${t.firstTimestampBehavior}`);if(typeof t.fastStart=="object"){if(t.video){if(t.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(t.fastStart.expectedVideoChunks)||t.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(t.audio){if(t.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(t.fastStart.expectedAudioChunks)||t.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(t.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(t.minFragmentDuration!==void 0&&(!Number.isFinite(t.minFragmentDuration)||t.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};Nd=new WeakSet;sx=function(){if(F(this,We).writeBox(zw({holdsAvc:F(this,ze).video?.codec==="avc",fragmented:F(this,ze).fastStart==="fragmented"})),rn(this,ru,F(this,We).pos),F(this,ze).fastStart==="in-memory")rn(this,Wn,Id(!1));else if(F(this,ze).fastStart!=="fragmented"){if(typeof F(this,ze).fastStart=="object"){let t=ot(this,Yd,rx).call(this);F(this,We).seek(F(this,We).pos+t)}rn(this,Wn,Id(!0)),F(this,We).writeBox(F(this,Wn))}ot(this,qa,cl).call(this)};Yd=new WeakSet;rx=function(){if(typeof F(this,ze).fastStart!="object")return;let t=0,e=[F(this,ze).fastStart.expectedVideoChunks,F(this,ze).fastStart.expectedAudioChunks];for(let n of e)n&&(t+=8*Math.ceil(2/3*n),t+=4*n,t+=12*Math.ceil(2/3*n),t+=4*n,t+=8*n);return t+=4096,t};zd=new WeakSet;ax=function(){if(F(this,ze).video&&rn(this,dn,{id:1,info:{type:"video",codec:F(this,ze).video.codec,width:F(this,ze).video.width,height:F(this,ze).video.height,rotation:F(this,ze).video.rotation??0,decoderConfig:null},timescale:F(this,ze).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),F(this,ze).audio&&(rn(this,sn,{id:F(this,ze).video?2:1,info:{type:"audio",codec:F(this,ze).audio.codec,numberOfChannels:F(this,ze).audio.numberOfChannels,sampleRate:F(this,ze).audio.sampleRate,decoderConfig:null},timescale:F(this,ze).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),F(this,ze).audio.codec==="aac")){let t=ot(this,Zd,ox).call(this,2,F(this,ze).audio.sampleRate,F(this,ze).audio.numberOfChannels);F(this,sn).info.decoderConfig={codec:F(this,ze).audio.codec,description:t,numberOfChannels:F(this,ze).audio.numberOfChannels,sampleRate:F(this,ze).audio.sampleRate}}};Zd=new WeakSet;ox=function(t,e,n){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),r=n,a="";a+=t.toString(2).padStart(5,"0"),a+=s.toString(2).padStart(4,"0"),s===15&&(a+=e.toString(2).padStart(24,"0")),a+=r.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let l=new Uint8Array(a.length/8);for(let h=0;h<a.length;h+=8)l[h/8]=parseInt(a.slice(h,h+8),2);return l};eu=new WeakSet;Fd=function(t,e,n,i,s,r,a){let o=i/1e6,l=(i-(a??0))/1e6,h=s/1e6,u=ot(this,$d,lx).call(this,o,l,t);return o=u.presentationTimestamp,l=u.decodeTimestamp,r?.decoderConfig&&(t.info.decoderConfig===null?t.info.decoderConfig=r.decoderConfig:Object.assign(t.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:l,duration:h,data:e,size:e.byteLength,type:n,timescaleUnitsToNextSample:Ni(h,t.timescale)}};Di=new WeakSet;ps=function(t,e){F(this,ze).fastStart!=="fragmented"&&t.samples.push(e);let n=Ni(e.presentationTimestamp-e.decodeTimestamp,t.timescale);if(t.lastTimescaleUnits!==null){let s=Ni(e.decodeTimestamp,t.timescale,!1),r=Math.round(s-t.lastTimescaleUnits);if(t.lastTimescaleUnits+=r,t.lastSample.timescaleUnitsToNextSample=r,F(this,ze).fastStart!=="fragmented"){let a=nu(t.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=r,a.sampleCount++):a.sampleDelta===r?a.sampleCount++:(a.sampleCount--,t.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let o=nu(t.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===n?o.sampleCount++:t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n})}}else t.lastTimescaleUnits=0,F(this,ze).fastStart!=="fragmented"&&(t.timeToSampleTable.push({sampleCount:1,sampleDelta:Ni(e.duration,t.timescale)}),t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n}));t.lastSample=e;let i=!1;if(!t.currentChunk)i=!0;else{let s=e.presentationTimestamp-t.currentChunk.startTimestamp;if(F(this,ze).fastStart==="fragmented"){let r=F(this,dn)??F(this,sn),a=F(this,ze).minFragmentDuration??1;t===r&&e.type==="key"&&s>=a&&(i=!0,ot(this,ou,Jd).call(this))}else i=s>=.5}i&&(t.currentChunk&&ot(this,ol,au).call(this,t),t.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),t.currentChunk.samples.push(e)};$d=new WeakSet;lx=function(t,e,n){let i=F(this,ze).firstTimestampBehavior==="strict",s=n.lastDecodeTimestamp===-1;if(i&&s&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(F(this,ze).firstTimestampBehavior==="offset"||F(this,ze).firstTimestampBehavior==="cross-track-offset"){n.firstDecodeTimestamp===void 0&&(n.firstDecodeTimestamp=e);let a;F(this,ze).firstTimestampBehavior==="offset"?a=n.firstDecodeTimestamp:a=Math.min(F(this,dn)?.firstDecodeTimestamp??1/0,F(this,sn)?.firstDecodeTimestamp??1/0),e-=a,t-=a}if(e<n.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${n.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return n.lastDecodeTimestamp=e,{presentationTimestamp:t,decodeTimestamp:e}};ol=new WeakSet;au=function(t){if(F(this,ze).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(t.currentChunk){if(t.finalizedChunks.push(t.currentChunk),F(this,Wa).push(t.currentChunk),(t.compactlyCodedChunkTable.length===0||nu(t.compactlyCodedChunkTable).samplesPerChunk!==t.currentChunk.samples.length)&&t.compactlyCodedChunkTable.push({firstChunk:t.finalizedChunks.length,samplesPerChunk:t.currentChunk.samples.length}),F(this,ze).fastStart==="in-memory"){t.currentChunk.offset=0;return}t.currentChunk.offset=F(this,We).pos;for(let e of t.currentChunk.samples)F(this,We).write(e.data),e.data=null;ot(this,qa,cl).call(this)}};ou=new WeakSet;Jd=function(t=!0){if(F(this,ze).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[F(this,dn),F(this,sn)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let n=Dw(this,qd)._++;if(n===1){let o=Kh(e,F(this,Ga),!0);F(this,We).writeBox(o)}let i=F(this,We).pos,s=Yg(n,e);F(this,We).writeBox(s);{let o=Id(!1),l=0;for(let u of e)for(let d of u.currentChunk.samples)l+=d.size;let h=F(this,We).measureBox(o)+l;h>=2**32&&(o.largeSize=!0,h=F(this,We).measureBox(o)+l),o.size=h,F(this,We).writeBox(o)}for(let o of e){o.currentChunk.offset=F(this,We).pos,o.currentChunk.moofOffset=i;for(let l of o.currentChunk.samples)F(this,We).write(l.data),l.data=null}let r=F(this,We).pos;F(this,We).seek(F(this,We).offsets.get(s));let a=Yg(n,e);F(this,We).writeBox(a),F(this,We).seek(r);for(let o of e)o.finalizedChunks.push(o.currentChunk),F(this,Wa).push(o.currentChunk),o.currentChunk=null;t&&ot(this,qa,cl).call(this)};qa=new WeakSet;cl=function(){F(this,We)instanceof Xd&&F(this,We).flush()};tu=new WeakSet;kd=function(){if(F(this,al))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var uu={};Ev(uu,{createMixer:()=>cu,init:()=>Kd,mix:()=>xs,mute:()=>hu,sound:()=>gs});function cu(t){let e=0,n=()=>t?e:i.currentTime,i,s,r,a,o,l,h,u=0,d=0,f=!1;function c(){if(i){i.resume();return}try{i=t||new AudioContext,s=i.createGain();let v=i.createDynamicsCompressor();s.connect(v),v.connect(i.destination),s.gain.value=.52,r=i.createGain(),r.gain.value=0,r.connect(s),a=[1,1.008,2.01,3.98].map((M,E)=>{let A=i.createOscillator(),C=i.createGain();return C.gain.value=[.21,.1,.047,.02][E],A.type=E?"sine":"triangle",A.connect(C),C.connect(r),A.start(),A});let y=i.createBuffer(1,i.sampleRate*2,i.sampleRate),_=y.getChannelData(0);for(let M=0;M<_.length;M++)_[M]=Math.random()*2-1;l=i.createBufferSource(),l.buffer=y,l.loop=!0,h=i.createBiquadFilter(),o=i.createGain(),l.connect(h),h.connect(o),o.connect(s),o.gain.value=0,l.start()}catch{i=null}}function m(v,y,_,M,E="sine",A=n()){let C=E==="noise"?i.createBufferSource():i.createOscillator(),w=i.createGain();E==="noise"?C.buffer=l.buffer:(C.type=E,C.frequency.setValueAtTime(v,A),C.frequency.exponentialRampToValueAtTime(y,A+_)),w.gain.setValueAtTime(1e-4,A),w.gain.exponentialRampToValueAtTime(M,A+.009),w.gain.exponentialRampToValueAtTime(1e-4,A+_),C.connect(w),w.connect(s),C.start(A),C.stop(A+_+.01)}function x(v){if(i){if(v==="bump"||v==="ceiling"){m(196,37,.28,.46,"triangle"),m(0,0,.19,.28,"noise"),m(690,91,.125,.11,"sawtooth");return}if(v==="graze"){m(0,0,.17,.12,"noise"),m(1020,174,.22,.076,"triangle");return}if(v==="hit"||v==="crash"||v==="land")m(124,29,.46,.39,"triangle"),m(0,0,v==="crash"?.73:.24,.23,"noise");else if(v==="pad"||v==="pass")m(330,1320,.39,.17),m(660,1980,.52,.064);else if(v==="go"||v==="win")for(let y=0;y<3;y++)m([440,660,880][y],880,.52,.2,"sine",n()+.072*y);else m(v==="tick"?440:770,v==="tick"?440:500,.19,.16)}}function g(v){i&&s.gain.setTargetAtTime(v?0:.52,n(),.025)}function p(v,y=!1){if(!i)return;let _=n(),M=v?.focus||v?.me,E=M?M.speed/(v.arena?v.classic?42:57:100):0,A=M?.alive&&!y&&!v.broadcast;if(r.gain.setTargetAtTime(A?.29+.52*E:0,_,.07),o.gain.setTargetAtTime(A?.24*E*E:0,_,.09),h.frequency.setTargetAtTime(420+E*1260,_,.11),a.forEach((C,w)=>C.frequency.setTargetAtTime((57+E*147+(M?.boost?28:0)+Math.sin(_*6)*1.34)*[1,1.008,2.01,3.98][w],_,.04)),!M){f=!1;return}for(f||(u=0,d=_,f=!0),d<_&&(d=_);d<_+.12;){let C=u%16,w=[55,55,43.654,48.999][(u>>4)%4];if(C%4===0&&m(133,34,.34,.47,"sine",d),C%8===4&&m(0,0,.2,.11,"noise",d),C%2===0&&m(0,0,.052,.045,"noise",d),(C%4===2||C===7||C===13)&&m(w,w,.31,.29,"triangle",d),u>=32&&C%2===1){let S=w*[4,6,8,12,8,6,8,6][C>>1];m(S,S,.33,.045,"triangle",d)}d+=60/132/4,u++}}return{init:c,sound:x,mix:p,mute:g,at(v){e=v}}}var{init:Kd,sound:gs,mix:xs,mute:hu}=cu();var hx=()=>new Promise(t=>setTimeout(t,0)),hl=48e3,jd=1;async function OT(){if(!(!globalThis.AudioEncoder||!globalThis.OfflineAudioContext))for(let t of["mp4a.40.2","opus"]){let e={codec:t,sampleRate:hl,numberOfChannels:jd,bitrate:128e3};if((await AudioEncoder.isConfigSupported(e).catch(()=>null))?.supported)return e}}async function BT(t,e,n,i){let s=(await t.startRendering()).getChannelData(0),r=e.codec==="opus"?960:1024,a,o=new AudioEncoder({output:(l,h)=>{try{n.addAudioChunk(l,h)}catch(u){a=u}},error:l=>a=l});try{o.configure(e);for(let l=0;l<s.length;l+=r){i.throwIfAborted();let h=s.subarray(l,l+r),u=new AudioData({format:"f32",numberOfFrames:h.length,numberOfChannels:jd,sampleRate:hl,data:h,timestamp:Math.round(l*1e6/hl)});try{o.encode(u)}finally{u.close()}for(;o.encodeQueueSize>=48;)await hx(),i.throwIfAborted();if(a)throw a}if(await o.flush(),a)throw a}finally{o.state!=="closed"&&o.close()}}async function ux(t,e,n,i,s,r){let a=t.width,o=t.height,l={codec:"avc1.64002a",width:a,height:o,bitrate:22e6,framerate:60,latencyMode:"realtime",avc:{format:"avc"}};if(!globalThis.VideoEncoder||!(await VideoEncoder.isConfigSupported(l)).supported)throw new Error("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u7F16\u7801 H.264\uFF0C\u8BF7\u7528\u652F\u6301\u786C\u4EF6\u52A0\u901F\u7684 Edge \u6216 Chrome \u6253\u5F00\u6E38\u620F\u3002");let h=r?null:await OT(),u=h&&new OfflineAudioContext(1,e*800,hl),d=u&&cu(u);d?.init();let f=new Hd,c=new cx({target:f,video:{codec:"avc",width:a,height:o,frameRate:60},audio:h?{codec:h.codec==="opus"?"opus":"aac",sampleRate:hl,numberOfChannels:jd}:void 0,fastStart:"in-memory",firstTimestampBehavior:"offset"}),m,x=0,g=new VideoEncoder({output:(p,v)=>{try{c.addVideoChunk(p,v),x++}catch(y){m=y}},error:p=>m=p});try{g.configure(l);for(let p=0;p<e;p++){s.throwIfAborted(),d?.at(p/60),n(p,d);let v=new VideoFrame(t,{timestamp:Math.round(p*1e6/60),duration:Math.round(1e6/60)});try{g.encode(v,{keyFrame:p%60===0})}finally{v.close()}if((g.encodeQueueSize>=6||p%60===59)&&await g.flush(),p%8===0&&(i(Math.floor(p*98/e)),await hx()),m)throw m}if(await g.flush(),m)throw m;if(x!==e)throw new Error("\u89C6\u9891\u7F16\u7801\u65F6\u4E22\u5E27\uFF0C\u8BF7\u5173\u95ED\u5176\u4ED6\u89C6\u9891\u5E94\u7528\u540E\u91CD\u8BD5\u3002")}finally{g.state!=="closed"&&g.close()}return i(99),h&&await BT(u,h,c,s),s.throwIfAborted(),c.finalize(),{blob:new Blob([f.buffer],{type:"video/mp4"}),sound:!!h}}var an=t=>document.getElementById(t),VT=()=>new Promise(t=>setTimeout(t,0));function fx(t,e,n){let i=an("cinema"),s=an("footage"),r=an("moments"),a=an("saveMovie"),o=an("playClip"),l=an("clipSpeed"),h=an("exportClip"),u=an("clipInfo"),d=s.getContext("2d",{alpha:!1}),f,c,m,x,g=!0,p=!1,v=!1,y=!1,_=0;function M(){x&&URL.revokeObjectURL(x),x=null,a.hidden=!0,a.removeAttribute("href")}function E(){m?.abort(),cancelAnimationFrame(_),xs(null),M()}function A(){if(y)return w();v=!v,o.textContent=v?"\u7EE7\u7EED":"\u6682\u505C",v&&xs(null)}function C(L){an("watchFull").disabled=p,o.disabled=L||p,l.disabled=an("restartClip").disabled=p,h.textContent=p?"\u53D6\u6D88\u5BFC\u51FA":"\u5BFC\u51FA MP4";for(let U of r.children)U.disabled=p}async function w(L=!1){E(),m=new AbortController;let{signal:U}=m,{reel:P,dye:Y}=f;v=y=!1,p=L,C(!0),o.textContent="\u6682\u505C",l.textContent=g?"\u91CD\u70B9\u6162\u653E":"\u5168\u7A0B\u539F\u901F",u.textContent="\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u2026";let V=c,O=Wg(V,g),z=[...V.ids,V.target],Z=null,re=($,B,ae)=>{K.stepN<V.start||!ae||(["crash","bump","graze","hit","ceiling"].includes(B)&&t.explode(ae,B==="crash"?140:B==="graze"?21:43),z.includes(ae.i)&&Z?.sound(B))},K=P.restore(re),oe=Jh(V,K),Ae="1080p  /  60 FPS\u3000\xB7\u3000"+(O.length/60).toFixed(1)+" \u79D2",Ue=$=>{U.aborted||(xs(null),p=!1,y=!0,o.textContent="\u91CD\u64AD",u.textContent=$,C(!1))},Ne=$=>Ue("\u672A\u5B8C\u6210\u3000"+$.message);try{let B=function(lt,D){let it=O[lt];for(Z=D;K.stepN<it.tick;){if(K.over)throw new Error("\u56DE\u653E\u4E0E\u539F\u5C40\u4E0D\u4E00\u81F4");K.step(1/120,null),oe.update(),t.track(K)}D?.mix(K,!0),t.render(K,Math.max(1,K.stepN-$)/120,2,K.time,oe.direct),$=K.stepN,qg(d,an("world"),V,K,it,e,Y)},Oe=function(lt){if(!U.aborted){if(!v&&!document.hidden){ae+=Me===null?0:Math.min(100,lt-Me);let D=Math.min(O.length-1,Math.floor(ae*.06));if(D!==ve){try{B(D,uu)}catch(it){Ne(it);return}ve=D}if(D===O.length-1){Ue(Ae);return}}Me=lt,_=requestAnimationFrame(Oe)}};for(t.film(!0,L),t.reset(),d.fillStyle="#06101b",d.fillRect(0,0,s.width,s.height);K.stepN<V.start;){let lt=performance.now()+15;for(;K.stepN<V.start&&performance.now()<lt;){if(K.over)throw new Error("\u56DE\u653E\u63D0\u524D\u7ED3\u675F");K.step(1/120,null)}u.textContent="\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u3000"+Math.round(100*K.stepN/V.start)+"%",await VT(),U.throwIfAborted()}oe.update();let $=K.stepN;if(L){let lt=it=>u.textContent="\u6B63\u5728\u5BFC\u51FA MP4\u3000"+it+"%",D=await ux(s,O.length,B,lt,U,n());U.throwIfAborted(),a.href=x=URL.createObjectURL(D.blob),a.download="RIFT-"+K.seed+"-"+V.title.replaceAll(" \xB7 ","-")+"-"+Math.floor(V.start/120)+"s-"+(g?"\u6162\u653E":"\u539F\u901F")+".mp4",a.hidden=!1,Ue("\u5DF2\u751F\u6210 "+(D.blob.size/1048576).toFixed(1)+" MB"+(D.sound?"":" \xB7 \u65E0\u58F0")),a.click();return}C(!1),u.textContent=Ae;let ae=0,Me=null,ve=-1;_=requestAnimationFrame(Oe)}catch($){Ne($)}}function S(L,U,P,Y,V){if(!(i.open||!P.length)){f={reel:U,dye:Y,fullMatch:V},an("filmTitle").textContent=V?rs[L.mode]+" \xB7 \u7CBE\u5F69\u56DE\u653E":"\u7CBE\u5F69\u56DE\u653E",an("watchFull").hidden=!V,an("exitCinema").textContent=V?"\u8FD4\u56DE\u8F66\u5E93":"\u8FD4\u56DE\u7ED3\u7B97",r.replaceChildren(),an("matchNo").textContent="#"+L.seed+"\u3000/\u3000"+P.length+" \u6BB5";for(let O of P){let z=document.createElement("button"),Z=document.createElement("time"),re=document.createElement("strong"),K=document.createElement("span");Z.textContent=e(O.start/120).slice(0,5)+" \u2013 "+e(Math.ceil(O.end/120)).slice(0,5),re.textContent=O.title,K.textContent=Xg(O,L),z.append(Z,re,K),z.onclick=()=>{for(let oe of r.children)oe.setAttribute("aria-pressed",String(oe===z));c=O,w()},r.append(z)}i.showModal(),r.firstChild.click()}}o.onclick=A,h.onclick=()=>w(!p),l.onclick=()=>{g=!g,w()},an("restartClip").onclick=()=>w();function I(){E(),i.close(),t.film(!1),t.reset(),r.replaceChildren(),f=c=null}return i.oncancel=L=>{L.preventDefault(),I()},an("watchFull").onclick=()=>{let L=f.fullMatch;I(),L()},an("exitCinema").onclick=I,{open:S,visible:()=>i.open}}function dx(t){let e=Gg(t),n=t.bikes.map(()=>[]),i=1/30,s=0,r=0;function a(){e.sample();let o=t.time+1e-6>=s;if(!(!o&&!t.over&&r===t.left)){o&&(s=t.time+i),r=t.left;for(let l of t.bikes){let h=n[l.i];h.at(-1)?.out||!o&&!t.over&&l.alive||h.push({t:t.time,x:l.x,z:l.z,y:l.y,out:!l.alive})}if(n.some(l=>l.length>=12e3)){i*=2;for(let l=0;l<n.length;l++)n[l]=n[l].filter((h,u,d)=>!(u%2)||u===d.length-1)}}}return a(),{sample:a,tracks:n,reel:e}}function fu(t,e){let n=0,i=t.length;for(;n<i;){let s=n+i>>1;t[s].t<=e+1e-6?n=s+1:i=s}return n}function ul(t){if(!t.alive)return"\u5DF2\u51FA\u5C40";if(t.task?.active){let e={leap:"\u7A7A\u4E2D\u622A\u51FB",landing:"\u5C01\u5835\u843D\u70B9",wait:"\u7B49\u5F85\u63A5\u5E94",cover:"\u9884\u5224\u8DF3\u8DC3"};if(e[t.task.phase])return e[t.task.phase]}return Xh[t.role]?.[0]||"\u5F85\u547D"}function px(t){for(let e=1;e<=t.bikes.length;e++){let n=t.bikes[(t.focus.i+e)%t.bikes.length];if(n.alive){t.focus=n;return}}}function mx(t,e,n){return t.bikes.filter(i=>i.team!==e.team&&i.killer===e.i&&i.deadAt<=n+1e-6).length}function gx(t,e,n){let i=t.me,s=!!((t.overview||n)&&!e&&!t.broadcast&&!t.replay&&!t.over&&i.alive);s!==!!t.mapPilot&&(t.mapPilot=s,!(!i.alive||t.over)&&(t.focus=i,t.guide=null,i.plan=i.counter=i.boostRequest=null,i.decision=i.escapeUntil=0,t.plannedCount=null,!s&&i.squad.runner===i&&(i.shortcut=null,i.squad.runner=null)))}function fl(t){if(!t.mapPilot||!t.me.alive)return"";let e=t.me;return(e.squad.some(i=>i!==e&&i.alive)?"\u961F\u53CB\u6307\u6325":"\u81EA\u52A8\u9A7E\u9A76")+" \xB7 "+ul(e)+(e.target?.alive?" \u2192 "+e.target.name:"")}function xx(t,e,n){return e||t.mapPilot?null:n}var rt=t=>document.getElementById(t),du=t=>String(t.i+1).padStart(2,"0"),vx=t=>t.name.replace("\u2726 ",""),qn=(t,e)=>{t.textContent!==e&&(t.textContent=e)},yx=(t,e)=>{let n=document.createElement("button");return n.textContent=t,n.onclick=()=>{e(),n.blur()},n};function _x(t,e,n){let i=rt("board"),s=rt("plot"),r=s.getContext("2d"),a,o,l,h,u,d,f,c,m,x,g,p,v,y=()=>!i.hidden;function _(L){g=g===L?-1:L,p=-1,l&&!a.mapPilot&&g>=0&&a.bikes[g].alive&&(a.directed=!1,a.focus=a.bikes[g]),S()}s.onclick=L=>{let U=s.getBoundingClientRect(),P=Math.min(U.width,U.height),Y=(L.clientX-U.left-U.width/2)*1e3/P+500,V=(L.clientY-U.top-U.height/2)*1e3/P+500,O,z=Math.max(24,16e3/P);for(let Z of x){let re=Math.hypot(Z.x-Y,Z.z-V);re<=z&&(z=re,O=Z)}O&&_(O.i)};function M(){h=!h,!l&&h&&u>=a.time&&(u=0),S()}rt("boardPause").onclick=M,rt("exitBoard").onclick=A,rt("boardOrder").onclick=()=>{!l||!h||!a.mapPilot||a.mode!==0||a.allies<2||(n(),S())},rt("entire").onclick=()=>{h=!1,u=a.time,S()},rt("timeline").oninput=L=>{u=+L.target.value,h=!1,S()};function E(L,U,P,Y){a=L,o=U,l=P,v=document.activeElement,i.hidden=!1;let V=Math.min(1600,Math.max(800,Math.round(Math.min(innerWidth,innerHeight)*2)));s.width!==V&&(s.width=s.height=V),rt("hud").inert=rt("layer").inert=!0,rt("exitBoard").focus(),h=l,g=p=-1,u=a.time,d=-1,m=z=>z.team===0?Y:z.dye,qn(rt("boardTitle"),l?"\u5B9E\u65F6\u6218\u672F":"\u672C\u5C40\u8DEF\u7EBF\u56FE"),qn(rt("boardMode"),rs[a.mode]+"\u3000/\u3000#"+a.seed),qn(rt("jobTitle"),l?"\u5F53\u524D\u5206\u5DE5":"\u5B58\u6D3B\u65F6\u95F4"),qn(rt("targetTitle"),l?"\u9501\u5B9A\u76EE\u6807":"\u5C01\u9501\u6570"),rt("scrub").hidden=l,rt("timeline").max=a.time,rt("timeline").step="any",rt("boardMeta").hidden=!l,rt("legend").innerHTML=l?"<span><b>\u2501</b>\u8FD1 3 \u79D2</span><span><b>\u2504\u27A4</b>\u9884\u8BA1 2 \u79D2</span><span><b>\u25CE</b>\u9009\u4E2D\u76EE\u6807</span>":"<span><b>\u25CB</b>\u8D77\u70B9</span><span><b>\xD7</b>\u51FA\u5C40</span><span><b>\u25CF</b>\u5F53\u524D\u4F4D\u7F6E</span>";let O=[[-1,"\u5168\u573A"]];!l&&!a.broadcast&&O.push([-2,"\u4E2A\u4EBA"]),a.mode!==2&&a.squads.forEach((z,Z)=>O.push([Z,a.mode===1?["\u72EC\u884C","\u8FFD\u51FB\u961F"][Z]:["A \u961F","B \u961F","C \u961F","D \u961F"][Z]])),c=O.map(([z,Z])=>{let re=yx(Z,()=>{g=z===-2?0:-1,p=z<0?-1:z,S()});if(z>=0){let K=document.createElement("i");K.style.color=m(a.squads[z][0]),re.prepend(K)}return{id:z,el:re}}),rt("teams").replaceChildren(...c.map(z=>z.el)),f=a.bikes.map(z=>{let Z=yx("",()=>_(z.i));Z.className="rider",Z.style.setProperty("--ink",m(z)),Z.innerHTML="<b></b><strong></strong><span></span><em></em>";let[re,K,oe,Ae]=Z.children;return re.textContent=du(z),K.textContent=z.name,{el:Z,role:oe,target:Ae}}),rt("roster").replaceChildren(...f.map(z=>z.el)),rt("roster").scrollTop=0,S()}function A(){y()&&(i.hidden=!0,l&&e(),rt("hud").inert=rt("layer").inert=!1,v?.isConnected&&v.focus(),a=o=v=m=null)}function C(L){y()&&(l?u=a.time:h&&(u=Math.min(a.time,u+L*2),u>=a.time&&(h=!1)),(Math.abs(u-d)>=.08||u!==d&&(!h||a.over))&&S())}function w(L){if(!y())return!1;if(L.code==="Tab"){let U=[...i.querySelectorAll("button,input")].filter(Y=>!Y.disabled&&!Y.closest("[hidden]")),P=U.indexOf(document.activeElement);U[(P+(L.shiftKey?-1:1)+U.length)%U.length].focus()}else{if(L.code==="Enter"&&document.activeElement?.tagName==="BUTTON")return!0;if(L.code.startsWith("Arrow")&&L.target===rt("timeline"))return!0;L.repeat||(["Escape","KeyZ","KeyL"].includes(L.code)&&A(),L.code==="KeyQ"&&rt("boardOrder").click(),["Space","KeyP"].includes(L.code)&&M())}return L.preventDefault(),!0}function S(){d=u,qn(rt("boardTime"),t(u)),qn(rt("boardPause"),l?h?"\u6682\u505C":"\u7EE7\u7EED":h?"\u6682\u505C":"\u56DE\u653E \xD72"),l||(rt("timeline").value=u),qn(rt("boardMeta"),(h?"LIVE":"HOLD")+"\u3000/\u3000"+a.left+" \u8F86\u5B58\u6D3B");let L=l&&a.mapPilot&&a.me.alive;if(rt("boardDrive").hidden=!L,qn(rt("exitBoard"),L?"\u63A5\u7BA1\u9A7E\u9A76":"\u5173\u95ED"),L){qn(rt("boardPilot"),fl(a));let z=a.me.squad;rt("boardOrder").hidden=a.mode!==0||a.allies<2||!a.district,rt("boardOrder").disabled=!h,qn(rt("boardOrder"),z.commandUntil>a.time&&!(z.order>a.time)?"\u96C6\u4E2D\u56F4\u5835":"\u534F\u540C\u5206\u5DE5")}for(let{id:z,el:Z}of c)Z.setAttribute("aria-pressed",String(z===-2?g===0:g<0&&p===z));l&&g>=0&&!a.bikes[g].alive&&(g=-1);let U=a.bikes[g],P=l&&U?.alive&&U.target?.alive?U.target:null,Y=z=>P&&z.alive&&z.team===U.team&&z.target===P,V=z=>g>=0?z===U||Y(z):p<0||z.team===p;for(let z of a.bikes){let{el:Z,role:re,target:K}=f[z.i],oe=l&&z.alive&&z.target?.alive?z.target:null;Z.hidden=p>=0&&z.team!==p,Z.disabled=l&&!z.alive,Z.classList.toggle("linked",!!Y(z)),Z.classList.toggle("out",!z.alive&&(l||u>=z.deadAt)),Z.setAttribute("aria-pressed",String(z===U)),qn(re,l?ul(z):t(Math.min(u,z.deadAt??u))),qn(K,l?oe?"\u2192 "+vx(oe):"\u2014":String(mx(a,z,u))),Z.style.setProperty("--to",oe?m(oe):"#b2c4d5")}let O=U&&o.tracks[U.i];qn(rt("boardHint"),U?du(U)+" "+U.name+"\u3000"+(l?U.alive?ul(U)+"\u3000"+Math.round(U.y)+" m"+(P?"\u3000\u2192 "+du(P)+" "+vx(P)+"\u3000\xB7\u3000"+a.bikes.filter(Y).length+" \u4EBA\u534F\u540C":""):"\u5DF2\u51FA\u5C40":(U.deadAt<=u?"\u5DF2\u51FA\u5C40":"\u5B58\u6D3B")+"\u3000\xB7\u3000\u9AD8\u5EA6 "+O[fu(O,u)-1].y.toFixed(1)+" m\u3000\xB7\u3000\u518D\u6B21\u70B9\u51FB\u663E\u793A\u5168\u573A"):l?L?"\u70B9\u9009\u67E5\u770B\u914D\u5408\u4E0E\u76EE\u6807\uFF0C\u63A5\u7BA1\u540E\u56DE\u5230\u81EA\u5DF1\u7684\u8F66":"\u70B9\u9009\u8F66\u624B\u8DDF\u968F\uFF0C\u7A81\u51FA\u663E\u793A\u5171\u540C\u56F4\u5835\u7684\u961F\u53CB\u4E0E\u76EE\u6807":"\u70B9\u9009\u8F66\u624B\u67E5\u770B\u4E2A\u4EBA\u8DEF\u7EBF\uFF0C\u62D6\u52A8\u65F6\u95F4\u8F74\u56DE\u770B\u672C\u5C40"),I(V,P)}function I(L,U){let P=r,Y=444/(a.district?Gt:156),V=K=>500+K*Y;P.setTransform(s.width/1e3,0,0,s.height/1e3,0,0),P.clearRect(0,0,1e3,1e3),P.lineJoin=P.lineCap="round",P.beginPath(),P.roundRect(56,56,888,888,a.district?At*Y:0),P.fillStyle="#081727",P.fill(),P.strokeStyle="#6999b4",P.lineWidth=2,P.stroke(),P.save(),P.clip(),P.lineWidth=1,P.strokeStyle="#213449";for(let K=1;K<16;K++){let oe=56+K*55.5;P.beginPath(),P.moveTo(oe,56),P.lineTo(oe,944),P.moveTo(56,oe),P.lineTo(944,oe),P.stroke()}for(let K of a.district?In:yn){if(K.code==="BASE"||K.road)continue;let oe=K.axis?"#c5ed76":Math.max(K.h,K.end)>20?"#b497ff":"#55eaca";P.fillStyle=oe+"12",P.strokeStyle=oe+"42";let Ae=[V(K.x0),V(K.z0),(K.x1-K.x0)*Y,(K.z1-K.z0)*Y];P.fillRect(...Ae),P.strokeRect(...Ae)}P.restore();function O(K,oe,Ae,Ue,Ne,$=[]){if(!(Ae-oe<2)){P.setLineDash($),P.strokeStyle=Ue,P.lineWidth=Ne,P.beginPath();for(let B=oe;B<Ae;B++){let ae=K[B];P.lineTo(V(ae.x),V(ae.z))}P.stroke(),P.setLineDash([])}}function z(K,oe,Ae,Ue,Ne){P.strokeStyle=Ue,P.lineWidth=Ne,P.beginPath(),P.arc(K,oe,Ae,0,Math.PI*2),P.stroke()}let Z=[];for(let K of a.bikes){let oe=o.tracks[K.i],Ae=fu(oe,u);if(!Ae)continue;let Ue=L(K),Ne=m(K),$=l?K:oe[Ae-1];if(!Ue&&!l||l&&!K.alive)continue;let B=g===K.i||(!l||a.mapPilot)&&!a.broadcast&&g<0&&K.i===0;if(P.globalAlpha=Ue?B?1:l?.6:.72:.11,l||z(V(oe[0].x),V(oe[0].z),7,Ne,3),O(oe,l?fu(oe,u-3):0,Ae,Ne,B?5:3),l&&(Ue||K===U)){let ae=Qo(K,a);if(P.globalAlpha=Ue?1:.65,O(ae,0,ae.length,Ne,B?5:3.7,[9,8]),ae.length>1){let Me=ae.at(-1),ve=ae.at(-2);P.save(),P.translate(V(Me.x),V(Me.z)),P.rotate(Math.atan2(Me.z-ve.z,Me.x-ve.x)),P.fillStyle=Ne,P.beginPath(),P.moveTo(4,0),P.lineTo(-11,-7),P.lineTo(-9,0),P.lineTo(-11,7),P.fill(),P.restore()}}P.globalAlpha=1,Z.push({i:K.i,x:V($.x),z:V($.z),color:Ne,active:Ue||K===U,out:!l&&$.out})}U&&z(V(U.x),V(U.z),17,"#ffe990",3),x=[...Z];let re=[];for(let K of Z){let{x:oe,z:Ae,color:Ue,i:Ne}=K;if(P.globalAlpha=K.active?1:.27,P.fillStyle=Ue,P.strokeStyle="#08121c",P.lineWidth=2.5,P.beginPath(),K.out?(P.moveTo(oe-7,Ae-7),P.lineTo(oe+7,Ae+7),P.moveTo(oe-7,Ae+7),P.lineTo(oe+7,Ae-7),P.strokeStyle=Ue,P.lineWidth=4):(P.arc(oe,Ae,7,0,Math.PI*2),P.fill()),P.stroke(),!K.active)continue;let $,B;for(let ae=0;ae<48;ae++){let Me=ae*2.4-.8,ve=32+Math.floor(ae/8)*28;if($=ne(oe+Math.cos(Me)*ve,24,976),B=ne(Ae+Math.sin(Me)*ve,20,980),re.every(Oe=>Math.abs(Oe.x-$)>46||Math.abs(Oe.z-B)>33)&&Z.every(Oe=>Math.abs(Oe.x-$)>28||Math.abs(Oe.z-B)>22))break}re.push({x:$,z:B,i:Ne}),P.strokeStyle=Ue,P.lineWidth=1.5,P.beginPath(),P.moveTo(oe,Ae),P.lineTo($,B),P.stroke(),P.fillStyle=g===Ne?Ue:"#051221",P.beginPath(),P.roundRect($-20,B-14,40,28,5),P.fill(),P.stroke(),P.fillStyle=g===Ne?"#051221":Ue,P.font="bold 21px Menlo,monospace",P.textAlign="center",P.textBaseline="middle",P.fillText(du(a.bikes[Ne]),$,B+1)}x.push(...re),P.globalAlpha=1}return{open:E,close:A,visible:y,tick:C,key:w,paused:()=>y()&&l&&!h}}var Mx=globalThis.riftData["best-team"];var Sx=globalThis.riftData["best-hunt"];var wx=globalThis.riftData["best-solo"];var Qd=globalThis.riftData["team-3"];var ep=[[0,0,2],[19,0,1],[31,1,2],[39,1,1],[43.6,6,1],[48,3,2],[54,3,1,"ONYX \u7D27\u8FFD YUKI"],[55.6,0,1,"APEX \u4ECE\u4FA7\u9762\u5207\u5165"],[57.5,0,.5,"\u4E24\u7FFC\u5939\u51FB\u3000\xB7\u3000APEX \u8D34\u9632\uFF0CONYX \u6A2A\u5207"],[60.5,0,1],[66.4,0,1,"ONYX \u62A2\u5230\u524D\u65B9"],[68.85,0,.5,"YUKI \u8D77\u8DF3\u7A81\u56F4"],[69.5,0,.25,"ONYX \u8D77\u8DF3\u622A\u51FB"],[70.4,3,1],[72,3,4],[89,10,4],[108,10,1],[114,4,2],[121,4,1],[124.65,8,4],[151,1,2],[158,1,4],[180,10,4],[201,10,1],[207.5,8,4],[232,8,1,"\u4E8C\u5BF9\u4E00\u3000\xB7\u3000ARC \u4E0E ECHO \u8FFD\u51FB RAI"],[239.5,8,.5,"ARC \u6A2A\u5207\u5C01\u8DEF"]];function Tx(t){let e=ep.length-1;for(;e&&t<ep[e][0];)e--;return ep[e]}function Ex(t,e){let n=t.time,i=n>=56.75&&n<61,s=n>=66.4&&n<70.4;if(!i&&!s)return;let[r,,,a,,o]=t.bikes,l=new te().copy(r.p).add(a.p).add(o.p).multiplyScalar(1/3);l.y+=1.15;let h=ne((n-67.7)/1.1,0,1),u=h*h*(3-2*h),d=i?new te(-10,23,16):new te(-27+u*10,18-u*7,-6);e.up.set(0,1,0),e.position.copy(l).add(d),e.lookAt(l);let f=e.quaternion.clone().invert(),c=Math.tan(Math.PI/6),m=0;for(let x of[r,a,o]){let g=x.p.clone().sub(e.position).applyQuaternion(f),p=Math.max((Math.abs(g.x)+2.5)/e.aspect,Math.abs(g.y)+2.5);m=Math.max(m,g.z+p/(.8*c))}e.position.addScaledVector(d.normalize(),m),e.fov=60}var dl=[Mx,Sx,wx],pu=["team","hunt","solo"],tp=Qd;function np(t,e){let n=Fa(!0,e,t.seed,t.mode??0);return n.broadcast=!0,n.me.name="APEX",n.replay=Dh(t),n}function Ax(t,e){if(e===Qd)return{jump:6480,at:()=>Tx(t.time),lens:d=>Ex(t,d),update:()=>{}};let n=e.clips,i=e.results.map(([d,f],c)=>({attacker:d,tick:f,victim:c})).filter(d=>d.tick>0).sort((d,f)=>d.tick-f.tick),s=e.results.findIndex(([,d])=>d===0),r,a,o=-1;function l(){return n.find(d=>t.stepN>=d.start&&t.stepN<=d.end)}function h(){let d=l();if(d){let v=d.marks.some(_=>_.at-t.stepN<=132&&_.at-t.stepN>=-48)||d.chain&&Math.abs(t.stepN-d.first)<125,y=[d.target,...d.ids].find(_=>t.bikes[_].alive)??t.focus.i;return[d.start/120,y,v?.5:1,Cd(d,t.stepN)]}let f=i.find(v=>v.tick>=t.stepN),c=f?f.tick-t.stepN:1/0,m=f&&c<600,x=t.mode===1?0:s,g=m?f.victim:x,p=c<100?.5:m?1:c<1440?2:4;return[t.time,t.bikes[g]?.alive?g:t.focus.i,p]}function u(){let d=l();(d!==r||t.stepN-o>1)&&(r=d,a=d?Jh(d,t):null),o=t.stepN,a?.update(!1)}return{cutaway:!0,jump:n[0].start,at:h,update:u,get lens(){return a?.direct}}}var bx=globalThis.riftData.road;var Cx=globalThis.riftData.mid;var Rx=globalThis.riftData.far;var Ix=globalThis.riftData.strix;var Nn=t=>new $e(t).convertLinearToSRGB(),ip={value:0},sp={value:-2e3},rp={value:2e3},ap={value:0},HT={value:new te(.93,.158,-.52).normalize()},mu={value:new te},vi={value:Nn(as[0])},gu={value:0},Px=`
varying vec3 wp,vn;varying vec2 st;
uniform vec3 sun,player,paint;
uniform float time,night,cutY,filmY;
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
vec3 mist(vec3 c){
 vec3 d=wp-cameraPosition;float l=length(d);float h=pow(max(0.,dot(normalize(d),sun)),5.);
 vec3 fog=mix(vec3(.33,.51,.64),vec3(1.,.61,.39),h);
 fog=mix(fog,vec3(.068,.147,.258),night);return mix(c,fog,1.-exp(-.00195*max(0.,l-26.)-.017*max(0.,-wp.y-6.))); }
`;function _n(t,e={},n={},i="",s=""){return new on({uniforms:{time:ap,night:ip,cutY:sp,filmY:rp,sun:HT,player:mu,paint:vi,...n},vertexShader:Px+s+"void main(){wp=(modelMatrix*vec4(position,1)).xyz;vn=mat3(modelMatrix)*normal;st=uv;"+i+"gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:Px+s.replace(/attribute [^;]+;/g,"")+t.replace(/void main\(\)\s*\{/,"void main(){if(wp.y<cutY)discard;"),...e})}function Un(t,e,n){let i=new Ot(e,n);return t.add(i),i}function Ux(t){let e=Un(t,new Io(1600,48,32),_n(`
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
 `,{side:ln,depthWrite:!1}));return e.renderOrder=-10,e}var Lx=2,An=()=>(Lx=Math.imul(Lx,1664525)+1013904223>>>0)/4294967296,Zt=class{constructor(){no(this,"p",[]);no(this,"c",[]);no(this,"uv",[]);no(this,"idx",[])}quad(e,n,i,s,r,a=1,o=1){let l=this.p.length/3,h=typeof r=="string"?Nn(r):r;for(let u of[e,n,i,s])this.p.push(u.x,u.y,u.z),this.c.push(h.r,h.g,h.b);this.uv.push(0,0,a,0,a,o,0,o),this.idx.push(l,l+1,l+2,l,l+2,l+3)}box(e,n,i,s,r,a){let o=n.clone().sub(e).normalize(),l=a?a.clone():o.clone().cross(Math.abs(o.y)>.999?new te(0,0,1):new te(0,1,0)).normalize(),h=l.clone().cross(o).normalize(),u=[e,n].flatMap(d=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([f,c])=>d.clone().addScaledVector(l,f*i*.5).addScaledVector(h,c*s*.5)));for(let d=0;d<4;d++){let f=(d+1)%4;this.quad(u[d],u[f],u[f+4],u[d+4],r)}this.quad(u[0],u[1],u[2],u[3],r),this.quad(u[7],u[6],u[5],u[4],r)}build(e,n="gl_FragColor=vec4(mist(vCol),1.);"){let i=new Dt;for(let[s,r,a]of[["position",this.p,3],["uv",this.uv,2],["aCol",this.c,3]])i.setAttribute(s,new It(r,a));return i.setIndex(this.idx),i.computeVertexNormals(),Un(e,i,_n("void main(){"+n+"}",{side:Pt},{},"vCol=aCol;","attribute vec3 aCol;varying vec3 vCol;"))}},Fr="#58e9ff",Ya="#ff5629",Nx="#ddffff",kr="#101928",op="#233347";function zx(t){let e=new Zt,n=new Zt;function i(s,r,a,o,l,h){let u=l+120,d=Nn(["#091629","#172439","#1c3249","#0d1928","#121a2d"][h]),f=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([c,m])=>new te(s+c*a*.5,l,r+m*o*.5));for(let c=0;c<4;c++){let m=f[c],x=f[(c+1)%4],g=p=>new te(p.x,-120,p.z);e.quad(g(m),g(x),x,m,d.clone().multiplyScalar(c%2?.76:1.13),c%2?o:a,u)}if(n.quad(...f,op),a>12&&l>5){let c=An()<.56?Ya:Fr,m=(p,v)=>f[p].clone().add(new te(0,v,0));if(An()<.68)for(let p of[0,2])n.box(m(p,-u*.5),m(p,-3),.54,.48,c);n.box(m(2,-1),m(3,-1),.26,.5,Nx);let x=new te(s,l,r),g=x.clone();g.y+=An()*35+6,n.box(x,g,.72,.72,kr),n.box(g,g.clone().add(new te(0,1.6,0)),1,1,Ya)}}for(let s=0;s<1e3;s++){let r=An()*2160-1080,a=An()*2160-1080,o=An()*38+13,l=An()*35+13;if(Math.abs(r)<Gt+46&&Math.abs(a)<Gt+46)continue;let h=8+Math.pow(An(),3)*223;r>0&&a<0&&Math.abs(a/r+.55)<.235&&(h=Math.min(48,h*.22));let u=Math.floor(An()*5);i(r,a,o,l,h,u),h>60&&i(r+.09*o,a,o*.67,l*.82,h+An()*39,u)}for(let s=0;s<650;s++)i(1500*An()-750,1500*An()-750,17+An()*30,22+An()*24,-28-An()*64,0);e.build(t,`
  vec2 p=st*vec2(.57,.84);vec2 id=floor(p);float n=hash(id);vec2 f=fract(p);
  float col=hash(vec2(id.x,13.));float panel=hash(floor(p/vec2(3.,16.)));
  float win=step(.24,f.y)*step(.26,f.x)*step(.67,n)*step(.46,panel);
  vec3 c=vCol*(.65+.5*col+step(.84,f.y)*.25+panel*.4)+vec3(.018,.04,.055)*step(.94,f.x);
  c+=mix(vec3(.21,.66,.9),vec3(1.,.55,.29),step(.74,panel))*win*col;
  c+=vec3(.27,.53,.74)*step(.985,col)*step(.49,panel);
  c+=.34*vec3(1.,.41,.2)*pow(max(0.,dot(normalize(wp-cameraPosition),sun)),14.)*col;
  gl_FragColor=vec4(mist(c),1.);`);for(let s=0;s<5;s++){let r=727+s*51;for(let a=0;a<128;a++){let o=(l,h,u)=>new te((r+h)*Math.cos(Qn*l/128),92+s*14+Math.sin(l*Qn/128+s)*68+u,(r+h)*Math.sin(Qn*l/128));n.box(o(a,0,0),o(a+1,0,0),11,3.8,kr),n.box(o(a,-5.7,1),o(a+1,-5.7,1),.6,.9,s%2?Fr:Ya),a%8||n.box(o(a,0,-200),o(a,0,-2),5,7,kr)}}n.build(t)}var GT=`
float stripe(float x,float w){float f=max(fwidth(x)*.68,.0002);return 1.-smoothstep(w-f,w+f,abs(x));}
float grid(float x,float scale,float width){return stripe((fract(x/scale+.5)-.5)*scale,width);}
`;function WT(t,e){let n=e===0,i=n?54:Gt*2,s=new En(i,i).rotateX(-Math.PI/2),r={value:null},a={value:new Ze},o=_n(GT+`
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
 `,{side:Pt},{reflection:r,size:a});return{obj:Un(t,s,o),rt:r,res:a}}var XT={Groove:["#04070b",.025],Ceramic:["#f5f2e9",.44],Livery:["#f42",.38],Carbon:["#161e2d",.29],Rubber:["#141622",.08],Titanium:["#53606c",.66],Alloy:["#bdc9cd",.65],Leather:["#333746",.13],Glass:["#0e2036",.81],Visor:["#fa4516",.97],Arc:["#ff5016",-1],Beam:["#cfffff",-1],Core:["#fff0ae",-1],Tail:["#ff2411",-1]},Za={};function Dx(t){if(Za[t])return Za[t];let e=[Rx,Cx,bx,Ix][t],n=new Dt,i=0,s=Object.entries(e).map(([l,h])=>{let[u,d]=l.split("_"),[f,c]=XT[u],m=Nn(f),x=h instanceof Int16Array?h:new Int16Array(Uint8Array.from(atob(h),g=>g.charCodeAt(0)).buffer);return i+=x.length/6,[x,[m.r,m.g,m.b,c,+(u==="Livery"||u==="Arc"||u==="Visor"),+(u==="Tail"),d==="front"?1:d==="rear"?-1:0]]}),r=new Float32Array(i*13),a=0;for(let[l,h]of s)for(let u=0;u<l.length;u+=6){for(let d=0;d<6;d++)r[a++]=l[u+d]/12e3;for(let d=0;d<7;d++)r[a++]=h[d]}let o=new fa(r,13);for(let[l,h]of["position","normal","aCol","props","wheel"].entries())n.setAttribute(h,new lr(o,l===4?1:3,l*3));return n.boundingSphere=new wi(new te(0,1,0),2.52),Za[t]=n,n}function lp(t,e){let n=new gn;t.add(n);let i=e?{value:Nn(as[e])}:vi,s=_n(`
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
 `,{},{livery:i,spill:{value:new $e(0)},source:{value:new te},brake:e?{value:0}:gu,distanceRolled:{value:0}},`
 vec3 pos=position,n=normal;
 loc=pos;vCol=aCol;fp=props;
 if(abs(wheel)>.5){
   vec2 axle=wheel>0.?vec2(.586,-1.24):vec2(.655,1.22);
   float a=-distanceRolled/axle.x;
   mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
   pos.yz=rot*(pos.yz-axle)+axle;n.yz=rot*n.yz;
 }
 wp=(modelMatrix*vec4(pos,1)).xyz;vn=mat3(modelMatrix)*n;
 `,"uniform float distanceRolled;attribute float wheel;attribute vec3 aCol;attribute vec3 props;varying vec3 vCol,fp,loc;"),r=Un(n,Dx(e?0:3),s);r.userData.lod=l=>{r.geometry=Dx(l)};let a=Un(n,new En(3.2,5.3).rotateX(-Math.PI/2),_n("void main(){float a=length((st-.5)*2.);gl_FragColor=vec4(.001,.003,.012,.94*(1.-smoothstep(.31,1.,a)));}",{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));a.position.y=.036;let o=[];if(!Za.glow){let l=document.createElement("canvas");l.width=l.height=128;let h=l.getContext("2d"),u=h.createRadialGradient(64,64,0,64,64,64);for(let[d,f]of[[0,1],[.06,.68],[.18,.27],[.5,.064],[1,0]])u.addColorStop(d,"rgba(255,255,255,"+f+")");h.fillStyle=u,h.fillRect(0,0,128,128),Za.glow=new ji(l)}for(let l of[-1,1]){let h=new Ds(new Ki({map:Za.glow,color:16721928,depthWrite:!1,transparent:!0,blending:Hn}));h.position.set(l*.265,1.495,1.85),h.scale.set(1.52,.68,1),r.add(h),o.push(h)}return{group:n,body:r,shadow:a,lights:o}}function pl(t,e,n,i,s,r,a="#ff5524"){let o=document.createElement("canvas");o.width=1024,o.height=128;let l=o.getContext("2d");l.fillStyle="#080e1a",l.fillRect(0,0,1024,128),l.font="italic 1000 88px Arial",l.textAlign="center",l.fillStyle="#f9ffff",l.fillText(n,512,96,675);for(let f of[-1,1])for(let c=0;c<4;c++)l.fillStyle=c===3?"white":a,l.setTransform(1,0,-.35,1,51,0),l.fillRect(f<0?c*32:856+c*32,0,18,128);let h=new ji(o);h.colorSpace=en,h.anisotropy=4;let u=Un(t,new En(i,s),new Ji({map:h,side:hi}));u.position.copy(Sh(e,0,r)),u.quaternion.setFromRotationMatrix(new Mt().makeBasis(e.r,e.u,e.f.clone().negate()));let d=u.clone();d.rotateY(Math.PI),t.add(d)}function Fx(t){let e=new Zt,n=new Zt,i=new Zt;for(let s=0;s<4;s++){let r=s*Qn/4,a=new te(Math.sin(r),0,-Math.cos(r)),o=new te(Math.cos(r),0,Math.sin(r)),l=new te(0,1,0),h={p:a.clone().multiplyScalar(156),f:a,r:o,u:l},u=(d,f,c=0)=>Sh(h,d,f,c);for(let d=0;d<3;d++){let f=8+14*d,c=1+7*d;n.quad(u(-156-f,c,f),u(156+f,c,f),u(168+f,c+6,f+12),u(-168-f,c+6,f+12),"#20315a",130+d*24,9),e.box(u(-156-f,c,f),u(156+f,c,f),1,1.3,kr),e.box(u(-156-f,c+.68,f),u(156+f,c+.68,f),.7,.32,d%2?"#8766ff":Fr)}for(let d=-8;d<=8;d++){let f=d*15,c=33+10*Math.cos(d*.76),m=d%4?"#9b69f5":Nx;e.box(u(f,16,45),u(f*.93,c,38),3.7,2.4,kr),e.box(u(f,16,43),u(f*.93,c,36),1.2,.7,m),d%2===0&&e.box(u(f*.93,c,38),u(f*.156,c+2,29),3.4,.74,Fr)}i.quad(u(-156,.08),u(156,.08),u(156,5.6),u(-156,5.6),Fr,312,5.6)}n.build(t,`
  vec2 q=st*vec2(2.,2.);
  float n=hash(floor(q));
  float point=1.-smoothstep(.07,.38,length(fract(q)-.5));
  vec3 c=mix(vec3(.39,.75,.98),vec3(1.,.51,.34),step(.74,n));
  gl_FragColor=vec4(mist(vCol*.41+c*step(.38,n)*point*(.75+.3*sin(time*4.+n*20.))),1.);`),i.build(t,`
  float k=fract((st.x-st.y*.5)*.24+time*.4);
  vec3 c=mix(vec3(.07,.14,.27),vec3(.21,.5,.75),step(.94,k)*.62+exp(-st.y));
  gl_FragColor=vec4(mist(c),1.);`);for(let s=0;s<4;s++){let r=s*Qn/4,a=new te(Math.sin(r),0,-Math.cos(r)),o=new te(Math.cos(r),0,Math.sin(r)),l=new te(0,1,0),h={p:a.clone().multiplyScalar(156),f:a,r:o,u:l},u=(d,f,c=0)=>Sh(h,d,f,c);for(let d of[0,2.8,5.6])e.box(u(-156,d),u(156,d),.3,.14,d===0?Ya:Fr);for(let d=-156;d<=156;d+=8)e.box(u(d,0,.7),u(d,6,.7),.74,1,kr),e.box(u(d,.1),u(d,5.6),.23,.23,Ya),d%32===0&&e.box(u(d,0,2.1),u(d,18,4),2,3,op);pl(t,h,"ZONE    /    0"+(s+1),32,4,10)}e.build(t)}function kx(t){let e=WT(t,0),n=new Zt;for(let i of[-1,1])n.box(new te(12,.25,i*16),new te(12,.25,-i*16),.32,.3,kr),n.box(new te(11.9,.45,i*16),new te(11.9,.45,-i*16),.18,.06,Fr);for(let i=-24;i<=24;i+=3)n.box(new te(12,0,i),new te(12,.62,i),.38,.21,op),n.box(new te(12,.58,i),new te(12,.69,i),.38,.21,Ya);return n.build(t),e}var qT=`
float band(float x,float r){
  float aa=clamp(fwidth(x)*.63,.002,.22);
  return 1.-smoothstep(r-aa,r+aa,abs(x));
}
float repeatBand(float x,float span,float r){
  return band((fract(x/span+.5)-.5)*span,r);
}
void main(){
  float s=st.x*(3520./${ei.toFixed(5)}),h=st.y;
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
}`,YT=t=>{let e=t*3520/ei,n=(.5+.5*Math.cos(2*Math.PI*(e-772.5)/880))**3;return"#"+new $e("#4ff1ff").lerp(new $e("#ac80ff"),n).getHexString()};function Ox(t){let e=[],n=[],i=[],s=[];for(let v=0;v<4;v++){for(let y=0;y<118;y++)s.push(v*vn+y*2*ft/118);for(let y=0;y<144;y++)s.push(v*vn+2*ft+y*wa/144)}s.push(ei);let r=Array.from({length:17},(v,y)=>y*xr/16);r.push(xr+wh-St);let a=r.length;for(let v=0;v<s.length;v++)for(let y=0;y<a;y++){let _=g0(s[v],r[y]);e.push(_.x,_.y,_.z),n.push(s[v],r[y]);let M=v*a+y;v&&y&&i.push(M-a-1,M-a,M-1,M-1,M-a,M)}let o=new Dt;o.setAttribute("position",new It(e,3)),o.setAttribute("uv",new It(n,2)),o.setIndex(i),o.computeVertexNormals();let l=o.getAttribute("normal"),h=(s.length-1)*a;for(let v=0;v<a;v++){let y=new te().fromBufferAttribute(l,v).add(new te().fromBufferAttribute(l,h+v));y.normalize(),l.setXYZ(v,y.x,y.y,y.z),l.setXYZ(h+v,y.x,y.y,y.z)}Un(t,o,_n(qT,{side:Pt}));let u=new Zt,d=new Zt,f=new Zt,c=(v,y,_=0)=>{let M=qt(v);return new te(M.x-M.dx*_,y,M.z-M.dz*_)},m="#0b192c",x="#4ff1ff",g="#ff6630",p="#bffaff";for(let v=0;v<384;v++){let y=v*ei/384,_=(v+1)*ei/384,M=YT((y+_)/2);u.box(c(y,20.36,1),c(_,20.36,1),2.1,.79,m),d.box(c(y,20.13),c(_,20.13),.18,.19,M);for(let E=0;E<2;E++){let A=3+E*11,C=20.1+E*6;f.quad(c(y,C,A),c(_,C,A),c(_,C+5,A+10),c(y,C+5,A+10),M,7,5),u.quad(c(y,C+5,A+10),c(_,C+5,A+10),c(_,C+6,A+10),c(y,C+6,A+10),m),d.box(c(y,C+5.25,A+10),c(_,C+5.25,A+10),.3,.23,v%8===0?p:M)}if(v%4===0&&(u.box(c(y,20,2),c(y,32.4,24),1.2,.53,m),d.box(c(y,20.5,2),c(y,32.9,24),.2,.14,v%16?M:g)),v%16===0){u.box(c(y,29,25),c(y,39,14),1.9,1.3,m),u.box(c(y-11,39,14),c(y+11,39,14),2.6,.89,m);for(let E=-2;E<3;E++)d.box(c(y-1.7+E*4,38.52,13),c(y+1.7+E*4,38.52,13),.53,.39,p)}}for(let v=0;v<4;v++){let y=v*vn+2*ft+wa*.5,_=qt(y);pl(t,{p:c(y,0,8),u:new te(0,1,0),r:new te(_.dz,0,-_.dx),f:new te(-_.dx,0,-_.dz)},"ARC   /   0"+(v+1),32,4,26.8,v%2?g:x)}u.build(t),d.build(t,"gl_FragColor=vec4(mist(vCol*1.4),1.);"),f.build(t,`
   vec2 tile=st*vec2(1.7,1.5);
   float n=hash(floor(tile)+floor(wp.xz*.08));
   float dots=step(.49,n)*(1.-smoothstep(.26,.42,length(fract(tile)-.5)));
   vec3 tint=mix(vCol,vec3(1.,.38,.14),step(.8,n));
   gl_FragColor=vec4(mist(vec3(.016,.04,.081)+tint*dots*(.5+.25*sin(time*2.+n*28.))),1.);
 `)}var Xs=156;var ZT="#1b3555",Bx="#82faff";var $T="#ff9f3c";function Vx(t){let e=new Zt,n=new Zt;for(let i=0;i<4;i++){let s=i*Math.PI/2,r=Math.cos(s),a=Math.sin(s),o=(l,h,u=0)=>new te(r*(Xs+u)+a*l,h,a*(Xs+u)-r*l);e.quad(o(-Xs,0,-.1),o(Xs,0,-.1),o(Xs,13,-.1),o(-Xs,13,-.1),ZT,312,13);for(let l of[.1,1.15,8.5,12.85])n.box(o(-Xs,l,-.14),o(Xs,l,-.14),.12,.14,l===8.5?Bx:$T);for(let l=-144;l<=144;l+=12)n.box(o(l,11.86,-.15),o(l+5.9,11.86,-.15),.13,.14,Bx)}e.build(t,`
   vec2 f=abs(fract(st*vec2(.16667,.5))-.5);
   vec3 c=vec3(.017,.041,.087)+vCol*(.12+step(.48,max(f.x,f.y))*.55);
   float y=abs(st.y-5.);float stripes=step(.73,fract((st.x-y*.86)/6.0))*step(y,2.4);
   float energy=exp(-abs(fract(st.x*.024-time*.6)-.5)*7.);
   c+=vec3(.16,.88,.97)*stripes*(.28+energy*.68);
   c+=vec3(1.,.32,.04)*step(.84,fract(st.x*.62+st.y*.62))*step(9.2,st.y)*step(st.y,10.);
   c+=vec3(.16,.74,.92)*.26*exp(-abs(st.y-1.6));
   gl_FragColor=vec4(mist(c),1.);`),n.build(t,"gl_FragColor=vec4(mist(vCol*1.35),1.);")}function Hx(t){let e=[],n=new te(0,0,1),i=0,s=new En(2,2);for(let r=0;r<14;r++){let a=new on({transparent:!0,blending:Hn,side:Pt,depthWrite:!1,uniforms:{phase:{value:0},ink:{value:new $e}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform vec3 ink;uniform float phase;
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
    }`}),o=new Ot(s,a);o.renderOrder=10,o.visible=!1,o.frustumCulled=!1,t.add(o),e.push(o)}return{fire(r,a,o){if(!r.spark)return;let l=e[i++%e.length],h=r.impactDir||r.r;l.position.copy(r.spark).addScaledVector(h,.075),l.quaternion.setFromUnitVectors(n,h),l.scale.setScalar(a>80?6.2:a>=30?3.7:1.55),l.duration=a>80?.57:a>=30?.37:.25,l.visible=!0,l.material.uniforms.phase.value=.001,l.material.uniforms.ink.value.copy(o)},update(r){for(let a of e)if(a.visible){let o=a.material.uniforms.phase;o.value+=r/a.duration,o.value>=1&&(a.visible=!1)}},reset(){for(let r of e)r.visible=!1}}}function Gx(t){let e=document.createElement("canvas");e.width=128,e.height=64;let n=e.getContext("2d");n.shadowColor="#ff9633",n.shadowBlur=6,n.fillStyle="#ffdc78";for(let a of[0,1])n.beginPath(),n.moveTo(29,9+16*a),n.lineTo(64,21+16*a),n.lineTo(99,9+16*a),n.lineTo(99,20+16*a),n.lineTo(64,34+16*a),n.lineTo(29,20+16*a),n.fill();let i=new ji(e);i.colorSpace=en;let s=Array.from({length:3},()=>{let a=new Ds(new Ki({map:i,depthWrite:!1,transparent:!0}));return a.visible=!1,t.add(a),a.renderOrder=6,a}),r=["#ffffff","#c4ff63"].map(a=>{let o=document.createElement("canvas");o.width=o.height=96;let l=o.getContext("2d");l.lineWidth=7,l.lineJoin="round",l.strokeStyle="#071529",l.fillStyle=a,l.beginPath(),l.moveTo(11,14),l.lineTo(85,14),l.lineTo(48,77),l.closePath(),l.stroke(),l.fill();let h=new ji(o);h.colorSpace=en;let u=new Ds(new Ki({map:h,transparent:!0,depthWrite:!1,depthTest:!1}));return u.renderOrder=18,t.add(u),u});return a=>{for(let l=0;l<2;l++){let h=r[l],u=l?a.focus.squad?.runner:a.focus;if(h.visible=!!(a.overview&&u?.alive&&(!l||u!==a.focus&&u.shortcut)),!h.visible)continue;let d=o(a.eyeHeight||86);h.scale.setScalar(d),h.position.copy(u.p),h.position.y+=1,h.position.z-=d*.94}function o(l){return Math.max(2.4,Math.min(18,l*.036))}for(let l=0;l<s.length;l++){let h=s[l],u=a.elites?.[l];if(h.visible=!!(!a.overview&&u?.alive&&u!==a.focus),!h.visible)continue;let d=u.p.distanceTo(a.focus.p),f=Math.min(8,1.65+d*.065);h.position.copy(u.p).addScaledVector(u.u,2.78+f*.16),h.scale.set(f,.5*f,1),h.material.opacity=Math.max(.15,Math.min(1,1.8-d/132))}}}function Wx(t){let e=Hx(t),n=920,i=new To(new Ro(1),new Ji({transparent:!0,blending:Hn,depthWrite:!1}),n);i.frustumCulled=!1,i.count=0,i.renderOrder=8,t.add(i);let s=new Tn,r=new $e,a=new te(0,0,1),o=new te,l=[];function h(d,f){let c=f>80,m=d.team?Nn(d.dye):vi.value;e.fire(d,f,m);for(let x=0;x<f*(c?2:1);x++){let g=Math.random()>.4,p=d.spark?d.spark.clone():d.p.clone().addScaledVector(d.u,.9);c&&!d.spark&&p.addScaledVector(d.f,(Math.random()-.5)*2.85).addScaledVector(d.u,Math.random()-.55);let v=new te(Math.random()-.5,Math.random()-(c?.38:.05),Math.random()-.5);v.multiplyScalar((c?38:14)*(.25+.75*Math.random())).addScaledVector(d.f,Math.min(4,d.speed*.13)),d.impactDir&&v.addScaledVector(d.impactDir,Math.random()*(c?20:8)),f<26&&v.addScaledVector(d.f,-d.speed*(.22+.48*Math.random()));let y=(.6+Math.random())*(c?1:.4),_=(c?.32:.12)+Math.random()*(c?.68:.22);l.push({p,v,life:_,time:_,paint:Math.random()>.68?new $e(1,.72,.28):m.clone(),size:y,line:g,j:x})}}function u(d){e.update(d),l=l.filter(f=>f.life>0).slice(-n),i.count=l.length;for(let f=0;f<l.length;f++){let c=l[f],m=ne(c.life*3,0,1),x=c.time-c.life;c.p.addScaledVector(c.v,d),c.v.y-=d*18,c.v.multiplyScalar(Math.exp(-d*1.25)),c.life-=d,s.position.copy(c.p),c.line?(s.quaternion.setFromUnitVectors(a,o.copy(c.v).normalize()),s.scale.set(.023,.018,.025*c.v.length()+.045)):(s.rotation.set(c.j+x*9,.74*c.j+x*17,c.j),s.scale.set(.086,.048,.155)),s.scale.multiplyScalar(c.size*m),s.updateMatrix(),i.setMatrixAt(f,s.matrix),r.copy(c.paint).lerp(new $e(1,.85,.58),Math.exp(-x*17)).multiplyScalar(m),i.setColorAt(f,r)}l.length&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}return{draw:u,burst:h,reset(){e.reset(),l=[],i.count=0}}}var JT=`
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
 }`;function Xx(t,e){let n={neon:e?{value:Nn(as[e])}:vi,headD:{value:0},impactPoint:{value:new te},ripple:{value:0},force:{value:1},tailD:{value:0},owner:{value:e?0:1}},i=[];for(let s of[0,1,2]){let r=s===0?4:s===1?6:3,a=new Dt,o=new kt(new Float32Array(r*880*3),3),l=new kt(new Float32Array(r*880*2),2),h=[];for(let f=0;f<879;f++)for(let c=0;c<r-1;c++){if(s===1&&c===2)continue;let m=f*r+c,x=m+r;h.push(m,m+1,x,x,m+1,x+1)}a.setIndex(h),a.setAttribute("position",o),a.setAttribute("uv",l);let u=_n(JT,{side:Pt,transparent:!0,depthWrite:!1,forceSinglePass:!0,blending:s?Hn:Yi},{...n,kind:{value:s}}),d=Un(t,a,u);d.frustumCulled=!1,d.renderOrder=s===0?4:5,i.push({g:a,pts:o,uv:l,o:d,stride:h.length/879,k:0})}return(s,r,a)=>{n.owner.value=+(r===s),e&&a&&n.neon.value.copy(a);let o=s.trail,l=o.length;for(let d of i)d.o.visible=l>1,d.k=0;if(l<2)return;let h=o[l-1],u=l;n.ripple.value=s.flare?s.flare.remaining:0,n.force.value=s.flare?.power||1,s.flare&&n.impactPoint.value.copy(s.flare.at),n.headD.value=h.d,n.tailD.value=o[0].d;for(let d=0;d<u;d++){let C=function(w,S,I,L){let U=i[w],P=U.k++;_?U.pts.setXYZ(P,f.x+_.x*S+M.x*L,f.y+_.y*S+M.y*L,f.z+_.z*S+M.z*L):U.pts.setXYZ(P,f.x+v*L,f.y+S,f.z+y*L),U.uv.setXY(P,E,I)},f=d===u-1?h:o[d],c=o[Math.max(0,d-1)],m=d>=u-2?h:o[d+1],x=m.x-c.x,g=m.z-c.z,p=Math.hypot(x,g)||1,v=-g/p,y=x/p,_=f.normal,M=_?new te(x,m.y-c.y,g).cross(_).normalize():null,E=f.d,A=Math.min(f.cap??cn,cn*Ra(n.headD.value-E));C(0,.034,0,-.037),C(0,A,1,-.037),C(0,A,1,.037),C(0,.034,0,.037);for(let w of[0,A])C(1,w-.56,-1,0),C(1,w,0,0),C(1,w+.56,1,0);for(let w of[-1,0,1])C(2,.061,w,w*2.7)}for(let d of i)d.g.setDrawRange(0,(u-1)*d.stride),d.pts.clearUpdateRanges(),d.uv.clearUpdateRanges(),d.pts.addUpdateRange(0,d.k*3),d.uv.addUpdateRange(0,d.k*2),d.pts.needsUpdate=d.uv.needsUpdate=!0}}var ml=160,KT=.6,xu=.09,jT=`
 uniform vec3 hue;uniform float fade,length;
 void main(){
   float d=st.x,edge=abs(st.y);
   float on=step(.5,fract(d/4.-time*1.6));
   float tip=smoothstep(length-14.,length,d);
   float head=1.-smoothstep(0.,6.,d);
   float a=fade*(on*(.8+.2*tip)*(1.-head*.7))*(1.-smoothstep(.6,1.,edge));
   gl_FragColor=vec4(mist(hue*(1.7+.8*tip)+.2),a);
 }`,QT=`
 uniform vec3 hue;uniform float fade;
 void main(){
   float r=length(st-.5)*2.;
   float pulse=fract(time*.9);
   float a=fade*(smoothstep(.06,0.,abs(r-.82))+.7*smoothstep(.06,0.,abs(r-pulse))*(1.-pulse));
   gl_FragColor=vec4(mist(hue*1.4+.1),a);
 }`;function qx(t){let e={hue:{value:new $e},fade:{value:0},length:{value:1}},n={transparent:!0,depthWrite:!1,side:Pt},i=new Dt,s=new kt(new Float32Array(ml*2*3),3),r=new kt(new Float32Array(ml*2*2),2),a=[];for(let h=1;h<ml;h++){let u=h*2;a.push(u-2,u-1,u,u,u-1,u+1)}s.setUsage(mh),r.setUsage(mh),i.setAttribute("position",s),i.setAttribute("uv",r),i.setIndex(a);let o=new Ot(i,_n(jT,n,e)),l=new Ot(new En(9,9).rotateX(-Math.PI/2),_n(QT,n,{hue:e.hue,fade:e.fade}));for(let h of[o,l])h.frustumCulled=!1,h.renderOrder=5,h.visible=!1,t.add(h);return function(u,d,f){let c=Math.min(u?.length||0,ml);if(o.visible=l.visible=f>.01&&c>1,!o.visible)return;e.hue.value.set(d),e.fade.value=f;let m=0;for(let g=0;g<ml;g++){let p=Math.min(g,c-1),v=u[p];g&&g<c&&(m+=v.distanceTo(u[p-1]));for(let y of[-1,1]){let _=g*2+(y>0),M=KT*y;s.setXYZ(_,v.x+v.right.x*M+v.up.x*xu,v.y+v.right.y*M+v.up.y*xu,v.z+v.right.z*M+v.up.z*xu),r.setXY(_,m,y)}}e.length.value=m,s.needsUpdate=r.needsUpdate=!0;let x=u[c-1];l.position.copy(x).addScaledVector(x.up,xu),l.quaternion.setFromUnitVectors(new H(0,1,0),x.up)}}var Yx="#32eeff",vu="#e1ffff",Zx="#ff814b",$a="#080f21",yu="#2b4965",cp="if(wp.y>filmY)discard;",e2=`
 uniform sampler2D reflection;uniform vec2 size;
 uniform float activeY; uniform vec3 rim; uniform float veil;
 float stroke(float x,float w){float f=max(fwidth(x)*.63,.0005);return 1.-smoothstep(w-f,w+f,abs(x));}
 float grid(float x,float span,float w){return stroke((fract(x/span+.5)-.5)*span,w);}
 // Distance along the outer wall, continuous round the whole loop and
 // scaled to 3520 so every rim pattern repeats a whole number of times.
 float loopS(vec2 p){
   float H=${ft.toFixed(1)},C=${At.toFixed(1)},S=${vn.toFixed(4)},s;
   if(abs(p.x)>H&&abs(p.y)>H){
     float a=atan(p.x-sign(p.x)*H,sign(p.y)*H-p.y);
     if(a<0.)a+=6.2831853;
     float q=floor(a/1.5707963);
     s=q*S+2.*H+(a-q*1.5707963)*C;
   }else if(abs(p.x)>abs(p.y))s=p.x>0.?S+H+p.y:3.*S+H-p.y;
   else s=p.y>0.?2.*S+H-p.x:H+p.x;
   return mod(s,${ei.toFixed(4)})*(3520./${ei.toFixed(4)});
 }
 void main(){
   ${cp}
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
      float under=step(box,${ss.toFixed(1)});
      col*=1.-.32*under;
      col+=violet*(.55*stroke(box-${ss.toFixed(1)},.1)+.16*exp(-abs(box-${ss.toFixed(1)})*.5));
      float deck=step(${Ci.inner.toFixed(1)},box)*step(box,${Ci.outer.toFixed(1)});
      col*=1.-.26*deck;
      col+=mint*(.42*stroke(box-${Ci.outer.toFixed(1)},.1)+.42*stroke(box-${Ci.inner.toFixed(1)},.1));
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
      float core=box-${vr.toFixed(1)};
      zone=max(zone,step(core,0.));
      col+=lime*(.6*stroke(core,.12)+.2*stroke(core+3.,.06));
      col+=lime*zone*(.05+.08*grid(box+lo-time*4.,8.,.6));
      // Diagonal guides through the corners under the ring, towards the court.
      float diag=abs(ax-az)*.70710678;
      col+=lime*deck*step(${Ci.inner.toFixed(1)},lo)*(.45*grid((ax+az)*.70710678-time*6.,14.,.5)*step(diag,14.)+.35*stroke(diag-15.,.07));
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
 }`;function hp(t,e=0){let n={value:null},i={value:new Ze},s={value:0},r=_n(e2,{side:Pt},{reflection:n,size:i,activeY:s,rim:{value:new te(ft,At,e?St:0)}},"local=surface;","attribute vec3 surface;varying vec3 local;"),a=r.clone();a.uniforms={...r.uniforms,veil:{value:1}},r.uniforms.veil={value:0},Object.assign(a,{transparent:!0,depthWrite:!1});let o=new Zt,l=new Zt,h=new gn;t.add(h);for(let c of e?In:yn){let v=function(S,I,L=0){if(c.road)return c.point(S,I,L);let U=c.x0+(m?I:S+x),P=c.z0+(m?S+x:I);return new te(U,c.height(U,P)+L,P)},m=c.axis==="x"||!c.axis&&(c.code==="LINK"||c.code==="CROWN"),x=(m?c.z1-c.z0:c.x1-c.x0)/2,g=m?c.x1-c.x0:c.z1-c.z0;c.road&&(x=Rn,g=c.b-c.a);let p=c.road?Math.ceil(g/(c.axis?2:6)):c.axis?Math.ceil(g):Math.ceil(g/6),y=c.road?3:c.code==="SUB"||c.code==="SINK"?4:Math.max(c.h,c.end)/(e?pi:13),_=y===3?"#bdff62":y===4?"#ff8b38":y===2?"#c298ff":"#25f6d8",M=[],E=[],A=[],C=[];for(let S=0;S<=p;S++){let I=g*S/p;for(let V of[-1,1])M.push(...v(x*V,I).toArray()),E.push(x*V,I),A.push(y,x,Math.sign(c.end-c.h));if(!S)continue;let L=S*2;if(C.push(L-2,L-1,L,L,L-1,L+1),!y&&!c.solid)continue;let U=g*(S-1)/p,P=e&&!c.road&&y>0,Y=V=>y>0&&y<=3&&c.height(v(0,V).x,v(0,V).z)<3.47?-3.5:-.72;for(let V of[-1,1]){let O=(z,Z,re=0)=>v((x+re)*V,z,Z);o.quad(O(U,0),O(I,0),O(I,Y(I)),O(U,Y(U)),$a),o.quad(O(U,-.69),O(I,-.69),O(I,-1.03,-1),O(U,-1.03,-1),yu),l.quad(O(U,-.055,.02),O(I,-.055,.02),O(I,-.21,.02),O(U,-.21,.02),_),l.quad(O(U,-.56,.02),O(I,-.56,.02),O(I,-.62,.02),O(U,-.62,.02),vu),S%2===0&&o.box(O(U,-.34,.04),O((U+I)*.5,-.34,.04),.19,.13,yu),c.axis&&Y(I)<-2&&l.box(O(U,-1,.056),O(I,-1,.056),.18,.18,Zx)}if(!P){o.quad(v(-x,U,-.75),v(x,U,-.75),v(x,I,-.75),v(-x,I,-.75),$a);for(let V of[-.72,.72]){let O=x*V;o.box(v(O,U,-.81),v(O,I,-.81),.84,.39,yu),l.box(v(O,U,-1.025),v(O,I,-1.025),.24,.048,_)}S%(c.axis?6:1)===0&&o.box(v(1-x,I,-1.04),v(x-1,I,-1.04),.43,.2,$a)}}if(!c.road&&!c.axis&&y>0)for(let S of[0,g]){let I=S?1:-1,L=(U,P,Y=0)=>v(U,S+I*Y,P);o.quad(L(-x,0),L(x,0),L(x,-.72),L(-x,-.72),$a),o.quad(L(-x,-.69),L(x,-.69),L(x,-1.03,-1),L(-x,-1.03,-1),yu),l.quad(L(-x,-.055,.02),L(x,-.055,.02),L(x,-.21,.02),L(-x,-.21,.02),_),l.quad(L(-x,-.56,.02),L(x,-.56,.02),L(x,-.62,.02),L(-x,-.62,.02),vu)}let w=new Dt;for(let[S,I,L]of[["position",M,3],["uv",E,2],["surface",A,3]])w.setAttribute(S,new It(I,L));w.setIndex(C),w.computeVertexNormals(),Un(h,w,e&&!c.road&&y>0?a:r)}if(e)for(let c of _r){let m=c.heightAt(0)<c.heightAt(c.span)?1:-1;for(let x of[-1,1]){let g=x===1?0:c.span,p=c.heightAt(g),v=(M,E,A)=>c.point(g+x*M,E,p+A),y=new te(c.dx*x,0,c.dz*x),_=new te(-y.z,0,y.x);for(let M of[-1,1])l.box(v(-2,M*17.4,0),v(-2,M*17.4,6),.3,.3,"#baff43"),l.box(v(-2,M*17.4,6),v(-2,M*11,6),.26,.26,vu);if(x===m){pl(t,{p:v(-3,0,0),f:y,r:_,u:new te(0,1,0)},c.sign,26,3.15,10.8,"#bcff58");for(let M of[-1,1])for(let E=0;E<6;E++){let A=-6-E*5;l.box(v(A,M*16,.04),v(A-2,M*16,.04),.26,.04,"#baff43")}for(let M=0;M<5;M++){let E=-6-M*7;for(let A of[-1,1])l.box(v(E,0,.045),v(E-2,A*3,.045),.52,.045,"#c1ff63")}}}}let u=new gn,d=new Zt,f=new Zt;t.add(u);for(let c=0;c<4;c++){let m=c*Qn/4,x=(g,p,v)=>new te(g*Math.cos(m)-v*Math.sin(m),p,g*Math.sin(m)+v*Math.cos(m));for(let g of[-1,1]){let p=(v,y,_)=>x(v*g,y,_+(e?Gt-156:0));for(let v=0;v<4;v++){let y=54+v*26,_=45+24*Math.sin(v*1.1);o.box(p(y,-4,184),p(y-15,_,167),4.8,6,$a),l.box(p(y,.1,180),p(y-15,_,163),.66,.44,c%2?Yx:"#b386ff");for(let M=0;M<3;M++)l.box(p(y-16,_-M*1.23,163),p(y-14,_-M*1.23,163),.3,.52,vu)}}for(let g=0;g<90;g++){let y=function(E,A,C){return new te(A*Math.cos(E),C,A*Math.sin(E))},p=g*Qn/90,v=p+Qn/90,_=86+c*12,M=76+7*c;d.box(y(p,_,M),y(v,_,M),3.7,1.3,$a),f.box(y(p,_,M-.73),y(v,_,M-.73),.41,.2,c%2?Yx:Zx)}}return d.build(u),f.build(u,"gl_FragColor=vec4(mist(vCol*1.23),1.);"),o.build(t,cp+"gl_FragColor=vec4(mist(vCol),1.);"),l.build(t,cp+"gl_FragColor=vec4(mist(vCol*1.23),1.);"),{rt:n,res:i,active:s,plates:h,crown:u,cutY:sp,arena:!0,height:0}}function $x(){let t=new te,e=new te,n,i,s,r;function a(o){let l=o.focus||o.me,h=o.time-i,u=n!==l||h<0||h>.25;r=u?l.speed:ns(r,l.speed,9,h);let d=ne(o.classic?(r-33)/9:(r-45)/12,0,1),f=d*d*(3-2*d);if(u)t.copy(l.f),e.copy(l.u),s=f;else if(h>0){let c=ne((l.speed-36)/21,0,1),m=ne((1-t.dot(l.f))*14,0,1);t.lerp(l.f,1-Math.exp(-h*(12+6*c+12*m))).normalize();let x=t.dot(l.f);x<Math.cos(.28)&&(t.addScaledVector(l.f,-x).setLength(Math.sin(.28)),t.addScaledVector(l.f,Math.cos(.28)).normalize()),e.lerp(l.u,1-Math.exp(-h*(7+4*c))).normalize(),s=ns(s,f,6,h)}return n=l,i=o.time,s}return{forward:t,up:e,track:a,get speed(){return r}}}function Jx(t){let e=(p=!0)=>new Kn(1,1,{depthBuffer:p}),n=new or,i=new da(-1,1,1,-1,0,1),s=e(),r=e(!1),a=e(!1),o=e(),l=new Ot(new En(2,2));l.frustumCulled=!1,n.add(l);let h=p=>new on({vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1,uniforms:{src:{value:s.texture},glow:{value:r.texture},delta:{value:new Ze},boost:{value:0},hit:{value:0},time:{value:0}},fragmentShader:"varying vec2 v;uniform sampler2D src,glow;uniform vec2 delta;uniform float boost,hit,time; void main(){"+p+"}"}),u=h(`
 vec3 c=vec3(0.);
 for(int i=0;i<4;i++){vec2 p=v+(vec2(float(i/2),float(i%2))-.5)*delta*1.6;
 vec3 k=texture2D(src,p).rgb;c+=k*smoothstep(.72,1.,max(max(k.x,k.y),k.z))*.25;}
 gl_FragColor=vec4(c,1.);`),d=h(`
 vec3 c=texture2D(src,v).rgb*.2;
 for(int i=1;i<=4;i++){float d=float(i)*1.6; c+=(texture2D(src,v+delta*d).rgb+texture2D(src,v-delta*d).rgb)*(.2-.04*float(i));}
 gl_FragColor=vec4(c,1.);`),f=h(`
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
 gl_FragColor=vec4(c,1.);`);function c(p,v,y,_,M){l.material=p,p.uniforms.src.value=y.texture,p.uniforms.delta.value.set(_,M),t.setRenderTarget(v),t.render(n,i)}function m(p,v,y=2){t.setSize(p,v,!1),s.samples!==y&&s.dispose(),s.samples=y,s.setSize(p,v),o.setSize(Math.ceil(p*.4),Math.ceil(v*.4)),r.setSize(Math.ceil(p/3),Math.ceil(v/3)),a.setSize(r.width,r.height)}let x=new tn;function g(p,v,y,_,M,E){if(y){x.copy(v),x.view&&(x.view.offsetY*=-1),x.updateProjectionMatrix(),x.position.y=(y.height||0)*2-x.position.y,x.up.set(-v.up.x,v.up.y,-v.up.z);let A=v.getWorldDirection(new H);A.y*=-1,x.lookAt(x.position.clone().add(A)),y.rt.value=null,y.arena?(y.cutY.value=y.height+.06,y.plates.visible=!1):y.obj.visible=!1,t.setRenderTarget(o),t.render(p,x),y.arena?(y.cutY.value=-2e3,y.plates.visible=!0):y.obj.visible=!0,y.rt.value=o.texture,y.res.value.set(s.width,s.height)}t.setRenderTarget(s),t.render(p,v),c(u,r,s,1/s.width,1/s.height),c(d,a,r,1/r.width,0),c(d,r,a,0,1/r.height);for(let[A,C]of Object.entries({time:_,boost:M,hit:E}))f.uniforms[A].value=C;c(f,null,s,0,0)}return{resize:m,draw:g}}function t2(t){let e=[-1,1].map(n=>{let i=new Dt,s=new kt(new Float32Array(144),3),r=[],a=[];for(let h=0;h<24;h++){r.push(h/23,0,h/23,1);let u=h*2;h&&a.push(u-2,u-1,u,u,u-1,u+1)}i.setAttribute("position",s),i.setAttribute("uv",new It(r,2)),i.setIndex(a);let o=_n(`
   uniform float intensity;
   void main(){
    float x=abs(st.y-.5)*2.;
    float core=1.-smoothstep(.0,.16,x);
    float fall=(1.-smoothstep(.32,1.,st.x));
    vec3 col=paint*1.1+vec3(.69,.46,.24)*core;
    gl_FragColor=vec4(col,fall*(.92*core+.75*exp(-x*3.))*(.63+intensity*.36));}
  `,{side:Pt,transparent:!0,depthWrite:!1,blending:Hn,forceSinglePass:!0},{intensity:{value:0}}),l=Un(t,i,o);return l.frustumCulled=!1,(h,u)=>{if(l.visible=h.speed>6&&h.alive,!l.visible)return;o.uniforms.intensity.value=u;let d=Math.cos(h.lean),f=Math.sin(h.lean);for(let c=0;c<24;c++){let m=c/23,x=m*(3.25+u*2.35),g=n*.298*d+1.49*f,p=1.49*d-n*.298*f,v=h.p.clone().addScaledVector(h.r,g+n*x*.058-h.turn*x*x*.016).addScaledVector(h.u,p-.113*x).addScaledVector(h.f,-1.84-x),y=.158+u*.18+m*.16;for(let _=0;_<2;_++){let M=v.clone().addScaledVector(h.u,(_-.5)*y*2).addScaledVector(h.r,(_-.5)*y*n*.78);s.setXYZ(c*2+_,M.x,M.y,M.z)}}s.needsUpdate=!0}});return(n,i)=>e.forEach(s=>s(n,i))}function Kx(t){let e=new _h({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1}),n=new or,i=new tn(54,1,.082,2300),s=Jx(e);function r(){let B=new gn;return n.add(B),B}let a=r(),o=r(),l=r(),h=Ux(n),u=kx(a),d=lp(a,0);zx(n);let f=Gx(l),c=qx(l),m=new gn,x=new gn;o.add(m,x),Fx(m),Vx(m),Ox(x);let g=hp(m),p=hp(x,1),v=t2(l),y=as.map((B,ae)=>({...lp(l,ae),trail:Xx(l,ae)})),_=Wx(l),M=_.burst,E=new te,A=0,C,w=$x(),{forward:S,up:I,track:L}=w,U=new Mt,P=new te,Y=0,V=0,O=0,z=1,Z=0,re=matchMedia("(pointer: coarse)"),K=!1,oe=!1,Ae=0,Ue=1;function Ne(){let B=re.matches,ae=B&&K&&!oe&&Z!==2,Me=B?[76e4,43e4,25e5]:[15e5,87e4,25e5],ve=K?ae?1024:1920:Math.max(1,innerWidth),Oe=K?ae?576:1080:Math.max(1,innerHeight),lt=K?1:Math.min(1.5,devicePixelRatio,Math.sqrt(Me[Z]/(ve*Oe)))*(Z===0?z:1);s.resize(Math.floor(ve*lt),Math.floor(Oe*lt),K?ae?0:2:Z===2?4:B||Z===1||z<.85?0:2),i.aspect=ve/Oe,i.updateProjectionMatrix()}Ne(),addEventListener("resize",Ne);function $(B,ae,Me,ve,Oe){let lt=!B,D=!lt,it=B?.district?p:g,Je=K||!!(Oe&&B?.program?.cutaway);if(rp.value=Je&&B?B.focus.y+6.5:2e3,it.crown.visible=!Je&&!B?.overview,m.visible=!B?.district,x.visible=!!B?.district,a.visible=lt,o.visible=!lt&&D,l.visible=!lt,ap.value=ve,ip.value=D?1:0,lt){let we=O+Math.sin(ve*.23)*.091;d.group.rotation.y=we;let ee=i.aspect<1.17;i.fov=ee?44:32;let ct=Math.max(.18,Ue-Ae),Se=ee?Math.max(6,5.75/i.aspect,3.2/ct):Math.max(5.85,11.27/i.aspect);i.position.set(-.83*Se,1.83+.146*Math.sin(ve*.36),.558*Se),i.up.set(0,1,0),i.lookAt(0,1.07,0),i.setViewOffset(innerWidth,innerHeight,ee?0:-innerWidth*.146,ee?innerHeight*(.5-(Ae+Ue)/2):-innerHeight*.019,innerWidth,innerHeight),mu.value.set(0,0,0),Y=0,gu.value=0}else{i.clearViewOffset();let we=!B.overview&&Me===3,ee=B.focus||B.me;mu.value.copy(ee.p),gu.value=+ee.braking,Y=L(B),v(ee,Y),f(B),c(B.guide?.points,B.guide?.color,B.guide?.fade||0),ee.alive||(ee.impact=Math.max(0,ee.impact-ae*1.6)),V=Math.max(V-ae*3,ee.impact*.63,0),y.forEach(({group:Fe,body:R,shadow:T,trail:q,lights:Q},se)=>{let W=B.bikes[se];if(!W){Fe.visible=!1,q({trail:[]});return}let Ce=W.team===0?vi.value:W.rgb??(W.rgb=Nn(W.dye));se&&R.material.uniforms.livery.value.copy(Ce),W.fall&&(W.fall.elapsed=(W.fall.elapsed||0)+ae);let fe=!!W.fall&&W.fall.elapsed<.68;if(Fe.visible=(W.alive||fe)&&!(we&&ee===W&&!B.intro)&&W.p.distanceToSquared(ee.p)<(B.district?805:380)**2,Fe.visible){Fe.position.copy(W.p);let Re=W.p.distanceToSquared(ee.p);R.userData.lod(Re<1?Z===1?1:Z===2?3:2:Re<484?1:0),Fe.quaternion.setFromRotationMatrix(U.makeBasis(W.r,W.u,P.copy(W.f).negate())),R.material.uniforms.distanceRolled.value=W.roll;let{spill:Pe,source:ce}=R.material.uniforms;if(W.shine?.owner){let de=W.shine.owner.i;ce.value.copy(W.shine.at),Pe.value.copy(B.bikes[de].team===0?vi.value:Nn(B.bikes[de].dye)).multiplyScalar(1.13-W.shine.d*.25)}else Pe.value.setRGB(0,0,0);if(R.position.y=.095*(1-Math.cos(W.lean))-(W.landing||0)*.05,R.rotation.z=-W.lean-(W.sway||0),R.rotation.y=0,se&&(R.material.uniforms.brake.value=+!!W.braking),R.rotation.x=ne(W.vh*.016,-.19,.22),T.position.y=.045-W.h,T.visible=!W.air&&!W.bank,fe){let de=W.fall.elapsed,Be=ne(de/.28,0,1),De=Be*1.52+.21*Math.sin(19*de)*Math.exp(-de*3);Fe.position.addScaledVector(W.f,Math.min(W.speed,37)*(1-Math.exp(-4.2*de))*.16),R.position.y=.48*Be+Math.abs(Math.sin(de*18))*.17,R.rotation.z=-W.fall.side*De,R.rotation.y=W.fall.side*de*1.48,R.rotation.x=.1*Math.sin(de*13)}for(let de of Q)de.scale.set(W.braking?3:1.6,W.boost?1.35:.69,1)}q(W,ee,Ce)}),_.draw(ae);let ct=ne(w.speed/(B.classic?35:53),0,1),Se=we?-.68:Me===2?11.2:Me?5.15:7.32+ct*.54,qe=we?1.68:Me===2?9.5:Me?2.08:4.25,Nt=ee.f;if(i.position.copy(ee.p).addScaledVector(S,-Se).addScaledVector(I,qe),D){B.district||(i.position.x=ne(i.position.x,-155.7,155.7),i.position.z=ne(i.position.z,-155.7,155.7)),it.height=ee.deck.height(ee.x,ee.z),it.active.value=ee.deck.axis||ee.air||ee.bank||Z===1||Z===0&&z<.85?-100:it.height;for(let Fe of B.district?In:yn){if(!Fe.contains(i.position.x,i.position.z))continue;let R=Fe.height(i.position.x,i.position.z);R>ee.y+2.6&&R<i.position.y+1.6&&Fe!==ee.deck&&(i.position.y=Math.max(ee.y+1.5,R-1.6))}i.position.y-=.32*ee.landing;for(let Fe=1;Fe<=16;Fe++){let R=Fe/16,T=ee.x+(i.position.x-ee.x)*R,q=ee.z+(i.position.z-ee.z)*R,Q=!1;for(let se of B.district?In:yn){if(se===ee.deck&&!ee.air||!se.contains(T,q))continue;let W=se.height(T,q);if(!(W<=ee.y+1.6)&&W<ee.y+1.4+(i.position.y-ee.y-1.4)*R+1.05){let Ce=Math.max(.12,(Fe-1)/16);i.position.x=ee.x+Ce*(i.position.x-ee.x),i.position.z=ee.z+Ce*(i.position.z-ee.z),i.position.y=Math.max(ee.y+1.55,Math.min(i.position.y,W-1.24)),Q=!0;break}}if(Q)break}}if(ee.bank||ee.air&&ee.releaseTilt){let Fe=new te(ee.u.x,0,ee.u.z);i.position.addScaledVector(Fe,we?.25:Me===2?0:Me?-.1:-.55),i.position.y+=Fe.length()*(we?.18:Me?1.38:1.75)}if(i.position.y+=(Math.random()-.5)*.1*V,D&&B.district&&(ee.y>=0&&(i.position.y=Math.max(.85,i.position.y)),x0(i.position,Th(i.position.y)+.65)),i.up.copy(I).lerp(new te(0,1,0),ee.bank?.54:.55).addScaledVector(ee.r,ee.lean*(we?.14:.073)+(ee.sway||0)*.24).normalize(),P.copy(ee.p).addScaledVector(S,2).addScaledVector(Nt,4).addScaledVector(I,.36),we&&P.copy(i.position).addScaledVector(Nt,25).addScaledVector(ee.r,ee.turn*2.7).addScaledVector(I,-1.34),ee.bank){let Fe=ee.bank,R=we?25:12,T=qt(Fe.s+Fe.dir*R),q=(1-Fe.dx*T.dx-Fe.dz*T.dz)*At;P.addScaledVector(new te(Fe.dx,0,Fe.dz),q)}if(i.lookAt(P),D&&B.intro>0){let Fe=B.intro*B.intro*(3-2*B.intro);i.position.lerp(B.district?new te(330,300,420):new te(116,102,171),Fe),i.up.lerp(new te(0,1,0),Fe),P.lerp(new te(0,12,0),Fe),i.lookAt(P)}i.fov=(we?73:Me===2?63:Me?61:56)+ct*9+Y*7+(i.aspect<1?9:0)}if(B?.overview){let we=B.focus,ee=we.x,ct=we.x,Se=we.z,qe=we.z;for(let T of B.bikes)!T.alive||T.p.distanceToSquared(we.p)>400*400||(ee=Math.min(ee,T.x),ct=Math.max(ct,T.x),Se=Math.min(Se,T.z),qe=Math.max(qe,T.z));let Nt=new te((ee+ct)/2,Math.max(0,we.y*.4),(Se+qe)/2),Fe=ne(Math.max((ct-ee+46)/i.aspect,qe-Se+44)*.98,59,Math.min(1540,620/Math.min(1,i.aspect))),R=A&&C===we?1-Math.exp(-ae*4.8):1;C=we,E.lerp(Nt,R),A+=(Fe-A)*R,B.eyeHeight=A,i.position.copy(E),i.position.y+=A,i.position.z+=A*.41,i.up.set(0,1,0),i.lookAt(E),i.fov=65,it.active.value=-100}else A=0;Oe&&Oe(i),i.updateProjectionMatrix(),h.position.copy(i.position),s.draw(n,i,lt?u:D&&it.active.value>-90&&!(B.intro>.01)?it:null,ve,Y,B?.focus.impact||0)}return{render:$,frameGarage(B,ae){Ae=B,Ue=ae},film(B,ae=!1){K=B,oe=ae,Ne()},track:L,explode:M,reset(){A=0,C=null,_.reset(),V=Y=0},orbit(B){O+=B},grade(B){Z=B,z=1,Ne()},quality(B){Z||(z=B,Ne())}}}var pe=t=>document.getElementById(t),Xe=(t,e)=>{pe(t).textContent!==e&&(pe(t).textContent=e)},ri;try{ri=Kx(pe("world"))}catch(t){throw Xe("loading","\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F"),t}var Qe="home",N=null,Zs=0,Ys=!1,Or=0,Ka=0,Ms=0,xl=0,nv="",Su="",Au="",bu=0,Br=[],n2=pe("map").getContext("2d"),Ss=["#ff521e","#70ffbc","#ffca32","#efeaff"],i2="\u5149\u5899\u6301\u7EED 7 \u79D2\uFF0C\u53CB\u519B\u4E5F\u4F1A\u53D7\u4F24\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u4E09\u5C42\uFF0C\u5728\u8FB9\u6CBF\u6216\u6D1E\u53E3\u817E\u8DC3\u53EF\u98DE\u964D\u622A\u51FB\u3002\u70B9\u5C0F\u5730\u56FE\uFF08Z\uFF09\u6216\u6218\u672F\u4FEF\u89C6\uFF08X\uFF09\u81EA\u52A8\u9A7E\u9A76\uFF0C\u8F66\u961F\u6218\u4F1A\u542C\u4ECE\u961F\u53CB\u5206\u5DE5\u3002\u5173\u95ED\u5373\u63A5\u7BA1\u3002",gl=matchMedia("(any-pointer:coarse),(max-width:760px),(max-width:980px) and (max-height:560px)"),s2=new ResizeObserver(()=>{if(pe("home").hidden)return;let t=pe("word").getBoundingClientRect().bottom,e=pe("choice").getBoundingClientRect().top;ri.frameGarage(t/innerHeight,e/innerHeight)});for(let t of["deck","word","choice"])s2.observe(pe(t));!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen&&(pe("full").hidden=!0);function ja(t){let e=Math.floor(t*100),n=i=>String(i).padStart(2,"0");return n(Math.floor(e/6e3))+":"+n(Math.floor(e/100)%60)+"."+n(e%100)}function ys(){Kd(),hu(Ys)}var $s=_x(ja,()=>eo(!1),gp),Cu=fx(ri,ja,()=>Ys),vs=[];function iv(){if(Qe!=="home")return;ys();let t=dl[gt],e=n=>np(t,n);Cu.open(e(),{restore:e},t.clips,Ss[Ms],()=>_s(t,!0))}function sv(){Qe==="result"&&vs.length&&(ys(),Cu.open(N,Js.reel,vs,Ss[Ms]))}var Js,zn=!1;function dp(){Oi||Qe!=="ride"||$s.visible()||(!Tt&&N.me.alive&&(N.overview=!1),eo(!0),$s.open(N,Js,!0,Ss[Ms]))}var Sl=Ap(document.querySelectorAll("[data-key]"),()=>["start","ride"].includes(Qe)&&!Tt&&N.me.alive&&!N.mapPilot,()=>Qe==="ride"&&!N.classic),Ru=Sl.clear;function eo(t){Ru(),gx(N,Tt,t),pe("hud").classList.toggle("piloting",!!N.mapPilot),pe("pilot").hidden=!N.mapPilot,Xe("pilot",fl(N)),Xe("scope",N.overview?N.mapPilot?"\u63A5\u7BA1\u9A7E\u9A76":"\u8FD4\u56DE\u9A91\u884C":"\u6218\u672F\u4FEF\u89C6"),pe("scope").setAttribute("aria-pressed",String(!!N.overview))}function rv(){Qe==="result"&&$s.open(N,Js,!1,Ss[Ms])}function av(){Qe!=="ride"||!Tt&&N.me.alive||(N.directed=!1,px(N))}var Qa=1,Oi=!1;function ov(){return Qa||N.program.at()[2]}function lv(){if(Qe!=="ride"||!Tt&&N.me.alive)return;let t=N.replay?[0,1,2,4,.5,.25]:[1,2,4,.5];Qa=t[(t.indexOf(Qa)+1)%t.length]}function wu(){if(!N.directed)return;let t=N.bikes[N.program.at()[1]];t.alive&&(N.focus=t),N.program.update()}function cv(){!N?.replay||Qe!=="ride"||(N.overview&&Pu(),N.directed=!N.directed,N.directed&&(Zs=2),wu())}function hv(){Oi||!N?.replay||Qe!=="ride"||(Vr(Fi.seed,!0),Ks("ride"),N.intro=0,vl=0,Xe("count","\u5B9A\u4F4D\u4E2D"))}var gt=0,_u=0,Tt=!1,Fi=!1,Mu=-1;function ki(t){gt=t,pv()}function uv(){_u=(_u+1)%3,qs=1,mp=0,yl=.016,ri.grade(_u),Xe("grade","\u753B\u8D28\u3000"+["\u81EA\u52A8","\u6D41\u7545","\u7CBE\u7EC6"][_u])}function _s(t=!1,e=!1,n){zn=e,t===!0&&ki(1),Fi=t,Tt=!0,Vr(n)}var jx=5,_l=null;function fv(){let t=N.me.squad,e=Math.max(t.strikeAt??-1/0,t.askAt??-1/0),n=N.time-e;if(gt!==0||Tt||N.mapPilot||!N.me.alive||N.left<=2||N.classic||n>jx||N.time<1&&!t.askAt){N.guide=null;return}let i=N.guide;if(!i||_l!==e||i.role!==N.me.role||i.target!==N.me.target||N.time-i.at>=.1){let s=Pg(N.me,N);if(!s){N.guide=null;return}_l!==e&&(_l=e,Au=(t.commandUntil>N.time?t.order>N.time?"\u96C6\u4E2D\u56F4\u5835":"\u534F\u540C\u5206\u5DE5":"\u961F\u53CB\u534F\u540C")+"\u3000\xB7\u3000"+s.label+"\u3000"+s.target.name,bu=N.time+1.6),N.guide={...s,color:Ss[Ms],at:N.time,role:N.me.role}}N.guide.fade=Math.min(1,n/.18,(jx-n)/.55)}function gp(){Qe!=="ride"||Tt||Ig(N)&&(_l=null,fv(),gs("pass"))}function dv(){zn||!["ride","start","pause"].includes(Qe)||!Tt||!N||!N.me.alive||(Tt=!1,Qa=1,N.focus=N.me,N.overview=!1,eo(!1),pe("hud").classList.remove("observing"),pe("broadcastBar").hidden=!0,N.me.squad.runner===N.me&&(N.me.shortcut=null,N.me.squad.runner=null),Fi=!1,N.assisted=!0,pe("watching").hidden=!0,pe("order").hidden=gt!==0||N.left===2)}function pv(){Xe("reelTitle",dl[gt].clips[0].title),Xe("reelSeed","#"+dl[gt].seed),Xe("track","\u6DF1\u7A7A\u67A2\u7EBD\u3000/\u3000960 M"),["squad","hunt","solo"].forEach((t,e)=>pe(t).classList.toggle("on",e===gt)),pe("info").innerHTML=["\u5168\u5458\u5730\u9762\u51FA\u53D1",["4 \u961F \xD7 4 \u4EBA","1 \u5BF9 4","12 \u4EBA\u6DF7\u6218"][gt],["\u53CB\u4F24\u5F00\u542F","\u7A81\u7834\u56F4\u5835","\u5404\u81EA\u4E3A\u6218"][gt]].join('<i class="sep"></i>')}Ss.forEach((t,e)=>{let n=document.createElement("button");n.className="swatch"+(e?"":" on"),n.style.setProperty("--ink",t),n.title=["\u7194\u6A59","\u8584\u8377","\u7425\u73C0","\u51B0\u767D"][e],n.setAttribute("aria-label",n.title),n.onclick=()=>{Ms=e,vi.value.copy(Nn(t)),document.querySelectorAll(".swatch").forEach((i,s)=>i.classList.toggle("on",s===e)),gs("ui")},pe("paints").append(n)});function Ks(t){$s.close(),Ru(),Qe=t,pe("layer").dataset.screen=t,pe("layer").firstElementChild.scrollTop=0,pe("home").hidden=!["home","guide"].includes(t),pe("tools").hidden=t!=="home",pe("hud").hidden=!["start","ride","end"].includes(t),pe("layer").hidden=!["guide","pause","result"].includes(t),t!=="ride"&&xs(null)}function up(t,e,n){Oi||(zn&&(e==="crash"?t=n.name+"\u3000\u51FA\u5C40":n||(t="")),(!n||!n.i||e==="crash")&&gs(e),n&&["crash","bump","graze","hit","ceiling"].includes(e)&&ri.explode(n,e==="crash"?140:e==="graze"?21:43),e==="crash"?n.i===0?(Su=t,Br.push({text:t,at:N.time})):Br.push({text:t,at:N.time}):t&&(Au=t,bu=N.time+.82))}function Vr(t,e=!1){Oi=e,ys();let n=Fi===!0,i=!!Fi&&!n;Qa=i?0:1,N=n?Zh(!0,up,598945,1):i?np(Fi,up):Fa(!0,up,t??1+Math.floor(Math.random()*9999999),gt,1),N.classic=n,N.broadcast=zn,i&&(N.program=Ax(N,Fi),N.directed=!0,wu(),Xe("jumpClip",Fi===tp?"\u770B\u5939\u51FB":"\u8DF3\u5230\u7CBE\u5F69\u65F6\u523B")),pe("autoCam").hidden=pe("jumpClip").hidden=!i,zn&&(N.me.name="APEX"),vs=[],Js=dx(N),_l=null,pe("hud").classList.toggle("observing",Tt),pe("watching").disabled=zn,pe("broadcastBar").hidden=!0,pe("sign").hidden=!0,pe("sign").label=null,pe("scope").hidden=!N.district,eo(!1),N.assisted=Tt,Mu=-1,pe("watching").hidden=!Tt,pe("order").hidden=gt!==0||Tt,Xe("watching",zn?"\u7EAF\u89C2\u6218\u3000/\u3000"+N.focus.name:(n?"\u7ECF\u5178\u56DE\u653E 3.0\u3000#":"AI \u89C2\u6218\u3000#")+N.seed+"\u3000/\u3000T \u63A5\u7BA1"),Xe("total","/ "+N.bikes.length),Fi&&(Zs=2),ri.reset(),N.intro=1,pe("jumpKey").hidden=pe("jumpTouch").hidden=!1,pe("tier").hidden=pe("ready").hidden=!1,Ks("start"),Or=2.95,Ka=performance.now(),xl=0,Su="",Au="",bu=0,Br.length=0,Xe("posLabel","\u5B58\u6D3B  /  ALIVE"),Xe("note",""),Xe("count","3"),Oi||gs("tick"),xv()}function Tu(t,e,n,i){Xe("tag",t),Xe("title",e),pe("copy").innerHTML=n,pe("resume").firstElementChild.textContent=i,pe("again").hidden=Qe!=="pause",pe("highlights").hidden=Qe!=="result",pe("review").hidden=Qe!=="result",pe("back").hidden=Qe==="guide",pe("back").querySelector("small").textContent=Qe==="pause"?"B":"ESC"}function mv(){Ks("guide"),Tu("PILOT MANUAL","\u9A7E\u9A76\u6307\u5357",`
 <article><b>\u624B\u673A\u9A7E\u9A76</b>\u3000\u5DE6\u624B\u6309\u4F4F\u65B9\u5411\u952E\u8F6C\u5F2F\uFF0C\u53F3\u624B\u63A7\u5236\u52A0\u901F\u3001\u5239\u8F66\u3001\u817E\u8DC3\u548C\u51B2\u523A\u3002\u677E\u5F00\u540E\u81EA\u52A8\u5DE1\u822A\u3002\u70B9\u53F3\u4E0A\u89D2\u76F8\u673A\u5207\u6362\u89C6\u89D2\u3002</article>
 <article><b>\u6218\u672F\u6258\u7BA1</b>\u3000\u70B9\u5C0F\u5730\u56FE\uFF08Z\uFF09\u6216\u6218\u672F\u4FEF\u89C6\uFF08X\uFF09\u81EA\u52A8\u9A7E\u9A76\u3002\u8F66\u961F\u6218\u542C\u4ECE\u961F\u53CB\u5206\u5DE5\uFF0C\u65E0\u961F\u53CB\u65F6\u72EC\u7ACB\u884C\u52A8\u3002\u5730\u56FE\u4E2D\u53EF\u70B9\u8F66\u624B\u67E5\u770B\u914D\u5408\uFF0C\u70B9\u300C\u534F\u540C\u5206\u5DE5\u300D\u6216\u6309 Q \u8C03\u6574\u6218\u672F\u3002\u70B9\u300C\u63A5\u7BA1\u9A7E\u9A76\u300D\u6216\u518D\u6309\u539F\u952E\uFF0C\u7ACB\u5373\u56DE\u5230\u81EA\u5DF1\u7684\u8F66\u3002\u5F00\u56FE\u671F\u95F4\u4ECD\u4F1A\u51FA\u5C40\u3002</article>
 <article><b>\u5149\u5899\u751F\u5B58</b>\u3000\u540C\u8272\u4E3A\u961F\u53CB\uFF0C\u53CB\u519B\u5149\u5899\u540C\u6837\u81F4\u547D\u3002\u6BCF\u6BB5\u5899\u4FDD\u7559 ${ni} \u79D2\uFF0C\u51FA\u5C40\u540E\u4ECD\u7136\u6709\u6548\u3002\u6D45\u89D2\u53EF\u6ED1\u5F00\uFF0C\u6B63\u649E\u5916\u5899\u6216\u9AD8\u901F\u649E\u5165\u5149\u5899\u4F1A\u51FA\u5C40\u3002\u6309\u7A7A\u683C\u8DC3\u5347\uFF0C\u9760\u8FD1\u9AD8\u53F0\u8FB9\u6CBF\u6309\u7A7A\u683C\u98DE\u964D\u3002\u6D88\u8017 32% \u80FD\u91CF\uFF0C\u51B7\u5374 6 \u79D2\u3002</article>
 <article><b>\u63A7\u901F</b>\u3000\u751F\u5B58\u6A21\u5F0F\u4E0B\uFF0C\u677E\u6CB9\u95E8\u4EE5 130 km/h \u5DE1\u822A\u3002\u6309\u4F4F W \u63D0\u5230 162\uFF0C\u51B2\u523A\u6700\u9AD8 205\u3002\u5165\u5F2F\u70B9\u5239 S \u6536\u7D27\u8F6C\u5F2F\uFF0C\u6309\u4F4F\u964D\u81F3 90\u3002\u5239\u8F66\u4F18\u5148\u4E8E\u51B2\u523A\u3002</article>
 <article><b>\u6DF1\u7A7A\u67A2\u7EBD</b>\u3000${2*Gt} \xD7 ${2*Gt} \u7C73\u7684\u4E09\u5C42\u7ACB\u4F53\u7ADE\u6280\u573A\uFF1A\u5730\u9762\u300116 \u7C73\u4E2D\u5C42\u300132 \u7C73\u9876\u5C42\u3002\u6240\u6709\u8F66\u961F\u548C\u8F66\u624B\u90FD\u4ECE\u5730\u9762\u51FA\u53D1\uFF0C\u5404\u81EA\u7AD9\u5728\u573A\u5730\u56DB\u5468\u4E0D\u540C\u7684\u4F4D\u7F6E\u3002\u4E2D\u5C42\u662F\u4E00\u5708\u5BBD 114 \u7C73\u7684\u73AF\u5F62\u5E73\u53F0\uFF0C\u9876\u5C42\u738B\u5EA7\u60AC\u5728\u4E2D\u592E\u5185\u5EAD\u4E0A\u7A7A\uFF0C\u4E24\u5C42\u90FD\u662F\u534A\u900F\u660E\u7684\u7F51\u683C\u73BB\u7483\uFF0C\u4E0A\u4E0B\u5C42\u7684\u8F66\u548C\u5149\u5899\u4E92\u76F8\u770B\u5F97\u89C1\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u5404\u5C42\uFF1A\u5916\u5708\u5730\u9762\u767B\u4E0A\u4E2D\u5C42\uFF0C\u4E2D\u5C42\u5F15\u6865\u767B\u4E0A\u738B\u5EA7\uFF0C\u5185\u5EAD\u5761\u5728\u4E2D\u5C42\u4E0E\u5185\u5EAD\u5730\u9762\u4E4B\u95F4\u5F80\u8FD4\u3002\u4E2D\u5C42\u6BCF\u8FB9\u548C\u738B\u5EA7\u4E2D\u592E\u5404\u6709\u4E00\u4E2A\u6D1E\u53E3\uFF0C\u5730\u9762\u4E0A\u7684\u9EC4\u7EFF\u8272\u65B9\u6846\u6807\u51FA\u843D\u70B9\uFF1B\u4EFB\u4F55\u8FB9\u6CBF\u548C\u6D1E\u53E3\u90FD\u80FD\u76F4\u63A5\u843D\u4E0B\uFF0C\u9760\u8FD1\u65F6\u6309\u7A7A\u683C\u98DE\u964D\uFF0C\u4ECE\u9AD8\u5904\u622A\u51FB\u4E0B\u65B9\u7684\u5BF9\u624B\u3002\u5916\u5708\u5F27\u5F62\u5899\u53EF\u4EE5\u8D34\u58C1\uFF1A\u65F6\u901F\u8FBE\u5230 144 km/h \u540E\u659C\u5207\u5916\u6CBF\uFF0C\u5411\u573A\u5185\u8F6C\u5411\u79BB\u5899\uFF0C\u6216\u6309\u7A7A\u683C\u8E6C\u79BB\u3002\u8F66\u961F\u6218\u6309 Q \u534F\u540C\u5206\u5DE5\uFF0C\u518D\u6309\u96C6\u4E2D\u56F4\u5835\uFF0C\u961F\u53CB\u4F1A\u7528\u865A\u7EBF\u6807\u51FA\u5E0C\u671B\u4F60\u53BB\u7684\u4F4D\u7F6E\u548C\u8DEF\u7EBF\uFF1B\u961F\u53CB\u51C6\u5907\u534F\u540C\u51FA\u51FB\u65F6\u4E5F\u4F1A\u81EA\u52A8\u663E\u793A\u3002\u6309 X \u5207\u6362\u6218\u672F\u4FEF\u89C6\u3002</article>
 <article><b>\u78B0\u649E</b>\u3000\u91D1\u6807\u4E3A\u968F\u673A\u7CBE\u82F1\u8F66\u624B\u3002\u4FA7\u649E\u4F1A\u6270\u52A8\u91CD\u5FC3\uFF0C\u677E\u5F00\u65B9\u5411\u952E\u8BA9\u8F66\u8EAB\u56DE\u7A33\u3002\u731B\u70C8\u6216\u8FDE\u7EED\u649E\u8F66\u80FD\u4F7F\u53CC\u65B9\u6454\u5012\u51FA\u5C40\u3002</article>
 <article>\u80FD\u91CF\u81EA\u7136\u6062\u590D\uFF0C\u4FA7\u64E6\u4E0D\u56DE\u80FD\u3002\u8F66\u961F\u4F1A\u5206\u5934\u76EF\u9632\u6216\u96C6\u4E2D\u56F4\u5835\u3002\u4E09\u4EBA\u56F4\u5835\u65F6\uFF0C\u4E00\u4EBA\u8D34\u8EAB\u3001\u4E00\u4EBA\u6A2A\u5207\u3001\u4E00\u4EBA\u9884\u5224\u8DF3\u8DC3\u548C\u843D\u70B9\u3002\u5BF9\u624B\u65E0\u6CD5\u8D77\u8DF3\u65F6\uFF0C\u7B2C\u4E09\u4EBA\u4F1A\u5C01\u4F4F\u4FA7\u8DEF\u3002O \u5F00\u5C40\u7EAF\u89C2\u6218\uFF0CV \u89C2\u6218\u53EF\u7528 T \u63A5\u7BA1\u3002\u89C2\u6218\u6309 Z \u6253\u5F00\u6218\u672F\u677F\uFF0CN \u5207\u6362\u8F66\u624B\uFF0C\u8D5B\u540E\u6309 L \u67E5\u770B\u672C\u5C40\u8DEF\u7EBF\uFF0C\u6309 H \u56DE\u770B\u7CBE\u5F69\u7247\u6BB5\u5E76\u5BFC\u51FA MP4\u3002C \u53EF\u5207\u81F3\u5934\u76D4\u89C6\u89D2\u3002\u9996\u9875\u5207\u6362\u8D5B\u5236\u540E\u70B9\u300C\u7CBE\u5F69\u56DE\u653E\u300D\u770B\u672C\u6A21\u5F0F\u7CBE\u9009\uFF0C\u70B9\u300C\u89C2\u770B\u5168\u5C40\u300D\u8DDF\u968F\u5BFC\u64AD\uFF0C\u6309 J \u8DF3\u5230\u7CBE\u5F69\u65F6\u523B\u3002\u56DE\u770B\u6CBF\u7528\u5F55\u5236\u65F6\u89C4\u5219\u3002</article>
 <div class="row">\u8F6C\u5411\u3000\uFF0F\u3000\u52A0\u901F\u3000\uFF0F\u3000\u5239\u8F66<strong>A D\u3000/\u3000W\u3000/\u3000S</strong></div>
 <div class="row">\u817E\u8DC3\u3000\uFF0F\u3000\u51B2\u523A\u3000\uFF0F\u3000\u5207\u6362\u89C6\u89D2<strong>\u7A7A\u683C\u3000/\u3000Shift\u3000/\u3000C</strong></div>
 <div class="row">\u8F66\u961F\u6218\u5206\u5DE5 \uFF0F \u96C6\u4E2D\u56F4\u5835<strong>Q</strong></div>
 <div class="row">\u6682\u505C\u3000\uFF0F\u3000\u91CD\u5F00\u3000\uFF0F\u3000\u58F0\u97F3<strong>Esc\u3000/\u3000R\u3000/\u3000M</strong></div>`,"\u8FD4\u56DE\u8F66\u5E93")}function Iu(){["ride","start"].includes(Qe)&&(nv=Qe,Ks("pause"),Tu("SESSION PAUSED","\u6BD4\u8D5B\u6682\u505C",`<article>${(N.district?"\u6DF1\u7A7A\u67A2\u7EBD":"\u7ECF\u5178\u56DE\u653E")+"\u3000 /\u3000\u5269\u4F59 "+N.left+" \u8F86"}\u3000 \xB7\u3000${ja(N.time)}</article>
 <article>${Tt?(zn?"\u7EAF\u89C2\u6218\uFF0C\u5168\u573A\u7531 AI \u9A7E\u9A76\u3002":"AI \u89C2\u6218\uFF0C\u6309 T \u63A5\u7BA1\u539F\u8F66\u624B\u3002")+"\u6309 Z \u663E\u793A\u5B9E\u65F6\u6218\u672F\uFF0CN \u5207\u6362\u8F66\u624B\uFF0CC \u5207\u6362\u89C6\u89D2\u3002":N.classic?"\u7ECF\u5178 3.0 \u56DE\u653E\u4FDD\u7559\u539F\u59CB\u573A\u5730\u4E0E 13 \u79D2\u5149\u5899\u3002":i2}</article>
 <div class="row">\u58F0\u97F3 <button id="sMute">${Ys?"\u5173\u95ED":"\u5F00\u542F"}\u3000 [ M ]</button></div><div class="row">\u89C6\u89D2 <button id="sCam">${["\u8FFD\u8F66","\u8FD1\u8DDD","\u9AD8\u4F4D","\u5934\u76D4"][Zs]}\u3000 [ C ]</button></div>`,"\u7EE7\u7EED\u6BD4\u8D5B"),pe("sMute").onclick=xp,pe("sCam").onclick=vp)}function xp(){Ys=!Ys,ys(),hu(Ys),pe("wave").setAttribute("d",Ys?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14"),pe("sMute")&&Xe("sMute",(Ys?"\u5173\u95ED":"\u5F00\u542F")+"\u3000 [ M ]")}function vp(){N&&(N.directed=!1),N?.overview&&Pu(),Zs=(Zs+1)%4,pe("sCam")&&Xe("sCam",["\u8FFD\u8F66","\u8FD1\u8DDD","\u9AD8\u4F4D","\u5934\u76D4"][Zs]+"\u3000 [ C ]")}function r2(){Ks("result"),vs=Js.reel.clips(),pe("highlights").disabled=!vs.length,pe("highlights").firstElementChild.textContent=vs.length?"\u7CBE\u5F69\u56DE\u653E\u3000\xB7\u3000"+vs.length+" \u6BB5":"\u672C\u5C40\u6682\u65E0\u7CBE\u5F69\u7247\u6BB5",pe("highlights").lastElementChild.hidden=!vs.length;let t=!zn&&N.rank===1&&N.allies>0;t&&gs("win");let e=(r,a)=>'<div class="row">'+r+"<strong>"+a+"</strong></div>",n=0,i=!1;try{let r="rift.1.wins."+gt;n=+localStorage.getItem(r),!N.assisted&&t&&(n=n+1,localStorage.setItem(r,String(n)),i=!0)}catch{n=0}if(zn){let r=N.bikes.find(o=>o.alive),a=r?gt===0?["A \u961F","B \u961F","C \u961F","D \u961F"][r.team]:gt===1?r.team?"\u8FFD\u51FB\u961F":"\u72EC\u884C\u8F66\u624B":r.name:"";Tu(rs[gt]+"   /   \u7EAF\u89C2\u6218",r?a+"\u83B7\u80DC":"\u5168\u5458\u51FA\u5C40",e("\u6BD4\u8D5B\u65F6\u957F",ja(N.time))+e("\u5B58\u6D3B\u8F66\u624B",N.left+" / "+N.bikes.length)+e("\u5BF9\u5C40\u7F16\u53F7","#"+N.seed),N.replay?"\u91CD\u770B\u672C\u5C40":"\u518D\u770B\u4E00\u5C40");return}let s=e("\u4E2A\u4EBA\u5B58\u6D3B",ja(N.me.deadAt??N.time))+e(gt===0?"\u5168\u961F\u5C01\u9501":"\u5C01\u9501\u5BF9\u624B",N.me.squad.reduce((r,a)=>r+a.kills,0))+e("\u5BF9\u5C40\u7F16\u53F7","#"+N.seed)+(n?e("\u7D2F\u8BA1\u80DC\u573A",n):"");Tu((N.classic?"\u7ECF\u5178 3.0":rs[gt])+"   /   "+(Tt?"AI \u89C2\u6218":"SURVIVAL"),t?gt===0?"\u8F66\u961F\u80DC\u5229":"\u6700\u540E\u751F\u8FD8":N.left?gt===1?"\u7A81\u56F4\u5931\u8D25":(gt===0?"\u8F66\u961F":"")+"\u7B2C "+N.rank+" \u540D":"\u5168\u5458\u51FA\u5C40",(Su?"<article>"+Su+"</article>":"")+s,Tt?"\u518D\u6B21\u89C2\u6218":"\u518D\u6765\u4E00\u5C40")}function Eu(){Oi=!1,zn=Tt=Fi=!1,vs=[],Js=null,pe("watching").hidden=!0,Zs=0,Ks("home"),N=null,ri.reset()}function pp(){Qe==="pause"?(Ks(nv),Ka=performance.now(),ys()):Qe==="guide"?Eu():["home","result"].includes(Qe)&&Vr()}function gv(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>pe("full").hidden=!0):document.documentElement.webkitRequestFullscreen?.()}for(let[t,e]of Object.entries({start:Vr,hold:Iu,order:gp,arena:Vr,observe:()=>_s(!1,!0),intel:dp,switchCam:av,rate:lv,autoCam:cv,jumpClip:hv,highlights:sv,review:rv,scope:Pu,liveMap:dp,angle:vp,grade:uv,watch:()=>_s(),featured:()=>_s(!0),spotlight:iv,watching:dv,squad:()=>ki(0),hunt:()=>ki(1),solo:()=>ki(2),resume:pp,help:mv,again:Vr,back:Eu,audio:xp,full:gv}))pe(t).onclick=()=>{e(),pe(t).blur()};var Ml=null;pe("garage").onpointerdown=t=>{Ml=t.clientX,t.currentTarget.setPointerCapture(t.pointerId)};pe("garage").onpointermove=t=>{Ml!==null&&(ri.orbit((t.clientX-Ml)*.009),Ml=t.clientX)};pe("garage").onlostpointercapture=()=>Ml=null;pe("touch").oncontextmenu=t=>t.preventDefault();addEventListener("orientationchange",Ru);addEventListener("keydown",t=>{let e=t.code;if(!(t.metaKey||t.altKey||t.ctrlKey)&&!(Cu.visible()||$s.key(t))){if(e==="KeyH"&&Qe==="result"){sv();return}e==="Enter"&&document.activeElement?.tagName==="BUTTON"&&document.activeElement.matches(":focus-visible")&&!document.activeElement.closest("[hidden]")||((e.startsWith("Arrow")||["Space","Enter","Escape"].includes(e))&&t.preventDefault(),!t.repeat&&(Sl.down(e),e==="KeyZ"&&dp(),e==="KeyL"&&rv(),e==="KeyN"&&av(),e==="KeyY"&&lv(),e==="KeyD"&&cv(),e==="KeyJ"&&hv(),e==="KeyO"&&Qe==="home"&&_s(!1,!0),e==="KeyT"&&dv(),e==="KeyQ"&&gp(),e==="KeyX"&&Pu(),e==="KeyV"&&Qe==="home"&&_s(),e==="KeyG"&&uv(),e==="KeyM"&&xp(),e==="KeyF"&&gv(),e==="KeyC"&&vp(),e==="Enter"&&pp(),e==="KeyR"&&["pause","ride","result","end","start"].includes(Qe)&&Vr(),e==="KeyB"&&Qe==="pause"&&Eu(),(e==="Escape"||e==="KeyP")&&(Qe==="pause"?pp():["guide","result"].includes(Qe)?Eu():Iu()),Qe==="home"&&(["KeyA","ArrowLeft"].includes(e)&&ki((gt+2)%3),["KeyD","ArrowRight"].includes(e)&&ki((gt+1)%3),e==="KeyH"&&mv())))}});addEventListener("keyup",t=>Sl.up(t.code));addEventListener("blur",()=>{Ru(),Iu()});document.addEventListener("visibilitychange",()=>{document.hidden&&Iu(),Ka=performance.now()});function a2(){let t=n2,e=176/(N.district?Gt:156);t.clearRect(0,0,430,430),t.lineJoin="round",t.lineCap="round";{if(t.fillStyle="#06132291",t.beginPath(),t.roundRect(39,39,352,352,N.district?At*e:0),t.fill(),t.strokeStyle="#ffcb9c",t.lineWidth=3,t.stroke(),N.district){t.strokeStyle="#42ebff99";let n=St*e;t.beginPath(),t.roundRect(39+n,39+n,352-2*n,352-2*n,At*e-n),t.lineWidth=2,t.stroke()}for(let n of N.district?In:yn.slice(1)){if(n.code==="BASE"||n.road)continue;let i=Math.abs(n.height(N.focus.x,N.focus.z)-N.focus.y)<4;t.fillStyle=N.district?n.h>20?"#b18fff66":"#28e9c94a":n.axis?"#ffb9797a":Math.max(n.h,n.end)>15?"#b18fff51":"#28cfe942",t.strokeStyle=i?"#e7fcffcc":N.district?"#7dffe066":"#79e5ff55",t.lineWidth=1.5;let s=[215+n.x0*e,215+n.z0*e,(n.x1-n.x0)*e,(n.z1-n.z0)*e];t.fillRect(...s),t.strokeRect(...s)}if(N.district){t.lineWidth=1.6,t.strokeStyle="#7dbcde88",t.beginPath();let n=60*e;t.roundRect(39+n,39+n,352-2*n,352-2*n,(At-60)*e),t.stroke();for(let i of _r){t.beginPath();for(let[r,a]of[[0,-Rn],[i.span,-Rn],[i.span,Rn],[0,Rn]]){let o=i.point(r,a);t.lineTo(215+o.x*e,215+o.z*e)}t.closePath();let s=i===N.focus.deck.road||i===N.focus.squad.runner?.shortcut?.road;t.fillStyle=s?"#c3ff586e":"#c3ff5825",t.strokeStyle=s?"#d7ff71":"#cdff7788",t.fill(),t.stroke()}}}for(let n=N.bikes.length-1;n>=0;n--){let i=N.bikes[n],s=i.team?i.dye:Ss[Ms],r=215+i.x*e,a=215+i.z*e;{t.globalAlpha=Math.abs(i.y-N.focus.y)>5?.4:1,t.strokeStyle=s;for(let o of[!1,!0]){t.globalAlpha=o?.98:.19,t.lineWidth=o?4:2,t.beginPath();let l=!1;for(let h of i.trail)Math.abs(h.y-N.focus.y)<4===o?(t[l?"lineTo":"moveTo"](215+h.x*e,215+h.z*e),l=!0):l=!1;t.stroke()}t.globalAlpha=Math.abs(i.y-N.focus.y)>5?.52:1}if(!i.alive){t.globalAlpha=1;continue}gt===0&&i===(Tt||!N.me.alive?N.focus.target:N.me.target||N.me.squad.target)&&(t.globalAlpha=1,t.strokeStyle="#fff4c6",t.lineWidth=2.8,t.beginPath(),t.arc(r,a,15+2*Math.sin(N.time*7),0,Math.PI*2),t.stroke()),i.elite&&(t.strokeStyle="#ffdc6b",t.lineWidth=3.6,t.beginPath(),t.moveTo(r,a-16),t.lineTo(r+15,a),t.lineTo(r,a+16),t.lineTo(r-15,a),t.closePath(),t.stroke()),t.save(),t.translate(r,a),t.rotate(Math.atan2(i.f.x,-i.f.z)),t.beginPath(),n!==N.focus.i?t.arc(0,0,8,0,Math.PI*2):(t.moveTo(0,-18),t.lineTo(13,14),t.lineTo(0,9),t.lineTo(-13,14),t.closePath()),t.lineWidth=n?3:4,t.fillStyle=s,t.strokeStyle=n?"#0c1327":"white",t.fill(),t.stroke(),t.restore(),t.globalAlpha=1}}function Pu(){!N?.district||!["start","ride","pause"].includes(Qe)||(N.directed=!1,N.overview=!N.overview,eo(!1))}function o2(t){let e=pe("sign"),n="";if(!t.bank&&t.alive){if(t.deck.road&&!t.air){let s=t.deck.road,r=s.s(t.x,t.z),a=t.f.x*s.dx+t.f.z*s.dz>0?s.span-r:r;n=s.label+"\u3000 /\u3000 \u51FA\u53E3 "+Math.max(0,Math.round(a))+" M"}else if(!t.air&&t.y>=-.01){let s=165;for(let r of Oo){let a=r.x-t.x,o=r.z-t.z,l=a*t.f.x+o*t.f.z,h=a*t.r.x+o*t.r.z;l>24&&l<s&&Math.abs(h)<85&&l>Math.abs(h)*.65&&t.f.x*r.fx+t.f.z*r.fz>.38&&(s=l,n=(h<-9?"\u2196\u3000\u5DE6\u5207":h>9?"\u53F3\u5207\u3000\u2197":"\u2191\u3000\u76F4\u4E0A")+"\u3000 /\u3000 "+r.road.label+"\u3000 "+Math.round(Math.hypot(a,o))+" M")}}}let i=t.squad.runner;if(!n&&i?.alive&&i.shortcut&&i!==t&&gt!==2){let s=i.shortcut;n=i.name+(s.arrived?"\u3000\u524D\u65B9\u62E6\u622A\u3000":"\u3000\u659C\u6865\u8FC2\u56DE\u3000")+s.enemy.name}e.hidden===!!n&&(e.hidden=!n),n&&(e.dataset.kind!=="chord"&&(e.dataset.kind="chord",e.label=null,e.replaceChildren(document.createElement("b"))),e.firstChild.textContent!==n&&(e.firstChild.textContent=n))}function xv(){N.mapPilot&&(!N.me.alive||N.over)&&eo(!1),N.mapPilot&&Xe("pilot",fl(N)),pe("liveMap").disabled=Qe!=="ride"||Oi;let t=N.focus,e=N.elites?.filter(a=>a.alive).map(a=>a.name).join("\u3000");Xe("elite",e?"\u7CBE\u82F1\u3000"+e:"");let n=t.alive&&(t.stress>.28||Math.abs(t.sway||0)>.19);pe("recovery").classList.toggle("onRail",!!t.bank&&!n),pe("recovery").hidden=!n&&!t.bank,(n||t.bank)&&Xe("recovery",n?"\u5E73\u8861\u3000"+Math.round(Math.max(0,1-t.stress)*100)+"%":(t.bank.bend?"\u8D34\u58C1\u8FC7\u5F2F":"\u8D34\u58C1\u884C\u9A76")+(gl.matches?"\u3000/\u3000\u817E\u8DC3\u8E6C\u79BB":"\u3000/\u3000\u7A7A\u683C \u8E6C\u79BB"));let i=N.left===2&&N.teams===2&&t.alive&&!N.classic;if(i){let a=N.bikes.find(o=>o.alive&&o!==t);Xe("status","\u6700\u7EC8\u5BF9\u51B3\u3000/\u3000"+a.name+"\u3000"+Math.round(t.p.distanceTo(a.p))+" M")}else if(gt===0){let a=N.squads.map((o,l)=>'<span style="color:'+(l?o[0].dye:Ss[Ms])+'">'+(zn?["A \u961F","B \u961F","C \u961F","D \u961F"]:["\u6211\u65B9","\u9752\u961F","\u73AB\u961F","\u7D2B\u961F"])[l]+" "+o.filter(h=>h.alive).length+"</span>").join("");(pe("status").standings!==a||!pe("status").firstElementChild)&&(pe("status").standings=a,pe("status").innerHTML=a)}else Xe("status",N.classic?"\u7ECF\u5178 3.0\u3000/\u3000#598945":"");pe("broadcastBar").hidden=Oi||!(Qe==="ride"&&(Tt||!N.me.alive)),pe("broadcastBar").hidden||(Xe("rate",(Qa?"":"\u81EA\u52A8 ")+ov()+"\xD7"),N.replay&&Xe("autoCam",N.directed?"\u5BFC\u64AD\u4E2D":"\u6062\u590D\u5BFC\u64AD")),pe("hud").classList.toggle("observing",Tt||!N.me.alive),zn?Xe("watching",(N.replay?"\u7CBE\u9009\u56DE\u653E":"\u7EAF\u89C2\u6218")+"\u3000/\u3000"+t.name+"\u3000#"+N.seed):Tt&&N.me.alive&&!N.classic?Xe("watching","\u89C2\u6218\u3000/\u3000"+t.name+(gl.matches?"\u3000\xB7\u3000\u70B9\u51FB\u63A5\u7BA1":"\u3000\xB7\u3000T \u63A5\u7BA1 YOU")):!N.me.alive&&t.alive&&(pe("watching").hidden=!1,Xe("watching","\u5DF2\u51FA\u5C40\u3000/\u3000\u8DDF\u968F "+t.name)),Xe("tier",(t.bank?"\u8D34\u58C1":t.air?"\u817E\u7A7A":t.deck.road?t.deck.road.label:t.deck.axis?"\u5761\u9053":["\u5730\u9762","\u4E2D\u5C42","\u9876\u5C42"][W0(t.y)])+"  /  "+Math.round(t.y)+" M"),N.directed||N.overview?pe("sign").hidden=!0:N.district&&o2(t),Xe("rank",N.left),Xe("elapsed",ja(N.time)),Xe("speed",String(Math.round((t.alive?t.speed:0)*3.6)).padStart(3,"0"));let s=N.me.target||N.me.squad.target;if(gt===0&&(N.mapPilot||gl.matches)){let a=N.me.squad;Xe("order",(!N.mapPilot&&s?.alive?s.name+" \xB7 ":"")+(a.commandUntil>N.time&&!(a.order>N.time)?"\u96C6\u4E2D\u56F4\u5835":"\u534F\u540C\u5206\u5DE5")+(gl.matches?"":" [Q]"))}else gt===0&&N.guide?Xe("order",N.guide.label+"\u3000"+N.guide.target.name+(N.me.squad.commandUntil>N.time?N.me.squad.order>N.time?"\u3000[Q \u5206\u5DE5]":"\u3000[Q \u96C6\u706B]":"\u3000[Q \u534F\u540C]")):gt===0&&s?.alive?Xe("order","\u76EE\u6807\u3000"+s.name+"\u3000[Q \u534F\u540C]"):Xe("order","Q\u3000\u534F\u540C\u5206\u5DE5");pe("order").hidden=gt!==0||!N.me.alive||i||Tt||!N.district||N.allies<2,Xe("lap","\u5C01\u9501  "+(Tt||!N.me.alive?t:N.me).kills),pe("power").style.width=t.energy*100+"%",pe("power").style.background=t.team===0?Ss[Ms]:t.dye,Xe("burn",t.braking?"\u5236\u52A8  //  BRAKE":t.boost?"\u51B2\u523A  //  BOOST":t.grind>0?"\u4FA7\u64E6\u6ED1\u884C":t.energy<=.14?"\u6062\u590D\u4E2D":"BOOST");let r=t.braking?"brake":t.boost?"boost":"drive";if(pe("dash").dataset.gear!==r&&(pe("dash").dataset.gear=r),Xe("percent",Math.round(t.energy*100)+"%"),Xe("ready",t.alive?t.jumpLock>0?"\u8DC3\u5347\u51B7\u5374 "+t.jumpLock.toFixed(1)+"s":t.energy<.32?"\u8DC3\u5347 \xB7 \u80FD\u91CF\u4E0D\u8DB3":gl.matches?"\u817E\u8DC3\u5C31\u7EEA":"\u7A7A\u683C   /   \u8DC3\u5347\u5C31\u7EEA":""),pe("ready").style.color=t.energy>=.32&&t.jumpLock<=0?"#99fffa":"#ffb581",Qe==="ride"){let a=N.time<1.65&&!Tt?["\u540C\u8272\u961F\u53CB\u3000\xB7\u3000\u53CB\u4F24\u5F00\u542F","\u7A81\u7834\u8F66\u961F\u5C01\u9501","\u5404\u81EA\u4E3A\u6218"][gt]:"";for(Xe("note",N.directed&&N.program.at()[3]||(N.time<bu?Au:a));Br.length&&Br[0].at+2<N.time;)Br.shift();pe("ticker").innerHTML=Br.map(o=>o.text).join("<br>")}else Xe("ticker","");(Mu<0||N.time-Mu>.045||N.over)&&(a2(),Mu=N.time)}var vl=0,Qx=0,yl=.016,qs=1,mp=0;function Ja(t){let e=(t-Ka)/1e3,n=ne(e,0,.1);if(Ka=t,document.hidden){requestAnimationFrame(Ja);return}if(Cu.visible()){requestAnimationFrame(Ja);return}if($s.paused()){xs(null),requestAnimationFrame(Ja);return}if(Qe==="ride"&&Oi){let s=performance.now()+16;for(;N.stepN<N.program.jump&&!N.over&&performance.now()<s;)N.step(1/120,null),Js.sample();if(N.stepN<N.program.jump&&!N.over){requestAnimationFrame(Ja);return}Oi=!1,wu(),n=0}let i=N?.time;if(Qx+=n,Qe==="start"){let s=Math.ceil(Or);Or-=n,N.intro=ne((Or-.5)/2.45,0,1),Or<=0?(Qe="ride",vl=0,gs("go"),Xe("count","GO")):Math.ceil(Or)!==s&&(Xe("count",Math.ceil(Or)),gs("tick"))}else if(Qe==="ride"){vl+=Math.min(n*ov(),.15);let s=Sl.read();for(;vl>=1/120&&!N.over;)N.step(1/120,xx(N,Tt,s)),wu(),ri.track(N),Js.sample(),Sl.advance(s,1/120,N.me.jumpLock),vl-=1/120;N.time>.67&&Xe("count",""),fv(),xv(),xs(N,Tt||N.mapPilot||!N.me.alive),N.over&&(xl=.84,Ks("end"),Xe("note",""),Xe("count",""),pe("watching").hidden=!0)}else Qe==="end"&&(xl-=n,xl<.55&&Xe("count",zn?"FINISH":N.allies?"WIN":"OUT"),xl<0&&r2());if($s.tick(n),!$s.visible()&&Qe!=="pause"&&Qe!=="result"){let s=N&&N.time>i?N.time-i:n;if(ri.render(N,s,Zs,Qx,N?.directed&&!N.intro?N.program.lens:null),e>0&&e<.6&&(yl=.94*yl+.06*e,++mp>48)){let r=qs;yl>.0215?qs=Math.max(.56,qs-.15):yl<.0178&&(qs=Math.min(1,qs+.08)),qs!==r&&ri.quality(qs),mp=0}}requestAnimationFrame(Ja)}pv();ri.render(null,0,0,0);pe("loading").hidden=!0;var wl=new URLSearchParams(location.hash.slice(1)),ev=pu.indexOf(wl.get("watch")),tv=pu.indexOf(wl.get("highlights")),fp=pu.indexOf(wl.get("replay"));if(wl.get("replay")==="team-3")ki(0),_s(tp,!0),addEventListener("pointerdown",ys,{once:!0});else if(tv>=0)ki(tv),iv(),addEventListener("pointerdown",ys,{once:!0});else if(fp>=0)ki(fp),_s(dl[fp],!0),addEventListener("pointerdown",ys,{once:!0});else if(ev>=0){ki(ev);let t=Number(wl.get("seed"));_s(!1,!0,Number.isInteger(t)&&t>0&&t<=9999999?t:void 0),addEventListener("pointerdown",ys,{once:!0})}Ka=performance.now();requestAnimationFrame(Ja);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
