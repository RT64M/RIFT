(()=>{var Hp=Object.defineProperty;var ly=(t,e,n)=>e in t?Hp(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var cy=(t,e)=>{for(var n in e)Hp(t,n,{get:e[n],enumerable:!0})};var uo=(t,e,n)=>ly(t,typeof e!="symbol"?e+"":e,n);function Gp(t,e,n){let i=new Set,s=new Map,r=0,a=0;function o(c){(c==="KeyS"||c==="ArrowDown")&&n()&&(a=.067),(c==="Space"||c==="KeyE")&&(r=.17)}function l(c){e()&&(i.add(c),o(c))}function h(c,p){if(i.has(c)||i.has(p))return!0;for(let{dataset:g}of s.values())if(g.key===c||g.key===p)return!0;return!1}for(let c of t){c.onpointerdown=g=>{g.preventDefault(),e()&&(c.setPointerCapture(g.pointerId),s.set(g.pointerId,c),o(c.dataset.key),c.classList.add("down"))};let p=g=>{s.get(g.pointerId)===c&&(s.delete(g.pointerId),[...s.values()].includes(c)||c.classList.remove("down"))};c.onpointerup=c.onpointercancel=c.onlostpointercapture=p}function u(){a=r=0,i.clear();for(let c of s.values())c.classList.remove("down");s.clear()}function f(){return{steer:+h("ArrowRight","KeyD")-h("ArrowLeft","KeyA"),gas:h("ArrowUp","KeyW"),brake:h("ArrowDown","KeyS")||a>0,jump:r>0,boost:h("ShiftLeft","ShiftRight")}}function d(c,p,g){a>0&&(a=Math.max(0,a-p),a||(c.brake=h("KeyS","ArrowDown"))),c.jump&&(r=g>5.96?0:Math.max(0,r-p),c.jump=r>0)}return{down:l,up:c=>i.delete(c),clear:u,read:f,advance:d}}var um=0,Af=1,fm=2;var Cf=1,dm=2,Ii=3,pi=0,un=1,zt=2,os=0,ts=1,Yn=2,bf=3,Rf=4,pm=5,Vs=100,mm=101,gm=102,xm=103,vm=104,ym=200,_m=201,Mm=202,Sm=203,ac=204,oc=205,wm=206,Tm=207,Em=208,Am=209,Cm=210,bm=211,Rm=212,Im=213,Pm=214,Dc=0,Uc=1,zc=2,fr=3,kc=4,Nc=5,Fc=6,Oc=7,If=0,Lm=1,Dm=2,ls=0,Um=1,zm=2,km=3,Nm=4,Fm=5,Om=6,Bm=7;var Pf=300,xr=301,vr=302,Bc=303,Vc=304,Vo=306,lc=1e3,Os=1001,cc=1002,Dn=1003,Vm=1004;var Ho=1005;var mi=1006,Hc=1007;var qs=1008;var Pi=1009,Lf=1010,Df=1011,Ta=1012,Gc=1013,Ys=1014,gi=1015,Ea=1016,Wc=1017,Xc=1018,Aa=1020,Uf=35902,zf=35899,kf=1021,Nf=1022,ni=1023,ga=1026,Ca=1027,qc=1028,Yc=1029,Ff=1030,Zc=1031;var $c=1033,Go=33776,Wo=33777,Xo=33778,qo=33779,Jc=35840,Kc=35841,jc=35842,Qc=35843,eh=36196,th=37492,nh=37496,ih=37808,sh=37809,rh=37810,ah=37811,oh=37812,lh=37813,ch=37814,hh=37815,uh=37816,fh=37817,dh=37818,ph=37819,mh=37820,gh=37821,xh=36492,vh=36494,yh=36495,_h=36283,Mh=36284,Sh=36285,wh=36286;var So=2300,hc=2301,rc=2302,Mf=2400,Sf=2401,wf=2402;var Hm=3200,Gm=3201;var Wm=0,Xm=1,cs="",sn="srgb",dr="srgb-linear",wo="linear",Mt="srgb";var ur=7680;var Tf=519,qm=512,Ym=513,Zm=514,Of=515,$m=516,Jm=517,Km=518,jm=519,uc=35044,Th=35048;var Bf="300 es",di=2e3,To=2001;var ns=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yu=Math.PI/180,fc=180/Math.PI;function Bs(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[t&255]+gn[t>>8&255]+gn[t>>16&255]+gn[t>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[n&63|128]+gn[n>>8&255]+"-"+gn[n>>16&255]+gn[n>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function ot(t,e,n){return Math.max(e,Math.min(n,t))}function hy(t,e){return(t%e+e)%e}function Zu(t,e,n){return(1-n)*t+n*e}function Ai(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Tt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Ze=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ot(this.x,e.x,n.x),this.y=ot(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ot(this.x,e,n),this.y=ot(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},is=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],h=i[s+1],u=i[s+2],f=i[s+3],d=r[a+0],c=r[a+1],p=r[a+2],g=r[a+3];if(o===0){e[n+0]=l,e[n+1]=h,e[n+2]=u,e[n+3]=f;return}if(o===1){e[n+0]=d,e[n+1]=c,e[n+2]=p,e[n+3]=g;return}if(f!==g||l!==d||h!==c||u!==p){let x=1-o,m=l*d+h*c+u*p+f*g,v=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let M=Math.sqrt(y),E=Math.atan2(M,m*v);x=Math.sin(x*E)/M,o=Math.sin(o*E)/M}let _=o*v;if(l=l*x+d*_,h=h*x+c*_,u=u*x+p*_,f=f*x+g*_,x===1-o){let M=1/Math.sqrt(l*l+h*h+u*u+f*f);l*=M,h*=M,u*=M,f*=M}}e[n]=l,e[n+1]=h,e[n+2]=u,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],u=i[s+3],f=r[a],d=r[a+1],c=r[a+2],p=r[a+3];return e[n]=o*p+u*f+l*c-h*d,e[n+1]=l*p+u*d+h*f-o*c,e[n+2]=h*p+u*c+o*d-l*f,e[n+3]=u*p-o*f-l*d-h*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),u=o(s/2),f=o(r/2),d=l(i/2),c=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*f+h*c*p,this._y=h*c*f-d*u*p,this._z=h*u*p+d*c*f,this._w=h*u*f-d*c*p;break;case"YXZ":this._x=d*u*f+h*c*p,this._y=h*c*f-d*u*p,this._z=h*u*p-d*c*f,this._w=h*u*f+d*c*p;break;case"ZXY":this._x=d*u*f-h*c*p,this._y=h*c*f+d*u*p,this._z=h*u*p+d*c*f,this._w=h*u*f-d*c*p;break;case"ZYX":this._x=d*u*f-h*c*p,this._y=h*c*f+d*u*p,this._z=h*u*p-d*c*f,this._w=h*u*f+d*c*p;break;case"YZX":this._x=d*u*f+h*c*p,this._y=h*c*f+d*u*p,this._z=h*u*p-d*c*f,this._w=h*u*f-d*c*p;break;case"XZY":this._x=d*u*f-h*c*p,this._y=h*c*f-d*u*p,this._z=h*u*p+d*c*f,this._w=h*u*f+d*c*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],h=n[2],u=n[6],f=n[10],d=i+o+f;if(d>0){let c=.5/Math.sqrt(d+1);this._w=.25/c,this._x=(u-l)*c,this._y=(r-h)*c,this._z=(a-s)*c}else if(i>o&&i>f){let c=2*Math.sqrt(1+i-o-f);this._w=(u-l)/c,this._x=.25*c,this._y=(s+a)/c,this._z=(r+h)/c}else if(o>f){let c=2*Math.sqrt(1+o-i-f);this._w=(r-h)/c,this._x=(s+a)/c,this._y=.25*c,this._z=(l+u)/c}else{let c=2*Math.sqrt(1+f-i-o);this._w=(a-s)/c,this._x=(r+h)/c,this._y=(l+u)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,h=n._z,u=n._w;return this._x=i*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-i*h,this._z=r*u+a*h+i*l-s*o,this._w=a*u-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let c=1-n;return this._w=c*a+n*this._w,this._x=c*i+n*this._x,this._y=c*s+n*this._y,this._z=c*r+n*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,o),f=Math.sin((1-n)*u)/h,d=Math.sin(n*u)/h;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Wp.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Wp.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*i),u=2*(o*n-r*s),f=2*(r*i-a*n);return this.x=n+l*h+a*f-o*u,this.y=i+l*u+o*h-r*f,this.z=s+l*f+r*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ot(this.x,e.x,n.x),this.y=ot(this.y,e.y,n.y),this.z=ot(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ot(this.x,e,n),this.y=ot(this.y,e,n),this.z=ot(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $u.copy(this).projectOnVector(e),this.sub($u)}reflect(e){return this.sub($u.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$u=new G,Wp=new is,et=class t{constructor(e,n,i,s,r,a,o,l,h){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,h)}set(e,n,i,s,r,a,o,l,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=n,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],u=i[4],f=i[7],d=i[2],c=i[5],p=i[8],g=s[0],x=s[3],m=s[6],v=s[1],y=s[4],_=s[7],M=s[2],E=s[5],A=s[8];return r[0]=a*g+o*v+l*M,r[3]=a*x+o*y+l*E,r[6]=a*m+o*_+l*A,r[1]=h*g+u*v+f*M,r[4]=h*x+u*y+f*E,r[7]=h*m+u*_+f*A,r[2]=d*g+c*v+p*M,r[5]=d*x+c*y+p*E,r[8]=d*m+c*_+p*A,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8];return n*a*u-n*o*h-i*r*u+i*o*l+s*r*h-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],f=u*a-o*h,d=o*l-u*r,c=h*r-a*l,p=n*f+i*d+s*c;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=f*g,e[1]=(s*h-u*i)*g,e[2]=(o*i-s*a)*g,e[3]=d*g,e[4]=(u*n-s*l)*g,e[5]=(s*r-o*n)*g,e[6]=c*g,e[7]=(i*l-h*n)*g,e[8]=(a*n-i*r)*g,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Ju.makeScale(e,n)),this}rotate(e){return this.premultiply(Ju.makeRotation(-e)),this}translate(e,n){return this.premultiply(Ju.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ju=new et;function Vf(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Eo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Qm(){let t=Eo("canvas");return t.style.display="block",t}var Xp={};function xa(t){t in Xp||(Xp[t]=!0,console.warn(t))}function e0(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var qp=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yp=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uy(){let t={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=ma(s.r),s.g=ma(s.g),s.b=ma(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[dr]:{primaries:e,whitePoint:i,transfer:wo,toXYZ:qp,fromXYZ:Yp,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:qp,fromXYZ:Yp,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),t}var dt=uy();function es(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ma(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var jr,dc=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{jr===void 0&&(jr=Eo("canvas")),jr.width=e.width,jr.height=e.height;let s=jr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=jr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Eo("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(es(n[i]/255)*255):n[i]=es(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fy=0,va=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=Bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ku(s[a].image)):r.push(Ku(s[a]))}else r=Ku(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function Ku(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?dc.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dy=0,ju=new G,Cn=class t extends ns{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Os,s=Os,r=mi,a=qs,o=ni,l=Pi,h=t.DEFAULT_ANISOTROPY,u=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=Bs(),this.name="",this.source=new va(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ju).x}get height(){return this.source.getSize(ju).y}get depth(){return this.source.getSize(ju).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lc:e.x=e.x-Math.floor(e.x);break;case Os:e.x=e.x<0?0:1;break;case cc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lc:e.y=e.y-Math.floor(e.y);break;case Os:e.y=e.y<0?0:1;break;case cc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Pf;Cn.DEFAULT_ANISOTROPY=1;var Xt=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,h=l[0],u=l[4],f=l[8],d=l[1],c=l[5],p=l[9],g=l[2],x=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+g)<.1&&Math.abs(p+x)<.1&&Math.abs(h+c+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(h+1)/2,_=(c+1)/2,M=(m+1)/2,E=(u+d)/4,A=(f+g)/4,b=(p+x)/4;return y>_&&y>M?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=A/i):_>M?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=b/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=A/r,s=b/r),this.set(i,s,r,n),this}let v=Math.sqrt((x-p)*(x-p)+(f-g)*(f-g)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(x-p)/v,this.y=(f-g)/v,this.z=(d-u)/v,this.w=Math.acos((h+c+m-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ot(this.x,e.x,n.x),this.y=ot(this.y,e.y,n.y),this.z=ot(this.z,e.z,n.z),this.w=ot(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ot(this.x,e,n),this.y=ot(this.y,e,n),this.z=ot(this.z,e,n),this.w=ot(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pc=class extends ns{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Xt(0,0,e,n),this.scissorTest=!1,this.viewport=new Xt(0,0,e,n);let s={width:e,height:n,depth:i.depth},r=new Cn(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let n={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new va(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends pc{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Ao=class extends Cn{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mc=class extends Cn{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class{constructor(e=new G(1/0,1/0,1/0),n=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(hi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(hi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=hi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kl.copy(i.boundingBox)),kl.applyMatrix4(e.matrixWorld),this.union(kl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fo),Nl.subVectors(this.max,fo),Qr.subVectors(e.a,fo),ea.subVectors(e.b,fo),ta.subVectors(e.c,fo),Ds.subVectors(ea,Qr),Us.subVectors(ta,ea),or.subVectors(Qr,ta);let n=[0,-Ds.z,Ds.y,0,-Us.z,Us.y,0,-or.z,or.y,Ds.z,0,-Ds.x,Us.z,0,-Us.x,or.z,0,-or.x,-Ds.y,Ds.x,0,-Us.y,Us.x,0,-or.y,or.x,0];return!Qu(n,Qr,ea,ta,Nl)||(n=[1,0,0,0,1,0,0,0,1],!Qu(n,Qr,ea,ta,Nl))?!1:(Fl.crossVectors(Ds,Us),n=[Fl.x,Fl.y,Fl.z],Qu(n,Qr,ea,ta,Nl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new G,new G,new G,new G,new G,new G,new G,new G],hi=new G,kl=new Ci,Qr=new G,ea=new G,ta=new G,Ds=new G,Us=new G,or=new G,fo=new G,Nl=new G,Fl=new G,lr=new G;function Qu(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){lr.fromArray(t,r);let o=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),l=e.dot(lr),h=n.dot(lr),u=i.dot(lr);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var py=new Ci,po=new G,ef=new G,bi=class{constructor(e=new G,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):py.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let n=po.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(po,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ef.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(ef)),this.expandByPoint(po.copy(e.center).sub(ef))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ji=new G,tf=new G,Ol=new G,zs=new G,nf=new G,Bl=new G,sf=new G,ya=class{constructor(e=new G,n=new G(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Ji.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,n),Ji.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){tf.copy(e).add(n).multiplyScalar(.5),Ol.copy(n).sub(e).normalize(),zs.copy(this.origin).sub(tf);let r=e.distanceTo(n)*.5,a=-this.direction.dot(Ol),o=zs.dot(this.direction),l=-zs.dot(Ol),h=zs.lengthSq(),u=Math.abs(1-a*a),f,d,c,p;if(u>0)if(f=a*l-o,d=a*o-l,p=r*u,f>=0)if(d>=-p)if(d<=p){let g=1/u;f*=g,d*=g,c=f*(f+a*d+2*o)+d*(a*f+d+2*l)+h}else d=r,f=Math.max(0,-(a*d+o)),c=-f*f+d*(d+2*l)+h;else d=-r,f=Math.max(0,-(a*d+o)),c=-f*f+d*(d+2*l)+h;else d<=-p?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),c=-f*f+d*(d+2*l)+h):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),c=d*(d+2*l)+h):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),c=-f*f+d*(d+2*l)+h);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),c=-f*f+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(tf).addScaledVector(Ol,d),c}intersectSphere(e,n){Ji.subVectors(e.center,this.origin);let i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,n,i,s,r){nf.subVectors(n,e),Bl.subVectors(i,e),sf.crossVectors(nf,Bl);let a=this.direction.dot(sf),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zs.subVectors(this.origin,e);let l=o*this.direction.dot(Bl.crossVectors(zs,Bl));if(l<0)return null;let h=o*this.direction.dot(nf.cross(zs));if(h<0||l+h>a)return null;let u=-o*zs.dot(sf);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class t{constructor(e,n,i,s,r,a,o,l,h,u,f,d,c,p,g,x){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,h,u,f,d,c,p,g,x)}set(e,n,i,s,r,a,o,l,h,u,f,d,c,p,g,x){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=u,m[10]=f,m[14]=d,m[3]=c,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/na.setFromMatrixColumn(e,0).length(),r=1/na.setFromMatrixColumn(e,1).length(),a=1/na.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*u,c=a*f,p=o*u,g=o*f;n[0]=l*u,n[4]=-l*f,n[8]=h,n[1]=c+p*h,n[5]=d-g*h,n[9]=-o*l,n[2]=g-d*h,n[6]=p+c*h,n[10]=a*l}else if(e.order==="YXZ"){let d=l*u,c=l*f,p=h*u,g=h*f;n[0]=d+g*o,n[4]=p*o-c,n[8]=a*h,n[1]=a*f,n[5]=a*u,n[9]=-o,n[2]=c*o-p,n[6]=g+d*o,n[10]=a*l}else if(e.order==="ZXY"){let d=l*u,c=l*f,p=h*u,g=h*f;n[0]=d-g*o,n[4]=-a*f,n[8]=p+c*o,n[1]=c+p*o,n[5]=a*u,n[9]=g-d*o,n[2]=-a*h,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let d=a*u,c=a*f,p=o*u,g=o*f;n[0]=l*u,n[4]=p*h-c,n[8]=d*h+g,n[1]=l*f,n[5]=g*h+d,n[9]=c*h-p,n[2]=-h,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let d=a*l,c=a*h,p=o*l,g=o*h;n[0]=l*u,n[4]=g-d*f,n[8]=p*f+c,n[1]=f,n[5]=a*u,n[9]=-o*u,n[2]=-h*u,n[6]=c*f+p,n[10]=d-g*f}else if(e.order==="XZY"){let d=a*l,c=a*h,p=o*l,g=o*h;n[0]=l*u,n[4]=-f,n[8]=h*u,n[1]=d*f+g,n[5]=a*u,n[9]=c*f-p,n[2]=p*f-c,n[6]=o*u,n[10]=g*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(my,e,gy)}lookAt(e,n,i){let s=this.elements;return Wn.subVectors(e,n),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),ks.crossVectors(i,Wn),ks.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),ks.crossVectors(i,Wn)),ks.normalize(),Vl.crossVectors(Wn,ks),s[0]=ks.x,s[4]=Vl.x,s[8]=Wn.x,s[1]=ks.y,s[5]=Vl.y,s[9]=Wn.y,s[2]=ks.z,s[6]=Vl.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],u=i[1],f=i[5],d=i[9],c=i[13],p=i[2],g=i[6],x=i[10],m=i[14],v=i[3],y=i[7],_=i[11],M=i[15],E=s[0],A=s[4],b=s[8],S=s[12],w=s[1],I=s[5],D=s[9],F=s[13],z=s[2],V=s[6],P=s[10],O=s[14],H=s[3],K=s[7],ee=s[11],ie=s[15];return r[0]=a*E+o*w+l*z+h*H,r[4]=a*A+o*I+l*V+h*K,r[8]=a*b+o*D+l*P+h*ee,r[12]=a*S+o*F+l*O+h*ie,r[1]=u*E+f*w+d*z+c*H,r[5]=u*A+f*I+d*V+c*K,r[9]=u*b+f*D+d*P+c*ee,r[13]=u*S+f*F+d*O+c*ie,r[2]=p*E+g*w+x*z+m*H,r[6]=p*A+g*I+x*V+m*K,r[10]=p*b+g*D+x*P+m*ee,r[14]=p*S+g*F+x*O+m*ie,r[3]=v*E+y*w+_*z+M*H,r[7]=v*A+y*I+_*V+M*K,r[11]=v*b+y*D+_*P+M*ee,r[15]=v*S+y*F+_*O+M*ie,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],u=e[2],f=e[6],d=e[10],c=e[14],p=e[3],g=e[7],x=e[11],m=e[15];return p*(+r*l*f-s*h*f-r*o*d+i*h*d+s*o*c-i*l*c)+g*(+n*l*c-n*h*d+r*a*d-s*a*c+s*h*u-r*l*u)+x*(+n*h*f-n*o*c-r*a*f+i*a*c+r*o*u-i*h*u)+m*(-s*o*u-n*l*f+n*o*d+s*a*f-i*a*d+i*l*u)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],f=e[9],d=e[10],c=e[11],p=e[12],g=e[13],x=e[14],m=e[15],v=f*x*h-g*d*h+g*l*c-o*x*c-f*l*m+o*d*m,y=p*d*h-u*x*h-p*l*c+a*x*c+u*l*m-a*d*m,_=u*g*h-p*f*h+p*o*c-a*g*c-u*o*m+a*f*m,M=p*f*l-u*g*l-p*o*d+a*g*d+u*o*x-a*f*x,E=n*v+i*y+s*_+r*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=v*A,e[1]=(g*d*r-f*x*r-g*s*c+i*x*c+f*s*m-i*d*m)*A,e[2]=(o*x*r-g*l*r+g*s*h-i*x*h-o*s*m+i*l*m)*A,e[3]=(f*l*r-o*d*r-f*s*h+i*d*h+o*s*c-i*l*c)*A,e[4]=y*A,e[5]=(u*x*r-p*d*r+p*s*c-n*x*c-u*s*m+n*d*m)*A,e[6]=(p*l*r-a*x*r-p*s*h+n*x*h+a*s*m-n*l*m)*A,e[7]=(a*d*r-u*l*r+u*s*h-n*d*h-a*s*c+n*l*c)*A,e[8]=_*A,e[9]=(p*f*r-u*g*r-p*i*c+n*g*c+u*i*m-n*f*m)*A,e[10]=(a*g*r-p*o*r+p*i*h-n*g*h-a*i*m+n*o*m)*A,e[11]=(u*o*r-a*f*r-u*i*h+n*f*h+a*i*c-n*o*c)*A,e[12]=M*A,e[13]=(u*g*s-p*f*s+p*i*d-n*g*d-u*i*x+n*f*x)*A,e[14]=(p*o*s-a*g*s-p*i*l+n*g*l+a*i*x-n*o*x)*A,e[15]=(a*f*s-u*o*s+u*i*l-n*f*l-a*i*d+n*o*d)*A,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,u=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+i,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,h=r+r,u=a+a,f=o+o,d=r*h,c=r*u,p=r*f,g=a*u,x=a*f,m=o*f,v=l*h,y=l*u,_=l*f,M=i.x,E=i.y,A=i.z;return s[0]=(1-(g+m))*M,s[1]=(c+_)*M,s[2]=(p-y)*M,s[3]=0,s[4]=(c-_)*E,s[5]=(1-(d+m))*E,s[6]=(x+v)*E,s[7]=0,s[8]=(p+y)*A,s[9]=(x-v)*A,s[10]=(1-(d+g))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=na.set(s[0],s[1],s[2]).length(),a=na.set(s[4],s[5],s[6]).length(),o=na.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ui.copy(this);let h=1/r,u=1/a,f=1/o;return ui.elements[0]*=h,ui.elements[1]*=h,ui.elements[2]*=h,ui.elements[4]*=u,ui.elements[5]*=u,ui.elements[6]*=u,ui.elements[8]*=f,ui.elements[9]*=f,ui.elements[10]*=f,n.setFromRotationMatrix(ui),i.x=r,i.y=a,i.z=o,this}makePerspective(e,n,i,s,r,a,o=di,l=!1){let h=this.elements,u=2*r/(n-e),f=2*r/(i-s),d=(n+e)/(n-e),c=(i+s)/(i-s),p,g;if(l)p=r/(a-r),g=a*r/(a-r);else if(o===di)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===To)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=f,h[9]=c,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=g,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=di,l=!1){let h=this.elements,u=2/(n-e),f=2/(i-s),d=-(n+e)/(n-e),c=-(i+s)/(i-s),p,g;if(l)p=1/(a-r),g=a/(a-r);else if(o===di)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===To)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=f,h[9]=0,h[13]=c,h[2]=0,h[6]=0,h[10]=p,h[14]=g,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},na=new G,ui=new Et,my=new G(0,0,0),gy=new G(1,1,1),ks=new G,Vl=new G,Wn=new G,Zp=new Et,$p=new is,Ri=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],f=s[2],d=s[6],c=s[10];switch(n){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,c),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,c),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,c),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,c));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,c),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zp,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return $p.setFromEuler(this),this.setFromQuaternion($p,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xy=0,Jp=new G,ia=new is,Ki=new Et,Hl=new G,mo=new G,vy=new G,yy=new is,Kp=new G(1,0,0),jp=new G(0,1,0),Qp=new G(0,0,1),em={type:"added"},_y={type:"removed"},sa={type:"childadded",child:null},rf={type:"childremoved",child:null},bn=class t extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xy++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new G,n=new Ri,i=new is,s=new G(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new et}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ia.setFromAxisAngle(e,n),this.quaternion.multiply(ia),this}rotateOnWorldAxis(e,n){return ia.setFromAxisAngle(e,n),this.quaternion.premultiply(ia),this}rotateX(e){return this.rotateOnAxis(Kp,e)}rotateY(e){return this.rotateOnAxis(jp,e)}rotateZ(e){return this.rotateOnAxis(Qp,e)}translateOnAxis(e,n){return Jp.copy(e).applyQuaternion(this.quaternion),this.position.add(Jp.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Kp,e)}translateY(e){return this.translateOnAxis(jp,e)}translateZ(e){return this.translateOnAxis(Qp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Hl.copy(e):Hl.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(mo,Hl,this.up):Ki.lookAt(Hl,mo,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),ia.setFromRotationMatrix(Ki),this.quaternion.premultiply(ia.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(em),sa.child=e,this.dispatchEvent(sa),sa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(_y),rf.child=e,this.dispatchEvent(rf),rf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(em),sa.child=e,this.dispatchEvent(sa),sa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,e,vy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,yy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let f=l[h];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),c=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),c.length>0&&(i.animations=c),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};bn.DEFAULT_UP=new G(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new G,ji=new G,af=new G,Qi=new G,ra=new G,aa=new G,tm=new G,of=new G,lf=new G,cf=new G,hf=new Xt,uf=new Xt,ff=new Xt,ei=class t{constructor(e=new G,n=new G,i=new G){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),fi.subVectors(e,n),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){fi.subVectors(s,n),ji.subVectors(i,n),af.subVectors(e,n);let a=fi.dot(fi),o=fi.dot(ji),l=fi.dot(af),h=ji.dot(ji),u=ji.dot(af),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,c=(h*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-c-p,p,c)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(a,Qi.y),l.addScaledVector(o,Qi.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return hf.setScalar(0),uf.setScalar(0),ff.setScalar(0),hf.fromBufferAttribute(e,n),uf.fromBufferAttribute(e,i),ff.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hf,r.x),a.addScaledVector(uf,r.y),a.addScaledVector(ff,r.z),a}static isFrontFacing(e,n,i,s){return fi.subVectors(i,n),ji.subVectors(e,n),fi.cross(ji).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),fi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;ra.subVectors(s,i),aa.subVectors(r,i),of.subVectors(e,i);let l=ra.dot(of),h=aa.dot(of);if(l<=0&&h<=0)return n.copy(i);lf.subVectors(e,s);let u=ra.dot(lf),f=aa.dot(lf);if(u>=0&&f<=u)return n.copy(s);let d=l*f-u*h;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),n.copy(i).addScaledVector(ra,a);cf.subVectors(e,r);let c=ra.dot(cf),p=aa.dot(cf);if(p>=0&&c<=p)return n.copy(r);let g=c*h-l*p;if(g<=0&&h>=0&&p<=0)return o=h/(h-p),n.copy(i).addScaledVector(aa,o);let x=u*p-c*f;if(x<=0&&f-u>=0&&c-p>=0)return tm.subVectors(r,s),o=(f-u)/(f-u+(c-p)),n.copy(s).addScaledVector(tm,o);let m=1/(x+g+d);return a=g*m,o=d*m,n.copy(i).addScaledVector(ra,a).addScaledVector(aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},t0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},Gl={h:0,s:0,l:0};function df(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var $e=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=dt.workingColorSpace){return this.r=e,this.g=n,this.b=i,dt.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=dt.workingColorSpace){if(e=hy(e,1),n=ot(n,0,1),i=ot(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=df(a,r,e+1/3),this.g=df(a,r,e),this.b=df(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,n=sn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=sn){let i=t0[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=ma(e.r),this.g=ma(e.g),this.b=ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return dt.workingToColorSpace(xn.copy(this),e),Math.round(ot(xn.r*255,0,255))*65536+Math.round(ot(xn.g*255,0,255))*256+Math.round(ot(xn.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=dt.workingColorSpace){dt.workingToColorSpace(xn.copy(this),n);let i=xn.r,s=xn.g,r=xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let f=a-o;switch(h=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,n=dt.workingColorSpace){return dt.workingToColorSpace(xn.copy(this),n),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=sn){dt.workingToColorSpace(xn.copy(this),e);let n=xn.r,i=xn.g,s=xn.b;return e!==sn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+n,Ns.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Ns),e.getHSL(Gl);let i=Zu(Ns.h,Gl.h,n),s=Zu(Ns.s,Gl.s,n),r=Zu(Ns.l,Gl.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new $e;$e.NAMES=t0;var My=0,Hs=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=ts,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=oc,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(i.blending=this.blending),this.side!==pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ac&&(i.blendSrc=this.blendSrc),this.blendDst!==oc&&(i.blendDst=this.blendDst),this.blendEquation!==Vs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ss=class extends Hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=If,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Zt=new G,Wl=new Ze,Sy=0,Vt=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sy++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=uc,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Wl.fromBufferAttribute(this,n),Wl.applyMatrix3(e),this.setXY(n,Wl.x,Wl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Zt.fromBufferAttribute(this,n),Zt.applyMatrix3(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Zt.fromBufferAttribute(this,n),Zt.applyMatrix4(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Zt.fromBufferAttribute(this,n),Zt.applyNormalMatrix(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Zt.fromBufferAttribute(this,n),Zt.transformDirection(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Ai(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Tt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Ai(n,this.array)),n}setX(e,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Ai(n,this.array)),n}setY(e,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Ai(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Ai(n,this.array)),n}setW(e,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Tt(n,this.array),i=Tt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=Tt(n,this.array),i=Tt(i,this.array),s=Tt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=Tt(n,this.array),i=Tt(i,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uc&&(e.usage=this.usage),e}};var bo=class extends Vt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Ro=class extends Vt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Ut=class extends Vt{constructor(e,n,i){super(new Float32Array(e),n,i)}},wy=0,Qn=new Et,pf=new bn,oa=new G,Xn=new Ci,go=new Ci,nn=new G,Nt=class t extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vf(e)?Ro:bo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,n,i){return Qn.makeTranslation(e,n,i),this.applyMatrix4(Qn),this}scale(e,n,i){return Qn.makeScale(e,n,i),this.applyMatrix4(Qn),this}lookAt(e){return pf.lookAt(e),pf.updateMatrix(),this.applyMatrix4(pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];go.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Xn.min,go.min),Xn.expandByPoint(nn),nn.addVectors(Xn.max,go.max),Xn.expandByPoint(nn)):(Xn.expandByPoint(go.min),Xn.expandByPoint(go.max))}Xn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(nn));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)nn.fromBufferAttribute(o,h),l&&(oa.fromBufferAttribute(e,h),nn.add(oa)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let b=0;b<i.count;b++)o[b]=new G,l[b]=new G;let h=new G,u=new G,f=new G,d=new Ze,c=new Ze,p=new Ze,g=new G,x=new G;function m(b,S,w){h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,S),f.fromBufferAttribute(i,w),d.fromBufferAttribute(r,b),c.fromBufferAttribute(r,S),p.fromBufferAttribute(r,w),u.sub(h),f.sub(h),c.sub(d),p.sub(d);let I=1/(c.x*p.y-p.x*c.y);isFinite(I)&&(g.copy(u).multiplyScalar(p.y).addScaledVector(f,-c.y).multiplyScalar(I),x.copy(f).multiplyScalar(c.x).addScaledVector(u,-p.x).multiplyScalar(I),o[b].add(g),o[S].add(g),o[w].add(g),l[b].add(x),l[S].add(x),l[w].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let b=0,S=v.length;b<S;++b){let w=v[b],I=w.start,D=w.count;for(let F=I,z=I+D;F<z;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new G,_=new G,M=new G,E=new G;function A(b){M.fromBufferAttribute(s,b),E.copy(M);let S=o[b];y.copy(S),y.sub(M.multiplyScalar(M.dot(S))).normalize(),_.crossVectors(E,S);let I=_.dot(l[b])<0?-1:1;a.setXYZW(b,y.x,y.y,y.z,I)}for(let b=0,S=v.length;b<S;++b){let w=v[b],I=w.start,D=w.count;for(let F=I,z=I+D;F<z;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Vt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,c=i.count;d<c;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,h=new G,u=new G,f=new G;if(e)for(let d=0,c=e.count;d<c;d+=3){let p=e.getX(d+0),g=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,g),a.fromBufferAttribute(n,x),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),h.fromBufferAttribute(i,x),o.add(u),l.add(u),h.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(x,h.x,h.y,h.z)}else for(let d=0,c=n.count;d<c;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)nn.fromBufferAttribute(e,n),nn.normalize(),e.setXYZ(n,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,l){let h=o.array,u=o.itemSize,f=o.normalized,d=new h.constructor(l.length*u),c=0,p=0;for(let g=0,x=l.length;g<x;g++){o.isInterleavedBufferAttribute?c=l[g]*o.data.stride+o.offset:c=l[g]*u;for(let m=0;m<u;m++)d[p++]=h[c++]}return new Vt(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,i);n.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,f=h.length;u<f;u++){let d=h[u],c=e(d,i);l.push(c)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];n.addGroup(h.start,h.count,h.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let f=0,d=h.length;f<d;f++){let c=h[f];u.push(c.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(n))}let r=e.morphAttributes;for(let h in r){let u=[],f=r[h];for(let d=0,c=f.length;d<c;d++)u.push(f[d].clone(n));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,u=a.length;h<u;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nm=new Et,cr=new ya,Xl=new bi,im=new G,ql=new G,Yl=new G,Zl=new G,mf=new G,$l=new G,sm=new G,Jl=new G,Ht=class extends bn{constructor(e=new Nt,n=new ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){$l.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=o[l],f=r[l];u!==0&&(mf.fromBufferAttribute(f,e),a?$l.addScaledVector(mf,u):$l.addScaledVector(mf.sub(n),u))}n.add($l)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xl.copy(i.boundingSphere),Xl.applyMatrix4(r),cr.copy(e.ray).recast(e.near),!(Xl.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Xl,im)===null||cr.origin.distanceToSquared(im)>(e.far-e.near)**2))&&(nm.copy(r).invert(),cr.copy(e.ray).applyMatrix4(nm),!(i.boundingBox!==null&&cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,cr)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,c=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let x=d[p],m=a[x.materialIndex],v=Math.max(x.start,c.start),y=Math.min(o.count,Math.min(x.start+x.count,c.start+c.count));for(let _=v,M=y;_<M;_+=3){let E=o.getX(_),A=o.getX(_+1),b=o.getX(_+2);s=Kl(this,m,e,i,h,u,f,E,A,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{let p=Math.max(0,c.start),g=Math.min(o.count,c.start+c.count);for(let x=p,m=g;x<m;x+=3){let v=o.getX(x),y=o.getX(x+1),_=o.getX(x+2);s=Kl(this,a,e,i,h,u,f,v,y,_),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let x=d[p],m=a[x.materialIndex],v=Math.max(x.start,c.start),y=Math.min(l.count,Math.min(x.start+x.count,c.start+c.count));for(let _=v,M=y;_<M;_+=3){let E=_,A=_+1,b=_+2;s=Kl(this,m,e,i,h,u,f,E,A,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{let p=Math.max(0,c.start),g=Math.min(l.count,c.start+c.count);for(let x=p,m=g;x<m;x+=3){let v=x,y=x+1,_=x+2;s=Kl(this,a,e,i,h,u,f,v,y,_),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}}};function Ty(t,e,n,i,s,r,a,o){let l;if(e.side===un?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===pi,o),l===null)return null;Jl.copy(o),Jl.applyMatrix4(t.matrixWorld);let h=n.ray.origin.distanceTo(Jl);return h<n.near||h>n.far?null:{distance:h,point:Jl.clone(),object:t}}function Kl(t,e,n,i,s,r,a,o,l,h){t.getVertexPosition(o,ql),t.getVertexPosition(l,Yl),t.getVertexPosition(h,Zl);let u=Ty(t,e,n,i,ql,Yl,Zl,sm);if(u){let f=new G;ei.getBarycoord(sm,ql,Yl,Zl,f),s&&(u.uv=ei.getInterpolatedAttribute(s,o,l,h,f,new Ze)),r&&(u.uv1=ei.getInterpolatedAttribute(r,o,l,h,f,new Ze)),a&&(u.normal=ei.getInterpolatedAttribute(a,o,l,h,f,new G),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new G,materialIndex:0};ei.getNormal(ql,Yl,Zl,d.normal),u.face=d,u.barycoord=f}return u}var _a=class t extends Nt{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],f=[],d=0,c=0;p("z","y","x",-1,-1,i,n,e,a,r,0),p("z","y","x",1,-1,i,n,-e,a,r,1),p("x","z","y",1,1,e,i,n,s,a,2),p("x","z","y",1,-1,e,i,-n,s,a,3),p("x","y","z",1,-1,e,n,i,s,r,4),p("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(f,2));function p(g,x,m,v,y,_,M,E,A,b,S){let w=_/A,I=M/b,D=_/2,F=M/2,z=E/2,V=A+1,P=b+1,O=0,H=0,K=new G;for(let ee=0;ee<P;ee++){let ie=ee*I-F;for(let Me=0;Me<V;Me++){let ge=Me*w-D;K[g]=ge*v,K[x]=ie*y,K[m]=z,h.push(K.x,K.y,K.z),K[g]=0,K[x]=0,K[m]=E>0?1:-1,u.push(K.x,K.y,K.z),f.push(Me/A),f.push(1-ee/b),O+=1}}for(let ee=0;ee<b;ee++)for(let ie=0;ie<A;ie++){let Me=d+ie+V*ee,ge=d+ie+V*(ee+1),oe=d+(ie+1)+V*(ee+1),Se=d+(ie+1)+V*ee;l.push(Me,ge,Se),l.push(ge,oe,Se),H+=6}o.addGroup(c,H,S),c+=H,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function yr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function yn(t){let e={};for(let n=0;n<t.length;n++){let i=yr(t[n]);for(let s in i)e[s]=i[s]}return e}function Ey(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Hf(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var n0={clone:yr,merge:yn},Ay=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ay,this.fragmentShader=Cy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=Ey(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Io=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fs=new G,rm=new Ze,am=new Ze,rn=class extends Io{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=fc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fc*2*Math.atan(Math.tan(Yu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z)}getViewSize(e,n){return this.getViewBounds(e,rm,am),n.subVectors(am,rm)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Yu*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},la=-90,ca=1,gc=class extends bn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(la,ca,e,n);s.layers=this.layers,this.add(s);let r=new rn(la,ca,e,n);r.layers=this.layers,this.add(r);let a=new rn(la,ca,e,n);a.layers=this.layers,this.add(a);let o=new rn(la,ca,e,n);o.layers=this.layers,this.add(o);let l=new rn(la,ca,e,n);l.layers=this.layers,this.add(l);let h=new rn(la,ca,e,n);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let h of n)this.remove(h);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===To)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of n)this.add(h),h.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,a),e.setRenderTarget(i,2,s),e.render(n,o),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,h),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(n,u),e.setRenderTarget(f,d,c),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Po=class extends Cn{constructor(e=[],n=xr,i,s,r,a,o,l,h,u){super(e,n,i,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xc=class extends ti{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Po(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _a(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:os});r.uniforms.tEquirect.value=n;let a=new Ht(s,r),o=n.minFilter;return n.minFilter===qs&&(n.minFilter=mi),new gc(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},vn=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},by={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let g of e.hand.values()){let x=n.getJointPose(g,i),m=this._getHandJoint(h,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=u.position.distanceTo(f.position),c=.02,p=.005;h.inputState.pinching&&d>c+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=c-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(by)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new vn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}};var pr=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},Sa=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=uc,this.updateRanges=[],this.version=0,this.uuid=Bs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},An=new G,mr=class t{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)An.fromBufferAttribute(this,n),An.applyMatrix4(e),this.setXYZ(n,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)An.fromBufferAttribute(this,n),An.applyNormalMatrix(e),this.setXYZ(n,An.x,An.y,An.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)An.fromBufferAttribute(this,n),An.transformDirection(e),this.setXYZ(n,An.x,An.y,An.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=Ai(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Tt(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=Tt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=Tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=Tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=Tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=Ai(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=Ai(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=Ai(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=Ai(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=Tt(n,this.array),i=Tt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=Tt(n,this.array),i=Tt(i,this.array),s=Tt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=Tt(n,this.array),i=Tt(i,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new Vt(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},rs=class extends Hs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ha,xo=new G,ua=new G,fa=new G,da=new Ze,vo=new Ze,i0=new Et,jl=new G,yo=new G,Ql=new G,om=new Ze,gf=new Ze,lm=new Ze,Gs=class extends bn{constructor(e=new rs){if(super(),this.isSprite=!0,this.type="Sprite",ha===void 0){ha=new Nt;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Sa(n,5);ha.setIndex([0,1,2,0,2,3]),ha.setAttribute("position",new mr(i,3,0,!1)),ha.setAttribute("uv",new mr(i,2,3,!1))}this.geometry=ha,this.material=e,this.center=new Ze(.5,.5),this.count=1}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ua.setFromMatrixScale(this.matrixWorld),i0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ua.multiplyScalar(-fa.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ec(jl.set(-.5,-.5,0),fa,a,ua,s,r),ec(yo.set(.5,-.5,0),fa,a,ua,s,r),ec(Ql.set(.5,.5,0),fa,a,ua,s,r),om.set(0,0),gf.set(1,0),lm.set(1,1);let o=e.ray.intersectTriangle(jl,yo,Ql,!1,xo);if(o===null&&(ec(yo.set(-.5,.5,0),fa,a,ua,s,r),gf.set(0,1),o=e.ray.intersectTriangle(jl,Ql,yo,!1,xo),o===null))return;let l=e.ray.origin.distanceTo(xo);l<e.near||l>e.far||n.push({distance:l,point:xo.clone(),uv:ei.getInterpolation(xo,jl,yo,Ql,om,gf,lm,new Ze),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ec(t,e,n,i,s,r){da.subVectors(t,n).addScalar(.5).multiply(i),s!==void 0?(vo.x=r*da.x-s*da.y,vo.y=s*da.x+r*da.y):vo.copy(da),t.copy(e),t.x+=vo.x,t.y+=vo.y,t.applyMatrix4(i0)}var vc=class extends Cn{constructor(e=null,n=1,i=1,s,r,a,o,l,h=Dn,u=Dn,f,d){super(null,a,o,l,h,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lo=class extends Vt{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pa=new Et,cm=new Et,tc=[],hm=new Ci,Ry=new Et,_o=new Ht,Mo=new bi,Do=class extends Ht{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Lo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ry)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,pa),hm.copy(e.boundingBox).applyMatrix4(pa),this.boundingBox.union(hm)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,pa),Mo.copy(e.boundingSphere).applyMatrix4(pa),this.boundingSphere.union(Mo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,n){let i=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(i),e.ray.intersectsSphere(Mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pa),cm.multiplyMatrices(i,pa),_o.matrixWorld=cm,_o.raycast(e,tc);for(let a=0,o=tc.length;a<o;a++){let l=tc[a];l.instanceId=r,l.object=this,n.push(l)}tc.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Lo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new vc(new Float32Array(s*this.count),s,this.count,qc,gi));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xf=new G,Iy=new G,Py=new et,Ei=class{constructor(e=new G(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=xf.subVectors(i,n).cross(Iy.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(xf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||Py.getNormalMatrix(e),s=this.coplanarPoint(xf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hr=new bi,Ly=new Ze(.5,.5),nc=new G,Uo=class{constructor(e=new Ei,n=new Ei,i=new Ei,s=new Ei,r=new Ei,a=new Ei){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=di,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],f=r[5],d=r[6],c=r[7],p=r[8],g=r[9],x=r[10],m=r[11],v=r[12],y=r[13],_=r[14],M=r[15];if(s[0].setComponents(h-a,c-u,m-p,M-v).normalize(),s[1].setComponents(h+a,c+u,m+p,M+v).normalize(),s[2].setComponents(h+o,c+f,m+g,M+y).normalize(),s[3].setComponents(h-o,c-f,m-g,M-y).normalize(),i)s[4].setComponents(l,d,x,_).normalize(),s[5].setComponents(h-l,c-d,m-x,M-_).normalize();else if(s[4].setComponents(h-l,c-d,m-x,M-_).normalize(),n===di)s[5].setComponents(h+l,c+d,m+x,M+_).normalize();else if(n===To)s[5].setComponents(l,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){hr.center.set(0,0,0);let n=Ly.distanceTo(e.center);return hr.radius=.7071067811865476+n,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(nc.x=s.normal.x>0?e.max.x:e.min.x,nc.y=s.normal.y>0?e.max.y:e.min.y,nc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(nc)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var as=class extends Cn{constructor(e,n,i,s,r,a,o,l,h){super(e,n,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},zo=class extends Cn{constructor(e,n,i=Ys,s,r,a,o=Dn,l=Dn,h,u=ga,f=1){if(u!==ga&&u!==Ca)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:n,depth:f};super(d,s,r,a,o,l,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new va(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},ko=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var yc=class t extends Nt{constructor(e=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:s};let r=[],a=[];o(s),h(i),u(),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(r.slice(),3)),this.setAttribute("uv",new Ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new G,_=new G,M=new G;for(let E=0;E<n.length;E+=3)c(n[E+0],y),c(n[E+1],_),c(n[E+2],M),l(y,_,M,v)}function l(v,y,_,M){let E=M+1,A=[];for(let b=0;b<=E;b++){A[b]=[];let S=v.clone().lerp(_,b/E),w=y.clone().lerp(_,b/E),I=E-b;for(let D=0;D<=I;D++)D===0&&b===E?A[b][D]=S:A[b][D]=S.clone().lerp(w,D/I)}for(let b=0;b<E;b++)for(let S=0;S<2*(E-b)-1;S++){let w=Math.floor(S/2);S%2===0?(d(A[b][w+1]),d(A[b+1][w]),d(A[b][w])):(d(A[b][w+1]),d(A[b+1][w+1]),d(A[b+1][w]))}}function h(v){let y=new G;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){let v=new G;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=x(v)/2/Math.PI+.5,M=m(v)/Math.PI+.5;a.push(_,1-M)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let y=a[v+0],_=a[v+2],M=a[v+4],E=Math.max(y,_,M),A=Math.min(y,_,M);E>.9&&A<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),M<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function c(v,y){let _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function p(){let v=new G,y=new G,_=new G,M=new G,E=new Ze,A=new Ze,b=new Ze;for(let S=0,w=0;S<r.length;S+=9,w+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),E.set(a[w+0],a[w+1]),A.set(a[w+2],a[w+3]),b.set(a[w+4],a[w+5]),M.copy(v).add(y).add(_).divideScalar(3);let I=x(M);g(E,w+0,v,I),g(A,w+2,y,I),g(b,w+4,_,I)}}function g(v,y,_,M){M<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=M/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var _c=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=e*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,c=(a-u)/d;return(s+c)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new Ze:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new G,s=[],r=[],a=[],o=new G,l=new Et;for(let c=0;c<=e;c++){let p=c/e;s[c]=this.getTangentAt(p,new G)}r[0]=new G,a[0]=new G;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),f<=h&&(h=f,i.set(0,1,0)),d<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let c=1;c<=e;c++){if(r[c]=r[c-1].clone(),a[c]=a[c-1].clone(),o.crossVectors(s[c-1],s[c]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ot(s[c-1].dot(s[c]),-1,1));r[c].applyMatrix4(l.makeRotationAxis(o,p))}a[c].crossVectors(s[c],r[c])}if(n===!0){let c=Math.acos(ot(r[0].dot(r[e]),-1,1));c/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(c=-c);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],c*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Gf(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,u,f){let d=(a-r)/h-(o-r)/(h+u)+(o-a)/u,c=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,c*=u,s(a,o,d,c)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var ic=new G,vf=new Gf,yf=new Gf,_f=new Gf,No=class extends _c{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new G){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(ic.subVectors(s[0],s[1]).add(s[0]),h=ic);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ic.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ic),this.curveType==="centripetal"||this.curveType==="chordal"){let c=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(f),c),g=Math.pow(f.distanceToSquared(d),c),x=Math.pow(d.distanceToSquared(u),c);g<1e-4&&(g=1),p<1e-4&&(p=g),x<1e-4&&(x=g),vf.initNonuniformCatmullRom(h.x,f.x,d.x,u.x,p,g,x),yf.initNonuniformCatmullRom(h.y,f.y,d.y,u.y,p,g,x),_f.initNonuniformCatmullRom(h.z,f.z,d.z,u.z,p,g,x)}else this.curveType==="catmullrom"&&(vf.initCatmullRom(h.x,f.x,d.x,u.x,this.tension),yf.initCatmullRom(h.y,f.y,d.y,u.y,this.tension),_f.initCatmullRom(h.z,f.z,d.z,u.z,this.tension));return i.set(vf.calc(l),yf.calc(l),_f.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Fo=class t extends yc{constructor(e=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Rn=class t extends Nt{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),h=o+1,u=l+1,f=e/o,d=n/l,c=[],p=[],g=[],x=[];for(let m=0;m<u;m++){let v=m*d-a;for(let y=0;y<h;y++){let _=y*f-r;p.push(_,-v,0),g.push(0,0,1),x.push(y/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let y=v+h*m,_=v+h*(m+1),M=v+1+h*(m+1),E=v+1+h*m;c.push(y,_,E),c.push(_,M,E)}this.setIndex(c),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(g,3)),this.setAttribute("uv",new Ut(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var Oo=class t extends Nt{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,u=[],f=new G,d=new G,c=[],p=[],g=[],x=[];for(let m=0;m<=i;m++){let v=[],y=m/i,_=0;m===0&&a===0?_=.5/n:m===i&&l===Math.PI&&(_=-.5/n);for(let M=0;M<=n;M++){let E=M/n;f.x=-e*Math.cos(s+E*r)*Math.sin(a+y*o),f.y=e*Math.cos(a+y*o),f.z=e*Math.sin(s+E*r)*Math.sin(a+y*o),p.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),x.push(E+_,1-y),v.push(h++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<n;v++){let y=u[m][v+1],_=u[m][v],M=u[m+1][v],E=u[m+1][v+1];(m!==0||a>0)&&c.push(y,_,E),(m!==i-1||l<Math.PI)&&c.push(_,M,E)}this.setIndex(c),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(g,3)),this.setAttribute("uv",new Ut(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mc=class extends Hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sc=class extends Hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sc(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Dy(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var gr=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break e}a=n.length;break t}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wc=class extends gr{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mf,endingEnd:Mf}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sf:r=e,o=2*n-i;break;case wf:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Sf:a=e,l=2*i-n;break;case wf:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let h=(i-n)*.5,u=this.valueSize;this._weightPrev=h/(n-o),this._weightNext=h/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,c=this._weightNext,p=(i-n)/(s-n),g=p*p,x=g*p,m=-d*x+2*d*g-d*p,v=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*p+1,y=(-1-c)*x+(1.5+c)*g+.5*p,_=c*x-c*g;for(let M=0;M!==o;++M)r[M]=m*a[u+M]+v*a[h+M]+y*a[l+M]+_*a[f+M];return r}},Tc=class extends gr{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=(i-n)/(s-n),f=1-u;for(let d=0;d!==o;++d)r[d]=a[h+d]*f+a[l+d]*u;return r}},Ec=class extends gr{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qn=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sc(n,this.TimeBufferType),this.values=sc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:sc(e.times,Array),values:sc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case So:n=this.InterpolantFactoryMethodDiscrete;break;case hc:n=this.InterpolantFactoryMethodLinear;break;case rc:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return So;case this.InterpolantFactoryMethodLinear:return hc;case this.InterpolantFactoryMethodSmooth:return rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Dy(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===rc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],u=e[o+1];if(h!==u&&(o!==1||h!==e[0]))if(s)l=!0;else{let f=o*i,d=f-i,c=f+i;for(let p=0;p!==i;++p){let g=n[f+p];if(g!==n[d+p]||g!==n[c+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,d=a*i;for(let c=0;c!==i;++c)n[d+c]=n[f+c]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)n[l+h]=n[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=hc;var Ws=class extends qn{constructor(e,n,i){super(e,n,i)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=So;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends qn{constructor(e,n,i,s){super(e,n,i,s)}};Ac.prototype.ValueTypeName="color";var Cc=class extends qn{constructor(e,n,i,s){super(e,n,i,s)}};Cc.prototype.ValueTypeName="number";var bc=class extends gr{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),h=e*o;for(let u=h+o;h!==u;h+=4)is.slerpFlat(r,0,a,h-o,a,h,l);return r}},Bo=class extends qn{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}};Bo.prototype.ValueTypeName="quaternion";Bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends qn{constructor(e,n,i){super(e,n,i)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=So;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends qn{constructor(e,n,i,s){super(e,n,i,s)}};Rc.prototype.ValueTypeName="vector";var Ic=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=h.length;f<d;f+=2){let c=h[f],p=h[f+1];if(c.global&&(c.lastIndex=0),c.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},s0=new Ic,Pc=class{constructor(e){this.manager=e!==void 0?e:s0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var wa=class extends Io{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var Lc=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Wf="\\[\\]\\.:\\/",Uy=new RegExp("["+Wf+"]","g"),Xf="[^"+Wf+"]",zy="[^"+Wf.replace("\\.","")+"]",ky=/((?:WC+[\/:])*)/.source.replace("WC",Xf),Ny=/(WCOD+)?/.source.replace("WCOD",zy),Fy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xf),Oy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xf),By=new RegExp("^"+ky+Ny+Fy+Oy+"$"),Vy=["material","materials","bones","map"],Ef=class{constructor(e,n,i){let s=i||Dt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Dt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Uy,"")}static parseTrackName(e){let n=By.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Ef;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aE=new Float32Array(1);function qf(t,e,n,i){let s=Hy(i);switch(n){case kf:return t*e;case qc:return t*e/s.components*s.byteLength;case Yc:return t*e/s.components*s.byteLength;case Ff:return t*e*2/s.components*s.byteLength;case Zc:return t*e*2/s.components*s.byteLength;case Nf:return t*e*3/s.components*s.byteLength;case ni:return t*e*4/s.components*s.byteLength;case $c:return t*e*4/s.components*s.byteLength;case Go:case Wo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Xo:case qo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Kc:case Qc:return Math.max(t,16)*Math.max(e,8)/4;case Jc:case jc:return Math.max(t,8)*Math.max(e,8)/2;case eh:case th:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case nh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ih:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case sh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case rh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case ah:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case oh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case lh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case ch:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case hh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case uh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case fh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case dh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case ph:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case mh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case gh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case xh:case vh:case yh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case _h:case Mh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Sh:case wh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Hy(t){switch(t){case Pi:case Lf:return{byteLength:1,components:1};case Ta:case Df:case Ea:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case Ys:case Gc:case gi:return{byteLength:4,components:1};case Uf:case zf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function b0(){let t=null,e=!1,n=null,i=null;function s(r,a){n(r,a),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Wy(t){let e=new WeakMap;function n(o,l){let h=o.array,u=o.usage,f=h.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,h,u),o.onUploadCallback();let c;if(h instanceof Float32Array)c=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)c=t.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?c=t.HALF_FLOAT:c=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)c=t.SHORT;else if(h instanceof Uint32Array)c=t.UNSIGNED_INT;else if(h instanceof Int32Array)c=t.INT;else if(h instanceof Int8Array)c=t.BYTE;else if(h instanceof Uint8Array)c=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)c=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:c,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,h){let u=l.array,f=l.updateRanges;if(t.bindBuffer(h,o),f.length===0)t.bufferSubData(h,0,u);else{f.sort((c,p)=>c.start-p.start);let d=0;for(let c=1;c<f.length;c++){let p=f[d],g=f[c];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++d,f[d]=g)}f.length=d+1;for(let c=0,p=f.length;c<p;c++){let g=f[c];t.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,n(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var Xy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qy=`#ifdef USE_ALPHAHASH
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
#endif`,Yy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$y=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ky=`#ifdef USE_AOMAP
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
#endif`,jy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qy=`#ifdef USE_BATCHING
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
#endif`,e_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s_=`#ifdef USE_IRIDESCENCE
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
#endif`,r_=`#ifdef USE_BUMPMAP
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
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,u_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,d_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,p_=`#define PI 3.141592653589793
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
} // validated`,m_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,g_=`vec3 transformedNormal = objectNormal;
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
#endif`,x_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,__=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M_="gl_FragColor = linearToOutputTexel( gl_FragColor );",S_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w_=`#ifdef USE_ENVMAP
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
#endif`,T_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,E_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C_=`#ifdef USE_ENVMAP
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
#endif`,b_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L_=`#ifdef USE_GRADIENTMAP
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
}`,D_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k_=`uniform bool receiveShadow;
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
#endif`,N_=`#ifdef USE_ENVMAP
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
#endif`,F_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H_=`PhysicalMaterial material;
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
#endif`,G_=`struct PhysicalMaterial {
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
}`,W_=`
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
#endif`,X_=`#if defined( RE_IndirectDiffuse )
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
#endif`,q_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e1=`#if defined( USE_POINTS_UV )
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
#endif`,t1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`#ifdef USE_MORPHTARGETS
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
#endif`,o1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d1=`#ifdef USE_NORMALMAP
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
#endif`,p1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R1=`float getShadowMask() {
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
}`,I1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P1=`#ifdef USE_SKINNING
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
#endif`,L1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D1=`#ifdef USE_SKINNING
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
#endif`,U1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F1=`#ifdef USE_TRANSMISSION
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
#endif`,O1=`#ifdef USE_TRANSMISSION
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
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X1=`uniform sampler2D t2D;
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`#include <common>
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
}`,K1=`#if DEPTH_PACKING == 3200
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
}`,j1=`#define DISTANCE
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
}`,Q1=`#define DISTANCE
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
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nM=`uniform float scale;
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
}`,iM=`uniform vec3 diffuse;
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
}`,sM=`#include <common>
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
}`,rM=`uniform vec3 diffuse;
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
}`,aM=`#define LAMBERT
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
}`,oM=`#define LAMBERT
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
}`,lM=`#define MATCAP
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
}`,cM=`#define MATCAP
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
}`,hM=`#define NORMAL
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
}`,uM=`#define NORMAL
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
}`,fM=`#define PHONG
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
}`,dM=`#define PHONG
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
}`,pM=`#define STANDARD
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
}`,mM=`#define STANDARD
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
}`,gM=`#define TOON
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
}`,xM=`#define TOON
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
}`,vM=`uniform float size;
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
}`,yM=`uniform vec3 diffuse;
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
}`,_M=`#include <common>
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
}`,MM=`uniform vec3 color;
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
}`,SM=`uniform float rotation;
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
}`,wM=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Xy,alphahash_pars_fragment:qy,alphamap_fragment:Yy,alphamap_pars_fragment:Zy,alphatest_fragment:$y,alphatest_pars_fragment:Jy,aomap_fragment:Ky,aomap_pars_fragment:jy,batching_pars_vertex:Qy,batching_vertex:e_,begin_vertex:t_,beginnormal_vertex:n_,bsdfs:i_,iridescence_fragment:s_,bumpmap_pars_fragment:r_,clipping_planes_fragment:a_,clipping_planes_pars_fragment:o_,clipping_planes_pars_vertex:l_,clipping_planes_vertex:c_,color_fragment:h_,color_pars_fragment:u_,color_pars_vertex:f_,color_vertex:d_,common:p_,cube_uv_reflection_fragment:m_,defaultnormal_vertex:g_,displacementmap_pars_vertex:x_,displacementmap_vertex:v_,emissivemap_fragment:y_,emissivemap_pars_fragment:__,colorspace_fragment:M_,colorspace_pars_fragment:S_,envmap_fragment:w_,envmap_common_pars_fragment:T_,envmap_pars_fragment:E_,envmap_pars_vertex:A_,envmap_physical_pars_fragment:N_,envmap_vertex:C_,fog_vertex:b_,fog_pars_vertex:R_,fog_fragment:I_,fog_pars_fragment:P_,gradientmap_pars_fragment:L_,lightmap_pars_fragment:D_,lights_lambert_fragment:U_,lights_lambert_pars_fragment:z_,lights_pars_begin:k_,lights_toon_fragment:F_,lights_toon_pars_fragment:O_,lights_phong_fragment:B_,lights_phong_pars_fragment:V_,lights_physical_fragment:H_,lights_physical_pars_fragment:G_,lights_fragment_begin:W_,lights_fragment_maps:X_,lights_fragment_end:q_,logdepthbuf_fragment:Y_,logdepthbuf_pars_fragment:Z_,logdepthbuf_pars_vertex:$_,logdepthbuf_vertex:J_,map_fragment:K_,map_pars_fragment:j_,map_particle_fragment:Q_,map_particle_pars_fragment:e1,metalnessmap_fragment:t1,metalnessmap_pars_fragment:n1,morphinstance_vertex:i1,morphcolor_vertex:s1,morphnormal_vertex:r1,morphtarget_pars_vertex:a1,morphtarget_vertex:o1,normal_fragment_begin:l1,normal_fragment_maps:c1,normal_pars_fragment:h1,normal_pars_vertex:u1,normal_vertex:f1,normalmap_pars_fragment:d1,clearcoat_normal_fragment_begin:p1,clearcoat_normal_fragment_maps:m1,clearcoat_pars_fragment:g1,iridescence_pars_fragment:x1,opaque_fragment:v1,packing:y1,premultiplied_alpha_fragment:_1,project_vertex:M1,dithering_fragment:S1,dithering_pars_fragment:w1,roughnessmap_fragment:T1,roughnessmap_pars_fragment:E1,shadowmap_pars_fragment:A1,shadowmap_pars_vertex:C1,shadowmap_vertex:b1,shadowmask_pars_fragment:R1,skinbase_vertex:I1,skinning_pars_vertex:P1,skinning_vertex:L1,skinnormal_vertex:D1,specularmap_fragment:U1,specularmap_pars_fragment:z1,tonemapping_fragment:k1,tonemapping_pars_fragment:N1,transmission_fragment:F1,transmission_pars_fragment:O1,uv_pars_fragment:B1,uv_pars_vertex:V1,uv_vertex:H1,worldpos_vertex:G1,background_vert:W1,background_frag:X1,backgroundCube_vert:q1,backgroundCube_frag:Y1,cube_vert:Z1,cube_frag:$1,depth_vert:J1,depth_frag:K1,distanceRGBA_vert:j1,distanceRGBA_frag:Q1,equirect_vert:eM,equirect_frag:tM,linedashed_vert:nM,linedashed_frag:iM,meshbasic_vert:sM,meshbasic_frag:rM,meshlambert_vert:aM,meshlambert_frag:oM,meshmatcap_vert:lM,meshmatcap_frag:cM,meshnormal_vert:hM,meshnormal_frag:uM,meshphong_vert:fM,meshphong_frag:dM,meshphysical_vert:pM,meshphysical_frag:mM,meshtoon_vert:gM,meshtoon_frag:xM,points_vert:vM,points_frag:yM,shadow_vert:_M,shadow_frag:MM,sprite_vert:SM,sprite_frag:wM},_e={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Li={basic:{uniforms:yn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:yn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new $e(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:yn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:yn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:yn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new $e(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:yn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:yn([_e.points,_e.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:yn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:yn([_e.common,_e.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:yn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:yn([_e.sprite,_e.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:yn([_e.common,_e.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:yn([_e.lights,_e.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Li.physical={uniforms:yn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Eh={r:0,b:0,g:0},_r=new Ri,TM=new Et;function EM(t,e,n,i,s,r,a){let o=new $e(0),l=r===!0?0:1,h,u,f=null,d=0,c=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?n:e).get(_)),_}function g(y){let _=!1,M=p(y);M===null?m(o,l):M&&M.isColor&&(m(M,1),_=!0);let E=t.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(y,_){let M=p(_);M&&(M.isCubeTexture||M.mapping===Vo)?(u===void 0&&(u=new Ht(new _a(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:yr(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),_r.copy(_.backgroundRotation),_r.x*=-1,_r.y*=-1,_r.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(TM.makeRotationFromEuler(_r)),u.material.toneMapped=dt.getTransfer(M.colorSpace)!==Mt,(f!==M||d!==M.version||c!==t.toneMapping)&&(u.material.needsUpdate=!0,f=M,d=M.version,c=t.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new Ht(new Rn(2,2),new hn({name:"BackgroundMaterial",uniforms:yr(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=dt.getTransfer(M.colorSpace)!==Mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||c!==t.toneMapping)&&(h.material.needsUpdate=!0,f=M,d=M.version,c=t.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function m(y,_){y.getRGB(Eh,Hf(t)),i.buffers.color.setClear(Eh.r,Eh.g,Eh.b,_,a)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(o,l)},render:g,addToRenderList:x,dispose:v}}function AM(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(w,I,D,F,z){let V=!1,P=f(F,D,I);r!==P&&(r=P,h(r.object)),V=c(w,F,D,z),V&&p(w,F,D,z),z!==null&&e.update(z,t.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(w,I,D,F),z!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return t.createVertexArray()}function h(w){return t.bindVertexArray(w)}function u(w){return t.deleteVertexArray(w)}function f(w,I,D){let F=D.wireframe===!0,z=i[w.id];z===void 0&&(z={},i[w.id]=z);let V=z[I.id];V===void 0&&(V={},z[I.id]=V);let P=V[F];return P===void 0&&(P=d(l()),V[F]=P),P}function d(w){let I=[],D=[],F=[];for(let z=0;z<n;z++)I[z]=0,D[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:F,object:w,attributes:{},index:null}}function c(w,I,D,F){let z=r.attributes,V=I.attributes,P=0,O=D.getAttributes();for(let H in O)if(O[H].location>=0){let ee=z[H],ie=V[H];if(ie===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(ie=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(ie=w.instanceColor)),ee===void 0||ee.attribute!==ie||ie&&ee.data!==ie.data)return!0;P++}return r.attributesNum!==P||r.index!==F}function p(w,I,D,F){let z={},V=I.attributes,P=0,O=D.getAttributes();for(let H in O)if(O[H].location>=0){let ee=V[H];ee===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(ee=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(ee=w.instanceColor));let ie={};ie.attribute=ee,ee&&ee.data&&(ie.data=ee.data),z[H]=ie,P++}r.attributes=z,r.attributesNum=P,r.index=F}function g(){let w=r.newAttributes;for(let I=0,D=w.length;I<D;I++)w[I]=0}function x(w){m(w,0)}function m(w,I){let D=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;D[w]=1,F[w]===0&&(t.enableVertexAttribArray(w),F[w]=1),z[w]!==I&&(t.vertexAttribDivisor(w,I),z[w]=I)}function v(){let w=r.newAttributes,I=r.enabledAttributes;for(let D=0,F=I.length;D<F;D++)I[D]!==w[D]&&(t.disableVertexAttribArray(D),I[D]=0)}function y(w,I,D,F,z,V,P){P===!0?t.vertexAttribIPointer(w,I,D,z,V):t.vertexAttribPointer(w,I,D,F,z,V)}function _(w,I,D,F){g();let z=F.attributes,V=D.getAttributes(),P=I.defaultAttributeValues;for(let O in V){let H=V[O];if(H.location>=0){let K=z[O];if(K===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(K=w.instanceColor)),K!==void 0){let ee=K.normalized,ie=K.itemSize,Me=e.get(K);if(Me===void 0)continue;let ge=Me.buffer,oe=Me.type,Se=Me.bytesPerElement,Z=oe===t.INT||oe===t.UNSIGNED_INT||K.gpuType===Gc;if(K.isInterleavedBufferAttribute){let B=K.data,ae=B.stride,xe=K.offset;if(B.isInstancedInterleavedBuffer){for(let fe=0;fe<H.locationSize;fe++)m(H.location+fe,B.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let fe=0;fe<H.locationSize;fe++)x(H.location+fe);t.bindBuffer(t.ARRAY_BUFFER,ge);for(let fe=0;fe<H.locationSize;fe++)y(H.location+fe,ie/H.locationSize,oe,ee,ae*Se,(xe+ie/H.locationSize*fe)*Se,Z)}else{if(K.isInstancedBufferAttribute){for(let B=0;B<H.locationSize;B++)m(H.location+B,K.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let B=0;B<H.locationSize;B++)x(H.location+B);t.bindBuffer(t.ARRAY_BUFFER,ge);for(let B=0;B<H.locationSize;B++)y(H.location+B,ie/H.locationSize,oe,ee,ie*Se,ie/H.locationSize*B*Se,Z)}}else if(P!==void 0){let ee=P[O];if(ee!==void 0)switch(ee.length){case 2:t.vertexAttrib2fv(H.location,ee);break;case 3:t.vertexAttrib3fv(H.location,ee);break;case 4:t.vertexAttrib4fv(H.location,ee);break;default:t.vertexAttrib1fv(H.location,ee)}}}}v()}function M(){b();for(let w in i){let I=i[w];for(let D in I){let F=I[D];for(let z in F)u(F[z].object),delete F[z];delete I[D]}delete i[w]}}function E(w){if(i[w.id]===void 0)return;let I=i[w.id];for(let D in I){let F=I[D];for(let z in F)u(F[z].object),delete F[z];delete I[D]}delete i[w.id]}function A(w){for(let I in i){let D=i[I];if(D[w.id]===void 0)continue;let F=D[w.id];for(let z in F)u(F[z].object),delete F[z];delete D[w.id]}}function b(){S(),a=!0,r!==s&&(r=s,h(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:b,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:x,disableUnusedAttributes:v}}function CM(t,e,n){let i;function s(h){i=h}function r(h,u){t.drawArrays(i,h,u),n.update(u,i,1)}function a(h,u,f){f!==0&&(t.drawArraysInstanced(i,h,u,f),n.update(u,i,f))}function o(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,f);let c=0;for(let p=0;p<f;p++)c+=u[p];n.update(c,i,1)}function l(h,u,f,d){if(f===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let p=0;p<h.length;p++)a(h[p],u[p],d[p]);else{c.multiDrawArraysInstancedWEBGL(i,h,0,u,0,d,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g]*d[g];n.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function bM(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==ni&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let b=A===Ea&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Pi&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==gi&&!b)}function l(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=n.precision!==void 0?n.precision:"highp",u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,E=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:c,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:M,maxSamples:E}}function RM(t){let e=this,n=null,i=0,s=!1,r=!1,a=new Ei,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let c=f.length!==0||d||i!==0||s;return s=d,i=f.length,c},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){n=u(f,d,0)},this.setState=function(f,d,c){let p=f.clippingPlanes,g=f.clipIntersection,x=f.clipShadows,m=t.get(f);if(!s||p===null||p.length===0||r&&!x)r?u(null):h();else{let v=r?0:i,y=v*4,_=m.clippingState||null;l.value=_,_=u(p,d,y,c);for(let M=0;M!==y;++M)_[M]=n[M];m.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,c,p){let g=f!==null?f.length:0,x=null;if(g!==0){if(x=l.value,p!==!0||x===null){let m=c+g*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<m)&&(x=new Float32Array(m));for(let y=0,_=c;y!==g;++y,_+=4)a.copy(f[y]).applyMatrix4(v,o),a.normal.toArray(x,_),x[_+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function IM(t){let e=new WeakMap;function n(a,o){return o===Bc?a.mapping=xr:o===Vc&&(a.mapping=vr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Bc||o===Vc)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new xc(l.height);return h.fromEquirectangularTexture(t,a),e.set(a,h),a.addEventListener("dispose",s),n(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ra=4,r0=[.125,.215,.35,.446,.526,.582],wr=20,Yf=new wa,a0=new $e,Zf=null,$f=0,Jf=0,Kf=!1,Sr=(1+Math.sqrt(5))/2,ba=1/Sr,o0=[new G(-Sr,ba,0),new G(Sr,ba,0),new G(-ba,0,Sr),new G(ba,0,Sr),new G(0,Sr,-ba),new G(0,Sr,ba),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],PM=new G,bh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=PM}=r;Zf=this._renderer.getRenderTarget(),$f=this._renderer.getActiveCubeFace(),Jf=this._renderer.getActiveMipmapLevel(),Kf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=h0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=c0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zf,$f,Jf),this._renderer.xr.enabled=Kf,e.scissorTest=!1,Ah(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===xr||e.mapping===vr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zf=this._renderer.getRenderTarget(),$f=this._renderer.getActiveCubeFace(),Jf=this._renderer.getActiveMipmapLevel(),Kf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:mi,minFilter:mi,generateMipmaps:!1,type:Ea,format:ni,colorSpace:dr,depthBuffer:!1},s=l0(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=l0(e,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=LM(r)),this._blurMaterial=DM(r,e,n)}return s}_compileMaterial(e){let n=new Ht(this._lodPlanes[0],e);this._renderer.compile(n,Yf)}_sceneToCubeUV(e,n,i,s,r){let l=new rn(90,1,n,i),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,c=f.toneMapping;f.getClearColor(a0),f.toneMapping=ls,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let g=new ss({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),x=new Ht(new _a,g),m=!1,v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,m=!0):(g.color.copy(a0),m=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,h[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):_===1?(l.up.set(0,0,h[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,h[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let M=this._cubeSize;Ah(s,_*M,y>2?M:0,M,M),f.setRenderTarget(s),m&&f.render(x,l),f.render(e,l)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=c,f.autoClear=d,e.background=v}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===xr||e.mapping===vr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=h0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=c0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ht(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ah(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Yf)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=o0[(s-r-1)%o0.length];this._blur(e,r-1,r,a,o)}n.autoClear=i}_blur(e,n,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Ht(this._lodPlanes[s],h),d=h.uniforms,c=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*c):2*Math.PI/(2*wr-1),g=r/p,x=isFinite(r)?1+Math.floor(u*g):wr;x>wr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${wr}`);let m=[],v=0;for(let A=0;A<wr;++A){let b=A/g,S=Math.exp(-b*b/2);m.push(S),A===0?v+=S:A<x&&(v+=2*S)}for(let A=0;A<m.length;A++)m[A]=m[A]/v;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-i;let _=this._sizeLods[s],M=3*_*(s>y-Ra?s-y+Ra:0),E=4*(this._cubeSize-_);Ah(n,M,E,3*_,2*_),l.setRenderTarget(n),l.render(f,Yf)}};function LM(t){let e=[],n=[],i=[],s=t,r=t-Ra+1+r0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;a>t-Ra?l=r0[a-t+Ra-1]:a===0&&(l=0),i.push(l);let h=1/(o-2),u=-h,f=1+h,d=[u,u,f,u,f,f,u,u,f,f,u,f],c=6,p=6,g=3,x=2,m=1,v=new Float32Array(g*p*c),y=new Float32Array(x*p*c),_=new Float32Array(m*p*c);for(let E=0;E<c;E++){let A=E%3*2/3-1,b=E>2?0:-1,S=[A,b,0,A+2/3,b,0,A+2/3,b+1,0,A,b,0,A+2/3,b+1,0,A,b+1,0];v.set(S,g*p*E),y.set(d,x*p*E);let w=[E,E,E,E,E,E];_.set(w,m*p*E)}let M=new Nt;M.setAttribute("position",new Vt(v,g)),M.setAttribute("uv",new Vt(y,x)),M.setAttribute("faceIndex",new Vt(_,m)),e.push(M),s>Ra&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function l0(t,e,n){let i=new ti(t,e,n);return i.texture.mapping=Vo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ah(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function DM(t,e,n){let i=new Float32Array(wr),s=new G(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:wr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:od(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function c0(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:od(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function h0(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:od(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function od(){return`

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
	`}function UM(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Bc||l===Vc,u=l===xr||l===vr;if(h||u){let f=e.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return n===null&&(n=new bh(t)),f=h?n.fromEquirectangular(o,f):n.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let c=o.image;return h&&c&&c.height>0||u&&c&&s(c)?(n===null&&(n=new bh(t)),f=h?n.fromEquirectangular(o):n.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function zM(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&xa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function kM(t,e,n,i){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id];let c=r.get(d);c&&(e.remove(c),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,n.memory.geometries++),d}function l(f){let d=f.attributes;for(let c in d)e.update(d[c],t.ARRAY_BUFFER)}function h(f){let d=[],c=f.index,p=f.attributes.position,g=0;if(c!==null){let v=c.array;g=c.version;for(let y=0,_=v.length;y<_;y+=3){let M=v[y+0],E=v[y+1],A=v[y+2];d.push(M,E,E,A,A,M)}}else if(p!==void 0){let v=p.array;g=p.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let M=y+0,E=y+1,A=y+2;d.push(M,E,E,A,A,M)}}else return;let x=new(Vf(d)?Ro:bo)(d,1);x.version=g;let m=r.get(f);m&&e.remove(m),r.set(f,x)}function u(f){let d=r.get(f);if(d){let c=f.index;c!==null&&d.version<c.version&&h(f)}else h(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function NM(t,e,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,c){t.drawElements(i,c,r,d*a),n.update(c,i,1)}function h(d,c,p){p!==0&&(t.drawElementsInstanced(i,c,r,d*a,p),n.update(c,i,p))}function u(d,c,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,d,0,p);let x=0;for(let m=0;m<p;m++)x+=c[m];n.update(x,i,1)}function f(d,c,p,g){if(p===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<d.length;m++)h(d[m]/a,c[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(i,c,0,r,d,0,g,0,p);let m=0;for(let v=0;v<p;v++)m+=c[v]*g[v];n.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function FM(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function OM(t,e,n){let i=new WeakMap,s=new Xt;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==f){let S=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let c=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;c===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let _=o.attributes.position.count*y,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*M*4*f),A=new Ao(E,_,M,f);A.type=gi,A.needsUpdate=!0;let b=y*4;for(let w=0;w<f;w++){let I=x[w],D=m[w],F=v[w],z=_*M*4*w;for(let V=0;V<I.count;V++){let P=V*b;c===!0&&(s.fromBufferAttribute(I,V),E[z+P+0]=s.x,E[z+P+1]=s.y,E[z+P+2]=s.z,E[z+P+3]=0),p===!0&&(s.fromBufferAttribute(D,V),E[z+P+4]=s.x,E[z+P+5]=s.y,E[z+P+6]=s.z,E[z+P+7]=0),g===!0&&(s.fromBufferAttribute(F,V),E[z+P+8]=s.x,E[z+P+9]=s.y,E[z+P+10]=s.z,E[z+P+11]=F.itemSize===4?s.w:1)}}d={count:f,texture:A,size:new Ze(_,M)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let c=0;for(let g=0;g<h.length;g++)c+=h[g];let p=o.morphTargetsRelative?1:1-c;l.getUniforms().setValue(t,"morphTargetBaseInfluence",p),l.getUniforms().setValue(t,"morphTargetInfluences",h)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function BM(t,e,n,i){let s=new WeakMap;function r(l){let h=i.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:r,dispose:a}}var R0=new Cn,u0=new zo(1,1),I0=new Ao,P0=new mc,L0=new Po,f0=[],d0=[],p0=new Float32Array(16),m0=new Float32Array(9),g0=new Float32Array(4);function Pa(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=f0[s];if(r===void 0&&(r=new Float32Array(s),f0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function jt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Qt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Ih(t,e){let n=d0[e];n===void 0&&(n=new Int32Array(e),d0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function VM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function HM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(jt(n,e))return;t.uniform2fv(this.addr,e),Qt(n,e)}}function GM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(jt(n,e))return;t.uniform3fv(this.addr,e),Qt(n,e)}}function WM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(jt(n,e))return;t.uniform4fv(this.addr,e),Qt(n,e)}}function XM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(jt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Qt(n,e)}else{if(jt(n,i))return;g0.set(i),t.uniformMatrix2fv(this.addr,!1,g0),Qt(n,i)}}function qM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(jt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Qt(n,e)}else{if(jt(n,i))return;m0.set(i),t.uniformMatrix3fv(this.addr,!1,m0),Qt(n,i)}}function YM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(jt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Qt(n,e)}else{if(jt(n,i))return;p0.set(i),t.uniformMatrix4fv(this.addr,!1,p0),Qt(n,i)}}function ZM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function $M(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(jt(n,e))return;t.uniform2iv(this.addr,e),Qt(n,e)}}function JM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(jt(n,e))return;t.uniform3iv(this.addr,e),Qt(n,e)}}function KM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(jt(n,e))return;t.uniform4iv(this.addr,e),Qt(n,e)}}function jM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function QM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(jt(n,e))return;t.uniform2uiv(this.addr,e),Qt(n,e)}}function eS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(jt(n,e))return;t.uniform3uiv(this.addr,e),Qt(n,e)}}function tS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(jt(n,e))return;t.uniform4uiv(this.addr,e),Qt(n,e)}}function nS(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(u0.compareFunction=Of,r=u0):r=R0,n.setTexture2D(e||r,s)}function iS(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||P0,s)}function sS(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||L0,s)}function rS(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||I0,s)}function aS(t){switch(t){case 5126:return VM;case 35664:return HM;case 35665:return GM;case 35666:return WM;case 35674:return XM;case 35675:return qM;case 35676:return YM;case 5124:case 35670:return ZM;case 35667:case 35671:return $M;case 35668:case 35672:return JM;case 35669:case 35673:return KM;case 5125:return jM;case 36294:return QM;case 36295:return eS;case 36296:return tS;case 35678:case 36198:case 36298:case 36306:case 35682:return nS;case 35679:case 36299:case 36307:return iS;case 35680:case 36300:case 36308:case 36293:return sS;case 36289:case 36303:case 36311:case 36292:return rS}}function oS(t,e){t.uniform1fv(this.addr,e)}function lS(t,e){let n=Pa(e,this.size,2);t.uniform2fv(this.addr,n)}function cS(t,e){let n=Pa(e,this.size,3);t.uniform3fv(this.addr,n)}function hS(t,e){let n=Pa(e,this.size,4);t.uniform4fv(this.addr,n)}function uS(t,e){let n=Pa(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function fS(t,e){let n=Pa(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function dS(t,e){let n=Pa(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function pS(t,e){t.uniform1iv(this.addr,e)}function mS(t,e){t.uniform2iv(this.addr,e)}function gS(t,e){t.uniform3iv(this.addr,e)}function xS(t,e){t.uniform4iv(this.addr,e)}function vS(t,e){t.uniform1uiv(this.addr,e)}function yS(t,e){t.uniform2uiv(this.addr,e)}function _S(t,e){t.uniform3uiv(this.addr,e)}function MS(t,e){t.uniform4uiv(this.addr,e)}function SS(t,e,n){let i=this.cache,s=e.length,r=Ih(n,s);jt(i,r)||(t.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)n.setTexture2D(e[a]||R0,r[a])}function wS(t,e,n){let i=this.cache,s=e.length,r=Ih(n,s);jt(i,r)||(t.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||P0,r[a])}function TS(t,e,n){let i=this.cache,s=e.length,r=Ih(n,s);jt(i,r)||(t.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)n.setTextureCube(e[a]||L0,r[a])}function ES(t,e,n){let i=this.cache,s=e.length,r=Ih(n,s);jt(i,r)||(t.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||I0,r[a])}function AS(t){switch(t){case 5126:return oS;case 35664:return lS;case 35665:return cS;case 35666:return hS;case 35674:return uS;case 35675:return fS;case 35676:return dS;case 5124:case 35670:return pS;case 35667:case 35671:return mS;case 35668:case 35672:return gS;case 35669:case 35673:return xS;case 5125:return vS;case 36294:return yS;case 36295:return _S;case 36296:return MS;case 35678:case 36198:case 36298:case 36306:case 35682:return SS;case 35679:case 36299:case 36307:return wS;case 35680:case 36300:case 36308:case 36293:return TS;case 36289:case 36303:case 36311:case 36292:return ES}}var Qf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=aS(n.type)}},ed=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=AS(n.type)}},td=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},jf=/(\w+)(\])?(\[|\.)?/g;function x0(t,e){t.seq.push(e),t.map[e.id]=e}function CS(t,e,n){let i=t.name,s=i.length;for(jf.lastIndex=0;;){let r=jf.exec(i),a=jf.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){x0(n,h===void 0?new Qf(o,t,e):new ed(o,t,e));break}else{let f=n.map[o];f===void 0&&(f=new td(o),x0(n,f)),n=f}}}var Ia=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),a=e.getUniformLocation(n,r.name);CS(r,a,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};function v0(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var bS=37297,RS=0;function IS(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var y0=new et;function PS(t){dt._getMatrix(y0,dt.workingColorSpace,t);let e=`mat3( ${y0.elements.map(n=>n.toFixed(4))} )`;switch(dt.getTransfer(t)){case wo:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function _0(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+IS(t.getShaderSource(e),o)}else return r}function LS(t,e){let n=PS(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function DS(t,e){let n;switch(e){case Um:n="Linear";break;case zm:n="Reinhard";break;case km:n="Cineon";break;case Nm:n="ACESFilmic";break;case Om:n="AgX";break;case Bm:n="Neutral";break;case Fm:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ch=new G;function US(){dt.getLuminanceCoefficients(Ch);let t=Ch.x.toFixed(4),e=Ch.y.toFixed(4),n=Ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zS(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function kS(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function NS(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Yo(t){return t!==""}function M0(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function S0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var FS=/^[ \t]*#include +<([\w\d./]+)>/gm;function nd(t){return t.replace(FS,BS)}var OS=new Map;function BS(t,e){let n=it[e];if(n===void 0){let i=OS.get(e);if(i!==void 0)n=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return nd(n)}var VS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w0(t){return t.replace(VS,HS)}function HS(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function T0(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function GS(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Cf?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===dm?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function WS(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case xr:case vr:e="ENVMAP_TYPE_CUBE";break;case Vo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function XS(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case vr:e="ENVMAP_MODE_REFRACTION";break}return e}function qS(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case If:e="ENVMAP_BLENDING_MULTIPLY";break;case Lm:e="ENVMAP_BLENDING_MIX";break;case Dm:e="ENVMAP_BLENDING_ADD";break}return e}function YS(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function ZS(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=GS(n),h=WS(n),u=XS(n),f=qS(n),d=YS(n),c=zS(n),p=kS(r),g=s.createProgram(),x,m,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Yo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Yo).join(`
`),m.length>0&&(m+=`
`)):(x=[T0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),m=[T0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ls?"#define TONE_MAPPING":"",n.toneMapping!==ls?it.tonemapping_pars_fragment:"",n.toneMapping!==ls?DS("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,LS("linearToOutputTexel",n.outputColorSpace),US(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Yo).join(`
`)),a=nd(a),a=M0(a,n),a=S0(a,n),o=nd(o),o=M0(o,n),o=S0(o,n),a=w0(a),o=w0(o),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",n.glslVersion===Bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=v+x+a,_=v+m+o,M=v0(s,s.VERTEX_SHADER,y),E=v0(s,s.FRAGMENT_SHADER,_);s.attachShader(g,M),s.attachShader(g,E),n.index0AttributeName!==void 0?s.bindAttribLocation(g,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(I){if(t.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(E)||"",V=D.trim(),P=F.trim(),O=z.trim(),H=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,g,M,E);else{let ee=_0(s,M,"vertex"),ie=_0(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+ee+`
`+ie)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(P===""||O==="")&&(K=!1);K&&(I.diagnostics={runnable:H,programLog:V,vertexShader:{log:P,prefix:x},fragmentShader:{log:O,prefix:m}})}s.deleteShader(M),s.deleteShader(E),b=new Ia(s,g),S=NS(s,g)}let b;this.getUniforms=function(){return b===void 0&&A(this),b};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let w=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,bS)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=RS++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=E,this}var $S=0,id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new sd(e),n.set(e,i)),i}},sd=class{constructor(e){this.id=$S++,this.code=e,this.usedTimes=0}};function JS(t,e,n,i,s,r,a){let o=new Co,l=new id,h=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,c=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return h.add(S),S===0?"uv":`uv${S}`}function x(S,w,I,D,F){let z=D.fog,V=F.geometry,P=S.isMeshStandardMaterial?D.environment:null,O=(S.isMeshStandardMaterial?n:e).get(S.envMap||P),H=O&&O.mapping===Vo?O.image.height:null,K=p[S.type];S.precision!==null&&(c=s.getMaxPrecision(S.precision),c!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",c,"instead."));let ee=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ie=ee!==void 0?ee.length:0,Me=0;V.morphAttributes.position!==void 0&&(Me=1),V.morphAttributes.normal!==void 0&&(Me=2),V.morphAttributes.color!==void 0&&(Me=3);let ge,oe,Se,Z;if(K){let yt=Li[K];ge=yt.vertexShader,oe=yt.fragmentShader}else ge=S.vertexShader,oe=S.fragmentShader,l.update(S),Se=l.getVertexShaderID(S),Z=l.getFragmentShaderID(S);let B=t.getRenderTarget(),ae=t.state.buffers.depth.getReversed(),xe=F.isInstancedMesh===!0,fe=F.isBatchedMesh===!0,ze=!!S.map,je=!!S.matcap,L=!!O,Je=!!S.aoMap,Ke=!!S.lightMap,Ae=!!S.bumpMap,Q=!!S.normalMap,ut=!!S.displacementMap,Ee=!!S.emissiveMap,qe=!!S.metalnessMap,Ft=!!S.roughnessMap,Fe=S.anisotropy>0,R=S.clearcoat>0,T=S.dispersion>0,Y=S.iridescence>0,j=S.sheen>0,re=S.transmission>0,X=Fe&&!!S.anisotropyMap,Ie=R&&!!S.clearcoatMap,pe=R&&!!S.clearcoatNormalMap,Pe=R&&!!S.clearcoatRoughnessMap,De=Y&&!!S.iridescenceMap,ce=Y&&!!S.iridescenceThicknessMap,me=j&&!!S.sheenColorMap,Be=j&&!!S.sheenRoughnessMap,ke=!!S.specularMap,we=!!S.specularColorMap,nt=!!S.specularIntensityMap,N=re&&!!S.transmissionMap,ue=re&&!!S.thicknessMap,ve=!!S.gradientMap,Re=!!S.alphaMap,le=S.alphaTest>0,se=!!S.alphaHash,Ue=!!S.extensions,Qe=ls;S.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Qe=t.toneMapping);let It={shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:ge,fragmentShader:oe,defines:S.defines,customVertexShaderID:Se,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:c,batching:fe,batchingColor:fe&&F._colorsTexture!==null,instancing:xe,instancingColor:xe&&F.instanceColor!==null,instancingMorph:xe&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:B===null?t.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:dr,alphaToCoverage:!!S.alphaToCoverage,map:ze,matcap:je,envMap:L,envMapMode:L&&O.mapping,envMapCubeUVHeight:H,aoMap:Je,lightMap:Ke,bumpMap:Ae,normalMap:Q,displacementMap:d&&ut,emissiveMap:Ee,normalMapObjectSpace:Q&&S.normalMapType===Xm,normalMapTangentSpace:Q&&S.normalMapType===Wm,metalnessMap:qe,roughnessMap:Ft,anisotropy:Fe,anisotropyMap:X,clearcoat:R,clearcoatMap:Ie,clearcoatNormalMap:pe,clearcoatRoughnessMap:Pe,dispersion:T,iridescence:Y,iridescenceMap:De,iridescenceThicknessMap:ce,sheen:j,sheenColorMap:me,sheenRoughnessMap:Be,specularMap:ke,specularColorMap:we,specularIntensityMap:nt,transmission:re,transmissionMap:N,thicknessMap:ue,gradientMap:ve,opaque:S.transparent===!1&&S.blending===ts&&S.alphaToCoverage===!1,alphaMap:Re,alphaTest:le,alphaHash:se,combine:S.combine,mapUv:ze&&g(S.map.channel),aoMapUv:Je&&g(S.aoMap.channel),lightMapUv:Ke&&g(S.lightMap.channel),bumpMapUv:Ae&&g(S.bumpMap.channel),normalMapUv:Q&&g(S.normalMap.channel),displacementMapUv:ut&&g(S.displacementMap.channel),emissiveMapUv:Ee&&g(S.emissiveMap.channel),metalnessMapUv:qe&&g(S.metalnessMap.channel),roughnessMapUv:Ft&&g(S.roughnessMap.channel),anisotropyMapUv:X&&g(S.anisotropyMap.channel),clearcoatMapUv:Ie&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:pe&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:me&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Be&&g(S.sheenRoughnessMap.channel),specularMapUv:ke&&g(S.specularMap.channel),specularColorMapUv:we&&g(S.specularColorMap.channel),specularIntensityMapUv:nt&&g(S.specularIntensityMap.channel),transmissionMapUv:N&&g(S.transmissionMap.channel),thicknessMapUv:ue&&g(S.thicknessMap.channel),alphaMapUv:Re&&g(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Q||Fe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(ze||Re),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ae,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Me,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:Qe,decodeVideoTexture:ze&&S.map.isVideoTexture===!0&&dt.getTransfer(S.map.colorSpace)===Mt,decodeVideoTextureEmissive:Ee&&S.emissiveMap.isVideoTexture===!0&&dt.getTransfer(S.emissiveMap.colorSpace)===Mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===zt,flipSided:S.side===un,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ue&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&S.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return It.vertexUv1s=h.has(1),It.vertexUv2s=h.has(2),It.vertexUv3s=h.has(3),h.clear(),It}function m(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)w.push(I),w.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(v(w,S),y(w,S),w.push(t.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function v(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function y(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let w=p[S.type],I;if(w){let D=Li[w];I=n0.clone(D.uniforms)}else I=S.uniforms;return I}function M(S,w){let I;for(let D=0,F=u.length;D<F;D++){let z=u[D];if(z.cacheKey===w){I=z,++I.usedTimes;break}}return I===void 0&&(I=new ZS(t,w,S,r),u.push(I)),I}function E(S){if(--S.usedTimes===0){let w=u.indexOf(S);u[w]=u[u.length-1],u.pop(),S.destroy()}}function A(S){l.remove(S)}function b(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:_,acquireProgram:M,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:b}}function KS(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function jS(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function E0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function A0(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(f,d,c,p,g,x){let m=t[e];return m===void 0?(m={id:f.id,object:f,geometry:d,material:c,groupOrder:p,renderOrder:f.renderOrder,z:g,group:x},t[e]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=c,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=g,m.group=x),e++,m}function o(f,d,c,p,g,x){let m=a(f,d,c,p,g,x);c.transmission>0?i.push(m):c.transparent===!0?s.push(m):n.push(m)}function l(f,d,c,p,g,x){let m=a(f,d,c,p,g,x);c.transmission>0?i.unshift(m):c.transparent===!0?s.unshift(m):n.unshift(m)}function h(f,d){n.length>1&&n.sort(f||jS),i.length>1&&i.sort(d||E0),s.length>1&&s.sort(d||E0)}function u(){for(let f=e,d=t.length;f<d;f++){let c=t[f];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:h}}function QS(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new A0,t.set(i,[a])):s>=r.length?(a=new A0,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function ew(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new G,color:new $e};break;case"SpotLight":n={position:new G,direction:new G,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new $e,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":n={color:new $e,position:new G,halfWidth:new G,halfHeight:new G};break}return t[e.id]=n,n}}}function tw(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var nw=0;function iw(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function sw(t){let e=new ew,n=tw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new G);let s=new G,r=new Et,a=new Et;function o(h){let u=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let c=0,p=0,g=0,x=0,m=0,v=0,y=0,_=0,M=0,E=0,A=0;h.sort(iw);for(let S=0,w=h.length;S<w;S++){let I=h[S],D=I.color,F=I.intensity,z=I.distance,V=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=D.r*F,f+=D.g*F,d+=D.b*F;else if(I.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(I.sh.coefficients[P],F);A++}else if(I.isDirectionalLight){let P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,H=n.get(I);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,i.directionalShadow[c]=H,i.directionalShadowMap[c]=V,i.directionalShadowMatrix[c]=I.shadow.matrix,v++}i.directional[c]=P,c++}else if(I.isSpotLight){let P=e.get(I);P.position.setFromMatrixPosition(I.matrixWorld),P.color.copy(D).multiplyScalar(F),P.distance=z,P.coneCos=Math.cos(I.angle),P.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),P.decay=I.decay,i.spot[g]=P;let O=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,O.updateMatrices(I),I.castShadow&&E++),i.spotLightMatrix[g]=O.matrix,I.castShadow){let H=n.get(I);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,i.spotShadow[g]=H,i.spotShadowMap[g]=V,_++}g++}else if(I.isRectAreaLight){let P=e.get(I);P.color.copy(D).multiplyScalar(F),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),i.rectArea[x]=P,x++}else if(I.isPointLight){let P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),P.distance=I.distance,P.decay=I.decay,I.castShadow){let O=I.shadow,H=n.get(I);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,H.shadowCameraNear=O.camera.near,H.shadowCameraFar=O.camera.far,i.pointShadow[p]=H,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=I.shadow.matrix,y++}i.point[p]=P,p++}else if(I.isHemisphereLight){let P=e.get(I);P.skyColor.copy(I.color).multiplyScalar(F),P.groundColor.copy(I.groundColor).multiplyScalar(F),i.hemi[m]=P,m++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let b=i.hash;(b.directionalLength!==c||b.pointLength!==p||b.spotLength!==g||b.rectAreaLength!==x||b.hemiLength!==m||b.numDirectionalShadows!==v||b.numPointShadows!==y||b.numSpotShadows!==_||b.numSpotMaps!==M||b.numLightProbes!==A)&&(i.directional.length=c,i.spot.length=g,i.rectArea.length=x,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,b.directionalLength=c,b.pointLength=p,b.spotLength=g,b.rectAreaLength=x,b.hemiLength=m,b.numDirectionalShadows=v,b.numPointShadows=y,b.numSpotShadows=_,b.numSpotMaps=M,b.numLightProbes=A,i.version=nw++)}function l(h,u){let f=0,d=0,c=0,p=0,g=0,x=u.matrixWorldInverse;for(let m=0,v=h.length;m<v;m++){let y=h[m];if(y.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),f++}else if(y.isSpotLight){let _=i.spot[c];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),c++}else if(y.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(x),a.identity(),r.copy(y.matrixWorld),r.premultiply(x),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(y.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(x),d++}else if(y.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:i}}function C0(t){let e=new sw(t),n=[],i=[];function s(u){h.camera=u,n.length=0,i.length=0}function r(u){n.push(u)}function a(u){i.push(u)}function o(){e.setup(n)}function l(u){e.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function rw(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;return a===void 0?(o=new C0(t),e.set(s,[o])):r>=a.length?(o=new C0(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var aw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ow=`uniform sampler2D shadow_pass;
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
}`;function lw(t,e,n){let i=new Uo,s=new Ze,r=new Ze,a=new Xt,o=new Mc({depthPacking:Gm}),l=new Sc,h={},u=n.maxTextureSize,f={[pi]:un,[un]:pi,[zt]:zt},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:aw,fragmentShader:ow}),c=d.clone();c.defines.HORIZONTAL_PASS=1;let p=new Nt;p.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ht(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cf;let m=this.type;this.render=function(E,A,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;let S=t.getRenderTarget(),w=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),D=t.state;D.setBlending(os),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=m!==Ii&&this.type===Ii,z=m===Ii&&this.type!==Ii;for(let V=0,P=E.length;V<P;V++){let O=E[V],H=O.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let K=H.getFrameExtents();if(s.multiply(K),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,H.mapSize.y=r.y)),H.map===null||F===!0||z===!0){let ie=this.type!==Ii?{minFilter:Dn,magFilter:Dn}:{};H.map!==null&&H.map.dispose(),H.map=new ti(s.x,s.y,ie),H.map.texture.name=O.name+".shadowMap",H.camera.updateProjectionMatrix()}t.setRenderTarget(H.map),t.clear();let ee=H.getViewportCount();for(let ie=0;ie<ee;ie++){let Me=H.getViewport(ie);a.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),D.viewport(a),H.updateMatrices(O,ie),i=H.getFrustum(),_(A,b,H.camera,O,this.type)}H.isPointLightShadow!==!0&&this.type===Ii&&v(H,b),H.needsUpdate=!1}m=this.type,x.needsUpdate=!1,t.setRenderTarget(S,w,I)};function v(E,A){let b=e.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,c.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,c.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ti(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(A,null,b,d,g,null),c.uniforms.shadow_pass.value=E.mapPass.texture,c.uniforms.resolution.value=E.mapSize,c.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(A,null,b,c,g,null)}function y(E,A,b,S){let w=null,I=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)w=I;else if(w=b.isPointLight===!0?l:o,t.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=w.uuid,F=A.uuid,z=h[D];z===void 0&&(z={},h[D]=z);let V=z[F];V===void 0&&(V=w.clone(),z[F]=V,A.addEventListener("dispose",M)),w=V}if(w.visible=A.visible,w.wireframe=A.wireframe,S===Ii?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:f[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=t.properties.get(w);D.light=b}return w}function _(E,A,b,S,w){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===Ii)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let F=e.update(E),z=E.material;if(Array.isArray(z)){let V=F.groups;for(let P=0,O=V.length;P<O;P++){let H=V[P],K=z[H.materialIndex];if(K&&K.visible){let ee=y(E,K,S,w);E.onBeforeShadow(t,E,A,b,F,ee,H),t.renderBufferDirect(b,null,F,ee,E,H),E.onAfterShadow(t,E,A,b,F,ee,H)}}}else if(z.visible){let V=y(E,z,S,w);E.onBeforeShadow(t,E,A,b,F,V,null),t.renderBufferDirect(b,null,F,V,E,null),E.onAfterShadow(t,E,A,b,F,V,null)}}let D=E.children;for(let F=0,z=D.length;F<z;F++)_(D[F],A,b,S,w)}function M(E){E.target.removeEventListener("dispose",M);for(let b in h){let S=h[b],w=E.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var cw={[Dc]:Uc,[zc]:Fc,[kc]:Oc,[fr]:Nc,[Uc]:Dc,[Fc]:zc,[Oc]:kc,[Nc]:fr};function hw(t,e){function n(){let N=!1,ue=new Xt,ve=null,Re=new Xt(0,0,0,0);return{setMask:function(le){ve!==le&&!N&&(t.colorMask(le,le,le,le),ve=le)},setLocked:function(le){N=le},setClear:function(le,se,Ue,Qe,It){It===!0&&(le*=Qe,se*=Qe,Ue*=Qe),ue.set(le,se,Ue,Qe),Re.equals(ue)===!1&&(t.clearColor(le,se,Ue,Qe),Re.copy(ue))},reset:function(){N=!1,ve=null,Re.set(-1,0,0,0)}}}function i(){let N=!1,ue=!1,ve=null,Re=null,le=null;return{setReversed:function(se){if(ue!==se){let Ue=e.get("EXT_clip_control");se?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),ue=se;let Qe=le;le=null,this.setClear(Qe)}},getReversed:function(){return ue},setTest:function(se){se?B(t.DEPTH_TEST):ae(t.DEPTH_TEST)},setMask:function(se){ve!==se&&!N&&(t.depthMask(se),ve=se)},setFunc:function(se){if(ue&&(se=cw[se]),Re!==se){switch(se){case Dc:t.depthFunc(t.NEVER);break;case Uc:t.depthFunc(t.ALWAYS);break;case zc:t.depthFunc(t.LESS);break;case fr:t.depthFunc(t.LEQUAL);break;case kc:t.depthFunc(t.EQUAL);break;case Nc:t.depthFunc(t.GEQUAL);break;case Fc:t.depthFunc(t.GREATER);break;case Oc:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Re=se}},setLocked:function(se){N=se},setClear:function(se){le!==se&&(ue&&(se=1-se),t.clearDepth(se),le=se)},reset:function(){N=!1,ve=null,Re=null,le=null,ue=!1}}}function s(){let N=!1,ue=null,ve=null,Re=null,le=null,se=null,Ue=null,Qe=null,It=null;return{setTest:function(yt){N||(yt?B(t.STENCIL_TEST):ae(t.STENCIL_TEST))},setMask:function(yt){ue!==yt&&!N&&(t.stencilMask(yt),ue=yt)},setFunc:function(yt,Zi,Ti){(ve!==yt||Re!==Zi||le!==Ti)&&(t.stencilFunc(yt,Zi,Ti),ve=yt,Re=Zi,le=Ti)},setOp:function(yt,Zi,Ti){(se!==yt||Ue!==Zi||Qe!==Ti)&&(t.stencilOp(yt,Zi,Ti),se=yt,Ue=Zi,Qe=Ti)},setLocked:function(yt){N=yt},setClear:function(yt){It!==yt&&(t.clearStencil(yt),It=yt)},reset:function(){N=!1,ue=null,ve=null,Re=null,le=null,se=null,Ue=null,Qe=null,It=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,h=new WeakMap,u={},f={},d=new WeakMap,c=[],p=null,g=!1,x=null,m=null,v=null,y=null,_=null,M=null,E=null,A=new $e(0,0,0),b=0,S=!1,w=null,I=null,D=null,F=null,z=null,V=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,O=0,H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(H)[1]),P=O>=1):H.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),P=O>=2);let K=null,ee={},ie=t.getParameter(t.SCISSOR_BOX),Me=t.getParameter(t.VIEWPORT),ge=new Xt().fromArray(ie),oe=new Xt().fromArray(Me);function Se(N,ue,ve,Re){let le=new Uint8Array(4),se=t.createTexture();t.bindTexture(N,se),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ue=0;Ue<ve;Ue++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(ue,0,t.RGBA,1,1,Re,0,t.RGBA,t.UNSIGNED_BYTE,le):t.texImage2D(ue+Ue,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,le);return se}let Z={};Z[t.TEXTURE_2D]=Se(t.TEXTURE_2D,t.TEXTURE_2D,1),Z[t.TEXTURE_CUBE_MAP]=Se(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[t.TEXTURE_2D_ARRAY]=Se(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Z[t.TEXTURE_3D]=Se(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),B(t.DEPTH_TEST),a.setFunc(fr),Ae(!1),Q(Af),B(t.CULL_FACE),Je(os);function B(N){u[N]!==!0&&(t.enable(N),u[N]=!0)}function ae(N){u[N]!==!1&&(t.disable(N),u[N]=!1)}function xe(N,ue){return f[N]!==ue?(t.bindFramebuffer(N,ue),f[N]=ue,N===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=ue),N===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=ue),!0):!1}function fe(N,ue){let ve=c,Re=!1;if(N){ve=d.get(ue),ve===void 0&&(ve=[],d.set(ue,ve));let le=N.textures;if(ve.length!==le.length||ve[0]!==t.COLOR_ATTACHMENT0){for(let se=0,Ue=le.length;se<Ue;se++)ve[se]=t.COLOR_ATTACHMENT0+se;ve.length=le.length,Re=!0}}else ve[0]!==t.BACK&&(ve[0]=t.BACK,Re=!0);Re&&t.drawBuffers(ve)}function ze(N){return p!==N?(t.useProgram(N),p=N,!0):!1}let je={[Vs]:t.FUNC_ADD,[mm]:t.FUNC_SUBTRACT,[gm]:t.FUNC_REVERSE_SUBTRACT};je[xm]=t.MIN,je[vm]=t.MAX;let L={[ym]:t.ZERO,[_m]:t.ONE,[Mm]:t.SRC_COLOR,[ac]:t.SRC_ALPHA,[Cm]:t.SRC_ALPHA_SATURATE,[Em]:t.DST_COLOR,[wm]:t.DST_ALPHA,[Sm]:t.ONE_MINUS_SRC_COLOR,[oc]:t.ONE_MINUS_SRC_ALPHA,[Am]:t.ONE_MINUS_DST_COLOR,[Tm]:t.ONE_MINUS_DST_ALPHA,[bm]:t.CONSTANT_COLOR,[Rm]:t.ONE_MINUS_CONSTANT_COLOR,[Im]:t.CONSTANT_ALPHA,[Pm]:t.ONE_MINUS_CONSTANT_ALPHA};function Je(N,ue,ve,Re,le,se,Ue,Qe,It,yt){if(N===os){g===!0&&(ae(t.BLEND),g=!1);return}if(g===!1&&(B(t.BLEND),g=!0),N!==pm){if(N!==x||yt!==S){if((m!==Vs||_!==Vs)&&(t.blendEquation(t.FUNC_ADD),m=Vs,_=Vs),yt)switch(N){case ts:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Yn:t.blendFunc(t.ONE,t.ONE);break;case bf:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Rf:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ts:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Yn:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case bf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,y=null,M=null,E=null,A.set(0,0,0),b=0,x=N,S=yt}return}le=le||ue,se=se||ve,Ue=Ue||Re,(ue!==m||le!==_)&&(t.blendEquationSeparate(je[ue],je[le]),m=ue,_=le),(ve!==v||Re!==y||se!==M||Ue!==E)&&(t.blendFuncSeparate(L[ve],L[Re],L[se],L[Ue]),v=ve,y=Re,M=se,E=Ue),(Qe.equals(A)===!1||It!==b)&&(t.blendColor(Qe.r,Qe.g,Qe.b,It),A.copy(Qe),b=It),x=N,S=!1}function Ke(N,ue){N.side===zt?ae(t.CULL_FACE):B(t.CULL_FACE);let ve=N.side===un;ue&&(ve=!ve),Ae(ve),N.blending===ts&&N.transparent===!1?Je(os):Je(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Re=N.stencilWrite;o.setTest(Re),Re&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ee(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?B(t.SAMPLE_ALPHA_TO_COVERAGE):ae(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(N){w!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),w=N)}function Q(N){N!==um?(B(t.CULL_FACE),N!==I&&(N===Af?t.cullFace(t.BACK):N===fm?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ae(t.CULL_FACE),I=N}function ut(N){N!==D&&(P&&t.lineWidth(N),D=N)}function Ee(N,ue,ve){N?(B(t.POLYGON_OFFSET_FILL),(F!==ue||z!==ve)&&(t.polygonOffset(ue,ve),F=ue,z=ve)):ae(t.POLYGON_OFFSET_FILL)}function qe(N){N?B(t.SCISSOR_TEST):ae(t.SCISSOR_TEST)}function Ft(N){N===void 0&&(N=t.TEXTURE0+V-1),K!==N&&(t.activeTexture(N),K=N)}function Fe(N,ue,ve){ve===void 0&&(K===null?ve=t.TEXTURE0+V-1:ve=K);let Re=ee[ve];Re===void 0&&(Re={type:void 0,texture:void 0},ee[ve]=Re),(Re.type!==N||Re.texture!==ue)&&(K!==ve&&(t.activeTexture(ve),K=ve),t.bindTexture(N,ue||Z[N]),Re.type=N,Re.texture=ue)}function R(){let N=ee[K];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function T(){try{t.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{t.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{t.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{t.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{t.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ie(){try{t.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(){try{t.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(){try{t.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(){try{t.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{t.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function me(N){ge.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),ge.copy(N))}function Be(N){oe.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),oe.copy(N))}function ke(N,ue){let ve=h.get(ue);ve===void 0&&(ve=new WeakMap,h.set(ue,ve));let Re=ve.get(N);Re===void 0&&(Re=t.getUniformBlockIndex(ue,N.name),ve.set(N,Re))}function we(N,ue){let Re=h.get(ue).get(N);l.get(ue)!==Re&&(t.uniformBlockBinding(ue,Re,N.__bindingPointIndex),l.set(ue,Re))}function nt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},K=null,ee={},f={},d=new WeakMap,c=[],p=null,g=!1,x=null,m=null,v=null,y=null,_=null,M=null,E=null,A=new $e(0,0,0),b=0,S=!1,w=null,I=null,D=null,F=null,z=null,ge.set(0,0,t.canvas.width,t.canvas.height),oe.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:B,disable:ae,bindFramebuffer:xe,drawBuffers:fe,useProgram:ze,setBlending:Je,setMaterial:Ke,setFlipSided:Ae,setCullFace:Q,setLineWidth:ut,setPolygonOffset:Ee,setScissorTest:qe,activeTexture:Ft,bindTexture:Fe,unbindTexture:R,compressedTexImage2D:T,compressedTexImage3D:Y,texImage2D:De,texImage3D:ce,updateUBOMapping:ke,uniformBlockBinding:we,texStorage2D:pe,texStorage3D:Pe,texSubImage2D:j,texSubImage3D:re,compressedTexSubImage2D:X,compressedTexSubImage3D:Ie,scissor:me,viewport:Be,reset:nt}}function uw(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ze,u=new WeakMap,f,d=new WeakMap,c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,T){return c?new OffscreenCanvas(R,T):Eo("canvas")}function g(R,T,Y){let j=1,re=Fe(R);if((re.width>Y||re.height>Y)&&(j=Y/Math.max(re.width,re.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let X=Math.floor(j*re.width),Ie=Math.floor(j*re.height);f===void 0&&(f=p(X,Ie));let pe=T?p(X,Ie):f;return pe.width=X,pe.height=Ie,pe.getContext("2d").drawImage(R,0,0,X,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+X+"x"+Ie+")."),pe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),R;return R}function x(R){return R.generateMipmaps}function m(R){t.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function y(R,T,Y,j,re=!1){if(R!==null){if(t[R]!==void 0)return t[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let X=T;if(T===t.RED&&(Y===t.FLOAT&&(X=t.R32F),Y===t.HALF_FLOAT&&(X=t.R16F),Y===t.UNSIGNED_BYTE&&(X=t.R8)),T===t.RED_INTEGER&&(Y===t.UNSIGNED_BYTE&&(X=t.R8UI),Y===t.UNSIGNED_SHORT&&(X=t.R16UI),Y===t.UNSIGNED_INT&&(X=t.R32UI),Y===t.BYTE&&(X=t.R8I),Y===t.SHORT&&(X=t.R16I),Y===t.INT&&(X=t.R32I)),T===t.RG&&(Y===t.FLOAT&&(X=t.RG32F),Y===t.HALF_FLOAT&&(X=t.RG16F),Y===t.UNSIGNED_BYTE&&(X=t.RG8)),T===t.RG_INTEGER&&(Y===t.UNSIGNED_BYTE&&(X=t.RG8UI),Y===t.UNSIGNED_SHORT&&(X=t.RG16UI),Y===t.UNSIGNED_INT&&(X=t.RG32UI),Y===t.BYTE&&(X=t.RG8I),Y===t.SHORT&&(X=t.RG16I),Y===t.INT&&(X=t.RG32I)),T===t.RGB_INTEGER&&(Y===t.UNSIGNED_BYTE&&(X=t.RGB8UI),Y===t.UNSIGNED_SHORT&&(X=t.RGB16UI),Y===t.UNSIGNED_INT&&(X=t.RGB32UI),Y===t.BYTE&&(X=t.RGB8I),Y===t.SHORT&&(X=t.RGB16I),Y===t.INT&&(X=t.RGB32I)),T===t.RGBA_INTEGER&&(Y===t.UNSIGNED_BYTE&&(X=t.RGBA8UI),Y===t.UNSIGNED_SHORT&&(X=t.RGBA16UI),Y===t.UNSIGNED_INT&&(X=t.RGBA32UI),Y===t.BYTE&&(X=t.RGBA8I),Y===t.SHORT&&(X=t.RGBA16I),Y===t.INT&&(X=t.RGBA32I)),T===t.RGB&&(Y===t.UNSIGNED_INT_5_9_9_9_REV&&(X=t.RGB9_E5),Y===t.UNSIGNED_INT_10F_11F_11F_REV&&(X=t.R11F_G11F_B10F)),T===t.RGBA){let Ie=re?wo:dt.getTransfer(j);Y===t.FLOAT&&(X=t.RGBA32F),Y===t.HALF_FLOAT&&(X=t.RGBA16F),Y===t.UNSIGNED_BYTE&&(X=Ie===Mt?t.SRGB8_ALPHA8:t.RGBA8),Y===t.UNSIGNED_SHORT_4_4_4_4&&(X=t.RGBA4),Y===t.UNSIGNED_SHORT_5_5_5_1&&(X=t.RGB5_A1)}return(X===t.R16F||X===t.R32F||X===t.RG16F||X===t.RG32F||X===t.RGBA16F||X===t.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function _(R,T){let Y;return R?T===null||T===Ys||T===Aa?Y=t.DEPTH24_STENCIL8:T===gi?Y=t.DEPTH32F_STENCIL8:T===Ta&&(Y=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ys||T===Aa?Y=t.DEPTH_COMPONENT24:T===gi?Y=t.DEPTH_COMPONENT32F:T===Ta&&(Y=t.DEPTH_COMPONENT16),Y}function M(R,T){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==Dn&&R.minFilter!==mi?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function E(R){let T=R.target;T.removeEventListener("dispose",E),b(T),T.isVideoTexture&&u.delete(T)}function A(R){let T=R.target;T.removeEventListener("dispose",A),w(T)}function b(R){let T=i.get(R);if(T.__webglInit===void 0)return;let Y=R.source,j=d.get(Y);if(j){let re=j[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&S(R),Object.keys(j).length===0&&d.delete(Y)}i.remove(R)}function S(R){let T=i.get(R);t.deleteTexture(T.__webglTexture);let Y=R.source,j=d.get(Y);delete j[T.__cacheKey],a.memory.textures--}function w(R){let T=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let re=0;re<T.__webglFramebuffer[j].length;re++)t.deleteFramebuffer(T.__webglFramebuffer[j][re]);else t.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)t.deleteFramebuffer(T.__webglFramebuffer[j]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Y=R.textures;for(let j=0,re=Y.length;j<re;j++){let X=i.get(Y[j]);X.__webglTexture&&(t.deleteTexture(X.__webglTexture),a.memory.textures--),i.remove(Y[j])}i.remove(R)}let I=0;function D(){I=0}function F(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function z(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function V(R,T){let Y=i.get(R);if(R.isVideoTexture&&qe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Y.__version!==R.version){let j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(Y,R,T);return}}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,Y.__webglTexture,t.TEXTURE0+T)}function P(R,T){let Y=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){Z(Y,R,T);return}n.bindTexture(t.TEXTURE_2D_ARRAY,Y.__webglTexture,t.TEXTURE0+T)}function O(R,T){let Y=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){Z(Y,R,T);return}n.bindTexture(t.TEXTURE_3D,Y.__webglTexture,t.TEXTURE0+T)}function H(R,T){let Y=i.get(R);if(R.version>0&&Y.__version!==R.version){B(Y,R,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Y.__webglTexture,t.TEXTURE0+T)}let K={[lc]:t.REPEAT,[Os]:t.CLAMP_TO_EDGE,[cc]:t.MIRRORED_REPEAT},ee={[Dn]:t.NEAREST,[Vm]:t.NEAREST_MIPMAP_NEAREST,[Ho]:t.NEAREST_MIPMAP_LINEAR,[mi]:t.LINEAR,[Hc]:t.LINEAR_MIPMAP_NEAREST,[qs]:t.LINEAR_MIPMAP_LINEAR},ie={[qm]:t.NEVER,[jm]:t.ALWAYS,[Ym]:t.LESS,[Of]:t.LEQUAL,[Zm]:t.EQUAL,[Km]:t.GEQUAL,[$m]:t.GREATER,[Jm]:t.NOTEQUAL};function Me(R,T){if(T.type===gi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===mi||T.magFilter===Hc||T.magFilter===Ho||T.magFilter===qs||T.minFilter===mi||T.minFilter===Hc||T.minFilter===Ho||T.minFilter===qs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(R,t.TEXTURE_WRAP_S,K[T.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,K[T.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,K[T.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,ee[T.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,ee[T.minFilter]),T.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,ie[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Dn||T.minFilter!==Ho&&T.minFilter!==qs||T.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ge(R,T){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",E));let j=T.source,re=d.get(j);re===void 0&&(re={},d.set(j,re));let X=z(T);if(X!==R.__cacheKey){re[X]===void 0&&(re[X]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),re[X].usedTimes++;let Ie=re[R.__cacheKey];Ie!==void 0&&(re[R.__cacheKey].usedTimes--,Ie.usedTimes===0&&S(T)),R.__cacheKey=X,R.__webglTexture=re[X].texture}return Y}function oe(R,T,Y){return Math.floor(Math.floor(R/Y)/T)}function Se(R,T,Y,j){let X=R.updateRanges;if(X.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,Y,j,T.data);else{X.sort((ce,me)=>ce.start-me.start);let Ie=0;for(let ce=1;ce<X.length;ce++){let me=X[Ie],Be=X[ce],ke=me.start+me.count,we=oe(Be.start,T.width,4),nt=oe(me.start,T.width,4);Be.start<=ke+1&&we===nt&&oe(Be.start+Be.count-1,T.width,4)===we?me.count=Math.max(me.count,Be.start+Be.count-me.start):(++Ie,X[Ie]=Be)}X.length=Ie+1;let pe=t.getParameter(t.UNPACK_ROW_LENGTH),Pe=t.getParameter(t.UNPACK_SKIP_PIXELS),De=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let ce=0,me=X.length;ce<me;ce++){let Be=X[ce],ke=Math.floor(Be.start/4),we=Math.ceil(Be.count/4),nt=ke%T.width,N=Math.floor(ke/T.width),ue=we,ve=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,nt),t.pixelStorei(t.UNPACK_SKIP_ROWS,N),n.texSubImage2D(t.TEXTURE_2D,0,nt,N,ue,ve,Y,j,T.data)}R.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,pe),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(t.UNPACK_SKIP_ROWS,De)}}function Z(R,T,Y){let j=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=t.TEXTURE_3D);let re=ge(R,T),X=T.source;n.bindTexture(j,R.__webglTexture,t.TEXTURE0+Y);let Ie=i.get(X);if(X.version!==Ie.__version||re===!0){n.activeTexture(t.TEXTURE0+Y);let pe=dt.getPrimaries(dt.workingColorSpace),Pe=T.colorSpace===cs?null:dt.getPrimaries(T.colorSpace),De=T.colorSpace===cs||pe===Pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let ce=g(T.image,!1,s.maxTextureSize);ce=Ft(T,ce);let me=r.convert(T.format,T.colorSpace),Be=r.convert(T.type),ke=y(T.internalFormat,me,Be,T.colorSpace,T.isVideoTexture);Me(j,T);let we,nt=T.mipmaps,N=T.isVideoTexture!==!0,ue=Ie.__version===void 0||re===!0,ve=X.dataReady,Re=M(T,ce);if(T.isDepthTexture)ke=_(T.format===Ca,T.type),ue&&(N?n.texStorage2D(t.TEXTURE_2D,1,ke,ce.width,ce.height):n.texImage2D(t.TEXTURE_2D,0,ke,ce.width,ce.height,0,me,Be,null));else if(T.isDataTexture)if(nt.length>0){N&&ue&&n.texStorage2D(t.TEXTURE_2D,Re,ke,nt[0].width,nt[0].height);for(let le=0,se=nt.length;le<se;le++)we=nt[le],N?ve&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,we.width,we.height,me,Be,we.data):n.texImage2D(t.TEXTURE_2D,le,ke,we.width,we.height,0,me,Be,we.data);T.generateMipmaps=!1}else N?(ue&&n.texStorage2D(t.TEXTURE_2D,Re,ke,ce.width,ce.height),ve&&Se(T,ce,me,Be)):n.texImage2D(t.TEXTURE_2D,0,ke,ce.width,ce.height,0,me,Be,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){N&&ue&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Re,ke,nt[0].width,nt[0].height,ce.depth);for(let le=0,se=nt.length;le<se;le++)if(we=nt[le],T.format!==ni)if(me!==null)if(N){if(ve)if(T.layerUpdates.size>0){let Ue=qf(we.width,we.height,T.format,T.type);for(let Qe of T.layerUpdates){let It=we.data.subarray(Qe*Ue/we.data.BYTES_PER_ELEMENT,(Qe+1)*Ue/we.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,Qe,we.width,we.height,1,me,It)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,0,we.width,we.height,ce.depth,me,we.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,le,ke,we.width,we.height,ce.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ve&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,0,we.width,we.height,ce.depth,me,Be,we.data):n.texImage3D(t.TEXTURE_2D_ARRAY,le,ke,we.width,we.height,ce.depth,0,me,Be,we.data)}else{N&&ue&&n.texStorage2D(t.TEXTURE_2D,Re,ke,nt[0].width,nt[0].height);for(let le=0,se=nt.length;le<se;le++)we=nt[le],T.format!==ni?me!==null?N?ve&&n.compressedTexSubImage2D(t.TEXTURE_2D,le,0,0,we.width,we.height,me,we.data):n.compressedTexImage2D(t.TEXTURE_2D,le,ke,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ve&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,we.width,we.height,me,Be,we.data):n.texImage2D(t.TEXTURE_2D,le,ke,we.width,we.height,0,me,Be,we.data)}else if(T.isDataArrayTexture)if(N){if(ue&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Re,ke,ce.width,ce.height,ce.depth),ve)if(T.layerUpdates.size>0){let le=qf(ce.width,ce.height,T.format,T.type);for(let se of T.layerUpdates){let Ue=ce.data.subarray(se*le/ce.data.BYTES_PER_ELEMENT,(se+1)*le/ce.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,se,ce.width,ce.height,1,me,Be,Ue)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,me,Be,ce.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ke,ce.width,ce.height,ce.depth,0,me,Be,ce.data);else if(T.isData3DTexture)N?(ue&&n.texStorage3D(t.TEXTURE_3D,Re,ke,ce.width,ce.height,ce.depth),ve&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,me,Be,ce.data)):n.texImage3D(t.TEXTURE_3D,0,ke,ce.width,ce.height,ce.depth,0,me,Be,ce.data);else if(T.isFramebufferTexture){if(ue)if(N)n.texStorage2D(t.TEXTURE_2D,Re,ke,ce.width,ce.height);else{let le=ce.width,se=ce.height;for(let Ue=0;Ue<Re;Ue++)n.texImage2D(t.TEXTURE_2D,Ue,ke,le,se,0,me,Be,null),le>>=1,se>>=1}}else if(nt.length>0){if(N&&ue){let le=Fe(nt[0]);n.texStorage2D(t.TEXTURE_2D,Re,ke,le.width,le.height)}for(let le=0,se=nt.length;le<se;le++)we=nt[le],N?ve&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,me,Be,we):n.texImage2D(t.TEXTURE_2D,le,ke,me,Be,we);T.generateMipmaps=!1}else if(N){if(ue){let le=Fe(ce);n.texStorage2D(t.TEXTURE_2D,Re,ke,le.width,le.height)}ve&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,me,Be,ce)}else n.texImage2D(t.TEXTURE_2D,0,ke,me,Be,ce);x(T)&&m(j),Ie.__version=X.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function B(R,T,Y){if(T.image.length!==6)return;let j=ge(R,T),re=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+Y);let X=i.get(re);if(re.version!==X.__version||j===!0){n.activeTexture(t.TEXTURE0+Y);let Ie=dt.getPrimaries(dt.workingColorSpace),pe=T.colorSpace===cs?null:dt.getPrimaries(T.colorSpace),Pe=T.colorSpace===cs||Ie===pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let De=T.isCompressedTexture||T.image[0].isCompressedTexture,ce=T.image[0]&&T.image[0].isDataTexture,me=[];for(let se=0;se<6;se++)!De&&!ce?me[se]=g(T.image[se],!0,s.maxCubemapSize):me[se]=ce?T.image[se].image:T.image[se],me[se]=Ft(T,me[se]);let Be=me[0],ke=r.convert(T.format,T.colorSpace),we=r.convert(T.type),nt=y(T.internalFormat,ke,we,T.colorSpace),N=T.isVideoTexture!==!0,ue=X.__version===void 0||j===!0,ve=re.dataReady,Re=M(T,Be);Me(t.TEXTURE_CUBE_MAP,T);let le;if(De){N&&ue&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Re,nt,Be.width,Be.height);for(let se=0;se<6;se++){le=me[se].mipmaps;for(let Ue=0;Ue<le.length;Ue++){let Qe=le[Ue];T.format!==ni?ke!==null?N?ve&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue,0,0,Qe.width,Qe.height,ke,Qe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue,nt,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ve&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue,0,0,Qe.width,Qe.height,ke,we,Qe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue,nt,Qe.width,Qe.height,0,ke,we,Qe.data)}}}else{if(le=T.mipmaps,N&&ue){le.length>0&&Re++;let se=Fe(me[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Re,nt,se.width,se.height)}for(let se=0;se<6;se++)if(ce){N?ve&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,me[se].width,me[se].height,ke,we,me[se].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,nt,me[se].width,me[se].height,0,ke,we,me[se].data);for(let Ue=0;Ue<le.length;Ue++){let It=le[Ue].image[se].image;N?ve&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue+1,0,0,It.width,It.height,ke,we,It.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue+1,nt,It.width,It.height,0,ke,we,It.data)}}else{N?ve&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ke,we,me[se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,nt,ke,we,me[se]);for(let Ue=0;Ue<le.length;Ue++){let Qe=le[Ue];N?ve&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue+1,0,0,ke,we,Qe.image[se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue+1,nt,ke,we,Qe.image[se])}}}x(T)&&m(t.TEXTURE_CUBE_MAP),X.__version=re.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ae(R,T,Y,j,re,X){let Ie=r.convert(Y.format,Y.colorSpace),pe=r.convert(Y.type),Pe=y(Y.internalFormat,Ie,pe,Y.colorSpace),De=i.get(T),ce=i.get(Y);if(ce.__renderTarget=T,!De.__hasExternalTextures){let me=Math.max(1,T.width>>X),Be=Math.max(1,T.height>>X);re===t.TEXTURE_3D||re===t.TEXTURE_2D_ARRAY?n.texImage3D(re,X,Pe,me,Be,T.depth,0,Ie,pe,null):n.texImage2D(re,X,Pe,me,Be,0,Ie,pe,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),Ee(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,j,re,ce.__webglTexture,0,ut(T)):(re===t.TEXTURE_2D||re>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,j,re,ce.__webglTexture,X),n.bindFramebuffer(t.FRAMEBUFFER,null)}function xe(R,T,Y){if(t.bindRenderbuffer(t.RENDERBUFFER,R),T.depthBuffer){let j=T.depthTexture,re=j&&j.isDepthTexture?j.type:null,X=_(T.stencilBuffer,re),Ie=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=ut(T);Ee(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,pe,X,T.width,T.height):Y?t.renderbufferStorageMultisample(t.RENDERBUFFER,pe,X,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,X,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ie,t.RENDERBUFFER,R)}else{let j=T.textures;for(let re=0;re<j.length;re++){let X=j[re],Ie=r.convert(X.format,X.colorSpace),pe=r.convert(X.type),Pe=y(X.internalFormat,Ie,pe,X.colorSpace),De=ut(T);Y&&Ee(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,De,Pe,T.width,T.height):Ee(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,De,Pe,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Pe,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function fe(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(T.depthTexture);j.__renderTarget=T,(!j.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V(T.depthTexture,0);let re=j.__webglTexture,X=ut(T);if(T.depthTexture.format===ga)Ee(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0,X):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0);else if(T.depthTexture.format===Ca)Ee(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0,X):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ze(R){let T=i.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let j=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){let re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",re)};j.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=j}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let j=R.texture.mipmaps;j&&j.length>0?fe(T.__webglFramebuffer[0],R):fe(T.__webglFramebuffer,R)}else if(Y){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=t.createRenderbuffer(),xe(T.__webglDepthbuffer[j],R,!1);else{let re=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer[j];t.bindRenderbuffer(t.RENDERBUFFER,X),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,X)}}else{let j=R.texture.mipmaps;if(j&&j.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),xe(T.__webglDepthbuffer,R,!1);else{let re=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,X),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,X)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function je(R,T,Y){let j=i.get(R);T!==void 0&&ae(j.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Y!==void 0&&ze(R)}function L(R){let T=R.texture,Y=i.get(R),j=i.get(T);R.addEventListener("dispose",A);let re=R.textures,X=R.isWebGLCubeRenderTarget===!0,Ie=re.length>1;if(Ie||(j.__webglTexture===void 0&&(j.__webglTexture=t.createTexture()),j.__version=T.version,a.memory.textures++),X){Y.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[pe]=[];for(let Pe=0;Pe<T.mipmaps.length;Pe++)Y.__webglFramebuffer[pe][Pe]=t.createFramebuffer()}else Y.__webglFramebuffer[pe]=t.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let pe=0;pe<T.mipmaps.length;pe++)Y.__webglFramebuffer[pe]=t.createFramebuffer()}else Y.__webglFramebuffer=t.createFramebuffer();if(Ie)for(let pe=0,Pe=re.length;pe<Pe;pe++){let De=i.get(re[pe]);De.__webglTexture===void 0&&(De.__webglTexture=t.createTexture(),a.memory.textures++)}if(R.samples>0&&Ee(R)===!1){Y.__webglMultisampledFramebuffer=t.createFramebuffer(),Y.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let pe=0;pe<re.length;pe++){let Pe=re[pe];Y.__webglColorRenderbuffer[pe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Y.__webglColorRenderbuffer[pe]);let De=r.convert(Pe.format,Pe.colorSpace),ce=r.convert(Pe.type),me=y(Pe.internalFormat,De,ce,Pe.colorSpace,R.isXRRenderTarget===!0),Be=ut(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,Be,me,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,Y.__webglColorRenderbuffer[pe])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=t.createRenderbuffer(),xe(Y.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(X){n.bindTexture(t.TEXTURE_CUBE_MAP,j.__webglTexture),Me(t.TEXTURE_CUBE_MAP,T);for(let pe=0;pe<6;pe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Pe=0;Pe<T.mipmaps.length;Pe++)ae(Y.__webglFramebuffer[pe][Pe],R,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Pe);else ae(Y.__webglFramebuffer[pe],R,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);x(T)&&m(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ie){for(let pe=0,Pe=re.length;pe<Pe;pe++){let De=re[pe],ce=i.get(De),me=t.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(me,ce.__webglTexture),Me(me,De),ae(Y.__webglFramebuffer,R,De,t.COLOR_ATTACHMENT0+pe,me,0),x(De)&&m(me)}n.unbindTexture()}else{let pe=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pe=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(pe,j.__webglTexture),Me(pe,T),T.mipmaps&&T.mipmaps.length>0)for(let Pe=0;Pe<T.mipmaps.length;Pe++)ae(Y.__webglFramebuffer[Pe],R,T,t.COLOR_ATTACHMENT0,pe,Pe);else ae(Y.__webglFramebuffer,R,T,t.COLOR_ATTACHMENT0,pe,0);x(T)&&m(pe),n.unbindTexture()}R.depthBuffer&&ze(R)}function Je(R){let T=R.textures;for(let Y=0,j=T.length;Y<j;Y++){let re=T[Y];if(x(re)){let X=v(R),Ie=i.get(re).__webglTexture;n.bindTexture(X,Ie),m(X),n.unbindTexture()}}}let Ke=[],Ae=[];function Q(R){if(R.samples>0){if(Ee(R)===!1){let T=R.textures,Y=R.width,j=R.height,re=t.COLOR_BUFFER_BIT,X=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ie=i.get(R),pe=T.length>1;if(pe)for(let De=0;De<T.length;De++)n.bindFramebuffer(t.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ie.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let Pe=R.texture.mipmaps;Pe&&Pe.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let De=0;De<T.length;De++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(re|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(re|=t.STENCIL_BUFFER_BIT)),pe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ie.__webglColorRenderbuffer[De]);let ce=i.get(T[De]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ce,0)}t.blitFramebuffer(0,0,Y,j,0,0,Y,j,re,t.NEAREST),l===!0&&(Ke.length=0,Ae.length=0,Ke.push(t.COLOR_ATTACHMENT0+De),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ke.push(X),Ae.push(X),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ae)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ke))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),pe)for(let De=0;De<T.length;De++){n.bindFramebuffer(t.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.RENDERBUFFER,Ie.__webglColorRenderbuffer[De]);let ce=i.get(T[De]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ie.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.TEXTURE_2D,ce,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let T=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function ut(R){return Math.min(s.maxSamples,R.samples)}function Ee(R){let T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qe(R){let T=a.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function Ft(R,T){let Y=R.colorSpace,j=R.format,re=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==dr&&Y!==cs&&(dt.getTransfer(Y)===Mt?(j!==ni||re!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),T}function Fe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=P,this.setTexture3D=O,this.setTextureCube=H,this.rebindTextures=je,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Ee}function fw(t,e){function n(i,s=cs){let r,a=dt.getTransfer(s);if(i===Pi)return t.UNSIGNED_BYTE;if(i===Wc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Xc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Uf)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===zf)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lf)return t.BYTE;if(i===Df)return t.SHORT;if(i===Ta)return t.UNSIGNED_SHORT;if(i===Gc)return t.INT;if(i===Ys)return t.UNSIGNED_INT;if(i===gi)return t.FLOAT;if(i===Ea)return t.HALF_FLOAT;if(i===kf)return t.ALPHA;if(i===Nf)return t.RGB;if(i===ni)return t.RGBA;if(i===ga)return t.DEPTH_COMPONENT;if(i===Ca)return t.DEPTH_STENCIL;if(i===qc)return t.RED;if(i===Yc)return t.RED_INTEGER;if(i===Ff)return t.RG;if(i===Zc)return t.RG_INTEGER;if(i===$c)return t.RGBA_INTEGER;if(i===Go||i===Wo||i===Xo||i===qo)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jc||i===Kc||i===jc||i===Qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===eh||i===th||i===nh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===eh||i===th)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ih||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh||i===gh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ih)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ah)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ch)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ph)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xh||i===vh||i===yh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===xh)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_h||i===Mh||i===Sh||i===wh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===_h)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Aa?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var dw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pw=`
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

}`,rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new ko(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new hn({vertexShader:dw,fragmentShader:pw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ht(new Rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ad=class extends ns{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,f=null,d=null,c=null,p=null,g=typeof XRWebGLBinding<"u",x=new rd,m={},v=n.getContextAttributes(),y=null,_=null,M=[],E=[],A=new Ze,b=null,S=new rn;S.viewport=new Xt;let w=new rn;w.viewport=new Xt;let I=[S,w],D=new Lc,F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let B=M[Z];return B===void 0&&(B=new Ma,M[Z]=B),B.getTargetRaySpace()},this.getControllerGrip=function(Z){let B=M[Z];return B===void 0&&(B=new Ma,M[Z]=B),B.getGripSpace()},this.getHand=function(Z){let B=M[Z];return B===void 0&&(B=new Ma,M[Z]=B),B.getHandSpace()};function V(Z){let B=E.indexOf(Z.inputSource);if(B===-1)return;let ae=M[B];ae!==void 0&&(ae.update(Z.inputSource,Z.frame,h||a),ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function P(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",O);for(let Z=0;Z<M.length;Z++){let B=E[Z];B!==null&&(E[Z]=null,M[Z].disconnect(B))}F=null,z=null,x.reset();for(let Z in m)delete m[Z];e.setRenderTarget(y),c=null,d=null,f=null,s=null,_=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return d!==null?d:c},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,n)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",P),s.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,xe=null,fe=null;v.depth&&(fe=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ae=v.stencil?Ca:ga,xe=v.stencil?Aa:Ys);let ze={colorFormat:n.RGBA8,depthFormat:fe,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(ze),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new ti(d.textureWidth,d.textureHeight,{format:ni,type:Pi,depthTexture:new zo(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};c=new XRWebGLLayer(s,n,ae),s.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),_=new ti(c.framebufferWidth,c.framebufferHeight,{format:ni,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Se.setContext(s),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(Z){for(let B=0;B<Z.removed.length;B++){let ae=Z.removed[B],xe=E.indexOf(ae);xe>=0&&(E[xe]=null,M[xe].disconnect(ae))}for(let B=0;B<Z.added.length;B++){let ae=Z.added[B],xe=E.indexOf(ae);if(xe===-1){for(let ze=0;ze<M.length;ze++)if(ze>=E.length){E.push(ae),xe=ze;break}else if(E[ze]===null){E[ze]=ae,xe=ze;break}if(xe===-1)break}let fe=M[xe];fe&&fe.connect(ae)}}let H=new G,K=new G;function ee(Z,B,ae){H.setFromMatrixPosition(B.matrixWorld),K.setFromMatrixPosition(ae.matrixWorld);let xe=H.distanceTo(K),fe=B.projectionMatrix.elements,ze=ae.projectionMatrix.elements,je=fe[14]/(fe[10]-1),L=fe[14]/(fe[10]+1),Je=(fe[9]+1)/fe[5],Ke=(fe[9]-1)/fe[5],Ae=(fe[8]-1)/fe[0],Q=(ze[8]+1)/ze[0],ut=je*Ae,Ee=je*Q,qe=xe/(-Ae+Q),Ft=qe*-Ae;if(B.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ft),Z.translateZ(qe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),fe[10]===-1)Z.projectionMatrix.copy(B.projectionMatrix),Z.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let Fe=je+qe,R=L+qe,T=ut-Ft,Y=Ee+(xe-Ft),j=Je*L/R*Fe,re=Ke*L/R*Fe;Z.projectionMatrix.makePerspective(T,Y,j,re,Fe,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ie(Z,B){B===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(B.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let B=Z.near,ae=Z.far;x.texture!==null&&(x.depthNear>0&&(B=x.depthNear),x.depthFar>0&&(ae=x.depthFar)),D.near=w.near=S.near=B,D.far=w.far=S.far=ae,(F!==D.near||z!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,z=D.far),D.layers.mask=Z.layers.mask|6,S.layers.mask=D.layers.mask&3,w.layers.mask=D.layers.mask&5;let xe=Z.parent,fe=D.cameras;ie(D,xe);for(let ze=0;ze<fe.length;ze++)ie(fe[ze],xe);fe.length===2?ee(D,S,w):D.projectionMatrix.copy(S.projectionMatrix),Me(Z,D,xe)};function Me(Z,B,ae){ae===null?Z.matrix.copy(B.matrixWorld):(Z.matrix.copy(ae.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(B.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(B.projectionMatrix),Z.projectionMatrixInverse.copy(B.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=fc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&c===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(D)},this.getCameraTexture=function(Z){return m[Z]};let ge=null;function oe(Z,B){if(u=B.getViewerPose(h||a),p=B,u!==null){let ae=u.views;c!==null&&(e.setRenderTargetFramebuffer(_,c.framebuffer),e.setRenderTarget(_));let xe=!1;ae.length!==D.cameras.length&&(D.cameras.length=0,xe=!0);for(let L=0;L<ae.length;L++){let Je=ae[L],Ke=null;if(c!==null)Ke=c.getViewport(Je);else{let Q=f.getViewSubImage(d,Je);Ke=Q.viewport,L===0&&(e.setRenderTargetTextures(_,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(_))}let Ae=I[L];Ae===void 0&&(Ae=new rn,Ae.layers.enable(L),Ae.viewport=new Xt,I[L]=Ae),Ae.matrix.fromArray(Je.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Je.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),L===0&&(D.matrix.copy(Ae.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),xe===!0&&D.cameras.push(Ae)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=i.getBinding();let L=f.getDepthInformation(ae[0]);L&&L.isValid&&L.texture&&x.init(L,s.renderState)}if(fe&&fe.includes("camera-access")&&g){e.state.unbindTexture(),f=i.getBinding();for(let L=0;L<ae.length;L++){let Je=ae[L].camera;if(Je){let Ke=m[Je];Ke||(Ke=new ko,m[Je]=Ke);let Ae=f.getCameraImage(Je);Ke.sourceTexture=Ae}}}}for(let ae=0;ae<M.length;ae++){let xe=E[ae],fe=M[ae];xe!==null&&fe!==void 0&&fe.update(xe,B,h||a)}ge&&ge(Z,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),p=null}let Se=new b0;Se.setAnimationLoop(oe),this.setAnimationLoop=function(Z){ge=Z},this.dispose=function(){}}},Mr=new Ri,mw=new Et;function gw(t,e){function n(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Hf(t)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,v,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),f(x,m)):m.isMeshPhongMaterial?(r(x,m),u(x,m)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&c(x,m,_)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,v,y):m.isSpriteMaterial?h(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,n(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,n(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,n(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===un&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,n(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===un&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,n(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,n(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let v=e.get(m),y=v.envMap,_=v.envMapRotation;y&&(x.envMap.value=y,Mr.copy(_),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),x.envMapRotation.value.setFromMatrix4(mw.makeRotationFromEuler(Mr)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,n(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,v,y){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*v,x.scale.value=y*.5,m.map&&(x.map.value=m.map,n(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,n(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,n(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,n(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function u(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function c(x,m,v){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let v=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function xw(t,e,n,i){let s={},r={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;i.uniformBlockBinding(v,_)}function h(v,y){let _=s[v.id];_===void 0&&(p(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",x));let M=y.program;i.updateUBOMapping(v,M);let E=e.render.frame;r[v.id]!==E&&(d(v),r[v.id]=E)}function u(v){let y=f();v.__bindingPointIndex=y;let _=t.createBuffer(),M=v.__size,E=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,M,E),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,y,_),_}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=s[v.id],_=v.uniforms,M=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let E=0,A=_.length;E<A;E++){let b=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,w=b.length;S<w;S++){let I=b[S];if(c(I,E,S,M)===!0){let D=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],z=0;for(let V=0;V<F.length;V++){let P=F[V],O=g(P);typeof P=="number"||typeof P=="boolean"?(I.__data[0]=P,t.bufferSubData(t.UNIFORM_BUFFER,D+z,I.__data)):P.isMatrix3?(I.__data[0]=P.elements[0],I.__data[1]=P.elements[1],I.__data[2]=P.elements[2],I.__data[3]=0,I.__data[4]=P.elements[3],I.__data[5]=P.elements[4],I.__data[6]=P.elements[5],I.__data[7]=0,I.__data[8]=P.elements[6],I.__data[9]=P.elements[7],I.__data[10]=P.elements[8],I.__data[11]=0):(P.toArray(I.__data,z),z+=O.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,D,I.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function c(v,y,_,M){let E=v.value,A=y+"_"+_;if(M[A]===void 0)return typeof E=="number"||typeof E=="boolean"?M[A]=E:M[A]=E.clone(),!0;{let b=M[A];if(typeof E=="number"||typeof E=="boolean"){if(b!==E)return M[A]=E,!0}else if(b.equals(E)===!1)return b.copy(E),!0}return!1}function p(v){let y=v.uniforms,_=0,M=16;for(let A=0,b=y.length;A<b;A++){let S=Array.isArray(y[A])?y[A]:[y[A]];for(let w=0,I=S.length;w<I;w++){let D=S[w],F=Array.isArray(D.value)?D.value:[D.value];for(let z=0,V=F.length;z<V;z++){let P=F[z],O=g(P),H=_%M,K=H%O.boundary,ee=H+K;_+=K,ee!==0&&M-ee<O.storage&&(_+=M-ee),D.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=O.storage}}}let E=_%M;return E>0&&(_+=M-E),v.__size=_,v.__cache={},this}function g(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function x(v){let y=v.target;y.removeEventListener("dispose",x);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),t.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let v in s)t.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:h,dispose:m}}var Rh=class{constructor(e={}){let{canvas:n=Qm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let c;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=i.getContextAttributes().alpha}else c=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,v=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=sn;let E=0,A=0,b=null,S=-1,w=null,I=new Xt,D=new Xt,F=null,z=new $e(0),V=0,P=n.width,O=n.height,H=1,K=null,ee=null,ie=new Xt(0,0,P,O),Me=new Xt(0,0,P,O),ge=!1,oe=new Uo,Se=!1,Z=!1,B=new Et,ae=new G,xe=new Xt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function je(){return b===null?H:1}let L=i;function Je(C,W){return n.getContext(C,W)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",ve,!1),n.addEventListener("webglcontextrestored",Re,!1),n.addEventListener("webglcontextcreationerror",le,!1),L===null){let W="webgl2";if(L=Je(W,C),L===null)throw Je(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ke,Ae,Q,ut,Ee,qe,Ft,Fe,R,T,Y,j,re,X,Ie,pe,Pe,De,ce,me,Be,ke,we,nt;function N(){Ke=new zM(L),Ke.init(),ke=new fw(L,Ke),Ae=new bM(L,Ke,e,ke),Q=new hw(L,Ke),Ae.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),ut=new FM(L),Ee=new KS,qe=new uw(L,Ke,Q,Ee,Ae,ke,ut),Ft=new IM(_),Fe=new UM(_),R=new Wy(L),we=new AM(L,R),T=new kM(L,R,ut,we),Y=new BM(L,T,R,ut),ce=new OM(L,Ae,qe),pe=new RM(Ee),j=new JS(_,Ft,Fe,Ke,Ae,we,pe),re=new gw(_,Ee),X=new QS,Ie=new rw(Ke),De=new EM(_,Ft,Fe,Q,Y,c,l),Pe=new lw(_,Y,Ae),nt=new xw(L,ut,Ae,Q),me=new CM(L,Ke,ut),Be=new NM(L,Ke,ut),ut.programs=j.programs,_.capabilities=Ae,_.extensions=Ke,_.properties=Ee,_.renderLists=X,_.shadowMap=Pe,_.state=Q,_.info=ut}N();let ue=new ad(_,L);this.xr=ue,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=Ke.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ke.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(P,O,!1))},this.getSize=function(C){return C.set(P,O)},this.setSize=function(C,W,$=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=C,O=W,n.width=Math.floor(C*H),n.height=Math.floor(W*H),$===!0&&(n.style.width=C+"px",n.style.height=W+"px"),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(P*H,O*H).floor()},this.setDrawingBufferSize=function(C,W,$){P=C,O=W,H=$,n.width=Math.floor(C*$),n.height=Math.floor(W*$),this.setViewport(0,0,C,W)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(ie)},this.setViewport=function(C,W,$,J){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,W,$,J),Q.viewport(I.copy(ie).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(Me)},this.setScissor=function(C,W,$,J){C.isVector4?Me.set(C.x,C.y,C.z,C.w):Me.set(C,W,$,J),Q.scissor(D.copy(Me).multiplyScalar(H).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(C){Q.setScissorTest(ge=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){ee=C},this.getClearColor=function(C){return C.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,$=!0){let J=0;if(C){let q=!1;if(b!==null){let he=b.texture.format;q=he===$c||he===Zc||he===Yc}if(q){let he=b.texture.type,Te=he===Pi||he===Ys||he===Ta||he===Aa||he===Wc||he===Xc,Le=De.getClearColor(),be=De.getClearAlpha(),Ge=Le.r,Ye=Le.g,Oe=Le.b;Te?(p[0]=Ge,p[1]=Ye,p[2]=Oe,p[3]=be,L.clearBufferuiv(L.COLOR,0,p)):(g[0]=Ge,g[1]=Ye,g[2]=Oe,g[3]=be,L.clearBufferiv(L.COLOR,0,g))}else J|=L.COLOR_BUFFER_BIT}W&&(J|=L.DEPTH_BUFFER_BIT),$&&(J|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ve,!1),n.removeEventListener("webglcontextrestored",Re,!1),n.removeEventListener("webglcontextcreationerror",le,!1),De.dispose(),X.dispose(),Ie.dispose(),Ee.dispose(),Ft.dispose(),Fe.dispose(),Y.dispose(),we.dispose(),nt.dispose(),j.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Ti),ue.removeEventListener("sessionend",kp),rr.stop()};function ve(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=ut.autoReset,W=Pe.enabled,$=Pe.autoUpdate,J=Pe.needsUpdate,q=Pe.type;N(),ut.autoReset=C,Pe.enabled=W,Pe.autoUpdate=$,Pe.needsUpdate=J,Pe.type=q}function le(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function se(C){let W=C.target;W.removeEventListener("dispose",se),Ue(W)}function Ue(C){Qe(C),Ee.remove(C)}function Qe(C){let W=Ee.get(C).programs;W!==void 0&&(W.forEach(function($){j.releaseProgram($)}),C.isShaderMaterial&&j.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,$,J,q,he){W===null&&(W=fe);let Te=q.isMesh&&q.matrixWorld.determinant()<0,Le=ny(C,W,$,J,q);Q.setMaterial(J,Te);let be=$.index,Ge=1;if(J.wireframe===!0){if(be=T.getWireframeAttribute($),be===void 0)return;Ge=2}let Ye=$.drawRange,Oe=$.attributes.position,lt=Ye.start*Ge,wt=(Ye.start+Ye.count)*Ge;he!==null&&(lt=Math.max(lt,he.start*Ge),wt=Math.min(wt,(he.start+he.count)*Ge)),be!==null?(lt=Math.max(lt,0),wt=Math.min(wt,be.count)):Oe!=null&&(lt=Math.max(lt,0),wt=Math.min(wt,Oe.count));let Wt=wt-lt;if(Wt<0||Wt===1/0)return;we.setup(q,J,Le,$,be);let Lt,bt=me;if(be!==null&&(Lt=R.get(be),bt=Be,bt.setIndex(Lt)),q.isMesh)J.wireframe===!0?(Q.setLineWidth(J.wireframeLinewidth*je()),bt.setMode(L.LINES)):bt.setMode(L.TRIANGLES);else if(q.isLine){let Ve=J.linewidth;Ve===void 0&&(Ve=1),Q.setLineWidth(Ve*je()),q.isLineSegments?bt.setMode(L.LINES):q.isLineLoop?bt.setMode(L.LINE_LOOP):bt.setMode(L.LINE_STRIP)}else q.isPoints?bt.setMode(L.POINTS):q.isSprite&&bt.setMode(L.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)xa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))bt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ve=q._multiDrawStarts,Ot=q._multiDrawCounts,mt=q._multiDrawCount,Hn=be?R.get(be).bytesPerElement:1,Kr=Ee.get(J).currentProgram.getUniforms();for(let Gn=0;Gn<mt;Gn++)Kr.setValue(L,"_gl_DrawID",Gn),bt.render(Ve[Gn]/Hn,Ot[Gn])}else if(q.isInstancedMesh)bt.renderInstances(lt,Wt,q.count);else if($.isInstancedBufferGeometry){let Ve=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ot=Math.min($.instanceCount,Ve);bt.renderInstances(lt,Wt,Ot)}else bt.render(lt,Wt)};function It(C,W,$){C.transparent===!0&&C.side===zt&&C.forceSinglePass===!1?(C.side=un,C.needsUpdate=!0,zl(C,W,$),C.side=pi,C.needsUpdate=!0,zl(C,W,$),C.side=zt):zl(C,W,$)}this.compile=function(C,W,$=null){$===null&&($=C),m=Ie.get($),m.init(W),y.push(m),$.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),C!==$&&C.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();let J=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let he=q.material;if(he)if(Array.isArray(he))for(let Te=0;Te<he.length;Te++){let Le=he[Te];It(Le,$,q),J.add(Le)}else It(he,$,q),J.add(he)}),m=y.pop(),J},this.compileAsync=function(C,W,$=null){let J=this.compile(C,W,$);return new Promise(q=>{function he(){if(J.forEach(function(Te){Ee.get(Te).currentProgram.isReady()&&J.delete(Te)}),J.size===0){q(C);return}setTimeout(he,10)}Ke.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let yt=null;function Zi(C){yt&&yt(C)}function Ti(){rr.stop()}function kp(){rr.start()}let rr=new b0;rr.setAnimationLoop(Zi),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(C){yt=C,ue.setAnimationLoop(C),C===null?rr.stop():rr.start()},ue.addEventListener("sessionstart",Ti),ue.addEventListener("sessionend",kp),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(W),W=ue.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,W,b),m=Ie.get(C,y.length),m.init(W),y.push(m),B.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),oe.setFromProjectionMatrix(B,di,W.reversedDepth),Z=this.localClippingEnabled,Se=pe.init(this.clippingPlanes,Z),x=X.get(C,v.length),x.init(),v.push(x),ue.enabled===!0&&ue.isPresenting===!0){let he=_.xr.getDepthSensingMesh();he!==null&&Xu(he,W,-1/0,_.sortObjects)}Xu(C,W,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(K,ee),ze=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ze&&De.addToRenderList(x,C),this.info.render.frame++,Se===!0&&pe.beginShadows();let $=m.state.shadowsArray;Pe.render($,C,W),Se===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=x.opaque,q=x.transmissive;if(m.setupLights(),W.isArrayCamera){let he=W.cameras;if(q.length>0)for(let Te=0,Le=he.length;Te<Le;Te++){let be=he[Te];Fp(J,q,C,be)}ze&&De.render(C);for(let Te=0,Le=he.length;Te<Le;Te++){let be=he[Te];Np(x,C,be,be.viewport)}}else q.length>0&&Fp(J,q,C,W),ze&&De.render(C),Np(x,C,W);b!==null&&A===0&&(qe.updateMultisampleRenderTarget(b),qe.updateRenderTargetMipmap(b)),C.isScene===!0&&C.onAfterRender(_,C,W),we.resetDefaultState(),S=-1,w=null,y.pop(),y.length>0?(m=y[y.length-1],Se===!0&&pe.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?x=v[v.length-1]:x=null};function Xu(C,W,$,J){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||oe.intersectsSprite(C)){J&&xe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(B);let Te=Y.update(C),Le=C.material;Le.visible&&x.push(C,Te,Le,$,xe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||oe.intersectsObject(C))){let Te=Y.update(C),Le=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),xe.copy(C.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),xe.copy(Te.boundingSphere.center)),xe.applyMatrix4(C.matrixWorld).applyMatrix4(B)),Array.isArray(Le)){let be=Te.groups;for(let Ge=0,Ye=be.length;Ge<Ye;Ge++){let Oe=be[Ge],lt=Le[Oe.materialIndex];lt&&lt.visible&&x.push(C,Te,lt,$,xe.z,Oe)}}else Le.visible&&x.push(C,Te,Le,$,xe.z,null)}}let he=C.children;for(let Te=0,Le=he.length;Te<Le;Te++)Xu(he[Te],W,$,J)}function Np(C,W,$,J){let q=C.opaque,he=C.transmissive,Te=C.transparent;m.setupLightsView($),Se===!0&&pe.setGlobalState(_.clippingPlanes,$),J&&Q.viewport(I.copy(J)),q.length>0&&Ul(q,W,$),he.length>0&&Ul(he,W,$),Te.length>0&&Ul(Te,W,$),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Fp(C,W,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new ti(1,1,{generateMipmaps:!0,type:Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float")?Ea:Pi,minFilter:qs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let he=m.state.transmissionRenderTarget[J.id],Te=J.viewport||I;he.setSize(Te.z*_.transmissionResolutionScale,Te.w*_.transmissionResolutionScale);let Le=_.getRenderTarget(),be=_.getActiveCubeFace(),Ge=_.getActiveMipmapLevel();_.setRenderTarget(he),_.getClearColor(z),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),ze&&De.render($);let Ye=_.toneMapping;_.toneMapping=ls;let Oe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),Se===!0&&pe.setGlobalState(_.clippingPlanes,J),Ul(C,$,J),qe.updateMultisampleRenderTarget(he),qe.updateRenderTargetMipmap(he),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let wt=0,Wt=W.length;wt<Wt;wt++){let Lt=W[wt],bt=Lt.object,Ve=Lt.geometry,Ot=Lt.material,mt=Lt.group;if(Ot.side===zt&&bt.layers.test(J.layers)){let Hn=Ot.side;Ot.side=un,Ot.needsUpdate=!0,Op(bt,$,J,Ve,Ot,mt),Ot.side=Hn,Ot.needsUpdate=!0,lt=!0}}lt===!0&&(qe.updateMultisampleRenderTarget(he),qe.updateRenderTargetMipmap(he))}_.setRenderTarget(Le,be,Ge),_.setClearColor(z,V),Oe!==void 0&&(J.viewport=Oe),_.toneMapping=Ye}function Ul(C,W,$){let J=W.isScene===!0?W.overrideMaterial:null;for(let q=0,he=C.length;q<he;q++){let Te=C[q],Le=Te.object,be=Te.geometry,Ge=Te.group,Ye=Te.material;Ye.allowOverride===!0&&J!==null&&(Ye=J),Le.layers.test($.layers)&&Op(Le,W,$,be,Ye,Ge)}}function Op(C,W,$,J,q,he){C.onBeforeRender(_,W,$,J,q,he),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(_,W,$,J,C,he),q.transparent===!0&&q.side===zt&&q.forceSinglePass===!1?(q.side=un,q.needsUpdate=!0,_.renderBufferDirect($,W,J,q,C,he),q.side=pi,q.needsUpdate=!0,_.renderBufferDirect($,W,J,q,C,he),q.side=zt):_.renderBufferDirect($,W,J,q,C,he),C.onAfterRender(_,W,$,J,q,he)}function zl(C,W,$){W.isScene!==!0&&(W=fe);let J=Ee.get(C),q=m.state.lights,he=m.state.shadowsArray,Te=q.state.version,Le=j.getParameters(C,q.state,he,W,$),be=j.getProgramCacheKey(Le),Ge=J.programs;J.environment=C.isMeshStandardMaterial?W.environment:null,J.fog=W.fog,J.envMap=(C.isMeshStandardMaterial?Fe:Ft).get(C.envMap||J.environment),J.envMapRotation=J.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,Ge===void 0&&(C.addEventListener("dispose",se),Ge=new Map,J.programs=Ge);let Ye=Ge.get(be);if(Ye!==void 0){if(J.currentProgram===Ye&&J.lightsStateVersion===Te)return Vp(C,Le),Ye}else Le.uniforms=j.getUniforms(C),C.onBeforeCompile(Le,_),Ye=j.acquireProgram(Le,be),Ge.set(be,Ye),J.uniforms=Le.uniforms;let Oe=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Oe.clippingPlanes=pe.uniform),Vp(C,Le),J.needsLights=sy(C),J.lightsStateVersion=Te,J.needsLights&&(Oe.ambientLightColor.value=q.state.ambient,Oe.lightProbe.value=q.state.probe,Oe.directionalLights.value=q.state.directional,Oe.directionalLightShadows.value=q.state.directionalShadow,Oe.spotLights.value=q.state.spot,Oe.spotLightShadows.value=q.state.spotShadow,Oe.rectAreaLights.value=q.state.rectArea,Oe.ltc_1.value=q.state.rectAreaLTC1,Oe.ltc_2.value=q.state.rectAreaLTC2,Oe.pointLights.value=q.state.point,Oe.pointLightShadows.value=q.state.pointShadow,Oe.hemisphereLights.value=q.state.hemi,Oe.directionalShadowMap.value=q.state.directionalShadowMap,Oe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Oe.spotShadowMap.value=q.state.spotShadowMap,Oe.spotLightMatrix.value=q.state.spotLightMatrix,Oe.spotLightMap.value=q.state.spotLightMap,Oe.pointShadowMap.value=q.state.pointShadowMap,Oe.pointShadowMatrix.value=q.state.pointShadowMatrix),J.currentProgram=Ye,J.uniformsList=null,Ye}function Bp(C){if(C.uniformsList===null){let W=C.currentProgram.getUniforms();C.uniformsList=Ia.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function Vp(C,W){let $=Ee.get(C);$.outputColorSpace=W.outputColorSpace,$.batching=W.batching,$.batchingColor=W.batchingColor,$.instancing=W.instancing,$.instancingColor=W.instancingColor,$.instancingMorph=W.instancingMorph,$.skinning=W.skinning,$.morphTargets=W.morphTargets,$.morphNormals=W.morphNormals,$.morphColors=W.morphColors,$.morphTargetsCount=W.morphTargetsCount,$.numClippingPlanes=W.numClippingPlanes,$.numIntersection=W.numClipIntersection,$.vertexAlphas=W.vertexAlphas,$.vertexTangents=W.vertexTangents,$.toneMapping=W.toneMapping}function ny(C,W,$,J,q){W.isScene!==!0&&(W=fe),qe.resetTextureUnits();let he=W.fog,Te=J.isMeshStandardMaterial?W.environment:null,Le=b===null?_.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:dr,be=(J.isMeshStandardMaterial?Fe:Ft).get(J.envMap||Te),Ge=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ye=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Oe=!!$.morphAttributes.position,lt=!!$.morphAttributes.normal,wt=!!$.morphAttributes.color,Wt=ls;J.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Wt=_.toneMapping);let Lt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,bt=Lt!==void 0?Lt.length:0,Ve=Ee.get(J),Ot=m.state.lights;if(Se===!0&&(Z===!0||C!==w)){let En=C===w&&J.id===S;pe.setState(J,C,En)}let mt=!1;J.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Ot.state.version||Ve.outputColorSpace!==Le||q.isBatchedMesh&&Ve.batching===!1||!q.isBatchedMesh&&Ve.batching===!0||q.isBatchedMesh&&Ve.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ve.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ve.instancing===!1||!q.isInstancedMesh&&Ve.instancing===!0||q.isSkinnedMesh&&Ve.skinning===!1||!q.isSkinnedMesh&&Ve.skinning===!0||q.isInstancedMesh&&Ve.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ve.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ve.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ve.instancingMorph===!1&&q.morphTexture!==null||Ve.envMap!==be||J.fog===!0&&Ve.fog!==he||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==pe.numPlanes||Ve.numIntersection!==pe.numIntersection)||Ve.vertexAlphas!==Ge||Ve.vertexTangents!==Ye||Ve.morphTargets!==Oe||Ve.morphNormals!==lt||Ve.morphColors!==wt||Ve.toneMapping!==Wt||Ve.morphTargetsCount!==bt)&&(mt=!0):(mt=!0,Ve.__version=J.version);let Hn=Ve.currentProgram;mt===!0&&(Hn=zl(J,W,q));let Kr=!1,Gn=!1,ho=!1,Bt=Hn.getUniforms(),Kn=Ve.uniforms;if(Q.useProgram(Hn.program)&&(Kr=!0,Gn=!0,ho=!0),J.id!==S&&(S=J.id,Gn=!0),Kr||w!==C){Q.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Bt.setValue(L,"projectionMatrix",C.projectionMatrix),Bt.setValue(L,"viewMatrix",C.matrixWorldInverse);let Ln=Bt.map.cameraPosition;Ln!==void 0&&Ln.setValue(L,ae.setFromMatrixPosition(C.matrixWorld)),Ae.logarithmicDepthBuffer&&Bt.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Bt.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,Gn=!0,ho=!0)}if(q.isSkinnedMesh){Bt.setOptional(L,q,"bindMatrix"),Bt.setOptional(L,q,"bindMatrixInverse");let En=q.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Bt.setValue(L,"boneTexture",En.boneTexture,qe))}q.isBatchedMesh&&(Bt.setOptional(L,q,"batchingTexture"),Bt.setValue(L,"batchingTexture",q._matricesTexture,qe),Bt.setOptional(L,q,"batchingIdTexture"),Bt.setValue(L,"batchingIdTexture",q._indirectTexture,qe),Bt.setOptional(L,q,"batchingColorTexture"),q._colorsTexture!==null&&Bt.setValue(L,"batchingColorTexture",q._colorsTexture,qe));let jn=$.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&ce.update(q,$,Hn),(Gn||Ve.receiveShadow!==q.receiveShadow)&&(Ve.receiveShadow=q.receiveShadow,Bt.setValue(L,"receiveShadow",q.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Kn.envMap.value=be,Kn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&W.environment!==null&&(Kn.envMapIntensity.value=W.environmentIntensity),Gn&&(Bt.setValue(L,"toneMappingExposure",_.toneMappingExposure),Ve.needsLights&&iy(Kn,ho),he&&J.fog===!0&&re.refreshFogUniforms(Kn,he),re.refreshMaterialUniforms(Kn,J,H,O,m.state.transmissionRenderTarget[C.id]),Ia.upload(L,Bp(Ve),Kn,qe)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ia.upload(L,Bp(Ve),Kn,qe),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Bt.setValue(L,"center",q.center),Bt.setValue(L,"modelViewMatrix",q.modelViewMatrix),Bt.setValue(L,"normalMatrix",q.normalMatrix),Bt.setValue(L,"modelMatrix",q.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let En=J.uniformsGroups;for(let Ln=0,qu=En.length;Ln<qu;Ln++){let ar=En[Ln];nt.update(ar,Hn),nt.bind(ar,Hn)}}return Hn}function iy(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function sy(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(C,W,$){let J=Ee.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ee.get(C.texture).__webglTexture=W,Ee.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:$,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){let $=Ee.get(C);$.__webglFramebuffer=W,$.__useDefaultFramebuffer=W===void 0};let ry=L.createFramebuffer();this.setRenderTarget=function(C,W=0,$=0){b=C,E=W,A=$;let J=!0,q=null,he=!1,Te=!1;if(C){let be=Ee.get(C);if(be.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(L.FRAMEBUFFER,null),J=!1;else if(be.__webglFramebuffer===void 0)qe.setupRenderTarget(C);else if(be.__hasExternalTextures)qe.rebindTextures(C,Ee.get(C.texture).__webglTexture,Ee.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Oe=C.depthTexture;if(be.__boundDepthTexture!==Oe){if(Oe!==null&&Ee.has(Oe)&&(C.width!==Oe.image.width||C.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(C)}}let Ge=C.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Te=!0);let Ye=Ee.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[W])?q=Ye[W][$]:q=Ye[W],he=!0):C.samples>0&&qe.useMultisampledRTT(C)===!1?q=Ee.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?q=Ye[$]:q=Ye,I.copy(C.viewport),D.copy(C.scissor),F=C.scissorTest}else I.copy(ie).multiplyScalar(H).floor(),D.copy(Me).multiplyScalar(H).floor(),F=ge;if($!==0&&(q=ry),Q.bindFramebuffer(L.FRAMEBUFFER,q)&&J&&Q.drawBuffers(C,q),Q.viewport(I),Q.scissor(D),Q.setScissorTest(F),he){let be=Ee.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+W,be.__webglTexture,$)}else if(Te){let be=W;for(let Ge=0;Ge<C.textures.length;Ge++){let Ye=Ee.get(C.textures[Ge]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ge,Ye.__webglTexture,$,be)}}else if(C!==null&&$!==0){let be=Ee.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,be.__webglTexture,$)}S=-1},this.readRenderTargetPixels=function(C,W,$,J,q,he,Te,Le=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Te!==void 0&&(be=be[Te]),be){Q.bindFramebuffer(L.FRAMEBUFFER,be);try{let Ge=C.textures[Le],Ye=Ge.format,Oe=Ge.type;if(!Ae.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-J&&$>=0&&$<=C.height-q&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Le),L.readPixels(W,$,J,q,ke.convert(Ye),ke.convert(Oe),he))}finally{let Ge=b!==null?Ee.get(b).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(C,W,$,J,q,he,Te,Le=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Te!==void 0&&(be=be[Te]),be)if(W>=0&&W<=C.width-J&&$>=0&&$<=C.height-q){Q.bindFramebuffer(L.FRAMEBUFFER,be);let Ge=C.textures[Le],Ye=Ge.format,Oe=Ge.type;if(!Ae.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,lt),L.bufferData(L.PIXEL_PACK_BUFFER,he.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Le),L.readPixels(W,$,J,q,ke.convert(Ye),ke.convert(Oe),0);let wt=b!==null?Ee.get(b).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,wt);let Wt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await e0(L,Wt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,lt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,he),L.deleteBuffer(lt),L.deleteSync(Wt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,$=0){let J=Math.pow(2,-$),q=Math.floor(C.image.width*J),he=Math.floor(C.image.height*J),Te=W!==null?W.x:0,Le=W!==null?W.y:0;qe.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,$,0,0,Te,Le,q,he),Q.unbindTexture()};let ay=L.createFramebuffer(),oy=L.createFramebuffer();this.copyTextureToTexture=function(C,W,$=null,J=null,q=0,he=null){he===null&&(q!==0?(xa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=q,q=0):he=0);let Te,Le,be,Ge,Ye,Oe,lt,wt,Wt,Lt=C.isCompressedTexture?C.mipmaps[he]:C.image;if($!==null)Te=$.max.x-$.min.x,Le=$.max.y-$.min.y,be=$.isBox3?$.max.z-$.min.z:1,Ge=$.min.x,Ye=$.min.y,Oe=$.isBox3?$.min.z:0;else{let jn=Math.pow(2,-q);Te=Math.floor(Lt.width*jn),Le=Math.floor(Lt.height*jn),C.isDataArrayTexture?be=Lt.depth:C.isData3DTexture?be=Math.floor(Lt.depth*jn):be=1,Ge=0,Ye=0,Oe=0}J!==null?(lt=J.x,wt=J.y,Wt=J.z):(lt=0,wt=0,Wt=0);let bt=ke.convert(W.format),Ve=ke.convert(W.type),Ot;W.isData3DTexture?(qe.setTexture3D(W,0),Ot=L.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(qe.setTexture2DArray(W,0),Ot=L.TEXTURE_2D_ARRAY):(qe.setTexture2D(W,0),Ot=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);let mt=L.getParameter(L.UNPACK_ROW_LENGTH),Hn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Kr=L.getParameter(L.UNPACK_SKIP_PIXELS),Gn=L.getParameter(L.UNPACK_SKIP_ROWS),ho=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Lt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Lt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ge),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ye),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Oe);let Bt=C.isDataArrayTexture||C.isData3DTexture,Kn=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){let jn=Ee.get(C),En=Ee.get(W),Ln=Ee.get(jn.__renderTarget),qu=Ee.get(En.__renderTarget);Q.bindFramebuffer(L.READ_FRAMEBUFFER,Ln.__webglFramebuffer),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,qu.__webglFramebuffer);for(let ar=0;ar<be;ar++)Bt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.get(C).__webglTexture,q,Oe+ar),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.get(W).__webglTexture,he,Wt+ar)),L.blitFramebuffer(Ge,Ye,Te,Le,lt,wt,Te,Le,L.DEPTH_BUFFER_BIT,L.NEAREST);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||Ee.has(C)){let jn=Ee.get(C),En=Ee.get(W);Q.bindFramebuffer(L.READ_FRAMEBUFFER,ay),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,oy);for(let Ln=0;Ln<be;Ln++)Bt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,jn.__webglTexture,q,Oe+Ln):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,jn.__webglTexture,q),Kn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,En.__webglTexture,he,Wt+Ln):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,En.__webglTexture,he),q!==0?L.blitFramebuffer(Ge,Ye,Te,Le,lt,wt,Te,Le,L.COLOR_BUFFER_BIT,L.NEAREST):Kn?L.copyTexSubImage3D(Ot,he,lt,wt,Wt+Ln,Ge,Ye,Te,Le):L.copyTexSubImage2D(Ot,he,lt,wt,Ge,Ye,Te,Le);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Kn?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Ot,he,lt,wt,Wt,Te,Le,be,bt,Ve,Lt.data):W.isCompressedArrayTexture?L.compressedTexSubImage3D(Ot,he,lt,wt,Wt,Te,Le,be,bt,Lt.data):L.texSubImage3D(Ot,he,lt,wt,Wt,Te,Le,be,bt,Ve,Lt):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,he,lt,wt,Te,Le,bt,Ve,Lt.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,he,lt,wt,Lt.width,Lt.height,bt,Lt.data):L.texSubImage2D(L.TEXTURE_2D,he,lt,wt,Te,Le,bt,Ve,Lt);L.pixelStorei(L.UNPACK_ROW_LENGTH,mt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Hn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Kr),L.pixelStorei(L.UNPACK_SKIP_ROWS,Gn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ho),he===0&&W.generateMipmaps&&L.generateMipmap(Ot),Q.unbindTexture()},this.initRenderTarget=function(C){Ee.get(C).__webglFramebuffer===void 0&&qe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?qe.setTextureCube(C,0):C.isData3DTexture?qe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?qe.setTexture2DArray(C,0):qe.setTexture2D(C,0),Q.unbindTexture()},this.resetState=function(){E=0,A=0,b=null,Q.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),n.unpackColorSpace=dt._getUnpackColorSpace()}};var te=G,ne=(t,e,n)=>Math.max(e,Math.min(t,n)),La=(t,e)=>(t%e+e)%e,hs=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),ii=Math.PI*2,qt=480,Ph=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i);var Pt=140,pt=qt-Pt,At=8,Lh=20,Da=Math.PI*Pt/2,_n=2*pt+Da,si=4*_n,Tr=Math.PI*At/2;function ct(t,e){let n=Math.abs(t)-pt,i=Math.abs(e)-pt;return Pt-(n<=0||i<=0?Math.max(n,i):Math.sqrt(n*n+i*i))}function vi(t,e){if(Math.abs(t)>pt&&Math.abs(e)>pt){let n=Math.atan2(t-Math.sign(t)*pt,Math.sign(e)*pt-e),i=n<0?n+Math.PI*2:n,s=Math.floor(i*2/Math.PI)%4;return s*_n+2*pt+(i-s*Math.PI/2)*Pt}return Math.abs(t)>Math.abs(e)?t>0?_n+pt+e:3*_n+pt-e:e>0?2*_n+pt-t:pt+t}function Gt(t){let e=La(t,si),n=Math.floor(e/_n),i=e-n*_n,s=i>=2*pt,r=Math.PI/2*n,a=Math.sin(r),o=Math.cos(r),l=r+(s?(i-2*pt)/Pt:0),h=-Math.sin(l),u=Math.cos(l),f=s?pt:i-pt;return{x:f*o+pt*a-h*Pt,z:f*a-pt*o-u*Pt,dx:h,dz:u,bend:s,q:n}}function ld(t){let e=ne(t/At,0,Math.PI/2),n=Math.sin(e),i=Math.cos(e);return{inset:At*(1-n),y:At*(1-i)+Math.max(t-Tr,0),s:n,c:i}}function D0(t,e,n=0){let i=Gt(t),s=ld(e);return new te(i.x+(s.inset+n*s.s)*i.dx,s.y+n*s.c,i.z+(s.inset+n*s.s)*i.dz)}function Dh(t){let e=ne(At-t,0,At);return At-Math.sqrt(Math.max(0,At*At-e*e))}function U0(t,e){let n=ct(t.x,t.z);if(n>=e)return;let i=Gt(vi(t.x,t.z));t.x+=i.dx*(e-n),t.z+=i.dz*(e-n)}var Ib=[qt-At-15,70-pt,.34];var Un=17,yi=16,cd=74,Db=[0,yi,2*yi],Di={inner:186,outer:300},fs=Di.inner-cd,en={x0:-84,x1:-30,near:212,far:274},Er=24,z0=[],Ar=0,k0=0;var Cr=[],hd=[],us=(t,e,n)=>{for(let i=0;i<t;i++)[e,n]=[-n,e];return[e,n]};function vw(t,e,n,i,s,r,a,o){let l=-s,h=i,u=cd,f={id:t,dx:i,dz:s,nx:l,nz:h,span:u,low:Math.min(r,a),high:Math.max(r,a),...o,s:(m,v)=>(m-e)*i+(v-n)*s,w:(m,v)=>(m-e)*l+(v-n)*h,point:(m,v=0,y=0)=>new te(e+i*m+l*v,y,n+s*m+h*v),heightAt:m=>{let v=ne(m/u,0,1);return r+(a-r)*v*v*(3-2*v)}},d=f.point(0),c=f.point(u),p=Math.abs(l)*Un,g=Math.abs(h)*Un,x={road:f,code:"RAMP",h:r,end:a,axis:"d",a:0,b:u,solid:!0,x0:Math.min(d.x,c.x)-p,x1:Math.max(d.x,c.x)+p,z0:Math.min(d.z,c.z)-g,z1:Math.max(d.z,c.z)+g,contains(m,v){if(m<this.x0-1e-4||m>this.x1+1e-4||v<this.z0-1e-4||v>this.z1+1e-4)return!1;let y=f.s(m,v);return y>=-1e-5&&y<=u+1e-5&&Math.abs(f.w(m,v))<=Un+1e-5},height:(m,v)=>f.heightAt(f.s(m,v)),up(m,v){let y=ne(f.s(m,v)/u,0,1),_=(r-a)*6*y*(1-y)/u;return new te(i*_,1,s*_).normalize()},separation(m,v,y){let _=f.w(m,v),M=Math.sign(_);return Math.abs(_)>Un?[l*M,h*M,Un-M*f.w(y.x,y.z)]:[0,0,0]},point(m,v,y=0){let _=f.point(v,m);return _.y=f.heightAt(v)+y,_}};return f.parts=[x],hd.push(x),Cr.push(f),f}var Ua=["N","E","S","W"];for(let t=0;t<4;t++){let e=(s,r,a,o,l)=>{let[h,u]=us(t,s,r),[f,d]=us(t,0,1);return vw(Cr.length+1,h,u,f,d,a,o,{side:t,...l})},{inner:n,outer:i}=Di;for(let s of[-110,110])e(s,-i-cd,0,yi,{kind:"climb",label:"\u767B\u53F0\u5761 "+Ua[t],sign:"LIFT   /   "+Ua[t]+(s<0?"1":"2")});e(0,-n,yi,2*yi,{kind:"bridge",label:"\u738B\u5EA7\u5F15\u6865 "+Ua[t],sign:"CROWN   /   "+Ua[t]}),e(60,-n,yi,0,{kind:"drop",label:"\u5185\u5EAD\u5761 "+Ua[t],sign:"COURT   /   "+Ua[t]})}var br=Cr.flatMap(t=>[1,-1].map(e=>{let n=e===1?0:t.span,i=t.point(n),s=t.heightAt(n);return{road:t,dir:e,x:i.x,z:i.z,y:s,fx:e*t.dx,fz:e*t.dz,up:s===t.low}}));function Rr(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var ds=["\u8F66\u961F\u6218","\u5355\u8F66\u7A81\u56F4","\u81EA\u7531\u751F\u5B58"],N0=["#ff521e","#19eaff","#f141a9","#a77bff"],F0=["YOU","NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX","SOL","IVY","RUNE","ZEN"],ps=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df","#ffe07a","#7dffb0","#b88cff","#ff9b5c"];function O0(t,e){let n=Rr(e*43367+45);if(t===1){let i=n()<.5?1:-1,s=(n()<.5?1:-1)*(74+n()*36),r=[[-146*i,s,i*Math.PI/2]],a=[];for(let o of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(o)<20&&Math.abs(l)>122||Math.hypot(o+146*i,l-s)<57||a.push([o,l]);for(;r.length<5;){let o=Math.floor(n()*a.length),[l,h]=a.splice(o,1)[0],u=Math.atan2(-78*i-l,h-s);Math.abs(l)>136&&Math.abs(h)===43&&(u=-Math.sign(l)*Math.PI/2),r.push([l,h,u])}return r}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var B0=(t,e)=>t===1?+(e>0):t>=2?e:Math.floor(e/4);var zn=[];function W0(t,e,n,i,s,r,a=!0){let o={code:t,x0:e,x1:n,z0:i,z1:s,h:r,end:r,axis:"",solid:a,contains(l,h){return l>=e-1e-5&&l<=n+1e-5&&h>=i-1e-5&&h<=s+1e-5},height:()=>r,up:()=>new te(0,1,0)};return zn.push(o),o}var yw=W0("BASE",-qt,qt,-qt,qt,0,!1);function Uh(t,e,n,i,s,r,a){let o=us(e,n,s),l=us(e,i,r),h=W0(t,Math.min(o[0],l[0]),Math.max(o[0],l[0]),Math.min(o[1],l[1]),Math.max(o[1],l[1]),a);return h.side=e,h}function X0(t,e,[n,i,s,r],[a,o,l,h],u){return[Uh(t,e,n,a,s,r,u),Uh(t,e,o,i,s,r,u),Uh(t,e,a,o,s,l,u),Uh(t,e,a,o,h,r,u)]}var _w=[];for(let t=0;t<4;t++){let{inner:e,outer:n}=Di,i=t%2===0?n:e;_w.push(...X0("TERRACE",t,[-i,i,-n,-e],[en.x0,en.x1,-en.far,-en.near],yi))}var Ob=X0("CROWN",0,[-fs,fs,-fs,fs],[-Er,Er,-Er,Er],2*yi);zn.push(...hd);function zh(t,e,n){let i=null,s=-1/0;for(let r of zn){if(t<r.x0-1e-4||t>r.x1+1e-4||e<r.z0-1e-4||e>r.z1+1e-4||!r.contains(t,e))continue;let a=r.height(t,e);a<=n+1e-5&&a>s&&(i=r,s=a)}return i||yw}var q0=Math.PI/2,ud=(t,e,n)=>{let[i,s]=us(t,e,n);return[i,s,q0+t*Math.PI/2,0]},V0=[0,1,2,3].flatMap(t=>[ud(t,-220,-418),ud(t,170,-418),ud(t,-100,-60)]);function H0(t){return[0,1,2,3].map(e=>{let[n,i]=us(t,-e*3,-418+(e-1.5)*12);return[n,i,q0+t*Math.PI/2,0]})}function G0(t,e){for(let n=t.length-1;n>0;n--){let i=Math.floor(e()*(n+1));[t[n],t[i]]=[t[i],t[n]]}return t}function Y0(t,e){let n=Rr(e*43367+45),i=G0([0,1,2,3],n);if(t===0)return i.flatMap(H0);let s=G0(V0.map(r=>[...r]),n);if(t===1){let r=i[0],a=V0.filter((o,l)=>Math.floor(l/3)!==r);return[[...a[Math.floor(n()*a.length)]],...H0(r)]}return s}var{sign:Mw,sin:kh,cos:Nh,atan2:fd,max:Fh,sqrt:Z0}=Math,dd=40;function $0(t){let e=t.bank,n=Gt(e.s),i=ld(e.l);e.dx=n.dx,e.dz=n.dz,e.tx=n.dz*e.dir,e.tz=-n.dx*e.dir,e.bend=n.bend,e.roll=i.s,e.up=i.c,e.inset=i.inset;let s=Z0(Fh(0,t.speed*t.speed-e.climb*e.climb));e.vx=s*e.tx-n.dx*i.c*e.climb,e.vz=s*e.tz-n.dz*i.c*e.climb,t.x=n.x+n.dx*i.inset,t.z=n.z+n.dz*i.inset,t.y=i.y,t.yaw=fd(e.vx,-e.vz),t.vy=i.s*e.climb,t.vh=0,t.h=t.y,t.top=Fh(t.top,t.y)}function J0(t,e){if(t.air||t.y>.5||t.y<-.01||t.bankLock>0||t.deck.axis||t.speed<dd)return!1;let n=ct(t.x,t.z);if(n>At||n<-.01)return!1;let i=vi(t.x,t.z),s=Gt(i),r=kh(t.yaw),a=-Nh(t.yaw),o=-(s.dx*r+s.dz*a);if(o<.012||o>.82)return!1;let l=Mw(r*s.dz-a*s.dx)||1;return t.bank={s:i,l:At*Math.asin(ne((At-n)/At,0,1)),dir:l,age:0,climb:ne(t.speed*o,5.5,26),travel:0},t.turn=0,t.lean*=.5,$0(t),t.i||e("\u8D34\u58C1\u75BE\u884C","pass"),!0}function K0(t){let e=t.bank;return new te(e.dx*e.roll,e.up,e.dz*e.roll)}function pd(t,e,n){if(t.bank)return;let i=ct(t.x,t.z);if(i>At)return;let s=Dh(t.y)+.24;if(i>s)return;let r=Gt(vi(t.x,t.z)),a=kh(t.yaw),o=-Nh(t.yaw),l=-(r.dx*a+r.dz*o);if(i<-.01||l>.82){n(t,null,"\u6B63\u649E\u5916\u5899");return}let h=s-i+.05;t.x+=r.dx*h,t.z+=r.dz*h,l>0&&(t.yaw=fd(a+r.dx*(l+.17),-o-r.dz*(l+.17)),t.turn*=.16,t.cool<=0&&(t.impact=.22,t.cool=.2,t.spark=new te(t.x,t.y+.24,t.z),t.impactDir=new te(r.dx,0,r.dz),e(t.i?"":"\u6CBF\u5899\u6ED1\u5F00","graze",t)))}function j0(t,e,n,i){let s=t.bank,r=-(n.steer||0)*s.dir,a=n.jump&&t.energy>=.32&&t.jumpLock<=0,o=s.age>.19&&r<-.55;if(a||o||t.speed<34){a&&(t.energy-=.32,t.jumpLock=6,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:!0});let d=a?.7:o?.59:.41;return t.yaw=fd(s.tx*Nh(d)+s.dx*kh(d),-s.tz*Nh(d)-s.dz*kh(d)),t.x+=s.dx*.34,t.z+=s.dz*.34,t.vy=a?10:ne(t.vy,-7,4),t.releaseTilt=s.dir*Math.asin(s.roll),t.releaseTime=0,t.air=!0,t.bank=null,t.bankLock=.6,t.turn=0,t.i||i(a?"\u8E6C\u58C1\u8DC3\u51FA":"\u8131\u79BB\u5899\u9762",a?"pad":"land"),!1}s.age+=e;let l=ne((t.speed-36)/9,0,1),h=Tr+1.6+7.6*Fh(0,r)+ne((t.speed-45)*.13,0,1.55),u=ne((h-s.l)*2.5,-11,15.3);s.climb=hs(s.climb,l*u-(1-l)*8,5,e),s.l=ne(s.l+s.climb*e,0,Tr+Lh-At-2.3);let f=e*Z0(Fh(0,t.speed*t.speed-s.climb*s.climb));return s.s=La(s.s+f*s.dir*(s.bend?Pt/(Pt-s.inset):1),si),s.travel+=f,$0(t),s.l<=0&&s.climb<0&&(t.bank=null,t.bankLock=.36,t.turn=0,t.vy=0),!0}var{abs:za,min:ng,max:ka,sin:Q0,cos:eg,sqrt:Zo}=Math,tg=[[1.24,.586,.56,.214,.58],[-1.22,.655,.635,.248,.647],[.89,1.08,.56,.391,.32],[-1.31,1.34,.57,.34,.19],[-.55,.76,.58,.5,.5],[.23,.86,.54,.52,.57],[-.36,1.44,.55,.36,.33],[.4,1.76,.36,.285,.299]];function Na(t){let e=t.parts??(t.parts=tg.map(()=>({}))),n=ne(t.vh*.016,-.19,.22),i=t.lean+(t.sway||0),s=eg(i),r=Q0(i),a=eg(n),o=Q0(n);for(let l=0;l<e.length;l++){let h=tg[l],u=e[l],f=h[1]*s,d=h[0]*a-f*o,c=a*f+h[0]*o+.095*(1-s)-(t.landing||0)*.05,p=h[1]*r;if(u.x=t.x+d*t.f.x+c*t.u.x+p*t.r.x,u.y=t.y+d*t.f.y+c*t.u.y+p*t.r.y,u.z=t.z+d*t.f.z+c*t.u.z+p*t.r.z,u.f=h[2],u.r=h[3],u.h=h[4],t.bank||t.air&&t.releaseTilt){let g=1-t.u.y**2;u.h=Zo(h[4]**2*(1-g)+h[3]**2*g),u.r=Zo(h[3]**2*(1-g)+h[4]**2*g)}}return e}function $o(t,e,n,i,s,r){let a=ka(s-t.y,t.y-r,0),o=e.air?.065:.012;if(a>=t.h-o)return 0;let l=za(e.f.x*n+e.f.z*i),h=Zo(ka(0,t.r*t.r+(t.f*t.f-t.r*t.r)*l*l));return ka(0,(h+.03)*Zo(1-(a/t.h)**2)-o)}function md(t,e,n){t.rollRate=ne((t.rollRate||0)+e*n*10,-13,13),t.stress=ne((t.stress||0)+n,0,1.5),t.impact=ka(t.impact,ng(1,n*.94))}function ig(t,e){t.stress=ka(0,(t.stress||0)-e*.63),t.sway=t.sway||0,t.rollRate=((t.rollRate||0)-e*t.sway*132)*Math.exp(-e*5.9),t.sway=ne(t.sway+e*t.rollRate,-.85,.85)}function sg(t,e,n,i,s,r){if(za(t.y-e.y)>2.38||za(t.x-e.x)>4.4||za(t.z-e.z)>4.4)return;let a=Na(t),o=Na(e),l=0,h=0,u=0,f=0,d=0,c=0;for(let m of a)for(let v of o){let y=m.x-v.x,_=m.z-v.z,M=za(m.y-v.y),E=m.h+v.h-.06;if(M>=E||y*y+_*_>1.75)continue;let A=Math.hypot(y,_),b=A?y/A:1,S=A?_/A:0,w=($o(m,t,b,S,m.y,m.y)+$o(v,e,b,S,v.y,v.y))*Zo(1-(M/E)**2)-A;w>l&&(l=w,h=b,u=S,f=(m.x+v.x)*.5,d=(m.y+v.y)*.5,c=(m.z+v.z)*.5)}if(!l)return;let p=ka(0,(e.f.x*e.speed-t.f.x*t.speed)*h+(e.f.z*e.speed-t.f.z*t.speed)*u),g=new te(f,d,c),x=p*.58;for(let[m,v,y]of[[t,1,e],[e,-1,t]]){let _=h*m.r.x+u*m.r.z;m.bank||(m.x+=v*h*(l+.018)*.5,m.z+=v*u*(l+.018)*.5);let M=m.f.x*m.speed+h*v*x,E=m.f.z*m.speed+u*v*x,A=Math.atan2(M*m.r.x+E*m.r.z,M*m.f.x+E*m.f.z);if(m.bank||(m.yaw+=ne(A,-.38,.38)),m.speed=ne(Math.hypot(M,E),s,ng(r,m.speed+3)),p<2.5||m.bodyLock>0)continue;m.bodyLock=.2;let b=p*(.0125+.012*za(_))*(m.air?1.12:1);md(m,Math.sign(v*_)||v,b),m.spark=g.clone(),m.impactDir=new te(h*v,0,u*v),m.stress>=1?(m.fall={side:Math.sign(_*v)||v,point:g.clone()},i(m,y,"\u8F66\u8EAB\u91CD\u649E \xB7 \u5931\u8861\u6454\u8F66")):n(m.i?"":b>.53?"\u5931\u8861\u3000\xB7\u3000\u7A33\u4F4F\u65B9\u5411":"\u8F66\u8EAB\u78B0\u649E","bump",m)}}function ms(t){let e=Math.max(.14,.34-t.jumpLock*.088);return t.boost?t.energy>e:!(t.clock<t.boostAfter)&&t.energy>=e+.17}function Ir(t,e,n,i,s){let r=e?25:n?57:i?45:36,a=e?11.5:n?4.7:i?3.2:2.4;return Math.max(25,r+(Math.max(25,t)-r)*Math.exp(-a*s))}function ri(t,e,n){if(e)return .69;let i=n>0?.43*Math.max(0,1-n/.32):0;return Math.max(1.72,2.42+(45-t)*.048)+i}var Mn=[],Rt=3.25,Sw=6,kn=7;function _i(t,e,n,i,s,r,a="",o=r){let l=n-e,h=s-i,u=(c,p)=>a==="x"?(c-e)/l:a==="z"?(p-i)/h:0;function f(c,p){let g=ne(u(c,p),0,1);return r+(o-r)*g*g*(3-2*g)}let d={code:t,x0:e,x1:n,z0:i,z1:s,h:r,end:o,axis:a,height:f,sample:u,contains:(c,p)=>c>=e-1e-5&&c<=n+1e-5&&p>=i-1e-5&&p<=s+1e-5,up(c,p){let g=ne(u(c,p),0,1),x=6*g*(1-g)*(r-o);return new te(a==="x"?x/l:0,1,a==="z"?x/h:0).normalize()}};return Mn.push(d),d}var Ko=_i("BASE",-156,156,-156,156,0);for(let t of[-43,43])_i("LINK",-90,90,t-16,t+16,13),_i("R1",-135,-90,t-16,t+16,0,"x",13),_i("R1",90,135,t-16,t+16,13,"x",0);_i("WEST",-90,-58,-27,27,13);_i("EAST",58,90,-27,27,13);_i("R2",-58,-20,-14,14,13,"x",26);_i("R2",20,58,-14,14,26,"x",13);_i("CROWN",-20,20,-76,76,26);_i("R3",-20,20,76,138,26,"z",0);_i("R3",-20,20,-138,-76,0,"z",26);function ww(t,e,n){let i=Ko,s=0;for(let r=1;r<Mn.length;r++){let a=Mn[r];if(!a.contains(t,e))continue;let o=a.height(t,e);o>s&&o<=n&&(i=a,s=o)}return i}var lg=t=>t<6.5?0:t<19.5?1:2;function xd(t,e,n){for(let i of Mn){if(!i.axis||!i.contains(t,e))continue;let s=i.height(t,e)-n;if(s>.6&&s<3.36)return i}return null}function cg(t,e=[0,150,0,0]){let[n,i,s,r=0]=e;Object.assign(t,{x:n,z:i,yaw:s,y:r,deck:Ko,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,brakeTime:0,stress:0,sway:0,rollRate:0,bank:null,bankLock:0,releaseTilt:0,releaseTime:0,bodyLock:0,decision:0,top:0,plan:null,climbs:0}),gs(t)}function gs(t){let e=t.bank?K0(t):t.air?new te(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);if(t.bank?t.f.set(t.bank.vx,t.vy,t.bank.vz).normalize():t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.air&&t.releaseTilt){let s=ne(t.releaseTime/.34,0,1);t.u.applyAxisAngle(t.f,t.releaseTilt*(1-s*s*(3-2*s)))}t.r.crossVectors(t.f,t.u).normalize()}function Mi(t,e,n,i){return t.district?zh(e,n,i):ww(e,n,i)}function vd(t){return t.district?zn:Mn}function yd(t,e,n,i){let s=1/0;for(let r of vd(t)){if(r.solid===!1||r===Ko||!r.contains(e,n))continue;let a=r.height(e,n);a>i+.57&&(s=Math.min(s,a-1.15))}return s}function Tw(t,e,n,i){let s=t.deck,r=t.y,a=Mi(t,t.x,t.z,r+(t.air?.015:.56)),o=a.height(t.x,t.z);!t.air&&o<r-.58&&(t.air=!0,t.vy=ne(t.vy,-7,8)),t.air&&(t.vy-=26*e,t.y+=t.vy*e);for(let l of vd(t)){if(l===Ko||!l.contains(t.x,t.z))continue;let h=l.height(t.x,t.z),u=l.contains(t.p.x,t.p.z),f=u?l.height(t.p.x,t.p.z):h;if((u&&r>=f-.005||!u&&t.vy<=0&&r>=h-.18)&&h>=t.y&&h>=o&&t.air&&(a=l,o=h,t.vy=Math.min(t.vy,0)),l.solid===!1||l===a&&!t.air)continue;let d=h-3.36;if(r<=f-3.36+.005&&t.y>d&&h>o+.57&&t.air)t.y=Math.max(o,d),t.vy=-Math.abs(t.vy)*.21,t.impact=.34,t.spark=new te(t.x,h-1.15,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":"\u89E6\u78B0\u6865\u5E95","ceiling",t));else if(h>t.y+(t.air?.015:.56)&&t.y>d+.002&&h>o+.56){if(u&&t.air&&r>=f-.005)continue;if(t.air&&t.vy<=0&&!u){t.x=t.p.x,t.z=t.p.z,t.speed*=.97,t.impact=.34,t.spark=new te(t.x,t.y,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":"\u64E6\u8FC7\u5E73\u53F0\u8FB9\u6CBF","ceiling",t));continue}if(i){i(t,null,"\u649E\u4E0A\u6865\u6881\u4FA7\u58C1");return}}}t.air&&t.y<=o+.001&&t.vy<=0&&(t.landing=ne(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land")),t.air||(t.y=o,t.vy=(o-r)/e,t.deck=a,s!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.top,t.y),t.h=t.air?Math.max(0,t.y-o):0,t.vh=t.air?t.vy:0}var Ui=(t,e)=>Math.floor(t/7)+256*Math.floor(e/7);function Oh(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>kn||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function Ew(t,e,n){let i=t.trail,s=t.p.clone();s.addScaledVector(t.f,-1.62),s.cap=ne(yd(t,s.x,s.z,s.y)-s.y-.04,0,Rt),(t.bank||t.air&&t.releaseTilt)&&(s.normal=t.u.clone()),s.age=e,s.d=t.distance;let r=i.length<2||i[i.length-2].distanceToSquared(s)>1.21;if(r?i.push(s):i[i.length-1]=s,Oh(t,e),i.length<2||!n)return;let a=i[i.length-2];if(r){a.rider=t;let o=a.normal||s.normal?8:5.8;for(let l=Math.floor((a.x-o)/7);l<=Math.floor((a.x+o)/7);l++)for(let h=Math.floor((a.z-o)/7);h<=Math.floor((a.z+o)/7);h++){let u=l+256*h,f=n.get(u);f||(f=[],n.set(u,f)),f.push(a)}}a.to=s,a.dx=s.x-a.x,a.dz=s.z-a.z,a.inv=1/(a.dx*a.dx+a.dz*a.dz+1e-6)}var zi=t=>ne(.43+t*.16,.43,1);function hg(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}var rg=new te(0,1,0),ug=new te,_d=new te,Md=new te,fg=new te,ai=new te,In=new te,gd=new ei(ug,Md,_d),dg=new ei(_d,Md,fg);function pg(t,e,n,i){let s=t.normal||rg,r=e.normal||rg;ug.copy(t).addScaledVector(s,.034),_d.copy(e).addScaledVector(r,.034),Md.copy(t).addScaledVector(s,n),fg.copy(e).addScaledVector(r,i)}function Aw(t,e,n,i,s,r,a,o){if(Math.abs(t.y-n.y)>6)return null;pg(n,i,s,r);let l=null;for(let h of a)for(let u of[gd,dg]){u.closestPointToPoint(h,ai);let f=In.subVectors(h,ai).length();if(f<3.1&&e!==t&&(t.near=!0),f<4.5&&(!t.shine||f<t.shine.d)&&(t.shine={d:f,owner:e,at:ai.clone()}),f>.8)continue;f>1e-5?In.multiplyScalar(1/f):(u.getNormal(In),In.dot(t.f)>0&&In.negate());let{x:d,y:c,z:p}=In,g=Math.hypot(d,p),x=g>1e-5?$o(h,t,d/g,p/g,h.y,h.y):0,m=Math.hypot(x*g,c*(h.h-(t.air?.065:.012)))-f;if(m<=o)continue;let v=-In.dot(t.f)-(t.air?c*t.vy/Math.max(1,t.speed):0);o=m,l={owner:e,y:n.y,impactY:ai.y,age:n.age,nx:d,ny:c,nz:p,into:v,x:ai.x,z:ai.z,depth:o}}return l}function jo(t,e,n,i,s,r){if(!t.alive)return;let a=Na(t),o=Math.sin(t.yaw),l=-Math.cos(t.yaw),h=e?.trail,u=null,f=0;for(let _=r?r.length:h.length-1;_>0;_--){let M=r?r[_-1]:h[_-1],E=r?M.to:h[_];if(r&&(e=M.rider,h=e.trail,!h.length||M.age<h[0].age)||(e===t||e===t.simulation)&&t.distance-M.d<5.4||Math.abs(t.x-M.x)>(M.normal||E.normal?7.9:5.6)||Math.abs(t.z-M.z)>(M.normal||E.normal?7.9:5.6))continue;let A=E.x-M.x,b=E.z-M.z,S=A*A+b*b;if(S<1e-7)continue;let w=Math.sqrt(S),I=h[h.length-1].d,D=Math.min(M.cap??Rt,Rt*zi(I-M.d)),F=Math.min(E.cap??Rt,Rt*zi(I-E.d));if(M.normal||E.normal){let z=Aw(t,e,M,E,D,F,a,f);z&&(f=z.depth,u=z);continue}for(let z of a){let V=z.x-M.x,P=z.z-M.z,O=ne((V*A+P*b)/S,0,1),H=V-O*A,K=P-O*b,ee=M.y+(E.y-M.y)*O+.034,ie=M.y+(E.y-M.y)*O+D+(F-D)*O;if(z.y-z.h>=ie||z.y+z.h<=ee||ie<ee+.04)continue;let Me=Math.sqrt(H*H+K*K);if(Me<3.1&&e!==t&&(t.near=!0),Me<4.5&&(!t.shine||Me<t.shine.d)&&(t.shine={d:Me,owner:e,at:new te(M.x+A*O,(ie+ee)*.5,M.z+b*O)}),Me>.8)continue;let ge=-b/w,oe=A/w;ge*H+oe*K<0&&(ge=-ge,oe=-oe),(O===0&&M===h[0]||O===1&&E===h[h.length-1])&&Me>.001&&Math.abs(o*ge+l*oe)>.535&&(ge=H/Me,oe=K/Me);let Z=$o(z,t,ge,oe,ee,ie)-Me;if(Z<=f)continue;let B=-(o*ge+l*oe);f=Z,u={owner:e,y:ee-.034,impactY:ne(z.y,ee,ie),age:M.age+(E.age-M.age)*O,nx:ge,nz:oe,into:B,x:M.x+A*O,z:M.z+b*O}}}if(!u)return;e=u.owner;let{nx:d,nz:c,into:p,x:g,z:x,impactY:m}=u;if(p>.535&&p*t.speed>7.5)return mg(t,u,s);t.spark=new te(g,m,x),t.impactDir=new te(d,u.ny||0,c),t.simulation||(e.flare={at:t.spark.clone(),remaining:.44,power:.9});let y=Math.max(0,p)*1.09;y>0&&(t.bank||(t.yaw=Math.atan2(o+d*y,-l-c*y)),t.turn*=.24,t.speed=Math.max(25,t.speed*Math.sqrt(Math.max(0,1-p*p))*.996)),t.bank||(t.x+=d*(f+.032),t.z+=c*(f+.032)),t.grind=.22,t.near=!0,t.cool<=0&&(t.cool=.093,p>.09&&md(t,Math.sign(d*t.r.x+c*t.r.z)||1,Math.min(.18,p*.36)),i(t.i?"":"\u4FA7\u64E6  \xB7  \u6ED1\u79BB","graze",t)),gs(t)}function mg(t,e,n){let{owner:i,x:s,impactY:r,z:a,nx:o,ny:l,nz:h}=e;t.spark=new te(s,r,a),t.impactDir=new te(o,l||0,h),t.simulation||(i.flare={at:t.spark.clone(),remaining:.44,power:2.45}),t.strike={...e,owner:i.i},t.impact=1,n(t,i)}var Zs=new ya,ag=new te;function Cw(t,e){let n=t.wallStart;if(!n||!e)return null;ag.copy(t.p).addScaledVector(t.u,.85),Zs.origin.copy(n),Zs.direction.subVectors(ag,n);let i=Zs.direction.length();if(!i)return null;Zs.direction.multiplyScalar(1/i);let s=i,r=null;for(let a of e){let o=a.rider,l=o.trail,h=a.to;if(!l.length||a.age<l[0].age||o===t&&t.distance-a.d<5.4)continue;let u=i+(a.normal||h.normal?Rt:0);if(Math.abs(a.x-n.x)>u+Math.abs(a.dx)||Math.abs(a.z-n.z)>u+Math.abs(a.dz)||Math.abs(a.y-n.y)>i+Rt+Math.abs(h.y-a.y))continue;let f=l.at(-1).d,d=Math.min(a.cap??Rt,Rt*zi(f-a.d)),c=Math.min(h.cap??Rt,Rt*zi(f-h.d));if(!(Math.max(d,c)<.074)){pg(a,h,d,c);for(let p of[gd,dg]){if(!Zs.intersectTriangle(p.a,p.b,p.c,!1,ai))continue;let g=n.distanceTo(ai);if(g>s)continue;let x=p.getBarycoord(ai,In);if(!x)continue;let m=p===gd?x.z:1-x.y;d+(c-d)*m<.074||(p.getNormal(In),In.dot(Zs.direction)>0&&In.negate(),s=g,r={owner:o,x:ai.x,z:ai.z,impactY:ai.y,y:a.y+(h.y-a.y)*m,age:a.age+(h.age-a.age)*m,nx:In.x,ny:In.y,nz:In.z,into:-In.dot(Zs.direction)})}}}return r}function gg(t,e,n=0){if(t.bank)return;let i,s=!1;for(let r of vd(t))if(!(r===Ko||r.solid===!1||!t.air&&(t.deck===r||r.road&&t.deck.road===r.road))&&!(Math.max(r.end,r.h)<t.y+.57||Math.min(r.end,r.h)>t.y+3.89)&&!(t.x<r.x0-2||t.x>r.x1+2||t.z<r.z0-2||t.z>r.z1+2)){i??(i=Na(t));for(let a of i){if(!r.contains(a.x,a.z))continue;let o=r.height(a.x,a.z),l=a.y+a.h-(o-1.15);if(o<=t.y+.57||l<.001)continue;let h=0,u=0,f=0;if(r.road?[h,u,f]=r.separation(t.x,t.z,a):t.x<r.x0?(h=-1,f=a.x-r.x0):t.x>r.x1?(h=1,f=r.x1-a.x):t.z<r.z0?(u=-1,f=a.z-r.z0):t.z>r.z1&&(u=1,f=r.z1-a.z),!h&&!u)if(t.air&&l<t.h&&l<.58)t.y-=l+.008,t.vy=Math.min(t.vy,-.4),t.h=Math.max(0,t.h-l-.008);else{let c=r.up(a.x,a.z),p=Math.hypot(c.x,c.z);if(p<.01)continue;h=-c.x/p,u=-c.z/p,f=Math.min(.55,l*c.y/p)}t.cool<=0&&(t.cool=.16,t.spark=new te(a.x,o-1.15,a.z),t.impactDir=new te(h,h||u?0:-1,u),t.impact=.22,e(t.i?"":"\u6865\u6CBF\u64E6\u78B0","ceiling",t));let d=t.f.x*h+t.f.z*u;if(d<0){let c=Math.atan2(t.f.x-d*h*1.04,-t.f.z+d*u*1.04);t.yaw+=ne(Math.atan2(Math.sin(c-t.yaw),Math.cos(c-t.yaw)),-.34,.34),t.turn*=.45}t.x+=h*(f+.074),t.z+=u*(f+.074),gs(t),Na(t),s=!0}}s&&n<3&&gg(t,e,n+1)}function xg(t,e,n,i){for(let s of t.bikes){if(!s.alive){Oh(s,t.time);continue}s.near=!1,s.shine=null;for(let o of t.bikes)s.alive&&o.alive&&s.i<o.i&&sg(s,o,n,i,25,57);if(!s.alive)continue;gs(s);let r=t.grid.get(Ui(s.x,s.z));if(r&&jo(s,null,e,n,i,r),!s.alive)continue;if(gs(s),gg(s,n),s.district&&!s.bank&&ct(s.x,s.z)<=At){if(pd(s,n,i),!s.alive)continue;gs(s)}let a=Cw(s,t.grid.get(Ui(s.x,s.z)));if(a){s.p.set(a.x,a.impactY,a.z).addScaledVector(s.u,-.85),s.p.addScaledVector(Zs.direction,-.001),s.x=s.p.x,s.y=s.p.y,s.z=s.p.z,mg(s,a,i);continue}Ew(s,t.time,t.grid)}}function $s(t,e,n,i,s){if(t.cool=Math.max(0,t.cool-e),t.bodyLock=Math.max(0,t.bodyLock-e),t.bankLock=Math.max(0,t.bankLock-e),t.releaseTilt&&(!t.air||(t.releaseTime+=e)>=.34)&&(t.releaseTilt=0),ig(t,e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.bank&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=Sw,t.energy-=.32;let l=t.y>=7&&!t.deck.axis&&Mi(t,t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?"\u98DE\u964D":"\u8DC3\u5347","pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=ne(t.energy+e*(t.boost?-.34:.088),0,1);let r=n.steer||0;if(t.turn=hs(t.turn,r,t.turn*r<0?15:10,e),t.brakeTime=t.braking?t.brakeTime+e:0,t.speed=Ir(t.speed,t.braking,t.boost,n.gas,e),t.bank&&j0(t,e,n,i)){t.roll+=e*t.speed,t.distance+=e*t.speed,t.lean=hs(t.lean,0,12,e),gs(t);return}let a=ri(t.speed,t.air,t.brakeTime);t.yaw+=e*(t.turn*a+t.sway*1.16),t.lean=hs(t.lean,t.turn*(t.air?.29:.81),9,e);let o=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*o,t.z-=Math.cos(t.yaw)*o,t.roll+=e*t.speed,t.distance+=e*t.speed,J0(t,i)){gs(t);return}if(Tw(t,e,i,s),!!t.alive&&(pd(t,i,s),!!t.alive&&(gs(t),!t.district&&!t.air&&xd(t.x,t.z,t.y)))){s(t,null,"\u649E\u4E0A\u5761\u9053\u4FA7\u58C1");return}}function bw(t,e,n){if(!e.air||e.h<2||e.bank)return;let i=e.x-n.x,s=e.z-n.z;for(let r of t.grid.get(Ui(e.x,e.z))||[]){if(r.rider.team===e.team||r.normal||r.to.normal||t.time-r.age>Math.min(1.6,kn))continue;let a=i*r.dz-s*r.dx;if(Math.abs(a)<1e-6)continue;let o=r.x-n.x,l=r.z-n.z,h=(o*r.dz-l*r.dx)/a,u=(o*s-l*i)/a;if(h<0||h>1||u<0||u>1)continue;let f=r.y+(r.to.y-r.y)*u,d=c=>Math.min(c.cap??Rt,Rt*zi(r.rider.distance-c.d));if(Math.abs(f-(e.y-e.h))<1.5&&e.y>f+d(r)*(1-u)+d(r.to)*u)return r.rider}}function vg(t,e){let n=t.bikes.map(o=>({x:o.x,z:o.z})),i=new Map,s=new Map;function r(o,l){if(t.classic||t.mode===0||t.mode===1&&o.i!==0)return;let h=n[o.i],u=o.alive&&bw(t,o,h);if(h.x=o.x,h.z=o.z,!o.alive){i.delete(o);return}if(u&&!i.has(o)){let d=t.bikes.filter(c=>c!==u&&c.alive&&c.team!==o.team&&o.p.distanceToSquared(c.p)<484);i.set(o,{at:l,kind:"vault",team:u.team,target:o.i,ids:[u.i,...d.map(c=>c.i)],score:(t.mode===1?73:44)+Math.min(30,d.length*15)})}let f=i.get(o);f&&!o.air&&l-f.at>=54&&(e.push(f),i.delete(o))}function a(o,l,h){if(t.mode!==2&&!(t.mode===1&&o.i===0)||!o.alive||t.classic)return;let u=s.get(o);u&&h.at-u.at<=1200&&e.push({kind:"chain",final:h.final,doubleAir:u.kind==="air"&&h.kind==="air",airAt:u.kind==="air"?u.at:h.kind==="air"?h.at:null,at:h.at,opening:u.at,team:o.team,target:o.i,ids:[u.target,l.i],score:132+(10-(h.at-u.at)/120)*3+(h.final?30:0)}),s.set(o,h)}return{observe:r,finish:a}}var{abs:$t,sin:Pr,cos:Lr,hypot:el,min:tl,max:ki,sign:Fa}=Math,xt=(t,e)=>(e.x-t.x)*Pr(t.yaw)-(e.z-t.z)*Lr(t.yaw),gt=(t,e)=>(e.x-t.x)*Lr(t.yaw)+(e.z-t.z)*Pr(t.yaw),rt=(t,e)=>el(e.x-t.x,e.z-t.z)+$t(t.y-e.y)*2,Nn=(t,e,n)=>[t.x+Pr(t.yaw)*e+Lr(t.yaw)*n,t.z-Lr(t.yaw)*e+Pr(t.yaw)*n],Sn=t=>ne(t.speed,25,57),xs=t=>!t.air&&!t.bank&&t.energy>=.32&&t.jumpLock<=0,Qo=26,_g=15.8,Mg=2*_g/Qo;function Js(t,e,n=0){let i=t.turn*ri(Sn(t),t.air,t.brakeTime)*tl(e*.5,.22),s=Sn(t)*e;return Nn(t,Lr(i)*s,Pr(i)*s+n)}function Rw(t){let e=Mg;for(let n=0;n<3;n++){let[i,s]=Js(t,e),r=Mi(t,i,s,t.y+.1).height(i,s);e=(t.vy+Math.sqrt(ki(0,t.vy**2+2*Qo*(t.y-r))))/Qo}return ne(e,0,2.4)}function Iw(t,e,n,i){let s=e.target,r=d=>tl(...n.map(c=>rt(c,d))),a=r(s),l=i.filter(d=>d!==s).map(d=>{let c=r(d),p=n.some(g=>g.task&&g.target===d);return{o:d,distance:c,cost:c+(d.team===s.team?0:12)-(p?25:0)}}).sort((d,c)=>d.cost-c.cost).filter(d=>d.cost<155||i.length===2&&a>100),h=l[0],u=n.length;return!h||e.order>t.time?[[s,u]]:a<60&&h.distance>105&&rt(s,h.o)>110?[[s,u]]:u===2?[[s,1],[h.o,1]]:u===3?[[s,2],[h.o,1]]:l[1]?.cost<105?[[s,2],[h.o,1],[l[1].o,1]]:h.cost>85||!xs(s)&&!s.air&&xs(h.o)?[[s,3],[h.o,1]]:[[s,2],[h.o,2]]}function Pw(t,e,n,i){if(e===1)return["mark"];if(e===2)return i?["press","drop"]:t.air?["press","catch"]:n.every(r=>xt(t,r)<-8)?["left","right"]:["press","cross"];let s=["press","cross",t.air||xs(t)?"catch":"seal"];return i&&(e===4||t.air||xs(t))&&(s[2]="drop"),e===4&&s.push(i&&(xs(t)||t.air)?"catch":s[2]==="seal"?"reserve":"seal"),s}function Lw(t,{role:e,o:n}){let i=xt(n,t),s=gt(n,t),r={mark:15,press:-3,cross:27,catch:55,seal:18,reserve:62,drop:35,left:10,right:10}[e],a=e==="left"?-6:e==="right"?6:0,o=el(i-r,s-a)+$t(n.y-t.y)*2;return e==="press"&&(o+=18*(1-Lr(n.yaw-t.yaw))+$t(s)*.45),(e==="cross"||e==="catch")&&(o+=ki(0,6-i)*.72+$t($t(s)-14)*.3,o+=ki(0,-xt(t,n)-r)*.2,e==="catch"&&!xs(t)&&!t.air&&(o+=10),e==="cross"&&t.air&&(o+=35)),e==="drop"&&(o+=t.y>n.y+7||t.air&&t.takeoff?.dive?-100:85),(t.bank||t.deck.axis)&&(o+=e==="press"||e==="cross"?24:0),t.target===n&&(o-=12,t.role===e&&(o-=t.task?.until>t.clock?75:15)),o}function Dw(t,e){let n=e.map(o=>t.map(l=>Lw(l,o))),i=1/0,s,r=[];function a(o,l,h){if(o===e.length){h<i&&(i=h,s=r.slice());return}for(let u=0;u<t.length;u++)l&1<<u||(r[o]=t[u],a(o+1,l|1<<u,h+n[o][u]))}return a(0,0,0),s}function wd(t,e,n,i,s,r){let a=e.target===n&&e.role===i.role&&e.task;if(a?.until>t.time&&a.phase===r&&Lr(a.heading-n.yaw)>.8){Object.assign(i,{goal:a.goal,until:a.until,heading:a.heading,phase:r,meet:a.meet});return}let o=gt(n,e),[l,h]=Js(n,s),u=el(l-e.x,h-e.z),f=ne(14/ki(u,1),.2,2);i.goal=[l+(l-e.x)*f,h+(h-e.z)*f],i.phase=r,i.meet=t.time+s,i.boost=u>Sn(e)*(s-.18),u<26&&$t(o)>3&&s>.15&&(i.until=t.time+ne(u/Sn(e)+.13,.24,.65),i.heading=n.yaw)}function yg(t,e,n,i){let s=Rw(n);if(xs(e)&&!e.deck.axis&&$t(e.y-n.y)<6&&s>.48)for(let r=.36;r<tl(s,.96);r+=.05){let[a,o]=Js(n,r),l=a-e.x,h=o-e.z,u=el(l,h),f=u/Sn(e);if(f<.16||f>r-.09||f>.78||ct(a,o)<24||(l*e.f.x+h*e.f.z)/u<.965||$t(Pr(e.yaw-n.yaw))<.43)continue;let c=n.y+n.vy*r-.5*Qo*r*r,p=e.y+_g*f-.5*Qo*f*f;if(!(c<e.y+Rt||p>c+.9||p+Rt<c+.35)){wd(t,e,n,i,r,"leap"),i.jump=!0,i.boost=!1;return}}if(e.air&&e.task?.phase==="leap"&&e.target===n&&e.task.meet>t.time){i.phase="leap",i.goal=e.task.goal,i.meet=e.task.meet;return}wd(t,e,n,i,ki(.18,s),"landing")}function Sd(t,e,n){if(n.length===2&&e.air){let f=n.find(c=>c.role==="catch"),d=n.find(c=>c.role==="press");if(f&&d&&!f.b.bank&&!d.b.bank){let c=p=>{let g={role:"catch"};return yg(t,p,e,g),g.phase==="leap"&&rt(p,e)<145&&ct(...g.goal)>12};!c(f.b)&&c(d.b)&&(f.role="press",d.role="catch")}}let i=f=>n.find(d=>d.role===f)?.b,s=i("catch")||i("drop"),r=i("press"),o=(r&&r.role==="press"&&r.target===e&&$t(gt(e,r))<1.6?r.task?.wing:Fa(r&&gt(e,r)))||1,l=i("cross"),h=s&&rt(s,e)<110&&xt(e,s)>10,u=.7;if(l){let f=xt(e,l),d=gt(e,l);u=ne(ki(f/Sn(e),$t(d)/Sn(l)+.28),.25,1.65),l.target===e&&l.task?.phase==="cut"&&l.task.until>t.time&&(u=ki(.08,l.task.meet-t.time))}for(let{b:f,role:d,rescue:c}of n){let p=f.target===e&&f.role===d&&f.task,g=xt(e,f),x=gt(e,f),m=rt(f,e),v={role:d,phase:"approach",wing:o,boost:!1,coast:!1,slow:!1};if(d==="break")v.phase="escape",v.helper=c.helper.i,v.goal=c.exit,v.boost=!0;else if(d==="relief")v.phase=c.phase,v.protect=c.rider.i,v.goal=c.goal,v.boost=g<10&&c.distance>14;else if(d==="press")v.phase="shadow",v.goal=Js(e,ne((g+14)/Sn(e),.2,.68),o*3.8),v.boost=g<-7||e.boost&&g<0,v.coast=g>-2||f.speed>e.speed+4&&g>-6,v.slow=g>1&&f.speed>e.speed-2;else if(d==="cross"||d==="mark"){let y=d==="cross"&&s&&!h&&xs(e);v.since=p?.since??t.time;let _=y&&t.time-v.since<.55&&g<24,M=Fa(x)||-o;if(!_&&(p?.phase==="cut"&&p.until>t.time||g>5&&$t(x)<65&&g>$t(x)*.45&&m<95)){let E=d==="cross"?u:ne(ki(g/Sn(e),$t(x)/Sn(f)+.23),.25,1.5);wd(t,f,e,v,E,"cut")}else v.phase=_?"wait":"overtake",v.goal=Js(e,ne((g+40)/Sn(e),.6,2),M*(d==="mark"?5:10)),v.boost=g<12,v.coast=_&&g>14}else if(d==="catch")if(e.air)yg(t,f,e,v);else{let y=u+Mg-.4;v.phase="cover",v.goal=Js(e,y,(Fa(x)||-o)*ne(10+g-Sn(e)*y,8,24)),v.boost=g<Sn(e)*y-28,v.coast=g>Sn(e)*y-10}else if(d==="seal"||d==="reserve"){let y=d==="reserve";v.phase=y?"backstop":"squeeze",v.goal=Js(e,y?1.55:.65,y?o*12:-o*6),v.boost=g<(y?32:4),v.coast=!y&&g>12}v.active=!!v.goal&&m<145&&!e.bank&&!f.bank&&!f.deck.axis&&$t(f.y-e.y)<7&&ct(...v.goal)>12,(f.target!==e||f.role!==d||f.task?.phase!==v.phase||f.task?.active!==v.active)&&(f.decision=0,f.counter=null,f.cut=null),f.target=e,f.role=d,f.task=v}}function Uw(t,e,n,i){if(t.mode!==0||e.order>t.time)return;let s=o=>!o.bank&&!o.air&&!o.deck.axis&&!o.deck.road,r=1/0,a;for(let o of n){if(!s(o))continue;let l=o===t.me&&(!t.autopilot||t.mapPilot),h=[],u=[];for(let c of i){if(!s(c)||$t(c.y-o.y)>2||rt(o,c)>38)continue;let p=gt(o,c),g=xt(o,c);g<-4&&xt(c,o)>4&&$t(gt(c,o))<14&&o.f.dot(c.f)>.7&&h.push(c),$t(g)<15&&$t(p)>3&&$t(p)<26&&Pr(c.yaw-o.yaw)*Fa(p)<-.15&&o.f.dot(c.f)>0&&u.push(c)}let f=u.some(c=>gt(o,c)*gt(o,u[0])<0),d=!xs(o)||o.stress>.28;if(!(!f&&h.length<2&&!(h.length&&(l||d)&&rt(o,h[0])<25))){for(let c of n)if(!(c===o||c===t.me&&!t.autopilot||!s(c)||$t(c.y-o.y)>2||rt(c,o)>75||c.escapeUntil>t.time))for(let p of f?u:h){let g=gt(o,p),x=Fa(gt(o,c))||Fa(g)||1;if(f&&x*g<0)continue;let m=ne(rt(c,p)/Sn(c),.38,.85),[v,y]=Js(p,m+.16),_=ki(4.5,x*gt(o,{x:v,z:y})-5),M=tl(xt(o,{x:v,z:y}),Sn(o)*m-(f?0:7)),E=Nn(o,M,x*_),A=Nn(o,38,-x*(f?4:13));if(ct(...E)<14||ct(...A)<14)continue;let b=el(E[0]-c.x,E[1]-c.z),S=xt(c,{x:E[0],z:E[1]})/ki(b,1);if(b>68||S<-.45)continue;let w=b+(1-S)*18+rt(o,p)*.5+(g*x<0?24:0)-(l?38:0)-(d?12:0)-(f||h.length>1?18:0)-(c.task?.protect===o.i&&c.target===p?20:0);w>=r||(r=w,a={rider:o,helper:c,o:p,goal:E,exit:A,distance:b,phase:f?"screen":"rescue"})}}}return a}function Sg(t,e,n,i){if(!t.district||n.length<2)return!1;let s=Uw(t,e,n,i);if(s){let{rider:u,helper:f,o:d}=s;if(Sd(t,d,[{role:"break",b:u,rescue:s},{role:"relief",b:f,rescue:s}]),n=n.filter(c=>c!==u&&c!==f),!n.length)return!0;if(n.length===1)return Sd(t,e.target,[{role:"mark",b:n[0]}]),!0}let r=tl(...n.map(u=>rt(u,e.target)));if(!s&&!(e.commandUntil>t.time)&&r>(n.some(u=>u.task)?185:155)&&i.length>2)return!1;let a=Iw(t,e,n,i),o=new Set(n),l=a.flatMap(([u,f])=>{let d=f>1&&n.find(p=>o.has(p)&&p.y-u.y>7&&rt(p,u)<115&&!p.bank),c=Pw(u,f,n,d);return c.includes("drop")&&o.delete(d),c.map(p=>({role:p,o:u}))}),h=Dw(n,l);l.forEach((u,f)=>u.b=h[f]);for(let[u]of a)Sd(t,u,l.filter(f=>f.o===u));return!0}function Bh({tape:t,tasks:e}){let n=t.map(()=>0),i=e.map(()=>0);return(s,r)=>{let a=s.i,o=e[a][i[a]];if(o?.[0]===r.stepN){i[a]++;let[,f,d,c,p,g]=o;s.target=r.bikes[f],s.role=d,s.task=c?{active:!0,phase:c,goal:p==null?null:[p,g]}:null}let l=t[a][n[a]];if(l?.[0]!==r.stepN)return s.intent;n[a]++;let[,h,u]=l;return{steer:h,gas:!!(u&1),brake:!!(u&2),boost:!!(u&4),jump:!!(u&8)}}}var wg={regular:.18,elite:.06};function zw(t,e){let n=e.mistakeTrials=(e.mistakeTrials??0)+1;return Rr(Math.imul(t.seed,2654435761)^Math.imul(e.i+1,2246822507)^Math.imul(n,3266489909))}function kw(t,e,n){return e==="turn"?{...t,steer:n*.85+t.steer*.15}:{...t,gas:!1,boost:!1}}function Tg(t,e,n,i,s,r){if(!e.district||e.replay||t.simulation||e.mistakes===!1||!t.i&&!e.autopilot)return n;let a=e.time,o=t.target,l=t.mistake?.until>a?t.mistake:null;if(!l&&(a<.8||a<t.nextTrial||a<t.squad.recoverUntil))return n;if(!o?.alive||t.air||t.bank||t.deck.axis||t.deck.road||t.speed<32||n.jump||n.brake||n.hook||n.bend||t.escapeUntil>a||t.regroupUntil>a||t.yieldUntil>a||i.at!==1/0||i.cost>4||ct(t.x,t.z)<38||(o.x-t.x)**2+(o.z-t.z)**2>50**2||Math.abs(t.y-o.y)>7||l&&o.i!==l.target)return l&&(t.mistake=null),n;let h=l?.kind??(Math.abs(n.steer-t.turn)>.43?"turn":"coast"),u=l?.turn??t.turn;if(h==="coast"&&(t.boost||!l&&!n.gas))return n;let f=kw(n,h,u),d=r(t,e,f,s);if(d.at!==1/0||d.cost>4)return l?t.mistake=null:t.nextTrial=a+.2,n;if(!l){let c=zw(e,t),p=t.elite?wg.elite:wg.regular;if(t.nextTrial=a+1.6,c()>=p)return n;let g=(h==="turn"?.26:.4)+.12*c();t.mistake={kind:h,turn:u,since:a,until:a+g*(t.elite?.72:1),target:o.i},t.nextTrial=a+6,t.squad.recoverUntil=a+1.2}return f}var Zn=G,St=(t,e,n)=>Math.max(e,Math.min(t,n)),vs=(t,e)=>(t%e+e)%e,ys=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),Ag=Math.PI*2,Ba=15,Ks=156,Ed=2,Nw=new Zn(0,1,0),Fw=[[0,0,180],[0,0,73],[0,0,-80],[25,3,-170],[117,15,-237],[234,26,-234],[319,34,-164],[336,32,-60],[267,34,8],[143,38,12],[0,34,0],[-132,24,16],[-238,15,104],[-246,6,210],[-174,1,279],[-92,-3,255],[-83,-5,166],[-139,-5,63],[-205,3,-62],[-200,16,-172],[-287,31,-218],[-393,42,-153],[-410,49,-6],[-349,54,149],[-360,59,277],[-305,62,381],[-173,58,427],[-32,44,378],[2,21,293]],Vh=new No(Fw.map(t=>new Zn(...t)),!0);Vh.arcLengthDivisions=6e3;Vh.updateArcLengths();var fn=Vh.getLength(),Oa=Math.round(fn/2),Td=fn/Oa,nl=t=>Vh.getPointAt(vs(t,Oa)/Oa),Eg=Array.from({length:Oa},(t,e)=>{let n=nl(e),i=nl(e+1).sub(nl(e-1)).normalize(),s=i.clone().cross(Nw).normalize(),r=nl(e+5).add(nl(e-5)).addScaledVector(n,-2).dot(s)/(25*Td*Td),a=St(r*17,-.26,.26);return s.applyAxisAngle(i,a),{p:n,f:i,r:s,u:s.clone().cross(i).normalize(),k:r}});function Hh(t){let e=vs(t,fn)/Td,n=Math.floor(e)%Oa,i=Eg[n],s=Eg[(n+1)%Oa];return e%=1,{p:i.p.clone().lerp(s.p,e),f:i.f.clone().lerp(s.f,e).normalize(),r:i.r.clone().lerp(s.r,e).normalize(),u:i.u.clone().lerp(s.u,e).normalize(),k:i.k+(s.k-i.k)*e}}var Cg=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i),Ow=Array.from({length:15},(t,e)=>({s:64+fn*e/15,x:[0,7,-6,-8,5,8,0,-7,7,-5,0,6,-6,5,-4][e],jump:e==3||e==10}));function Ad(t){return Ow[vs(Math.round((vs(t,fn)-64)*15/fn),15)]}var il=[],Cd=3.25,Bw=6,bd=13;function Si(t,e,n,i,s,r,a="",o=r){let l=n-e,h=s-i,u=(c,p)=>a==="x"?(c-e)/l:a==="z"?(p-i)/h:0;function f(c,p){let g=St(u(c,p),0,1);return r+(o-r)*g*g*(3-2*g)}let d={code:t,x0:e,x1:n,z0:i,z1:s,h:r,end:o,axis:a,height:f,sample:u,contains:(c,p)=>c>=e-1e-5&&c<=n+1e-5&&p>=i-1e-5&&p<=s+1e-5,up(c,p){let g=St(u(c,p),0,1),x=6*g*(1-g)*(r-o);return new Zn(a==="x"?x/l:0,1,a==="z"?x/h:0).normalize()}};return il.push(d),d}var bg=Si("BASE",-Ks,Ks,-Ks,Ks,0);for(let t of[-43,43])Si("LINK",-90,90,t-16,t+16,13),Si("R1",-135,-90,t-16,t+16,0,"x",13),Si("R1",90,135,t-16,t+16,13,"x",0);Si("WEST",-90,-58,-27,27,13);Si("EAST",58,90,-27,27,13);Si("R2",-58,-20,-14,14,13,"x",26);Si("R2",20,58,-14,14,26,"x",13);Si("CROWN",-20,20,-76,76,26);Si("R3",-20,20,76,138,26,"z",0);Si("R3",-20,20,-138,-76,0,"z",26);function sl(t,e,n){let i=bg,s=0;for(let r=1;r<il.length;r++){let a=il[r];if(!a.contains(t,e))continue;let o=a.height(t,e);o>s&&o<=n&&(i=a,s=o)}return i}function Rd(t,e,n){for(let i of il){if(!i.axis||!i.contains(t,e))continue;let s=i.height(t,e)-n;if(s>.6&&s<3.36)return i}return null}function Rg(t,e=[0,150,0,0]){let[n,i,s,r=0]=e;Object.assign(t,{x:n,z:i,yaw:s,y:r,deck:bg,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,decision:0,top:0,plan:null,climbs:0}),rl(t)}function rl(t){let e=t.air?new Zn(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.r.crossVectors(t.f,t.u).normalize()}function Vw(t,e,n){let i=t.deck,s=t.y,r=sl(t.x,t.z,s+(t.air?.015:.56)),a=r.height(t.x,t.z);if(!t.air&&a<s-.58&&(t.air=!0,t.vy=St(t.vy,-7,8)),t.air){t.vy-=26*e,t.y+=e*t.vy;for(let o of il){if(!o.axis||!o.contains(t.x,t.z))continue;let l=o.height(t.x,t.z),h=o.height(t.p.x,t.p.z);l>=t.y&&l>=a&&s>=h-.001&&o.contains(t.p.x,t.p.z)?(r=o,a=l,t.vy=Math.min(t.vy,0)):s<=h-3.36&&l-t.y<3.36&&o.contains(t.p.x,t.p.z)&&(t.y=Math.max(a,l-3.36),t.vy=-Math.abs(t.vy)*.28,t.impact=.18)}t.y<=a+.001&&t.vy<=0&&(t.landing=St(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land"))}t.air||(t.y=a,t.vy=(a-s)/e,t.deck=r,i!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.y,t.top),t.h=t.air?t.y-a:0,t.vh=t.air?t.vy:0}var Id=(t,e)=>Math.floor(t/7)+64*Math.floor(e/7);function Ig(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>bd||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function Hw(t,e,n){let i=t.trail,s=t.p.clone();s.addScaledVector(t.f,-1.62),s.age=e,s.d=t.distance;let r=i.length<2||i[i.length-2].distanceToSquared(s)>1.21;if(r?i.push(s):i[i.length-1]=s,Ig(t,e),i.length<2||!n)return;let a=i[i.length-2];if(r){a.rider=t;for(let o=Math.floor((a.x-5.8)/7);o<=Math.floor((a.x+5.8)/7);o++)for(let l=Math.floor((a.z-5.8)/7);l<=Math.floor((a.z+5.8)/7);l++){let h=o+64*l,u=n.get(h);u||(u=[],n.set(h,u)),u.push(a)}}a.to=s,a.dx=s.x-a.x,a.dz=s.z-a.z,a.inv=1/(a.dx*a.dx+a.dz*a.dz+1e-6)}var Gw=t=>St(.43+t*.16,.43,1);function Pg(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}function Ww(t,e,n,i,s,r){if(!t.alive)return;let a=e?.trail,o=Math.sin(t.yaw),l=-Math.cos(t.yaw),h=null,u=0;for(let m=r?r.length:a.length-1;m>0;m--){let v=r?r[m-1]:a[m-1],y=r?v.to:a[m];if(r&&(e=v.rider,a=e.trail,!a.length||v.age<a[0].age)||e===t&&t.distance-v.d<5.4||Math.abs(t.x-v.x)>6||Math.abs(t.z-v.z)>6)continue;let _=y.x-v.x,M=y.z-v.z,E=_*_+M*M;if(E<1e-7)continue;let A=Math.sqrt(E);for(let b of[1.32,.66,0,-.66,-1.32]){let S=t.x+b*o-v.x,w=t.z+b*l-v.z,I=St((S*_+w*M)/E,0,1),D=S-I*_,F=w-I*M,z=v.y+(y.y-v.y)*I,V=t.y+b*t.f.y,P=a[a.length-1].d-v.d-(y.d-v.d)*I;if(V>z+Cd*Gw(P)-.06||V+1.86<z+.08)continue;let O=Math.hypot(D,F);O<3.1&&e!==t&&(t.near=!0),O<4.5&&(!t.shine||O<t.shine.d)&&(t.shine={d:O,owner:e,at:new Zn(v.x+_*I,z+1.35,v.z+M*I)});let H=.535-O;if(H<=u)continue;let K=-M/A,ee=_/A;K*D+ee*F<0&&(K=-K,ee=-ee),(I===0&&v===a[0]||I===1&&y===a[a.length-1])&&O>.001&&Math.abs(o*K+l*ee)>.535&&(K=D/O,ee=F/O);let Me=-(o*K+l*ee);u=H,h={owner:e,y:z,age:v.age+(y.age-v.age)*I,nx:K,nz:ee,into:Me,x:v.x+_*I,z:v.z+M*I}}}if(!h)return;e=h.owner;let{nx:f,nz:d,into:c,x:p,z:g}=h;if(e.flare={at:new Zn(p,t.y+.68,g),remaining:.44},c>.535&&c*t.speed>7.5){t.strike={...h,owner:e.i},s(t,e);return}let x=Math.max(0,c)*1.09;x>0&&(t.yaw=Math.atan2(o+f*x,-l-d*x),t.turn*=.24,t.speed*=Math.max(.63,Math.sqrt(Math.max(0,1-c*c))*.996)),t.x+=f*(u+.032),t.z+=d*(u+.032),t.grind=.22,t.near=!0,t.spark=new Zn(p,t.y+.68,g),t.cool<=0&&(t.cool=.18,i(t.i?"":"\u4FA7\u64E6  \xB7  \u6ED1\u79BB","graze",t)),rl(t)}function Xw(t,e,n){let i=t.x-e.x,s=t.z-e.z;if(Math.abs(t.y-e.y)>1.78||Math.hypot(i,s)>4)return;let r=1.07,a,o;for(let h of[-1.17,0,1.17])for(let u of[-1.17,0,1.17]){let f=i+h*t.f.x-u*e.f.x,d=s+h*t.f.z-u*e.f.z,c=Math.hypot(f,d);c<r&&(r=c,a=c?f/c:1,o=c?d/c:0)}if(r>=1.07)return;let l=Math.max(0,((e.f.x*e.speed-t.f.x*t.speed)*a+(e.f.z*e.speed-t.f.z*t.speed)*o)*.56);for(let[h,u]of[[t,1],[e,-1]]){h.x+=u*a*(1.08-r)*.5,h.z+=u*o*(1.08-r)*.5;let f=h.f.x*h.speed+a*u*l,d=h.f.z*h.speed+o*u*l,c=Math.atan2(f*h.r.x+d*h.r.z,f*h.f.x+d*h.f.z);h.yaw+=St(c,-.21,.21),h.speed=Math.max(5,Math.min(h.speed+2,Math.hypot(f,d))),h.cool<=0&&l>2&&(n(h.i?"":"\u8F66\u8EAB\u78B0\u649E","hit",h),h.cool=.37,h.impact=.22),rl(h)}}function Lg(t,e,n,i){for(let s of t.bikes){if(!s.alive){Ig(s,t.time);continue}s.near=!1,s.shine=null;for(let a of t.bikes)a.alive&&s.i<a.i&&Xw(s,a,n);let r=t.grid.get(Id(s.x,s.z));r&&Ww(s,null,e,n,i,r),s.alive&&(rl(s),Hw(s,t.time,t.grid))}}function Gh(t,e,n,i,s){if(t.cool=Math.max(0,t.cool-e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=Bw,t.energy-=.32;let l=t.y>=7&&!t.deck.axis&&sl(t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?"\u98DE\u964D":"\u8DC3\u5347","pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=St(t.energy+e*(t.boost?-.34:.088),0,1);let r=n.steer||0;t.turn=ys(t.turn,r,t.turn*r<0?15:10,e);let a=n.brake?12:t.boost?42:n.gas?33:22;t.speed=ys(t.speed,a,t.braking?5.8:t.boost?3.5:1.75,e),t.yaw+=e*t.turn*(t.air?.62:n.brake?3.1:t.boost?1.52:2.08),t.lean=ys(t.lean,t.turn*(t.air?.29:.81),9,e);let o=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*o,t.z-=Math.cos(t.yaw)*o,t.roll+=e*t.speed,t.distance+=e*t.speed,Vw(t,e,i),rl(t),Math.max(Math.abs(t.x),Math.abs(t.z))>Ks-.54){s(t);return}if(!t.air&&Rd(t.x,t.z,t.y)){s(t,null,"\u649E\u4E0A\u5761\u9053\u4FA7\u58C1");return}}var Dg=()=>{};function Pd(t){return{...t,p:t.p.clone(),f:t.f.clone(),u:t.u.clone(),r:t.r.clone(),bank:t.bank?{...t.bank}:null,parts:null,flare:null,simulation:t,shortcut:t.shortcut?{...t.shortcut}:null,climb:t.climb?{...t.climb}:null}}function al(t,e,n){let i=Pd(t),s=e.classic?Gh:$s,r=[];function a(){let p=i.p.clone().set(i.x,i.y,i.z);n&&(p.right=i.r.clone(),p.up=i.u.clone()),r.push(p)}a();let o={...t.intent},l,h;n&&(i.squad=Object.assign([],t.squad),i.squad[i.squad.indexOf(t)]=i,l={...e,me:i,autopilot:!0,bikes:e.bikes.map(p=>p===t?i:p)},t.target?.alive&&(h=al(t.target,e),i.target={...t.target,p:t.target.p.clone()},l.bikes[i.target.i]=i.target),i.plan=null,i.decision=0);let u=t.task?.active&&t.task.goal,f=u&&!t.task.drive&&["shadow","overtake","squeeze","cover","backstop","wait","pincerLeft","pincerRight"].includes(t.task.phase),d=()=>{i.alive=!1},c=1/60;for(let p=0;p<120&&i.alive;p++){if(i.clock=e.time+p*c,n&&p%12===0){if(l.time=i.clock,h){let g=h[Math.min(p/2,h.length-1)],x=l.bikes[t.target.i];x.p.copy(g),x.x=g.x,x.y=g.y,x.z=g.z,f&&(i.task={...t.task,goal:[u[0]+g.x-t.target.x,u[1]+g.z-t.target.z]})}o={...n(i,l)}}else if(p>0&&(o.jump=!1),p%12===10&&(o.brake=!1),!n&&p>=21&&!i.bank&&(o.steer=0,u)){let g=u[0]-i.x,x=u[1]-i.z,m=g*Math.sin(i.yaw)-x*Math.cos(i.yaw);m>4&&(o.steer=ne(1.94*Math.atan2(g*Math.cos(i.yaw)+x*Math.sin(i.yaw),m)-i.turn*.16,-1,1))}if(s(i,c,o,Dg,d),!e.classic&&i.alive){let g=e.grid.get(Ui(i.x,i.z));g&&jo(i,null,c,Dg,d,g.filter(x=>i.clock-x.age<=kn))}i.alive&&p%2===1&&a()}return r}var qw=()=>{},Ug=1/30,Ng=18,Wh=27,Fg=(t,e)=>(t.x-e.x)**2+(t.z-e.z)**2<72**2;function Og(t,e,n,i){let s=Pd(e),r={...n},a=[];for(let o=0;o<=i;o++){if(o>0){if(s.clock=t.time+o*Ug,o>5&&(r.brake=!1),o>11&&!r.bend&&(r.steer=0),$s(s,Ug,r,qw,()=>{s.alive=!1}),!s.alive)break;r.jump=!1}a.push({x:s.x,y:s.y,z:s.z,fx:s.x+1.35*s.f.x,fz:s.z+1.35*s.f.z,tx:s.x-1.62*s.f.x,tz:s.z-1.62*s.f.z,ty:s.y-1.62*s.f.y})}return a}function zg(t,e){return t.y-e.ty>=Rt||e.ty-t.y>=1.85?1/0:(t.fx-e.tx)**2+(t.fz-e.tz)**2}function kg(t,e,n){let i=0,s=n?Wh:Ng;for(let r=1;r<=s&&r<t.length&&r<e.length;r++){let a=t[r],o=e[r];if(Math.abs(a.y-o.y)<1.9){let l=(a.x-o.x)**2+(a.z-o.z)**2;if(l<2.65**2)return(n?150:80)-r;n&&r>=6&&l<5**2&&(i=28)}for(let l=0;l<r;l++){let h=Math.min(zg(a,e[l]),zg(o,t[l]));if(h<1.52**2)return(n?190:120)-r;n&&r>=6&&h<3**2&&(i=28)}}return i}function Yw(t,e,n,i){let{bike:s,input:r}=e;if(e.manual||s.air||s.bank||r.jump||s.escapeUntil>t.time||s.deck.axis||s.deck.road)return[];let a=t.bikes.filter(u=>u.alive&&u.team!==s.team&&Fg(s,u)),o=[],l=(u,f)=>{let d=n(s,t,u,a);if(d.at!==1/0||d.cost>10)return;let c=Og(t,s,u,i);c.length<=i||o.push({input:u,path:c,cost:f+d.cost*.6+(s.task?.drive?4:0)})},h=i===Wh?[-1,-.5,-.24,0,.24,.5,1]:[-1,0,1];for(let u of h){let f=6+Math.abs(u-(r.steer||0))*3;u!==r.steer&&l({gas:!0,steer:u,boost:r.boost,brake:r.brake},f),(!r.boost||i===Wh)&&!r.brake&&s.speed>32&&!(s.releaseUntil>t.time)&&l({gas:!0,steer:u,brake:!0},f+3)}return s.jumpLock<=0&&s.energy>=.36&&!r.boost&&!r.brake&&l({gas:!0,steer:r.steer,jump:!0},21),o}function Zw(t,e,n){let i=[],s=new Set,r=e.some(c=>c.manual)?Wh:Ng,a=0,o=e.map(()=>[]);function l(c){var x;let{bike:p,input:g}=e[c];return(x=o[c])[0]??(x[0]={input:g,path:Og(t,p,g,r),cost:0})}for(let c=1;c<e.length;c++)for(let p=0;p<c;p++){let g=e[c].manual||e[p].manual;if(g?rt(e[c].bike,e[p].bike)>112:!Fg(e[c].bike,e[p].bike))continue;let x=kg(l(c).path,l(p).path,g);i.push({i:c,j:p,player:g}),x&&(s.add(c),s.add(p),a+=x)}if(!a)return;for(let c of s)o[c].push(...Yw(t,e[c],n,r));let h=e.map(()=>[]);for(let{i:c,j:p,player:g}of i){let x=o[c].map(m=>o[p].map(v=>kg(m.path,v.path,g)));h[c].push({j:p,table:x})}let u=[],f;function d(c,p){if(!(p>=a)){if(c===e.length){a=p,f=u.slice();return}for(let g=0;g<Math.max(1,o[c].length);g++){u[c]=g;let x=o[c][g]?.cost||0;for(let{j:m,table:v}of h[c])x+=v[g][u[m]];d(c+1,p+x)}}}d(0,0),f?.forEach((c,p)=>{if(!c)return;let g=e[p],x=g.bike;g.input=x.plan=o[p][c].input,g.yielding=!0,x.mistake=null,x.counter=null,x.decision=x.yieldUntil=t.time+.099,x.task&&(x.task.mate=null)})}function $w(t,e){let n=[];for(let r of e){let a=r.bike;if(!(e.length<3||r.manual||a.bank||a.shortcut||a.perchAt>t.time||a.climbAfter>t.time)&&!(a.task?.active&&!a.deck.axis)){if(a.deck.axis||a.air||a.y>24){a.levelOrder&&n.push({b:a,cost:-500-a.y,m:a.rampOrder});continue}for(let o of br){if(!o.up||Math.abs(o.y-a.y)>1)continue;let l=o.x-a.x,h=o.z-a.z,u=Math.hypot(l,h),f=o.fx*a.f.x+o.fz*a.f.z,d=u+Math.hypot(o.x-a.target.x,o.z-a.target.z)*.36+(1-f)*46+Math.max(0,-l*o.fx-h*o.fz)*.8-a.y*6-(o===a.rampOrder?95:0)-(a.levelOrder===2?50:0);n.push({b:a,cost:d,m:o})}}}n.sort((r,a)=>r.cost-a.cost);let i=new Set;for(let{bike:r}of e)r.levelOrder=e.length>=3?0:null,r.rampOrder=null;let s=2;for(let{b:r,m:a}of n)if(!(r.levelOrder||a&&i.has(a))&&(r.levelOrder=s--,r.rampOrder=a,a&&i.add(a),s<=4-e.length))break}function Jw(t){if(t.length===1)return t[0].role==="duel"?"\u6B8B\u5C40\u5BF9\u51B3":"\u5355\u8F66\u5E94\u6218";let e=t.find(i=>i.role==="relief");if(e)return e.bike.task.phase==="screen"?"\u62C6\u89E3\u5939\u51FB":"\u63A9\u62A4\u7A81\u56F4";if(t.some(i=>i.role==="runner"))return"\u7ED5\u8DEF\u622A\u51FB";let n=new Map;for(let{target:i}of t)n.set(i,(n.get(i)||0)+1);return n.size===1?["","","\u53CC\u8F66\u5939\u51FB","\u4E09\u8F66\u5C01\u9501","\u5168\u961F\u5408\u56F4"][t.length]:[...n.values()].sort((i,s)=>s-i).join("\uFF0B")+" \u5206\u9632"}var Xh=class{approach(e,n){if(e.length<2)return 0;let i=e.slice().sort((r,a)=>rt(r,n)-rt(a,n)).slice(0,2),s=0;for(let r of i){let a=n.x-r.x,o=n.z-r.z;s+=6*(1-(r.f.x*a+r.f.z*o)/Math.max(1,Math.hypot(a,o)))}return s-(n.jumpLock>1.5?8:0)}coordinate(e,n,i,s,r){r(e,n,i,s);let a=i.map(o=>({bike:o,target:o.target,role:o.role,manual:o===e.me&&!e.autopilot}));$w(e,a),this.plan={time:e.time,focus:n.target,orders:a,tactic:Jw(a),pending:!0}}drive(e,n,i,s){if(!this.plan)return;let{orders:r,pending:a}=this.plan,o=a;for(let l of r){let h=l.bike;if(h.clock=e.time,l.manual&&!a){let u=this.lastInput;o=n.steer!==u.steer||n.brake!==u.brake||n.boost!==u.boost||n.jump!==u.jump||n.gas!==u.gas}l.manual&&o&&(this.lastInput={...n}),l.input=l.manual?n:i(h,e)}o&&r.length>1&&Zw(e,r,s),this.plan.pending=!1;for(let l of r)l.bike.intent=l.input}};var{abs:an,sign:Va,min:Dd,max:Bg,hypot:Gg,sin:Vg,cos:Hg,atan2:Kw}=Math,jw=(t,e)=>t.f.x*e.dz-t.f.z*e.dx,_s=(t,e)=>Gg(t.x-e.x,t.z-e.z),ol=(t,e)=>t.f.x*(e.x-t.x)+t.f.z*(e.z-t.z);function qh(t){if(t.bank||t.y<-.1||t.y>6||t.deck.road)return null;let e=ct(t.x,t.z);if(e<15||e>119)return null;let n=vi(t.x,t.z),i=Gt(n),s=jw(t,i);return an(s)<.77?null:{s:n,d:e,p:i,dir:Va(s)}}function Yh(t,e,n){let i=2*pt+Da*(1-n/Pt),s=t.s-t.p.q*_n,r=t.p.q*i+Dd(2*pt,s)+Bg(0,s-2*pt)*(1-n/Pt),a=La(r+e*t.dir,4*i),o=a%i,l=Math.floor(a/i)*_n+Dd(o,2*pt)+Bg(0,o-2*pt)/(1-n/Pt),h=Gt(l);return{x:h.x+h.dx*n,z:h.z+h.dz*n}}var Ud=(t,e,n=0,i=0)=>t.point(e===1?n:Ar-n,i),Wg=(t,e)=>e.dir===1?e.road.s(t.x,t.z):Ar-e.road.s(t.x,t.z);function Xg(t,e,n,i){let s=e.runner;if(s?.alive&&s.shortcut){let u=s.shortcut;if(Wg(s,u)>=0||u.enemy.alive&&qh(u.enemy)&&(!(e.order>t.time)||i===u.enemy))return;s.shortcut=null}if(e.runner=null,n.length<2||!i||!t.district)return;let r=qh(i);if(!r||r.p.bend||r.d>95||!n.some(u=>u!==s&&_s(u,i)<110&&u.f.dot(i.f)>.68))return;let o=1/0,l=null,h;for(let u of z0)for(let f of[-1,1]){let d=Ud(u,f),c=Ud(u,-f),p=ol(i,d);if(p>175||p<-208||_s(i,d)>231)continue;let g=f===1?u.sx:0,x=f===1?0:u.sz;if(g*i.f.x+x*i.f.z<.87)continue;let v=(2*(pt-k0)+Math.PI*.5*(Pt-r.d)+p)/ne(i.speed,38,53);for(let y of n){if(!y.i&&!t.autopilot||y.air||y.bank||y.deck.road||t.time<y.noCutUntil)continue;let _=ct(y.x,y.z),M=ol(y,d);if(_<52||_>104||M<36||M>200||y.f.dot(i.f)<.84)continue;let E=_s(y,d);if(E>218||E-M>28)continue;let A=0;for(let w of t.bikes){if(!w.alive||w===y||_s(y,w)>52)continue;let I=ct(w.x,w.z);I>_+1&&I<101&&ol(y,w)>-7&&A++}let b=v-(E+Ar+38)/ne(y.speed,41,52);if(b<.45||A>1)continue;let S=A*48+(100-_)*1.6+an(b-2.7)*6-(y.elite?5:0);S<o&&(o=S,l=y,h={road:u,dir:f,enemy:i,issued:t.time,gain:b,exit:c,offset:ne((_-84)*.45,-8,8)*f})}}l&&(e.runner=l,l.shortcut=h,l.plan=null,l.counter=null)}function Dr(t,e,n=!1,i=!1){let s=e.x-t.x,r=e.z-t.z,a=Kw(s*Hg(t.yaw)+r*Vg(t.yaw),s*Vg(t.yaw)-r*Hg(t.yaw));return{steer:ne(a*1.98-t.turn*.16,-1,1),gas:!i,boost:n&&an(a)<.45}}function Ld(t,e){t.shortcut=null,t.noCutUntil=e.time+3,t.squad.runner===t&&(t.squad.runner=null)}function Qw(t,e){let n=t.shortcut;if(!n)return null;let i=Wg(t,n),s=n.road.w(t.x,t.z);if(t.bank||t.y<-.01||e.time-n.issued>21||!n.arrived&&i>20&&i<Ar-10&&an(s)>Un+5)return Ld(t,e),null;if(!n.arrived&&i<Ar-1){let l=i<-46?-24:i<-19?4:i+41;return Dr(t,Ud(n.road,n.dir,l,n.offset),i>16&&i<Ar-95&&n.gain<2&&(t.boost||t.energy>.54))}n.arrived=!0;let r=1/0,a=null,o;for(let l of e.bikes){if(!l.alive||l.team===t.team||l.bank||l.deck.road||l.y>5||t.squad.commander&&l!==t.target)continue;let h=qh(l);if(!h)continue;let u=n.dir===1?-l.f.z*n.road.sz:-l.f.x*n.road.sx,f=_s(t,l);if(u<.43||f>350||ol(l,t)<-25)continue;let d=t.squad.some(p=>p.alive&&p!==t&&_s(p,l)<58&&p.f.dot(l.f)>.6),c=f-(d?80:0)-(n.enemy===l?28:0)-(t.squad.target===l?22:0);c<r&&(r=c,a=l,o=h)}if(a){n.enemy=a;let l=_s(t,a);if(l<49){let u=Va(ct(t.x,t.z)-o.d)||1,f=Yh(o,ne(l*.52+5,9,26),ne(o.d-u*13,23,95));return Ld(t,e),t.intercept=a,t.interceptPoint=f,t.interceptUntil=e.time+Dd(.77,l/45),Dr(t,f,!0)}let h=ne(o.d+15,31,96);return Dr(t,Yh(o,ne(l*.52+12,14,145),h))}return Ld(t,e),null}function qg(t,e){if(!e.district)return null;if(t.shortcut){let g=Qw(t,e);if(g)return g}if(t.bank||t.air)return null;if(t.deck.road){let g=t.deck.road,x=Va(t.f.x*g.dx+t.f.z*g.dz)||1,m=g.s(t.x,t.z);return Dr(t,g.point(m+43*x,ne(g.w(t.x,t.z),-10,10)),t.boost||t.energy>.65)}if(t.role==="duel")return null;let n=qh(t);if(!n)return null;if(t.interceptUntil>e.time&&t.intercept?.alive&&(!t.squad.commander||t.intercept===t.target))return Dr(t,t.interceptPoint,!0);let i=null,s=1/0,r=0,a=0,o=0,{d:l,dir:h,p:u}=n;for(let g of e.bikes){if(!g.alive||t===g||g.bank||an(g.y-t.y)>4)continue;let x=g.x-t.x,m=g.z-t.z;if(Gg(x,m)>155||g.f.dot(t.f)<.56||(o++,g.team===t.team||t.squad.commander&&g!==t.target))continue;let y=(x*u.dz-m*u.dx)*h,_=ct(g.x,g.z)-l,M=an(y-5)*.51+an(_)-(g===t.target?t.squad.order>e.time?36:6:0);M<s&&(s=M,i=g,r=y,a=_)}if(!i&&!(o&&t.squad.runner?.alive))return t.paceStart=null,null;if(t.squad.order>e.time&&t.target?.alive&&t.target!==i||t.distance<t.attackThrough)return null;(t.paceStart==null||t.distance-t.lastAlong>130)&&(t.paceStart=t.distance),t.lastAlong=t.distance;let f=ne(195+o*173+80*t.style,210,1370);if(t.distance-t.paceStart>f&&!u.bend&&!t.squad.runner?.alive)return t.paceStart=null,t.attackThrough=t.distance+ne(760-52*o,320,680),null;let d=ne(l,29,84),c=!1,p=!1;if(i){let g=an(r)<24&&an(a)<26,x=t.squad.some(_=>_!==t&&_.alive&&an(_.y-t.y)<3&&_s(_,i)<37&&_.f.dot(t.f)>.81&&(ct(_.x,_.z)-ct(i.x,i.z))*a>0),m=x?3.35:5.25,v=Va(a||t.style)*(an(a)-m);if(d=ne(l+ne(v,-3.3,3.3),29,84),c=r>13&&(an(a)>3||r>39),g&&an(a)<2.9&&(d=ne(l-Va(a||1)*4.5,26,86)),g&&i.boost&&r>0&&(c=!0),t.role==="evade"&&an(a)<7&&r>-12&&(c=!0),r<-6&&r>-19&&an(a)<11&&an(a)>2.7&&(x||t.elite||t.role==="cross")&&!u.bend&&!t.squad.some(M=>M!==t&&M.alive&&_s(M,t)<28&&ol(t,M)<6&&(ct(M.x,M.z)-l)*a>0&&an(ct(M.x,M.z)-l)<an(a)+3)){let M=Yh(n,19,ne(l+a+Va(a)*5,22,88));return Dr(t,M,!0)}r<-28&&i.speed<39&&l>36&&(p=!0)}return Dr(t,Yh(n,u.bend?29:38,d),c,p)}var Yg=()=>{};function Zg(t){t.alive=!1}function $g(t,e,n,i){let s={...t,p:t.p.clone(),u:new te,r:t.r.clone(),f:t.f.clone(),parts:null,flare:null,simulation:t},r=1/60;for(let a=0;a<i;a++){if(a===9&&n.brake&&(n={...n,brake:!1}),n.hook&&a===Math.ceil(n.hook*60)&&(n={steer:-n.steer,gas:!0,brake:!0}),$s(s,r,n,Yg,Zg),!s.alive)return a;let o=e.grid.get(Ui(s.x,s.z));if(o&&jo(s,null,r,Yg,Zg,o),!s.alive)return a}return 1/0}function Jg(t,e,n,i,s){if(t.bank||t.lookAgain>e.time&&!n.jump&&!n.hook)return n;t.lookAgain=e.time+.064;let r=n.jump?68:t.air?47:35,a=$g(t,e,n,r);if(a===1/0||a>31&&!n.jump)return n;let o=a,l=n,h=!t.air&&t.jumpLock<=0&&t.energy>=.32;for(let u of[n.steer,0,-1,1,-.53,.53]){for(let f=0;f<4;f++){if(f===2&&!h||f===3&&!ms(t)||f===1&&t.brakeTime>.15)continue;let d={steer:u,gas:!0,brake:f===1,jump:f===2,boost:f===3},c=s(t,e,d,i);if(c.at<.15&&a>14)continue;let p=$g(t,e,d,d.jump?64:38),g=(p===1/0?54:p)-Math.min(11,c.cost*.18)-Math.abs(n.steer-u)*2-(d.jump?4:0)-(d.brake?1:0);if(g>o&&(o=g,l=d),g>53)break}if(o>53)break}return l!==n&&(t.counter=null,t.escapeUntil=e.time+.098,t.escapes=(t.escapes||0)+1),l}var{abs:Zh,cos:kd,sin:Nd,max:Kg,min:zd}=Math,Yt=.05,jg=21;function ll(t,e=!1){let n=[],i=[t.turn,0,-1,1,-.65,.65].map((s,r)=>({steer:s,primary:r<2}));if(e){i.push({steer:-.4},{steer:.4}),t.air||i.push({steer:-1,delay:5},{steer:1,delay:5}),t.energy>.14&&i.push({steer:0,sprint:!0,primary:!0});let s=Kg(t.jumpLock,(.32-t.energy)/.088,0);!t.air&&s<.86&&i.push({steer:0,launch:s})}for(let{steer:s,sprint:r,launch:a,primary:o,delay:l}of i){let h=t.x,u=t.z,f=t.yaw,d=t.speed,c=t.turn,p=[];p.primary=o,p.jump=a!=null;let g=t.y,x=t.vy,m=t.air;for(let v=1;v<=jg;v++){a!=null&&!m&&v*Yt>a&&(x=15.8,m=!0);let y=!m&&Zh(s)===.65&&v<=4;d=Ir(d,y,r?v*Yt*.34<t.energy:a==null&&t.boost&&v<10,!0,Yt);let _=v<=l?t.turn:s;c+=(_-c)*(c*_<0?.53:.39),f+=c*ri(d,m,y?v*Yt:0)*Yt;let M=Nd(f),E=-kd(f);if(h+=M*Yt*d,u+=E*Yt*d,m){let A=Mi(t,h,u,g+.02).height(h,u);g+=x*Yt-13*Yt*Yt,x-=26*Yt,g<=A&&x<0&&(g=A,m=!1)}p.push({x:h+M*1.25,z:u+E*1.25,dx:M,dz:E,height:g})}n.push(p)}return n}function cl(t,e,n,i){let s=t.x,r=t.z,a=t.yaw,o=t.turn,l=t.speed,h=s-1.62*Nd(a),u=r+1.62*kd(a),f=0,d=0;for(let c=0;c<15;c++){let p=e.hook?(c+1)*Yt>=e.hook&&(c+1)*Yt<e.hook+.13:e.brake&&c<4;l=Ir(l,p,e.boost,e.gas,Yt);let g=e.hook?(c+1)*Yt<e.hook?e.steer:(c+1)*Yt<2*e.hook+.06?-e.steer:0:c<9?e.steer:0;o+=(g-o)*(o*g<0?.53:.39),a+=o*ri(l,!1,p?(c+1)*Yt:0)*Yt;let x=Nd(a),m=-kd(a);s+=x*Yt*l,r+=m*Yt*l;let v=s-1.62*x,y=r-1.62*m;i&&i.line.push({x:s,z:r,ex:v,ez:y,fx:s+1.25*x,fz:r+1.25*m});let _=v-h,M=y-u,E=1/(_*_+M*M);for(let A=0;A<n.length;A++){if(d>>A&1)continue;let b=n[A];for(let S=c+1;S<jg;S++){let w=b[S],I=w.x-h,D=w.z-u;if(Zh(I)>4.4||Zh(D)>4.4)continue;let F=Kg(0,zd(1,(I*_+D*M)*E));if((I-F*_)**2+(D-F*M)**2>1.82)continue;let z=Zh(x*w.dz-m*w.dx);if(z<(i?.56:.48)||i&&(w.height>t.y+Rt*zi((S-c)*l*Yt)-.1||w.height<t.y-1.6))continue;let V=(1.31-S*.04)*(A===0?1.7:1)*zd(1,z*1.28)*(S-c<6?1.3:1);f+=V,i&&(i.cover[A]=V*(S-c<=4?1.65:1),(A===0||A===1)&&(i.first=zd(i.first,(S+1)*Yt))),d|=1<<A;break}}h=v,u=y}return f}var{abs:wn,cos:Jh,sin:Qg,atan2:eT,min:hl,max:Ha,sign:Fd}=Math;function tT(t,[e,n]){let i=e-t.x,s=n-t.z;return eT(i*Jh(t.yaw)+s*Qg(t.yaw),i*Qg(t.yaw)-s*Jh(t.yaw))}function nT(t,e,n){let i=gt(n,t),s=gt(n,e),r=Fd(i)||-Fd(s)||(t.i<e.i?-1:1),a=i*s>0&&(wn(i)>wn(s)||wn(i)===wn(s)&&t.i>e.i);return r*(a?10:5.6)}function iT(t,e,n){let i=t.task,s=xt(n,t),r=gt(n,t),a=nT(t,e,n);if(s>15||wn(r)>50||Jh(n.yaw-t.yaw)<.42||t.air||t.deck.axis)return;let o=s+ne(15+wn(r)*.55,17,40),l=Nn(n,o,a+n.turn*ne(o*.27,0,9));ct(...l)<15||(i.goal=l,i.active=!0,i.boost=s<10&&(s<2||Jh(t.yaw-n.yaw)>.86),i.coast=i.slow=!1,i.phase=n.air&&t.role==="catch"?"stageLanding":a<0?"pincerLeft":"pincerRight",i.until=0)}function ex(t,e){for(let n=0;n<t.length;n++){let i=t[n],s=e[n];if((i.x-s.x)**2+(i.z-s.z)**2<3.2**2)return!0;for(let r=0;r<n;r++)if((i.fx-e[r].ex)**2+(i.fz-e[r].ez)**2<2.1**2||(s.fx-t[r].ex)**2+(s.fz-t[r].ez)**2<2.1**2)return!0}return!1}function tx(t,e,n,i,s,r){let a=!t.i&&!i.autopilot,o=t.task,l=tT(t,o.goal),h=a?{steer:t.turn,boost:t.boost,brake:t.braking,gas:!0}:{steer:ne(l*1.94-t.turn*.16,-1,1),gas:!o.coast,brake:!!o.slow,boost:o.boost&&wn(l)<.8&&ms(t)},u=i.bikes.filter(c=>c.alive&&c!==t&&c!==e&&wn(c.x-t.x)<72&&wn(c.z-t.z)<72),f=[];function d(c,p=!1){let g={k:c,line:[],cover:Array(s.length).fill(0),first:1/0,defaultLine:p};cl(t,c,s,g);let x=a?{cost:0,at:1/0}:r(t,i,c,u);x.at!==1/0||x.cost>10||(g.cost=x.cost*.38+wn(c.steer-h.steer)*.74+wn(c.steer-t.turn)*.2+(c.brake?.28:0),f.push(g))}if(d(h,!0),a)return f;for(let c of[-1,-.72,-.4,0,.4,.72,1])d({steer:c,gas:!0,boost:h.boost}),wn(c)>.5&&t.speed>33&&t.brakeTime<.14&&!(t.releaseUntil>i.time)&&d({steer:c,gas:!0,brake:!0});return f}function $h(t,e,n,i){if(!t.i&&!e.autopilot)return;let s=t.task;s.phase=i,s.until=0,s.drive=n.k,s.expires=e.time+.105,s.goal=[n.line[8].x,n.line[8].z],t.decision=0,t.counter=null}function sT(t,e,n,i){let s=ct(i.x,i.z);if(s>46||i.deck.axis||Math.max(rt(e,i),rt(n,i))>185)return!1;let r=Gt(vi(i.x,i.z)),a=i.f.x*r.dz-i.f.z*r.dx;if(!i.bank&&wn(a)<.55)return!1;let o=g=>xt(i,g)-.5*ct(g.x,g.z)+(g.bank?120:0)-(g.innerUntil>t.time?65:0),l=o(e)<o(n)?e:n;if(l.air||l.bank||l.deck.axis||l.y>1||l.task.jump||!l.i&&!t.autopilot||ct(l.x,l.z)>110)return!1;let u=Fd(a),f=ne(28+rt(l,i)*.38,34,81),d=Gt(vi(l.x,l.z)+u*f),c=ne(s+20,26,54),p=l.task;return l.innerUntil=t.time+.85,p.goal=[d.x+d.dx*c,d.z+d.dz*c],p.active=!0,p.phase="insideLine",p.coast=p.slow=!1,p.boost=xt(i,l)<5,!0}function rT(t,e,n,i,s){if(e.task.pair=n.task.pair=!0,sT(t,e,n,i)||i.bank||i.deck.axis||e.bank||n.bank||e.deck.axis||n.deck.axis||e.deck.road||n.deck.road||e.role==="drop"||n.role==="drop")return;let r=rt(e,i),a=rt(n,i);if(hl(r,a)>145||wn(e.y-n.y)>4||!i.air&&Ha(wn(e.y-i.y),wn(n.y-i.y))>2)return;for(let[_,M]of[[e,n],[n,e]])_.task.phase!=="leap"&&rt(_,i)<120&&iT(_,M,i);if(e.air||n.air||!e.task.active||!n.task.active||e.task.jump||n.task.jump||hl(r,a)>46||Ha(r,a)>89)return;let o=rt(e,n)<35;if(!o&&Ha(xt(i,e),xt(i,n))<3)return;let l=ll(i,!0),h=tx(e,n,i,t,l,s),u=tx(n,e,i,t,l,s),f=l.some(_=>_.jump);if(!h.length||!u.length)return;let d=o&&(!h[0].defaultLine||!u[0].defaultLine||ex(h[0].line,u[0].line)),c=d?-1/0:1.75,p;for(let _ of h)for(let M of u){let E=-_.cost-M.cost,A=1/0;for(let S=0;S<l.length;S++){let w=Ha(_.cover[S],M.cover[S]);A=hl(A,w),E+=w*(l[S].primary?1.6:l[S].jump?2:.53)}A>0&&(E+=5+A*4);let b=hl(_.first,M.first);b<1/0&&(E+=f?Ha(0,.59-b)*7:1),f&&Ha(_.first,M.first)<1/0&&(E-=5),!(b===1/0&&!d)&&(E<=c||ex(_.line,M.line)||(c=E,p=[_,M]))}if(!p)return;let[g,x]=p;if((e.i&&n.i||t.autopilot)&&(e.task.mate=n.i,n.task.mate=e.i),hl(g.first,x.first)===1/0){d&&($h(e,t,g,g.defaultLine?e.task.phase:"yield"),$h(n,t,x,x.defaultLine?n.task.phase:"yield"));return}let m=g.first<=x.first,v=f?"guardJump":"guardTurn",y=i.air?"landing":"pairCut";$h(e,t,g,m?y:v),$h(n,t,x,m?v:y)}function nx(t,e,n){e=e.filter(i=>i.task&&i.role!=="break"&&i.role!=="relief");for(let i of e){let s=e.filter(r=>r.target===i.target);s.length===2&&s[0]===i&&rT(t,i,s[1],i.target,n)}}var{abs:Ur,sin:Ms,cos:js,hypot:aT,min:oT,max:ix,sign:Od,atan2:lT}=Math;function Kh(t,e,n,i,s){if(t.bank){let u=Gt(t.bank.s+(t.speed*e+s)*t.bank.dir),f=ne(12+i*t.bank.dir,10,26);return[u.x+f*u.dx,u.z+f*u.dz]}let r=oT(e,.83),a=n*r*.5,o=t.speed*r*(Ur(a)<.001?1:Ms(a)/a),l=t.yaw+2*a,h=t.speed*(e-r)+s;return[t.x+o*Ms(t.yaw+a)+h*Ms(l)+i*js(l),t.z-o*js(t.yaw+a)-h*js(l)+i*Ms(l)]}function Bd(t,e,n,i,s,r){let a=n.time,o=a-(n.duelSince||0),l=ms(t),h=js(e.yaw-t.yaw),u=Ur(s),f=e.jumpLock>1.25,d=Od(s)||(t.style>0?1:-1),c=Ur(t.y-e.y)<4;t.curve=.53*(t.curve||0)+.47*e.turn*ri(e.speed,e.air,e.brakeTime);let p=Ur(t.curve)>.32?t.curve*.84:0;if(t.push&&h>.55&&Ur(i)<44&&u<28&&!t.air){let S=-Od(t.x*js(t.yaw)+t.z*Ms(t.yaw)),w=ct(t.x,t.z)<61;if(!t.gambit||t.gambit.recover<a){let I=w?S:i<0?d:-d;t.gambit={goal:Kh(e,0,p,I*54,i-12),slow:!0,until:a+.86,recover:a+1.9}}if(a<t.gambit.until)return t.gambit}if(t.slash?.until>a&&c)return t.slash;if(c&&h>.42&&i>4&&i<30&&u<19&&!t.air){let S=Kh(e,0,p,-d*18,i-4);return t.slash={goal:S,slow:i>7||u<9,until:a+.43},t.slash}if(c&&i>4.8&&i<29&&u<17&&h>-.35&&(h>.64||s*Ms(t.yaw-e.yaw)<0)&&!t.air){let S=ne(u/32+.14,.22,.59),w=Kh(e,S,p,-d*13,6);return t.slash={goal:w,boost:l&&i<14,until:a+S*.88},t.slash}let g=i<3&&h>.42,x=g&&u<21,m=g?d*(f?4.8:7.3):0;g&&p&&u>8&&(m=Od(p)*5.5),h<-.6&&u<18&&(m=d*(3.4+1.25*t.style));let v=x||r>45&&h>-.35||f&&r<67,y=l&&v,_=ix(32,(y?57:45)*.76+t.speed*.24),M=(f?5:9)+t.style*2,E,A=1/0;for(let S=1;S<=16;S++){let w=S*.125,I=Kh(e,w,p,m,M),D=I[0]-t.x,F=I[1]-t.z,z=Ur(lT(D*js(t.yaw)+F*Ms(t.yaw),D*Ms(t.yaw)-F*js(t.yaw))),V=aT(D,F)/_+.14*z*z,P=Ur(V-w)+.105*w+ix(0,9-ct(I[0],I[1]))*.053;P<A&&(A=P,E=I)}if(r>54){let S=qt-(o>9?44:27);if(E=E.map(w=>ne(w,-S,S)),o>8&&!x){let w=(Math.floor(o/4+t.style)%2?1:-1)*12;E[0]+=js(e.yaw)*w,E[1]+=Ms(e.yaw)*w}}let b=c&&i>3&&i<18&&u>7&&u<21&&h>.7&&t.speed>e.speed+6;return{goal:E,boost:y,slow:b}}var{abs:ye,sin:Ga,cos:Wa,hypot:Fi,min:Ss,max:pn,sign:Ni,atan2:cT}=Math,hT=(t,e,n)=>cT((e-t.x)*Wa(t.yaw)+(n-t.z)*Ga(t.yaw),(e-t.x)*Ga(t.yaw)-(n-t.z)*Wa(t.yaw));function Vd(t){if(t.air)return null;for(let e of br){if(!e.up||ye(e.y-t.y)>1)continue;let n=e.x-t.x,i=e.z-t.z,s=n*e.fx+i*e.fz,r=ye(n*e.fz-i*e.fx);if(s>-2&&s<70&&r<12&&t.f.x*e.fx+t.f.z*e.fz>.88)return e}return null}var sx=[0,1,2,1,2,1,0,2,1,0,1,2],uT=[[0,0],...[0,1,2,3].map(t=>us(t,(en.x0+en.x1)/2,-(en.near+en.far)/2))];function fT(t,e){let n=t.deck;if(n.road||n.h<1)return null;let i=1/0,s=null;for(let[r,a]of[[n.x0-16,e.z],[n.x1+16,e.z],[e.x,n.z0-16],[e.x,n.z1+16],...uT]){if(Mi(t,r,a,t.y+.1).height(r,a)>t.y-4)continue;let o=Fi(r-t.x,a-t.z)+Fi(r-e.x,a-e.z)*.7;o<i&&(i=o,s=[r,a])}return s}function lx(t,e){t.climb=null,t.climbAfter=e.time+kn,t.perchAt=e.time+12}function dT(t,e,n){if(n.time<t.climbAfter)return null;let i=t.climb;if(i&&(ye(i.m.y-t.y)>1||n.time-i.seen>1.6)&&(i=t.climb=null),!i){let d=1/0,c=null;for(let x of br){if(!x.up||ye(x.y-t.y)>1)continue;let m=Fi(x.x-t.x,x.z-t.z)+Fi(x.x-e.x,x.z-e.z)*.6;m<d&&(d=m,c=x)}if(t.rampOrder&&ye(t.rampOrder.y-t.y)<1&&(c=t.rampOrder),!c)return null;let p=ne(t.f.x*c.fx+t.f.z*c.fz,0,1),g=45+55*(1-p);i=t.climb={m:c,x:ne(c.x-c.fx*g,-440,440),z:ne(c.z-c.fz*g,-440,440),best:1/0,lined:!1}}i.seen=n.time;let s=i.m,r=s.x-t.x,a=s.z-t.z,o=r*s.fx+a*s.fz,l=ye(r*s.fz-a*s.fx),h=Fi(i.x-t.x,i.z-t.z),u=t.speed/ri(t.speed,!1,0);!i.lined&&o>15&&(h<pn(22,u+5)||l<10&&t.f.x*s.fx+t.f.z*s.fz>.5)&&(i.lined=!0,i.best=1/0);let f=i.lined?Fi(r,a):h;return f<i.best-5&&(i.best=f,i.progressAt=n.time),n.time-i.progressAt>1.8||i.lined&&o<-4?(lx(t,n),null):i.lined?[s.x+s.fx*60,s.z+s.fz*60]:[i.x,i.z]}function pT(t,e){if(!t.district||t.bank||t.air||t.deck.axis||!t.target?.alive)return!1;if(t.task?.active||rt(t,t.target)<85)return t.regroupUntil=0,!1;if(e.time<t.regroupUntil)return!0;if(e.time<t.nextLoopCheck||t.trail.length<2)return!1;t.nextLoopCheck=e.time+.25;let n=t.trail.find(i=>e.time-i.age<=4.5);return!n||t.distance-n.d<145||ye(n.y-t.y)>5||Fi(n.x-t.x,n.z-t.z)>(t.distance-n.d)*.24||e.bikes.some(i=>i.alive&&t.team!==i.team&&rt(t,i)<55)?!1:(lx(t,e),t.regroupUntil=e.time+2.8,t.counter=t.cut=null,!0)}function cx(t){return t.district?!t.air&&(!!t.deck.axis&&t.f.y>0||!!Vd(t)):t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:ye(t.x)>135&&ye(ye(t.z)-43)<15&&t.x*t.f.x<-85||ye(t.z)>138&&ye(t.x)<18&&t.z*t.f.z<-85}var Qh=(t,e,n,i)=>yd(t,e,n,i)<i+3;function hx(t){let e=t.me,n=e.squad;if(t.broadcast||t.mode!==0||!t.district||t.over||!e.alive||t.left<=2)return;let i=n.commandUntil>t.time&&n.target?.alive;if(!i){let r=1/0;for(let a of t.bikes){if(!a.alive||e.team===a.team)continue;let o=rt(e,a)+.65*ye(gt(e,a))+pn(0,-xt(e,a))*1.4;o<r&&(r=o,n.target=a)}}let s=i&&!(n.order>t.time);n.askAt=t.time,n.replan=n.commandUntil=t.time+5,n.order=s?n.commandUntil:0;for(let r of n)r.decision=0,r.mistake=null,r.counter=null;return Hd(t,n),s?"\u96C6\u4E2D\u56F4\u5835":"\u534F\u540C\u5206\u5DE5"}function Hd(t,e){let n=t.bikes.filter(i=>i.alive);for(let i of t.squads){if(e&&e!==i)continue;let s=i.filter(a=>a.alive),r=n.filter(a=>a.team!==i[0].team);if(!s.length||!r.length){i.commander&&(i.commander.plan=null);continue}t.district&&t.mode===0?(i.commander??(i.commander=new Xh),i.commander.coordinate(t,i,s,r,rx)):rx(t,i,s,r)}}function ux(t,e,n){e.commander?.drive(t,n,nu,dn)}function rx(t,e,n,i){if(n.length===1&&i.length===1){t.duelSince??(t.duelSince=t.time);let o=n[0];o.task&&(o.counter=null),o.task=o.shortcut=e.runner=null,o.target=e.target=i[0],o.role!=="duel"&&(o.decision=0),o.role="duel";return}if(!e.target?.alive||t.time>=e.replan){e.order=e.commandUntil=0;let o=1/0;for(let l of i){let h=n.map(f=>rt(f,l)).sort((f,d)=>f-d),u=h[0]+(h[1]||0)*.62+i.filter(f=>f!==l&&f.team===l.team&&rt(f,l)<24).length*8;e.commander&&(u+=e.commander.approach(n,l)),l===e.target&&(u-=22),u<o&&(o=u,e.target=l)}e.replan=t.time+.85}e.target!==e.struck&&(e.struck=e.target,e.strikeAt=t.time);let s=e.target;Xg(t,e,n,s);let r=n.filter(o=>!o.shortcut);if(Sg(t,e,r,i)){nx(t,r,dn),e.runner&&(e.runner.role="runner",e.runner.task=null,e.runner.target=s);return}for(let o of n)(o.task||o.target!==s)&&(o.decision=0,o.task=null,o.counter=null,o.cut=null),o.target=s,o.previous=o.role,o.role=o.shortcut?"runner":"hunt";function a(o,l){let h=1/0,u;for(let f of r){let d=l(f)-(f.previous===o?23:0);d<h&&(h=d,u=f)}return u&&(u.role=o,r.splice(r.indexOf(u),1)),u}if(n.length>1){let o=a("drop",l=>l.y>s.y+6||cx(l)||l.air&&l.takeoff?.dive?rt(l,s)-l.y*4:1/0);if(r.length>=2){let l,h=1/0,u=(f,d)=>ye(xt(s,f)-8)*.88+ye(gt(s,f)-d*10)+pn(0,-d*gt(s,f))*.85+(f.previous===(d<0?"left":"right")?-24:0);for(let f of r)for(let d of r)if(f!==d){let c=u(f,-1)+u(d,1);c<h&&(h=c,l=[f,d])}l[0].role="left",l[1].role="right",r=r.filter(f=>!l.includes(f))}r.length&&a("cross",l=>ye(xt(s,l)-38)+ye(gt(s,l)))}for(let o of n){if(o.role==="hunt"&&n.length===1&&i.length>1){let l=i.reduce((h,u)=>rt(h,o)<rt(u,o)?h:u);i.some(h=>h.team===l.team&&h!==l&&h.alive)&&(o.role="evade"),o.target=l}o.role!==o.previous&&(o.decision=0)}}function tu(t,e,n,i,s){let r=t.grid.get(Ui(n,i));if(!r)return 1/0;let a=1/0;for(let o of r){if(t.time-o.age>kn||(o.rider===e||o.rider===e.simulation)&&e.distance-o.d<4)continue;let l=n-o.x,h=i-o.z,u=ne((l*o.dx+h*o.dz)*o.inv,0,1),f=s-o.y-(o.to.y-o.y)*u,d=o.normal||o.to.normal;if(d){let c=l-u*o.dx,p=h-u*o.dz,g=f+.95,x=ne(c*d.x+g*d.y+p*d.z,0,Rt);a=Ss(a,(c-d.x*x)**2+(p-d.z*x)**2+(g-d.y*x)**2);continue}f>Rt||f<-1.84||(a=Ss(a,(l-u*o.dx)**2+(h-u*o.dz)**2))}return a}function eu(t,e,n){let i=pn(24,e.speed),s=xt(e,t),r=gt(e,t),a=Ni(r)||1,o=ne((ye(r)-2)/pn(26,t.speed),.1,3);for(let h=0;h<4;h++){let u=ne(i*o+n-s,-70,70);o=ne(Fi(u,r)/pn(29,t.speed),.12,3.8)}let l=i*o+n;return Nn(e,l,-a*ne(10-ye(r)*.35,0,9))}function mT(t,e){let n=t.target||e.me,i=rt(t,n),s=xt(n,t),r=gt(n,t),a=!1,o=!1,l=!1,h=!1,u;if(t.elite&&t.role==="evade")u=Nn(t,38,0);else if(t.role==="evade"){let p=1/0,g=1/0,x=1/0;for(let m of e.bikes)if(m.alive&&m.team!==t.team&&ye(m.y-t.y)<4){let v=xt(t,m),y=gt(t,m);if(v<-12||v>25)continue;y<0?p=Ss(p,ye(y)):g=Ss(g,y),v>0&&ye(y)<4&&(x=Ss(x,v))}(p<12&&g<12||Ss(p,g)<5.2&&x<21)&&(t.runUntil=e.time+1.25),a=t.runUntil>e.time,x<8&&Ss(p,g)<3&&(a=!1),u=Nn(t,38,0),ct(...u)<At+4&&(u=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>1.8){let p=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),g=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-p))))/26,x=ye(r)/Math.max(.055,g),m=ye(Ga(t.yaw-n.yaw)),v=x/pn(.54,m);o=t.speed>v+2.4,l=v<36,a=v>46,u=Nn(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let p=t.deck;u=p.axis==="x"?[t.f.x>0?p.x1+8:p.x0-8,(p.z0+p.z1)/2]:[(p.x0+p.x1)/2,t.f.z>0?p.z1+8:p.z0-8]}else if(t.role==="drop"&&cx(t)){let p=t.district&&Vd(t);u=t.district?p?[p.x+p.fx*90,p.z+p.fz*90]:Nn(t,40,0):ye(t.x)>135?[Ni(t.x)*71,Ni(t.z)*43]:[0,Ni(t.z)*55]}else if(t.role==="drop"&&t.y>n.y+5){let p=(3.4+Math.sqrt(11.559999999999999+52*pn(0,t.y-n.y-4.4)))/26,g=eu(t,n,25+t.style*3),x=xt(n,t),m=x/pn(23,n.speed),v=Ga(t.yaw-n.yaw),y=ye(v)>.46,_=t.deck;if(!t.air&&m>p+1.48&&!y){if(u=Nn(t,34,0),_.road){let M=_.road,E=Ni(t.f.x*M.dx+t.f.z*M.dz)||1,A=M.point(M.s(t.x,t.z)+34*E,ne(M.w(t.x,t.z),-9,9));u=[A.x,A.z]}}else{u=g;let M=t.x+t.f.x*4.85,E=t.z+t.f.z*4.85;!t.air&&Mi(t,M,E,t.y+.1).height(M,E)<t.y-5&&(h=ye(r)>14&&ye(r)<64,o=ye(r)<24,a=ye(r)>38)}}else if(t.task?.active){if(t.task.drive&&t.task.expires>e.time&&!t.air)return t.aim=t.task.goal,t.dropOK=!1,{...t.task.drive};u=t.task.goal,a=t.task.boost,l=t.task.coast,o=t.task.slow,h=!!t.task.jump&&!t.air&&t.jumpLock<=0&&t.energy>=.32}else if(t.role==="duel"){let p=Bd(t,n,e,s,r,i);u=p.goal,a=p.boost,o=p.slow}else if(t.role==="left"||t.role==="right"){let p=t.role==="left"?-1:1,g=ne(2.35+pn(0,i-6)*.18,2.4,10.5),x=ne((ye(r)-g)/30+.32,.28,1.8),m=pn(23,n.speed)*x+5;s>m-2&&ye(r)>9&&(m=s+pn(3,18-ye(r)*.3)),u=Nn(n,m,g*p),o=s>7&&ye(r)<13&&t.speed>n.speed+3,l=s>5&&ye(r)<14&&n.speed<40,a=s<-7&&i>15}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(u=eu(t,n,15+3*t.style),ye(r)<9&&s>4&&ye(Ga(n.yaw-t.yaw))>.48&&(t.cut={goal:Nn(t,33,0),until:e.time+.56,target:n})):u=t.cut.goal,a=ye(r)>48&&s<35):(u=eu(t,n,5+3*t.style),a=i>44&&s<0);if(!t.district&&!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let p=Ni(t.x)||1,g=Ni(t.z)||1;ye(t.x)>70?u=ye(t.x)>129&&ye(ye(t.z)-43)<16?[p*71,g*43]:[p*146,g*43]:u=ye(t.z)>129&&ye(t.x)<18?[0,g*66]:[0,g*146]}if((t.elite||t.push&&t.role==="hunt")&&!t.task?.active&&!t.air&&!t.deck.axis&&t.role!=="duel"&&t.role!=="evade"&&ye(t.y-n.y)<3)if(i<50&&(s>3||t.role==="hunt"||t.role==="cross")){let p=Bd(t,n,e,s,r,i);u=p.goal,a=p.boost,o=!!p.slow}else s<0&&i>25&&(a=!0);let f=fx(e)&&!t.task?.active&&t.role!=="evade"&&!t.levelOrder;if(t.dropOK=f&&e.time<t.regroupUntil&&n.y<t.y-8,t.district&&!t.air&&!t.deck.axis&&!(e.time<t.regroupUntil)){let p=Math.round(t.y/16);t.perch=t.levelOrder??sx[t.i%sx.length],t.tier!==void 0&&p<t.tier&&(t.perchAt=e.time+12),t.tier=p;let g=!f&&!t.task?.active&&p<t.perch&&e.time>(t.perchAt||0)&&i>45,x=n.y>t.y+8&&!(n.air&&n.vy<0)&&!(f&&(n.bank||n.air||n.deck.axis&&n.f.y<0));f&&!x&&(t.climb=null);let m=n.y<t.y-8&&Fi(n.x-t.x,n.z-t.z)<50+(t.y-n.y)*1.5;if(x||g&&n.y<t.y+8&&!m){let v=Vd(t);v?u=[v.x+v.fx*60,v.z+v.fz*60]:u=dT(t,n,e)||u}else if(n.y<t.y-8&&t.deck.h>1){let v=Fi(n.x-t.x,n.z-t.z),y=t.deck;v<(p===t.perch?30:50)+(t.y-n.y)*1.5?(t.dropOK=!0,t.role!=="drop"&&(u=fT(t,n)||u)):f?(t.dropOK=!0,u=eu(t,n,0)):Mi(t,n.x,n.z,t.y+.1).height(n.x,n.z)>t.y-1?u=[n.x,n.z]:u=[ne(n.x,y.x0+14,y.x1-14),ne(n.z,y.z0+14,y.z1-14)]}}if(n.bank&&!t.air&&t.y>=0&&t.task?.phase!=="insideLine"){let p=ne(i/pn(34,t.speed),.28,3.8)*n.speed+24,g=Gt(n.bank.s+p*n.bank.dir);u=[g.x+g.dx*5,g.z+g.dz*5],a=i>68,o=l=!1}t.aim=u;let d=hT(t,...u),c=ne(d*1.94-t.turn*.16,-1,1);return!t.air&&ye(d)>1.24&&t.speed>38&&(o=!0),(t.brakeTime>=.165||e.time<t.releaseUntil||t.speed<30)&&(o=!1),a=a&&(t.air||ye(d)<.8),t.brakeTime&&!o&&!t.air&&(l=!1),{steer:c,gas:!l,brake:!!o,boost:a&&!o,jump:h}}var gT=Mn.filter(t=>t.axis);function ax(t,e,n){if(n>17||pn(ye(t),ye(e))<108&&n<8)return!1;for(let i of gT){if(t<i.x0-1.6||t>i.x1+1.6||e<i.z0-1.6||e>i.z1+1.6)continue;let s=i.height(t,e)-n;if(s>.46&&s<4.6)return!0}return!1}function dn(t,e,n,i){let s=t.x,r=t.z,a=t.yaw,o=t.speed,l=t.turn,h=t.y,u=n.jump?15.8:t.vy,f=t.air||n.jump,d=.04,c=t.brakeTime,p=t.f.y,g=n.jump?34:t.elite?30:26,x=0,m=!t.district||t.dropOK||t.y<8||t.air;for(let v=1;v<=g;v++){let y=v*d,_=n.hook?y<n.hook?n.steer:y<n.hook*2+.06?-n.steer:0:v<=(n.bend?21:11)?n.steer:0;l+=(_-l)*(_*l<0?.45:.33);let M=n.hook?y>=n.hook&&y<n.hook+.13:n.brake&&c<.18&&v<=5;c=M?c+d:0,o=Ir(o,M,n.boost,n.gas,d),a+=l*ri(o,f,c)*d;let E=Ga(a),A=-Wa(a),b=s,S=r,w=h,I=o*d*(f?1:Math.sqrt(pn(.52,1-p*p)));s+=E*I,r+=A*I;let D=Mi(t,s,r,h+(f?.12:1.54)),F=D.height(s,r),z=F>h+.57&&!f&&D.axis&&!D.contains(b,S);f||F<h-1.82?(f=!0,u-=26*d,h+=u*d,u<0&&h<F&&(h=F,f=!1,u=0)):(h=F,p=(h-w)/(d*o),u=ne((h-w)/d,-7,8));let V=ct(s,r)-At;!m&&h<t.y-4&&(m=!0,x+=10),t.elite&&(!t.district&&v>6&&ax(s+E*4,r+A*4,h)&&(x+=9),V<28&&v>8&&(x+=(28-V)*.045));let P=Ss(tu(e,t,s+E*1.3,r+A*1.3,h),tu(e,t,(s+b)*.5+E,(r+S)*.5+A,(h+w)*.5));if(P<.89||V<2.4||z||(t.district?Qh(t,s,r,h)||Qh(t,s+E*1.7,r+A*1.7,h)||Qh(t,s-A*1.2,r+E*1.2,h)||Qh(t,s+A*1.2,r-E*1.2,h):!f&&(xd(s,r,h)||ax(s,r,h))))return{cost:x+40+(g+1-v)*7,at:y,wall:P<.89};(V<7||P<4)&&(x+=.53),!t.elite&&t.role==="duel"&&V<21&&v>10&&(x+=(21-V)*.027);for(let O of i){if(ye(O.y-h)>3.1||y>.28&&y<=.75&&t.task?.mate===O.i&&t.task.expires>e.time&&O.task?.mate===t.i&&n.steer===t.task.drive.steer&&!!n.gas==!!t.task.drive.gas&&!!n.boost==!!t.task.drive.boost&&!!n.brake==!!t.task.drive.brake&&!n.jump||t.role==="evade"&&t.f.dot(O.f)>.73&&ye(gt(t,O))>2.05)continue;let H=(s-O.x)*O.f.x+(r-O.z)*O.f.z,K=ye((s-O.x)*O.f.z-(r-O.z)*O.f.x);if(O.team===t.team&&y<.69&&K<2.1&&H>O.speed*y+1.6&&H<O.speed*(y+.43)&&ye(E*O.f.z-A*O.f.x)>.46&&(x+=7),!(K>3.1||H<-2.7)){if(K<(t.elite?1.7:1.04)&&H<O.speed*y-1.2&&H>0&&y<(t.elite?.76:.67))return{cost:x+42+(g+1-v)*5,at:y,wall:!0};ye(H-O.speed*y)<3.2&&y<.52&&(x+=K<1.22?11:1.25)}}}return{cost:x,at:1/0}}function nu(t,e){let n=vT(t,e),i=n.boost&&!n.brake&&ms(t);return t.boost&&!i&&(t.boostAfter=e.time+(e.time<t.burstUntil?1.2:.6),t.boostRequest=null),!t.boost&&i&&(t.burstUntil=e.time+.3),n.boost&&!i?{...n,boost:!1}:n}var fx=t=>t.district&&t.mode===0&&t.left<=4;function xT(t,e){let n=t.target;return t.role!=="hunt"||t.task?.active||t.shortcut||!n?.alive||t.air||n.air||n.bank||t.deck.axis||n.deck.axis||t.deck.road||n.deck.road||ye(t.y-n.y)>3||rt(t,n)>42?(t.paceRival=null,!1):((t.paceRival!==n.i||e.time-t.paceSeen>.3)&&(t.paceRival=n.i,t.parallelSince=e.time,t.cutUntil=0),t.paceSeen=e.time,e.time<t.cutUntil?!0:(t.f.dot(n.f)<.75&&(t.parallelSince=e.time),e.time-t.parallelSince<3.5+t.style?!1:(t.cutUntil=e.time+1.4,t.parallelSince=t.cutUntil,!0)))}function vT(t,e){if(t.bank){let c=t.bank,p=t.target,g=(p?.x??0)-t.x,x=(p?.z??0)-t.z,m=g*c.dx+x*c.dz,v=g*c.tx+x*c.tz,y=c.age>1.1&&m>14&&m<114&&v>0&&ye(v-m)<39,_=Gt(c.s+c.dir*t.speed*.36),M=tu(e,t,_.x,_.z,t.y)<1.9;return y||M||c.age>5.3||c.age>1.7&&v<-40&&!c.bend?(t.plan=null,{gas:!0,steer:c.dir,jump:(M||y&&m>34)&&t.jumpLock<=0&&t.energy>=.32}):{gas:!0,steer:0,boost:t.elite&&(t.boost||t.energy>.68)}}if(t.task?.phase!=="insideLine"&&!t.air&&t.district&&t.speed>dd&&t.bankLock<=0&&Math.abs(t.y)<.05){let c=ct(t.x,t.z);if(c<34){let p=Gt(vi(t.x,t.z)),g=-t.f.x*p.dx-t.f.z*p.dz;if(g>.15&&g<.73&&(t.target?.bank||t.role==="evade"||c<23||t.elite)){let x=Ni(t.f.x*p.dz-t.f.z*p.dx),m=ne((g-.44)*x*2,-.48,.48);if(tu(e,t,t.x+t.f.x*9,t.z+t.f.z*9,t.y)>2)return t.plan=null,{gas:!0,steer:m}}}}if(t.plan&&e.time<t.decision)return t.plan;if(!t.squad.commander&&!t.task&&t.elite&&t.role!=="duel"&&!(t.squad.order>e.time)){let c=t.target,p=c?.alive?rt(t,c)-10:1/0;for(let g of e.bikes)if(g.alive&&g.team!==t.team){let x=rt(t,g)-(g.jumpLock>2?12:0);x<p&&x<49&&(c=g,p=x)}t.target=c}let n=fx(e)&&xT(t,e);if(t.push=n||t.role==="duel"&&e.time-e.duelSince>(t.elite?7:9)||!!t.elite&&t.role==="hunt",t.counter&&e.time>=t.counter.at&&e.time<t.counter.end&&!t.air){let c={steer:t.counter.steer,brake:e.time<t.counter.at+.13,gas:!0};if(dn(t,e,c,[]).at>.28)return t.decision=e.time+.045,t.plan=c}let i=pT(t,e),s=t.task?.active||i||n?null:qg(t,e),r=s||mT(t,e),a=ms(t);t.boost&&e.time<t.burstUntil&&r.gas&&!r.brake&&!r.jump&&!t.task?.active&&ye(r.steer)<.6&&(r.boost=!0),(!a||r.brake)&&(r.boost=!1);let o=e.bikes.filter(c=>c.alive&&c!==t&&ye(c.x-t.x)<72&&ye(c.z-t.z)<72),l=dn(t,e,r,o),h=r,u=l.cost,f=!t.air&&t.jumpLock<=0&&t.energy>.32;if(l.wall&&l.at>.49&&f&&t.role==="evade"&&(u=0),t.role==="evade"&&l.at===1/0&&u<10&&(u=0),l.wall&&l.at<=.49&&l.at>=(t.elite?.3:.21)&&f){let c={...r,jump:!0,brake:!1};dn(t,e,c,o).at>1.12&&(h=c,u=0)}if(u>4){for(let c of[-1,-.54,0,.54,1])for(let p of[!1,!0]){if(p&&(t.brakeTime>=.19||t.speed<29||e.time<t.releaseUntil&&l.at>.36))continue;let g={steer:c,brake:p,gas:!0},x=dn(t,e,g,o).cost+ye(r.steer-c)*3+(p?3:0)+ye(t.turn-c)*.75;x<u&&(h=g,u=x)}if(u>18&&f&&t.role!=="evade")for(let c of[r.steer,-1,1]){let p={steer:c,jump:!0,gas:!0},g=dn(t,e,p,o).cost+12+ye(r.steer-c)*2;g<u&&(u=g,h=p)}}let d=t.target;if(!s&&(t.role==="duel"||t.elite&&!t.task?.active)&&!t.air&&!d.air&&!t.deck.axis&&!d.deck.axis&&!h.jump&&ye(t.y-d.y)<2&&rt(t,d)<50&&u<25){let c=ll(d),p=x=>cl(t,x,c)*4.6-.42*ye(x.steer-t.turn)-.5*ye(x.steer-r.steer),g=pn(.48,p(h));for(let x of t.elite?[-1,-.82,-.62,-.35,0,.35,.62,.82,1]:[-1,-.55,0,.55,1])for(let m=0;m<3;m++){if(m===1&&(!a||t.speed>55)||m===2&&(t.speed<33||t.brakeTime>=.165||e.time<t.releaseUntil))continue;let v={steer:x,gas:!0,boost:m===1,brake:m===2},y=p(v);if(y<=g+.05)continue;let _=dn(t,e,v,o);if(_.at!==1/0||_.cost>9)continue;let M=y-.36*_.cost;M>g+.05&&(h=v,g=M)}}if(!t.elite&&t.push&&!h.jump&&!t.air&&ye(t.y-d.y)<3){let c=xt(d,t),p=gt(d,t);if(c>4&&c<32&&ye(p)<22&&Wa(d.yaw-t.yaw)>.2){let g={steer:-Ni(p||1),gas:!0,brake:t.speed>32&&t.brakeTime<.15,boost:!1};dn(t,e,g,o).at>.75&&(h=g)}}if(!s&&(t.role==="duel"||t.elite&&!t.task?.active)&&!h.jump&&!t.air&&ye(t.y-d.y)<2&&!t.deck.axis&&!d.air){let c=xt(d,t),p=gt(d,t);if(c>5&&c<34&&ye(p)>2.25&&ye(p)<17&&Wa(d.yaw-t.yaw)>.86&&!(e.time<t.rearm)){let g=ll(d),x=1.15;for(let m of[.27,.32,.37,.42,.47,.52]){let v={steer:-Ni(p),gas:!0,hook:m},y=cl(t,v,g);y>x&&dn(t,e,v,o).at===1/0&&(h=v,x=y)}h.hook&&(t.counter={steer:-h.steer,at:e.time+h.hook,end:e.time+h.hook*2},t.rearm=t.counter.end+.35)}}if(t.role==="duel"&&!h.jump&&!t.air&&ye(t.y-d.y)<2&&Wa(d.yaw-t.yaw)>.86&&xt(d,t)<8&&xt(d,t)>-38&&ye(gt(d,t))<19&&a&&!h.brake&&ye(h.steer)<.48){let c={...h,boost:!0,gas:!0};dn(t,e,c,o).at===1/0&&(h=c)}if(!s&&!t.task?.active&&t.elite&&!t.air&&!h.jump&&!h.hook&&!h.brake&&ye(r.steer)<.48&&a&&rt(t,d)<65){let c={...h,gas:!0,boost:!0};dn(t,e,c,o).at===1/0&&(h=c)}if(t.elite&&!h.hook&&!t.deck.axis){let c=dn(t,e,h,o);if(c.at<.94||h.jump||c.cost>6||t.air&&t.vy<0){let p=x=>{let m=dn(t,e,x,o),v=ye(x.steer-t.turn)*.47+ye(x.steer-r.steer)*1.8;return(m.at===1/0?Math.min(m.cost,22):85+145*pn(0,1.42-m.at))+v+(x.jump?8:0)+(x.brake?2:0)},g=p(h);if(g>5)for(let x of[-1,-.82,-.6,-.33,0,.33,.6,.82,1])for(let m=0;m<4;m++){if(m===1&&(t.speed<30||t.brakeTime>.16)||m===2&&!f||m===3&&(t.air||Math.abs(x)<.8))continue;let v={steer:x,gas:!0,brake:m===1,jump:m===2,bend:m===3},y=p(v);y<g&&(g=y,h=v)}}}if(!t.boost&&h.boost&&!h.jump&&t.role!=="evade"){if(t.boostRequest??(t.boostRequest=e.time),e.time-t.boostRequest<.1){let c={...h,boost:!1};dn(t,e,c,o).at===1/0&&(h=c)}}else t.boostRequest=null;if(h=Tg(t,e,h,l,o,dn),t.elite||t.task?.pair){let c=Jg(t,e,h,o,dn);c!==h&&(t.mistake=null),h=c}return t.braking&&!h.brake&&(t.releaseUntil=e.time+.39),t.decision=e.time+(l.wall||h.brake||t.role==="duel"?.048:.084)+.009*t.style,t.elite&&(t.decision=e.time+(t.decision-e.time)*.7),t.escapeUntil>e.time&&(t.decision=t.escapeUntil),h.hook&&(t.decision=t.counter.at),t.mistake?.until>e.time&&(t.decision=Ss(t.decision,t.mistake.until)),t.plan=h}var dx={duel:["\u6B8B\u5C40\u5BF9\u51B3",16,0],break:["\u62C9\u5F00\u7A81\u56F4",38,14],relief:["\u63A9\u62A4\u622A\u51FB",30,0],press:["\u8D34\u8EAB\u538B\u8FEB",10,4],catch:["\u843D\u70B9\u622A\u51FB",55,0],seal:["\u4FA7\u8DEF\u5C01\u9501",26,-6],mark:["\u5206\u5934\u76EF\u9632",18,5],reserve:["\u7EB5\u6DF1\u8865\u9632",66,12],left:["\u5DE6\u7FFC\u5305\u5939",26,-13],right:["\u53F3\u7FFC\u5305\u5939",26,13],cross:["\u524D\u65B9\u6A2A\u5207",46,0],drop:["\u9AD8\u5904\u98DE\u964D",18,0],runner:["\u7ED5\u8DEF\u622A\u51FB",70,0],hunt:["\u6B63\u9762\u8FFD\u51FB",14,0],evade:["\u62C9\u5F00\u8DDD\u79BB",-40,0]},ox={rescue:"\u622A\u51FB\u89E3\u56F4",screen:"\u4FA7\u7FFC\u63A9\u62A4",insideLine:"\u5185\u7EBF\u63A5\u5E94",leap:"\u7A7A\u4E2D\u622A\u51FB",landing:"\u5C01\u5835\u843D\u70B9",wait:"\u7B49\u5F85\u63A5\u5E94",cover:"\u9884\u5224\u8DF3\u8DC3",pincerLeft:"\u5DE6\u4FA7\u903C\u8FD1",pincerRight:"\u53F3\u4FA7\u903C\u8FD1",pairCut:"\u62A2\u5148\u6A2A\u5207",stageLanding:"\u51C6\u5907\u622A\u843D",guardJump:"\u63A5\u5E94\u9632\u8DF3",guardTurn:"\u5C01\u5835\u8F6C\u5411",yield:"\u9519\u5F00\u8BA9\u884C"};function Gd(t,e=t.role){return e===t.role&&t.yieldUntil>t.clock?"\u9519\u5F00\u8BA9\u884C":e===t.role&&t.levelOrder&&!t.task?.active&&t.climb&&t.climb.seen>=t.clock-.12?t.levelOrder===2?"\u9AD8\u4F4D\u8FC2\u56DE":"\u4E2D\u5C42\u8FC2\u56DE":e===t.role&&t.task?.active&&ox[t.task.phase]?ox[t.task.phase]:dx[e]?.[0]}function px(t,e,n=t.role){let i=t.target;return!t.alive||!i?.alive||i.team===t.team||!t.district?null:{label:Gd(t,n)||dx.hunt[0],points:al(t,e,nu),target:i}}var yT=Math.sin,_T=Math.cos;function MT(t,e){let n=t*ii/6,i={i:t,alive:!0,x:yT(n)*64,z:_T(n)*64,yaw:-n+(t?.69:.06),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new te,f:new te,r:new te,u:new te(0,1,0),kills:0};return cg(i,e),i}function Xa(t=!0,e=()=>{},n=0,i=0,s=1){var u,f;if(!t)throw new RangeError("Racing has been removed");if(![0,1,2].includes(i))throw new RangeError("Unknown survival format");let a=(s?Y0(i,n):O0(i,n)).map((d,c)=>MT(c,d)),o=a[0],l={bikes:a,me:o,seed:n,mode:i,district:s,grid:new Map,stepN:0,left:a.length,squads:[],time:0,arena:t,rank:6,over:!1,crashView:!1};for(let d of a)d.district=s,s&&(d.deck=zh(d.x,d.z,d.y+.01)),d.style=Math.sin(n*.609+d.i*4.43),d.team=B0(i,d.i),d.dye=i!==2?N0[d.team]:ps[d.i],d.name=F0[d.i],d.squad=(u=l.squads)[f=d.team]??(u[f]=[]),d.squad.push(d);l.teams=l.squads.length;{let d=Rr(n*136713+17^2781490191),c=p=>{let g=p.filter(m=>m.i);if(!g.length)return;let x=g[Math.floor(d()*g.length)];x.elite=!0,x.name="\u2726 "+x.name};if(i===0)for(let p of l.squads)c(p);else i===2?(c(a.slice(1,6)),c(a.slice(6))):c(a);l.elites=a.filter(p=>p.elite)}l.focus=o;function h(d,c,p){d.alive&&(hg(d),d.killer=c?.i??-1,d.cause=p||null,d.deadAt=l.time,d===o&&i===0&&!l.broadcast&&!l.replay&&(!l.autopilot||l.mapPilot)&&(l.crashView=!0),d.impact=1,!d.fall&&!d.strike&&(d.spark=d.p.clone().addScaledVector(d.u,.9)),c&&c.team!==d.team&&(c.kills++,c.i||e("\u5C01\u9501\u6210\u529F  +1","pass")),e(d.fall?d.i?d.name+"\u3000\u5931\u8861\u6454\u8F66":"\u91CD\u649E "+c.name+" \xB7 \u5931\u8861\u6454\u8F66":d.i?d.name+"  \u51FA\u5C40":c?c===d?"\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899":(c.team===d.team?"\u961F\u53CB ":"")+c.name+"  \u5C01\u9501\u4E86\u4F60":p||"\u649E\u4E0A\u8FB9\u754C","crash",d))}return l.step=(d,c)=>{if(l.over)return;l.broadcast&&(c=null),l.time+=d;let p=l.autopilot!==(c==null);p&&(o.mistake=null),l.autopilot=c==null,l.stepN++;for(let g of a)Oh(g,l.time);if(!l.replay&&(l.stepN%12===1||l.plannedCount!==l.left||p&&i===0)&&(Hd(l),l.plannedCount=l.left),l.stepN%120===0)for(let[g,x]of l.grid){let m=0;for(;m<x.length&&x[m].age<l.time-kn;)m++;m===x.length?l.grid.delete(g):m&&x.splice(0,m)}if(i===0&&s&&!l.replay)for(let g of l.squads)ux(l,g,c);else for(let g of a)g.alive&&(g.clock=l.time,g.intent=l.replay?l.replay(g,l):g.i||c==null?nu(g,l):c);for(let g of a)g.alive&&(l.legacyWallContacts||(g.wallStart??(g.wallStart=new te),g.wallStart.copy(g.p).addScaledVector(g.u,.85)),$s(g,d,g.intent,e,h));xg(l,d,e,h),l.left=a.filter(g=>g.alive).length,l.teams=l.squads.filter(g=>g.some(x=>x.alive)).length,l.allies=o.squad.filter(g=>g.alive).length,l.rank=l.allies?1:l.teams+1,(!l.broadcast&&!l.allies||l.teams<=1)&&(l.over=!0),l.crashView&&(l.over||l.time-o.deadAt>=1.2)&&(l.crashView=!1),!l.focus.alive&&!l.crashView&&(l.focus=(l.broadcast?l.focus.squad:o.squad).find(g=>g.alive)||l.broadcast&&a.find(g=>g.alive)||l.focus)},l}var{abs:He,sin:Oi,cos:Nr,hypot:gx,min:zr,max:oi,sign:qa,atan2:ST}=Math;function $a(t,e){return(e.x-t.x)*Oi(t.yaw)-(e.z-t.z)*Nr(t.yaw)}function kr(t,e){return(e.x-t.x)*Nr(t.yaw)+(e.z-t.z)*Oi(t.yaw)}function Ya(t,e){return gx(e.x-t.x,e.z-t.z)+He(t.y-e.y)*2}var wT=(t,e,n)=>ST((e-t.x)*Nr(t.yaw)+(n-t.z)*Oi(t.yaw),(e-t.x)*Oi(t.yaw)-(n-t.z)*Nr(t.yaw));function Za(t,e,n){return[t.x+Oi(t.yaw)*e+Nr(t.yaw)*n,t.z-Nr(t.yaw)*e+Oi(t.yaw)*n]}function xx(t){return t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:He(t.x)>135&&He(He(t.z)-43)<15&&t.x*t.f.x<-85||He(t.z)>138&&He(t.x)<18&&t.z*t.f.z<-85}function vx(t){let e=t.bikes.filter(n=>n.alive);for(let n of t.squads){let o=function(l,h){let u=1/0,f;for(let d of a){let c=h(d)-(d.previous===l?23:0);c<u&&(u=c,f=d)}return f&&(f.role=l,a.splice(a.indexOf(f),1)),f},i=n.filter(l=>l.alive),s=e.filter(l=>l.team!==n[0].team);if(!i.length||!s.length)continue;if(!n.target?.alive||t.time>=n.replan){n.order=0;let l=1/0;for(let h of s){let u=i.map(d=>Ya(d,h)).sort((d,c)=>d-c),f=u[0]+(u[1]||0)*.62+s.filter(d=>d!==h&&d.team===h.team&&Ya(d,h)<24).length*8;h===n.target&&(f-=22),f<l&&(l=f,n.target=h)}n.replan=t.time+.85}let r=n.target,a=i.slice();for(let l of i)l.target=r,l.previous=l.role,l.role="hunt";if(i.length>1){let l=o("drop",h=>h.y>r.y+6||xx(h)||h.air&&h.takeoff?.dive?Ya(h,r)-h.y*4:1/0);if(a.length>=2){let h,u=1/0,f=(d,c)=>He($a(r,d)-8)*.88+He(kr(r,d)-c*10)+oi(0,-c*kr(r,d))*.85+(d.previous===(c<0?"left":"right")?-24:0);for(let d of a)for(let c of a)if(d!==c){let p=f(d,-1)+f(c,1);p<u&&(u=p,h=[d,c])}h[0].role="left",h[1].role="right",a=a.filter(d=>!h.includes(d))}a.length&&o("cross",h=>He($a(r,h)-38)+He(kr(r,h)))}for(let l of i){if(l.role==="hunt"&&i.length===1&&s.length>1){let h=s.reduce((u,f)=>Ya(u,l)<Ya(f,l)?u:f);s.some(u=>u.team===h.team&&u!==h&&u.alive)&&(l.role="evade"),l.target=h}l.role!==l.previous&&(l.decision=0)}}}function mx(t,e,n,i,s){let r=t.grid.get(Id(n,i));if(!r)return 1/0;let a=1/0;for(let o of r){if(t.time-o.age>13||o.rider===e&&e.distance-o.d<4)continue;let l=n-o.x,h=i-o.z,u=St((l*o.dx+h*o.dz)*o.inv,0,1),f=s-o.y-(o.to.y-o.y)*u;f>Cd||f<-1.84||(a=zr(a,(l-u*o.dx)**2+(h-u*o.dz)**2))}return a}function Wd(t,e,n){let i=oi(24,e.speed),s=$a(e,t),r=kr(e,t),a=qa(r)||1,o=St((He(r)-2)/oi(26,t.speed),.1,3);for(let h=0;h<4;h++){let u=St(i*o+n-s,-70,70);o=St(gx(u,r)/oi(29,t.speed),.12,3.8)}let l=i*o+n;return Za(e,l,-a*St(10-He(r)*.35,0,9))}function TT(t,e){let n=t.target||e.me,i=Ya(t,n),s=$a(n,t),r=kr(n,t),a=!1,o=!1,l=!1,h=!1,u;if(t.role==="evade"){let c=1/0,p=1/0,g=1/0;for(let x of e.bikes)if(x.alive&&x.team!==t.team&&He(x.y-t.y)<4){let m=$a(t,x),v=kr(t,x);if(m<-12||m>25)continue;v<0?c=zr(c,He(v)):p=zr(p,v),m>0&&He(v)<4&&(g=zr(g,m))}(c<12&&p<12||zr(c,p)<5.2&&g<21)&&(t.runUntil=e.time+1.25),a=t.runUntil>e.time&&t.energy>.38,l=!a&&zr(c,p)>14&&i>28,u=Za(t,38,0),oi(He(u[0]),He(u[1]))>146&&(u=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>1.8){let c=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),p=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-c))))/26,g=He(r)/Math.max(.055,p),x=He(Oi(t.yaw-n.yaw)),m=g/oi(.54,x);o=t.speed>m+2.4,l=m<27,a=m>36,u=Za(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let c=t.deck;u=c.axis==="x"?[t.f.x>0?c.x1+8:c.x0-8,(c.z0+c.z1)/2]:[(c.x0+c.x1)/2,t.f.z>0?c.z1+8:c.z0-8]}else if(t.role==="drop"&&xx(t))u=He(t.x)>135?[qa(t.x)*71,qa(t.z)*43]:[0,qa(t.z)*55];else if(t.role==="drop"&&t.y>n.y+5){let c=(3.4+Math.sqrt(11.559999999999999+52*oi(0,t.y-n.y-4.4)))/26,p=Wd(t,n,25+t.style*3),g=$a(n,t),x=g/oi(23,n.speed),m=Oi(t.yaw-n.yaw),v=He(m)>.46,y=t.deck;if(!t.air&&x>c+1.48&&!v)u=Za(t,34,0),y.code==="LINK"&&(u[1]=(y.z0+y.z1)/2),y.code==="CROWN"&&(u[0]=0);else{u=p;let _=t.x+t.f.x*4.85,M=t.z+t.f.z*4.85;!t.air&&sl(_,M,t.y+.1).height(_,M)<t.y-5&&(h=He(r)>14&&He(r)<64,o=He(r)<24,a=He(r)>38)}}else if(t.role==="left"||t.role==="right"){let c=t.role==="left"?-1:1,p=St(2.35+oi(0,i-6)*.18,2.4,10.5),g=St((He(r)-p)/30+.32,.28,1.8),x=oi(23,n.speed)*g+5;s>x-2&&He(r)>9&&(x=s+oi(3,18-He(r)*.3)),u=Za(n,x,p*c),o=s>5&&He(r)<13&&n.speed<35,l=s>2&&He(r)<14,a=s<-13&&i>23}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(u=Wd(t,n,15+3*t.style),He(r)<9&&s>4&&He(Oi(n.yaw-t.yaw))>.48&&(t.cut={goal:Za(t,33,0),until:e.time+.56,target:n})):u=t.cut.goal,a=He(r)>48&&s<35):(u=Wd(t,n,5+3*t.style),a=i>44&&s<0);if(!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let c=qa(t.x)||1,p=qa(t.z)||1;He(t.x)>70?u=He(t.x)>129&&He(He(t.z)-43)<16?[c*71,p*43]:[c*146,p*43]:u=He(t.z)>129&&He(t.x)<18?[0,p*66]:[0,p*146]}let f=wT(t,...u),d=St(f*1.94-t.turn*.16,-1,1);return He(f)>1.3&&!t.air&&(o=!0),{steer:d,gas:!l,brake:!!o,boost:a&&t.energy>.18&&!o,jump:h}}function iu(t,e,n,i){let s=t.x,r=t.z,a=t.yaw,o=t.speed,l=t.turn,h=t.y,u=n.jump?15.8:t.vy,f=t.air||n.jump,d=.056,c=1/0,p=0;for(let g=1;g<=20;g++){let x=g*d;l+=((g<9?n.steer:0)-l)*.46;let m=n.brake&&g<10;o+=((m?12:n.boost?42:n.gas?33:22)-o)*(m?.28:n.boost?.18:.095),a+=l*(f?.62:m?3.1:n.boost?1.52:2.08)*d;let v=Oi(a),y=-Nr(a),_=s,M=r,E=h;s+=v*o*d,r+=y*o*d;let A=sl(s,r,h+(f?.12:1.75)),b=A.height(s,r),S=b>h+.57&&!f&&A.axis&&!A.contains(_,M);f||b<h-1.82?(f=!0,u-=26*d,h+=u*d,u<0&&h<b&&(h=b,f=!1,u=0)):(h=b,u=St((h-E)/d,-7,7));let w=Ks-oi(He(s),He(r)),I=zr(mx(e,t,s+v*1.3,r+y*1.3,h),mx(e,t,(s+_)*.5+v,(r+M)*.5+y,(h+E)*.5));if(I<.89||w<1.6||S||!f&&Rd(s,r,h))return{cost:p+40+(21-g)*7,at:x,wall:I<.89};(w<5||I<4)&&(p+=.46);for(let D of i){if(He(D.y-h)>3.1||t.role==="evade"&&t.f.dot(D.f)>.73&&He(kr(t,D))>2.05)continue;let F=(s-D.x)*D.f.x+(r-D.z)*D.f.z,z=He((s-D.x)*D.f.z-(r-D.z)*D.f.x);if(!(z>3.1||F<-2.7)){if(z<1.04&&F<D.speed*x-1.2&&F>0&&x<.67)return{cost:p+42+(21-g)*5,at:x,wall:!0};He(F-D.speed*x)<3.2&&x<.52&&(p+=z<1.22?11:1.25)}}}return{cost:p,at:c}}function yx(t,e){if(t.plan&&e.time<t.decision)return t.plan;let n=TT(t,e),i=e.bikes.filter(l=>l.alive&&l!==t&&He(l.x-t.x)<52&&He(l.z-t.z)<52),s=iu(t,e,n,i),r=n,a=s.cost,o=!t.air&&t.jumpLock<=0&&t.energy>.32;if(s.wall&&s.at>.49&&o&&t.role==="evade"&&(a=0),t.role==="evade"&&s.at===1/0&&a<10&&(a=0),s.wall&&s.at<=.49&&s.at>=.23&&o){let l={...n,jump:!0,brake:!1};iu(t,e,l,i).at>.7&&(r=l,a=0)}if(a>4){for(let l of[-1,-.54,0,.54,1])for(let h of[!1,!0]){let u={steer:l,brake:h,gas:!0},f=iu(t,e,u,i).cost+He(n.steer-l)*3+(h?3:0)+He(t.turn-l)*.75;f<a&&(r=u,a=f)}if(a>18&&o&&t.role!=="evade")for(let l of[n.steer,-1,1]){let h={steer:l,jump:!0,gas:!0},u=iu(t,e,h,i).cost+12;u<a&&(a=u,r=h)}}return t.decision=e.time+(s.wall?.052:.091)+.011*t.style,t.plan=r}function ET(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var _x=["#ff521e","#19eaff","#f141a9"],su=["YOU","NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX"],Mx=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df"];function Sx(t,e){let n=ET(e*43367+45);if(t===1){let i=n()<.5?1:-1,s=(n()<.5?1:-1)*(74+n()*36),r=[[-146*i,s,i*Math.PI/2]],a=[];for(let o of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(o)<20&&Math.abs(l)>122||Math.hypot(o+146*i,l-s)<57||a.push([o,l]);for(;r.length<5;){let o=Math.floor(n()*a.length),[l,h]=a.splice(o,1)[0],u=Math.atan2(-78*i-l,h-s);Math.abs(l)>136&&Math.abs(h)===43&&(u=-Math.sign(l)*Math.PI/2),r.push([l,h,u])}return r}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var wx=(t,e)=>t===1?+(e>0):t===2?e:Math.floor(e/4);var ul=Math.sin,Tx=Math.cos,Fr=Math.abs;function Ex(t,e){{let n=Hh(t.s);t.p=Cg(n,t.x,t.h),t.u=n.u;let i=Math.asin(St(t.vx/Math.max(1,t.speed),-.45,.45));t.f=n.f.clone().multiplyScalar(Tx(i)).addScaledVector(n.r,ul(i)),t.r=t.f.clone().cross(n.u).normalize()}}function AT(t,e,n){let i=t*Ag/6,s={i:t,alive:!0,s:[0,7,10,16,19,25][t],x:e?ul(i)*64:[0,6,-6,11,-11,2][t],z:Tx(i)*64,yaw:-i+(e?t?.69:.06:.12),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new Zn,f:new Zn,r:new Zn,u:new Zn(0,1,0),kills:0};return e?Rg(s,n):Ex(s,e),s}function ru(t=!1,e=()=>{},n=0,i=0){var f,d;let r=(t?Sx(i,n):Array(6).fill(null)).map((c,p)=>AT(p,t,c)),a=r[0],o={bikes:r,me:a,seed:n,mode:i,grid:new Map,stepN:0,left:r.length,squads:[],time:0,arena:t,rank:6,over:!1,lap:1,splits:[],last:0};for(let c of r)c.style=Math.sin(n*.609+c.i*4.43),c.team=t?wx(i,c.i):c.i,c.dye=t&&i!==2?_x[c.team]:Mx[c.i],c.name=su[c.i],c.squad=(f=o.squads)[d=c.team]??(f[d]=[]),c.squad.push(c);o.teams=o.squads.length,o.focus=a;function l(c,p,g){c.alive&&(Pg(c),c.killer=p?.i??-1,c.deadAt=o.time,p&&p.team!==c.team&&(p.kills++,p.i||e("\u5C01\u9501\u6210\u529F  +1","pass")),e(c.i?su[c.i]+"  \u51FA\u5C40":p?p===c?"\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899":(p.team===c.team?"\u961F\u53CB ":"")+su[p.i]+"  \u5C01\u9501\u4E86\u4F60":g||"\u649E\u4E0A\u8FB9\u754C","crash",c))}function h(c,p,g){let x=c.i!==0,m=g.steer,v=g.brake,y=g.gas,_=g.boost;if(c.cool=Math.max(0,c.cool-p),c.shield=Math.max(0,c.shield-p),c.pulse=Math.max(0,c.pulse-p),c.impact=Math.max(0,c.impact-2.6*p),x){let b=Ad(c.s+48),S=vs(b.s-c.s+fn/2,fn)-fn/2,w=S<100&&S>0&&(c.i+Math.floor(b.s))%3?b.x:9*ul(.0067*c.s+c.i*1.36);for(let I of r)I!==c&&I.s>c.s&&I.s-c.s<38&&Fr(I.x-c.x)<3.8&&(w=St(I.x+(c.x>I.x?5:-5),-12,12));m=St((w-c.x)*.175-c.vx*.028+Hh(c.s+6).k*15,-1,1),v=!1,y=!0,_=ul(c.s*.016+c.i*1.9)>.8&&c.energy>.08}c.braking=v,c.boost=!v&&_&&c.energy>(c.boost?0:.14),c.energy=St(c.energy+p*(c.boost?-.31:t?.11:.056),0,1),c.turn=ys(c.turn,m,m*c.turn<0?15:10,p);let M=c.boost||c.pulse>0,E=(v?30:x?73.3-c.i*1.5+St((a.s-c.s)*.021,-3,3)+ul(c.s*.015+c.i)*1.6:y?78:60)+(M&&!v?26:0);c.speed=ys(c.speed,E,v?4.6:M?3.5:c.speed<E?1.32:1.75,p),c.roll+=p*c.speed;{let b=Hh(c.s),S=-b.k*c.speed*c.speed*.079,w=c.turn*Math.min(c.speed*.42,v?19:22)+S;c.vx=ys(c.vx,w,v?12:c.h>0?3.2:7.7,p),c.x+=c.vx*p,Fr(c.x)>Ba-.66&&(c.x=Math.sign(c.x)*(Ba-.67),c.cool<=0&&(c.speed*=.68,c.cool=.65,c.impact=1,x||e("\u64E6\u78B0\u62A4\u680F","hit",c)),c.vx=-Math.sign(c.x)*7);let I=c.s;c.s+=p*Math.sqrt(Math.max(0,c.speed*c.speed-c.vx*c.vx))/St(1-b.k*c.x,.88,1.14),c.lean=ys(c.lean,St(c.turn*.51+b.k*c.speed*.38,-.88,.88),9,p),c.vh-=25*p,c.h=Math.max(0,c.h+c.vh*p),c.h||(c.vh<-5&&!x&&e("","land"),c.vh=0);let D=Ad(c.s);vs(I,fn)<D.s&&vs(c.s,fn)>=D.s&&Fr(c.x-D.x)<3.3&&(c.energy=Math.min(1,c.energy+.38),c.pulse=1.36,D.jump&&(c.vh=14),x||e(D.jump?"\u817E\u8DC3  //  AIR":"\u52A0\u901F\u5E26  //  RUSH","pad")),!c.finish&&c.s>=Ed*fn&&(c.finish=o.time)}Ex(c,t);let A=c.trail;if(!A.length||c.p.distanceToSquared(A[A.length-1])>(t?1:1.69)){let b=c.p.clone();b.age=o.time,b.s=c.s,b.xLane=c.x,A.push(b)}for(;A.length&&(o.time-A[0].age>(t?8:1.1)||A.length>355);)A.shift()}function u(c,p){let g=!1;if(!c.h)for(let x of r){if(c===x)continue;let m=vs(x.s-c.s+fn/2,fn)-fn/2;if(m<0||m>115||x.finish)continue;if(m<3.45&&Fr(x.x-c.x)<1.02&&x.h<1.6){let M=c.x>x.x?1:-1;Fr(c.x+M*.8)>Ba-.7&&(M*=-1),c.vx+=M*p*100,c.x=St(c.x+M*p*3,-Ba+.67,Ba-.67),!c.boost&&!c.pulse&&!c.cool&&(c.speed=Math.min(c.speed,x.speed*.95))}let v=x.trail;if(!v.length||x.s-v[0].s<m)continue;let y=v[v.length-1];for(let M=v.length-1;M>=0&&(y=v[M],!(x.s-y.s>=m));M--);let _=Fr(y.xLane-c.x);Fr(y.y-c.p.y)>2||(_<(m<3?1.18:.86)&&!c.cool&&!c.boost&&!c.pulse?(c.speed*=.77,c.impact=1,c.cool=.97,c.i||e("\u5149\u8F68\u5E72\u6270","hit",c)):_>=.9&&_<3.6&&(g=!0))}c.near=g}return o.step=(c,p)=>{if(!o.over){if(o.time+=c,t){if(o.stepN++,o.autopilot=p==null,!o.replay&&o.stepN%12===1&&vx(o),o.stepN%120===0)for(let[g,x]of o.grid){let m=0;for(;m<x.length&&x[m].age<o.time-13;)m++;m===x.length?o.grid.delete(g):m&&x.splice(0,m)}for(let g of r)g.alive&&(g.clock=o.time,g.intent=o.replay?o.replay(g,o):g.i||p==null?yx(g,o):p);for(let g of r)g.alive&&Gh(g,c,g.intent,e,l);Lg(o,c,e,l)}else{for(let g of r)g.alive&&h(g,c,p);for(let g of r)g.alive&&u(g,c)}if(t){let g=r.filter(x=>x.alive).length;o.left=g,o.teams=o.squads.filter(x=>x.some(m=>m.alive)).length,o.allies=a.squad.filter(x=>x.alive).length,o.rank=o.allies?1:o.teams+1,o.focus.alive||(o.focus=a.squad.find(x=>x.alive)||o.focus),(!o.allies||o.teams<=1)&&(o.over=!0)}else o.rank=1+r.filter(g=>g.s>a.s).length,a.s>=o.lap*fn&&(o.splits.push(o.time-o.last),o.last=o.time,o.lap===Ed?o.over=!0:(o.lap++,e("\u6700\u540E\u4E00\u5708","pass")))}},o}var Bi=120,au={coop:"\u534F\u540C\u4F5C\u6218",pinch:"\u4E24\u7FFC\u5939\u903C",air:"\u7A7A\u4E2D\u62E6\u622A",hit:"\u8FD1\u8DDD\u5C01\u9501",vault:"\u8DC3\u5899\u7A81\u56F4",chain:"\u8FDE\u7EED\u5C01\u9501",counter:"\u7A81\u56F4\u53CD\u51FB",final:"\u51B3\u80DC\u5C01\u9501",crowd:"\u6DF7\u6218\u622A\u51FB"};function Ax(t){let e=t.bikes.map(()=>[]),n=t.bikes.map(()=>new Uint8Array(Bi)),i=new Map,s=[],r=vg(t,s),a=0;function o(){if(!(t.stepN<=a)){a=t.stepN;for(let u of t.bikes)n[u.i][a%Bi]=+(u.air&&u.h>.25);for(let u of t.bikes){if(!u.alive&&u.deadAt!==t.time)continue;r.observe(u,a);let f=u.intent;if(f){let d=e[u.i],c=d.at(-1),p=+!!f.gas+2*!!f.brake+4*!!f.boost+8*!!f.jump;(!c||c[1]!==f.steer||c[2]!==p)&&d.push([a,f.steer,p])}if(!u.alive){let d=t.bikes[u.killer];if(!d||d.team===u.team)continue;let c=u.strike,p=c?t.time-c.age:0;if(c?c.owner!==d.i||p<0||p>.85:!u.fall)continue;let g=c?n[d.i][Math.round(c.age*Bi)%Bi]:d.air&&d.h>.5,x=u.air&&u.h>1.25&&g,m=t.mode===2,v=t.mode===1&&d.i===0,y=!t.classic&&t.over&&d.alive;if(!x&&(!d.alive||p>(m||v||y?.8:.5)))continue;let _=m&&t.bikes.some(A=>A.alive&&A!==d&&u.p.distanceToSquared(A.p)<16**2),E={kind:x?"air":v?"counter":y?"final":_?"crowd":"hit",final:y,at:a,target:u.i,team:d.team,ids:[d.i],score:(x?110:v?82:y?67:_?54:14)+Math.round(10*(1-p))+(y?10:0)};s.push(E),r.finish(d,u,E)}}if(!(a%12||t.mode===2))for(let u of t.bikes){if(!u.alive)continue;let f=t.bikes.filter(d=>d.alive&&d.team!==u.team&&(d.target===u||!d.i&&t.autopilot===!1)&&Math.abs(d.y-u.y)<=5.5&&d.p.distanceToSquared(u.p)<27**2);for(let d=0;d<f.length;d++)for(let c=d+1;c<f.length;c++){let p=f[d],g=f[c];if(p.team!==g.team||p.target!==u&&g.target!==u)continue;let x=gt(u,p),m=gt(u,g),v=xt(u,p),y=xt(u,g),_=Math.min(p.p.distanceTo(u.p),g.p.distanceTo(u.p));if(_>13)continue;let M=x*m<0&&Math.min(Math.abs(x),Math.abs(m))>1.5&&Math.max(Math.abs(v),Math.abs(y))<18;if(!M&&!(Math.max(v,y)>1&&Math.min(v,y)<0&&Math.abs(v-y)>7||Math.abs(x-m)>6&&p.role!==g.role&&Math.max(v,y)>-3))continue;let E=(u.i*32+p.i)*32+g.i,A=i.get(E);(!A||a-A.last>12)&&(A={start:a,streak:0},i.set(E,A)),A.last=a,A.streak=M?A.streak+1:0;let b=A.streak>=4?"pinch":"coop";if(a-A.start<48&&b==="coop")continue;let S=(b==="pinch"?60:32)+Math.min(14,(a-A.start)/24)+13-_;(!A.event||a-A.event.at>Bi*10)&&(A.event={target:u.i,team:p.team,ids:[p.i,g.i],score:0},s.push(A.event)),S>A.event.score&&Object.assign(A.event,{kind:b,at:a,score:S})}}}}function l(){let u=[];for(let d of s.slice().sort((c,p)=>c.at-p.at)){let c=u.findLast(p=>p.target===d.target&&d.kind!=="chain"&&!p.kinds.includes("chain")&&p.team===d.team&&d.at-p.first<=Bi*13&&d.ids.some(g=>p.ids.includes(g)));c||(c={first:d.opening??d.at,target:d.target,team:d.team,ids:[],marks:[]},u.push(c)),c.ids=[...new Set([...c.ids,...d.ids])],c.marks.push(d),c.start=Math.max(0,c.first-4*Bi),c.end=Math.min(a,d.at+(["coop","pinch","vault"].includes(d.kind)?2*Bi:Bi)),c.kinds=[...new Set(c.marks.map(p=>p.kind))],c.score=Math.max(...c.marks.map(p=>p.score))+c.kinds.length*10+(c.kinds.includes("pinch")&&c.kinds.includes("air")?50:0),d.kind==="chain"&&(c.chain=!0),c.title=c.kinds.filter(p=>p!=="coop"||!c.kinds.includes("pinch")).filter(p=>p!=="hit"||c.kinds.length===1).slice(0,3).map(p=>au[p]).join(" \xB7 "),d.kind==="chain"&&(d.doubleAir?c.title="\u7A7A\u4E2D\u53CC\u622A":d.airAt?c.title="\u7A7A\u4E2D\u62E6\u622A \xB7 \u8FDE\u7EED\u5C01\u9501":d.final&&(c.title="\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC"))}let f=[];for(let d of u.sort((c,p)=>p.score-c.score))f.length>=6||f.length>=2&&d.kinds.length===1&&d.kinds[0]==="hit"||f.some(c=>c.chain&&c.ids.includes(d.target)&&d.ids.includes(c.target)&&d.first>=c.first&&d.first<=c.marks.at(-1).at)||f.some(c=>c.target===d.target&&Math.min(c.end,d.end)-Math.max(c.start,d.start)>Bi)||f.push(d);return f}function h(u){let f=(t.classic?ru:Xa)(!0,u,t.seed,t.mode,t.district);return f.broadcast=t.broadcast,f.classic=t.classic,f.legacyWallContacts=t.legacyWallContacts,f.me.name=t.me.name,f.replay=Bh({tape:e,tasks:e.map(()=>[])}),f}return{sample:o,clips:l,restore:h,tape:e}}function Cx(t,e){let n=[],i=t.marks.filter(s=>s.kind!=="coop");t.chain&&i.push({at:t.first}),i.length||i.push(t.marks.at(-1));for(let s=t.start;s<t.end;){let r=e&&i.some(a=>s>=a.at-132&&s<a.at+48);n.push({tick:s,half:r}),s+=r?1:2}for(let s=0;s<(t.end-t.marks.at(-1).at<48?40:1);s++)n.push({tick:t.end,half:!1});return n}function ou(t,e){let n=e.bikes[t.target],i=t.ids.map(g=>e.bikes[g]),s=t.marks.find(g=>g.kind==="air")?.at??t.marks[0].airAt,r=new te,a=t.chain||t.kinds.includes("counter"),o=a?48:30,l=new te,h=new te,u=new te,f=0;function d(g){return ne((o+20-g.p.distanceTo(n.p))/20,0,1)*ne(1-(e.time-(g.deadAt??e.time))*2,0,1)}function c(g=!0){g&&(e.focus=n),u.copy(n.p);let x=1;for(let M of i){let E=d(M);u.addScaledVector(M.p,E),x+=E}u.divideScalar(x),u.y+=1.2,l.lerp(u,f?.17:1);let m=0;for(let M of[n,...i]){let E=M===n?1:d(M);m=Math.max(m,M.p.distanceTo(l)*E)}let v=s?ne((e.stepN-s+260)/160,0,1):0,y=v*v*(3-2*v);if(h.set(-10-9*y,23-11*y,16-21*y).normalize(),e.district){r.set(-Math.sign(l.x)*Math.max(0,Math.abs(l.x)-372),0,-Math.sign(l.z)*Math.max(0,Math.abs(l.z)-372));let M=ne(r.length()/65,0,1);r.normalize(),r.y=.82,h.lerp(r.normalize(),M*M*(3-2*M)).normalize()}let _=Math.max(26-6*y,Math.min(a?67:49,(m+3)*2.35));f+=(_-f)*(f?.08:1)}function p(g){g.up.set(0,1,0),g.position.copy(l).addScaledVector(h,f*Math.max(1,1/g.aspect)),g.lookAt(l),g.fov=60}return{update:c,direct:p}}function bx(t,e){let n=s=>e.bikes[s].name,i=t.ids.map(n).join(" + ");return t.chain?n(t.target)+" \u2192 "+i:t.kinds[0]==="vault"?n(t.target)+" \u8D8A\u8FC7 "+n(t.marks[0].ids[0])+" \u7684\u5149\u5899":i+" \u2192 "+n(t.target)}function Xd(t,e){let n=t.marks.at(-1);if(t.chain)return e<t.first-130?"\u8FFD\u9010":e<t.first?n.airAt===t.first?"\u7A7A\u4E2D\u62E6\u622A":"\u62A2\u5360\u524D\u8DEF":e<n.at?n.doubleAir?"\u7A7A\u4E2D\u62E6\u622A \xB7 \u9996\u6B21\u547D\u4E2D":"\u9996\u6B21\u5C01\u9501 \xB7 \u518D\u6B21\u51FA\u51FB":n.doubleAir?"\u7A7A\u4E2D\u53CC\u622A":n.final?"\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC":"\u8FDE\u7EED\u5C01\u9501";let i=t.marks.find(s=>s.kind!=="coop"&&s.at>=e-36)??n;return e>=n.at&&["hit","air","counter","final","crowd"].includes(n.kind)?au[n.kind]+"\u6210\u529F":e>=i.at-155&&e<=i.at+72?au[i.kind]:t.ids.length>1&&CT(t)?"\u534F\u540C\u8FFD\u51FB":"\u8FFD\u9010"}function CT(t){return t.kinds.some(e=>e==="pinch"||e==="coop")}function Rx(t,e,n,i,s,r,a){let o=s.tick,l=n.marks.find(_=>_.at>=o-36&&_.kind!=="coop")??n.marks.at(-1),h=o>=l.at-155?l.ids:n.ids,u=_=>_.team?_.dye:a,f='Arial,"PingFang SC","Microsoft YaHei",sans-serif',d=(_,M,E,A,b,S="left",w=f)=>(t.font="bold "+A+"px "+w,t.fillStyle=b,t.textAlign=S,t.fillText(_,M,E),t.measureText(_).width);t.drawImage(e,0,0,1920,1080);let c=t.createLinearGradient(0,0,0,1080);c.addColorStop(0,"#020a18db"),c.addColorStop(.17,"#020a1800"),c.addColorStop(.73,"#020a1800"),c.addColorStop(1,"#020a18ef"),t.fillStyle=c,t.fillRect(0,0,1920,1080),d("RIFT",62,82,48,"#ff6638","left","Arial Black,Arial"),d((i.classic?"\u7ECF\u5178\u56DE\u653E":ds[i.mode])+"   /   #"+i.seed,218,79,28,"#edf5ff"),d(r(o/120),1858,82,38,"#fff","right","Menlo,monospace");let p=l.kind==="vault",g=n.chain||p?[n.target]:h,x=n.chain?h:p?[l.ids[0]]:[n.target],m=u(i.bikes[g[0]]),v=g.map(_=>i.bikes[_].name).join("  +  "),y=92+d(v,92,938,30,m);y+=d(p?"   \u2191   ":"   \u2192   ",y,938,30,"#fff");for(let[_,M]of x.entries())_&&(y+=d("   +   ",y,938,30,"#fff")),y+=d(i.bikes[M].name,y,938,30,u(i.bikes[M]));t.fillStyle=m,t.fillRect(63,912,7,100),d(Xd(n,o),92,1009,53,"#fff"),s.half&&d("0.5\xD7   \u6162\u52A8\u4F5C",1858,1005,32,"#83fff2","right"),t.fillStyle="#73f7e3",t.fillRect(0,1075,1920*(o-n.start)/(n.end-n.start),5)}var np=(t,e,n)=>{if(!e.has(t))throw TypeError("Cannot "+n)},k=(t,e,n)=>(np(t,e,"read from private field"),n?n.call(t):e.get(t)),st=(t,e,n)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,n)},ln=(t,e,n,i)=>(np(t,e,"write to private field"),i?i.call(t,n):e.set(t,n),n),bT=(t,e,n,i)=>({set _(s){ln(t,e,s,n)},get _(){return k(t,e,i)}}),ht=(t,e,n)=>(np(t,e,"access private method"),n),ft=new Uint8Array(8),Wi=new DataView(ft.buffer),tn=t=>[(t%256+256)%256],vt=t=>(Wi.setUint16(0,t,!1),[ft[0],ft[1]]),RT=t=>(Wi.setInt16(0,t,!1),[ft[0],ft[1]]),Px=t=>(Wi.setUint32(0,t,!1),[ft[1],ft[2],ft[3]]),Ce=t=>(Wi.setUint32(0,t,!1),[ft[0],ft[1],ft[2],ft[3]]),IT=t=>(Wi.setInt32(0,t,!1),[ft[0],ft[1],ft[2],ft[3]]),Wr=t=>(Wi.setUint32(0,Math.floor(t/2**32),!1),Wi.setUint32(4,t,!1),[ft[0],ft[1],ft[2],ft[3],ft[4],ft[5],ft[6],ft[7]]),ip=t=>(Wi.setInt16(0,2**8*t,!1),[ft[0],ft[1]]),Hi=t=>(Wi.setInt32(0,2**16*t,!1),[ft[0],ft[1],ft[2],ft[3]]),qd=t=>(Wi.setInt32(0,2**30*t,!1),[ft[0],ft[1],ft[2],ft[3]]),li=(t,e=!1)=>{let n=Array(t.length).fill(null).map((i,s)=>t.charCodeAt(s));return e&&n.push(0),n},du=t=>t&&t[t.length-1],sp=t=>{let e;for(let n of t)(!e||n.presentationTimestamp>e.presentationTimestamp)&&(e=n);return e},Gi=(t,e,n=!0)=>{let i=t*e;return n?Math.round(i):i},Lx=t=>{let e=t*(Math.PI/180),n=Math.cos(e),i=Math.sin(e);return[n,i,0,-i,n,0,0,0,1]},Dx=Lx(0),Ux=t=>[Hi(t[0]),Hi(t[1]),qd(t[2]),Hi(t[3]),Hi(t[4]),qd(t[5]),Hi(t[6]),Hi(t[7]),qd(t[8])],pl=t=>!t||typeof t!="object"?t:Array.isArray(t)?t.map(pl):Object.fromEntries(Object.entries(t).map(([e,n])=>[e,pl(n)])),Qa=t=>t>=0&&t<2**32,Jt=(t,e,n)=>({type:t,contents:e&&new Uint8Array(e.flat(10)),children:n}),kt=(t,e,n,i,s)=>Jt(t,[tn(e),Px(n),i??[]],s),PT=t=>{let e=512;return t.fragmented?Jt("ftyp",[li("iso5"),Ce(e),li("iso5"),li("iso6"),li("mp41")]):Jt("ftyp",[li("isom"),Ce(e),li("isom"),t.holdsAvc?li("avc1"):[],li("mp41")])},Yd=t=>({type:"mdat",largeSize:t}),LT=t=>({type:"free",size:t}),lu=(t,e,n=!1)=>Jt("moov",null,[DT(e,t),...t.map(i=>UT(i,e)),n?u2(t):null]),DT=(t,e)=>{let n=Gi(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=sp(a.samples);return o.presentationTimestamp+o.duration})),Jd),i=Math.max(...e.map(a=>a.id))+1,s=!Qa(t)||!Qa(n),r=s?Wr:Ce;return kt("mvhd",+s,0,[r(t),r(t),Ce(Jd),r(n),Hi(1),ip(1),Array(10).fill(0),Ux(Dx),Array(24).fill(0),Ce(i)])},UT=(t,e)=>Jt("trak",null,[zT(t,e),kT(t,e)]),zT=(t,e)=>{let n=sp(t.samples),i=Gi(n?n.presentationTimestamp+n.duration:0,Jd),s=!Qa(e)||!Qa(i),r=s?Wr:Ce,a;return t.info.type==="video"?a=typeof t.info.rotation=="number"?Lx(t.info.rotation):t.info.rotation:a=Dx,kt("tkhd",+s,3,[r(e),r(e),Ce(t.id),Ce(0),r(i),Array(8).fill(0),vt(0),vt(0),ip(t.info.type==="audio"?1:0),vt(0),Ux(a),Hi(t.info.type==="video"?t.info.width:0),Hi(t.info.type==="video"?t.info.height:0)])},kT=(t,e)=>Jt("mdia",null,[NT(t,e),FT(t.info.type==="video"?"vide":"soun"),OT(t)]),NT=(t,e)=>{let n=sp(t.samples),i=Gi(n?n.presentationTimestamp+n.duration:0,t.timescale),s=!Qa(e)||!Qa(i),r=s?Wr:Ce;return kt("mdhd",+s,0,[r(e),r(e),Ce(t.timescale),r(i),vt(21956),vt(0)])},FT=t=>kt("hdlr",0,0,[li("mhlr"),li(t),Ce(0),Ce(0),Ce(0),li("mp4-muxer-hdlr",!0)]),OT=t=>Jt("minf",null,[t.info.type==="video"?BT():VT(),HT(),XT(t)]),BT=()=>kt("vmhd",0,1,[vt(0),vt(0),vt(0),vt(0)]),VT=()=>kt("smhd",0,0,[vt(0),vt(0)]),HT=()=>Jt("dinf",null,[GT()]),GT=()=>kt("dref",0,0,[Ce(1)],[WT()]),WT=()=>kt("url ",0,1),XT=t=>{let e=t.compositionTimeOffsetTable.length>1||t.compositionTimeOffsetTable.some(n=>n.sampleCompositionTimeOffset!==0);return Jt("stbl",null,[qT(t),r2(t),a2(t),o2(t),l2(t),c2(t),e?h2(t):null])},qT=t=>kt("stsd",0,0,[Ce(1)],[t.info.type==="video"?YT(M2[t.info.codec],t):n2(w2[t.info.codec],t)]),YT=(t,e)=>Jt(t,[Array(6).fill(0),vt(1),vt(0),vt(0),Array(12).fill(0),vt(e.info.width),vt(e.info.height),Ce(4718592),Ce(4718592),Ce(0),vt(1),Array(32).fill(0),vt(24),RT(65535)],[S2[e.info.codec](e),e.info.decoderConfig.colorSpace?KT(e):null]),ZT={bt709:1,bt470bg:5,smpte170m:6},$T={bt709:1,smpte170m:6,"iec61966-2-1":13},JT={rgb:0,bt709:1,bt470bg:5,smpte170m:6},KT=t=>Jt("colr",[li("nclx"),vt(ZT[t.info.decoderConfig.colorSpace.primaries]),vt($T[t.info.decoderConfig.colorSpace.transfer]),vt(JT[t.info.decoderConfig.colorSpace.matrix]),tn((t.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),jT=t=>t.info.decoderConfig&&Jt("avcC",[...new Uint8Array(t.info.decoderConfig.description)]),QT=t=>t.info.decoderConfig&&Jt("hvcC",[...new Uint8Array(t.info.decoderConfig.description)]),e2=t=>{if(!t.info.decoderConfig)return null;let e=t.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let n=e.codec.split("."),i=Number(n[1]),s=Number(n[2]),o=(Number(n[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return kt("vpcC",1,0,[tn(i),tn(s),tn(o),tn(2),tn(2),tn(2),vt(0)])},t2=()=>{let n=(1<<7)+1;return Jt("av1C",[n,0,0,0])},n2=(t,e)=>Jt(t,[Array(6).fill(0),vt(1),vt(0),vt(0),Ce(0),vt(e.info.numberOfChannels),vt(16),vt(0),vt(0),Hi(e.info.sampleRate)],[T2[e.info.codec](e)]),i2=t=>{let e=new Uint8Array(t.info.decoderConfig.description);return kt("esds",0,0,[Ce(58753152),tn(32+e.byteLength),vt(1),tn(0),Ce(75530368),tn(18+e.byteLength),tn(64),tn(21),Px(0),Ce(130071),Ce(130071),Ce(92307584),tn(e.byteLength),...e,Ce(109084800),tn(1),tn(2)])},s2=t=>{let e=3840,n=0,i=t.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=s.getUint16(10,!0),n=s.getInt16(14,!0)}return Jt("dOps",[tn(0),tn(t.info.numberOfChannels),vt(e),Ce(t.info.sampleRate),ip(n),tn(0)])},r2=t=>kt("stts",0,0,[Ce(t.timeToSampleTable.length),t.timeToSampleTable.map(e=>[Ce(e.sampleCount),Ce(e.sampleDelta)])]),a2=t=>{if(t.samples.every(n=>n.type==="key"))return null;let e=[...t.samples.entries()].filter(([,n])=>n.type==="key");return kt("stss",0,0,[Ce(e.length),e.map(([n])=>Ce(n+1))])},o2=t=>kt("stsc",0,0,[Ce(t.compactlyCodedChunkTable.length),t.compactlyCodedChunkTable.map(e=>[Ce(e.firstChunk),Ce(e.samplesPerChunk),Ce(1)])]),l2=t=>kt("stsz",0,0,[Ce(0),Ce(t.samples.length),t.samples.map(e=>Ce(e.size))]),c2=t=>t.finalizedChunks.length>0&&du(t.finalizedChunks).offset>=2**32?kt("co64",0,0,[Ce(t.finalizedChunks.length),t.finalizedChunks.map(e=>Wr(e.offset))]):kt("stco",0,0,[Ce(t.finalizedChunks.length),t.finalizedChunks.map(e=>Ce(e.offset))]),h2=t=>kt("ctts",0,0,[Ce(t.compositionTimeOffsetTable.length),t.compositionTimeOffsetTable.map(e=>[Ce(e.sampleCount),Ce(e.sampleCompositionTimeOffset)])]),u2=t=>Jt("mvex",null,t.map(f2)),f2=t=>kt("trex",0,0,[Ce(t.id),Ce(1),Ce(0),Ce(0),Ce(0)]),Ix=(t,e)=>Jt("moof",null,[d2(t),...e.map(p2)]),d2=t=>kt("mfhd",0,0,[Ce(t)]),zx=t=>{let e=0,n=0,i=0,s=0,r=t.type==="delta";return n|=+r,r?e|=1:e|=2,e<<24|n<<16|i<<8|s},p2=t=>Jt("traf",null,[m2(t),g2(t),x2(t)]),m2=t=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let n=t.currentChunk.samples[1]??t.currentChunk.samples[0],i={duration:n.timescaleUnitsToNextSample,size:n.size,flags:zx(n)};return kt("tfhd",0,e,[Ce(t.id),Ce(i.duration),Ce(i.size),Ce(i.flags)])},g2=t=>kt("tfdt",1,0,[Wr(Gi(t.currentChunk.startTimestamp,t.timescale))]),x2=t=>{let e=t.currentChunk.samples.map(g=>g.timescaleUnitsToNextSample),n=t.currentChunk.samples.map(g=>g.size),i=t.currentChunk.samples.map(zx),s=t.currentChunk.samples.map(g=>Gi(g.presentationTimestamp-g.decodeTimestamp,t.timescale)),r=new Set(e),a=new Set(n),o=new Set(i),l=new Set(s),h=o.size===2&&i[0]!==i[1],u=r.size>1,f=a.size>1,d=!h&&o.size>1,c=l.size>1||[...l].some(g=>g!==0),p=0;return p|=1,p|=4*+h,p|=256*+u,p|=512*+f,p|=1024*+d,p|=2048*+c,kt("trun",1,p,[Ce(t.currentChunk.samples.length),Ce(t.currentChunk.offset-t.currentChunk.moofOffset||0),h?Ce(i[0]):[],t.currentChunk.samples.map((g,x)=>[u?Ce(e[x]):[],f?Ce(n[x]):[],d?Ce(i[x]):[],c?IT(s[x]):[]])])},v2=t=>Jt("mfra",null,[...t.map(y2),_2()]),y2=(t,e)=>kt("tfra",1,0,[Ce(t.id),Ce(63),Ce(t.finalizedChunks.length),t.finalizedChunks.map(i=>[Wr(Gi(i.startTimestamp,t.timescale)),Wr(i.moofOffset),Ce(e+1),Ce(1),Ce(1)])]),_2=()=>kt("mfro",0,0,[Ce(0)]),M2={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},S2={avc:jT,hevc:QT,vp9:e2,av1:t2},w2={aac:"mp4a",opus:"Opus"},T2={aac:i2,opus:s2},kR=Symbol("isTarget"),yu=class{},rp=class extends yu{constructor(){super(...arguments),this.buffer=null}},kx=class extends yu{constructor(t){if(super(),this.options=t,typeof t!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(t.onData){if(typeof t.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(t.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(t.chunked!==void 0&&typeof t.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},E2=class extends yu{constructor(t,e){if(super(),this.stream=t,this.options=e,!(t instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},Or,Ja,Nx=class{constructor(){this.pos=0,st(this,Or,new Uint8Array(8)),st(this,Ja,new DataView(k(this,Or).buffer)),this.offsets=new WeakMap}seek(t){this.pos=t}writeU32(t){k(this,Ja).setUint32(0,t,!1),this.write(k(this,Or).subarray(0,4))}writeU64(t){k(this,Ja).setUint32(0,Math.floor(t/2**32),!1),k(this,Ja).setUint32(4,t,!1),this.write(k(this,Or).subarray(0,8))}writeAscii(t){for(let e=0;e<t.length;e++)k(this,Ja).setUint8(e%8,t.charCodeAt(e)),e%8===7&&this.write(k(this,Or));t.length%8!==0&&this.write(k(this,Or).subarray(0,t.length%8))}writeBox(t){if(this.offsets.set(t,this.pos),t.contents&&!t.children)this.writeBoxHeader(t,t.size??t.contents.byteLength+8),this.write(t.contents);else{let e=this.pos;if(this.writeBoxHeader(t,0),t.contents&&this.write(t.contents),t.children)for(let s of t.children)s&&this.writeBox(s);let n=this.pos,i=t.size??n-e;this.seek(e),this.writeBoxHeader(t,i),this.seek(n)}}writeBoxHeader(t,e){this.writeU32(t.largeSize?1:e),this.writeAscii(t.type),t.largeSize&&this.writeU64(e)}measureBoxHeader(t){return 8+(t.largeSize?8:0)}patchBox(t){let e=this.pos;this.seek(this.offsets.get(t)),this.writeBox(t),this.seek(e)}measureBox(t){if(t.contents&&!t.children)return this.measureBoxHeader(t)+t.contents.byteLength;{let e=this.measureBoxHeader(t);if(t.contents&&(e+=t.contents.byteLength),t.children)for(let n of t.children)n&&(e+=this.measureBox(n));return e}}};Or=new WeakMap;Ja=new WeakMap;var cu,Gr,yl,fl,hu,Zd,A2=class extends Nx{constructor(t){super(),st(this,hu),st(this,cu,void 0),st(this,Gr,new ArrayBuffer(2**16)),st(this,yl,new Uint8Array(k(this,Gr))),st(this,fl,0),ln(this,cu,t)}write(t){ht(this,hu,Zd).call(this,this.pos+t.byteLength),k(this,yl).set(t,this.pos),this.pos+=t.byteLength,ln(this,fl,Math.max(k(this,fl),this.pos))}finalize(){ht(this,hu,Zd).call(this,this.pos),k(this,cu).buffer=k(this,Gr).slice(0,Math.max(k(this,fl),this.pos))}};cu=new WeakMap;Gr=new WeakMap;yl=new WeakMap;fl=new WeakMap;hu=new WeakSet;Zd=function(t){let e=k(this,Gr).byteLength;for(;e<t;)e*=2;if(e===k(this,Gr).byteLength)return;let n=new ArrayBuffer(e),i=new Uint8Array(n);i.set(k(this,yl),0),ln(this,Gr,n),ln(this,yl,i)};var C2=2**24,b2=2,ml,Br,dl,Ts,Jn,pu,$d,ap,Fx,op,Ox,gl,mu,lp=class extends Nx{constructor(t){super(),st(this,pu),st(this,ap),st(this,op),st(this,gl),st(this,ml,void 0),st(this,Br,[]),st(this,dl,void 0),st(this,Ts,void 0),st(this,Jn,[]),ln(this,ml,t),ln(this,dl,t.options?.chunked??!1),ln(this,Ts,t.options?.chunkSize??C2)}write(t){k(this,Br).push({data:t.slice(),start:this.pos}),this.pos+=t.byteLength}flush(){if(k(this,Br).length===0)return;let t=[],e=[...k(this,Br)].sort((n,i)=>n.start-i.start);t.push({start:e[0].start,size:e[0].data.byteLength});for(let n=1;n<e.length;n++){let i=t[t.length-1],s=e[n];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):t.push({start:s.start,size:s.data.byteLength})}for(let n of t){n.data=new Uint8Array(n.size);for(let i of k(this,Br))n.start<=i.start&&i.start<n.start+n.size&&n.data.set(i.data,i.start-n.start);k(this,dl)?(ht(this,pu,$d).call(this,n.data,n.start),ht(this,gl,mu).call(this)):k(this,ml).options.onData?.(n.data,n.start)}k(this,Br).length=0}finalize(){k(this,dl)&&ht(this,gl,mu).call(this,!0)}};ml=new WeakMap;Br=new WeakMap;dl=new WeakMap;Ts=new WeakMap;Jn=new WeakMap;pu=new WeakSet;$d=function(t,e){let n=k(this,Jn).findIndex(o=>o.start<=e&&e<o.start+k(this,Ts));n===-1&&(n=ht(this,op,Ox).call(this,e));let i=k(this,Jn)[n],s=e-i.start,r=t.subarray(0,Math.min(k(this,Ts)-s,t.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(ht(this,ap,Fx).call(this,i,a),i.written[0].start===0&&i.written[0].end===k(this,Ts)&&(i.shouldFlush=!0),k(this,Jn).length>b2){for(let o=0;o<k(this,Jn).length-1;o++)k(this,Jn)[o].shouldFlush=!0;ht(this,gl,mu).call(this)}r.byteLength<t.byteLength&&ht(this,pu,$d).call(this,t.subarray(r.byteLength),e+r.byteLength)};ap=new WeakSet;Fx=function(t,e){let n=0,i=t.written.length-1,s=-1;for(;n<=i;){let r=Math.floor(n+(i-n+1)/2);t.written[r].start<=e.start?(n=r+1,s=r):i=r-1}for(t.written.splice(s+1,0,e),(s===-1||t.written[s].end<e.start)&&s++;s<t.written.length-1&&t.written[s].end>=t.written[s+1].start;)t.written[s].end=Math.max(t.written[s].end,t.written[s+1].end),t.written.splice(s+1,1)};op=new WeakSet;Ox=function(t){let n={start:Math.floor(t/k(this,Ts))*k(this,Ts),data:new Uint8Array(k(this,Ts)),written:[],shouldFlush:!1};return k(this,Jn).push(n),k(this,Jn).sort((i,s)=>i.start-s.start),k(this,Jn).indexOf(n)};gl=new WeakSet;mu=function(t=!1){for(let e=0;e<k(this,Jn).length;e++){let n=k(this,Jn)[e];if(!(!n.shouldFlush&&!t)){for(let i of n.written)k(this,ml).options.onData?.(n.data.subarray(i.start,i.end),n.start+i.start);k(this,Jn).splice(e--,1)}}};var R2=class extends lp{constructor(t){super(new kx({onData:(e,n)=>t.stream.write({type:"write",data:e,position:n}),chunked:!0,chunkSize:t.options?.chunkSize}))}},Jd=1e3,I2=["avc","hevc","vp9","av1"],P2=["aac","opus"],L2=2082844800,D2=["strict","offset","cross-track-offset"],Ne,We,gu,$n,mn,on,Ka,ja,cp,Vr,Hr,xl,Kd,Bx,jd,Vx,hp,Hx,Qd,Gx,up,Wx,uu,ep,Vi,ws,fp,Xx,vl,xu,vu,dp,eo,_l,fu,tp,qx=class{constructor(t){if(st(this,Kd),st(this,jd),st(this,hp),st(this,Qd),st(this,up),st(this,uu),st(this,Vi),st(this,fp),st(this,vl),st(this,vu),st(this,eo),st(this,fu),st(this,Ne,void 0),st(this,We,void 0),st(this,gu,void 0),st(this,$n,void 0),st(this,mn,null),st(this,on,null),st(this,Ka,Math.floor(Date.now()/1e3)+L2),st(this,ja,[]),st(this,cp,1),st(this,Vr,[]),st(this,Hr,[]),st(this,xl,!1),ht(this,Kd,Bx).call(this,t),t.video=pl(t.video),t.audio=pl(t.audio),t.fastStart=pl(t.fastStart),this.target=t.target,ln(this,Ne,{firstTimestampBehavior:"strict",...t}),t.target instanceof rp)ln(this,We,new A2(t.target));else if(t.target instanceof kx)ln(this,We,new lp(t.target));else if(t.target instanceof E2)ln(this,We,new R2(t.target));else throw new Error(`Invalid target: ${t.target}`);ht(this,Qd,Gx).call(this),ht(this,jd,Vx).call(this)}addVideoChunk(t,e,n,i){if(!(t instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(t.byteLength);t.copyTo(s),this.addVideoChunkRaw(s,t.type,n??t.timestamp,t.duration,e,i)}addVideoChunkRaw(t,e,n,i,s,r){if(!(t instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(ht(this,fu,tp).call(this),!k(this,Ne).video)throw new Error("No video track declared.");if(typeof k(this,Ne).fastStart=="object"&&k(this,mn).samples.length===k(this,Ne).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${k(this,Ne).fastStart.expectedVideoChunks}).`);let a=ht(this,uu,ep).call(this,k(this,mn),t,e,n,i,s,r);if(k(this,Ne).fastStart==="fragmented"&&k(this,on)){for(;k(this,Hr).length>0&&k(this,Hr)[0].decodeTimestamp<=a.decodeTimestamp;){let o=k(this,Hr).shift();ht(this,Vi,ws).call(this,k(this,on),o)}a.decodeTimestamp<=k(this,on).lastDecodeTimestamp?ht(this,Vi,ws).call(this,k(this,mn),a):k(this,Vr).push(a)}else ht(this,Vi,ws).call(this,k(this,mn),a)}addAudioChunk(t,e,n){if(!(t instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(t.byteLength);t.copyTo(i),this.addAudioChunkRaw(i,t.type,n??t.timestamp,t.duration,e)}addAudioChunkRaw(t,e,n,i,s){if(!(t instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(ht(this,fu,tp).call(this),!k(this,Ne).audio)throw new Error("No audio track declared.");if(typeof k(this,Ne).fastStart=="object"&&k(this,on).samples.length===k(this,Ne).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${k(this,Ne).fastStart.expectedAudioChunks}).`);let r=ht(this,uu,ep).call(this,k(this,on),t,e,n,i,s);if(k(this,Ne).fastStart==="fragmented"&&k(this,mn)){for(;k(this,Vr).length>0&&k(this,Vr)[0].decodeTimestamp<=r.decodeTimestamp;){let a=k(this,Vr).shift();ht(this,Vi,ws).call(this,k(this,mn),a)}r.decodeTimestamp<=k(this,mn).lastDecodeTimestamp?ht(this,Vi,ws).call(this,k(this,on),r):k(this,Hr).push(r)}else ht(this,Vi,ws).call(this,k(this,on),r)}finalize(){if(k(this,xl))throw new Error("Cannot finalize a muxer more than once.");if(k(this,Ne).fastStart==="fragmented"){for(let e of k(this,Vr))ht(this,Vi,ws).call(this,k(this,mn),e);for(let e of k(this,Hr))ht(this,Vi,ws).call(this,k(this,on),e);ht(this,vu,dp).call(this,!1)}else k(this,mn)&&ht(this,vl,xu).call(this,k(this,mn)),k(this,on)&&ht(this,vl,xu).call(this,k(this,on));let t=[k(this,mn),k(this,on)].filter(Boolean);if(k(this,Ne).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let s=lu(t,k(this,Ka)),r=k(this,We).measureBox(s);e=k(this,We).measureBox(k(this,$n));let a=k(this,We).pos+r+e;for(let o of k(this,ja)){o.offset=a;for(let{data:l}of o.samples)a+=l.byteLength,e+=l.byteLength}if(a<2**32)break;e>=2**32&&(k(this,$n).largeSize=!0)}let n=lu(t,k(this,Ka));k(this,We).writeBox(n),k(this,$n).size=e,k(this,We).writeBox(k(this,$n));for(let i of k(this,ja))for(let s of i.samples)k(this,We).write(s.data),s.data=null}else if(k(this,Ne).fastStart==="fragmented"){let e=k(this,We).pos,n=v2(t);k(this,We).writeBox(n);let i=k(this,We).pos-e;k(this,We).seek(k(this,We).pos-4),k(this,We).writeU32(i)}else{let e=k(this,We).offsets.get(k(this,$n)),n=k(this,We).pos-e;k(this,$n).size=n,k(this,$n).largeSize=n>=2**32,k(this,We).patchBox(k(this,$n));let i=lu(t,k(this,Ka));if(typeof k(this,Ne).fastStart=="object"){k(this,We).seek(k(this,gu)),k(this,We).writeBox(i);let s=e-k(this,We).pos;k(this,We).writeBox(LT(s))}else k(this,We).writeBox(i)}ht(this,eo,_l).call(this),k(this,We).finalize(),ln(this,xl,!0)}};Ne=new WeakMap;We=new WeakMap;gu=new WeakMap;$n=new WeakMap;mn=new WeakMap;on=new WeakMap;Ka=new WeakMap;ja=new WeakMap;cp=new WeakMap;Vr=new WeakMap;Hr=new WeakMap;xl=new WeakMap;Kd=new WeakSet;Bx=function(t){if(typeof t!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(t.target instanceof yu))throw new TypeError("The target must be provided and an instance of Target.");if(t.video){if(!I2.includes(t.video.codec))throw new TypeError(`Unsupported video codec: ${t.video.codec}`);if(!Number.isInteger(t.video.width)||t.video.width<=0)throw new TypeError(`Invalid video width: ${t.video.width}. Must be a positive integer.`);if(!Number.isInteger(t.video.height)||t.video.height<=0)throw new TypeError(`Invalid video height: ${t.video.height}. Must be a positive integer.`);let e=t.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(n=>typeof n!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(t.video.frameRate!==void 0&&(!Number.isInteger(t.video.frameRate)||t.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${t.video.frameRate}. Must be a positive integer.`)}if(t.audio){if(!P2.includes(t.audio.codec))throw new TypeError(`Unsupported audio codec: ${t.audio.codec}`);if(!Number.isInteger(t.audio.numberOfChannels)||t.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${t.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(t.audio.sampleRate)||t.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${t.audio.sampleRate}. Must be a positive integer.`)}if(t.firstTimestampBehavior&&!D2.includes(t.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${t.firstTimestampBehavior}`);if(typeof t.fastStart=="object"){if(t.video){if(t.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(t.fastStart.expectedVideoChunks)||t.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(t.audio){if(t.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(t.fastStart.expectedAudioChunks)||t.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(t.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(t.minFragmentDuration!==void 0&&(!Number.isFinite(t.minFragmentDuration)||t.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};jd=new WeakSet;Vx=function(){if(k(this,We).writeBox(PT({holdsAvc:k(this,Ne).video?.codec==="avc",fragmented:k(this,Ne).fastStart==="fragmented"})),ln(this,gu,k(this,We).pos),k(this,Ne).fastStart==="in-memory")ln(this,$n,Yd(!1));else if(k(this,Ne).fastStart!=="fragmented"){if(typeof k(this,Ne).fastStart=="object"){let t=ht(this,hp,Hx).call(this);k(this,We).seek(k(this,We).pos+t)}ln(this,$n,Yd(!0)),k(this,We).writeBox(k(this,$n))}ht(this,eo,_l).call(this)};hp=new WeakSet;Hx=function(){if(typeof k(this,Ne).fastStart!="object")return;let t=0,e=[k(this,Ne).fastStart.expectedVideoChunks,k(this,Ne).fastStart.expectedAudioChunks];for(let n of e)n&&(t+=8*Math.ceil(2/3*n),t+=4*n,t+=12*Math.ceil(2/3*n),t+=4*n,t+=8*n);return t+=4096,t};Qd=new WeakSet;Gx=function(){if(k(this,Ne).video&&ln(this,mn,{id:1,info:{type:"video",codec:k(this,Ne).video.codec,width:k(this,Ne).video.width,height:k(this,Ne).video.height,rotation:k(this,Ne).video.rotation??0,decoderConfig:null},timescale:k(this,Ne).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),k(this,Ne).audio&&(ln(this,on,{id:k(this,Ne).video?2:1,info:{type:"audio",codec:k(this,Ne).audio.codec,numberOfChannels:k(this,Ne).audio.numberOfChannels,sampleRate:k(this,Ne).audio.sampleRate,decoderConfig:null},timescale:k(this,Ne).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),k(this,Ne).audio.codec==="aac")){let t=ht(this,up,Wx).call(this,2,k(this,Ne).audio.sampleRate,k(this,Ne).audio.numberOfChannels);k(this,on).info.decoderConfig={codec:k(this,Ne).audio.codec,description:t,numberOfChannels:k(this,Ne).audio.numberOfChannels,sampleRate:k(this,Ne).audio.sampleRate}}};up=new WeakSet;Wx=function(t,e,n){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),r=n,a="";a+=t.toString(2).padStart(5,"0"),a+=s.toString(2).padStart(4,"0"),s===15&&(a+=e.toString(2).padStart(24,"0")),a+=r.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let l=new Uint8Array(a.length/8);for(let h=0;h<a.length;h+=8)l[h/8]=parseInt(a.slice(h,h+8),2);return l};uu=new WeakSet;ep=function(t,e,n,i,s,r,a){let o=i/1e6,l=(i-(a??0))/1e6,h=s/1e6,u=ht(this,fp,Xx).call(this,o,l,t);return o=u.presentationTimestamp,l=u.decodeTimestamp,r?.decoderConfig&&(t.info.decoderConfig===null?t.info.decoderConfig=r.decoderConfig:Object.assign(t.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:l,duration:h,data:e,size:e.byteLength,type:n,timescaleUnitsToNextSample:Gi(h,t.timescale)}};Vi=new WeakSet;ws=function(t,e){k(this,Ne).fastStart!=="fragmented"&&t.samples.push(e);let n=Gi(e.presentationTimestamp-e.decodeTimestamp,t.timescale);if(t.lastTimescaleUnits!==null){let s=Gi(e.decodeTimestamp,t.timescale,!1),r=Math.round(s-t.lastTimescaleUnits);if(t.lastTimescaleUnits+=r,t.lastSample.timescaleUnitsToNextSample=r,k(this,Ne).fastStart!=="fragmented"){let a=du(t.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=r,a.sampleCount++):a.sampleDelta===r?a.sampleCount++:(a.sampleCount--,t.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let o=du(t.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===n?o.sampleCount++:t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n})}}else t.lastTimescaleUnits=0,k(this,Ne).fastStart!=="fragmented"&&(t.timeToSampleTable.push({sampleCount:1,sampleDelta:Gi(e.duration,t.timescale)}),t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n}));t.lastSample=e;let i=!1;if(!t.currentChunk)i=!0;else{let s=e.presentationTimestamp-t.currentChunk.startTimestamp;if(k(this,Ne).fastStart==="fragmented"){let r=k(this,mn)??k(this,on),a=k(this,Ne).minFragmentDuration??1;t===r&&e.type==="key"&&s>=a&&(i=!0,ht(this,vu,dp).call(this))}else i=s>=.5}i&&(t.currentChunk&&ht(this,vl,xu).call(this,t),t.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),t.currentChunk.samples.push(e)};fp=new WeakSet;Xx=function(t,e,n){let i=k(this,Ne).firstTimestampBehavior==="strict",s=n.lastDecodeTimestamp===-1;if(i&&s&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(k(this,Ne).firstTimestampBehavior==="offset"||k(this,Ne).firstTimestampBehavior==="cross-track-offset"){n.firstDecodeTimestamp===void 0&&(n.firstDecodeTimestamp=e);let a;k(this,Ne).firstTimestampBehavior==="offset"?a=n.firstDecodeTimestamp:a=Math.min(k(this,mn)?.firstDecodeTimestamp??1/0,k(this,on)?.firstDecodeTimestamp??1/0),e-=a,t-=a}if(e<n.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${n.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return n.lastDecodeTimestamp=e,{presentationTimestamp:t,decodeTimestamp:e}};vl=new WeakSet;xu=function(t){if(k(this,Ne).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(t.currentChunk){if(t.finalizedChunks.push(t.currentChunk),k(this,ja).push(t.currentChunk),(t.compactlyCodedChunkTable.length===0||du(t.compactlyCodedChunkTable).samplesPerChunk!==t.currentChunk.samples.length)&&t.compactlyCodedChunkTable.push({firstChunk:t.finalizedChunks.length,samplesPerChunk:t.currentChunk.samples.length}),k(this,Ne).fastStart==="in-memory"){t.currentChunk.offset=0;return}t.currentChunk.offset=k(this,We).pos;for(let e of t.currentChunk.samples)k(this,We).write(e.data),e.data=null;ht(this,eo,_l).call(this)}};vu=new WeakSet;dp=function(t=!0){if(k(this,Ne).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[k(this,mn),k(this,on)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let n=bT(this,cp)._++;if(n===1){let o=lu(e,k(this,Ka),!0);k(this,We).writeBox(o)}let i=k(this,We).pos,s=Ix(n,e);k(this,We).writeBox(s);{let o=Yd(!1),l=0;for(let u of e)for(let f of u.currentChunk.samples)l+=f.size;let h=k(this,We).measureBox(o)+l;h>=2**32&&(o.largeSize=!0,h=k(this,We).measureBox(o)+l),o.size=h,k(this,We).writeBox(o)}for(let o of e){o.currentChunk.offset=k(this,We).pos,o.currentChunk.moofOffset=i;for(let l of o.currentChunk.samples)k(this,We).write(l.data),l.data=null}let r=k(this,We).pos;k(this,We).seek(k(this,We).offsets.get(s));let a=Ix(n,e);k(this,We).writeBox(a),k(this,We).seek(r);for(let o of e)o.finalizedChunks.push(o.currentChunk),k(this,ja).push(o.currentChunk),o.currentChunk=null;t&&ht(this,eo,_l).call(this)};eo=new WeakSet;_l=function(){k(this,We)instanceof lp&&k(this,We).flush()};fu=new WeakSet;tp=function(){if(k(this,xl))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Su={};cy(Su,{createMixer:()=>_u,init:()=>pp,mix:()=>As,mute:()=>Mu,sound:()=>Es});function _u(t){let e=0,n=()=>t?e:i.currentTime,i,s,r,a,o,l,h,u=0,f=0,d=!1;function c(){if(i){i.resume();return}try{i=t||new AudioContext,s=i.createGain();let v=i.createDynamicsCompressor();s.connect(v),v.connect(i.destination),s.gain.value=.52,r=i.createGain(),r.gain.value=0,r.connect(s),a=[1,1.008,2.01,3.98].map((M,E)=>{let A=i.createOscillator(),b=i.createGain();return b.gain.value=[.21,.1,.047,.02][E],A.type=E?"sine":"triangle",A.connect(b),b.connect(r),A.start(),A});let y=i.createBuffer(1,i.sampleRate*2,i.sampleRate),_=y.getChannelData(0);for(let M=0;M<_.length;M++)_[M]=Math.random()*2-1;l=i.createBufferSource(),l.buffer=y,l.loop=!0,h=i.createBiquadFilter(),o=i.createGain(),l.connect(h),h.connect(o),o.connect(s),o.gain.value=0,l.start()}catch{i=null}}function p(v,y,_,M,E="sine",A=n()){let b=E==="noise"?i.createBufferSource():i.createOscillator(),S=i.createGain();E==="noise"?b.buffer=l.buffer:(b.type=E,b.frequency.setValueAtTime(v,A),b.frequency.exponentialRampToValueAtTime(y,A+_)),S.gain.setValueAtTime(1e-4,A),S.gain.exponentialRampToValueAtTime(M,A+.009),S.gain.exponentialRampToValueAtTime(1e-4,A+_),b.connect(S),S.connect(s),b.start(A),b.stop(A+_+.01)}function g(v){if(i){if(v==="bump"||v==="ceiling"){p(196,37,.28,.46,"triangle"),p(0,0,.19,.28,"noise"),p(690,91,.125,.11,"sawtooth");return}if(v==="graze"){p(0,0,.17,.12,"noise"),p(1020,174,.22,.076,"triangle");return}if(v==="hit"||v==="crash"||v==="land")p(124,29,.46,.39,"triangle"),p(0,0,v==="crash"?.73:.24,.23,"noise");else if(v==="pad"||v==="pass")p(330,1320,.39,.17),p(660,1980,.52,.064);else if(v==="go"||v==="win")for(let y=0;y<3;y++)p([440,660,880][y],880,.52,.2,"sine",n()+.072*y);else p(v==="tick"?440:770,v==="tick"?440:500,.19,.16)}}function x(v){i&&s.gain.setTargetAtTime(v?0:.52,n(),.025)}function m(v,y=!1){if(!i)return;let _=n(),M=v?.focus||v?.me,E=M?M.speed/(v.arena?v.classic?42:57:100):0,A=M?.alive&&!y&&!v.broadcast;if(r.gain.setTargetAtTime(A?.29+.52*E:0,_,.07),o.gain.setTargetAtTime(A?.24*E*E:0,_,.09),h.frequency.setTargetAtTime(420+E*1260,_,.11),a.forEach((b,S)=>b.frequency.setTargetAtTime((57+E*147+(M?.boost?28:0)+Math.sin(_*6)*1.34)*[1,1.008,2.01,3.98][S],_,.04)),!M){d=!1;return}for(d||(u=0,f=_,d=!0),f<_&&(f=_);f<_+.12;){let b=u%16,S=[55,55,43.654,48.999][(u>>4)%4];if(b%4===0&&p(133,34,.34,.47,"sine",f),b%8===4&&p(0,0,.2,.11,"noise",f),b%2===0&&p(0,0,.052,.045,"noise",f),(b%4===2||b===7||b===13)&&p(S,S,.31,.29,"triangle",f),u>=32&&b%2===1){let w=S*[4,6,8,12,8,6,8,6][b>>1];p(w,w,.33,.045,"triangle",f)}f+=60/132/4,u++}}return{init:c,sound:g,mix:m,mute:x,at(v){e=v}}}var{init:pp,sound:Es,mix:As,mute:Mu}=_u();var Yx=()=>new Promise(t=>setTimeout(t,0)),Ml=48e3,mp=1;async function U2(){if(!(!globalThis.AudioEncoder||!globalThis.OfflineAudioContext))for(let t of["mp4a.40.2","opus"]){let e={codec:t,sampleRate:Ml,numberOfChannels:mp,bitrate:128e3};if((await AudioEncoder.isConfigSupported(e).catch(()=>null))?.supported)return e}}async function z2(t,e,n,i){let s=(await t.startRendering()).getChannelData(0),r=e.codec==="opus"?960:1024,a,o=new AudioEncoder({output:(l,h)=>{try{n.addAudioChunk(l,h)}catch(u){a=u}},error:l=>a=l});try{o.configure(e);for(let l=0;l<s.length;l+=r){i.throwIfAborted();let h=s.subarray(l,l+r),u=new AudioData({format:"f32",numberOfFrames:h.length,numberOfChannels:mp,sampleRate:Ml,data:h,timestamp:Math.round(l*1e6/Ml)});try{o.encode(u)}finally{u.close()}for(;o.encodeQueueSize>=48;)await Yx(),i.throwIfAborted();if(a)throw a}if(await o.flush(),a)throw a}finally{o.state!=="closed"&&o.close()}}async function Zx(t,e,n,i,s,r){let a=t.width,o=t.height,l={codec:"avc1.64002a",width:a,height:o,bitrate:22e6,framerate:60,latencyMode:"realtime",avc:{format:"avc"}};if(!globalThis.VideoEncoder||!(await VideoEncoder.isConfigSupported(l)).supported)throw new Error("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u7F16\u7801 H.264\uFF0C\u8BF7\u7528\u652F\u6301\u786C\u4EF6\u52A0\u901F\u7684 Edge \u6216 Chrome \u6253\u5F00\u6E38\u620F\u3002");let h=r?null:await U2(),u=h&&new OfflineAudioContext(1,e*800,Ml),f=u&&_u(u);f?.init();let d=new rp,c=new qx({target:d,video:{codec:"avc",width:a,height:o,frameRate:60},audio:h?{codec:h.codec==="opus"?"opus":"aac",sampleRate:Ml,numberOfChannels:mp}:void 0,fastStart:"in-memory",firstTimestampBehavior:"offset"}),p,g=0,x=new VideoEncoder({output:(m,v)=>{try{c.addVideoChunk(m,v),g++}catch(y){p=y}},error:m=>p=m});try{x.configure(l);for(let m=0;m<e;m++){s.throwIfAborted(),f?.at(m/60),n(m,f);let v=new VideoFrame(t,{timestamp:Math.round(m*1e6/60),duration:Math.round(1e6/60)});try{x.encode(v,{keyFrame:m%60===0})}finally{v.close()}if((x.encodeQueueSize>=6||m%60===59)&&await x.flush(),m%8===0&&(i(Math.floor(m*98/e)),await Yx()),p)throw p}if(await x.flush(),p)throw p;if(g!==e)throw new Error("\u89C6\u9891\u7F16\u7801\u65F6\u4E22\u5E27\uFF0C\u8BF7\u5173\u95ED\u5176\u4ED6\u89C6\u9891\u5E94\u7528\u540E\u91CD\u8BD5\u3002")}finally{x.state!=="closed"&&x.close()}return i(99),h&&await z2(u,h,c,s),s.throwIfAborted(),c.finalize(),{blob:new Blob([d.buffer],{type:"video/mp4"}),sound:!!h}}var cn=t=>document.getElementById(t),k2=()=>new Promise(t=>setTimeout(t,0));function $x(t,e,n){let i=cn("cinema"),s=cn("footage"),r=cn("moments"),a=cn("saveMovie"),o=cn("playClip"),l=cn("clipSpeed"),h=cn("exportClip"),u=cn("clipInfo"),f=s.getContext("2d",{alpha:!1}),d,c,p,g,x=!0,m=!1,v=!1,y=!1,_=0;function M(){g&&URL.revokeObjectURL(g),g=null,a.hidden=!0,a.removeAttribute("href")}function E(){p?.abort(),cancelAnimationFrame(_),As(null),M()}function A(){if(y)return S();v=!v,o.textContent=v?"\u7EE7\u7EED":"\u6682\u505C",v&&As(null)}function b(D){cn("watchFull").disabled=m,o.disabled=D||m,l.disabled=cn("restartClip").disabled=m,h.textContent=m?"\u53D6\u6D88\u5BFC\u51FA":"\u5BFC\u51FA MP4";for(let F of r.children)F.disabled=m}async function S(D=!1){E(),p=new AbortController;let{signal:F}=p,{reel:z,dye:V}=d;v=y=!1,m=D,b(!0),o.textContent="\u6682\u505C",l.textContent=x?"\u91CD\u70B9\u6162\u653E":"\u5168\u7A0B\u539F\u901F",u.textContent="\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u2026";let P=c,O=Cx(P,x),H=[...P.ids,P.target],K=null,ee=(Z,B,ae)=>{ie.stepN<P.start||!ae||(["crash","bump","graze","hit","ceiling"].includes(B)&&t.explode(ae,B==="crash"?140:B==="graze"?21:43),H.includes(ae.i)&&K?.sound(B))},ie=z.restore(ee),Me=ou(P,ie),ge="1080p  /  60 FPS\u3000\xB7\u3000"+(O.length/60).toFixed(1)+" \u79D2",oe=Z=>{F.aborted||(As(null),m=!1,y=!0,o.textContent="\u91CD\u64AD",u.textContent=Z,b(!1))},Se=Z=>oe("\u672A\u5B8C\u6210\u3000"+Z.message);try{let B=function(je,L){let Je=O[je];for(K=L;ie.stepN<Je.tick;){if(ie.over)throw new Error("\u56DE\u653E\u4E0E\u539F\u5C40\u4E0D\u4E00\u81F4");ie.step(1/120,null),Me.update(),t.track(ie)}L?.mix(ie,!0),t.render(ie,Math.max(1,ie.stepN-Z)/120,2,ie.time,Me.direct),Z=ie.stepN,Rx(f,cn("world"),P,ie,Je,e,V)},ze=function(je){if(!F.aborted){if(!v&&!document.hidden){ae+=xe===null?0:Math.min(100,je-xe);let L=Math.min(O.length-1,Math.floor(ae*.06));if(L!==fe){try{B(L,Su)}catch(Je){Se(Je);return}fe=L}if(L===O.length-1){oe(ge);return}}xe=je,_=requestAnimationFrame(ze)}};for(t.film(!0,D),t.reset(),f.fillStyle="#06101b",f.fillRect(0,0,s.width,s.height);ie.stepN<P.start;){let je=performance.now()+15;for(;ie.stepN<P.start&&performance.now()<je;){if(ie.over)throw new Error("\u56DE\u653E\u63D0\u524D\u7ED3\u675F");ie.step(1/120,null)}u.textContent="\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u3000"+Math.round(100*ie.stepN/P.start)+"%",await k2(),F.throwIfAborted()}Me.update();let Z=ie.stepN;if(D){let je=Je=>u.textContent="\u6B63\u5728\u5BFC\u51FA MP4\u3000"+Je+"%",L=await Zx(s,O.length,B,je,F,n());F.throwIfAborted(),a.href=g=URL.createObjectURL(L.blob),a.download="RIFT-"+ie.seed+"-"+P.title.replaceAll(" \xB7 ","-")+"-"+Math.floor(P.start/120)+"s-"+(x?"\u6162\u653E":"\u539F\u901F")+".mp4",a.hidden=!1,oe("\u5DF2\u751F\u6210 "+(L.blob.size/1048576).toFixed(1)+" MB"+(L.sound?"":" \xB7 \u65E0\u58F0")),a.click();return}b(!1),u.textContent=ge;let ae=0,xe=null,fe=-1;_=requestAnimationFrame(ze)}catch(Z){Se(Z)}}function w(D,F,z,V,P){if(!(i.open||!z.length)){d={reel:F,dye:V,fullMatch:P},cn("filmTitle").textContent=P?ds[D.mode]+" \xB7 \u7CBE\u5F69\u56DE\u653E":"\u7CBE\u5F69\u56DE\u653E",cn("watchFull").hidden=!P,cn("exitCinema").textContent=P?"\u8FD4\u56DE\u8F66\u5E93":"\u8FD4\u56DE\u7ED3\u7B97",r.replaceChildren(),cn("matchNo").textContent="#"+D.seed+"\u3000/\u3000"+z.length+" \u6BB5";for(let O of z){let H=document.createElement("button"),K=document.createElement("time"),ee=document.createElement("strong"),ie=document.createElement("span");K.textContent=e(O.start/120).slice(0,5)+" \u2013 "+e(Math.ceil(O.end/120)).slice(0,5),ee.textContent=O.title,ie.textContent=bx(O,D),H.append(K,ee,ie),H.onclick=()=>{for(let Me of r.children)Me.setAttribute("aria-pressed",String(Me===H));c=O,S()},r.append(H)}i.showModal(),r.firstChild.click()}}o.onclick=A,h.onclick=()=>S(!m),l.onclick=()=>{x=!x,S()},cn("restartClip").onclick=()=>S();function I(){E(),i.close(),t.film(!1),t.reset(),r.replaceChildren(),d=c=null}return i.oncancel=D=>{D.preventDefault(),I()},cn("watchFull").onclick=()=>{let D=d.fullMatch;I(),D()},cn("exitCinema").onclick=I,{open:w,visible:()=>i.open}}var Jx=120,Xr=1024,wu=64;function N2(t,e,n){var a;if(!n.length)return;let i=t[a=Math.floor(e/Xr)]??(t[a]=new Int16Array(Xr*4)),s=e%Xr*4,r=n.at(-1);i[s]=Math.round(r.x*wu),i[s+1]=Math.round(r.z*wu),i[s+2]=n.length>1?e-Math.round(n.at(-2).age*Jx):0,i[s+3]=n.length}function Kx(t,e,n){let i=Math.floor(e*Jx+1e-6),s=t[Math.floor(i/Xr)],r=i%Xr*4,a=s?.[r+3]??0;if(a<2)return!1;for(let o=0;o<a;o++)n(s[r]/wu,s[r+1]/wu),i-=s[r+2],s=t[Math.floor(i/Xr)],r=i%Xr*4;return!0}function jx(t){let e=Ax(t),n=t.bikes.map(()=>[]),i=t.bikes.map(()=>[]),s=1/30,r=0,a=0;function o(){e.sample();for(let h of t.bikes)N2(i[h.i],t.stepN,h.trail);let l=t.time+1e-6>=r;if(!(!l&&!t.over&&a===t.left)){l&&(r=t.time+s),a=t.left;for(let h of t.bikes){let u=n[h.i];u.at(-1)?.out||!l&&!t.over&&h.alive||u.push({t:t.time,x:h.x,z:h.z,y:h.y,out:!h.alive})}if(n.some(h=>h.length>=12e3)){s*=2;for(let h=0;h<n.length;h++)n[h]=n[h].filter((u,f,d)=>!(f%2)||f===d.length-1)}}}return o(),{sample:o,tracks:n,walls:i,reel:e}}function Tu(t,e){let n=0,i=t.length;for(;n<i;){let s=n+i>>1;t[s].t<=e+1e-6?n=s+1:i=s}return n}function Sl(t){return t.alive?Gd(t)||"\u5F85\u547D":"\u5DF2\u51FA\u5C40"}function Qx(t){for(let e=1;e<=t.bikes.length;e++){let n=t.bikes[(t.focus.i+e)%t.bikes.length];if(n.alive){t.focus=n;return}}}function ev(t,e,n){return t.bikes.filter(i=>i.team!==e.team&&i.killer===e.i&&i.deadAt<=n+1e-6).length}function tv(t,e,n){let i=t.me,s=!!((t.overview||n)&&!e&&!t.broadcast&&!t.replay&&!t.over&&i.alive);s!==!!t.mapPilot&&(t.mapPilot=s,!(!i.alive||t.over)&&(t.focus=i,t.guide=null,i.mistake=i.plan=i.counter=i.boostRequest=null,i.decision=i.escapeUntil=0,t.plannedCount=null,!s&&i.squad.runner===i&&(i.shortcut=null,i.squad.runner=null)))}function wl(t){if(!t.mapPilot||!t.me.alive)return"";let e=t.me;return(e.squad.some(i=>i!==e&&i.alive)?"\u961F\u53CB\u6307\u6325":"\u81EA\u52A8\u9A7E\u9A76")+" \xB7 "+Sl(e)+(e.target?.alive?" \u2192 "+e.target.name:"")}function nv(t,e,n){return e||t.mapPilot?null:n}var at=t=>document.getElementById(t),Eu=t=>String(t.i+1).padStart(2,"0"),gp=t=>t.name.replace("\u2726 ",""),Fn=(t,e)=>{t.textContent!==e&&(t.textContent=e)},iv=(t,e)=>{let n=document.createElement("button");return n.textContent=t,n.onclick=()=>{e(),n.blur()},n};function sv(t,e,n){let i=at("board"),s=at("plot"),r=s.getContext("2d"),a,o,l,h,u,f,d,c,p,g,x,m,v,y,_=()=>!i.hidden;function M(z){m=m===z?-1:z,v=-1,l&&!a.mapPilot&&m>=0&&a.bikes[m].alive&&(a.directed=!1,a.focus=a.bikes[m]),D()}s.onclick=z=>{let V=s.getBoundingClientRect(),P=Math.min(V.width,V.height),O=(z.clientX-V.left-V.width/2)*1e3/P+500,H=(z.clientY-V.top-V.height/2)*1e3/P+500,K,ee=Math.max(24,16e3/P);for(let ie of x){let Me=Math.hypot(ie.x-O,ie.z-H);Me<=ee&&(ee=Me,K=ie)}K&&M(K.i)};function E(z){h=z,Fn(at("boardTitle"),l?"\u5B9E\u65F6\u6218\u672F":h?"\u672C\u5C40\u8DEF\u7EBF\u56FE":"\u5149\u5899\u56DE\u653E"),Fn(at("entire"),h?"\u7EC8\u5C40\u5149\u5899":"\u5168\u7A0B\u8DEF\u7EBF");let V=a.classic?bd:kn;at("legend").innerHTML=l?"<span><b>\u2501</b>\u8FD1 3 \u79D2</span><span><b>\u2504\u27A4</b>\u9884\u8BA1 2 \u79D2</span><span><b>\u25CE</b>\u9009\u4E2D\u76EE\u6807</span>":(h?"<span><b>\u25CB</b>\u8D77\u70B9</span>":"<span><b>\u2501</b>"+V+" \u79D2\u5149\u5899</span>")+"<span><b>\xD7</b>\u51FA\u5C40</span><span><b>\u25CF</b>\u5F53\u524D\u4F4D\u7F6E</span>"}function A(){u=!u,!l&&u&&(h&&E(!1),f>=a.time&&(f=0)),D()}at("boardPause").onclick=A,at("exitBoard").onclick=S,at("boardOrder").onclick=()=>{!l||!u||!a.mapPilot||a.mode!==0||a.allies<2||(n(),D())},at("entire").onclick=()=>{u=!1,f=a.time,E(!h),D()},at("timeline").oninput=z=>{f=+z.target.value,u=!1,h&&E(!1),D()};function b(z,V,P,O){a=z,o=V,l=P,y=document.activeElement,i.hidden=!1;let H=Math.min(1600,Math.max(800,Math.round(Math.min(innerWidth,innerHeight)*2)));s.width!==H&&(s.width=s.height=H),at("hud").inert=at("layer").inert=!0,at("exitBoard").focus(),u=l,m=v=-1,f=a.time,d=-1,g=ee=>ee.team===0?O:ee.dye,E(!1),Fn(at("boardMode"),ds[a.mode]+"\u3000/\u3000#"+a.seed),Fn(at("jobTitle"),l?"\u5F53\u524D\u5206\u5DE5":"\u5B58\u6D3B\u65F6\u95F4"),Fn(at("targetTitle"),l?"\u9501\u5B9A\u76EE\u6807":"\u5C01\u9501\u6570"),at("scrub").hidden=l,at("timeline").max=a.time,at("timeline").step="any",at("boardMeta").hidden=!l;let K=[[-1,"\u5168\u573A"]];!l&&!a.broadcast&&K.push([-2,"\u4E2A\u4EBA"]),a.mode!==2&&a.squads.forEach((ee,ie)=>K.push([ie,a.mode===1?["\u72EC\u884C","\u8FFD\u51FB\u961F"][ie]:["A \u961F","B \u961F","C \u961F","D \u961F"][ie]])),p=K.map(([ee,ie])=>{let Me=iv(ie,()=>{m=ee===-2?0:-1,v=ee<0?-1:ee,D()});if(ee>=0){let ge=document.createElement("i");ge.style.color=g(a.squads[ee][0]),Me.prepend(ge)}return{id:ee,el:Me}}),at("teams").replaceChildren(...p.map(ee=>ee.el)),c=a.bikes.map(ee=>{let ie=iv("",()=>M(ee.i));ie.className="rider",ie.style.setProperty("--ink",g(ee)),ie.innerHTML="<b></b><strong></strong><span></span><em></em>";let[Me,ge,oe,Se]=ie.children;return Me.textContent=Eu(ee),ge.textContent=ee.name,{el:ie,role:oe,target:Se}}),at("roster").replaceChildren(...c.map(ee=>ee.el)),at("roster").scrollTop=0,D()}function S(){_()&&(i.hidden=!0,l&&e(),at("hud").inert=at("layer").inert=!1,y?.isConnected&&y.focus(),a=o=y=g=null)}function w(z){_()&&(l?f=a.time:u&&(f=Math.min(a.time,f+z*2),f>=a.time&&(u=!1)),(Math.abs(f-d)>=.08||f!==d&&(!u||a.over))&&D())}function I(z){if(!_())return!1;if(z.code==="Tab"){let V=[...i.querySelectorAll("button,input")].filter(O=>!O.disabled&&!O.closest("[hidden]")),P=V.indexOf(document.activeElement);V[(P+(z.shiftKey?-1:1)+V.length)%V.length].focus()}else{if(z.code==="Enter"&&document.activeElement?.tagName==="BUTTON")return!0;if(z.code.startsWith("Arrow")&&z.target===at("timeline"))return!0;z.repeat||(["Escape","KeyZ","KeyL"].includes(z.code)&&S(),z.code==="KeyQ"&&at("boardOrder").click(),["Space","KeyP"].includes(z.code)&&A())}return z.preventDefault(),!0}function D(){d=f,Fn(at("boardTime"),t(f)),Fn(at("boardPause"),l?u?"\u6682\u505C":"\u7EE7\u7EED":u?"\u6682\u505C":"\u56DE\u653E \xD72"),l||(at("timeline").value=f),Fn(at("boardMeta"),(u?"LIVE":"HOLD")+"\u3000/\u3000"+a.left+" \u8F86\u5B58\u6D3B");let z=l&&a.mapPilot&&a.me.alive;if(at("boardDrive").hidden=!z,Fn(at("exitBoard"),z?"\u63A5\u7BA1\u9A7E\u9A76":"\u5173\u95ED"),z){Fn(at("boardPilot"),wl(a));let ge=a.me.squad;at("boardOrder").hidden=a.mode!==0||a.allies<2||!a.district,at("boardOrder").disabled=!u,Fn(at("boardOrder"),ge.commandUntil>a.time&&!(ge.order>a.time)?"\u96C6\u4E2D\u56F4\u5835":"\u534F\u540C\u5206\u5DE5")}for(let{id:ge,el:oe}of p)oe.setAttribute("aria-pressed",String(ge===-2?m===0:m<0&&v===ge));l&&m>=0&&!a.bikes[m].alive&&(m=-1);let V=a.bikes[m],P=l&&V?.alive&&V.target?.alive?V.target:null,O=ge=>P&&ge.alive&&ge.team===V.team&&ge.target===P,H=ge=>m>=0?ge===V||O(ge):v<0||ge.team===v;for(let ge of a.bikes){let{el:oe,role:Se,target:Z}=c[ge.i],B=l&&ge.alive&&ge.target?.alive?ge.target:null;oe.hidden=v>=0&&ge.team!==v,oe.disabled=l&&!ge.alive,oe.classList.toggle("linked",!!O(ge)),oe.classList.toggle("out",!ge.alive&&(l||f>=ge.deadAt)),oe.setAttribute("aria-pressed",String(ge===V)),Fn(Se,l?Sl(ge):t(Math.min(f,ge.deadAt??f))),Fn(Z,l?B?"\u2192 "+gp(B):"\u2014":String(ev(a,ge,f))),oe.style.setProperty("--to",B?g(B):"#b2c4d5")}let K=V&&o.tracks[V.i],ee=V?.squad??(v>=0?a.squads[v]:(z?a.me:a.focus)?.squad),ie=l&&ee?.commander?.plan,Me=ie&&"ABCD"[ee[0].team]+" \u961F \xB7 "+ie.tactic;Fn(at("boardHint"),V?Eu(V)+" "+V.name+"\u3000"+(l?V.alive?(ie?ie.tactic+" \xB7 ":"")+Sl(V)+(V.task?.protect!=null?" \xB7 \u63A5\u5E94 "+gp(a.bikes[V.task.protect]):"")+"\u3000"+Math.round(V.y)+" m"+(P?"\u3000\u2192 "+Eu(P)+" "+gp(P)+"\u3000\xB7\u3000"+a.bikes.filter(O).length+" \u4EBA\u534F\u540C":""):"\u5DF2\u51FA\u5C40":(V.deadAt<=f?"\u5DF2\u51FA\u5C40":"\u5B58\u6D3B")+"\u3000\xB7\u3000\u9AD8\u5EA6 "+K[Tu(K,f)-1].y.toFixed(1)+" m\u3000\xB7\u3000\u518D\u6B21\u70B9\u51FB\u663E\u793A\u5168\u573A"):l?ie?Me+(z?"\u3000\xB7\u3000\u63A5\u7BA1\u540E\u6062\u590D\u624B\u52A8":"\u3000\xB7\u3000\u70B9\u9009\u8F66\u624B\u67E5\u770B\u914D\u5408"):z?"\u70B9\u9009\u67E5\u770B\u914D\u5408\u4E0E\u76EE\u6807\uFF0C\u63A5\u7BA1\u540E\u56DE\u5230\u81EA\u5DF1\u7684\u8F66":"\u70B9\u9009\u8F66\u624B\u8DDF\u968F\uFF0C\u7A81\u51FA\u663E\u793A\u5171\u540C\u56F4\u5835\u7684\u961F\u53CB\u4E0E\u76EE\u6807":h?"\u70B9\u9009\u8F66\u624B\u67E5\u770B\u4E2A\u4EBA\u8DEF\u7EBF\uFF0C\u62D6\u52A8\u65F6\u95F4\u8F74\u56DE\u5230\u5149\u5899\u56DE\u653E":"\u62D6\u52A8\u65F6\u95F4\u8F74\u67E5\u770B\u5F53\u65F6\u7684\u5149\u5899\uFF0C\u8F66\u624B\u51FA\u5C40\u540E\u5899\u6BB5\u4ECD\u4F1A\u9010\u6BB5\u6D88\u5931"),F(H,P)}function F(z,V){let P=r,O=444/(a.district?qt:156),H=oe=>500+oe*O;P.setTransform(s.width/1e3,0,0,s.height/1e3,0,0),P.clearRect(0,0,1e3,1e3),P.lineJoin=P.lineCap="round",P.beginPath(),P.roundRect(56,56,888,888,a.district?Pt*O:0),P.fillStyle="#081727",P.fill(),P.strokeStyle="#6999b4",P.lineWidth=2,P.stroke(),P.save(),P.clip(),P.lineWidth=1,P.strokeStyle="#213449";for(let oe=1;oe<16;oe++){let Se=56+oe*55.5;P.beginPath(),P.moveTo(Se,56),P.lineTo(Se,944),P.moveTo(56,Se),P.lineTo(944,Se),P.stroke()}for(let oe of a.district?zn:Mn){if(oe.code==="BASE"||oe.road)continue;let Se=oe.axis?"#c5ed76":Math.max(oe.h,oe.end)>20?"#b497ff":"#55eaca";P.fillStyle=Se+"12",P.strokeStyle=Se+"42";let Z=[H(oe.x0),H(oe.z0),(oe.x1-oe.x0)*O,(oe.z1-oe.z0)*O];P.fillRect(...Z),P.strokeRect(...Z)}P.restore();function K(oe,Se,Z,B,ae,xe=[]){if(!(Z-Se<2)){P.setLineDash(xe),P.strokeStyle=B,P.lineWidth=ae,P.beginPath();for(let fe=Se;fe<Z;fe++){let ze=oe[fe];P.lineTo(H(ze.x),H(ze.z))}P.stroke(),P.setLineDash([])}}function ee(oe,Se,Z,B,ae){P.strokeStyle=B,P.lineWidth=ae,P.beginPath(),P.arc(oe,Se,Z,0,Math.PI*2),P.stroke()}function ie(oe,Se){P.lineTo(H(oe),H(Se))}let Me=[];for(let oe of a.bikes){let Se=o.tracks[oe.i],Z=Tu(Se,f);if(!Z)continue;let B=z(oe),ae=g(oe),xe=l?oe:Se[Z-1];if(!B&&!l||l&&!oe.alive)continue;let fe=m===oe.i||(!l||a.mapPilot)&&!a.broadcast&&m<0&&oe.i===0;if(l||h)P.globalAlpha=B?fe?1:l?.6:.72:.11,h&&ee(H(Se[0].x),H(Se[0].z),7,ae,3),K(Se,l?Tu(Se,f-3):0,Z,ae,fe?5:3);else if(P.beginPath(),Kx(o.walls[oe.i],f,ie))P.strokeStyle=ae,P.globalAlpha=.2,P.lineWidth=fe?10:7,P.stroke(),P.globalAlpha=fe?1:.9,P.lineWidth=fe?5:3.5,P.stroke();else if(xe.out&&m!==oe.i&&f-xe.t>1)continue;if(l&&(B||oe===V)){let ze=al(oe,a);if(P.globalAlpha=B?1:.65,K(ze,0,ze.length,ae,fe?5:3.7,[9,8]),ze.length>1){let je=ze.at(-1),L=ze.at(-2);P.save(),P.translate(H(je.x),H(je.z)),P.rotate(Math.atan2(je.z-L.z,je.x-L.x)),P.fillStyle=ae,P.beginPath(),P.moveTo(4,0),P.lineTo(-11,-7),P.lineTo(-9,0),P.lineTo(-11,7),P.fill(),P.restore()}}P.globalAlpha=1,Me.push({i:oe.i,x:H(xe.x),z:H(xe.z),color:ae,active:B||oe===V,out:!l&&xe.out})}V&&ee(H(V.x),H(V.z),17,"#ffe990",3),x=[...Me];let ge=[];for(let oe of Me){let{x:Se,z:Z,color:B,i:ae}=oe;if(P.globalAlpha=oe.active?1:.27,P.fillStyle=B,P.strokeStyle="#08121c",P.lineWidth=2.5,P.beginPath(),oe.out?(P.moveTo(Se-7,Z-7),P.lineTo(Se+7,Z+7),P.moveTo(Se-7,Z+7),P.lineTo(Se+7,Z-7),P.strokeStyle=B,P.lineWidth=4):(P.arc(Se,Z,7,0,Math.PI*2),P.fill()),P.stroke(),!oe.active)continue;let xe,fe;for(let ze=0;ze<48;ze++){let je=ze*2.4-.8,L=32+Math.floor(ze/8)*28;if(xe=ne(Se+Math.cos(je)*L,24,976),fe=ne(Z+Math.sin(je)*L,20,980),ge.every(Je=>Math.abs(Je.x-xe)>46||Math.abs(Je.z-fe)>33)&&Me.every(Je=>Math.abs(Je.x-xe)>28||Math.abs(Je.z-fe)>22))break}ge.push({x:xe,z:fe,i:ae}),P.strokeStyle=B,P.lineWidth=1.5,P.beginPath(),P.moveTo(Se,Z),P.lineTo(xe,fe),P.stroke(),P.fillStyle=m===ae?B:"#051221",P.beginPath(),P.roundRect(xe-20,fe-14,40,28,5),P.fill(),P.stroke(),P.fillStyle=m===ae?"#051221":B,P.font="bold 21px Menlo,monospace",P.textAlign="center",P.textBaseline="middle",P.fillText(Eu(a.bikes[ae]),xe,fe+1)}x.push(...ge),P.globalAlpha=1}return{open:b,close:S,visible:_,tick:w,key:I,paused:()=>_()&&l&&!u}}var rv=globalThis.riftData["best-team"];var av=globalThis.riftData["best-hunt"];var ov=globalThis.riftData["best-solo"];var Au=globalThis.riftData["team-3"];var xp=[[0,0,2],[19,0,1],[31,1,2],[39,1,1],[43.6,6,1],[48,3,2],[54,3,1,"ONYX \u7D27\u8FFD YUKI"],[55.6,0,1,"APEX \u4ECE\u4FA7\u9762\u5207\u5165"],[57.5,0,.5,"\u4E24\u7FFC\u5939\u51FB\u3000\xB7\u3000APEX \u8D34\u9632\uFF0CONYX \u6A2A\u5207"],[60.5,0,1],[66.4,0,1,"ONYX \u62A2\u5230\u524D\u65B9"],[68.85,0,.5,"YUKI \u8D77\u8DF3\u7A81\u56F4"],[69.5,0,.25,"ONYX \u8D77\u8DF3\u622A\u51FB"],[70.4,3,1],[72,3,4],[89,10,4],[108,10,1],[114,4,2],[121,4,1],[124.65,8,4],[151,1,2],[158,1,4],[180,10,4],[201,10,1],[207.5,8,4],[232,8,1,"\u4E8C\u5BF9\u4E00\u3000\xB7\u3000ARC \u4E0E ECHO \u8FFD\u51FB RAI"],[239.5,8,.5,"ARC \u6A2A\u5207\u5C01\u8DEF"]];function lv(t){let e=xp.length-1;for(;e&&t<xp[e][0];)e--;return xp[e]}function cv(t,e){let n=t.time,i=n>=56.75&&n<61,s=n>=66.4&&n<70.4;if(!i&&!s)return;let[r,,,a,,o]=t.bikes,l=new te().copy(r.p).add(a.p).add(o.p).multiplyScalar(1/3);l.y+=1.15;let h=ne((n-67.7)/1.1,0,1),u=h*h*(3-2*h),f=i?new te(-10,23,16):new te(-27+u*10,18-u*7,-6);e.up.set(0,1,0),e.position.copy(l).add(f),e.lookAt(l);let d=e.quaternion.clone().invert(),c=Math.tan(Math.PI/6),p=0;for(let g of[r,a,o]){let x=g.p.clone().sub(e.position).applyQuaternion(d),m=Math.max((Math.abs(x.x)+2.5)/e.aspect,Math.abs(x.y)+2.5);p=Math.max(p,x.z+m/(.8*c))}e.position.addScaledVector(f.normalize(),p),e.fov=60}var to=[rv,av,ov],Cu=["team","hunt","solo"],vp=Au;function yp(t,e){let n=Xa(!0,e,t.seed,t.mode??0);return n.legacyWallContacts=t===Au||to.includes(t),n.broadcast=!0,n.me.name="APEX",n.replay=Bh(t),n}function hv(t,e){if(e===Au)return{jump:6480,at:()=>lv(t.time),lens:f=>cv(t,f),update:()=>{}};let n=e.clips,i=e.results.map(([f,d],c)=>({attacker:f,tick:d,victim:c})).filter(f=>f.tick>0).sort((f,d)=>f.tick-d.tick),s=e.results.findIndex(([,f])=>f===0),r,a,o=-1;function l(){return n.find(f=>t.stepN>=f.start&&t.stepN<=f.end)}function h(){let f=l();if(f){let v=f.marks.some(_=>_.at-t.stepN<=132&&_.at-t.stepN>=-48)||f.chain&&Math.abs(t.stepN-f.first)<125,y=[f.target,...f.ids].find(_=>t.bikes[_].alive)??t.focus.i;return[f.start/120,y,v?.5:1,Xd(f,t.stepN)]}let d=i.find(v=>v.tick>=t.stepN),c=d?d.tick-t.stepN:1/0,p=d&&c<600,g=t.mode===1?0:s,x=p?d.victim:g,m=c<100?.5:p?1:c<1440?2:4;return[t.time,t.bikes[x]?.alive?x:t.focus.i,m]}function u(){let f=l();(f!==r||t.stepN-o>1)&&(r=f,a=f?ou(f,t):null),o=t.stepN,a?.update(!1)}return{cutaway:!0,jump:n[0].start,at:h,update:u,get lens(){return a?.direct}}}var uv=globalThis.riftData.road;var fv=globalThis.riftData.mid;var dv=globalThis.riftData.far;var pv=globalThis.riftData.strix;var Bn=t=>new $e(t).convertLinearToSRGB(),_p={value:0},Mp={value:-2e3},Sp={value:2e3},wp={value:0},F2={value:new te(.93,.158,-.52).normalize()},bu={value:new te},wi={value:Bn(ps[0])},Ru={value:0},mv=`
varying vec3 wp,vn;varying vec2 st;
uniform vec3 sun,player,paint;
uniform float time,night,cutY,filmY;
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
vec3 mist(vec3 c){
 vec3 d=wp-cameraPosition;float l=length(d);float h=pow(max(0.,dot(normalize(d),sun)),5.);
 vec3 fog=mix(vec3(.33,.51,.64),vec3(1.,.61,.39),h);
 fog=mix(fog,vec3(.068,.147,.258),night);return mix(c,fog,1.-exp(-.00195*max(0.,l-26.)-.017*max(0.,-wp.y-6.))); }
`;function Tn(t,e={},n={},i="",s=""){return new hn({uniforms:{time:wp,night:_p,cutY:Mp,filmY:Sp,sun:F2,player:bu,paint:wi,...n},vertexShader:mv+s+"void main(){wp=(modelMatrix*vec4(position,1)).xyz;vn=mat3(modelMatrix)*normal;st=uv;"+i+"gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:mv+s.replace(/attribute [^;]+;/g,"")+t.replace(/void main\(\)\s*\{/,"void main(){if(wp.y<cutY)discard;"),...e})}function On(t,e,n){let i=new Ht(e,n);return t.add(i),i}function vv(t){let e=On(t,new Oo(1600,48,32),Tn(`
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
 `,{side:un,depthWrite:!1}));return e.renderOrder=-10,e}var gv=2,Pn=()=>(gv=Math.imul(gv,1664525)+1013904223>>>0)/4294967296,Kt=class{constructor(){uo(this,"p",[]);uo(this,"c",[]);uo(this,"uv",[]);uo(this,"idx",[])}quad(e,n,i,s,r,a=1,o=1){let l=this.p.length/3,h=typeof r=="string"?Bn(r):r;for(let u of[e,n,i,s])this.p.push(u.x,u.y,u.z),this.c.push(h.r,h.g,h.b);this.uv.push(0,0,a,0,a,o,0,o),this.idx.push(l,l+1,l+2,l,l+2,l+3)}box(e,n,i,s,r,a){let o=n.clone().sub(e).normalize(),l=a?a.clone():o.clone().cross(Math.abs(o.y)>.999?new te(0,0,1):new te(0,1,0)).normalize(),h=l.clone().cross(o).normalize(),u=[e,n].flatMap(f=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,c])=>f.clone().addScaledVector(l,d*i*.5).addScaledVector(h,c*s*.5)));for(let f=0;f<4;f++){let d=(f+1)%4;this.quad(u[f],u[d],u[d+4],u[f+4],r)}this.quad(u[0],u[1],u[2],u[3],r),this.quad(u[7],u[6],u[5],u[4],r)}build(e,n="gl_FragColor=vec4(mist(vCol),1.);"){let i=new Nt;for(let[s,r,a]of[["position",this.p,3],["uv",this.uv,2],["aCol",this.c,3]])i.setAttribute(s,new Ut(r,a));return i.setIndex(this.idx),i.computeVertexNormals(),On(e,i,Tn("void main(){"+n+"}",{side:zt},{},"vCol=aCol;","attribute vec3 aCol;varying vec3 vCol;"))}},qr="#58e9ff",no="#ff5629",yv="#ddffff",Yr="#101928",Tp="#233347";function _v(t){let e=new Kt,n=new Kt;function i(s,r,a,o,l,h){let u=l+120,f=Bn(["#091629","#172439","#1c3249","#0d1928","#121a2d"][h]),d=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([c,p])=>new te(s+c*a*.5,l,r+p*o*.5));for(let c=0;c<4;c++){let p=d[c],g=d[(c+1)%4],x=m=>new te(m.x,-120,m.z);e.quad(x(p),x(g),g,p,f.clone().multiplyScalar(c%2?.76:1.13),c%2?o:a,u)}if(n.quad(...d,Tp),a>12&&l>5){let c=Pn()<.56?no:qr,p=(m,v)=>d[m].clone().add(new te(0,v,0));if(Pn()<.68)for(let m of[0,2])n.box(p(m,-u*.5),p(m,-3),.54,.48,c);n.box(p(2,-1),p(3,-1),.26,.5,yv);let g=new te(s,l,r),x=g.clone();x.y+=Pn()*35+6,n.box(g,x,.72,.72,Yr),n.box(x,x.clone().add(new te(0,1.6,0)),1,1,no)}}for(let s=0;s<1e3;s++){let r=Pn()*2160-1080,a=Pn()*2160-1080,o=Pn()*38+13,l=Pn()*35+13;if(Math.abs(r)<qt+46&&Math.abs(a)<qt+46)continue;let h=8+Math.pow(Pn(),3)*223;r>0&&a<0&&Math.abs(a/r+.55)<.235&&(h=Math.min(48,h*.22));let u=Math.floor(Pn()*5);i(r,a,o,l,h,u),h>60&&i(r+.09*o,a,o*.67,l*.82,h+Pn()*39,u)}for(let s=0;s<650;s++)i(1500*Pn()-750,1500*Pn()-750,17+Pn()*30,22+Pn()*24,-28-Pn()*64,0);e.build(t,`
  vec2 p=st*vec2(.57,.84);vec2 id=floor(p);float n=hash(id);vec2 f=fract(p);
  float col=hash(vec2(id.x,13.));float panel=hash(floor(p/vec2(3.,16.)));
  float win=step(.24,f.y)*step(.26,f.x)*step(.67,n)*step(.46,panel);
  vec3 c=vCol*(.65+.5*col+step(.84,f.y)*.25+panel*.4)+vec3(.018,.04,.055)*step(.94,f.x);
  c+=mix(vec3(.21,.66,.9),vec3(1.,.55,.29),step(.74,panel))*win*col;
  c+=vec3(.27,.53,.74)*step(.985,col)*step(.49,panel);
  c+=.34*vec3(1.,.41,.2)*pow(max(0.,dot(normalize(wp-cameraPosition),sun)),14.)*col;
  gl_FragColor=vec4(mist(c),1.);`);for(let s=0;s<5;s++){let r=727+s*51;for(let a=0;a<128;a++){let o=(l,h,u)=>new te((r+h)*Math.cos(ii*l/128),92+s*14+Math.sin(l*ii/128+s)*68+u,(r+h)*Math.sin(ii*l/128));n.box(o(a,0,0),o(a+1,0,0),11,3.8,Yr),n.box(o(a,-5.7,1),o(a+1,-5.7,1),.6,.9,s%2?qr:no),a%8||n.box(o(a,0,-200),o(a,0,-2),5,7,Yr)}}n.build(t)}var O2=`
float stripe(float x,float w){float f=max(fwidth(x)*.68,.0002);return 1.-smoothstep(w-f,w+f,abs(x));}
float grid(float x,float scale,float width){return stripe((fract(x/scale+.5)-.5)*scale,width);}
`;function B2(t,e){let n=e===0,i=n?54:qt*2,s=new Rn(i,i).rotateX(-Math.PI/2),r={value:null},a={value:new Ze},o=Tn(O2+`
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
 `,{side:zt},{reflection:r,size:a});return{obj:On(t,s,o),rt:r,res:a}}var V2={Groove:["#04070b",.025],Ceramic:["#f5f2e9",.44],Livery:["#f42",.38],Carbon:["#161e2d",.29],Rubber:["#141622",.08],Titanium:["#53606c",.66],Alloy:["#bdc9cd",.65],Leather:["#333746",.13],Glass:["#0e2036",.81],Visor:["#fa4516",.97],Arc:["#ff5016",-1],Beam:["#cfffff",-1],Core:["#fff0ae",-1],Tail:["#ff2411",-1]},io={};function xv(t){if(io[t])return io[t];let e=[dv,fv,uv,pv][t],n=new Nt,i=0,s=Object.entries(e).map(([l,h])=>{let[u,f]=l.split("_"),[d,c]=V2[u],p=Bn(d),g=h instanceof Int16Array?h:new Int16Array(Uint8Array.from(atob(h),x=>x.charCodeAt(0)).buffer);return i+=g.length/6,[g,[p.r,p.g,p.b,c,+(u==="Livery"||u==="Arc"||u==="Visor"),+(u==="Tail"),f==="front"?1:f==="rear"?-1:0]]}),r=new Float32Array(i*13),a=0;for(let[l,h]of s)for(let u=0;u<l.length;u+=6){for(let f=0;f<6;f++)r[a++]=l[u+f]/12e3;for(let f=0;f<7;f++)r[a++]=h[f]}let o=new Sa(r,13);for(let[l,h]of["position","normal","aCol","props","wheel"].entries())n.setAttribute(h,new mr(o,l===4?1:3,l*3));return n.boundingSphere=new bi(new te(0,1,0),2.52),io[t]=n,n}function Ep(t,e){let n=new vn;t.add(n);let i=e?{value:Bn(ps[e])}:wi,s=Tn(`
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
 `,{},{livery:i,spill:{value:new $e(0)},source:{value:new te},brake:e?{value:0}:Ru,distanceRolled:{value:0}},`
 vec3 pos=position,n=normal;
 loc=pos;vCol=aCol;fp=props;
 if(abs(wheel)>.5){
   vec2 axle=wheel>0.?vec2(.586,-1.24):vec2(.655,1.22);
   float a=-distanceRolled/axle.x;
   mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
   pos.yz=rot*(pos.yz-axle)+axle;n.yz=rot*n.yz;
 }
 wp=(modelMatrix*vec4(pos,1)).xyz;vn=mat3(modelMatrix)*n;
 `,"uniform float distanceRolled;attribute float wheel;attribute vec3 aCol;attribute vec3 props;varying vec3 vCol,fp,loc;"),r=On(n,xv(e?0:3),s);r.userData.lod=l=>{r.geometry=xv(l)};let a=On(n,new Rn(3.2,5.3).rotateX(-Math.PI/2),Tn("void main(){float a=length((st-.5)*2.);gl_FragColor=vec4(.001,.003,.012,.94*(1.-smoothstep(.31,1.,a)));}",{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));a.position.y=.036;let o=[];if(!io.glow){let l=document.createElement("canvas");l.width=l.height=128;let h=l.getContext("2d"),u=h.createRadialGradient(64,64,0,64,64,64);for(let[f,d]of[[0,1],[.06,.68],[.18,.27],[.5,.064],[1,0]])u.addColorStop(f,"rgba(255,255,255,"+d+")");h.fillStyle=u,h.fillRect(0,0,128,128),io.glow=new as(l)}for(let l of[-1,1]){let h=new Gs(new rs({map:io.glow,color:16721928,depthWrite:!1,transparent:!0,blending:Yn}));h.position.set(l*.265,1.495,1.85),h.scale.set(1.52,.68,1),r.add(h),o.push(h)}return{group:n,body:r,shadow:a,lights:o}}function Tl(t,e,n,i,s,r,a="#ff5524"){let o=document.createElement("canvas");o.width=1024,o.height=128;let l=o.getContext("2d");l.fillStyle="#080e1a",l.fillRect(0,0,1024,128),l.font="italic 1000 88px Arial",l.textAlign="center",l.fillStyle="#f9ffff",l.fillText(n,512,96,675);for(let d of[-1,1])for(let c=0;c<4;c++)l.fillStyle=c===3?"white":a,l.setTransform(1,0,-.35,1,51,0),l.fillRect(d<0?c*32:856+c*32,0,18,128);let h=new as(o);h.colorSpace=sn,h.anisotropy=4;let u=On(t,new Rn(i,s),new ss({map:h,side:pi}));u.position.copy(Ph(e,0,r)),u.quaternion.setFromRotationMatrix(new Et().makeBasis(e.r,e.u,e.f.clone().negate()));let f=u.clone();f.rotateY(Math.PI),t.add(f)}function Mv(t){let e=new Kt,n=new Kt,i=new Kt;for(let s=0;s<4;s++){let r=s*ii/4,a=new te(Math.sin(r),0,-Math.cos(r)),o=new te(Math.cos(r),0,Math.sin(r)),l=new te(0,1,0),h={p:a.clone().multiplyScalar(156),f:a,r:o,u:l},u=(f,d,c=0)=>Ph(h,f,d,c);for(let f=0;f<3;f++){let d=8+14*f,c=1+7*f;n.quad(u(-156-d,c,d),u(156+d,c,d),u(168+d,c+6,d+12),u(-168-d,c+6,d+12),"#20315a",130+f*24,9),e.box(u(-156-d,c,d),u(156+d,c,d),1,1.3,Yr),e.box(u(-156-d,c+.68,d),u(156+d,c+.68,d),.7,.32,f%2?"#8766ff":qr)}for(let f=-8;f<=8;f++){let d=f*15,c=33+10*Math.cos(f*.76),p=f%4?"#9b69f5":yv;e.box(u(d,16,45),u(d*.93,c,38),3.7,2.4,Yr),e.box(u(d,16,43),u(d*.93,c,36),1.2,.7,p),f%2===0&&e.box(u(d*.93,c,38),u(d*.156,c+2,29),3.4,.74,qr)}i.quad(u(-156,.08),u(156,.08),u(156,5.6),u(-156,5.6),qr,312,5.6)}n.build(t,`
  vec2 q=st*vec2(2.,2.);
  float n=hash(floor(q));
  float point=1.-smoothstep(.07,.38,length(fract(q)-.5));
  vec3 c=mix(vec3(.39,.75,.98),vec3(1.,.51,.34),step(.74,n));
  gl_FragColor=vec4(mist(vCol*.41+c*step(.38,n)*point*(.75+.3*sin(time*4.+n*20.))),1.);`),i.build(t,`
  float k=fract((st.x-st.y*.5)*.24+time*.4);
  vec3 c=mix(vec3(.07,.14,.27),vec3(.21,.5,.75),step(.94,k)*.62+exp(-st.y));
  gl_FragColor=vec4(mist(c),1.);`);for(let s=0;s<4;s++){let r=s*ii/4,a=new te(Math.sin(r),0,-Math.cos(r)),o=new te(Math.cos(r),0,Math.sin(r)),l=new te(0,1,0),h={p:a.clone().multiplyScalar(156),f:a,r:o,u:l},u=(f,d,c=0)=>Ph(h,f,d,c);for(let f of[0,2.8,5.6])e.box(u(-156,f),u(156,f),.3,.14,f===0?no:qr);for(let f=-156;f<=156;f+=8)e.box(u(f,0,.7),u(f,6,.7),.74,1,Yr),e.box(u(f,.1),u(f,5.6),.23,.23,no),f%32===0&&e.box(u(f,0,2.1),u(f,18,4),2,3,Tp);Tl(t,h,"ZONE    /    0"+(s+1),32,4,10)}e.build(t)}function Sv(t){let e=B2(t,0),n=new Kt;for(let i of[-1,1])n.box(new te(12,.25,i*16),new te(12,.25,-i*16),.32,.3,Yr),n.box(new te(11.9,.45,i*16),new te(11.9,.45,-i*16),.18,.06,qr);for(let i=-24;i<=24;i+=3)n.box(new te(12,0,i),new te(12,.62,i),.38,.21,Tp),n.box(new te(12,.58,i),new te(12,.69,i),.38,.21,no);return n.build(t),e}var H2=`
float band(float x,float r){
  float aa=clamp(fwidth(x)*.63,.002,.22);
  return 1.-smoothstep(r-aa,r+aa,abs(x));
}
float repeatBand(float x,float span,float r){
  return band((fract(x/span+.5)-.5)*span,r);
}
void main(){
  float s=st.x*(3520./${si.toFixed(5)}),h=st.y;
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
}`,G2=t=>{let e=t*3520/si,n=(.5+.5*Math.cos(2*Math.PI*(e-772.5)/880))**3;return"#"+new $e("#4ff1ff").lerp(new $e("#ac80ff"),n).getHexString()};function wv(t){let e=[],n=[],i=[],s=[];for(let v=0;v<4;v++){for(let y=0;y<118;y++)s.push(v*_n+y*2*pt/118);for(let y=0;y<144;y++)s.push(v*_n+2*pt+y*Da/144)}s.push(si);let r=Array.from({length:17},(v,y)=>y*Tr/16);r.push(Tr+Lh-At);let a=r.length;for(let v=0;v<s.length;v++)for(let y=0;y<a;y++){let _=D0(s[v],r[y]);e.push(_.x,_.y,_.z),n.push(s[v],r[y]);let M=v*a+y;v&&y&&i.push(M-a-1,M-a,M-1,M-1,M-a,M)}let o=new Nt;o.setAttribute("position",new Ut(e,3)),o.setAttribute("uv",new Ut(n,2)),o.setIndex(i),o.computeVertexNormals();let l=o.getAttribute("normal"),h=(s.length-1)*a;for(let v=0;v<a;v++){let y=new te().fromBufferAttribute(l,v).add(new te().fromBufferAttribute(l,h+v));y.normalize(),l.setXYZ(v,y.x,y.y,y.z),l.setXYZ(h+v,y.x,y.y,y.z)}On(t,o,Tn(H2,{side:zt}));let u=new Kt,f=new Kt,d=new Kt,c=(v,y,_=0)=>{let M=Gt(v);return new te(M.x-M.dx*_,y,M.z-M.dz*_)},p="#0b192c",g="#4ff1ff",x="#ff6630",m="#bffaff";for(let v=0;v<384;v++){let y=v*si/384,_=(v+1)*si/384,M=G2((y+_)/2);u.box(c(y,20.36,1),c(_,20.36,1),2.1,.79,p),f.box(c(y,20.13),c(_,20.13),.18,.19,M);for(let E=0;E<2;E++){let A=3+E*11,b=20.1+E*6;d.quad(c(y,b,A),c(_,b,A),c(_,b+5,A+10),c(y,b+5,A+10),M,7,5),u.quad(c(y,b+5,A+10),c(_,b+5,A+10),c(_,b+6,A+10),c(y,b+6,A+10),p),f.box(c(y,b+5.25,A+10),c(_,b+5.25,A+10),.3,.23,v%8===0?m:M)}if(v%4===0&&(u.box(c(y,20,2),c(y,32.4,24),1.2,.53,p),f.box(c(y,20.5,2),c(y,32.9,24),.2,.14,v%16?M:x)),v%16===0){u.box(c(y,29,25),c(y,39,14),1.9,1.3,p),u.box(c(y-11,39,14),c(y+11,39,14),2.6,.89,p);for(let E=-2;E<3;E++)f.box(c(y-1.7+E*4,38.52,13),c(y+1.7+E*4,38.52,13),.53,.39,m)}}for(let v=0;v<4;v++){let y=v*_n+2*pt+Da*.5,_=Gt(y);Tl(t,{p:c(y,0,8),u:new te(0,1,0),r:new te(_.dz,0,-_.dx),f:new te(-_.dx,0,-_.dz)},"ARC   /   0"+(v+1),32,4,26.8,v%2?x:g)}u.build(t),f.build(t,"gl_FragColor=vec4(mist(vCol*1.4),1.);"),d.build(t,`
   vec2 tile=st*vec2(1.7,1.5);
   float n=hash(floor(tile)+floor(wp.xz*.08));
   float dots=step(.49,n)*(1.-smoothstep(.26,.42,length(fract(tile)-.5)));
   vec3 tint=mix(vCol,vec3(1.,.38,.14),step(.8,n));
   gl_FragColor=vec4(mist(vec3(.016,.04,.081)+tint*dots*(.5+.25*sin(time*2.+n*28.))),1.);
 `)}var Qs=156;var W2="#1b3555",Tv="#82faff";var X2="#ff9f3c";function Ev(t){let e=new Kt,n=new Kt;for(let i=0;i<4;i++){let s=i*Math.PI/2,r=Math.cos(s),a=Math.sin(s),o=(l,h,u=0)=>new te(r*(Qs+u)+a*l,h,a*(Qs+u)-r*l);e.quad(o(-Qs,0,-.1),o(Qs,0,-.1),o(Qs,13,-.1),o(-Qs,13,-.1),W2,312,13);for(let l of[.1,1.15,8.5,12.85])n.box(o(-Qs,l,-.14),o(Qs,l,-.14),.12,.14,l===8.5?Tv:X2);for(let l=-144;l<=144;l+=12)n.box(o(l,11.86,-.15),o(l+5.9,11.86,-.15),.13,.14,Tv)}e.build(t,`
   vec2 f=abs(fract(st*vec2(.16667,.5))-.5);
   vec3 c=vec3(.017,.041,.087)+vCol*(.12+step(.48,max(f.x,f.y))*.55);
   float y=abs(st.y-5.);float stripes=step(.73,fract((st.x-y*.86)/6.0))*step(y,2.4);
   float energy=exp(-abs(fract(st.x*.024-time*.6)-.5)*7.);
   c+=vec3(.16,.88,.97)*stripes*(.28+energy*.68);
   c+=vec3(1.,.32,.04)*step(.84,fract(st.x*.62+st.y*.62))*step(9.2,st.y)*step(st.y,10.);
   c+=vec3(.16,.74,.92)*.26*exp(-abs(st.y-1.6));
   gl_FragColor=vec4(mist(c),1.);`),n.build(t,"gl_FragColor=vec4(mist(vCol*1.35),1.);")}function Av(t){let e=[],n=new te(0,0,1),i=0,s=new Rn(2,2);for(let r=0;r<14;r++){let a=new hn({transparent:!0,blending:Yn,side:zt,depthWrite:!1,uniforms:{phase:{value:0},ink:{value:new $e}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform vec3 ink;uniform float phase;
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
    }`}),o=new Ht(s,a);o.renderOrder=10,o.visible=!1,o.frustumCulled=!1,t.add(o),e.push(o)}return{fire(r,a,o){if(!r.spark)return;let l=e[i++%e.length],h=r.impactDir||r.r;l.position.copy(r.spark).addScaledVector(h,.075),l.quaternion.setFromUnitVectors(n,h),l.scale.setScalar(a>80?6.2:a>=30?3.7:1.55),l.duration=a>80?.57:a>=30?.37:.25,l.visible=!0,l.material.uniforms.phase.value=.001,l.material.uniforms.ink.value.copy(o)},update(r){for(let a of e)if(a.visible){let o=a.material.uniforms.phase;o.value+=r/a.duration,o.value>=1&&(a.visible=!1)}},reset(){for(let r of e)r.visible=!1}}}function Cv(t){let e=document.createElement("canvas");e.width=128,e.height=64;let n=e.getContext("2d");n.shadowColor="#ff9633",n.shadowBlur=6,n.fillStyle="#ffdc78";for(let a of[0,1])n.beginPath(),n.moveTo(29,9+16*a),n.lineTo(64,21+16*a),n.lineTo(99,9+16*a),n.lineTo(99,20+16*a),n.lineTo(64,34+16*a),n.lineTo(29,20+16*a),n.fill();let i=new as(e);i.colorSpace=sn;let s=Array.from({length:3},()=>{let a=new Gs(new rs({map:i,depthWrite:!1,transparent:!0}));return a.visible=!1,t.add(a),a.renderOrder=6,a}),r=["#ffffff","#c4ff63"].map(a=>{let o=document.createElement("canvas");o.width=o.height=96;let l=o.getContext("2d");l.lineWidth=7,l.lineJoin="round",l.strokeStyle="#071529",l.fillStyle=a,l.beginPath(),l.moveTo(11,14),l.lineTo(85,14),l.lineTo(48,77),l.closePath(),l.stroke(),l.fill();let h=new as(o);h.colorSpace=sn;let u=new Gs(new rs({map:h,transparent:!0,depthWrite:!1,depthTest:!1}));return u.renderOrder=18,t.add(u),u});return a=>{for(let l=0;l<2;l++){let h=r[l],u=l?a.focus.squad?.runner:a.focus;if(h.visible=!!(a.overview&&u?.alive&&(!l||u!==a.focus&&u.shortcut)),!h.visible)continue;let f=o(a.eyeHeight||86);h.scale.setScalar(f),h.position.copy(u.p),h.position.y+=1,h.position.z-=f*.94}function o(l){return Math.max(2.4,Math.min(18,l*.036))}for(let l=0;l<s.length;l++){let h=s[l],u=a.elites?.[l];if(h.visible=!!(!a.overview&&u?.alive&&u!==a.focus),!h.visible)continue;let f=u.p.distanceTo(a.focus.p),d=Math.min(8,1.65+f*.065);h.position.copy(u.p).addScaledVector(u.u,2.78+d*.16),h.scale.set(d,.5*d,1),h.material.opacity=Math.max(.15,Math.min(1,1.8-f/132))}}}function bv(t){let e=Av(t),n=920,i=new Do(new Fo(1),new ss({transparent:!0,blending:Yn,depthWrite:!1}),n);i.frustumCulled=!1,i.count=0,i.renderOrder=8,t.add(i);let s=new bn,r=new $e,a=new te(0,0,1),o=new te,l=[];function h(f,d){let c=d>80,p=f.team?Bn(f.dye):wi.value;e.fire(f,d,p);for(let g=0;g<d*(c?2:1);g++){let x=Math.random()>.4,m=f.spark?f.spark.clone():f.p.clone().addScaledVector(f.u,.9);c&&!f.spark&&m.addScaledVector(f.f,(Math.random()-.5)*2.85).addScaledVector(f.u,Math.random()-.55);let v=new te(Math.random()-.5,Math.random()-(c?.38:.05),Math.random()-.5);v.multiplyScalar((c?38:14)*(.25+.75*Math.random())).addScaledVector(f.f,Math.min(4,f.speed*.13)),f.impactDir&&v.addScaledVector(f.impactDir,Math.random()*(c?20:8)),d<26&&v.addScaledVector(f.f,-f.speed*(.22+.48*Math.random()));let y=(.6+Math.random())*(c?1:.4),_=(c?.32:.12)+Math.random()*(c?.68:.22);l.push({p:m,v,life:_,time:_,paint:Math.random()>.68?new $e(1,.72,.28):p.clone(),size:y,line:x,j:g})}}function u(f){e.update(f),l=l.filter(d=>d.life>0).slice(-n),i.count=l.length;for(let d=0;d<l.length;d++){let c=l[d],p=ne(c.life*3,0,1),g=c.time-c.life;c.p.addScaledVector(c.v,f),c.v.y-=f*18,c.v.multiplyScalar(Math.exp(-f*1.25)),c.life-=f,s.position.copy(c.p),c.line?(s.quaternion.setFromUnitVectors(a,o.copy(c.v).normalize()),s.scale.set(.023,.018,.025*c.v.length()+.045)):(s.rotation.set(c.j+g*9,.74*c.j+g*17,c.j),s.scale.set(.086,.048,.155)),s.scale.multiplyScalar(c.size*p),s.updateMatrix(),i.setMatrixAt(d,s.matrix),r.copy(c.paint).lerp(new $e(1,.85,.58),Math.exp(-g*17)).multiplyScalar(p),i.setColorAt(d,r)}l.length&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}return{draw:u,burst:h,reset(){e.reset(),l=[],i.count=0}}}var q2=`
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
 }`;function Rv(t,e){let n={neon:e?{value:Bn(ps[e])}:wi,headD:{value:0},impactPoint:{value:new te},ripple:{value:0},force:{value:1},tailD:{value:0},owner:{value:e?0:1}},i=[];for(let s of[0,1,2]){let r=s===0?4:s===1?6:3,a=new Nt,o=new Vt(new Float32Array(r*880*3),3),l=new Vt(new Float32Array(r*880*2),2),h=[];for(let d=0;d<879;d++)for(let c=0;c<r-1;c++){if(s===1&&c===2)continue;let p=d*r+c,g=p+r;h.push(p,p+1,g,g,p+1,g+1)}a.setIndex(h),a.setAttribute("position",o),a.setAttribute("uv",l);let u=Tn(q2,{side:zt,transparent:!0,depthWrite:!1,forceSinglePass:!0,blending:s?Yn:ts},{...n,kind:{value:s}}),f=On(t,a,u);f.frustumCulled=!1,f.renderOrder=s===0?4:5,i.push({g:a,pts:o,uv:l,o:f,stride:h.length/879,k:0})}return(s,r,a)=>{n.owner.value=+(r===s),e&&a&&n.neon.value.copy(a);let o=s.trail,l=o.length;for(let f of i)f.o.visible=l>1,f.k=0;if(l<2)return;let h=o[l-1],u=l;n.ripple.value=s.flare?s.flare.remaining:0,n.force.value=s.flare?.power||1,s.flare&&n.impactPoint.value.copy(s.flare.at),n.headD.value=h.d,n.tailD.value=o[0].d;for(let f=0;f<u;f++){let b=function(S,w,I,D){let F=i[S],z=F.k++;_?F.pts.setXYZ(z,d.x+_.x*w+M.x*D,d.y+_.y*w+M.y*D,d.z+_.z*w+M.z*D):F.pts.setXYZ(z,d.x+v*D,d.y+w,d.z+y*D),F.uv.setXY(z,E,I)},d=f===u-1?h:o[f],c=o[Math.max(0,f-1)],p=f>=u-2?h:o[f+1],g=p.x-c.x,x=p.z-c.z,m=Math.hypot(g,x)||1,v=-x/m,y=g/m,_=d.normal,M=_?new te(g,p.y-c.y,x).cross(_).normalize():null,E=d.d,A=Math.min(d.cap??Rt,Rt*zi(n.headD.value-E));b(0,.034,0,-.037),b(0,A,1,-.037),b(0,A,1,.037),b(0,.034,0,.037);for(let S of[0,A])b(1,S-.56,-1,0),b(1,S,0,0),b(1,S+.56,1,0);for(let S of[-1,0,1])b(2,.061,S,S*2.7)}for(let f of i)f.g.setDrawRange(0,(u-1)*f.stride),f.pts.clearUpdateRanges(),f.uv.clearUpdateRanges(),f.pts.addUpdateRange(0,f.k*3),f.uv.addUpdateRange(0,f.k*2),f.pts.needsUpdate=f.uv.needsUpdate=!0}}var El=160,Y2=.6,Iu=.09,Z2=`
 uniform vec3 hue;uniform float fade,length;
 void main(){
   float d=st.x,edge=abs(st.y);
   float on=step(.5,fract(d/4.-time*1.6));
   float tip=smoothstep(length-14.,length,d);
   float head=1.-smoothstep(0.,6.,d);
   float a=fade*(on*(.8+.2*tip)*(1.-head*.7))*(1.-smoothstep(.6,1.,edge));
   gl_FragColor=vec4(mist(hue*(1.7+.8*tip)+.2),a);
 }`,$2=`
 uniform vec3 hue;uniform float fade;
 void main(){
   float r=length(st-.5)*2.;
   float pulse=fract(time*.9);
   float a=fade*(smoothstep(.06,0.,abs(r-.82))+.7*smoothstep(.06,0.,abs(r-pulse))*(1.-pulse));
   gl_FragColor=vec4(mist(hue*1.4+.1),a);
 }`;function Iv(t){let e={hue:{value:new $e},fade:{value:0},length:{value:1}},n={transparent:!0,depthWrite:!1,side:zt},i=new Nt,s=new Vt(new Float32Array(El*2*3),3),r=new Vt(new Float32Array(El*2*2),2),a=[];for(let h=1;h<El;h++){let u=h*2;a.push(u-2,u-1,u,u,u-1,u+1)}s.setUsage(Th),r.setUsage(Th),i.setAttribute("position",s),i.setAttribute("uv",r),i.setIndex(a);let o=new Ht(i,Tn(Z2,n,e)),l=new Ht(new Rn(9,9).rotateX(-Math.PI/2),Tn($2,n,{hue:e.hue,fade:e.fade}));for(let h of[o,l])h.frustumCulled=!1,h.renderOrder=5,h.visible=!1,t.add(h);return function(u,f,d){let c=Math.min(u?.length||0,El);if(o.visible=l.visible=d>.01&&c>1,!o.visible)return;e.hue.value.set(f),e.fade.value=d;let p=0;for(let x=0;x<El;x++){let m=Math.min(x,c-1),v=u[m];x&&x<c&&(p+=v.distanceTo(u[m-1]));for(let y of[-1,1]){let _=x*2+(y>0),M=Y2*y;s.setXYZ(_,v.x+v.right.x*M+v.up.x*Iu,v.y+v.right.y*M+v.up.y*Iu,v.z+v.right.z*M+v.up.z*Iu),r.setXY(_,p,y)}}e.length.value=p,s.needsUpdate=r.needsUpdate=!0;let g=u[c-1];l.position.copy(g).addScaledVector(g.up,Iu),l.quaternion.setFromUnitVectors(new G(0,1,0),g.up)}}var Pv="#32eeff",Pu="#e1ffff",Lv="#ff814b",so="#080f21",Lu="#2b4965",Ap="if(wp.y>filmY)discard;",J2=`
 uniform sampler2D reflection;uniform vec2 size;
 uniform float activeY; uniform vec3 rim; uniform float veil;
 float stroke(float x,float w){float f=max(fwidth(x)*.63,.0005);return 1.-smoothstep(w-f,w+f,abs(x));}
 float grid(float x,float span,float w){return stroke((fract(x/span+.5)-.5)*span,w);}
 // Distance along the outer wall, continuous round the whole loop and
 // scaled to 3520 so every rim pattern repeats a whole number of times.
 float loopS(vec2 p){
   float H=${pt.toFixed(1)},C=${Pt.toFixed(1)},S=${_n.toFixed(4)},s;
   if(abs(p.x)>H&&abs(p.y)>H){
     float a=atan(p.x-sign(p.x)*H,sign(p.y)*H-p.y);
     if(a<0.)a+=6.2831853;
     float q=floor(a/1.5707963);
     s=q*S+2.*H+(a-q*1.5707963)*C;
   }else if(abs(p.x)>abs(p.y))s=p.x>0.?S+H+p.y:3.*S+H-p.y;
   else s=p.y>0.?2.*S+H-p.x:H+p.x;
   return mod(s,${si.toFixed(4)})*(3520./${si.toFixed(4)});
 }
 void main(){
   ${Ap}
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
      float under=step(box,${fs.toFixed(1)});
      col*=1.-.32*under;
      col+=violet*(.55*stroke(box-${fs.toFixed(1)},.1)+.16*exp(-abs(box-${fs.toFixed(1)})*.5));
      float deck=step(${Di.inner.toFixed(1)},box)*step(box,${Di.outer.toFixed(1)});
      col*=1.-.26*deck;
      col+=mint*(.42*stroke(box-${Di.outer.toFixed(1)},.1)+.42*stroke(box-${Di.inner.toFixed(1)},.1));
      // Landing zones under the drop shafts, so riders below see where
      // attackers can fall through.
      float zone=0.;
      for(int k=0;k<4;k++){
        vec2 l=k==0?p:k==1?vec2(p.y,-p.x):k==2?-p:vec2(-p.y,p.x);
        vec2 c=vec2(${((en.x0+en.x1)/2).toFixed(1)},${(-(en.near+en.far)/2).toFixed(1)});
        vec2 hs=vec2(${((en.x1-en.x0)/2).toFixed(1)},${((en.far-en.near)/2).toFixed(1)});
        vec2 d=abs(l-c)-hs;
        zone=max(zone,1.-smoothstep(0.,1.,length(max(d,0.))+min(max(d.x,d.y),0.)+.5));
        col+=lime*(.6*stroke(max(d.x,d.y),.12)+.2*stroke(max(d.x,d.y)+3.,.06));
      }
      float core=box-${Er.toFixed(1)};
      zone=max(zone,step(core,0.));
      col+=lime*(.6*stroke(core,.12)+.2*stroke(core+3.,.06));
      col+=lime*zone*(.05+.08*grid(box+lo-time*4.,8.,.6));
      // Diagonal guides through the corners under the ring, towards the court.
      float diag=abs(ax-az)*.70710678;
      col+=lime*deck*step(${Di.inner.toFixed(1)},lo)*(.45*grid((ax+az)*.70710678-time*6.,14.,.5)*step(diag,14.)+.35*stroke(diag-15.,.07));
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
 }`;function Cp(t,e=0){let n={value:null},i={value:new Ze},s={value:0},r=Tn(J2,{side:zt},{reflection:n,size:i,activeY:s,rim:{value:new te(pt,Pt,e?At:0)}},"local=surface;","attribute vec3 surface;varying vec3 local;"),a=r.clone();a.uniforms={...r.uniforms,veil:{value:1}},r.uniforms.veil={value:0},Object.assign(a,{transparent:!0,depthWrite:!1});let o=new Kt,l=new Kt,h=new vn;t.add(h);for(let c of e?zn:Mn){let v=function(w,I,D=0){if(c.road)return c.point(w,I,D);let F=c.x0+(p?I:w+g),z=c.z0+(p?w+g:I);return new te(F,c.height(F,z)+D,z)},p=c.axis==="x"||!c.axis&&(c.code==="LINK"||c.code==="CROWN"),g=(p?c.z1-c.z0:c.x1-c.x0)/2,x=p?c.x1-c.x0:c.z1-c.z0;c.road&&(g=Un,x=c.b-c.a);let m=c.road?Math.ceil(x/(c.axis?2:6)):c.axis?Math.ceil(x):Math.ceil(x/6),y=c.road?3:c.code==="SUB"||c.code==="SINK"?4:Math.max(c.h,c.end)/(e?yi:13),_=y===3?"#bdff62":y===4?"#ff8b38":y===2?"#c298ff":"#25f6d8",M=[],E=[],A=[],b=[];for(let w=0;w<=m;w++){let I=x*w/m;for(let P of[-1,1])M.push(...v(g*P,I).toArray()),E.push(g*P,I),A.push(y,g,Math.sign(c.end-c.h));if(!w)continue;let D=w*2;if(b.push(D-2,D-1,D,D,D-1,D+1),!y&&!c.solid)continue;let F=x*(w-1)/m,z=e&&!c.road&&y>0,V=P=>y>0&&y<=3&&c.height(v(0,P).x,v(0,P).z)<3.47?-3.5:-.72;for(let P of[-1,1]){let O=(H,K,ee=0)=>v((g+ee)*P,H,K);o.quad(O(F,0),O(I,0),O(I,V(I)),O(F,V(F)),so),o.quad(O(F,-.69),O(I,-.69),O(I,-1.03,-1),O(F,-1.03,-1),Lu),l.quad(O(F,-.055,.02),O(I,-.055,.02),O(I,-.21,.02),O(F,-.21,.02),_),l.quad(O(F,-.56,.02),O(I,-.56,.02),O(I,-.62,.02),O(F,-.62,.02),Pu),w%2===0&&o.box(O(F,-.34,.04),O((F+I)*.5,-.34,.04),.19,.13,Lu),c.axis&&V(I)<-2&&l.box(O(F,-1,.056),O(I,-1,.056),.18,.18,Lv)}if(!z){o.quad(v(-g,F,-.75),v(g,F,-.75),v(g,I,-.75),v(-g,I,-.75),so);for(let P of[-.72,.72]){let O=g*P;o.box(v(O,F,-.81),v(O,I,-.81),.84,.39,Lu),l.box(v(O,F,-1.025),v(O,I,-1.025),.24,.048,_)}w%(c.axis?6:1)===0&&o.box(v(1-g,I,-1.04),v(g-1,I,-1.04),.43,.2,so)}}if(!c.road&&!c.axis&&y>0)for(let w of[0,x]){let I=w?1:-1,D=(F,z,V=0)=>v(F,w+I*V,z);o.quad(D(-g,0),D(g,0),D(g,-.72),D(-g,-.72),so),o.quad(D(-g,-.69),D(g,-.69),D(g,-1.03,-1),D(-g,-1.03,-1),Lu),l.quad(D(-g,-.055,.02),D(g,-.055,.02),D(g,-.21,.02),D(-g,-.21,.02),_),l.quad(D(-g,-.56,.02),D(g,-.56,.02),D(g,-.62,.02),D(-g,-.62,.02),Pu)}let S=new Nt;for(let[w,I,D]of[["position",M,3],["uv",E,2],["surface",A,3]])S.setAttribute(w,new Ut(I,D));S.setIndex(b),S.computeVertexNormals(),On(h,S,e&&!c.road&&y>0?a:r)}if(e)for(let c of Cr){let p=c.heightAt(0)<c.heightAt(c.span)?1:-1;for(let g of[-1,1]){let x=g===1?0:c.span,m=c.heightAt(x),v=(M,E,A)=>c.point(x+g*M,E,m+A),y=new te(c.dx*g,0,c.dz*g),_=new te(-y.z,0,y.x);for(let M of[-1,1])l.box(v(-2,M*17.4,0),v(-2,M*17.4,6),.3,.3,"#baff43"),l.box(v(-2,M*17.4,6),v(-2,M*11,6),.26,.26,Pu);if(g===p){Tl(t,{p:v(-3,0,0),f:y,r:_,u:new te(0,1,0)},c.sign,26,3.15,10.8,"#bcff58");for(let M of[-1,1])for(let E=0;E<6;E++){let A=-6-E*5;l.box(v(A,M*16,.04),v(A-2,M*16,.04),.26,.04,"#baff43")}for(let M=0;M<5;M++){let E=-6-M*7;for(let A of[-1,1])l.box(v(E,0,.045),v(E-2,A*3,.045),.52,.045,"#c1ff63")}}}}let u=new vn,f=new Kt,d=new Kt;t.add(u);for(let c=0;c<4;c++){let p=c*ii/4,g=(x,m,v)=>new te(x*Math.cos(p)-v*Math.sin(p),m,x*Math.sin(p)+v*Math.cos(p));for(let x of[-1,1]){let m=(v,y,_)=>g(v*x,y,_+(e?qt-156:0));for(let v=0;v<4;v++){let y=54+v*26,_=45+24*Math.sin(v*1.1);o.box(m(y,-4,184),m(y-15,_,167),4.8,6,so),l.box(m(y,.1,180),m(y-15,_,163),.66,.44,c%2?Pv:"#b386ff");for(let M=0;M<3;M++)l.box(m(y-16,_-M*1.23,163),m(y-14,_-M*1.23,163),.3,.52,Pu)}}for(let x=0;x<90;x++){let y=function(E,A,b){return new te(A*Math.cos(E),b,A*Math.sin(E))},m=x*ii/90,v=m+ii/90,_=86+c*12,M=76+7*c;f.box(y(m,_,M),y(v,_,M),3.7,1.3,so),d.box(y(m,_,M-.73),y(v,_,M-.73),.41,.2,c%2?Pv:Lv)}}return f.build(u),d.build(u,"gl_FragColor=vec4(mist(vCol*1.23),1.);"),o.build(t,Ap+"gl_FragColor=vec4(mist(vCol),1.);"),l.build(t,Ap+"gl_FragColor=vec4(mist(vCol*1.23),1.);"),{rt:n,res:i,active:s,plates:h,crown:u,cutY:Mp,arena:!0,height:0}}function Dv(){let t=new te,e=new te,n,i,s,r;function a(o){let l=o.focus||o.me,h=o.time-i,u=n!==l||h<0||h>.25;r=u?l.speed:hs(r,l.speed,9,h);let f=ne(o.classic?(r-33)/9:(r-45)/12,0,1),d=f*f*(3-2*f);if(u)t.copy(l.f),e.copy(l.u),s=d;else if(h>0){let c=ne((l.speed-36)/21,0,1),p=ne((1-t.dot(l.f))*14,0,1);t.lerp(l.f,1-Math.exp(-h*(12+6*c+12*p))).normalize();let g=t.dot(l.f);g<Math.cos(.28)&&(t.addScaledVector(l.f,-g).setLength(Math.sin(.28)),t.addScaledVector(l.f,Math.cos(.28)).normalize()),e.lerp(l.u,1-Math.exp(-h*(7+4*c))).normalize(),s=hs(s,d,6,h)}return n=l,i=o.time,s}return{forward:t,up:e,track:a,get speed(){return r}}}function Uv(t){let e=(m=!0)=>new ti(1,1,{depthBuffer:m}),n=new pr,i=new wa(-1,1,1,-1,0,1),s=e(),r=e(!1),a=e(!1),o=e(),l=new Ht(new Rn(2,2));l.frustumCulled=!1,n.add(l);let h=m=>new hn({vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1,uniforms:{src:{value:s.texture},glow:{value:r.texture},delta:{value:new Ze},boost:{value:0},hit:{value:0},time:{value:0}},fragmentShader:"varying vec2 v;uniform sampler2D src,glow;uniform vec2 delta;uniform float boost,hit,time; void main(){"+m+"}"}),u=h(`
 vec3 c=vec3(0.);
 for(int i=0;i<4;i++){vec2 p=v+(vec2(float(i/2),float(i%2))-.5)*delta*1.6;
 vec3 k=texture2D(src,p).rgb;c+=k*smoothstep(.72,1.,max(max(k.x,k.y),k.z))*.25;}
 gl_FragColor=vec4(c,1.);`),f=h(`
 vec3 c=texture2D(src,v).rgb*.2;
 for(int i=1;i<=4;i++){float d=float(i)*1.6; c+=(texture2D(src,v+delta*d).rgb+texture2D(src,v-delta*d).rgb)*(.2-.04*float(i));}
 gl_FragColor=vec4(c,1.);`),d=h(`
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
 gl_FragColor=vec4(c,1.);`);function c(m,v,y,_,M){l.material=m,m.uniforms.src.value=y.texture,m.uniforms.delta.value.set(_,M),t.setRenderTarget(v),t.render(n,i)}function p(m,v,y=2){t.setSize(m,v,!1),s.samples!==y&&s.dispose(),s.samples=y,s.setSize(m,v),o.setSize(Math.ceil(m*.4),Math.ceil(v*.4)),r.setSize(Math.ceil(m/3),Math.ceil(v/3)),a.setSize(r.width,r.height)}let g=new rn;function x(m,v,y,_,M,E){if(y){g.copy(v),g.view&&(g.view.offsetY*=-1),g.updateProjectionMatrix(),g.position.y=(y.height||0)*2-g.position.y,g.up.set(-v.up.x,v.up.y,-v.up.z);let A=v.getWorldDirection(new G);A.y*=-1,g.lookAt(g.position.clone().add(A)),y.rt.value=null,y.arena?(y.cutY.value=y.height+.06,y.plates.visible=!1):y.obj.visible=!1,t.setRenderTarget(o),t.render(m,g),y.arena?(y.cutY.value=-2e3,y.plates.visible=!0):y.obj.visible=!0,y.rt.value=o.texture,y.res.value.set(s.width,s.height)}t.setRenderTarget(s),t.render(m,v),c(u,r,s,1/s.width,1/s.height),c(f,a,r,1/r.width,0),c(f,r,a,0,1/r.height);for(let[A,b]of Object.entries({time:_,boost:M,hit:E}))d.uniforms[A].value=b;c(d,null,s,0,0)}return{resize:p,draw:x}}function K2(t){let e=[-1,1].map(n=>{let i=new Nt,s=new Vt(new Float32Array(144),3),r=[],a=[];for(let h=0;h<24;h++){r.push(h/23,0,h/23,1);let u=h*2;h&&a.push(u-2,u-1,u,u,u-1,u+1)}i.setAttribute("position",s),i.setAttribute("uv",new Ut(r,2)),i.setIndex(a);let o=Tn(`
   uniform float intensity;
   void main(){
    float x=abs(st.y-.5)*2.;
    float core=1.-smoothstep(.0,.16,x);
    float fall=(1.-smoothstep(.32,1.,st.x));
    vec3 col=paint*1.1+vec3(.69,.46,.24)*core;
    gl_FragColor=vec4(col,fall*(.92*core+.75*exp(-x*3.))*(.63+intensity*.36));}
  `,{side:zt,transparent:!0,depthWrite:!1,blending:Yn,forceSinglePass:!0},{intensity:{value:0}}),l=On(t,i,o);return l.frustumCulled=!1,(h,u)=>{if(l.visible=h.speed>6&&h.alive,!l.visible)return;o.uniforms.intensity.value=u;let f=Math.cos(h.lean),d=Math.sin(h.lean);for(let c=0;c<24;c++){let p=c/23,g=p*(3.25+u*2.35),x=n*.298*f+1.49*d,m=1.49*f-n*.298*d,v=h.p.clone().addScaledVector(h.r,x+n*g*.058-h.turn*g*g*.016).addScaledVector(h.u,m-.113*g).addScaledVector(h.f,-1.84-g),y=.158+u*.18+p*.16;for(let _=0;_<2;_++){let M=v.clone().addScaledVector(h.u,(_-.5)*y*2).addScaledVector(h.r,(_-.5)*y*n*.78);s.setXYZ(c*2+_,M.x,M.y,M.z)}}s.needsUpdate=!0}});return(n,i)=>e.forEach(s=>s(n,i))}function zv(t){let e=new Rh({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1}),n=new pr,i=new rn(54,1,.082,2300),s=Uv(e);function r(){let B=new vn;return n.add(B),B}let a=r(),o=r(),l=r(),h=vv(n),u=Sv(a),f=Ep(a,0);_v(n);let d=Cv(l),c=Iv(l),p=new vn,g=new vn;o.add(p,g),Mv(p),Ev(p),wv(g);let x=Cp(p),m=Cp(g,1),v=K2(l),y=ps.map((B,ae)=>({...Ep(l,ae),trail:Rv(l,ae)})),_=bv(l),M=_.burst,E=new te,A=0,b,S=Dv(),{forward:w,up:I,track:D}=S,F=new Et,z=new te,V=0,P=0,O=0,H=1,K=0,ee=matchMedia("(pointer: coarse)"),ie=!1,Me=!1,ge=0,oe=1;function Se(){let B=ee.matches,ae=B&&ie&&!Me&&K!==2,xe=B?[76e4,43e4,25e5]:[15e5,87e4,25e5],fe=ie?ae?1024:1920:Math.max(1,innerWidth),ze=ie?ae?576:1080:Math.max(1,innerHeight),je=ie?1:Math.min(1.5,devicePixelRatio,Math.sqrt(xe[K]/(fe*ze)))*(K===0?H:1);s.resize(Math.floor(fe*je),Math.floor(ze*je),ie?ae?0:2:K===2?4:B||K===1||H<.85?0:2),i.aspect=fe/ze,i.updateProjectionMatrix()}Se(),addEventListener("resize",Se);function Z(B,ae,xe,fe,ze){let je=!B,L=!je,Je=B?.district?m:x,Ke=ie||!!(ze&&B?.program?.cutaway);if(Sp.value=Ke&&B?B.focus.y+6.5:2e3,Je.crown.visible=!Ke&&!B?.overview,p.visible=!B?.district,g.visible=!!B?.district,a.visible=je,o.visible=!je&&L,l.visible=!je,wp.value=fe,_p.value=L?1:0,je){let Ae=O+Math.sin(fe*.23)*.091;f.group.rotation.y=Ae;let Q=i.aspect<1.17;i.fov=Q?44:32;let ut=Math.max(.18,oe-ge),Ee=Q?Math.max(6,5.75/i.aspect,3.2/ut):Math.max(5.85,11.27/i.aspect);i.position.set(-.83*Ee,1.83+.146*Math.sin(fe*.36),.558*Ee),i.up.set(0,1,0),i.lookAt(0,1.07,0),i.setViewOffset(innerWidth,innerHeight,Q?0:-innerWidth*.146,Q?innerHeight*(.5-(ge+oe)/2):-innerHeight*.019,innerWidth,innerHeight),bu.value.set(0,0,0),V=0,Ru.value=0}else{i.clearViewOffset();let Ae=!B.overview&&xe===3,Q=B.focus||B.me;bu.value.copy(Q.p),Ru.value=+Q.braking,V=D(B),v(Q,V),d(B),c(B.guide?.points,B.guide?.color,B.guide?.fade||0),Q.alive||(Q.impact=Math.max(0,Q.impact-ae*1.6)),P=Math.max(P-ae*3,Q.impact*.63,0),y.forEach(({group:Fe,body:R,shadow:T,trail:Y,lights:j},re)=>{let X=B.bikes[re];if(!X){Fe.visible=!1,Y({trail:[]});return}let Ie=X.team===0?wi.value:X.rgb??(X.rgb=Bn(X.dye));re&&R.material.uniforms.livery.value.copy(Ie),X.fall&&(X.fall.elapsed=(X.fall.elapsed||0)+ae);let pe=!!X.fall&&X.fall.elapsed<.68;if(Fe.visible=(X.alive||pe)&&!(Ae&&Q===X&&!B.intro)&&X.p.distanceToSquared(Q.p)<(B.district?805:380)**2,Fe.visible){Fe.position.copy(X.p);let Pe=X.p.distanceToSquared(Q.p);R.userData.lod(Pe<1?K===1?1:K===2?3:2:Pe<484?1:0),Fe.quaternion.setFromRotationMatrix(F.makeBasis(X.r,X.u,z.copy(X.f).negate())),R.material.uniforms.distanceRolled.value=X.roll;let{spill:De,source:ce}=R.material.uniforms;if(X.shine?.owner){let me=X.shine.owner.i;ce.value.copy(X.shine.at),De.value.copy(B.bikes[me].team===0?wi.value:Bn(B.bikes[me].dye)).multiplyScalar(1.13-X.shine.d*.25)}else De.value.setRGB(0,0,0);if(R.position.y=.095*(1-Math.cos(X.lean))-(X.landing||0)*.05,R.rotation.z=-X.lean-(X.sway||0),R.rotation.y=0,re&&(R.material.uniforms.brake.value=+!!X.braking),R.rotation.x=ne(X.vh*.016,-.19,.22),T.position.y=.045-X.h,T.visible=!X.air&&!X.bank,pe){let me=X.fall.elapsed,Be=ne(me/.28,0,1),ke=Be*1.52+.21*Math.sin(19*me)*Math.exp(-me*3);Fe.position.addScaledVector(X.f,Math.min(X.speed,37)*(1-Math.exp(-4.2*me))*.16),R.position.y=.48*Be+Math.abs(Math.sin(me*18))*.17,R.rotation.z=-X.fall.side*ke,R.rotation.y=X.fall.side*me*1.48,R.rotation.x=.1*Math.sin(me*13)}for(let me of j)me.scale.set(X.braking?3:1.6,X.boost?1.35:.69,1)}Y(X,Q,Ie)}),_.draw(ae);let ut=ne(S.speed/(B.classic?35:53),0,1),Ee=Ae?-.68:xe===2?11.2:xe?5.15:7.32+ut*.54,qe=Ae?1.68:xe===2?9.5:xe?2.08:4.25,Ft=Q.f;if(i.position.copy(Q.p).addScaledVector(w,-Ee).addScaledVector(I,qe),L){B.district||(i.position.x=ne(i.position.x,-155.7,155.7),i.position.z=ne(i.position.z,-155.7,155.7)),Je.height=Q.deck.height(Q.x,Q.z),Je.active.value=Q.deck.axis||Q.air||Q.bank||K===1||K===0&&H<.85?-100:Je.height;for(let Fe of B.district?zn:Mn){if(!Fe.contains(i.position.x,i.position.z))continue;let R=Fe.height(i.position.x,i.position.z);R>Q.y+2.6&&R<i.position.y+1.6&&Fe!==Q.deck&&(i.position.y=Math.max(Q.y+1.5,R-1.6))}i.position.y-=.32*Q.landing;for(let Fe=1;Fe<=16;Fe++){let R=Fe/16,T=Q.x+(i.position.x-Q.x)*R,Y=Q.z+(i.position.z-Q.z)*R,j=!1;for(let re of B.district?zn:Mn){if(re===Q.deck&&!Q.air||!re.contains(T,Y))continue;let X=re.height(T,Y);if(!(X<=Q.y+1.6)&&X<Q.y+1.4+(i.position.y-Q.y-1.4)*R+1.05){let Ie=Math.max(.12,(Fe-1)/16);i.position.x=Q.x+Ie*(i.position.x-Q.x),i.position.z=Q.z+Ie*(i.position.z-Q.z),i.position.y=Math.max(Q.y+1.55,Math.min(i.position.y,X-1.24)),j=!0;break}}if(j)break}}if(Q.bank||Q.air&&Q.releaseTilt){let Fe=new te(Q.u.x,0,Q.u.z);i.position.addScaledVector(Fe,Ae?.25:xe===2?0:xe?-.1:-.55),i.position.y+=Fe.length()*(Ae?.18:xe?1.38:1.75)}if(i.position.y+=(Math.random()-.5)*.1*P,L&&B.district&&(Q.y>=0&&(i.position.y=Math.max(.85,i.position.y)),U0(i.position,Dh(i.position.y)+.65)),i.up.copy(I).lerp(new te(0,1,0),Q.bank?.54:.55).addScaledVector(Q.r,Q.lean*(Ae?.14:.073)+(Q.sway||0)*.24).normalize(),z.copy(Q.p).addScaledVector(w,2).addScaledVector(Ft,4).addScaledVector(I,.36),Ae&&z.copy(i.position).addScaledVector(Ft,25).addScaledVector(Q.r,Q.turn*2.7).addScaledVector(I,-1.34),Q.bank){let Fe=Q.bank,R=Ae?25:12,T=Gt(Fe.s+Fe.dir*R),Y=(1-Fe.dx*T.dx-Fe.dz*T.dz)*Pt;z.addScaledVector(new te(Fe.dx,0,Fe.dz),Y)}if(i.lookAt(z),L&&B.intro>0){let Fe=B.intro*B.intro*(3-2*B.intro);i.position.lerp(B.district?new te(330,300,420):new te(116,102,171),Fe),i.up.lerp(new te(0,1,0),Fe),z.lerp(new te(0,12,0),Fe),i.lookAt(z)}i.fov=(Ae?73:xe===2?63:xe?61:56)+ut*9+V*7+(i.aspect<1?9:0)}if(B?.overview){let Ae=B.focus,Q=Ae.x,ut=Ae.x,Ee=Ae.z,qe=Ae.z;for(let T of B.bikes)!T.alive||T.p.distanceToSquared(Ae.p)>400*400||(Q=Math.min(Q,T.x),ut=Math.max(ut,T.x),Ee=Math.min(Ee,T.z),qe=Math.max(qe,T.z));let Ft=new te((Q+ut)/2,Math.max(0,Ae.y*.4),(Ee+qe)/2),Fe=ne(Math.max((ut-Q+46)/i.aspect,qe-Ee+44)*.98,59,Math.min(1540,620/Math.min(1,i.aspect))),R=A&&b===Ae?1-Math.exp(-ae*4.8):1;b=Ae,E.lerp(Ft,R),A+=(Fe-A)*R,B.eyeHeight=A,i.position.copy(E),i.position.y+=A,i.position.z+=A*.41,i.up.set(0,1,0),i.lookAt(E),i.fov=65,Je.active.value=-100}else A=0;ze&&ze(i),i.updateProjectionMatrix(),h.position.copy(i.position),s.draw(n,i,je?u:L&&Je.active.value>-90&&!(B.intro>.01)?Je:null,fe,V,B?.focus.impact||0)}return{render:Z,frameGarage(B,ae){ge=B,oe=ae},film(B,ae=!1){ie=B,Me=ae,Se()},track:D,explode:M,reset(){A=0,b=null,_.reset(),P=V=0},orbit(B){O+=B},grade(B){K=B,H=1,Se()},quality(B){K||(H=B,Se())}}}var de=t=>document.getElementById(t),Xe=(t,e)=>{de(t).textContent!==e&&(de(t).textContent=e)},ci;try{ci=zv(de("world"))}catch(t){throw Xe("loading","\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F"),t}var tt="home",U=null,nr=0,tr=!1,Zr=0,ao=0,Ps=0,Cl=0,Bv="",zu="",Ou="",Bu=0,$r=[],j2=de("map").getContext("2d"),Ls=["#ff521e","#70ffbc","#ffca32","#efeaff"],Q2="\u5149\u5899\u6301\u7EED 7 \u79D2\uFF0C\u53CB\u519B\u4E5F\u4F1A\u53D7\u4F24\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u4E09\u5C42\uFF0C\u5728\u8FB9\u6CBF\u6216\u6D1E\u53E3\u817E\u8DC3\u53EF\u98DE\u964D\u622A\u51FB\u3002\u70B9\u5C0F\u5730\u56FE\uFF08Z\uFF09\u6216\u6218\u672F\u4FEF\u89C6\uFF08X\uFF09\u81EA\u52A8\u9A7E\u9A76\uFF0C\u8F66\u961F\u6218\u4F1A\u542C\u4ECE\u961F\u53CB\u5206\u5DE5\u3002\u5173\u95ED\u5373\u63A5\u7BA1\u3002",Al=matchMedia("(any-pointer:coarse),(max-width:760px),(max-width:980px) and (max-height:560px)"),eE=new ResizeObserver(()=>{if(de("home").hidden)return;let t=de("word").getBoundingClientRect().bottom,e=de("choice").getBoundingClientRect().top;ci.frameGarage(t/innerHeight,e/innerHeight)});for(let t of["deck","word","choice"])eE.observe(de(t));!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen&&(de("full").hidden=!0);function oo(t){let e=Math.floor(t*100),n=i=>String(i).padStart(2,"0");return n(Math.floor(e/6e3))+":"+n(Math.floor(e/100)%60)+"."+n(e%100)}function bs(){pp(),Mu(tr)}var Rs=sv(oo,()=>co(!1),Dp),Vu=$x(ci,oo,()=>tr),Cs=[];function Vv(){if(tt!=="home")return;bs();let t=to[_t],e=n=>yp(t,n);Vu.open(e(),{restore:e},t.clips,Ls[Ps],()=>Is(t,!0))}function Hv(){tt==="result"&&Cs.length&&(bs(),Vu.open(U,ir.reel,Cs,Ls[Ps]))}var ir,Vn=!1;function Ip(){Yi||tt!=="ride"||U.crashView||Rs.visible()||(!Ct&&U.me.alive&&(U.overview=!1),co(!0),Rs.open(U,ir,!0,Ls[Ps]))}var Ll=Gp(document.querySelectorAll("[data-key]"),()=>["start","ride"].includes(tt)&&!Ct&&U.me.alive&&!U.mapPilot,()=>tt==="ride"&&!U.classic),Hu=Ll.clear;function co(t){Hu(),tv(U,Ct,t),de("hud").classList.toggle("piloting",!!U.mapPilot),de("pilot").hidden=!U.mapPilot,Xe("pilot",wl(U)),Xe("scope",U.overview?U.mapPilot?"\u63A5\u7BA1\u9A7E\u9A76":"\u8FD4\u56DE\u9A91\u884C":"\u6218\u672F\u4FEF\u89C6"),de("scope").setAttribute("aria-pressed",String(!!U.overview))}function Gv(){tt==="result"&&Rs.open(U,ir,!1,Ls[Ps])}function Wv(){tt!=="ride"||U.crashView||!Ct&&U.me.alive||(U.directed=!1,Qx(U))}var lo=1,Yi=!1;function Xv(){return lo||U.program.at()[2]}function qv(){if(tt!=="ride"||U.crashView||!Ct&&U.me.alive)return;let t=U.replay?[0,1,2,4,.5,.25]:[1,2,4,.5];lo=t[(t.indexOf(lo)+1)%t.length]}function ku(){if(!U.directed)return;let t=U.bikes[U.program.at()[1]];t.alive&&(U.focus=t),U.program.update()}function Yv(){!U?.replay||tt!=="ride"||(U.overview&&Wu(),U.directed=!U.directed,U.directed&&(nr=2),ku())}function Zv(){Yi||!U?.replay||tt!=="ride"||(Jr(Xi.seed,!0),sr("ride"),U.intro=0,bl=0,Xe("count","\u5B9A\u4F4D\u4E2D"))}var _t=0,Du=0,Ct=!1,Xi=!1,Uu=-1;function qi(t){_t=t,jv()}function $v(){Du=(Du+1)%3,er=1,Lp=0,Rl=.016,ci.grade(Du),Xe("grade","\u753B\u8D28\u3000"+["\u81EA\u52A8","\u6D41\u7545","\u7CBE\u7EC6"][Du])}function Is(t=!1,e=!1,n){Vn=e,t===!0&&qi(1),Xi=t,Ct=!0,Jr(n)}var kv=5,Il=null;function Jv(){let t=U.me.squad,e=Math.max(t.strikeAt??-1/0,t.askAt??-1/0),n=U.time-e;if(_t!==0||Ct||U.mapPilot||!U.me.alive||U.left<=2||U.classic||n>kv||U.time<1&&!t.askAt){U.guide=null;return}let i=U.guide;if(!i||Il!==e||i.role!==U.me.role||i.target!==U.me.target||U.time-i.at>=.1){let s=px(U.me,U);if(!s){U.guide=null;return}Il!==e&&(Il=e,Ou=(t.commandUntil>U.time?t.order>U.time?"\u96C6\u4E2D\u56F4\u5835":"\u534F\u540C\u5206\u5DE5":"\u961F\u53CB\u534F\u540C")+"\u3000\xB7\u3000"+s.label+"\u3000"+s.target.name,Bu=U.time+1.6),U.guide={...s,color:Ls[Ps],at:U.time,role:U.me.role}}U.guide.fade=Math.min(1,n/.18,(kv-n)/.55)}function Dp(){tt!=="ride"||Ct||hx(U)&&(Il=null,Jv(),Es("pass"))}function Kv(){Vn||!["ride","start","pause"].includes(tt)||!Ct||!U||!U.me.alive||(Ct=!1,lo=1,U.focus=U.me,U.overview=!1,co(!1),de("hud").classList.remove("observing"),de("broadcastBar").hidden=!0,U.me.squad.runner===U.me&&(U.me.shortcut=null,U.me.squad.runner=null),Xi=!1,U.assisted=!0,de("watching").hidden=!0,de("order").hidden=_t!==0||U.left===2)}function jv(){Xe("reelTitle",to[_t].clips[0].title),Xe("reelSeed","#"+to[_t].seed),Xe("track","\u6DF1\u7A7A\u67A2\u7EBD\u3000/\u3000960 M"),["squad","hunt","solo"].forEach((t,e)=>de(t).classList.toggle("on",e===_t)),de("info").innerHTML=["\u5168\u5458\u5730\u9762\u51FA\u53D1",["4 \u961F \xD7 4 \u4EBA","1 \u5BF9 4","12 \u4EBA\u6DF7\u6218"][_t],["\u53CB\u4F24\u5F00\u542F","\u7A81\u7834\u56F4\u5835","\u5404\u81EA\u4E3A\u6218"][_t]].join('<i class="sep"></i>')}Ls.forEach((t,e)=>{let n=document.createElement("button");n.className="swatch"+(e?"":" on"),n.style.setProperty("--ink",t),n.title=["\u7194\u6A59","\u8584\u8377","\u7425\u73C0","\u51B0\u767D"][e],n.setAttribute("aria-label",n.title),n.onclick=()=>{Ps=e,wi.value.copy(Bn(t)),document.querySelectorAll(".swatch").forEach((i,s)=>i.classList.toggle("on",s===e)),Es("ui")},de("paints").append(n)});function sr(t){Rs.close(),Hu(),tt=t,de("layer").dataset.screen=t,de("layer").firstElementChild.scrollTop=0,de("home").hidden=!["home","guide"].includes(t),de("tools").hidden=t!=="home",de("hud").hidden=!["start","ride","end"].includes(t),de("layer").hidden=!["guide","pause","result"].includes(t),t!=="ride"&&As(null)}function bp(t,e,n){Yi||(Vn&&(e==="crash"?t=n.name+"\u3000\u51FA\u5C40":n||(t="")),(!n||!n.i||e==="crash")&&Es(e),n&&["crash","bump","graze","hit","ceiling"].includes(e)&&ci.explode(n,e==="crash"?140:e==="graze"?21:43),e==="crash"?n.i===0?(zu=t,$r.push({text:t,at:U.time})):$r.push({text:t,at:U.time}):t&&(Ou=t,Bu=U.time+.82))}function Jr(t,e=!1){Yi=e,bs();let n=Xi===!0,i=!!Xi&&!n;lo=i?0:1,U=n?ru(!0,bp,598945,1):i?yp(Xi,bp):Xa(!0,bp,t??1+Math.floor(Math.random()*9999999),_t,1),U.classic=n,U.broadcast=Vn,i&&(U.program=hv(U,Xi),U.directed=!0,ku(),Xe("jumpClip",Xi===vp?"\u770B\u5939\u51FB":"\u8DF3\u5230\u7CBE\u5F69\u65F6\u523B")),de("autoCam").hidden=de("jumpClip").hidden=!i,Vn&&(U.me.name="APEX"),Cs=[],ir=jx(U),Il=null,de("hud").classList.toggle("observing",Ct),de("watching").disabled=Vn,de("broadcastBar").hidden=!0,de("sign").hidden=!0,de("sign").label=null,de("scope").hidden=!U.district,co(!1),U.assisted=Ct,Uu=-1,de("watching").hidden=!Ct,de("order").hidden=_t!==0||Ct,Xe("watching",Vn?"\u7EAF\u89C2\u6218\u3000/\u3000"+U.focus.name:(n?"\u7ECF\u5178\u56DE\u653E 3.0\u3000#":"AI \u89C2\u6218\u3000#")+U.seed+"\u3000/\u3000T \u63A5\u7BA1"),Xe("total","/ "+U.bikes.length),Xi&&(nr=2),ci.reset(),U.intro=1,de("jumpKey").hidden=de("jumpTouch").hidden=!1,de("tier").hidden=de("ready").hidden=!1,sr("start"),Zr=2.95,ao=performance.now(),Cl=0,zu="",Ou="",Bu=0,$r.length=0,Xe("posLabel","\u5B58\u6D3B  /  ALIVE"),Xe("note",""),Xe("count","3"),Yi||Es("tick"),ty()}function Nu(t,e,n,i){Xe("tag",t),Xe("title",e),de("copy").innerHTML=n,de("resume").firstElementChild.textContent=i,de("again").hidden=tt!=="pause",de("highlights").hidden=tt!=="result",de("review").hidden=tt!=="result",de("back").hidden=tt==="guide",de("back").querySelector("small").textContent=tt==="pause"?"B":"ESC"}function Qv(){sr("guide"),Nu("PILOT MANUAL","\u9A7E\u9A76\u6307\u5357",`
 <article><b>\u624B\u673A\u9A7E\u9A76</b>\u3000\u5DE6\u624B\u6309\u4F4F\u65B9\u5411\u952E\u8F6C\u5F2F\uFF0C\u53F3\u624B\u63A7\u5236\u52A0\u901F\u3001\u5239\u8F66\u3001\u817E\u8DC3\u548C\u51B2\u523A\u3002\u677E\u5F00\u540E\u81EA\u52A8\u5DE1\u822A\u3002\u70B9\u53F3\u4E0A\u89D2\u76F8\u673A\u5207\u6362\u89C6\u89D2\u3002</article>
 <article><b>\u6218\u672F\u6258\u7BA1</b>\u3000\u70B9\u5C0F\u5730\u56FE\uFF08Z\uFF09\u6216\u6218\u672F\u4FEF\u89C6\uFF08X\uFF09\u81EA\u52A8\u9A7E\u9A76\u3002\u8F66\u961F\u6218\u542C\u4ECE\u961F\u53CB\u5206\u5DE5\uFF0C\u65E0\u961F\u53CB\u65F6\u72EC\u7ACB\u884C\u52A8\u3002\u5730\u56FE\u4E2D\u53EF\u70B9\u8F66\u624B\u67E5\u770B\u914D\u5408\uFF0C\u70B9\u300C\u534F\u540C\u5206\u5DE5\u300D\u6216\u6309 Q \u8C03\u6574\u6218\u672F\u3002\u70B9\u300C\u63A5\u7BA1\u9A7E\u9A76\u300D\u6216\u518D\u6309\u539F\u952E\uFF0C\u7ACB\u5373\u56DE\u5230\u81EA\u5DF1\u7684\u8F66\u3002\u5F00\u56FE\u671F\u95F4\u4ECD\u4F1A\u51FA\u5C40\u3002</article>
 <article><b>\u5149\u5899\u751F\u5B58</b>\u3000\u540C\u8272\u4E3A\u961F\u53CB\uFF0C\u53CB\u519B\u5149\u5899\u540C\u6837\u81F4\u547D\u3002\u6BCF\u6BB5\u5899\u4FDD\u7559 ${kn} \u79D2\uFF0C\u51FA\u5C40\u540E\u4ECD\u7136\u6709\u6548\u3002\u6D45\u89D2\u53EF\u6ED1\u5F00\uFF0C\u6B63\u649E\u5916\u5899\u6216\u9AD8\u901F\u649E\u5165\u5149\u5899\u4F1A\u51FA\u5C40\u3002\u6309\u7A7A\u683C\u8DC3\u5347\uFF0C\u9760\u8FD1\u9AD8\u53F0\u8FB9\u6CBF\u6309\u7A7A\u683C\u98DE\u964D\u3002\u6D88\u8017 32% \u80FD\u91CF\uFF0C\u51B7\u5374 6 \u79D2\u3002</article>
 <article><b>\u63A7\u901F</b>\u3000\u751F\u5B58\u6A21\u5F0F\u4E0B\uFF0C\u677E\u6CB9\u95E8\u4EE5 130 km/h \u5DE1\u822A\u3002\u6309\u4F4F W \u63D0\u5230 162\uFF0C\u51B2\u523A\u6700\u9AD8 205\u3002\u5165\u5F2F\u70B9\u5239 S \u6536\u7D27\u8F6C\u5F2F\uFF0C\u6309\u4F4F\u964D\u81F3 90\u3002\u5239\u8F66\u4F18\u5148\u4E8E\u51B2\u523A\u3002</article>
 <article><b>\u6DF1\u7A7A\u67A2\u7EBD</b>\u3000${2*qt} \xD7 ${2*qt} \u7C73\u7684\u4E09\u5C42\u7ACB\u4F53\u7ADE\u6280\u573A\uFF1A\u5730\u9762\u300116 \u7C73\u4E2D\u5C42\u300132 \u7C73\u9876\u5C42\u3002\u6240\u6709\u8F66\u961F\u548C\u8F66\u624B\u90FD\u4ECE\u5730\u9762\u51FA\u53D1\uFF0C\u5404\u81EA\u7AD9\u5728\u573A\u5730\u56DB\u5468\u4E0D\u540C\u7684\u4F4D\u7F6E\u3002\u4E2D\u5C42\u662F\u4E00\u5708\u5BBD 114 \u7C73\u7684\u73AF\u5F62\u5E73\u53F0\uFF0C\u9876\u5C42\u738B\u5EA7\u60AC\u5728\u4E2D\u592E\u5185\u5EAD\u4E0A\u7A7A\uFF0C\u4E24\u5C42\u90FD\u662F\u534A\u900F\u660E\u7684\u7F51\u683C\u73BB\u7483\uFF0C\u4E0A\u4E0B\u5C42\u7684\u8F66\u548C\u5149\u5899\u4E92\u76F8\u770B\u5F97\u89C1\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u5404\u5C42\uFF1A\u5916\u5708\u5730\u9762\u767B\u4E0A\u4E2D\u5C42\uFF0C\u4E2D\u5C42\u5F15\u6865\u767B\u4E0A\u738B\u5EA7\uFF0C\u5185\u5EAD\u5761\u5728\u4E2D\u5C42\u4E0E\u5185\u5EAD\u5730\u9762\u4E4B\u95F4\u5F80\u8FD4\u3002\u4E2D\u5C42\u6BCF\u8FB9\u548C\u738B\u5EA7\u4E2D\u592E\u5404\u6709\u4E00\u4E2A\u6D1E\u53E3\uFF0C\u5730\u9762\u4E0A\u7684\u9EC4\u7EFF\u8272\u65B9\u6846\u6807\u51FA\u843D\u70B9\uFF1B\u4EFB\u4F55\u8FB9\u6CBF\u548C\u6D1E\u53E3\u90FD\u80FD\u76F4\u63A5\u843D\u4E0B\uFF0C\u9760\u8FD1\u65F6\u6309\u7A7A\u683C\u98DE\u964D\uFF0C\u4ECE\u9AD8\u5904\u622A\u51FB\u4E0B\u65B9\u7684\u5BF9\u624B\u3002\u5916\u5708\u5F27\u5F62\u5899\u53EF\u4EE5\u8D34\u58C1\uFF1A\u65F6\u901F\u8FBE\u5230 144 km/h \u540E\u659C\u5207\u5916\u6CBF\uFF0C\u5411\u573A\u5185\u8F6C\u5411\u79BB\u5899\uFF0C\u6216\u6309\u7A7A\u683C\u8E6C\u79BB\u3002\u8F66\u961F\u6218\u6309 Q \u534F\u540C\u5206\u5DE5\uFF0C\u518D\u6309\u96C6\u4E2D\u56F4\u5835\uFF0C\u961F\u53CB\u4F1A\u7528\u865A\u7EBF\u6807\u51FA\u5E0C\u671B\u4F60\u53BB\u7684\u4F4D\u7F6E\u548C\u8DEF\u7EBF\uFF1B\u961F\u53CB\u51C6\u5907\u534F\u540C\u51FA\u51FB\u65F6\u4E5F\u4F1A\u81EA\u52A8\u663E\u793A\u3002\u6309 X \u5207\u6362\u6218\u672F\u4FEF\u89C6\u3002</article>
 <article><b>\u78B0\u649E</b>\u3000\u91D1\u6807\u4E3A\u968F\u673A\u7CBE\u82F1\u8F66\u624B\u3002\u4FA7\u649E\u4F1A\u6270\u52A8\u91CD\u5FC3\uFF0C\u677E\u5F00\u65B9\u5411\u952E\u8BA9\u8F66\u8EAB\u56DE\u7A33\u3002\u731B\u70C8\u6216\u8FDE\u7EED\u649E\u8F66\u80FD\u4F7F\u53CC\u65B9\u6454\u5012\u51FA\u5C40\u3002</article>
 <article>\u80FD\u91CF\u81EA\u7136\u6062\u590D\uFF0C\u4FA7\u64E6\u4E0D\u56DE\u80FD\u3002\u8F66\u961F\u4F1A\u5206\u5934\u76EF\u9632\u6216\u96C6\u4E2D\u56F4\u5835\u3002\u4E09\u4EBA\u56F4\u5835\u65F6\uFF0C\u4E00\u4EBA\u8D34\u8EAB\u3001\u4E00\u4EBA\u6A2A\u5207\u3001\u4E00\u4EBA\u9884\u5224\u8DF3\u8DC3\u548C\u843D\u70B9\u3002\u5BF9\u624B\u65E0\u6CD5\u8D77\u8DF3\u65F6\uFF0C\u7B2C\u4E09\u4EBA\u4F1A\u5C01\u4F4F\u4FA7\u8DEF\u3002O \u5F00\u5C40\u7EAF\u89C2\u6218\uFF0CV \u89C2\u6218\u53EF\u7528 T \u63A5\u7BA1\u3002\u89C2\u6218\u6309 Z \u6253\u5F00\u6218\u672F\u677F\uFF0CN \u5207\u6362\u8F66\u624B\uFF0C\u8D5B\u540E\u6309 L \u56DE\u770B\u5149\u5899\u6216\u67E5\u770B\u5168\u7A0B\u8DEF\u7EBF\uFF0C\u6309 H \u56DE\u770B\u7CBE\u5F69\u7247\u6BB5\u5E76\u5BFC\u51FA MP4\u3002C \u53EF\u5207\u81F3\u5934\u76D4\u89C6\u89D2\u3002\u9996\u9875\u5207\u6362\u8D5B\u5236\u540E\u70B9\u300C\u7CBE\u5F69\u56DE\u653E\u300D\u770B\u672C\u6A21\u5F0F\u7CBE\u9009\uFF0C\u70B9\u300C\u89C2\u770B\u5168\u5C40\u300D\u8DDF\u968F\u5BFC\u64AD\uFF0C\u6309 J \u8DF3\u5230\u7CBE\u5F69\u65F6\u523B\u3002\u56DE\u770B\u6CBF\u7528\u5F55\u5236\u65F6\u89C4\u5219\u3002</article>
 <div class="row">\u8F6C\u5411\u3000\uFF0F\u3000\u52A0\u901F\u3000\uFF0F\u3000\u5239\u8F66<strong>A D\u3000/\u3000W\u3000/\u3000S</strong></div>
 <div class="row">\u817E\u8DC3\u3000\uFF0F\u3000\u51B2\u523A\u3000\uFF0F\u3000\u5207\u6362\u89C6\u89D2<strong>\u7A7A\u683C\u3000/\u3000Shift\u3000/\u3000C</strong></div>
 <div class="row">\u8F66\u961F\u6218\u5206\u5DE5 \uFF0F \u96C6\u4E2D\u56F4\u5835<strong>Q</strong></div>
 <div class="row">\u6682\u505C\u3000\uFF0F\u3000\u91CD\u5F00\u3000\uFF0F\u3000\u58F0\u97F3<strong>Esc\u3000/\u3000R\u3000/\u3000M</strong></div>`,"\u8FD4\u56DE\u8F66\u5E93")}function Gu(){["ride","start"].includes(tt)&&(Bv=tt,sr("pause"),Nu("SESSION PAUSED","\u6BD4\u8D5B\u6682\u505C",`<article>${(U.district?"\u6DF1\u7A7A\u67A2\u7EBD":"\u7ECF\u5178\u56DE\u653E")+"\u3000 /\u3000\u5269\u4F59 "+U.left+" \u8F86"}\u3000 \xB7\u3000${oo(U.time)}</article>
 <article>${Ct?(Vn?"\u7EAF\u89C2\u6218\uFF0C\u5168\u573A\u7531 AI \u9A7E\u9A76\u3002":"AI \u89C2\u6218\uFF0C\u6309 T \u63A5\u7BA1\u539F\u8F66\u624B\u3002")+"\u6309 Z \u663E\u793A\u5B9E\u65F6\u6218\u672F\uFF0CN \u5207\u6362\u8F66\u624B\uFF0CC \u5207\u6362\u89C6\u89D2\u3002":U.classic?"\u7ECF\u5178 3.0 \u56DE\u653E\u4FDD\u7559\u539F\u59CB\u573A\u5730\u4E0E 13 \u79D2\u5149\u5899\u3002":Q2}</article>
 <div class="row">\u58F0\u97F3 <button id="sMute">${tr?"\u5173\u95ED":"\u5F00\u542F"}\u3000 [ M ]</button></div><div class="row">\u89C6\u89D2 <button id="sCam">${["\u8FFD\u8F66","\u8FD1\u8DDD","\u9AD8\u4F4D","\u5934\u76D4"][nr]}\u3000 [ C ]</button></div>`,"\u7EE7\u7EED\u6BD4\u8D5B"),de("sMute").onclick=Up,de("sCam").onclick=zp)}function Up(){tr=!tr,bs(),Mu(tr),de("wave").setAttribute("d",tr?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14"),de("sMute")&&Xe("sMute",(tr?"\u5173\u95ED":"\u5F00\u542F")+"\u3000 [ M ]")}function zp(){U&&(U.directed=!1),U?.overview&&Wu(),nr=(nr+1)%4,de("sCam")&&Xe("sCam",["\u8FFD\u8F66","\u8FD1\u8DDD","\u9AD8\u4F4D","\u5934\u76D4"][nr]+"\u3000 [ C ]")}function tE(){sr("result"),Cs=ir.reel.clips(),de("highlights").disabled=!Cs.length,de("highlights").firstElementChild.textContent=Cs.length?"\u7CBE\u5F69\u56DE\u653E\u3000\xB7\u3000"+Cs.length+" \u6BB5":"\u672C\u5C40\u6682\u65E0\u7CBE\u5F69\u7247\u6BB5",de("highlights").lastElementChild.hidden=!Cs.length;let t=!Vn&&U.rank===1&&U.allies>0;t&&Es("win");let e=(r,a)=>'<div class="row">'+r+"<strong>"+a+"</strong></div>",n=0,i=!1;try{let r="rift.1.wins."+_t;n=+localStorage.getItem(r),!U.assisted&&t&&(n=n+1,localStorage.setItem(r,String(n)),i=!0)}catch{n=0}if(Vn){let r=U.bikes.find(o=>o.alive),a=r?_t===0?["A \u961F","B \u961F","C \u961F","D \u961F"][r.team]:_t===1?r.team?"\u8FFD\u51FB\u961F":"\u72EC\u884C\u8F66\u624B":r.name:"";Nu(ds[_t]+"   /   \u7EAF\u89C2\u6218",r?a+"\u83B7\u80DC":"\u5168\u5458\u51FA\u5C40",e("\u6BD4\u8D5B\u65F6\u957F",oo(U.time))+e("\u5B58\u6D3B\u8F66\u624B",U.left+" / "+U.bikes.length)+e("\u5BF9\u5C40\u7F16\u53F7","#"+U.seed),U.replay?"\u91CD\u770B\u672C\u5C40":"\u518D\u770B\u4E00\u5C40");return}let s=e("\u4E2A\u4EBA\u5B58\u6D3B",oo(U.me.deadAt??U.time))+e(_t===0?"\u5168\u961F\u5C01\u9501":"\u5C01\u9501\u5BF9\u624B",U.me.squad.reduce((r,a)=>r+a.kills,0))+e("\u5BF9\u5C40\u7F16\u53F7","#"+U.seed)+(n?e("\u7D2F\u8BA1\u80DC\u573A",n):"");Nu((U.classic?"\u7ECF\u5178 3.0":ds[_t])+"   /   "+(Ct?"AI \u89C2\u6218":"SURVIVAL"),t?_t===0?"\u8F66\u961F\u80DC\u5229":"\u6700\u540E\u751F\u8FD8":U.left?_t===1?"\u7A81\u56F4\u5931\u8D25":(_t===0?"\u8F66\u961F":"")+"\u7B2C "+U.rank+" \u540D":"\u5168\u5458\u51FA\u5C40",(zu?"<article>"+zu+"</article>":"")+s,Ct?"\u518D\u6B21\u89C2\u6218":"\u518D\u6765\u4E00\u5C40")}function Fu(){Yi=!1,Vn=Ct=Xi=!1,Cs=[],ir=null,de("watching").hidden=!0,nr=0,sr("home"),U=null,ci.reset()}function Pp(){tt==="pause"?(sr(Bv),ao=performance.now(),bs()):tt==="guide"?Fu():["home","result"].includes(tt)&&Jr()}function ey(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>de("full").hidden=!0):document.documentElement.webkitRequestFullscreen?.()}for(let[t,e]of Object.entries({start:Jr,hold:Gu,order:Dp,arena:Jr,observe:()=>Is(!1,!0),intel:Ip,switchCam:Wv,rate:qv,autoCam:Yv,jumpClip:Zv,highlights:Hv,review:Gv,scope:Wu,liveMap:Ip,angle:zp,grade:$v,watch:()=>Is(),featured:()=>Is(!0),spotlight:Vv,watching:Kv,squad:()=>qi(0),hunt:()=>qi(1),solo:()=>qi(2),resume:Pp,help:Qv,again:Jr,back:Fu,audio:Up,full:ey}))de(t).onclick=()=>{e(),de(t).blur()};var Pl=null;de("garage").onpointerdown=t=>{Pl=t.clientX,t.currentTarget.setPointerCapture(t.pointerId)};de("garage").onpointermove=t=>{Pl!==null&&(ci.orbit((t.clientX-Pl)*.009),Pl=t.clientX)};de("garage").onlostpointercapture=()=>Pl=null;de("touch").oncontextmenu=t=>t.preventDefault();addEventListener("orientationchange",Hu);addEventListener("keydown",t=>{let e=t.code;if(!(t.metaKey||t.altKey||t.ctrlKey)&&!(Vu.visible()||Rs.key(t))){if(e==="KeyH"&&tt==="result"){Hv();return}e==="Enter"&&document.activeElement?.tagName==="BUTTON"&&document.activeElement.matches(":focus-visible")&&!document.activeElement.closest("[hidden]")||((e.startsWith("Arrow")||["Space","Enter","Escape"].includes(e))&&t.preventDefault(),!t.repeat&&(Ll.down(e),e==="KeyZ"&&Ip(),e==="KeyL"&&Gv(),e==="KeyN"&&Wv(),e==="KeyY"&&qv(),e==="KeyD"&&Yv(),e==="KeyJ"&&Zv(),e==="KeyO"&&tt==="home"&&Is(!1,!0),e==="KeyT"&&Kv(),e==="KeyQ"&&Dp(),e==="KeyX"&&Wu(),e==="KeyV"&&tt==="home"&&Is(),e==="KeyG"&&$v(),e==="KeyM"&&Up(),e==="KeyF"&&ey(),e==="KeyC"&&zp(),e==="Enter"&&Pp(),e==="KeyR"&&["pause","ride","result","end","start"].includes(tt)&&Jr(),e==="KeyB"&&tt==="pause"&&Fu(),(e==="Escape"||e==="KeyP")&&(tt==="pause"?Pp():["guide","result"].includes(tt)?Fu():Gu()),tt==="home"&&(["KeyA","ArrowLeft"].includes(e)&&qi((_t+2)%3),["KeyD","ArrowRight"].includes(e)&&qi((_t+1)%3),e==="KeyH"&&Qv())))}});addEventListener("keyup",t=>Ll.up(t.code));addEventListener("blur",()=>{Hu(),Gu()});document.addEventListener("visibilitychange",()=>{document.hidden&&Gu(),ao=performance.now()});function nE(){let t=j2,e=176/(U.district?qt:156);t.clearRect(0,0,430,430),t.lineJoin="round",t.lineCap="round";{if(t.fillStyle="#06132291",t.beginPath(),t.roundRect(39,39,352,352,U.district?Pt*e:0),t.fill(),t.strokeStyle="#ffcb9c",t.lineWidth=3,t.stroke(),U.district){t.strokeStyle="#42ebff99";let n=At*e;t.beginPath(),t.roundRect(39+n,39+n,352-2*n,352-2*n,Pt*e-n),t.lineWidth=2,t.stroke()}for(let n of U.district?zn:Mn.slice(1)){if(n.code==="BASE"||n.road)continue;let i=Math.abs(n.height(U.focus.x,U.focus.z)-U.focus.y)<4;t.fillStyle=U.district?n.h>20?"#b18fff66":"#28e9c94a":n.axis?"#ffb9797a":Math.max(n.h,n.end)>15?"#b18fff51":"#28cfe942",t.strokeStyle=i?"#e7fcffcc":U.district?"#7dffe066":"#79e5ff55",t.lineWidth=1.5;let s=[215+n.x0*e,215+n.z0*e,(n.x1-n.x0)*e,(n.z1-n.z0)*e];t.fillRect(...s),t.strokeRect(...s)}if(U.district){t.lineWidth=1.6,t.strokeStyle="#7dbcde88",t.beginPath();let n=60*e;t.roundRect(39+n,39+n,352-2*n,352-2*n,(Pt-60)*e),t.stroke();for(let i of Cr){t.beginPath();for(let[r,a]of[[0,-Un],[i.span,-Un],[i.span,Un],[0,Un]]){let o=i.point(r,a);t.lineTo(215+o.x*e,215+o.z*e)}t.closePath();let s=i===U.focus.deck.road||i===U.focus.squad.runner?.shortcut?.road;t.fillStyle=s?"#c3ff586e":"#c3ff5825",t.strokeStyle=s?"#d7ff71":"#cdff7788",t.fill(),t.stroke()}}}for(let n=U.bikes.length-1;n>=0;n--){let i=U.bikes[n],s=i.team?i.dye:Ls[Ps],r=215+i.x*e,a=215+i.z*e;{t.globalAlpha=Math.abs(i.y-U.focus.y)>5?.4:1,t.strokeStyle=s;for(let o of[!1,!0]){t.globalAlpha=o?.98:.19,t.lineWidth=o?4:2,t.beginPath();let l=!1;for(let h of i.trail)Math.abs(h.y-U.focus.y)<4===o?(t[l?"lineTo":"moveTo"](215+h.x*e,215+h.z*e),l=!0):l=!1;t.stroke()}t.globalAlpha=Math.abs(i.y-U.focus.y)>5?.52:1}if(!i.alive){t.globalAlpha=1;continue}_t===0&&i===(Ct||!U.me.alive?U.focus.target:U.me.target||U.me.squad.target)&&(t.globalAlpha=1,t.strokeStyle="#fff4c6",t.lineWidth=2.8,t.beginPath(),t.arc(r,a,15+2*Math.sin(U.time*7),0,Math.PI*2),t.stroke()),i.elite&&(t.strokeStyle="#ffdc6b",t.lineWidth=3.6,t.beginPath(),t.moveTo(r,a-16),t.lineTo(r+15,a),t.lineTo(r,a+16),t.lineTo(r-15,a),t.closePath(),t.stroke()),t.save(),t.translate(r,a),t.rotate(Math.atan2(i.f.x,-i.f.z)),t.beginPath(),n!==U.focus.i?t.arc(0,0,8,0,Math.PI*2):(t.moveTo(0,-18),t.lineTo(13,14),t.lineTo(0,9),t.lineTo(-13,14),t.closePath()),t.lineWidth=n?3:4,t.fillStyle=s,t.strokeStyle=n?"#0c1327":"white",t.fill(),t.stroke(),t.restore(),t.globalAlpha=1}}function Wu(){!U?.district||U.crashView||!["start","ride","pause"].includes(tt)||(U.directed=!1,U.overview=!U.overview,co(!1))}function iE(t){let e=de("sign"),n="";if(!t.bank&&t.alive){if(t.deck.road&&!t.air){let s=t.deck.road,r=s.s(t.x,t.z),a=t.f.x*s.dx+t.f.z*s.dz>0?s.span-r:r;n=s.label+"\u3000 /\u3000 \u51FA\u53E3 "+Math.max(0,Math.round(a))+" M"}else if(!t.air&&t.y>=-.01){let s=165;for(let r of br){let a=r.x-t.x,o=r.z-t.z,l=a*t.f.x+o*t.f.z,h=a*t.r.x+o*t.r.z;l>24&&l<s&&Math.abs(h)<85&&l>Math.abs(h)*.65&&t.f.x*r.fx+t.f.z*r.fz>.38&&(s=l,n=(h<-9?"\u2196\u3000\u5DE6\u5207":h>9?"\u53F3\u5207\u3000\u2197":"\u2191\u3000\u76F4\u4E0A")+"\u3000 /\u3000 "+r.road.label+"\u3000 "+Math.round(Math.hypot(a,o))+" M")}}}let i=t.squad.runner;if(!n&&i?.alive&&i.shortcut&&i!==t&&_t!==2){let s=i.shortcut;n=i.name+(s.arrived?"\u3000\u524D\u65B9\u62E6\u622A\u3000":"\u3000\u659C\u6865\u8FC2\u56DE\u3000")+s.enemy.name}e.hidden===!!n&&(e.hidden=!n),n&&(e.dataset.kind!=="chord"&&(e.dataset.kind="chord",e.label=null,e.replaceChildren(document.createElement("b"))),e.firstChild.textContent!==n&&(e.firstChild.textContent=n))}function ty(){U.crashView&&U.mapPilot&&(U.overview=!1,Rs.close()),de("destroyed").hidden=!U.crashView,de("scope").disabled=!!U.crashView,U.mapPilot&&(!U.me.alive||U.over)&&co(!1),U.mapPilot&&Xe("pilot",wl(U)),de("liveMap").disabled=tt!=="ride"||Yi||!!U.crashView;let t=U.focus,e=U.elites?.filter(a=>a.alive).map(a=>a.name).join("\u3000");Xe("elite",e?"\u7CBE\u82F1\u3000"+e:"");let n=t.alive&&(t.stress>.28||Math.abs(t.sway||0)>.19);de("recovery").classList.toggle("onRail",!!t.bank&&!n),de("recovery").hidden=!n&&!t.bank,(n||t.bank)&&Xe("recovery",n?"\u5E73\u8861\u3000"+Math.round(Math.max(0,1-t.stress)*100)+"%":(t.bank.bend?"\u8D34\u58C1\u8FC7\u5F2F":"\u8D34\u58C1\u884C\u9A76")+(Al.matches?"\u3000/\u3000\u817E\u8DC3\u8E6C\u79BB":"\u3000/\u3000\u7A7A\u683C \u8E6C\u79BB"));let i=U.left===2&&U.teams===2&&t.alive&&!U.classic;if(i){let a=U.bikes.find(o=>o.alive&&o!==t);Xe("status","\u6700\u7EC8\u5BF9\u51B3\u3000/\u3000"+a.name+"\u3000"+Math.round(t.p.distanceTo(a.p))+" M")}else if(_t===0){let a=U.squads.map((o,l)=>'<span style="color:'+(l?o[0].dye:Ls[Ps])+'">'+(Vn?["A \u961F","B \u961F","C \u961F","D \u961F"]:["\u6211\u65B9","\u9752\u961F","\u73AB\u961F","\u7D2B\u961F"])[l]+" "+o.filter(h=>h.alive).length+"</span>").join("");(de("status").standings!==a||!de("status").firstElementChild)&&(de("status").standings=a,de("status").innerHTML=a)}else Xe("status",U.classic?"\u7ECF\u5178 3.0\u3000/\u3000#598945":"");de("broadcastBar").hidden=Yi||U.crashView||!(tt==="ride"&&(Ct||!U.me.alive)),de("broadcastBar").hidden||(Xe("rate",(lo?"":"\u81EA\u52A8 ")+Xv()+"\xD7"),U.replay&&Xe("autoCam",U.directed?"\u5BFC\u64AD\u4E2D":"\u6062\u590D\u5BFC\u64AD")),de("hud").classList.toggle("observing",Ct||!U.me.alive),Vn?Xe("watching",(U.replay?"\u7CBE\u9009\u56DE\u653E":"\u7EAF\u89C2\u6218")+"\u3000/\u3000"+t.name+"\u3000#"+U.seed):Ct&&U.me.alive&&!U.classic?Xe("watching","\u89C2\u6218\u3000/\u3000"+t.name+(Al.matches?"\u3000\xB7\u3000\u70B9\u51FB\u63A5\u7BA1":"\u3000\xB7\u3000T \u63A5\u7BA1 YOU")):!U.me.alive&&t.alive&&(de("watching").hidden=!1,Xe("watching","\u5DF2\u51FA\u5C40\u3000/\u3000\u8DDF\u968F "+t.name)),Xe("tier",(t.bank?"\u8D34\u58C1":t.air?"\u817E\u7A7A":t.deck.road?t.deck.road.label:t.deck.axis?"\u5761\u9053":["\u5730\u9762","\u4E2D\u5C42","\u9876\u5C42"][lg(t.y)])+"  /  "+Math.round(t.y)+" M"),U.directed||U.overview?de("sign").hidden=!0:U.district&&iE(t),Xe("rank",U.left),Xe("elapsed",oo(U.time)),Xe("speed",String(Math.round((t.alive?t.speed:0)*3.6)).padStart(3,"0"));let s=U.me.target||U.me.squad.target;if(_t===0&&(U.mapPilot||Al.matches)){let a=U.me.squad;Xe("order",(!U.mapPilot&&s?.alive?s.name+" \xB7 ":"")+(a.commandUntil>U.time&&!(a.order>U.time)?"\u96C6\u4E2D\u56F4\u5835":"\u534F\u540C\u5206\u5DE5")+(Al.matches?"":" [Q]"))}else _t===0&&U.guide?Xe("order",U.guide.label+"\u3000"+U.guide.target.name+(U.me.squad.commandUntil>U.time?U.me.squad.order>U.time?"\u3000[Q \u5206\u5DE5]":"\u3000[Q \u96C6\u706B]":"\u3000[Q \u534F\u540C]")):_t===0&&s?.alive?Xe("order","\u76EE\u6807\u3000"+s.name+"\u3000[Q \u534F\u540C]"):Xe("order","Q\u3000\u534F\u540C\u5206\u5DE5");de("order").hidden=_t!==0||!U.me.alive||i||Ct||!U.district||U.allies<2,Xe("lap","\u5C01\u9501  "+(Ct||!U.me.alive?t:U.me).kills),de("power").style.width=t.energy*100+"%",de("power").style.background=t.team===0?Ls[Ps]:t.dye,Xe("burn",t.braking?"\u5236\u52A8  //  BRAKE":t.boost?"\u51B2\u523A  //  BOOST":t.grind>0?"\u4FA7\u64E6\u6ED1\u884C":t.energy<=.14?"\u6062\u590D\u4E2D":"BOOST");let r=t.braking?"brake":t.boost?"boost":"drive";if(de("dash").dataset.gear!==r&&(de("dash").dataset.gear=r),Xe("percent",Math.round(t.energy*100)+"%"),Xe("ready",t.alive?t.jumpLock>0?"\u8DC3\u5347\u51B7\u5374 "+t.jumpLock.toFixed(1)+"s":t.energy<.32?"\u8DC3\u5347 \xB7 \u80FD\u91CF\u4E0D\u8DB3":Al.matches?"\u817E\u8DC3\u5C31\u7EEA":"\u7A7A\u683C   /   \u8DC3\u5347\u5C31\u7EEA":""),de("ready").style.color=t.energy>=.32&&t.jumpLock<=0?"#99fffa":"#ffb581",tt==="ride"){let a=U.time<1.65&&!Ct?["\u540C\u8272\u961F\u53CB\u3000\xB7\u3000\u53CB\u4F24\u5F00\u542F","\u7A81\u7834\u8F66\u961F\u5C01\u9501","\u5404\u81EA\u4E3A\u6218"][_t]:"",o=!Ct&&U.me.alive&&U.bikes[U.me.task?.helper],l=o?.alive&&o.task?.protect===U.me.i?o.name+(o.task.phase==="screen"?"\u3000\u4FA7\u7FFC\u63A9\u62A4":"\u3000\u6B63\u5728\u89E3\u56F4"):"";for(Xe("note",U.crashView?"":U.directed&&U.program.at()[3]||(U.time<Bu?Ou:l||a));$r.length&&$r[0].at+2<U.time;)$r.shift();de("ticker").innerHTML=$r.map(h=>h.text).join("<br>")}else Xe("ticker","");(Uu<0||U.time-Uu>.045||U.over)&&(nE(),Uu=U.time)}var bl=0,Nv=0,Rl=.016,er=1,Lp=0;function ro(t){let e=(t-ao)/1e3,n=ne(e,0,.1);if(ao=t,document.hidden){requestAnimationFrame(ro);return}if(Vu.visible()){requestAnimationFrame(ro);return}if(Rs.paused()){As(null),requestAnimationFrame(ro);return}if(tt==="ride"&&Yi){let s=performance.now()+16;for(;U.stepN<U.program.jump&&!U.over&&performance.now()<s;)U.step(1/120,null),ir.sample();if(U.stepN<U.program.jump&&!U.over){requestAnimationFrame(ro);return}Yi=!1,ku(),n=0}let i=U?.time;if(Nv+=n,tt==="start"){let s=Math.ceil(Zr);Zr-=n,U.intro=ne((Zr-.5)/2.45,0,1),Zr<=0?(tt="ride",bl=0,Es("go"),Xe("count","GO")):Math.ceil(Zr)!==s&&(Xe("count",Math.ceil(Zr)),Es("tick"))}else if(tt==="ride"){bl+=Math.min(n*Xv(),.15);let s=Ll.read();for(;bl>=1/120&&!U.over;)U.step(1/120,nv(U,Ct,s)),ku(),ci.track(U),ir.sample(),Ll.advance(s,1/120,U.me.jumpLock),bl-=1/120;(U.time>.67||U.crashView)&&Xe("count",""),Jv(),ty(),As(U,Ct||U.mapPilot||!U.me.alive),U.over&&(Cl=.84,sr("end"),Xe("note",""),Xe("count",""),de("watching").hidden=!0)}else tt==="end"&&(Cl-=n,Cl<.55&&Xe("count",Vn?"FINISH":U.allies?"WIN":"OUT"),Cl<0&&tE());if(Rs.tick(n),!Rs.visible()&&tt!=="pause"&&tt!=="result"){let s=U&&U.time>i?U.time-i:n;if(ci.render(U,s,U?.crashView?0:nr,Nv,U?.directed&&!U.intro?U.program.lens:null),e>0&&e<.6&&(Rl=.94*Rl+.06*e,++Lp>48)){let r=er;Rl>.0215?er=Math.max(.56,er-.15):Rl<.0178&&(er=Math.min(1,er+.08)),er!==r&&ci.quality(er),Lp=0}}requestAnimationFrame(ro)}jv();ci.render(null,0,0,0);de("loading").hidden=!0;var Dl=new URLSearchParams(location.hash.slice(1)),Fv=Cu.indexOf(Dl.get("watch")),Ov=Cu.indexOf(Dl.get("highlights")),Rp=Cu.indexOf(Dl.get("replay"));if(Dl.get("replay")==="team-3")qi(0),Is(vp,!0),addEventListener("pointerdown",bs,{once:!0});else if(Ov>=0)qi(Ov),Vv(),addEventListener("pointerdown",bs,{once:!0});else if(Rp>=0)qi(Rp),Is(to[Rp],!0),addEventListener("pointerdown",bs,{once:!0});else if(Fv>=0){qi(Fv);let t=Number(Dl.get("seed"));Is(!1,!0,Number.isInteger(t)&&t>0&&t<=9999999?t:void 0),addEventListener("pointerdown",bs,{once:!0})}ao=performance.now();requestAnimationFrame(ro);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
