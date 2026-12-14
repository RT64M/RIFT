(()=>{var qp=Object.defineProperty;var uy=(t,e,n)=>e in t?qp(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var hy=(t,e)=>{for(var n in e)qp(t,n,{get:e[n],enumerable:!0})};var So=(t,e,n)=>uy(t,typeof e!="symbol"?e+"":e,n);function fy(t){return/^zh(?:$|[-_])/i.test(t)?"zh-CN":"en"}var jh=typeof document>"u"?"zh-CN":fy(navigator.language||navigator.languages?.[0]||"en"),Br=jh==="zh-CN",E=(t,e)=>Br?t:e;var Bl={\u62D6\u52A8\u65CB\u8F6C\u8F66\u8EAB:"Drag to rotate the bike",\u5149\u5899\u751F\u5B58:"Light Wall Survival",\u89C2\u6218\u4E0E\u56DE\u653E:"Watch & Replays",\u5173\u95ED:"Close","\u5168\u573A\u7531 AI \u9A7E\u9A76":"All riders are AI-controlled",\u968F\u65F6\u63A5\u624B\u81EA\u5DF1\u7684\u8D5B\u8F66:"Take over while your rider is in play",\u5F00\u5C40\u89C2\u6218:"Spectate",\u8F66\u961F\u6218:"Team Battle",\u5355\u8F66\u7A81\u56F4:"Breakout",\u81EA\u7531\u751F\u5B58:"Free-for-All",\u8FDB\u5165\u7ADE\u6280\u573A:"Enter Arena",\u56DE\u8F66:"ENTER",\u7CBE\u5F69\u56DE\u653E:"Highlights",\u7ECF\u5178\u56DE\u653E:"Classic replay",\u7A7A\u4E2D\u622A\u51FB:"Air intercept",\u53EF\u63A5\u7BA1\u89C2\u6218:"Watch & Take Over",\u9A7E\u9A76\u6307\u5357:"Rider Guide",\u5207\u6362\u8D5B\u5236:"Change mode",\u8F66\u8EAB\u6D82\u88C5:"Paint",\u62D6\u52A8\u65CB\u8F6C:"DRAG TO ROTATE","\u753B\u8D28 G":"Quality G",\u753B\u8D28:"Quality",\u81EA\u52A8:"Auto",\u58F0\u97F3:"Sound","\u58F0\u97F3 M":"Sound M",\u5168\u5C4F:"Fullscreen","\u5168\u5C4F F":"Fullscreen F",\u6218\u672F\u663E\u793A:"Tactics",\u5207\u6362\u8F66\u624B:"Next rider","\u5207\u6362\u64AD\u653E\u901F\u5EA6 [Y]":"Playback speed [Y]",\u770B\u5939\u51FB:"Jump to pincer","\u6682\u505C Esc":"Pause Esc",\u5207\u6362\u89C6\u89D2:"Switch camera","\u5207\u6362\u89C6\u89D2 C":"Switch camera C","\u6218\u672F\u5730\u56FE Z":"Tactical map Z",\u6218\u672F\u5730\u56FE:"Map","\u6218\u672F\u4FEF\u89C6 X":"Overhead view X",\u6218\u672F\u4FEF\u89C6:"Overhead",\u51B2\u523A:"Boost",\u8F6C\u5411:"Steer",\u52A0\u901F:"Gas",\u5239\u8F66:"Brake",\u7A7A\u683C:"Space",\u817E\u8DC3:"Jump",\u89C6\u89D2:"Camera",\u5B8C\u5168\u51FB\u6BC1:"Destroyed","\u5DE6\u53F3\u6ED1\u52A8\u8F6C\u5411\uFF0C\u677E\u5F00\u56DE\u6B63":"Slide left or right to steer. Release to center.",\u672C\u5C40\u5149\u5899\u56DE\u653E:"Wall replay","\u56DE\u8F66 \u21B5":"ENTER \u21B5",\u91CD\u65B0\u5F00\u59CB:"Restart",\u8FD4\u56DE\u8F66\u5E93:"Garage","\u6218\u672F\u3001\u5149\u5899\u56DE\u653E\u4E0E\u8DEF\u7EBF\u56FE":"Tactics, wall replay and tracks","\u5173\u95ED\u3000ESC":"Close ESC",\u5168\u573A\u8F66\u624B\u4E0E\u8F68\u8FF9:"Riders and tracks","\u5207\u6362\u8F66\u961F\u6A21\u5F0F Q":"Cycle squad mode Q",\u8F66\u624B:"Rider",\u67E5\u770B\u65F6\u95F4:"Replay time",\u5168\u7A0B\u8DEF\u7EBF:"Full tracks",\u89C2\u770B\u5168\u5C40:"Full match","\u8FD4\u56DE\u7ED3\u7B97\u3000ESC":"Results ESC",\u7CBE\u5F69\u7247\u6BB5:"Highlight clip",\u6682\u505C:"Pause",\u4ECE\u5934\u770B:"Restart",\u91CD\u70B9\u6162\u653E:"Slow highlights",\u518D\u6B21\u4FDD\u5B58:"Save again","\u5BFC\u51FA MP4":"Export MP4","RIFT\u3000 //\u3000 \u6B63\u5728\u88C5\u914D\u8D5B\u8F66":"RIFT  //  Assembling bikes",\u590D\u5236\u94FE\u63A5:"Copy link",\u6B63\u5728\u52A0\u8F7D\u7ADE\u6280\u573A:"Loading arena",\u91CD\u65B0\u52A0\u8F7D:"Retry","\u8BF7\u5F00\u542F JavaScript \u540E\u5237\u65B0\u9875\u9762\u3002":"Enable JavaScript and reload."};function Yp(){if(document.documentElement.lang=jh,Br)return;document.title=document.title.replace("\u5149\u5899\u751F\u5B58","Light Wall Survival");for(let n of document.querySelectorAll('meta[name=description],meta[property="og:description"]'))n.content="Ride across three levels, jump light walls and coordinate with your squad. Play, spectate or watch highlights.";let t=document.querySelector('meta[property="og:title"]');t&&(t.content=document.title);let e=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(;e.nextNode();){let n=e.currentNode;if(n.parentElement.tagName==="SCRIPT")continue;let i=n.data.trim();Object.hasOwn(Bl,i)&&(n.data=n.data.replace(i,Bl[i]))}for(let n of document.querySelectorAll("[title],[aria-label]"))for(let i of["title","aria-label"]){let r=n.getAttribute(i);Object.hasOwn(Bl,r)&&n.setAttribute(i,Bl[r])}}var dy={\u534F\u540C\u4F5C\u6218:"Team play",\u4E24\u7FFC\u5939\u903C:"Pincer",\u7A7A\u4E2D\u62E6\u622A:"Air intercept",\u8FD1\u8DDD\u5C01\u9501:"Close block",\u8DC3\u5899\u7A81\u56F4:"Wall vault",\u8FDE\u7EED\u5C01\u9501:"Streak",\u7A81\u56F4\u53CD\u51FB:"Counter",\u51B3\u80DC\u5C01\u9501:"Winning block",\u6DF7\u6218\u622A\u51FB:"Melee intercept",\u7A7A\u4E2D\u53CC\u622A:"Double air intercept",\u51B3\u80DC:"Match point"};function Vr(t){return Br?t:t.split(" \xB7 ").map(e=>dy[e]??e).join(" \xB7 ")}function Vl(t){return t+(Br?" \u6BB5":t===1?" clip":" clips")}function Zp(t,e,n,i){let r=new Set,s=new Map,a=0,o=0,l=null,u=0;function h(v){if(l?.id!==v.pointerId)return;let _=(v.clientX-l.center)/l.travel,y=Math.min(1,Math.max(0,(Math.abs(_)-.14)/.86)),M=y?Math.sign(_)*y*(.65+.35*y):0;u!==M&&(u=M,i.style.setProperty("--turn",u),i.setAttribute("aria-valuenow",Math.round(u*100)))}function f(){l&&(l=null,u=0,i.classList.remove("down"),i.style.removeProperty("--turn"),i.setAttribute("aria-valuenow","0"))}i&&(i.onpointerdown=v=>{if(v.preventDefault(),l||!e()||v.button!==0)return;let{left:_,width:y}=i.getBoundingClientRect();i.setPointerCapture(v.pointerId),l={id:v.pointerId,center:_+y/2,travel:y*.33},i.classList.add("down"),h(v)},i.onpointermove=h,i.onpointerup=i.onpointercancel=i.onlostpointercapture=v=>{l?.id===v.pointerId&&f()});function d(v){(v==="KeyS"||v==="ArrowDown")&&n()&&(o=.067),(v==="Space"||v==="KeyE")&&(a=.17)}function c(v){e()&&(r.add(v),d(v))}function m(v,_){if(r.has(v)||r.has(_))return!0;for(let{dataset:y}of s.values())if(y.key===v||y.key===_)return!0;return!1}for(let v of t){v.onpointerdown=y=>{y.preventDefault(),e()&&(v.setPointerCapture(y.pointerId),s.set(y.pointerId,v),d(v.dataset.key),v.classList.add("down"))};let _=y=>{s.get(y.pointerId)===v&&(s.delete(y.pointerId),[...s.values()].includes(v)||v.classList.remove("down"))};v.onpointerup=v.onpointercancel=v.onlostpointercapture=_}function g(){f(),o=a=0,r.clear();for(let v of s.values())v.classList.remove("down");s.clear()}function x(){return{steer:u||+m("ArrowRight","KeyD")-m("ArrowLeft","KeyA"),gas:m("ArrowUp","KeyW"),brake:m("ArrowDown","KeyS")||o>0,jump:a>0,boost:m("ShiftLeft","ShiftRight")}}function p(v,_,y){o>0&&(o=Math.max(0,o-_),o||(v.brake=m("KeyS","ArrowDown"))),v.jump&&(a=y>5.96?0:Math.max(0,a-_),v.jump=a>0)}return{down:c,up:v=>r.delete(v),clear:g,read:x,advance:p}}var gm=0,Pf=1,xm=2;var Lf=1,vm=2,Fi=3,Si=0,mn=1,Gt=2,gr=0,ur=1,jn=2,Df=3,kf=4,ym=5,Jr=100,_m=101,Mm=102,Sm=103,wm=104,Tm=200,Em=201,Am=202,Cm=203,fc=204,dc=205,bm=206,Rm=207,Im=208,Pm=209,Lm=210,Dm=211,km=212,Um=213,zm=214,Oc=0,Bc=1,Vc=2,Ts=3,Hc=4,Gc=5,Wc=6,Xc=7,Uf=0,Nm=1,Fm=2,xr=0,Om=1,Bm=2,Vm=3,Hm=4,Gm=5,Wm=6,Xm=7;var zf=300,Rs=301,Is=302,qc=303,Yc=304,jo=306,pc=1e3,Zr=1001,mc=1002,zn=1003,qm=1004;var Ko=1005;var wi=1006,Zc=1007;var ts=1008;var Oi=1009,Nf=1010,Ff=1011,ka=1012,$c=1013,ns=1014,Ti=1015,Ua=1016,Jc=1017,jc=1018,za=1020,Of=35902,Bf=35899,Vf=1021,Hf=1022,ci=1023,Aa=1026,Na=1027,Kc=1028,Qc=1029,Gf=1030,eu=1031;var tu=1033,Qo=33776,el=33777,tl=33778,nl=33779,nu=35840,iu=35841,ru=35842,su=35843,au=36196,ou=37492,lu=37496,cu=37808,uu=37809,hu=37810,fu=37811,du=37812,pu=37813,mu=37814,gu=37815,xu=37816,vu=37817,yu=37818,_u=37819,Mu=37820,Su=37821,wu=36492,Tu=36494,Eu=36495,Au=36283,Cu=36284,bu=36285,Ru=36286;var Lo=2300,gc=2301,hc=2302,Af=2400,Cf=2401,bf=2402;var Ym=3200,Zm=3201;var $m=0,Jm=1,vr="",on="srgb",Es="srgb-linear",Do="linear",Tt="srgb";var ws=7680;var Rf=519,jm=512,Km=513,Qm=514,Wf=515,e0=516,t0=517,n0=518,i0=519,xc=35044;var Xf="300 es",Mi=2e3,ko=2001;var hr=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kh=Math.PI/180,vc=180/Math.PI;function $r(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[t&255]+vn[t>>8&255]+vn[t>>16&255]+vn[t>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[n&63|128]+vn[n>>8&255]+"-"+vn[n>>16&255]+vn[n>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function dt(t,e,n){return Math.max(e,Math.min(n,t))}function py(t,e){return(t%e+e)%e}function Qh(t,e,n){return(1-n)*t+n*e}function ki(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Ct(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var je=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fr=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],u=i[r+1],h=i[r+2],f=i[r+3],d=s[a+0],c=s[a+1],m=s[a+2],g=s[a+3];if(o===0){e[n+0]=l,e[n+1]=u,e[n+2]=h,e[n+3]=f;return}if(o===1){e[n+0]=d,e[n+1]=c,e[n+2]=m,e[n+3]=g;return}if(f!==g||l!==d||u!==c||h!==m){let x=1-o,p=l*d+u*c+h*m+f*g,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let M=Math.sqrt(_),A=Math.atan2(M,p*v);x=Math.sin(x*A)/M,o=Math.sin(o*A)/M}let y=o*v;if(l=l*x+d*y,u=u*x+c*y,h=h*x+m*y,f=f*x+g*y,x===1-o){let M=1/Math.sqrt(l*l+u*u+h*h+f*f);l*=M,u*=M,h*=M,f*=M}}e[n]=l,e[n+1]=u,e[n+2]=h,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,a){let o=i[r],l=i[r+1],u=i[r+2],h=i[r+3],f=s[a],d=s[a+1],c=s[a+2],m=s[a+3];return e[n]=o*m+h*f+l*c-u*d,e[n+1]=l*m+h*d+u*f-o*c,e[n+2]=u*m+h*c+o*d-l*f,e[n+3]=h*m-o*f-l*d-u*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),h=o(r/2),f=o(s/2),d=l(i/2),c=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=d*h*f+u*c*m,this._y=u*c*f-d*h*m,this._z=u*h*m+d*c*f,this._w=u*h*f-d*c*m;break;case"YXZ":this._x=d*h*f+u*c*m,this._y=u*c*f-d*h*m,this._z=u*h*m-d*c*f,this._w=u*h*f+d*c*m;break;case"ZXY":this._x=d*h*f-u*c*m,this._y=u*c*f+d*h*m,this._z=u*h*m+d*c*f,this._w=u*h*f-d*c*m;break;case"ZYX":this._x=d*h*f-u*c*m,this._y=u*c*f+d*h*m,this._z=u*h*m-d*c*f,this._w=u*h*f+d*c*m;break;case"YZX":this._x=d*h*f+u*c*m,this._y=u*c*f+d*h*m,this._z=u*h*m-d*c*f,this._w=u*h*f-d*c*m;break;case"XZY":this._x=d*h*f-u*c*m,this._y=u*c*f-d*h*m,this._z=u*h*m+d*c*f,this._w=u*h*f+d*c*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],u=n[2],h=n[6],f=n[10],d=i+o+f;if(d>0){let c=.5/Math.sqrt(d+1);this._w=.25/c,this._x=(h-l)*c,this._y=(s-u)*c,this._z=(a-r)*c}else if(i>o&&i>f){let c=2*Math.sqrt(1+i-o-f);this._w=(h-l)/c,this._x=.25*c,this._y=(r+a)/c,this._z=(s+u)/c}else if(o>f){let c=2*Math.sqrt(1+o-i-f);this._w=(s-u)/c,this._x=(r+a)/c,this._y=.25*c,this._z=(l+h)/c}else{let c=2*Math.sqrt(1+f-i-o);this._w=(a-r)/c,this._x=(s+u)/c,this._y=(l+h)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,u=n._z,h=n._w;return this._x=i*h+a*o+r*u-s*l,this._y=r*h+a*l+s*o-i*u,this._z=s*h+a*u+i*l-r*o,this._w=a*h-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let c=1-n;return this._w=c*a+n*this._w,this._x=c*i+n*this._x,this._y=c*r+n*this._y,this._z=c*s+n*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,o),f=Math.sin((1-n)*h)/u,d=Math.sin(n*h)/u;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion($p.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion($p.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),h=2*(o*n-s*r),f=2*(s*i-a*n);return this.x=n+l*u+a*f-o*h,this.y=i+l*h+o*u-s*f,this.z=r+l*f+s*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this.z=dt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this.z=dt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ef.copy(this).projectOnVector(e),this.sub(ef)}reflect(e){return this.sub(ef.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ef=new G,$p=new fr,rt=class t{constructor(e,n,i,r,s,a,o,l,u){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u)}set(e,n,i,r,s,a,o,l,u){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],h=i[4],f=i[7],d=i[2],c=i[5],m=i[8],g=r[0],x=r[3],p=r[6],v=r[1],_=r[4],y=r[7],M=r[2],A=r[5],w=r[8];return s[0]=a*g+o*v+l*M,s[3]=a*x+o*_+l*A,s[6]=a*p+o*y+l*w,s[1]=u*g+h*v+f*M,s[4]=u*x+h*_+f*A,s[7]=u*p+h*y+f*w,s[2]=d*g+c*v+m*M,s[5]=d*x+c*_+m*A,s[8]=d*p+c*y+m*w,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return n*a*h-n*o*u-i*s*h+i*o*l+r*s*u-r*a*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],f=h*a-o*u,d=o*l-h*s,c=u*s-a*l,m=n*f+i*d+r*c;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=f*g,e[1]=(r*u-h*i)*g,e[2]=(o*i-r*a)*g,e[3]=d*g,e[4]=(h*n-r*l)*g,e[5]=(r*s-o*n)*g,e[6]=c*g,e[7]=(i*l-u*n)*g,e[8]=(a*n-i*s)*g,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){let l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(tf.makeScale(e,n)),this}rotate(e){return this.premultiply(tf.makeRotation(-e)),this}translate(e,n){return this.premultiply(tf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tf=new rt;function qf(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Uo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function r0(){let t=Uo("canvas");return t.style.display="block",t}var Jp={};function Ca(t){t in Jp||(Jp[t]=!0,console.warn(t))}function s0(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var jp=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kp=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function my(){let t={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Tt&&(r.r=cr(r.r),r.g=cr(r.g),r.b=cr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(r.r=Ea(r.r),r.g=Ea(r.g),r.b=Ea(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===vr?Do:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ca("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ca("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Es]:{primaries:e,whitePoint:i,transfer:Do,toXYZ:jp,fromXYZ:Kp,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:jp,fromXYZ:Kp,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),t}var yt=my();function cr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ea(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var la,yc=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{la===void 0&&(la=Uo("canvas")),la.width=e.width,la.height=e.height;let r=la.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=la}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Uo("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=cr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(cr(n[i]/255)*255):n[i]=cr(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gy=0,ba=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gy++}),this.uuid=$r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(nf(r[a].image)):s.push(nf(r[a]))}else s=nf(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function nf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?yc.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xy=0,rf=new G,Rn=class t extends hr{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Zr,r=Zr,s=wi,a=ts,o=ci,l=Oi,u=t.DEFAULT_ANISOTROPY,h=vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xy++}),this.uuid=$r(),this.name="",this.source=new ba(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rf).x}get height(){return this.source.getSize(rf).y}get depth(){return this.source.getSize(rf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pc:e.x=e.x-Math.floor(e.x);break;case Zr:e.x=e.x<0?0:1;break;case mc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pc:e.y=e.y-Math.floor(e.y);break;case Zr:e.y=e.y<0?0:1;break;case mc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=zf;Rn.DEFAULT_ANISOTROPY=1;var qt=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,u=l[0],h=l[4],f=l[8],d=l[1],c=l[5],m=l[9],g=l[2],x=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+g)<.1&&Math.abs(m+x)<.1&&Math.abs(u+c+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(u+1)/2,y=(c+1)/2,M=(p+1)/2,A=(h+d)/4,w=(f+g)/4,R=(m+x)/4;return _>y&&_>M?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=A/i,s=w/i):y>M?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=A/r,s=R/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=w/s,r=R/s),this.set(i,r,s,n),this}let v=Math.sqrt((x-m)*(x-m)+(f-g)*(f-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(x-m)/v,this.y=(f-g)/v,this.z=(d-h)/v,this.w=Math.acos((u+c+p-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this.z=dt(this.z,e.z,n.z),this.w=dt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this.z=dt(this.z,e,n),this.w=dt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_c=class extends hr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new qt(0,0,e,n),this.scissorTest=!1,this.viewport=new qt(0,0,e,n);let r={width:e,height:n,depth:i.depth},s=new Rn(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let n={minFilter:wi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new ba(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends _c{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},zo=class extends Rn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=zn,this.minFilter=zn,this.wrapR=Zr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mc=class extends Rn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=zn,this.minFilter=zn,this.wrapR=Zr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ui=class{constructor(e=new G(1/0,1/0,1/0),n=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(vi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(vi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=vi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(s,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hl.copy(i.boundingBox)),Hl.applyMatrix4(e.matrixWorld),this.union(Hl)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),Gl.subVectors(this.max,wo),ca.subVectors(e.a,wo),ua.subVectors(e.b,wo),ha.subVectors(e.c,wo),Hr.subVectors(ua,ca),Gr.subVectors(ha,ua),ys.subVectors(ca,ha);let n=[0,-Hr.z,Hr.y,0,-Gr.z,Gr.y,0,-ys.z,ys.y,Hr.z,0,-Hr.x,Gr.z,0,-Gr.x,ys.z,0,-ys.x,-Hr.y,Hr.x,0,-Gr.y,Gr.x,0,-ys.y,ys.x,0];return!sf(n,ca,ua,ha,Gl)||(n=[1,0,0,0,1,0,0,0,1],!sf(n,ca,ua,ha,Gl))?!1:(Wl.crossVectors(Hr,Gr),n=[Wl.x,Wl.y,Wl.z],sf(n,ca,ua,ha,Gl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rr=[new G,new G,new G,new G,new G,new G,new G,new G],vi=new G,Hl=new Ui,ca=new G,ua=new G,ha=new G,Hr=new G,Gr=new G,ys=new G,wo=new G,Gl=new G,Wl=new G,_s=new G;function sf(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){_s.fromArray(t,s);let o=r.x*Math.abs(_s.x)+r.y*Math.abs(_s.y)+r.z*Math.abs(_s.z),l=e.dot(_s),u=n.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var vy=new Ui,To=new G,af=new G,zi=class{constructor(e=new G,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):vy.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let n=To.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(To,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(af.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(af)),this.expandByPoint(To.copy(e.center).sub(af))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sr=new G,of=new G,Xl=new G,Wr=new G,lf=new G,ql=new G,cf=new G,Ra=class{constructor(e=new G,n=new G(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=sr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,n),sr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){of.copy(e).add(n).multiplyScalar(.5),Xl.copy(n).sub(e).normalize(),Wr.copy(this.origin).sub(of);let s=e.distanceTo(n)*.5,a=-this.direction.dot(Xl),o=Wr.dot(this.direction),l=-Wr.dot(Xl),u=Wr.lengthSq(),h=Math.abs(1-a*a),f,d,c,m;if(h>0)if(f=a*l-o,d=a*o-l,m=s*h,f>=0)if(d>=-m)if(d<=m){let g=1/h;f*=g,d*=g,c=f*(f+a*d+2*o)+d*(a*f+d+2*l)+u}else d=s,f=Math.max(0,-(a*d+o)),c=-f*f+d*(d+2*l)+u;else d=-s,f=Math.max(0,-(a*d+o)),c=-f*f+d*(d+2*l)+u;else d<=-m?(f=Math.max(0,-(-a*s+o)),d=f>0?-s:Math.min(Math.max(-s,-l),s),c=-f*f+d*(d+2*l)+u):d<=m?(f=0,d=Math.min(Math.max(-s,-l),s),c=d*(d+2*l)+u):(f=Math.max(0,-(a*s+o)),d=f>0?s:Math.min(Math.max(-s,-l),s),c=-f*f+d*(d+2*l)+u);else d=a>0?-s:s,f=Math.max(0,-(a*d+o)),c=-f*f+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(of).addScaledVector(Xl,d),c}intersectSphere(e,n){sr.subVectors(e.center,this.origin);let i=sr.dot(this.direction),r=sr.dot(sr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l,u=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,n,i,r,s){lf.subVectors(n,e),ql.subVectors(i,e),cf.crossVectors(lf,ql);let a=this.direction.dot(cf),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wr.subVectors(this.origin,e);let l=o*this.direction.dot(ql.crossVectors(Wr,ql));if(l<0)return null;let u=o*this.direction.dot(lf.cross(Wr));if(u<0||l+u>a)return null;let h=-o*Wr.dot(cf);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class t{constructor(e,n,i,r,s,a,o,l,u,h,f,d,c,m,g,x){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u,h,f,d,c,m,g,x)}set(e,n,i,r,s,a,o,l,u,h,f,d,c,m,g,x){let p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=u,p[6]=h,p[10]=f,p[14]=d,p[3]=c,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/fa.setFromMatrixColumn(e,0).length(),s=1/fa.setFromMatrixColumn(e,1).length(),a=1/fa.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=a*h,c=a*f,m=o*h,g=o*f;n[0]=l*h,n[4]=-l*f,n[8]=u,n[1]=c+m*u,n[5]=d-g*u,n[9]=-o*l,n[2]=g-d*u,n[6]=m+c*u,n[10]=a*l}else if(e.order==="YXZ"){let d=l*h,c=l*f,m=u*h,g=u*f;n[0]=d+g*o,n[4]=m*o-c,n[8]=a*u,n[1]=a*f,n[5]=a*h,n[9]=-o,n[2]=c*o-m,n[6]=g+d*o,n[10]=a*l}else if(e.order==="ZXY"){let d=l*h,c=l*f,m=u*h,g=u*f;n[0]=d-g*o,n[4]=-a*f,n[8]=m+c*o,n[1]=c+m*o,n[5]=a*h,n[9]=g-d*o,n[2]=-a*u,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let d=a*h,c=a*f,m=o*h,g=o*f;n[0]=l*h,n[4]=m*u-c,n[8]=d*u+g,n[1]=l*f,n[5]=g*u+d,n[9]=c*u-m,n[2]=-u,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let d=a*l,c=a*u,m=o*l,g=o*u;n[0]=l*h,n[4]=g-d*f,n[8]=m*f+c,n[1]=f,n[5]=a*h,n[9]=-o*h,n[2]=-u*h,n[6]=c*f+m,n[10]=d-g*f}else if(e.order==="XZY"){let d=a*l,c=a*u,m=o*l,g=o*u;n[0]=l*h,n[4]=-f,n[8]=u*h,n[1]=d*f+g,n[5]=a*h,n[9]=c*f-m,n[2]=m*f-c,n[6]=o*h,n[10]=g*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yy,e,_y)}lookAt(e,n,i){let r=this.elements;return Yn.subVectors(e,n),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Xr.crossVectors(i,Yn),Xr.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Xr.crossVectors(i,Yn)),Xr.normalize(),Yl.crossVectors(Yn,Xr),r[0]=Xr.x,r[4]=Yl.x,r[8]=Yn.x,r[1]=Xr.y,r[5]=Yl.y,r[9]=Yn.y,r[2]=Xr.z,r[6]=Yl.z,r[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],h=i[1],f=i[5],d=i[9],c=i[13],m=i[2],g=i[6],x=i[10],p=i[14],v=i[3],_=i[7],y=i[11],M=i[15],A=r[0],w=r[4],R=r[8],S=r[12],T=r[1],I=r[5],k=r[9],B=r[13],W=r[2],q=r[6],z=r[10],L=r[14],N=r[3],Q=r[7],re=r[11],ne=r[15];return s[0]=a*A+o*T+l*W+u*N,s[4]=a*w+o*I+l*q+u*Q,s[8]=a*R+o*k+l*z+u*re,s[12]=a*S+o*B+l*L+u*ne,s[1]=h*A+f*T+d*W+c*N,s[5]=h*w+f*I+d*q+c*Q,s[9]=h*R+f*k+d*z+c*re,s[13]=h*S+f*B+d*L+c*ne,s[2]=m*A+g*T+x*W+p*N,s[6]=m*w+g*I+x*q+p*Q,s[10]=m*R+g*k+x*z+p*re,s[14]=m*S+g*B+x*L+p*ne,s[3]=v*A+_*T+y*W+M*N,s[7]=v*w+_*I+y*q+M*Q,s[11]=v*R+_*k+y*z+M*re,s[15]=v*S+_*B+y*L+M*ne,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],f=e[6],d=e[10],c=e[14],m=e[3],g=e[7],x=e[11],p=e[15];return m*(+s*l*f-r*u*f-s*o*d+i*u*d+r*o*c-i*l*c)+g*(+n*l*c-n*u*d+s*a*d-r*a*c+r*u*h-s*l*h)+x*(+n*u*f-n*o*c-s*a*f+i*a*c+s*o*h-i*u*h)+p*(-r*o*h-n*l*f+n*o*d+r*a*f-i*a*d+i*l*h)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],f=e[9],d=e[10],c=e[11],m=e[12],g=e[13],x=e[14],p=e[15],v=f*x*u-g*d*u+g*l*c-o*x*c-f*l*p+o*d*p,_=m*d*u-h*x*u-m*l*c+a*x*c+h*l*p-a*d*p,y=h*g*u-m*f*u+m*o*c-a*g*c-h*o*p+a*f*p,M=m*f*l-h*g*l-m*o*d+a*g*d+h*o*x-a*f*x,A=n*v+i*_+r*y+s*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/A;return e[0]=v*w,e[1]=(g*d*s-f*x*s-g*r*c+i*x*c+f*r*p-i*d*p)*w,e[2]=(o*x*s-g*l*s+g*r*u-i*x*u-o*r*p+i*l*p)*w,e[3]=(f*l*s-o*d*s-f*r*u+i*d*u+o*r*c-i*l*c)*w,e[4]=_*w,e[5]=(h*x*s-m*d*s+m*r*c-n*x*c-h*r*p+n*d*p)*w,e[6]=(m*l*s-a*x*s-m*r*u+n*x*u+a*r*p-n*l*p)*w,e[7]=(a*d*s-h*l*s+h*r*u-n*d*u-a*r*c+n*l*c)*w,e[8]=y*w,e[9]=(m*f*s-h*g*s-m*i*c+n*g*c+h*i*p-n*f*p)*w,e[10]=(a*g*s-m*o*s+m*i*u-n*g*u-a*i*p+n*o*p)*w,e[11]=(h*o*s-a*f*s-h*i*u+n*f*u+a*i*c-n*o*c)*w,e[12]=M*w,e[13]=(h*g*r-m*f*r+m*i*d-n*g*d-h*i*x+n*f*x)*w,e[14]=(m*o*r-a*g*r-m*i*l+n*g*l+a*i*x-n*o*x)*w,e[15]=(a*f*r-h*o*r+h*i*l-n*f*l-a*i*d+n*o*d)*w,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,h=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,h*o+i,h*l-r*a,0,u*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,u=s+s,h=a+a,f=o+o,d=s*u,c=s*h,m=s*f,g=a*h,x=a*f,p=o*f,v=l*u,_=l*h,y=l*f,M=i.x,A=i.y,w=i.z;return r[0]=(1-(g+p))*M,r[1]=(c+y)*M,r[2]=(m-_)*M,r[3]=0,r[4]=(c-y)*A,r[5]=(1-(d+p))*A,r[6]=(x+v)*A,r[7]=0,r[8]=(m+_)*w,r[9]=(x-v)*w,r[10]=(1-(d+g))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,s=fa.set(r[0],r[1],r[2]).length(),a=fa.set(r[4],r[5],r[6]).length(),o=fa.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],yi.copy(this);let u=1/s,h=1/a,f=1/o;return yi.elements[0]*=u,yi.elements[1]*=u,yi.elements[2]*=u,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=f,yi.elements[9]*=f,yi.elements[10]*=f,n.setFromRotationMatrix(yi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=Mi,l=!1){let u=this.elements,h=2*s/(n-e),f=2*s/(i-r),d=(n+e)/(n-e),c=(i+r)/(i-r),m,g;if(l)m=s/(a-s),g=a*s/(a-s);else if(o===Mi)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===ko)m=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=f,u[9]=c,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Mi,l=!1){let u=this.elements,h=2/(n-e),f=2/(i-r),d=-(n+e)/(n-e),c=-(i+r)/(i-r),m,g;if(l)m=1/(a-s),g=a/(a-s);else if(o===Mi)m=-2/(a-s),g=-(a+s)/(a-s);else if(o===ko)m=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=f,u[9]=0,u[13]=c,u[2]=0,u[6]=0,u[10]=m,u[14]=g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},fa=new G,yi=new bt,yy=new G(0,0,0),_y=new G(1,1,1),Xr=new G,Yl=new G,Yn=new G,Qp=new bt,em=new fr,Ni=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],h=r[9],f=r[2],d=r[6],c=r[10];switch(n){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,c),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,c),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,c),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,c));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,c),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Qp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qp,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return em.setFromEuler(this),this.setFromQuaternion(em,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var No=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},My=0,tm=new G,da=new fr,ar=new bt,Zl=new G,Eo=new G,Sy=new G,wy=new fr,nm=new G(1,0,0),im=new G(0,1,0),rm=new G(0,0,1),sm={type:"added"},Ty={type:"removed"},pa={type:"childadded",child:null},uf={type:"childremoved",child:null},In=class t extends hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new G,n=new Ni,i=new fr,r=new G(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new rt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new No,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return da.setFromAxisAngle(e,n),this.quaternion.multiply(da),this}rotateOnWorldAxis(e,n){return da.setFromAxisAngle(e,n),this.quaternion.premultiply(da),this}rotateX(e){return this.rotateOnAxis(nm,e)}rotateY(e){return this.rotateOnAxis(im,e)}rotateZ(e){return this.rotateOnAxis(rm,e)}translateOnAxis(e,n){return tm.copy(e).applyQuaternion(this.quaternion),this.position.add(tm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(nm,e)}translateY(e){return this.translateOnAxis(im,e)}translateZ(e){return this.translateOnAxis(rm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ar.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Zl.copy(e):Zl.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ar.lookAt(Eo,Zl,this.up):ar.lookAt(Zl,Eo,this.up),this.quaternion.setFromRotationMatrix(ar),r&&(ar.extractRotation(r.matrixWorld),da.setFromRotationMatrix(ar),this.quaternion.premultiply(da.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sm),pa.child=e,this.dispatchEvent(pa),pa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Ty),uf.child=e,this.dispatchEvent(uf),uf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ar.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ar.multiply(e.parent.matrixWorld)),e.applyMatrix4(ar),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sm),pa.child=e,this.dispatchEvent(pa),pa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,e,Sy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,wy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let f=l[u];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),c=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),c.length>0&&(i.animations=c),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};In.DEFAULT_UP=new G(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new G,or=new G,hf=new G,lr=new G,ma=new G,ga=new G,am=new G,ff=new G,df=new G,pf=new G,mf=new qt,gf=new qt,xf=new qt,oi=class t{constructor(e=new G,n=new G,i=new G){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),_i.subVectors(e,n),r.cross(_i);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){_i.subVectors(r,n),or.subVectors(i,n),hf.subVectors(e,n);let a=_i.dot(_i),o=_i.dot(or),l=_i.dot(hf),u=or.dot(or),h=or.dot(hf),f=a*u-o*o;if(f===0)return s.set(0,0,0),null;let d=1/f,c=(u*l-o*h)*d,m=(a*h-o*l)*d;return s.set(1-c-m,m,c)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,lr)===null?!1:lr.x>=0&&lr.y>=0&&lr.x+lr.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,lr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,lr.x),l.addScaledVector(a,lr.y),l.addScaledVector(o,lr.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return mf.setScalar(0),gf.setScalar(0),xf.setScalar(0),mf.fromBufferAttribute(e,n),gf.fromBufferAttribute(e,i),xf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(mf,s.x),a.addScaledVector(gf,s.y),a.addScaledVector(xf,s.z),a}static isFrontFacing(e,n,i,r){return _i.subVectors(i,n),or.subVectors(e,n),_i.cross(or).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),or.subVectors(this.a,this.b),_i.cross(or).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,a,o;ma.subVectors(r,i),ga.subVectors(s,i),ff.subVectors(e,i);let l=ma.dot(ff),u=ga.dot(ff);if(l<=0&&u<=0)return n.copy(i);df.subVectors(e,r);let h=ma.dot(df),f=ga.dot(df);if(h>=0&&f<=h)return n.copy(r);let d=l*f-h*u;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),n.copy(i).addScaledVector(ma,a);pf.subVectors(e,s);let c=ma.dot(pf),m=ga.dot(pf);if(m>=0&&c<=m)return n.copy(s);let g=c*u-l*m;if(g<=0&&u>=0&&m<=0)return o=u/(u-m),n.copy(i).addScaledVector(ga,o);let x=h*m-c*f;if(x<=0&&f-h>=0&&c-m>=0)return am.subVectors(s,r),o=(f-h)/(f-h+(c-m)),n.copy(r).addScaledVector(am,o);let p=1/(x+g+d);return a=g*p,o=d*p,n.copy(i).addScaledVector(ma,a).addScaledVector(ga,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},a0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qr={h:0,s:0,l:0},$l={h:0,s:0,l:0};function vf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var nt=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=yt.workingColorSpace){return this.r=e,this.g=n,this.b=i,yt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=yt.workingColorSpace){if(e=py(e,1),n=dt(n,0,1),i=dt(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=vf(a,s,e+1/3),this.g=vf(a,s,e),this.b=vf(a,s,e-1/3)}return yt.colorSpaceToWorking(this,r),this}setStyle(e,n=on){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=on){let i=a0[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=Ea(e.r),this.g=Ea(e.g),this.b=Ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return yt.workingToColorSpace(yn.copy(this),e),Math.round(dt(yn.r*255,0,255))*65536+Math.round(dt(yn.g*255,0,255))*256+Math.round(dt(yn.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=yt.workingColorSpace){yt.workingToColorSpace(yn.copy(this),n);let i=yn.r,r=yn.g,s=yn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let f=a-o;switch(u=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,n=yt.workingColorSpace){return yt.workingToColorSpace(yn.copy(this),n),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=on){yt.workingToColorSpace(yn.copy(this),e);let n=yn.r,i=yn.g,r=yn.b;return e!==on?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(qr),this.setHSL(qr.h+e,qr.s+n,qr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(qr),e.getHSL($l);let i=Qh(qr.h,$l.h,n),r=Qh(qr.s,$l.s,n),s=Qh(qr.l,$l.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new nt;nt.NAMES=a0;var Ey=0,jr=class extends hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=$r(),this.name="",this.type="Material",this.blending=ur,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=dc,this.blendEquation=Jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(i.blending=this.blending),this.side!==Si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fc&&(i.blendSrc=this.blendSrc),this.blendDst!==dc&&(i.blendDst=this.blendDst),this.blendEquation!==Jr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dr=class extends jr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Jt=new G,Jl=new je,Ay=0,jt=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ay++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=xc,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Jl.fromBufferAttribute(this,n),Jl.applyMatrix3(e),this.setXY(n,Jl.x,Jl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyMatrix3(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyMatrix4(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyNormalMatrix(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.transformDirection(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=ki(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Ct(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=ki(n,this.array)),n}setX(e,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=ki(n,this.array)),n}setY(e,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=ki(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=ki(n,this.array)),n}setW(e,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Ct(n,this.array),i=Ct(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Ct(n,this.array),i=Ct(i,this.array),r=Ct(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Ct(n,this.array),i=Ct(i,this.array),r=Ct(r,this.array),s=Ct(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xc&&(e.usage=this.usage),e}};var Fo=class extends jt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Oo=class extends jt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Ft=class extends jt{constructor(e,n,i){super(new Float32Array(e),n,i)}},Cy=0,ai=new bt,yf=new In,xa=new G,Zn=new Ui,Ao=new Ui,an=new G,Yt=class t extends hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qf(e)?Oo:Fo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new rt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,n,i){return ai.makeTranslation(e,n,i),this.applyMatrix4(ai),this}scale(e,n,i){return ai.makeScale(e,n,i),this.applyMatrix4(ai),this}lookAt(e){return yf.lookAt(e),yf.updateMatrix(),this.applyMatrix4(yf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xa).negate(),this.translate(xa.x,xa.y,xa.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){let o=n[s];Ao.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Zn.min,Ao.min),Zn.expandByPoint(an),an.addVectors(Zn.max,Ao.max),Zn.expandByPoint(an)):(Zn.expandByPoint(Ao.min),Zn.expandByPoint(Ao.max))}Zn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)an.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(an));if(n)for(let s=0,a=n.length;s<a;s++){let o=n[s],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)an.fromBufferAttribute(o,u),l&&(xa.fromBufferAttribute(e,u),an.add(xa)),r=Math.max(r,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new G,l[R]=new G;let u=new G,h=new G,f=new G,d=new je,c=new je,m=new je,g=new G,x=new G;function p(R,S,T){u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,T),d.fromBufferAttribute(s,R),c.fromBufferAttribute(s,S),m.fromBufferAttribute(s,T),h.sub(u),f.sub(u),c.sub(d),m.sub(d);let I=1/(c.x*m.y-m.x*c.y);isFinite(I)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(f,-c.y).multiplyScalar(I),x.copy(f).multiplyScalar(c.x).addScaledVector(h,-m.x).multiplyScalar(I),o[R].add(g),o[S].add(g),o[T].add(g),l[R].add(x),l[S].add(x),l[T].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,S=v.length;R<S;++R){let T=v[R],I=T.start,k=T.count;for(let B=I,W=I+k;B<W;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let _=new G,y=new G,M=new G,A=new G;function w(R){M.fromBufferAttribute(r,R),A.copy(M);let S=o[R];_.copy(S),_.sub(M.multiplyScalar(M.dot(S))).normalize(),y.crossVectors(A,S);let I=y.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,I)}for(let R=0,S=v.length;R<S;++R){let T=v[R],I=T.start,k=T.count;for(let B=I,W=I+k;B<W;B+=3)w(e.getX(B+0)),w(e.getX(B+1)),w(e.getX(B+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,c=i.count;d<c;d++)i.setXYZ(d,0,0,0);let r=new G,s=new G,a=new G,o=new G,l=new G,u=new G,h=new G,f=new G;if(e)for(let d=0,c=e.count;d<c;d+=3){let m=e.getX(d+0),g=e.getX(d+1),x=e.getX(d+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,g),a.fromBufferAttribute(n,x),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),u.fromBufferAttribute(i,x),o.add(h),l.add(h),u.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(x,u.x,u.y,u.z)}else for(let d=0,c=n.count;d<c;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)an.fromBufferAttribute(e,n),an.normalize(),e.setXYZ(n,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,f=o.normalized,d=new u.constructor(l.length*h),c=0,m=0;for(let g=0,x=l.length;g<x;g++){o.isInterleavedBufferAttribute?c=l[g]*o.data.stride+o.offset:c=l[g]*h;for(let p=0;p<h;p++)d[m++]=u[c++]}return new jt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],u=e(l,i);n.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let h=0,f=u.length;h<f;h++){let d=u[h],c=e(d,i);l.push(c)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let f=0,d=u.length;f<d;f++){let c=u[f];h.push(c.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let u in r){let h=r[u];this.setAttribute(u,h.clone(n))}let s=e.morphAttributes;for(let u in s){let h=[],f=s[u];for(let d=0,c=f.length;d<c;d++)h.push(f[d].clone(n));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let f=a[u];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},om=new bt,Ms=new Ra,jl=new zi,lm=new G,Kl=new G,Ql=new G,ec=new G,_f=new G,tc=new G,cm=new G,nc=new G,Kt=class extends In{constructor(e=new Yt,n=new dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){tc.set(0,0,0);for(let l=0,u=s.length;l<u;l++){let h=o[l],f=s[l];h!==0&&(_f.fromBufferAttribute(f,e),a?tc.addScaledVector(_f,h):tc.addScaledVector(_f.sub(n),h))}n.add(tc)}return n}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jl.copy(i.boundingSphere),jl.applyMatrix4(s),Ms.copy(e.ray).recast(e.near),!(jl.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(jl,lm)===null||Ms.origin.distanceToSquared(lm)>(e.far-e.near)**2))&&(om.copy(s).invert(),Ms.copy(e.ray).applyMatrix4(om),!(i.boundingBox!==null&&Ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Ms)))}_computeIntersections(e,n,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,c=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let x=d[m],p=a[x.materialIndex],v=Math.max(x.start,c.start),_=Math.min(o.count,Math.min(x.start+x.count,c.start+c.count));for(let y=v,M=_;y<M;y+=3){let A=o.getX(y),w=o.getX(y+1),R=o.getX(y+2);r=ic(this,p,e,i,u,h,f,A,w,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=x.materialIndex,n.push(r))}}else{let m=Math.max(0,c.start),g=Math.min(o.count,c.start+c.count);for(let x=m,p=g;x<p;x+=3){let v=o.getX(x),_=o.getX(x+1),y=o.getX(x+2);r=ic(this,a,e,i,u,h,f,v,_,y),r&&(r.faceIndex=Math.floor(x/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let x=d[m],p=a[x.materialIndex],v=Math.max(x.start,c.start),_=Math.min(l.count,Math.min(x.start+x.count,c.start+c.count));for(let y=v,M=_;y<M;y+=3){let A=y,w=y+1,R=y+2;r=ic(this,p,e,i,u,h,f,A,w,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=x.materialIndex,n.push(r))}}else{let m=Math.max(0,c.start),g=Math.min(l.count,c.start+c.count);for(let x=m,p=g;x<p;x+=3){let v=x,_=x+1,y=x+2;r=ic(this,a,e,i,u,h,f,v,_,y),r&&(r.faceIndex=Math.floor(x/3),n.push(r))}}}};function by(t,e,n,i,r,s,a,o){let l;if(e.side===mn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Si,o),l===null)return null;nc.copy(o),nc.applyMatrix4(t.matrixWorld);let u=n.ray.origin.distanceTo(nc);return u<n.near||u>n.far?null:{distance:u,point:nc.clone(),object:t}}function ic(t,e,n,i,r,s,a,o,l,u){t.getVertexPosition(o,Kl),t.getVertexPosition(l,Ql),t.getVertexPosition(u,ec);let h=by(t,e,n,i,Kl,Ql,ec,cm);if(h){let f=new G;oi.getBarycoord(cm,Kl,Ql,ec,f),r&&(h.uv=oi.getInterpolatedAttribute(r,o,l,u,f,new je)),s&&(h.uv1=oi.getInterpolatedAttribute(s,o,l,u,f,new je)),a&&(h.normal=oi.getInterpolatedAttribute(a,o,l,u,f,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new G,materialIndex:0};oi.getNormal(Kl,Ql,ec,d.normal),h.face=d,h.barycoord=f}return h}var Ia=class t extends Yt{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],u=[],h=[],f=[],d=0,c=0;m("z","y","x",-1,-1,i,n,e,a,s,0),m("z","y","x",1,-1,i,n,-e,a,s,1),m("x","z","y",1,1,e,i,n,r,a,2),m("x","z","y",1,-1,e,i,-n,r,a,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(f,2));function m(g,x,p,v,_,y,M,A,w,R,S){let T=y/w,I=M/R,k=y/2,B=M/2,W=A/2,q=w+1,z=R+1,L=0,N=0,Q=new G;for(let re=0;re<z;re++){let ne=re*I-B;for(let pe=0;pe<q;pe++){let Ue=pe*T-k;Q[g]=Ue*v,Q[x]=ne*_,Q[p]=W,u.push(Q.x,Q.y,Q.z),Q[g]=0,Q[x]=0,Q[p]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(pe/w),f.push(1-re/R),L+=1}}for(let re=0;re<R;re++)for(let ne=0;ne<w;ne++){let pe=d+ne+q*re,Ue=d+ne+q*(re+1),ve=d+(ne+1)+q*(re+1),ce=d+(ne+1)+q*re;l.push(pe,Ue,ce),l.push(Ue,ve,ce),N+=6}o.addGroup(c,N,S),c+=N,d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ps(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Mn(t){let e={};for(let n=0;n<t.length;n++){let i=Ps(t[n]);for(let r in i)e[r]=i[r]}return e}function Ry(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Yf(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var o0={clone:Ps,merge:Mn},Iy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Py=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends jr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Iy,this.fragmentShader=Py,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=Ry(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Bo=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yr=new G,um=new je,hm=new je,ln=class extends Bo{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=vc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vc*2*Math.atan(Math.tan(Kh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yr.x,Yr.y).multiplyScalar(-e/Yr.z),Yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yr.x,Yr.y).multiplyScalar(-e/Yr.z)}getViewSize(e,n){return this.getViewBounds(e,um,hm),n.subVectors(hm,um)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Kh*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},va=-90,ya=1,Sc=class extends In{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ln(va,ya,e,n);r.layers=this.layers,this.add(r);let s=new ln(va,ya,e,n);s.layers=this.layers,this.add(s);let a=new ln(va,ya,e,n);a.layers=this.layers,this.add(a);let o=new ln(va,ya,e,n);o.layers=this.layers,this.add(o);let l=new ln(va,ya,e,n);l.layers=this.layers,this.add(l);let u=new ln(va,ya,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(let u of n)this.remove(u);if(e===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,u,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,u),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(n,h),e.setRenderTarget(f,d,c),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Vo=class extends Rn{constructor(e=[],n=Rs,i,r,s,a,o,l,u,h){super(e,n,i,r,s,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wc=class extends li{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Vo(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ia(5,5,5),s=new pn({name:"CubemapFromEquirect",uniforms:Ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:gr});s.uniforms.tEquirect.value=n;let a=new Kt(r,s),o=n.minFilter;return n.minFilter===ts&&(n.minFilter=wi),new Sc(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}},_n=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ly={type:"move"},Pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let g of e.hand.values()){let x=n.getJointPose(g,i),p=this._getHandJoint(u,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],d=h.position.distanceTo(f.position),c=.02,m=.005;u.inputState.pinching&&d>c+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=c-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ly)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new _n;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}};var As=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},La=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=xc,this.updateRanges=[],this.version=0,this.uuid=$r()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$r()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$r()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new G,Cs=class t{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)bn.fromBufferAttribute(this,n),bn.applyMatrix4(e),this.setXYZ(n,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)bn.fromBufferAttribute(this,n),bn.applyNormalMatrix(e),this.setXYZ(n,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)bn.fromBufferAttribute(this,n),bn.transformDirection(e),this.setXYZ(n,bn.x,bn.y,bn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=ki(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Ct(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=Ct(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=Ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=Ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=Ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=ki(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=ki(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=ki(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=ki(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=Ct(n,this.array),i=Ct(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=Ct(n,this.array),i=Ct(i,this.array),r=Ct(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=Ct(n,this.array),i=Ct(i,this.array),r=Ct(r,this.array),s=Ct(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new jt(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},pr=class extends jr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_a,Co=new G,Ma=new G,Sa=new G,wa=new je,bo=new je,l0=new bt,rc=new G,Ro=new G,sc=new G,fm=new je,Mf=new je,dm=new je,Kr=class extends In{constructor(e=new pr){if(super(),this.isSprite=!0,this.type="Sprite",_a===void 0){_a=new Yt;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new La(n,5);_a.setIndex([0,1,2,0,2,3]),_a.setAttribute("position",new Cs(i,3,0,!1)),_a.setAttribute("uv",new Cs(i,2,3,!1))}this.geometry=_a,this.material=e,this.center=new je(.5,.5),this.count=1}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ma.setFromMatrixScale(this.matrixWorld),l0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Sa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ma.multiplyScalar(-Sa.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;ac(rc.set(-.5,-.5,0),Sa,a,Ma,r,s),ac(Ro.set(.5,-.5,0),Sa,a,Ma,r,s),ac(sc.set(.5,.5,0),Sa,a,Ma,r,s),fm.set(0,0),Mf.set(1,0),dm.set(1,1);let o=e.ray.intersectTriangle(rc,Ro,sc,!1,Co);if(o===null&&(ac(Ro.set(-.5,.5,0),Sa,a,Ma,r,s),Mf.set(0,1),o=e.ray.intersectTriangle(rc,sc,Ro,!1,Co),o===null))return;let l=e.ray.origin.distanceTo(Co);l<e.near||l>e.far||n.push({distance:l,point:Co.clone(),uv:oi.getInterpolation(Co,rc,Ro,sc,fm,Mf,dm,new je),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ac(t,e,n,i,r,s){wa.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(bo.x=s*wa.x-r*wa.y,bo.y=r*wa.x+s*wa.y):bo.copy(wa),t.copy(e),t.x+=bo.x,t.y+=bo.y,t.applyMatrix4(l0)}var Tc=class extends Rn{constructor(e=null,n=1,i=1,r,s,a,o,l,u=zn,h=zn,f,d){super(null,a,o,l,u,h,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ho=class extends jt{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ta=new bt,pm=new bt,oc=[],mm=new Ui,Dy=new bt,Io=new Kt,Po=new zi,Go=class extends Kt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Ho(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Dy)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ta),mm.copy(e.boundingBox).applyMatrix4(Ta),this.boundingBox.union(mm)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ta),Po.copy(e.boundingSphere).applyMatrix4(Ta),this.boundingSphere.union(Po)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){let i=this.matrixWorld,r=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(i),e.ray.intersectsSphere(Po)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ta),pm.multiplyMatrices(i,Ta),Io.matrixWorld=pm,Io.raycast(e,oc);for(let a=0,o=oc.length;a<o;a++){let l=oc[a];l.instanceId=s,l.object=this,n.push(l)}oc.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Ho(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Tc(new Float32Array(r*this.count),r,this.count,Kc,Ti));let s=this.morphTexture.source.data.data,a=0;for(let u=0;u<i.length;u++)a+=i[u];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sf=new G,ky=new G,Uy=new rt,Di=class{constructor(e=new G(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=Sf.subVectors(i,n).cross(ky.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(Sf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||Uy.getNormalMatrix(e),r=this.coplanarPoint(Sf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ss=new zi,zy=new je(.5,.5),lc=new G,Wo=class{constructor(e=new Di,n=new Di,i=new Di,r=new Di,s=new Di,a=new Di){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Mi,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],u=s[3],h=s[4],f=s[5],d=s[6],c=s[7],m=s[8],g=s[9],x=s[10],p=s[11],v=s[12],_=s[13],y=s[14],M=s[15];if(r[0].setComponents(u-a,c-h,p-m,M-v).normalize(),r[1].setComponents(u+a,c+h,p+m,M+v).normalize(),r[2].setComponents(u+o,c+f,p+g,M+_).normalize(),r[3].setComponents(u-o,c-f,p-g,M-_).normalize(),i)r[4].setComponents(l,d,x,y).normalize(),r[5].setComponents(u-l,c-d,p-x,M-y).normalize();else if(r[4].setComponents(u-l,c-d,p-x,M-y).normalize(),n===Mi)r[5].setComponents(u+l,c+d,p+x,M+y).normalize();else if(n===ko)r[5].setComponents(l,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);let n=zy.distanceTo(e.center);return Ss.radius=.7071067811865476+n,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(lc.x=r.normal.x>0?e.max.x:e.min.x,lc.y=r.normal.y>0?e.max.y:e.min.y,lc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(lc)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var mr=class extends Rn{constructor(e,n,i,r,s,a,o,l,u){super(e,n,i,r,s,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xo=class extends Rn{constructor(e,n,i=ns,r,s,a,o=zn,l=zn,u,h=Aa,f=1){if(h!==Aa&&h!==Na)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:n,depth:f};super(d,r,s,a,o,l,h,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ba(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},qo=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ec=class t extends Yt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};let s=[],a=[];o(r),u(i),h(),this.setAttribute("position",new Ft(s,3)),this.setAttribute("normal",new Ft(s.slice(),3)),this.setAttribute("uv",new Ft(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new G,y=new G,M=new G;for(let A=0;A<n.length;A+=3)c(n[A+0],_),c(n[A+1],y),c(n[A+2],M),l(_,y,M,v)}function l(v,_,y,M){let A=M+1,w=[];for(let R=0;R<=A;R++){w[R]=[];let S=v.clone().lerp(y,R/A),T=_.clone().lerp(y,R/A),I=A-R;for(let k=0;k<=I;k++)k===0&&R===A?w[R][k]=S:w[R][k]=S.clone().lerp(T,k/I)}for(let R=0;R<A;R++)for(let S=0;S<2*(A-R)-1;S++){let T=Math.floor(S/2);S%2===0?(d(w[R][T+1]),d(w[R+1][T]),d(w[R][T])):(d(w[R][T+1]),d(w[R+1][T+1]),d(w[R+1][T]))}}function u(v){let _=new G;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(v),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function h(){let v=new G;for(let _=0;_<s.length;_+=3){v.x=s[_+0],v.y=s[_+1],v.z=s[_+2];let y=x(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;a.push(y,1-M)}m(),f()}function f(){for(let v=0;v<a.length;v+=6){let _=a[v+0],y=a[v+2],M=a[v+4],A=Math.max(_,y,M),w=Math.min(_,y,M);A>.9&&w<.1&&(_<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),M<.2&&(a[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function c(v,_){let y=v*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function m(){let v=new G,_=new G,y=new G,M=new G,A=new je,w=new je,R=new je;for(let S=0,T=0;S<s.length;S+=9,T+=6){v.set(s[S+0],s[S+1],s[S+2]),_.set(s[S+3],s[S+4],s[S+5]),y.set(s[S+6],s[S+7],s[S+8]),A.set(a[T+0],a[T+1]),w.set(a[T+2],a[T+3]),R.set(a[T+4],a[T+5]),M.copy(v).add(_).add(y).divideScalar(3);let I=x(M);g(A,T+0,v,I),g(w,T+2,_,I),g(R,T+4,y,I)}}function g(v,_,y,M){M<0&&v.x===1&&(a[_]=v.x-1),y.x===0&&y.z===0&&(a[_]=M/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var Ac=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),r=0,s=i.length,a;n?a=n:a=e*i[s-1];let o=0,l=s-1,u;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),u=i[r]-a,u<0)o=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],d=i[r+1]-h,c=(a-h)/d;return(r+c)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new je:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new G,r=[],s=[],a=[],o=new G,l=new bt;for(let c=0;c<=e;c++){let m=c/e;r[c]=this.getTangentAt(m,new G)}s[0]=new G,a[0]=new G;let u=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=u&&(u=h,i.set(1,0,0)),f<=u&&(u=f,i.set(0,1,0)),d<=u&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let c=1;c<=e;c++){if(s[c]=s[c-1].clone(),a[c]=a[c-1].clone(),o.crossVectors(r[c-1],r[c]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(dt(r[c-1].dot(r[c]),-1,1));s[c].applyMatrix4(l.makeRotationAxis(o,m))}a[c].crossVectors(r[c],s[c])}if(n===!0){let c=Math.acos(dt(s[0].dot(s[e]),-1,1));c/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(c=-c);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],c*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Zf(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,u){r(a,o,u*(o-s),u*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,u,h,f){let d=(a-s)/u-(o-s)/(u+h)+(o-a)/h,c=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,c*=h,r(a,o,d,c)},calc:function(s){let a=s*s,o=a*s;return t+e*s+n*a+i*o}}}var cc=new G,wf=new Zf,Tf=new Zf,Ef=new Zf,Yo=class extends Ac{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new G){let i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let u,h;this.closed||o>0?u=r[(o-1)%s]:(cc.subVectors(r[0],r[1]).add(r[0]),u=cc);let f=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(cc.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=cc),this.curveType==="centripetal"||this.curveType==="chordal"){let c=this.curveType==="chordal"?.5:.25,m=Math.pow(u.distanceToSquared(f),c),g=Math.pow(f.distanceToSquared(d),c),x=Math.pow(d.distanceToSquared(h),c);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),wf.initNonuniformCatmullRom(u.x,f.x,d.x,h.x,m,g,x),Tf.initNonuniformCatmullRom(u.y,f.y,d.y,h.y,m,g,x),Ef.initNonuniformCatmullRom(u.z,f.z,d.z,h.z,m,g,x)}else this.curveType==="catmullrom"&&(wf.initCatmullRom(u.x,f.x,d.x,h.x,this.tension),Tf.initCatmullRom(u.y,f.y,d.y,h.y,this.tension),Ef.initCatmullRom(u.z,f.z,d.z,h.z,this.tension));return i.set(wf.calc(l),Tf.calc(l),Ef.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new G().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Zo=class t extends Ec{constructor(e=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},$n=class t extends Yt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),u=o+1,h=l+1,f=e/o,d=n/l,c=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let v=p*d-a;for(let _=0;_<u;_++){let y=_*f-s;m.push(y,-v,0),g.push(0,0,1),x.push(_/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let _=v+u*p,y=v+u*(p+1),M=v+1+u*(p+1),A=v+1+u*p;c.push(_,y,A),c.push(y,M,A)}this.setIndex(c),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(g,3)),this.setAttribute("uv",new Ft(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var $o=class t extends Yt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),u=0,h=[],f=new G,d=new G,c=[],m=[],g=[],x=[];for(let p=0;p<=i;p++){let v=[],_=p/i,y=0;p===0&&a===0?y=.5/n:p===i&&l===Math.PI&&(y=-.5/n);for(let M=0;M<=n;M++){let A=M/n;f.x=-e*Math.cos(r+A*s)*Math.sin(a+_*o),f.y=e*Math.cos(a+_*o),f.z=e*Math.sin(r+A*s)*Math.sin(a+_*o),m.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),x.push(A+y,1-_),v.push(u++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<n;v++){let _=h[p][v+1],y=h[p][v],M=h[p+1][v],A=h[p+1][v+1];(p!==0||a>0)&&c.push(_,y,A),(p!==i-1||l<Math.PI)&&c.push(y,M,A)}this.setIndex(c),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(g,3)),this.setAttribute("uv",new Ft(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cc=class extends jr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ym,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bc=class extends jr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function uc(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Ny(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var bs=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],e<r)break e}a=n.length;break t}if(!(e>=s)){let o=n[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rc=class extends bs{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Af,endingEnd:Af}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cf:s=e,o=2*n-i;break;case bf:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cf:a=e,l=2*i-n;break;case bf:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=n}let u=(i-n)*.5,h=this.valueSize;this._weightPrev=u/(n-o),this._weightNext=u/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,c=this._weightNext,m=(i-n)/(r-n),g=m*m,x=g*m,p=-d*x+2*d*g-d*m,v=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*m+1,_=(-1-c)*x+(1.5+c)*g+.5*m,y=c*x-c*g;for(let M=0;M!==o;++M)s[M]=p*a[h+M]+v*a[u+M]+_*a[l+M]+y*a[f+M];return s}},Ic=class extends bs{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(i-n)/(r-n),f=1-h;for(let d=0;d!==o;++d)s[d]=a[u+d]*f+a[l+d]*h;return s}},Pc=class extends bs{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Jn=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=uc(n,this.TimeBufferType),this.values=uc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:uc(e.times,Array),values:uc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Lo:n=this.InterpolantFactoryMethodDiscrete;break;case gc:n=this.InterpolantFactoryMethodLinear;break;case hc:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return gc;case this.InterpolantFactoryMethodSmooth:return hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Ny(r))for(let o=0,l=r.length;o!==l;++o){let u=r[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===hc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(r)l=!0;else{let f=o*i,d=f-i,c=f+i;for(let m=0;m!==i;++m){let g=n[f+m];if(g!==n[d+m]||g!==n[c+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,d=a*i;for(let c=0;c!==i;++c)n[d+c]=n[f+c]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,u=0;u!==i;++u)n[l+u]=n[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,r}};Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=gc;var Qr=class extends Jn{constructor(e,n,i){super(e,n,i)}};Qr.prototype.ValueTypeName="bool";Qr.prototype.ValueBufferType=Array;Qr.prototype.DefaultInterpolation=Lo;Qr.prototype.InterpolantFactoryMethodLinear=void 0;Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Jn{constructor(e,n,i,r){super(e,n,i,r)}};Lc.prototype.ValueTypeName="color";var Dc=class extends Jn{constructor(e,n,i,r){super(e,n,i,r)}};Dc.prototype.ValueTypeName="number";var kc=class extends bs{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),u=e*o;for(let h=u+o;u!==h;u+=4)fr.slerpFlat(s,0,a,u-o,a,u,l);return s}},Jo=class extends Jn{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}};Jo.prototype.ValueTypeName="quaternion";Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Jn{constructor(e,n,i){super(e,n,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Lo;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends Jn{constructor(e,n,i,r){super(e,n,i,r)}};Uc.prototype.ValueTypeName="vector";var zc=class{constructor(e,n,i){let r=this,s=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return u.push(h,f),this},this.removeHandler=function(h){let f=u.indexOf(h);return f!==-1&&u.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=u.length;f<d;f+=2){let c=u[f],m=u[f+1];if(c.global&&(c.lastIndex=0),c.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},c0=new zc,Nc=class{constructor(e){this.manager=e!==void 0?e:c0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Da=class extends Bo{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var Fc=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var $f="\\[\\]\\.:\\/",Fy=new RegExp("["+$f+"]","g"),Jf="[^"+$f+"]",Oy="[^"+$f.replace("\\.","")+"]",By=/((?:WC+[\/:])*)/.source.replace("WC",Jf),Vy=/(WCOD+)?/.source.replace("WCOD",Oy),Hy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jf),Gy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jf),Wy=new RegExp("^"+By+Vy+Hy+Gy+"$"),Xy=["material","materials","bones","map"],If=class{constructor(e,n,i){let r=i||Nt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Nt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fy,"")}static parseTrackName(e){let n=Wy.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Xy.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[r];if(a===void 0){let u=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=If;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ME=new Float32Array(1);function jf(t,e,n,i){let r=qy(i);switch(n){case Vf:return t*e;case Kc:return t*e/r.components*r.byteLength;case Qc:return t*e/r.components*r.byteLength;case Gf:return t*e*2/r.components*r.byteLength;case eu:return t*e*2/r.components*r.byteLength;case Hf:return t*e*3/r.components*r.byteLength;case ci:return t*e*4/r.components*r.byteLength;case tu:return t*e*4/r.components*r.byteLength;case Qo:case el:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case tl:case nl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case iu:case su:return Math.max(t,16)*Math.max(e,8)/4;case nu:case ru:return Math.max(t,8)*Math.max(e,8)/2;case au:case ou:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case lu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case cu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case uu:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case hu:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case fu:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case du:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case pu:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case mu:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case gu:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case xu:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case vu:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case yu:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case _u:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Mu:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Su:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case wu:case Tu:case Eu:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Au:case Cu:return Math.ceil(t/4)*Math.ceil(e/4)*8;case bu:case Ru:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function qy(t){switch(t){case Oi:case Nf:return{byteLength:1,components:1};case ka:case Ff:case Ua:return{byteLength:2,components:1};case Jc:case jc:return{byteLength:2,components:4};case ns:case $c:case Ti:return{byteLength:4,components:1};case Of:case Bf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function D0(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Zy(t){let e=new WeakMap;function n(o,l){let u=o.array,h=o.usage,f=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,h),o.onUploadCallback();let c;if(u instanceof Float32Array)c=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)c=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?c=t.HALF_FLOAT:c=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)c=t.SHORT;else if(u instanceof Uint32Array)c=t.UNSIGNED_INT;else if(u instanceof Int32Array)c=t.INT;else if(u instanceof Int8Array)c=t.BYTE;else if(u instanceof Uint8Array)c=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)c=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:c,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,u){let h=l.array,f=l.updateRanges;if(t.bindBuffer(u,o),f.length===0)t.bufferSubData(u,0,h);else{f.sort((c,m)=>c.start-m.start);let d=0;for(let c=1;c<f.length;c++){let m=f[d],g=f[c];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,f[d]=g)}f.length=d+1;for(let c=0,m=f.length;c<m;c++){let g=f[c];t.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,n(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:r,remove:s,update:a}}var $y=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jy=`#ifdef USE_ALPHAHASH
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
#endif`,jy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ky=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t_=`#ifdef USE_AOMAP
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
#endif`,n_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i_=`#ifdef USE_BATCHING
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
#endif`,r_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l_=`#ifdef USE_IRIDESCENCE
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
#endif`,c_=`#ifdef USE_BUMPMAP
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
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,m_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,g_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,x_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v_=`#define PI 3.141592653589793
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
} // validated`,y_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,__=`vec3 transformedNormal = objectNormal;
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
#endif`,M_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E_="gl_FragColor = linearToOutputTexel( gl_FragColor );",A_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C_=`#ifdef USE_ENVMAP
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
#endif`,b_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R_=`#ifdef USE_ENVMAP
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
#endif`,I_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P_=`#ifdef USE_ENVMAP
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
#endif`,L_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z_=`#ifdef USE_GRADIENTMAP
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
}`,N_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B_=`uniform bool receiveShadow;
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
#endif`,V_=`#ifdef USE_ENVMAP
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
#endif`,H_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q_=`PhysicalMaterial material;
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
#endif`,Y_=`struct PhysicalMaterial {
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
}`,Z_=`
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
#endif`,$_=`#if defined( RE_IndirectDiffuse )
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
#endif`,J_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r1=`#if defined( USE_POINTS_UV )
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
#endif`,s1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`#ifdef USE_MORPHTARGETS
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
#endif`,h1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x1=`#ifdef USE_NORMALMAP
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
#endif`,v1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D1=`float getShadowMask() {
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
}`,k1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U1=`#ifdef USE_SKINNING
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
#endif`,z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,F1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$1=`uniform sampler2D t2D;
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eM=`#include <common>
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
}`,tM=`#if DEPTH_PACKING == 3200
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
}`,nM=`#define DISTANCE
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
}`,iM=`#define DISTANCE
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
}`,rM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aM=`uniform float scale;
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
}`,oM=`uniform vec3 diffuse;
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
}`,lM=`#include <common>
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
}`,cM=`uniform vec3 diffuse;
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
}`,uM=`#define LAMBERT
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
}`,hM=`#define LAMBERT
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
}`,fM=`#define MATCAP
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
}`,dM=`#define MATCAP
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
}`,pM=`#define NORMAL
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
}`,mM=`#define NORMAL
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
}`,gM=`#define PHONG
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
}`,xM=`#define PHONG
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
}`,vM=`#define STANDARD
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
}`,yM=`#define STANDARD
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
}`,_M=`#define TOON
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
}`,MM=`#define TOON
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
}`,SM=`uniform float size;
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
}`,wM=`uniform vec3 diffuse;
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
}`,TM=`#include <common>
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
}`,EM=`uniform vec3 color;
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
}`,AM=`uniform float rotation;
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
}`,CM=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:$y,alphahash_pars_fragment:Jy,alphamap_fragment:jy,alphamap_pars_fragment:Ky,alphatest_fragment:Qy,alphatest_pars_fragment:e_,aomap_fragment:t_,aomap_pars_fragment:n_,batching_pars_vertex:i_,batching_vertex:r_,begin_vertex:s_,beginnormal_vertex:a_,bsdfs:o_,iridescence_fragment:l_,bumpmap_pars_fragment:c_,clipping_planes_fragment:u_,clipping_planes_pars_fragment:h_,clipping_planes_pars_vertex:f_,clipping_planes_vertex:d_,color_fragment:p_,color_pars_fragment:m_,color_pars_vertex:g_,color_vertex:x_,common:v_,cube_uv_reflection_fragment:y_,defaultnormal_vertex:__,displacementmap_pars_vertex:M_,displacementmap_vertex:S_,emissivemap_fragment:w_,emissivemap_pars_fragment:T_,colorspace_fragment:E_,colorspace_pars_fragment:A_,envmap_fragment:C_,envmap_common_pars_fragment:b_,envmap_pars_fragment:R_,envmap_pars_vertex:I_,envmap_physical_pars_fragment:V_,envmap_vertex:P_,fog_vertex:L_,fog_pars_vertex:D_,fog_fragment:k_,fog_pars_fragment:U_,gradientmap_pars_fragment:z_,lightmap_pars_fragment:N_,lights_lambert_fragment:F_,lights_lambert_pars_fragment:O_,lights_pars_begin:B_,lights_toon_fragment:H_,lights_toon_pars_fragment:G_,lights_phong_fragment:W_,lights_phong_pars_fragment:X_,lights_physical_fragment:q_,lights_physical_pars_fragment:Y_,lights_fragment_begin:Z_,lights_fragment_maps:$_,lights_fragment_end:J_,logdepthbuf_fragment:j_,logdepthbuf_pars_fragment:K_,logdepthbuf_pars_vertex:Q_,logdepthbuf_vertex:e1,map_fragment:t1,map_pars_fragment:n1,map_particle_fragment:i1,map_particle_pars_fragment:r1,metalnessmap_fragment:s1,metalnessmap_pars_fragment:a1,morphinstance_vertex:o1,morphcolor_vertex:l1,morphnormal_vertex:c1,morphtarget_pars_vertex:u1,morphtarget_vertex:h1,normal_fragment_begin:f1,normal_fragment_maps:d1,normal_pars_fragment:p1,normal_pars_vertex:m1,normal_vertex:g1,normalmap_pars_fragment:x1,clearcoat_normal_fragment_begin:v1,clearcoat_normal_fragment_maps:y1,clearcoat_pars_fragment:_1,iridescence_pars_fragment:M1,opaque_fragment:S1,packing:w1,premultiplied_alpha_fragment:T1,project_vertex:E1,dithering_fragment:A1,dithering_pars_fragment:C1,roughnessmap_fragment:b1,roughnessmap_pars_fragment:R1,shadowmap_pars_fragment:I1,shadowmap_pars_vertex:P1,shadowmap_vertex:L1,shadowmask_pars_fragment:D1,skinbase_vertex:k1,skinning_pars_vertex:U1,skinning_vertex:z1,skinnormal_vertex:N1,specularmap_fragment:F1,specularmap_pars_fragment:O1,tonemapping_fragment:B1,tonemapping_pars_fragment:V1,transmission_fragment:H1,transmission_pars_fragment:G1,uv_pars_fragment:W1,uv_pars_vertex:X1,uv_vertex:q1,worldpos_vertex:Y1,background_vert:Z1,background_frag:$1,backgroundCube_vert:J1,backgroundCube_frag:j1,cube_vert:K1,cube_frag:Q1,depth_vert:eM,depth_frag:tM,distanceRGBA_vert:nM,distanceRGBA_frag:iM,equirect_vert:rM,equirect_frag:sM,linedashed_vert:aM,linedashed_frag:oM,meshbasic_vert:lM,meshbasic_frag:cM,meshlambert_vert:uM,meshlambert_frag:hM,meshmatcap_vert:fM,meshmatcap_frag:dM,meshnormal_vert:pM,meshnormal_frag:mM,meshphong_vert:gM,meshphong_frag:xM,meshphysical_vert:vM,meshphysical_frag:yM,meshtoon_vert:_M,meshtoon_frag:MM,points_vert:SM,points_frag:wM,shadow_vert:TM,shadow_frag:EM,sprite_vert:AM,sprite_frag:CM},_e={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Bi={basic:{uniforms:Mn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Mn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new nt(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Mn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Mn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Mn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new nt(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Mn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Mn([_e.points,_e.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Mn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Mn([_e.common,_e.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Mn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Mn([_e.sprite,_e.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:Mn([_e.common,_e.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:Mn([_e.lights,_e.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Bi.physical={uniforms:Mn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Iu={r:0,b:0,g:0},Ls=new Ni,bM=new bt;function RM(t,e,n,i,r,s,a){let o=new nt(0),l=s===!0?0:1,u,h,f=null,d=0,c=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?n:e).get(y)),y}function g(_){let y=!1,M=m(_);M===null?p(o,l):M&&M.isColor&&(p(M,1),y=!0);let A=t.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(_,y){let M=m(y);M&&(M.isCubeTexture||M.mapping===jo)?(h===void 0&&(h=new Kt(new Ia(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Ps(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ls.copy(y.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bM.makeRotationFromEuler(Ls)),h.material.toneMapped=yt.getTransfer(M.colorSpace)!==Tt,(f!==M||d!==M.version||c!==t.toneMapping)&&(h.material.needsUpdate=!0,f=M,d=M.version,c=t.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(u===void 0&&(u=new Kt(new $n(2,2),new pn({name:"BackgroundMaterial",uniforms:Ps(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=M,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=yt.getTransfer(M.colorSpace)!==Tt,M.matrixAutoUpdate===!0&&M.updateMatrix(),u.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||c!==t.toneMapping)&&(u.material.needsUpdate=!0,f=M,d=M.version,c=t.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null))}function p(_,y){_.getRGB(Iu,Yf(t)),i.buffers.color.setClear(Iu.r,Iu.g,Iu.b,y,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:g,addToRenderList:x,dispose:v}}function IM(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(T,I,k,B,W){let q=!1,z=f(B,k,I);s!==z&&(s=z,u(s.object)),q=c(T,B,k,W),q&&m(T,B,k,W),W!==null&&e.update(W,t.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(T,I,k,B),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return t.createVertexArray()}function u(T){return t.bindVertexArray(T)}function h(T){return t.deleteVertexArray(T)}function f(T,I,k){let B=k.wireframe===!0,W=i[T.id];W===void 0&&(W={},i[T.id]=W);let q=W[I.id];q===void 0&&(q={},W[I.id]=q);let z=q[B];return z===void 0&&(z=d(l()),q[B]=z),z}function d(T){let I=[],k=[],B=[];for(let W=0;W<n;W++)I[W]=0,k[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:B,object:T,attributes:{},index:null}}function c(T,I,k,B){let W=s.attributes,q=I.attributes,z=0,L=k.getAttributes();for(let N in L)if(L[N].location>=0){let re=W[N],ne=q[N];if(ne===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(ne=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(ne=T.instanceColor)),re===void 0||re.attribute!==ne||ne&&re.data!==ne.data)return!0;z++}return s.attributesNum!==z||s.index!==B}function m(T,I,k,B){let W={},q=I.attributes,z=0,L=k.getAttributes();for(let N in L)if(L[N].location>=0){let re=q[N];re===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(re=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(re=T.instanceColor));let ne={};ne.attribute=re,re&&re.data&&(ne.data=re.data),W[N]=ne,z++}s.attributes=W,s.attributesNum=z,s.index=B}function g(){let T=s.newAttributes;for(let I=0,k=T.length;I<k;I++)T[I]=0}function x(T){p(T,0)}function p(T,I){let k=s.newAttributes,B=s.enabledAttributes,W=s.attributeDivisors;k[T]=1,B[T]===0&&(t.enableVertexAttribArray(T),B[T]=1),W[T]!==I&&(t.vertexAttribDivisor(T,I),W[T]=I)}function v(){let T=s.newAttributes,I=s.enabledAttributes;for(let k=0,B=I.length;k<B;k++)I[k]!==T[k]&&(t.disableVertexAttribArray(k),I[k]=0)}function _(T,I,k,B,W,q,z){z===!0?t.vertexAttribIPointer(T,I,k,W,q):t.vertexAttribPointer(T,I,k,B,W,q)}function y(T,I,k,B){g();let W=B.attributes,q=k.getAttributes(),z=I.defaultAttributeValues;for(let L in q){let N=q[L];if(N.location>=0){let Q=W[L];if(Q===void 0&&(L==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),L==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor)),Q!==void 0){let re=Q.normalized,ne=Q.itemSize,pe=e.get(Q);if(pe===void 0)continue;let Ue=pe.buffer,ve=pe.type,ce=pe.bytesPerElement,U=ve===t.INT||ve===t.UNSIGNED_INT||Q.gpuType===$c;if(Q.isInterleavedBufferAttribute){let Z=Q.data,oe=Z.stride,Me=Q.offset;if(Z.isInstancedInterleavedBuffer){for(let xe=0;xe<N.locationSize;xe++)p(N.location+xe,Z.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let xe=0;xe<N.locationSize;xe++)x(N.location+xe);t.bindBuffer(t.ARRAY_BUFFER,Ue);for(let xe=0;xe<N.locationSize;xe++)_(N.location+xe,ne/N.locationSize,ve,re,oe*ce,(Me+ne/N.locationSize*xe)*ce,U)}else{if(Q.isInstancedBufferAttribute){for(let Z=0;Z<N.locationSize;Z++)p(N.location+Z,Q.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Z=0;Z<N.locationSize;Z++)x(N.location+Z);t.bindBuffer(t.ARRAY_BUFFER,Ue);for(let Z=0;Z<N.locationSize;Z++)_(N.location+Z,ne/N.locationSize,ve,re,ne*ce,ne/N.locationSize*Z*ce,U)}}else if(z!==void 0){let re=z[L];if(re!==void 0)switch(re.length){case 2:t.vertexAttrib2fv(N.location,re);break;case 3:t.vertexAttrib3fv(N.location,re);break;case 4:t.vertexAttrib4fv(N.location,re);break;default:t.vertexAttrib1fv(N.location,re)}}}}v()}function M(){R();for(let T in i){let I=i[T];for(let k in I){let B=I[k];for(let W in B)h(B[W].object),delete B[W];delete I[k]}delete i[T]}}function A(T){if(i[T.id]===void 0)return;let I=i[T.id];for(let k in I){let B=I[k];for(let W in B)h(B[W].object),delete B[W];delete I[k]}delete i[T.id]}function w(T){for(let I in i){let k=i[I];if(k[T.id]===void 0)continue;let B=k[T.id];for(let W in B)h(B[W].object),delete B[W];delete k[T.id]}}function R(){S(),a=!0,s!==r&&(s=r,u(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:x,disableUnusedAttributes:v}}function PM(t,e,n){let i;function r(u){i=u}function s(u,h){t.drawArrays(i,u,h),n.update(h,i,1)}function a(u,h,f){f!==0&&(t.drawArraysInstanced(i,u,h,f),n.update(h,i,f))}function o(u,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,h,0,f);let c=0;for(let m=0;m<f;m++)c+=h[m];n.update(c,i,1)}function l(u,h,f,d){if(f===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let m=0;m<u.length;m++)a(u[m],h[m],d[m]);else{c.multiDrawArraysInstancedWEBGL(i,u,0,h,0,d,0,f);let m=0;for(let g=0;g<f;g++)m+=h[g]*d[g];n.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function LM(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(w){return!(w!==ci&&i.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let R=w===Ua&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Oi&&i.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Ti&&!R)}function l(w){if(w==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let f=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,A=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:c,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:A}}function DM(t){let e=this,n=null,i=0,r=!1,s=!1,a=new Di,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let c=f.length!==0||d||i!==0||r;return r=d,i=f.length,c},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){n=h(f,d,0)},this.setState=function(f,d,c){let m=f.clippingPlanes,g=f.clipIntersection,x=f.clipShadows,p=t.get(f);if(!r||m===null||m.length===0||s&&!x)s?h(null):u();else{let v=s?0:i,_=v*4,y=p.clippingState||null;l.value=y,y=h(m,d,_,c);for(let M=0;M!==_;++M)y[M]=n[M];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,c,m){let g=f!==null?f.length:0,x=null;if(g!==0){if(x=l.value,m!==!0||x===null){let p=c+g*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<p)&&(x=new Float32Array(p));for(let _=0,y=c;_!==g;++_,y+=4)a.copy(f[_]).applyMatrix4(v,o),a.normal.toArray(x,y),x[y+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function kM(t){let e=new WeakMap;function n(a,o){return o===qc?a.mapping=Rs:o===Yc&&(a.mapping=Is),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===qc||o===Yc)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new wc(l.height);return u.fromEquirectangularTexture(t,a),e.set(a,u),a.addEventListener("dispose",r),n(u.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Oa=4,u0=[.125,.215,.35,.446,.526,.582],Us=20,Kf=new Da,h0=new nt,Qf=null,ed=0,td=0,nd=!1,ks=(1+Math.sqrt(5))/2,Fa=1/ks,f0=[new G(-ks,Fa,0),new G(ks,Fa,0),new G(-Fa,0,ks),new G(Fa,0,ks),new G(0,ks,-Fa),new G(0,ks,Fa),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],UM=new G,Du=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100,s={}){let{size:a=256,position:o=UM}=s;Qf=this._renderer.getRenderTarget(),ed=this._renderer.getActiveCubeFace(),td=this._renderer.getActiveMipmapLevel(),nd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qf,ed,td),this._renderer.xr.enabled=nd,e.scissorTest=!1,Pu(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Rs||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qf=this._renderer.getRenderTarget(),ed=this._renderer.getActiveCubeFace(),td=this._renderer.getActiveMipmapLevel(),nd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:Ua,format:ci,colorSpace:Es,depthBuffer:!1},r=d0(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=d0(e,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zM(s)),this._blurMaterial=NM(s,e,n)}return r}_compileMaterial(e){let n=new Kt(this._lodPlanes[0],e);this._renderer.compile(n,Kf)}_sceneToCubeUV(e,n,i,r,s){let l=new ln(90,1,n,i),u=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,c=f.toneMapping;f.getClearColor(h0),f.toneMapping=xr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let g=new dr({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),x=new Kt(new Ia,g),p=!1,v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,p=!0):(g.color.copy(h0),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,u[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[_],s.y,s.z)):y===1?(l.up.set(0,0,u[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[_],s.z)):(l.up.set(0,u[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[_]));let M=this._cubeSize;Pu(r,y*M,_>2?M:0,M,M),f.setRenderTarget(r),p&&f.render(x,l),f.render(e,l)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=c,f.autoClear=d,e.background=v}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===Rs||e.mapping===Is;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=m0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=p0());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Kt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Pu(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Kf)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=f0[(r-s-1)%f0.length];this._blur(e,s-1,s,a,o)}n.autoClear=i}_blur(e,n,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Kt(this._lodPlanes[r],u),d=u.uniforms,c=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*c):2*Math.PI/(2*Us-1),g=s/m,x=isFinite(s)?1+Math.floor(h*g):Us;x>Us&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Us}`);let p=[],v=0;for(let w=0;w<Us;++w){let R=w/g,S=Math.exp(-R*R/2);p.push(S),w===0?v+=S:w<x&&(v+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-i;let y=this._sizeLods[r],M=3*y*(r>_-Oa?r-_+Oa:0),A=4*(this._cubeSize-y);Pu(n,M,A,3*y,2*y),l.setRenderTarget(n),l.render(f,Kf)}};function zM(t){let e=[],n=[],i=[],r=t,s=t-Oa+1+u0.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);n.push(o);let l=1/o;a>t-Oa?l=u0[a-t+Oa-1]:a===0&&(l=0),i.push(l);let u=1/(o-2),h=-u,f=1+u,d=[h,h,f,h,f,f,h,h,f,f,h,f],c=6,m=6,g=3,x=2,p=1,v=new Float32Array(g*m*c),_=new Float32Array(x*m*c),y=new Float32Array(p*m*c);for(let A=0;A<c;A++){let w=A%3*2/3-1,R=A>2?0:-1,S=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];v.set(S,g*m*A),_.set(d,x*m*A);let T=[A,A,A,A,A,A];y.set(T,p*m*A)}let M=new Yt;M.setAttribute("position",new jt(v,g)),M.setAttribute("uv",new jt(_,x)),M.setAttribute("faceIndex",new jt(y,p)),e.push(M),r>Oa&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function d0(t,e,n){let i=new li(t,e,n);return i.texture.mapping=jo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pu(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function NM(t,e,n){let i=new Float32Array(Us),r=new G(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:fd(),fragmentShader:`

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
		`,blending:gr,depthTest:!1,depthWrite:!1})}function p0(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fd(),fragmentShader:`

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
		`,blending:gr,depthTest:!1,depthWrite:!1})}function m0(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gr,depthTest:!1,depthWrite:!1})}function fd(){return`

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
	`}function FM(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,u=l===qc||l===Yc,h=l===Rs||l===Is;if(u||h){let f=e.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return n===null&&(n=new Du(t)),f=u?n.fromEquirectangular(o,f):n.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let c=o.image;return u&&c&&c.height>0||h&&c&&r(c)?(n===null&&(n=new Du(t)),f=u?n.fromEquirectangular(o):n.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let l=0,u=6;for(let h=0;h<u;h++)o[h]!==void 0&&l++;return l===u}function s(o){let l=o.target;l.removeEventListener("dispose",s);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function OM(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Ca("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function BM(t,e,n,i){let r={},s=new WeakMap;function a(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete r[d.id];let c=s.get(d);c&&(e.remove(c),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function o(f,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,n.memory.geometries++),d}function l(f){let d=f.attributes;for(let c in d)e.update(d[c],t.ARRAY_BUFFER)}function u(f){let d=[],c=f.index,m=f.attributes.position,g=0;if(c!==null){let v=c.array;g=c.version;for(let _=0,y=v.length;_<y;_+=3){let M=v[_+0],A=v[_+1],w=v[_+2];d.push(M,A,A,w,w,M)}}else if(m!==void 0){let v=m.array;g=m.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let M=_+0,A=_+1,w=_+2;d.push(M,A,A,w,w,M)}}else return;let x=new(qf(d)?Oo:Fo)(d,1);x.version=g;let p=s.get(f);p&&e.remove(p),s.set(f,x)}function h(f){let d=s.get(f);if(d){let c=f.index;c!==null&&d.version<c.version&&u(f)}else u(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function VM(t,e,n){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,c){t.drawElements(i,c,s,d*a),n.update(c,i,1)}function u(d,c,m){m!==0&&(t.drawElementsInstanced(i,c,s,d*a,m),n.update(c,i,m))}function h(d,c,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,s,d,0,m);let x=0;for(let p=0;p<m;p++)x+=c[p];n.update(x,i,1)}function f(d,c,m,g){if(m===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)u(d[p]/a,c[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(i,c,0,s,d,0,g,0,m);let p=0;for(let v=0;v<m;v++)p+=c[v]*g[v];n.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function HM(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function GM(t,e,n){let i=new WeakMap,r=new qt;function s(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==f){let S=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let c=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;c===!0&&(_=1),m===!0&&(_=2),g===!0&&(_=3);let y=o.attributes.position.count*_,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*M*4*f),w=new zo(A,y,M,f);w.type=Ti,w.needsUpdate=!0;let R=_*4;for(let T=0;T<f;T++){let I=x[T],k=p[T],B=v[T],W=y*M*4*T;for(let q=0;q<I.count;q++){let z=q*R;c===!0&&(r.fromBufferAttribute(I,q),A[W+z+0]=r.x,A[W+z+1]=r.y,A[W+z+2]=r.z,A[W+z+3]=0),m===!0&&(r.fromBufferAttribute(k,q),A[W+z+4]=r.x,A[W+z+5]=r.y,A[W+z+6]=r.z,A[W+z+7]=0),g===!0&&(r.fromBufferAttribute(B,q),A[W+z+8]=r.x,A[W+z+9]=r.y,A[W+z+10]=r.z,A[W+z+11]=B.itemSize===4?r.w:1)}}d={count:f,texture:w,size:new je(y,M)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let c=0;for(let g=0;g<u.length;g++)c+=u[g];let m=o.morphTargetsRelative?1:1-c;l.getUniforms().setValue(t,"morphTargetBaseInfluence",m),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function WM(t,e,n,i){let r=new WeakMap;function s(l){let u=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==u&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:s,dispose:a}}var k0=new Rn,g0=new Xo(1,1),U0=new zo,z0=new Mc,N0=new Vo,x0=[],v0=[],y0=new Float32Array(16),_0=new Float32Array(9),M0=new Float32Array(4);function Va(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=x0[r];if(s===void 0&&(s=new Float32Array(r),x0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function tn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function nn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Uu(t,e){let n=v0[e];n===void 0&&(n=new Int32Array(e),v0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function XM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function qM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(tn(n,e))return;t.uniform2fv(this.addr,e),nn(n,e)}}function YM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(tn(n,e))return;t.uniform3fv(this.addr,e),nn(n,e)}}function ZM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(tn(n,e))return;t.uniform4fv(this.addr,e),nn(n,e)}}function $M(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(tn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),nn(n,e)}else{if(tn(n,i))return;M0.set(i),t.uniformMatrix2fv(this.addr,!1,M0),nn(n,i)}}function JM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(tn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),nn(n,e)}else{if(tn(n,i))return;_0.set(i),t.uniformMatrix3fv(this.addr,!1,_0),nn(n,i)}}function jM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(tn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),nn(n,e)}else{if(tn(n,i))return;y0.set(i),t.uniformMatrix4fv(this.addr,!1,y0),nn(n,i)}}function KM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function QM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(tn(n,e))return;t.uniform2iv(this.addr,e),nn(n,e)}}function eS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(tn(n,e))return;t.uniform3iv(this.addr,e),nn(n,e)}}function tS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(tn(n,e))return;t.uniform4iv(this.addr,e),nn(n,e)}}function nS(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function iS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(tn(n,e))return;t.uniform2uiv(this.addr,e),nn(n,e)}}function rS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(tn(n,e))return;t.uniform3uiv(this.addr,e),nn(n,e)}}function sS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(tn(n,e))return;t.uniform4uiv(this.addr,e),nn(n,e)}}function aS(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(g0.compareFunction=Wf,s=g0):s=k0,n.setTexture2D(e||s,r)}function oS(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||z0,r)}function lS(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||N0,r)}function cS(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||U0,r)}function uS(t){switch(t){case 5126:return XM;case 35664:return qM;case 35665:return YM;case 35666:return ZM;case 35674:return $M;case 35675:return JM;case 35676:return jM;case 5124:case 35670:return KM;case 35667:case 35671:return QM;case 35668:case 35672:return eS;case 35669:case 35673:return tS;case 5125:return nS;case 36294:return iS;case 36295:return rS;case 36296:return sS;case 35678:case 36198:case 36298:case 36306:case 35682:return aS;case 35679:case 36299:case 36307:return oS;case 35680:case 36300:case 36308:case 36293:return lS;case 36289:case 36303:case 36311:case 36292:return cS}}function hS(t,e){t.uniform1fv(this.addr,e)}function fS(t,e){let n=Va(e,this.size,2);t.uniform2fv(this.addr,n)}function dS(t,e){let n=Va(e,this.size,3);t.uniform3fv(this.addr,n)}function pS(t,e){let n=Va(e,this.size,4);t.uniform4fv(this.addr,n)}function mS(t,e){let n=Va(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function gS(t,e){let n=Va(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function xS(t,e){let n=Va(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function vS(t,e){t.uniform1iv(this.addr,e)}function yS(t,e){t.uniform2iv(this.addr,e)}function _S(t,e){t.uniform3iv(this.addr,e)}function MS(t,e){t.uniform4iv(this.addr,e)}function SS(t,e){t.uniform1uiv(this.addr,e)}function wS(t,e){t.uniform2uiv(this.addr,e)}function TS(t,e){t.uniform3uiv(this.addr,e)}function ES(t,e){t.uniform4uiv(this.addr,e)}function AS(t,e,n){let i=this.cache,r=e.length,s=Uu(n,r);tn(i,s)||(t.uniform1iv(this.addr,s),nn(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||k0,s[a])}function CS(t,e,n){let i=this.cache,r=e.length,s=Uu(n,r);tn(i,s)||(t.uniform1iv(this.addr,s),nn(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||z0,s[a])}function bS(t,e,n){let i=this.cache,r=e.length,s=Uu(n,r);tn(i,s)||(t.uniform1iv(this.addr,s),nn(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||N0,s[a])}function RS(t,e,n){let i=this.cache,r=e.length,s=Uu(n,r);tn(i,s)||(t.uniform1iv(this.addr,s),nn(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||U0,s[a])}function IS(t){switch(t){case 5126:return hS;case 35664:return fS;case 35665:return dS;case 35666:return pS;case 35674:return mS;case 35675:return gS;case 35676:return xS;case 5124:case 35670:return vS;case 35667:case 35671:return yS;case 35668:case 35672:return _S;case 35669:case 35673:return MS;case 5125:return SS;case 36294:return wS;case 36295:return TS;case 36296:return ES;case 35678:case 36198:case 36298:case 36306:case 35682:return AS;case 35679:case 36299:case 36307:return CS;case 35680:case 36300:case 36308:case 36293:return bS;case 36289:case 36303:case 36311:case 36292:return RS}}var rd=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=uS(n.type)}},sd=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=IS(n.type)}},ad=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,n[o.id],i)}}},id=/(\w+)(\])?(\[|\.)?/g;function S0(t,e){t.seq.push(e),t.map[e.id]=e}function PS(t,e,n){let i=t.name,r=i.length;for(id.lastIndex=0;;){let s=id.exec(i),a=id.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){S0(n,u===void 0?new rd(o,t,e):new sd(o,t,e));break}else{let f=n.map[o];f===void 0&&(f=new ad(o),S0(n,f)),n=f}}}var Ba=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(n,r),a=e.getUniformLocation(n,s.name);PS(s,a,this)}}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){let o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in n&&i.push(a)}return i}};function w0(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var LS=37297,DS=0;function kS(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var T0=new rt;function US(t){yt._getMatrix(T0,yt.workingColorSpace,t);let e=`mat3( ${T0.elements.map(n=>n.toFixed(4))} )`;switch(yt.getTransfer(t)){case Do:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function E0(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+kS(t.getShaderSource(e),o)}else return s}function zS(t,e){let n=US(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function NS(t,e){let n;switch(e){case Om:n="Linear";break;case Bm:n="Reinhard";break;case Vm:n="Cineon";break;case Hm:n="ACESFilmic";break;case Wm:n="AgX";break;case Xm:n="Neutral";break;case Gm:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Lu=new G;function FS(){yt.getLuminanceCoefficients(Lu);let t=Lu.x.toFixed(4),e=Lu.y.toFixed(4),n=Lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function OS(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(il).join(`
`)}function BS(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function VS(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),a=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function il(t){return t!==""}function A0(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function C0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var HS=/^[ \t]*#include +<([\w\d./]+)>/gm;function od(t){return t.replace(HS,WS)}var GS=new Map;function WS(t,e){let n=ot[e];if(n===void 0){let i=GS.get(e);if(i!==void 0)n=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return od(n)}var XS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b0(t){return t.replace(XS,qS)}function qS(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function R0(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function YS(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Lf?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===vm?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Fi&&(e="SHADOWMAP_TYPE_VSM"),e}function ZS(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Rs:case Is:e="ENVMAP_TYPE_CUBE";break;case jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $S(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Is:e="ENVMAP_MODE_REFRACTION";break}return e}function JS(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Uf:e="ENVMAP_BLENDING_MULTIPLY";break;case Nm:e="ENVMAP_BLENDING_MIX";break;case Fm:e="ENVMAP_BLENDING_ADD";break}return e}function jS(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function KS(t,e,n,i){let r=t.getContext(),s=n.defines,a=n.vertexShader,o=n.fragmentShader,l=YS(n),u=ZS(n),h=$S(n),f=JS(n),d=jS(n),c=OS(n),m=BS(s),g=r.createProgram(),x,p,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(il).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(il).join(`
`),p.length>0&&(p+=`
`)):(x=[R0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(il).join(`
`),p=[R0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==xr?"#define TONE_MAPPING":"",n.toneMapping!==xr?ot.tonemapping_pars_fragment:"",n.toneMapping!==xr?NS("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,zS("linearToOutputTexel",n.outputColorSpace),FS(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(il).join(`
`)),a=od(a),a=A0(a,n),a=C0(a,n),o=od(o),o=A0(o,n),o=C0(o,n),a=b0(a),o=b0(o),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",n.glslVersion===Xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+x+a,y=v+p+o,M=w0(r,r.VERTEX_SHADER,_),A=w0(r,r.FRAGMENT_SHADER,y);r.attachShader(g,M),r.attachShader(g,A),n.index0AttributeName!==void 0?r.bindAttribLocation(g,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(I){if(t.debug.checkShaderErrors){let k=r.getProgramInfoLog(g)||"",B=r.getShaderInfoLog(M)||"",W=r.getShaderInfoLog(A)||"",q=k.trim(),z=B.trim(),L=W.trim(),N=!0,Q=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(N=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,g,M,A);else{let re=E0(r,M,"vertex"),ne=E0(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+re+`
`+ne)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(z===""||L==="")&&(Q=!1);Q&&(I.diagnostics={runnable:N,programLog:q,vertexShader:{log:z,prefix:x},fragmentShader:{log:L,prefix:p}})}r.deleteShader(M),r.deleteShader(A),R=new Ba(r,g),S=VS(r,g)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(g,LS)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=DS++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var QS=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new cd(e),n.set(e,i)),i}},cd=class{constructor(e){this.id=QS++,this.code=e,this.usedTimes=0}};function ew(t,e,n,i,r,s,a){let o=new No,l=new ld,u=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,c=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return u.add(S),S===0?"uv":`uv${S}`}function x(S,T,I,k,B){let W=k.fog,q=B.geometry,z=S.isMeshStandardMaterial?k.environment:null,L=(S.isMeshStandardMaterial?n:e).get(S.envMap||z),N=L&&L.mapping===jo?L.image.height:null,Q=m[S.type];S.precision!==null&&(c=r.getMaxPrecision(S.precision),c!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",c,"instead."));let re=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ne=re!==void 0?re.length:0,pe=0;q.morphAttributes.position!==void 0&&(pe=1),q.morphAttributes.normal!==void 0&&(pe=2),q.morphAttributes.color!==void 0&&(pe=3);let Ue,ve,ce,U;if(Q){let wt=Bi[Q];Ue=wt.vertexShader,ve=wt.fragmentShader}else Ue=S.vertexShader,ve=S.fragmentShader,l.update(S),ce=l.getVertexShaderID(S),U=l.getFragmentShaderID(S);let Z=t.getRenderTarget(),oe=t.state.buffers.depth.getReversed(),Me=B.isInstancedMesh===!0,xe=B.isBatchedMesh===!0,be=!!S.map,Je=!!S.matcap,D=!!L,at=!!S.aoMap,Ae=!!S.lightMap,se=!!S.bumpMap,Ee=!!S.normalMap,xt=!!S.displacementMap,Re=!!S.emissiveMap,et=!!S.metalnessMap,Ge=!!S.roughnessMap,Ye=S.anisotropy>0,P=S.clearcoat>0,C=S.dispersion>0,Y=S.iridescence>0,ee=S.sheen>0,$=S.transmission>0,K=Ye&&!!S.anisotropyMap,ze=P&&!!S.clearcoatMap,ge=P&&!!S.clearcoatNormalMap,Le=P&&!!S.clearcoatRoughnessMap,Ne=Y&&!!S.iridescenceMap,le=Y&&!!S.iridescenceThicknessMap,Se=ee&&!!S.sheenColorMap,We=ee&&!!S.sheenRoughnessMap,Fe=!!S.specularMap,we=!!S.specularColorMap,st=!!S.specularIntensityMap,V=$&&!!S.transmissionMap,de=$&&!!S.thicknessMap,ye=!!S.gradientMap,Pe=!!S.alphaMap,ue=S.alphaTest>0,ae=!!S.alphaHash,ke=!!S.extensions,it=xr;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(it=t.toneMapping);let kt={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:Ue,fragmentShader:ve,defines:S.defines,customVertexShaderID:ce,customFragmentShaderID:U,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:c,batching:xe,batchingColor:xe&&B._colorsTexture!==null,instancing:Me,instancingColor:Me&&B.instanceColor!==null,instancingMorph:Me&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?t.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Es,alphaToCoverage:!!S.alphaToCoverage,map:be,matcap:Je,envMap:D,envMapMode:D&&L.mapping,envMapCubeUVHeight:N,aoMap:at,lightMap:Ae,bumpMap:se,normalMap:Ee,displacementMap:d&&xt,emissiveMap:Re,normalMapObjectSpace:Ee&&S.normalMapType===Jm,normalMapTangentSpace:Ee&&S.normalMapType===$m,metalnessMap:et,roughnessMap:Ge,anisotropy:Ye,anisotropyMap:K,clearcoat:P,clearcoatMap:ze,clearcoatNormalMap:ge,clearcoatRoughnessMap:Le,dispersion:C,iridescence:Y,iridescenceMap:Ne,iridescenceThicknessMap:le,sheen:ee,sheenColorMap:Se,sheenRoughnessMap:We,specularMap:Fe,specularColorMap:we,specularIntensityMap:st,transmission:$,transmissionMap:V,thicknessMap:de,gradientMap:ye,opaque:S.transparent===!1&&S.blending===ur&&S.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ue,alphaHash:ae,combine:S.combine,mapUv:be&&g(S.map.channel),aoMapUv:at&&g(S.aoMap.channel),lightMapUv:Ae&&g(S.lightMap.channel),bumpMapUv:se&&g(S.bumpMap.channel),normalMapUv:Ee&&g(S.normalMap.channel),displacementMapUv:xt&&g(S.displacementMap.channel),emissiveMapUv:Re&&g(S.emissiveMap.channel),metalnessMapUv:et&&g(S.metalnessMap.channel),roughnessMapUv:Ge&&g(S.roughnessMap.channel),anisotropyMapUv:K&&g(S.anisotropyMap.channel),clearcoatMapUv:ze&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:ge&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:le&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:We&&g(S.sheenRoughnessMap.channel),specularMapUv:Fe&&g(S.specularMap.channel),specularColorMapUv:we&&g(S.specularColorMap.channel),specularIntensityMapUv:st&&g(S.specularIntensityMap.channel),transmissionMapUv:V&&g(S.transmissionMap.channel),thicknessMapUv:de&&g(S.thicknessMap.channel),alphaMapUv:Pe&&g(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ee||Ye),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!q.attributes.uv&&(be||Pe),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:oe,skinning:B.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:pe,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:it,decodeVideoTexture:be&&S.map.isVideoTexture===!0&&yt.getTransfer(S.map.colorSpace)===Tt,decodeVideoTextureEmissive:Re&&S.emissiveMap.isVideoTexture===!0&&yt.getTransfer(S.emissiveMap.colorSpace)===Tt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Gt,flipSided:S.side===mn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ke&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&S.extensions.multiDraw===!0||xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return kt.vertexUv1s=u.has(1),kt.vertexUv2s=u.has(2),kt.vertexUv3s=u.has(3),u.clear(),kt}function p(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)T.push(I),T.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(v(T,S),_(T,S),T.push(t.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function v(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function _(S,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let T=m[S.type],I;if(T){let k=Bi[T];I=o0.clone(k.uniforms)}else I=S.uniforms;return I}function M(S,T){let I;for(let k=0,B=h.length;k<B;k++){let W=h[k];if(W.cacheKey===T){I=W,++I.usedTimes;break}}return I===void 0&&(I=new KS(t,T,S,s),h.push(I)),I}function A(S){if(--S.usedTimes===0){let T=h.indexOf(S);h[T]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function R(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:A,releaseShaderCache:w,programs:h,dispose:R}}function tw(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function nw(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function I0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function P0(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(f,d,c,m,g,x){let p=t[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:c,groupOrder:m,renderOrder:f.renderOrder,z:g,group:x},t[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=c,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=g,p.group=x),e++,p}function o(f,d,c,m,g,x){let p=a(f,d,c,m,g,x);c.transmission>0?i.push(p):c.transparent===!0?r.push(p):n.push(p)}function l(f,d,c,m,g,x){let p=a(f,d,c,m,g,x);c.transmission>0?i.unshift(p):c.transparent===!0?r.unshift(p):n.unshift(p)}function u(f,d){n.length>1&&n.sort(f||nw),i.length>1&&i.sort(d||I0),r.length>1&&r.sort(d||I0)}function h(){for(let f=e,d=t.length;f<d;f++){let c=t[f];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:h,sort:u}}function iw(){let t=new WeakMap;function e(i,r){let s=t.get(i),a;return s===void 0?(a=new P0,t.set(i,[a])):r>=s.length?(a=new P0,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function rw(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new G,color:new nt};break;case"SpotLight":n={position:new G,direction:new G,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new nt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":n={color:new nt,position:new G,halfWidth:new G,halfHeight:new G};break}return t[e.id]=n,n}}}function sw(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var aw=0;function ow(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function lw(t){let e=new rw,n=sw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new G);let r=new G,s=new bt,a=new bt;function o(u){let h=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let c=0,m=0,g=0,x=0,p=0,v=0,_=0,y=0,M=0,A=0,w=0;u.sort(ow);for(let S=0,T=u.length;S<T;S++){let I=u[S],k=I.color,B=I.intensity,W=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=k.r*B,f+=k.g*B,d+=k.b*B;else if(I.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(I.sh.coefficients[z],B);w++}else if(I.isDirectionalLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let L=I.shadow,N=n.get(I);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,i.directionalShadow[c]=N,i.directionalShadowMap[c]=q,i.directionalShadowMatrix[c]=I.shadow.matrix,v++}i.directional[c]=z,c++}else if(I.isSpotLight){let z=e.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(k).multiplyScalar(B),z.distance=W,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,i.spot[g]=z;let L=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,L.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[g]=L.matrix,I.castShadow){let N=n.get(I);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,i.spotShadow[g]=N,i.spotShadowMap[g]=q,y++}g++}else if(I.isRectAreaLight){let z=e.get(I);z.color.copy(k).multiplyScalar(B),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),i.rectArea[x]=z,x++}else if(I.isPointLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let L=I.shadow,N=n.get(I);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,N.shadowCameraNear=L.camera.near,N.shadowCameraFar=L.camera.far,i.pointShadow[m]=N,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=I.shadow.matrix,_++}i.point[m]=z,m++}else if(I.isHemisphereLight){let z=e.get(I);z.skyColor.copy(I.color).multiplyScalar(B),z.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[p]=z,p++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==c||R.pointLength!==m||R.spotLength!==g||R.rectAreaLength!==x||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==M||R.numLightProbes!==w)&&(i.directional.length=c,i.spot.length=g,i.rectArea.length=x,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+M-A,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=w,R.directionalLength=c,R.pointLength=m,R.spotLength=g,R.rectAreaLength=x,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=M,R.numLightProbes=w,i.version=aw++)}function l(u,h){let f=0,d=0,c=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,v=u.length;p<v;p++){let _=u[p];if(_.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(x),f++}else if(_.isSpotLight){let y=i.spot[c];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(x),c++}else if(_.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),a.identity(),s.copy(_.matrixWorld),s.premultiply(x),a.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),d++}else if(_.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:i}}function L0(t){let e=new lw(t),n=[],i=[];function r(h){u.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function a(h){i.push(h)}function o(){e.setup(n)}function l(h){e.setupView(n,h)}let u={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function cw(t){let e=new WeakMap;function n(r,s=0){let a=e.get(r),o;return a===void 0?(o=new L0(t),e.set(r,[o])):s>=a.length?(o=new L0(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var uw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hw=`uniform sampler2D shadow_pass;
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
}`;function fw(t,e,n){let i=new Wo,r=new je,s=new je,a=new qt,o=new Cc({depthPacking:Zm}),l=new bc,u={},h=n.maxTextureSize,f={[Si]:mn,[mn]:Si,[Gt]:Gt},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:uw,fragmentShader:hw}),c=d.clone();c.defines.HORIZONTAL_PASS=1;let m=new Yt;m.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Kt(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lf;let p=this.type;this.render=function(A,w,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;let S=t.getRenderTarget(),T=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),k=t.state;k.setBlending(gr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let B=p!==Fi&&this.type===Fi,W=p===Fi&&this.type!==Fi;for(let q=0,z=A.length;q<z;q++){let L=A[q],N=L.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let Q=N.getFrameExtents();if(r.multiply(Q),s.copy(N.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Q.x),r.x=s.x*Q.x,N.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Q.y),r.y=s.y*Q.y,N.mapSize.y=s.y)),N.map===null||B===!0||W===!0){let ne=this.type!==Fi?{minFilter:zn,magFilter:zn}:{};N.map!==null&&N.map.dispose(),N.map=new li(r.x,r.y,ne),N.map.texture.name=L.name+".shadowMap",N.camera.updateProjectionMatrix()}t.setRenderTarget(N.map),t.clear();let re=N.getViewportCount();for(let ne=0;ne<re;ne++){let pe=N.getViewport(ne);a.set(s.x*pe.x,s.y*pe.y,s.x*pe.z,s.y*pe.w),k.viewport(a),N.updateMatrices(L,ne),i=N.getFrustum(),y(w,R,N.camera,L,this.type)}N.isPointLightShadow!==!0&&this.type===Fi&&v(N,R),N.needsUpdate=!1}p=this.type,x.needsUpdate=!1,t.setRenderTarget(S,T,I)};function v(A,w){let R=e.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,c.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,c.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new li(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(w,null,R,d,g,null),c.uniforms.shadow_pass.value=A.mapPass.texture,c.uniforms.resolution.value=A.mapSize,c.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(w,null,R,c,g,null)}function _(A,w,R,S){let T=null,I=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)T=I;else if(T=R.isPointLight===!0?l:o,t.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let k=T.uuid,B=w.uuid,W=u[k];W===void 0&&(W={},u[k]=W);let q=W[B];q===void 0&&(q=T.clone(),W[B]=q,w.addEventListener("dispose",M)),T=q}if(T.visible=w.visible,T.wireframe=w.wireframe,S===Fi?T.side=w.shadowSide!==null?w.shadowSide:w.side:T.side=w.shadowSide!==null?w.shadowSide:f[w.side],T.alphaMap=w.alphaMap,T.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,T.map=w.map,T.clipShadows=w.clipShadows,T.clippingPlanes=w.clippingPlanes,T.clipIntersection=w.clipIntersection,T.displacementMap=w.displacementMap,T.displacementScale=w.displacementScale,T.displacementBias=w.displacementBias,T.wireframeLinewidth=w.wireframeLinewidth,T.linewidth=w.linewidth,R.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let k=t.properties.get(T);k.light=R}return T}function y(A,w,R,S,T){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&T===Fi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let B=e.update(A),W=A.material;if(Array.isArray(W)){let q=B.groups;for(let z=0,L=q.length;z<L;z++){let N=q[z],Q=W[N.materialIndex];if(Q&&Q.visible){let re=_(A,Q,S,T);A.onBeforeShadow(t,A,w,R,B,re,N),t.renderBufferDirect(R,null,B,re,A,N),A.onAfterShadow(t,A,w,R,B,re,N)}}}else if(W.visible){let q=_(A,W,S,T);A.onBeforeShadow(t,A,w,R,B,q,null),t.renderBufferDirect(R,null,B,q,A,null),A.onAfterShadow(t,A,w,R,B,q,null)}}let k=A.children;for(let B=0,W=k.length;B<W;B++)y(k[B],w,R,S,T)}function M(A){A.target.removeEventListener("dispose",M);for(let R in u){let S=u[R],T=A.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}var dw={[Oc]:Bc,[Vc]:Wc,[Hc]:Xc,[Ts]:Gc,[Bc]:Oc,[Wc]:Vc,[Xc]:Hc,[Gc]:Ts};function pw(t,e){function n(){let V=!1,de=new qt,ye=null,Pe=new qt(0,0,0,0);return{setMask:function(ue){ye!==ue&&!V&&(t.colorMask(ue,ue,ue,ue),ye=ue)},setLocked:function(ue){V=ue},setClear:function(ue,ae,ke,it,kt){kt===!0&&(ue*=it,ae*=it,ke*=it),de.set(ue,ae,ke,it),Pe.equals(de)===!1&&(t.clearColor(ue,ae,ke,it),Pe.copy(de))},reset:function(){V=!1,ye=null,Pe.set(-1,0,0,0)}}}function i(){let V=!1,de=!1,ye=null,Pe=null,ue=null;return{setReversed:function(ae){if(de!==ae){let ke=e.get("EXT_clip_control");ae?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),de=ae;let it=ue;ue=null,this.setClear(it)}},getReversed:function(){return de},setTest:function(ae){ae?Z(t.DEPTH_TEST):oe(t.DEPTH_TEST)},setMask:function(ae){ye!==ae&&!V&&(t.depthMask(ae),ye=ae)},setFunc:function(ae){if(de&&(ae=dw[ae]),Pe!==ae){switch(ae){case Oc:t.depthFunc(t.NEVER);break;case Bc:t.depthFunc(t.ALWAYS);break;case Vc:t.depthFunc(t.LESS);break;case Ts:t.depthFunc(t.LEQUAL);break;case Hc:t.depthFunc(t.EQUAL);break;case Gc:t.depthFunc(t.GEQUAL);break;case Wc:t.depthFunc(t.GREATER);break;case Xc:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Pe=ae}},setLocked:function(ae){V=ae},setClear:function(ae){ue!==ae&&(de&&(ae=1-ae),t.clearDepth(ae),ue=ae)},reset:function(){V=!1,ye=null,Pe=null,ue=null,de=!1}}}function r(){let V=!1,de=null,ye=null,Pe=null,ue=null,ae=null,ke=null,it=null,kt=null;return{setTest:function(wt){V||(wt?Z(t.STENCIL_TEST):oe(t.STENCIL_TEST))},setMask:function(wt){de!==wt&&!V&&(t.stencilMask(wt),de=wt)},setFunc:function(wt,ir,Li){(ye!==wt||Pe!==ir||ue!==Li)&&(t.stencilFunc(wt,ir,Li),ye=wt,Pe=ir,ue=Li)},setOp:function(wt,ir,Li){(ae!==wt||ke!==ir||it!==Li)&&(t.stencilOp(wt,ir,Li),ae=wt,ke=ir,it=Li)},setLocked:function(wt){V=wt},setClear:function(wt){kt!==wt&&(t.clearStencil(wt),kt=wt)},reset:function(){V=!1,de=null,ye=null,Pe=null,ue=null,ae=null,ke=null,it=null,kt=null}}}let s=new n,a=new i,o=new r,l=new WeakMap,u=new WeakMap,h={},f={},d=new WeakMap,c=[],m=null,g=!1,x=null,p=null,v=null,_=null,y=null,M=null,A=null,w=new nt(0,0,0),R=0,S=!1,T=null,I=null,k=null,B=null,W=null,q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,L=0,N=t.getParameter(t.VERSION);N.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(N)[1]),z=L>=1):N.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),z=L>=2);let Q=null,re={},ne=t.getParameter(t.SCISSOR_BOX),pe=t.getParameter(t.VIEWPORT),Ue=new qt().fromArray(ne),ve=new qt().fromArray(pe);function ce(V,de,ye,Pe){let ue=new Uint8Array(4),ae=t.createTexture();t.bindTexture(V,ae),t.texParameteri(V,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(V,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ke=0;ke<ye;ke++)V===t.TEXTURE_3D||V===t.TEXTURE_2D_ARRAY?t.texImage3D(de,0,t.RGBA,1,1,Pe,0,t.RGBA,t.UNSIGNED_BYTE,ue):t.texImage2D(de+ke,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ue);return ae}let U={};U[t.TEXTURE_2D]=ce(t.TEXTURE_2D,t.TEXTURE_2D,1),U[t.TEXTURE_CUBE_MAP]=ce(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[t.TEXTURE_2D_ARRAY]=ce(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),U[t.TEXTURE_3D]=ce(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(t.DEPTH_TEST),a.setFunc(Ts),se(!1),Ee(Pf),Z(t.CULL_FACE),at(gr);function Z(V){h[V]!==!0&&(t.enable(V),h[V]=!0)}function oe(V){h[V]!==!1&&(t.disable(V),h[V]=!1)}function Me(V,de){return f[V]!==de?(t.bindFramebuffer(V,de),f[V]=de,V===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=de),V===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=de),!0):!1}function xe(V,de){let ye=c,Pe=!1;if(V){ye=d.get(de),ye===void 0&&(ye=[],d.set(de,ye));let ue=V.textures;if(ye.length!==ue.length||ye[0]!==t.COLOR_ATTACHMENT0){for(let ae=0,ke=ue.length;ae<ke;ae++)ye[ae]=t.COLOR_ATTACHMENT0+ae;ye.length=ue.length,Pe=!0}}else ye[0]!==t.BACK&&(ye[0]=t.BACK,Pe=!0);Pe&&t.drawBuffers(ye)}function be(V){return m!==V?(t.useProgram(V),m=V,!0):!1}let Je={[Jr]:t.FUNC_ADD,[_m]:t.FUNC_SUBTRACT,[Mm]:t.FUNC_REVERSE_SUBTRACT};Je[Sm]=t.MIN,Je[wm]=t.MAX;let D={[Tm]:t.ZERO,[Em]:t.ONE,[Am]:t.SRC_COLOR,[fc]:t.SRC_ALPHA,[Lm]:t.SRC_ALPHA_SATURATE,[Im]:t.DST_COLOR,[bm]:t.DST_ALPHA,[Cm]:t.ONE_MINUS_SRC_COLOR,[dc]:t.ONE_MINUS_SRC_ALPHA,[Pm]:t.ONE_MINUS_DST_COLOR,[Rm]:t.ONE_MINUS_DST_ALPHA,[Dm]:t.CONSTANT_COLOR,[km]:t.ONE_MINUS_CONSTANT_COLOR,[Um]:t.CONSTANT_ALPHA,[zm]:t.ONE_MINUS_CONSTANT_ALPHA};function at(V,de,ye,Pe,ue,ae,ke,it,kt,wt){if(V===gr){g===!0&&(oe(t.BLEND),g=!1);return}if(g===!1&&(Z(t.BLEND),g=!0),V!==ym){if(V!==x||wt!==S){if((p!==Jr||y!==Jr)&&(t.blendEquation(t.FUNC_ADD),p=Jr,y=Jr),wt)switch(V){case ur:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case jn:t.blendFunc(t.ONE,t.ONE);break;case Df:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case kf:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ur:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case jn:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Df:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}v=null,_=null,M=null,A=null,w.set(0,0,0),R=0,x=V,S=wt}return}ue=ue||de,ae=ae||ye,ke=ke||Pe,(de!==p||ue!==y)&&(t.blendEquationSeparate(Je[de],Je[ue]),p=de,y=ue),(ye!==v||Pe!==_||ae!==M||ke!==A)&&(t.blendFuncSeparate(D[ye],D[Pe],D[ae],D[ke]),v=ye,_=Pe,M=ae,A=ke),(it.equals(w)===!1||kt!==R)&&(t.blendColor(it.r,it.g,it.b,kt),w.copy(it),R=kt),x=V,S=!1}function Ae(V,de){V.side===Gt?oe(t.CULL_FACE):Z(t.CULL_FACE);let ye=V.side===mn;de&&(ye=!ye),se(ye),V.blending===ur&&V.transparent===!1?at(gr):at(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),s.setMask(V.colorWrite);let Pe=V.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Re(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Z(t.SAMPLE_ALPHA_TO_COVERAGE):oe(t.SAMPLE_ALPHA_TO_COVERAGE)}function se(V){T!==V&&(V?t.frontFace(t.CW):t.frontFace(t.CCW),T=V)}function Ee(V){V!==gm?(Z(t.CULL_FACE),V!==I&&(V===Pf?t.cullFace(t.BACK):V===xm?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):oe(t.CULL_FACE),I=V}function xt(V){V!==k&&(z&&t.lineWidth(V),k=V)}function Re(V,de,ye){V?(Z(t.POLYGON_OFFSET_FILL),(B!==de||W!==ye)&&(t.polygonOffset(de,ye),B=de,W=ye)):oe(t.POLYGON_OFFSET_FILL)}function et(V){V?Z(t.SCISSOR_TEST):oe(t.SCISSOR_TEST)}function Ge(V){V===void 0&&(V=t.TEXTURE0+q-1),Q!==V&&(t.activeTexture(V),Q=V)}function Ye(V,de,ye){ye===void 0&&(Q===null?ye=t.TEXTURE0+q-1:ye=Q);let Pe=re[ye];Pe===void 0&&(Pe={type:void 0,texture:void 0},re[ye]=Pe),(Pe.type!==V||Pe.texture!==de)&&(Q!==ye&&(t.activeTexture(ye),Q=ye),t.bindTexture(V,de||U[V]),Pe.type=V,Pe.texture=de)}function P(){let V=re[Q];V!==void 0&&V.type!==void 0&&(t.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function C(){try{t.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{t.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(){try{t.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{t.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{t.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ze(){try{t.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ge(){try{t.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Le(){try{t.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ne(){try{t.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function le(){try{t.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Se(V){Ue.equals(V)===!1&&(t.scissor(V.x,V.y,V.z,V.w),Ue.copy(V))}function We(V){ve.equals(V)===!1&&(t.viewport(V.x,V.y,V.z,V.w),ve.copy(V))}function Fe(V,de){let ye=u.get(de);ye===void 0&&(ye=new WeakMap,u.set(de,ye));let Pe=ye.get(V);Pe===void 0&&(Pe=t.getUniformBlockIndex(de,V.name),ye.set(V,Pe))}function we(V,de){let Pe=u.get(de).get(V);l.get(de)!==Pe&&(t.uniformBlockBinding(de,Pe,V.__bindingPointIndex),l.set(de,Pe))}function st(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),h={},Q=null,re={},f={},d=new WeakMap,c=[],m=null,g=!1,x=null,p=null,v=null,_=null,y=null,M=null,A=null,w=new nt(0,0,0),R=0,S=!1,T=null,I=null,k=null,B=null,W=null,Ue.set(0,0,t.canvas.width,t.canvas.height),ve.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Z,disable:oe,bindFramebuffer:Me,drawBuffers:xe,useProgram:be,setBlending:at,setMaterial:Ae,setFlipSided:se,setCullFace:Ee,setLineWidth:xt,setPolygonOffset:Re,setScissorTest:et,activeTexture:Ge,bindTexture:Ye,unbindTexture:P,compressedTexImage2D:C,compressedTexImage3D:Y,texImage2D:Ne,texImage3D:le,updateUBOMapping:Fe,uniformBlockBinding:we,texStorage2D:ge,texStorage3D:Le,texSubImage2D:ee,texSubImage3D:$,compressedTexSubImage2D:K,compressedTexSubImage3D:ze,scissor:Se,viewport:We,reset:st}}function mw(t,e,n,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new je,h=new WeakMap,f,d=new WeakMap,c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,C){return c?new OffscreenCanvas(P,C):Uo("canvas")}function g(P,C,Y){let ee=1,$=Ye(P);if(($.width>Y||$.height>Y)&&(ee=Y/Math.max($.width,$.height)),ee<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let K=Math.floor(ee*$.width),ze=Math.floor(ee*$.height);f===void 0&&(f=m(K,ze));let ge=C?m(K,ze):f;return ge.width=K,ge.height=ze,ge.getContext("2d").drawImage(P,0,0,K,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+K+"x"+ze+")."),ge}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),P;return P}function x(P){return P.generateMipmaps}function p(P){t.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?t.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(P,C,Y,ee,$=!1){if(P!==null){if(t[P]!==void 0)return t[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=C;if(C===t.RED&&(Y===t.FLOAT&&(K=t.R32F),Y===t.HALF_FLOAT&&(K=t.R16F),Y===t.UNSIGNED_BYTE&&(K=t.R8)),C===t.RED_INTEGER&&(Y===t.UNSIGNED_BYTE&&(K=t.R8UI),Y===t.UNSIGNED_SHORT&&(K=t.R16UI),Y===t.UNSIGNED_INT&&(K=t.R32UI),Y===t.BYTE&&(K=t.R8I),Y===t.SHORT&&(K=t.R16I),Y===t.INT&&(K=t.R32I)),C===t.RG&&(Y===t.FLOAT&&(K=t.RG32F),Y===t.HALF_FLOAT&&(K=t.RG16F),Y===t.UNSIGNED_BYTE&&(K=t.RG8)),C===t.RG_INTEGER&&(Y===t.UNSIGNED_BYTE&&(K=t.RG8UI),Y===t.UNSIGNED_SHORT&&(K=t.RG16UI),Y===t.UNSIGNED_INT&&(K=t.RG32UI),Y===t.BYTE&&(K=t.RG8I),Y===t.SHORT&&(K=t.RG16I),Y===t.INT&&(K=t.RG32I)),C===t.RGB_INTEGER&&(Y===t.UNSIGNED_BYTE&&(K=t.RGB8UI),Y===t.UNSIGNED_SHORT&&(K=t.RGB16UI),Y===t.UNSIGNED_INT&&(K=t.RGB32UI),Y===t.BYTE&&(K=t.RGB8I),Y===t.SHORT&&(K=t.RGB16I),Y===t.INT&&(K=t.RGB32I)),C===t.RGBA_INTEGER&&(Y===t.UNSIGNED_BYTE&&(K=t.RGBA8UI),Y===t.UNSIGNED_SHORT&&(K=t.RGBA16UI),Y===t.UNSIGNED_INT&&(K=t.RGBA32UI),Y===t.BYTE&&(K=t.RGBA8I),Y===t.SHORT&&(K=t.RGBA16I),Y===t.INT&&(K=t.RGBA32I)),C===t.RGB&&(Y===t.UNSIGNED_INT_5_9_9_9_REV&&(K=t.RGB9_E5),Y===t.UNSIGNED_INT_10F_11F_11F_REV&&(K=t.R11F_G11F_B10F)),C===t.RGBA){let ze=$?Do:yt.getTransfer(ee);Y===t.FLOAT&&(K=t.RGBA32F),Y===t.HALF_FLOAT&&(K=t.RGBA16F),Y===t.UNSIGNED_BYTE&&(K=ze===Tt?t.SRGB8_ALPHA8:t.RGBA8),Y===t.UNSIGNED_SHORT_4_4_4_4&&(K=t.RGBA4),Y===t.UNSIGNED_SHORT_5_5_5_1&&(K=t.RGB5_A1)}return(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(P,C){let Y;return P?C===null||C===ns||C===za?Y=t.DEPTH24_STENCIL8:C===Ti?Y=t.DEPTH32F_STENCIL8:C===ka&&(Y=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ns||C===za?Y=t.DEPTH_COMPONENT24:C===Ti?Y=t.DEPTH_COMPONENT32F:C===ka&&(Y=t.DEPTH_COMPONENT16),Y}function M(P,C){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==zn&&P.minFilter!==wi?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function A(P){let C=P.target;C.removeEventListener("dispose",A),R(C),C.isVideoTexture&&h.delete(C)}function w(P){let C=P.target;C.removeEventListener("dispose",w),T(C)}function R(P){let C=i.get(P);if(C.__webglInit===void 0)return;let Y=P.source,ee=d.get(Y);if(ee){let $=ee[C.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(P),Object.keys(ee).length===0&&d.delete(Y)}i.remove(P)}function S(P){let C=i.get(P);t.deleteTexture(C.__webglTexture);let Y=P.source,ee=d.get(Y);delete ee[C.__cacheKey],a.memory.textures--}function T(P){let C=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(C.__webglFramebuffer[ee]))for(let $=0;$<C.__webglFramebuffer[ee].length;$++)t.deleteFramebuffer(C.__webglFramebuffer[ee][$]);else t.deleteFramebuffer(C.__webglFramebuffer[ee]);C.__webglDepthbuffer&&t.deleteRenderbuffer(C.__webglDepthbuffer[ee])}else{if(Array.isArray(C.__webglFramebuffer))for(let ee=0;ee<C.__webglFramebuffer.length;ee++)t.deleteFramebuffer(C.__webglFramebuffer[ee]);else t.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&t.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&t.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ee=0;ee<C.__webglColorRenderbuffer.length;ee++)C.__webglColorRenderbuffer[ee]&&t.deleteRenderbuffer(C.__webglColorRenderbuffer[ee]);C.__webglDepthRenderbuffer&&t.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Y=P.textures;for(let ee=0,$=Y.length;ee<$;ee++){let K=i.get(Y[ee]);K.__webglTexture&&(t.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(Y[ee])}i.remove(P)}let I=0;function k(){I=0}function B(){let P=I;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),I+=1,P}function W(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function q(P,C){let Y=i.get(P);if(P.isVideoTexture&&et(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let ee=P.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(Y,P,C);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,Y.__webglTexture,t.TEXTURE0+C)}function z(P,C){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){U(Y,P,C);return}n.bindTexture(t.TEXTURE_2D_ARRAY,Y.__webglTexture,t.TEXTURE0+C)}function L(P,C){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){U(Y,P,C);return}n.bindTexture(t.TEXTURE_3D,Y.__webglTexture,t.TEXTURE0+C)}function N(P,C){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){Z(Y,P,C);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Y.__webglTexture,t.TEXTURE0+C)}let Q={[pc]:t.REPEAT,[Zr]:t.CLAMP_TO_EDGE,[mc]:t.MIRRORED_REPEAT},re={[zn]:t.NEAREST,[qm]:t.NEAREST_MIPMAP_NEAREST,[Ko]:t.NEAREST_MIPMAP_LINEAR,[wi]:t.LINEAR,[Zc]:t.LINEAR_MIPMAP_NEAREST,[ts]:t.LINEAR_MIPMAP_LINEAR},ne={[jm]:t.NEVER,[i0]:t.ALWAYS,[Km]:t.LESS,[Wf]:t.LEQUAL,[Qm]:t.EQUAL,[n0]:t.GEQUAL,[e0]:t.GREATER,[t0]:t.NOTEQUAL};function pe(P,C){if(C.type===Ti&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===wi||C.magFilter===Zc||C.magFilter===Ko||C.magFilter===ts||C.minFilter===wi||C.minFilter===Zc||C.minFilter===Ko||C.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(P,t.TEXTURE_WRAP_S,Q[C.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,Q[C.wrapT]),(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,t.TEXTURE_WRAP_R,Q[C.wrapR]),t.texParameteri(P,t.TEXTURE_MAG_FILTER,re[C.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,re[C.minFilter]),C.compareFunction&&(t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,ne[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===zn||C.minFilter!==Ko&&C.minFilter!==ts||C.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Ue(P,C){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",A));let ee=C.source,$=d.get(ee);$===void 0&&($={},d.set(ee,$));let K=W(C);if(K!==P.__cacheKey){$[K]===void 0&&($[K]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),$[K].usedTimes++;let ze=$[P.__cacheKey];ze!==void 0&&($[P.__cacheKey].usedTimes--,ze.usedTimes===0&&S(C)),P.__cacheKey=K,P.__webglTexture=$[K].texture}return Y}function ve(P,C,Y){return Math.floor(Math.floor(P/Y)/C)}function ce(P,C,Y,ee){let K=P.updateRanges;if(K.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,C.width,C.height,Y,ee,C.data);else{K.sort((le,Se)=>le.start-Se.start);let ze=0;for(let le=1;le<K.length;le++){let Se=K[ze],We=K[le],Fe=Se.start+Se.count,we=ve(We.start,C.width,4),st=ve(Se.start,C.width,4);We.start<=Fe+1&&we===st&&ve(We.start+We.count-1,C.width,4)===we?Se.count=Math.max(Se.count,We.start+We.count-Se.start):(++ze,K[ze]=We)}K.length=ze+1;let ge=t.getParameter(t.UNPACK_ROW_LENGTH),Le=t.getParameter(t.UNPACK_SKIP_PIXELS),Ne=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,C.width);for(let le=0,Se=K.length;le<Se;le++){let We=K[le],Fe=Math.floor(We.start/4),we=Math.ceil(We.count/4),st=Fe%C.width,V=Math.floor(Fe/C.width),de=we,ye=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,st),t.pixelStorei(t.UNPACK_SKIP_ROWS,V),n.texSubImage2D(t.TEXTURE_2D,0,st,V,de,ye,Y,ee,C.data)}P.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,ge),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(t.UNPACK_SKIP_ROWS,Ne)}}function U(P,C,Y){let ee=t.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ee=t.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ee=t.TEXTURE_3D);let $=Ue(P,C),K=C.source;n.bindTexture(ee,P.__webglTexture,t.TEXTURE0+Y);let ze=i.get(K);if(K.version!==ze.__version||$===!0){n.activeTexture(t.TEXTURE0+Y);let ge=yt.getPrimaries(yt.workingColorSpace),Le=C.colorSpace===vr?null:yt.getPrimaries(C.colorSpace),Ne=C.colorSpace===vr||ge===Le?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let le=g(C.image,!1,r.maxTextureSize);le=Ge(C,le);let Se=s.convert(C.format,C.colorSpace),We=s.convert(C.type),Fe=_(C.internalFormat,Se,We,C.colorSpace,C.isVideoTexture);pe(ee,C);let we,st=C.mipmaps,V=C.isVideoTexture!==!0,de=ze.__version===void 0||$===!0,ye=K.dataReady,Pe=M(C,le);if(C.isDepthTexture)Fe=y(C.format===Na,C.type),de&&(V?n.texStorage2D(t.TEXTURE_2D,1,Fe,le.width,le.height):n.texImage2D(t.TEXTURE_2D,0,Fe,le.width,le.height,0,Se,We,null));else if(C.isDataTexture)if(st.length>0){V&&de&&n.texStorage2D(t.TEXTURE_2D,Pe,Fe,st[0].width,st[0].height);for(let ue=0,ae=st.length;ue<ae;ue++)we=st[ue],V?ye&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,we.width,we.height,Se,We,we.data):n.texImage2D(t.TEXTURE_2D,ue,Fe,we.width,we.height,0,Se,We,we.data);C.generateMipmaps=!1}else V?(de&&n.texStorage2D(t.TEXTURE_2D,Pe,Fe,le.width,le.height),ye&&ce(C,le,Se,We)):n.texImage2D(t.TEXTURE_2D,0,Fe,le.width,le.height,0,Se,We,le.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){V&&de&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Pe,Fe,st[0].width,st[0].height,le.depth);for(let ue=0,ae=st.length;ue<ae;ue++)if(we=st[ue],C.format!==ci)if(Se!==null)if(V){if(ye)if(C.layerUpdates.size>0){let ke=jf(we.width,we.height,C.format,C.type);for(let it of C.layerUpdates){let kt=we.data.subarray(it*ke/we.data.BYTES_PER_ELEMENT,(it+1)*ke/we.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,it,we.width,we.height,1,Se,kt)}C.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,we.width,we.height,le.depth,Se,we.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ue,Fe,we.width,we.height,le.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?ye&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,we.width,we.height,le.depth,Se,We,we.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ue,Fe,we.width,we.height,le.depth,0,Se,We,we.data)}else{V&&de&&n.texStorage2D(t.TEXTURE_2D,Pe,Fe,st[0].width,st[0].height);for(let ue=0,ae=st.length;ue<ae;ue++)we=st[ue],C.format!==ci?Se!==null?V?ye&&n.compressedTexSubImage2D(t.TEXTURE_2D,ue,0,0,we.width,we.height,Se,we.data):n.compressedTexImage2D(t.TEXTURE_2D,ue,Fe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?ye&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,we.width,we.height,Se,We,we.data):n.texImage2D(t.TEXTURE_2D,ue,Fe,we.width,we.height,0,Se,We,we.data)}else if(C.isDataArrayTexture)if(V){if(de&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Pe,Fe,le.width,le.height,le.depth),ye)if(C.layerUpdates.size>0){let ue=jf(le.width,le.height,C.format,C.type);for(let ae of C.layerUpdates){let ke=le.data.subarray(ae*ue/le.data.BYTES_PER_ELEMENT,(ae+1)*ue/le.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ae,le.width,le.height,1,Se,We,ke)}C.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Se,We,le.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Fe,le.width,le.height,le.depth,0,Se,We,le.data);else if(C.isData3DTexture)V?(de&&n.texStorage3D(t.TEXTURE_3D,Pe,Fe,le.width,le.height,le.depth),ye&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Se,We,le.data)):n.texImage3D(t.TEXTURE_3D,0,Fe,le.width,le.height,le.depth,0,Se,We,le.data);else if(C.isFramebufferTexture){if(de)if(V)n.texStorage2D(t.TEXTURE_2D,Pe,Fe,le.width,le.height);else{let ue=le.width,ae=le.height;for(let ke=0;ke<Pe;ke++)n.texImage2D(t.TEXTURE_2D,ke,Fe,ue,ae,0,Se,We,null),ue>>=1,ae>>=1}}else if(st.length>0){if(V&&de){let ue=Ye(st[0]);n.texStorage2D(t.TEXTURE_2D,Pe,Fe,ue.width,ue.height)}for(let ue=0,ae=st.length;ue<ae;ue++)we=st[ue],V?ye&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,Se,We,we):n.texImage2D(t.TEXTURE_2D,ue,Fe,Se,We,we);C.generateMipmaps=!1}else if(V){if(de){let ue=Ye(le);n.texStorage2D(t.TEXTURE_2D,Pe,Fe,ue.width,ue.height)}ye&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Se,We,le)}else n.texImage2D(t.TEXTURE_2D,0,Fe,Se,We,le);x(C)&&p(ee),ze.__version=K.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function Z(P,C,Y){if(C.image.length!==6)return;let ee=Ue(P,C),$=C.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+Y);let K=i.get($);if($.version!==K.__version||ee===!0){n.activeTexture(t.TEXTURE0+Y);let ze=yt.getPrimaries(yt.workingColorSpace),ge=C.colorSpace===vr?null:yt.getPrimaries(C.colorSpace),Le=C.colorSpace===vr||ze===ge?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Ne=C.isCompressedTexture||C.image[0].isCompressedTexture,le=C.image[0]&&C.image[0].isDataTexture,Se=[];for(let ae=0;ae<6;ae++)!Ne&&!le?Se[ae]=g(C.image[ae],!0,r.maxCubemapSize):Se[ae]=le?C.image[ae].image:C.image[ae],Se[ae]=Ge(C,Se[ae]);let We=Se[0],Fe=s.convert(C.format,C.colorSpace),we=s.convert(C.type),st=_(C.internalFormat,Fe,we,C.colorSpace),V=C.isVideoTexture!==!0,de=K.__version===void 0||ee===!0,ye=$.dataReady,Pe=M(C,We);pe(t.TEXTURE_CUBE_MAP,C);let ue;if(Ne){V&&de&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Pe,st,We.width,We.height);for(let ae=0;ae<6;ae++){ue=Se[ae].mipmaps;for(let ke=0;ke<ue.length;ke++){let it=ue[ke];C.format!==ci?Fe!==null?V?ye&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke,0,0,it.width,it.height,Fe,it.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke,st,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke,0,0,it.width,it.height,Fe,we,it.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke,st,it.width,it.height,0,Fe,we,it.data)}}}else{if(ue=C.mipmaps,V&&de){ue.length>0&&Pe++;let ae=Ye(Se[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Pe,st,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(le){V?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Se[ae].width,Se[ae].height,Fe,we,Se[ae].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,st,Se[ae].width,Se[ae].height,0,Fe,we,Se[ae].data);for(let ke=0;ke<ue.length;ke++){let kt=ue[ke].image[ae].image;V?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke+1,0,0,kt.width,kt.height,Fe,we,kt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke+1,st,kt.width,kt.height,0,Fe,we,kt.data)}}else{V?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Fe,we,Se[ae]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,st,Fe,we,Se[ae]);for(let ke=0;ke<ue.length;ke++){let it=ue[ke];V?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke+1,0,0,Fe,we,it.image[ae]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke+1,st,Fe,we,it.image[ae])}}}x(C)&&p(t.TEXTURE_CUBE_MAP),K.__version=$.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function oe(P,C,Y,ee,$,K){let ze=s.convert(Y.format,Y.colorSpace),ge=s.convert(Y.type),Le=_(Y.internalFormat,ze,ge,Y.colorSpace),Ne=i.get(C),le=i.get(Y);if(le.__renderTarget=C,!Ne.__hasExternalTextures){let Se=Math.max(1,C.width>>K),We=Math.max(1,C.height>>K);$===t.TEXTURE_3D||$===t.TEXTURE_2D_ARRAY?n.texImage3D($,K,Le,Se,We,C.depth,0,ze,ge,null):n.texImage2D($,K,Le,Se,We,0,ze,ge,null)}n.bindFramebuffer(t.FRAMEBUFFER,P),Re(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ee,$,le.__webglTexture,0,xt(C)):($===t.TEXTURE_2D||$>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ee,$,le.__webglTexture,K),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Me(P,C,Y){if(t.bindRenderbuffer(t.RENDERBUFFER,P),C.depthBuffer){let ee=C.depthTexture,$=ee&&ee.isDepthTexture?ee.type:null,K=y(C.stencilBuffer,$),ze=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=xt(C);Re(C)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ge,K,C.width,C.height):Y?t.renderbufferStorageMultisample(t.RENDERBUFFER,ge,K,C.width,C.height):t.renderbufferStorage(t.RENDERBUFFER,K,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ze,t.RENDERBUFFER,P)}else{let ee=C.textures;for(let $=0;$<ee.length;$++){let K=ee[$],ze=s.convert(K.format,K.colorSpace),ge=s.convert(K.type),Le=_(K.internalFormat,ze,ge,K.colorSpace),Ne=xt(C);Y&&Re(C)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ne,Le,C.width,C.height):Re(C)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ne,Le,C.width,C.height):t.renderbufferStorage(t.RENDERBUFFER,Le,C.width,C.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function xe(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(C.depthTexture);ee.__renderTarget=C,(!ee.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),q(C.depthTexture,0);let $=ee.__webglTexture,K=xt(C);if(C.depthTexture.format===Aa)Re(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,$,0,K):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,$,0);else if(C.depthTexture.format===Na)Re(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,$,0,K):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function be(P){let C=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let ee=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ee){let $=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ee.removeEventListener("dispose",$)};ee.addEventListener("dispose",$),C.__depthDisposeCallback=$}C.__boundDepthTexture=ee}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let ee=P.texture.mipmaps;ee&&ee.length>0?xe(C.__webglFramebuffer[0],P):xe(C.__webglFramebuffer,P)}else if(Y){C.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer[ee]),C.__webglDepthbuffer[ee]===void 0)C.__webglDepthbuffer[ee]=t.createRenderbuffer(),Me(C.__webglDepthbuffer[ee],P,!1);else{let $=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,K=C.__webglDepthbuffer[ee];t.bindRenderbuffer(t.RENDERBUFFER,K),t.framebufferRenderbuffer(t.FRAMEBUFFER,$,t.RENDERBUFFER,K)}}else{let ee=P.texture.mipmaps;if(ee&&ee.length>0?n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=t.createRenderbuffer(),Me(C.__webglDepthbuffer,P,!1);else{let $=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,K=C.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,K),t.framebufferRenderbuffer(t.FRAMEBUFFER,$,t.RENDERBUFFER,K)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Je(P,C,Y){let ee=i.get(P);C!==void 0&&oe(ee.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Y!==void 0&&be(P)}function D(P){let C=P.texture,Y=i.get(P),ee=i.get(C);P.addEventListener("dispose",w);let $=P.textures,K=P.isWebGLCubeRenderTarget===!0,ze=$.length>1;if(ze||(ee.__webglTexture===void 0&&(ee.__webglTexture=t.createTexture()),ee.__version=C.version,a.memory.textures++),K){Y.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer[ge]=[];for(let Le=0;Le<C.mipmaps.length;Le++)Y.__webglFramebuffer[ge][Le]=t.createFramebuffer()}else Y.__webglFramebuffer[ge]=t.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ge=0;ge<C.mipmaps.length;ge++)Y.__webglFramebuffer[ge]=t.createFramebuffer()}else Y.__webglFramebuffer=t.createFramebuffer();if(ze)for(let ge=0,Le=$.length;ge<Le;ge++){let Ne=i.get($[ge]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=t.createTexture(),a.memory.textures++)}if(P.samples>0&&Re(P)===!1){Y.__webglMultisampledFramebuffer=t.createFramebuffer(),Y.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ge=0;ge<$.length;ge++){let Le=$[ge];Y.__webglColorRenderbuffer[ge]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Y.__webglColorRenderbuffer[ge]);let Ne=s.convert(Le.format,Le.colorSpace),le=s.convert(Le.type),Se=_(Le.internalFormat,Ne,le,Le.colorSpace,P.isXRRenderTarget===!0),We=xt(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,We,Se,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,Y.__webglColorRenderbuffer[ge])}t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=t.createRenderbuffer(),Me(Y.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(K){n.bindTexture(t.TEXTURE_CUBE_MAP,ee.__webglTexture),pe(t.TEXTURE_CUBE_MAP,C);for(let ge=0;ge<6;ge++)if(C.mipmaps&&C.mipmaps.length>0)for(let Le=0;Le<C.mipmaps.length;Le++)oe(Y.__webglFramebuffer[ge][Le],P,C,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Le);else oe(Y.__webglFramebuffer[ge],P,C,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);x(C)&&p(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ze){for(let ge=0,Le=$.length;ge<Le;ge++){let Ne=$[ge],le=i.get(Ne),Se=t.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Se=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Se,le.__webglTexture),pe(Se,Ne),oe(Y.__webglFramebuffer,P,Ne,t.COLOR_ATTACHMENT0+ge,Se,0),x(Ne)&&p(Se)}n.unbindTexture()}else{let ge=t.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ge=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ge,ee.__webglTexture),pe(ge,C),C.mipmaps&&C.mipmaps.length>0)for(let Le=0;Le<C.mipmaps.length;Le++)oe(Y.__webglFramebuffer[Le],P,C,t.COLOR_ATTACHMENT0,ge,Le);else oe(Y.__webglFramebuffer,P,C,t.COLOR_ATTACHMENT0,ge,0);x(C)&&p(ge),n.unbindTexture()}P.depthBuffer&&be(P)}function at(P){let C=P.textures;for(let Y=0,ee=C.length;Y<ee;Y++){let $=C[Y];if(x($)){let K=v(P),ze=i.get($).__webglTexture;n.bindTexture(K,ze),p(K),n.unbindTexture()}}}let Ae=[],se=[];function Ee(P){if(P.samples>0){if(Re(P)===!1){let C=P.textures,Y=P.width,ee=P.height,$=t.COLOR_BUFFER_BIT,K=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ze=i.get(P),ge=C.length>1;if(ge)for(let Ne=0;Ne<C.length;Ne++)n.bindFramebuffer(t.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ne,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ze.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ne,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer);let Le=P.texture.mipmaps;Le&&Le.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Ne=0;Ne<C.length;Ne++){if(P.resolveDepthBuffer&&(P.depthBuffer&&($|=t.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&($|=t.STENCIL_BUFFER_BIT)),ge){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ze.__webglColorRenderbuffer[Ne]);let le=i.get(C[Ne]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,le,0)}t.blitFramebuffer(0,0,Y,ee,0,0,Y,ee,$,t.NEAREST),l===!0&&(Ae.length=0,se.length=0,Ae.push(t.COLOR_ATTACHMENT0+Ne),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ae.push(K),se.push(K),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,se)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ae))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ge)for(let Ne=0;Ne<C.length;Ne++){n.bindFramebuffer(t.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ne,t.RENDERBUFFER,ze.__webglColorRenderbuffer[Ne]);let le=i.get(C[Ne]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ze.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ne,t.TEXTURE_2D,le,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let C=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[C])}}}function xt(P){return Math.min(r.maxSamples,P.samples)}function Re(P){let C=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function et(P){let C=a.render.frame;h.get(P)!==C&&(h.set(P,C),P.update())}function Ge(P,C){let Y=P.colorSpace,ee=P.format,$=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Es&&Y!==vr&&(yt.getTransfer(Y)===Tt?(ee!==ci||$!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),C}function Ye(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=q,this.setTexture2DArray=z,this.setTexture3D=L,this.setTextureCube=N,this.rebindTextures=Je,this.setupRenderTarget=D,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Re}function gw(t,e){function n(i,r=vr){let s,a=yt.getTransfer(r);if(i===Oi)return t.UNSIGNED_BYTE;if(i===Jc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===jc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Of)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Bf)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nf)return t.BYTE;if(i===Ff)return t.SHORT;if(i===ka)return t.UNSIGNED_SHORT;if(i===$c)return t.INT;if(i===ns)return t.UNSIGNED_INT;if(i===Ti)return t.FLOAT;if(i===Ua)return t.HALF_FLOAT;if(i===Vf)return t.ALPHA;if(i===Hf)return t.RGB;if(i===ci)return t.RGBA;if(i===Aa)return t.DEPTH_COMPONENT;if(i===Na)return t.DEPTH_STENCIL;if(i===Kc)return t.RED;if(i===Qc)return t.RED_INTEGER;if(i===Gf)return t.RG;if(i===eu)return t.RG_INTEGER;if(i===tu)return t.RGBA_INTEGER;if(i===Qo||i===el||i===tl||i===nl)if(a===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Qo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===el)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===nl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Qo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===el)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===nl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nu||i===iu||i===ru||i===su)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===nu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===iu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ru)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===su)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===au||i===ou||i===lu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===au||i===ou)return a===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===lu)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===cu||i===uu||i===hu||i===fu||i===du||i===pu||i===mu||i===gu||i===xu||i===vu||i===yu||i===_u||i===Mu||i===Su)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===cu)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uu)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hu)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fu)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===du)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pu)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mu)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gu)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xu)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vu)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yu)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_u)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mu)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Su)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wu||i===Tu||i===Eu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===wu)return a===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Au||i===Cu||i===bu||i===Ru)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Au)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Cu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ru)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===za?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var xw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vw=`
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

}`,ud=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new qo(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new pn({vertexShader:xw,fragmentShader:vw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Kt(new $n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hd=class extends hr{constructor(e,n){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,u=null,h=null,f=null,d=null,c=null,m=null,g=typeof XRWebGLBinding<"u",x=new ud,p={},v=n.getContextAttributes(),_=null,y=null,M=[],A=[],w=new je,R=null,S=new ln;S.viewport=new qt;let T=new ln;T.viewport=new qt;let I=[S,T],k=new Fc,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let Z=M[U];return Z===void 0&&(Z=new Pa,M[U]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(U){let Z=M[U];return Z===void 0&&(Z=new Pa,M[U]=Z),Z.getGripSpace()},this.getHand=function(U){let Z=M[U];return Z===void 0&&(Z=new Pa,M[U]=Z),Z.getHandSpace()};function q(U){let Z=A.indexOf(U.inputSource);if(Z===-1)return;let oe=M[Z];oe!==void 0&&(oe.update(U.inputSource,U.frame,u||a),oe.dispatchEvent({type:U.type,data:U.inputSource}))}function z(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",L);for(let U=0;U<M.length;U++){let Z=A[U];Z!==null&&(A[U]=null,M[U].disconnect(Z))}B=null,W=null,x.reset();for(let U in p)delete p[U];e.setRenderTarget(_),c=null,d=null,f=null,r=null,y=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){s=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(U){u=U},this.getBaseLayer=function(){return d!==null?d:c},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(U){if(r=U,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",z),r.addEventListener("inputsourceschange",L),v.xrCompatible!==!0&&await n.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Me=null,xe=null;v.depth&&(xe=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,oe=v.stencil?Na:Aa,Me=v.stencil?za:ns);let be={colorFormat:n.RGBA8,depthFormat:xe,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(be),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new li(d.textureWidth,d.textureHeight,{format:ci,type:Oi,depthTexture:new Xo(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};c=new XRWebGLLayer(r,n,oe),r.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),y=new li(c.framebufferWidth,c.framebufferHeight,{format:ci,type:Oi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function L(U){for(let Z=0;Z<U.removed.length;Z++){let oe=U.removed[Z],Me=A.indexOf(oe);Me>=0&&(A[Me]=null,M[Me].disconnect(oe))}for(let Z=0;Z<U.added.length;Z++){let oe=U.added[Z],Me=A.indexOf(oe);if(Me===-1){for(let be=0;be<M.length;be++)if(be>=A.length){A.push(oe),Me=be;break}else if(A[be]===null){A[be]=oe,Me=be;break}if(Me===-1)break}let xe=M[Me];xe&&xe.connect(oe)}}let N=new G,Q=new G;function re(U,Z,oe){N.setFromMatrixPosition(Z.matrixWorld),Q.setFromMatrixPosition(oe.matrixWorld);let Me=N.distanceTo(Q),xe=Z.projectionMatrix.elements,be=oe.projectionMatrix.elements,Je=xe[14]/(xe[10]-1),D=xe[14]/(xe[10]+1),at=(xe[9]+1)/xe[5],Ae=(xe[9]-1)/xe[5],se=(xe[8]-1)/xe[0],Ee=(be[8]+1)/be[0],xt=Je*se,Re=Je*Ee,et=Me/(-se+Ee),Ge=et*-se;if(Z.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Ge),U.translateZ(et),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),xe[10]===-1)U.projectionMatrix.copy(Z.projectionMatrix),U.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Ye=Je+et,P=D+et,C=xt-Ge,Y=Re+(Me-Ge),ee=at*D/P*Ye,$=Ae*D/P*Ye;U.projectionMatrix.makePerspective(C,Y,ee,$,Ye,P),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function ne(U,Z){Z===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(Z.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(r===null)return;let Z=U.near,oe=U.far;x.texture!==null&&(x.depthNear>0&&(Z=x.depthNear),x.depthFar>0&&(oe=x.depthFar)),k.near=T.near=S.near=Z,k.far=T.far=S.far=oe,(B!==k.near||W!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),B=k.near,W=k.far),k.layers.mask=U.layers.mask|6,S.layers.mask=k.layers.mask&3,T.layers.mask=k.layers.mask&5;let Me=U.parent,xe=k.cameras;ne(k,Me);for(let be=0;be<xe.length;be++)ne(xe[be],Me);xe.length===2?re(k,S,T):k.projectionMatrix.copy(S.projectionMatrix),pe(U,k,Me)};function pe(U,Z,oe){oe===null?U.matrix.copy(Z.matrixWorld):(U.matrix.copy(oe.matrixWorld),U.matrix.invert(),U.matrix.multiply(Z.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(Z.projectionMatrix),U.projectionMatrixInverse.copy(Z.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=vc*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&c===null))return l},this.setFoveation=function(U){l=U,d!==null&&(d.fixedFoveation=U),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=U)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(k)},this.getCameraTexture=function(U){return p[U]};let Ue=null;function ve(U,Z){if(h=Z.getViewerPose(u||a),m=Z,h!==null){let oe=h.views;c!==null&&(e.setRenderTargetFramebuffer(y,c.framebuffer),e.setRenderTarget(y));let Me=!1;oe.length!==k.cameras.length&&(k.cameras.length=0,Me=!0);for(let D=0;D<oe.length;D++){let at=oe[D],Ae=null;if(c!==null)Ae=c.getViewport(at);else{let Ee=f.getViewSubImage(d,at);Ae=Ee.viewport,D===0&&(e.setRenderTargetTextures(y,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(y))}let se=I[D];se===void 0&&(se=new ln,se.layers.enable(D),se.viewport=new qt,I[D]=se),se.matrix.fromArray(at.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(at.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),D===0&&(k.matrix.copy(se.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Me===!0&&k.cameras.push(se)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){f=i.getBinding();let D=f.getDepthInformation(oe[0]);D&&D.isValid&&D.texture&&x.init(D,r.renderState)}if(xe&&xe.includes("camera-access")&&g){e.state.unbindTexture(),f=i.getBinding();for(let D=0;D<oe.length;D++){let at=oe[D].camera;if(at){let Ae=p[at];Ae||(Ae=new qo,p[at]=Ae);let se=f.getCameraImage(at);Ae.sourceTexture=se}}}}for(let oe=0;oe<M.length;oe++){let Me=A[oe],xe=M[oe];Me!==null&&xe!==void 0&&xe.update(Me,Z,u||a)}Ue&&Ue(U,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),m=null}let ce=new D0;ce.setAnimationLoop(ve),this.setAnimationLoop=function(U){Ue=U},this.dispose=function(){}}},Ds=new Ni,yw=new bt;function _w(t,e){function n(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,Yf(t)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function r(x,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(x,p):p.isMeshToonMaterial?(s(x,p),f(x,p)):p.isMeshPhongMaterial?(s(x,p),h(x,p)):p.isMeshStandardMaterial?(s(x,p),d(x,p),p.isMeshPhysicalMaterial&&c(x,p,y)):p.isMeshMatcapMaterial?(s(x,p),m(x,p)):p.isMeshDepthMaterial?s(x,p):p.isMeshDistanceMaterial?(s(x,p),g(x,p)):p.isMeshNormalMaterial?s(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,v,_):p.isSpriteMaterial?u(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,n(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,n(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,n(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===mn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,n(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===mn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,n(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,n(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let v=e.get(p),_=v.envMap,y=v.envMapRotation;_&&(x.envMap.value=_,Ds.copy(y),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),x.envMapRotation.value.setFromMatrix4(yw.makeRotationFromEuler(Ds)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,n(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,v,_){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*v,x.scale.value=_*.5,p.map&&(x.map.value=p.map,n(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,n(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,n(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,n(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function f(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function c(x,p,v){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let v=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Mw(t,e,n,i){let r={},s={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function u(v,_){let y=r[v.id];y===void 0&&(m(v),y=h(v),r[v.id]=y,v.addEventListener("dispose",x));let M=_.program;i.updateUBOMapping(v,M);let A=e.render.frame;s[v.id]!==A&&(d(v),s[v.id]=A)}function h(v){let _=f();v.__bindingPointIndex=_;let y=t.createBuffer(),M=v.__size,A=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,M,A),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,y),y}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=r[v.id],y=v.uniforms,M=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let A=0,w=y.length;A<w;A++){let R=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,T=R.length;S<T;S++){let I=R[S];if(c(I,A,S,M)===!0){let k=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],W=0;for(let q=0;q<B.length;q++){let z=B[q],L=g(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,t.bufferSubData(t.UNIFORM_BUFFER,k+W,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,W),W+=L.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,k,I.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function c(v,_,y,M){let A=v.value,w=_+"_"+y;if(M[w]===void 0)return typeof A=="number"||typeof A=="boolean"?M[w]=A:M[w]=A.clone(),!0;{let R=M[w];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return M[w]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function m(v){let _=v.uniforms,y=0,M=16;for(let w=0,R=_.length;w<R;w++){let S=Array.isArray(_[w])?_[w]:[_[w]];for(let T=0,I=S.length;T<I;T++){let k=S[T],B=Array.isArray(k.value)?k.value:[k.value];for(let W=0,q=B.length;W<q;W++){let z=B[W],L=g(z),N=y%M,Q=N%L.boundary,re=N+Q;y+=Q,re!==0&&M-re<L.storage&&(y+=M-re),k.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=L.storage}}}let A=y%M;return A>0&&(y+=M-A),v.__size=y,v.__cache={},this}function g(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function x(v){let _=v.target;_.removeEventListener("dispose",x);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),t.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(let v in r)t.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:l,update:u,dispose:p}}var ku=class{constructor(e={}){let{canvas:n=r0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let c;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=i.getContextAttributes().alpha}else c=a;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,v=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=on;let A=0,w=0,R=null,S=-1,T=null,I=new qt,k=new qt,B=null,W=new nt(0),q=0,z=n.width,L=n.height,N=1,Q=null,re=null,ne=new qt(0,0,z,L),pe=new qt(0,0,z,L),Ue=!1,ve=new Wo,ce=!1,U=!1,Z=new bt,oe=new G,Me=new qt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Je(){return R===null?N:1}let D=i;function at(b,H){return n.getContext(b,H)}try{let b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",ye,!1),n.addEventListener("webglcontextrestored",Pe,!1),n.addEventListener("webglcontextcreationerror",ue,!1),D===null){let H="webgl2";if(D=at(H,b),D===null)throw at(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ae,se,Ee,xt,Re,et,Ge,Ye,P,C,Y,ee,$,K,ze,ge,Le,Ne,le,Se,We,Fe,we,st;function V(){Ae=new OM(D),Ae.init(),Fe=new gw(D,Ae),se=new LM(D,Ae,e,Fe),Ee=new pw(D,Ae),se.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),xt=new HM(D),Re=new tw,et=new mw(D,Ae,Ee,Re,se,Fe,xt),Ge=new kM(y),Ye=new FM(y),P=new Zy(D),we=new IM(D,P),C=new BM(D,P,xt,we),Y=new WM(D,C,P,xt),le=new GM(D,se,et),ge=new DM(Re),ee=new ew(y,Ge,Ye,Ae,se,we,ge),$=new _w(y,Re),K=new iw,ze=new cw(Ae),Ne=new RM(y,Ge,Ye,Ee,Y,c,l),Le=new fw(y,Y,se),st=new Mw(D,xt,se,Ee),Se=new PM(D,Ae,xt),We=new VM(D,Ae,xt),xt.programs=ee.programs,y.capabilities=se,y.extensions=Ae,y.properties=Re,y.renderLists=K,y.shadowMap=Le,y.state=Ee,y.info=xt}V();let de=new hd(y,D);this.xr=de,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=Ae.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ae.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(b){b!==void 0&&(N=b,this.setSize(z,L,!1))},this.getSize=function(b){return b.set(z,L)},this.setSize=function(b,H,J=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=b,L=H,n.width=Math.floor(b*N),n.height=Math.floor(H*N),J===!0&&(n.style.width=b+"px",n.style.height=H+"px"),this.setViewport(0,0,b,H)},this.getDrawingBufferSize=function(b){return b.set(z*N,L*N).floor()},this.setDrawingBufferSize=function(b,H,J){z=b,L=H,N=J,n.width=Math.floor(b*J),n.height=Math.floor(H*J),this.setViewport(0,0,b,H)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(ne)},this.setViewport=function(b,H,J,j){b.isVector4?ne.set(b.x,b.y,b.z,b.w):ne.set(b,H,J,j),Ee.viewport(I.copy(ne).multiplyScalar(N).round())},this.getScissor=function(b){return b.copy(pe)},this.setScissor=function(b,H,J,j){b.isVector4?pe.set(b.x,b.y,b.z,b.w):pe.set(b,H,J,j),Ee.scissor(k.copy(pe).multiplyScalar(N).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(b){Ee.setScissorTest(Ue=b)},this.setOpaqueSort=function(b){Q=b},this.setTransparentSort=function(b){re=b},this.getClearColor=function(b){return b.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(b=!0,H=!0,J=!0){let j=0;if(b){let X=!1;if(R!==null){let fe=R.texture.format;X=fe===tu||fe===eu||fe===Qc}if(X){let fe=R.texture.type,Te=fe===Oi||fe===ns||fe===ka||fe===za||fe===Jc||fe===jc,De=Ne.getClearColor(),Ie=Ne.getClearAlpha(),qe=De.r,$e=De.g,Be=De.b;Te?(m[0]=qe,m[1]=$e,m[2]=Be,m[3]=Ie,D.clearBufferuiv(D.COLOR,0,m)):(g[0]=qe,g[1]=$e,g[2]=Be,g[3]=Ie,D.clearBufferiv(D.COLOR,0,g))}else j|=D.COLOR_BUFFER_BIT}H&&(j|=D.DEPTH_BUFFER_BIT),J&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ye,!1),n.removeEventListener("webglcontextrestored",Pe,!1),n.removeEventListener("webglcontextcreationerror",ue,!1),Ne.dispose(),K.dispose(),ze.dispose(),Re.dispose(),Ge.dispose(),Ye.dispose(),Y.dispose(),we.dispose(),st.dispose(),ee.dispose(),de.dispose(),de.removeEventListener("sessionstart",Li),de.removeEventListener("sessionend",Bp),xs.stop()};function ye(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let b=xt.autoReset,H=Le.enabled,J=Le.autoUpdate,j=Le.needsUpdate,X=Le.type;V(),xt.autoReset=b,Le.enabled=H,Le.autoUpdate=J,Le.needsUpdate=j,Le.type=X}function ue(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ae(b){let H=b.target;H.removeEventListener("dispose",ae),ke(H)}function ke(b){it(b),Re.remove(b)}function it(b){let H=Re.get(b).programs;H!==void 0&&(H.forEach(function(J){ee.releaseProgram(J)}),b.isShaderMaterial&&ee.releaseShaderCache(b))}this.renderBufferDirect=function(b,H,J,j,X,fe){H===null&&(H=xe);let Te=X.isMesh&&X.matrixWorld.determinant()<0,De=ry(b,H,J,j,X);Ee.setMaterial(j,Te);let Ie=J.index,qe=1;if(j.wireframe===!0){if(Ie=C.getWireframeAttribute(J),Ie===void 0)return;qe=2}let $e=J.drawRange,Be=J.attributes.position,pt=$e.start*qe,At=($e.start+$e.count)*qe;fe!==null&&(pt=Math.max(pt,fe.start*qe),At=Math.min(At,(fe.start+fe.count)*qe)),Ie!==null?(pt=Math.max(pt,0),At=Math.min(At,Ie.count)):Be!=null&&(pt=Math.max(pt,0),At=Math.min(At,Be.count));let Xt=At-pt;if(Xt<0||Xt===1/0)return;we.setup(X,j,De,J,Ie);let zt,Dt=Se;if(Ie!==null&&(zt=P.get(Ie),Dt=We,Dt.setIndex(zt)),X.isMesh)j.wireframe===!0?(Ee.setLineWidth(j.wireframeLinewidth*Je()),Dt.setMode(D.LINES)):Dt.setMode(D.TRIANGLES);else if(X.isLine){let Ve=j.linewidth;Ve===void 0&&(Ve=1),Ee.setLineWidth(Ve*Je()),X.isLineSegments?Dt.setMode(D.LINES):X.isLineLoop?Dt.setMode(D.LINE_LOOP):Dt.setMode(D.LINE_STRIP)}else X.isPoints?Dt.setMode(D.POINTS):X.isSprite&&Dt.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Ca("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Dt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))Dt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ve=X._multiDrawStarts,Vt=X._multiDrawCounts,Mt=X._multiDrawCount,Xn=Ie?P.get(Ie).bytesPerElement:1,oa=Re.get(j).currentProgram.getUniforms();for(let qn=0;qn<Mt;qn++)oa.setValue(D,"_gl_DrawID",qn),Dt.render(Ve[qn]/Xn,Vt[qn])}else if(X.isInstancedMesh)Dt.renderInstances(pt,Xt,X.count);else if(J.isInstancedBufferGeometry){let Ve=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Vt=Math.min(J.instanceCount,Ve);Dt.renderInstances(pt,Xt,Vt)}else Dt.render(pt,Xt)};function kt(b,H,J){b.transparent===!0&&b.side===Gt&&b.forceSinglePass===!1?(b.side=mn,b.needsUpdate=!0,Ol(b,H,J),b.side=Si,b.needsUpdate=!0,Ol(b,H,J),b.side=Gt):Ol(b,H,J)}this.compile=function(b,H,J=null){J===null&&(J=b),p=ze.get(J),p.init(H),_.push(p),J.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),b!==J&&b.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let j=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let fe=X.material;if(fe)if(Array.isArray(fe))for(let Te=0;Te<fe.length;Te++){let De=fe[Te];kt(De,J,X),j.add(De)}else kt(fe,J,X),j.add(fe)}),p=_.pop(),j},this.compileAsync=function(b,H,J=null){let j=this.compile(b,H,J);return new Promise(X=>{function fe(){if(j.forEach(function(Te){Re.get(Te).currentProgram.isReady()&&j.delete(Te)}),j.size===0){X(b);return}setTimeout(fe,10)}Ae.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let wt=null;function ir(b){wt&&wt(b)}function Li(){xs.stop()}function Bp(){xs.start()}let xs=new D0;xs.setAnimationLoop(ir),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(b){wt=b,de.setAnimationLoop(b),b===null?xs.stop():xs.start()},de.addEventListener("sessionstart",Li),de.addEventListener("sessionend",Bp),this.render=function(b,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(H),H=de.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,H,R),p=ze.get(b,_.length),p.init(H),_.push(p),Z.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ve.setFromProjectionMatrix(Z,Mi,H.reversedDepth),U=this.localClippingEnabled,ce=ge.init(this.clippingPlanes,U),x=K.get(b,v.length),x.init(),v.push(x),de.enabled===!0&&de.isPresenting===!0){let fe=y.xr.getDepthSensingMesh();fe!==null&&$h(fe,H,-1/0,y.sortObjects)}$h(b,H,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(Q,re),be=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,be&&Ne.addToRenderList(x,b),this.info.render.frame++,ce===!0&&ge.beginShadows();let J=p.state.shadowsArray;Le.render(J,b,H),ce===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=x.opaque,X=x.transmissive;if(p.setupLights(),H.isArrayCamera){let fe=H.cameras;if(X.length>0)for(let Te=0,De=fe.length;Te<De;Te++){let Ie=fe[Te];Hp(j,X,b,Ie)}be&&Ne.render(b);for(let Te=0,De=fe.length;Te<De;Te++){let Ie=fe[Te];Vp(x,b,Ie,Ie.viewport)}}else X.length>0&&Hp(j,X,b,H),be&&Ne.render(b),Vp(x,b,H);R!==null&&w===0&&(et.updateMultisampleRenderTarget(R),et.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(y,b,H),we.resetDefaultState(),S=-1,T=null,_.pop(),_.length>0?(p=_[_.length-1],ce===!0&&ge.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?x=v[v.length-1]:x=null};function $h(b,H,J,j){if(b.visible===!1)return;if(b.layers.test(H.layers)){if(b.isGroup)J=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(H);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ve.intersectsSprite(b)){j&&Me.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Z);let Te=Y.update(b),De=b.material;De.visible&&x.push(b,Te,De,J,Me.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ve.intersectsObject(b))){let Te=Y.update(b),De=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Me.copy(b.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Me.copy(Te.boundingSphere.center)),Me.applyMatrix4(b.matrixWorld).applyMatrix4(Z)),Array.isArray(De)){let Ie=Te.groups;for(let qe=0,$e=Ie.length;qe<$e;qe++){let Be=Ie[qe],pt=De[Be.materialIndex];pt&&pt.visible&&x.push(b,Te,pt,J,Me.z,Be)}}else De.visible&&x.push(b,Te,De,J,Me.z,null)}}let fe=b.children;for(let Te=0,De=fe.length;Te<De;Te++)$h(fe[Te],H,J,j)}function Vp(b,H,J,j){let X=b.opaque,fe=b.transmissive,Te=b.transparent;p.setupLightsView(J),ce===!0&&ge.setGlobalState(y.clippingPlanes,J),j&&Ee.viewport(I.copy(j)),X.length>0&&Fl(X,H,J),fe.length>0&&Fl(fe,H,J),Te.length>0&&Fl(Te,H,J),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Hp(b,H,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new li(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?Ua:Oi,minFilter:ts,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let fe=p.state.transmissionRenderTarget[j.id],Te=j.viewport||I;fe.setSize(Te.z*y.transmissionResolutionScale,Te.w*y.transmissionResolutionScale);let De=y.getRenderTarget(),Ie=y.getActiveCubeFace(),qe=y.getActiveMipmapLevel();y.setRenderTarget(fe),y.getClearColor(W),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),be&&Ne.render(J);let $e=y.toneMapping;y.toneMapping=xr;let Be=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),ce===!0&&ge.setGlobalState(y.clippingPlanes,j),Fl(b,J,j),et.updateMultisampleRenderTarget(fe),et.updateRenderTargetMipmap(fe),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let At=0,Xt=H.length;At<Xt;At++){let zt=H[At],Dt=zt.object,Ve=zt.geometry,Vt=zt.material,Mt=zt.group;if(Vt.side===Gt&&Dt.layers.test(j.layers)){let Xn=Vt.side;Vt.side=mn,Vt.needsUpdate=!0,Gp(Dt,J,j,Ve,Vt,Mt),Vt.side=Xn,Vt.needsUpdate=!0,pt=!0}}pt===!0&&(et.updateMultisampleRenderTarget(fe),et.updateRenderTargetMipmap(fe))}y.setRenderTarget(De,Ie,qe),y.setClearColor(W,q),Be!==void 0&&(j.viewport=Be),y.toneMapping=$e}function Fl(b,H,J){let j=H.isScene===!0?H.overrideMaterial:null;for(let X=0,fe=b.length;X<fe;X++){let Te=b[X],De=Te.object,Ie=Te.geometry,qe=Te.group,$e=Te.material;$e.allowOverride===!0&&j!==null&&($e=j),De.layers.test(J.layers)&&Gp(De,H,J,Ie,$e,qe)}}function Gp(b,H,J,j,X,fe){b.onBeforeRender(y,H,J,j,X,fe),b.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(y,H,J,j,b,fe),X.transparent===!0&&X.side===Gt&&X.forceSinglePass===!1?(X.side=mn,X.needsUpdate=!0,y.renderBufferDirect(J,H,j,X,b,fe),X.side=Si,X.needsUpdate=!0,y.renderBufferDirect(J,H,j,X,b,fe),X.side=Gt):y.renderBufferDirect(J,H,j,X,b,fe),b.onAfterRender(y,H,J,j,X,fe)}function Ol(b,H,J){H.isScene!==!0&&(H=xe);let j=Re.get(b),X=p.state.lights,fe=p.state.shadowsArray,Te=X.state.version,De=ee.getParameters(b,X.state,fe,H,J),Ie=ee.getProgramCacheKey(De),qe=j.programs;j.environment=b.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(b.isMeshStandardMaterial?Ye:Ge).get(b.envMap||j.environment),j.envMapRotation=j.environment!==null&&b.envMap===null?H.environmentRotation:b.envMapRotation,qe===void 0&&(b.addEventListener("dispose",ae),qe=new Map,j.programs=qe);let $e=qe.get(Ie);if($e!==void 0){if(j.currentProgram===$e&&j.lightsStateVersion===Te)return Xp(b,De),$e}else De.uniforms=ee.getUniforms(b),b.onBeforeCompile(De,y),$e=ee.acquireProgram(De,Ie),qe.set(Ie,$e),j.uniforms=De.uniforms;let Be=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Be.clippingPlanes=ge.uniform),Xp(b,De),j.needsLights=ay(b),j.lightsStateVersion=Te,j.needsLights&&(Be.ambientLightColor.value=X.state.ambient,Be.lightProbe.value=X.state.probe,Be.directionalLights.value=X.state.directional,Be.directionalLightShadows.value=X.state.directionalShadow,Be.spotLights.value=X.state.spot,Be.spotLightShadows.value=X.state.spotShadow,Be.rectAreaLights.value=X.state.rectArea,Be.ltc_1.value=X.state.rectAreaLTC1,Be.ltc_2.value=X.state.rectAreaLTC2,Be.pointLights.value=X.state.point,Be.pointLightShadows.value=X.state.pointShadow,Be.hemisphereLights.value=X.state.hemi,Be.directionalShadowMap.value=X.state.directionalShadowMap,Be.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Be.spotShadowMap.value=X.state.spotShadowMap,Be.spotLightMatrix.value=X.state.spotLightMatrix,Be.spotLightMap.value=X.state.spotLightMap,Be.pointShadowMap.value=X.state.pointShadowMap,Be.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=$e,j.uniformsList=null,$e}function Wp(b){if(b.uniformsList===null){let H=b.currentProgram.getUniforms();b.uniformsList=Ba.seqWithValue(H.seq,b.uniforms)}return b.uniformsList}function Xp(b,H){let J=Re.get(b);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function ry(b,H,J,j,X){H.isScene!==!0&&(H=xe),et.resetTextureUnits();let fe=H.fog,Te=j.isMeshStandardMaterial?H.environment:null,De=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Es,Ie=(j.isMeshStandardMaterial?Ye:Ge).get(j.envMap||Te),qe=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,$e=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Be=!!J.morphAttributes.position,pt=!!J.morphAttributes.normal,At=!!J.morphAttributes.color,Xt=xr;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Xt=y.toneMapping);let zt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Dt=zt!==void 0?zt.length:0,Ve=Re.get(j),Vt=p.state.lights;if(ce===!0&&(U===!0||b!==T)){let Cn=b===T&&j.id===S;ge.setState(j,b,Cn)}let Mt=!1;j.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Vt.state.version||Ve.outputColorSpace!==De||X.isBatchedMesh&&Ve.batching===!1||!X.isBatchedMesh&&Ve.batching===!0||X.isBatchedMesh&&Ve.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ve.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ve.instancing===!1||!X.isInstancedMesh&&Ve.instancing===!0||X.isSkinnedMesh&&Ve.skinning===!1||!X.isSkinnedMesh&&Ve.skinning===!0||X.isInstancedMesh&&Ve.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ve.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ve.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ve.instancingMorph===!1&&X.morphTexture!==null||Ve.envMap!==Ie||j.fog===!0&&Ve.fog!==fe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ge.numPlanes||Ve.numIntersection!==ge.numIntersection)||Ve.vertexAlphas!==qe||Ve.vertexTangents!==$e||Ve.morphTargets!==Be||Ve.morphNormals!==pt||Ve.morphColors!==At||Ve.toneMapping!==Xt||Ve.morphTargetsCount!==Dt)&&(Mt=!0):(Mt=!0,Ve.__version=j.version);let Xn=Ve.currentProgram;Mt===!0&&(Xn=Ol(j,H,X));let oa=!1,qn=!1,Mo=!1,Ht=Xn.getUniforms(),ri=Ve.uniforms;if(Ee.useProgram(Xn.program)&&(oa=!0,qn=!0,Mo=!0),j.id!==S&&(S=j.id,qn=!0),oa||T!==b){Ee.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ht.setValue(D,"projectionMatrix",b.projectionMatrix),Ht.setValue(D,"viewMatrix",b.matrixWorldInverse);let Un=Ht.map.cameraPosition;Un!==void 0&&Un.setValue(D,oe.setFromMatrixPosition(b.matrixWorld)),se.logarithmicDepthBuffer&&Ht.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ht.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),T!==b&&(T=b,qn=!0,Mo=!0)}if(X.isSkinnedMesh){Ht.setOptional(D,X,"bindMatrix"),Ht.setOptional(D,X,"bindMatrixInverse");let Cn=X.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Ht.setValue(D,"boneTexture",Cn.boneTexture,et))}X.isBatchedMesh&&(Ht.setOptional(D,X,"batchingTexture"),Ht.setValue(D,"batchingTexture",X._matricesTexture,et),Ht.setOptional(D,X,"batchingIdTexture"),Ht.setValue(D,"batchingIdTexture",X._indirectTexture,et),Ht.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&Ht.setValue(D,"batchingColorTexture",X._colorsTexture,et));let si=J.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&le.update(X,J,Xn),(qn||Ve.receiveShadow!==X.receiveShadow)&&(Ve.receiveShadow=X.receiveShadow,Ht.setValue(D,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(ri.envMap.value=Ie,ri.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(ri.envMapIntensity.value=H.environmentIntensity),qn&&(Ht.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ve.needsLights&&sy(ri,Mo),fe&&j.fog===!0&&$.refreshFogUniforms(ri,fe),$.refreshMaterialUniforms(ri,j,N,L,p.state.transmissionRenderTarget[b.id]),Ba.upload(D,Wp(Ve),ri,et)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ba.upload(D,Wp(Ve),ri,et),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ht.setValue(D,"center",X.center),Ht.setValue(D,"modelViewMatrix",X.modelViewMatrix),Ht.setValue(D,"normalMatrix",X.normalMatrix),Ht.setValue(D,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Cn=j.uniformsGroups;for(let Un=0,Jh=Cn.length;Un<Jh;Un++){let vs=Cn[Un];st.update(vs,Xn),st.bind(vs,Xn)}}return Xn}function sy(b,H){b.ambientLightColor.needsUpdate=H,b.lightProbe.needsUpdate=H,b.directionalLights.needsUpdate=H,b.directionalLightShadows.needsUpdate=H,b.pointLights.needsUpdate=H,b.pointLightShadows.needsUpdate=H,b.spotLights.needsUpdate=H,b.spotLightShadows.needsUpdate=H,b.rectAreaLights.needsUpdate=H,b.hemisphereLights.needsUpdate=H}function ay(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,H,J){let j=Re.get(b);j.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Re.get(b.texture).__webglTexture=H,Re.get(b.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:J,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,H){let J=Re.get(b);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0};let oy=D.createFramebuffer();this.setRenderTarget=function(b,H=0,J=0){R=b,A=H,w=J;let j=!0,X=null,fe=!1,Te=!1;if(b){let Ie=Re.get(b);if(Ie.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(D.FRAMEBUFFER,null),j=!1;else if(Ie.__webglFramebuffer===void 0)et.setupRenderTarget(b);else if(Ie.__hasExternalTextures)et.rebindTextures(b,Re.get(b.texture).__webglTexture,Re.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Be=b.depthTexture;if(Ie.__boundDepthTexture!==Be){if(Be!==null&&Re.has(Be)&&(b.width!==Be.image.width||b.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(b)}}let qe=b.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Te=!0);let $e=Re.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray($e[H])?X=$e[H][J]:X=$e[H],fe=!0):b.samples>0&&et.useMultisampledRTT(b)===!1?X=Re.get(b).__webglMultisampledFramebuffer:Array.isArray($e)?X=$e[J]:X=$e,I.copy(b.viewport),k.copy(b.scissor),B=b.scissorTest}else I.copy(ne).multiplyScalar(N).floor(),k.copy(pe).multiplyScalar(N).floor(),B=Ue;if(J!==0&&(X=oy),Ee.bindFramebuffer(D.FRAMEBUFFER,X)&&j&&Ee.drawBuffers(b,X),Ee.viewport(I),Ee.scissor(k),Ee.setScissorTest(B),fe){let Ie=Re.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ie.__webglTexture,J)}else if(Te){let Ie=H;for(let qe=0;qe<b.textures.length;qe++){let $e=Re.get(b.textures[qe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+qe,$e.__webglTexture,J,Ie)}}else if(b!==null&&J!==0){let Ie=Re.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ie.__webglTexture,J)}S=-1},this.readRenderTargetPixels=function(b,H,J,j,X,fe,Te,De=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Ie=Ie[Te]),Ie){Ee.bindFramebuffer(D.FRAMEBUFFER,Ie);try{let qe=b.textures[De],$e=qe.format,Be=qe.type;if(!se.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=b.width-j&&J>=0&&J<=b.height-X&&(b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+De),D.readPixels(H,J,j,X,Fe.convert($e),Fe.convert(Be),fe))}finally{let qe=R!==null?Re.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(D.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(b,H,J,j,X,fe,Te,De=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Ie=Ie[Te]),Ie)if(H>=0&&H<=b.width-j&&J>=0&&J<=b.height-X){Ee.bindFramebuffer(D.FRAMEBUFFER,Ie);let qe=b.textures[De],$e=qe.format,Be=qe.type;if(!se.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,pt),D.bufferData(D.PIXEL_PACK_BUFFER,fe.byteLength,D.STREAM_READ),b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+De),D.readPixels(H,J,j,X,Fe.convert($e),Fe.convert(Be),0);let At=R!==null?Re.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(D.FRAMEBUFFER,At);let Xt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await s0(D,Xt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,pt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,fe),D.deleteBuffer(pt),D.deleteSync(Xt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,H=null,J=0){let j=Math.pow(2,-J),X=Math.floor(b.image.width*j),fe=Math.floor(b.image.height*j),Te=H!==null?H.x:0,De=H!==null?H.y:0;et.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,J,0,0,Te,De,X,fe),Ee.unbindTexture()};let ly=D.createFramebuffer(),cy=D.createFramebuffer();this.copyTextureToTexture=function(b,H,J=null,j=null,X=0,fe=null){fe===null&&(X!==0?(Ca("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=X,X=0):fe=0);let Te,De,Ie,qe,$e,Be,pt,At,Xt,zt=b.isCompressedTexture?b.mipmaps[fe]:b.image;if(J!==null)Te=J.max.x-J.min.x,De=J.max.y-J.min.y,Ie=J.isBox3?J.max.z-J.min.z:1,qe=J.min.x,$e=J.min.y,Be=J.isBox3?J.min.z:0;else{let si=Math.pow(2,-X);Te=Math.floor(zt.width*si),De=Math.floor(zt.height*si),b.isDataArrayTexture?Ie=zt.depth:b.isData3DTexture?Ie=Math.floor(zt.depth*si):Ie=1,qe=0,$e=0,Be=0}j!==null?(pt=j.x,At=j.y,Xt=j.z):(pt=0,At=0,Xt=0);let Dt=Fe.convert(H.format),Ve=Fe.convert(H.type),Vt;H.isData3DTexture?(et.setTexture3D(H,0),Vt=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(et.setTexture2DArray(H,0),Vt=D.TEXTURE_2D_ARRAY):(et.setTexture2D(H,0),Vt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);let Mt=D.getParameter(D.UNPACK_ROW_LENGTH),Xn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),oa=D.getParameter(D.UNPACK_SKIP_PIXELS),qn=D.getParameter(D.UNPACK_SKIP_ROWS),Mo=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,zt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,zt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,qe),D.pixelStorei(D.UNPACK_SKIP_ROWS,$e),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Be);let Ht=b.isDataArrayTexture||b.isData3DTexture,ri=H.isDataArrayTexture||H.isData3DTexture;if(b.isDepthTexture){let si=Re.get(b),Cn=Re.get(H),Un=Re.get(si.__renderTarget),Jh=Re.get(Cn.__renderTarget);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,Un.__webglFramebuffer),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,Jh.__webglFramebuffer);for(let vs=0;vs<Ie;vs++)Ht&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(b).__webglTexture,X,Be+vs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(H).__webglTexture,fe,Xt+vs)),D.blitFramebuffer(qe,$e,Te,De,pt,At,Te,De,D.DEPTH_BUFFER_BIT,D.NEAREST);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||Re.has(b)){let si=Re.get(b),Cn=Re.get(H);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,ly),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,cy);for(let Un=0;Un<Ie;Un++)Ht?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,si.__webglTexture,X,Be+Un):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,si.__webglTexture,X),ri?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Cn.__webglTexture,fe,Xt+Un):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Cn.__webglTexture,fe),X!==0?D.blitFramebuffer(qe,$e,Te,De,pt,At,Te,De,D.COLOR_BUFFER_BIT,D.NEAREST):ri?D.copyTexSubImage3D(Vt,fe,pt,At,Xt+Un,qe,$e,Te,De):D.copyTexSubImage2D(Vt,fe,pt,At,qe,$e,Te,De);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ri?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Vt,fe,pt,At,Xt,Te,De,Ie,Dt,Ve,zt.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(Vt,fe,pt,At,Xt,Te,De,Ie,Dt,zt.data):D.texSubImage3D(Vt,fe,pt,At,Xt,Te,De,Ie,Dt,Ve,zt):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,fe,pt,At,Te,De,Dt,Ve,zt.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,fe,pt,At,zt.width,zt.height,Dt,zt.data):D.texSubImage2D(D.TEXTURE_2D,fe,pt,At,Te,De,Dt,Ve,zt);D.pixelStorei(D.UNPACK_ROW_LENGTH,Mt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Xn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,oa),D.pixelStorei(D.UNPACK_SKIP_ROWS,qn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Mo),fe===0&&H.generateMipmaps&&D.generateMipmap(Vt),Ee.unbindTexture()},this.initRenderTarget=function(b){Re.get(b).__webglFramebuffer===void 0&&et.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?et.setTextureCube(b,0):b.isData3DTexture?et.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?et.setTexture2DArray(b,0):et.setTexture2D(b,0),Ee.unbindTexture()},this.resetState=function(){A=0,w=0,R=null,Ee.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),n.unpackColorSpace=yt._getUnpackColorSpace()}};var ie=G,te=(t,e,n)=>Math.max(e,Math.min(t,n)),Ha=(t,e)=>(t%e+e)%e,yr=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),ui=Math.PI*2,Bt=480,zu=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i);var Ut=140,_t=Bt-Ut,Rt=8,Nu=20,Ga=Math.PI*Ut/2,Sn=2*_t+Ga,hi=4*Sn,zs=Math.PI*Rt/2;function ut(t,e){let n=Math.abs(t)-_t,i=Math.abs(e)-_t;return Ut-(n<=0||i<=0?Math.max(n,i):Math.sqrt(n*n+i*i))}function Ei(t,e){if(Math.abs(t)>_t&&Math.abs(e)>_t){let n=Math.atan2(t-Math.sign(t)*_t,Math.sign(e)*_t-e),i=n<0?n+Math.PI*2:n,r=Math.floor(i*2/Math.PI)%4;return r*Sn+2*_t+(i-r*Math.PI/2)*Ut}return Math.abs(t)>Math.abs(e)?t>0?Sn+_t+e:3*Sn+_t-e:e>0?2*Sn+_t-t:_t+t}function Wt(t){let e=Ha(t,hi),n=Math.floor(e/Sn),i=e-n*Sn,r=i>=2*_t,s=Math.PI/2*n,a=Math.sin(s),o=Math.cos(s),l=s+(r?(i-2*_t)/Ut:0),u=-Math.sin(l),h=Math.cos(l),f=r?_t:i-_t;return{x:f*o+_t*a-u*Ut,z:f*a-_t*o-h*Ut,dx:u,dz:h,bend:r,q:n}}function dd(t){let e=te(t/Rt,0,Math.PI/2),n=Math.sin(e),i=Math.cos(e);return{inset:Rt*(1-n),y:Rt*(1-i)+Math.max(t-zs,0),s:n,c:i}}function F0(t,e,n=0){let i=Wt(t),r=dd(e);return new ie(i.x+(r.inset+n*r.s)*i.dx,r.y+n*r.c,i.z+(r.inset+n*r.s)*i.dz)}function Fu(t){let e=te(Rt-t,0,Rt);return Rt-Math.sqrt(Math.max(0,Rt*Rt-e*e))}function O0(t,e){let n=ut(t.x,t.z);if(n>=e)return;let i=Wt(Ei(t.x,t.z));t.x+=i.dx*(e-n),t.z+=i.dz*(e-n)}var qb=[Bt-Rt-15,70-_t,.34];var Nn=17,Ai=16,pd=74,Jb=[0,Ai,2*Ai],Hi={inner:186,outer:300},Mr=Hi.inner-pd,rn={x0:-84,x1:-30,near:212,far:274},Ns=24,B0=[],Fs=0,V0=0;var Os=[],md=[],_r=(t,e,n)=>{for(let i=0;i<t;i++)[e,n]=[-n,e];return[e,n]};function Sw(t,e,n,i,r,s,a,o){let l=-r,u=i,h=pd,f={id:t,dx:i,dz:r,nx:l,nz:u,span:h,low:Math.min(s,a),high:Math.max(s,a),...o,s:(p,v)=>(p-e)*i+(v-n)*r,w:(p,v)=>(p-e)*l+(v-n)*u,point:(p,v=0,_=0)=>new ie(e+i*p+l*v,_,n+r*p+u*v),heightAt:p=>{let v=te(p/h,0,1);return s+(a-s)*v*v*(3-2*v)}},d=f.point(0),c=f.point(h),m=Math.abs(l)*Nn,g=Math.abs(u)*Nn,x={road:f,code:"RAMP",h:s,end:a,axis:"d",a:0,b:h,solid:!0,x0:Math.min(d.x,c.x)-m,x1:Math.max(d.x,c.x)+m,z0:Math.min(d.z,c.z)-g,z1:Math.max(d.z,c.z)+g,contains(p,v){if(p<this.x0-1e-4||p>this.x1+1e-4||v<this.z0-1e-4||v>this.z1+1e-4)return!1;let _=f.s(p,v);return _>=-1e-5&&_<=h+1e-5&&Math.abs(f.w(p,v))<=Nn+1e-5},height:(p,v)=>f.heightAt(f.s(p,v)),up(p,v){let _=te(f.s(p,v)/h,0,1),y=(s-a)*6*_*(1-_)/h;return new ie(i*y,1,r*y).normalize()},separation(p,v,_){let y=f.w(p,v),M=Math.sign(y);return Math.abs(y)>Nn?[l*M,u*M,Nn-M*f.w(_.x,_.z)]:[0,0,0]},point(p,v,_=0){let y=f.point(v,p);return y.y=f.heightAt(v)+_,y}};return f.parts=[x],md.push(x),Os.push(f),f}var Wa=E(["\u5317","\u4E1C","\u5357","\u897F"],["N","E","S","W"]);for(let t=0;t<4;t++){let e=(r,s,a,o,l)=>{let[u,h]=_r(t,r,s),[f,d]=_r(t,0,1);return Sw(Os.length+1,u,h,f,d,a,o,{side:t,...l})},{inner:n,outer:i}=Hi;for(let r of[-110,110])e(r,-i-pd,0,Ai,{kind:"climb",label:E("\u767B\u53F0\u5761 ","Lift ")+Wa[t],sign:E("\u767B\u53F0\u5761   /   ","LIFT   /   ")+Wa[t]+(r<0?"1":"2")});e(0,-n,Ai,2*Ai,{kind:"bridge",label:E("\u738B\u5EA7\u5F15\u6865 ","Crown ")+Wa[t],sign:E("\u738B\u5EA7   /   ","CROWN   /   ")+Wa[t]}),e(60,-n,Ai,0,{kind:"drop",label:E("\u5185\u5EAD\u5761 ","Court ")+Wa[t],sign:E("\u5185\u5EAD   /   ","COURT   /   ")+Wa[t]})}var Gi=Os.flatMap(t=>[1,-1].map(e=>{let n=e===1?0:t.span,i=t.point(n),r=t.heightAt(n);return{road:t,dir:e,x:i.x,z:i.z,y:r,fx:e*t.dx,fz:e*t.dz,up:r===t.low}}));function Bs(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var Wi=[E("\u8F66\u961F\u6218","Team Battle"),E("\u5355\u8F66\u7A81\u56F4","Breakout"),E("\u81EA\u7531\u751F\u5B58","Free-for-All")],H0=["#ff521e","#19eaff","#f141a9","#a77bff"],G0=[E("\u4F60","YOU"),"NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX","SOL","IVY","RUNE","ZEN"],Sr=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df","#ffe07a","#7dffb0","#b88cff","#ff9b5c"];function W0(t,e){let n=Bs(e*43367+45);if(t===1){let i=n()<.5?1:-1,r=(n()<.5?1:-1)*(74+n()*36),s=[[-146*i,r,i*Math.PI/2]],a=[];for(let o of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(o)<20&&Math.abs(l)>122||Math.hypot(o+146*i,l-r)<57||a.push([o,l]);for(;s.length<5;){let o=Math.floor(n()*a.length),[l,u]=a.splice(o,1)[0],h=Math.atan2(-78*i-l,u-r);Math.abs(l)>136&&Math.abs(u)===43&&(h=-Math.sign(l)*Math.PI/2),s.push([l,u,h])}return s}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var X0=(t,e)=>t===1?+(e>0):t>=2?e:Math.floor(e/4);var Fn=[];function $0(t,e,n,i,r,s,a=!0){let o={code:t,x0:e,x1:n,z0:i,z1:r,h:s,end:s,axis:"",solid:a,contains(l,u){return l>=e-1e-5&&l<=n+1e-5&&u>=i-1e-5&&u<=r+1e-5},height:()=>s,up:()=>new ie(0,1,0)};return Fn.push(o),o}var ww=$0("BASE",-Bt,Bt,-Bt,Bt,0,!1);function Ou(t,e,n,i,r,s,a){let o=_r(e,n,r),l=_r(e,i,s),u=$0(t,Math.min(o[0],l[0]),Math.max(o[0],l[0]),Math.min(o[1],l[1]),Math.max(o[1],l[1]),a);return u.side=e,u}function J0(t,e,[n,i,r,s],[a,o,l,u],h){return[Ou(t,e,n,a,r,s,h),Ou(t,e,o,i,r,s,h),Ou(t,e,a,o,r,l,h),Ou(t,e,a,o,u,s,h)]}var Tw=[];for(let t=0;t<4;t++){let{inner:e,outer:n}=Hi,i=t%2===0?n:e;Tw.push(...J0("TERRACE",t,[-i,i,-n,-e],[rn.x0,rn.x1,-rn.far,-rn.near],Ai))}var i3=J0("CROWN",0,[-Mr,Mr,-Mr,Mr],[-Ns,Ns,-Ns,Ns],2*Ai);Fn.push(...md);function Bu(t,e,n){let i=null,r=-1/0;for(let s of Fn){if(t<s.x0-1e-4||t>s.x1+1e-4||e<s.z0-1e-4||e>s.z1+1e-4||!s.contains(t,e))continue;let a=s.height(t,e);a<=n+1e-5&&a>r&&(i=s,r=a)}return i||ww}var j0=Math.PI/2,gd=(t,e,n)=>{let[i,r]=_r(t,e,n);return[i,r,j0+t*Math.PI/2,0]},q0=[0,1,2,3].flatMap(t=>[gd(t,-220,-418),gd(t,170,-418),gd(t,-100,-60)]);function Y0(t){return[0,1,2,3].map(e=>{let[n,i]=_r(t,-e*3,-418+(e-1.5)*12);return[n,i,j0+t*Math.PI/2,0]})}function Z0(t,e){for(let n=t.length-1;n>0;n--){let i=Math.floor(e()*(n+1));[t[n],t[i]]=[t[i],t[n]]}return t}function K0(t,e){let n=Bs(e*43367+45),i=Z0([0,1,2,3],n);if(t===0)return i.flatMap(Y0);let r=Z0(q0.map(s=>[...s]),n);if(t===1){let s=i[0],a=q0.filter((o,l)=>Math.floor(l/3)!==s);return[[...a[Math.floor(n()*a.length)]],...Y0(s)]}return r}var{sign:Ew,sin:Vu,cos:Hu,atan2:xd,max:Gu,sqrt:Q0}=Math,vd=40;function eg(t){let e=t.bank,n=Wt(e.s),i=dd(e.l);e.dx=n.dx,e.dz=n.dz,e.tx=n.dz*e.dir,e.tz=-n.dx*e.dir,e.bend=n.bend,e.roll=i.s,e.up=i.c,e.inset=i.inset;let r=Q0(Gu(0,t.speed*t.speed-e.climb*e.climb));e.vx=r*e.tx-n.dx*i.c*e.climb,e.vz=r*e.tz-n.dz*i.c*e.climb,t.x=n.x+n.dx*i.inset,t.z=n.z+n.dz*i.inset,t.y=i.y,t.yaw=xd(e.vx,-e.vz),t.vy=i.s*e.climb,t.vh=0,t.h=t.y,t.top=Gu(t.top,t.y)}function tg(t,e){if(t.air||t.y>.5||t.y<-.01||t.bankLock>0||t.deck.axis||t.speed<vd)return!1;let n=ut(t.x,t.z);if(n>Rt||n<-.01)return!1;let i=Ei(t.x,t.z),r=Wt(i),s=Vu(t.yaw),a=-Hu(t.yaw),o=-(r.dx*s+r.dz*a);if(o<.012||o>.82)return!1;let l=Ew(s*r.dz-a*r.dx)||1;return t.bank={s:i,l:Rt*Math.asin(te((Rt-n)/Rt,0,1)),dir:l,age:0,climb:te(t.speed*o,5.5,26),travel:0},t.turn=0,t.lean*=.5,eg(t),t.i||e(E("\u8D34\u58C1\u75BE\u884C","Wall ride"),"pass"),!0}function ng(t){let e=t.bank;return new ie(e.dx*e.roll,e.up,e.dz*e.roll)}function yd(t,e,n){if(t.bank)return;let i=ut(t.x,t.z);if(i>Rt)return;let r=Fu(t.y)+.24;if(i>r)return;let s=Wt(Ei(t.x,t.z)),a=Vu(t.yaw),o=-Hu(t.yaw),l=-(s.dx*a+s.dz*o);if(i<-.01||l>.82){n(t,null,E("\u6B63\u649E\u5916\u5899","Hit the outer wall"));return}let u=r-i+.05;t.x+=s.dx*u,t.z+=s.dz*u,l>0&&(t.yaw=xd(a+s.dx*(l+.17),-o-s.dz*(l+.17)),t.turn*=.16,t.cool<=0&&(t.impact=.22,t.cool=.2,t.spark=new ie(t.x,t.y+.24,t.z),t.impactDir=new ie(s.dx,0,s.dz),e(t.i?"":E("\u6CBF\u5899\u6ED1\u5F00","Glanced off the wall"),"graze",t)))}function ig(t,e,n,i){let r=t.bank,s=-(n.steer||0)*r.dir,a=n.jump&&t.energy>=.32&&t.jumpLock<=0,o=r.age>.19&&s<-.55;if(a||o||t.speed<34){a&&(t.energy-=.32,t.jumpLock=6,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:!0});let d=a?.7:o?.59:.41;return t.yaw=xd(r.tx*Hu(d)+r.dx*Vu(d),-r.tz*Hu(d)-r.dz*Vu(d)),t.x+=r.dx*.34,t.z+=r.dz*.34,t.vy=a?10:te(t.vy,-7,4),t.releaseTilt=r.dir*Math.asin(r.roll),t.releaseTime=0,t.air=!0,t.bank=null,t.bankLock=.6,t.turn=0,t.i||i(a?E("\u8E6C\u58C1\u8DC3\u51FA","Wall jump"):E("\u8131\u79BB\u5899\u9762","Off the wall"),a?"pad":"land"),!1}r.age+=e;let l=te((t.speed-36)/9,0,1),u=zs+1.6+7.6*Gu(0,s)+te((t.speed-45)*.13,0,1.55),h=te((u-r.l)*2.5,-11,15.3);r.climb=yr(r.climb,l*h-(1-l)*8,5,e),r.l=te(r.l+r.climb*e,0,zs+Nu-Rt-2.3);let f=e*Q0(Gu(0,t.speed*t.speed-r.climb*r.climb));return r.s=Ha(r.s+f*r.dir*(r.bend?Ut/(Ut-r.inset):1),hi),r.travel+=f,eg(t),r.l<=0&&r.climb<0&&(t.bank=null,t.bankLock=.36,t.turn=0,t.vy=0),!0}var{abs:Xa,min:og,max:qa,sin:rg,cos:sg,sqrt:rl}=Math,ag=[[1.24,.586,.56,.214,.58],[-1.22,.655,.635,.248,.647],[.89,1.08,.56,.391,.32],[-1.31,1.34,.57,.34,.19],[-.55,.76,.58,.5,.5],[.23,.86,.54,.52,.57],[-.36,1.44,.55,.36,.33],[.4,1.76,.36,.285,.299]];function Ya(t){let e=t.parts??(t.parts=ag.map(()=>({}))),n=te(t.vh*.016,-.19,.22),i=t.lean+(t.sway||0),r=sg(i),s=rg(i),a=sg(n),o=rg(n);for(let l=0;l<e.length;l++){let u=ag[l],h=e[l],f=u[1]*r,d=u[0]*a-f*o,c=a*f+u[0]*o+.095*(1-r)-(t.landing||0)*.05,m=u[1]*s;if(h.x=t.x+d*t.f.x+c*t.u.x+m*t.r.x,h.y=t.y+d*t.f.y+c*t.u.y+m*t.r.y,h.z=t.z+d*t.f.z+c*t.u.z+m*t.r.z,h.f=u[2],h.r=u[3],h.h=u[4],t.bank||t.air&&t.releaseTilt){let g=1-t.u.y**2;h.h=rl(u[4]**2*(1-g)+u[3]**2*g),h.r=rl(u[3]**2*(1-g)+u[4]**2*g)}}return e}function sl(t,e,n,i,r,s){let a=qa(r-t.y,t.y-s,0),o=e.air?.065:.012;if(a>=t.h-o)return 0;let l=Xa(e.f.x*n+e.f.z*i),u=rl(qa(0,t.r*t.r+(t.f*t.f-t.r*t.r)*l*l));return qa(0,(u+.03)*rl(1-(a/t.h)**2)-o)}function _d(t,e,n){t.rollRate=te((t.rollRate||0)+e*n*10,-13,13),t.stress=te((t.stress||0)+n,0,1.5),t.impact=qa(t.impact,og(1,n*.94))}function lg(t,e){t.stress=qa(0,(t.stress||0)-e*.63),t.sway=t.sway||0,t.rollRate=((t.rollRate||0)-e*t.sway*132)*Math.exp(-e*5.9),t.sway=te(t.sway+e*t.rollRate,-.85,.85)}function cg(t,e,n,i,r,s){if(Xa(t.y-e.y)>2.38||Xa(t.x-e.x)>4.4||Xa(t.z-e.z)>4.4)return;let a=Ya(t),o=Ya(e),l=0,u=0,h=0,f=0,d=0,c=0;for(let p of a)for(let v of o){let _=p.x-v.x,y=p.z-v.z,M=Xa(p.y-v.y),A=p.h+v.h-.06;if(M>=A||_*_+y*y>1.75)continue;let w=Math.hypot(_,y),R=w?_/w:1,S=w?y/w:0,T=(sl(p,t,R,S,p.y,p.y)+sl(v,e,R,S,v.y,v.y))*rl(1-(M/A)**2)-w;T>l&&(l=T,u=R,h=S,f=(p.x+v.x)*.5,d=(p.y+v.y)*.5,c=(p.z+v.z)*.5)}if(!l)return;let m=qa(0,(e.f.x*e.speed-t.f.x*t.speed)*u+(e.f.z*e.speed-t.f.z*t.speed)*h),g=new ie(f,d,c),x=m*.58;for(let[p,v,_]of[[t,1,e],[e,-1,t]]){let y=u*p.r.x+h*p.r.z;p.bank||(p.x+=v*u*(l+.018)*.5,p.z+=v*h*(l+.018)*.5);let M=p.f.x*p.speed+u*v*x,A=p.f.z*p.speed+h*v*x,w=Math.atan2(M*p.r.x+A*p.r.z,M*p.f.x+A*p.f.z);if(p.bank||(p.yaw+=te(w,-.38,.38)),p.speed=te(Math.hypot(M,A),r,og(s,p.speed+3)),m<2.5||p.bodyLock>0)continue;p.bodyLock=.2;let R=m*(.0125+.012*Xa(y))*(p.air?1.12:1);_d(p,Math.sign(v*y)||v,R),p.spark=g.clone(),p.impactDir=new ie(u*v,0,h*v),p.stress>=1?(p.fall={side:Math.sign(y*v)||v,point:g.clone()},i(p,_,E("\u8F66\u8EAB\u91CD\u649E \xB7 \u5931\u8861\u6454\u8F66","Heavy hit \xB7 Lost balance"))):n(p.i?"":R>.53?E("\u5931\u8861\u3000\xB7\u3000\u7A33\u4F4F\u65B9\u5411","Unsteady \xB7 Ease off steering"):E("\u8F66\u8EAB\u78B0\u649E","Collision"),"bump",p)}}function wr(t){let e=Math.max(.14,.34-t.jumpLock*.088);return t.boost?t.energy>e:!(t.clock<t.boostAfter)&&t.energy>=e+.17}function Vs(t,e,n,i,r){let s=e?25:n?57:i?45:36,a=e?11.5:n?4.7:i?3.2:2.4;return Math.max(25,s+(Math.max(25,t)-s)*Math.exp(-a*r))}function Kn(t,e,n){if(e)return .69;let i=n>0?.43*Math.max(0,1-n/.32):0;return Math.max(1.72,2.42+(45-t)*.048)+i}var wn=[],It=3.25,Aw=6,Ln=7;function Ci(t,e,n,i,r,s,a="",o=s){let l=n-e,u=r-i,h=(c,m)=>a==="x"?(c-e)/l:a==="z"?(m-i)/u:0;function f(c,m){let g=te(h(c,m),0,1);return s+(o-s)*g*g*(3-2*g)}let d={code:t,x0:e,x1:n,z0:i,z1:r,h:s,end:o,axis:a,height:f,sample:h,contains:(c,m)=>c>=e-1e-5&&c<=n+1e-5&&m>=i-1e-5&&m<=r+1e-5,up(c,m){let g=te(h(c,m),0,1),x=6*g*(1-g)*(s-o);return new ie(a==="x"?x/l:0,1,a==="z"?x/u:0).normalize()}};return wn.push(d),d}var ol=Ci("BASE",-156,156,-156,156,0);for(let t of[-43,43])Ci("LINK",-90,90,t-16,t+16,13),Ci("R1",-135,-90,t-16,t+16,0,"x",13),Ci("R1",90,135,t-16,t+16,13,"x",0);Ci("WEST",-90,-58,-27,27,13);Ci("EAST",58,90,-27,27,13);Ci("R2",-58,-20,-14,14,13,"x",26);Ci("R2",20,58,-14,14,26,"x",13);Ci("CROWN",-20,20,-76,76,26);Ci("R3",-20,20,76,138,26,"z",0);Ci("R3",-20,20,-138,-76,0,"z",26);function Cw(t,e,n){let i=ol,r=0;for(let s=1;s<wn.length;s++){let a=wn[s];if(!a.contains(t,e))continue;let o=a.height(t,e);o>r&&o<=n&&(i=a,r=o)}return i}var dg=t=>t<6.5?0:t<19.5?1:2;function Sd(t,e,n){for(let i of wn){if(!i.axis||!i.contains(t,e))continue;let r=i.height(t,e)-n;if(r>.6&&r<3.36)return i}return null}function pg(t,e=[0,150,0,0]){let[n,i,r,s=0]=e;Object.assign(t,{x:n,z:i,yaw:r,y:s,deck:ol,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,brakeTime:0,stress:0,sway:0,rollRate:0,bank:null,bankLock:0,releaseTilt:0,releaseTime:0,bodyLock:0,decision:0,top:0,plan:null,climbs:0}),Tr(t)}function Tr(t){let e=t.bank?ng(t):t.air?new ie(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);if(t.bank?t.f.set(t.bank.vx,t.vy,t.bank.vz).normalize():t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.air&&t.releaseTilt){let r=te(t.releaseTime/.34,0,1);t.u.applyAxisAngle(t.f,t.releaseTilt*(1-r*r*(3-2*r)))}t.r.crossVectors(t.f,t.u).normalize()}function Qn(t,e,n,i){return t.district?Bu(e,n,i):Cw(e,n,i)}function wd(t){return t.district?Fn:wn}function Td(t,e,n,i){let r=1/0;for(let s of wd(t)){if(s.solid===!1||s===ol||!s.contains(e,n))continue;let a=s.height(e,n);a>i+.57&&(r=Math.min(r,a-1.15))}return r}function bw(t,e,n,i){let r=t.deck,s=t.y,a=Qn(t,t.x,t.z,s+(t.air?.015:.56)),o=a.height(t.x,t.z);!t.air&&o<s-.58&&(t.air=!0,t.vy=te(t.vy,-7,8)),t.air&&(t.vy-=26*e,t.y+=t.vy*e);for(let l of wd(t)){if(l===ol||!l.contains(t.x,t.z))continue;let u=l.height(t.x,t.z),h=l.contains(t.p.x,t.p.z),f=h?l.height(t.p.x,t.p.z):u;if((h&&s>=f-.005||!h&&t.vy<=0&&s>=u-.18)&&u>=t.y&&u>=o&&t.air&&(a=l,o=u,t.vy=Math.min(t.vy,0)),l.solid===!1||l===a&&!t.air)continue;let d=u-3.36;if(s<=f-3.36+.005&&t.y>d&&u>o+.57&&t.air)t.y=Math.max(o,d),t.vy=-Math.abs(t.vy)*.21,t.impact=.34,t.spark=new ie(t.x,u-1.15,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":E("\u89E6\u78B0\u6865\u5E95","Hit the underside"),"ceiling",t));else if(u>t.y+(t.air?.015:.56)&&t.y>d+.002&&u>o+.56){if(h&&t.air&&s>=f-.005)continue;if(t.air&&t.vy<=0&&!h){t.x=t.p.x,t.z=t.p.z,t.speed*=.97,t.impact=.34,t.spark=new ie(t.x,t.y,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":E("\u64E6\u8FC7\u5E73\u53F0\u8FB9\u6CBF","Grazed the deck"),"ceiling",t));continue}if(i){i(t,null,E("\u649E\u4E0A\u6865\u6881\u4FA7\u58C1","Hit the bridge"));return}}}t.air&&t.y<=o+.001&&t.vy<=0&&(t.landing=te(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land")),t.air||(t.y=o,t.vy=(o-s)/e,t.deck=a,r!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.top,t.y),t.h=t.air?Math.max(0,t.y-o):0,t.vh=t.air?t.vy:0}var Xi=(t,e)=>Math.floor(t/7)+256*Math.floor(e/7);function Wu(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>Ln||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function Rw(t,e,n){let i=t.trail,r=t.p.clone();r.addScaledVector(t.f,-1.62),r.cap=te(Td(t,r.x,r.z,r.y)-r.y-.04,0,It),(t.bank||t.air&&t.releaseTilt)&&(r.normal=t.u.clone()),r.age=e,r.d=t.distance;let s=i.length<2||i[i.length-2].distanceToSquared(r)>1.21;if(s?i.push(r):i[i.length-1]=r,Wu(t,e),i.length<2||!n)return;let a=i[i.length-2];if(s){a.rider=t;let o=a.normal||r.normal?8:5.8;for(let l=Math.floor((a.x-o)/7);l<=Math.floor((a.x+o)/7);l++)for(let u=Math.floor((a.z-o)/7);u<=Math.floor((a.z+o)/7);u++){let h=l+256*u,f=n.get(h);f||(f=[],n.set(h,f)),f.push(a)}}a.to=r,a.dx=r.x-a.x,a.dz=r.z-a.z,a.inv=1/(a.dx*a.dx+a.dz*a.dz+1e-6)}var qi=t=>te(.43+t*.16,.43,1);function mg(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}var ug=new ie(0,1,0),gg=new ie,Ed=new ie,Ad=new ie,xg=new ie,fi=new ie,Pn=new ie,Md=new oi(gg,Ad,Ed),vg=new oi(Ed,Ad,xg);function yg(t,e,n,i){let r=t.normal||ug,s=e.normal||ug;gg.copy(t).addScaledVector(r,.034),Ed.copy(e).addScaledVector(s,.034),Ad.copy(t).addScaledVector(r,n),xg.copy(e).addScaledVector(s,i)}function Iw(t,e,n,i,r,s,a,o){if(Math.abs(t.y-n.y)>6)return null;yg(n,i,r,s);let l=null;for(let u of a)for(let h of[Md,vg]){h.closestPointToPoint(u,fi);let f=Pn.subVectors(u,fi).length();if(f<3.1&&e!==t&&(t.near=!0),f<4.5&&(!t.shine||f<t.shine.d)&&(t.shine={d:f,owner:e,at:fi.clone()}),f>.8)continue;f>1e-5?Pn.multiplyScalar(1/f):(h.getNormal(Pn),Pn.dot(t.f)>0&&Pn.negate());let{x:d,y:c,z:m}=Pn,g=Math.hypot(d,m),x=g>1e-5?sl(u,t,d/g,m/g,u.y,u.y):0,p=Math.hypot(x*g,c*(u.h-(t.air?.065:.012)))-f;if(p<=o)continue;let v=-Pn.dot(t.f)-(t.air?c*t.vy/Math.max(1,t.speed):0);o=p,l={owner:e,y:n.y,impactY:fi.y,age:n.age,nx:d,ny:c,nz:m,into:v,x:fi.x,z:fi.z,depth:o}}return l}function ll(t,e,n,i,r,s){if(!t.alive)return;let a=Ya(t),o=Math.sin(t.yaw),l=-Math.cos(t.yaw),u=e?.trail,h=null,f=0;for(let y=s?s.length:u.length-1;y>0;y--){let M=s?s[y-1]:u[y-1],A=s?M.to:u[y];if(s&&(e=M.rider,u=e.trail,!u.length||M.age<u[0].age)||(e===t||e===t.simulation)&&t.distance-M.d<5.4||Math.abs(t.x-M.x)>(M.normal||A.normal?7.9:5.6)||Math.abs(t.z-M.z)>(M.normal||A.normal?7.9:5.6))continue;let w=A.x-M.x,R=A.z-M.z,S=w*w+R*R;if(S<1e-7)continue;let T=Math.sqrt(S),I=u[u.length-1].d,k=Math.min(M.cap??It,It*qi(I-M.d)),B=Math.min(A.cap??It,It*qi(I-A.d));if(M.normal||A.normal){let W=Iw(t,e,M,A,k,B,a,f);W&&(f=W.depth,h=W);continue}for(let W of a){let q=W.x-M.x,z=W.z-M.z,L=te((q*w+z*R)/S,0,1),N=q-L*w,Q=z-L*R,re=M.y+(A.y-M.y)*L+.034,ne=M.y+(A.y-M.y)*L+k+(B-k)*L;if(W.y-W.h>=ne||W.y+W.h<=re||ne<re+.04)continue;let pe=Math.sqrt(N*N+Q*Q);if(pe<3.1&&e!==t&&(t.near=!0),pe<4.5&&(!t.shine||pe<t.shine.d)&&(t.shine={d:pe,owner:e,at:new ie(M.x+w*L,(ne+re)*.5,M.z+R*L)}),pe>.8)continue;let Ue=-R/T,ve=w/T;Ue*N+ve*Q<0&&(Ue=-Ue,ve=-ve),(L===0&&M===u[0]||L===1&&A===u[u.length-1])&&pe>.001&&Math.abs(o*Ue+l*ve)>.535&&(Ue=N/pe,ve=Q/pe);let U=sl(W,t,Ue,ve,re,ne)-pe;if(U<=f)continue;let Z=-(o*Ue+l*ve);f=U,h={owner:e,y:re-.034,impactY:te(W.y,re,ne),age:M.age+(A.age-M.age)*L,nx:Ue,nz:ve,into:Z,x:M.x+w*L,z:M.z+R*L}}}if(!h)return;e=h.owner;let{nx:d,nz:c,into:m,x:g,z:x,impactY:p}=h;if(m>.535&&m*t.speed>7.5)return _g(t,h,r);t.spark=new ie(g,p,x),t.impactDir=new ie(d,h.ny||0,c),t.simulation||(e.flare={at:t.spark.clone(),remaining:.44,power:.9});let _=Math.max(0,m)*1.09;_>0&&(t.bank||(t.yaw=Math.atan2(o+d*_,-l-c*_)),t.turn*=.24,t.speed=Math.max(25,t.speed*Math.sqrt(Math.max(0,1-m*m))*.996)),t.bank||(t.x+=d*(f+.032),t.z+=c*(f+.032)),t.grind=.22,t.near=!0,t.cool<=0&&(t.cool=.093,m>.09&&_d(t,Math.sign(d*t.r.x+c*t.r.z)||1,Math.min(.18,m*.36)),i(t.i?"":E("\u4FA7\u64E6  \xB7  \u6ED1\u79BB","Glanced off"),"graze",t)),Tr(t)}function _g(t,e,n){let{owner:i,x:r,impactY:s,z:a,nx:o,ny:l,nz:u}=e;t.spark=new ie(r,s,a),t.impactDir=new ie(o,l||0,u),t.simulation||(i.flare={at:t.spark.clone(),remaining:.44,power:2.45}),t.strike={...e,owner:i.i},t.impact=1,n(t,i)}var is=new Ra,hg=new ie;function Pw(t,e){let n=t.wallStart;if(!n||!e)return null;hg.copy(t.p).addScaledVector(t.u,.85),is.origin.copy(n),is.direction.subVectors(hg,n);let i=is.direction.length();if(!i)return null;is.direction.multiplyScalar(1/i);let r=i,s=null;for(let a of e){let o=a.rider,l=o.trail,u=a.to;if(!l.length||a.age<l[0].age||o===t&&t.distance-a.d<5.4)continue;let h=i+(a.normal||u.normal?It:0);if(Math.abs(a.x-n.x)>h+Math.abs(a.dx)||Math.abs(a.z-n.z)>h+Math.abs(a.dz)||Math.abs(a.y-n.y)>i+It+Math.abs(u.y-a.y))continue;let f=l.at(-1).d,d=Math.min(a.cap??It,It*qi(f-a.d)),c=Math.min(u.cap??It,It*qi(f-u.d));if(!(Math.max(d,c)<.074)){yg(a,u,d,c);for(let m of[Md,vg]){if(!is.intersectTriangle(m.a,m.b,m.c,!1,fi))continue;let g=n.distanceTo(fi);if(g>r)continue;let x=m.getBarycoord(fi,Pn);if(!x)continue;let p=m===Md?x.z:1-x.y;d+(c-d)*p<.074||(m.getNormal(Pn),Pn.dot(is.direction)>0&&Pn.negate(),r=g,s={owner:o,x:fi.x,z:fi.z,impactY:fi.y,y:a.y+(u.y-a.y)*p,age:a.age+(u.age-a.age)*p,nx:Pn.x,ny:Pn.y,nz:Pn.z,into:-Pn.dot(is.direction)})}}}return s}function Mg(t,e,n=0){if(t.bank)return;let i,r=!1;for(let s of wd(t))if(!(s===ol||s.solid===!1||!t.air&&(t.deck===s||s.road&&t.deck.road===s.road))&&!(Math.max(s.end,s.h)<t.y+.57||Math.min(s.end,s.h)>t.y+3.89)&&!(t.x<s.x0-2||t.x>s.x1+2||t.z<s.z0-2||t.z>s.z1+2)){i??(i=Ya(t));for(let a of i){if(!s.contains(a.x,a.z))continue;let o=s.height(a.x,a.z),l=a.y+a.h-(o-1.15);if(o<=t.y+.57||l<.001)continue;let u=0,h=0,f=0;if(s.road?[u,h,f]=s.separation(t.x,t.z,a):t.x<s.x0?(u=-1,f=a.x-s.x0):t.x>s.x1?(u=1,f=s.x1-a.x):t.z<s.z0?(h=-1,f=a.z-s.z0):t.z>s.z1&&(h=1,f=s.z1-a.z),!u&&!h)if(t.air&&l<t.h&&l<.58)t.y-=l+.008,t.vy=Math.min(t.vy,-.4),t.h=Math.max(0,t.h-l-.008);else{let c=s.up(a.x,a.z),m=Math.hypot(c.x,c.z);if(m<.01)continue;u=-c.x/m,h=-c.z/m,f=Math.min(.55,l*c.y/m)}t.cool<=0&&(t.cool=.16,t.spark=new ie(a.x,o-1.15,a.z),t.impactDir=new ie(u,u||h?0:-1,h),t.impact=.22,e(t.i?"":E("\u6865\u6CBF\u64E6\u78B0","Grazed the bridge"),"ceiling",t));let d=t.f.x*u+t.f.z*h;if(d<0){let c=Math.atan2(t.f.x-d*u*1.04,-t.f.z+d*h*1.04);t.yaw+=te(Math.atan2(Math.sin(c-t.yaw),Math.cos(c-t.yaw)),-.34,.34),t.turn*=.45}t.x+=u*(f+.074),t.z+=h*(f+.074),Tr(t),Ya(t),r=!0}}r&&n<3&&Mg(t,e,n+1)}function Sg(t,e,n,i){for(let r of t.bikes){if(!r.alive){Wu(r,t.time);continue}r.near=!1,r.shine=null;for(let o of t.bikes)r.alive&&o.alive&&r.i<o.i&&cg(r,o,n,i,25,57);if(!r.alive)continue;Tr(r);let s=t.grid.get(Xi(r.x,r.z));if(s&&ll(r,null,e,n,i,s),!r.alive)continue;if(Tr(r),Mg(r,n),r.district&&!r.bank&&ut(r.x,r.z)<=Rt){if(yd(r,n,i),!r.alive)continue;Tr(r)}let a=Pw(r,t.grid.get(Xi(r.x,r.z)));if(a){r.p.set(a.x,a.impactY,a.z).addScaledVector(r.u,-.85),r.p.addScaledVector(is.direction,-.001),r.x=r.p.x,r.y=r.p.y,r.z=r.p.z,_g(r,a,i);continue}Rw(r,t.time,t.grid)}}function rs(t,e,n,i,r){if(t.cool=Math.max(0,t.cool-e),t.bodyLock=Math.max(0,t.bodyLock-e),t.bankLock=Math.max(0,t.bankLock-e),t.releaseTilt&&(!t.air||(t.releaseTime+=e)>=.34)&&(t.releaseTilt=0),lg(t,e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.bank&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=Aw,t.energy-=.32;let l=t.y>=7&&!t.deck.axis&&Qn(t,t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?E("\u98DE\u964D","Dive"):E("\u8DC3\u5347","Jump"),"pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=te(t.energy+e*(t.boost?-.34:.088),0,1);let s=n.steer||0;if(t.turn=yr(t.turn,s,t.turn*s<0?15:10,e),t.brakeTime=t.braking?t.brakeTime+e:0,t.speed=Vs(t.speed,t.braking,t.boost,n.gas,e),t.bank&&ig(t,e,n,i)){t.roll+=e*t.speed,t.distance+=e*t.speed,t.lean=yr(t.lean,0,12,e),Tr(t);return}let a=Kn(t.speed,t.air,t.brakeTime);t.yaw+=e*(t.turn*a+t.sway*1.16),t.lean=yr(t.lean,t.turn*(t.air?.29:.81),9,e);let o=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*o,t.z-=Math.cos(t.yaw)*o,t.roll+=e*t.speed,t.distance+=e*t.speed,tg(t,i)){Tr(t);return}if(bw(t,e,i,r),!!t.alive&&(yd(t,i,r),!!t.alive&&(Tr(t),!t.district&&!t.air&&Sd(t.x,t.z,t.y)))){r(t,null,E("\u649E\u4E0A\u5761\u9053\u4FA7\u58C1","Hit the ramp"));return}}function Lw(t,e,n){if(!e.air||e.h<2||e.bank)return;let i=e.x-n.x,r=e.z-n.z;for(let s of t.grid.get(Xi(e.x,e.z))||[]){if(s.rider.team===e.team||s.normal||s.to.normal||t.time-s.age>Math.min(1.6,Ln))continue;let a=i*s.dz-r*s.dx;if(Math.abs(a)<1e-6)continue;let o=s.x-n.x,l=s.z-n.z,u=(o*s.dz-l*s.dx)/a,h=(o*r-l*i)/a;if(u<0||u>1||h<0||h>1)continue;let f=s.y+(s.to.y-s.y)*h,d=c=>Math.min(c.cap??It,It*qi(s.rider.distance-c.d));if(Math.abs(f-(e.y-e.h))<1.5&&e.y>f+d(s)*(1-h)+d(s.to)*h)return s.rider}}function wg(t,e){let n=t.bikes.map(o=>({x:o.x,z:o.z})),i=new Map,r=new Map;function s(o,l){if(t.classic||t.mode===0||t.mode===1&&o.i!==0)return;let u=n[o.i],h=o.alive&&Lw(t,o,u);if(u.x=o.x,u.z=o.z,!o.alive){i.delete(o);return}if(h&&!i.has(o)){let d=t.bikes.filter(c=>c!==h&&c.alive&&c.team!==o.team&&o.p.distanceToSquared(c.p)<484);i.set(o,{at:l,kind:"vault",team:h.team,target:o.i,ids:[h.i,...d.map(c=>c.i)],score:(t.mode===1?73:44)+Math.min(30,d.length*15)})}let f=i.get(o);f&&!o.air&&l-f.at>=54&&(e.push(f),i.delete(o))}function a(o,l,u){if(t.mode!==2&&!(t.mode===1&&o.i===0)||!o.alive||t.classic)return;let h=r.get(o);h&&u.at-h.at<=1200&&e.push({kind:"chain",final:u.final,doubleAir:h.kind==="air"&&u.kind==="air",airAt:h.kind==="air"?h.at:u.kind==="air"?u.at:null,at:u.at,opening:h.at,team:o.team,target:o.i,ids:[h.target,l.i],score:132+(10-(u.at-h.at)/120)*3+(u.final?30:0)}),r.set(o,u)}return{observe:s,finish:a}}var{abs:He,sin:On,cos:Dn,hypot:Er,min:ss,max:pi,sign:Yi}=Math,ht=(t,e)=>(e.x-t.x)*On(t.yaw)-(e.z-t.z)*Dn(t.yaw),lt=(t,e)=>(e.x-t.x)*Dn(t.yaw)+(e.z-t.z)*On(t.yaw),Ke=(t,e)=>Er(e.x-t.x,e.z-t.z)+He(t.y-e.y)*2,En=(t,e,n)=>[t.x+On(t.yaw)*e+Dn(t.yaw)*n,t.z-Dn(t.yaw)*e+On(t.yaw)*n],gt=t=>te(t.speed,25,57),Tn=t=>!t.air&&!t.bank&&t.energy>=.32&&t.jumpLock<=0,as=26,Eg=15.8,Ag=2*Eg/as;function di(t,e,n=0){let i=t.turn*Kn(gt(t),t.air,t.brakeTime)*ss(e*.5,.22),r=gt(t)*e;return En(t,Dn(i)*r,On(i)*r+n)}function Dw(t){let e=Ag;for(let n=0;n<3;n++){let[i,r]=di(t,e),s=Qn(t,i,r,t.y+.1).height(i,r);e=(t.vy+Math.sqrt(pi(0,t.vy**2+2*as*(t.y-s))))/as}return te(e,0,2.4)}function kw(t,e,n,i){let r=e.target,s=d=>ss(...n.map(c=>Ke(c,d))),a=s(r),l=i.filter(d=>d!==r).map(d=>{let c=s(d),m=n.some(g=>g.task&&g.target===d);return{o:d,distance:c,cost:c+(d.team===r.team?0:12)-(m?25:0)}}).sort((d,c)=>d.cost-c.cost).filter(d=>d.cost<155||i.length===2&&a>100),u=l[0],h=n.length;return u?a<60&&u.distance>105&&Ke(r,u.o)>110?[[r,h]]:h===2?[[r,1],[u.o,1]]:h===3?[[r,2],[u.o,1]]:l[1]?.cost<105?[[r,2],[u.o,1],[l[1].o,1]]:u.cost>85||!Tn(r)&&!r.air&&Tn(u.o)?[[r,3],[u.o,1]]:[[r,2],[u.o,2]]:[[r,h]]}function Uw(t,e,n,i,r){if(e===1)return["mark"];if(e===2)return i?["press","drop"]:t.air?["press","catch"]:n.every(a=>ht(t,a)<-8)?["left","right"]:["press","cross"];if(e===4&&r)return["press","seal","drop",t.air||Tn(t)?"catch":"reserve"];let s=["press","cross",t.air||Tn(t)?"catch":"seal"];return i&&(e===4||t.air||Tn(t))&&(s[2]="drop"),e===4&&s.push(i&&(Tn(t)||t.air)?"catch":s[2]==="seal"?"reserve":"seal"),s}function zw(t,{role:e,o:n,laneSign:i,preferred:r}){let s=ht(n,t),a=lt(n,t),o={mark:15,press:-3,cross:27,catch:55,seal:18,reserve:62,drop:35,left:10,right:10}[e],l=e==="left"?-6:e==="right"?6:0,u=Er(s-o,a-l)+He(n.y-t.y)*2;if(i){let h=Dn(n.yaw-t.yaw),f=s+.5*(gt(t)*h-gt(n));u=Er(f,a-i*4)+He(n.y-t.y)*3+24*(1-h)+(a*i<-1.5?46:0),r===t&&(u-=120)}else e==="press"&&(u+=18*(1-Dn(n.yaw-t.yaw))+He(a)*.45);return(e==="cross"||e==="catch")&&(u+=pi(0,6-s)*.72+He(He(a)-14)*.3,u+=pi(0,-ht(t,n)-o)*.2,e==="catch"&&!Tn(t)&&!t.air&&(u+=10),e==="cross"&&t.air&&(u+=35)),e==="drop"&&(u+=r===t?-170:t.y>n.y+7||t.air&&t.takeoff?.dive?-100:85),(t.bank||t.deck.axis)&&(u+=e==="press"||e==="cross"?24:0),t.target===n&&(u-=12,t.role===e&&(u-=t.task?.until>t.clock?75:i?5:15)),u}function Nw(t,e){if(t.bank||t.deck.axis)return;let n=[];for(let s of e){if(s.bank||s.deck.axis||He(s.y-t.y)>5.5)continue;let a=ht(t,s),o=lt(t,s),l=s.target===t&&s.task?.laneSign;if(a<-47||a>(l?15:9)||He(o)>31||Dn(s.yaw-t.yaw)<(l?.5:.73))continue;let u=l&&s.air&&s.task.phase==="vault",h=u||He(o)<.8?l:Yi(o);if(!h)continue;let f=Er(a,o)-(s.role==="press"&&s.target===t?9:0);n.push({b:s,lane:h,u:a,w:o,rank:f,switching:u})}n.sort((s,a)=>s.rank-a.rank);let i=n.find(s=>!s.switching&&s.u>-24&&He(s.w)<19);if(!i)return;let r=n.find(s=>s.lane!==i.lane);if(!r&&!t.air&&He(t.turn)<.16&&He(i.w)<8&&ut(t.x,t.z)>66&&(r=n.find(({b:s,u:a,w:o})=>s!==i.b&&Tn(s)&&s.energy>.62&&He(s.y-t.y)<1&&a<ss(i.u-8,-7)&&a>-21&&He(o)>4&&He(o)<10&&He(On(s.yaw-t.yaw))<.22&&o*On(s.yaw-t.yaw)<.35)),r)return{a:i,partner:r}}function Fw(t,e,n){if(!n||n.bank)return;for(let u=n.trail.length-1;u>0;u--){let h=n.trail[u],f=n.trail[u-1];if(t.time-h.age>.72)break;let d=lt(e,h),c=lt(e,f);if(d*c>0||He(d-c)<.46*Er(h.x-f.x,h.z-f.z)||d===c)continue;let m=d/(d-c),g=ht(e,h)*(1-m)+ht(e,f)*m,x=h.y*(1-m)+f.y*m;if(g>2&&g<35&&He(e.y-x)<2.6)return g/gt(e)}let i=n.yaw-e.yaw,r=On(i)*gt(n);if(He(r)<gt(n)*.46)return;let s=-lt(e,n)/r;if(s<-.16||s>1.05)return;let o=(ht(e,n)+Dn(i)*gt(n)*s)/gt(e);if(o<.09||o>1.5||s>o-.065)return;let l=n.air?n.y+n.vy*s-.5*as*s*s:n.y;if(!(l-e.y>2.6||l-e.y<-It))return o}function Ow(t,e){if(t.bank||t.air||e.bank||e.deck.axis||e.y-t.y<1||He(t.turn)>.55)return;let[n,i]=En(e,4.85,0);if(!e.air&&Qn(e,n,i,e.y+.1).height(n,i)>e.y-5)return;let r=e.air?e.vy:Tn(e)?3.4:0,s=(r+Math.sqrt(r*r+2*as*(e.y-t.y)))/as,a=lt(t,e);if(s<.09||s>1.85||He(a)<4)return;let o=1/0,l;for(let u of[.28,.43,.58]){let[h,f]=di(t,s+u);if(ut(h,f)<18||He(Qn(e,h,f,e.y+.1).height(h,f)-t.y)>1.5)continue;let d=h-e.x,c=f-e.z,m=Er(d,c),g=(m+1.62)/s;if(g<27||g>57||He(a)<m*.55)continue;let x=(e.f.x*d+e.f.z*c)/m;if(x<Dn(ss(.45,s*.32)))continue;let p=He(g-gt(e))+(1-x)*80;p<o&&(o=p,l={goal:[h+d*12/m,f+c*12/m],v:g,jump:!e.air&&Tn(e)})}return l}function Bw(t,e){if(t.bank||e.bank||t.air||e.air||e.deck.axis||He(e.y-t.y)>2)return;let n=ht(t,e),i=lt(t,e),r=e.yaw-t.yaw;if(n<-12||n>78||He(i)<9||He(i)>52||On(r)*Yi(i)>-.16)return;let s=Math.acos(Dn(r));if(s<.65)return;let a=Kn(gt(e),!1,e.brakeTime),o=gt(e)/a,l=o*(1-Dn(r))+gt(e)*.075*He(On(r)),u=n+o*He(On(r))-gt(t)*(s/a+.075);if(!(u<-15||u>12||He(He(i)-l-5)>8))return di(t,(n+o*He(On(r))+18)/gt(t),Yi(i)*5)}function Vw(t,e,n,i,r){let s=ht(e,t),a=lt(e,t),o=s+.3*(gt(t)*Dn(e.yaw-t.yaw)-gt(e)),l=te(12+He(a)*.38,13,22),u=r?12:te(4.1+He(e.turn)*1.6+pi(0,-s-6)*.18,4.1,8);if(n.laneSign=i,a*i<-1.5&&!r){n.phase="vault",n.goal=En(e,s+26,i*6),n.jump=Tn(t),n.boost=t.air&&s<-8;return}n.phase=r?"peel":i<0?"pincerLeft":"pincerRight",n.goal=di(e,te((s+l)/gt(e),.12,.8),u*i);let h=(r?-8:n.role==="press"?-1.6:2.4)-o;n.boost=!r&&(h>3.5||e.boost&&h>-.5),n.coast=h<-.8,n.slow=h<-5&&t.speed>e.speed-3}function Hw(t,e){let n=e.map(o=>t.map(l=>zw(l,o))),i=1/0,r,s=[];function a(o,l,u){if(o===e.length){u<i&&(i=u,r=s.slice());return}for(let h=0;h<t.length;h++)l&1<<h||(s[o]=t[h],a(o+1,l|1<<h,u+n[o][h]))}return a(0,0,0),r}function bd(t,e,n,i,r,s){let a=e.target===n&&e.role===i.role&&e.task;if(a?.until>t.time&&a.phase===s&&Dn(a.heading-n.yaw)>.8){Object.assign(i,{goal:a.goal,until:a.until,heading:a.heading,phase:s,meet:a.meet});return}let o=lt(n,e),[l,u]=di(n,r),h=Er(l-e.x,u-e.z),f=te(14/pi(h,1),.2,2);i.goal=[l+(l-e.x)*f,u+(u-e.z)*f],i.phase=s,i.meet=t.time+r,i.boost=h>gt(e)*(r-.18),h<26&&He(o)>3&&r>.15&&(i.until=t.time+te(h/gt(e)+.13,.24,.65),i.heading=n.yaw)}function Tg(t,e,n,i){let r=Dw(n);if(Tn(e)&&!e.deck.axis&&He(e.y-n.y)<6&&r>.48)for(let s=.36;s<ss(r,.96);s+=.05){let[a,o]=di(n,s),l=a-e.x,u=o-e.z,h=Er(l,u),f=h/gt(e);if(f<.16||f>s-.09||f>.78||ut(a,o)<24||(l*e.f.x+u*e.f.z)/h<.965||He(On(e.yaw-n.yaw))<.43)continue;let c=n.y+n.vy*s-.5*as*s*s,m=e.y+Eg*f-.5*as*f*f;if(!(c<e.y+It||m>c+.9||m+It<c+.35)){bd(t,e,n,i,s,"leap"),i.jump=!0,i.boost=!1;return}}if(e.air&&e.task?.phase==="leap"&&e.target===n&&e.task.meet>t.time){i.phase="leap",i.goal=e.task.goal,i.meet=e.task.meet;return}bd(t,e,n,i,pi(.18,r),"landing")}function Cd(t,e,n){if(n.length>=2&&e.air){let c=n.find(m=>m.role==="catch");if(c){let m=g=>{let x={role:"catch"};return Tg(t,g,e,x),!g.bank&&x.phase==="leap"&&Ke(g,e)<145&&ut(...x.goal)>12};if(!m(c.b)){let g=n.find(x=>(x.role==="press"||x.role==="seal")&&m(x.b));g&&([c.b,g.b]=[g.b,c.b])}}}let i=c=>n.find(m=>m.role===c)?.b,r=i("catch")||i("drop"),s=i("press"),o=(s&&s.role==="press"&&s.target===e&&He(lt(e,s))<1.6?s.task?.wing:Yi(s&&lt(e,s)))||1,l=i("cross")||i("drop"),u=n.length>=3&&!e.air?Fw(t,e,l):void 0,h=n.length>=3&&n.some(({b:c})=>Ke(e,c)<20&&Dn(e.yaw-c.yaw)>.8),f=r&&Ke(r,e)<110&&ht(e,r)>10,d=.7;if(l){let c=ht(e,l),m=lt(e,l);d=te(pi(c/gt(e),He(m)/gt(l)+.28),.25,1.65),l.target===e&&l.task?.phase==="cut"&&l.task.until>t.time&&(d=pi(.08,l.task.meet-t.time))}for(let{b:c,role:m,rescue:g,laneSign:x,preferred:p,lowCut:v}of n){let _=c.target===e&&c.role===m&&c.task,y=ht(e,c),M=lt(e,c),A=Ke(c,e),w={role:m,phase:"approach",wing:o,boost:!1,coast:!1,slow:!1},R=h&&(m==="press"||m==="seal")&&Bw(e,c);if(m==="break")w.phase="escape",w.helper=g.helper.i,w.goal=g.exit,w.boost=!0;else if(m==="relief")w.phase=g.phase,w.protect=g.rider.i,w.goal=g.goal,w.boost=y<10&&g.distance>14;else if(v&&c===p)w.phase="dropCut",w.goal=v.goal,w.jump=v.jump,w.boost=v.v>47,w.coast=v.v<39,w.slow=c.speed>v.v+4;else if(x&&c===p)Vw(c,e,w,x,u<.68);else if(R)w.phase="merge",w.goal=R;else if(m==="press")w.phase="shadow",w.goal=di(e,te((y+14)/gt(e),.2,.68),o*3.8),w.boost=y<-7||e.boost&&y<0,w.coast=y>-2||c.speed>e.speed+4&&y>-6,w.slow=y>1&&c.speed>e.speed-2;else if(m==="cross"||m==="mark"){let S=m==="cross"&&r&&!f&&Tn(e);w.since=_?.since??t.time;let T=S&&t.time-w.since<.55&&y<24,I=Yi(M)||-o;if(!T&&(_?.phase==="cut"&&_.until>t.time||y>5&&He(M)<65&&y>He(M)*.45&&A<95)){let k=m==="cross"?d:te(pi(y/gt(e),He(M)/gt(c)+.23),.25,1.5);bd(t,c,e,w,k,"cut")}else w.phase=T?"wait":"overtake",w.goal=di(e,te((y+40)/gt(e),.6,2),I*(m==="mark"?5:10)),w.boost=y<12,w.coast=T&&y>14}else if(m==="catch")if(e.air)Tg(t,c,e,w);else if(u&&n.length===4&&Tn(e)&&Tn(c)&&y>4&&He(M)>5){let S=u+.32;w.phase="cover",w.crossing=u,w.goal=di(e,S,Yi(M)*te((He(M)-gt(c)*pi(0,u-.32))*.45,3,14)),w.boost=y<gt(e)*S-16,w.coast=y>gt(e)*S}else{let S=d+Ag-.4;w.phase="cover",w.goal=di(e,S,(Yi(M)||-o)*te(10+y-gt(e)*S,8,24)),w.boost=y<gt(e)*S-28,w.coast=y>gt(e)*S-10}else if(m==="seal"||m==="reserve"){let S=m==="reserve";w.phase=S?"backstop":"squeeze",w.goal=di(e,S?1.55:.65,S?o*12:-o*6),w.boost=y<(S?32:4),w.coast=!S&&y>12}w.active=!!w.goal&&A<145&&!e.bank&&!c.bank&&!c.deck.axis&&(He(c.y-e.y)<7||w.phase==="dropCut")&&ut(...w.goal)>12,(c.target!==e||c.role!==m||c.task?.phase!==w.phase||c.task?.active!==w.active)&&(c.decision=0,c.counter=null,c.cut=null),c.target=e,c.role=m,c.task=w}}function Gw(t,e,n,i){if(t.mode!==0)return;let r=o=>!o.bank&&!o.air&&!o.deck.axis&&!o.deck.road,s=1/0,a;for(let o of n){if(!r(o))continue;let l=o===t.me&&(!t.autopilot||t.mapPilot),u=[],h=[];for(let c of i){if(!r(c)||He(c.y-o.y)>2||Ke(o,c)>38)continue;let m=lt(o,c),g=ht(o,c);g<-4&&ht(c,o)>4&&He(lt(c,o))<14&&o.f.dot(c.f)>.7&&u.push(c),He(g)<15&&He(m)>3&&He(m)<26&&On(c.yaw-o.yaw)*Yi(m)<-.15&&o.f.dot(c.f)>0&&h.push(c)}let f=h.some(c=>lt(o,c)*lt(o,h[0])<0),d=!Tn(o)||o.stress>.28;if(!(!f&&u.length<2&&!(u.length&&(l||d)&&Ke(o,u[0])<(l?38:25)))){for(let c of n)if(!(c===o||c===t.me&&!t.autopilot||!r(c)||He(c.y-o.y)>2||Ke(c,o)>75||c.escapeUntil>t.time))for(let m of f?h:u){let g=lt(o,m),x=Yi(lt(o,c))||Yi(g)||1;if(f&&x*g<0)continue;let p=te(Ke(c,m)/gt(c),.38,.85),[v,_]=di(m,p+.16),y=pi(4.5,x*lt(o,{x:v,z:_})-5),M=ss(ht(o,{x:v,z:_}),gt(o)*p-(f?0:7)),A=En(o,M,x*y),w=En(o,38,-x*(f?4:13));if(ut(...A)<14||ut(...w)<14)continue;let R=Er(A[0]-c.x,A[1]-c.z),S=ht(c,{x:A[0],z:A[1]})/pi(R,1);if(R>68||S<-.45)continue;let T=R+(1-S)*18+Ke(o,m)*.5+(g*x<0?24:0)-(l?120:0)-(d?12:0)-(f||u.length>1?18:0)-(c.task?.protect===o.i&&c.target===m?20:0);T>=s||(s=T,a={rider:o,helper:c,o:m,goal:A,exit:w,distance:R,phase:f?"screen":"rescue"})}}}return a}function Cg(t,e,n,i){if(!t.district||n.length<2)return!1;let r=Gw(t,e,n,i);if(r){let{rider:h,helper:f,o:d}=r;if(Cd(t,d,[{role:"break",b:h,rescue:r},{role:"relief",b:f,rescue:r}]),n=n.filter(c=>c!==h&&c!==f),!n.length)return!0;if(h===t.me&&(!t.autopilot||t.mapPilot)&&i.length>1&&(i=i.filter(c=>c!==d),e.target===d&&(e.target=i.reduce((c,m)=>{let g=x=>ss(...n.map(p=>Ke(p,x)));return g(c)<=g(m)?c:m}))),n.length===1)return Cd(t,e.target,[{role:"mark",b:n[0]}]),!0}let s=ss(...n.map(h=>Ke(h,e.target)));if(!r&&s>(n.some(h=>h.task)?185:155)&&i.length>2)return!1;let a=kw(t,e,n,i),o=new Set(n),l=a.flatMap(([h,f])=>{let d=f>1&&n.find(x=>o.has(x)&&(x.y-h.y>7||x.air&&x.task?.phase==="dropCut"&&x.target===h)&&Ke(x,h)<115&&!x.bank),c;if(f===4){for(let x of n)if(!(x.y-h.y<7&&!(x.air&&x.task?.phase==="dropCut"&&x.target===h))&&!(Ke(h,x)>=145)&&(c=Ow(h,x),c)){d=x;break}}let m=f>=3&&f===n.length&&Nw(h,n),g=Uw(h,f,n,d,c);return f===3&&m?.partner&&!h.air&&!d&&g.includes("catch")&&!n.some(x=>ht(h,x)>10&&Ke(h,x)<85)&&(g[2]="seal"),g.includes("drop")&&o.delete(d),g.map(x=>c&&x==="drop"?{role:x,o:h,preferred:d,lowCut:c}:m&&g.includes("seal")&&x==="press"?{role:x,o:h,laneSign:m.a.lane,preferred:m.a.b}:m?.partner&&x==="seal"?{role:x,o:h,laneSign:-m.a.lane,preferred:m.partner.b}:{role:x,o:h})}),u=Hw(n,l);l.forEach((h,f)=>h.b=u[f]);for(let[h]of a)Cd(t,h,l.filter(f=>f.o===h));return!0}function Xu({tape:t,tasks:e}){let n=t.map(()=>0),i=e.map(()=>0);return(r,s)=>{let a=r.i,o=e[a][i[a]];if(o?.[0]===s.stepN){i[a]++;let[,f,d,c,m,g]=o;r.target=s.bikes[f],r.role=d,r.task=c?{active:!0,phase:c,goal:m==null?null:[m,g]}:null}let l=t[a][n[a]];if(l?.[0]!==s.stepN)return r.intent;n[a]++;let[,u,h]=l;return{steer:u,gas:!!(h&1),brake:!!(h&2),boost:!!(h&4),jump:!!(h&8)}}}var Za={cover:E("\u63A9\u62A4\u6211","Cover Me"),guide:E("\u6307\u6325\u6211","Guide Me"),ignore:E("\u5FFD\u7565\u6211","Ignore Me")};function os(t){let e=t.me,n=e.target;return t.squadMode!=="guide"||!e.alive||!n?.alive||t.over?null:e.squad.some(i=>i!==e&&i.alive&&i.target===n)?n:null}function bg(t,e){let n=h=>Math.hypot(h.x-t.x,h.z-t.z),i=e.y-t.y,r=e,s="";if(Math.abs(i)>8&&!e.air&&!t.air)if(s=i>0?E("\u4E0A\u5761","Ramp up"):E("\u4E0B\u5C42","Ramp down"),t.deck.road){let h=t.deck.road,f=Gi.find(d=>d.road===h&&d.up===i<0);r={x:f.x-f.fx*16,z:f.z-f.fz*16}}else{let h=1/0;for(let f of Gi){if(f.up!==i>0||Math.abs(f.y-t.y)>1)continue;let d=n(f)+Math.hypot(f.x-e.x,f.z-e.z)*.6;d<h&&(r=f,h=d)}r===e?s=E("\u98DE\u964D","Dive"):n(r)<14&&(r={x:r.x+r.fx*30,z:r.z+r.fz*30})}let a=r.x-t.x,o=r.z-t.z,l=Math.atan2(a*Math.cos(t.yaw)+o*Math.sin(t.yaw),a*Math.sin(t.yaw)-o*Math.cos(t.yaw));return{direction:Math.abs(l)<.22?E("\u2191 \u76F4\u884C","\u2191 Straight"):Math.abs(l)>2.45?l<0?E("\u21B6 \u5DE6\u6389\u5934","\u21B6 U-turn left"):E("\u21B7 \u53F3\u6389\u5934","\u21B7 U-turn right"):l<0?E("\u2196 \u5DE6\u8F6C","\u2196 Turn left"):E("\u2197 \u53F3\u8F6C","\u2197 Turn right"),cue:s,metres:Math.round(n(e))}}var Rg={regular:.18,elite:.06};function Ww(t,e){let n=e.mistakeTrials=(e.mistakeTrials??0)+1;return Bs(Math.imul(t.seed,2654435761)^Math.imul(e.i+1,2246822507)^Math.imul(n,3266489909))}function Xw(t,e,n){return e==="turn"?{...t,steer:n*.85+t.steer*.15}:{...t,gas:!1,boost:!1}}function Ig(t,e,n,i,r,s){if(!e.district||e.replay||t.simulation||e.mistakes===!1||!t.i&&!e.autopilot)return n;let a=e.time,o=t.target,l=t.mistake?.until>a?t.mistake:null;if(!l&&(a<.8||a<t.nextTrial||a<t.squad.recoverUntil))return n;if(!o?.alive||t.air||t.bank||t.deck.axis||t.deck.road||t.speed<32||n.jump||n.brake||n.hook||n.bend||t.escapeUntil>a||t.regroupUntil>a||t.yieldUntil>a||i.at!==1/0||i.cost>4||ut(t.x,t.z)<38||(o.x-t.x)**2+(o.z-t.z)**2>50**2||Math.abs(t.y-o.y)>7||l&&o.i!==l.target)return l&&(t.mistake=null),n;let u=l?.kind??(Math.abs(n.steer-t.turn)>.43?"turn":"coast"),h=l?.turn??t.turn;if(u==="coast"&&(t.boost||!l&&!n.gas))return n;let f=Xw(n,u,h),d=s(t,e,f,r);if(d.at!==1/0||d.cost>4)return l?t.mistake=null:t.nextTrial=a+.2,n;if(!l){let c=Ww(e,t),m=t.elite?Rg.elite:Rg.regular;if(t.nextTrial=a+1.6,c()>=m)return n;let g=(u==="turn"?.26:.4)+.12*c();t.mistake={kind:u,turn:h,since:a,until:a+g*(t.elite?.72:1),target:o.i},t.nextTrial=a+6,t.squad.recoverUntil=a+1.2}return f}var ei=G,Et=(t,e,n)=>Math.max(e,Math.min(t,n)),Ar=(t,e)=>(t%e+e)%e,Cr=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),Lg=Math.PI*2,Ja=15,ls=156,Id=2,qw=new ei(0,1,0),Yw=[[0,0,180],[0,0,73],[0,0,-80],[25,3,-170],[117,15,-237],[234,26,-234],[319,34,-164],[336,32,-60],[267,34,8],[143,38,12],[0,34,0],[-132,24,16],[-238,15,104],[-246,6,210],[-174,1,279],[-92,-3,255],[-83,-5,166],[-139,-5,63],[-205,3,-62],[-200,16,-172],[-287,31,-218],[-393,42,-153],[-410,49,-6],[-349,54,149],[-360,59,277],[-305,62,381],[-173,58,427],[-32,44,378],[2,21,293]],qu=new Yo(Yw.map(t=>new ei(...t)),!0);qu.arcLengthDivisions=6e3;qu.updateArcLengths();var gn=qu.getLength(),$a=Math.round(gn/2),Rd=gn/$a,cl=t=>qu.getPointAt(Ar(t,$a)/$a),Pg=Array.from({length:$a},(t,e)=>{let n=cl(e),i=cl(e+1).sub(cl(e-1)).normalize(),r=i.clone().cross(qw).normalize(),s=cl(e+5).add(cl(e-5)).addScaledVector(n,-2).dot(r)/(25*Rd*Rd),a=Et(s*17,-.26,.26);return r.applyAxisAngle(i,a),{p:n,f:i,r,u:r.clone().cross(i).normalize(),k:s}});function Yu(t){let e=Ar(t,gn)/Rd,n=Math.floor(e)%$a,i=Pg[n],r=Pg[(n+1)%$a];return e%=1,{p:i.p.clone().lerp(r.p,e),f:i.f.clone().lerp(r.f,e).normalize(),r:i.r.clone().lerp(r.r,e).normalize(),u:i.u.clone().lerp(r.u,e).normalize(),k:i.k+(r.k-i.k)*e}}var Dg=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i),Zw=Array.from({length:15},(t,e)=>({s:64+gn*e/15,x:[0,7,-6,-8,5,8,0,-7,7,-5,0,6,-6,5,-4][e],jump:e==3||e==10}));function Pd(t){return Zw[Ar(Math.round((Ar(t,gn)-64)*15/gn),15)]}var ul=[],Ld=3.25,$w=6,Dd=13;function bi(t,e,n,i,r,s,a="",o=s){let l=n-e,u=r-i,h=(c,m)=>a==="x"?(c-e)/l:a==="z"?(m-i)/u:0;function f(c,m){let g=Et(h(c,m),0,1);return s+(o-s)*g*g*(3-2*g)}let d={code:t,x0:e,x1:n,z0:i,z1:r,h:s,end:o,axis:a,height:f,sample:h,contains:(c,m)=>c>=e-1e-5&&c<=n+1e-5&&m>=i-1e-5&&m<=r+1e-5,up(c,m){let g=Et(h(c,m),0,1),x=6*g*(1-g)*(s-o);return new ei(a==="x"?x/l:0,1,a==="z"?x/u:0).normalize()}};return ul.push(d),d}var kg=bi("BASE",-ls,ls,-ls,ls,0);for(let t of[-43,43])bi("LINK",-90,90,t-16,t+16,13),bi("R1",-135,-90,t-16,t+16,0,"x",13),bi("R1",90,135,t-16,t+16,13,"x",0);bi("WEST",-90,-58,-27,27,13);bi("EAST",58,90,-27,27,13);bi("R2",-58,-20,-14,14,13,"x",26);bi("R2",20,58,-14,14,26,"x",13);bi("CROWN",-20,20,-76,76,26);bi("R3",-20,20,76,138,26,"z",0);bi("R3",-20,20,-138,-76,0,"z",26);function hl(t,e,n){let i=kg,r=0;for(let s=1;s<ul.length;s++){let a=ul[s];if(!a.contains(t,e))continue;let o=a.height(t,e);o>r&&o<=n&&(i=a,r=o)}return i}function kd(t,e,n){for(let i of ul){if(!i.axis||!i.contains(t,e))continue;let r=i.height(t,e)-n;if(r>.6&&r<3.36)return i}return null}function Ug(t,e=[0,150,0,0]){let[n,i,r,s=0]=e;Object.assign(t,{x:n,z:i,yaw:r,y:s,deck:kg,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,decision:0,top:0,plan:null,climbs:0}),fl(t)}function fl(t){let e=t.air?new ei(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.r.crossVectors(t.f,t.u).normalize()}function Jw(t,e,n){let i=t.deck,r=t.y,s=hl(t.x,t.z,r+(t.air?.015:.56)),a=s.height(t.x,t.z);if(!t.air&&a<r-.58&&(t.air=!0,t.vy=Et(t.vy,-7,8)),t.air){t.vy-=26*e,t.y+=e*t.vy;for(let o of ul){if(!o.axis||!o.contains(t.x,t.z))continue;let l=o.height(t.x,t.z),u=o.height(t.p.x,t.p.z);l>=t.y&&l>=a&&r>=u-.001&&o.contains(t.p.x,t.p.z)?(s=o,a=l,t.vy=Math.min(t.vy,0)):r<=u-3.36&&l-t.y<3.36&&o.contains(t.p.x,t.p.z)&&(t.y=Math.max(a,l-3.36),t.vy=-Math.abs(t.vy)*.28,t.impact=.18)}t.y<=a+.001&&t.vy<=0&&(t.landing=Et(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land"))}t.air||(t.y=a,t.vy=(a-r)/e,t.deck=s,i!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.y,t.top),t.h=t.air?t.y-a:0,t.vh=t.air?t.vy:0}var Ud=(t,e)=>Math.floor(t/7)+64*Math.floor(e/7);function zg(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>Dd||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function jw(t,e,n){let i=t.trail,r=t.p.clone();r.addScaledVector(t.f,-1.62),r.age=e,r.d=t.distance;let s=i.length<2||i[i.length-2].distanceToSquared(r)>1.21;if(s?i.push(r):i[i.length-1]=r,zg(t,e),i.length<2||!n)return;let a=i[i.length-2];if(s){a.rider=t;for(let o=Math.floor((a.x-5.8)/7);o<=Math.floor((a.x+5.8)/7);o++)for(let l=Math.floor((a.z-5.8)/7);l<=Math.floor((a.z+5.8)/7);l++){let u=o+64*l,h=n.get(u);h||(h=[],n.set(u,h)),h.push(a)}}a.to=r,a.dx=r.x-a.x,a.dz=r.z-a.z,a.inv=1/(a.dx*a.dx+a.dz*a.dz+1e-6)}var Kw=t=>Et(.43+t*.16,.43,1);function Ng(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}function Qw(t,e,n,i,r,s){if(!t.alive)return;let a=e?.trail,o=Math.sin(t.yaw),l=-Math.cos(t.yaw),u=null,h=0;for(let p=s?s.length:a.length-1;p>0;p--){let v=s?s[p-1]:a[p-1],_=s?v.to:a[p];if(s&&(e=v.rider,a=e.trail,!a.length||v.age<a[0].age)||e===t&&t.distance-v.d<5.4||Math.abs(t.x-v.x)>6||Math.abs(t.z-v.z)>6)continue;let y=_.x-v.x,M=_.z-v.z,A=y*y+M*M;if(A<1e-7)continue;let w=Math.sqrt(A);for(let R of[1.32,.66,0,-.66,-1.32]){let S=t.x+R*o-v.x,T=t.z+R*l-v.z,I=Et((S*y+T*M)/A,0,1),k=S-I*y,B=T-I*M,W=v.y+(_.y-v.y)*I,q=t.y+R*t.f.y,z=a[a.length-1].d-v.d-(_.d-v.d)*I;if(q>W+Ld*Kw(z)-.06||q+1.86<W+.08)continue;let L=Math.hypot(k,B);L<3.1&&e!==t&&(t.near=!0),L<4.5&&(!t.shine||L<t.shine.d)&&(t.shine={d:L,owner:e,at:new ei(v.x+y*I,W+1.35,v.z+M*I)});let N=.535-L;if(N<=h)continue;let Q=-M/w,re=y/w;Q*k+re*B<0&&(Q=-Q,re=-re),(I===0&&v===a[0]||I===1&&_===a[a.length-1])&&L>.001&&Math.abs(o*Q+l*re)>.535&&(Q=k/L,re=B/L);let pe=-(o*Q+l*re);h=N,u={owner:e,y:W,age:v.age+(_.age-v.age)*I,nx:Q,nz:re,into:pe,x:v.x+y*I,z:v.z+M*I}}}if(!u)return;e=u.owner;let{nx:f,nz:d,into:c,x:m,z:g}=u;if(e.flare={at:new ei(m,t.y+.68,g),remaining:.44},c>.535&&c*t.speed>7.5){t.strike={...u,owner:e.i},r(t,e);return}let x=Math.max(0,c)*1.09;x>0&&(t.yaw=Math.atan2(o+f*x,-l-d*x),t.turn*=.24,t.speed*=Math.max(.63,Math.sqrt(Math.max(0,1-c*c))*.996)),t.x+=f*(h+.032),t.z+=d*(h+.032),t.grind=.22,t.near=!0,t.spark=new ei(m,t.y+.68,g),t.cool<=0&&(t.cool=.18,i(t.i?"":E("\u4FA7\u64E6  \xB7  \u6ED1\u79BB","Glanced off"),"graze",t)),fl(t)}function eT(t,e,n){let i=t.x-e.x,r=t.z-e.z;if(Math.abs(t.y-e.y)>1.78||Math.hypot(i,r)>4)return;let s=1.07,a,o;for(let u of[-1.17,0,1.17])for(let h of[-1.17,0,1.17]){let f=i+u*t.f.x-h*e.f.x,d=r+u*t.f.z-h*e.f.z,c=Math.hypot(f,d);c<s&&(s=c,a=c?f/c:1,o=c?d/c:0)}if(s>=1.07)return;let l=Math.max(0,((e.f.x*e.speed-t.f.x*t.speed)*a+(e.f.z*e.speed-t.f.z*t.speed)*o)*.56);for(let[u,h]of[[t,1],[e,-1]]){u.x+=h*a*(1.08-s)*.5,u.z+=h*o*(1.08-s)*.5;let f=u.f.x*u.speed+a*h*l,d=u.f.z*u.speed+o*h*l,c=Math.atan2(f*u.r.x+d*u.r.z,f*u.f.x+d*u.f.z);u.yaw+=Et(c,-.21,.21),u.speed=Math.max(5,Math.min(u.speed+2,Math.hypot(f,d))),u.cool<=0&&l>2&&(n(u.i?"":E("\u8F66\u8EAB\u78B0\u649E","Collision"),"hit",u),u.cool=.37,u.impact=.22),fl(u)}}function Fg(t,e,n,i){for(let r of t.bikes){if(!r.alive){zg(r,t.time);continue}r.near=!1,r.shine=null;for(let a of t.bikes)a.alive&&r.i<a.i&&eT(r,a,n);let s=t.grid.get(Ud(r.x,r.z));s&&Qw(r,null,e,n,i,s),r.alive&&(fl(r),jw(r,t.time,t.grid))}}function Zu(t,e,n,i,r){if(t.cool=Math.max(0,t.cool-e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=$w,t.energy-=.32;let l=t.y>=7&&!t.deck.axis&&hl(t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?E("\u98DE\u964D","Dive"):E("\u8DC3\u5347","Jump"),"pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=Et(t.energy+e*(t.boost?-.34:.088),0,1);let s=n.steer||0;t.turn=Cr(t.turn,s,t.turn*s<0?15:10,e);let a=n.brake?12:t.boost?42:n.gas?33:22;t.speed=Cr(t.speed,a,t.braking?5.8:t.boost?3.5:1.75,e),t.yaw+=e*t.turn*(t.air?.62:n.brake?3.1:t.boost?1.52:2.08),t.lean=Cr(t.lean,t.turn*(t.air?.29:.81),9,e);let o=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*o,t.z-=Math.cos(t.yaw)*o,t.roll+=e*t.speed,t.distance+=e*t.speed,Jw(t,e,i),fl(t),Math.max(Math.abs(t.x),Math.abs(t.z))>ls-.54){r(t);return}if(!t.air&&kd(t.x,t.z,t.y)){r(t,null,E("\u649E\u4E0A\u5761\u9053\u4FA7\u58C1","Hit the ramp"));return}}var Og=()=>{};function zd(t){return{...t,p:t.p.clone(),f:t.f.clone(),u:t.u.clone(),r:t.r.clone(),bank:t.bank?{...t.bank}:null,parts:null,flare:null,simulation:t,shortcut:t.shortcut?{...t.shortcut}:null,climb:t.climb?{...t.climb}:null}}function $u(t,e,n){let i=zd(t),r=e.classic?Zu:rs,s=[];function a(){let m=i.p.clone().set(i.x,i.y,i.z);n&&(m.right=i.r.clone(),m.up=i.u.clone()),s.push(m)}a();let o={...t.intent},l,u;n&&(i.squad=Object.assign([],t.squad),i.squad[i.squad.indexOf(t)]=i,l={...e,me:i,autopilot:!0,bikes:e.bikes.map(m=>m===t?i:m)},t.target?.alive&&(u=$u(t.target,e),i.target={...t.target,p:t.target.p.clone()},l.bikes[i.target.i]=i.target),i.plan=null,i.decision=0);let h=t.task?.active&&t.task.goal,f=h&&!t.task.drive&&["shadow","overtake","squeeze","cover","backstop","wait","pincerLeft","pincerRight"].includes(t.task.phase),d=()=>{i.alive=!1},c=1/60;for(let m=0;m<120&&i.alive;m++){if(i.clock=e.time+m*c,n&&m%12===0){if(l.time=i.clock,u){let g=u[Math.min(m/2,u.length-1)],x=l.bikes[t.target.i];x.p.copy(g),x.x=g.x,x.y=g.y,x.z=g.z,f&&(i.task={...t.task,goal:[h[0]+g.x-t.target.x,h[1]+g.z-t.target.z]})}o={...n(i,l)}}else if(m>0&&(o.jump=!1),m%12===10&&(o.brake=!1),!n&&m>=21&&!i.bank&&(o.steer=0,h)){let g=h[0]-i.x,x=h[1]-i.z,p=g*Math.sin(i.yaw)-x*Math.cos(i.yaw);p>4&&(o.steer=te(1.94*Math.atan2(g*Math.cos(i.yaw)+x*Math.sin(i.yaw),p)-i.turn*.16,-1,1))}if(r(i,c,o,Og,d),!e.classic&&i.alive){let g=e.grid.get(Xi(i.x,i.z));g&&ll(i,null,c,Og,d,g.filter(x=>i.clock-x.age<=Ln))}i.alive&&m%2===1&&a()}return s}var tT=()=>{},Bg=1/30,Gg=18,Ju=27,Wg=(t,e)=>(t.x-e.x)**2+(t.z-e.z)**2<72**2;function Xg(t,e,n,i){let r=zd(e),s={...n},a=[];for(let o=0;o<=i;o++){if(o>0){if(r.clock=t.time+o*Bg,o>5&&(s.brake=!1),o>11&&!s.bend&&(s.steer=0),rs(r,Bg,s,tT,()=>{r.alive=!1}),!r.alive)break;s.jump=!1}a.push({x:r.x,y:r.y,z:r.z,fx:r.x+1.35*r.f.x,fz:r.z+1.35*r.f.z,tx:r.x-1.62*r.f.x,tz:r.z-1.62*r.f.z,ty:r.y-1.62*r.f.y})}return a}function Vg(t,e){return t.y-e.ty>=It||e.ty-t.y>=1.85?1/0:(t.fx-e.tx)**2+(t.fz-e.tz)**2}function Hg(t,e,n){let i=0,r=n?Ju:Gg;for(let s=1;s<=r&&s<t.length&&s<e.length;s++){let a=t[s],o=e[s];if(Math.abs(a.y-o.y)<1.9){let l=(a.x-o.x)**2+(a.z-o.z)**2;if(l<2.65**2)return(n?150:80)-s;n&&s>=6&&l<5**2&&(i=28)}for(let l=0;l<s;l++){let u=Math.min(Vg(a,e[l]),Vg(o,t[l]));if(u<1.52**2)return(n?190:120)-s;n&&s>=6&&u<3**2&&(i=28)}}return i}function nT(t,e,n,i){let{bike:r,input:s}=e;if(e.manual||r.air||r.bank||s.jump||r.escapeUntil>t.time||r.deck.axis||r.deck.road)return[];let a=t.bikes.filter(h=>h.alive&&h.team!==r.team&&Wg(r,h)),o=[],l=(h,f)=>{let d=n(r,t,h,a);if(d.at!==1/0||d.cost>10)return;let c=Xg(t,r,h,i);c.length<=i||o.push({input:h,path:c,cost:f+d.cost*.6+(r.task?.drive?4:0)})},u=i===Ju?[-1,-.5,-.24,0,.24,.5,1]:[-1,0,1];for(let h of u){let f=6+Math.abs(h-(s.steer||0))*3;h!==s.steer&&l({gas:!0,steer:h,boost:s.boost,brake:s.brake},f),(!s.boost||i===Ju)&&!s.brake&&r.speed>32&&!(r.releaseUntil>t.time)&&l({gas:!0,steer:h,brake:!0},f+3)}return r.jumpLock<=0&&r.energy>=.36&&!s.boost&&!s.brake&&l({gas:!0,steer:s.steer,jump:!0},21),o}function iT(t,e,n){let i=[],r=new Set,s=e.some(c=>c.manual)?Ju:Gg,a=0,o=e.map(()=>[]);function l(c){var x;let{bike:m,input:g}=e[c];return(x=o[c])[0]??(x[0]={input:g,path:Xg(t,m,g,s),cost:0})}for(let c=1;c<e.length;c++)for(let m=0;m<c;m++){let g=e[c].manual||e[m].manual;if(g?Ke(e[c].bike,e[m].bike)>112:!Wg(e[c].bike,e[m].bike))continue;let x=Hg(l(c).path,l(m).path,g);i.push({i:c,j:m,player:g}),x&&(r.add(c),r.add(m),a+=x)}if(!a)return;for(let c of r)o[c].push(...nT(t,e[c],n,s));let u=e.map(()=>[]);for(let{i:c,j:m,player:g}of i){let x=o[c].map(p=>o[m].map(v=>Hg(p.path,v.path,g)));u[c].push({j:m,table:x})}let h=[],f;function d(c,m){if(!(m>=a)){if(c===e.length){a=m,f=h.slice();return}for(let g=0;g<Math.max(1,o[c].length);g++){h[c]=g;let x=o[c][g]?.cost||0;for(let{j:p,table:v}of u[c])x+=v[g][h[p]];d(c+1,m+x)}}}d(0,0),f?.forEach((c,m)=>{if(!c)return;let g=e[m],x=g.bike;g.input=x.plan=o[m][c].input,g.yielding=!0,x.mistake=null,x.counter=null,x.decision=x.yieldUntil=t.time+.099,x.task&&(x.task.mate=null)})}function rT(t,e){let n=[];for(let s of e){let a=s.bike;if(!(e.length<3||s.manual||a.bank||a.shortcut||a.perchAt>t.time||a.climbAfter>t.time)&&!(a.task?.active&&!a.deck.axis)){if(a.deck.axis||a.air||a.y>24){a.levelOrder&&n.push({b:a,cost:-500-a.y,m:a.rampOrder});continue}for(let o of Gi){if(!o.up||Math.abs(o.y-a.y)>1)continue;let l=o.x-a.x,u=o.z-a.z,h=Math.hypot(l,u),f=o.fx*a.f.x+o.fz*a.f.z,d=h+Math.hypot(o.x-a.target.x,o.z-a.target.z)*.36+(1-f)*46+Math.max(0,-l*o.fx-u*o.fz)*.8-a.y*6-(o===a.rampOrder?95:0)-(a.levelOrder===2?50:0);n.push({b:a,cost:d,m:o})}}}n.sort((s,a)=>s.cost-a.cost);let i=new Set;for(let{bike:s}of e)s.levelOrder=e.length>=3?0:null,s.rampOrder=null;let r=2;for(let{b:s,m:a}of n)if(!(s.levelOrder||a&&i.has(a))&&(s.levelOrder=r--,s.rampOrder=a,a&&i.add(a),r<=4-e.length))break}function sT(t){if(t.length===1)return t[0].role==="duel"?E("\u6B8B\u5C40\u5BF9\u51B3","Duel"):E("\u5355\u8F66\u5E94\u6218","Solo");let e=t.find(i=>i.role==="relief");if(e)return e.bike.task.phase==="screen"?E("\u62C6\u89E3\u5939\u51FB","Break pincer"):E("\u63A9\u62A4\u7A81\u56F4","Cover escape");if(t.some(i=>i.role==="runner"))return E("\u7ED5\u8DEF\u622A\u51FB","Flank");let n=new Map;for(let{target:i}of t)n.set(i,(n.get(i)||0)+1);return n.size===1?["","",E("\u53CC\u8F66\u5939\u51FB","Pincer"),E("\u4E09\u8F66\u5C01\u9501","Triple block"),E("\u5168\u961F\u5408\u56F4","Encircle")][t.length]:[...n.values()].sort((i,r)=>r-i).join("\uFF0B")+E(" \u5206\u9632"," split")}var ju=class{approach(e,n){if(e.length<2)return 0;let i=e.slice().sort((s,a)=>Ke(s,n)-Ke(a,n)).slice(0,2),r=0;for(let s of i){let a=n.x-s.x,o=n.z-s.z;r+=6*(1-(s.f.x*a+s.f.z*o)/Math.max(1,Math.hypot(a,o)))}return r-(n.jumpLock>1.5?8:0)}coordinate(e,n,i,r,s){s(e,n,i,r);let a=i.map(o=>({bike:o,target:o.target,role:o.role,manual:o===e.me&&!e.autopilot}));rT(e,a),this.plan={time:e.time,focus:n.target,orders:a,tactic:sT(a),pending:!0}}drive(e,n,i,r){if(!this.plan)return;let{orders:s,pending:a}=this.plan,o=a;for(let l of s){let u=l.bike;if(u.clock=e.time,l.manual&&!a){let h=this.lastInput;o=n.steer!==h.steer||n.brake!==h.brake||n.boost!==h.boost||n.jump!==h.jump||n.gas!==h.gas}l.manual&&o&&(this.lastInput={...n}),l.input=l.manual?n:i(u,e)}o&&s.length>1&&iT(e,s,r),this.plan.pending=!1;for(let l of s)l.bike.intent=l.input}};var{abs:cn,sign:ja,min:Fd,max:qg,hypot:$g,sin:Yg,cos:Zg,atan2:aT}=Math,oT=(t,e)=>t.f.x*e.dz-t.f.z*e.dx,br=(t,e)=>$g(t.x-e.x,t.z-e.z),dl=(t,e)=>t.f.x*(e.x-t.x)+t.f.z*(e.z-t.z);function Ku(t){if(t.bank||t.y<-.1||t.y>6||t.deck.road)return null;let e=ut(t.x,t.z);if(e<15||e>119)return null;let n=Ei(t.x,t.z),i=Wt(n),r=oT(t,i);return cn(r)<.77?null:{s:n,d:e,p:i,dir:ja(r)}}function Qu(t,e,n){let i=2*_t+Ga*(1-n/Ut),r=t.s-t.p.q*Sn,s=t.p.q*i+Fd(2*_t,r)+qg(0,r-2*_t)*(1-n/Ut),a=Ha(s+e*t.dir,4*i),o=a%i,l=Math.floor(a/i)*Sn+Fd(o,2*_t)+qg(0,o-2*_t)/(1-n/Ut),u=Wt(l);return{x:u.x+u.dx*n,z:u.z+u.dz*n}}var Od=(t,e,n=0,i=0)=>t.point(e===1?n:Fs-n,i),Jg=(t,e)=>e.dir===1?e.road.s(t.x,t.z):Fs-e.road.s(t.x,t.z);function jg(t,e,n,i){let r=e.runner;if(r?.alive&&r.shortcut){let h=r.shortcut;if(Jg(r,h)>=0||h.enemy.alive&&Ku(h.enemy))return;r.shortcut=null}if(e.runner=null,n.length<2||!i||!t.district)return;let s=Ku(i);if(!s||s.p.bend||s.d>95||!n.some(h=>h!==r&&br(h,i)<110&&h.f.dot(i.f)>.68))return;let o=1/0,l=null,u;for(let h of B0)for(let f of[-1,1]){let d=Od(h,f),c=Od(h,-f),m=dl(i,d);if(m>175||m<-208||br(i,d)>231)continue;let g=f===1?h.sx:0,x=f===1?0:h.sz;if(g*i.f.x+x*i.f.z<.87)continue;let v=(2*(_t-V0)+Math.PI*.5*(Ut-s.d)+m)/te(i.speed,38,53);for(let _ of n){if(!_.i&&!t.autopilot||_.air||_.bank||_.deck.road||t.time<_.noCutUntil)continue;let y=ut(_.x,_.z),M=dl(_,d);if(y<52||y>104||M<36||M>200||_.f.dot(i.f)<.84)continue;let A=br(_,d);if(A>218||A-M>28)continue;let w=0;for(let T of t.bikes){if(!T.alive||T===_||br(_,T)>52)continue;let I=ut(T.x,T.z);I>y+1&&I<101&&dl(_,T)>-7&&w++}let R=v-(A+Fs+38)/te(_.speed,41,52);if(R<.45||w>1)continue;let S=w*48+(100-y)*1.6+cn(R-2.7)*6-(_.elite?5:0);S<o&&(o=S,l=_,u={road:h,dir:f,enemy:i,issued:t.time,gain:R,exit:c,offset:te((y-84)*.45,-8,8)*f})}}l&&(e.runner=l,l.shortcut=u,l.plan=null,l.counter=null)}function Hs(t,e,n=!1,i=!1){let r=e.x-t.x,s=e.z-t.z,a=aT(r*Zg(t.yaw)+s*Yg(t.yaw),r*Yg(t.yaw)-s*Zg(t.yaw));return{steer:te(a*1.98-t.turn*.16,-1,1),gas:!i,boost:n&&cn(a)<.45}}function Nd(t,e){t.shortcut=null,t.noCutUntil=e.time+3,t.squad.runner===t&&(t.squad.runner=null)}function lT(t,e){let n=t.shortcut;if(!n)return null;let i=Jg(t,n),r=n.road.w(t.x,t.z);if(t.bank||t.y<-.01||e.time-n.issued>21||!n.arrived&&i>20&&i<Fs-10&&cn(r)>Nn+5)return Nd(t,e),null;if(!n.arrived&&i<Fs-1){let l=i<-46?-24:i<-19?4:i+41;return Hs(t,Od(n.road,n.dir,l,n.offset),i>16&&i<Fs-95&&n.gain<2&&(t.boost||t.energy>.54))}n.arrived=!0;let s=1/0,a=null,o;for(let l of e.bikes){if(!l.alive||l.team===t.team||l.bank||l.deck.road||l.y>5||t.squad.commander&&l!==t.target)continue;let u=Ku(l);if(!u)continue;let h=n.dir===1?-l.f.z*n.road.sz:-l.f.x*n.road.sx,f=br(t,l);if(h<.43||f>350||dl(l,t)<-25)continue;let d=t.squad.some(m=>m.alive&&m!==t&&br(m,l)<58&&m.f.dot(l.f)>.6),c=f-(d?80:0)-(n.enemy===l?28:0)-(t.squad.target===l?22:0);c<s&&(s=c,a=l,o=u)}if(a){n.enemy=a;let l=br(t,a);if(l<49){let h=ja(ut(t.x,t.z)-o.d)||1,f=Qu(o,te(l*.52+5,9,26),te(o.d-h*13,23,95));return Nd(t,e),t.intercept=a,t.interceptPoint=f,t.interceptUntil=e.time+Fd(.77,l/45),Hs(t,f,!0)}let u=te(o.d+15,31,96);return Hs(t,Qu(o,te(l*.52+12,14,145),u))}return Nd(t,e),null}function Kg(t,e){if(!e.district)return null;if(t.shortcut){let g=lT(t,e);if(g)return g}if(t.bank||t.air)return null;if(t.deck.road){let g=t.deck.road,x=ja(t.f.x*g.dx+t.f.z*g.dz)||1,p=g.s(t.x,t.z);return Hs(t,g.point(p+43*x,te(g.w(t.x,t.z),-10,10)),t.boost||t.energy>.65)}if(t.role==="duel")return null;let n=Ku(t);if(!n)return null;if(t.interceptUntil>e.time&&t.intercept?.alive&&(!t.squad.commander||t.intercept===t.target))return Hs(t,t.interceptPoint,!0);let i=null,r=1/0,s=0,a=0,o=0,{d:l,dir:u,p:h}=n;for(let g of e.bikes){if(!g.alive||t===g||g.bank||cn(g.y-t.y)>4)continue;let x=g.x-t.x,p=g.z-t.z;if($g(x,p)>155||g.f.dot(t.f)<.56||(o++,g.team===t.team||t.squad.commander&&g!==t.target))continue;let _=(x*h.dz-p*h.dx)*u,y=ut(g.x,g.z)-l,M=cn(_-5)*.51+cn(y)-(g===t.target?6:0);M<r&&(r=M,i=g,s=_,a=y)}if(!i&&!(o&&t.squad.runner?.alive))return t.paceStart=null,null;if(t.distance<t.attackThrough)return null;(t.paceStart==null||t.distance-t.lastAlong>130)&&(t.paceStart=t.distance),t.lastAlong=t.distance;let f=te(195+o*173+80*t.style,210,1370);if(t.distance-t.paceStart>f&&!h.bend&&!t.squad.runner?.alive)return t.paceStart=null,t.attackThrough=t.distance+te(760-52*o,320,680),null;let d=te(l,29,84),c=!1,m=!1;if(i){let g=cn(s)<24&&cn(a)<26,x=t.squad.some(y=>y!==t&&y.alive&&cn(y.y-t.y)<3&&br(y,i)<37&&y.f.dot(t.f)>.81&&(ut(y.x,y.z)-ut(i.x,i.z))*a>0),p=x?3.35:5.25,v=ja(a||t.style)*(cn(a)-p);if(d=te(l+te(v,-3.3,3.3),29,84),c=s>13&&(cn(a)>3||s>39),g&&cn(a)<2.9&&(d=te(l-ja(a||1)*4.5,26,86)),g&&i.boost&&s>0&&(c=!0),t.role==="evade"&&cn(a)<7&&s>-12&&(c=!0),s<-6&&s>-19&&cn(a)<11&&cn(a)>2.7&&(x||t.elite||t.role==="cross")&&!h.bend&&!t.squad.some(M=>M!==t&&M.alive&&br(M,t)<28&&dl(t,M)<6&&(ut(M.x,M.z)-l)*a>0&&cn(ut(M.x,M.z)-l)<cn(a)+3)){let M=Qu(n,19,te(l+a+ja(a)*5,22,88));return Hs(t,M,!0)}s<-28&&i.speed<39&&l>36&&(m=!0)}return Hs(t,Qu(n,h.bend?29:38,d),c,m)}var Qg=()=>{};function ex(t){t.alive=!1}function tx(t,e,n,i){let r={...t,p:t.p.clone(),u:new ie,r:t.r.clone(),f:t.f.clone(),parts:null,flare:null,simulation:t},s=1/60;for(let a=0;a<i;a++){if(a===9&&n.brake&&(n={...n,brake:!1}),n.hook&&a===Math.ceil(n.hook*60)&&(n={steer:-n.steer,gas:!0,brake:!0}),rs(r,s,n,Qg,ex),!r.alive)return a;let o=e.grid.get(Xi(r.x,r.z));if(o&&ll(r,null,s,Qg,ex,o),!r.alive)return a}return 1/0}function nx(t,e,n,i,r){if(t.bank||t.lookAgain>e.time&&!n.jump&&!n.hook)return n;t.lookAgain=e.time+.064;let s=n.jump?68:t.air?47:35,a=tx(t,e,n,s);if(a===1/0||a>31&&!n.jump)return n;let o=a,l=n,u=!t.air&&t.jumpLock<=0&&t.energy>=.32;for(let h of[n.steer,0,-1,1,-.53,.53]){for(let f=0;f<4;f++){if(f===2&&!u||f===3&&!wr(t)||f===1&&t.brakeTime>.15)continue;let d={steer:h,gas:!0,brake:f===1,jump:f===2,boost:f===3},c=r(t,e,d,i);if(c.at<.15&&a>14)continue;let m=tx(t,e,d,d.jump?64:38),g=(m===1/0?54:m)-Math.min(11,c.cost*.18)-Math.abs(n.steer-h)*2-(d.jump?4:0)-(d.brake?1:0);if(g>o&&(o=g,l=d),g>53)break}if(o>53)break}return l!==n&&(t.counter=null,t.escapeUntil=e.time+.098,t.escapes=(t.escapes||0)+1),l}var{abs:eh,cos:Vd,sin:Hd,max:ix,min:Bd}=Math,Zt=.05,rx=21;function pl(t,e=!1){let n=[],i=[t.turn,0,-1,1,-.65,.65].map((r,s)=>({steer:r,primary:s<2}));if(e){i.push({steer:-.4},{steer:.4}),t.air||i.push({steer:-1,delay:5},{steer:1,delay:5}),t.energy>.14&&i.push({steer:0,sprint:!0,primary:!0});let r=ix(t.jumpLock,(.32-t.energy)/.088,0);!t.air&&r<.86&&i.push({steer:0,launch:r})}for(let{steer:r,sprint:s,launch:a,primary:o,delay:l}of i){let u=t.x,h=t.z,f=t.yaw,d=t.speed,c=t.turn,m=[];m.primary=o,m.jump=a!=null;let g=t.y,x=t.vy,p=t.air;for(let v=1;v<=rx;v++){a!=null&&!p&&v*Zt>a&&(x=15.8,p=!0);let _=!p&&eh(r)===.65&&v<=4;d=Vs(d,_,s?v*Zt*.34<t.energy:a==null&&t.boost&&v<10,!0,Zt);let y=v<=l?t.turn:r;c+=(y-c)*(c*y<0?.53:.39),f+=c*Kn(d,p,_?v*Zt:0)*Zt;let M=Hd(f),A=-Vd(f);if(u+=M*Zt*d,h+=A*Zt*d,p){let w=Qn(t,u,h,g+.02).height(u,h);g+=x*Zt-13*Zt*Zt,x-=26*Zt,g<=w&&x<0&&(g=w,p=!1)}m.push({x:u+M*1.25,z:h+A*1.25,dx:M,dz:A,height:g})}n.push(m)}return n}function ml(t,e,n,i){let r=t.x,s=t.z,a=t.yaw,o=t.turn,l=t.speed,u=r-1.62*Hd(a),h=s+1.62*Vd(a),f=0,d=0;for(let c=0;c<15;c++){let m=e.hook?(c+1)*Zt>=e.hook&&(c+1)*Zt<e.hook+.13:e.brake&&c<4;l=Vs(l,m,e.boost,e.gas,Zt);let g=e.hook?(c+1)*Zt<e.hook?e.steer:(c+1)*Zt<2*e.hook+.06?-e.steer:0:c<9?e.steer:0;o+=(g-o)*(o*g<0?.53:.39),a+=o*Kn(l,!1,m?(c+1)*Zt:0)*Zt;let x=Hd(a),p=-Vd(a);r+=x*Zt*l,s+=p*Zt*l;let v=r-1.62*x,_=s-1.62*p;i&&i.line.push({x:r,z:s,ex:v,ez:_,fx:r+1.25*x,fz:s+1.25*p});let y=v-u,M=_-h,A=1/(y*y+M*M);for(let w=0;w<n.length;w++){if(d>>w&1)continue;let R=n[w];for(let S=c+1;S<rx;S++){let T=R[S],I=T.x-u,k=T.z-h;if(eh(I)>4.4||eh(k)>4.4)continue;let B=ix(0,Bd(1,(I*y+k*M)*A));if((I-B*y)**2+(k-B*M)**2>1.82)continue;let W=eh(x*T.dz-p*T.dx);if(W<(i?.56:.48)||i&&(T.height>t.y+It*qi((S-c)*l*Zt)-.1||T.height<t.y-1.6))continue;let q=(1.31-S*.04)*(w===0?1.7:1)*Bd(1,W*1.28)*(S-c<6?1.3:1);f+=q,i&&(i.cover[w]=q*(S-c<=4?1.65:1),(w===0||w===1)&&(i.first=Bd(i.first,(S+1)*Zt))),d|=1<<w;break}}u=v,h=_}return f}var{abs:An,cos:nh,sin:sx,atan2:cT,min:gl,max:Ka,sign:Gd}=Math;function uT(t,[e,n]){let i=e-t.x,r=n-t.z;return cT(i*nh(t.yaw)+r*sx(t.yaw),i*sx(t.yaw)-r*nh(t.yaw))}function hT(t,e,n){let i=lt(n,t),r=lt(n,e),s=Gd(i)||-Gd(r)||(t.i<e.i?-1:1),a=i*r>0&&(An(i)>An(r)||An(i)===An(r)&&t.i>e.i);return s*(a?10:5.6)}function fT(t,e,n){let i=t.task,r=ht(n,t),s=lt(n,t),a=hT(t,e,n);if(r>15||An(s)>50||nh(n.yaw-t.yaw)<.42||t.air||t.deck.axis)return;let o=r+te(15+An(s)*.55,17,40),l=En(n,o,a+n.turn*te(o*.27,0,9));ut(...l)<15||(i.goal=l,i.active=!0,i.boost=r<10&&(r<2||nh(t.yaw-n.yaw)>.86),i.coast=i.slow=!1,i.phase=n.air&&t.role==="catch"?"stageLanding":a<0?"pincerLeft":"pincerRight",i.until=0)}function ax(t,e){for(let n=0;n<t.length;n++){let i=t[n],r=e[n];if((i.x-r.x)**2+(i.z-r.z)**2<3.2**2)return!0;for(let s=0;s<n;s++)if((i.fx-e[s].ex)**2+(i.fz-e[s].ez)**2<2.1**2||(r.fx-t[s].ex)**2+(r.fz-t[s].ez)**2<2.1**2)return!0}return!1}function ox(t,e,n,i,r,s){let a=!t.i&&!i.autopilot,o=t.task,l=uT(t,o.goal),u=a?{steer:t.turn,boost:t.boost,brake:t.braking,gas:!0}:{steer:te(l*1.94-t.turn*.16,-1,1),gas:!o.coast,brake:!!o.slow,boost:o.boost&&An(l)<.8&&wr(t)},h=i.bikes.filter(c=>c.alive&&c!==t&&c!==e&&An(c.x-t.x)<72&&An(c.z-t.z)<72),f=[];function d(c,m=!1){let g={k:c,line:[],cover:Array(r.length).fill(0),first:1/0,defaultLine:m};ml(t,c,r,g);let x=a?{cost:0,at:1/0}:s(t,i,c,h);x.at!==1/0||x.cost>10||(g.cost=x.cost*.38+An(c.steer-u.steer)*.74+An(c.steer-t.turn)*.2+(c.brake?.28:0),f.push(g))}if(d(u,!0),a)return f;for(let c of[-1,-.72,-.4,0,.4,.72,1])d({steer:c,gas:!0,boost:u.boost}),An(c)>.5&&t.speed>33&&t.brakeTime<.14&&!(t.releaseUntil>i.time)&&d({steer:c,gas:!0,brake:!0});return f}function th(t,e,n,i){if(!t.i&&!e.autopilot)return;let r=t.task;r.phase=i,r.until=0,r.drive=n.k,r.expires=e.time+.105,r.goal=[n.line[8].x,n.line[8].z],t.decision=0,t.counter=null}function dT(t,e,n,i){let r=ut(i.x,i.z);if(r>46||i.deck.axis||Math.max(Ke(e,i),Ke(n,i))>185)return!1;let s=Wt(Ei(i.x,i.z)),a=i.f.x*s.dz-i.f.z*s.dx;if(!i.bank&&An(a)<.55)return!1;let o=g=>ht(i,g)-.5*ut(g.x,g.z)+(g.bank?120:0)-(g.innerUntil>t.time?65:0),l=o(e)<o(n)?e:n;if(l.air||l.bank||l.deck.axis||l.y>1||l.task.jump||!l.i&&!t.autopilot||ut(l.x,l.z)>110)return!1;let h=Gd(a),f=te(28+Ke(l,i)*.38,34,81),d=Wt(Ei(l.x,l.z)+h*f),c=te(r+20,26,54),m=l.task;return l.innerUntil=t.time+.85,m.goal=[d.x+d.dx*c,d.z+d.dz*c],m.active=!0,m.phase="insideLine",m.coast=m.slow=!1,m.boost=ht(i,l)<5,!0}function pT(t,e,n,i,r){if(e.task.pair=n.task.pair=!0,dT(t,e,n,i)||i.bank||i.deck.axis||e.bank||n.bank||e.deck.axis||n.deck.axis||e.deck.road||n.deck.road||e.role==="drop"||n.role==="drop")return;let s=Ke(e,i),a=Ke(n,i);if(gl(s,a)>145||An(e.y-n.y)>4||!i.air&&Ka(An(e.y-i.y),An(n.y-i.y))>2)return;for(let[y,M]of[[e,n],[n,e]])y.task.phase!=="leap"&&Ke(y,i)<120&&fT(y,M,i);if(e.air||n.air||!e.task.active||!n.task.active||e.task.jump||n.task.jump||gl(s,a)>46||Ka(s,a)>89)return;let o=Ke(e,n)<35;if(!o&&Ka(ht(i,e),ht(i,n))<3)return;let l=pl(i,!0),u=ox(e,n,i,t,l,r),h=ox(n,e,i,t,l,r),f=l.some(y=>y.jump);if(!u.length||!h.length)return;let d=o&&(!u[0].defaultLine||!h[0].defaultLine||ax(u[0].line,h[0].line)),c=d?-1/0:1.75,m;for(let y of u)for(let M of h){let A=-y.cost-M.cost,w=1/0;for(let S=0;S<l.length;S++){let T=Ka(y.cover[S],M.cover[S]);w=gl(w,T),A+=T*(l[S].primary?1.6:l[S].jump?2:.53)}w>0&&(A+=5+w*4);let R=gl(y.first,M.first);R<1/0&&(A+=f?Ka(0,.59-R)*7:1),f&&Ka(y.first,M.first)<1/0&&(A-=5),!(R===1/0&&!d)&&(A<=c||ax(y.line,M.line)||(c=A,m=[y,M]))}if(!m)return;let[g,x]=m;if((e.i&&n.i||t.autopilot)&&(e.task.mate=n.i,n.task.mate=e.i),gl(g.first,x.first)===1/0){d&&(th(e,t,g,g.defaultLine?e.task.phase:"yield"),th(n,t,x,x.defaultLine?n.task.phase:"yield"));return}let p=g.first<=x.first,v=f?"guardJump":"guardTurn",_=i.air?"landing":"pairCut";th(e,t,g,p?_:v),th(n,t,x,p?v:_)}function lx(t,e,n){e=e.filter(i=>i.task&&i.role!=="break"&&i.role!=="relief");for(let i of e){let r=e.filter(s=>s.target===i.target);r.length===2&&r[0]===i&&pT(t,i,r[1],i.target,n)}}var{abs:Gs,sin:Rr,cos:cs,hypot:mT,min:gT,max:cx,sign:Wd,atan2:xT}=Math;function ih(t,e,n,i,r){if(t.bank){let h=Wt(t.bank.s+(t.speed*e+r)*t.bank.dir),f=te(12+i*t.bank.dir,10,26);return[h.x+f*h.dx,h.z+f*h.dz]}let s=gT(e,.83),a=n*s*.5,o=t.speed*s*(Gs(a)<.001?1:Rr(a)/a),l=t.yaw+2*a,u=t.speed*(e-s)+r;return[t.x+o*Rr(t.yaw+a)+u*Rr(l)+i*cs(l),t.z-o*cs(t.yaw+a)-u*cs(l)+i*Rr(l)]}function Xd(t,e,n,i,r,s){let a=n.time,o=a-(n.duelSince||0),l=wr(t),u=cs(e.yaw-t.yaw),h=Gs(r),f=e.jumpLock>1.25,d=Wd(r)||(t.style>0?1:-1),c=Gs(t.y-e.y)<4;t.curve=.53*(t.curve||0)+.47*e.turn*Kn(e.speed,e.air,e.brakeTime);let m=Gs(t.curve)>.32?t.curve*.84:0;if(t.push&&u>.55&&Gs(i)<44&&h<28&&!t.air){let S=-Wd(t.x*cs(t.yaw)+t.z*Rr(t.yaw)),T=ut(t.x,t.z)<61;if(!t.gambit||t.gambit.recover<a){let I=T?S:i<0?d:-d;t.gambit={goal:ih(e,0,m,I*54,i-12),slow:!0,until:a+.86,recover:a+1.9}}if(a<t.gambit.until)return t.gambit}if(t.slash?.until>a&&c)return t.slash;if(c&&u>.42&&i>4&&i<30&&h<19&&!t.air){let S=ih(e,0,m,-d*18,i-4);return t.slash={goal:S,slow:i>7||h<9,until:a+.43},t.slash}if(c&&i>4.8&&i<29&&h<17&&u>-.35&&(u>.64||r*Rr(t.yaw-e.yaw)<0)&&!t.air){let S=te(h/32+.14,.22,.59),T=ih(e,S,m,-d*13,6);return t.slash={goal:T,boost:l&&i<14,until:a+S*.88},t.slash}let g=i<3&&u>.42,x=g&&h<21,p=g?d*(f?4.8:7.3):0;g&&m&&h>8&&(p=Wd(m)*5.5),u<-.6&&h<18&&(p=d*(3.4+1.25*t.style));let v=x||s>45&&u>-.35||f&&s<67,_=l&&v,y=cx(32,(_?57:45)*.76+t.speed*.24),M=(f?5:9)+t.style*2,A,w=1/0;for(let S=1;S<=16;S++){let T=S*.125,I=ih(e,T,m,p,M),k=I[0]-t.x,B=I[1]-t.z,W=Gs(xT(k*cs(t.yaw)+B*Rr(t.yaw),k*Rr(t.yaw)-B*cs(t.yaw))),q=mT(k,B)/y+.14*W*W,z=Gs(q-T)+.105*T+cx(0,9-ut(I[0],I[1]))*.053;z<w&&(w=z,A=I)}if(s>54){let S=Bt-(o>9?44:27);if(A=A.map(T=>te(T,-S,S)),o>8&&!x){let T=(Math.floor(o/4+t.style)%2?1:-1)*12;A[0]+=cs(e.yaw)*T,A[1]+=Rr(e.yaw)*T}}let R=c&&i>3&&i<18&&h>7&&h<21&&u>.7&&t.speed>e.speed+6;return{goal:A,boost:_,slow:R}}var{abs:me,sin:Ws,cos:Xs,hypot:Ii,min:Bn,max:$t,sign:Ri,atan2:vT}=Math,yT=(t,e,n)=>vT((e-t.x)*Xs(t.yaw)+(n-t.z)*Ws(t.yaw),(e-t.x)*Ws(t.yaw)-(n-t.z)*Xs(t.yaw));function qd(t){if(t.air)return null;for(let e of Gi){if(!e.up||me(e.y-t.y)>1)continue;let n=e.x-t.x,i=e.z-t.z,r=n*e.fx+i*e.fz,s=me(n*e.fz-i*e.fx);if(r>-2&&r<70&&s<12&&t.f.x*e.fx+t.f.z*e.fz>.88)return e}return null}var ux=[0,1,2,1,2,1,0,2,1,0,1,2],_T=[[0,0],...[0,1,2,3].map(t=>_r(t,(rn.x0+rn.x1)/2,-(rn.near+rn.far)/2))];function MT(t,e){let n=t.deck;if(n.road||n.h<1)return null;let i=1/0,r=null;for(let[s,a]of[[n.x0-16,e.z],[n.x1+16,e.z],[e.x,n.z0-16],[e.x,n.z1+16],..._T]){if(Qn(t,s,a,t.y+.1).height(s,a)>t.y-4)continue;let o=Ii(s-t.x,a-t.z)+Ii(s-e.x,a-e.z)*.7;o<i&&(i=o,r=[s,a])}return r}function px(t,e){t.climb=null,t.climbAfter=e.time+Ln,t.perchAt=e.time+12}function ST(t,e,n){if(n.time<t.climbAfter)return null;let i=t.climb;if(i&&(me(i.m.y-t.y)>1||n.time-i.seen>1.6)&&(i=t.climb=null),!i){let d=1/0,c=null;for(let x of Gi){if(!x.up||me(x.y-t.y)>1)continue;let p=Ii(x.x-t.x,x.z-t.z)+Ii(x.x-e.x,x.z-e.z)*.6;p<d&&(d=p,c=x)}if(t.rampOrder&&me(t.rampOrder.y-t.y)<1&&(c=t.rampOrder),!c)return null;let m=te(t.f.x*c.fx+t.f.z*c.fz,0,1),g=45+55*(1-m);i=t.climb={m:c,x:te(c.x-c.fx*g,-440,440),z:te(c.z-c.fz*g,-440,440),best:1/0,lined:!1}}i.seen=n.time;let r=i.m,s=r.x-t.x,a=r.z-t.z,o=s*r.fx+a*r.fz,l=me(s*r.fz-a*r.fx),u=Ii(i.x-t.x,i.z-t.z),h=t.speed/Kn(t.speed,!1,0);!i.lined&&o>15&&(u<$t(22,h+5)||l<10&&t.f.x*r.fx+t.f.z*r.fz>.5)&&(i.lined=!0,i.best=1/0);let f=i.lined?Ii(s,a):u;return f<i.best-5&&(i.best=f,i.progressAt=n.time),n.time-i.progressAt>1.8||i.lined&&o<-4?(px(t,n),null):i.lined?[r.x+r.fx*60,r.z+r.fz*60]:[i.x,i.z]}function wT(t,e){if(!t.district||t.bank||t.air||t.deck.axis||!t.target?.alive)return!1;if(t.task?.active||Ke(t,t.target)<85)return t.regroupUntil=0,!1;if(e.time<t.regroupUntil)return!0;if(e.time<t.nextLoopCheck||t.trail.length<2)return!1;t.nextLoopCheck=e.time+.25;let n=t.trail.find(i=>e.time-i.age<=4.5);return!n||t.distance-n.d<145||me(n.y-t.y)>5||Ii(n.x-t.x,n.z-t.z)>(t.distance-n.d)*.24||e.bikes.some(i=>i.alive&&t.team!==i.team&&Ke(t,i)<55)?!1:(px(t,e),t.regroupUntil=e.time+2.8,t.counter=t.cut=null,!0)}function mx(t){return t.district?!t.air&&(!!t.deck.axis&&t.f.y>0||!!qd(t)):t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:me(t.x)>135&&me(me(t.z)-43)<15&&t.x*t.f.x<-85||me(t.z)>138&&me(t.x)<18&&t.z*t.f.z<-85}var sh=(t,e,n,i)=>Td(t,e,n,i)<i+3,TT={cover:"guide",guide:"ignore",ignore:"cover"};function gx(t){let e=t.me,n=e.squad;if(!(t.broadcast||t.replay||t.mode!==0||!t.district||t.over||!e.alive||!n.some(i=>i!==e&&i.alive))){t.squadMode=TT[t.squadMode],n.target=n.runner=null;for(let i of n)i.decision=i.yieldUntil=0,i.mistake=i.counter=i.cut=i.shortcut=i.task=null,i.target=i.role=i.climb=null;return Yd(t,n),Za[t.squadMode]}}function ET(t,e,n){let i=t.me,r,s;if(t.squadMode==="guide"){let a=1/0;for(let h of e){let f=h.target,d=Ke(i,f)+Ke(h,f)*.6-(f===i.target?45:0);d<a&&(a=d,r=f)}let o=e.filter(h=>h.target===r),l=o.some(h=>h.role==="left"),u=o.some(h=>h.role==="right");l&&u?s="cross":l||u?s=l?"right":"left":s=lt(r,o[0])>0?"left":"right"}else t.autopilot&&(r=n.reduce((a,o)=>Ke(i,a)<Ke(i,o)?a:o),s="hunt");(i.target!==r||i.role!==s)&&(i.decision=0,i.cut=i.counter=i.task=null),i.target=r,i.role=s,i.levelOrder=i.rampOrder=null}function Yd(t,e){let n=t.bikes.filter(i=>i.alive);for(let i of t.squads){if(e&&e!==i)continue;let r=i.filter(a=>a.alive),s=n.filter(a=>a.team!==i[0].team);if(!r.length||!s.length){i.commander&&(i.commander.plan=null);continue}if(t.district&&t.mode===0){i.commander??(i.commander=new ju);let a=i===t.me.squad&&t.me.alive&&r.length>1&&t.squadMode!=="cover",o=a?r.filter(l=>l!==t.me):r;if(i.commander.coordinate(t,i,o,s,hx),a&&(ET(t,o,s),t.squadMode==="guide")){let l=t.me;i.commander.plan.orders.unshift({bike:l,target:l.target,role:l.role,manual:!t.autopilot})}}else hx(t,i,r,s)}}function xx(t,e,n){e.commander?.drive(t,n,lh,un);let i=t.me;e===i.squad&&i.alive&&t.squadMode==="ignore"&&e.some(r=>r!==i&&r.alive)&&(i.clock=t.time,i.intent=n??lh(i,t))}function hx(t,e,n,i){if(n.length===1&&i.length===1&&!e.some(o=>o.alive&&o!==n[0])){t.duelSince??(t.duelSince=t.time);let o=n[0];o.task&&(o.counter=null),o.task=o.shortcut=e.runner=null,o.target=e.target=i[0],o.role!=="duel"&&(o.decision=0),o.role="duel";return}if(!e.target?.alive||t.time>=e.replan){let o=1/0;for(let l of i){let u=n.map(f=>Ke(f,l)).sort((f,d)=>f-d),h=u[0]+(u[1]||0)*.62+i.filter(f=>f!==l&&f.team===l.team&&Ke(f,l)<24).length*8;e.commander&&(h+=e.commander.approach(n,l)),l===e.target&&(h-=22),h<o&&(o=h,e.target=l)}e.replan=t.time+.85}let r=e.target;jg(t,e,n,r);let s=n.filter(o=>!o.shortcut);if(Cg(t,e,s,i)){lx(t,s,un),e.runner&&(e.runner.role="runner",e.runner.task=null,e.runner.target=r);return}for(let o of n)(o.task||o.target!==r)&&(o.decision=0,o.task=null,o.counter=null,o.cut=null),o.target=r,o.previous=o.role,o.role=o.shortcut?"runner":"hunt";function a(o,l){let u=1/0,h;for(let f of s){let d=l(f)-(f.previous===o?23:0);d<u&&(u=d,h=f)}return h&&(h.role=o,s.splice(s.indexOf(h),1)),h}if(n.length>1){let o=a("drop",l=>l.y>r.y+6||mx(l)||l.air&&l.takeoff?.dive?Ke(l,r)-l.y*4:1/0);if(s.length>=2){let l,u=1/0,h=(f,d)=>me(ht(r,f)-8)*.88+me(lt(r,f)-d*10)+$t(0,-d*lt(r,f))*.85+(f.previous===(d<0?"left":"right")?-24:0);for(let f of s)for(let d of s)if(f!==d){let c=h(f,-1)+h(d,1);c<u&&(u=c,l=[f,d])}l[0].role="left",l[1].role="right",s=s.filter(f=>!l.includes(f))}s.length&&a("cross",l=>me(ht(r,l)-38)+me(lt(r,l)))}for(let o of n){if(o.role==="hunt"&&n.length===1&&i.length>1){let l=i.reduce((u,h)=>Ke(u,o)<Ke(h,o)?u:h);i.some(u=>u.team===l.team&&u!==l&&u.alive)&&(o.role="evade"),o.target=l}o.role!==o.previous&&(o.decision=0)}}function oh(t,e,n,i,r){let s=t.grid.get(Xi(n,i));if(!s)return 1/0;let a=1/0;for(let o of s){if(t.time-o.age>Ln||(o.rider===e||o.rider===e.simulation)&&e.distance-o.d<4)continue;let l=n-o.x,u=i-o.z,h=te((l*o.dx+u*o.dz)*o.inv,0,1),f=r-o.y-(o.to.y-o.y)*h,d=o.normal||o.to.normal;if(d){let c=l-h*o.dx,m=u-h*o.dz,g=f+.95,x=te(c*d.x+g*d.y+m*d.z,0,It);a=Bn(a,(c-d.x*x)**2+(m-d.z*x)**2+(g-d.y*x)**2);continue}f>It||f<-1.84||(a=Bn(a,(l-h*o.dx)**2+(u-h*o.dz)**2))}return a}function ah(t,e,n){let i=$t(24,e.speed),r=ht(e,t),s=lt(e,t),a=Ri(s)||1,o=te((me(s)-2)/$t(26,t.speed),.1,3);for(let u=0;u<4;u++){let h=te(i*o+n-r,-70,70);o=te(Ii(h,s)/$t(29,t.speed),.12,3.8)}let l=i*o+n;return En(e,l,-a*te(10-me(s)*.35,0,9))}function AT(t,e){let n=t.target||e.me,i=Ke(t,n),r=ht(n,t),s=lt(n,t),a=!1,o=!1,l=!1,u=!1,h,f=t.task?.active&&t.task.phase==="dropCut";if(f)h=t.task.goal,u=!!t.task.jump&&!t.air,a=t.task.boost,l=t.task.coast,o=t.task.slow;else if(t.elite&&t.role==="evade")h=En(t,38,0);else if(t.role==="evade"){let g=1/0,x=1/0,p=1/0;for(let v of e.bikes)if(v.alive&&v.team!==t.team&&me(v.y-t.y)<4){let _=ht(t,v),y=lt(t,v);if(_+$t(0,v.speed-t.speed)*.45<-4||_>25)continue;y<0?g=Bn(g,me(y)):x=Bn(x,y),_>0&&me(y)<4&&(p=Bn(p,_))}(g<12&&x<12||Bn(g,x)<5.2&&p<21)&&(t.runUntil=e.time+1.25),a=t.runUntil>e.time,p<8&&Bn(g,x)<3&&(a=!1),h=En(t,38,0),ut(...h)<Rt+4&&(h=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>1.8){let g=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),x=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-g))))/26,p=me(s)/Math.max(.055,x),v=me(Ws(t.yaw-n.yaw)),_=p/$t(.54,v);o=t.speed>_+2.4,l=_<36,a=_>46,h=En(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let g=t.deck;h=g.axis==="x"?[t.f.x>0?g.x1+8:g.x0-8,(g.z0+g.z1)/2]:[(g.x0+g.x1)/2,t.f.z>0?g.z1+8:g.z0-8]}else if(t.role==="drop"&&mx(t)){let g=t.district&&qd(t);h=t.district?g?[g.x+g.fx*90,g.z+g.fz*90]:En(t,40,0):me(t.x)>135?[Ri(t.x)*71,Ri(t.z)*43]:[0,Ri(t.z)*55]}else if(t.role==="drop"&&t.y>n.y+5){let g=(3.4+Math.sqrt(11.559999999999999+52*$t(0,t.y-n.y-4.4)))/26,x=ah(t,n,25+t.style*3),p=ht(n,t),v=p/$t(23,n.speed),_=Ws(t.yaw-n.yaw),y=me(_)>.46,M=t.deck;if(!t.air&&v>g+1.48&&!y){if(h=En(t,34,0),M.road){let A=M.road,w=Ri(t.f.x*A.dx+t.f.z*A.dz)||1,R=A.point(A.s(t.x,t.z)+34*w,te(A.w(t.x,t.z),-9,9));h=[R.x,R.z]}}else{h=x;let A=t.x+t.f.x*4.85,w=t.z+t.f.z*4.85;!t.air&&Qn(t,A,w,t.y+.1).height(A,w)<t.y-5&&(u=me(s)>14&&me(s)<64,o=me(s)<24,a=me(s)>38)}}else if(t.task?.active){if(t.task.drive&&t.task.expires>e.time&&!t.air)return t.aim=t.task.goal,t.dropOK=!1,{...t.task.drive};h=t.task.goal,a=t.task.boost,l=t.task.coast,o=t.task.slow,u=!!t.task.jump&&!t.air&&t.jumpLock<=0&&t.energy>=.32}else if(t.role==="duel"){let g=Xd(t,n,e,r,s,i);h=g.goal,a=g.boost,o=g.slow}else if(t.role==="left"||t.role==="right"){let g=t.role==="left"?-1:1,x=te(2.35+$t(0,i-6)*.18,2.4,10.5),p=te((me(s)-x)/30+.32,.28,1.8),v=$t(23,n.speed)*p+5;r>v-2&&me(s)>9&&(v=r+$t(3,18-me(s)*.3)),h=En(n,v,x*g),o=r>7&&me(s)<13&&t.speed>n.speed+3,l=r>5&&me(s)<14&&n.speed<40,a=r<-7&&i>15}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(h=ah(t,n,15+3*t.style),me(s)<9&&r>4&&me(Ws(n.yaw-t.yaw))>.48&&(t.cut={goal:En(t,33,0),until:e.time+.56,target:n})):h=t.cut.goal,a=me(s)>48&&r<35):(h=ah(t,n,5+3*t.style),a=i>44&&r<0);if(!t.district&&!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let g=Ri(t.x)||1,x=Ri(t.z)||1;me(t.x)>70?h=me(t.x)>129&&me(me(t.z)-43)<16?[g*71,x*43]:[g*146,x*43]:h=me(t.z)>129&&me(t.x)<18?[0,x*66]:[0,x*146]}if((t.elite||t.push&&t.role==="hunt")&&!t.task?.active&&!t.air&&!t.deck.axis&&t.role!=="duel"&&t.role!=="evade"&&me(t.y-n.y)<3)if(i<50&&(r>3||t.role==="hunt"||t.role==="cross")){let g=Xd(t,n,e,r,s,i);h=g.goal,a=g.boost,o=!!g.slow}else r<0&&i>25&&(a=!0);let d=vx(e)&&!t.task?.active&&t.role!=="evade"&&!t.levelOrder;if(t.dropOK=!!f||d&&e.time<t.regroupUntil&&n.y<t.y-8,!f&&t.district&&!t.air&&!t.deck.axis&&!(e.time<t.regroupUntil)){let g=Math.round(t.y/16);t.perch=t.levelOrder??ux[t.i%ux.length],t.tier!==void 0&&g<t.tier&&(t.perchAt=e.time+12),t.tier=g;let x=!d&&!t.task?.active&&g<t.perch&&e.time>(t.perchAt||0)&&i>45,p=n.y>t.y+8&&!(n.air&&n.vy<0)&&!(d&&(n.bank||n.air||n.deck.axis&&n.f.y<0));d&&!p&&(t.climb=null);let v=n.y<t.y-8&&Ii(n.x-t.x,n.z-t.z)<50+(t.y-n.y)*1.5;if(p||x&&n.y<t.y+8&&!v){let _=qd(t);_?h=[_.x+_.fx*60,_.z+_.fz*60]:h=ST(t,n,e)||h}else if(n.y<t.y-8&&t.deck.h>1){let _=Ii(n.x-t.x,n.z-t.z),y=t.deck;_<(g===t.perch?30:50)+(t.y-n.y)*1.5?(t.dropOK=!0,t.role!=="drop"&&(h=MT(t,n)||h)):d?(t.dropOK=!0,h=ah(t,n,0)):Qn(t,n.x,n.z,t.y+.1).height(n.x,n.z)>t.y-1?h=[n.x,n.z]:h=[te(n.x,y.x0+14,y.x1-14),te(n.z,y.z0+14,y.z1-14)]}}if(n.bank&&!t.air&&t.y>=0&&t.task?.phase!=="insideLine"){let g=te(i/$t(34,t.speed),.28,3.8)*n.speed+24,x=Wt(n.bank.s+g*n.bank.dir);h=[x.x+x.dx*5,x.z+x.dz*5],a=i>68,o=l=!1}t.aim=h;let c=yT(t,...h),m=te(c*1.94-t.turn*.16,-1,1);return!t.air&&me(c)>1.24&&t.speed>38&&(o=!0),(t.brakeTime>=.165||e.time<t.releaseUntil||t.speed<30)&&(o=!1),a=a&&(t.air||me(c)<.8),t.brakeTime&&!o&&!t.air&&(l=!1),{steer:m,gas:!l,brake:!!o,boost:a&&!o,jump:u}}var CT=wn.filter(t=>t.axis);function fx(t,e,n){if(n>17||$t(me(t),me(e))<108&&n<8)return!1;for(let i of CT){if(t<i.x0-1.6||t>i.x1+1.6||e<i.z0-1.6||e>i.z1+1.6)continue;let r=i.height(t,e)-n;if(r>.46&&r<4.6)return!0}return!1}function un(t,e,n,i,r){let s=t.x,a=t.z,o=t.yaw,l=t.speed,u=t.turn,h=t.y,f=n.jump?t.task?.phase==="dropCut"&&t.dropOK?3.4:15.8:t.vy,d=t.air||n.jump,c=.04,m=t.brakeTime,g=t.f.y,x=n.jump?34:t.elite?30:26,p=0,v=!t.district||t.dropOK||t.y<8||t.air;for(let _=1;_<=x;_++){let y=_*c,M=n.hook?y<n.hook?n.steer:y<n.hook*2+.06?-n.steer:0:_<=(n.bend?21:11)?n.steer:0;u+=(M-u)*(M*u<0?.45:.33);let A=n.hook?y>=n.hook&&y<n.hook+.13:n.brake&&m<.18&&_<=5;m=A?m+c:0,l=Vs(l,A,n.boost,n.gas,c),o+=u*Kn(l,d,m)*c;let w=Ws(o),R=-Xs(o),S=s,T=a,I=h,k=l*c*(d?1:Math.sqrt($t(.52,1-g*g)));s+=w*k,a+=R*k;let B=Qn(t,s,a,h+(d?.12:1.54)),W=B.height(s,a),q=W>h+.57&&!d&&B.axis&&!B.contains(S,T);d||W<h-1.82?(d=!0,f-=26*c,h+=f*c,f<0&&h<W&&(h=W,d=!1,f=0)):(h=W,g=(h-I)/(c*l),f=te((h-I)/c,-7,8));let z=ut(s,a)-Rt;!v&&h<t.y-4&&(v=!0,p+=10),t.elite&&(!t.district&&_>6&&fx(s+w*4,a+R*4,h)&&(p+=9),z<28&&_>8&&(p+=(28-z)*.045));let L=Bn(oh(e,t,s+w*1.3,a+R*1.3,h),oh(e,t,(s+S)*.5+w,(a+T)*.5+R,(h+I)*.5));if(L<.89||z<2.4||q||(t.district?sh(t,s,a,h)||sh(t,s+w*1.7,a+R*1.7,h)||sh(t,s-R*1.2,a+w*1.2,h)||sh(t,s+R*1.2,a-w*1.2,h):!d&&(Sd(s,a,h)||fx(s,a,h))))return{cost:p+40+(x+1-_)*7,at:y,wall:L<.89};(z<7||L<4)&&(p+=.53),!t.elite&&t.role==="duel"&&z<21&&_>10&&(p+=(21-z)*.027);for(let N of i){if(r&&(_===8||_===18)&&N.team!==t.team){let ne=N.x+N.f.x*N.speed*y,pe=N.z+N.f.z*N.speed*y,Ue=N.air?N.y+N.vy*y-13*y*y:N.y,ve=Ii(s-ne,a-pe)+Bn(4,me(h-Ue)),ce=_===8?0:1;r[ce]=Bn(r[ce],ve)}if(me(N.y-h)>3.1||y>.28&&y<=.75&&t.task?.mate===N.i&&t.task.expires>e.time&&N.task?.mate===t.i&&n.steer===t.task.drive.steer&&!!n.gas==!!t.task.drive.gas&&!!n.boost==!!t.task.drive.boost&&!!n.brake==!!t.task.drive.brake&&!n.jump||t.role==="evade"&&t.f.dot(N.f)>.73&&me(lt(t,N))>2.05)continue;let Q=(s-N.x)*N.f.x+(a-N.z)*N.f.z,re=me((s-N.x)*N.f.z-(a-N.z)*N.f.x);if(N.team===t.team&&y<.69&&re<2.1&&Q>N.speed*y+1.6&&Q<N.speed*(y+.43)&&me(w*N.f.z-R*N.f.x)>.46&&(p+=7),!(re>3.1||Q<-2.7)){if(re<(t.elite?1.7:1.04)&&Q<N.speed*y-1.2&&Q>0&&y<(t.elite?.76:.67))return{cost:p+42+(x+1-_)*5,at:y,wall:!0};me(Q-N.speed*y)<3.2&&y<.52&&(p+=re<1.22?11:1.25)}}}return{cost:p,at:1/0}}function bT(t,e,n,i,r){if(t.role!=="evade"||!e.district||t.bank||t.deck.axis||t.deck.road||t.air||n.jump||n.brake||me(n.steer)>.6)return n;let s=1/0,a=1/0,o=0,l=!1;for(let g of i){if(g.team===t.team||me(g.y-t.y)>2.8||Xs(g.yaw-t.yaw)<.68)continue;let x=ht(t,g),p=lt(t,g);if(x+$t(0,g.speed-t.speed)*.45<-5||x>17||me(p)>11)continue;let v=p+Ws(g.yaw-t.yaw)*g.speed*.32,_=Bn(me(p),me(v))+$t(0,me(x)-7)*.4;p<0?s=Bn(s,_):a=Bn(a,_),_<4.8&&(me(p)-me(v)>.55||me(p)<3.6)&&(l=!0),x>2&&x<15&&_<4.5&&(o=Ri(p))}let u=$t(s,a)<7;if(!u&&!l)return n;let h=[n],f=s>a?-1:1,d={gas:!0,boost:r};h.push({...d,steer:n.steer}),(!u||$t(s,a)>5.5)&&h.push({...d,steer:f*.33}),u&&o&&t.jumpLock<=0&&t.energy>=.32&&ut(t.x,t.z)>45&&h.push({gas:!0,boost:r&&t.energy>.56,steer:o*.72,jump:!0});let c=-1/0,m=n;for(let g of h){let x=[12,16],p=un(t,e,g,i,x);if(p.at!==1/0)continue;let v=x[0]*.4+x[1]-p.cost*.35-me(g.steer-n.steer)*4+(g.boost?.85:0)-(g.jump?3:0);v>c&&(m=g,c=v)}return m}function lh(t,e){let n=IT(t,e),i=n.boost&&!n.brake&&wr(t);return t.boost&&!i&&(t.boostAfter=e.time+(e.time<t.burstUntil?1.2:.6),t.boostRequest=null),!t.boost&&i&&(t.burstUntil=e.time+.3),n.boost&&!i?{...n,boost:!1}:n}var vx=t=>t.district&&t.mode===0&&t.left<=4;function RT(t,e){let n=t.target;return t.role!=="hunt"||t.task?.active||t.shortcut||!n?.alive||t.air||n.air||n.bank||t.deck.axis||n.deck.axis||t.deck.road||n.deck.road||me(t.y-n.y)>3||Ke(t,n)>42?(t.paceRival=null,!1):((t.paceRival!==n.i||e.time-t.paceSeen>.3)&&(t.paceRival=n.i,t.parallelSince=e.time,t.cutUntil=0),t.paceSeen=e.time,e.time<t.cutUntil?!0:(t.f.dot(n.f)<.75&&(t.parallelSince=e.time),e.time-t.parallelSince<3.5+t.style?!1:(t.cutUntil=e.time+1.4,t.parallelSince=t.cutUntil,!0)))}function IT(t,e){if(t.bank){let c=t.bank,m=t.target,g=(m?.x??0)-t.x,x=(m?.z??0)-t.z,p=g*c.dx+x*c.dz,v=g*c.tx+x*c.tz,_=c.age>1.1&&p>14&&p<114&&v>0&&me(v-p)<39,y=Wt(c.s+c.dir*t.speed*.36),M=oh(e,t,y.x,y.z,t.y)<1.9;return _||M||c.age>5.3||c.age>1.7&&v<-40&&!c.bend?(t.plan=null,{gas:!0,steer:c.dir,jump:(M||_&&p>34)&&t.jumpLock<=0&&t.energy>=.32}):{gas:!0,steer:0,boost:t.elite&&(t.boost||t.energy>.68)}}if(t.task?.phase!=="insideLine"&&!t.air&&t.district&&t.speed>vd&&t.bankLock<=0&&Math.abs(t.y)<.05){let c=ut(t.x,t.z);if(c<34){let m=Wt(Ei(t.x,t.z)),g=-t.f.x*m.dx-t.f.z*m.dz;if(g>.15&&g<.73&&(t.target?.bank||t.role==="evade"||c<23||t.elite)){let x=Ri(t.f.x*m.dz-t.f.z*m.dx),p=te((g-.44)*x*2,-.48,.48);if(oh(e,t,t.x+t.f.x*9,t.z+t.f.z*9,t.y)>2)return t.plan=null,{gas:!0,steer:p}}}}if(t.plan&&e.time<t.decision)return t.plan;if(!t.squad.commander&&!t.task&&t.elite&&t.role!=="duel"){let c=t.target,m=c?.alive?Ke(t,c)-10:1/0;for(let g of e.bikes)if(g.alive&&g.team!==t.team){let x=Ke(t,g)-(g.jumpLock>2?12:0);x<m&&x<49&&(c=g,m=x)}t.target=c}let n=vx(e)&&RT(t,e);if(t.push=n||t.role==="duel"&&e.time-e.duelSince>(t.elite?7:9)||!!t.elite&&t.role==="hunt",t.counter&&e.time>=t.counter.at&&e.time<t.counter.end&&!t.air){let c={steer:t.counter.steer,brake:e.time<t.counter.at+.13,gas:!0};if(un(t,e,c,[]).at>.28)return t.decision=e.time+.045,t.plan=c}let i=wT(t,e),r=t.task?.active||i||n?null:Kg(t,e),s=e.bikes.filter(c=>c.alive&&c!==t&&me(c.x-t.x)<72&&me(c.z-t.z)<72),a=wr(t),o=bT(t,e,r||AT(t,e),s,a);t.boost&&e.time<t.burstUntil&&o.gas&&!o.brake&&!o.jump&&!t.task?.active&&me(o.steer)<.6&&(o.boost=!0),(!a||o.brake)&&(o.boost=!1);let l=un(t,e,o,s),u=o,h=l.cost,f=!t.air&&t.jumpLock<=0&&t.energy>.32;if(l.wall&&l.at>.49&&f&&t.role==="evade"&&(h=0),t.role==="evade"&&l.at===1/0&&h<10&&(h=0),l.wall&&l.at<=.49&&l.at>=(t.elite?.3:.21)&&f){let c={...o,jump:!0,brake:!1};un(t,e,c,s).at>1.12&&(u=c,h=0)}if(h>4){for(let c of[-1,-.54,0,.54,1])for(let m of[!1,!0]){if(m&&(t.brakeTime>=.19||t.speed<29||e.time<t.releaseUntil&&l.at>.36))continue;let g={steer:c,brake:m,gas:!0},x=un(t,e,g,s).cost+me(o.steer-c)*3+(m?3:0)+me(t.turn-c)*.75;x<h&&(u=g,h=x)}if(h>18&&f&&t.role!=="evade")for(let c of[o.steer,-1,1]){let m={steer:c,jump:!0,gas:!0},g=un(t,e,m,s).cost+12+me(o.steer-c)*2;g<h&&(h=g,u=m)}}let d=t.target;if(!r&&(t.role==="duel"||t.elite&&!t.task?.active)&&!t.air&&!d.air&&!t.deck.axis&&!d.deck.axis&&!u.jump&&me(t.y-d.y)<2&&Ke(t,d)<50&&h<25){let c=pl(d),m=x=>ml(t,x,c)*4.6-.42*me(x.steer-t.turn)-.5*me(x.steer-o.steer),g=$t(.48,m(u));for(let x of t.elite?[-1,-.82,-.62,-.35,0,.35,.62,.82,1]:[-1,-.55,0,.55,1])for(let p=0;p<3;p++){if(p===1&&(!a||t.speed>55)||p===2&&(t.speed<33||t.brakeTime>=.165||e.time<t.releaseUntil))continue;let v={steer:x,gas:!0,boost:p===1,brake:p===2},_=m(v);if(_<=g+.05)continue;let y=un(t,e,v,s);if(y.at!==1/0||y.cost>9)continue;let M=_-.36*y.cost;M>g+.05&&(u=v,g=M)}}if(!t.elite&&t.push&&!u.jump&&!t.air&&me(t.y-d.y)<3){let c=ht(d,t),m=lt(d,t);if(c>4&&c<32&&me(m)<22&&Xs(d.yaw-t.yaw)>.2){let g={steer:-Ri(m||1),gas:!0,brake:t.speed>32&&t.brakeTime<.15,boost:!1};un(t,e,g,s).at>.75&&(u=g)}}if(!r&&(t.role==="duel"||t.elite&&!t.task?.active)&&!u.jump&&!t.air&&me(t.y-d.y)<2&&!t.deck.axis&&!d.air){let c=ht(d,t),m=lt(d,t);if(c>5&&c<34&&me(m)>2.25&&me(m)<17&&Xs(d.yaw-t.yaw)>.86&&!(e.time<t.rearm)){let g=pl(d),x=1.15;for(let p of[.27,.32,.37,.42,.47,.52]){let v={steer:-Ri(m),gas:!0,hook:p},_=ml(t,v,g);_>x&&un(t,e,v,s).at===1/0&&(u=v,x=_)}u.hook&&(t.counter={steer:-u.steer,at:e.time+u.hook,end:e.time+u.hook*2},t.rearm=t.counter.end+.35)}}if(t.role==="duel"&&!u.jump&&!t.air&&me(t.y-d.y)<2&&Xs(d.yaw-t.yaw)>.86&&ht(d,t)<8&&ht(d,t)>-38&&me(lt(d,t))<19&&a&&!u.brake&&me(u.steer)<.48){let c={...u,boost:!0,gas:!0};un(t,e,c,s).at===1/0&&(u=c)}if(!r&&!t.task?.active&&t.elite&&!t.air&&!u.jump&&!u.hook&&!u.brake&&me(o.steer)<.48&&a&&Ke(t,d)<65){let c={...u,gas:!0,boost:!0};un(t,e,c,s).at===1/0&&(u=c)}if(t.elite&&!u.hook&&!t.deck.axis){let c=un(t,e,u,s);if(c.at<.94||u.jump||c.cost>6||t.air&&t.vy<0){let m=x=>{let p=un(t,e,x,s),v=me(x.steer-t.turn)*.47+me(x.steer-o.steer)*1.8;return(p.at===1/0?Math.min(p.cost,22):85+145*$t(0,1.42-p.at))+v+(x.jump?8:0)+(x.brake?2:0)},g=m(u);if(g>5)for(let x of[-1,-.82,-.6,-.33,0,.33,.6,.82,1])for(let p=0;p<4;p++){if(p===1&&(t.speed<30||t.brakeTime>.16)||p===2&&!f||p===3&&(t.air||Math.abs(x)<.8))continue;let v={steer:x,gas:!0,brake:p===1,jump:p===2,bend:p===3},_=m(v);_<g&&(g=_,u=v)}}}if(!t.boost&&u.boost&&!u.jump&&t.role!=="evade"){if(t.boostRequest??(t.boostRequest=e.time),e.time-t.boostRequest<.1){let c={...u,boost:!1};un(t,e,c,s).at===1/0&&(u=c)}}else t.boostRequest=null;if(u=Ig(t,e,u,l,s,un),t.elite||t.task?.pair){let c=nx(t,e,u,s,un);c!==u&&(t.mistake=null),u=c}return t.braking&&!u.brake&&(t.releaseUntil=e.time+.39),t.decision=e.time+(l.wall||u.brake||t.role==="duel"?.048:.084)+.009*t.style,t.elite&&(t.decision=e.time+(t.decision-e.time)*.7),t.escapeUntil>e.time&&(t.decision=t.escapeUntil),u.hook&&(t.decision=t.counter.at),t.mistake?.until>e.time&&(t.decision=Bn(t.decision,t.mistake.until)),t.plan=u}var PT={duel:[E("\u6B8B\u5C40\u5BF9\u51B3","Duel"),16,0],break:[E("\u62C9\u5F00\u7A81\u56F4","Break free"),38,14],relief:[E("\u63A9\u62A4\u622A\u51FB","Cover"),30,0],press:[E("\u8D34\u8EAB\u538B\u8FEB","Pressure"),10,4],catch:[E("\u843D\u70B9\u622A\u51FB","Intercept"),55,0],seal:[E("\u4FA7\u8DEF\u5C01\u9501","Block side"),26,-6],mark:[E("\u5206\u5934\u76EF\u9632","Mark"),18,5],reserve:[E("\u7EB5\u6DF1\u8865\u9632","Backstop"),66,12],left:[E("\u5DE6\u7FFC\u5305\u5939","Left flank"),26,-13],right:[E("\u53F3\u7FFC\u5305\u5939","Right flank"),26,13],cross:[E("\u524D\u65B9\u6A2A\u5207","Cut across"),46,0],drop:[E("\u9AD8\u5904\u98DE\u964D","Dive"),18,0],runner:[E("\u7ED5\u8DEF\u622A\u51FB","Flank"),70,0],hunt:[E("\u6B63\u9762\u8FFD\u51FB","Pursue"),14,0],evade:[E("\u62C9\u5F00\u8DDD\u79BB","Evade"),-40,0]},dx={merge:E("\u8F6C\u5165\u8DDF\u9632","Shadow"),vault:E("\u8DC3\u5899\u6362\u4FA7","Vault"),peel:E("\u4E24\u7FFC\u8BA9\u7EBF","Peel off"),dropCut:E("\u98DE\u964D\u6A2A\u5207","Dive cut"),rescue:E("\u622A\u51FB\u89E3\u56F4","Rescue"),screen:E("\u4FA7\u7FFC\u63A9\u62A4","Screen"),insideLine:E("\u5185\u7EBF\u63A5\u5E94","Inside line"),leap:E("\u7A7A\u4E2D\u622A\u51FB","Air cut"),landing:E("\u5C01\u5835\u843D\u70B9","Trap landing"),wait:E("\u7B49\u5F85\u63A5\u5E94","Wait"),cover:E("\u9884\u5224\u8DF3\u8DC3","Cover jump"),pincerLeft:E("\u5DE6\u4FA7\u903C\u8FD1","Close left"),pincerRight:E("\u53F3\u4FA7\u903C\u8FD1","Close right"),pairCut:E("\u62A2\u5148\u6A2A\u5207","Cut ahead"),stageLanding:E("\u51C6\u5907\u622A\u843D","Cover drop"),guardJump:E("\u63A5\u5E94\u9632\u8DF3","Guard jump"),guardTurn:E("\u5C01\u5835\u8F6C\u5411","Block turn"),yield:E("\u9519\u5F00\u8BA9\u884C","Yield")};function yx(t,e=t.role){return e===t.role&&t.yieldUntil>t.clock?E("\u9519\u5F00\u8BA9\u884C","Yield"):e===t.role&&t.levelOrder&&!t.task?.active&&t.climb&&t.climb.seen>=t.clock-.12?t.levelOrder===2?E("\u9AD8\u4F4D\u8FC2\u56DE","High route"):E("\u4E2D\u5C42\u8FC2\u56DE","Mid route"):e===t.role&&t.task?.active&&dx[t.task.phase]?dx[t.task.phase]:PT[e]?.[0]}var LT=Math.sin,DT=Math.cos;function kT(t,e){let n=t*ui/6,i={i:t,alive:!0,x:LT(n)*64,z:DT(n)*64,yaw:-n+(t?.69:.06),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new ie,f:new ie,r:new ie,u:new ie(0,1,0),kills:0};return pg(i,e),i}function Qa(t=!0,e=()=>{},n=0,i=0,r=1){var h,f;if(!t)throw new RangeError("Racing has been removed");if(![0,1,2].includes(i))throw new RangeError("Unknown survival format");let a=(r?K0(i,n):W0(i,n)).map((d,c)=>kT(c,d)),o=a[0],l={bikes:a,me:o,seed:n,mode:i,squadMode:i===0?"cover":null,district:r,grid:new Map,stepN:0,left:a.length,squads:[],time:0,arena:t,rank:6,over:!1,crashView:!1};for(let d of a)d.district=r,r&&(d.deck=Bu(d.x,d.z,d.y+.01)),d.style=Math.sin(n*.609+d.i*4.43),d.team=X0(i,d.i),d.dye=i!==2?H0[d.team]:Sr[d.i],d.name=G0[d.i],d.squad=(h=l.squads)[f=d.team]??(h[f]=[]),d.squad.push(d);l.teams=l.squads.length;{let d=Bs(n*136713+17^2781490191),c=m=>{let g=m.filter(p=>p.i);if(!g.length)return;let x=g[Math.floor(d()*g.length)];x.elite=!0,x.name="\u2726 "+x.name};if(i===0)for(let m of l.squads)c(m);else i===2?(c(a.slice(1,6)),c(a.slice(6))):c(a);l.elites=a.filter(m=>m.elite)}l.focus=o;function u(d,c,m){d.alive&&(mg(d),d.killer=c?.i??-1,d.cause=m||null,d.deadAt=l.time,d===o&&i===0&&!l.broadcast&&!l.replay&&(!l.autopilot||l.mapPilot)&&(l.crashView=!0),d.impact=1,!d.fall&&!d.strike&&(d.spark=d.p.clone().addScaledVector(d.u,.9)),c&&c.team!==d.team&&(c.kills++,c.i||e(E("\u5C01\u9501\u6210\u529F  +1","Elimination  +1"),"pass")),e(d.fall?d.i?d.name+E("\u3000\u5931\u8861\u6454\u8F66"," crashed"):E("\u91CD\u649E ","Hit ")+c.name+E(" \xB7 \u5931\u8861\u6454\u8F66"," \xB7 Lost balance"):d.i?d.name+E("  \u51FA\u5C40"," is out"):c?c===d?E("\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899","You hit your own wall"):(c.team===d.team?E("\u961F\u53CB ","Teammate "):"")+c.name+E("  \u5C01\u9501\u4E86\u4F60"," blocked you"):m||E("\u649E\u4E0A\u8FB9\u754C","Hit the boundary"),"crash",d))}return l.step=(d,c)=>{if(l.over)return;l.broadcast&&(c=null),l.time+=d;let m=l.autopilot!==(c==null);m&&(o.mistake=null),l.autopilot=c==null,l.stepN++;for(let g of a)Wu(g,l.time);if(!l.replay&&(l.stepN%12===1||l.plannedCount!==l.left||m&&i===0)&&(Yd(l),l.plannedCount=l.left),l.stepN%120===0)for(let[g,x]of l.grid){let p=0;for(;p<x.length&&x[p].age<l.time-Ln;)p++;p===x.length?l.grid.delete(g):p&&x.splice(0,p)}if(i===0&&r&&!l.replay)for(let g of l.squads)xx(l,g,c);else for(let g of a)g.alive&&(g.clock=l.time,g.intent=l.replay?l.replay(g,l):g.i||c==null?lh(g,l):c);for(let g of a)g.alive&&(l.legacyWallContacts||(g.wallStart??(g.wallStart=new ie),g.wallStart.copy(g.p).addScaledVector(g.u,.85)),rs(g,d,g.intent,e,u));Sg(l,d,e,u),l.left=a.filter(g=>g.alive).length,l.teams=l.squads.filter(g=>g.some(x=>x.alive)).length,l.allies=o.squad.filter(g=>g.alive).length,l.rank=l.allies?1:l.teams+1,(!l.broadcast&&!l.allies||l.teams<=1)&&(l.over=!0),l.crashView&&(l.over||l.time-o.deadAt>=1.2)&&(l.crashView=!1),!l.focus.alive&&!l.crashView&&(l.focus=(l.broadcast?l.focus.squad:o.squad).find(g=>g.alive)||l.broadcast&&a.find(g=>g.alive)||l.focus)},l}var{abs:Xe,sin:Zi,cos:Zs,hypot:Mx,min:qs,max:mi,sign:eo,atan2:UT}=Math;function io(t,e){return(e.x-t.x)*Zi(t.yaw)-(e.z-t.z)*Zs(t.yaw)}function Ys(t,e){return(e.x-t.x)*Zs(t.yaw)+(e.z-t.z)*Zi(t.yaw)}function to(t,e){return Mx(e.x-t.x,e.z-t.z)+Xe(t.y-e.y)*2}var zT=(t,e,n)=>UT((e-t.x)*Zs(t.yaw)+(n-t.z)*Zi(t.yaw),(e-t.x)*Zi(t.yaw)-(n-t.z)*Zs(t.yaw));function no(t,e,n){return[t.x+Zi(t.yaw)*e+Zs(t.yaw)*n,t.z-Zs(t.yaw)*e+Zi(t.yaw)*n]}function Sx(t){return t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:Xe(t.x)>135&&Xe(Xe(t.z)-43)<15&&t.x*t.f.x<-85||Xe(t.z)>138&&Xe(t.x)<18&&t.z*t.f.z<-85}function wx(t){let e=t.bikes.filter(n=>n.alive);for(let n of t.squads){let o=function(l,u){let h=1/0,f;for(let d of a){let c=u(d)-(d.previous===l?23:0);c<h&&(h=c,f=d)}return f&&(f.role=l,a.splice(a.indexOf(f),1)),f},i=n.filter(l=>l.alive),r=e.filter(l=>l.team!==n[0].team);if(!i.length||!r.length)continue;if(!n.target?.alive||t.time>=n.replan){n.order=0;let l=1/0;for(let u of r){let h=i.map(d=>to(d,u)).sort((d,c)=>d-c),f=h[0]+(h[1]||0)*.62+r.filter(d=>d!==u&&d.team===u.team&&to(d,u)<24).length*8;u===n.target&&(f-=22),f<l&&(l=f,n.target=u)}n.replan=t.time+.85}let s=n.target,a=i.slice();for(let l of i)l.target=s,l.previous=l.role,l.role="hunt";if(i.length>1){let l=o("drop",u=>u.y>s.y+6||Sx(u)||u.air&&u.takeoff?.dive?to(u,s)-u.y*4:1/0);if(a.length>=2){let u,h=1/0,f=(d,c)=>Xe(io(s,d)-8)*.88+Xe(Ys(s,d)-c*10)+mi(0,-c*Ys(s,d))*.85+(d.previous===(c<0?"left":"right")?-24:0);for(let d of a)for(let c of a)if(d!==c){let m=f(d,-1)+f(c,1);m<h&&(h=m,u=[d,c])}u[0].role="left",u[1].role="right",a=a.filter(d=>!u.includes(d))}a.length&&o("cross",u=>Xe(io(s,u)-38)+Xe(Ys(s,u)))}for(let l of i){if(l.role==="hunt"&&i.length===1&&r.length>1){let u=r.reduce((h,f)=>to(h,l)<to(f,l)?h:f);r.some(h=>h.team===u.team&&h!==u&&h.alive)&&(l.role="evade"),l.target=u}l.role!==l.previous&&(l.decision=0)}}}function _x(t,e,n,i,r){let s=t.grid.get(Ud(n,i));if(!s)return 1/0;let a=1/0;for(let o of s){if(t.time-o.age>13||o.rider===e&&e.distance-o.d<4)continue;let l=n-o.x,u=i-o.z,h=Et((l*o.dx+u*o.dz)*o.inv,0,1),f=r-o.y-(o.to.y-o.y)*h;f>Ld||f<-1.84||(a=qs(a,(l-h*o.dx)**2+(u-h*o.dz)**2))}return a}function Zd(t,e,n){let i=mi(24,e.speed),r=io(e,t),s=Ys(e,t),a=eo(s)||1,o=Et((Xe(s)-2)/mi(26,t.speed),.1,3);for(let u=0;u<4;u++){let h=Et(i*o+n-r,-70,70);o=Et(Mx(h,s)/mi(29,t.speed),.12,3.8)}let l=i*o+n;return no(e,l,-a*Et(10-Xe(s)*.35,0,9))}function NT(t,e){let n=t.target||e.me,i=to(t,n),r=io(n,t),s=Ys(n,t),a=!1,o=!1,l=!1,u=!1,h;if(t.role==="evade"){let c=1/0,m=1/0,g=1/0;for(let x of e.bikes)if(x.alive&&x.team!==t.team&&Xe(x.y-t.y)<4){let p=io(t,x),v=Ys(t,x);if(p<-12||p>25)continue;v<0?c=qs(c,Xe(v)):m=qs(m,v),p>0&&Xe(v)<4&&(g=qs(g,p))}(c<12&&m<12||qs(c,m)<5.2&&g<21)&&(t.runUntil=e.time+1.25),a=t.runUntil>e.time&&t.energy>.38,l=!a&&qs(c,m)>14&&i>28,h=no(t,38,0),mi(Xe(h[0]),Xe(h[1]))>146&&(h=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>1.8){let c=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),m=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-c))))/26,g=Xe(s)/Math.max(.055,m),x=Xe(Zi(t.yaw-n.yaw)),p=g/mi(.54,x);o=t.speed>p+2.4,l=p<27,a=p>36,h=no(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let c=t.deck;h=c.axis==="x"?[t.f.x>0?c.x1+8:c.x0-8,(c.z0+c.z1)/2]:[(c.x0+c.x1)/2,t.f.z>0?c.z1+8:c.z0-8]}else if(t.role==="drop"&&Sx(t))h=Xe(t.x)>135?[eo(t.x)*71,eo(t.z)*43]:[0,eo(t.z)*55];else if(t.role==="drop"&&t.y>n.y+5){let c=(3.4+Math.sqrt(11.559999999999999+52*mi(0,t.y-n.y-4.4)))/26,m=Zd(t,n,25+t.style*3),g=io(n,t),x=g/mi(23,n.speed),p=Zi(t.yaw-n.yaw),v=Xe(p)>.46,_=t.deck;if(!t.air&&x>c+1.48&&!v)h=no(t,34,0),_.code==="LINK"&&(h[1]=(_.z0+_.z1)/2),_.code==="CROWN"&&(h[0]=0);else{h=m;let y=t.x+t.f.x*4.85,M=t.z+t.f.z*4.85;!t.air&&hl(y,M,t.y+.1).height(y,M)<t.y-5&&(u=Xe(s)>14&&Xe(s)<64,o=Xe(s)<24,a=Xe(s)>38)}}else if(t.role==="left"||t.role==="right"){let c=t.role==="left"?-1:1,m=Et(2.35+mi(0,i-6)*.18,2.4,10.5),g=Et((Xe(s)-m)/30+.32,.28,1.8),x=mi(23,n.speed)*g+5;r>x-2&&Xe(s)>9&&(x=r+mi(3,18-Xe(s)*.3)),h=no(n,x,m*c),o=r>5&&Xe(s)<13&&n.speed<35,l=r>2&&Xe(s)<14,a=r<-13&&i>23}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(h=Zd(t,n,15+3*t.style),Xe(s)<9&&r>4&&Xe(Zi(n.yaw-t.yaw))>.48&&(t.cut={goal:no(t,33,0),until:e.time+.56,target:n})):h=t.cut.goal,a=Xe(s)>48&&r<35):(h=Zd(t,n,5+3*t.style),a=i>44&&r<0);if(!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let c=eo(t.x)||1,m=eo(t.z)||1;Xe(t.x)>70?h=Xe(t.x)>129&&Xe(Xe(t.z)-43)<16?[c*71,m*43]:[c*146,m*43]:h=Xe(t.z)>129&&Xe(t.x)<18?[0,m*66]:[0,m*146]}let f=zT(t,...h),d=Et(f*1.94-t.turn*.16,-1,1);return Xe(f)>1.3&&!t.air&&(o=!0),{steer:d,gas:!l,brake:!!o,boost:a&&t.energy>.18&&!o,jump:u}}function ch(t,e,n,i){let r=t.x,s=t.z,a=t.yaw,o=t.speed,l=t.turn,u=t.y,h=n.jump?15.8:t.vy,f=t.air||n.jump,d=.056,c=1/0,m=0;for(let g=1;g<=20;g++){let x=g*d;l+=((g<9?n.steer:0)-l)*.46;let p=n.brake&&g<10;o+=((p?12:n.boost?42:n.gas?33:22)-o)*(p?.28:n.boost?.18:.095),a+=l*(f?.62:p?3.1:n.boost?1.52:2.08)*d;let v=Zi(a),_=-Zs(a),y=r,M=s,A=u;r+=v*o*d,s+=_*o*d;let w=hl(r,s,u+(f?.12:1.75)),R=w.height(r,s),S=R>u+.57&&!f&&w.axis&&!w.contains(y,M);f||R<u-1.82?(f=!0,h-=26*d,u+=h*d,h<0&&u<R&&(u=R,f=!1,h=0)):(u=R,h=Et((u-A)/d,-7,7));let T=ls-mi(Xe(r),Xe(s)),I=qs(_x(e,t,r+v*1.3,s+_*1.3,u),_x(e,t,(r+y)*.5+v,(s+M)*.5+_,(u+A)*.5));if(I<.89||T<1.6||S||!f&&kd(r,s,u))return{cost:m+40+(21-g)*7,at:x,wall:I<.89};(T<5||I<4)&&(m+=.46);for(let k of i){if(Xe(k.y-u)>3.1||t.role==="evade"&&t.f.dot(k.f)>.73&&Xe(Ys(t,k))>2.05)continue;let B=(r-k.x)*k.f.x+(s-k.z)*k.f.z,W=Xe((r-k.x)*k.f.z-(s-k.z)*k.f.x);if(!(W>3.1||B<-2.7)){if(W<1.04&&B<k.speed*x-1.2&&B>0&&x<.67)return{cost:m+42+(21-g)*5,at:x,wall:!0};Xe(B-k.speed*x)<3.2&&x<.52&&(m+=W<1.22?11:1.25)}}}return{cost:m,at:c}}function Tx(t,e){if(t.plan&&e.time<t.decision)return t.plan;let n=NT(t,e),i=e.bikes.filter(l=>l.alive&&l!==t&&Xe(l.x-t.x)<52&&Xe(l.z-t.z)<52),r=ch(t,e,n,i),s=n,a=r.cost,o=!t.air&&t.jumpLock<=0&&t.energy>.32;if(r.wall&&r.at>.49&&o&&t.role==="evade"&&(a=0),t.role==="evade"&&r.at===1/0&&a<10&&(a=0),r.wall&&r.at<=.49&&r.at>=.23&&o){let l={...n,jump:!0,brake:!1};ch(t,e,l,i).at>.7&&(s=l,a=0)}if(a>4){for(let l of[-1,-.54,0,.54,1])for(let u of[!1,!0]){let h={steer:l,brake:u,gas:!0},f=ch(t,e,h,i).cost+Xe(n.steer-l)*3+(u?3:0)+Xe(t.turn-l)*.75;f<a&&(s=h,a=f)}if(a>18&&o&&t.role!=="evade")for(let l of[n.steer,-1,1]){let u={steer:l,jump:!0,gas:!0},h=ch(t,e,u,i).cost+12;h<a&&(a=h,s=u)}}return t.decision=e.time+(r.wall?.052:.091)+.011*t.style,t.plan=s}function FT(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var $R=[E("\u8F66\u961F\u6218","Team Battle"),E("\u5355\u8F66\u7A81\u56F4","Breakout"),E("\u81EA\u7531\u751F\u5B58","Free-for-All")],Ex=["#ff521e","#19eaff","#f141a9"],uh=[E("\u4F60","YOU"),"NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX"],Ax=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df"];function Cx(t,e){let n=FT(e*43367+45);if(t===1){let i=n()<.5?1:-1,r=(n()<.5?1:-1)*(74+n()*36),s=[[-146*i,r,i*Math.PI/2]],a=[];for(let o of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(o)<20&&Math.abs(l)>122||Math.hypot(o+146*i,l-r)<57||a.push([o,l]);for(;s.length<5;){let o=Math.floor(n()*a.length),[l,u]=a.splice(o,1)[0],h=Math.atan2(-78*i-l,u-r);Math.abs(l)>136&&Math.abs(u)===43&&(h=-Math.sign(l)*Math.PI/2),s.push([l,u,h])}return s}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var bx=(t,e)=>t===1?+(e>0):t===2?e:Math.floor(e/4);var xl=Math.sin,Rx=Math.cos,$s=Math.abs;function Ix(t,e){{let n=Yu(t.s);t.p=Dg(n,t.x,t.h),t.u=n.u;let i=Math.asin(Et(t.vx/Math.max(1,t.speed),-.45,.45));t.f=n.f.clone().multiplyScalar(Rx(i)).addScaledVector(n.r,xl(i)),t.r=t.f.clone().cross(n.u).normalize()}}function OT(t,e,n){let i=t*Lg/6,r={i:t,alive:!0,s:[0,7,10,16,19,25][t],x:e?xl(i)*64:[0,6,-6,11,-11,2][t],z:Rx(i)*64,yaw:-i+(e?t?.69:.06:.12),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new ei,f:new ei,r:new ei,u:new ei(0,1,0),kills:0};return e?Ug(r,n):Ix(r,e),r}function hh(t=!1,e=()=>{},n=0,i=0){var f,d;let s=(t?Cx(i,n):Array(6).fill(null)).map((c,m)=>OT(m,t,c)),a=s[0],o={bikes:s,me:a,seed:n,mode:i,grid:new Map,stepN:0,left:s.length,squads:[],time:0,arena:t,rank:6,over:!1,lap:1,splits:[],last:0};for(let c of s)c.style=Math.sin(n*.609+c.i*4.43),c.team=t?bx(i,c.i):c.i,c.dye=t&&i!==2?Ex[c.team]:Ax[c.i],c.name=uh[c.i],c.squad=(f=o.squads)[d=c.team]??(f[d]=[]),c.squad.push(c);o.teams=o.squads.length,o.focus=a;function l(c,m,g){c.alive&&(Ng(c),c.killer=m?.i??-1,c.deadAt=o.time,m&&m.team!==c.team&&(m.kills++,m.i||e(E("\u5C01\u9501\u6210\u529F  +1","Elimination  +1"),"pass")),e(c.i?uh[c.i]+E("  \u51FA\u5C40"," is out"):m?m===c?E("\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899","You hit your own wall"):(m.team===c.team?E("\u961F\u53CB ","Teammate "):"")+uh[m.i]+E("  \u5C01\u9501\u4E86\u4F60"," blocked you"):g||E("\u649E\u4E0A\u8FB9\u754C","Hit the boundary"),"crash",c))}function u(c,m,g){let x=c.i!==0,p=g.steer,v=g.brake,_=g.gas,y=g.boost;if(c.cool=Math.max(0,c.cool-m),c.shield=Math.max(0,c.shield-m),c.pulse=Math.max(0,c.pulse-m),c.impact=Math.max(0,c.impact-2.6*m),x){let R=Pd(c.s+48),S=Ar(R.s-c.s+gn/2,gn)-gn/2,T=S<100&&S>0&&(c.i+Math.floor(R.s))%3?R.x:9*xl(.0067*c.s+c.i*1.36);for(let I of s)I!==c&&I.s>c.s&&I.s-c.s<38&&$s(I.x-c.x)<3.8&&(T=Et(I.x+(c.x>I.x?5:-5),-12,12));p=Et((T-c.x)*.175-c.vx*.028+Yu(c.s+6).k*15,-1,1),v=!1,_=!0,y=xl(c.s*.016+c.i*1.9)>.8&&c.energy>.08}c.braking=v,c.boost=!v&&y&&c.energy>(c.boost?0:.14),c.energy=Et(c.energy+m*(c.boost?-.31:t?.11:.056),0,1),c.turn=Cr(c.turn,p,p*c.turn<0?15:10,m);let M=c.boost||c.pulse>0,A=(v?30:x?73.3-c.i*1.5+Et((a.s-c.s)*.021,-3,3)+xl(c.s*.015+c.i)*1.6:_?78:60)+(M&&!v?26:0);c.speed=Cr(c.speed,A,v?4.6:M?3.5:c.speed<A?1.32:1.75,m),c.roll+=m*c.speed;{let R=Yu(c.s),S=-R.k*c.speed*c.speed*.079,T=c.turn*Math.min(c.speed*.42,v?19:22)+S;c.vx=Cr(c.vx,T,v?12:c.h>0?3.2:7.7,m),c.x+=c.vx*m,$s(c.x)>Ja-.66&&(c.x=Math.sign(c.x)*(Ja-.67),c.cool<=0&&(c.speed*=.68,c.cool=.65,c.impact=1,x||e(E("\u64E6\u78B0\u62A4\u680F","Grazed the rail"),"hit",c)),c.vx=-Math.sign(c.x)*7);let I=c.s;c.s+=m*Math.sqrt(Math.max(0,c.speed*c.speed-c.vx*c.vx))/Et(1-R.k*c.x,.88,1.14),c.lean=Cr(c.lean,Et(c.turn*.51+R.k*c.speed*.38,-.88,.88),9,m),c.vh-=25*m,c.h=Math.max(0,c.h+c.vh*m),c.h||(c.vh<-5&&!x&&e("","land"),c.vh=0);let k=Pd(c.s);Ar(I,gn)<k.s&&Ar(c.s,gn)>=k.s&&$s(c.x-k.x)<3.3&&(c.energy=Math.min(1,c.energy+.38),c.pulse=1.36,k.jump&&(c.vh=14),x||e(k.jump?E("\u817E\u8DC3","AIR"):E("\u52A0\u901F\u5E26","RUSH"),"pad")),!c.finish&&c.s>=Id*gn&&(c.finish=o.time)}Ix(c,t);let w=c.trail;if(!w.length||c.p.distanceToSquared(w[w.length-1])>(t?1:1.69)){let R=c.p.clone();R.age=o.time,R.s=c.s,R.xLane=c.x,w.push(R)}for(;w.length&&(o.time-w[0].age>(t?8:1.1)||w.length>355);)w.shift()}function h(c,m){let g=!1;if(!c.h)for(let x of s){if(c===x)continue;let p=Ar(x.s-c.s+gn/2,gn)-gn/2;if(p<0||p>115||x.finish)continue;if(p<3.45&&$s(x.x-c.x)<1.02&&x.h<1.6){let M=c.x>x.x?1:-1;$s(c.x+M*.8)>Ja-.7&&(M*=-1),c.vx+=M*m*100,c.x=Et(c.x+M*m*3,-Ja+.67,Ja-.67),!c.boost&&!c.pulse&&!c.cool&&(c.speed=Math.min(c.speed,x.speed*.95))}let v=x.trail;if(!v.length||x.s-v[0].s<p)continue;let _=v[v.length-1];for(let M=v.length-1;M>=0&&(_=v[M],!(x.s-_.s>=p));M--);let y=$s(_.xLane-c.x);$s(_.y-c.p.y)>2||(y<(p<3?1.18:.86)&&!c.cool&&!c.boost&&!c.pulse?(c.speed*=.77,c.impact=1,c.cool=.97,c.i||e(E("\u5149\u8F68\u5E72\u6270","Trail interference"),"hit",c)):y>=.9&&y<3.6&&(g=!0))}c.near=g}return o.step=(c,m)=>{if(!o.over){if(o.time+=c,t){if(o.stepN++,o.autopilot=m==null,!o.replay&&o.stepN%12===1&&wx(o),o.stepN%120===0)for(let[g,x]of o.grid){let p=0;for(;p<x.length&&x[p].age<o.time-13;)p++;p===x.length?o.grid.delete(g):p&&x.splice(0,p)}for(let g of s)g.alive&&(g.clock=o.time,g.intent=o.replay?o.replay(g,o):g.i||m==null?Tx(g,o):m);for(let g of s)g.alive&&Zu(g,c,g.intent,e,l);Fg(o,c,e,l)}else{for(let g of s)g.alive&&u(g,c,m);for(let g of s)g.alive&&h(g,c)}if(t){let g=s.filter(x=>x.alive).length;o.left=g,o.teams=o.squads.filter(x=>x.some(p=>p.alive)).length,o.allies=a.squad.filter(x=>x.alive).length,o.rank=o.allies?1:o.teams+1,o.focus.alive||(o.focus=a.squad.find(x=>x.alive)||o.focus),(!o.allies||o.teams<=1)&&(o.over=!0)}else o.rank=1+s.filter(g=>g.s>a.s).length,a.s>=o.lap*gn&&(o.splits.push(o.time-o.last),o.last=o.time,o.lap===Id?o.over=!0:(o.lap++,e(E("\u6700\u540E\u4E00\u5708","Final lap"),"pass")))}},o}var $i=120,fh={coop:"\u534F\u540C\u4F5C\u6218",pinch:"\u4E24\u7FFC\u5939\u903C",air:"\u7A7A\u4E2D\u62E6\u622A",hit:"\u8FD1\u8DDD\u5C01\u9501",vault:"\u8DC3\u5899\u7A81\u56F4",chain:"\u8FDE\u7EED\u5C01\u9501",counter:"\u7A81\u56F4\u53CD\u51FB",final:"\u51B3\u80DC\u5C01\u9501",crowd:"\u6DF7\u6218\u622A\u51FB"};function Px(t){let e=t.bikes.map(()=>[]),n=t.bikes.map(()=>new Uint8Array($i)),i=new Map,r=[],s=wg(t,r),a=0;function o(){if(!(t.stepN<=a)){a=t.stepN;for(let h of t.bikes)n[h.i][a%$i]=+(h.air&&h.h>.25);for(let h of t.bikes){if(!h.alive&&h.deadAt!==t.time)continue;s.observe(h,a);let f=h.intent;if(f){let d=e[h.i],c=d.at(-1),m=+!!f.gas+2*!!f.brake+4*!!f.boost+8*!!f.jump;(!c||c[1]!==f.steer||c[2]!==m)&&d.push([a,f.steer,m])}if(!h.alive){let d=t.bikes[h.killer];if(!d||d.team===h.team)continue;let c=h.strike,m=c?t.time-c.age:0;if(c?c.owner!==d.i||m<0||m>.85:!h.fall)continue;let g=c?n[d.i][Math.round(c.age*$i)%$i]:d.air&&d.h>.5,x=h.air&&h.h>1.25&&g,p=t.mode===2,v=t.mode===1&&d.i===0,_=!t.classic&&t.over&&d.alive;if(!x&&(!d.alive||m>(p||v||_?.8:.5)))continue;let y=p&&t.bikes.some(w=>w.alive&&w!==d&&h.p.distanceToSquared(w.p)<16**2),A={kind:x?"air":v?"counter":_?"final":y?"crowd":"hit",final:_,at:a,target:h.i,team:d.team,ids:[d.i],score:(x?110:v?82:_?67:y?54:14)+Math.round(10*(1-m))+(_?10:0)};r.push(A),s.finish(d,h,A)}}if(!(a%12||t.mode===2))for(let h of t.bikes){if(!h.alive)continue;let f=t.bikes.filter(d=>d.alive&&d.team!==h.team&&(d.target===h||!d.i&&t.autopilot===!1)&&Math.abs(d.y-h.y)<=5.5&&d.p.distanceToSquared(h.p)<27**2);for(let d=0;d<f.length;d++)for(let c=d+1;c<f.length;c++){let m=f[d],g=f[c];if(m.team!==g.team||m.target!==h&&g.target!==h)continue;let x=lt(h,m),p=lt(h,g),v=ht(h,m),_=ht(h,g),y=Math.min(m.p.distanceTo(h.p),g.p.distanceTo(h.p));if(y>13)continue;let M=x*p<0&&Math.min(Math.abs(x),Math.abs(p))>1.5&&Math.max(Math.abs(v),Math.abs(_))<18;if(!M&&!(Math.max(v,_)>1&&Math.min(v,_)<0&&Math.abs(v-_)>7||Math.abs(x-p)>6&&m.role!==g.role&&Math.max(v,_)>-3))continue;let A=(h.i*32+m.i)*32+g.i,w=i.get(A);(!w||a-w.last>12)&&(w={start:a,streak:0},i.set(A,w)),w.last=a,w.streak=M?w.streak+1:0;let R=w.streak>=4?"pinch":"coop";if(a-w.start<48&&R==="coop")continue;let S=(R==="pinch"?60:32)+Math.min(14,(a-w.start)/24)+13-y;(!w.event||a-w.event.at>$i*10)&&(w.event={target:h.i,team:m.team,ids:[m.i,g.i],score:0},r.push(w.event)),S>w.event.score&&Object.assign(w.event,{kind:R,at:a,score:S})}}}}function l(){let h=[];for(let d of r.slice().sort((c,m)=>c.at-m.at)){let c=h.findLast(m=>m.target===d.target&&d.kind!=="chain"&&!m.kinds.includes("chain")&&m.team===d.team&&d.at-m.first<=$i*13&&d.ids.some(g=>m.ids.includes(g)));c||(c={first:d.opening??d.at,target:d.target,team:d.team,ids:[],marks:[]},h.push(c)),c.ids=[...new Set([...c.ids,...d.ids])],c.marks.push(d),c.start=Math.max(0,c.first-4*$i),c.end=Math.min(a,d.at+(["coop","pinch","vault"].includes(d.kind)?2*$i:$i)),c.kinds=[...new Set(c.marks.map(m=>m.kind))],c.score=Math.max(...c.marks.map(m=>m.score))+c.kinds.length*10+(c.kinds.includes("pinch")&&c.kinds.includes("air")?50:0),d.kind==="chain"&&(c.chain=!0),c.title=c.kinds.filter(m=>m!=="coop"||!c.kinds.includes("pinch")).filter(m=>m!=="hit"||c.kinds.length===1).slice(0,3).map(m=>fh[m]).join(" \xB7 "),d.kind==="chain"&&(d.doubleAir?c.title="\u7A7A\u4E2D\u53CC\u622A":d.airAt?c.title="\u7A7A\u4E2D\u62E6\u622A \xB7 \u8FDE\u7EED\u5C01\u9501":d.final&&(c.title="\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC"))}let f=[];for(let d of h.sort((c,m)=>m.score-c.score))f.length>=6||f.length>=2&&d.kinds.length===1&&d.kinds[0]==="hit"||f.some(c=>c.chain&&c.ids.includes(d.target)&&d.ids.includes(c.target)&&d.first>=c.first&&d.first<=c.marks.at(-1).at)||f.some(c=>c.target===d.target&&Math.min(c.end,d.end)-Math.max(c.start,d.start)>$i)||f.push(d);return f}function u(h){let f=(t.classic?hh:Qa)(!0,h,t.seed,t.mode,t.district);return f.broadcast=t.broadcast,f.classic=t.classic,f.legacyWallContacts=t.legacyWallContacts,f.me.name=t.me.name,f.replay=Xu({tape:e,tasks:e.map(()=>[])}),f}return{sample:o,clips:l,restore:u,tape:e}}function Lx(t,e){let n=[],i=t.marks.filter(r=>r.kind!=="coop");t.chain&&i.push({at:t.first}),i.length||i.push(t.marks.at(-1));for(let r=t.start;r<t.end;){let s=e&&i.some(a=>r>=a.at-132&&r<a.at+48);n.push({tick:r,half:s}),r+=s?1:2}for(let r=0;r<(t.end-t.marks.at(-1).at<48?40:1);r++)n.push({tick:t.end,half:!1});return n}function dh(t,e){let n=e.bikes[t.target],i=t.ids.map(g=>e.bikes[g]),r=t.marks.find(g=>g.kind==="air")?.at??t.marks[0].airAt,s=new ie,a=t.chain||t.kinds.includes("counter"),o=a?48:30,l=new ie,u=new ie,h=new ie,f=0;function d(g){return te((o+20-g.p.distanceTo(n.p))/20,0,1)*te(1-(e.time-(g.deadAt??e.time))*2,0,1)}function c(g=!0){g&&(e.focus=n),h.copy(n.p);let x=1;for(let M of i){let A=d(M);h.addScaledVector(M.p,A),x+=A}h.divideScalar(x),h.y+=1.2,l.lerp(h,f?.17:1);let p=0;for(let M of[n,...i]){let A=M===n?1:d(M);p=Math.max(p,M.p.distanceTo(l)*A)}let v=r?te((e.stepN-r+260)/160,0,1):0,_=v*v*(3-2*v);if(u.set(-10-9*_,23-11*_,16-21*_).normalize(),e.district){s.set(-Math.sign(l.x)*Math.max(0,Math.abs(l.x)-372),0,-Math.sign(l.z)*Math.max(0,Math.abs(l.z)-372));let M=te(s.length()/65,0,1);s.normalize(),s.y=.82,u.lerp(s.normalize(),M*M*(3-2*M)).normalize()}let y=Math.max(26-6*_,Math.min(a?67:49,(p+3)*2.35));f+=(y-f)*(f?.08:1)}function m(g){g.up.set(0,1,0),g.position.copy(l).addScaledVector(u,f*Math.max(1,1/g.aspect)),g.lookAt(l),g.fov=60}return{update:c,direct:m}}function Dx(t,e){let n=r=>e.bikes[r].name,i=t.ids.map(n).join(" + ");return t.chain?n(t.target)+" \u2192 "+i:t.kinds[0]==="vault"?n(t.target)+E(" \u8D8A\u8FC7 "," clears ")+n(t.marks[0].ids[0])+E(" \u7684\u5149\u5899","\u2019s wall"):i+" \u2192 "+n(t.target)}function $d(t,e){let n=t.marks.at(-1);if(t.chain)return e<t.first-130?E("\u8FFD\u9010","Chase"):e<t.first?n.airAt===t.first?E("\u7A7A\u4E2D\u62E6\u622A","Air intercept"):E("\u62A2\u5360\u524D\u8DEF","Taking the lead"):e<n.at?n.doubleAir?E("\u7A7A\u4E2D\u62E6\u622A \xB7 \u9996\u6B21\u547D\u4E2D","Air intercept \xB7 First hit"):E("\u9996\u6B21\u5C01\u9501 \xB7 \u518D\u6B21\u51FA\u51FB","First hit \xB7 Back in pursuit"):n.doubleAir?E("\u7A7A\u4E2D\u53CC\u622A","Double air intercept"):n.final?E("\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC","Streak \xB7 Match point"):E("\u8FDE\u7EED\u5C01\u9501","Streak");let i=t.marks.find(r=>r.kind!=="coop"&&r.at>=e-36)??n;return e>=n.at&&["hit","air","counter","final","crowd"].includes(n.kind)?Vr(fh[n.kind])+E("\u6210\u529F"," \xB7 Success"):e>=i.at-155&&e<=i.at+72?Vr(fh[i.kind]):t.ids.length>1&&BT(t)?E("\u534F\u540C\u8FFD\u51FB","Team pursuit"):E("\u8FFD\u9010","Chase")}function BT(t){return t.kinds.some(e=>e==="pinch"||e==="coop")}function kx(t,e,n,i,r,s,a){let o=r.tick,l=n.marks.find(y=>y.at>=o-36&&y.kind!=="coop")??n.marks.at(-1),u=o>=l.at-155?l.ids:n.ids,h=y=>y.team?y.dye:a,f='Arial,"PingFang SC","Microsoft YaHei",sans-serif',d=(y,M,A,w,R,S="left",T=f)=>(t.font="bold "+w+"px "+T,t.fillStyle=R,t.textAlign=S,t.fillText(y,M,A),t.measureText(y).width);t.drawImage(e,0,0,1920,1080);let c=t.createLinearGradient(0,0,0,1080);c.addColorStop(0,"#020a18db"),c.addColorStop(.17,"#020a1800"),c.addColorStop(.73,"#020a1800"),c.addColorStop(1,"#020a18ef"),t.fillStyle=c,t.fillRect(0,0,1920,1080),d("RIFT",62,82,48,"#ff6638","left","Arial Black,Arial"),d((i.classic?E("\u7ECF\u5178\u56DE\u653E","Classic replay"):Wi[i.mode])+"   /   #"+i.seed,218,79,28,"#edf5ff"),d(s(o/120),1858,82,38,"#fff","right","Menlo,monospace");let m=l.kind==="vault",g=n.chain||m?[n.target]:u,x=n.chain?u:m?[l.ids[0]]:[n.target],p=h(i.bikes[g[0]]),v=g.map(y=>i.bikes[y].name).join("  +  "),_=92+d(v,92,938,30,p);_+=d(m?"   \u2191   ":"   \u2192   ",_,938,30,"#fff");for(let[y,M]of x.entries())y&&(_+=d("   +   ",_,938,30,"#fff")),_+=d(i.bikes[M].name,_,938,30,h(i.bikes[M]));t.fillStyle=p,t.fillRect(63,912,7,100),d($d(n,o),92,1009,53,"#fff"),r.half&&d(E("0.5\xD7   \u6162\u52A8\u4F5C","0.5\xD7   Slow motion"),1858,1005,32,"#83fff2","right"),t.fillStyle="#73f7e3",t.fillRect(0,1075,1920*(o-n.start)/(n.end-n.start),5)}var ap=(t,e,n)=>{if(!e.has(t))throw TypeError("Cannot "+n)},O=(t,e,n)=>(ap(t,e,"read from private field"),n?n.call(t):e.get(t)),ct=(t,e,n)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,n)},fn=(t,e,n,i)=>(ap(t,e,"write to private field"),i?i.call(t,n):e.set(t,n),n),VT=(t,e,n,i)=>({set _(r){fn(t,e,r,n)},get _(){return O(t,e,i)}}),mt=(t,e,n)=>(ap(t,e,"access private method"),n),vt=new Uint8Array(8),Qi=new DataView(vt.buffer),sn=t=>[(t%256+256)%256],St=t=>(Qi.setUint16(0,t,!1),[vt[0],vt[1]]),HT=t=>(Qi.setInt16(0,t,!1),[vt[0],vt[1]]),zx=t=>(Qi.setUint32(0,t,!1),[vt[1],vt[2],vt[3]]),Ce=t=>(Qi.setUint32(0,t,!1),[vt[0],vt[1],vt[2],vt[3]]),GT=t=>(Qi.setInt32(0,t,!1),[vt[0],vt[1],vt[2],vt[3]]),ta=t=>(Qi.setUint32(0,Math.floor(t/2**32),!1),Qi.setUint32(4,t,!1),[vt[0],vt[1],vt[2],vt[3],vt[4],vt[5],vt[6],vt[7]]),op=t=>(Qi.setInt16(0,2**8*t,!1),[vt[0],vt[1]]),ji=t=>(Qi.setInt32(0,2**16*t,!1),[vt[0],vt[1],vt[2],vt[3]]),Jd=t=>(Qi.setInt32(0,2**30*t,!1),[vt[0],vt[1],vt[2],vt[3]]),gi=(t,e=!1)=>{let n=Array(t.length).fill(null).map((i,r)=>t.charCodeAt(r));return e&&n.push(0),n},yh=t=>t&&t[t.length-1],lp=t=>{let e;for(let n of t)(!e||n.presentationTimestamp>e.presentationTimestamp)&&(e=n);return e},Ki=(t,e,n=!0)=>{let i=t*e;return n?Math.round(i):i},Nx=t=>{let e=t*(Math.PI/180),n=Math.cos(e),i=Math.sin(e);return[n,i,0,-i,n,0,0,0,1]},Fx=Nx(0),Ox=t=>[ji(t[0]),ji(t[1]),Jd(t[2]),ji(t[3]),ji(t[4]),Jd(t[5]),ji(t[6]),ji(t[7]),Jd(t[8])],_l=t=>!t||typeof t!="object"?t:Array.isArray(t)?t.map(_l):Object.fromEntries(Object.entries(t).map(([e,n])=>[e,_l(n)])),oo=t=>t>=0&&t<2**32,Qt=(t,e,n)=>({type:t,contents:e&&new Uint8Array(e.flat(10)),children:n}),Ot=(t,e,n,i,r)=>Qt(t,[sn(e),zx(n),i??[]],r),WT=t=>{let e=512;return t.fragmented?Qt("ftyp",[gi("iso5"),Ce(e),gi("iso5"),gi("iso6"),gi("mp41")]):Qt("ftyp",[gi("isom"),Ce(e),gi("isom"),t.holdsAvc?gi("avc1"):[],gi("mp41")])},jd=t=>({type:"mdat",largeSize:t}),XT=t=>({type:"free",size:t}),ph=(t,e,n=!1)=>Qt("moov",null,[qT(e,t),...t.map(i=>YT(i,e)),n?T2(t):null]),qT=(t,e)=>{let n=Ki(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=lp(a.samples);return o.presentationTimestamp+o.duration})),ep),i=Math.max(...e.map(a=>a.id))+1,r=!oo(t)||!oo(n),s=r?ta:Ce;return Ot("mvhd",+r,0,[s(t),s(t),Ce(ep),s(n),ji(1),op(1),Array(10).fill(0),Ox(Fx),Array(24).fill(0),Ce(i)])},YT=(t,e)=>Qt("trak",null,[ZT(t,e),$T(t,e)]),ZT=(t,e)=>{let n=lp(t.samples),i=Ki(n?n.presentationTimestamp+n.duration:0,ep),r=!oo(e)||!oo(i),s=r?ta:Ce,a;return t.info.type==="video"?a=typeof t.info.rotation=="number"?Nx(t.info.rotation):t.info.rotation:a=Fx,Ot("tkhd",+r,3,[s(e),s(e),Ce(t.id),Ce(0),s(i),Array(8).fill(0),St(0),St(0),op(t.info.type==="audio"?1:0),St(0),Ox(a),ji(t.info.type==="video"?t.info.width:0),ji(t.info.type==="video"?t.info.height:0)])},$T=(t,e)=>Qt("mdia",null,[JT(t,e),jT(t.info.type==="video"?"vide":"soun"),KT(t)]),JT=(t,e)=>{let n=lp(t.samples),i=Ki(n?n.presentationTimestamp+n.duration:0,t.timescale),r=!oo(e)||!oo(i),s=r?ta:Ce;return Ot("mdhd",+r,0,[s(e),s(e),Ce(t.timescale),s(i),St(21956),St(0)])},jT=t=>Ot("hdlr",0,0,[gi("mhlr"),gi(t),Ce(0),Ce(0),Ce(0),gi("mp4-muxer-hdlr",!0)]),KT=t=>Qt("minf",null,[t.info.type==="video"?QT():e2(),t2(),r2(t)]),QT=()=>Ot("vmhd",0,1,[St(0),St(0),St(0),St(0)]),e2=()=>Ot("smhd",0,0,[St(0),St(0)]),t2=()=>Qt("dinf",null,[n2()]),n2=()=>Ot("dref",0,0,[Ce(1)],[i2()]),i2=()=>Ot("url ",0,1),r2=t=>{let e=t.compositionTimeOffsetTable.length>1||t.compositionTimeOffsetTable.some(n=>n.sampleCompositionTimeOffset!==0);return Qt("stbl",null,[s2(t),v2(t),y2(t),_2(t),M2(t),S2(t),e?w2(t):null])},s2=t=>Ot("stsd",0,0,[Ce(1)],[t.info.type==="video"?a2(k2[t.info.codec],t):m2(z2[t.info.codec],t)]),a2=(t,e)=>Qt(t,[Array(6).fill(0),St(1),St(0),St(0),Array(12).fill(0),St(e.info.width),St(e.info.height),Ce(4718592),Ce(4718592),Ce(0),St(1),Array(32).fill(0),St(24),HT(65535)],[U2[e.info.codec](e),e.info.decoderConfig.colorSpace?u2(e):null]),o2={bt709:1,bt470bg:5,smpte170m:6},l2={bt709:1,smpte170m:6,"iec61966-2-1":13},c2={rgb:0,bt709:1,bt470bg:5,smpte170m:6},u2=t=>Qt("colr",[gi("nclx"),St(o2[t.info.decoderConfig.colorSpace.primaries]),St(l2[t.info.decoderConfig.colorSpace.transfer]),St(c2[t.info.decoderConfig.colorSpace.matrix]),sn((t.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),h2=t=>t.info.decoderConfig&&Qt("avcC",[...new Uint8Array(t.info.decoderConfig.description)]),f2=t=>t.info.decoderConfig&&Qt("hvcC",[...new Uint8Array(t.info.decoderConfig.description)]),d2=t=>{if(!t.info.decoderConfig)return null;let e=t.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let n=e.codec.split("."),i=Number(n[1]),r=Number(n[2]),o=(Number(n[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return Ot("vpcC",1,0,[sn(i),sn(r),sn(o),sn(2),sn(2),sn(2),St(0)])},p2=()=>{let n=(1<<7)+1;return Qt("av1C",[n,0,0,0])},m2=(t,e)=>Qt(t,[Array(6).fill(0),St(1),St(0),St(0),Ce(0),St(e.info.numberOfChannels),St(16),St(0),St(0),ji(e.info.sampleRate)],[N2[e.info.codec](e)]),g2=t=>{let e=new Uint8Array(t.info.decoderConfig.description);return Ot("esds",0,0,[Ce(58753152),sn(32+e.byteLength),St(1),sn(0),Ce(75530368),sn(18+e.byteLength),sn(64),sn(21),zx(0),Ce(130071),Ce(130071),Ce(92307584),sn(e.byteLength),...e,Ce(109084800),sn(1),sn(2)])},x2=t=>{let e=3840,n=0,i=t.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let r=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=r.getUint16(10,!0),n=r.getInt16(14,!0)}return Qt("dOps",[sn(0),sn(t.info.numberOfChannels),St(e),Ce(t.info.sampleRate),op(n),sn(0)])},v2=t=>Ot("stts",0,0,[Ce(t.timeToSampleTable.length),t.timeToSampleTable.map(e=>[Ce(e.sampleCount),Ce(e.sampleDelta)])]),y2=t=>{if(t.samples.every(n=>n.type==="key"))return null;let e=[...t.samples.entries()].filter(([,n])=>n.type==="key");return Ot("stss",0,0,[Ce(e.length),e.map(([n])=>Ce(n+1))])},_2=t=>Ot("stsc",0,0,[Ce(t.compactlyCodedChunkTable.length),t.compactlyCodedChunkTable.map(e=>[Ce(e.firstChunk),Ce(e.samplesPerChunk),Ce(1)])]),M2=t=>Ot("stsz",0,0,[Ce(0),Ce(t.samples.length),t.samples.map(e=>Ce(e.size))]),S2=t=>t.finalizedChunks.length>0&&yh(t.finalizedChunks).offset>=2**32?Ot("co64",0,0,[Ce(t.finalizedChunks.length),t.finalizedChunks.map(e=>ta(e.offset))]):Ot("stco",0,0,[Ce(t.finalizedChunks.length),t.finalizedChunks.map(e=>Ce(e.offset))]),w2=t=>Ot("ctts",0,0,[Ce(t.compositionTimeOffsetTable.length),t.compositionTimeOffsetTable.map(e=>[Ce(e.sampleCount),Ce(e.sampleCompositionTimeOffset)])]),T2=t=>Qt("mvex",null,t.map(E2)),E2=t=>Ot("trex",0,0,[Ce(t.id),Ce(1),Ce(0),Ce(0),Ce(0)]),Ux=(t,e)=>Qt("moof",null,[A2(t),...e.map(C2)]),A2=t=>Ot("mfhd",0,0,[Ce(t)]),Bx=t=>{let e=0,n=0,i=0,r=0,s=t.type==="delta";return n|=+s,s?e|=1:e|=2,e<<24|n<<16|i<<8|r},C2=t=>Qt("traf",null,[b2(t),R2(t),I2(t)]),b2=t=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let n=t.currentChunk.samples[1]??t.currentChunk.samples[0],i={duration:n.timescaleUnitsToNextSample,size:n.size,flags:Bx(n)};return Ot("tfhd",0,e,[Ce(t.id),Ce(i.duration),Ce(i.size),Ce(i.flags)])},R2=t=>Ot("tfdt",1,0,[ta(Ki(t.currentChunk.startTimestamp,t.timescale))]),I2=t=>{let e=t.currentChunk.samples.map(g=>g.timescaleUnitsToNextSample),n=t.currentChunk.samples.map(g=>g.size),i=t.currentChunk.samples.map(Bx),r=t.currentChunk.samples.map(g=>Ki(g.presentationTimestamp-g.decodeTimestamp,t.timescale)),s=new Set(e),a=new Set(n),o=new Set(i),l=new Set(r),u=o.size===2&&i[0]!==i[1],h=s.size>1,f=a.size>1,d=!u&&o.size>1,c=l.size>1||[...l].some(g=>g!==0),m=0;return m|=1,m|=4*+u,m|=256*+h,m|=512*+f,m|=1024*+d,m|=2048*+c,Ot("trun",1,m,[Ce(t.currentChunk.samples.length),Ce(t.currentChunk.offset-t.currentChunk.moofOffset||0),u?Ce(i[0]):[],t.currentChunk.samples.map((g,x)=>[h?Ce(e[x]):[],f?Ce(n[x]):[],d?Ce(i[x]):[],c?GT(r[x]):[]])])},P2=t=>Qt("mfra",null,[...t.map(L2),D2()]),L2=(t,e)=>Ot("tfra",1,0,[Ce(t.id),Ce(63),Ce(t.finalizedChunks.length),t.finalizedChunks.map(i=>[ta(Ki(i.startTimestamp,t.timescale)),ta(i.moofOffset),Ce(e+1),Ce(1),Ce(1)])]),D2=()=>Ot("mfro",0,0,[Ce(0)]),k2={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},U2={avc:h2,hevc:f2,vp9:d2,av1:p2},z2={aac:"mp4a",opus:"Opus"},N2={aac:g2,opus:x2},gI=Symbol("isTarget"),Eh=class{},cp=class extends Eh{constructor(){super(...arguments),this.buffer=null}},Vx=class extends Eh{constructor(t){if(super(),this.options=t,typeof t!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(t.onData){if(typeof t.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(t.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(t.chunked!==void 0&&typeof t.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},F2=class extends Eh{constructor(t,e){if(super(),this.stream=t,this.options=e,!(t instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},Js,ro,Hx=class{constructor(){this.pos=0,ct(this,Js,new Uint8Array(8)),ct(this,ro,new DataView(O(this,Js).buffer)),this.offsets=new WeakMap}seek(t){this.pos=t}writeU32(t){O(this,ro).setUint32(0,t,!1),this.write(O(this,Js).subarray(0,4))}writeU64(t){O(this,ro).setUint32(0,Math.floor(t/2**32),!1),O(this,ro).setUint32(4,t,!1),this.write(O(this,Js).subarray(0,8))}writeAscii(t){for(let e=0;e<t.length;e++)O(this,ro).setUint8(e%8,t.charCodeAt(e)),e%8===7&&this.write(O(this,Js));t.length%8!==0&&this.write(O(this,Js).subarray(0,t.length%8))}writeBox(t){if(this.offsets.set(t,this.pos),t.contents&&!t.children)this.writeBoxHeader(t,t.size??t.contents.byteLength+8),this.write(t.contents);else{let e=this.pos;if(this.writeBoxHeader(t,0),t.contents&&this.write(t.contents),t.children)for(let r of t.children)r&&this.writeBox(r);let n=this.pos,i=t.size??n-e;this.seek(e),this.writeBoxHeader(t,i),this.seek(n)}}writeBoxHeader(t,e){this.writeU32(t.largeSize?1:e),this.writeAscii(t.type),t.largeSize&&this.writeU64(e)}measureBoxHeader(t){return 8+(t.largeSize?8:0)}patchBox(t){let e=this.pos;this.seek(this.offsets.get(t)),this.writeBox(t),this.seek(e)}measureBox(t){if(t.contents&&!t.children)return this.measureBoxHeader(t)+t.contents.byteLength;{let e=this.measureBoxHeader(t);if(t.contents&&(e+=t.contents.byteLength),t.children)for(let n of t.children)n&&(e+=this.measureBox(n));return e}}};Js=new WeakMap;ro=new WeakMap;var mh,ea,El,vl,gh,Kd,O2=class extends Hx{constructor(t){super(),ct(this,gh),ct(this,mh,void 0),ct(this,ea,new ArrayBuffer(2**16)),ct(this,El,new Uint8Array(O(this,ea))),ct(this,vl,0),fn(this,mh,t)}write(t){mt(this,gh,Kd).call(this,this.pos+t.byteLength),O(this,El).set(t,this.pos),this.pos+=t.byteLength,fn(this,vl,Math.max(O(this,vl),this.pos))}finalize(){mt(this,gh,Kd).call(this,this.pos),O(this,mh).buffer=O(this,ea).slice(0,Math.max(O(this,vl),this.pos))}};mh=new WeakMap;ea=new WeakMap;El=new WeakMap;vl=new WeakMap;gh=new WeakSet;Kd=function(t){let e=O(this,ea).byteLength;for(;e<t;)e*=2;if(e===O(this,ea).byteLength)return;let n=new ArrayBuffer(e),i=new Uint8Array(n);i.set(O(this,El),0),fn(this,ea,n),fn(this,El,i)};var B2=2**24,V2=2,Ml,js,yl,Pr,ni,_h,Qd,up,Gx,hp,Wx,Sl,Mh,fp=class extends Hx{constructor(t){super(),ct(this,_h),ct(this,up),ct(this,hp),ct(this,Sl),ct(this,Ml,void 0),ct(this,js,[]),ct(this,yl,void 0),ct(this,Pr,void 0),ct(this,ni,[]),fn(this,Ml,t),fn(this,yl,t.options?.chunked??!1),fn(this,Pr,t.options?.chunkSize??B2)}write(t){O(this,js).push({data:t.slice(),start:this.pos}),this.pos+=t.byteLength}flush(){if(O(this,js).length===0)return;let t=[],e=[...O(this,js)].sort((n,i)=>n.start-i.start);t.push({start:e[0].start,size:e[0].data.byteLength});for(let n=1;n<e.length;n++){let i=t[t.length-1],r=e[n];r.start<=i.start+i.size?i.size=Math.max(i.size,r.start+r.data.byteLength-i.start):t.push({start:r.start,size:r.data.byteLength})}for(let n of t){n.data=new Uint8Array(n.size);for(let i of O(this,js))n.start<=i.start&&i.start<n.start+n.size&&n.data.set(i.data,i.start-n.start);O(this,yl)?(mt(this,_h,Qd).call(this,n.data,n.start),mt(this,Sl,Mh).call(this)):O(this,Ml).options.onData?.(n.data,n.start)}O(this,js).length=0}finalize(){O(this,yl)&&mt(this,Sl,Mh).call(this,!0)}};Ml=new WeakMap;js=new WeakMap;yl=new WeakMap;Pr=new WeakMap;ni=new WeakMap;_h=new WeakSet;Qd=function(t,e){let n=O(this,ni).findIndex(o=>o.start<=e&&e<o.start+O(this,Pr));n===-1&&(n=mt(this,hp,Wx).call(this,e));let i=O(this,ni)[n],r=e-i.start,s=t.subarray(0,Math.min(O(this,Pr)-r,t.byteLength));i.data.set(s,r);let a={start:r,end:r+s.byteLength};if(mt(this,up,Gx).call(this,i,a),i.written[0].start===0&&i.written[0].end===O(this,Pr)&&(i.shouldFlush=!0),O(this,ni).length>V2){for(let o=0;o<O(this,ni).length-1;o++)O(this,ni)[o].shouldFlush=!0;mt(this,Sl,Mh).call(this)}s.byteLength<t.byteLength&&mt(this,_h,Qd).call(this,t.subarray(s.byteLength),e+s.byteLength)};up=new WeakSet;Gx=function(t,e){let n=0,i=t.written.length-1,r=-1;for(;n<=i;){let s=Math.floor(n+(i-n+1)/2);t.written[s].start<=e.start?(n=s+1,r=s):i=s-1}for(t.written.splice(r+1,0,e),(r===-1||t.written[r].end<e.start)&&r++;r<t.written.length-1&&t.written[r].end>=t.written[r+1].start;)t.written[r].end=Math.max(t.written[r].end,t.written[r+1].end),t.written.splice(r+1,1)};hp=new WeakSet;Wx=function(t){let n={start:Math.floor(t/O(this,Pr))*O(this,Pr),data:new Uint8Array(O(this,Pr)),written:[],shouldFlush:!1};return O(this,ni).push(n),O(this,ni).sort((i,r)=>i.start-r.start),O(this,ni).indexOf(n)};Sl=new WeakSet;Mh=function(t=!1){for(let e=0;e<O(this,ni).length;e++){let n=O(this,ni)[e];if(!(!n.shouldFlush&&!t)){for(let i of n.written)O(this,Ml).options.onData?.(n.data.subarray(i.start,i.end),n.start+i.start);O(this,ni).splice(e--,1)}}};var H2=class extends fp{constructor(t){super(new Vx({onData:(e,n)=>t.stream.write({type:"write",data:e,position:n}),chunked:!0,chunkSize:t.options?.chunkSize}))}},ep=1e3,G2=["avc","hevc","vp9","av1"],W2=["aac","opus"],X2=2082844800,q2=["strict","offset","cross-track-offset"],Oe,Ze,Sh,ti,xn,hn,so,ao,dp,Ks,Qs,wl,tp,Xx,np,qx,pp,Yx,ip,Zx,mp,$x,xh,rp,Ji,Ir,gp,Jx,Tl,wh,Th,xp,lo,Al,vh,sp,jx=class{constructor(t){if(ct(this,tp),ct(this,np),ct(this,pp),ct(this,ip),ct(this,mp),ct(this,xh),ct(this,Ji),ct(this,gp),ct(this,Tl),ct(this,Th),ct(this,lo),ct(this,vh),ct(this,Oe,void 0),ct(this,Ze,void 0),ct(this,Sh,void 0),ct(this,ti,void 0),ct(this,xn,null),ct(this,hn,null),ct(this,so,Math.floor(Date.now()/1e3)+X2),ct(this,ao,[]),ct(this,dp,1),ct(this,Ks,[]),ct(this,Qs,[]),ct(this,wl,!1),mt(this,tp,Xx).call(this,t),t.video=_l(t.video),t.audio=_l(t.audio),t.fastStart=_l(t.fastStart),this.target=t.target,fn(this,Oe,{firstTimestampBehavior:"strict",...t}),t.target instanceof cp)fn(this,Ze,new O2(t.target));else if(t.target instanceof Vx)fn(this,Ze,new fp(t.target));else if(t.target instanceof F2)fn(this,Ze,new H2(t.target));else throw new Error(`Invalid target: ${t.target}`);mt(this,ip,Zx).call(this),mt(this,np,qx).call(this)}addVideoChunk(t,e,n,i){if(!(t instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let r=new Uint8Array(t.byteLength);t.copyTo(r),this.addVideoChunkRaw(r,t.type,n??t.timestamp,t.duration,e,i)}addVideoChunkRaw(t,e,n,i,r,s){if(!(t instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(s!==void 0&&!Number.isFinite(s))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(mt(this,vh,sp).call(this),!O(this,Oe).video)throw new Error("No video track declared.");if(typeof O(this,Oe).fastStart=="object"&&O(this,xn).samples.length===O(this,Oe).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${O(this,Oe).fastStart.expectedVideoChunks}).`);let a=mt(this,xh,rp).call(this,O(this,xn),t,e,n,i,r,s);if(O(this,Oe).fastStart==="fragmented"&&O(this,hn)){for(;O(this,Qs).length>0&&O(this,Qs)[0].decodeTimestamp<=a.decodeTimestamp;){let o=O(this,Qs).shift();mt(this,Ji,Ir).call(this,O(this,hn),o)}a.decodeTimestamp<=O(this,hn).lastDecodeTimestamp?mt(this,Ji,Ir).call(this,O(this,xn),a):O(this,Ks).push(a)}else mt(this,Ji,Ir).call(this,O(this,xn),a)}addAudioChunk(t,e,n){if(!(t instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(t.byteLength);t.copyTo(i),this.addAudioChunkRaw(i,t.type,n??t.timestamp,t.duration,e)}addAudioChunkRaw(t,e,n,i,r){if(!(t instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(mt(this,vh,sp).call(this),!O(this,Oe).audio)throw new Error("No audio track declared.");if(typeof O(this,Oe).fastStart=="object"&&O(this,hn).samples.length===O(this,Oe).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${O(this,Oe).fastStart.expectedAudioChunks}).`);let s=mt(this,xh,rp).call(this,O(this,hn),t,e,n,i,r);if(O(this,Oe).fastStart==="fragmented"&&O(this,xn)){for(;O(this,Ks).length>0&&O(this,Ks)[0].decodeTimestamp<=s.decodeTimestamp;){let a=O(this,Ks).shift();mt(this,Ji,Ir).call(this,O(this,xn),a)}s.decodeTimestamp<=O(this,xn).lastDecodeTimestamp?mt(this,Ji,Ir).call(this,O(this,hn),s):O(this,Qs).push(s)}else mt(this,Ji,Ir).call(this,O(this,hn),s)}finalize(){if(O(this,wl))throw new Error("Cannot finalize a muxer more than once.");if(O(this,Oe).fastStart==="fragmented"){for(let e of O(this,Ks))mt(this,Ji,Ir).call(this,O(this,xn),e);for(let e of O(this,Qs))mt(this,Ji,Ir).call(this,O(this,hn),e);mt(this,Th,xp).call(this,!1)}else O(this,xn)&&mt(this,Tl,wh).call(this,O(this,xn)),O(this,hn)&&mt(this,Tl,wh).call(this,O(this,hn));let t=[O(this,xn),O(this,hn)].filter(Boolean);if(O(this,Oe).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let r=ph(t,O(this,so)),s=O(this,Ze).measureBox(r);e=O(this,Ze).measureBox(O(this,ti));let a=O(this,Ze).pos+s+e;for(let o of O(this,ao)){o.offset=a;for(let{data:l}of o.samples)a+=l.byteLength,e+=l.byteLength}if(a<2**32)break;e>=2**32&&(O(this,ti).largeSize=!0)}let n=ph(t,O(this,so));O(this,Ze).writeBox(n),O(this,ti).size=e,O(this,Ze).writeBox(O(this,ti));for(let i of O(this,ao))for(let r of i.samples)O(this,Ze).write(r.data),r.data=null}else if(O(this,Oe).fastStart==="fragmented"){let e=O(this,Ze).pos,n=P2(t);O(this,Ze).writeBox(n);let i=O(this,Ze).pos-e;O(this,Ze).seek(O(this,Ze).pos-4),O(this,Ze).writeU32(i)}else{let e=O(this,Ze).offsets.get(O(this,ti)),n=O(this,Ze).pos-e;O(this,ti).size=n,O(this,ti).largeSize=n>=2**32,O(this,Ze).patchBox(O(this,ti));let i=ph(t,O(this,so));if(typeof O(this,Oe).fastStart=="object"){O(this,Ze).seek(O(this,Sh)),O(this,Ze).writeBox(i);let r=e-O(this,Ze).pos;O(this,Ze).writeBox(XT(r))}else O(this,Ze).writeBox(i)}mt(this,lo,Al).call(this),O(this,Ze).finalize(),fn(this,wl,!0)}};Oe=new WeakMap;Ze=new WeakMap;Sh=new WeakMap;ti=new WeakMap;xn=new WeakMap;hn=new WeakMap;so=new WeakMap;ao=new WeakMap;dp=new WeakMap;Ks=new WeakMap;Qs=new WeakMap;wl=new WeakMap;tp=new WeakSet;Xx=function(t){if(typeof t!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(t.target instanceof Eh))throw new TypeError("The target must be provided and an instance of Target.");if(t.video){if(!G2.includes(t.video.codec))throw new TypeError(`Unsupported video codec: ${t.video.codec}`);if(!Number.isInteger(t.video.width)||t.video.width<=0)throw new TypeError(`Invalid video width: ${t.video.width}. Must be a positive integer.`);if(!Number.isInteger(t.video.height)||t.video.height<=0)throw new TypeError(`Invalid video height: ${t.video.height}. Must be a positive integer.`);let e=t.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(n=>typeof n!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(t.video.frameRate!==void 0&&(!Number.isInteger(t.video.frameRate)||t.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${t.video.frameRate}. Must be a positive integer.`)}if(t.audio){if(!W2.includes(t.audio.codec))throw new TypeError(`Unsupported audio codec: ${t.audio.codec}`);if(!Number.isInteger(t.audio.numberOfChannels)||t.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${t.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(t.audio.sampleRate)||t.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${t.audio.sampleRate}. Must be a positive integer.`)}if(t.firstTimestampBehavior&&!q2.includes(t.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${t.firstTimestampBehavior}`);if(typeof t.fastStart=="object"){if(t.video){if(t.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(t.fastStart.expectedVideoChunks)||t.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(t.audio){if(t.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(t.fastStart.expectedAudioChunks)||t.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(t.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(t.minFragmentDuration!==void 0&&(!Number.isFinite(t.minFragmentDuration)||t.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};np=new WeakSet;qx=function(){if(O(this,Ze).writeBox(WT({holdsAvc:O(this,Oe).video?.codec==="avc",fragmented:O(this,Oe).fastStart==="fragmented"})),fn(this,Sh,O(this,Ze).pos),O(this,Oe).fastStart==="in-memory")fn(this,ti,jd(!1));else if(O(this,Oe).fastStart!=="fragmented"){if(typeof O(this,Oe).fastStart=="object"){let t=mt(this,pp,Yx).call(this);O(this,Ze).seek(O(this,Ze).pos+t)}fn(this,ti,jd(!0)),O(this,Ze).writeBox(O(this,ti))}mt(this,lo,Al).call(this)};pp=new WeakSet;Yx=function(){if(typeof O(this,Oe).fastStart!="object")return;let t=0,e=[O(this,Oe).fastStart.expectedVideoChunks,O(this,Oe).fastStart.expectedAudioChunks];for(let n of e)n&&(t+=8*Math.ceil(2/3*n),t+=4*n,t+=12*Math.ceil(2/3*n),t+=4*n,t+=8*n);return t+=4096,t};ip=new WeakSet;Zx=function(){if(O(this,Oe).video&&fn(this,xn,{id:1,info:{type:"video",codec:O(this,Oe).video.codec,width:O(this,Oe).video.width,height:O(this,Oe).video.height,rotation:O(this,Oe).video.rotation??0,decoderConfig:null},timescale:O(this,Oe).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),O(this,Oe).audio&&(fn(this,hn,{id:O(this,Oe).video?2:1,info:{type:"audio",codec:O(this,Oe).audio.codec,numberOfChannels:O(this,Oe).audio.numberOfChannels,sampleRate:O(this,Oe).audio.sampleRate,decoderConfig:null},timescale:O(this,Oe).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),O(this,Oe).audio.codec==="aac")){let t=mt(this,mp,$x).call(this,2,O(this,Oe).audio.sampleRate,O(this,Oe).audio.numberOfChannels);O(this,hn).info.decoderConfig={codec:O(this,Oe).audio.codec,description:t,numberOfChannels:O(this,Oe).audio.numberOfChannels,sampleRate:O(this,Oe).audio.sampleRate}}};mp=new WeakSet;$x=function(t,e,n){let r=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),s=n,a="";a+=t.toString(2).padStart(5,"0"),a+=r.toString(2).padStart(4,"0"),r===15&&(a+=e.toString(2).padStart(24,"0")),a+=s.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let l=new Uint8Array(a.length/8);for(let u=0;u<a.length;u+=8)l[u/8]=parseInt(a.slice(u,u+8),2);return l};xh=new WeakSet;rp=function(t,e,n,i,r,s,a){let o=i/1e6,l=(i-(a??0))/1e6,u=r/1e6,h=mt(this,gp,Jx).call(this,o,l,t);return o=h.presentationTimestamp,l=h.decodeTimestamp,s?.decoderConfig&&(t.info.decoderConfig===null?t.info.decoderConfig=s.decoderConfig:Object.assign(t.info.decoderConfig,s.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:l,duration:u,data:e,size:e.byteLength,type:n,timescaleUnitsToNextSample:Ki(u,t.timescale)}};Ji=new WeakSet;Ir=function(t,e){O(this,Oe).fastStart!=="fragmented"&&t.samples.push(e);let n=Ki(e.presentationTimestamp-e.decodeTimestamp,t.timescale);if(t.lastTimescaleUnits!==null){let r=Ki(e.decodeTimestamp,t.timescale,!1),s=Math.round(r-t.lastTimescaleUnits);if(t.lastTimescaleUnits+=s,t.lastSample.timescaleUnitsToNextSample=s,O(this,Oe).fastStart!=="fragmented"){let a=yh(t.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=s,a.sampleCount++):a.sampleDelta===s?a.sampleCount++:(a.sampleCount--,t.timeToSampleTable.push({sampleCount:2,sampleDelta:s}));let o=yh(t.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===n?o.sampleCount++:t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n})}}else t.lastTimescaleUnits=0,O(this,Oe).fastStart!=="fragmented"&&(t.timeToSampleTable.push({sampleCount:1,sampleDelta:Ki(e.duration,t.timescale)}),t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n}));t.lastSample=e;let i=!1;if(!t.currentChunk)i=!0;else{let r=e.presentationTimestamp-t.currentChunk.startTimestamp;if(O(this,Oe).fastStart==="fragmented"){let s=O(this,xn)??O(this,hn),a=O(this,Oe).minFragmentDuration??1;t===s&&e.type==="key"&&r>=a&&(i=!0,mt(this,Th,xp).call(this))}else i=r>=.5}i&&(t.currentChunk&&mt(this,Tl,wh).call(this,t),t.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),t.currentChunk.samples.push(e)};gp=new WeakSet;Jx=function(t,e,n){let i=O(this,Oe).firstTimestampBehavior==="strict",r=n.lastDecodeTimestamp===-1;if(i&&r&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(O(this,Oe).firstTimestampBehavior==="offset"||O(this,Oe).firstTimestampBehavior==="cross-track-offset"){n.firstDecodeTimestamp===void 0&&(n.firstDecodeTimestamp=e);let a;O(this,Oe).firstTimestampBehavior==="offset"?a=n.firstDecodeTimestamp:a=Math.min(O(this,xn)?.firstDecodeTimestamp??1/0,O(this,hn)?.firstDecodeTimestamp??1/0),e-=a,t-=a}if(e<n.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${n.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return n.lastDecodeTimestamp=e,{presentationTimestamp:t,decodeTimestamp:e}};Tl=new WeakSet;wh=function(t){if(O(this,Oe).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(t.currentChunk){if(t.finalizedChunks.push(t.currentChunk),O(this,ao).push(t.currentChunk),(t.compactlyCodedChunkTable.length===0||yh(t.compactlyCodedChunkTable).samplesPerChunk!==t.currentChunk.samples.length)&&t.compactlyCodedChunkTable.push({firstChunk:t.finalizedChunks.length,samplesPerChunk:t.currentChunk.samples.length}),O(this,Oe).fastStart==="in-memory"){t.currentChunk.offset=0;return}t.currentChunk.offset=O(this,Ze).pos;for(let e of t.currentChunk.samples)O(this,Ze).write(e.data),e.data=null;mt(this,lo,Al).call(this)}};Th=new WeakSet;xp=function(t=!0){if(O(this,Oe).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[O(this,xn),O(this,hn)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let n=VT(this,dp)._++;if(n===1){let o=ph(e,O(this,so),!0);O(this,Ze).writeBox(o)}let i=O(this,Ze).pos,r=Ux(n,e);O(this,Ze).writeBox(r);{let o=jd(!1),l=0;for(let h of e)for(let f of h.currentChunk.samples)l+=f.size;let u=O(this,Ze).measureBox(o)+l;u>=2**32&&(o.largeSize=!0,u=O(this,Ze).measureBox(o)+l),o.size=u,O(this,Ze).writeBox(o)}for(let o of e){o.currentChunk.offset=O(this,Ze).pos,o.currentChunk.moofOffset=i;for(let l of o.currentChunk.samples)O(this,Ze).write(l.data),l.data=null}let s=O(this,Ze).pos;O(this,Ze).seek(O(this,Ze).offsets.get(r));let a=Ux(n,e);O(this,Ze).writeBox(a),O(this,Ze).seek(s);for(let o of e)o.finalizedChunks.push(o.currentChunk),O(this,ao).push(o.currentChunk),o.currentChunk=null;t&&mt(this,lo,Al).call(this)};lo=new WeakSet;Al=function(){O(this,Ze)instanceof fp&&O(this,Ze).flush()};vh=new WeakSet;sp=function(){if(O(this,wl))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var bh={};hy(bh,{createMixer:()=>Ah,init:()=>vp,mix:()=>Dr,mute:()=>Ch,sound:()=>Lr});function Ah(t){let e=0,n=()=>t?e:i.currentTime,i,r,s,a,o,l,u,h=0,f=0,d=!1;function c(){if(i){i.resume();return}try{i=t||new AudioContext,r=i.createGain();let v=i.createDynamicsCompressor();r.connect(v),v.connect(i.destination),r.gain.value=.52,s=i.createGain(),s.gain.value=0,s.connect(r),a=[1,1.008,2.01,3.98].map((M,A)=>{let w=i.createOscillator(),R=i.createGain();return R.gain.value=[.21,.1,.047,.02][A],w.type=A?"sine":"triangle",w.connect(R),R.connect(s),w.start(),w});let _=i.createBuffer(1,i.sampleRate*2,i.sampleRate),y=_.getChannelData(0);for(let M=0;M<y.length;M++)y[M]=Math.random()*2-1;l=i.createBufferSource(),l.buffer=_,l.loop=!0,u=i.createBiquadFilter(),o=i.createGain(),l.connect(u),u.connect(o),o.connect(r),o.gain.value=0,l.start()}catch{i=null}}function m(v,_,y,M,A="sine",w=n()){let R=A==="noise"?i.createBufferSource():i.createOscillator(),S=i.createGain();A==="noise"?R.buffer=l.buffer:(R.type=A,R.frequency.setValueAtTime(v,w),R.frequency.exponentialRampToValueAtTime(_,w+y)),S.gain.setValueAtTime(1e-4,w),S.gain.exponentialRampToValueAtTime(M,w+.009),S.gain.exponentialRampToValueAtTime(1e-4,w+y),R.connect(S),S.connect(r),R.start(w),R.stop(w+y+.01)}function g(v){if(i){if(v==="bump"||v==="ceiling"){m(196,37,.28,.46,"triangle"),m(0,0,.19,.28,"noise"),m(690,91,.125,.11,"sawtooth");return}if(v==="graze"){m(0,0,.17,.12,"noise"),m(1020,174,.22,.076,"triangle");return}if(v==="hit"||v==="crash"||v==="land")m(124,29,.46,.39,"triangle"),m(0,0,v==="crash"?.73:.24,.23,"noise");else if(v==="pad"||v==="pass")m(330,1320,.39,.17),m(660,1980,.52,.064);else if(v==="go"||v==="win")for(let _=0;_<3;_++)m([440,660,880][_],880,.52,.2,"sine",n()+.072*_);else m(v==="tick"?440:770,v==="tick"?440:500,.19,.16)}}function x(v){i&&r.gain.setTargetAtTime(v?0:.52,n(),.025)}function p(v,_=!1){if(!i)return;let y=n(),M=v?.focus||v?.me,A=M?M.speed/(v.arena?v.classic?42:57:100):0,w=M?.alive&&!_&&!v.broadcast;if(s.gain.setTargetAtTime(w?.29+.52*A:0,y,.07),o.gain.setTargetAtTime(w?.24*A*A:0,y,.09),u.frequency.setTargetAtTime(420+A*1260,y,.11),a.forEach((R,S)=>R.frequency.setTargetAtTime((57+A*147+(M?.boost?28:0)+Math.sin(y*6)*1.34)*[1,1.008,2.01,3.98][S],y,.04)),!M){d=!1;return}for(d||(h=0,f=y,d=!0),f<y&&(f=y);f<y+.12;){let R=h%16,S=[55,55,43.654,48.999][(h>>4)%4];if(R%4===0&&m(133,34,.34,.47,"sine",f),R%8===4&&m(0,0,.2,.11,"noise",f),R%2===0&&m(0,0,.052,.045,"noise",f),(R%4===2||R===7||R===13)&&m(S,S,.31,.29,"triangle",f),h>=32&&R%2===1){let T=S*[4,6,8,12,8,6,8,6][R>>1];m(T,T,.33,.045,"triangle",f)}f+=60/132/4,h++}}return{init:c,sound:g,mix:p,mute:x,at(v){e=v}}}var{init:vp,sound:Lr,mix:Dr,mute:Ch}=Ah();var Kx=()=>new Promise(t=>setTimeout(t,0)),Cl=48e3,yp=1;async function Y2(){if(!(!globalThis.AudioEncoder||!globalThis.OfflineAudioContext))for(let t of["mp4a.40.2","opus"]){let e={codec:t,sampleRate:Cl,numberOfChannels:yp,bitrate:128e3};if((await AudioEncoder.isConfigSupported(e).catch(()=>null))?.supported)return e}}async function Z2(t,e,n,i){let r=(await t.startRendering()).getChannelData(0),s=e.codec==="opus"?960:1024,a,o=new AudioEncoder({output:(l,u)=>{try{n.addAudioChunk(l,u)}catch(h){a=h}},error:l=>a=l});try{o.configure(e);for(let l=0;l<r.length;l+=s){i.throwIfAborted();let u=r.subarray(l,l+s),h=new AudioData({format:"f32",numberOfFrames:u.length,numberOfChannels:yp,sampleRate:Cl,data:u,timestamp:Math.round(l*1e6/Cl)});try{o.encode(h)}finally{h.close()}for(;o.encodeQueueSize>=48;)await Kx(),i.throwIfAborted();if(a)throw a}if(await o.flush(),a)throw a}finally{o.state!=="closed"&&o.close()}}async function Qx(t,e,n,i,r,s){let a=t.width,o=t.height,l={codec:"avc1.64002a",width:a,height:o,bitrate:22e6,framerate:60,latencyMode:"realtime",avc:{format:"avc"}};if(!globalThis.VideoEncoder||!(await VideoEncoder.isConfigSupported(l)).supported)throw new Error(E("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u7F16\u7801 H.264\uFF0C\u8BF7\u7528\u652F\u6301\u786C\u4EF6\u52A0\u901F\u7684 Edge \u6216 Chrome \u6253\u5F00\u6E38\u620F\u3002","H.264 encoding unavailable. Try Edge or Chrome with hardware acceleration."));let u=s?null:await Y2(),h=u&&new OfflineAudioContext(1,e*800,Cl),f=h&&Ah(h);f?.init();let d=new cp,c=new jx({target:d,video:{codec:"avc",width:a,height:o,frameRate:60},audio:u?{codec:u.codec==="opus"?"opus":"aac",sampleRate:Cl,numberOfChannels:yp}:void 0,fastStart:"in-memory",firstTimestampBehavior:"offset"}),m,g=0,x=new VideoEncoder({output:(p,v)=>{try{c.addVideoChunk(p,v),g++}catch(_){m=_}},error:p=>m=p});try{x.configure(l);for(let p=0;p<e;p++){r.throwIfAborted(),f?.at(p/60),n(p,f);let v=new VideoFrame(t,{timestamp:Math.round(p*1e6/60),duration:Math.round(1e6/60)});try{x.encode(v,{keyFrame:p%60===0})}finally{v.close()}if((x.encodeQueueSize>=6||p%60===59)&&await x.flush(),p%8===0&&(i(Math.floor(p*98/e)),await Kx()),m)throw m}if(await x.flush(),m)throw m;if(g!==e)throw new Error(E("\u89C6\u9891\u7F16\u7801\u65F6\u4E22\u5E27\uFF0C\u8BF7\u5173\u95ED\u5176\u4ED6\u89C6\u9891\u5E94\u7528\u540E\u91CD\u8BD5\u3002","Dropped video frames. Close other video apps and retry."))}finally{x.state!=="closed"&&x.close()}return i(99),u&&await Z2(h,u,c,r),r.throwIfAborted(),c.finalize(),{blob:new Blob([d.buffer],{type:"video/mp4"}),sound:!!u}}var dn=t=>document.getElementById(t),$2=()=>new Promise(t=>setTimeout(t,0));function ev(t,e,n){let i=dn("cinema"),r=dn("footage"),s=dn("moments"),a=dn("saveMovie"),o=dn("playClip"),l=dn("clipSpeed"),u=dn("exportClip"),h=dn("clipInfo"),f=r.getContext("2d",{alpha:!1}),d,c,m,g,x=!0,p=!1,v=!1,_=!1,y=0;function M(){g&&URL.revokeObjectURL(g),g=null,a.hidden=!0,a.removeAttribute("href")}function A(){m?.abort(),cancelAnimationFrame(y),Dr(null),M()}function w(){if(_)return S();v=!v,o.textContent=v?E("\u7EE7\u7EED","Resume"):E("\u6682\u505C","Pause"),v&&Dr(null)}function R(k){dn("watchFull").disabled=p,o.disabled=k||p,l.disabled=dn("restartClip").disabled=p,u.textContent=p?E("\u53D6\u6D88\u5BFC\u51FA","Cancel export"):E("\u5BFC\u51FA MP4","Export MP4");for(let B of s.children)B.disabled=p}async function S(k=!1){A(),m=new AbortController;let{signal:B}=m,{reel:W,dye:q}=d;v=_=!1,p=k,R(!0),o.textContent=E("\u6682\u505C","Pause"),l.textContent=x?E("\u91CD\u70B9\u6162\u653E","Slow highlights"):E("\u5168\u7A0B\u539F\u901F","Real time"),h.textContent=E("\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u2026","Seeking\u2026");let z=c,L=Lx(z,x),N=[...z.ids,z.target],Q=null,re=(U,Z,oe)=>{ne.stepN<z.start||!oe||(["crash","bump","graze","hit","ceiling"].includes(Z)&&t.explode(oe,Z==="crash"?140:Z==="graze"?21:43),N.includes(oe.i)&&Q?.sound(Z))},ne=W.restore(re),pe=dh(z,ne),Ue="1080p  /  60 FPS\u3000\xB7\u3000"+(L.length/60).toFixed(1)+E(" \u79D2"," s"),ve=U=>{B.aborted||(Dr(null),p=!1,_=!0,o.textContent=E("\u91CD\u64AD","Replay"),h.textContent=U,R(!1))},ce=U=>ve(E("\u672A\u5B8C\u6210\u3000","Failed \xB7 ")+U.message);try{let Z=function(Je,D){let at=L[Je];for(Q=D;ne.stepN<at.tick;){if(ne.over)throw new Error(E("\u56DE\u653E\u4E0E\u539F\u5C40\u4E0D\u4E00\u81F4","Replay mismatch"));ne.step(1/120,null),pe.update(),t.track(ne)}D?.mix(ne,!0),t.render(ne,Math.max(1,ne.stepN-U)/120,2,ne.time,pe.direct),U=ne.stepN,kx(f,dn("world"),z,ne,at,e,q)},be=function(Je){if(!B.aborted){if(!v&&!document.hidden){oe+=Me===null?0:Math.min(100,Je-Me);let D=Math.min(L.length-1,Math.floor(oe*.06));if(D!==xe){try{Z(D,bh)}catch(at){ce(at);return}xe=D}if(D===L.length-1){ve(Ue);return}}Me=Je,y=requestAnimationFrame(be)}};for(t.film(!0,k),t.reset(),f.fillStyle="#06101b",f.fillRect(0,0,r.width,r.height);ne.stepN<z.start;){let Je=performance.now()+15;for(;ne.stepN<z.start&&performance.now()<Je;){if(ne.over)throw new Error(E("\u56DE\u653E\u63D0\u524D\u7ED3\u675F","Replay ended early"));ne.step(1/120,null)}h.textContent=E("\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u3000","Seeking ")+Math.round(100*ne.stepN/z.start)+"%",await $2(),B.throwIfAborted()}pe.update();let U=ne.stepN;if(k){let Je=at=>h.textContent=E("\u6B63\u5728\u5BFC\u51FA MP4\u3000","Exporting MP4 ")+at+"%",D=await Qx(r,L.length,Z,Je,B,n());B.throwIfAborted(),a.href=g=URL.createObjectURL(D.blob),a.download="RIFT-"+ne.seed+"-"+Vr(z.title).replaceAll(" \xB7 ","-")+"-"+Math.floor(z.start/120)+"s-"+(x?E("\u6162\u653E","slow"):E("\u539F\u901F","real-time"))+".mp4",a.hidden=!1,ve(E("\u5DF2\u751F\u6210 ","Saved ")+(D.blob.size/1048576).toFixed(1)+" MB"+(D.sound?"":E(" \xB7 \u65E0\u58F0"," \xB7 Silent"))),a.click();return}R(!1),h.textContent=Ue;let oe=0,Me=null,xe=-1;y=requestAnimationFrame(be)}catch(U){ce(U)}}function T(k,B,W,q,z){if(!(i.open||!W.length)){d={reel:B,dye:q,fullMatch:z},dn("filmTitle").textContent=z?Wi[k.mode]+E(" \xB7 \u7CBE\u5F69\u56DE\u653E"," \xB7 Highlights"):E("\u7CBE\u5F69\u56DE\u653E","Highlights"),dn("watchFull").hidden=!z,dn("exitCinema").textContent=z?E("\u8FD4\u56DE\u8F66\u5E93","Garage"):E("\u8FD4\u56DE\u7ED3\u7B97","Results"),s.replaceChildren(),dn("matchNo").textContent="#"+k.seed+"\u3000/\u3000"+Vl(W.length);for(let L of W){let N=document.createElement("button"),Q=document.createElement("time"),re=document.createElement("strong"),ne=document.createElement("span");Q.textContent=e(L.start/120).slice(0,5)+" \u2013 "+e(Math.ceil(L.end/120)).slice(0,5),re.textContent=Vr(L.title),ne.textContent=Dx(L,k),N.append(Q,re,ne),N.onclick=()=>{for(let pe of s.children)pe.setAttribute("aria-pressed",String(pe===N));c=L,S()},s.append(N)}i.showModal(),s.firstChild.click()}}o.onclick=w,u.onclick=()=>S(!p),l.onclick=()=>{x=!x,S()},dn("restartClip").onclick=()=>S();function I(){A(),i.close(),t.film(!1),t.reset(),s.replaceChildren(),d=c=null}return i.oncancel=k=>{k.preventDefault(),I()},dn("watchFull").onclick=()=>{let k=d.fullMatch;I(),k()},dn("exitCinema").onclick=I,{open:T,visible:()=>i.open}}var tv=120,na=1024,Rh=64;function J2(t,e,n){var a;if(!n.length)return;let i=t[a=Math.floor(e/na)]??(t[a]=new Int16Array(na*4)),r=e%na*4,s=n.at(-1);i[r]=Math.round(s.x*Rh),i[r+1]=Math.round(s.z*Rh),i[r+2]=n.length>1?e-Math.round(n.at(-2).age*tv):0,i[r+3]=n.length}function nv(t,e,n){let i=Math.floor(e*tv+1e-6),r=t[Math.floor(i/na)],s=i%na*4,a=r?.[s+3]??0;if(a<2)return!1;for(let o=0;o<a;o++)n(r[s]/Rh,r[s+1]/Rh),i-=r[s+2],r=t[Math.floor(i/na)],s=i%na*4;return!0}function iv(t){let e=Px(t),n=t.bikes.map(()=>[]),i=t.bikes.map(()=>[]),r=1/30,s=0,a=0;function o(){e.sample();for(let u of t.bikes)J2(i[u.i],t.stepN,u.trail);let l=t.time+1e-6>=s;if(!(!l&&!t.over&&a===t.left)){l&&(s=t.time+r),a=t.left;for(let u of t.bikes){let h=n[u.i];h.at(-1)?.out||!l&&!t.over&&u.alive||h.push({t:t.time,x:u.x,z:u.z,y:u.y,out:!u.alive})}if(n.some(u=>u.length>=12e3)){r*=2;for(let u=0;u<n.length;u++)n[u]=n[u].filter((h,f,d)=>!(f%2)||f===d.length-1)}}}return o(),{sample:o,tracks:n,walls:i,reel:e}}function Ih(t,e){let n=0,i=t.length;for(;n<i;){let r=n+i>>1;t[r].t<=e+1e-6?n=r+1:i=r}return n}function bl(t){return t.alive?yx(t)||E("\u5F85\u547D","Stand by"):E("\u5DF2\u51FA\u5C40","Out")}function rv(t){for(let e=1;e<=t.bikes.length;e++){let n=t.bikes[(t.focus.i+e)%t.bikes.length];if(n.alive){t.focus=n;return}}}function sv(t,e,n){return t.bikes.filter(i=>i.team!==e.team&&i.killer===e.i&&i.deadAt<=n+1e-6).length}function av(t,e,n){let i=t.me,r=!!((t.overview||n)&&!e&&!t.broadcast&&!t.replay&&!t.over&&i.alive);r!==!!t.mapPilot&&(t.mapPilot=r,!(!i.alive||t.over)&&(t.focus=i,i.mistake=i.plan=i.counter=i.boostRequest=null,i.decision=i.escapeUntil=0,t.plannedCount=null,!r&&i.squad.runner===i&&(i.shortcut=null,i.squad.runner=null)))}function Rl(t){if(!t.mapPilot||!t.me.alive)return"";let e=t.me;return(t.squadMode!=="ignore"&&e.squad.some(i=>i!==e&&i.alive)?E("\u961F\u53CB\u6307\u6325","Squad"):E("\u81EA\u52A8\u9A7E\u9A76","Autopilot"))+" \xB7 "+bl(e)+(e.target?.alive?" \u2192 "+e.target.name:"")}function ov(t,e,n){return e||t.mapPilot?null:n}var ft=t=>document.getElementById(t),Ph=t=>String(t.i+1).padStart(2,"0"),_p=t=>t.name.replace("\u2726 ",""),Vn=(t,e)=>{t.textContent!==e&&(t.textContent=e)},lv=(t,e)=>{let n=document.createElement("button");return n.textContent=t,n.onclick=()=>{e(),n.blur()},n};function cv(t,e,n){let i=ft("board"),r=ft("plot"),s=r.getContext("2d"),a,o,l,u,h,f,d,c,m,g,x,p,v,_,y=()=>!i.hidden;function M(q){p=p===q?-1:q,v=-1,l&&!a.mapPilot&&p>=0&&a.bikes[p].alive&&(a.directed=!1,a.focus=a.bikes[p]),B()}r.onclick=q=>{let z=r.getBoundingClientRect(),L=Math.min(z.width,z.height),N=(q.clientX-z.left-z.width/2)*1e3/L+500,Q=(q.clientY-z.top-z.height/2)*1e3/L+500,re,ne=Math.max(24,16e3/L);for(let pe of x){let Ue=Math.hypot(pe.x-N,pe.z-Q);Ue<=ne&&(ne=Ue,re=pe)}re&&M(re.i)};let A=()=>a.mapPilot&&a.squadMode==="guide";function w(q){u=q,Vn(ft("boardTitle"),l?E("\u5B9E\u65F6\u6218\u672F","Live tactics"):u?E("\u672C\u5C40\u8DEF\u7EBF\u56FE","Tracks"):E("\u5149\u5899\u56DE\u653E","Wall replay")),Vn(ft("entire"),u?E("\u7EC8\u5C40\u5149\u5899","Final walls"):E("\u5168\u7A0B\u8DEF\u7EBF","Full tracks"));let z=a.classic?Dd:Ln,L=(N,Q)=>"<span><b>"+N+"</b>"+Q+"</span>";ft("legend").innerHTML=l?L("\u2501",E("\u8FD1 3 \u79D2","Last 3 s"))+(A()?"":L("\u2504\u27A4",E("\u9884\u8BA1 2 \u79D2","Next 2 s")))+L("\u25CE",E("\u9009\u4E2D\u76EE\u6807","Target")):(u?L("\u25CB",E("\u8D77\u70B9","Start")):L("\u2501",z+E(" \u79D2\u5149\u5899"," s walls")))+L("\xD7",E("\u51FA\u5C40","Out"))+L("\u25CF",E("\u5F53\u524D\u4F4D\u7F6E","Position"))}function R(){h=!h,!l&&h&&(u&&w(!1),f>=a.time&&(f=0)),B()}ft("boardPause").onclick=R,ft("exitBoard").onclick=T,ft("boardOrder").onclick=()=>{!l||!h||!a.mapPilot||a.mode!==0||a.allies<2||(n(),w(!1),B())},ft("entire").onclick=()=>{h=!1,f=a.time,w(!u),B()},ft("timeline").oninput=q=>{f=+q.target.value,h=!1,u&&w(!1),B()};function S(q,z,L,N){a=q,o=z,l=L,_=document.activeElement,i.hidden=!1;let Q=Math.min(1600,Math.max(800,Math.round(Math.min(innerWidth,innerHeight)*2)));r.width!==Q&&(r.width=r.height=Q),ft("hud").inert=ft("layer").inert=!0,ft("exitBoard").focus(),h=l,p=v=-1,f=a.time,d=-1,g=ne=>ne.team===0?N:ne.dye,w(!1),Vn(ft("boardMode"),Wi[a.mode]+"\u3000/\u3000#"+a.seed),Vn(ft("jobTitle"),l?E("\u5F53\u524D\u5206\u5DE5","Role"):E("\u5B58\u6D3B\u65F6\u95F4","Survival")),Vn(ft("targetTitle"),l?E("\u9501\u5B9A\u76EE\u6807","Target"):E("\u5C01\u9501\u6570","KOs")),ft("scrub").hidden=l,ft("timeline").max=a.time,ft("timeline").step="any",ft("boardMeta").hidden=!l;let re=[[-1,E("\u5168\u573A","All")]];!l&&!a.broadcast&&re.push([-2,E("\u4E2A\u4EBA","Me")]),a.mode!==2&&a.squads.forEach((ne,pe)=>re.push([pe,a.mode===1?[E("\u72EC\u884C","Solo"),E("\u8FFD\u51FB\u961F","Hunters")][pe]:[E("A \u961F","Team A"),E("B \u961F","Team B"),E("C \u961F","Team C"),E("D \u961F","Team D")][pe]])),m=re.map(([ne,pe])=>{let Ue=lv(pe,()=>{p=ne===-2?0:-1,v=ne<0?-1:ne,B()});if(ne>=0){let ve=document.createElement("i");ve.style.color=g(a.squads[ne][0]),Ue.prepend(ve)}return{id:ne,el:Ue}}),ft("teams").replaceChildren(...m.map(ne=>ne.el)),c=a.bikes.map(ne=>{let pe=lv("",()=>M(ne.i));pe.className="rider",pe.style.setProperty("--ink",g(ne)),pe.innerHTML="<b></b><strong></strong><span></span><em></em>";let[Ue,ve,ce,U]=pe.children;return Ue.textContent=Ph(ne),ve.textContent=ne.name,{el:pe,role:ce,target:U}}),ft("roster").replaceChildren(...c.map(ne=>ne.el)),ft("roster").scrollTop=0,B()}function T(){y()&&(i.hidden=!0,l&&e(),ft("hud").inert=ft("layer").inert=!1,_?.isConnected&&_.focus(),a=o=_=g=null)}function I(q){y()&&(l?f=a.time:h&&(f=Math.min(a.time,f+q*2),f>=a.time&&(h=!1)),(Math.abs(f-d)>=.08||f!==d&&(!h||a.over))&&B())}function k(q){if(!y())return!1;if(q.code==="Tab"){let z=[...i.querySelectorAll("button,input")].filter(N=>!N.disabled&&!N.closest("[hidden]")),L=z.indexOf(document.activeElement);z[(L+(q.shiftKey?-1:1)+z.length)%z.length].focus()}else{if(q.code==="Enter"&&document.activeElement?.tagName==="BUTTON")return!0;if(q.code.startsWith("Arrow")&&q.target===ft("timeline"))return!0;q.repeat||(["Escape","KeyZ","KeyL"].includes(q.code)&&T(),q.code==="KeyQ"&&ft("boardOrder").click(),["Space","KeyP"].includes(q.code)&&R())}return q.preventDefault(),!0}function B(){d=f,Vn(ft("boardTime"),t(f)),Vn(ft("boardPause"),l?h?E("\u6682\u505C","Pause"):E("\u7EE7\u7EED","Resume"):h?E("\u6682\u505C","Pause"):E("\u56DE\u653E \xD72","Play \xD72")),l||(ft("timeline").value=f),Vn(ft("boardMeta"),(h?E("\u5B9E\u65F6","LIVE"):E("\u6682\u505C\u4E2D","HOLD"))+"\u3000/\u3000"+a.left+E(" \u8F86\u5B58\u6D3B"," left"));let q=l&&a.mapPilot&&a.me.alive;ft("boardDrive").hidden=!q,Vn(ft("exitBoard"),q?E("\u63A5\u7BA1\u9A7E\u9A76","Take over"):E("\u5173\u95ED","Close")),q&&(Vn(ft("boardPilot"),Rl(a)),ft("boardOrder").hidden=a.mode!==0||a.allies<2||!a.district,ft("boardOrder").disabled=!h,Vn(ft("boardOrder"),Za[a.squadMode]||""));for(let{id:ve,el:ce}of m)ce.setAttribute("aria-pressed",String(ve===-2?p===0:p<0&&v===ve));l&&p>=0&&!a.bikes[p].alive&&(p=-1);let z=a.bikes[p],L=l&&z?.alive&&z.target?.alive?z.target:q&&os(a),N=ve=>z&&L&&ve.alive&&ve.team===z.team&&ve.target===L&&!(a.squadMode==="ignore"&&(ve===a.me||z===a.me)&&ve!==z),Q=ve=>p>=0?ve===z||N(ve):v<0||ve.team===v;for(let ve of a.bikes){let{el:ce,role:U,target:Z}=c[ve.i],oe=l&&ve.alive&&ve.target?.alive?ve.target:null;ce.hidden=v>=0&&ve.team!==v,ce.disabled=l&&!ve.alive,ce.classList.toggle("linked",!!N(ve)),ce.classList.toggle("out",!ve.alive&&(l||f>=ve.deadAt)),ce.setAttribute("aria-pressed",String(ve===z)),Vn(U,l?bl(ve):t(Math.min(f,ve.deadAt??f))),Vn(Z,l?oe?"\u2192 "+_p(oe):"\u2014":String(sv(a,ve,f))),ce.style.setProperty("--to",oe?g(oe):"#b2c4d5")}let re=z&&o.tracks[z.i],ne=z?.squad??(v>=0?a.squads[v]:(q?a.me:a.focus)?.squad),pe=l&&!(z===a.me&&a.squadMode==="ignore")&&ne?.commander?.plan,Ue=pe&&E("","Team ")+"ABCD"[ne[0].team]+E(" \u961F \xB7 "," \xB7 ")+pe.tactic;Vn(ft("boardHint"),z?Ph(z)+" "+z.name+"\u3000"+(l?z.alive?(pe?pe.tactic+" \xB7 ":"")+bl(z)+(z.task?.protect!=null?E(" \xB7 \u63A5\u5E94 "," \xB7 Assist ")+_p(a.bikes[z.task.protect]):"")+"\u3000"+Math.round(z.y)+" m"+(L?"\u3000\u2192 "+Ph(L)+" "+_p(L)+"\u3000\xB7\u3000"+a.bikes.filter(N).length+E(" \u4EBA\u534F\u540C"," on target"):""):E("\u5DF2\u51FA\u5C40","Out"):(z.deadAt<=f?E("\u5DF2\u51FA\u5C40","Out"):E("\u5B58\u6D3B","Alive"))+E("\u3000\xB7\u3000\u9AD8\u5EA6 "," \xB7 Height ")+re[Ih(re,f)-1].y.toFixed(1)+E(" m\u3000\xB7\u3000\u518D\u6B21\u70B9\u51FB\u663E\u793A\u5168\u573A"," m \xB7 Select again to show all")):l?pe?Ue+(q?E("\u3000\xB7\u3000\u63A5\u7BA1\u540E\u6062\u590D\u624B\u52A8"," \xB7 Take over to ride"):E("\u3000\xB7\u3000\u70B9\u9009\u8F66\u624B\u67E5\u770B\u914D\u5408"," \xB7 Select a rider for details")):q?E("\u70B9\u9009\u67E5\u770B\u914D\u5408\u4E0E\u76EE\u6807\uFF0C\u63A5\u7BA1\u540E\u56DE\u5230\u81EA\u5DF1\u7684\u8F66","Select a rider to see targets. Take over to ride."):E("\u70B9\u9009\u8F66\u624B\u8DDF\u968F\uFF0C\u7A81\u51FA\u663E\u793A\u5171\u540C\u56F4\u5835\u7684\u961F\u53CB\u4E0E\u76EE\u6807","Select a rider to follow their team and target."):u?E("\u70B9\u9009\u8F66\u624B\u67E5\u770B\u4E2A\u4EBA\u8DEF\u7EBF\uFF0C\u62D6\u52A8\u65F6\u95F4\u8F74\u56DE\u5230\u5149\u5899\u56DE\u653E","Select a rider for their track. Scrub to replay walls."):E("\u62D6\u52A8\u65F6\u95F4\u8F74\u67E5\u770B\u5F53\u65F6\u7684\u5149\u5899\uFF0C\u8F66\u624B\u51FA\u5C40\u540E\u5899\u6BB5\u4ECD\u4F1A\u9010\u6BB5\u6D88\u5931","Scrub to view walls. They fade even after a rider is out.")),W(Q,L)}function W(q,z){let L=s,N=444/(a.district?Bt:156),Q=ce=>500+ce*N;L.setTransform(r.width/1e3,0,0,r.height/1e3,0,0),L.clearRect(0,0,1e3,1e3),L.lineJoin=L.lineCap="round",L.beginPath(),L.roundRect(56,56,888,888,a.district?Ut*N:0),L.fillStyle="#081727",L.fill(),L.strokeStyle="#6999b4",L.lineWidth=2,L.stroke(),L.save(),L.clip(),L.lineWidth=1,L.strokeStyle="#213449";for(let ce=1;ce<16;ce++){let U=56+ce*55.5;L.beginPath(),L.moveTo(U,56),L.lineTo(U,944),L.moveTo(56,U),L.lineTo(944,U),L.stroke()}for(let ce of a.district?Fn:wn){if(ce.code==="BASE"||ce.road)continue;let U=ce.axis?"#c5ed76":Math.max(ce.h,ce.end)>20?"#b497ff":"#55eaca";L.fillStyle=U+"12",L.strokeStyle=U+"42";let Z=[Q(ce.x0),Q(ce.z0),(ce.x1-ce.x0)*N,(ce.z1-ce.z0)*N];L.fillRect(...Z),L.strokeRect(...Z)}L.restore();function re(ce,U,Z,oe,Me,xe=[]){if(!(Z-U<2)){L.setLineDash(xe),L.strokeStyle=oe,L.lineWidth=Me,L.beginPath();for(let be=U;be<Z;be++){let Je=ce[be];L.lineTo(Q(Je.x),Q(Je.z))}L.stroke(),L.setLineDash([])}}function ne(ce,U,Z,oe,Me){L.strokeStyle=oe,L.lineWidth=Me,L.beginPath(),L.arc(ce,U,Z,0,Math.PI*2),L.stroke()}function pe(ce,U){L.lineTo(Q(ce),Q(U))}let Ue=[];for(let ce of a.bikes){let U=o.tracks[ce.i],Z=Ih(U,f);if(!Z)continue;let oe=q(ce),Me=g(ce),xe=l?ce:U[Z-1];if(!oe&&!l||l&&!ce.alive)continue;let be=p===ce.i||(!l||a.mapPilot)&&!a.broadcast&&p<0&&ce.i===0;if(l||u)L.globalAlpha=oe?be?1:l?.6:.72:.11,u&&ne(Q(U[0].x),Q(U[0].z),7,Me,3),re(U,l?Ih(U,f-3):0,Z,Me,be?5:3);else if(L.beginPath(),nv(o.walls[ce.i],f,pe))L.strokeStyle=Me,L.globalAlpha=.2,L.lineWidth=be?10:7,L.stroke(),L.globalAlpha=be?1:.9,L.lineWidth=be?5:3.5,L.stroke();else if(xe.out&&p!==ce.i&&f-xe.t>1)continue;if(l&&(oe||ce===z)&&!A()){let Je=$u(ce,a);if(L.globalAlpha=oe?1:.65,re(Je,0,Je.length,Me,be?5:3.7,[9,8]),Je.length>1){let D=Je.at(-1),at=Je.at(-2);L.save(),L.translate(Q(D.x),Q(D.z)),L.rotate(Math.atan2(D.z-at.z,D.x-at.x)),L.fillStyle=Me,L.beginPath(),L.moveTo(4,0),L.lineTo(-11,-7),L.lineTo(-9,0),L.lineTo(-11,7),L.fill(),L.restore()}}L.globalAlpha=1,Ue.push({i:ce.i,x:Q(xe.x),z:Q(xe.z),color:Me,active:oe||ce===z,out:!l&&xe.out})}if(z){let ce=z===os(a);ne(Q(z.x),Q(z.z),ce?22:17,ce?"#52fff2":"#ffe990",ce?5:3)}x=[...Ue];let ve=[];for(let ce of Ue){let{x:U,z:Z,color:oe,i:Me}=ce;if(L.globalAlpha=ce.active?1:.27,L.fillStyle=oe,L.strokeStyle="#08121c",L.lineWidth=2.5,L.beginPath(),ce.out?(L.moveTo(U-7,Z-7),L.lineTo(U+7,Z+7),L.moveTo(U-7,Z+7),L.lineTo(U+7,Z-7),L.strokeStyle=oe,L.lineWidth=4):(L.arc(U,Z,7,0,Math.PI*2),L.fill()),L.stroke(),!ce.active)continue;let xe,be;for(let Je=0;Je<48;Je++){let D=Je*2.4-.8,at=32+Math.floor(Je/8)*28;if(xe=te(U+Math.cos(D)*at,24,976),be=te(Z+Math.sin(D)*at,20,980),ve.every(Ae=>Math.abs(Ae.x-xe)>46||Math.abs(Ae.z-be)>33)&&Ue.every(Ae=>Math.abs(Ae.x-xe)>28||Math.abs(Ae.z-be)>22))break}ve.push({x:xe,z:be,i:Me}),L.strokeStyle=oe,L.lineWidth=1.5,L.beginPath(),L.moveTo(U,Z),L.lineTo(xe,be),L.stroke(),L.fillStyle=p===Me?oe:"#051221",L.beginPath(),L.roundRect(xe-20,be-14,40,28,5),L.fill(),L.stroke(),L.fillStyle=p===Me?"#051221":oe,L.font="bold 21px Menlo,monospace",L.textAlign="center",L.textBaseline="middle",L.fillText(Ph(a.bikes[Me]),xe,be+1)}x.push(...ve),L.globalAlpha=1}return{open:S,close:T,visible:y,tick:I,key:k,paused:()=>y()&&l&&!h}}var uv=globalThis.riftData["best-team"];var hv=globalThis.riftData["best-hunt"];var fv=globalThis.riftData["best-solo"];var Lh=globalThis.riftData["team-3"];var Mp=[[0,0,2],[19,0,1],[31,1,2],[39,1,1],[43.6,6,1],[48,3,2],[54,3,1,E("ONYX \u7D27\u8FFD YUKI","ONYX closes on YUKI")],[55.6,0,1,E("APEX \u4ECE\u4FA7\u9762\u5207\u5165","APEX cuts in from the side")],[57.5,0,.5,E("\u4E24\u7FFC\u5939\u51FB\u3000\xB7\u3000APEX \u8D34\u9632\uFF0CONYX \u6A2A\u5207","Pincer \xB7 APEX shadows, ONYX cuts across")],[60.5,0,1],[66.4,0,1,E("ONYX \u62A2\u5230\u524D\u65B9","ONYX pulls ahead")],[68.85,0,.5,E("YUKI \u8D77\u8DF3\u7A81\u56F4","YUKI jumps clear")],[69.5,0,.25,E("ONYX \u8D77\u8DF3\u622A\u51FB","ONYX jumps to intercept")],[70.4,3,1],[72,3,4],[89,10,4],[108,10,1],[114,4,2],[121,4,1],[124.65,8,4],[151,1,2],[158,1,4],[180,10,4],[201,10,1],[207.5,8,4],[232,8,1,E("\u4E8C\u5BF9\u4E00\u3000\xB7\u3000ARC \u4E0E ECHO \u8FFD\u51FB RAI","Two on one \xB7 ARC and ECHO chase RAI")],[239.5,8,.5,E("ARC \u6A2A\u5207\u5C01\u8DEF","ARC cuts off the escape")]];function dv(t){let e=Mp.length-1;for(;e&&t<Mp[e][0];)e--;return Mp[e]}function pv(t,e){let n=t.time,i=n>=56.75&&n<61,r=n>=66.4&&n<70.4;if(!i&&!r)return;let[s,,,a,,o]=t.bikes,l=new ie().copy(s.p).add(a.p).add(o.p).multiplyScalar(1/3);l.y+=1.15;let u=te((n-67.7)/1.1,0,1),h=u*u*(3-2*u),f=i?new ie(-10,23,16):new ie(-27+h*10,18-h*7,-6);e.up.set(0,1,0),e.position.copy(l).add(f),e.lookAt(l);let d=e.quaternion.clone().invert(),c=Math.tan(Math.PI/6),m=0;for(let g of[s,a,o]){let x=g.p.clone().sub(e.position).applyQuaternion(d),p=Math.max((Math.abs(x.x)+2.5)/e.aspect,Math.abs(x.y)+2.5);m=Math.max(m,x.z+p/(.8*c))}e.position.addScaledVector(f.normalize(),m),e.fov=60}var co=[uv,hv,fv],Dh=["team","hunt","solo"],Sp=Lh;function wp(t,e){let n=Qa(!0,e,t.seed,t.mode??0);return n.legacyWallContacts=t===Lh||co.includes(t),n.broadcast=!0,n.me.name="APEX",n.replay=Xu(t),n}function mv(t,e){if(e===Lh)return{jump:6480,at:()=>dv(t.time),lens:f=>pv(t,f),update:()=>{}};let n=e.clips,i=e.results.map(([f,d],c)=>({attacker:f,tick:d,victim:c})).filter(f=>f.tick>0).sort((f,d)=>f.tick-d.tick),r=e.results.findIndex(([,f])=>f===0),s,a,o=-1;function l(){return n.find(f=>t.stepN>=f.start&&t.stepN<=f.end)}function u(){let f=l();if(f){let v=f.marks.some(y=>y.at-t.stepN<=132&&y.at-t.stepN>=-48)||f.chain&&Math.abs(t.stepN-f.first)<125,_=[f.target,...f.ids].find(y=>t.bikes[y].alive)??t.focus.i;return[f.start/120,_,v?.5:1,$d(f,t.stepN)]}let d=i.find(v=>v.tick>=t.stepN),c=d?d.tick-t.stepN:1/0,m=d&&c<600,g=t.mode===1?0:r,x=m?d.victim:g,p=c<100?.5:m?1:c<1440?2:4;return[t.time,t.bikes[x]?.alive?x:t.focus.i,p]}function h(){let f=l();(f!==s||t.stepN-o>1)&&(s=f,a=f?dh(f,t):null),o=t.stepN,a?.update(!1)}return{cutaway:!0,jump:n[0].start,at:u,update:h,get lens(){return a?.direct}}}var gv=globalThis.riftData.road;var xv=globalThis.riftData.mid;var vv=globalThis.riftData.far;var yv=globalThis.riftData.strix;var Gn=t=>new nt(t).convertLinearToSRGB(),Tp={value:0},Ep={value:-2e3},Ap={value:2e3},Cp={value:0},j2={value:new ie(.93,.158,-.52).normalize()},kh={value:new ie},Pi={value:Gn(Sr[0])},Uh={value:0},_v=`
varying vec3 wp,vn;varying vec2 st;
uniform vec3 sun,player,paint;
uniform float time,night,cutY,filmY;
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
vec3 mist(vec3 c){
 vec3 d=wp-cameraPosition;float l=length(d);float h=pow(max(0.,dot(normalize(d),sun)),5.);
 vec3 fog=mix(vec3(.33,.51,.64),vec3(1.,.61,.39),h);
 fog=mix(fog,vec3(.068,.147,.258),night);return mix(c,fog,1.-exp(-.00195*max(0.,l-26.)-.017*max(0.,-wp.y-6.))); }
`;function ii(t,e={},n={},i="",r=""){return new pn({uniforms:{time:Cp,night:Tp,cutY:Ep,filmY:Ap,sun:j2,player:kh,paint:Pi,...n},vertexShader:_v+r+"void main(){wp=(modelMatrix*vec4(position,1)).xyz;vn=mat3(modelMatrix)*normal;st=uv;"+i+"gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:_v+r.replace(/attribute [^;]+;/g,"")+t.replace(/void main\(\)\s*\{/,"void main(){if(wp.y<cutY)discard;"),...e})}function Hn(t,e,n){let i=new Kt(e,n);return t.add(i),i}function wv(t){let e=Hn(t,new $o(1600,48,32),ii(`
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
 `,{side:mn,depthWrite:!1}));return e.renderOrder=-10,e}var Mv=2,kn=()=>(Mv=Math.imul(Mv,1664525)+1013904223>>>0)/4294967296,en=class{constructor(){So(this,"p",[]);So(this,"c",[]);So(this,"uv",[]);So(this,"idx",[])}quad(e,n,i,r,s,a=1,o=1){let l=this.p.length/3,u=typeof s=="string"?Gn(s):s;for(let h of[e,n,i,r])this.p.push(h.x,h.y,h.z),this.c.push(u.r,u.g,u.b);this.uv.push(0,0,a,0,a,o,0,o),this.idx.push(l,l+1,l+2,l,l+2,l+3)}box(e,n,i,r,s,a){let o=n.clone().sub(e).normalize(),l=a?a.clone():o.clone().cross(Math.abs(o.y)>.999?new ie(0,0,1):new ie(0,1,0)).normalize(),u=l.clone().cross(o).normalize(),h=[e,n].flatMap(f=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,c])=>f.clone().addScaledVector(l,d*i*.5).addScaledVector(u,c*r*.5)));for(let f=0;f<4;f++){let d=(f+1)%4;this.quad(h[f],h[d],h[d+4],h[f+4],s)}this.quad(h[0],h[1],h[2],h[3],s),this.quad(h[7],h[6],h[5],h[4],s)}build(e,n="gl_FragColor=vec4(mist(vCol),1.);"){let i=new Yt;for(let[r,s,a]of[["position",this.p,3],["uv",this.uv,2],["aCol",this.c,3]])i.setAttribute(r,new Ft(s,a));return i.setIndex(this.idx),i.computeVertexNormals(),Hn(e,i,ii("void main(){"+n+"}",{side:Gt},{},"vCol=aCol;","attribute vec3 aCol;varying vec3 vCol;"))}},ia="#58e9ff",uo="#ff5629",Tv="#ddffff",ra="#101928",bp="#233347";function Ev(t){let e=new en,n=new en;function i(r,s,a,o,l,u){let h=l+120,f=Gn(["#091629","#172439","#1c3249","#0d1928","#121a2d"][u]),d=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([c,m])=>new ie(r+c*a*.5,l,s+m*o*.5));for(let c=0;c<4;c++){let m=d[c],g=d[(c+1)%4],x=p=>new ie(p.x,-120,p.z);e.quad(x(m),x(g),g,m,f.clone().multiplyScalar(c%2?.76:1.13),c%2?o:a,h)}if(n.quad(...d,bp),a>12&&l>5){let c=kn()<.56?uo:ia,m=(p,v)=>d[p].clone().add(new ie(0,v,0));if(kn()<.68)for(let p of[0,2])n.box(m(p,-h*.5),m(p,-3),.54,.48,c);n.box(m(2,-1),m(3,-1),.26,.5,Tv);let g=new ie(r,l,s),x=g.clone();x.y+=kn()*35+6,n.box(g,x,.72,.72,ra),n.box(x,x.clone().add(new ie(0,1.6,0)),1,1,uo)}}for(let r=0;r<1e3;r++){let s=kn()*2160-1080,a=kn()*2160-1080,o=kn()*38+13,l=kn()*35+13;if(Math.abs(s)<Bt+46&&Math.abs(a)<Bt+46)continue;let u=8+Math.pow(kn(),3)*223;s>0&&a<0&&Math.abs(a/s+.55)<.235&&(u=Math.min(48,u*.22));let h=Math.floor(kn()*5);i(s,a,o,l,u,h),u>60&&i(s+.09*o,a,o*.67,l*.82,u+kn()*39,h)}for(let r=0;r<650;r++)i(1500*kn()-750,1500*kn()-750,17+kn()*30,22+kn()*24,-28-kn()*64,0);e.build(t,`
  vec2 p=st*vec2(.57,.84);vec2 id=floor(p);float n=hash(id);vec2 f=fract(p);
  float col=hash(vec2(id.x,13.));float panel=hash(floor(p/vec2(3.,16.)));
  float win=step(.24,f.y)*step(.26,f.x)*step(.67,n)*step(.46,panel);
  vec3 c=vCol*(.65+.5*col+step(.84,f.y)*.25+panel*.4)+vec3(.018,.04,.055)*step(.94,f.x);
  c+=mix(vec3(.21,.66,.9),vec3(1.,.55,.29),step(.74,panel))*win*col;
  c+=vec3(.27,.53,.74)*step(.985,col)*step(.49,panel);
  c+=.34*vec3(1.,.41,.2)*pow(max(0.,dot(normalize(wp-cameraPosition),sun)),14.)*col;
  gl_FragColor=vec4(mist(c),1.);`);for(let r=0;r<5;r++){let s=727+r*51;for(let a=0;a<128;a++){let o=(l,u,h)=>new ie((s+u)*Math.cos(ui*l/128),92+r*14+Math.sin(l*ui/128+r)*68+h,(s+u)*Math.sin(ui*l/128));n.box(o(a,0,0),o(a+1,0,0),11,3.8,ra),n.box(o(a,-5.7,1),o(a+1,-5.7,1),.6,.9,r%2?ia:uo),a%8||n.box(o(a,0,-200),o(a,0,-2),5,7,ra)}}n.build(t)}var K2=`
float stripe(float x,float w){float f=max(fwidth(x)*.68,.0002);return 1.-smoothstep(w-f,w+f,abs(x));}
float grid(float x,float scale,float width){return stripe((fract(x/scale+.5)-.5)*scale,width);}
`;function Q2(t,e){let n=e===0,i=n?54:Bt*2,r=new $n(i,i).rotateX(-Math.PI/2),s={value:null},a={value:new je},o=ii(K2+`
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
 `,{side:Gt},{reflection:s,size:a});return{obj:Hn(t,r,o),rt:s,res:a}}var eE={Groove:["#04070b",.025],Ceramic:["#f5f2e9",.44],Livery:["#f42",.38],Carbon:["#161e2d",.29],Rubber:["#141622",.08],Titanium:["#53606c",.66],Alloy:["#bdc9cd",.65],Leather:["#333746",.13],Glass:["#0e2036",.81],Visor:["#fa4516",.97],Arc:["#ff5016",-1],Beam:["#cfffff",-1],Core:["#fff0ae",-1],Tail:["#ff2411",-1]},ho={};function Sv(t){if(ho[t])return ho[t];let e=[vv,xv,gv,yv][t],n=new Yt,i=0,r=Object.entries(e).map(([l,u])=>{let[h,f]=l.split("_"),[d,c]=eE[h],m=Gn(d),g=u instanceof Int16Array?u:new Int16Array(Uint8Array.from(atob(u),x=>x.charCodeAt(0)).buffer);return i+=g.length/6,[g,[m.r,m.g,m.b,c,+(h==="Livery"||h==="Arc"||h==="Visor"),+(h==="Tail"),f==="front"?1:f==="rear"?-1:0]]}),s=new Float32Array(i*13),a=0;for(let[l,u]of r)for(let h=0;h<l.length;h+=6){for(let f=0;f<6;f++)s[a++]=l[h+f]/12e3;for(let f=0;f<7;f++)s[a++]=u[f]}let o=new La(s,13);for(let[l,u]of["position","normal","aCol","props","wheel"].entries())n.setAttribute(u,new Cs(o,l===4?1:3,l*3));return n.boundingSphere=new zi(new ie(0,1,0),2.52),ho[t]=n,n}function Rp(t,e){let n=new _n;t.add(n);let i=e?{value:Gn(Sr[e])}:Pi,r=ii(`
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
 `,{},{livery:i,spill:{value:new nt(0)},source:{value:new ie},brake:e?{value:0}:Uh,distanceRolled:{value:0}},`
 vec3 pos=position,n=normal;
 loc=pos;vCol=aCol;fp=props;
 if(abs(wheel)>.5){
   vec2 axle=wheel>0.?vec2(.586,-1.24):vec2(.655,1.22);
   float a=-distanceRolled/axle.x;
   mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
   pos.yz=rot*(pos.yz-axle)+axle;n.yz=rot*n.yz;
 }
 wp=(modelMatrix*vec4(pos,1)).xyz;vn=mat3(modelMatrix)*n;
 `,"uniform float distanceRolled;attribute float wheel;attribute vec3 aCol;attribute vec3 props;varying vec3 vCol,fp,loc;"),s=Hn(n,Sv(e?0:3),r);s.userData.lod=l=>{s.geometry=Sv(l)};let a=Hn(n,new $n(3.2,5.3).rotateX(-Math.PI/2),ii("void main(){float a=length((st-.5)*2.);gl_FragColor=vec4(.001,.003,.012,.94*(1.-smoothstep(.31,1.,a)));}",{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));a.position.y=.036;let o=[];if(!ho.glow){let l=document.createElement("canvas");l.width=l.height=128;let u=l.getContext("2d"),h=u.createRadialGradient(64,64,0,64,64,64);for(let[f,d]of[[0,1],[.06,.68],[.18,.27],[.5,.064],[1,0]])h.addColorStop(f,"rgba(255,255,255,"+d+")");u.fillStyle=h,u.fillRect(0,0,128,128),ho.glow=new mr(l)}for(let l of[-1,1]){let u=new Kr(new pr({map:ho.glow,color:16721928,depthWrite:!1,transparent:!0,blending:jn}));u.position.set(l*.265,1.495,1.85),u.scale.set(1.52,.68,1),s.add(u),o.push(u)}return{group:n,body:s,shadow:a,lights:o}}function Il(t,e,n,i,r,s,a="#ff5524"){let o=document.createElement("canvas");o.width=1024,o.height=128;let l=o.getContext("2d");l.fillStyle="#080e1a",l.fillRect(0,0,1024,128),l.font="italic 1000 88px Arial",l.textAlign="center",l.fillStyle="#f9ffff",l.fillText(n,512,96,675);for(let d of[-1,1])for(let c=0;c<4;c++)l.fillStyle=c===3?"white":a,l.setTransform(1,0,-.35,1,51,0),l.fillRect(d<0?c*32:856+c*32,0,18,128);let u=new mr(o);u.colorSpace=on,u.anisotropy=4;let h=Hn(t,new $n(i,r),new dr({map:u,side:Si}));h.position.copy(zu(e,0,s)),h.quaternion.setFromRotationMatrix(new bt().makeBasis(e.r,e.u,e.f.clone().negate()));let f=h.clone();f.rotateY(Math.PI),t.add(f)}function Av(t){let e=new en,n=new en,i=new en;for(let r=0;r<4;r++){let s=r*ui/4,a=new ie(Math.sin(s),0,-Math.cos(s)),o=new ie(Math.cos(s),0,Math.sin(s)),l=new ie(0,1,0),u={p:a.clone().multiplyScalar(156),f:a,r:o,u:l},h=(f,d,c=0)=>zu(u,f,d,c);for(let f=0;f<3;f++){let d=8+14*f,c=1+7*f;n.quad(h(-156-d,c,d),h(156+d,c,d),h(168+d,c+6,d+12),h(-168-d,c+6,d+12),"#20315a",130+f*24,9),e.box(h(-156-d,c,d),h(156+d,c,d),1,1.3,ra),e.box(h(-156-d,c+.68,d),h(156+d,c+.68,d),.7,.32,f%2?"#8766ff":ia)}for(let f=-8;f<=8;f++){let d=f*15,c=33+10*Math.cos(f*.76),m=f%4?"#9b69f5":Tv;e.box(h(d,16,45),h(d*.93,c,38),3.7,2.4,ra),e.box(h(d,16,43),h(d*.93,c,36),1.2,.7,m),f%2===0&&e.box(h(d*.93,c,38),h(d*.156,c+2,29),3.4,.74,ia)}i.quad(h(-156,.08),h(156,.08),h(156,5.6),h(-156,5.6),ia,312,5.6)}n.build(t,`
  vec2 q=st*vec2(2.,2.);
  float n=hash(floor(q));
  float point=1.-smoothstep(.07,.38,length(fract(q)-.5));
  vec3 c=mix(vec3(.39,.75,.98),vec3(1.,.51,.34),step(.74,n));
  gl_FragColor=vec4(mist(vCol*.41+c*step(.38,n)*point*(.75+.3*sin(time*4.+n*20.))),1.);`),i.build(t,`
  float k=fract((st.x-st.y*.5)*.24+time*.4);
  vec3 c=mix(vec3(.07,.14,.27),vec3(.21,.5,.75),step(.94,k)*.62+exp(-st.y));
  gl_FragColor=vec4(mist(c),1.);`);for(let r=0;r<4;r++){let s=r*ui/4,a=new ie(Math.sin(s),0,-Math.cos(s)),o=new ie(Math.cos(s),0,Math.sin(s)),l=new ie(0,1,0),u={p:a.clone().multiplyScalar(156),f:a,r:o,u:l},h=(f,d,c=0)=>zu(u,f,d,c);for(let f of[0,2.8,5.6])e.box(h(-156,f),h(156,f),.3,.14,f===0?uo:ia);for(let f=-156;f<=156;f+=8)e.box(h(f,0,.7),h(f,6,.7),.74,1,ra),e.box(h(f,.1),h(f,5.6),.23,.23,uo),f%32===0&&e.box(h(f,0,2.1),h(f,18,4),2,3,bp);Il(t,u,E("\u5206\u533A    /    0","ZONE    /    0")+(r+1),32,4,10)}e.build(t)}function Cv(t){let e=Q2(t,0),n=new en;for(let i of[-1,1])n.box(new ie(12,.25,i*16),new ie(12,.25,-i*16),.32,.3,ra),n.box(new ie(11.9,.45,i*16),new ie(11.9,.45,-i*16),.18,.06,ia);for(let i=-24;i<=24;i+=3)n.box(new ie(12,0,i),new ie(12,.62,i),.38,.21,bp),n.box(new ie(12,.58,i),new ie(12,.69,i),.38,.21,uo);return n.build(t),e}var tE=`
float band(float x,float r){
  float aa=clamp(fwidth(x)*.63,.002,.22);
  return 1.-smoothstep(r-aa,r+aa,abs(x));
}
float repeatBand(float x,float span,float r){
  return band((fract(x/span+.5)-.5)*span,r);
}
void main(){
  float s=st.x*(3520./${hi.toFixed(5)}),h=st.y;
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
}`,nE=t=>{let e=t*3520/hi,n=(.5+.5*Math.cos(2*Math.PI*(e-772.5)/880))**3;return"#"+new nt("#4ff1ff").lerp(new nt("#ac80ff"),n).getHexString()};function bv(t){let e=[],n=[],i=[],r=[];for(let v=0;v<4;v++){for(let _=0;_<118;_++)r.push(v*Sn+_*2*_t/118);for(let _=0;_<144;_++)r.push(v*Sn+2*_t+_*Ga/144)}r.push(hi);let s=Array.from({length:17},(v,_)=>_*zs/16);s.push(zs+Nu-Rt);let a=s.length;for(let v=0;v<r.length;v++)for(let _=0;_<a;_++){let y=F0(r[v],s[_]);e.push(y.x,y.y,y.z),n.push(r[v],s[_]);let M=v*a+_;v&&_&&i.push(M-a-1,M-a,M-1,M-1,M-a,M)}let o=new Yt;o.setAttribute("position",new Ft(e,3)),o.setAttribute("uv",new Ft(n,2)),o.setIndex(i),o.computeVertexNormals();let l=o.getAttribute("normal"),u=(r.length-1)*a;for(let v=0;v<a;v++){let _=new ie().fromBufferAttribute(l,v).add(new ie().fromBufferAttribute(l,u+v));_.normalize(),l.setXYZ(v,_.x,_.y,_.z),l.setXYZ(u+v,_.x,_.y,_.z)}Hn(t,o,ii(tE,{side:Gt}));let h=new en,f=new en,d=new en,c=(v,_,y=0)=>{let M=Wt(v);return new ie(M.x-M.dx*y,_,M.z-M.dz*y)},m="#0b192c",g="#4ff1ff",x="#ff6630",p="#bffaff";for(let v=0;v<384;v++){let _=v*hi/384,y=(v+1)*hi/384,M=nE((_+y)/2);h.box(c(_,20.36,1),c(y,20.36,1),2.1,.79,m),f.box(c(_,20.13),c(y,20.13),.18,.19,M);for(let A=0;A<2;A++){let w=3+A*11,R=20.1+A*6;d.quad(c(_,R,w),c(y,R,w),c(y,R+5,w+10),c(_,R+5,w+10),M,7,5),h.quad(c(_,R+5,w+10),c(y,R+5,w+10),c(y,R+6,w+10),c(_,R+6,w+10),m),f.box(c(_,R+5.25,w+10),c(y,R+5.25,w+10),.3,.23,v%8===0?p:M)}if(v%4===0&&(h.box(c(_,20,2),c(_,32.4,24),1.2,.53,m),f.box(c(_,20.5,2),c(_,32.9,24),.2,.14,v%16?M:x)),v%16===0){h.box(c(_,29,25),c(_,39,14),1.9,1.3,m),h.box(c(_-11,39,14),c(_+11,39,14),2.6,.89,m);for(let A=-2;A<3;A++)f.box(c(_-1.7+A*4,38.52,13),c(_+1.7+A*4,38.52,13),.53,.39,p)}}for(let v=0;v<4;v++){let _=v*Sn+2*_t+Ga*.5,y=Wt(_);Il(t,{p:c(_,0,8),u:new ie(0,1,0),r:new ie(y.dz,0,-y.dx),f:new ie(-y.dx,0,-y.dz)},E("\u5F2F\u9053   /   0","ARC   /   0")+(v+1),32,4,26.8,v%2?x:g)}h.build(t),f.build(t,"gl_FragColor=vec4(mist(vCol*1.4),1.);"),d.build(t,`
   vec2 tile=st*vec2(1.7,1.5);
   float n=hash(floor(tile)+floor(wp.xz*.08));
   float dots=step(.49,n)*(1.-smoothstep(.26,.42,length(fract(tile)-.5)));
   vec3 tint=mix(vCol,vec3(1.,.38,.14),step(.8,n));
   gl_FragColor=vec4(mist(vec3(.016,.04,.081)+tint*dots*(.5+.25*sin(time*2.+n*28.))),1.);
 `)}var us=156;var iE="#1b3555",Rv="#82faff";var rE="#ff9f3c";function Iv(t){let e=new en,n=new en;for(let i=0;i<4;i++){let r=i*Math.PI/2,s=Math.cos(r),a=Math.sin(r),o=(l,u,h=0)=>new ie(s*(us+h)+a*l,u,a*(us+h)-s*l);e.quad(o(-us,0,-.1),o(us,0,-.1),o(us,13,-.1),o(-us,13,-.1),iE,312,13);for(let l of[.1,1.15,8.5,12.85])n.box(o(-us,l,-.14),o(us,l,-.14),.12,.14,l===8.5?Rv:rE);for(let l=-144;l<=144;l+=12)n.box(o(l,11.86,-.15),o(l+5.9,11.86,-.15),.13,.14,Rv)}e.build(t,`
   vec2 f=abs(fract(st*vec2(.16667,.5))-.5);
   vec3 c=vec3(.017,.041,.087)+vCol*(.12+step(.48,max(f.x,f.y))*.55);
   float y=abs(st.y-5.);float stripes=step(.73,fract((st.x-y*.86)/6.0))*step(y,2.4);
   float energy=exp(-abs(fract(st.x*.024-time*.6)-.5)*7.);
   c+=vec3(.16,.88,.97)*stripes*(.28+energy*.68);
   c+=vec3(1.,.32,.04)*step(.84,fract(st.x*.62+st.y*.62))*step(9.2,st.y)*step(st.y,10.);
   c+=vec3(.16,.74,.92)*.26*exp(-abs(st.y-1.6));
   gl_FragColor=vec4(mist(c),1.);`),n.build(t,"gl_FragColor=vec4(mist(vCol*1.35),1.);")}function Pv(t){let e=[],n=new ie(0,0,1),i=0,r=new $n(2,2);for(let s=0;s<14;s++){let a=new pn({transparent:!0,blending:jn,side:Gt,depthWrite:!1,uniforms:{phase:{value:0},ink:{value:new nt}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform vec3 ink;uniform float phase;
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
    }`}),o=new Kt(r,a);o.renderOrder=10,o.visible=!1,o.frustumCulled=!1,t.add(o),e.push(o)}return{fire(s,a,o){if(!s.spark)return;let l=e[i++%e.length],u=s.impactDir||s.r;l.position.copy(s.spark).addScaledVector(u,.075),l.quaternion.setFromUnitVectors(n,u),l.scale.setScalar(a>80?6.2:a>=30?3.7:1.55),l.duration=a>80?.57:a>=30?.37:.25,l.visible=!0,l.material.uniforms.phase.value=.001,l.material.uniforms.ink.value.copy(o)},update(s){for(let a of e)if(a.visible){let o=a.material.uniforms.phase;o.value+=s/a.duration,o.value>=1&&(a.visible=!1)}},reset(){for(let s of e)s.visible=!1}}}function Lv(t){let e=document.createElement("canvas");e.width=128,e.height=64;let n=e.getContext("2d");n.shadowColor="#ff9633",n.shadowBlur=6,n.fillStyle="#ffdc78";for(let a of[0,1])n.beginPath(),n.moveTo(29,9+16*a),n.lineTo(64,21+16*a),n.lineTo(99,9+16*a),n.lineTo(99,20+16*a),n.lineTo(64,34+16*a),n.lineTo(29,20+16*a),n.fill();let i=new mr(e);i.colorSpace=on;let r=Array.from({length:3},()=>{let a=new Kr(new pr({map:i,depthWrite:!1,transparent:!0}));return a.visible=!1,t.add(a),a.renderOrder=6,a}),s=["#ffffff","#c4ff63","#52fff2"].map(a=>{let o=document.createElement("canvas");o.width=o.height=96;let l=o.getContext("2d");l.lineWidth=7,l.lineJoin="round",l.strokeStyle="#071529",l.fillStyle=a,l.beginPath(),l.moveTo(11,14),l.lineTo(85,14),l.lineTo(48,77),l.closePath(),l.stroke(),l.fill();let u=new mr(o);u.colorSpace=on;let h=new Kr(new pr({map:u,transparent:!0,depthWrite:!1,depthTest:!1}));return h.renderOrder=18,t.add(h),h});return a=>{let o=os(a),l=s[2];if(l.visible=!!o,o){let h=a.overview?u(a.eyeHeight||86):Math.max(1.3,o.p.distanceTo(a.me.p)*.038);l.scale.setScalar(h),l.position.copy(o.p),a.overview?l.position.z-=h:l.position.y+=2.8+h*.65}for(let h=0;h<2;h++){let f=s[h],d=h?a.focus.squad?.runner:a.focus;if(f.visible=!!(a.overview&&d?.alive&&(!h||d!==a.focus&&d.shortcut)),!f.visible)continue;let c=u(a.eyeHeight||86);f.scale.setScalar(c),f.position.copy(d.p),f.position.y+=1,f.position.z-=c*.94}function u(h){return Math.max(2.4,Math.min(18,h*.036))}for(let h=0;h<r.length;h++){let f=r[h],d=a.elites?.[h];if(f.visible=!!(!a.overview&&d?.alive&&d!==a.focus&&d!==o),!f.visible)continue;let c=d.p.distanceTo(a.focus.p),m=Math.min(8,1.65+c*.065);f.position.copy(d.p).addScaledVector(d.u,2.78+m*.16),f.scale.set(m,.5*m,1),f.material.opacity=Math.max(.15,Math.min(1,1.8-c/132))}}}function Dv(t){let e=Pv(t),n=920,i=new Go(new Zo(1),new dr({transparent:!0,blending:jn,depthWrite:!1}),n);i.frustumCulled=!1,i.count=0,i.renderOrder=8,t.add(i);let r=new In,s=new nt,a=new ie(0,0,1),o=new ie,l=[];function u(f,d){let c=d>80,m=f.team?Gn(f.dye):Pi.value;e.fire(f,d,m);for(let g=0;g<d*(c?2:1);g++){let x=Math.random()>.4,p=f.spark?f.spark.clone():f.p.clone().addScaledVector(f.u,.9);c&&!f.spark&&p.addScaledVector(f.f,(Math.random()-.5)*2.85).addScaledVector(f.u,Math.random()-.55);let v=new ie(Math.random()-.5,Math.random()-(c?.38:.05),Math.random()-.5);v.multiplyScalar((c?38:14)*(.25+.75*Math.random())).addScaledVector(f.f,Math.min(4,f.speed*.13)),f.impactDir&&v.addScaledVector(f.impactDir,Math.random()*(c?20:8)),d<26&&v.addScaledVector(f.f,-f.speed*(.22+.48*Math.random()));let _=(.6+Math.random())*(c?1:.4),y=(c?.32:.12)+Math.random()*(c?.68:.22);l.push({p,v,life:y,time:y,paint:Math.random()>.68?new nt(1,.72,.28):m.clone(),size:_,line:x,j:g})}}function h(f){e.update(f),l=l.filter(d=>d.life>0).slice(-n),i.count=l.length;for(let d=0;d<l.length;d++){let c=l[d],m=te(c.life*3,0,1),g=c.time-c.life;c.p.addScaledVector(c.v,f),c.v.y-=f*18,c.v.multiplyScalar(Math.exp(-f*1.25)),c.life-=f,r.position.copy(c.p),c.line?(r.quaternion.setFromUnitVectors(a,o.copy(c.v).normalize()),r.scale.set(.023,.018,.025*c.v.length()+.045)):(r.rotation.set(c.j+g*9,.74*c.j+g*17,c.j),r.scale.set(.086,.048,.155)),r.scale.multiplyScalar(c.size*m),r.updateMatrix(),i.setMatrixAt(d,r.matrix),s.copy(c.paint).lerp(new nt(1,.85,.58),Math.exp(-g*17)).multiplyScalar(m),i.setColorAt(d,s)}l.length&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}return{draw:h,burst:u,reset(){e.reset(),l=[],i.count=0}}}var sE=`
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
 }`;function kv(t,e){let n={neon:e?{value:Gn(Sr[e])}:Pi,headD:{value:0},impactPoint:{value:new ie},ripple:{value:0},force:{value:1},tailD:{value:0},owner:{value:e?0:1}},i=[];for(let r of[0,1,2]){let s=r===0?4:r===1?6:3,a=new Yt,o=new jt(new Float32Array(s*880*3),3),l=new jt(new Float32Array(s*880*2),2),u=[];for(let d=0;d<879;d++)for(let c=0;c<s-1;c++){if(r===1&&c===2)continue;let m=d*s+c,g=m+s;u.push(m,m+1,g,g,m+1,g+1)}a.setIndex(u),a.setAttribute("position",o),a.setAttribute("uv",l);let h=ii(sE,{side:Gt,transparent:!0,depthWrite:!1,forceSinglePass:!0,blending:r?jn:ur},{...n,kind:{value:r}}),f=Hn(t,a,h);f.frustumCulled=!1,f.renderOrder=r===0?4:5,i.push({g:a,pts:o,uv:l,o:f,stride:u.length/879,k:0})}return(r,s,a)=>{n.owner.value=+(s===r),e&&a&&n.neon.value.copy(a);let o=r.trail,l=o.length;for(let f of i)f.o.visible=l>1,f.k=0;if(l<2)return;let u=o[l-1],h=l;n.ripple.value=r.flare?r.flare.remaining:0,n.force.value=r.flare?.power||1,r.flare&&n.impactPoint.value.copy(r.flare.at),n.headD.value=u.d,n.tailD.value=o[0].d;for(let f=0;f<h;f++){let R=function(S,T,I,k){let B=i[S],W=B.k++;y?B.pts.setXYZ(W,d.x+y.x*T+M.x*k,d.y+y.y*T+M.y*k,d.z+y.z*T+M.z*k):B.pts.setXYZ(W,d.x+v*k,d.y+T,d.z+_*k),B.uv.setXY(W,A,I)},d=f===h-1?u:o[f],c=o[Math.max(0,f-1)],m=f>=h-2?u:o[f+1],g=m.x-c.x,x=m.z-c.z,p=Math.hypot(g,x)||1,v=-x/p,_=g/p,y=d.normal,M=y?new ie(g,m.y-c.y,x).cross(y).normalize():null,A=d.d,w=Math.min(d.cap??It,It*qi(n.headD.value-A));R(0,.034,0,-.037),R(0,w,1,-.037),R(0,w,1,.037),R(0,.034,0,.037);for(let S of[0,w])R(1,S-.56,-1,0),R(1,S,0,0),R(1,S+.56,1,0);for(let S of[-1,0,1])R(2,.061,S,S*2.7)}for(let f of i)f.g.setDrawRange(0,(h-1)*f.stride),f.pts.clearUpdateRanges(),f.uv.clearUpdateRanges(),f.pts.addUpdateRange(0,f.k*3),f.uv.addUpdateRange(0,f.k*2),f.pts.needsUpdate=f.uv.needsUpdate=!0}}var Uv="#32eeff",zh="#e1ffff",zv="#ff814b",fo="#080f21",Nh="#2b4965",Ip="if(wp.y>filmY)discard;",aE=`
 uniform sampler2D reflection;uniform vec2 size;
 uniform float activeY; uniform vec3 rim; uniform float veil;
 float stroke(float x,float w){float f=max(fwidth(x)*.63,.0005);return 1.-smoothstep(w-f,w+f,abs(x));}
 float grid(float x,float span,float w){return stroke((fract(x/span+.5)-.5)*span,w);}
 // Distance along the outer wall, continuous round the whole loop and
 // scaled to 3520 so every rim pattern repeats a whole number of times.
 float loopS(vec2 p){
   float H=${_t.toFixed(1)},C=${Ut.toFixed(1)},S=${Sn.toFixed(4)},s;
   if(abs(p.x)>H&&abs(p.y)>H){
     float a=atan(p.x-sign(p.x)*H,sign(p.y)*H-p.y);
     if(a<0.)a+=6.2831853;
     float q=floor(a/1.5707963);
     s=q*S+2.*H+(a-q*1.5707963)*C;
   }else if(abs(p.x)>abs(p.y))s=p.x>0.?S+H+p.y:3.*S+H-p.y;
   else s=p.y>0.?2.*S+H-p.x:H+p.x;
   return mod(s,${hi.toFixed(4)})*(3520./${hi.toFixed(4)});
 }
 void main(){
   ${Ip}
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
      float under=step(box,${Mr.toFixed(1)});
      col*=1.-.32*under;
      col+=violet*(.55*stroke(box-${Mr.toFixed(1)},.1)+.16*exp(-abs(box-${Mr.toFixed(1)})*.5));
      float deck=step(${Hi.inner.toFixed(1)},box)*step(box,${Hi.outer.toFixed(1)});
      col*=1.-.26*deck;
      col+=mint*(.42*stroke(box-${Hi.outer.toFixed(1)},.1)+.42*stroke(box-${Hi.inner.toFixed(1)},.1));
      // Landing zones under the drop shafts, so riders below see where
      // attackers can fall through.
      float zone=0.;
      for(int k=0;k<4;k++){
        vec2 l=k==0?p:k==1?vec2(p.y,-p.x):k==2?-p:vec2(-p.y,p.x);
        vec2 c=vec2(${((rn.x0+rn.x1)/2).toFixed(1)},${(-(rn.near+rn.far)/2).toFixed(1)});
        vec2 hs=vec2(${((rn.x1-rn.x0)/2).toFixed(1)},${((rn.far-rn.near)/2).toFixed(1)});
        vec2 d=abs(l-c)-hs;
        zone=max(zone,1.-smoothstep(0.,1.,length(max(d,0.))+min(max(d.x,d.y),0.)+.5));
        col+=lime*(.6*stroke(max(d.x,d.y),.12)+.2*stroke(max(d.x,d.y)+3.,.06));
      }
      float core=box-${Ns.toFixed(1)};
      zone=max(zone,step(core,0.));
      col+=lime*(.6*stroke(core,.12)+.2*stroke(core+3.,.06));
      col+=lime*zone*(.05+.08*grid(box+lo-time*4.,8.,.6));
      // Diagonal guides through the corners under the ring, towards the court.
      float diag=abs(ax-az)*.70710678;
      col+=lime*deck*step(${Hi.inner.toFixed(1)},lo)*(.45*grid((ax+az)*.70710678-time*6.,14.,.5)*step(diag,14.)+.35*stroke(diag-15.,.07));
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
 }`;function Pp(t,e=0){let n={value:null},i={value:new je},r={value:0},s=ii(aE,{side:Gt},{reflection:n,size:i,activeY:r,rim:{value:new ie(_t,Ut,e?Rt:0)}},"local=surface;","attribute vec3 surface;varying vec3 local;"),a=s.clone();a.uniforms={...s.uniforms,veil:{value:1}},s.uniforms.veil={value:0},Object.assign(a,{transparent:!0,depthWrite:!1});let o=new en,l=new en,u=new _n;t.add(u);for(let c of e?Fn:wn){let v=function(T,I,k=0){if(c.road)return c.point(T,I,k);let B=c.x0+(m?I:T+g),W=c.z0+(m?T+g:I);return new ie(B,c.height(B,W)+k,W)},m=c.axis==="x"||!c.axis&&(c.code==="LINK"||c.code==="CROWN"),g=(m?c.z1-c.z0:c.x1-c.x0)/2,x=m?c.x1-c.x0:c.z1-c.z0;c.road&&(g=Nn,x=c.b-c.a);let p=c.road?Math.ceil(x/(c.axis?2:6)):c.axis?Math.ceil(x):Math.ceil(x/6),_=c.road?3:c.code==="SUB"||c.code==="SINK"?4:Math.max(c.h,c.end)/(e?Ai:13),y=_===3?"#bdff62":_===4?"#ff8b38":_===2?"#c298ff":"#25f6d8",M=[],A=[],w=[],R=[];for(let T=0;T<=p;T++){let I=x*T/p;for(let z of[-1,1])M.push(...v(g*z,I).toArray()),A.push(g*z,I),w.push(_,g,Math.sign(c.end-c.h));if(!T)continue;let k=T*2;if(R.push(k-2,k-1,k,k,k-1,k+1),!_&&!c.solid)continue;let B=x*(T-1)/p,W=e&&!c.road&&_>0,q=z=>_>0&&_<=3&&c.height(v(0,z).x,v(0,z).z)<3.47?-3.5:-.72;for(let z of[-1,1]){let L=(N,Q,re=0)=>v((g+re)*z,N,Q);o.quad(L(B,0),L(I,0),L(I,q(I)),L(B,q(B)),fo),o.quad(L(B,-.69),L(I,-.69),L(I,-1.03,-1),L(B,-1.03,-1),Nh),l.quad(L(B,-.055,.02),L(I,-.055,.02),L(I,-.21,.02),L(B,-.21,.02),y),l.quad(L(B,-.56,.02),L(I,-.56,.02),L(I,-.62,.02),L(B,-.62,.02),zh),T%2===0&&o.box(L(B,-.34,.04),L((B+I)*.5,-.34,.04),.19,.13,Nh),c.axis&&q(I)<-2&&l.box(L(B,-1,.056),L(I,-1,.056),.18,.18,zv)}if(!W){o.quad(v(-g,B,-.75),v(g,B,-.75),v(g,I,-.75),v(-g,I,-.75),fo);for(let z of[-.72,.72]){let L=g*z;o.box(v(L,B,-.81),v(L,I,-.81),.84,.39,Nh),l.box(v(L,B,-1.025),v(L,I,-1.025),.24,.048,y)}T%(c.axis?6:1)===0&&o.box(v(1-g,I,-1.04),v(g-1,I,-1.04),.43,.2,fo)}}if(!c.road&&!c.axis&&_>0)for(let T of[0,x]){let I=T?1:-1,k=(B,W,q=0)=>v(B,T+I*q,W);o.quad(k(-g,0),k(g,0),k(g,-.72),k(-g,-.72),fo),o.quad(k(-g,-.69),k(g,-.69),k(g,-1.03,-1),k(-g,-1.03,-1),Nh),l.quad(k(-g,-.055,.02),k(g,-.055,.02),k(g,-.21,.02),k(-g,-.21,.02),y),l.quad(k(-g,-.56,.02),k(g,-.56,.02),k(g,-.62,.02),k(-g,-.62,.02),zh)}let S=new Yt;for(let[T,I,k]of[["position",M,3],["uv",A,2],["surface",w,3]])S.setAttribute(T,new Ft(I,k));S.setIndex(R),S.computeVertexNormals(),Hn(u,S,e&&!c.road&&_>0?a:s)}if(e)for(let c of Os){let m=c.heightAt(0)<c.heightAt(c.span)?1:-1;for(let g of[-1,1]){let x=g===1?0:c.span,p=c.heightAt(x),v=(M,A,w)=>c.point(x+g*M,A,p+w),_=new ie(c.dx*g,0,c.dz*g),y=new ie(-_.z,0,_.x);for(let M of[-1,1])l.box(v(-2,M*17.4,0),v(-2,M*17.4,6),.3,.3,"#baff43"),l.box(v(-2,M*17.4,6),v(-2,M*11,6),.26,.26,zh);if(g===m){Il(t,{p:v(-3,0,0),f:_,r:y,u:new ie(0,1,0)},c.sign,26,3.15,10.8,"#bcff58");for(let M of[-1,1])for(let A=0;A<6;A++){let w=-6-A*5;l.box(v(w,M*16,.04),v(w-2,M*16,.04),.26,.04,"#baff43")}for(let M=0;M<5;M++){let A=-6-M*7;for(let w of[-1,1])l.box(v(A,0,.045),v(A-2,w*3,.045),.52,.045,"#c1ff63")}}}}let h=new _n,f=new en,d=new en;t.add(h);for(let c=0;c<4;c++){let m=c*ui/4,g=(x,p,v)=>new ie(x*Math.cos(m)-v*Math.sin(m),p,x*Math.sin(m)+v*Math.cos(m));for(let x of[-1,1]){let p=(v,_,y)=>g(v*x,_,y+(e?Bt-156:0));for(let v=0;v<4;v++){let _=54+v*26,y=45+24*Math.sin(v*1.1);o.box(p(_,-4,184),p(_-15,y,167),4.8,6,fo),l.box(p(_,.1,180),p(_-15,y,163),.66,.44,c%2?Uv:"#b386ff");for(let M=0;M<3;M++)l.box(p(_-16,y-M*1.23,163),p(_-14,y-M*1.23,163),.3,.52,zh)}}for(let x=0;x<90;x++){let _=function(A,w,R){return new ie(w*Math.cos(A),R,w*Math.sin(A))},p=x*ui/90,v=p+ui/90,y=86+c*12,M=76+7*c;f.box(_(p,y,M),_(v,y,M),3.7,1.3,fo),d.box(_(p,y,M-.73),_(v,y,M-.73),.41,.2,c%2?Uv:zv)}}return f.build(h),d.build(h,"gl_FragColor=vec4(mist(vCol*1.23),1.);"),o.build(t,Ip+"gl_FragColor=vec4(mist(vCol),1.);"),l.build(t,Ip+"gl_FragColor=vec4(mist(vCol*1.23),1.);"),{rt:n,res:i,active:r,plates:u,crown:h,cutY:Ep,arena:!0,height:0}}function Nv(){let t=new ie,e=new ie,n,i,r,s;function a(o){let l=o.focus||o.me,u=o.time-i,h=n!==l||u<0||u>.25;s=h?l.speed:yr(s,l.speed,9,u);let f=te(o.classic?(s-33)/9:(s-45)/12,0,1),d=f*f*(3-2*f);if(h)t.copy(l.f),e.copy(l.u),r=d;else if(u>0){let c=te((l.speed-36)/21,0,1),m=te((1-t.dot(l.f))*14,0,1);t.lerp(l.f,1-Math.exp(-u*(12+6*c+12*m))).normalize();let g=t.dot(l.f);g<Math.cos(.28)&&(t.addScaledVector(l.f,-g).setLength(Math.sin(.28)),t.addScaledVector(l.f,Math.cos(.28)).normalize()),e.lerp(l.u,1-Math.exp(-u*(7+4*c))).normalize(),r=yr(r,d,6,u)}return n=l,i=o.time,r}return{forward:t,up:e,track:a,get speed(){return s}}}function Fv(t){let e=(p=!0)=>new li(1,1,{depthBuffer:p}),n=new As,i=new Da(-1,1,1,-1,0,1),r=e(),s=e(!1),a=e(!1),o=e(),l=new Kt(new $n(2,2));l.frustumCulled=!1,n.add(l);let u=p=>new pn({vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1,uniforms:{src:{value:r.texture},glow:{value:s.texture},delta:{value:new je},boost:{value:0},hit:{value:0},time:{value:0}},fragmentShader:"varying vec2 v;uniform sampler2D src,glow;uniform vec2 delta;uniform float boost,hit,time; void main(){"+p+"}"}),h=u(`
 vec3 c=vec3(0.);
 for(int i=0;i<4;i++){vec2 p=v+(vec2(float(i/2),float(i%2))-.5)*delta*1.6;
 vec3 k=texture2D(src,p).rgb;c+=k*smoothstep(.72,1.,max(max(k.x,k.y),k.z))*.25;}
 gl_FragColor=vec4(c,1.);`),f=u(`
 vec3 c=texture2D(src,v).rgb*.2;
 for(int i=1;i<=4;i++){float d=float(i)*1.6; c+=(texture2D(src,v+delta*d).rgb+texture2D(src,v-delta*d).rgb)*(.2-.04*float(i));}
 gl_FragColor=vec4(c,1.);`),d=u(`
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
 gl_FragColor=vec4(c,1.);`);function c(p,v,_,y,M){l.material=p,p.uniforms.src.value=_.texture,p.uniforms.delta.value.set(y,M),t.setRenderTarget(v),t.render(n,i)}function m(p,v,_=2){t.setSize(p,v,!1),r.samples!==_&&r.dispose(),r.samples=_,r.setSize(p,v),o.setSize(Math.ceil(p*.4),Math.ceil(v*.4)),s.setSize(Math.ceil(p/3),Math.ceil(v/3)),a.setSize(s.width,s.height)}let g=new ln;function x(p,v,_,y,M,A){if(_){g.copy(v),g.view&&(g.view.offsetY*=-1),g.updateProjectionMatrix(),g.position.y=(_.height||0)*2-g.position.y,g.up.set(-v.up.x,v.up.y,-v.up.z);let w=v.getWorldDirection(new G);w.y*=-1,g.lookAt(g.position.clone().add(w)),_.rt.value=null,_.arena?(_.cutY.value=_.height+.06,_.plates.visible=!1):_.obj.visible=!1,t.setRenderTarget(o),t.render(p,g),_.arena?(_.cutY.value=-2e3,_.plates.visible=!0):_.obj.visible=!0,_.rt.value=o.texture,_.res.value.set(r.width,r.height)}t.setRenderTarget(r),t.render(p,v),c(h,s,r,1/r.width,1/r.height),c(f,a,s,1/s.width,0),c(f,s,a,0,1/s.height);for(let[w,R]of Object.entries({time:y,boost:M,hit:A}))d.uniforms[w].value=R;c(d,null,r,0,0)}return{resize:m,draw:x}}function oE(t){let e=[-1,1].map(n=>{let i=new Yt,r=new jt(new Float32Array(144),3),s=[],a=[];for(let u=0;u<24;u++){s.push(u/23,0,u/23,1);let h=u*2;u&&a.push(h-2,h-1,h,h,h-1,h+1)}i.setAttribute("position",r),i.setAttribute("uv",new Ft(s,2)),i.setIndex(a);let o=ii(`
   uniform float intensity;
   void main(){
    float x=abs(st.y-.5)*2.;
    float core=1.-smoothstep(.0,.16,x);
    float fall=(1.-smoothstep(.32,1.,st.x));
    vec3 col=paint*1.1+vec3(.69,.46,.24)*core;
    gl_FragColor=vec4(col,fall*(.92*core+.75*exp(-x*3.))*(.63+intensity*.36));}
  `,{side:Gt,transparent:!0,depthWrite:!1,blending:jn,forceSinglePass:!0},{intensity:{value:0}}),l=Hn(t,i,o);return l.frustumCulled=!1,(u,h)=>{if(l.visible=u.speed>6&&u.alive,!l.visible)return;o.uniforms.intensity.value=h;let f=Math.cos(u.lean),d=Math.sin(u.lean);for(let c=0;c<24;c++){let m=c/23,g=m*(3.25+h*2.35),x=n*.298*f+1.49*d,p=1.49*f-n*.298*d,v=u.p.clone().addScaledVector(u.r,x+n*g*.058-u.turn*g*g*.016).addScaledVector(u.u,p-.113*g).addScaledVector(u.f,-1.84-g),_=.158+h*.18+m*.16;for(let y=0;y<2;y++){let M=v.clone().addScaledVector(u.u,(y-.5)*_*2).addScaledVector(u.r,(y-.5)*_*n*.78);r.setXYZ(c*2+y,M.x,M.y,M.z)}}r.needsUpdate=!0}});return(n,i)=>e.forEach(r=>r(n,i))}function Ov(t){let e=new ku({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1}),n=new As,i=new ln(54,1,.082,2300),r=Fv(e);function s(){let U=new _n;return n.add(U),U}let a=s(),o=s(),l=s(),u=wv(n),h=Cv(a),f=Rp(a,0);Ev(n);let d=Lv(l),c=new _n,m=new _n;o.add(c,m),Av(c),Iv(c),bv(m);let g=Pp(c),x=Pp(m,1),p=oE(l),v=Sr.map((U,Z)=>({...Rp(l,Z),trail:kv(l,Z)})),_=Dv(l),y=_.burst,M=new ie,A=0,w,R=Nv(),{forward:S,up:T,track:I}=R,k=new bt,B=new ie,W=0,q=0,z=0,L=1,N=0,Q=matchMedia("(pointer: coarse)"),re=!1,ne=!1,pe=0,Ue=1;function ve(){let U=Q.matches,Z=U&&re&&!ne&&N!==2,oe=U?[76e4,43e4,25e5]:[15e5,87e4,25e5],Me=re?Z?1024:1920:Math.max(1,innerWidth),xe=re?Z?576:1080:Math.max(1,innerHeight),be=re?1:Math.min(1.5,devicePixelRatio,Math.sqrt(oe[N]/(Me*xe)))*(N===0?L:1);r.resize(Math.floor(Me*be),Math.floor(xe*be),re?Z?0:2:N===2?4:U||N===1||L<.85?0:2),i.aspect=Me/xe,i.updateProjectionMatrix()}ve(),addEventListener("resize",ve);function ce(U,Z,oe,Me,xe){let be=!U,Je=!be,D=U?.district?x:g,at=re||!!(xe&&U?.program?.cutaway);if(Ap.value=at&&U?U.focus.y+6.5:2e3,D.crown.visible=!at&&!U?.overview,c.visible=!U?.district,m.visible=!!U?.district,a.visible=be,o.visible=!be&&Je,l.visible=!be,Cp.value=Me,Tp.value=Je?1:0,be){let Ae=z+Math.sin(Me*.23)*.091;f.group.rotation.y=Ae;let se=i.aspect<=7/6;i.fov=se?44:32;let Ee=Math.max(.18,Ue-pe),xt=se?Math.max(6,5.24/i.aspect,3.2/Ee):Math.max(5.85,11.27/i.aspect,4.55/Ee);i.position.set(-.83*xt,1.83+.146*Math.sin(Me*.36),.558*xt),i.up.set(0,1,0),i.lookAt(0,1.07,0),i.setViewOffset(innerWidth,innerHeight,se?innerWidth*.033:-innerWidth*.146,innerHeight*(.5-(pe+Ue)/2+(se?0:.022)),innerWidth,innerHeight),kh.value.set(0,0,0),W=0,Uh.value=0}else{i.clearViewOffset();let Ae=!U.overview&&oe===3,se=U.focus||U.me;kh.value.copy(se.p),Uh.value=+se.braking,W=I(U),p(se,W),d(U),se.alive||(se.impact=Math.max(0,se.impact-Z*1.6)),q=Math.max(q-Z*3,se.impact*.63,0),v.forEach(({group:Ge,body:Ye,shadow:P,trail:C,lights:Y},ee)=>{let $=U.bikes[ee];if(!$){Ge.visible=!1,C({trail:[]});return}let K=$.team===0?Pi.value:$.rgb??($.rgb=Gn($.dye));ee&&Ye.material.uniforms.livery.value.copy(K),$.fall&&($.fall.elapsed=($.fall.elapsed||0)+Z);let ze=!!$.fall&&$.fall.elapsed<.68;if(Ge.visible=($.alive||ze)&&!(Ae&&se===$&&!U.intro)&&$.p.distanceToSquared(se.p)<(U.district?805:380)**2,Ge.visible){Ge.position.copy($.p);let ge=$.p.distanceToSquared(se.p);Ye.userData.lod(ge<1?N===1?1:N===2?3:2:ge<484?1:0),Ge.quaternion.setFromRotationMatrix(k.makeBasis($.r,$.u,B.copy($.f).negate())),Ye.material.uniforms.distanceRolled.value=$.roll;let{spill:Le,source:Ne}=Ye.material.uniforms;if($.shine?.owner){let le=$.shine.owner.i;Ne.value.copy($.shine.at),Le.value.copy(U.bikes[le].team===0?Pi.value:Gn(U.bikes[le].dye)).multiplyScalar(1.13-$.shine.d*.25)}else Le.value.setRGB(0,0,0);if(Ye.position.y=.095*(1-Math.cos($.lean))-($.landing||0)*.05,Ye.rotation.z=-$.lean-($.sway||0),Ye.rotation.y=0,ee&&(Ye.material.uniforms.brake.value=+!!$.braking),Ye.rotation.x=te($.vh*.016,-.19,.22),P.position.y=.045-$.h,P.visible=!$.air&&!$.bank,ze){let le=$.fall.elapsed,Se=te(le/.28,0,1),We=Se*1.52+.21*Math.sin(19*le)*Math.exp(-le*3);Ge.position.addScaledVector($.f,Math.min($.speed,37)*(1-Math.exp(-4.2*le))*.16),Ye.position.y=.48*Se+Math.abs(Math.sin(le*18))*.17,Ye.rotation.z=-$.fall.side*We,Ye.rotation.y=$.fall.side*le*1.48,Ye.rotation.x=.1*Math.sin(le*13)}for(let le of Y)le.scale.set($.braking?3:1.6,$.boost?1.35:.69,1)}C($,se,K)}),_.draw(Z);let Ee=te(R.speed/(U.classic?35:53),0,1),xt=Ae?-.68:oe===2?11.2:oe?5.15:7.32+Ee*.54,Re=Ae?1.68:oe===2?9.5:oe?2.08:4.25,et=se.f;if(i.position.copy(se.p).addScaledVector(S,-xt).addScaledVector(T,Re),Je){U.district||(i.position.x=te(i.position.x,-155.7,155.7),i.position.z=te(i.position.z,-155.7,155.7)),D.height=se.deck.height(se.x,se.z),D.active.value=se.deck.axis||se.air||se.bank||N===1||N===0&&L<.85?-100:D.height;for(let Ge of U.district?Fn:wn){if(!Ge.contains(i.position.x,i.position.z))continue;let Ye=Ge.height(i.position.x,i.position.z);Ye>se.y+2.6&&Ye<i.position.y+1.6&&Ge!==se.deck&&(i.position.y=Math.max(se.y+1.5,Ye-1.6))}i.position.y-=.32*se.landing;for(let Ge=1;Ge<=16;Ge++){let Ye=Ge/16,P=se.x+(i.position.x-se.x)*Ye,C=se.z+(i.position.z-se.z)*Ye,Y=!1;for(let ee of U.district?Fn:wn){if(ee===se.deck&&!se.air||!ee.contains(P,C))continue;let $=ee.height(P,C);if(!($<=se.y+1.6)&&$<se.y+1.4+(i.position.y-se.y-1.4)*Ye+1.05){let K=Math.max(.12,(Ge-1)/16);i.position.x=se.x+K*(i.position.x-se.x),i.position.z=se.z+K*(i.position.z-se.z),i.position.y=Math.max(se.y+1.55,Math.min(i.position.y,$-1.24)),Y=!0;break}}if(Y)break}}if(se.bank||se.air&&se.releaseTilt){let Ge=new ie(se.u.x,0,se.u.z);i.position.addScaledVector(Ge,Ae?.25:oe===2?0:oe?-.1:-.55),i.position.y+=Ge.length()*(Ae?.18:oe?1.38:1.75)}if(i.position.y+=(Math.random()-.5)*.1*q,Je&&U.district&&(se.y>=0&&(i.position.y=Math.max(.85,i.position.y)),O0(i.position,Fu(i.position.y)+.65)),i.up.copy(T).lerp(new ie(0,1,0),se.bank?.54:.55).addScaledVector(se.r,se.lean*(Ae?.14:.073)+(se.sway||0)*.24).normalize(),B.copy(se.p).addScaledVector(S,2).addScaledVector(et,4).addScaledVector(T,.36),Ae&&B.copy(i.position).addScaledVector(et,25).addScaledVector(se.r,se.turn*2.7).addScaledVector(T,-1.34),se.bank){let Ge=se.bank,Ye=Ae?25:12,P=Wt(Ge.s+Ge.dir*Ye),C=(1-Ge.dx*P.dx-Ge.dz*P.dz)*Ut;B.addScaledVector(new ie(Ge.dx,0,Ge.dz),C)}if(i.lookAt(B),Je&&U.intro>0){let Ge=U.intro*U.intro*(3-2*U.intro);i.position.lerp(U.district?new ie(330,300,420):new ie(116,102,171),Ge),i.up.lerp(new ie(0,1,0),Ge),B.lerp(new ie(0,12,0),Ge),i.lookAt(B)}i.fov=(Ae?73:oe===2?63:oe?61:56)+Ee*9+W*7+(i.aspect<1?9:0)}if(U?.overview){let Ae=U.focus,se=Ae.x,Ee=Ae.x,xt=Ae.z,Re=Ae.z;for(let P of U.bikes)!P.alive||P.p.distanceToSquared(Ae.p)>400*400||(se=Math.min(se,P.x),Ee=Math.max(Ee,P.x),xt=Math.min(xt,P.z),Re=Math.max(Re,P.z));let et=new ie((se+Ee)/2,Math.max(0,Ae.y*.4),(xt+Re)/2),Ge=te(Math.max((Ee-se+46)/i.aspect,Re-xt+44)*.98,59,Math.min(1540,620/Math.min(1,i.aspect))),Ye=A&&w===Ae?1-Math.exp(-Z*4.8):1;w=Ae,M.lerp(et,Ye),A+=(Ge-A)*Ye,U.eyeHeight=A,i.position.copy(M),i.position.y+=A,i.position.z+=A*.41,i.up.set(0,1,0),i.lookAt(M),i.fov=65,D.active.value=-100}else A=0;xe&&xe(i),i.updateProjectionMatrix(),u.position.copy(i.position),r.draw(n,i,be?h:Je&&D.active.value>-90&&!(U.intro>.01)?D:null,Me,W,U?.focus.impact||0)}return{render:ce,frameGarage(U,Z){pe=U,Ue=Z},film(U,Z=!1){re=U,ne=Z,ve()},track:I,explode:y,reset(){A=0,w=null,_.reset(),q=W=0},orbit(U){z+=U},grade(U){N=U,L=1,ve()},quality(U){N||(L=U,ve())}}}var he=t=>document.getElementById(t),Qe=(t,e)=>{he(t).textContent!==e&&(he(t).textContent=e)};he("bootStatus")||Yp();var xi;try{xi=Ov(he("world"))}catch(t){throw Qe("loading",E("\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F","Enable hardware acceleration in a WebGL 2 browser.")),t}var tt="home",F=null,ds=0,fs=!1,sa=0,mo=0,Or=0,Pl=0,Gv="",Bh="",Wh="",Xh=0,aa=[],lE=he("map").getContext("2d"),ps=["#ff521e","#70ffbc","#ffca32","#efeaff"],cE=E("\u5149\u5899\u6301\u7EED 7 \u79D2\uFF0C\u53CB\u519B\u4E5F\u4F1A\u53D7\u4F24\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u4E09\u5C42\uFF0C\u5728\u8FB9\u6CBF\u6216\u6D1E\u53E3\u817E\u8DC3\u53EF\u98DE\u964D\u622A\u51FB\u3002\u6253\u5F00\u5730\u56FE\uFF08Z\uFF09\u6216\u4FEF\u89C6\uFF08X\uFF09\u81EA\u52A8\u9A7E\u9A76\uFF0C\u5173\u95ED\u5373\u63A5\u7BA1\u3002","Light walls last 7 seconds and can hit teammates. Use green ramps to change levels or jump near an edge to dive. Map (Z) and overhead view (X) engage autopilot until you close them."),Ll=matchMedia("(any-pointer:coarse),(max-width:760px),(max-width:980px) and (max-height:560px)"),uE=new ResizeObserver(()=>{if(he("home").hidden)return;let{top:t,bottom:e}=he("garage").getBoundingClientRect();xi.frameGarage(t/innerHeight,e/innerHeight)});for(let t of["home","garage"])uE.observe(he(t));!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen&&(he("full").hidden=!0);function go(t){let e=Math.floor(t*100),n=i=>String(i).padStart(2,"0");return n(Math.floor(e/6e3))+":"+n(Math.floor(e/100)%60)+"."+n(e%100)}function Ur(){vp(),Ch(fs)}var Nr=cv(go,()=>_o(!1),Np),qh=ev(xi,go,()=>fs),kr=[];function Wv(){if(tt!=="home")return;Ur();let t=co[Pt],e=n=>wp(t,n);qh.open(e(),{restore:e},t.clips,ps[Or],()=>Fr(t,!0))}function Xv(){tt==="result"&&kr.length&&(Ur(),qh.open(F,ms.reel,kr,ps[Or]))}var ms,Wn=!1;function kp(){nr||tt!=="ride"||F.crashView||Nr.visible()||(!Lt&&F.me.alive&&(F.overview=!1),_o(!0),Nr.open(F,ms,!0,ps[Or]))}var zl=Zp(document.querySelectorAll("[data-key]"),()=>["start","ride"].includes(tt)&&!Lt&&F.me.alive&&!F.mapPilot,()=>tt==="ride"&&!F.classic,he("steer")),yo=zl.clear;function _o(t){yo(),av(F,Lt,t),he("hud").classList.toggle("piloting",!!F.mapPilot),he("pilot").hidden=!F.mapPilot,Qe("pilot",Rl(F)),Qe("scope",F.overview?F.mapPilot?E("\u63A5\u7BA1\u9A7E\u9A76","Take over"):E("\u8FD4\u56DE\u9A91\u884C","Ride view"):E("\u6218\u672F\u4FEF\u89C6","Overhead")),he("scope").setAttribute("aria-pressed",String(!!F.overview))}function qv(){tt==="result"&&Nr.open(F,ms,!1,ps[Or])}function Yv(){tt!=="ride"||F.crashView||!Lt&&F.me.alive||(F.directed=!1,rv(F))}var xo=1,nr=!1;function Zv(){return xo||F.program.at()[2]}function $v(){if(tt!=="ride"||F.crashView||!Lt&&F.me.alive)return;let t=F.replay?[0,1,2,4,.5,.25]:[1,2,4,.5];xo=t[(t.indexOf(xo)+1)%t.length]}function Vh(){if(!F.directed)return;let t=F.bikes[F.program.at()[1]];t.alive&&(F.focus=t),F.program.update()}function Jv(){!F?.replay||tt!=="ride"||(F.overview&&Zh(),F.directed=!F.directed,F.directed&&(ds=2),Vh())}function jv(){nr||!F?.replay||tt!=="ride"||(vo(er.seed,!0),gs("ride"),F.intro=0,Dl=0,Qe("count",E("\u5B9A\u4F4D\u4E2D","Seeking")))}var Pt=0,Fh=0,Lt=!1,er=!1,Oh=-1;function tr(t){Pt=t,ey()}function Kv(){Fh=(Fh+1)%3,hs=1,zp=0,kl=.016,xi.grade(Fh),he("gradeValue").textContent=[E("\u81EA\u52A8","Auto"),E("\u6D41\u7545","Fast"),E("\u7CBE\u7EC6","High")][Fh]}function Fr(t=!1,e=!1,n){Wn=e,t===!0&&tr(1),er=t,Lt=!0,vo(n)}function Np(){if(tt!=="ride"||Lt)return;let t=gx(F);t&&(Wh=t+" \xB7 "+{cover:E("\u9644\u8FD1\u961F\u53CB\u62E9\u673A\u63A9\u62A4","Nearby riders can assist"),guide:E("\u8DDF\u968F\u9752\u8272\u6807\u8BB0","Follow the cyan marker"),ignore:E("\u961F\u53CB\u72EC\u7ACB\u884C\u52A8","Squad riding independently")}[F.squadMode],Xh=F.time+1.5,Lr("pass"))}function Qv(){Wn||!["ride","start","pause"].includes(tt)||!Lt||!F||!F.me.alive||(Lt=!1,xo=1,F.focus=F.me,F.overview=!1,_o(!1),he("hud").classList.remove("observing"),he("broadcastBar").hidden=!0,F.me.squad.runner===F.me&&(F.me.shortcut=null,F.me.squad.runner=null),er=!1,F.assisted=!0,he("watching").hidden=!0,he("order").hidden=Pt!==0||F.allies<2||tt!=="ride")}function ey(){Qe("watchMode",Wi[Pt]),Qe("reelTitle",Vr(co[Pt].clips[0].title)),Qe("reelSeed","#"+co[Pt].seed),Qe("track",E("\u6DF1\u7A7A\u67A2\u7EBD / 960 M","Deep Space Nexus / 960 m"));for(let[t,e]of[...he("formats").children].entries())e.setAttribute("aria-pressed",String(t===Pt));Qe("info",[E("4 \u961F \xD7 4 \u4EBA\u3000\xB7\u3000\u5C0F\u5FC3\u961F\u53CB\u7684\u5149\u5899","4 teams of 4  \xB7  Friendly fire on"),E("1 \u5BF9 4\u3000\xB7\u3000\u72EC\u81EA\u7A81\u7834\u8FFD\u51FB\u961F\u7684\u56F4\u5835","1 vs 4  \xB7  Escape the hunters"),E("12 \u4EBA\u6DF7\u6218\u3000\xB7\u3000\u6D3B\u5230\u6700\u540E","12 riders  \xB7  Last rider standing")][Pt])}ps.forEach((t,e)=>{let n=document.createElement("button");n.className="swatch",n.style.setProperty("--ink",t),n.title=[E("\u7194\u6A59","Molten orange"),E("\u8584\u8377","Mint"),E("\u7425\u73C0","Amber"),E("\u51B0\u767D","Ice white")][e],n.setAttribute("aria-label",n.title),n.setAttribute("aria-pressed",String(e===Or)),n.onclick=()=>{Or=e,Pi.value.copy(Gn(t)),document.querySelectorAll(".swatch").forEach((i,r)=>i.setAttribute("aria-pressed",String(r===e))),Lr("ui")},he("paints").append(n)});function gs(t){Nr.close(),yo(),tt=t,he("layer").dataset.screen=t,he("layer").firstElementChild.scrollTop=0,he("copy").scrollTop=0,he("home").hidden=!["home","guide"].includes(t),he("home").inert=t==="guide",he("tools").hidden=t!=="home",he("hud").hidden=!["start","ride","end"].includes(t),he("layer").hidden=!["guide","pause","result"].includes(t),t!=="ride"&&Dr(null)}function Lp(t,e,n){nr||(Wn&&(e==="crash"?t=n.name+E("\u3000\u51FA\u5C40"," is out"):n||(t="")),(!n||!n.i||e==="crash")&&Lr(e),n&&["crash","bump","graze","hit","ceiling"].includes(e)&&xi.explode(n,e==="crash"?140:e==="graze"?21:43),e==="crash"?n.i===0?(Bh=t,aa.push({text:t,at:F.time})):aa.push({text:t,at:F.time}):t&&(Wh=t,Xh=F.time+.82))}function vo(t,e=!1){nr=e,Ur();let n=er===!0,i=!!er&&!n;xo=i?0:1,F=n?hh(!0,Lp,598945,1):i?wp(er,Lp):Qa(!0,Lp,t??1+Math.floor(Math.random()*9999999),Pt,1),F.classic=n,F.broadcast=Wn,i&&(F.program=mv(F,er),F.directed=!0,Vh(),Qe("jumpClip",er===Sp?E("\u770B\u5939\u51FB","Jump to pincer"):E("\u8DF3\u5230\u7CBE\u5F69\u65F6\u523B","Skip to highlight"))),he("autoCam").hidden=he("jumpClip").hidden=!i,Wn&&(F.me.name="APEX"),kr=[],ms=iv(F),he("hud").classList.toggle("observing",Lt),he("watching").disabled=Wn,he("broadcastBar").hidden=!0,he("sign").hidden=!0,he("sign").label=null,he("scope").hidden=!F.district,_o(!1),F.assisted=Lt,Oh=-1,he("watching").hidden=!Lt,he("order").hidden=Pt!==0||Lt,Qe("watching",Wn?E("\u7EAF\u89C2\u6218\u3000/\u3000","Spectating / ")+F.focus.name:(n?E("\u7ECF\u5178\u56DE\u653E 3.0\u3000#","Classic 3.0 #"):E("AI \u89C2\u6218\u3000#","AI match #"))+F.seed+E("\u3000/\u3000T \u63A5\u7BA1"," / T to ride")),Qe("total","/ "+F.bikes.length),er&&(ds=2),xi.reset(),F.intro=1,he("jumpKey").hidden=he("jumpTouch").hidden=!1,he("tier").hidden=he("ready").hidden=!1,gs("start"),sa=2.95,mo=performance.now(),Pl=0,Bh="",Wh="",Xh=0,aa.length=0,Qe("posLabel",E("\u5B58\u6D3B","Alive")),Qe("note",""),Qe("count","3"),nr||Lr("tick"),iy()}function Hh(t,e,n,i){Qe("tag",t),Qe("title",e),he("copy").innerHTML=n,he("resume").firstElementChild.textContent=i,he("again").hidden=tt!=="pause",he("highlights").hidden=tt!=="result",he("review").hidden=tt!=="result",he("back").hidden=tt==="guide",he("back").querySelector("small").textContent=tt==="pause"?"B":"ESC"}function ty(){gs("guide"),Hh(E("\u8F66\u624B\u624B\u518C\u3000/\u30005.0","RIDER MANUAL\u3000/\u30005.0"),E("\u9A7E\u9A76\u6307\u5357","Rider Guide"),Br?`
 <article><b>\u624B\u673A\u9A7E\u9A76</b>\u3000\u7528\u4E00\u6839\u62C7\u6307\u5728\u5DE6\u4E0B\u65B9\u6ED1\u6746\u4E0A\u5DE6\u53F3\u6ED1\u52A8\u3002\u8F7B\u63A8\u5FAE\u8C03\uFF0C\u63A8\u5230\u4E24\u7AEF\u6025\u8F6C\uFF0C\u6ED1\u8FC7\u4E2D\u70B9\u5C31\u80FD\u6362\u5411\uFF0C\u677E\u5F00\u56DE\u6B63\u3002\u8D5B\u8F66\u4F1A\u81EA\u52A8\u5DE1\u822A\u3002\u53F3\u624B\u53EF\u540C\u65F6\u52A0\u901F\u3001\u5239\u8F66\u3001\u817E\u8DC3\u6216\u51B2\u523A\u3002\u70B9\u76F8\u673A\u5207\u6362\u89C6\u89D2\u3002</article>
 <article><b>\u8F66\u961F\u6218 \xB7 Q</b>\u3000\u6309 Q \u6216\u70B9\u5F53\u524D\u6A21\u5F0F\u5FAA\u73AF\u5207\u6362\uFF0C\u672C\u5C40\u6301\u7EED\u751F\u6548\u3002\u9ED8\u8BA4\u300C\u63A9\u62A4\u6211\u300D\uFF0C\u961F\u53CB\u9884\u5224\u4F60\u7684\u8DEF\u7EBF\u5E76\u8BA9\u884C\uFF0C\u53D7\u8FFD\u51FB\u65F6\u7531\u4E00\u540D\u5408\u9002\u7684\u961F\u53CB\u5C1D\u8BD5\u89E3\u56F4\u3002\u300C\u6307\u6325\u6211\u300D\u4F1A\u6807\u8BB0\u961F\u53CB\u6B63\u5728\u8FFD\u8E2A\u7684\u5BF9\u624B\uFF0C\u9752\u8272\u4E09\u89D2\u548C\u96F7\u8FBE\u5149\u5708\u6807\u51FA\u76EE\u6807\uFF0C\u6309\u7BAD\u5934\u548C\u6362\u5C42\u63D0\u793A\u63A5\u8FD1\uFF0C\u4E0D\u753B\u5BFC\u822A\u7EBF\u3002\u300C\u5FFD\u7565\u6211\u300D\u8BA9\u5176\u4F59\u4E09\u4EBA\u72EC\u7ACB\u7EC4\u961F\u3002\u5DF2\u7ECF\u7559\u4E0B\u7684\u53CB\u519B\u5149\u5899\u4ECD\u6709\u4F24\u5BB3\u3002</article>
 <article><b>\u6218\u672F\u6258\u7BA1</b>\u3000\u70B9\u5C0F\u5730\u56FE\uFF08Z\uFF09\u6216\u6218\u672F\u4FEF\u89C6\uFF08X\uFF09\u81EA\u52A8\u9A7E\u9A76\u3002\u5730\u56FE\u4E2D\u53EF\u70B9\u8F66\u624B\u67E5\u770B\u914D\u5408\uFF0C\u4E5F\u80FD\u5207\u6362\u8F66\u961F\u6A21\u5F0F\u3002\u65E0\u961F\u53CB\u6216\u9009\u62E9\u300C\u5FFD\u7565\u6211\u300D\u65F6\u72EC\u7ACB\u9A7E\u9A76\u3002\u70B9\u300C\u63A5\u7BA1\u9A7E\u9A76\u300D\u6216\u518D\u6309\u539F\u952E\u8FD4\u56DE\u3002\u5F00\u56FE\u671F\u95F4\u4ECD\u4F1A\u51FA\u5C40\u3002</article>
 <article><b>\u5149\u5899\u751F\u5B58</b>\u3000\u540C\u8272\u4E3A\u961F\u53CB\uFF0C\u53CB\u519B\u5149\u5899\u540C\u6837\u81F4\u547D\u3002\u6BCF\u6BB5\u5899\u4FDD\u7559 ${Ln} \u79D2\uFF0C\u51FA\u5C40\u540E\u4ECD\u7136\u6709\u6548\u3002\u6D45\u89D2\u53EF\u6ED1\u5F00\uFF0C\u6B63\u649E\u5916\u5899\u6216\u9AD8\u901F\u649E\u5165\u5149\u5899\u4F1A\u51FA\u5C40\u3002\u6309\u7A7A\u683C\u8DC3\u5347\uFF0C\u9760\u8FD1\u9AD8\u53F0\u8FB9\u6CBF\u6309\u7A7A\u683C\u98DE\u964D\u3002\u6D88\u8017 32% \u80FD\u91CF\uFF0C\u51B7\u5374 6 \u79D2\u3002</article>
 <article><b>\u63A7\u901F</b>\u3000\u751F\u5B58\u6A21\u5F0F\u4E0B\uFF0C\u677E\u6CB9\u95E8\u4EE5 130 km/h \u5DE1\u822A\u3002\u6309\u4F4F W \u63D0\u5230 162\uFF0C\u51B2\u523A\u6700\u9AD8 205\u3002\u5165\u5F2F\u70B9\u5239 S \u6536\u7D27\u8F6C\u5F2F\uFF0C\u6309\u4F4F\u964D\u81F3 90\u3002\u5239\u8F66\u4F18\u5148\u4E8E\u51B2\u523A\u3002</article>
 <article><b>\u6DF1\u7A7A\u67A2\u7EBD</b>\u3000${2*Bt} \xD7 ${2*Bt} \u7C73\u7684\u4E09\u5C42\u7ACB\u4F53\u7ADE\u6280\u573A\uFF1A\u5730\u9762\u300116 \u7C73\u4E2D\u5C42\u300132 \u7C73\u9876\u5C42\u3002\u6240\u6709\u8F66\u961F\u548C\u8F66\u624B\u90FD\u4ECE\u5730\u9762\u51FA\u53D1\uFF0C\u5404\u81EA\u7AD9\u5728\u573A\u5730\u56DB\u5468\u4E0D\u540C\u7684\u4F4D\u7F6E\u3002\u4E2D\u5C42\u662F\u4E00\u5708\u5BBD 114 \u7C73\u7684\u73AF\u5F62\u5E73\u53F0\uFF0C\u9876\u5C42\u738B\u5EA7\u60AC\u5728\u4E2D\u592E\u5185\u5EAD\u4E0A\u7A7A\uFF0C\u4E24\u5C42\u90FD\u662F\u534A\u900F\u660E\u7684\u7F51\u683C\u73BB\u7483\uFF0C\u4E0A\u4E0B\u5C42\u7684\u8F66\u548C\u5149\u5899\u4E92\u76F8\u770B\u5F97\u89C1\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u5404\u5C42\uFF1A\u5916\u5708\u5730\u9762\u767B\u4E0A\u4E2D\u5C42\uFF0C\u4E2D\u5C42\u5F15\u6865\u767B\u4E0A\u738B\u5EA7\uFF0C\u5185\u5EAD\u5761\u5728\u4E2D\u5C42\u4E0E\u5185\u5EAD\u5730\u9762\u4E4B\u95F4\u5F80\u8FD4\u3002\u4E2D\u5C42\u6BCF\u8FB9\u548C\u738B\u5EA7\u4E2D\u592E\u5404\u6709\u4E00\u4E2A\u6D1E\u53E3\uFF0C\u5730\u9762\u4E0A\u7684\u9EC4\u7EFF\u8272\u65B9\u6846\u6807\u51FA\u843D\u70B9\uFF1B\u4EFB\u4F55\u8FB9\u6CBF\u548C\u6D1E\u53E3\u90FD\u80FD\u76F4\u63A5\u843D\u4E0B\uFF0C\u9760\u8FD1\u65F6\u6309\u7A7A\u683C\u98DE\u964D\uFF0C\u4ECE\u9AD8\u5904\u622A\u51FB\u4E0B\u65B9\u7684\u5BF9\u624B\u3002\u5916\u5708\u5F27\u5F62\u5899\u53EF\u4EE5\u8D34\u58C1\uFF1A\u65F6\u901F\u8FBE\u5230 144 km/h \u540E\u659C\u5207\u5916\u6CBF\uFF0C\u5411\u573A\u5185\u8F6C\u5411\u79BB\u5899\uFF0C\u6216\u6309\u7A7A\u683C\u8E6C\u79BB\u3002\u6309 X \u5207\u6362\u6218\u672F\u4FEF\u89C6\u3002</article>
 <article><b>\u78B0\u649E</b>\u3000\u91D1\u6807\u4E3A\u968F\u673A\u7CBE\u82F1\u8F66\u624B\u3002\u4FA7\u649E\u4F1A\u6270\u52A8\u91CD\u5FC3\uFF0C\u677E\u5F00\u65B9\u5411\u952E\u8BA9\u8F66\u8EAB\u56DE\u7A33\u3002\u731B\u70C8\u6216\u8FDE\u7EED\u649E\u8F66\u80FD\u4F7F\u53CC\u65B9\u6454\u5012\u51FA\u5C40\u3002</article>
 <article>\u80FD\u91CF\u81EA\u7136\u6062\u590D\uFF0C\u4FA7\u64E6\u4E0D\u56DE\u80FD\u3002\u8F66\u961F\u4F1A\u5206\u5934\u76EF\u9632\u6216\u96C6\u4E2D\u56F4\u5835\u3002\u4E09\u4EBA\u56F4\u5835\u65F6\uFF0C\u4E00\u4EBA\u8D34\u8EAB\u3001\u4E00\u4EBA\u6A2A\u5207\u3001\u4E00\u4EBA\u9884\u5224\u8DF3\u8DC3\u548C\u843D\u70B9\u3002\u5BF9\u624B\u65E0\u6CD5\u8D77\u8DF3\u65F6\uFF0C\u7B2C\u4E09\u4EBA\u4F1A\u5C01\u4F4F\u4FA7\u8DEF\u3002O \u5F00\u5C40\u7EAF\u89C2\u6218\uFF0CV \u89C2\u6218\u53EF\u7528 T \u63A5\u7BA1\u3002\u89C2\u6218\u6309 Z \u6253\u5F00\u6218\u672F\u677F\uFF0CN \u5207\u6362\u8F66\u624B\uFF0C\u8D5B\u540E\u6309 L \u56DE\u770B\u5149\u5899\u6216\u67E5\u770B\u5168\u7A0B\u8DEF\u7EBF\uFF0C\u6309 H \u56DE\u770B\u7CBE\u5F69\u7247\u6BB5\u5E76\u5BFC\u51FA MP4\u3002C \u53EF\u5207\u81F3\u5934\u76D4\u89C6\u89D2\u3002\u9996\u9875\u9009\u597D\u8D5B\u5236\u540E\uFF0C\u6253\u5F00\u300C\u89C2\u6218\u4E0E\u56DE\u653E\u300D\uFF0C\u70B9\u300C\u7CBE\u5F69\u56DE\u653E\u300D\u770B\u672C\u6A21\u5F0F\u7CBE\u9009\uFF0C\u70B9\u300C\u89C2\u770B\u5168\u5C40\u300D\u8DDF\u968F\u5BFC\u64AD\uFF0C\u6309 J \u8DF3\u5230\u7CBE\u5F69\u65F6\u523B\u3002\u56DE\u770B\u6CBF\u7528\u5F55\u5236\u65F6\u89C4\u5219\u3002</article>
 <div class="row">\u8F66\u5E93\u5207\u6362\u8D5B\u5236\u3000\uFF0F\u3000\u5F00\u5C40<strong>\u2190 \u2192\u3000/\u3000Enter</strong></div>
 <div class="row">\u8F6C\u5411\u3000\uFF0F\u3000\u52A0\u901F\u3000\uFF0F\u3000\u5239\u8F66<strong>A D\u3000/\u3000W\u3000/\u3000S</strong></div>
 <div class="row">\u817E\u8DC3\u3000\uFF0F\u3000\u51B2\u523A\u3000\uFF0F\u3000\u5207\u6362\u89C6\u89D2<strong>\u7A7A\u683C\u3000/\u3000Shift\u3000/\u3000C</strong></div>
 <div class="row">\u63A9\u62A4\u6211 \uFF0F \u6307\u6325\u6211 \uFF0F \u5FFD\u7565\u6211<strong>Q</strong></div>
 <div class="row">\u6682\u505C\u3000\uFF0F\u3000\u91CD\u5F00\u3000\uFF0F\u3000\u58F0\u97F3<strong>Esc\u3000/\u3000R\u3000/\u3000M</strong></div>`:`
 <article><b>Touch controls</b> Slide one thumb along the lower left steering pad. Move a little for a gentle turn, press either end for a tight turn, or slide across to reverse. Release to straighten. The bike cruises automatically. Use your other thumb for gas, brake, jump or boost. Tap the camera to change view.</article>
 <article><b>Team Battle \xB7 Q</b> Press Q or tap the current mode to cycle. You start in Cover Me. Teammates try to leave your line clear and one nearby rider can intercept a pursuer. In Guide Me, follow the cyan marker and radar ring to an opponent a teammate is tracking. Arrows and level cues replace a route line. In Ignore Me, the other three ride as a squad of their own. Your choice lasts until you switch or restart.</article>
 <article><b>Autopilot</b> Open the map (Z) or overhead view (X) to hand over control. Select riders to see assignments. Autopilot rides independently in Ignore Me or with no teammates left. Choose Take over or press the same key again to return. You can still be eliminated.</article>
 <article><b>Light walls</b> Matching colors are teammates. All walls are lethal, even your own. They last ${Ln} seconds, even after a crash. Glancing hits can slide off. Press Space to jump or dive near an edge. Each jump costs 32% energy and takes 6 seconds to recharge.</article>
 <article><b>Speed</b> Cruise at 130 km/h. Hold W for 162 or boost up to 205. Tap S to tighten a turn or hold it to slow to 90. Braking overrides boost.</article>
 <article><b>Deep Space Nexus</b> The arena spans ${2*Bt} \xD7 ${2*Bt} m. Everyone starts at ground level. Green ramps connect the outer floor to the 114 m wide terrace at 16 m, the terrace to the central crown at 32 m, and the terrace to the inner court. Both decks are transparent. Green frames mark the shafts below. Drop through an opening or dive off an edge to intercept riders below. Approach the curved outer wall at an angle at 144 km/h or faster to ride it. Steer inward or jump to detach.</article>
 <article><b>Collisions</b> Gold marks identify elite riders. Release steering to recover after a side hit. Heavy or repeated impacts can take both riders out. Energy regenerates over time. Grazing a wall gives no energy.</article>
 <article><b>Squads and replays</b> Riders can split up or surround a target. One shadows, another cuts across, and a third covers the landing or closes a side lane. Press O to spectate, or V to watch with the option to take over with T. Z opens tactics and N switches riders. After a match, L shows the walls and full tracks. H opens highlights and MP4 export. In the garage, choose a mode, then select Highlights under Watch &amp; Replays. Choose Full match for directed playback and J to skip ahead. Replays use the original rules.</article>
 <div class="row">Change mode / Start<strong>\u2190 \u2192 / Enter</strong></div>
 <div class="row">Steer / Gas / Brake<strong>A D / W / S</strong></div>
 <div class="row">Jump / Boost / Camera<strong>Space / Shift / C</strong></div>
 <div class="row">Cover Me / Guide Me / Ignore Me<strong>Q</strong></div>
 <div class="row">Pause / Restart / Sound<strong>Esc / R / M</strong></div>`,E("\u8FD4\u56DE\u8F66\u5E93","Garage"))}function Yh(){["ride","start"].includes(tt)&&(Gv=tt,gs("pause"),Hh(E("\u6682\u505C\u83DC\u5355","SESSION PAUSED"),E("\u6BD4\u8D5B\u6682\u505C","Paused"),`<article>${(F.district?E("\u6DF1\u7A7A\u67A2\u7EBD","Deep Space Nexus"):E("\u7ECF\u5178\u56DE\u653E","Classic replay"))+E("\u3000 /\u3000\u5269\u4F59 "," / ")+F.left+E(" \u8F86"," left")}\u3000 \xB7\u3000${go(F.time)}</article>
 <article>${Lt?(Wn?E("\u7EAF\u89C2\u6218\uFF0C\u5168\u573A\u7531 AI \u9A7E\u9A76\u3002","All riders are AI-controlled. "):E("AI \u89C2\u6218\uFF0C\u6309 T \u63A5\u7BA1\u539F\u8F66\u624B\u3002","Press T to take over your bike. "))+E("\u6309 Z \u663E\u793A\u5B9E\u65F6\u6218\u672F\uFF0CN \u5207\u6362\u8F66\u624B\uFF0CC \u5207\u6362\u89C6\u89D2\u3002","Z opens tactics, N switches riders and C changes the camera."):F.classic?E("\u7ECF\u5178 3.0 \u56DE\u653E\u4FDD\u7559\u539F\u59CB\u573A\u5730\u4E0E 13 \u79D2\u5149\u5899\u3002","Classic 3.0 retains the original arena and 13-second walls."):cE}</article>
 <div class="row">${E("\u58F0\u97F3","Sound")} <button id="sMute">${fs?E("\u5173\u95ED","Off"):E("\u5F00\u542F","On")}\u3000 [ M ]</button></div><div class="row">${E("\u89C6\u89D2","Camera")} <button id="sCam">${[E("\u8FFD\u8F66","Chase"),E("\u8FD1\u8DDD","Close"),E("\u9AD8\u4F4D","High"),E("\u5934\u76D4","Helmet")][ds]}\u3000 [ C ]</button></div>`,E("\u7EE7\u7EED\u6BD4\u8D5B","Resume")),he("sMute").onclick=Fp,he("sCam").onclick=Op)}function Fp(){fs=!fs,Ur(),Ch(fs),he("wave").setAttribute("d",fs?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14"),he("sMute")&&Qe("sMute",(fs?E("\u5173\u95ED","Off"):E("\u5F00\u542F","On"))+"\u3000 [ M ]")}function Op(){F&&(F.directed=!1),F?.overview&&Zh(),ds=(ds+1)%4,he("sCam")&&Qe("sCam",[E("\u8FFD\u8F66","Chase"),E("\u8FD1\u8DDD","Close"),E("\u9AD8\u4F4D","High"),E("\u5934\u76D4","Helmet")][ds]+"\u3000 [ C ]")}function hE(){gs("result"),kr=ms.reel.clips(),he("highlights").disabled=!kr.length,he("highlights").firstElementChild.textContent=kr.length?E("\u7CBE\u5F69\u56DE\u653E\u3000\xB7\u3000","Highlights \xB7 ")+Vl(kr.length):E("\u672C\u5C40\u6682\u65E0\u7CBE\u5F69\u7247\u6BB5","No highlights this match"),he("highlights").lastElementChild.hidden=!kr.length;let t=!Wn&&F.rank===1&&F.allies>0;t&&Lr("win");let e=(s,a)=>'<div class="row">'+s+"<strong>"+a+"</strong></div>",n=0,i=!1;try{let s="rift.1.wins."+Pt;n=+localStorage.getItem(s),!F.assisted&&t&&(n=n+1,localStorage.setItem(s,String(n)),i=!0)}catch{n=0}if(Wn){let s=F.bikes.find(o=>o.alive),a=s?Pt===0?[E("A \u961F","Team A"),E("B \u961F","Team B"),E("C \u961F","Team C"),E("D \u961F","Team D")][s.team]:Pt===1?s.team?E("\u8FFD\u51FB\u961F","Hunters"):E("\u72EC\u884C\u8F66\u624B","Solo rider"):s.name:"";Hh(Wi[Pt]+E("   /   \u7EAF\u89C2\u6218"," / Spectator"),s?a+E("\u83B7\u80DC",Pt===1&&s.team?" win":" wins"):E("\u5168\u5458\u51FA\u5C40","No survivors"),e(E("\u6BD4\u8D5B\u65F6\u957F","Duration"),go(F.time))+e(E("\u5B58\u6D3B\u8F66\u624B","Riders left"),F.left+" / "+F.bikes.length)+e(E("\u5BF9\u5C40\u7F16\u53F7","Match"),"#"+F.seed),F.replay?E("\u91CD\u770B\u672C\u5C40","Replay match"):E("\u518D\u770B\u4E00\u5C40","Watch another"));return}let r=e(E("\u4E2A\u4EBA\u5B58\u6D3B","Survival time"),go(F.me.deadAt??F.time))+e(Pt===0?E("\u5168\u961F\u5C01\u9501","Team eliminations"):E("\u5C01\u9501\u5BF9\u624B","Eliminations"),F.me.squad.reduce((s,a)=>s+a.kills,0))+e(E("\u5BF9\u5C40\u7F16\u53F7","Match"),"#"+F.seed)+(n?e(E("\u7D2F\u8BA1\u80DC\u573A","Total wins"),n):"");Hh((F.classic?E("\u7ECF\u5178 3.0","Classic 3.0"):Wi[Pt])+"   /   "+(Lt?E("AI \u89C2\u6218","AI match"):E("\u751F\u5B58\u8D5B","SURVIVAL")),t?Pt===0?E("\u8F66\u961F\u80DC\u5229","Team victory"):E("\u6700\u540E\u751F\u8FD8","Last rider"):F.left?Pt===1?E("\u7A81\u56F4\u5931\u8D25","Caught"):(Pt===0?E("\u8F66\u961F","Team "):"")+E("\u7B2C "+F.rank+" \u540D","Rank #"+F.rank):E("\u5168\u5458\u51FA\u5C40","No survivors"),(Bh?"<article>"+Bh+"</article>":"")+r,Lt?E("\u518D\u6B21\u89C2\u6218","Watch again"):E("\u518D\u6765\u4E00\u5C40","Play again"))}function Gh(){nr=!1,Wn=Lt=er=!1,kr=[],ms=null,he("watching").hidden=!0,ds=0,gs("home"),F=null,xi.reset()}function Up(){tt==="pause"?(gs(Gv),mo=performance.now(),Ur()):tt==="guide"?Gh():["home","result"].includes(tt)&&vo()}function ny(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>he("full").hidden=!0):document.documentElement.webkitRequestFullscreen?.()}var zr=he("broadcast");zr.onclick=t=>{if(t.target!==zr)return;let{left:e,right:n,top:i,bottom:r}=zr.getBoundingClientRect();(t.clientX<e||t.clientX>n||t.clientY<i||t.clientY>r)&&zr.close()};for(let[t,e]of Object.entries({start:vo,hold:Yh,order:Np,spectate:()=>zr.showModal(),dismiss:()=>zr.close(),observe:()=>Fr(!1,!0),intel:kp,switchCam:Yv,rate:$v,autoCam:Jv,jumpClip:jv,highlights:Xv,review:qv,scope:Zh,liveMap:kp,angle:Op,grade:Kv,watch:()=>Fr(),featured:()=>Fr(!0),spotlight:Wv,watching:Qv,squad:()=>tr(0),hunt:()=>tr(1),solo:()=>tr(2),resume:Up,help:ty,again:vo,back:Gh,audio:Fp,full:ny}))he(t).onclick=()=>{zr.open&&t!=="dismiss"&&zr.close(),e(),he(t).blur()};var Ul=null;he("garage").onpointerdown=t=>{Ul=t.clientX,t.currentTarget.setPointerCapture(t.pointerId)};he("garage").onpointermove=t=>{Ul!==null&&(xi.orbit((t.clientX-Ul)*.009),Ul=t.clientX)};he("garage").onlostpointercapture=()=>Ul=null;he("touch").oncontextmenu=t=>t.preventDefault();addEventListener("orientationchange",yo);matchMedia("(orientation: portrait)").addEventListener("change",yo);Ll.addEventListener("change",yo);addEventListener("keydown",t=>{let e=t.code;if(!(t.metaKey||t.altKey||t.ctrlKey)){if(zr.open){!t.repeat&&(e==="KeyO"||e==="KeyV")&&he(e==="KeyO"?"observe":"watch").click();return}if(!(qh.visible()||Nr.key(t))){if(e==="KeyH"&&tt==="result"){Xv();return}(e==="Enter"||e==="Space"&&tt==="home")&&document.activeElement?.tagName==="BUTTON"&&document.activeElement.matches(":focus-visible")&&!document.activeElement.closest("[hidden]")||((e.startsWith("Arrow")||["Space","Enter","Escape"].includes(e))&&t.preventDefault(),!t.repeat&&(zl.down(e),e==="KeyZ"&&kp(),e==="KeyL"&&qv(),e==="KeyN"&&Yv(),e==="KeyY"&&$v(),e==="KeyD"&&Jv(),e==="KeyJ"&&jv(),e==="KeyO"&&tt==="home"&&Fr(!1,!0),e==="KeyT"&&Qv(),e==="KeyQ"&&Np(),e==="KeyX"&&Zh(),e==="KeyV"&&tt==="home"&&Fr(),e==="KeyG"&&Kv(),e==="KeyM"&&Fp(),e==="KeyF"&&ny(),e==="KeyC"&&Op(),e==="Enter"&&Up(),e==="KeyR"&&["pause","ride","result","end","start"].includes(tt)&&vo(),e==="KeyB"&&tt==="pause"&&Gh(),(e==="Escape"||e==="KeyP")&&(tt==="pause"?Up():["guide","result"].includes(tt)?Gh():Yh()),tt==="home"&&(["KeyA","ArrowLeft"].includes(e)&&tr((Pt+2)%3),["KeyD","ArrowRight"].includes(e)&&tr((Pt+1)%3),e==="KeyH"&&ty())))}}});addEventListener("keyup",t=>zl.up(t.code));addEventListener("blur",()=>{yo(),Yh()});document.addEventListener("visibilitychange",()=>{document.hidden&&Yh(),mo=performance.now()});function fE(){let t=lE,e=176/(F.district?Bt:156);t.clearRect(0,0,430,430),t.lineJoin="round",t.lineCap="round";{if(t.fillStyle="#06132291",t.beginPath(),t.roundRect(39,39,352,352,F.district?Ut*e:0),t.fill(),t.strokeStyle="#ffcb9c",t.lineWidth=3,t.stroke(),F.district){t.strokeStyle="#42ebff99";let i=Rt*e;t.beginPath(),t.roundRect(39+i,39+i,352-2*i,352-2*i,Ut*e-i),t.lineWidth=2,t.stroke()}for(let i of F.district?Fn:wn.slice(1)){if(i.code==="BASE"||i.road)continue;let r=Math.abs(i.height(F.focus.x,F.focus.z)-F.focus.y)<4;t.fillStyle=F.district?i.h>20?"#b18fff66":"#28e9c94a":i.axis?"#ffb9797a":Math.max(i.h,i.end)>15?"#b18fff51":"#28cfe942",t.strokeStyle=r?"#e7fcffcc":F.district?"#7dffe066":"#79e5ff55",t.lineWidth=1.5;let s=[215+i.x0*e,215+i.z0*e,(i.x1-i.x0)*e,(i.z1-i.z0)*e];t.fillRect(...s),t.strokeRect(...s)}if(F.district){t.lineWidth=1.6,t.strokeStyle="#7dbcde88",t.beginPath();let i=60*e;t.roundRect(39+i,39+i,352-2*i,352-2*i,(Ut-60)*e),t.stroke();for(let r of Os){t.beginPath();for(let[a,o]of[[0,-Nn],[r.span,-Nn],[r.span,Nn],[0,Nn]]){let l=r.point(a,o);t.lineTo(215+l.x*e,215+l.z*e)}t.closePath();let s=r===F.focus.deck.road||r===F.focus.squad.runner?.shortcut?.road;t.fillStyle=s?"#c3ff586e":"#c3ff5825",t.strokeStyle=s?"#d7ff71":"#cdff7788",t.fill(),t.stroke()}}}let n=Lt||!F.me.alive?F.focus.target:os(F);for(let i=F.bikes.length-1;i>=0;i--){let r=F.bikes[i],s=r.team?r.dye:ps[Or],a=215+r.x*e,o=215+r.z*e;{t.globalAlpha=Math.abs(r.y-F.focus.y)>5?.4:1,t.strokeStyle=s;for(let l of[!1,!0]){t.globalAlpha=l?.98:.19,t.lineWidth=l?4:2,t.beginPath();let u=!1;for(let h of r.trail)Math.abs(h.y-F.focus.y)<4===l?(t[u?"lineTo":"moveTo"](215+h.x*e,215+h.z*e),u=!0):u=!1;t.stroke()}t.globalAlpha=Math.abs(r.y-F.focus.y)>5?.52:1}if(!r.alive){t.globalAlpha=1;continue}r.elite&&(t.strokeStyle="#ffdc6b",t.lineWidth=3.6,t.beginPath(),t.moveTo(a,o-16),t.lineTo(a+15,o),t.lineTo(a,o+16),t.lineTo(a-15,o),t.closePath(),t.stroke()),t.save(),t.translate(a,o),t.rotate(Math.atan2(r.f.x,-r.f.z)),t.beginPath(),i!==F.focus.i?t.arc(0,0,8,0,Math.PI*2):(t.moveTo(0,-18),t.lineTo(13,14),t.lineTo(0,9),t.lineTo(-13,14),t.closePath()),t.lineWidth=i?3:4,t.fillStyle=s,t.strokeStyle=i?"#0c1327":"white",t.fill(),t.stroke(),t.restore(),t.globalAlpha=1}Pt===0&&n?.alive&&(t.beginPath(),t.arc(215+n.x*e,215+n.z*e,20+3*Math.sin(F.time*7),0,Math.PI*2),t.strokeStyle="#061222",t.lineWidth=9,t.stroke(),t.strokeStyle=Lt||!F.me.alive?"#fff4c6":"#52fff2",t.lineWidth=5,t.stroke())}function Zh(){!F?.district||F.crashView||!["start","ride","pause"].includes(tt)||(F.directed=!1,F.overview=!F.overview,_o(!1))}function dE(t){let e=he("sign"),n="",i=os(F);if(i){let{direction:s,cue:a,metres:o}=bg(t,i);n=[i.name,o+E(" \u7C73"," m"),s,a].filter(Boolean).join(" \xB7 ")}else if(!t.bank&&t.alive){if(t.deck.road&&!t.air){let s=t.deck.road,a=s.s(t.x,t.z),o=t.f.x*s.dx+t.f.z*s.dz>0?s.span-a:a;n=s.label+E("\u3000 /\u3000 \u51FA\u53E3 "," / Exit ")+Math.max(0,Math.round(o))+" M"}else if(!t.air&&t.y>=-.01){let s=165;for(let a of Gi){let o=a.x-t.x,l=a.z-t.z,u=o*t.f.x+l*t.f.z,h=o*t.r.x+l*t.r.z;u>24&&u<s&&Math.abs(h)<85&&u>Math.abs(h)*.65&&t.f.x*a.fx+t.f.z*a.fz>.38&&(s=u,n=(h<-9?E("\u2196\u3000\u5DE6\u5207","\u2196 Bear left"):h>9?E("\u53F3\u5207\u3000\u2197","Bear right \u2197"):E("\u2191\u3000\u76F4\u4E0A","\u2191 Straight"))+"\u3000 /\u3000 "+a.road.label+"\u3000 "+Math.round(Math.hypot(o,l))+" M")}}}let r=t.squad.runner;if(!n&&r?.alive&&r.shortcut&&r!==t&&Pt!==2){let s=r.shortcut;n=r.name+(s.arrived?E("\u3000\u524D\u65B9\u62E6\u622A\u3000"," intercepting "):E("\u3000\u659C\u6865\u8FC2\u56DE\u3000"," flanking "))+s.enemy.name}if(e.hidden===!!n&&(e.hidden=!n),n){let s=i?"mark":"chord";e.dataset.kind!==s&&(e.dataset.kind=s,e.label=null,e.replaceChildren(document.createElement("b"))),e.firstChild.textContent!==n&&(e.firstChild.textContent=n)}}function iy(){F.crashView&&F.mapPilot&&(F.overview=!1,Nr.close()),he("destroyed").hidden=!F.crashView,he("scope").disabled=!!F.crashView,F.mapPilot&&(!F.me.alive||F.over)&&_o(!1),F.mapPilot&&Qe("pilot",Rl(F)),he("liveMap").disabled=tt!=="ride"||nr||!!F.crashView;let t=F.focus,e=F.elites?.filter(s=>s.alive).map(s=>s.name).join("\u3000");Qe("elite",e?E("\u7CBE\u82F1\u3000","Elite  ")+e:"");let n=t.alive&&(t.stress>.28||Math.abs(t.sway||0)>.19);he("recovery").classList.toggle("onRail",!!t.bank&&!n),he("recovery").hidden=!n&&!t.bank,(n||t.bank)&&Qe("recovery",n?E("\u5E73\u8861\u3000","Balance  ")+Math.round(Math.max(0,1-t.stress)*100)+"%":(t.bank.bend?E("\u8D34\u58C1\u8FC7\u5F2F","Banked turn"):E("\u8D34\u58C1\u884C\u9A76","Wall ride"))+(Ll.matches?E("\u3000/\u3000\u817E\u8DC3\u8E6C\u79BB"," / Jump off"):E("\u3000/\u3000\u7A7A\u683C \u8E6C\u79BB"," / Space to jump off")));let i=F.left===2&&F.teams===2&&t.alive&&!F.classic;if(i){let s=F.bikes.find(a=>a.alive&&a!==t);Qe("status",E("\u6700\u7EC8\u5BF9\u51B3\u3000/\u3000","Duel / ")+s.name+"\u3000"+Math.round(t.p.distanceTo(s.p))+" M")}else if(Pt===0){let s=F.squads.map((a,o)=>'<span style="color:'+(o?a[0].dye:ps[Or])+'">'+(Wn?[E("A \u961F","Team A"),E("B \u961F","Team B"),E("C \u961F","Team C"),E("D \u961F","Team D")]:[E("\u6211\u65B9","Us"),E("\u9752\u961F","Cyan"),E("\u73AB\u961F","Rose"),E("\u7D2B\u961F","Violet")])[o]+" "+a.filter(l=>l.alive).length+"</span>").join("");(he("status").standings!==s||!he("status").firstElementChild)&&(he("status").standings=s,he("status").innerHTML=s)}else Qe("status",F.classic?E("\u7ECF\u5178 3.0\u3000/\u3000#598945","Classic 3.0 / #598945"):"");he("broadcastBar").hidden=nr||F.crashView||!(tt==="ride"&&(Lt||!F.me.alive)),he("broadcastBar").hidden||(Qe("rate",(xo?"":E("\u81EA\u52A8 ","Auto "))+Zv()+"\xD7"),F.replay&&Qe("autoCam",F.directed?E("\u5BFC\u64AD\u4E2D","Directed"):E("\u6062\u590D\u5BFC\u64AD","Auto cam"))),he("hud").classList.toggle("observing",Lt||!F.me.alive),Wn?Qe("watching",(F.replay?E("\u7CBE\u9009\u56DE\u653E","Replay"):E("\u7EAF\u89C2\u6218","Spectator"))+"\u3000/\u3000"+t.name+"\u3000#"+F.seed):Lt&&F.me.alive&&!F.classic?Qe("watching",E("\u89C2\u6218\u3000/\u3000","Watching / ")+t.name+(Ll.matches?E("\u3000\xB7\u3000\u70B9\u51FB\u63A5\u7BA1"," \xB7 Tap to ride"):E("\u3000\xB7\u3000T \u63A5\u7BA1"," \xB7 T to ride"))):!F.me.alive&&t.alive&&(he("watching").hidden=!1,Qe("watching",E("\u5DF2\u51FA\u5C40\u3000/\u3000\u8DDF\u968F ","Out / Following ")+t.name)),Qe("tier",(t.bank?E("\u8D34\u58C1","Wall"):t.air?E("\u817E\u7A7A","Air"):t.deck.road?t.deck.road.label:t.deck.axis?E("\u5761\u9053","Ramp"):[E("\u5730\u9762","Ground"),E("\u4E2D\u5C42","Terrace"),E("\u9876\u5C42","Crown")][dg(t.y)])+"  /  "+Math.round(t.y)+" M"),F.directed||F.overview?he("sign").hidden=!0:F.district&&dE(t),Qe("rank",F.left),Qe("elapsed",go(F.time)),Qe("speed",String(Math.round((t.alive?t.speed:0)*3.6)).padStart(3,"0")),Pt===0&&Qe("order",(Za[F.squadMode]||"")+(Ll.matches?"  \u21BB":"  [Q]")),he("order").hidden=Pt!==0||!F.me.alive||i||Lt||!F.district||F.allies<2||tt!=="ride",Qe("lap",E("\u5C01\u9501  ","KOs  ")+(Lt||!F.me.alive?t:F.me).kills),he("power").style.width=t.energy*100+"%",he("power").style.background=t.team===0?ps[Or]:t.dye,Qe("burn",t.braking?E("\u5236\u52A8","BRAKE"):t.boost?E("\u51B2\u523A\u4E2D","BOOSTING"):t.grind>0?E("\u4FA7\u64E6\u6ED1\u884C","Glancing hit"):t.energy<=.14?E("\u6062\u590D\u4E2D","Charging"):E("\u51B2\u523A","BOOST"));let r=t.braking?"brake":t.boost?"boost":"drive";if(he("dash").dataset.gear!==r&&(he("dash").dataset.gear=r),Qe("percent",Math.round(t.energy*100)+"%"),Qe("ready",t.alive?t.jumpLock>0?E("\u8DC3\u5347\u51B7\u5374 ","Jump in ")+t.jumpLock.toFixed(1)+"s":t.energy<.32?E("\u8DC3\u5347 \xB7 \u80FD\u91CF\u4E0D\u8DB3","Jump \xB7 Low energy"):Ll.matches?E("\u817E\u8DC3\u5C31\u7EEA","Jump ready"):E("\u7A7A\u683C   /   \u8DC3\u5347\u5C31\u7EEA","Space / Jump ready"):""),he("ready").style.color=t.energy>=.32&&t.jumpLock<=0?"#99fffa":"#ffb581",tt==="ride"){let s=F.time<1.65&&!Lt?[E("\u540C\u8272\u961F\u53CB\u3000\xB7\u3000\u53CB\u4F24\u5F00\u542F","Same color \xB7 Friendly fire on"),E("\u7A81\u7834\u8F66\u961F\u5C01\u9501","Escape the hunters"),E("\u5404\u81EA\u4E3A\u6218","Every rider for themselves")][Pt]:"",a=!Lt&&F.me.alive&&F.bikes[F.me.task?.helper],o=a?.alive&&a.task?.protect===F.me.i?a.name+(a.task.phase==="screen"?E("\u3000\u4FA7\u7FFC\u63A9\u62A4"," covering your flank"):E("\u3000\u6B63\u5728\u89E3\u56F4"," intercepting")):"";for(Qe("note",F.crashView?"":F.directed&&F.program.at()[3]||(F.time<Xh?Wh:o||s));aa.length&&aa[0].at+2<F.time;)aa.shift();he("ticker").innerHTML=aa.map(l=>l.text).join("<br>")}else Qe("ticker","");(Oh<0||F.time-Oh>.045||F.over)&&(fE(),Oh=F.time)}var Dl=0,Bv=0,kl=.016,hs=1,zp=0;function po(t){let e=(t-mo)/1e3,n=te(e,0,.1);if(mo=t,document.hidden){requestAnimationFrame(po);return}if(qh.visible()){requestAnimationFrame(po);return}if(Nr.paused()){Dr(null),requestAnimationFrame(po);return}if(tt==="ride"&&nr){let r=performance.now()+16;for(;F.stepN<F.program.jump&&!F.over&&performance.now()<r;)F.step(1/120,null),ms.sample();if(F.stepN<F.program.jump&&!F.over){requestAnimationFrame(po);return}nr=!1,Vh(),n=0}let i=F?.time;if(Bv+=n,tt==="start"){let r=Math.ceil(sa);sa-=n,F.intro=te((sa-.5)/2.45,0,1),sa<=0?(tt="ride",Dl=0,Lr("go"),Qe("count",E("\u51FA\u53D1","GO"))):Math.ceil(sa)!==r&&(Qe("count",Math.ceil(sa)),Lr("tick"))}else if(tt==="ride"){Dl+=Math.min(n*Zv(),.15);let r=zl.read();for(;Dl>=1/120&&!F.over;)F.step(1/120,ov(F,Lt,r)),Vh(),xi.track(F),ms.sample(),zl.advance(r,1/120,F.me.jumpLock),Dl-=1/120;(F.time>.67||F.crashView)&&Qe("count",""),iy(),Dr(F,Lt||F.mapPilot||!F.me.alive),F.over&&(Pl=.84,gs("end"),Qe("note",""),Qe("count",""),he("watching").hidden=!0)}else tt==="end"&&(Pl-=n,Pl<.55&&Qe("count",Wn?E("\u7ED3\u675F","FINISH"):F.allies?E("\u83B7\u80DC","WIN"):E("\u51FA\u5C40","OUT")),Pl<0&&hE());if(Nr.tick(n),!Nr.visible()&&tt!=="pause"&&tt!=="result"){let r=F&&F.time>i?F.time-i:n;if(xi.render(F,r,F?.crashView?0:ds,Bv,F?.directed&&!F.intro?F.program.lens:null),e>0&&e<.6&&(kl=.94*kl+.06*e,++zp>48)){let s=hs;kl>.0215?hs=Math.max(.56,hs-.15):kl<.0178&&(hs=Math.min(1,hs+.08)),hs!==s&&xi.quality(hs),zp=0}}requestAnimationFrame(po)}ey();xi.render(null,0,0,0);he("loading").hidden=!0;var Nl=new URLSearchParams(location.hash.slice(1)),Vv=Dh.indexOf(Nl.get("watch")),Hv=Dh.indexOf(Nl.get("highlights")),Dp=Dh.indexOf(Nl.get("replay"));if(Nl.get("replay")==="team-3")tr(0),Fr(Sp,!0),addEventListener("pointerdown",Ur,{once:!0});else if(Hv>=0)tr(Hv),Wv(),addEventListener("pointerdown",Ur,{once:!0});else if(Dp>=0)tr(Dp),Fr(co[Dp],!0),addEventListener("pointerdown",Ur,{once:!0});else if(Vv>=0){tr(Vv);let t=Number(Nl.get("seed"));Fr(!1,!0,Number.isInteger(t)&&t>0&&t<=9999999?t:void 0),addEventListener("pointerdown",Ur,{once:!0})}mo=performance.now();requestAnimationFrame(po);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
