(()=>{var wm=Object.defineProperty;var r1=(t,e,n)=>e in t?wm(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var s1=(t,e)=>{for(var n in e)wm(t,n,{get:e[n],enumerable:!0})};var Lo=(t,e,n)=>r1(t,typeof e!="symbol"?e+"":e,n);function a1(t){return/^zh(?:$|[-_])/i.test(t)?"zh-CN":"en"}var Tf=typeof document>"u"?"zh-CN":a1(navigator.language||navigator.languages?.[0]||"en"),Gr=Tf==="zh-CN",T=(t,e)=>Gr?t:e;var oc={\u62D6\u52A8\u65CB\u8F6C\u8F66\u8EAB:"Drag to rotate the bike",\u5149\u5899\u751F\u5B58:"Light Wall Survival",\u89C2\u6218\u4E0E\u56DE\u653E:"Watch & Replays",\u5173\u95ED:"Close","\u5168\u573A\u7531 AI \u9A7E\u9A76":"All riders are AI-controlled",\u968F\u65F6\u63A5\u624B\u81EA\u5DF1\u7684\u8D5B\u8F66:"Take over while your rider is in play",\u5F00\u5C40\u89C2\u6218:"Spectate",\u751F\u5B58\u699C:"Scores",\u8F66\u961F\u6218:"Team Battle",\u5355\u8F66\u7A81\u56F4:"Breakout",\u81EA\u7531\u751F\u5B58:"Free-for-All",\u8FDB\u5165\u7ADE\u6280\u573A:"Enter Arena",\u56DE\u8F66:"ENTER",\u7CBE\u5F69\u56DE\u653E:"Highlights",\u7ECF\u5178\u56DE\u653E:"Classic replay",\u7A7A\u4E2D\u622A\u51FB:"Air intercept",\u53EF\u63A5\u7BA1\u89C2\u6218:"Watch & Take Over",\u9A7E\u9A76\u6307\u5357:"Rider Guide",\u5207\u6362\u8D5B\u5236:"Change mode",\u8F66\u8EAB\u6D82\u88C5:"Paint",\u62D6\u52A8\u65CB\u8F6C:"DRAG TO ROTATE","\u753B\u8D28 G":"Quality G",\u753B\u8D28:"Quality",\u81EA\u52A8:"Auto",\u58F0\u97F3:"Sound","\u58F0\u97F3 M":"Sound M",\u5168\u5C4F:"Fullscreen","\u5168\u5C4F F":"Fullscreen F",\u6218\u672F\u663E\u793A:"Tactics",\u5207\u6362\u8F66\u624B:"Next rider","\u5207\u6362\u64AD\u653E\u901F\u5EA6 [Y]":"Playback speed [Y]",\u770B\u5939\u51FB:"Jump to pincer","\u6682\u505C Esc":"Pause Esc",\u5207\u6362\u89C6\u89D2:"Switch camera","\u5207\u6362\u89C6\u89D2 C":"Switch camera C","\u6218\u672F\u5730\u56FE Z":"Tactical map Z",\u6218\u672F\u5730\u56FE:"Map","\u6218\u672F\u4FEF\u89C6 X":"Overhead view X",\u6218\u672F\u4FEF\u89C6:"Overhead",\u51B2\u523A:"Boost",\u8F6C\u5411:"Steer",\u52A0\u901F:"Gas",\u5239\u8F66:"Brake",\u7A7A\u683C:"Space",\u817E\u8DC3:"Jump",\u89C6\u89D2:"Camera",\u5B8C\u5168\u51FB\u6BC1:"Destroyed","\u5DE6\u53F3\u6ED1\u52A8\u8F6C\u5411\uFF0C\u677E\u5F00\u56DE\u6B63":"Slide left or right to steer. Release to center.",\u672C\u5C40\u5149\u5899\u56DE\u653E:"Wall replay","\u56DE\u8F66 \u21B5":"ENTER \u21B5",\u91CD\u65B0\u5F00\u59CB:"Restart",\u8FD4\u56DE\u8F66\u5E93:"Garage","\u6218\u672F\u3001\u5149\u5899\u56DE\u653E\u4E0E\u8DEF\u7EBF\u56FE":"Tactics, wall replay and tracks","\u5173\u95ED\u3000ESC":"Close ESC",\u5168\u573A\u8F66\u624B\u4E0E\u8F68\u8FF9:"Riders and tracks","\u5207\u6362\u8F66\u961F\u6A21\u5F0F Q":"Cycle squad mode Q",\u8F66\u624B:"Rider",\u67E5\u770B\u65F6\u95F4:"Replay time",\u5168\u7A0B\u8DEF\u7EBF:"Full tracks",\u89C2\u770B\u5168\u5C40:"Full match","\u8FD4\u56DE\u7ED3\u7B97\u3000ESC":"Results ESC",\u7CBE\u5F69\u7247\u6BB5:"Highlight clip",\u6682\u505C:"Pause",\u4ECE\u5934\u770B:"Restart",\u91CD\u70B9\u6162\u653E:"Slow highlights",\u518D\u6B21\u4FDD\u5B58:"Save again","\u5BFC\u51FA MP4":"Export MP4","RIFT\u3000 //\u3000 \u6B63\u5728\u88C5\u914D\u8D5B\u8F66":"RIFT  //  Assembling bikes",\u590D\u5236\u94FE\u63A5:"Copy link",\u6B63\u5728\u52A0\u8F7D\u7ADE\u6280\u573A:"Loading arena",\u91CD\u65B0\u52A0\u8F7D:"Retry","\u8BF7\u5F00\u542F JavaScript \u540E\u5237\u65B0\u9875\u9762\u3002":"Enable JavaScript and reload."};function Tm(){if(document.documentElement.lang=Tf,Gr)return;document.title=document.title.replace("\u5149\u5899\u751F\u5B58","Light Wall Survival");for(let n of document.querySelectorAll('meta[name=description],meta[property="og:description"]'))n.content="Ride across three levels, jump light walls and coordinate with your squad. Play, spectate or watch highlights.";let t=document.querySelector('meta[property="og:title"]');t&&(t.content=document.title);let e=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(;e.nextNode();){let n=e.currentNode;if(n.parentElement.tagName==="SCRIPT")continue;let i=n.data.trim();Object.hasOwn(oc,i)&&(n.data=n.data.replace(i,oc[i]))}for(let n of document.querySelectorAll("[title],[aria-label]"))for(let i of["title","aria-label"]){let r=n.getAttribute(i);Object.hasOwn(oc,r)&&n.setAttribute(i,oc[r])}}var o1={\u534F\u540C\u4F5C\u6218:"Team play",\u4E24\u7FFC\u5939\u903C:"Pincer",\u7A7A\u4E2D\u62E6\u622A:"Air intercept",\u8FD1\u8DDD\u5C01\u9501:"Close block",\u8DC3\u5899\u7A81\u56F4:"Wall vault",\u8FDE\u7EED\u5C01\u9501:"Streak",\u7A81\u56F4\u53CD\u51FB:"Counter",\u51B3\u80DC\u5C01\u9501:"Winning block",\u6DF7\u6218\u622A\u51FB:"Melee intercept",\u7A7A\u4E2D\u53CC\u622A:"Double air intercept",\u51B3\u80DC:"Match point"};function lr(t){return Gr?t:t.split(" \xB7 ").map(e=>o1[e]??e).join(" \xB7 ")}function lc(t){return t+(Gr?" \u6BB5":t===1?" clip":" clips")}function Em(t,e,n,i){let r=new Set,s=new Map,a=0,o=0,l=null,c=0;function u(v){if(l?.id!==v.pointerId)return;let _=(v.clientX-l.center)/l.travel,y=Math.min(1,Math.max(0,(Math.abs(_)-.14)/.86)),M=y?Math.sign(_)*y*(.65+.35*y):0;c!==M&&(c=M,i.style.setProperty("--turn",c),i.setAttribute("aria-valuenow",Math.round(c*100)))}function f(){l&&(l=null,c=0,i.classList.remove("down"),i.style.removeProperty("--turn"),i.setAttribute("aria-valuenow","0"))}i&&(i.onpointerdown=v=>{if(v.preventDefault(),l||!e()||v.button!==0)return;let{left:_,width:y}=i.getBoundingClientRect();i.setPointerCapture(v.pointerId),l={id:v.pointerId,center:_+y/2,travel:y*.33},i.classList.add("down"),u(v)},i.onpointermove=u,i.onpointerup=i.onpointercancel=i.onlostpointercapture=v=>{l?.id===v.pointerId&&f()});function p(v){(v==="KeyS"||v==="ArrowDown")&&n()&&(o=.067),(v==="Space"||v==="KeyE")&&(a=.17)}function h(v){e()&&(r.add(v),p(v))}function g(v,_){if(r.has(v)||r.has(_))return!0;for(let{dataset:y}of s.values())if(y.key===v||y.key===_)return!0;return!1}for(let v of t){v.onpointerdown=y=>{y.preventDefault(),e()&&(v.setPointerCapture(y.pointerId),s.set(y.pointerId,v),p(v.dataset.key),v.classList.add("down"))};let _=y=>{s.get(y.pointerId)===v&&(s.delete(y.pointerId),[...s.values()].includes(v)||v.classList.remove("down"))};v.onpointerup=v.onpointercancel=v.onlostpointercapture=_}function x(){f(),o=a=0,r.clear();for(let v of s.values())v.classList.remove("down");s.clear()}function m(){return{steer:c||+g("ArrowRight","KeyD")-g("ArrowLeft","KeyA"),gas:g("ArrowUp","KeyW"),brake:g("ArrowDown","KeyS")||o>0,jump:a>0,boost:g("ShiftLeft","ShiftRight")}}function d(v,_,y){o>0&&(o=Math.max(0,o-_),o||(v.brake=g("KeyS","ArrowDown"))),v.jump&&(a=y>5.96?0:Math.max(0,a-_),v.jump=a>0)}return{down:h,up:v=>r.delete(v),clear:x,read:m,advance:d}}var Jm=0,ad=1,jm=2;var od=1,Km=2,Gi=3,Ri=0,xn=1,qt=2,Mr=0,mr=1,ti=2,ld=3,cd=4,Qm=5,Kr=100,e0=101,t0=102,n0=103,i0=104,r0=200,s0=201,a0=202,o0=203,zc=204,Uc=205,l0=206,c0=207,u0=208,h0=209,f0=210,d0=211,p0=212,m0=213,g0=214,lu=0,cu=1,uu=2,bs=3,hu=4,fu=5,du=6,pu=7,ud=0,x0=1,v0=2,Sr=0,y0=1,_0=2,M0=3,S0=4,w0=5,T0=6,E0=7;var hd=300,Ds=301,zs=302,mu=303,gu=304,fl=306,Nc=1e3,Jr=1001,Fc=1002,Hn=1003,A0=1004;var dl=1005;var Ii=1006,xu=1007;var is=1008;var Wi=1009,fd=1010,dd=1011,Va=1012,vu=1013,rs=1014,Pi=1015,Ha=1016,yu=1017,_u=1018,Ga=1020,pd=35902,md=35899,gd=1021,xd=1022,mi=1023,La=1026,Wa=1027,Mu=1028,Su=1029,vd=1030,wu=1031;var Tu=1033,pl=33776,ml=33777,gl=33778,xl=33779,Eu=35840,Au=35841,Cu=35842,bu=35843,Ru=36196,Iu=37492,Pu=37496,Lu=37808,ku=37809,Du=37810,zu=37811,Uu=37812,Nu=37813,Fu=37814,Ou=37815,Bu=37816,Vu=37817,Hu=37818,Gu=37819,Wu=37820,Xu=37821,qu=36492,Yu=36494,Zu=36495,$u=36283,Ju=36284,ju=36285,Ku=36286;var Go=2300,Oc=2301,Dc=2302,Kf=2400,Qf=2401,ed=2402;var C0=3200,b0=3201;var R0=0,I0=1,wr="",on="srgb",Rs="srgb-linear",Wo="linear",Ct="srgb";var Cs=7680;var td=519,P0=512,L0=513,k0=514,yd=515,D0=516,z0=517,U0=518,N0=519,Bc=35044,Qu=35048;var _d="300 es",bi=2e3,Xo=2001;var gr=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ef=Math.PI/180,Vc=180/Math.PI;function jr(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[t&255]+Mn[t>>8&255]+Mn[t>>16&255]+Mn[t>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[n&63|128]+Mn[n>>8&255]+"-"+Mn[n>>16&255]+Mn[n>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function dt(t,e,n){return Math.max(e,Math.min(n,t))}function l1(t,e){return(t%e+e)%e}function Af(t,e,n){return(1-n)*t+n*e}function Vi(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Lt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Ze=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xr=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],p=s[a+0],h=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f;return}if(o===1){e[n+0]=p,e[n+1]=h,e[n+2]=g,e[n+3]=x;return}if(f!==x||l!==p||c!==h||u!==g){let m=1-o,d=l*p+c*h+u*g+f*x,v=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let M=Math.sqrt(_),A=Math.atan2(M,d*v);m=Math.sin(m*A)/M,o=Math.sin(o*A)/M}let y=o*v;if(l=l*m+p*y,c=c*m+h*y,u=u*m+g*y,f=f*m+x*y,m===1-o){let M=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=M,c*=M,u*=M,f*=M}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[a],p=s[a+1],h=s[a+2],g=s[a+3];return e[n]=o*g+u*f+l*h-c*p,e[n+1]=l*g+u*p+c*f-o*h,e[n+2]=c*g+u*h+o*p-l*f,e[n+3]=u*g-o*f-l*p-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),f=o(s/2),p=l(i/2),h=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=p*u*f+c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f-p*h*g;break;case"YXZ":this._x=p*u*f+c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f+p*h*g;break;case"ZXY":this._x=p*u*f-c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f-p*h*g;break;case"ZYX":this._x=p*u*f-c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f+p*h*g;break;case"YZX":this._x=p*u*f+c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f-p*h*g;break;case"XZY":this._x=p*u*f-c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f+p*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],u=n[6],f=n[10],p=i+o+f;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(a-r)*h}else if(i>o&&i>f){let h=2*Math.sqrt(1+i-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+c)/h}else if(o>f){let h=2*Math.sqrt(1+o-i-f);this._w=(s-c)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-i-o);this._w=(a-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-n;return this._w=h*a+n*this._w,this._x=h*i+n*this._x,this._y=h*r+n*this._y,this._z=h*s+n*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-n)*u)/c,p=Math.sin(n*u)/c;return this._w=a*f+this._w*p,this._x=i*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Am.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Am.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*n-s*r),f=2*(s*i-a*n);return this.x=n+l*c+a*f-o*u,this.y=i+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this.z=dt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this.z=dt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Cf.copy(this).projectOnVector(e),this.sub(Cf)}reflect(e){return this.sub(Cf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cf=new X,Am=new xr,at=class t{constructor(e,n,i,r,s,a,o,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],p=i[2],h=i[5],g=i[8],x=r[0],m=r[3],d=r[6],v=r[1],_=r[4],y=r[7],M=r[2],A=r[5],S=r[8];return s[0]=a*x+o*v+l*M,s[3]=a*m+o*_+l*A,s[6]=a*d+o*y+l*S,s[1]=c*x+u*v+f*M,s[4]=c*m+u*_+f*A,s[7]=c*d+u*y+f*S,s[2]=p*x+h*v+g*M,s[5]=p*m+h*_+g*A,s[8]=p*d+h*y+g*S,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return n*a*u-n*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,p=o*l-u*s,h=c*s-a*l,g=n*f+i*p+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*c-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=p*x,e[4]=(u*n-r*l)*x,e[5]=(r*s-o*n)*x,e[6]=h*x,e[7]=(i*l-c*n)*x,e[8]=(a*n-i*s)*x,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(bf.makeScale(e,n)),this}rotate(e){return this.premultiply(bf.makeRotation(-e)),this}translate(e,n){return this.premultiply(bf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bf=new at;function Md(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function qo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function F0(){let t=qo("canvas");return t.style.display="block",t}var Cm={};function ka(t){t in Cm||(Cm[t]=!0,console.warn(t))}function O0(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var bm=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rm=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c1(){let t={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ct&&(r.r=pr(r.r),r.g=pr(r.g),r.b=pr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(r.r=Pa(r.r),r.g=Pa(r.g),r.b=Pa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===wr?Wo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ka("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ka("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Rs]:{primaries:e,whitePoint:i,transfer:Wo,toXYZ:bm,fromXYZ:Rm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:i,transfer:Ct,toXYZ:bm,fromXYZ:Rm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),t}var yt=c1();function pr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Pa(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var pa,Hc=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{pa===void 0&&(pa=qo("canvas")),pa.width=e.width,pa.height=e.height;let r=pa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=pa}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=qo("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=pr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(pr(n[i]/255)*255):n[i]=pr(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},u1=0,Da=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Rf(r[a].image)):s.push(Rf(r[a]))}else s=Rf(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function Rf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Hc.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var h1=0,If=new X,Ln=class t extends gr{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Jr,r=Jr,s=Ii,a=is,o=mi,l=Wi,c=t.DEFAULT_ANISOTROPY,u=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=jr(),this.name="",this.source=new Da(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(If).x}get height(){return this.source.getSize(If).y}get depth(){return this.source.getSize(If).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nc:e.x=e.x-Math.floor(e.x);break;case Jr:e.x=e.x<0?0:1;break;case Fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nc:e.y=e.y-Math.floor(e.y);break;case Jr:e.y=e.y<0?0:1;break;case Fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=hd;Ln.DEFAULT_ANISOTROPY=1;var Zt=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],p=l[1],h=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(c+1)/2,y=(h+1)/2,M=(d+1)/2,A=(u+p)/4,S=(f+x)/4,R=(g+m)/4;return _>y&&_>M?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=A/i,s=S/i):y>M?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=A/r,s=R/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=S/s,r=R/s),this.set(i,r,s,n),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(p-u)*(p-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(p-u)/v,this.w=Math.acos((c+h+d-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this.z=dt(this.z,e.z,n.z),this.w=dt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this.z=dt(this.z,e,n),this.w=dt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gc=class extends gr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Zt(0,0,e,n),this.scissorTest=!1,this.viewport=new Zt(0,0,e,n);let r={width:e,height:n,depth:i.depth},s=new Ln(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let n={minFilter:Ii,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new Da(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends Gc{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Yo=class extends Ln{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wc=class extends Ln{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class{constructor(e=new X(1/0,1/0,1/0),n=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Ei.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Ei.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Ei.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ei):Ei.fromBufferAttribute(s,a),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cc.copy(i.boundingBox)),cc.applyMatrix4(e.matrixWorld),this.union(cc)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),uc.subVectors(this.max,ko),ma.subVectors(e.a,ko),ga.subVectors(e.b,ko),xa.subVectors(e.c,ko),Wr.subVectors(ga,ma),Xr.subVectors(xa,ga),ws.subVectors(ma,xa);let n=[0,-Wr.z,Wr.y,0,-Xr.z,Xr.y,0,-ws.z,ws.y,Wr.z,0,-Wr.x,Xr.z,0,-Xr.x,ws.z,0,-ws.x,-Wr.y,Wr.x,0,-Xr.y,Xr.x,0,-ws.y,ws.x,0];return!Pf(n,ma,ga,xa,uc)||(n=[1,0,0,0,1,0,0,0,1],!Pf(n,ma,ga,xa,uc))?!1:(hc.crossVectors(Wr,Xr),n=[hc.x,hc.y,hc.z],Pf(n,ma,ga,xa,uc))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cr=[new X,new X,new X,new X,new X,new X,new X,new X],Ei=new X,cc=new di,ma=new X,ga=new X,xa=new X,Wr=new X,Xr=new X,ws=new X,ko=new X,uc=new X,hc=new X,Ts=new X;function Pf(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Ts.fromArray(t,s);let o=r.x*Math.abs(Ts.x)+r.y*Math.abs(Ts.y)+r.z*Math.abs(Ts.z),l=e.dot(Ts),c=n.dot(Ts),u=i.dot(Ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var f1=new di,Do=new X,Lf=new X,pi=class{constructor(e=new X,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):f1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Do.subVectors(e,this.center);let n=Do.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Do,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Do.copy(e.center).add(Lf)),this.expandByPoint(Do.copy(e.center).sub(Lf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ur=new X,kf=new X,fc=new X,qr=new X,Df=new X,dc=new X,zf=new X,za=class{constructor(e=new X,n=new X(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ur)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=ur.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ur.copy(this.origin).addScaledVector(this.direction,n),ur.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){kf.copy(e).add(n).multiplyScalar(.5),fc.copy(n).sub(e).normalize(),qr.copy(this.origin).sub(kf);let s=e.distanceTo(n)*.5,a=-this.direction.dot(fc),o=qr.dot(this.direction),l=-qr.dot(fc),c=qr.lengthSq(),u=Math.abs(1-a*a),f,p,h,g;if(u>0)if(f=a*l-o,p=a*o-l,g=s*u,f>=0)if(p>=-g)if(p<=g){let x=1/u;f*=x,p*=x,h=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=s,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*l)+c;else p=-s,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-a*s+o)),p=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-s,-l),s),h=p*(p+2*l)+c):(f=Math.max(0,-(a*s+o)),p=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+p*(p+2*l)+c);else p=a>0?-s:s,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(kf).addScaledVector(fc,p),h}intersectSphere(e,n){ur.subVectors(e.center,this.origin);let i=ur.dot(this.direction),r=ur.dot(ur)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(s=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,ur)!==null}intersectTriangle(e,n,i,r,s){Df.subVectors(n,e),dc.subVectors(i,e),zf.crossVectors(Df,dc);let a=this.direction.dot(zf),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qr.subVectors(this.origin,e);let l=o*this.direction.dot(dc.crossVectors(qr,dc));if(l<0)return null;let c=o*this.direction.dot(Df.cross(qr));if(c<0||l+c>a)return null;let u=-o*qr.dot(zf);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class t{constructor(e,n,i,r,s,a,o,l,c,u,f,p,h,g,x,m){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,u,f,p,h,g,x,m)}set(e,n,i,r,s,a,o,l,c,u,f,p,h,g,x,m){let d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=p,d[3]=h,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/va.setFromMatrixColumn(e,0).length(),s=1/va.setFromMatrixColumn(e,1).length(),a=1/va.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let p=a*u,h=a*f,g=o*u,x=o*f;n[0]=l*u,n[4]=-l*f,n[8]=c,n[1]=h+g*c,n[5]=p-x*c,n[9]=-o*l,n[2]=x-p*c,n[6]=g+h*c,n[10]=a*l}else if(e.order==="YXZ"){let p=l*u,h=l*f,g=c*u,x=c*f;n[0]=p+x*o,n[4]=g*o-h,n[8]=a*c,n[1]=a*f,n[5]=a*u,n[9]=-o,n[2]=h*o-g,n[6]=x+p*o,n[10]=a*l}else if(e.order==="ZXY"){let p=l*u,h=l*f,g=c*u,x=c*f;n[0]=p-x*o,n[4]=-a*f,n[8]=g+h*o,n[1]=h+g*o,n[5]=a*u,n[9]=x-p*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let p=a*u,h=a*f,g=o*u,x=o*f;n[0]=l*u,n[4]=g*c-h,n[8]=p*c+x,n[1]=l*f,n[5]=x*c+p,n[9]=h*c-g,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let p=a*l,h=a*c,g=o*l,x=o*c;n[0]=l*u,n[4]=x-p*f,n[8]=g*f+h,n[1]=f,n[5]=a*u,n[9]=-o*u,n[2]=-c*u,n[6]=h*f+g,n[10]=p-x*f}else if(e.order==="XZY"){let p=a*l,h=a*c,g=o*l,x=o*c;n[0]=l*u,n[4]=-f,n[8]=c*u,n[1]=p*f+x,n[5]=a*u,n[9]=h*f-g,n[2]=g*f-h,n[6]=o*u,n[10]=x*f+p}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(d1,e,p1)}lookAt(e,n,i){let r=this.elements;return jn.subVectors(e,n),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Yr.crossVectors(i,jn),Yr.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Yr.crossVectors(i,jn)),Yr.normalize(),pc.crossVectors(jn,Yr),r[0]=Yr.x,r[4]=pc.x,r[8]=jn.x,r[1]=Yr.y,r[5]=pc.y,r[9]=jn.y,r[2]=Yr.z,r[6]=pc.z,r[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],p=i[9],h=i[13],g=i[2],x=i[6],m=i[10],d=i[14],v=i[3],_=i[7],y=i[11],M=i[15],A=r[0],S=r[4],R=r[8],w=r[12],E=r[1],P=r[5],D=r[9],U=r[13],O=r[2],H=r[6],N=r[10],L=r[14],F=r[3],Z=r[7],se=r[11],Q=r[15];return s[0]=a*A+o*E+l*O+c*F,s[4]=a*S+o*P+l*H+c*Z,s[8]=a*R+o*D+l*N+c*se,s[12]=a*w+o*U+l*L+c*Q,s[1]=u*A+f*E+p*O+h*F,s[5]=u*S+f*P+p*H+h*Z,s[9]=u*R+f*D+p*N+h*se,s[13]=u*w+f*U+p*L+h*Q,s[2]=g*A+x*E+m*O+d*F,s[6]=g*S+x*P+m*H+d*Z,s[10]=g*R+x*D+m*N+d*se,s[14]=g*w+x*U+m*L+d*Q,s[3]=v*A+_*E+y*O+M*F,s[7]=v*S+_*P+y*H+M*Z,s[11]=v*R+_*D+y*N+M*se,s[15]=v*w+_*U+y*L+M*Q,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],p=e[10],h=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+s*l*f-r*c*f-s*o*p+i*c*p+r*o*h-i*l*h)+x*(+n*l*h-n*c*p+s*a*p-r*a*h+r*c*u-s*l*u)+m*(+n*c*f-n*o*h-s*a*f+i*a*h+s*o*u-i*c*u)+d*(-r*o*u-n*l*f+n*o*p+r*a*f-i*a*p+i*l*u)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],p=e[10],h=e[11],g=e[12],x=e[13],m=e[14],d=e[15],v=f*m*c-x*p*c+x*l*h-o*m*h-f*l*d+o*p*d,_=g*p*c-u*m*c-g*l*h+a*m*h+u*l*d-a*p*d,y=u*x*c-g*f*c+g*o*h-a*x*h-u*o*d+a*f*d,M=g*f*l-u*x*l-g*o*p+a*x*p+u*o*m-a*f*m,A=n*v+i*_+r*y+s*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/A;return e[0]=v*S,e[1]=(x*p*s-f*m*s-x*r*h+i*m*h+f*r*d-i*p*d)*S,e[2]=(o*m*s-x*l*s+x*r*c-i*m*c-o*r*d+i*l*d)*S,e[3]=(f*l*s-o*p*s-f*r*c+i*p*c+o*r*h-i*l*h)*S,e[4]=_*S,e[5]=(u*m*s-g*p*s+g*r*h-n*m*h-u*r*d+n*p*d)*S,e[6]=(g*l*s-a*m*s-g*r*c+n*m*c+a*r*d-n*l*d)*S,e[7]=(a*p*s-u*l*s+u*r*c-n*p*c-a*r*h+n*l*h)*S,e[8]=y*S,e[9]=(g*f*s-u*x*s-g*i*h+n*x*h+u*i*d-n*f*d)*S,e[10]=(a*x*s-g*o*s+g*i*c-n*x*c-a*i*d+n*o*d)*S,e[11]=(u*o*s-a*f*s-u*i*c+n*f*c+a*i*h-n*o*h)*S,e[12]=M*S,e[13]=(u*x*r-g*f*r+g*i*p-n*x*p-u*i*m+n*f*m)*S,e[14]=(g*o*r-a*x*r-g*i*l+n*x*l+a*i*m-n*o*m)*S,e[15]=(a*f*r-u*o*r+u*i*l-n*f*l-a*i*p+n*o*p)*S,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,u=a+a,f=o+o,p=s*c,h=s*u,g=s*f,x=a*u,m=a*f,d=o*f,v=l*c,_=l*u,y=l*f,M=i.x,A=i.y,S=i.z;return r[0]=(1-(x+d))*M,r[1]=(h+y)*M,r[2]=(g-_)*M,r[3]=0,r[4]=(h-y)*A,r[5]=(1-(p+d))*A,r[6]=(m+v)*A,r[7]=0,r[8]=(g+_)*S,r[9]=(m-v)*S,r[10]=(1-(p+x))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,s=va.set(r[0],r[1],r[2]).length(),a=va.set(r[4],r[5],r[6]).length(),o=va.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ai.copy(this);let c=1/s,u=1/a,f=1/o;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=u,Ai.elements[5]*=u,Ai.elements[6]*=u,Ai.elements[8]*=f,Ai.elements[9]*=f,Ai.elements[10]*=f,n.setFromRotationMatrix(Ai),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=bi,l=!1){let c=this.elements,u=2*s/(n-e),f=2*s/(i-r),p=(n+e)/(n-e),h=(i+r)/(i-r),g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===bi)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Xo)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=bi,l=!1){let c=this.elements,u=2/(n-e),f=2/(i-r),p=-(n+e)/(n-e),h=-(i+r)/(i-r),g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===bi)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===Xo)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},va=new X,Ai=new kt,d1=new X(0,0,0),p1=new X(1,1,1),Yr=new X,pc=new X,jn=new X,Im=new kt,Pm=new xr,Hi=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],p=r[6],h=r[10];switch(n){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Im.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Im,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Pm.setFromEuler(this),this.setFromQuaternion(Pm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var Zo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},m1=0,Lm=new X,ya=new xr,hr=new kt,mc=new X,zo=new X,g1=new X,x1=new xr,km=new X(1,0,0),Dm=new X(0,1,0),zm=new X(0,0,1),Um={type:"added"},v1={type:"removed"},_a={type:"childadded",child:null},Uf={type:"childremoved",child:null},kn=class t extends gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new X,n=new Hi,i=new xr,r=new X(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new kt},normalMatrix:{value:new at}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ya.setFromAxisAngle(e,n),this.quaternion.multiply(ya),this}rotateOnWorldAxis(e,n){return ya.setFromAxisAngle(e,n),this.quaternion.premultiply(ya),this}rotateX(e){return this.rotateOnAxis(km,e)}rotateY(e){return this.rotateOnAxis(Dm,e)}rotateZ(e){return this.rotateOnAxis(zm,e)}translateOnAxis(e,n){return Lm.copy(e).applyQuaternion(this.quaternion),this.position.add(Lm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(km,e)}translateY(e){return this.translateOnAxis(Dm,e)}translateZ(e){return this.translateOnAxis(zm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?mc.copy(e):mc.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(zo,mc,this.up):hr.lookAt(mc,zo,this.up),this.quaternion.setFromRotationMatrix(hr),r&&(hr.extractRotation(r.matrixWorld),ya.setFromRotationMatrix(hr),this.quaternion.premultiply(ya.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Um),_a.child=e,this.dispatchEvent(_a),_a.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(v1),Uf.child=e,this.dispatchEvent(Uf),Uf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Um),_a.child=e,this.dispatchEvent(_a),_a.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,e,g1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,x1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),p=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};kn.DEFAULT_UP=new X(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new X,fr=new X,Nf=new X,dr=new X,Ma=new X,Sa=new X,Nm=new X,Ff=new X,Of=new X,Bf=new X,Vf=new Zt,Hf=new Zt,Gf=new Zt,hi=class t{constructor(e=new X,n=new X,i=new X){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Ci.subVectors(e,n),r.cross(Ci);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Ci.subVectors(r,n),fr.subVectors(i,n),Nf.subVectors(e,n);let a=Ci.dot(Ci),o=Ci.dot(fr),l=Ci.dot(Nf),c=fr.dot(fr),u=fr.dot(Nf),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let p=1/f,h=(c*l-o*u)*p,g=(a*u-o*l)*p;return s.set(1-h-g,g,h)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,dr)===null?!1:dr.x>=0&&dr.y>=0&&dr.x+dr.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,dr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,dr.x),l.addScaledVector(a,dr.y),l.addScaledVector(o,dr.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return Vf.setScalar(0),Hf.setScalar(0),Gf.setScalar(0),Vf.fromBufferAttribute(e,n),Hf.fromBufferAttribute(e,i),Gf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Vf,s.x),a.addScaledVector(Hf,s.y),a.addScaledVector(Gf,s.z),a}static isFrontFacing(e,n,i,r){return Ci.subVectors(i,n),fr.subVectors(e,n),Ci.cross(fr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),fr.subVectors(this.a,this.b),Ci.cross(fr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,a,o;Ma.subVectors(r,i),Sa.subVectors(s,i),Ff.subVectors(e,i);let l=Ma.dot(Ff),c=Sa.dot(Ff);if(l<=0&&c<=0)return n.copy(i);Of.subVectors(e,r);let u=Ma.dot(Of),f=Sa.dot(Of);if(u>=0&&f<=u)return n.copy(r);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0)return a=l/(l-u),n.copy(i).addScaledVector(Ma,a);Bf.subVectors(e,s);let h=Ma.dot(Bf),g=Sa.dot(Bf);if(g>=0&&h<=g)return n.copy(s);let x=h*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(Sa,o);let m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return Nm.subVectors(s,r),o=(f-u)/(f-u+(h-g)),n.copy(r).addScaledVector(Nm,o);let d=1/(m+x+p);return a=x*d,o=p*d,n.copy(i).addScaledVector(Ma,a).addScaledVector(Sa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},B0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zr={h:0,s:0,l:0},gc={h:0,s:0,l:0};function Wf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var it=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=yt.workingColorSpace){return this.r=e,this.g=n,this.b=i,yt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=yt.workingColorSpace){if(e=l1(e,1),n=dt(n,0,1),i=dt(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Wf(a,s,e+1/3),this.g=Wf(a,s,e),this.b=Wf(a,s,e-1/3)}return yt.colorSpaceToWorking(this,r),this}setStyle(e,n=on){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=on){let i=B0[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}copyLinearToSRGB(e){return this.r=Pa(e.r),this.g=Pa(e.g),this.b=Pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return yt.workingToColorSpace(Sn.copy(this),e),Math.round(dt(Sn.r*255,0,255))*65536+Math.round(dt(Sn.g*255,0,255))*256+Math.round(dt(Sn.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=yt.workingColorSpace){yt.workingToColorSpace(Sn.copy(this),n);let i=Sn.r,r=Sn.g,s=Sn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=yt.workingColorSpace){return yt.workingToColorSpace(Sn.copy(this),n),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=on){yt.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,i=Sn.g,r=Sn.b;return e!==on?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Zr),this.setHSL(Zr.h+e,Zr.s+n,Zr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Zr),e.getHSL(gc);let i=Af(Zr.h,gc.h,n),r=Af(Zr.s,gc.s,n),s=Af(Zr.l,gc.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new it;it.NAMES=B0;var y1=0,Qr=class extends gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=jr(),this.name="",this.type="Material",this.blending=mr,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Uc,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==mr&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zc&&(i.blendSrc=this.blendSrc),this.blendDst!==Uc&&(i.blendDst=this.blendDst),this.blendEquation!==Kr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==td&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vr=class extends Qr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=ud,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jt=new X,xc=new Ze,_1=0,Kt=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Bc,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)xc.fromBufferAttribute(this,n),xc.applyMatrix3(e),this.setXY(n,xc.x,xc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)jt.fromBufferAttribute(this,n),jt.applyMatrix3(e),this.setXYZ(n,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)jt.fromBufferAttribute(this,n),jt.applyMatrix4(e),this.setXYZ(n,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)jt.fromBufferAttribute(this,n),jt.applyNormalMatrix(e),this.setXYZ(n,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)jt.fromBufferAttribute(this,n),jt.transformDirection(e),this.setXYZ(n,jt.x,jt.y,jt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Vi(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Lt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Vi(n,this.array)),n}setX(e,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Vi(n,this.array)),n}setY(e,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Vi(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Vi(n,this.array)),n}setW(e,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Lt(n,this.array),i=Lt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Lt(n,this.array),i=Lt(i,this.array),r=Lt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Lt(n,this.array),i=Lt(i,this.array),r=Lt(r,this.array),s=Lt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bc&&(e.usage=this.usage),e}};var $o=class extends Kt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Jo=class extends Kt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var bt=class extends Kt{constructor(e,n,i){super(new Float32Array(e),n,i)}},M1=0,ui=new kt,Xf=new kn,wa=new X,Kn=new di,Uo=new di,an=new X,Vt=class t extends gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Md(e)?Jo:$o)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new at().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,n,i){return ui.makeTranslation(e,n,i),this.applyMatrix4(ui),this}scale(e,n,i){return ui.makeScale(e,n,i),this.applyMatrix4(ui),this}lookAt(e){return Xf.lookAt(e),Xf.updateMatrix(),this.applyMatrix4(Xf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wa).negate(),this.translate(wa.x,wa.y,wa.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];Kn.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){let o=n[s];Uo.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Kn.min,Uo.min),Kn.expandByPoint(an),an.addVectors(Kn.max,Uo.max),Kn.expandByPoint(an)):(Kn.expandByPoint(Uo.min),Kn.expandByPoint(Uo.max))}Kn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)an.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(an));if(n)for(let s=0,a=n.length;s<a;s++){let o=n[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)an.fromBufferAttribute(o,c),l&&(wa.fromBufferAttribute(e,c),an.add(wa)),r=Math.max(r,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new X,l[R]=new X;let c=new X,u=new X,f=new X,p=new Ze,h=new Ze,g=new Ze,x=new X,m=new X;function d(R,w,E){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,w),f.fromBufferAttribute(i,E),p.fromBufferAttribute(s,R),h.fromBufferAttribute(s,w),g.fromBufferAttribute(s,E),u.sub(c),f.sub(c),h.sub(p),g.sub(p);let P=1/(h.x*g.y-g.x*h.y);isFinite(P)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(P),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(P),o[R].add(x),o[w].add(x),o[E].add(x),l[R].add(m),l[w].add(m),l[E].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,w=v.length;R<w;++R){let E=v[R],P=E.start,D=E.count;for(let U=P,O=P+D;U<O;U+=3)d(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new X,y=new X,M=new X,A=new X;function S(R){M.fromBufferAttribute(r,R),A.copy(M);let w=o[R];_.copy(w),_.sub(M.multiplyScalar(M.dot(w))).normalize(),y.crossVectors(A,w);let P=y.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,P)}for(let R=0,w=v.length;R<w;++R){let E=v[R],P=E.start,D=E.count;for(let U=P,O=P+D;U<O;U+=3)S(e.getX(U+0)),S(e.getX(U+1)),S(e.getX(U+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let p=0,h=i.count;p<h;p++)i.setXYZ(p,0,0,0);let r=new X,s=new X,a=new X,o=new X,l=new X,c=new X,u=new X,f=new X;if(e)for(let p=0,h=e.count;p<h;p+=3){let g=e.getX(p+0),x=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,h=n.count;p<h;p+=3)r.fromBufferAttribute(n,p+0),s.fromBufferAttribute(n,p+1),a.fromBufferAttribute(n,p+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)an.fromBufferAttribute(e,n),an.normalize(),e.setXYZ(n,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,p=new c.constructor(l.length*u),h=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*u;for(let d=0;d<u;d++)p[g++]=c[h++]}return new Kt(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);n.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){let p=c[u],h=e(p,i);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(n))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let p=0,h=f.length;p<h;p++)u.push(f[p].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fm=new kt,Es=new za,vc=new pi,Om=new X,yc=new X,_c=new X,Mc=new X,qf=new X,Sc=new X,Bm=new X,wc=new X,Qt=class extends kn{constructor(e=new Vt,n=new vr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Sc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],f=s[l];u!==0&&(qf.fromBufferAttribute(f,e),a?Sc.addScaledVector(qf,u):Sc.addScaledVector(qf.sub(n),u))}n.add(Sc)}return n}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vc.copy(i.boundingSphere),vc.applyMatrix4(s),Es.copy(e.ray).recast(e.near),!(vc.containsPoint(Es.origin)===!1&&(Es.intersectSphere(vc,Om)===null||Es.origin.distanceToSquared(Om)>(e.far-e.near)**2))&&(Fm.copy(s).invert(),Es.copy(e.ray).applyMatrix4(Fm),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Es)))}_computeIntersections(e,n,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,p=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=a[m.materialIndex],v=Math.max(m.start,h.start),_=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let y=v,M=_;y<M;y+=3){let A=o.getX(y),S=o.getX(y+1),R=o.getX(y+2);r=Tc(this,d,e,i,c,u,f,A,S,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let m=g,d=x;m<d;m+=3){let v=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);r=Tc(this,a,e,i,c,u,f,v,_,y),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=a[m.materialIndex],v=Math.max(m.start,h.start),_=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let y=v,M=_;y<M;y+=3){let A=y,S=y+1,R=y+2;r=Tc(this,d,e,i,c,u,f,A,S,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=g,d=x;m<d;m+=3){let v=m,_=m+1,y=m+2;r=Tc(this,a,e,i,c,u,f,v,_,y),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}};function S1(t,e,n,i,r,s,a,o){let l;if(e.side===xn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ri,o),l===null)return null;wc.copy(o),wc.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(wc);return c<n.near||c>n.far?null:{distance:c,point:wc.clone(),object:t}}function Tc(t,e,n,i,r,s,a,o,l,c){t.getVertexPosition(o,yc),t.getVertexPosition(l,_c),t.getVertexPosition(c,Mc);let u=S1(t,e,n,i,yc,_c,Mc,Bm);if(u){let f=new X;hi.getBarycoord(Bm,yc,_c,Mc,f),r&&(u.uv=hi.getInterpolatedAttribute(r,o,l,c,f,new Ze)),s&&(u.uv1=hi.getInterpolatedAttribute(s,o,l,c,f,new Ze)),a&&(u.normal=hi.getInterpolatedAttribute(a,o,l,c,f,new X),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new X,materialIndex:0};hi.getNormal(yc,_c,Mc,p.normal),u.face=p,u.barycoord=f}return u}var Ua=class t extends Vt{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],f=[],p=0,h=0;g("z","y","x",-1,-1,i,n,e,a,s,0),g("z","y","x",1,-1,i,n,-e,a,s,1),g("x","z","y",1,1,e,i,n,r,a,2),g("x","z","y",1,-1,e,i,-n,r,a,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(f,2));function g(x,m,d,v,_,y,M,A,S,R,w){let E=y/S,P=M/R,D=y/2,U=M/2,O=A/2,H=S+1,N=R+1,L=0,F=0,Z=new X;for(let se=0;se<N;se++){let Q=se*P-U;for(let me=0;me<H;me++){let Ue=me*E-D;Z[x]=Ue*v,Z[m]=Q*_,Z[d]=O,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[d]=A>0?1:-1,u.push(Z.x,Z.y,Z.z),f.push(me/S),f.push(1-se/R),L+=1}}for(let se=0;se<R;se++)for(let Q=0;Q<S;Q++){let me=p+Q+H*se,Ue=p+Q+H*(se+1),ye=p+(Q+1)+H*(se+1),le=p+(Q+1)+H*se;l.push(me,Ue,le),l.push(Ue,ye,le),F+=6}o.addGroup(h,F,w),h+=F,p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Us(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function wn(t){let e={};for(let n=0;n<t.length;n++){let i=Us(t[n]);for(let r in i)e[r]=i[r]}return e}function w1(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Sd(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var V0={clone:Us,merge:wn},T1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Qr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T1,this.fragmentShader=E1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=w1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},jo=class extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$r=new X,Vm=new Ze,Hm=new Ze,ln=class extends jo{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Vc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ef*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vc*2*Math.atan(Math.tan(Ef*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){$r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($r.x,$r.y).multiplyScalar(-e/$r.z),$r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($r.x,$r.y).multiplyScalar(-e/$r.z)}getViewSize(e,n){return this.getViewBounds(e,Vm,Hm),n.subVectors(Hm,Vm)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Ef*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Ta=-90,Ea=1,Xc=class extends kn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ln(Ta,Ea,e,n);r.layers=this.layers,this.add(r);let s=new ln(Ta,Ea,e,n);s.layers=this.layers,this.add(s);let a=new ln(Ta,Ea,e,n);a.layers=this.layers,this.add(a);let o=new ln(Ta,Ea,e,n);o.layers=this.layers,this.add(o);let l=new ln(Ta,Ea,e,n);l.layers=this.layers,this.add(l);let c=new ln(Ta,Ea,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(let c of n)this.remove(c);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(n,u),e.setRenderTarget(f,p,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ko=class extends Ln{constructor(e=[],n=Ds,i,r,s,a,o,l,c,u){super(e,n,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qc=class extends fi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ko(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ua(5,5,5),s=new gn({name:"CubemapFromEquirect",uniforms:Us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Mr});s.uniforms.tEquirect.value=n;let a=new Qt(r,s),o=n.minFilter;return n.minFilter===is&&(n.minFilter=Ii),new Xc(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}},mn=class extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},A1={type:"move"},Na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=n.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&p>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(A1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}};var Is=class extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},Fa=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Bc,this.updateRanges=[],this.version=0,this.uuid=jr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pn=new X,Ps=class t{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)Pn.fromBufferAttribute(this,n),Pn.applyMatrix4(e),this.setXYZ(n,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Pn.fromBufferAttribute(this,n),Pn.applyNormalMatrix(e),this.setXYZ(n,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Pn.fromBufferAttribute(this,n),Pn.transformDirection(e),this.setXYZ(n,Pn.x,Pn.y,Pn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=Vi(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Lt(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=Vi(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=Vi(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=Vi(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=Vi(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=Lt(n,this.array),i=Lt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=Lt(n,this.array),i=Lt(i,this.array),r=Lt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=Lt(n,this.array),i=Lt(i,this.array),r=Lt(r,this.array),s=Lt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new Kt(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},yr=class extends Qr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Aa,No=new X,Ca=new X,ba=new X,Ra=new Ze,Fo=new Ze,H0=new kt,Ec=new X,Oo=new X,Ac=new X,Gm=new Ze,Yf=new Ze,Wm=new Ze,es=class extends kn{constructor(e=new yr){if(super(),this.isSprite=!0,this.type="Sprite",Aa===void 0){Aa=new Vt;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fa(n,5);Aa.setIndex([0,1,2,0,2,3]),Aa.setAttribute("position",new Ps(i,3,0,!1)),Aa.setAttribute("uv",new Ps(i,2,3,!1))}this.geometry=Aa,this.material=e,this.center=new Ze(.5,.5),this.count=1}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ca.setFromMatrixScale(this.matrixWorld),H0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ba.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ca.multiplyScalar(-ba.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;Cc(Ec.set(-.5,-.5,0),ba,a,Ca,r,s),Cc(Oo.set(.5,-.5,0),ba,a,Ca,r,s),Cc(Ac.set(.5,.5,0),ba,a,Ca,r,s),Gm.set(0,0),Yf.set(1,0),Wm.set(1,1);let o=e.ray.intersectTriangle(Ec,Oo,Ac,!1,No);if(o===null&&(Cc(Oo.set(-.5,.5,0),ba,a,Ca,r,s),Yf.set(0,1),o=e.ray.intersectTriangle(Ec,Ac,Oo,!1,No),o===null))return;let l=e.ray.origin.distanceTo(No);l<e.near||l>e.far||n.push({distance:l,point:No.clone(),uv:hi.getInterpolation(No,Ec,Oo,Ac,Gm,Yf,Wm,new Ze),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Cc(t,e,n,i,r,s){Ra.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(Fo.x=s*Ra.x-r*Ra.y,Fo.y=r*Ra.x+s*Ra.y):Fo.copy(Ra),t.copy(e),t.x+=Fo.x,t.y+=Fo.y,t.applyMatrix4(H0)}var Yc=class extends Ln{constructor(e=null,n=1,i=1,r,s,a,o,l,c=Hn,u=Hn,f,p){super(null,a,o,l,c,u,r,s,f,p),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qo=class extends Kt{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ia=new kt,Xm=new kt,bc=[],qm=new di,C1=new kt,Bo=new Qt,Vo=new pi,el=class extends Qt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Qo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,C1)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ia),qm.copy(e.boundingBox).applyMatrix4(Ia),this.boundingBox.union(qm)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ia),Vo.copy(e.boundingSphere).applyMatrix4(Ia),this.boundingSphere.union(Vo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){let i=this.matrixWorld,r=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(i),e.ray.intersectsSphere(Vo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ia),Xm.multiplyMatrices(i,Ia),Bo.matrixWorld=Xm,Bo.raycast(e,bc);for(let a=0,o=bc.length;a<o;a++){let l=bc[a];l.instanceId=s,l.object=this,n.push(l)}bc.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Qo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yc(new Float32Array(r*this.count),r,this.count,Mu,Pi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zf=new X,b1=new X,R1=new at,Bi=class{constructor(e=new X(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=Zf.subVectors(i,n).cross(b1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(Zf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||R1.getNormalMatrix(e),r=this.coplanarPoint(Zf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new pi,I1=new Ze(.5,.5),Rc=new X,tl=class{constructor(e=new Bi,n=new Bi,i=new Bi,r=new Bi,s=new Bi,a=new Bi){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=bi,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],p=s[6],h=s[7],g=s[8],x=s[9],m=s[10],d=s[11],v=s[12],_=s[13],y=s[14],M=s[15];if(r[0].setComponents(c-a,h-u,d-g,M-v).normalize(),r[1].setComponents(c+a,h+u,d+g,M+v).normalize(),r[2].setComponents(c+o,h+f,d+x,M+_).normalize(),r[3].setComponents(c-o,h-f,d-x,M-_).normalize(),i)r[4].setComponents(l,p,m,y).normalize(),r[5].setComponents(c-l,h-p,d-m,M-y).normalize();else if(r[4].setComponents(c-l,h-p,d-m,M-y).normalize(),n===bi)r[5].setComponents(c+l,h+p,d+m,M+y).normalize();else if(n===Xo)r[5].setComponents(l,p,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),As.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);let n=I1.distanceTo(e.center);return As.radius=.7071067811865476+n,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Rc.x=r.normal.x>0?e.max.x:e.min.x,Rc.y=r.normal.y>0?e.max.y:e.min.y,Rc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Rc)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _r=class extends Ln{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},nl=class extends Ln{constructor(e,n,i=rs,r,s,a,o=Hn,l=Hn,c,u=La,f=1){if(u!==La&&u!==Wa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:n,depth:f};super(p,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Da(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},il=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Zc=class t extends Vt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};let s=[],a=[];o(r),c(i),u(),this.setAttribute("position",new bt(s,3)),this.setAttribute("normal",new bt(s.slice(),3)),this.setAttribute("uv",new bt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new X,y=new X,M=new X;for(let A=0;A<n.length;A+=3)h(n[A+0],_),h(n[A+1],y),h(n[A+2],M),l(_,y,M,v)}function l(v,_,y,M){let A=M+1,S=[];for(let R=0;R<=A;R++){S[R]=[];let w=v.clone().lerp(y,R/A),E=_.clone().lerp(y,R/A),P=A-R;for(let D=0;D<=P;D++)D===0&&R===A?S[R][D]=w:S[R][D]=w.clone().lerp(E,D/P)}for(let R=0;R<A;R++)for(let w=0;w<2*(A-R)-1;w++){let E=Math.floor(w/2);w%2===0?(p(S[R][E+1]),p(S[R+1][E]),p(S[R][E])):(p(S[R][E+1]),p(S[R+1][E+1]),p(S[R+1][E]))}}function c(v){let _=new X;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(v),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function u(){let v=new X;for(let _=0;_<s.length;_+=3){v.x=s[_+0],v.y=s[_+1],v.z=s[_+2];let y=m(v)/2/Math.PI+.5,M=d(v)/Math.PI+.5;a.push(y,1-M)}g(),f()}function f(){for(let v=0;v<a.length;v+=6){let _=a[v+0],y=a[v+2],M=a[v+4],A=Math.max(_,y,M),S=Math.min(_,y,M);A>.9&&S<.1&&(_<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),M<.2&&(a[v+4]+=1))}}function p(v){s.push(v.x,v.y,v.z)}function h(v,_){let y=v*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){let v=new X,_=new X,y=new X,M=new X,A=new Ze,S=new Ze,R=new Ze;for(let w=0,E=0;w<s.length;w+=9,E+=6){v.set(s[w+0],s[w+1],s[w+2]),_.set(s[w+3],s[w+4],s[w+5]),y.set(s[w+6],s[w+7],s[w+8]),A.set(a[E+0],a[E+1]),S.set(a[E+2],a[E+3]),R.set(a[E+4],a[E+5]),M.copy(v).add(_).add(y).divideScalar(3);let P=m(M);x(A,E+0,v,P),x(S,E+2,_,P),x(R,E+4,y,P)}}function x(v,_,y,M){M<0&&v.x===1&&(a[_]=v.x-1),y.x===0&&y.z===0&&(a[_]=M/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var $c=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),r=0,s=i.length,a;n?a=n:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let u=i[r],p=i[r+1]-u,h=(a-u)/p;return(r+h)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new Ze:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new X,r=[],s=[],a=[],o=new X,l=new kt;for(let h=0;h<=e;h++){let g=h/e;r[h]=this.getTangentAt(g,new X)}s[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(dt(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(o,g))}a[h].crossVectors(r[h],s[h])}if(n===!0){let h=Math.acos(dt(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],h*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function wd(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,f){let p=(a-s)/c-(o-s)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+f)+(l-o)/f;p*=u,h*=u,r(a,o,p,h)},calc:function(s){let a=s*s,o=a*s;return t+e*s+n*a+i*o}}}var Ic=new X,$f=new wd,Jf=new wd,jf=new wd,rl=class extends $c{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new X){let i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Ic.subVectors(r[0],r[1]).add(r[0]),c=Ic);let f=r[o%s],p=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Ic.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ic),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),h),x=Math.pow(f.distanceToSquared(p),h),m=Math.pow(p.distanceToSquared(u),h);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),$f.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,g,x,m),Jf.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,g,x,m),jf.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&($f.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),Jf.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),jf.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return i.set($f.calc(l),Jf.calc(l),jf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new X().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function P1(t,e,n=2){let i=e&&e.length,r=i?e[0]*n:t.length,s=G0(t,0,r,n,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=U1(t,e,s,n)),t.length>80*n){o=1/0,l=1/0;let u=-1/0,f=-1/0;for(let p=n;p<r;p+=n){let h=t[p],g=t[p+1];h<o&&(o=h),g<l&&(l=g),h>u&&(u=h),g>f&&(f=g)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return sl(s,a,n,o,l,c,0),a}function G0(t,e,n,i,r){let s;if(r===Y1(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=Ym(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=Ym(a/i|0,t[a],t[a+1],s);return s&&Oa(s,s.next)&&(ol(s),s=s.next),s}function Ls(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Oa(n,n.next)||Xt(n.prev,n,n.next)===0)){if(ol(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function sl(t,e,n,i,r,s,a){if(!t)return;!a&&s&&V1(t,i,r,s);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(s?k1(t,i,r,s):L1(t)){e.push(l.i,t.i,c.i),ol(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=D1(Ls(t),e),sl(t,e,n,i,r,s,2)):a===2&&z1(t,e,n,i,r,s):sl(Ls(t),e,n,i,r,s,1);break}}}function L1(t){let e=t.prev,n=t,i=t.next;if(Xt(e,n,i)>=0)return!1;let r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,u=Math.min(r,s,a),f=Math.min(o,l,c),p=Math.max(r,s,a),h=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=p&&g.y>=f&&g.y<=h&&Ho(r,o,s,l,a,c,g.x,g.y)&&Xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function k1(t,e,n,i){let r=t.prev,s=t,a=t.next;if(Xt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,f=s.y,p=a.y,h=Math.min(o,l,c),g=Math.min(u,f,p),x=Math.max(o,l,c),m=Math.max(u,f,p),d=nd(h,g,e,n,i),v=nd(x,m,e,n,i),_=t.prevZ,y=t.nextZ;for(;_&&_.z>=d&&y&&y.z<=v;){if(_.x>=h&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&Ho(o,u,l,f,c,p,_.x,_.y)&&Xt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&Ho(o,u,l,f,c,p,y.x,y.y)&&Xt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=d;){if(_.x>=h&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&Ho(o,u,l,f,c,p,_.x,_.y)&&Xt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&Ho(o,u,l,f,c,p,y.x,y.y)&&Xt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function D1(t,e){let n=t;do{let i=n.prev,r=n.next.next;!Oa(i,r)&&X0(i,n,n.next,r)&&al(i,r)&&al(r,i)&&(e.push(i.i,n.i,r.i),ol(n),ol(n.next),n=t=r),n=n.next}while(n!==t);return Ls(n)}function z1(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&W1(a,o)){let l=q0(a,o);a=Ls(a,a.next),l=Ls(l,l.next),sl(a,e,n,i,r,s,0),sl(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function U1(t,e,n,i){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=G0(t,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(G1(c))}r.sort(N1);for(let s=0;s<r.length;s++)n=F1(r[s],n);return n}function N1(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function F1(t,e){let n=O1(t,e);if(!n)return e;let i=q0(n,t);return Ls(i,i.next),Ls(n,n.next)}function O1(t,e){let n=e,i=t.x,r=t.y,s=-1/0,a;if(Oa(t,n))return n;do{if(Oa(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let f=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>s&&(s=f,a=n.x<n.next.x?n:n.next,f===i))return a}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&W0(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){let f=Math.abs(r-n.y)/(i-n.x);al(n,t)&&(f<u||f===u&&(n.x>a.x||n.x===a.x&&B1(a,n)))&&(a=n,u=f)}n=n.next}while(n!==o);return a}function B1(t,e){return Xt(t.prev,t,e.prev)<0&&Xt(e.next,t,t.next)<0}function V1(t,e,n,i){let r=t;do r.z===0&&(r.z=nd(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,H1(r)}function H1(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function nd(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function G1(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function W0(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function Ho(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&W0(t,e,n,i,r,s,a,o)}function W1(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!X1(t,e)&&(al(t,e)&&al(e,t)&&q1(t,e)&&(Xt(t.prev,t,e.prev)||Xt(t,e.prev,e))||Oa(t,e)&&Xt(t.prev,t,t.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Oa(t,e){return t.x===e.x&&t.y===e.y}function X0(t,e,n,i){let r=Lc(Xt(t,e,n)),s=Lc(Xt(t,e,i)),a=Lc(Xt(n,i,t)),o=Lc(Xt(n,i,e));return!!(r!==s&&a!==o||r===0&&Pc(t,n,e)||s===0&&Pc(t,i,e)||a===0&&Pc(n,t,i)||o===0&&Pc(n,e,i))}function Pc(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Lc(t){return t>0?1:t<0?-1:0}function X1(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&X0(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function al(t,e){return Xt(t.prev,t,t.next)<0?Xt(t,e,t.next)>=0&&Xt(t,t.prev,e)>=0:Xt(t,e,t.prev)<0||Xt(t,t.next,e)<0}function q1(t,e){let n=t,i=!1,r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function q0(t,e){let n=id(t.i,t.x,t.y),i=id(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Ym(t,e,n,i){let r=id(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ol(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function id(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Y1(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}var rd=class{static triangulate(e,n,i=2){return P1(e,n,i)}},ll=class t{static area(e){let n=e.length,i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],r=[],s=[];Zm(e),$m(i,e);let a=e.length;n.forEach(Zm);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,$m(i,n[l]);let o=rd.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Zm(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function $m(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var cl=class t extends Zc{constructor(e=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Qn=class t extends Vt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,f=e/o,p=n/l,h=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let v=d*p-a;for(let _=0;_<c;_++){let y=_*f-s;g.push(y,-v,0),x.push(0,0,1),m.push(_/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let _=v+c*d,y=v+c*(d+1),M=v+1+c*(d+1),A=v+1+c*d;h.push(_,y,A),h.push(y,M,A)}this.setIndex(h),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(x,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var ul=class t extends Vt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new X,p=new X,h=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let v=[],_=d/i,y=0;d===0&&a===0?y=.5/n:d===i&&l===Math.PI&&(y=-.5/n);for(let M=0;M<=n;M++){let A=M/n;f.x=-e*Math.cos(r+A*s)*Math.sin(a+_*o),f.y=e*Math.cos(a+_*o),f.z=e*Math.sin(r+A*s)*Math.sin(a+_*o),g.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),m.push(A+y,1-_),v.push(c++)}u.push(v)}for(let d=0;d<i;d++)for(let v=0;v<n;v++){let _=u[d][v+1],y=u[d][v],M=u[d+1][v],A=u[d+1][v+1];(d!==0||a>0)&&h.push(_,y,A),(d!==i-1||l<Math.PI)&&h.push(y,M,A)}this.setIndex(h),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(x,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jc=class extends Qr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=C0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jc=class extends Qr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function kc(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Z1(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var ks=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],e<r)break e}a=n.length;break t}if(!(e>=s)){let o=n[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kc=class extends ks{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kf,endingEnd:Kf}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qf:s=e,o=2*n-i;break;case ed:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qf:a=e,l=2*i-n;break;case ed:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,h=this._weightNext,g=(i-n)/(r-n),x=g*g,m=x*g,d=-p*m+2*p*x-p*g,v=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,_=(-1-h)*m+(1.5+h)*x+.5*g,y=h*m-h*x;for(let M=0;M!==o;++M)s[M]=d*a[u+M]+v*a[c+M]+_*a[l+M]+y*a[f+M];return s}},Qc=class extends ks{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-n)/(r-n),f=1-u;for(let p=0;p!==o;++p)s[p]=a[c+p]*f+a[l+p]*u;return s}},eu=class extends ks{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ei=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=kc(n,this.TimeBufferType),this.values=kc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:kc(e.times,Array),values:kc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Go:n=this.InterpolantFactoryMethodDiscrete;break;case Oc:n=this.InterpolantFactoryMethodLinear;break;case Dc:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return Oc;case this.InterpolantFactoryMethodSmooth:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Z1(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Dc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*i,p=f-i,h=f+i;for(let g=0;g!==i;++g){let x=n[f+g];if(x!==n[p+g]||x!==n[h+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,p=a*i;for(let h=0;h!==i;++h)n[p+h]=n[f+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,r}};ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Oc;var ts=class extends ei{constructor(e,n,i){super(e,n,i)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Go;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var tu=class extends ei{constructor(e,n,i,r){super(e,n,i,r)}};tu.prototype.ValueTypeName="color";var nu=class extends ei{constructor(e,n,i,r){super(e,n,i,r)}};nu.prototype.ValueTypeName="number";var iu=class extends ks{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),c=e*o;for(let u=c+o;c!==u;c+=4)xr.slerpFlat(s,0,a,c-o,a,c,l);return s}},hl=class extends ei{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new iu(this.times,this.values,this.getValueSize(),e)}};hl.prototype.ValueTypeName="quaternion";hl.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends ei{constructor(e,n,i){super(e,n,i)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Go;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var ru=class extends ei{constructor(e,n,i,r){super(e,n,i,r)}};ru.prototype.ValueTypeName="vector";var su=class{constructor(e,n,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let h=c[f],g=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Y0=new su,au=class{constructor(e){this.manager=e!==void 0?e:Y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};au.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ba=class extends jo{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var ou=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Td="\\[\\]\\.:\\/",$1=new RegExp("["+Td+"]","g"),Ed="[^"+Td+"]",J1="[^"+Td.replace("\\.","")+"]",j1=/((?:WC+[\/:])*)/.source.replace("WC",Ed),K1=/(WCOD+)?/.source.replace("WCOD",J1),Q1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ed),e_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ed),t_=new RegExp("^"+j1+K1+Q1+e_+"$"),n_=["material","materials","bones","map"],sd=class{constructor(e,n,i){let r=i||Ft.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Ft=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($1,"")}static parseTrackName(e){let n=t_.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);n_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=sd;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BA=new Float32Array(1);function Ad(t,e,n,i){let r=i_(i);switch(n){case gd:return t*e;case Mu:return t*e/r.components*r.byteLength;case Su:return t*e/r.components*r.byteLength;case vd:return t*e*2/r.components*r.byteLength;case wu:return t*e*2/r.components*r.byteLength;case xd:return t*e*3/r.components*r.byteLength;case mi:return t*e*4/r.components*r.byteLength;case Tu:return t*e*4/r.components*r.byteLength;case pl:case ml:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case gl:case xl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Au:case bu:return Math.max(t,16)*Math.max(e,8)/4;case Eu:case Cu:return Math.max(t,8)*Math.max(e,8)/2;case Ru:case Iu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Pu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ku:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Du:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case zu:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Nu:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Bu:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Vu:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Gu:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Wu:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Xu:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case qu:case Yu:case Zu:return Math.ceil(t/4)*Math.ceil(e/4)*16;case $u:case Ju:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ju:case Ku:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function i_(t){switch(t){case Wi:case fd:return{byteLength:1,components:1};case Va:case dd:case Ha:return{byteLength:2,components:1};case yu:case _u:return{byteLength:2,components:4};case rs:case vu:case Pi:return{byteLength:4,components:1};case pd:case md:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function xg(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function s_(t){let e=new WeakMap;function n(o,l){let c=o.array,u=o.usage,f=c.byteLength,p=t.createBuffer();t.bindBuffer(l,p),t.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=t.SHORT;else if(c instanceof Uint32Array)h=t.UNSIGNED_INT;else if(c instanceof Int32Array)h=t.INT;else if(c instanceof Int8Array)h=t.BYTE;else if(c instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let u=l.array,f=l.updateRanges;if(t.bindBuffer(c,o),f.length===0)t.bufferSubData(c,0,u);else{f.sort((h,g)=>h.start-g.start);let p=0;for(let h=1;h<f.length;h++){let g=f[p],x=f[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,f[p]=x)}f.length=p+1;for(let h=0,g=f.length;h<g;h++){let x=f[h];t.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var a_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o_=`#ifdef USE_ALPHAHASH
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
#endif`,l_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f_=`#ifdef USE_AOMAP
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
#endif`,d_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p_=`#ifdef USE_BATCHING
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
#endif`,m_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y_=`#ifdef USE_IRIDESCENCE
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
#endif`,__=`#ifdef USE_BUMPMAP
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
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,b_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,R_=`#define PI 3.141592653589793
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
} // validated`,I_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,P_=`vec3 transformedNormal = objectNormal;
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
#endif`,L_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U_="gl_FragColor = linearToOutputTexel( gl_FragColor );",N_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F_=`#ifdef USE_ENVMAP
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
#endif`,O_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,B_=`#ifdef USE_ENVMAP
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
#endif`,V_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H_=`#ifdef USE_ENVMAP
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
#endif`,G_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y_=`#ifdef USE_GRADIENTMAP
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
}`,Z_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j_=`uniform bool receiveShadow;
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
#endif`,K_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iM=`PhysicalMaterial material;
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
#endif`,rM=`struct PhysicalMaterial {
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
}`,sM=`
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
#endif`,aM=`#if defined( RE_IndirectDiffuse )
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
#endif`,oM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mM=`#if defined( USE_POINTS_UV )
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
#endif`,gM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_M=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,MM=`#ifdef USE_MORPHTARGETS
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
#endif`,SM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,TM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,EM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,AM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bM=`#ifdef USE_NORMALMAP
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
#endif`,RM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,IM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,PM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,LM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,DM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,UM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,NM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,FM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,OM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,BM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,VM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,HM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,GM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,WM=`float getShadowMask() {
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
}`,XM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qM=`#ifdef USE_SKINNING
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
#endif`,YM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ZM=`#ifdef USE_SKINNING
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
#endif`,$M=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,JM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,KM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,QM=`#ifdef USE_TRANSMISSION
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
#endif`,eS=`#ifdef USE_TRANSMISSION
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
#endif`,tS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,aS=`uniform sampler2D t2D;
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
}`,oS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hS=`#include <common>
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
}`,fS=`#if DEPTH_PACKING == 3200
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
}`,dS=`#define DISTANCE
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
}`,pS=`#define DISTANCE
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
}`,mS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xS=`uniform float scale;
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
}`,vS=`uniform vec3 diffuse;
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
}`,yS=`#include <common>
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
}`,_S=`uniform vec3 diffuse;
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
}`,MS=`#define LAMBERT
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
}`,SS=`#define LAMBERT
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
}`,wS=`#define MATCAP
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
}`,TS=`#define MATCAP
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
}`,ES=`#define NORMAL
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
}`,AS=`#define NORMAL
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
}`,CS=`#define PHONG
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
}`,bS=`#define PHONG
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
}`,RS=`#define STANDARD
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
}`,IS=`#define STANDARD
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
}`,PS=`#define TOON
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
}`,LS=`#define TOON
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
}`,kS=`uniform float size;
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
}`,DS=`uniform vec3 diffuse;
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
}`,zS=`#include <common>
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
}`,US=`uniform vec3 color;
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
}`,NS=`uniform float rotation;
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
}`,FS=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:a_,alphahash_pars_fragment:o_,alphamap_fragment:l_,alphamap_pars_fragment:c_,alphatest_fragment:u_,alphatest_pars_fragment:h_,aomap_fragment:f_,aomap_pars_fragment:d_,batching_pars_vertex:p_,batching_vertex:m_,begin_vertex:g_,beginnormal_vertex:x_,bsdfs:v_,iridescence_fragment:y_,bumpmap_pars_fragment:__,clipping_planes_fragment:M_,clipping_planes_pars_fragment:S_,clipping_planes_pars_vertex:w_,clipping_planes_vertex:T_,color_fragment:E_,color_pars_fragment:A_,color_pars_vertex:C_,color_vertex:b_,common:R_,cube_uv_reflection_fragment:I_,defaultnormal_vertex:P_,displacementmap_pars_vertex:L_,displacementmap_vertex:k_,emissivemap_fragment:D_,emissivemap_pars_fragment:z_,colorspace_fragment:U_,colorspace_pars_fragment:N_,envmap_fragment:F_,envmap_common_pars_fragment:O_,envmap_pars_fragment:B_,envmap_pars_vertex:V_,envmap_physical_pars_fragment:K_,envmap_vertex:H_,fog_vertex:G_,fog_pars_vertex:W_,fog_fragment:X_,fog_pars_fragment:q_,gradientmap_pars_fragment:Y_,lightmap_pars_fragment:Z_,lights_lambert_fragment:$_,lights_lambert_pars_fragment:J_,lights_pars_begin:j_,lights_toon_fragment:Q_,lights_toon_pars_fragment:eM,lights_phong_fragment:tM,lights_phong_pars_fragment:nM,lights_physical_fragment:iM,lights_physical_pars_fragment:rM,lights_fragment_begin:sM,lights_fragment_maps:aM,lights_fragment_end:oM,logdepthbuf_fragment:lM,logdepthbuf_pars_fragment:cM,logdepthbuf_pars_vertex:uM,logdepthbuf_vertex:hM,map_fragment:fM,map_pars_fragment:dM,map_particle_fragment:pM,map_particle_pars_fragment:mM,metalnessmap_fragment:gM,metalnessmap_pars_fragment:xM,morphinstance_vertex:vM,morphcolor_vertex:yM,morphnormal_vertex:_M,morphtarget_pars_vertex:MM,morphtarget_vertex:SM,normal_fragment_begin:wM,normal_fragment_maps:TM,normal_pars_fragment:EM,normal_pars_vertex:AM,normal_vertex:CM,normalmap_pars_fragment:bM,clearcoat_normal_fragment_begin:RM,clearcoat_normal_fragment_maps:IM,clearcoat_pars_fragment:PM,iridescence_pars_fragment:LM,opaque_fragment:kM,packing:DM,premultiplied_alpha_fragment:zM,project_vertex:UM,dithering_fragment:NM,dithering_pars_fragment:FM,roughnessmap_fragment:OM,roughnessmap_pars_fragment:BM,shadowmap_pars_fragment:VM,shadowmap_pars_vertex:HM,shadowmap_vertex:GM,shadowmask_pars_fragment:WM,skinbase_vertex:XM,skinning_pars_vertex:qM,skinning_vertex:YM,skinnormal_vertex:ZM,specularmap_fragment:$M,specularmap_pars_fragment:JM,tonemapping_fragment:jM,tonemapping_pars_fragment:KM,transmission_fragment:QM,transmission_pars_fragment:eS,uv_pars_fragment:tS,uv_pars_vertex:nS,uv_vertex:iS,worldpos_vertex:rS,background_vert:sS,background_frag:aS,backgroundCube_vert:oS,backgroundCube_frag:lS,cube_vert:cS,cube_frag:uS,depth_vert:hS,depth_frag:fS,distanceRGBA_vert:dS,distanceRGBA_frag:pS,equirect_vert:mS,equirect_frag:gS,linedashed_vert:xS,linedashed_frag:vS,meshbasic_vert:yS,meshbasic_frag:_S,meshlambert_vert:MS,meshlambert_frag:SS,meshmatcap_vert:wS,meshmatcap_frag:TS,meshnormal_vert:ES,meshnormal_frag:AS,meshphong_vert:CS,meshphong_frag:bS,meshphysical_vert:RS,meshphysical_frag:IS,meshtoon_vert:PS,meshtoon_frag:LS,points_vert:kS,points_frag:DS,shadow_vert:zS,shadow_frag:US,sprite_vert:NS,sprite_frag:FS},Se={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Xi={basic:{uniforms:wn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:wn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new it(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:wn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:wn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:wn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new it(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:wn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:wn([Se.points,Se.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:wn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:wn([Se.common,Se.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:wn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:wn([Se.sprite,Se.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:wn([Se.common,Se.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:wn([Se.lights,Se.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Xi.physical={uniforms:wn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var eh={r:0,b:0,g:0},Ns=new Hi,OS=new kt;function BS(t,e,n,i,r,s,a){let o=new it(0),l=s===!0?0:1,c,u,f=null,p=0,h=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?n:e).get(y)),y}function x(_){let y=!1,M=g(_);M===null?d(o,l):M&&M.isColor&&(d(M,1),y=!0);let A=t.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(_,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===fl)?(u===void 0&&(u=new Qt(new Ua(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Us(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ns.copy(y.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(OS.makeRotationFromEuler(Ns)),u.material.toneMapped=yt.getTransfer(M.colorSpace)!==Ct,(f!==M||p!==M.version||h!==t.toneMapping)&&(u.material.needsUpdate=!0,f=M,p=M.version,h=t.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Qt(new Qn(2,2),new gn({name:"BackgroundMaterial",uniforms:Us(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=yt.getTransfer(M.colorSpace)!==Ct,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||p!==M.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,f=M,p=M.version,h=t.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,y){_.getRGB(eh,Sd(t)),i.buffers.color.setClear(eh.r,eh.g,eh.b,y,a)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(o,l)},render:x,addToRenderList:m,dispose:v}}function VS(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=p(null),s=r,a=!1;function o(E,P,D,U,O){let H=!1,N=f(U,D,P);s!==N&&(s=N,c(s.object)),H=h(E,U,D,O),H&&g(E,U,D,O),O!==null&&e.update(O,t.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(E,P,D,U),O!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return t.createVertexArray()}function c(E){return t.bindVertexArray(E)}function u(E){return t.deleteVertexArray(E)}function f(E,P,D){let U=D.wireframe===!0,O=i[E.id];O===void 0&&(O={},i[E.id]=O);let H=O[P.id];H===void 0&&(H={},O[P.id]=H);let N=H[U];return N===void 0&&(N=p(l()),H[U]=N),N}function p(E){let P=[],D=[],U=[];for(let O=0;O<n;O++)P[O]=0,D[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:U,object:E,attributes:{},index:null}}function h(E,P,D,U){let O=s.attributes,H=P.attributes,N=0,L=D.getAttributes();for(let F in L)if(L[F].location>=0){let se=O[F],Q=H[F];if(Q===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(Q=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(Q=E.instanceColor)),se===void 0||se.attribute!==Q||Q&&se.data!==Q.data)return!0;N++}return s.attributesNum!==N||s.index!==U}function g(E,P,D,U){let O={},H=P.attributes,N=0,L=D.getAttributes();for(let F in L)if(L[F].location>=0){let se=H[F];se===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(se=E.instanceColor));let Q={};Q.attribute=se,se&&se.data&&(Q.data=se.data),O[F]=Q,N++}s.attributes=O,s.attributesNum=N,s.index=U}function x(){let E=s.newAttributes;for(let P=0,D=E.length;P<D;P++)E[P]=0}function m(E){d(E,0)}function d(E,P){let D=s.newAttributes,U=s.enabledAttributes,O=s.attributeDivisors;D[E]=1,U[E]===0&&(t.enableVertexAttribArray(E),U[E]=1),O[E]!==P&&(t.vertexAttribDivisor(E,P),O[E]=P)}function v(){let E=s.newAttributes,P=s.enabledAttributes;for(let D=0,U=P.length;D<U;D++)P[D]!==E[D]&&(t.disableVertexAttribArray(D),P[D]=0)}function _(E,P,D,U,O,H,N){N===!0?t.vertexAttribIPointer(E,P,D,O,H):t.vertexAttribPointer(E,P,D,U,O,H)}function y(E,P,D,U){x();let O=U.attributes,H=D.getAttributes(),N=P.defaultAttributeValues;for(let L in H){let F=H[L];if(F.location>=0){let Z=O[L];if(Z===void 0&&(L==="instanceMatrix"&&E.instanceMatrix&&(Z=E.instanceMatrix),L==="instanceColor"&&E.instanceColor&&(Z=E.instanceColor)),Z!==void 0){let se=Z.normalized,Q=Z.itemSize,me=e.get(Z);if(me===void 0)continue;let Ue=me.buffer,ye=me.type,le=me.bytesPerElement,J=ye===t.INT||ye===t.UNSIGNED_INT||Z.gpuType===vu;if(Z.isInterleavedBufferAttribute){let V=Z.data,re=V.stride,ve=Z.offset;if(V.isInstancedInterleavedBuffer){for(let xe=0;xe<F.locationSize;xe++)d(F.location+xe,V.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let xe=0;xe<F.locationSize;xe++)m(F.location+xe);t.bindBuffer(t.ARRAY_BUFFER,Ue);for(let xe=0;xe<F.locationSize;xe++)_(F.location+xe,Q/F.locationSize,ye,se,re*le,(ve+Q/F.locationSize*xe)*le,J)}else{if(Z.isInstancedBufferAttribute){for(let V=0;V<F.locationSize;V++)d(F.location+V,Z.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let V=0;V<F.locationSize;V++)m(F.location+V);t.bindBuffer(t.ARRAY_BUFFER,Ue);for(let V=0;V<F.locationSize;V++)_(F.location+V,Q/F.locationSize,ye,se,Q*le,Q/F.locationSize*V*le,J)}}else if(N!==void 0){let se=N[L];if(se!==void 0)switch(se.length){case 2:t.vertexAttrib2fv(F.location,se);break;case 3:t.vertexAttrib3fv(F.location,se);break;case 4:t.vertexAttrib4fv(F.location,se);break;default:t.vertexAttrib1fv(F.location,se)}}}}v()}function M(){R();for(let E in i){let P=i[E];for(let D in P){let U=P[D];for(let O in U)u(U[O].object),delete U[O];delete P[D]}delete i[E]}}function A(E){if(i[E.id]===void 0)return;let P=i[E.id];for(let D in P){let U=P[D];for(let O in U)u(U[O].object),delete U[O];delete P[D]}delete i[E.id]}function S(E){for(let P in i){let D=i[P];if(D[E.id]===void 0)continue;let U=D[E.id];for(let O in U)u(U[O].object),delete U[O];delete D[E.id]}}function R(){w(),a=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function HS(t,e,n){let i;function r(c){i=c}function s(c,u){t.drawArrays(i,c,u),n.update(u,i,1)}function a(c,u,f){f!==0&&(t.drawArraysInstanced(i,c,u,f),n.update(u,i,f))}function o(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];n.update(h,i,1)}function l(c,u,f,p){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)a(c[g],u[g],p[g]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*p[x];n.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function GS(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(S){return!(S!==mi&&i.convert(S)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let R=S===Ha&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Wi&&i.convert(S)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Pi&&!R)}function l(S){if(S==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=n.logarithmicDepthBuffer===!0,p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,A=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:A}}function WS(t){let e=this,n=null,i=0,r=!1,s=!1,a=new Bi,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let h=f.length!==0||p||i!==0||r;return r=p,i=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){n=u(f,p,0)},this.setState=function(f,p,h){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=t.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let v=s?0:i,_=v*4,y=d.clippingState||null;l.value=y,y=u(g,p,_,h);for(let M=0;M!==_;++M)y[M]=n[M];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,p,h,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=h+x*4,v=p.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,y=h;_!==x;++_,y+=4)a.copy(f[_]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function XS(t){let e=new WeakMap;function n(a,o){return o===mu?a.mapping=Ds:o===gu&&(a.mapping=zs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===mu||o===gu)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new qc(l.height);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",r),n(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var qa=4,Z0=[.125,.215,.35,.446,.526,.582],Bs=20,Cd=new Ba,$0=new it,bd=null,Rd=0,Id=0,Pd=!1,Os=(1+Math.sqrt(5))/2,Xa=1/Os,J0=[new X(-Os,Xa,0),new X(Os,Xa,0),new X(-Xa,0,Os),new X(Xa,0,Os),new X(0,Os,-Xa),new X(0,Os,Xa),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],qS=new X,ih=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100,s={}){let{size:a=256,position:o=qS}=s;bd=this._renderer.getRenderTarget(),Rd=this._renderer.getActiveCubeFace(),Id=this._renderer.getActiveMipmapLevel(),Pd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Q0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=K0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bd,Rd,Id),this._renderer.xr.enabled=Pd,e.scissorTest=!1,th(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Ds||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bd=this._renderer.getRenderTarget(),Rd=this._renderer.getActiveCubeFace(),Id=this._renderer.getActiveMipmapLevel(),Pd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:Ha,format:mi,colorSpace:Rs,depthBuffer:!1},r=j0(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=j0(e,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=YS(s)),this._blurMaterial=ZS(s,e,n)}return r}_compileMaterial(e){let n=new Qt(this._lodPlanes[0],e);this._renderer.compile(n,Cd)}_sceneToCubeUV(e,n,i,r,s){let l=new ln(90,1,n,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,h=f.toneMapping;f.getClearColor($0),f.toneMapping=Sr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new vr({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),m=new Qt(new Ua,x),d=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,d=!0):(x.color.copy($0),d=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[_],s.y,s.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[_]));let M=this._cubeSize;th(r,y*M,_>2?M:0,M,M),f.setRenderTarget(r),d&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=p,e.background=v}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===Ds||e.mapping===zs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Q0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=K0());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Qt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;th(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Cd)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=J0[(r-s-1)%J0.length];this._blur(e,s-1,s,a,o)}n.autoClear=i}_blur(e,n,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Qt(this._lodPlanes[r],c),p=c.uniforms,h=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Bs-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):Bs;m>Bs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bs}`);let d=[],v=0;for(let S=0;S<Bs;++S){let R=S/x,w=Math.exp(-R*R/2);d.push(w),S===0?v+=w:S<m&&(v+=2*w)}for(let S=0;S<d.length;S++)d[S]=d[S]/v;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:_}=this;p.dTheta.value=g,p.mipInt.value=_-i;let y=this._sizeLods[r],M=3*y*(r>_-qa?r-_+qa:0),A=4*(this._cubeSize-y);th(n,M,A,3*y,2*y),l.setRenderTarget(n),l.render(f,Cd)}};function YS(t){let e=[],n=[],i=[],r=t,s=t-qa+1+Z0.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);n.push(o);let l=1/o;a>t-qa?l=Z0[a-t+qa-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,x=3,m=2,d=1,v=new Float32Array(x*g*h),_=new Float32Array(m*g*h),y=new Float32Array(d*g*h);for(let A=0;A<h;A++){let S=A%3*2/3-1,R=A>2?0:-1,w=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];v.set(w,x*g*A),_.set(p,m*g*A);let E=[A,A,A,A,A,A];y.set(E,d*g*A)}let M=new Vt;M.setAttribute("position",new Kt(v,x)),M.setAttribute("uv",new Kt(_,m)),M.setAttribute("faceIndex",new Kt(y,d)),e.push(M),r>qa&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function j0(t,e,n){let i=new fi(t,e,n);return i.texture.mapping=fl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function th(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function ZS(t,e,n){let i=new Float32Array(Bs),r=new X(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Vd(),fragmentShader:`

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
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function K0(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vd(),fragmentShader:`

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
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function Q0(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function Vd(){return`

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
	`}function $S(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===mu||l===gu,u=l===Ds||l===zs;if(c||u){let f=e.get(o),p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return n===null&&(n=new ih(t)),f=c?n.fromEquirectangular(o,f):n.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let h=o.image;return c&&h&&h.height>0||u&&h&&r(h)?(n===null&&(n=new ih(t)),f=c?n.fromEquirectangular(o):n.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function JS(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&ka("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function jS(t,e,n,i){let r={},s=new WeakMap;function a(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete r[p.id];let h=s.get(p);h&&(e.remove(h),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function o(f,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,n.memory.geometries++),p}function l(f){let p=f.attributes;for(let h in p)e.update(p[h],t.ARRAY_BUFFER)}function c(f){let p=[],h=f.index,g=f.attributes.position,x=0;if(h!==null){let v=h.array;x=h.version;for(let _=0,y=v.length;_<y;_+=3){let M=v[_+0],A=v[_+1],S=v[_+2];p.push(M,A,A,S,S,M)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let M=_+0,A=_+1,S=_+2;p.push(M,A,A,S,S,M)}}else return;let m=new(Md(p)?Jo:$o)(p,1);m.version=x;let d=s.get(f);d&&e.remove(d),s.set(f,m)}function u(f){let p=s.get(f);if(p){let h=f.index;h!==null&&p.version<h.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function KS(t,e,n){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,h){t.drawElements(i,h,s,p*a),n.update(h,i,1)}function c(p,h,g){g!==0&&(t.drawElementsInstanced(i,h,s,p*a,g),n.update(h,i,g))}function u(p,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,g);let m=0;for(let d=0;d<g;d++)m+=h[d];n.update(m,i,1)}function f(p,h,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/a,h[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,s,p,0,x,0,g);let d=0;for(let v=0;v<g;v++)d+=h[v]*x[v];n.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function QS(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function ew(t,e,n){let i=new WeakMap,r=new Zt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,p=i.get(o);if(p===void 0||p.count!==f){let w=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;h===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*M*4*f),S=new Yo(A,y,M,f);S.type=Pi,S.needsUpdate=!0;let R=_*4;for(let E=0;E<f;E++){let P=m[E],D=d[E],U=v[E],O=y*M*4*E;for(let H=0;H<P.count;H++){let N=H*R;h===!0&&(r.fromBufferAttribute(P,H),A[O+N+0]=r.x,A[O+N+1]=r.y,A[O+N+2]=r.z,A[O+N+3]=0),g===!0&&(r.fromBufferAttribute(D,H),A[O+N+4]=r.x,A[O+N+5]=r.y,A[O+N+6]=r.z,A[O+N+7]=0),x===!0&&(r.fromBufferAttribute(U,H),A[O+N+8]=r.x,A[O+N+9]=r.y,A[O+N+10]=r.z,A[O+N+11]=U.itemSize===4?r.w:1)}}p={count:f,texture:S,size:new Ze(y,M)},i.set(o,p),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",p.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:s}}function tw(t,e,n,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return f}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:a}}var vg=new Ln,eg=new nl(1,1),yg=new Yo,_g=new Wc,Mg=new Ko,tg=[],ng=[],ig=new Float32Array(16),rg=new Float32Array(9),sg=new Float32Array(4);function Za(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=tg[r];if(s===void 0&&(s=new Float32Array(r),tg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function nn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function rn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function sh(t,e){let n=ng[e];n===void 0&&(n=new Int32Array(e),ng[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function nw(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function iw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2fv(this.addr,e),rn(n,e)}}function rw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(nn(n,e))return;t.uniform3fv(this.addr,e),rn(n,e)}}function sw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4fv(this.addr,e),rn(n,e)}}function aw(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;sg.set(i),t.uniformMatrix2fv(this.addr,!1,sg),rn(n,i)}}function ow(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;rg.set(i),t.uniformMatrix3fv(this.addr,!1,rg),rn(n,i)}}function lw(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;ig.set(i),t.uniformMatrix4fv(this.addr,!1,ig),rn(n,i)}}function cw(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function uw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2iv(this.addr,e),rn(n,e)}}function hw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;t.uniform3iv(this.addr,e),rn(n,e)}}function fw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4iv(this.addr,e),rn(n,e)}}function dw(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function pw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2uiv(this.addr,e),rn(n,e)}}function mw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;t.uniform3uiv(this.addr,e),rn(n,e)}}function gw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4uiv(this.addr,e),rn(n,e)}}function xw(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(eg.compareFunction=yd,s=eg):s=vg,n.setTexture2D(e||s,r)}function vw(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||_g,r)}function yw(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||Mg,r)}function _w(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||yg,r)}function Mw(t){switch(t){case 5126:return nw;case 35664:return iw;case 35665:return rw;case 35666:return sw;case 35674:return aw;case 35675:return ow;case 35676:return lw;case 5124:case 35670:return cw;case 35667:case 35671:return uw;case 35668:case 35672:return hw;case 35669:case 35673:return fw;case 5125:return dw;case 36294:return pw;case 36295:return mw;case 36296:return gw;case 35678:case 36198:case 36298:case 36306:case 35682:return xw;case 35679:case 36299:case 36307:return vw;case 35680:case 36300:case 36308:case 36293:return yw;case 36289:case 36303:case 36311:case 36292:return _w}}function Sw(t,e){t.uniform1fv(this.addr,e)}function ww(t,e){let n=Za(e,this.size,2);t.uniform2fv(this.addr,n)}function Tw(t,e){let n=Za(e,this.size,3);t.uniform3fv(this.addr,n)}function Ew(t,e){let n=Za(e,this.size,4);t.uniform4fv(this.addr,n)}function Aw(t,e){let n=Za(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Cw(t,e){let n=Za(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function bw(t,e){let n=Za(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Rw(t,e){t.uniform1iv(this.addr,e)}function Iw(t,e){t.uniform2iv(this.addr,e)}function Pw(t,e){t.uniform3iv(this.addr,e)}function Lw(t,e){t.uniform4iv(this.addr,e)}function kw(t,e){t.uniform1uiv(this.addr,e)}function Dw(t,e){t.uniform2uiv(this.addr,e)}function zw(t,e){t.uniform3uiv(this.addr,e)}function Uw(t,e){t.uniform4uiv(this.addr,e)}function Nw(t,e,n){let i=this.cache,r=e.length,s=sh(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||vg,s[a])}function Fw(t,e,n){let i=this.cache,r=e.length,s=sh(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||_g,s[a])}function Ow(t,e,n){let i=this.cache,r=e.length,s=sh(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||Mg,s[a])}function Bw(t,e,n){let i=this.cache,r=e.length,s=sh(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||yg,s[a])}function Vw(t){switch(t){case 5126:return Sw;case 35664:return ww;case 35665:return Tw;case 35666:return Ew;case 35674:return Aw;case 35675:return Cw;case 35676:return bw;case 5124:case 35670:return Rw;case 35667:case 35671:return Iw;case 35668:case 35672:return Pw;case 35669:case 35673:return Lw;case 5125:return kw;case 36294:return Dw;case 36295:return zw;case 36296:return Uw;case 35678:case 36198:case 36298:case 36306:case 35682:return Nw;case 35679:case 36299:case 36307:return Fw;case 35680:case 36300:case 36308:case 36293:return Ow;case 36289:case 36303:case 36311:case 36292:return Bw}}var kd=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Mw(n.type)}},Dd=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Vw(n.type)}},zd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,n[o.id],i)}}},Ld=/(\w+)(\])?(\[|\.)?/g;function ag(t,e){t.seq.push(e),t.map[e.id]=e}function Hw(t,e,n){let i=t.name,r=i.length;for(Ld.lastIndex=0;;){let s=Ld.exec(i),a=Ld.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){ag(n,c===void 0?new kd(o,t,e):new Dd(o,t,e));break}else{let f=n.map[o];f===void 0&&(f=new zd(o),ag(n,f)),n=f}}}var Ya=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(n,r),a=e.getUniformLocation(n,s.name);Hw(s,a,this)}}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){let o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in n&&i.push(a)}return i}};function og(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Gw=37297,Ww=0;function Xw(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var lg=new at;function qw(t){yt._getMatrix(lg,yt.workingColorSpace,t);let e=`mat3( ${lg.elements.map(n=>n.toFixed(4))} )`;switch(yt.getTransfer(t)){case Wo:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function cg(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+Xw(t.getShaderSource(e),o)}else return s}function Yw(t,e){let n=qw(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Zw(t,e){let n;switch(e){case y0:n="Linear";break;case _0:n="Reinhard";break;case M0:n="Cineon";break;case S0:n="ACESFilmic";break;case T0:n="AgX";break;case E0:n="Neutral";break;case w0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var nh=new X;function $w(){yt.getLuminanceCoefficients(nh);let t=nh.x.toFixed(4),e=nh.y.toFixed(4),n=nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jw(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function jw(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Kw(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),a=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function vl(t){return t!==""}function ug(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(t){return t.replace(Qw,tT)}var eT=new Map;function tT(t,e){let n=ct[e];if(n===void 0){let i=eT.get(e);if(i!==void 0)n=ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ud(n)}var nT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fg(t){return t.replace(nT,iT)}function iT(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function dg(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function rT(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===od?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Km?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Gi&&(e="SHADOWMAP_TYPE_VSM"),e}function sT(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Ds:case zs:e="ENVMAP_TYPE_CUBE";break;case fl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function aT(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case zs:e="ENVMAP_MODE_REFRACTION";break}return e}function oT(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case ud:e="ENVMAP_BLENDING_MULTIPLY";break;case x0:e="ENVMAP_BLENDING_MIX";break;case v0:e="ENVMAP_BLENDING_ADD";break}return e}function lT(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function cT(t,e,n,i){let r=t.getContext(),s=n.defines,a=n.vertexShader,o=n.fragmentShader,l=rT(n),c=sT(n),u=aT(n),f=oT(n),p=lT(n),h=Jw(n),g=jw(s),x=r.createProgram(),m,d,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(vl).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(vl).join(`
`),d.length>0&&(d+=`
`)):(m=[dg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),d=[dg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Sr?"#define TONE_MAPPING":"",n.toneMapping!==Sr?ct.tonemapping_pars_fragment:"",n.toneMapping!==Sr?Zw("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Yw("linearToOutputTexel",n.outputColorSpace),$w(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(vl).join(`
`)),a=Ud(a),a=ug(a,n),a=hg(a,n),o=Ud(o),o=ug(o,n),o=hg(o,n),a=fg(a),o=fg(o),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",n.glslVersion===_d?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===_d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=v+m+a,y=v+d+o,M=og(r,r.VERTEX_SHADER,_),A=og(r,r.FRAGMENT_SHADER,y);r.attachShader(x,M),r.attachShader(x,A),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function S(P){if(t.debug.checkShaderErrors){let D=r.getProgramInfoLog(x)||"",U=r.getShaderInfoLog(M)||"",O=r.getShaderInfoLog(A)||"",H=D.trim(),N=U.trim(),L=O.trim(),F=!0,Z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(F=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,x,M,A);else{let se=cg(r,M,"vertex"),Q=cg(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+se+`
`+Q)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(N===""||L==="")&&(Z=!1);Z&&(P.diagnostics={runnable:F,programLog:H,vertexShader:{log:N,prefix:m},fragmentShader:{log:L,prefix:d}})}r.deleteShader(M),r.deleteShader(A),R=new Ya(r,x),w=Kw(r,x)}let R;this.getUniforms=function(){return R===void 0&&S(this),R};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(x,Gw)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ww++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=A,this}var uT=0,Nd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Fd(e),n.set(e,i)),i}},Fd=class{constructor(e){this.id=uT++,this.code=e,this.usedTimes=0}};function hT(t,e,n,i,r,s,a){let o=new Zo,l=new Nd,c=new Set,u=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures,h=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,E,P,D,U){let O=D.fog,H=U.geometry,N=w.isMeshStandardMaterial?D.environment:null,L=(w.isMeshStandardMaterial?n:e).get(w.envMap||N),F=L&&L.mapping===fl?L.image.height:null,Z=g[w.type];w.precision!==null&&(h=r.getMaxPrecision(w.precision),h!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",h,"instead."));let se=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Q=se!==void 0?se.length:0,me=0;H.morphAttributes.position!==void 0&&(me=1),H.morphAttributes.normal!==void 0&&(me=2),H.morphAttributes.color!==void 0&&(me=3);let Ue,ye,le,J;if(Z){let Et=Xi[Z];Ue=Et.vertexShader,ye=Et.fragmentShader}else Ue=w.vertexShader,ye=w.fragmentShader,l.update(w),le=l.getVertexShaderID(w),J=l.getFragmentShaderID(w);let V=t.getRenderTarget(),re=t.state.buffers.depth.getReversed(),ve=U.isInstancedMesh===!0,xe=U.isBatchedMesh===!0,Ie=!!w.map,qe=!!w.matcap,k=!!L,Je=!!w.aoMap,Ve=!!w.lightMap,Ce=!!w.bumpMap,ee=!!w.normalMap,gt=!!w.displacementMap,Ae=!!w.emissiveMap,je=!!w.metalnessMap,Ht=!!w.roughnessMap,Fe=w.anisotropy>0,I=w.clearcoat>0,C=w.dispersion>0,$=w.iridescence>0,ne=w.sheen>0,oe=w.transmission>0,q=Fe&&!!w.anisotropyMap,Le=I&&!!w.clearcoatMap,ge=I&&!!w.clearcoatNormalMap,ke=I&&!!w.clearcoatRoughnessMap,Ne=$&&!!w.iridescenceMap,he=$&&!!w.iridescenceThicknessMap,we=ne&&!!w.sheenColorMap,We=ne&&!!w.sheenRoughnessMap,Ee=!!w.specularMap,Me=!!w.specularColorMap,rt=!!w.specularIntensityMap,G=oe&&!!w.transmissionMap,pe=oe&&!!w.thicknessMap,_e=!!w.gradientMap,Pe=!!w.alphaMap,ue=w.alphaTest>0,ae=!!w.alphaHash,ze=!!w.extensions,st=Sr;w.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(st=t.toneMapping);let Ut={shaderID:Z,shaderType:w.type,shaderName:w.name,vertexShader:Ue,fragmentShader:ye,defines:w.defines,customVertexShaderID:le,customFragmentShaderID:J,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:h,batching:xe,batchingColor:xe&&U._colorsTexture!==null,instancing:ve,instancingColor:ve&&U.instanceColor!==null,instancingMorph:ve&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:V===null?t.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Rs,alphaToCoverage:!!w.alphaToCoverage,map:Ie,matcap:qe,envMap:k,envMapMode:k&&L.mapping,envMapCubeUVHeight:F,aoMap:Je,lightMap:Ve,bumpMap:Ce,normalMap:ee,displacementMap:p&&gt,emissiveMap:Ae,normalMapObjectSpace:ee&&w.normalMapType===I0,normalMapTangentSpace:ee&&w.normalMapType===R0,metalnessMap:je,roughnessMap:Ht,anisotropy:Fe,anisotropyMap:q,clearcoat:I,clearcoatMap:Le,clearcoatNormalMap:ge,clearcoatRoughnessMap:ke,dispersion:C,iridescence:$,iridescenceMap:Ne,iridescenceThicknessMap:he,sheen:ne,sheenColorMap:we,sheenRoughnessMap:We,specularMap:Ee,specularColorMap:Me,specularIntensityMap:rt,transmission:oe,transmissionMap:G,thicknessMap:pe,gradientMap:_e,opaque:w.transparent===!1&&w.blending===mr&&w.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ue,alphaHash:ae,combine:w.combine,mapUv:Ie&&x(w.map.channel),aoMapUv:Je&&x(w.aoMap.channel),lightMapUv:Ve&&x(w.lightMap.channel),bumpMapUv:Ce&&x(w.bumpMap.channel),normalMapUv:ee&&x(w.normalMap.channel),displacementMapUv:gt&&x(w.displacementMap.channel),emissiveMapUv:Ae&&x(w.emissiveMap.channel),metalnessMapUv:je&&x(w.metalnessMap.channel),roughnessMapUv:Ht&&x(w.roughnessMap.channel),anisotropyMapUv:q&&x(w.anisotropyMap.channel),clearcoatMapUv:Le&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ge&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:he&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:We&&x(w.sheenRoughnessMap.channel),specularMapUv:Ee&&x(w.specularMap.channel),specularColorMapUv:Me&&x(w.specularColorMap.channel),specularIntensityMapUv:rt&&x(w.specularIntensityMap.channel),transmissionMapUv:G&&x(w.transmissionMap.channel),thicknessMapUv:pe&&x(w.thicknessMap.channel),alphaMapUv:Pe&&x(w.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ee||Fe),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(Ie||Pe),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:re,skinning:U.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:me,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:st,decodeVideoTexture:Ie&&w.map.isVideoTexture===!0&&yt.getTransfer(w.map.colorSpace)===Ct,decodeVideoTextureEmissive:Ae&&w.emissiveMap.isVideoTexture===!0&&yt.getTransfer(w.emissiveMap.colorSpace)===Ct,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===qt,flipSided:w.side===xn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ze&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&w.extensions.multiDraw===!0||xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function d(w){let E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)E.push(P),E.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(v(E,w),_(E,w),E.push(t.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function v(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function _(w,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){let E=g[w.type],P;if(E){let D=Xi[E];P=V0.clone(D.uniforms)}else P=w.uniforms;return P}function M(w,E){let P;for(let D=0,U=u.length;D<U;D++){let O=u[D];if(O.cacheKey===E){P=O,++P.usedTimes;break}}return P===void 0&&(P=new cT(t,E,w,s),u.push(P)),P}function A(w){if(--w.usedTimes===0){let E=u.indexOf(w);u[E]=u[u.length-1],u.pop(),w.destroy()}}function S(w){l.remove(w)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:M,releaseProgram:A,releaseShaderCache:S,programs:u,dispose:R}}function fT(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function dT(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function pg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function mg(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(f,p,h,g,x,m){let d=t[e];return d===void 0?(d={id:f.id,object:f,geometry:p,material:h,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},t[e]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=h,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),e++,d}function o(f,p,h,g,x,m){let d=a(f,p,h,g,x,m);h.transmission>0?i.push(d):h.transparent===!0?r.push(d):n.push(d)}function l(f,p,h,g,x,m){let d=a(f,p,h,g,x,m);h.transmission>0?i.unshift(d):h.transparent===!0?r.unshift(d):n.unshift(d)}function c(f,p){n.length>1&&n.sort(f||dT),i.length>1&&i.sort(p||pg),r.length>1&&r.sort(p||pg)}function u(){for(let f=e,p=t.length;f<p;f++){let h=t[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function pT(){let t=new WeakMap;function e(i,r){let s=t.get(i),a;return s===void 0?(a=new mg,t.set(i,[a])):r>=s.length?(a=new mg,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function mT(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new X,color:new it};break;case"SpotLight":n={position:new X,direction:new X,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new X,color:new it,distance:0,decay:0};break;case"HemisphereLight":n={direction:new X,skyColor:new it,groundColor:new it};break;case"RectAreaLight":n={color:new it,position:new X,halfWidth:new X,halfHeight:new X};break}return t[e.id]=n,n}}}function gT(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var xT=0;function vT(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function yT(t){let e=new mT,n=gT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);let r=new X,s=new kt,a=new kt;function o(c){let u=0,f=0,p=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let h=0,g=0,x=0,m=0,d=0,v=0,_=0,y=0,M=0,A=0,S=0;c.sort(vT);for(let w=0,E=c.length;w<E;w++){let P=c[w],D=P.color,U=P.intensity,O=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=D.r*U,f+=D.g*U,p+=D.b*U;else if(P.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(P.sh.coefficients[N],U);S++}else if(P.isDirectionalLight){let N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let L=P.shadow,F=n.get(P);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize=L.mapSize,i.directionalShadow[h]=F,i.directionalShadowMap[h]=H,i.directionalShadowMatrix[h]=P.shadow.matrix,v++}i.directional[h]=N,h++}else if(P.isSpotLight){let N=e.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(D).multiplyScalar(U),N.distance=O,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,i.spot[x]=N;let L=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,L.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[x]=L.matrix,P.castShadow){let F=n.get(P);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize=L.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=H,y++}x++}else if(P.isRectAreaLight){let N=e.get(P);N.color.copy(D).multiplyScalar(U),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=N,m++}else if(P.isPointLight){let N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){let L=P.shadow,F=n.get(P);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize=L.mapSize,F.shadowCameraNear=L.camera.near,F.shadowCameraFar=L.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=P.shadow.matrix,_++}i.point[g]=N,g++}else if(P.isHemisphereLight){let N=e.get(P);N.skyColor.copy(P.color).multiplyScalar(U),N.groundColor.copy(P.groundColor).multiplyScalar(U),i.hemi[d]=N,d++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=p;let R=i.hash;(R.directionalLength!==h||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==v||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==M||R.numLightProbes!==S)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+M-A,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=S,R.directionalLength=h,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=v,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=M,R.numLightProbes=S,i.version=xT++)}function l(c,u){let f=0,p=0,h=0,g=0,x=0,m=u.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let _=c[d];if(_.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(_.isSpotLight){let y=i.spot[h];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(_.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let y=i.point[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function gg(t){let e=new yT(t),n=[],i=[];function r(u){c.camera=u,n.length=0,i.length=0}function s(u){n.push(u)}function a(u){i.push(u)}function o(){e.setup(n)}function l(u){e.setupView(n,u)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function _T(t){let e=new WeakMap;function n(r,s=0){let a=e.get(r),o;return a===void 0?(o=new gg(t),e.set(r,[o])):s>=a.length?(o=new gg(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var MT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ST=`uniform sampler2D shadow_pass;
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
}`;function wT(t,e,n){let i=new tl,r=new Ze,s=new Ze,a=new Zt,o=new Jc({depthPacking:b0}),l=new jc,c={},u=n.maxTextureSize,f={[Ri]:xn,[xn]:Ri,[qt]:qt},p=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:MT,fragmentShader:ST}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new Vt;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=od;let d=this.type;this.render=function(A,S,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let w=t.getRenderTarget(),E=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),D=t.state;D.setBlending(Mr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=d!==Gi&&this.type===Gi,O=d===Gi&&this.type!==Gi;for(let H=0,N=A.length;H<N;H++){let L=A[H],F=L.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let Z=F.getFrameExtents();if(r.multiply(Z),s.copy(F.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Z.x),r.x=s.x*Z.x,F.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Z.y),r.y=s.y*Z.y,F.mapSize.y=s.y)),F.map===null||U===!0||O===!0){let Q=this.type!==Gi?{minFilter:Hn,magFilter:Hn}:{};F.map!==null&&F.map.dispose(),F.map=new fi(r.x,r.y,Q),F.map.texture.name=L.name+".shadowMap",F.camera.updateProjectionMatrix()}t.setRenderTarget(F.map),t.clear();let se=F.getViewportCount();for(let Q=0;Q<se;Q++){let me=F.getViewport(Q);a.set(s.x*me.x,s.y*me.y,s.x*me.z,s.y*me.w),D.viewport(a),F.updateMatrices(L,Q),i=F.getFrustum(),y(S,R,F.camera,L,this.type)}F.isPointLightShadow!==!0&&this.type===Gi&&v(F,R),F.needsUpdate=!1}d=this.type,m.needsUpdate=!1,t.setRenderTarget(w,E,P)};function v(A,S){let R=e.update(x);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new fi(r.x,r.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(S,null,R,p,x,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(S,null,R,h,x,null)}function _(A,S,R,w){let E=null,P=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)E=P;else if(E=R.isPointLight===!0?l:o,t.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let D=E.uuid,U=S.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let H=O[U];H===void 0&&(H=E.clone(),O[U]=H,S.addEventListener("dispose",M)),E=H}if(E.visible=S.visible,E.wireframe=S.wireframe,w===Gi?E.side=S.shadowSide!==null?S.shadowSide:S.side:E.side=S.shadowSide!==null?S.shadowSide:f[S.side],E.alphaMap=S.alphaMap,E.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,E.map=S.map,E.clipShadows=S.clipShadows,E.clippingPlanes=S.clippingPlanes,E.clipIntersection=S.clipIntersection,E.displacementMap=S.displacementMap,E.displacementScale=S.displacementScale,E.displacementBias=S.displacementBias,E.wireframeLinewidth=S.wireframeLinewidth,E.linewidth=S.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=t.properties.get(E);D.light=R}return E}function y(A,S,R,w,E){if(A.visible===!1)return;if(A.layers.test(S.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===Gi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let U=e.update(A),O=A.material;if(Array.isArray(O)){let H=U.groups;for(let N=0,L=H.length;N<L;N++){let F=H[N],Z=O[F.materialIndex];if(Z&&Z.visible){let se=_(A,Z,w,E);A.onBeforeShadow(t,A,S,R,U,se,F),t.renderBufferDirect(R,null,U,se,A,F),A.onAfterShadow(t,A,S,R,U,se,F)}}}else if(O.visible){let H=_(A,O,w,E);A.onBeforeShadow(t,A,S,R,U,H,null),t.renderBufferDirect(R,null,U,H,A,null),A.onAfterShadow(t,A,S,R,U,H,null)}}let D=A.children;for(let U=0,O=D.length;U<O;U++)y(D[U],S,R,w,E)}function M(A){A.target.removeEventListener("dispose",M);for(let R in c){let w=c[R],E=A.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}var TT={[lu]:cu,[uu]:du,[hu]:pu,[bs]:fu,[cu]:lu,[du]:uu,[pu]:hu,[fu]:bs};function ET(t,e){function n(){let G=!1,pe=new Zt,_e=null,Pe=new Zt(0,0,0,0);return{setMask:function(ue){_e!==ue&&!G&&(t.colorMask(ue,ue,ue,ue),_e=ue)},setLocked:function(ue){G=ue},setClear:function(ue,ae,ze,st,Ut){Ut===!0&&(ue*=st,ae*=st,ze*=st),pe.set(ue,ae,ze,st),Pe.equals(pe)===!1&&(t.clearColor(ue,ae,ze,st),Pe.copy(pe))},reset:function(){G=!1,_e=null,Pe.set(-1,0,0,0)}}}function i(){let G=!1,pe=!1,_e=null,Pe=null,ue=null;return{setReversed:function(ae){if(pe!==ae){let ze=e.get("EXT_clip_control");ae?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),pe=ae;let st=ue;ue=null,this.setClear(st)}},getReversed:function(){return pe},setTest:function(ae){ae?V(t.DEPTH_TEST):re(t.DEPTH_TEST)},setMask:function(ae){_e!==ae&&!G&&(t.depthMask(ae),_e=ae)},setFunc:function(ae){if(pe&&(ae=TT[ae]),Pe!==ae){switch(ae){case lu:t.depthFunc(t.NEVER);break;case cu:t.depthFunc(t.ALWAYS);break;case uu:t.depthFunc(t.LESS);break;case bs:t.depthFunc(t.LEQUAL);break;case hu:t.depthFunc(t.EQUAL);break;case fu:t.depthFunc(t.GEQUAL);break;case du:t.depthFunc(t.GREATER);break;case pu:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Pe=ae}},setLocked:function(ae){G=ae},setClear:function(ae){ue!==ae&&(pe&&(ae=1-ae),t.clearDepth(ae),ue=ae)},reset:function(){G=!1,_e=null,Pe=null,ue=null,pe=!1}}}function r(){let G=!1,pe=null,_e=null,Pe=null,ue=null,ae=null,ze=null,st=null,Ut=null;return{setTest:function(Et){G||(Et?V(t.STENCIL_TEST):re(t.STENCIL_TEST))},setMask:function(Et){pe!==Et&&!G&&(t.stencilMask(Et),pe=Et)},setFunc:function(Et,or,Oi){(_e!==Et||Pe!==or||ue!==Oi)&&(t.stencilFunc(Et,or,Oi),_e=Et,Pe=or,ue=Oi)},setOp:function(Et,or,Oi){(ae!==Et||ze!==or||st!==Oi)&&(t.stencilOp(Et,or,Oi),ae=Et,ze=or,st=Oi)},setLocked:function(Et){G=Et},setClear:function(Et){Ut!==Et&&(t.clearStencil(Et),Ut=Et)},reset:function(){G=!1,pe=null,_e=null,Pe=null,ue=null,ae=null,ze=null,st=null,Ut=null}}}let s=new n,a=new i,o=new r,l=new WeakMap,c=new WeakMap,u={},f={},p=new WeakMap,h=[],g=null,x=!1,m=null,d=null,v=null,_=null,y=null,M=null,A=null,S=new it(0,0,0),R=0,w=!1,E=null,P=null,D=null,U=null,O=null,H=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,L=0,F=t.getParameter(t.VERSION);F.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=L>=1):F.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=L>=2);let Z=null,se={},Q=t.getParameter(t.SCISSOR_BOX),me=t.getParameter(t.VIEWPORT),Ue=new Zt().fromArray(Q),ye=new Zt().fromArray(me);function le(G,pe,_e,Pe){let ue=new Uint8Array(4),ae=t.createTexture();t.bindTexture(G,ae),t.texParameteri(G,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(G,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ze=0;ze<_e;ze++)G===t.TEXTURE_3D||G===t.TEXTURE_2D_ARRAY?t.texImage3D(pe,0,t.RGBA,1,1,Pe,0,t.RGBA,t.UNSIGNED_BYTE,ue):t.texImage2D(pe+ze,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ue);return ae}let J={};J[t.TEXTURE_2D]=le(t.TEXTURE_2D,t.TEXTURE_2D,1),J[t.TEXTURE_CUBE_MAP]=le(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[t.TEXTURE_2D_ARRAY]=le(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),J[t.TEXTURE_3D]=le(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),V(t.DEPTH_TEST),a.setFunc(bs),Ce(!1),ee(ad),V(t.CULL_FACE),Je(Mr);function V(G){u[G]!==!0&&(t.enable(G),u[G]=!0)}function re(G){u[G]!==!1&&(t.disable(G),u[G]=!1)}function ve(G,pe){return f[G]!==pe?(t.bindFramebuffer(G,pe),f[G]=pe,G===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=pe),G===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=pe),!0):!1}function xe(G,pe){let _e=h,Pe=!1;if(G){_e=p.get(pe),_e===void 0&&(_e=[],p.set(pe,_e));let ue=G.textures;if(_e.length!==ue.length||_e[0]!==t.COLOR_ATTACHMENT0){for(let ae=0,ze=ue.length;ae<ze;ae++)_e[ae]=t.COLOR_ATTACHMENT0+ae;_e.length=ue.length,Pe=!0}}else _e[0]!==t.BACK&&(_e[0]=t.BACK,Pe=!0);Pe&&t.drawBuffers(_e)}function Ie(G){return g!==G?(t.useProgram(G),g=G,!0):!1}let qe={[Kr]:t.FUNC_ADD,[e0]:t.FUNC_SUBTRACT,[t0]:t.FUNC_REVERSE_SUBTRACT};qe[n0]=t.MIN,qe[i0]=t.MAX;let k={[r0]:t.ZERO,[s0]:t.ONE,[a0]:t.SRC_COLOR,[zc]:t.SRC_ALPHA,[f0]:t.SRC_ALPHA_SATURATE,[u0]:t.DST_COLOR,[l0]:t.DST_ALPHA,[o0]:t.ONE_MINUS_SRC_COLOR,[Uc]:t.ONE_MINUS_SRC_ALPHA,[h0]:t.ONE_MINUS_DST_COLOR,[c0]:t.ONE_MINUS_DST_ALPHA,[d0]:t.CONSTANT_COLOR,[p0]:t.ONE_MINUS_CONSTANT_COLOR,[m0]:t.CONSTANT_ALPHA,[g0]:t.ONE_MINUS_CONSTANT_ALPHA};function Je(G,pe,_e,Pe,ue,ae,ze,st,Ut,Et){if(G===Mr){x===!0&&(re(t.BLEND),x=!1);return}if(x===!1&&(V(t.BLEND),x=!0),G!==Qm){if(G!==m||Et!==w){if((d!==Kr||y!==Kr)&&(t.blendEquation(t.FUNC_ADD),d=Kr,y=Kr),Et)switch(G){case mr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ti:t.blendFunc(t.ONE,t.ONE);break;case ld:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case cd:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case mr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ti:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case ld:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,_=null,M=null,A=null,S.set(0,0,0),R=0,m=G,w=Et}return}ue=ue||pe,ae=ae||_e,ze=ze||Pe,(pe!==d||ue!==y)&&(t.blendEquationSeparate(qe[pe],qe[ue]),d=pe,y=ue),(_e!==v||Pe!==_||ae!==M||ze!==A)&&(t.blendFuncSeparate(k[_e],k[Pe],k[ae],k[ze]),v=_e,_=Pe,M=ae,A=ze),(st.equals(S)===!1||Ut!==R)&&(t.blendColor(st.r,st.g,st.b,Ut),S.copy(st),R=Ut),m=G,w=!1}function Ve(G,pe){G.side===qt?re(t.CULL_FACE):V(t.CULL_FACE);let _e=G.side===xn;pe&&(_e=!_e),Ce(_e),G.blending===mr&&G.transparent===!1?Je(Mr):Je(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);let Pe=G.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ae(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?V(t.SAMPLE_ALPHA_TO_COVERAGE):re(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(G){E!==G&&(G?t.frontFace(t.CW):t.frontFace(t.CCW),E=G)}function ee(G){G!==Jm?(V(t.CULL_FACE),G!==P&&(G===ad?t.cullFace(t.BACK):G===jm?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):re(t.CULL_FACE),P=G}function gt(G){G!==D&&(N&&t.lineWidth(G),D=G)}function Ae(G,pe,_e){G?(V(t.POLYGON_OFFSET_FILL),(U!==pe||O!==_e)&&(t.polygonOffset(pe,_e),U=pe,O=_e)):re(t.POLYGON_OFFSET_FILL)}function je(G){G?V(t.SCISSOR_TEST):re(t.SCISSOR_TEST)}function Ht(G){G===void 0&&(G=t.TEXTURE0+H-1),Z!==G&&(t.activeTexture(G),Z=G)}function Fe(G,pe,_e){_e===void 0&&(Z===null?_e=t.TEXTURE0+H-1:_e=Z);let Pe=se[_e];Pe===void 0&&(Pe={type:void 0,texture:void 0},se[_e]=Pe),(Pe.type!==G||Pe.texture!==pe)&&(Z!==_e&&(t.activeTexture(_e),Z=_e),t.bindTexture(G,pe||J[G]),Pe.type=G,Pe.texture=pe)}function I(){let G=se[Z];G!==void 0&&G.type!==void 0&&(t.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function C(){try{t.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(){try{t.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ne(){try{t.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function oe(){try{t.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function q(){try{t.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Le(){try{t.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{t.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ke(){try{t.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ne(){try{t.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function he(){try{t.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(G){Ue.equals(G)===!1&&(t.scissor(G.x,G.y,G.z,G.w),Ue.copy(G))}function We(G){ye.equals(G)===!1&&(t.viewport(G.x,G.y,G.z,G.w),ye.copy(G))}function Ee(G,pe){let _e=c.get(pe);_e===void 0&&(_e=new WeakMap,c.set(pe,_e));let Pe=_e.get(G);Pe===void 0&&(Pe=t.getUniformBlockIndex(pe,G.name),_e.set(G,Pe))}function Me(G,pe){let Pe=c.get(pe).get(G);l.get(pe)!==Pe&&(t.uniformBlockBinding(pe,Pe,G.__bindingPointIndex),l.set(pe,Pe))}function rt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},Z=null,se={},f={},p=new WeakMap,h=[],g=null,x=!1,m=null,d=null,v=null,_=null,y=null,M=null,A=null,S=new it(0,0,0),R=0,w=!1,E=null,P=null,D=null,U=null,O=null,Ue.set(0,0,t.canvas.width,t.canvas.height),ye.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:V,disable:re,bindFramebuffer:ve,drawBuffers:xe,useProgram:Ie,setBlending:Je,setMaterial:Ve,setFlipSided:Ce,setCullFace:ee,setLineWidth:gt,setPolygonOffset:Ae,setScissorTest:je,activeTexture:Ht,bindTexture:Fe,unbindTexture:I,compressedTexImage2D:C,compressedTexImage3D:$,texImage2D:Ne,texImage3D:he,updateUBOMapping:Ee,uniformBlockBinding:Me,texStorage2D:ge,texStorage3D:ke,texSubImage2D:ne,texSubImage3D:oe,compressedTexSubImage2D:q,compressedTexSubImage3D:Le,scissor:we,viewport:We,reset:rt}}function AT(t,e,n,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,u=new WeakMap,f,p=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,C){return h?new OffscreenCanvas(I,C):qo("canvas")}function x(I,C,$){let ne=1,oe=Fe(I);if((oe.width>$||oe.height>$)&&(ne=$/Math.max(oe.width,oe.height)),ne<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let q=Math.floor(ne*oe.width),Le=Math.floor(ne*oe.height);f===void 0&&(f=g(q,Le));let ge=C?g(q,Le):f;return ge.width=q,ge.height=Le,ge.getContext("2d").drawImage(I,0,0,q,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+q+"x"+Le+")."),ge}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){t.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?t.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(I,C,$,ne,oe=!1){if(I!==null){if(t[I]!==void 0)return t[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let q=C;if(C===t.RED&&($===t.FLOAT&&(q=t.R32F),$===t.HALF_FLOAT&&(q=t.R16F),$===t.UNSIGNED_BYTE&&(q=t.R8)),C===t.RED_INTEGER&&($===t.UNSIGNED_BYTE&&(q=t.R8UI),$===t.UNSIGNED_SHORT&&(q=t.R16UI),$===t.UNSIGNED_INT&&(q=t.R32UI),$===t.BYTE&&(q=t.R8I),$===t.SHORT&&(q=t.R16I),$===t.INT&&(q=t.R32I)),C===t.RG&&($===t.FLOAT&&(q=t.RG32F),$===t.HALF_FLOAT&&(q=t.RG16F),$===t.UNSIGNED_BYTE&&(q=t.RG8)),C===t.RG_INTEGER&&($===t.UNSIGNED_BYTE&&(q=t.RG8UI),$===t.UNSIGNED_SHORT&&(q=t.RG16UI),$===t.UNSIGNED_INT&&(q=t.RG32UI),$===t.BYTE&&(q=t.RG8I),$===t.SHORT&&(q=t.RG16I),$===t.INT&&(q=t.RG32I)),C===t.RGB_INTEGER&&($===t.UNSIGNED_BYTE&&(q=t.RGB8UI),$===t.UNSIGNED_SHORT&&(q=t.RGB16UI),$===t.UNSIGNED_INT&&(q=t.RGB32UI),$===t.BYTE&&(q=t.RGB8I),$===t.SHORT&&(q=t.RGB16I),$===t.INT&&(q=t.RGB32I)),C===t.RGBA_INTEGER&&($===t.UNSIGNED_BYTE&&(q=t.RGBA8UI),$===t.UNSIGNED_SHORT&&(q=t.RGBA16UI),$===t.UNSIGNED_INT&&(q=t.RGBA32UI),$===t.BYTE&&(q=t.RGBA8I),$===t.SHORT&&(q=t.RGBA16I),$===t.INT&&(q=t.RGBA32I)),C===t.RGB&&($===t.UNSIGNED_INT_5_9_9_9_REV&&(q=t.RGB9_E5),$===t.UNSIGNED_INT_10F_11F_11F_REV&&(q=t.R11F_G11F_B10F)),C===t.RGBA){let Le=oe?Wo:yt.getTransfer(ne);$===t.FLOAT&&(q=t.RGBA32F),$===t.HALF_FLOAT&&(q=t.RGBA16F),$===t.UNSIGNED_BYTE&&(q=Le===Ct?t.SRGB8_ALPHA8:t.RGBA8),$===t.UNSIGNED_SHORT_4_4_4_4&&(q=t.RGBA4),$===t.UNSIGNED_SHORT_5_5_5_1&&(q=t.RGB5_A1)}return(q===t.R16F||q===t.R32F||q===t.RG16F||q===t.RG32F||q===t.RGBA16F||q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function y(I,C){let $;return I?C===null||C===rs||C===Ga?$=t.DEPTH24_STENCIL8:C===Pi?$=t.DEPTH32F_STENCIL8:C===Va&&($=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===rs||C===Ga?$=t.DEPTH_COMPONENT24:C===Pi?$=t.DEPTH_COMPONENT32F:C===Va&&($=t.DEPTH_COMPONENT16),$}function M(I,C){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Hn&&I.minFilter!==Ii?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function A(I){let C=I.target;C.removeEventListener("dispose",A),R(C),C.isVideoTexture&&u.delete(C)}function S(I){let C=I.target;C.removeEventListener("dispose",S),E(C)}function R(I){let C=i.get(I);if(C.__webglInit===void 0)return;let $=I.source,ne=p.get($);if(ne){let oe=ne[C.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&w(I),Object.keys(ne).length===0&&p.delete($)}i.remove(I)}function w(I){let C=i.get(I);t.deleteTexture(C.__webglTexture);let $=I.source,ne=p.get($);delete ne[C.__cacheKey],a.memory.textures--}function E(I){let C=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(C.__webglFramebuffer[ne]))for(let oe=0;oe<C.__webglFramebuffer[ne].length;oe++)t.deleteFramebuffer(C.__webglFramebuffer[ne][oe]);else t.deleteFramebuffer(C.__webglFramebuffer[ne]);C.__webglDepthbuffer&&t.deleteRenderbuffer(C.__webglDepthbuffer[ne])}else{if(Array.isArray(C.__webglFramebuffer))for(let ne=0;ne<C.__webglFramebuffer.length;ne++)t.deleteFramebuffer(C.__webglFramebuffer[ne]);else t.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&t.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&t.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ne=0;ne<C.__webglColorRenderbuffer.length;ne++)C.__webglColorRenderbuffer[ne]&&t.deleteRenderbuffer(C.__webglColorRenderbuffer[ne]);C.__webglDepthRenderbuffer&&t.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let $=I.textures;for(let ne=0,oe=$.length;ne<oe;ne++){let q=i.get($[ne]);q.__webglTexture&&(t.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove($[ne])}i.remove(I)}let P=0;function D(){P=0}function U(){let I=P;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),P+=1,I}function O(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function H(I,C){let $=i.get(I);if(I.isVideoTexture&&je(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&$.__version!==I.version){let ne=I.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J($,I,C);return}}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,$.__webglTexture,t.TEXTURE0+C)}function N(I,C){let $=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){J($,I,C);return}n.bindTexture(t.TEXTURE_2D_ARRAY,$.__webglTexture,t.TEXTURE0+C)}function L(I,C){let $=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){J($,I,C);return}n.bindTexture(t.TEXTURE_3D,$.__webglTexture,t.TEXTURE0+C)}function F(I,C){let $=i.get(I);if(I.version>0&&$.__version!==I.version){V($,I,C);return}n.bindTexture(t.TEXTURE_CUBE_MAP,$.__webglTexture,t.TEXTURE0+C)}let Z={[Nc]:t.REPEAT,[Jr]:t.CLAMP_TO_EDGE,[Fc]:t.MIRRORED_REPEAT},se={[Hn]:t.NEAREST,[A0]:t.NEAREST_MIPMAP_NEAREST,[dl]:t.NEAREST_MIPMAP_LINEAR,[Ii]:t.LINEAR,[xu]:t.LINEAR_MIPMAP_NEAREST,[is]:t.LINEAR_MIPMAP_LINEAR},Q={[P0]:t.NEVER,[N0]:t.ALWAYS,[L0]:t.LESS,[yd]:t.LEQUAL,[k0]:t.EQUAL,[U0]:t.GEQUAL,[D0]:t.GREATER,[z0]:t.NOTEQUAL};function me(I,C){if(C.type===Pi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Ii||C.magFilter===xu||C.magFilter===dl||C.magFilter===is||C.minFilter===Ii||C.minFilter===xu||C.minFilter===dl||C.minFilter===is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(I,t.TEXTURE_WRAP_S,Z[C.wrapS]),t.texParameteri(I,t.TEXTURE_WRAP_T,Z[C.wrapT]),(I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)&&t.texParameteri(I,t.TEXTURE_WRAP_R,Z[C.wrapR]),t.texParameteri(I,t.TEXTURE_MAG_FILTER,se[C.magFilter]),t.texParameteri(I,t.TEXTURE_MIN_FILTER,se[C.minFilter]),C.compareFunction&&(t.texParameteri(I,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(I,t.TEXTURE_COMPARE_FUNC,Q[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Hn||C.minFilter!==dl&&C.minFilter!==is||C.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");t.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Ue(I,C){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",A));let ne=C.source,oe=p.get(ne);oe===void 0&&(oe={},p.set(ne,oe));let q=O(C);if(q!==I.__cacheKey){oe[q]===void 0&&(oe[q]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,$=!0),oe[q].usedTimes++;let Le=oe[I.__cacheKey];Le!==void 0&&(oe[I.__cacheKey].usedTimes--,Le.usedTimes===0&&w(C)),I.__cacheKey=q,I.__webglTexture=oe[q].texture}return $}function ye(I,C,$){return Math.floor(Math.floor(I/$)/C)}function le(I,C,$,ne){let q=I.updateRanges;if(q.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,C.width,C.height,$,ne,C.data);else{q.sort((he,we)=>he.start-we.start);let Le=0;for(let he=1;he<q.length;he++){let we=q[Le],We=q[he],Ee=we.start+we.count,Me=ye(We.start,C.width,4),rt=ye(we.start,C.width,4);We.start<=Ee+1&&Me===rt&&ye(We.start+We.count-1,C.width,4)===Me?we.count=Math.max(we.count,We.start+We.count-we.start):(++Le,q[Le]=We)}q.length=Le+1;let ge=t.getParameter(t.UNPACK_ROW_LENGTH),ke=t.getParameter(t.UNPACK_SKIP_PIXELS),Ne=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,C.width);for(let he=0,we=q.length;he<we;he++){let We=q[he],Ee=Math.floor(We.start/4),Me=Math.ceil(We.count/4),rt=Ee%C.width,G=Math.floor(Ee/C.width),pe=Me,_e=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,rt),t.pixelStorei(t.UNPACK_SKIP_ROWS,G),n.texSubImage2D(t.TEXTURE_2D,0,rt,G,pe,_e,$,ne,C.data)}I.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,ge),t.pixelStorei(t.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(t.UNPACK_SKIP_ROWS,Ne)}}function J(I,C,$){let ne=t.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ne=t.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ne=t.TEXTURE_3D);let oe=Ue(I,C),q=C.source;n.bindTexture(ne,I.__webglTexture,t.TEXTURE0+$);let Le=i.get(q);if(q.version!==Le.__version||oe===!0){n.activeTexture(t.TEXTURE0+$);let ge=yt.getPrimaries(yt.workingColorSpace),ke=C.colorSpace===wr?null:yt.getPrimaries(C.colorSpace),Ne=C.colorSpace===wr||ge===ke?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let he=x(C.image,!1,r.maxTextureSize);he=Ht(C,he);let we=s.convert(C.format,C.colorSpace),We=s.convert(C.type),Ee=_(C.internalFormat,we,We,C.colorSpace,C.isVideoTexture);me(ne,C);let Me,rt=C.mipmaps,G=C.isVideoTexture!==!0,pe=Le.__version===void 0||oe===!0,_e=q.dataReady,Pe=M(C,he);if(C.isDepthTexture)Ee=y(C.format===Wa,C.type),pe&&(G?n.texStorage2D(t.TEXTURE_2D,1,Ee,he.width,he.height):n.texImage2D(t.TEXTURE_2D,0,Ee,he.width,he.height,0,we,We,null));else if(C.isDataTexture)if(rt.length>0){G&&pe&&n.texStorage2D(t.TEXTURE_2D,Pe,Ee,rt[0].width,rt[0].height);for(let ue=0,ae=rt.length;ue<ae;ue++)Me=rt[ue],G?_e&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,Me.width,Me.height,we,We,Me.data):n.texImage2D(t.TEXTURE_2D,ue,Ee,Me.width,Me.height,0,we,We,Me.data);C.generateMipmaps=!1}else G?(pe&&n.texStorage2D(t.TEXTURE_2D,Pe,Ee,he.width,he.height),_e&&le(C,he,we,We)):n.texImage2D(t.TEXTURE_2D,0,Ee,he.width,he.height,0,we,We,he.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){G&&pe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Pe,Ee,rt[0].width,rt[0].height,he.depth);for(let ue=0,ae=rt.length;ue<ae;ue++)if(Me=rt[ue],C.format!==mi)if(we!==null)if(G){if(_e)if(C.layerUpdates.size>0){let ze=Ad(Me.width,Me.height,C.format,C.type);for(let st of C.layerUpdates){let Ut=Me.data.subarray(st*ze/Me.data.BYTES_PER_ELEMENT,(st+1)*ze/Me.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,st,Me.width,Me.height,1,we,Ut)}C.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,Me.width,Me.height,he.depth,we,Me.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ue,Ee,Me.width,Me.height,he.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?_e&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,Me.width,Me.height,he.depth,we,We,Me.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ue,Ee,Me.width,Me.height,he.depth,0,we,We,Me.data)}else{G&&pe&&n.texStorage2D(t.TEXTURE_2D,Pe,Ee,rt[0].width,rt[0].height);for(let ue=0,ae=rt.length;ue<ae;ue++)Me=rt[ue],C.format!==mi?we!==null?G?_e&&n.compressedTexSubImage2D(t.TEXTURE_2D,ue,0,0,Me.width,Me.height,we,Me.data):n.compressedTexImage2D(t.TEXTURE_2D,ue,Ee,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?_e&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,Me.width,Me.height,we,We,Me.data):n.texImage2D(t.TEXTURE_2D,ue,Ee,Me.width,Me.height,0,we,We,Me.data)}else if(C.isDataArrayTexture)if(G){if(pe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Pe,Ee,he.width,he.height,he.depth),_e)if(C.layerUpdates.size>0){let ue=Ad(he.width,he.height,C.format,C.type);for(let ae of C.layerUpdates){let ze=he.data.subarray(ae*ue/he.data.BYTES_PER_ELEMENT,(ae+1)*ue/he.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ae,he.width,he.height,1,we,We,ze)}C.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,we,We,he.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ee,he.width,he.height,he.depth,0,we,We,he.data);else if(C.isData3DTexture)G?(pe&&n.texStorage3D(t.TEXTURE_3D,Pe,Ee,he.width,he.height,he.depth),_e&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,we,We,he.data)):n.texImage3D(t.TEXTURE_3D,0,Ee,he.width,he.height,he.depth,0,we,We,he.data);else if(C.isFramebufferTexture){if(pe)if(G)n.texStorage2D(t.TEXTURE_2D,Pe,Ee,he.width,he.height);else{let ue=he.width,ae=he.height;for(let ze=0;ze<Pe;ze++)n.texImage2D(t.TEXTURE_2D,ze,Ee,ue,ae,0,we,We,null),ue>>=1,ae>>=1}}else if(rt.length>0){if(G&&pe){let ue=Fe(rt[0]);n.texStorage2D(t.TEXTURE_2D,Pe,Ee,ue.width,ue.height)}for(let ue=0,ae=rt.length;ue<ae;ue++)Me=rt[ue],G?_e&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,we,We,Me):n.texImage2D(t.TEXTURE_2D,ue,Ee,we,We,Me);C.generateMipmaps=!1}else if(G){if(pe){let ue=Fe(he);n.texStorage2D(t.TEXTURE_2D,Pe,Ee,ue.width,ue.height)}_e&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,we,We,he)}else n.texImage2D(t.TEXTURE_2D,0,Ee,we,We,he);m(C)&&d(ne),Le.__version=q.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function V(I,C,$){if(C.image.length!==6)return;let ne=Ue(I,C),oe=C.source;n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+$);let q=i.get(oe);if(oe.version!==q.__version||ne===!0){n.activeTexture(t.TEXTURE0+$);let Le=yt.getPrimaries(yt.workingColorSpace),ge=C.colorSpace===wr?null:yt.getPrimaries(C.colorSpace),ke=C.colorSpace===wr||Le===ge?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Ne=C.isCompressedTexture||C.image[0].isCompressedTexture,he=C.image[0]&&C.image[0].isDataTexture,we=[];for(let ae=0;ae<6;ae++)!Ne&&!he?we[ae]=x(C.image[ae],!0,r.maxCubemapSize):we[ae]=he?C.image[ae].image:C.image[ae],we[ae]=Ht(C,we[ae]);let We=we[0],Ee=s.convert(C.format,C.colorSpace),Me=s.convert(C.type),rt=_(C.internalFormat,Ee,Me,C.colorSpace),G=C.isVideoTexture!==!0,pe=q.__version===void 0||ne===!0,_e=oe.dataReady,Pe=M(C,We);me(t.TEXTURE_CUBE_MAP,C);let ue;if(Ne){G&&pe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Pe,rt,We.width,We.height);for(let ae=0;ae<6;ae++){ue=we[ae].mipmaps;for(let ze=0;ze<ue.length;ze++){let st=ue[ze];C.format!==mi?Ee!==null?G?_e&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze,0,0,st.width,st.height,Ee,st.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze,rt,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?_e&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze,0,0,st.width,st.height,Ee,Me,st.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze,rt,st.width,st.height,0,Ee,Me,st.data)}}}else{if(ue=C.mipmaps,G&&pe){ue.length>0&&Pe++;let ae=Fe(we[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Pe,rt,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(he){G?_e&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,we[ae].width,we[ae].height,Ee,Me,we[ae].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,rt,we[ae].width,we[ae].height,0,Ee,Me,we[ae].data);for(let ze=0;ze<ue.length;ze++){let Ut=ue[ze].image[ae].image;G?_e&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze+1,0,0,Ut.width,Ut.height,Ee,Me,Ut.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze+1,rt,Ut.width,Ut.height,0,Ee,Me,Ut.data)}}else{G?_e&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ee,Me,we[ae]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,rt,Ee,Me,we[ae]);for(let ze=0;ze<ue.length;ze++){let st=ue[ze];G?_e&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze+1,0,0,Ee,Me,st.image[ae]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ze+1,rt,Ee,Me,st.image[ae])}}}m(C)&&d(t.TEXTURE_CUBE_MAP),q.__version=oe.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function re(I,C,$,ne,oe,q){let Le=s.convert($.format,$.colorSpace),ge=s.convert($.type),ke=_($.internalFormat,Le,ge,$.colorSpace),Ne=i.get(C),he=i.get($);if(he.__renderTarget=C,!Ne.__hasExternalTextures){let we=Math.max(1,C.width>>q),We=Math.max(1,C.height>>q);oe===t.TEXTURE_3D||oe===t.TEXTURE_2D_ARRAY?n.texImage3D(oe,q,ke,we,We,C.depth,0,Le,ge,null):n.texImage2D(oe,q,ke,we,We,0,Le,ge,null)}n.bindFramebuffer(t.FRAMEBUFFER,I),Ae(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ne,oe,he.__webglTexture,0,gt(C)):(oe===t.TEXTURE_2D||oe>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ne,oe,he.__webglTexture,q),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ve(I,C,$){if(t.bindRenderbuffer(t.RENDERBUFFER,I),C.depthBuffer){let ne=C.depthTexture,oe=ne&&ne.isDepthTexture?ne.type:null,q=y(C.stencilBuffer,oe),Le=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=gt(C);Ae(C)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ge,q,C.width,C.height):$?t.renderbufferStorageMultisample(t.RENDERBUFFER,ge,q,C.width,C.height):t.renderbufferStorage(t.RENDERBUFFER,q,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Le,t.RENDERBUFFER,I)}else{let ne=C.textures;for(let oe=0;oe<ne.length;oe++){let q=ne[oe],Le=s.convert(q.format,q.colorSpace),ge=s.convert(q.type),ke=_(q.internalFormat,Le,ge,q.colorSpace),Ne=gt(C);$&&Ae(C)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ne,ke,C.width,C.height):Ae(C)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ne,ke,C.width,C.height):t.renderbufferStorage(t.RENDERBUFFER,ke,C.width,C.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function xe(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=i.get(C.depthTexture);ne.__renderTarget=C,(!ne.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),H(C.depthTexture,0);let oe=ne.__webglTexture,q=gt(C);if(C.depthTexture.format===La)Ae(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,oe,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,oe,0);else if(C.depthTexture.format===Wa)Ae(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,oe,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ie(I){let C=i.get(I),$=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){let ne=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ne){let oe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ne.removeEventListener("dispose",oe)};ne.addEventListener("dispose",oe),C.__depthDisposeCallback=oe}C.__boundDepthTexture=ne}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let ne=I.texture.mipmaps;ne&&ne.length>0?xe(C.__webglFramebuffer[0],I):xe(C.__webglFramebuffer,I)}else if($){C.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer[ne]),C.__webglDepthbuffer[ne]===void 0)C.__webglDepthbuffer[ne]=t.createRenderbuffer(),ve(C.__webglDepthbuffer[ne],I,!1);else{let oe=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=C.__webglDepthbuffer[ne];t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,oe,t.RENDERBUFFER,q)}}else{let ne=I.texture.mipmaps;if(ne&&ne.length>0?n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=t.createRenderbuffer(),ve(C.__webglDepthbuffer,I,!1);else{let oe=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=C.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,oe,t.RENDERBUFFER,q)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function qe(I,C,$){let ne=i.get(I);C!==void 0&&re(ne.__webglFramebuffer,I,I.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),$!==void 0&&Ie(I)}function k(I){let C=I.texture,$=i.get(I),ne=i.get(C);I.addEventListener("dispose",S);let oe=I.textures,q=I.isWebGLCubeRenderTarget===!0,Le=oe.length>1;if(Le||(ne.__webglTexture===void 0&&(ne.__webglTexture=t.createTexture()),ne.__version=C.version,a.memory.textures++),q){$.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer[ge]=[];for(let ke=0;ke<C.mipmaps.length;ke++)$.__webglFramebuffer[ge][ke]=t.createFramebuffer()}else $.__webglFramebuffer[ge]=t.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer=[];for(let ge=0;ge<C.mipmaps.length;ge++)$.__webglFramebuffer[ge]=t.createFramebuffer()}else $.__webglFramebuffer=t.createFramebuffer();if(Le)for(let ge=0,ke=oe.length;ge<ke;ge++){let Ne=i.get(oe[ge]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=t.createTexture(),a.memory.textures++)}if(I.samples>0&&Ae(I)===!1){$.__webglMultisampledFramebuffer=t.createFramebuffer(),$.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ge=0;ge<oe.length;ge++){let ke=oe[ge];$.__webglColorRenderbuffer[ge]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,$.__webglColorRenderbuffer[ge]);let Ne=s.convert(ke.format,ke.colorSpace),he=s.convert(ke.type),we=_(ke.internalFormat,Ne,he,ke.colorSpace,I.isXRRenderTarget===!0),We=gt(I);t.renderbufferStorageMultisample(t.RENDERBUFFER,We,we,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,$.__webglColorRenderbuffer[ge])}t.bindRenderbuffer(t.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=t.createRenderbuffer(),ve($.__webglDepthRenderbuffer,I,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(q){n.bindTexture(t.TEXTURE_CUBE_MAP,ne.__webglTexture),me(t.TEXTURE_CUBE_MAP,C);for(let ge=0;ge<6;ge++)if(C.mipmaps&&C.mipmaps.length>0)for(let ke=0;ke<C.mipmaps.length;ke++)re($.__webglFramebuffer[ge][ke],I,C,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke);else re($.__webglFramebuffer[ge],I,C,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(C)&&d(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Le){for(let ge=0,ke=oe.length;ge<ke;ge++){let Ne=oe[ge],he=i.get(Ne),we=t.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(we=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(we,he.__webglTexture),me(we,Ne),re($.__webglFramebuffer,I,Ne,t.COLOR_ATTACHMENT0+ge,we,0),m(Ne)&&d(we)}n.unbindTexture()}else{let ge=t.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ge=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ge,ne.__webglTexture),me(ge,C),C.mipmaps&&C.mipmaps.length>0)for(let ke=0;ke<C.mipmaps.length;ke++)re($.__webglFramebuffer[ke],I,C,t.COLOR_ATTACHMENT0,ge,ke);else re($.__webglFramebuffer,I,C,t.COLOR_ATTACHMENT0,ge,0);m(C)&&d(ge),n.unbindTexture()}I.depthBuffer&&Ie(I)}function Je(I){let C=I.textures;for(let $=0,ne=C.length;$<ne;$++){let oe=C[$];if(m(oe)){let q=v(I),Le=i.get(oe).__webglTexture;n.bindTexture(q,Le),d(q),n.unbindTexture()}}}let Ve=[],Ce=[];function ee(I){if(I.samples>0){if(Ae(I)===!1){let C=I.textures,$=I.width,ne=I.height,oe=t.COLOR_BUFFER_BIT,q=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Le=i.get(I),ge=C.length>1;if(ge)for(let Ne=0;Ne<C.length;Ne++)n.bindFramebuffer(t.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ne,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Le.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ne,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let ke=I.texture.mipmaps;ke&&ke.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ne=0;Ne<C.length;Ne++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(oe|=t.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(oe|=t.STENCIL_BUFFER_BIT)),ge){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Le.__webglColorRenderbuffer[Ne]);let he=i.get(C[Ne]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,he,0)}t.blitFramebuffer(0,0,$,ne,0,0,$,ne,oe,t.NEAREST),l===!0&&(Ve.length=0,Ce.length=0,Ve.push(t.COLOR_ATTACHMENT0+Ne),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ve.push(q),Ce.push(q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ce)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ve))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ge)for(let Ne=0;Ne<C.length;Ne++){n.bindFramebuffer(t.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ne,t.RENDERBUFFER,Le.__webglColorRenderbuffer[Ne]);let he=i.get(C[Ne]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Le.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ne,t.TEXTURE_2D,he,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let C=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[C])}}}function gt(I){return Math.min(r.maxSamples,I.samples)}function Ae(I){let C=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function je(I){let C=a.render.frame;u.get(I)!==C&&(u.set(I,C),I.update())}function Ht(I,C){let $=I.colorSpace,ne=I.format,oe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==Rs&&$!==wr&&(yt.getTransfer($)===Ct?(ne!==mi||oe!==Wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),C}function Fe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=N,this.setTexture3D=L,this.setTextureCube=F,this.rebindTextures=qe,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Ae}function CT(t,e){function n(i,r=wr){let s,a=yt.getTransfer(r);if(i===Wi)return t.UNSIGNED_BYTE;if(i===yu)return t.UNSIGNED_SHORT_4_4_4_4;if(i===_u)return t.UNSIGNED_SHORT_5_5_5_1;if(i===pd)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===md)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===fd)return t.BYTE;if(i===dd)return t.SHORT;if(i===Va)return t.UNSIGNED_SHORT;if(i===vu)return t.INT;if(i===rs)return t.UNSIGNED_INT;if(i===Pi)return t.FLOAT;if(i===Ha)return t.HALF_FLOAT;if(i===gd)return t.ALPHA;if(i===xd)return t.RGB;if(i===mi)return t.RGBA;if(i===La)return t.DEPTH_COMPONENT;if(i===Wa)return t.DEPTH_STENCIL;if(i===Mu)return t.RED;if(i===Su)return t.RED_INTEGER;if(i===vd)return t.RG;if(i===wu)return t.RG_INTEGER;if(i===Tu)return t.RGBA_INTEGER;if(i===pl||i===ml||i===gl||i===xl)if(a===Ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===pl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===pl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ml)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eu||i===Au||i===Cu||i===bu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Eu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Au)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ru||i===Iu||i===Pu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ru||i===Iu)return a===Ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Pu)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Lu||i===ku||i===Du||i===zu||i===Uu||i===Nu||i===Fu||i===Ou||i===Bu||i===Vu||i===Hu||i===Gu||i===Wu||i===Xu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Lu)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ku)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Du)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zu)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uu)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nu)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fu)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ou)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bu)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vu)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hu)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gu)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wu)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xu)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qu||i===Yu||i===Zu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===qu)return a===Ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$u||i===Ju||i===ju||i===Ku)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===$u)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ju)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ju)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ku)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ga?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var bT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RT=`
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

}`,Od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new il(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new gn({vertexShader:bT,fragmentShader:RT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Qt(new Qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bd=class extends gr{constructor(e,n){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,p=null,h=null,g=null,x=typeof XRWebGLBinding<"u",m=new Od,d={},v=n.getContextAttributes(),_=null,y=null,M=[],A=[],S=new Ze,R=null,w=new ln;w.viewport=new Zt;let E=new ln;E.viewport=new Zt;let P=[w,E],D=new ou,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let V=M[J];return V===void 0&&(V=new Na,M[J]=V),V.getTargetRaySpace()},this.getControllerGrip=function(J){let V=M[J];return V===void 0&&(V=new Na,M[J]=V),V.getGripSpace()},this.getHand=function(J){let V=M[J];return V===void 0&&(V=new Na,M[J]=V),V.getHandSpace()};function H(J){let V=A.indexOf(J.inputSource);if(V===-1)return;let re=M[V];re!==void 0&&(re.update(J.inputSource,J.frame,c||a),re.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",L);for(let J=0;J<M.length;J++){let V=A[J];V!==null&&(A[J]=null,M[J].disconnect(V))}U=null,O=null,m.reset();for(let J in d)delete d[J];e.setRenderTarget(_),h=null,p=null,f=null,r=null,y=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",N),r.addEventListener("inputsourceschange",L),v.xrCompatible!==!0&&await n.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ve=null,xe=null;v.depth&&(xe=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,re=v.stencil?Wa:La,ve=v.stencil?Ga:rs);let Ie={colorFormat:n.RGBA8,depthFormat:xe,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(Ie),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new fi(p.textureWidth,p.textureHeight,{format:mi,type:Wi,depthTexture:new nl(p.textureWidth,p.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,n,re),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new fi(h.framebufferWidth,h.framebufferHeight,{format:mi,type:Wi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function L(J){for(let V=0;V<J.removed.length;V++){let re=J.removed[V],ve=A.indexOf(re);ve>=0&&(A[ve]=null,M[ve].disconnect(re))}for(let V=0;V<J.added.length;V++){let re=J.added[V],ve=A.indexOf(re);if(ve===-1){for(let Ie=0;Ie<M.length;Ie++)if(Ie>=A.length){A.push(re),ve=Ie;break}else if(A[Ie]===null){A[Ie]=re,ve=Ie;break}if(ve===-1)break}let xe=M[ve];xe&&xe.connect(re)}}let F=new X,Z=new X;function se(J,V,re){F.setFromMatrixPosition(V.matrixWorld),Z.setFromMatrixPosition(re.matrixWorld);let ve=F.distanceTo(Z),xe=V.projectionMatrix.elements,Ie=re.projectionMatrix.elements,qe=xe[14]/(xe[10]-1),k=xe[14]/(xe[10]+1),Je=(xe[9]+1)/xe[5],Ve=(xe[9]-1)/xe[5],Ce=(xe[8]-1)/xe[0],ee=(Ie[8]+1)/Ie[0],gt=qe*Ce,Ae=qe*ee,je=ve/(-Ce+ee),Ht=je*-Ce;if(V.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ht),J.translateZ(je),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),xe[10]===-1)J.projectionMatrix.copy(V.projectionMatrix),J.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let Fe=qe+je,I=k+je,C=gt-Ht,$=Ae+(ve-Ht),ne=Je*k/I*Fe,oe=Ve*k/I*Fe;J.projectionMatrix.makePerspective(C,$,ne,oe,Fe,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Q(J,V){V===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(V.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let V=J.near,re=J.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&(re=m.depthFar)),D.near=E.near=w.near=V,D.far=E.far=w.far=re,(U!==D.near||O!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,O=D.far),D.layers.mask=J.layers.mask|6,w.layers.mask=D.layers.mask&3,E.layers.mask=D.layers.mask&5;let ve=J.parent,xe=D.cameras;Q(D,ve);for(let Ie=0;Ie<xe.length;Ie++)Q(xe[Ie],ve);xe.length===2?se(D,w,E):D.projectionMatrix.copy(w.projectionMatrix),me(J,D,ve)};function me(J,V,re){re===null?J.matrix.copy(V.matrixWorld):(J.matrix.copy(re.matrixWorld),J.matrix.invert(),J.matrix.multiply(V.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(V.projectionMatrix),J.projectionMatrixInverse.copy(V.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Vc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(p===null&&h===null))return l},this.setFoveation=function(J){l=J,p!==null&&(p.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return d[J]};let Ue=null;function ye(J,V){if(u=V.getViewerPose(c||a),g=V,u!==null){let re=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let ve=!1;re.length!==D.cameras.length&&(D.cameras.length=0,ve=!0);for(let k=0;k<re.length;k++){let Je=re[k],Ve=null;if(h!==null)Ve=h.getViewport(Je);else{let ee=f.getViewSubImage(p,Je);Ve=ee.viewport,k===0&&(e.setRenderTargetTextures(y,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(y))}let Ce=P[k];Ce===void 0&&(Ce=new ln,Ce.layers.enable(k),Ce.viewport=new Zt,P[k]=Ce),Ce.matrix.fromArray(Je.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Je.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),k===0&&(D.matrix.copy(Ce.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ve===!0&&D.cameras.push(Ce)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let k=f.getDepthInformation(re[0]);k&&k.isValid&&k.texture&&m.init(k,r.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let k=0;k<re.length;k++){let Je=re[k].camera;if(Je){let Ve=d[Je];Ve||(Ve=new il,d[Je]=Ve);let Ce=f.getCameraImage(Je);Ve.sourceTexture=Ce}}}}for(let re=0;re<M.length;re++){let ve=A[re],xe=M[re];ve!==null&&xe!==void 0&&xe.update(ve,V,c||a)}Ue&&Ue(J,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),g=null}let le=new xg;le.setAnimationLoop(ye),this.setAnimationLoop=function(J){Ue=J},this.dispose=function(){}}},Fs=new Hi,IT=new kt;function PT(t,e){function n(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Sd(t)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,v,_,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),p(m,d),d.isMeshPhysicalMaterial&&h(m,d,y)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,v,_):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,n(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===xn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,n(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===xn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,n(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,n(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d),_=v.envMap,y=v.envMapRotation;_&&(m.envMap.value=_,Fs.copy(y),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),m.envMapRotation.value.setFromMatrix4(IT.makeRotationFromEuler(Fs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=_*.5,d.map&&(m.map.value=d.map,n(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function h(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===xn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function LT(t,e,n,i){let r={},s={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function c(v,_){let y=r[v.id];y===void 0&&(g(v),y=u(v),r[v.id]=y,v.addEventListener("dispose",m));let M=_.program;i.updateUBOMapping(v,M);let A=e.render.frame;s[v.id]!==A&&(p(v),s[v.id]=A)}function u(v){let _=f();v.__bindingPointIndex=_;let y=t.createBuffer(),M=v.__size,A=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,M,A),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,y),y}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let _=r[v.id],y=v.uniforms,M=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let A=0,S=y.length;A<S;A++){let R=Array.isArray(y[A])?y[A]:[y[A]];for(let w=0,E=R.length;w<E;w++){let P=R[w];if(h(P,A,w,M)===!0){let D=P.__offset,U=Array.isArray(P.value)?P.value:[P.value],O=0;for(let H=0;H<U.length;H++){let N=U[H],L=x(N);typeof N=="number"||typeof N=="boolean"?(P.__data[0]=N,t.bufferSubData(t.UNIFORM_BUFFER,D+O,P.__data)):N.isMatrix3?(P.__data[0]=N.elements[0],P.__data[1]=N.elements[1],P.__data[2]=N.elements[2],P.__data[3]=0,P.__data[4]=N.elements[3],P.__data[5]=N.elements[4],P.__data[6]=N.elements[5],P.__data[7]=0,P.__data[8]=N.elements[6],P.__data[9]=N.elements[7],P.__data[10]=N.elements[8],P.__data[11]=0):(N.toArray(P.__data,O),O+=L.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,D,P.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(v,_,y,M){let A=v.value,S=_+"_"+y;if(M[S]===void 0)return typeof A=="number"||typeof A=="boolean"?M[S]=A:M[S]=A.clone(),!0;{let R=M[S];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return M[S]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(v){let _=v.uniforms,y=0,M=16;for(let S=0,R=_.length;S<R;S++){let w=Array.isArray(_[S])?_[S]:[_[S]];for(let E=0,P=w.length;E<P;E++){let D=w[E],U=Array.isArray(D.value)?D.value:[D.value];for(let O=0,H=U.length;O<H;O++){let N=U[O],L=x(N),F=y%M,Z=F%L.boundary,se=F+Z;y+=Z,se!==0&&M-se<L.storage&&(y+=M-se),D.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=L.storage}}}let A=y%M;return A>0&&(y+=M-A),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),t.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function d(){for(let v in r)t.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:l,update:c,dispose:d}}var rh=class{constructor(e={}){let{canvas:n=F0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,v=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=on;let A=0,S=0,R=null,w=-1,E=null,P=new Zt,D=new Zt,U=null,O=new it(0),H=0,N=n.width,L=n.height,F=1,Z=null,se=null,Q=new Zt(0,0,N,L),me=new Zt(0,0,N,L),Ue=!1,ye=new tl,le=!1,J=!1,V=new kt,re=new X,ve=new Zt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function qe(){return R===null?F:1}let k=i;function Je(b,W){return n.getContext(b,W)}try{let b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",_e,!1),n.addEventListener("webglcontextrestored",Pe,!1),n.addEventListener("webglcontextcreationerror",ue,!1),k===null){let W="webgl2";if(k=Je(W,b),k===null)throw Je(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ve,Ce,ee,gt,Ae,je,Ht,Fe,I,C,$,ne,oe,q,Le,ge,ke,Ne,he,we,We,Ee,Me,rt;function G(){Ve=new JS(k),Ve.init(),Ee=new CT(k,Ve),Ce=new GS(k,Ve,e,Ee),ee=new ET(k,Ve),Ce.reversedDepthBuffer&&p&&ee.buffers.depth.setReversed(!0),gt=new QS(k),Ae=new fT,je=new AT(k,Ve,ee,Ae,Ce,Ee,gt),Ht=new XS(y),Fe=new $S(y),I=new s_(k),Me=new VS(k,I),C=new jS(k,I,gt,Me),$=new tw(k,C,I,gt),he=new ew(k,Ce,je),ge=new WS(Ae),ne=new hT(y,Ht,Fe,Ve,Ce,Me,ge),oe=new PT(y,Ae),q=new pT,Le=new _T(Ve),Ne=new BS(y,Ht,Fe,ee,$,h,l),ke=new wT(y,$,Ce),rt=new LT(k,gt,Ce,ee),we=new HS(k,Ve,gt),We=new KS(k,Ve,gt),gt.programs=ne.programs,y.capabilities=Ce,y.extensions=Ve,y.properties=Ae,y.renderLists=q,y.shadowMap=ke,y.state=ee,y.info=gt}G();let pe=new Bd(y,k);this.xr=pe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let b=Ve.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ve.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(b){b!==void 0&&(F=b,this.setSize(N,L,!1))},this.getSize=function(b){return b.set(N,L)},this.setSize=function(b,W,j=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=b,L=W,n.width=Math.floor(b*F),n.height=Math.floor(W*F),j===!0&&(n.style.width=b+"px",n.style.height=W+"px"),this.setViewport(0,0,b,W)},this.getDrawingBufferSize=function(b){return b.set(N*F,L*F).floor()},this.setDrawingBufferSize=function(b,W,j){N=b,L=W,F=j,n.width=Math.floor(b*j),n.height=Math.floor(W*j),this.setViewport(0,0,b,W)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(Q)},this.setViewport=function(b,W,j,K){b.isVector4?Q.set(b.x,b.y,b.z,b.w):Q.set(b,W,j,K),ee.viewport(P.copy(Q).multiplyScalar(F).round())},this.getScissor=function(b){return b.copy(me)},this.setScissor=function(b,W,j,K){b.isVector4?me.set(b.x,b.y,b.z,b.w):me.set(b,W,j,K),ee.scissor(D.copy(me).multiplyScalar(F).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(b){ee.setScissorTest(Ue=b)},this.setOpaqueSort=function(b){Z=b},this.setTransparentSort=function(b){se=b},this.getClearColor=function(b){return b.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(b=!0,W=!0,j=!0){let K=0;if(b){let Y=!1;if(R!==null){let fe=R.texture.format;Y=fe===Tu||fe===wu||fe===Su}if(Y){let fe=R.texture.type,Te=fe===Wi||fe===rs||fe===Va||fe===Ga||fe===yu||fe===_u,De=Ne.getClearColor(),Re=Ne.getClearAlpha(),Ye=De.r,Ke=De.g,Be=De.b;Te?(g[0]=Ye,g[1]=Ke,g[2]=Be,g[3]=Re,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=Ye,x[1]=Ke,x[2]=Be,x[3]=Re,k.clearBufferiv(k.COLOR,0,x))}else K|=k.COLOR_BUFFER_BIT}W&&(K|=k.DEPTH_BUFFER_BIT),j&&(K|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",_e,!1),n.removeEventListener("webglcontextrestored",Pe,!1),n.removeEventListener("webglcontextcreationerror",ue,!1),Ne.dispose(),q.dispose(),Le.dispose(),Ae.dispose(),Ht.dispose(),Fe.dispose(),$.dispose(),Me.dispose(),rt.dispose(),ne.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Oi),pe.removeEventListener("sessionend",xm),Ms.stop()};function _e(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let b=gt.autoReset,W=ke.enabled,j=ke.autoUpdate,K=ke.needsUpdate,Y=ke.type;G(),gt.autoReset=b,ke.enabled=W,ke.autoUpdate=j,ke.needsUpdate=K,ke.type=Y}function ue(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ae(b){let W=b.target;W.removeEventListener("dispose",ae),ze(W)}function ze(b){st(b),Ae.remove(b)}function st(b){let W=Ae.get(b).programs;W!==void 0&&(W.forEach(function(j){ne.releaseProgram(j)}),b.isShaderMaterial&&ne.releaseShaderCache(b))}this.renderBufferDirect=function(b,W,j,K,Y,fe){W===null&&(W=xe);let Te=Y.isMesh&&Y.matrixWorld.determinant()<0,De=Ky(b,W,j,K,Y);ee.setMaterial(K,Te);let Re=j.index,Ye=1;if(K.wireframe===!0){if(Re=C.getWireframeAttribute(j),Re===void 0)return;Ye=2}let Ke=j.drawRange,Be=j.attributes.position,pt=Ke.start*Ye,Pt=(Ke.start+Ke.count)*Ye;fe!==null&&(pt=Math.max(pt,fe.start*Ye),Pt=Math.min(Pt,(fe.start+fe.count)*Ye)),Re!==null?(pt=Math.max(pt,0),Pt=Math.min(Pt,Re.count)):Be!=null&&(pt=Math.max(pt,0),Pt=Math.min(Pt,Be.count));let Yt=Pt-pt;if(Yt<0||Yt===1/0)return;Me.setup(Y,K,De,j,Re);let Nt,zt=we;if(Re!==null&&(Nt=I.get(Re),zt=We,zt.setIndex(Nt)),Y.isMesh)K.wireframe===!0?(ee.setLineWidth(K.wireframeLinewidth*qe()),zt.setMode(k.LINES)):zt.setMode(k.TRIANGLES);else if(Y.isLine){let He=K.linewidth;He===void 0&&(He=1),ee.setLineWidth(He*qe()),Y.isLineSegments?zt.setMode(k.LINES):Y.isLineLoop?zt.setMode(k.LINE_LOOP):zt.setMode(k.LINE_STRIP)}else Y.isPoints?zt.setMode(k.POINTS):Y.isSprite&&zt.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)ka("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),zt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))zt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let He=Y._multiDrawStarts,Gt=Y._multiDrawCounts,Mt=Y._multiDrawCount,$n=Re?I.get(Re).bytesPerElement:1,da=Ae.get(K).currentProgram.getUniforms();for(let Jn=0;Jn<Mt;Jn++)da.setValue(k,"_gl_DrawID",Jn),zt.render(He[Jn]/$n,Gt[Jn])}else if(Y.isInstancedMesh)zt.renderInstances(pt,Yt,Y.count);else if(j.isInstancedBufferGeometry){let He=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Gt=Math.min(j.instanceCount,He);zt.renderInstances(pt,Yt,Gt)}else zt.render(pt,Yt)};function Ut(b,W,j){b.transparent===!0&&b.side===qt&&b.forceSinglePass===!1?(b.side=xn,b.needsUpdate=!0,ac(b,W,j),b.side=Ri,b.needsUpdate=!0,ac(b,W,j),b.side=qt):ac(b,W,j)}this.compile=function(b,W,j=null){j===null&&(j=b),d=Le.get(j),d.init(W),_.push(d),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),b!==j&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),d.setupLights();let K=new Set;return b.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let fe=Y.material;if(fe)if(Array.isArray(fe))for(let Te=0;Te<fe.length;Te++){let De=fe[Te];Ut(De,j,Y),K.add(De)}else Ut(fe,j,Y),K.add(fe)}),d=_.pop(),K},this.compileAsync=function(b,W,j=null){let K=this.compile(b,W,j);return new Promise(Y=>{function fe(){if(K.forEach(function(Te){Ae.get(Te).currentProgram.isReady()&&K.delete(Te)}),K.size===0){Y(b);return}setTimeout(fe,10)}Ve.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Et=null;function or(b){Et&&Et(b)}function Oi(){Ms.stop()}function xm(){Ms.start()}let Ms=new xg;Ms.setAnimationLoop(or),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(b){Et=b,pe.setAnimationLoop(b),b===null?Ms.stop():Ms.start()},pe.addEventListener("sessionstart",Oi),pe.addEventListener("sessionend",xm),this.render=function(b,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(W),W=pe.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,W,R),d=Le.get(b,_.length),d.init(W),_.push(d),V.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ye.setFromProjectionMatrix(V,bi,W.reversedDepth),J=this.localClippingEnabled,le=ge.init(this.clippingPlanes,J),m=q.get(b,v.length),m.init(),v.push(m),pe.enabled===!0&&pe.isPresenting===!0){let fe=y.xr.getDepthSensingMesh();fe!==null&&Sf(fe,W,-1/0,y.sortObjects)}Sf(b,W,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Z,se),Ie=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Ie&&Ne.addToRenderList(m,b),this.info.render.frame++,le===!0&&ge.beginShadows();let j=d.state.shadowsArray;ke.render(j,b,W),le===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,Y=m.transmissive;if(d.setupLights(),W.isArrayCamera){let fe=W.cameras;if(Y.length>0)for(let Te=0,De=fe.length;Te<De;Te++){let Re=fe[Te];ym(K,Y,b,Re)}Ie&&Ne.render(b);for(let Te=0,De=fe.length;Te<De;Te++){let Re=fe[Te];vm(m,b,Re,Re.viewport)}}else Y.length>0&&ym(K,Y,b,W),Ie&&Ne.render(b),vm(m,b,W);R!==null&&S===0&&(je.updateMultisampleRenderTarget(R),je.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(y,b,W),Me.resetDefaultState(),w=-1,E=null,_.pop(),_.length>0?(d=_[_.length-1],le===!0&&ge.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Sf(b,W,j,K){if(b.visible===!1)return;if(b.layers.test(W.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(W);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ye.intersectsSprite(b)){K&&ve.setFromMatrixPosition(b.matrixWorld).applyMatrix4(V);let Te=$.update(b),De=b.material;De.visible&&m.push(b,Te,De,j,ve.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ye.intersectsObject(b))){let Te=$.update(b),De=b.material;if(K&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ve.copy(b.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ve.copy(Te.boundingSphere.center)),ve.applyMatrix4(b.matrixWorld).applyMatrix4(V)),Array.isArray(De)){let Re=Te.groups;for(let Ye=0,Ke=Re.length;Ye<Ke;Ye++){let Be=Re[Ye],pt=De[Be.materialIndex];pt&&pt.visible&&m.push(b,Te,pt,j,ve.z,Be)}}else De.visible&&m.push(b,Te,De,j,ve.z,null)}}let fe=b.children;for(let Te=0,De=fe.length;Te<De;Te++)Sf(fe[Te],W,j,K)}function vm(b,W,j,K){let Y=b.opaque,fe=b.transmissive,Te=b.transparent;d.setupLightsView(j),le===!0&&ge.setGlobalState(y.clippingPlanes,j),K&&ee.viewport(P.copy(K)),Y.length>0&&sc(Y,W,j),fe.length>0&&sc(fe,W,j),Te.length>0&&sc(Te,W,j),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function ym(b,W,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[K.id]===void 0&&(d.state.transmissionRenderTarget[K.id]=new fi(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Ha:Wi,minFilter:is,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let fe=d.state.transmissionRenderTarget[K.id],Te=K.viewport||P;fe.setSize(Te.z*y.transmissionResolutionScale,Te.w*y.transmissionResolutionScale);let De=y.getRenderTarget(),Re=y.getActiveCubeFace(),Ye=y.getActiveMipmapLevel();y.setRenderTarget(fe),y.getClearColor(O),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),Ie&&Ne.render(j);let Ke=y.toneMapping;y.toneMapping=Sr;let Be=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),d.setupLightsView(K),le===!0&&ge.setGlobalState(y.clippingPlanes,K),sc(b,j,K),je.updateMultisampleRenderTarget(fe),je.updateRenderTargetMipmap(fe),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Pt=0,Yt=W.length;Pt<Yt;Pt++){let Nt=W[Pt],zt=Nt.object,He=Nt.geometry,Gt=Nt.material,Mt=Nt.group;if(Gt.side===qt&&zt.layers.test(K.layers)){let $n=Gt.side;Gt.side=xn,Gt.needsUpdate=!0,_m(zt,j,K,He,Gt,Mt),Gt.side=$n,Gt.needsUpdate=!0,pt=!0}}pt===!0&&(je.updateMultisampleRenderTarget(fe),je.updateRenderTargetMipmap(fe))}y.setRenderTarget(De,Re,Ye),y.setClearColor(O,H),Be!==void 0&&(K.viewport=Be),y.toneMapping=Ke}function sc(b,W,j){let K=W.isScene===!0?W.overrideMaterial:null;for(let Y=0,fe=b.length;Y<fe;Y++){let Te=b[Y],De=Te.object,Re=Te.geometry,Ye=Te.group,Ke=Te.material;Ke.allowOverride===!0&&K!==null&&(Ke=K),De.layers.test(j.layers)&&_m(De,W,j,Re,Ke,Ye)}}function _m(b,W,j,K,Y,fe){b.onBeforeRender(y,W,j,K,Y,fe),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(y,W,j,K,b,fe),Y.transparent===!0&&Y.side===qt&&Y.forceSinglePass===!1?(Y.side=xn,Y.needsUpdate=!0,y.renderBufferDirect(j,W,K,Y,b,fe),Y.side=Ri,Y.needsUpdate=!0,y.renderBufferDirect(j,W,K,Y,b,fe),Y.side=qt):y.renderBufferDirect(j,W,K,Y,b,fe),b.onAfterRender(y,W,j,K,Y,fe)}function ac(b,W,j){W.isScene!==!0&&(W=xe);let K=Ae.get(b),Y=d.state.lights,fe=d.state.shadowsArray,Te=Y.state.version,De=ne.getParameters(b,Y.state,fe,W,j),Re=ne.getProgramCacheKey(De),Ye=K.programs;K.environment=b.isMeshStandardMaterial?W.environment:null,K.fog=W.fog,K.envMap=(b.isMeshStandardMaterial?Fe:Ht).get(b.envMap||K.environment),K.envMapRotation=K.environment!==null&&b.envMap===null?W.environmentRotation:b.envMapRotation,Ye===void 0&&(b.addEventListener("dispose",ae),Ye=new Map,K.programs=Ye);let Ke=Ye.get(Re);if(Ke!==void 0){if(K.currentProgram===Ke&&K.lightsStateVersion===Te)return Sm(b,De),Ke}else De.uniforms=ne.getUniforms(b),b.onBeforeCompile(De,y),Ke=ne.acquireProgram(De,Re),Ye.set(Re,Ke),K.uniforms=De.uniforms;let Be=K.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Be.clippingPlanes=ge.uniform),Sm(b,De),K.needsLights=e1(b),K.lightsStateVersion=Te,K.needsLights&&(Be.ambientLightColor.value=Y.state.ambient,Be.lightProbe.value=Y.state.probe,Be.directionalLights.value=Y.state.directional,Be.directionalLightShadows.value=Y.state.directionalShadow,Be.spotLights.value=Y.state.spot,Be.spotLightShadows.value=Y.state.spotShadow,Be.rectAreaLights.value=Y.state.rectArea,Be.ltc_1.value=Y.state.rectAreaLTC1,Be.ltc_2.value=Y.state.rectAreaLTC2,Be.pointLights.value=Y.state.point,Be.pointLightShadows.value=Y.state.pointShadow,Be.hemisphereLights.value=Y.state.hemi,Be.directionalShadowMap.value=Y.state.directionalShadowMap,Be.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Be.spotShadowMap.value=Y.state.spotShadowMap,Be.spotLightMatrix.value=Y.state.spotLightMatrix,Be.spotLightMap.value=Y.state.spotLightMap,Be.pointShadowMap.value=Y.state.pointShadowMap,Be.pointShadowMatrix.value=Y.state.pointShadowMatrix),K.currentProgram=Ke,K.uniformsList=null,Ke}function Mm(b){if(b.uniformsList===null){let W=b.currentProgram.getUniforms();b.uniformsList=Ya.seqWithValue(W.seq,b.uniforms)}return b.uniformsList}function Sm(b,W){let j=Ae.get(b);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function Ky(b,W,j,K,Y){W.isScene!==!0&&(W=xe),je.resetTextureUnits();let fe=W.fog,Te=K.isMeshStandardMaterial?W.environment:null,De=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Rs,Re=(K.isMeshStandardMaterial?Fe:Ht).get(K.envMap||Te),Ye=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ke=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Be=!!j.morphAttributes.position,pt=!!j.morphAttributes.normal,Pt=!!j.morphAttributes.color,Yt=Sr;K.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Yt=y.toneMapping);let Nt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,zt=Nt!==void 0?Nt.length:0,He=Ae.get(K),Gt=d.state.lights;if(le===!0&&(J===!0||b!==E)){let In=b===E&&K.id===w;ge.setState(K,b,In)}let Mt=!1;K.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Gt.state.version||He.outputColorSpace!==De||Y.isBatchedMesh&&He.batching===!1||!Y.isBatchedMesh&&He.batching===!0||Y.isBatchedMesh&&He.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&He.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&He.instancing===!1||!Y.isInstancedMesh&&He.instancing===!0||Y.isSkinnedMesh&&He.skinning===!1||!Y.isSkinnedMesh&&He.skinning===!0||Y.isInstancedMesh&&He.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&He.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&He.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&He.instancingMorph===!1&&Y.morphTexture!==null||He.envMap!==Re||K.fog===!0&&He.fog!==fe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ge.numPlanes||He.numIntersection!==ge.numIntersection)||He.vertexAlphas!==Ye||He.vertexTangents!==Ke||He.morphTargets!==Be||He.morphNormals!==pt||He.morphColors!==Pt||He.toneMapping!==Yt||He.morphTargetsCount!==zt)&&(Mt=!0):(Mt=!0,He.__version=K.version);let $n=He.currentProgram;Mt===!0&&($n=ac(K,W,Y));let da=!1,Jn=!1,Po=!1,Wt=$n.getUniforms(),li=He.uniforms;if(ee.useProgram($n.program)&&(da=!0,Jn=!0,Po=!0),K.id!==w&&(w=K.id,Jn=!0),da||E!==b){ee.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Wt.setValue(k,"projectionMatrix",b.projectionMatrix),Wt.setValue(k,"viewMatrix",b.matrixWorldInverse);let Vn=Wt.map.cameraPosition;Vn!==void 0&&Vn.setValue(k,re.setFromMatrixPosition(b.matrixWorld)),Ce.logarithmicDepthBuffer&&Wt.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Wt.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,Jn=!0,Po=!0)}if(Y.isSkinnedMesh){Wt.setOptional(k,Y,"bindMatrix"),Wt.setOptional(k,Y,"bindMatrixInverse");let In=Y.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Wt.setValue(k,"boneTexture",In.boneTexture,je))}Y.isBatchedMesh&&(Wt.setOptional(k,Y,"batchingTexture"),Wt.setValue(k,"batchingTexture",Y._matricesTexture,je),Wt.setOptional(k,Y,"batchingIdTexture"),Wt.setValue(k,"batchingIdTexture",Y._indirectTexture,je),Wt.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Wt.setValue(k,"batchingColorTexture",Y._colorsTexture,je));let ci=j.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&he.update(Y,j,$n),(Jn||He.receiveShadow!==Y.receiveShadow)&&(He.receiveShadow=Y.receiveShadow,Wt.setValue(k,"receiveShadow",Y.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(li.envMap.value=Re,li.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&W.environment!==null&&(li.envMapIntensity.value=W.environmentIntensity),Jn&&(Wt.setValue(k,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&Qy(li,Po),fe&&K.fog===!0&&oe.refreshFogUniforms(li,fe),oe.refreshMaterialUniforms(li,K,F,L,d.state.transmissionRenderTarget[b.id]),Ya.upload(k,Mm(He),li,je)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ya.upload(k,Mm(He),li,je),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Wt.setValue(k,"center",Y.center),Wt.setValue(k,"modelViewMatrix",Y.modelViewMatrix),Wt.setValue(k,"normalMatrix",Y.normalMatrix),Wt.setValue(k,"modelMatrix",Y.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let In=K.uniformsGroups;for(let Vn=0,wf=In.length;Vn<wf;Vn++){let Ss=In[Vn];rt.update(Ss,$n),rt.bind(Ss,$n)}}return $n}function Qy(b,W){b.ambientLightColor.needsUpdate=W,b.lightProbe.needsUpdate=W,b.directionalLights.needsUpdate=W,b.directionalLightShadows.needsUpdate=W,b.pointLights.needsUpdate=W,b.pointLightShadows.needsUpdate=W,b.spotLights.needsUpdate=W,b.spotLightShadows.needsUpdate=W,b.rectAreaLights.needsUpdate=W,b.hemisphereLights.needsUpdate=W}function e1(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,W,j){let K=Ae.get(b);K.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ae.get(b.texture).__webglTexture=W,Ae.get(b.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:j,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,W){let j=Ae.get(b);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0};let t1=k.createFramebuffer();this.setRenderTarget=function(b,W=0,j=0){R=b,A=W,S=j;let K=!0,Y=null,fe=!1,Te=!1;if(b){let Re=Ae.get(b);if(Re.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(k.FRAMEBUFFER,null),K=!1;else if(Re.__webglFramebuffer===void 0)je.setupRenderTarget(b);else if(Re.__hasExternalTextures)je.rebindTextures(b,Ae.get(b.texture).__webglTexture,Ae.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Be=b.depthTexture;if(Re.__boundDepthTexture!==Be){if(Be!==null&&Ae.has(Be)&&(b.width!==Be.image.width||b.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(b)}}let Ye=b.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Te=!0);let Ke=Ae.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ke[W])?Y=Ke[W][j]:Y=Ke[W],fe=!0):b.samples>0&&je.useMultisampledRTT(b)===!1?Y=Ae.get(b).__webglMultisampledFramebuffer:Array.isArray(Ke)?Y=Ke[j]:Y=Ke,P.copy(b.viewport),D.copy(b.scissor),U=b.scissorTest}else P.copy(Q).multiplyScalar(F).floor(),D.copy(me).multiplyScalar(F).floor(),U=Ue;if(j!==0&&(Y=t1),ee.bindFramebuffer(k.FRAMEBUFFER,Y)&&K&&ee.drawBuffers(b,Y),ee.viewport(P),ee.scissor(D),ee.setScissorTest(U),fe){let Re=Ae.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+W,Re.__webglTexture,j)}else if(Te){let Re=W;for(let Ye=0;Ye<b.textures.length;Ye++){let Ke=Ae.get(b.textures[Ye]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ye,Ke.__webglTexture,j,Re)}}else if(b!==null&&j!==0){let Re=Ae.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Re.__webglTexture,j)}w=-1},this.readRenderTargetPixels=function(b,W,j,K,Y,fe,Te,De=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ae.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Re=Re[Te]),Re){ee.bindFramebuffer(k.FRAMEBUFFER,Re);try{let Ye=b.textures[De],Ke=Ye.format,Be=Ye.type;if(!Ce.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=b.width-K&&j>=0&&j<=b.height-Y&&(b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+De),k.readPixels(W,j,K,Y,Ee.convert(Ke),Ee.convert(Be),fe))}finally{let Ye=R!==null?Ae.get(R).__webglFramebuffer:null;ee.bindFramebuffer(k.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(b,W,j,K,Y,fe,Te,De=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ae.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Re=Re[Te]),Re)if(W>=0&&W<=b.width-K&&j>=0&&j<=b.height-Y){ee.bindFramebuffer(k.FRAMEBUFFER,Re);let Ye=b.textures[De],Ke=Ye.format,Be=Ye.type;if(!Ce.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,pt),k.bufferData(k.PIXEL_PACK_BUFFER,fe.byteLength,k.STREAM_READ),b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+De),k.readPixels(W,j,K,Y,Ee.convert(Ke),Ee.convert(Be),0);let Pt=R!==null?Ae.get(R).__webglFramebuffer:null;ee.bindFramebuffer(k.FRAMEBUFFER,Pt);let Yt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await O0(k,Yt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,pt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,fe),k.deleteBuffer(pt),k.deleteSync(Yt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,W=null,j=0){let K=Math.pow(2,-j),Y=Math.floor(b.image.width*K),fe=Math.floor(b.image.height*K),Te=W!==null?W.x:0,De=W!==null?W.y:0;je.setTexture2D(b,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,Te,De,Y,fe),ee.unbindTexture()};let n1=k.createFramebuffer(),i1=k.createFramebuffer();this.copyTextureToTexture=function(b,W,j=null,K=null,Y=0,fe=null){fe===null&&(Y!==0?(ka("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=Y,Y=0):fe=0);let Te,De,Re,Ye,Ke,Be,pt,Pt,Yt,Nt=b.isCompressedTexture?b.mipmaps[fe]:b.image;if(j!==null)Te=j.max.x-j.min.x,De=j.max.y-j.min.y,Re=j.isBox3?j.max.z-j.min.z:1,Ye=j.min.x,Ke=j.min.y,Be=j.isBox3?j.min.z:0;else{let ci=Math.pow(2,-Y);Te=Math.floor(Nt.width*ci),De=Math.floor(Nt.height*ci),b.isDataArrayTexture?Re=Nt.depth:b.isData3DTexture?Re=Math.floor(Nt.depth*ci):Re=1,Ye=0,Ke=0,Be=0}K!==null?(pt=K.x,Pt=K.y,Yt=K.z):(pt=0,Pt=0,Yt=0);let zt=Ee.convert(W.format),He=Ee.convert(W.type),Gt;W.isData3DTexture?(je.setTexture3D(W,0),Gt=k.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(je.setTexture2DArray(W,0),Gt=k.TEXTURE_2D_ARRAY):(je.setTexture2D(W,0),Gt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,W.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,W.unpackAlignment);let Mt=k.getParameter(k.UNPACK_ROW_LENGTH),$n=k.getParameter(k.UNPACK_IMAGE_HEIGHT),da=k.getParameter(k.UNPACK_SKIP_PIXELS),Jn=k.getParameter(k.UNPACK_SKIP_ROWS),Po=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Nt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Nt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ye),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ke),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Be);let Wt=b.isDataArrayTexture||b.isData3DTexture,li=W.isDataArrayTexture||W.isData3DTexture;if(b.isDepthTexture){let ci=Ae.get(b),In=Ae.get(W),Vn=Ae.get(ci.__renderTarget),wf=Ae.get(In.__renderTarget);ee.bindFramebuffer(k.READ_FRAMEBUFFER,Vn.__webglFramebuffer),ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,wf.__webglFramebuffer);for(let Ss=0;Ss<Re;Ss++)Wt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ae.get(b).__webglTexture,Y,Be+Ss),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ae.get(W).__webglTexture,fe,Yt+Ss)),k.blitFramebuffer(Ye,Ke,Te,De,pt,Pt,Te,De,k.DEPTH_BUFFER_BIT,k.NEAREST);ee.bindFramebuffer(k.READ_FRAMEBUFFER,null),ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||b.isRenderTargetTexture||Ae.has(b)){let ci=Ae.get(b),In=Ae.get(W);ee.bindFramebuffer(k.READ_FRAMEBUFFER,n1),ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,i1);for(let Vn=0;Vn<Re;Vn++)Wt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ci.__webglTexture,Y,Be+Vn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ci.__webglTexture,Y),li?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,In.__webglTexture,fe,Yt+Vn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,In.__webglTexture,fe),Y!==0?k.blitFramebuffer(Ye,Ke,Te,De,pt,Pt,Te,De,k.COLOR_BUFFER_BIT,k.NEAREST):li?k.copyTexSubImage3D(Gt,fe,pt,Pt,Yt+Vn,Ye,Ke,Te,De):k.copyTexSubImage2D(Gt,fe,pt,Pt,Ye,Ke,Te,De);ee.bindFramebuffer(k.READ_FRAMEBUFFER,null),ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else li?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(Gt,fe,pt,Pt,Yt,Te,De,Re,zt,He,Nt.data):W.isCompressedArrayTexture?k.compressedTexSubImage3D(Gt,fe,pt,Pt,Yt,Te,De,Re,zt,Nt.data):k.texSubImage3D(Gt,fe,pt,Pt,Yt,Te,De,Re,zt,He,Nt):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,fe,pt,Pt,Te,De,zt,He,Nt.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,fe,pt,Pt,Nt.width,Nt.height,zt,Nt.data):k.texSubImage2D(k.TEXTURE_2D,fe,pt,Pt,Te,De,zt,He,Nt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Mt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,$n),k.pixelStorei(k.UNPACK_SKIP_PIXELS,da),k.pixelStorei(k.UNPACK_SKIP_ROWS,Jn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Po),fe===0&&W.generateMipmaps&&k.generateMipmap(Gt),ee.unbindTexture()},this.initRenderTarget=function(b){Ae.get(b).__webglFramebuffer===void 0&&je.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?je.setTextureCube(b,0):b.isData3DTexture?je.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?je.setTexture2DArray(b,0):je.setTexture2D(b,0),ee.unbindTexture()},this.resetState=function(){A=0,S=0,R=null,ee.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),n.unpackColorSpace=yt._getUnpackColorSpace()}};var te=X,ie=(t,e,n)=>Math.max(e,Math.min(t,n)),$a=(t,e)=>(t%e+e)%e,Tr=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),gi=Math.PI*2,nt=480,ah=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i);var Dt=140,_t=nt-Dt,wt=8,oh=20,Ja=Math.PI*Dt/2,Tn=2*_t+Ja,Gn=4*Tn,Vs=Math.PI*wt/2;function ht(t,e){let n=Math.abs(t)-_t,i=Math.abs(e)-_t;return Dt-(n<=0||i<=0?Math.max(n,i):Math.sqrt(n*n+i*i))}function ki(t,e){if(Math.abs(t)>_t&&Math.abs(e)>_t){let n=Math.atan2(t-Math.sign(t)*_t,Math.sign(e)*_t-e),i=n<0?n+Math.PI*2:n,r=Math.floor(i*2/Math.PI)%4;return r*Tn+2*_t+(i-r*Math.PI/2)*Dt}return Math.abs(t)>Math.abs(e)?t>0?Tn+_t+e:3*Tn+_t-e:e>0?2*Tn+_t-t:_t+t}function Ot(t){let e=$a(t,Gn),n=Math.floor(e/Tn),i=e-n*Tn,r=i>=2*_t,s=Math.PI/2*n,a=Math.sin(s),o=Math.cos(s),l=s+(r?(i-2*_t)/Dt:0),c=-Math.sin(l),u=Math.cos(l),f=r?_t:i-_t;return{x:f*o+_t*a-c*Dt,z:f*a-_t*o-u*Dt,dx:c,dz:u,bend:r,q:n}}function Hd(t){let e=ie(t/wt,0,Math.PI/2),n=Math.sin(e),i=Math.cos(e);return{inset:wt*(1-n),y:wt*(1-i)+Math.max(t-Vs,0),s:n,c:i}}function Sg(t,e,n=0){let i=Ot(t),r=Hd(e);return new te(i.x+(r.inset+n*r.s)*i.dx,r.y+n*r.c,i.z+(r.inset+n*r.s)*i.dz)}function lh(t){let e=ie(wt-t,0,wt);return wt-Math.sqrt(Math.max(0,wt*wt-e*e))}function wg(t,e){let n=ht(t.x,t.z);if(n>=e)return;let i=Ot(ki(t.x,t.z));t.x+=i.dx*(e-n),t.z+=i.dz*(e-n)}var cR=[nt-wt-15,70-_t,.34];var vn=17,Wn=16,_l=74,dR=[0,Wn,2*Wn],qi={inner:186,outer:300},Er=qi.inner-_l,cn={x0:-84,x1:-30,near:212,far:274},Hs=24,Tg=[],Gs=0,Eg=0;var yl=[],Gd=[],Xn=(t,e,n)=>{for(let i=0;i<t;i++)[e,n]=[-n,e];return[e,n]};function Wd(t,e,n,i,r,s,a,o){let l=-r,c=i,u=_l,f={id:t,dx:i,dz:r,nx:l,nz:c,span:u,low:Math.min(s,a),high:Math.max(s,a),...o,s:(d,v)=>(d-e)*i+(v-n)*r,w:(d,v)=>(d-e)*l+(v-n)*c,point:(d,v=0,_=0)=>new te(e+i*d+l*v,_,n+r*d+c*v),heightAt:d=>{let v=ie(d/u,0,1);return s+(a-s)*v*v*(3-2*v)}},p=f.point(0),h=f.point(u),g=Math.abs(l)*vn,x=Math.abs(c)*vn,m={road:f,code:"RAMP",h:s,end:a,axis:"d",a:0,b:u,solid:!0,x0:Math.min(p.x,h.x)-g,x1:Math.max(p.x,h.x)+g,z0:Math.min(p.z,h.z)-x,z1:Math.max(p.z,h.z)+x,contains(d,v){if(d<this.x0-1e-4||d>this.x1+1e-4||v<this.z0-1e-4||v>this.z1+1e-4)return!1;let _=f.s(d,v);return _>=-1e-5&&_<=u+1e-5&&Math.abs(f.w(d,v))<=vn+1e-5},height:(d,v)=>f.heightAt(f.s(d,v)),up(d,v){let _=ie(f.s(d,v)/u,0,1),y=(s-a)*6*_*(1-_)/u;return new te(i*y,1,r*y).normalize()},separation(d,v,_){let y=f.w(d,v),M=Math.sign(y);return Math.abs(y)>vn?[l*M,c*M,vn-M*f.w(_.x,_.z)]:[0,0,0]},point(d,v,_=0){let y=f.point(v,d);return y.y=f.heightAt(v)+_,y}};return f.parts=[m],f}var ja=T(["\u5317","\u4E1C","\u5357","\u897F"],["N","E","S","W"]);for(let t=0;t<4;t++){let e=(r,s,a,o,l)=>{let[c,u]=Xn(t,r,s),[f,p]=Xn(t,0,1),h=Wd(yl.length+1,c,u,f,p,a,o,{side:t,...l});Gd.push(...h.parts),yl.push(h)},{inner:n,outer:i}=qi;for(let r of[-110,110])e(r,-i-_l,0,Wn,{kind:"climb",label:T("\u767B\u53F0\u5761 ","Lift ")+ja[t],sign:T("\u767B\u53F0\u5761   /   ","LIFT   /   ")+ja[t]+(r<0?"1":"2")});e(0,-n,Wn,2*Wn,{kind:"bridge",label:T("\u738B\u5EA7\u5F15\u6865 ","Crown ")+ja[t],sign:T("\u738B\u5EA7   /   ","CROWN   /   ")+ja[t]}),e(60,-n,Wn,0,{kind:"drop",label:T("\u5185\u5EAD\u5761 ","Court ")+ja[t],sign:T("\u5185\u5EAD   /   ","COURT   /   ")+ja[t]})}function Xd(t){return t.flatMap(e=>[1,-1].map(n=>{let i=n===1?0:e.span,r=e.point(i),s=e.heightAt(i);return{road:e,dir:n,x:r.x,z:r.z,y:s,fx:n*e.dx,fz:n*e.dz,up:s===e.low}}))}var ss=Xd(yl);function Ws(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var Yi=[T("\u8F66\u961F\u6218","Team Battle"),T("\u5355\u8F66\u7A81\u56F4","Breakout"),T("\u81EA\u7531\u751F\u5B58","Free-for-All")],Ag=["#ff521e","#19eaff","#f141a9","#a77bff"],Cg=[T("\u4F60","YOU"),"NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX","SOL","IVY","RUNE","ZEN"],Ar=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df","#ffe07a","#7dffb0","#b88cff","#ff9b5c"];function bg(t,e){let n=Ws(e*43367+45);if(t===1){let i=n()<.5?1:-1,r=(n()<.5?1:-1)*(74+n()*36),s=[[-146*i,r,i*Math.PI/2]],a=[];for(let o of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(o)<20&&Math.abs(l)>122||Math.hypot(o+146*i,l-r)<57||a.push([o,l]);for(;s.length<5;){let o=Math.floor(n()*a.length),[l,c]=a.splice(o,1)[0],u=Math.atan2(-78*i-l,c-r);Math.abs(l)>136&&Math.abs(c)===43&&(u=-Math.sign(l)*Math.PI/2),s.push([l,c,u])}return s}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var Rg=(t,e)=>t===1?+(e>0):t>=2?e:Math.floor(e/4);var Ka=[];function hh(t,e,n,i,r,s,a=!0,o=Ka){let l={code:t,x0:e,x1:n,z0:i,z1:r,h:s,end:s,axis:"",solid:a,contains(c,u){return c>=e-1e-5&&c<=n+1e-5&&u>=i-1e-5&&u<=r+1e-5},height:()=>s,up:()=>new te(0,1,0)};return o.push(l),l}var kg=hh("BASE",-nt,nt,-nt,nt,0,!1);function ch(t,e,n,i,r,s,a){let o=Xn(e,n,r),l=Xn(e,i,s),c=hh(t,Math.min(o[0],l[0]),Math.max(o[0],l[0]),Math.min(o[1],l[1]),Math.max(o[1],l[1]),a);return c.side=e,c}function Dg(t,e,[n,i,r,s],[a,o,l,c],u){return[ch(t,e,n,a,r,s,u),ch(t,e,o,i,r,s,u),ch(t,e,a,o,r,l,u),ch(t,e,a,o,c,s,u)]}var kT=[];for(let t=0;t<4;t++){let{inner:e,outer:n}=qi,i=t%2===0?n:e;kT.push(...Dg("TERRACE",t,[-i,i,-n,-e],[cn.x0,cn.x1,-cn.far,-cn.near],Wn))}var MR=Dg("CROWN",0,[-Er,Er,-Er,Er],[-Hs,Hs,-Hs,Hs],2*Wn);Ka.push(...Gd);var fh=[],dh=[],Yd=[],Zd=[];hh("BASE",-nt,nt,-nt,nt,-Wn,!1,fh);var $d=hh("STREET",-nt,nt,-nt,nt,0,!0,fh);$d.cuts=dh;$d.contains=(t,e)=>Math.abs(t)<=nt&&Math.abs(e)<=nt&&!dh.some(n=>t>n.x0&&t<n.x1&&e>n.z0&&e<n.z1);$d.separation=(t,e,n)=>{let i=dh.find(r=>t>r.x0&&t<r.x1&&e>r.z0&&e<r.z1);return i?n.x<=i.x0?[1,0,i.x0-n.x]:n.x>=i.x1?[-1,0,n.x-i.x1]:n.z<=i.z0?[0,1,i.z0-n.z]:n.z>=i.z1?[0,-1,n.z-i.z1]:[0,0,0]:[0,0,0]};for(let t=0;t<4;t++){let e=(n,i,r,s,a=!1)=>{let[o,l]=Xn(t,n,i),[c,u]=t%2?[s,r]:[r,s];dh.push({x0:o-c,x1:o+c,z0:l-u,z1:l+u,shaft:a}),Zd.push([o,l])};e(-42,-168,26,28,!0);for(let[n,i,r]of[[94,-257,0],[-240,-250,1]]){e(n,i,r?115:vn,r?vn:115);for(let a of[-1,1]){let[o,l]=Xn(t,n,i),[c,u]=Xn(t,r?a:0,r?0:a),f=Yd.length+1,p=String(f).padStart(2,"0"),h=Wd(f,o+c*115,l+u*115,-c,-u,0,-Wn,{side:t,kind:"tunnel",label:T("\u901A\u9053 ","Link ")+p,sign:T("\u5730\u9762  /  ","OUT  /  ")+p});Yd.push(h),fh.push(...h.parts);let g=h.point(_l+10);Zd.push([g.x,g.z])}}}var DT=[[0,0],...[0,1,2,3].map(t=>Xn(t,(cn.x0+cn.x1)/2,-(cn.near+cn.far)/2))];function zT(t){let n=Math.ceil(2*nt/32),i=s=>Math.floor((s+nt)/32),r=Array.from({length:n*n},()=>[]);for(let s of t){let a=Math.max(0,i(s.x0-2.001)),o=Math.min(n-1,i(s.x1+2.001)),l=Math.max(0,i(s.z0-2.001)),c=Math.min(n-1,i(s.z1+2.001));for(let u=a;u<=o;u++)for(let f=l;f<=c;f++)r[u+n*f].push(s)}return(s,a)=>{let o=i(s),l=i(a);return o>=0&&o<n&&l>=0&&l<n?r[o+n*l]:t}}function qd(t,e,n,i,r=[],s=yl.filter(a=>i.includes(a.parts[0]))){let a=i[0].h;return[t,{id:t,name:e,description:n,depths:i,nearby:zT(i),skyways:s,mouths:Xd(s),cuts:i.find(o=>o.cuts)?.cuts??[],base:a,drops:r,top:(Math.max(...i.map(o=>Math.max(o.h,o.end)))-a)/Wn}]}var Dn=new Map([qd(1,T("\u6DF1\u7A7A\u67A2\u7EBD","Deep Space Nexus"),T("\u4E09\u5C42 \xB7 16 \u6761\u5761\u9053\uFF0C\u7A7F\u8FC7\u5929\u4E95\u98DE\u964D\u622A\u51FB","3 levels \xB7 16 ramps and five drop shafts"),Ka,DT),qd(2,T("\u6C89\u57CE\u96A7\u9053","Sunken City"),T("\u5730\u9762\u4E0E\u5730\u4E0B \xB7 16 \u6761\u53CC\u5411\u5761\u9053\uFF0C4 \u5904\u7AD6\u4E95\u53EF\u98DE\u964D\u622A\u51FB","Street and below \xB7 16 two-way ramps and four drop shafts"),fh,Zd,Yd),qd(3,T("\u6781\u591C\u5E73\u539F","Polar Night"),T("\u5355\u5C42 \xB7 \u6CA1\u6709\u5761\u9053\uFF0C\u9760\u5149\u5899\u548C\u5916\u5708\u8D34\u58C1\u7A81\u56F4","Flat arena \xB7 Dodge trails and ride the rim"),[kg])]);function ph(t,e,n,i=Ka){let r=null,s=-1/0;for(let a of i){if(t<a.x0-1e-4||t>a.x1+1e-4||e<a.z0-1e-4||e>a.z1+1e-4||!a.contains(t,e))continue;let o=a.height(t,e);o<=n+1e-5&&o>s&&(r=a,s=o)}return r||i[0]||kg}var zg=Math.PI/2,uh=(t,e,n)=>{let[i,r]=Xn(t,e,n);return[i,r,zg+t*Math.PI/2,0]},Ig=[0,1,2,3].flatMap(t=>[uh(t,-220,-418),uh(t,170,-418),uh(t,-100,-60)]);function Pg(t){return[0,1,2,3].map(e=>{let[n,i]=Xn(t,-e*3,-418+(e-1.5)*12);return[n,i,zg+t*Math.PI/2,0]})}function Lg(t,e){for(let n=t.length-1;n>0;n--){let i=Math.floor(e()*(n+1));[t[n],t[i]]=[t[i],t[n]]}return t}function Ug(t,e,n=!1){let i=Ws(e*43367+45),r=Lg([0,1,2,3],i);if(t===0)return r.flatMap(Pg);if(t===1&&!n){let a=uh(Math.floor(i()*4),-100,-60),o=r.map(l=>{let[c,u]=Xn(l,-70+Math.floor(i()*101),-230-Math.floor(i()*66));return[c,u,Math.atan2(a[0]-c,u-a[1]),0]});return[a,...o]}let s=Lg(Ig.map(a=>[...a]),i);if(t===1){let a=r[0],o=Ig.filter((l,c)=>Math.floor(c/3)!==a);return[[...o[Math.floor(i()*o.length)]],...Pg(a)]}return s}var{sign:UT,sin:mh,cos:gh,atan2:Jd,max:xh,sqrt:Ng}=Math,jd=40;function Fg(t){let e=t.bank,n=Ot(e.s),i=Hd(e.l);e.dx=n.dx,e.dz=n.dz,e.tx=n.dz*e.dir,e.tz=-n.dx*e.dir,e.bend=n.bend,e.roll=i.s,e.up=i.c,e.inset=i.inset;let r=Ng(xh(0,t.speed*t.speed-e.climb*e.climb));e.vx=r*e.tx-n.dx*i.c*e.climb,e.vz=r*e.tz-n.dz*i.c*e.climb,t.x=n.x+n.dx*i.inset,t.z=n.z+n.dz*i.inset,t.y=i.y,t.yaw=Jd(e.vx,-e.vz),t.vy=i.s*e.climb,t.vh=0,t.h=t.y,t.top=xh(t.top,t.y)}function Og(t,e){if(t.air||t.y>.5||t.y<-.01||t.bankLock>0||t.deck.axis||t.speed<jd)return!1;let n=ht(t.x,t.z);if(n>wt||n<-.01)return!1;let i=ki(t.x,t.z),r=Ot(i),s=mh(t.yaw),a=-gh(t.yaw),o=-(r.dx*s+r.dz*a);if(o<.012||o>.82)return!1;let l=UT(s*r.dz-a*r.dx)||1;return t.bank={s:i,l:wt*Math.asin(ie((wt-n)/wt,0,1)),dir:l,age:0,climb:ie(t.speed*o,5.5,26),travel:0},t.turn=0,t.lean*=.5,Fg(t),t.i||e(T("\u8D34\u58C1\u75BE\u884C","Wall ride"),"pass"),!0}function Bg(t){let e=t.bank;return new te(e.dx*e.roll,e.up,e.dz*e.roll)}function Kd(t,e,n){if(t.bank)return;let i=ht(t.x,t.z);if(i>wt)return;let r=lh(t.y)+.24;if(i>r)return;let s=Ot(ki(t.x,t.z)),a=mh(t.yaw),o=-gh(t.yaw),l=-(s.dx*a+s.dz*o);if(i<-.01||l>.82){n(t,null,T("\u6B63\u649E\u5916\u5899","Hit the outer wall"));return}let c=r-i+.05;t.x+=s.dx*c,t.z+=s.dz*c,l>0&&(t.yaw=Jd(a+s.dx*(l+.17),-o-s.dz*(l+.17)),t.turn*=.16,t.cool<=0&&(t.impact=.22,t.cool=.2,t.spark=new te(t.x,t.y+.24,t.z),t.impactDir=new te(s.dx,0,s.dz),e(t.i?"":T("\u6CBF\u5899\u6ED1\u5F00","Glanced off the wall"),"graze",t)))}function Vg(t,e,n,i){let r=t.bank,s=-(n.steer||0)*r.dir,a=n.jump&&t.energy>=.32&&t.jumpLock<=0,o=r.age>.19&&s<-.55;if(a||o||t.speed<34){a&&(t.energy-=.32,t.jumpLock=6,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:!0});let p=a?.7:o?.59:.41;return t.yaw=Jd(r.tx*gh(p)+r.dx*mh(p),-r.tz*gh(p)-r.dz*mh(p)),t.x+=r.dx*.34,t.z+=r.dz*.34,t.vy=a?10:ie(t.vy,-7,4),t.releaseTilt=r.dir*Math.asin(r.roll),t.releaseTime=0,t.air=!0,t.bank=null,t.bankLock=.6,t.turn=0,t.i||i(a?T("\u8E6C\u58C1\u8DC3\u51FA","Wall jump"):T("\u8131\u79BB\u5899\u9762","Off the wall"),a?"pad":"land"),!1}r.age+=e;let l=ie((t.speed-36)/9,0,1),c=Vs+1.6+7.6*xh(0,s)+ie((t.speed-45)*.13,0,1.55),u=ie((c-r.l)*2.5,-11,15.3);r.climb=Tr(r.climb,l*u-(1-l)*8,5,e),r.l=ie(r.l+r.climb*e,0,Vs+oh-wt-2.3);let f=e*Ng(xh(0,t.speed*t.speed-r.climb*r.climb));return r.s=$a(r.s+f*r.dir*(r.bend?Dt/(Dt-r.inset):1),Gn),r.travel+=f,Fg(t),r.l<=0&&r.climb<0&&(t.bank=null,t.bankLock=.36,t.turn=0,t.vy=0),!0}var{abs:Qa,min:Xg,max:eo,sin:Hg,cos:Gg,sqrt:Ml}=Math,Wg=[[1.24,.586,.56,.214,.58],[-1.22,.655,.635,.248,.647],[.89,1.08,.56,.391,.32],[-1.31,1.34,.57,.34,.19],[-.55,.76,.58,.5,.5],[.23,.86,.54,.52,.57],[-.36,1.44,.55,.36,.33],[.4,1.76,.36,.285,.299]];function to(t){let e=t.parts??(t.parts=Wg.map(()=>({}))),n=ie(t.vh*.016,-.19,.22),i=t.lean+(t.sway||0),r=Gg(i),s=Hg(i),a=Gg(n),o=Hg(n);for(let l=0;l<e.length;l++){let c=Wg[l],u=e[l],f=c[1]*r,p=c[0]*a-f*o,h=a*f+c[0]*o+.095*(1-r)-(t.landing||0)*.05,g=c[1]*s;if(u.x=t.x+p*t.f.x+h*t.u.x+g*t.r.x,u.y=t.y+p*t.f.y+h*t.u.y+g*t.r.y,u.z=t.z+p*t.f.z+h*t.u.z+g*t.r.z,u.f=c[2],u.r=c[3],u.h=c[4],t.bank||t.air&&t.releaseTilt){let x=1-t.u.y**2;u.h=Ml(c[4]**2*(1-x)+c[3]**2*x),u.r=Ml(c[3]**2*(1-x)+c[4]**2*x)}}return e}function Sl(t,e,n,i,r,s){let a=eo(r-t.y,t.y-s,0),o=e.air?.065:.012;if(a>=t.h-o)return 0;let l=Qa(e.f.x*n+e.f.z*i),c=Ml(eo(0,t.r*t.r+(t.f*t.f-t.r*t.r)*l*l));return eo(0,(c+.03)*Ml(1-(a/t.h)**2)-o)}function Qd(t,e,n){t.rollRate=ie((t.rollRate||0)+e*n*10,-13,13),t.stress=ie((t.stress||0)+n,0,1.5),t.impact=eo(t.impact,Xg(1,n*.94))}function qg(t,e){t.stress=eo(0,(t.stress||0)-e*.63),t.sway=t.sway||0,t.rollRate=((t.rollRate||0)-e*t.sway*132)*Math.exp(-e*5.9),t.sway=ie(t.sway+e*t.rollRate,-.85,.85)}function Yg(t,e,n,i,r,s){if(Qa(t.y-e.y)>2.38||Qa(t.x-e.x)>4.4||Qa(t.z-e.z)>4.4)return;let a=to(t),o=to(e),l=0,c=0,u=0,f=0,p=0,h=0;for(let d of a)for(let v of o){let _=d.x-v.x,y=d.z-v.z,M=Qa(d.y-v.y),A=d.h+v.h-.06;if(M>=A||_*_+y*y>1.75)continue;let S=Math.hypot(_,y),R=S?_/S:1,w=S?y/S:0,E=(Sl(d,t,R,w,d.y,d.y)+Sl(v,e,R,w,v.y,v.y))*Ml(1-(M/A)**2)-S;E>l&&(l=E,c=R,u=w,f=(d.x+v.x)*.5,p=(d.y+v.y)*.5,h=(d.z+v.z)*.5)}if(!l)return;let g=eo(0,(e.f.x*e.speed-t.f.x*t.speed)*c+(e.f.z*e.speed-t.f.z*t.speed)*u),x=new te(f,p,h),m=g*.58;for(let[d,v,_]of[[t,1,e],[e,-1,t]]){let y=c*d.r.x+u*d.r.z;d.bank||(d.x+=v*c*(l+.018)*.5,d.z+=v*u*(l+.018)*.5);let M=d.f.x*d.speed+c*v*m,A=d.f.z*d.speed+u*v*m,S=Math.atan2(M*d.r.x+A*d.r.z,M*d.f.x+A*d.f.z);if(d.bank||(d.yaw+=ie(S,-.38,.38)),d.speed=ie(Math.hypot(M,A),r,Xg(s,d.speed+3)),g<2.5||d.bodyLock>0)continue;d.bodyLock=.2;let R=g*(.0125+.012*Qa(y))*(d.air?1.12:1);Qd(d,Math.sign(v*y)||v,R),d.spark=x.clone(),d.impactDir=new te(c*v,0,u*v),d.stress>=1?(d.fall={side:Math.sign(y*v)||v,point:x.clone()},i(d,_,T("\u8F66\u8EAB\u91CD\u649E \xB7 \u5931\u8861\u6454\u8F66","Heavy hit \xB7 Lost balance"))):n(d.i?"":R>.53?T("\u5931\u8861\u3000\xB7\u3000\u7A33\u4F4F\u65B9\u5411","Unsteady \xB7 Ease off steering"):T("\u8F66\u8EAB\u78B0\u649E","Collision"),"bump",d)}}function Cr(t){let e=Math.max(.14,.34-t.jumpLock*.088);return t.boost?t.energy>e:!(t.clock<t.boostAfter)&&t.energy>=e+.17}function Xs(t,e,n,i,r){let s=e?25:n?57:i?45:36,a=e?11.5:n?4.7:i?3.2:2.4;return Math.max(25,s+(Math.max(25,t)-s)*Math.exp(-a*r))}function ni(t,e,n){if(e)return .69;let i=n>0?.43*Math.max(0,1-n/.32):0;return Math.max(1.72,2.42+(45-t)*.048)+i}var En=[],Rt=3.25,NT=6,Un=7;function Di(t,e,n,i,r,s,a="",o=s){let l=n-e,c=r-i,u=(h,g)=>a==="x"?(h-e)/l:a==="z"?(g-i)/c:0;function f(h,g){let x=ie(u(h,g),0,1);return s+(o-s)*x*x*(3-2*x)}let p={code:t,x0:e,x1:n,z0:i,z1:r,h:s,end:o,axis:a,height:f,sample:u,contains:(h,g)=>h>=e-1e-5&&h<=n+1e-5&&g>=i-1e-5&&g<=r+1e-5,up(h,g){let x=ie(u(h,g),0,1),m=6*x*(1-x)*(s-o);return new te(a==="x"?m/l:0,1,a==="z"?m/c:0).normalize()}};return En.push(p),p}var Tl=Di("BASE",-156,156,-156,156,0);for(let t of[-43,43])Di("LINK",-90,90,t-16,t+16,13),Di("R1",-135,-90,t-16,t+16,0,"x",13),Di("R1",90,135,t-16,t+16,13,"x",0);Di("WEST",-90,-58,-27,27,13);Di("EAST",58,90,-27,27,13);Di("R2",-58,-20,-14,14,13,"x",26);Di("R2",20,58,-14,14,26,"x",13);Di("CROWN",-20,20,-76,76,26);Di("R3",-20,20,76,138,26,"z",0);Di("R3",-20,20,-138,-76,0,"z",26);function FT(t,e,n){let i=Tl,r=0;for(let s=1;s<En.length;s++){let a=En[s];if(!a.contains(t,e))continue;let o=a.height(t,e);o>r&&o<=n&&(i=a,r=o)}return i}var jg=t=>t<6.5?0:t<19.5?1:2;function tp(t,e,n){for(let i of En){if(!i.axis||!i.contains(t,e))continue;let r=i.height(t,e)-n;if(r>.6&&r<3.36)return i}return null}function Kg(t,e=[0,150,0,0]){let[n,i,r,s=0]=e;Object.assign(t,{x:n,z:i,yaw:r,y:s,deck:Tl,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,brakeTime:0,stress:0,sway:0,rollRate:0,bank:null,bankLock:0,releaseTilt:0,releaseTime:0,bodyLock:0,decision:0,top:0,plan:null,climbs:0}),br(t)}function br(t){let e=t.bank?Bg(t):t.air?new te(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);if(t.bank?t.f.set(t.bank.vx,t.vy,t.bank.vz).normalize():t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.air&&t.releaseTilt){let r=ie(t.releaseTime/.34,0,1);t.u.applyAxisAngle(t.f,t.releaseTilt*(1-r*r*(3-2*r)))}t.r.crossVectors(t.f,t.u).normalize()}function ii(t,e,n,i){return t.district?ph(e,n,i,no(t,e,n)):FT(e,n,i)}function OT(t){return t.district?t.layout?.depths??Ka:En}function no(t,e,n){return t.district&&t.layout?.nearby?t.layout.nearby(e,n):OT(t)}function BT(t,e,n,i){let r=1/0;for(let s of no(t,e,n)){if(s.solid===!1||s===Tl||Math.max(s.end,s.h)<=i+.57||!s.contains(e,n))continue;let a=s.height(e,n);a>i+.57&&(r=Math.min(r,a-1.15))}return r}function VT(t,e,n,i){let r=t.deck,s=t.y,a=ii(t,t.x,t.z,s+(t.air?.015:.56)),o=a.height(t.x,t.z);!t.air&&o<s-.58&&(t.air=!0,t.vy=ie(t.vy,-7,8)),t.air&&(t.vy-=26*e,t.y+=t.vy*e);for(let l of no(t,t.x,t.z)){if(l===Tl||!l.contains(t.x,t.z))continue;let c=l.height(t.x,t.z),u=l.contains(t.p.x,t.p.z),f=u?l.height(t.p.x,t.p.z):c;if((u&&s>=f-.005||!u&&t.vy<=0&&s>=c-.18)&&c>=t.y&&c>=o&&t.air&&(a=l,o=c,t.vy=Math.min(t.vy,0)),l.solid===!1||l===a&&!t.air)continue;let p=c-3.36;if(s<=f-3.36+.005&&t.y>p&&c>o+.57&&t.air)t.y=Math.max(o,p),t.vy=-Math.abs(t.vy)*.21,t.impact=.34,t.spark=new te(t.x,c-1.15,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":T("\u89E6\u78B0\u6865\u5E95","Hit the underside"),"ceiling",t));else if(c>t.y+(t.air?.015:.56)&&t.y>p+.002&&c>o+.56){if(u&&t.air&&s>=f-.005)continue;if(t.air&&t.vy<=0&&!u){t.x=t.p.x,t.z=t.p.z,t.speed*=.97,t.impact=.34,t.spark=new te(t.x,t.y,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":T("\u64E6\u8FC7\u5E73\u53F0\u8FB9\u6CBF","Grazed the deck"),"ceiling",t));continue}if(i){i(t,null,T("\u649E\u4E0A\u6865\u6881\u4FA7\u58C1","Hit the bridge"));return}}}t.air&&t.y<=o+.001&&t.vy<=0&&(t.landing=ie(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land")),t.air||(t.y=o,t.vy=(o-s)/e,t.deck=a,r!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.top,t.y),t.h=t.air?Math.max(0,t.y-o):0,t.vh=t.air?t.vy:0}var Zi=(t,e)=>Math.floor(t/7)+256*Math.floor(e/7);function vh(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>Un||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function HT(t,e,n){let i=t.trail,r=t.p.clone();r.addScaledVector(t.f,-1.62),r.cap=ie(BT(t,r.x,r.z,r.y)-r.y-.04,0,Rt),(t.bank||t.air&&t.releaseTilt)&&(r.normal=t.u.clone()),r.age=e,r.d=t.distance;let s=i.length<2||i[i.length-2].distanceToSquared(r)>1.21;if(s?i.push(r):i[i.length-1]=r,vh(t,e),i.length<2||!n)return;let a=i[i.length-2];if(s){a.rider=t;let o=a.normal||r.normal?8:5.8;for(let l=Math.floor((a.x-o)/7);l<=Math.floor((a.x+o)/7);l++)for(let c=Math.floor((a.z-o)/7);c<=Math.floor((a.z+o)/7);c++){let u=l+256*c,f=n.get(u);f||(f=[],n.set(u,f)),f.push(a)}}a.to=r,a.dx=r.x-a.x,a.dz=r.z-a.z,a.inv=1/(a.dx*a.dx+a.dz*a.dz+1e-6)}var $i=t=>ie(.43+t*.16,.43,1);function Qg(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}var Zg=new te(0,1,0),ex=new te,np=new te,ip=new te,tx=new te,xi=new te,zn=new te,ep=new hi(ex,ip,np),nx=new hi(np,ip,tx);function ix(t,e,n,i){let r=t.normal||Zg,s=e.normal||Zg;ex.copy(t).addScaledVector(r,.034),np.copy(e).addScaledVector(s,.034),ip.copy(t).addScaledVector(r,n),tx.copy(e).addScaledVector(s,i)}function GT(t,e,n,i,r,s,a,o){if(Math.abs(t.y-n.y)>6)return null;ix(n,i,r,s);let l=null;for(let c of a)for(let u of[ep,nx]){u.closestPointToPoint(c,xi);let f=zn.subVectors(c,xi).length();if(f<3.1&&e!==t&&(t.near=!0),f<4.5&&(!t.shine||f<t.shine.d)&&(t.shine={d:f,owner:e,at:xi.clone()}),f>.8)continue;f>1e-5?zn.multiplyScalar(1/f):(u.getNormal(zn),zn.dot(t.f)>0&&zn.negate());let{x:p,y:h,z:g}=zn,x=Math.hypot(p,g),m=x>1e-5?Sl(c,t,p/x,g/x,c.y,c.y):0,d=Math.hypot(m*x,h*(c.h-(t.air?.065:.012)))-f;if(d<=o)continue;let v=-zn.dot(t.f)-(t.air?h*t.vy/Math.max(1,t.speed):0);o=d,l={owner:e,y:n.y,impactY:xi.y,age:n.age,nx:p,ny:h,nz:g,into:v,x:xi.x,z:xi.z,depth:o}}return l}function El(t,e,n,i,r,s){if(!t.alive)return;let a=to(t),o=Math.sin(t.yaw),l=-Math.cos(t.yaw),c=e?.trail,u=null,f=0;for(let y=s?s.length:c.length-1;y>0;y--){let M=s?s[y-1]:c[y-1],A=s?M.to:c[y];if(s&&(e=M.rider,c=e.trail,!c.length||M.age<c[0].age)||(e===t||e===t.simulation)&&t.distance-M.d<5.4||Math.abs(t.x-M.x)>(M.normal||A.normal?7.9:5.6)||Math.abs(t.z-M.z)>(M.normal||A.normal?7.9:5.6))continue;let S=A.x-M.x,R=A.z-M.z,w=S*S+R*R;if(w<1e-7)continue;let E=Math.sqrt(w),P=c[c.length-1].d,D=Math.min(M.cap??Rt,Rt*$i(P-M.d)),U=Math.min(A.cap??Rt,Rt*$i(P-A.d));if(M.normal||A.normal){let O=GT(t,e,M,A,D,U,a,f);O&&(f=O.depth,u=O);continue}for(let O of a){let H=O.x-M.x,N=O.z-M.z,L=ie((H*S+N*R)/w,0,1),F=H-L*S,Z=N-L*R,se=M.y+(A.y-M.y)*L+.034,Q=M.y+(A.y-M.y)*L+D+(U-D)*L;if(O.y-O.h>=Q||O.y+O.h<=se||Q<se+.04)continue;let me=Math.sqrt(F*F+Z*Z);if(me<3.1&&e!==t&&(t.near=!0),me<4.5&&(!t.shine||me<t.shine.d)&&(t.shine={d:me,owner:e,at:new te(M.x+S*L,(Q+se)*.5,M.z+R*L)}),me>.8)continue;let Ue=-R/E,ye=S/E;Ue*F+ye*Z<0&&(Ue=-Ue,ye=-ye),(L===0&&M===c[0]||L===1&&A===c[c.length-1])&&me>.001&&Math.abs(o*Ue+l*ye)>.535&&(Ue=F/me,ye=Z/me);let J=Sl(O,t,Ue,ye,se,Q)-me;if(J<=f)continue;let V=-(o*Ue+l*ye);f=J,u={owner:e,y:se-.034,impactY:ie(O.y,se,Q),age:M.age+(A.age-M.age)*L,nx:Ue,nz:ye,into:V,x:M.x+S*L,z:M.z+R*L}}}if(!u)return;e=u.owner;let{nx:p,nz:h,into:g,x,z:m,impactY:d}=u;if(g>.535&&g*t.speed>7.5)return rx(t,u,r);t.spark=new te(x,d,m),t.impactDir=new te(p,u.ny||0,h),t.simulation||(e.flare={at:t.spark.clone(),remaining:.44,power:.9});let _=Math.max(0,g)*1.09;_>0&&(t.bank||(t.yaw=Math.atan2(o+p*_,-l-h*_)),t.turn*=.24,t.speed=Math.max(25,t.speed*Math.sqrt(Math.max(0,1-g*g))*.996)),t.bank||(t.x+=p*(f+.032),t.z+=h*(f+.032)),t.grind=.22,t.near=!0,t.cool<=0&&(t.cool=.093,g>.09&&Qd(t,Math.sign(p*t.r.x+h*t.r.z)||1,Math.min(.18,g*.36)),i(t.i?"":T("\u4FA7\u64E6  \xB7  \u6ED1\u79BB","Glanced off"),"graze",t)),br(t)}function rx(t,e,n){let{owner:i,x:r,impactY:s,z:a,nx:o,ny:l,nz:c}=e;t.spark=new te(r,s,a),t.impactDir=new te(o,l||0,c),t.simulation||(i.flare={at:t.spark.clone(),remaining:.44,power:2.45}),t.strike={...e,owner:i.i},t.impact=1,n(t,i)}var as=new za,$g=new te;function WT(t,e){let n=t.wallStart;if(!n||!e)return null;$g.copy(t.p).addScaledVector(t.u,.85),as.origin.copy(n),as.direction.subVectors($g,n);let i=as.direction.length();if(!i)return null;as.direction.multiplyScalar(1/i);let r=i,s=null;for(let a of e){let o=a.rider,l=o.trail,c=a.to;if(!l.length||a.age<l[0].age||o===t&&t.distance-a.d<5.4)continue;let u=i+(a.normal||c.normal?Rt:0);if(Math.abs(a.x-n.x)>u+Math.abs(a.dx)||Math.abs(a.z-n.z)>u+Math.abs(a.dz)||Math.abs(a.y-n.y)>i+Rt+Math.abs(c.y-a.y))continue;let f=l.at(-1).d,p=Math.min(a.cap??Rt,Rt*$i(f-a.d)),h=Math.min(c.cap??Rt,Rt*$i(f-c.d));if(!(Math.max(p,h)<.074)){ix(a,c,p,h);for(let g of[ep,nx]){if(!as.intersectTriangle(g.a,g.b,g.c,!1,xi))continue;let x=n.distanceTo(xi);if(x>r)continue;let m=g.getBarycoord(xi,zn);if(!m)continue;let d=g===ep?m.z:1-m.y;p+(h-p)*d<.074||(g.getNormal(zn),zn.dot(as.direction)>0&&zn.negate(),r=x,s={owner:o,x:xi.x,z:xi.z,impactY:xi.y,y:a.y+(c.y-a.y)*d,age:a.age+(c.age-a.age)*d,nx:zn.x,ny:zn.y,nz:zn.z,into:-zn.dot(as.direction)})}}}return s}function sx(t,e,n=0){if(t.bank)return;let i,r=!1;for(let s of no(t,t.x,t.z))if(!(s===Tl||s.solid===!1||!t.air&&(t.deck===s||s.road&&t.deck.road===s.road))&&!(Math.max(s.end,s.h)<t.y+.57||Math.min(s.end,s.h)>t.y+3.89)&&!(t.x<s.x0-2||t.x>s.x1+2||t.z<s.z0-2||t.z>s.z1+2)){i??(i=to(t));for(let a of i){if(!s.contains(a.x,a.z))continue;let o=s.height(a.x,a.z),l=a.y+a.h-(o-1.15);if(o<=t.y+.57||l<.001)continue;let c=0,u=0,f=0;if(s.separation?[c,u,f]=s.separation(t.x,t.z,a):t.x<s.x0?(c=-1,f=a.x-s.x0):t.x>s.x1?(c=1,f=s.x1-a.x):t.z<s.z0?(u=-1,f=a.z-s.z0):t.z>s.z1&&(u=1,f=s.z1-a.z),!c&&!u)if(t.air&&l<t.h&&l<.58)t.y-=l+.008,t.vy=Math.min(t.vy,-.4),t.h=Math.max(0,t.h-l-.008);else{let h=s.up(a.x,a.z),g=Math.hypot(h.x,h.z);if(g<.01)continue;c=-h.x/g,u=-h.z/g,f=Math.min(.55,l*h.y/g)}t.cool<=0&&(t.cool=.16,t.spark=new te(a.x,o-1.15,a.z),t.impactDir=new te(c,c||u?0:-1,u),t.impact=.22,e(t.i?"":T("\u6865\u6CBF\u64E6\u78B0","Grazed the bridge"),"ceiling",t));let p=t.f.x*c+t.f.z*u;if(p<0){let h=Math.atan2(t.f.x-p*c*1.04,-t.f.z+p*u*1.04);t.yaw+=ie(Math.atan2(Math.sin(h-t.yaw),Math.cos(h-t.yaw)),-.34,.34),t.turn*=.45}t.x+=c*(f+.074),t.z+=u*(f+.074),br(t),to(t),r=!0}}r&&n<3&&sx(t,e,n+1)}function ax(t,e,n,i){for(let r of t.bikes){if(!r.alive){vh(r,t.time);continue}r.near=!1,r.shine=null;for(let o of t.bikes)r.alive&&o.alive&&r.i<o.i&&Yg(r,o,n,i,25,57);if(!r.alive)continue;br(r);let s=t.grid.get(Zi(r.x,r.z));if(s&&El(r,null,e,n,i,s),!r.alive)continue;if(br(r),sx(r,n),r.district&&!r.bank&&ht(r.x,r.z)<=wt){if(Kd(r,n,i),!r.alive)continue;br(r)}let a=WT(r,t.grid.get(Zi(r.x,r.z)));if(a){r.p.set(a.x,a.impactY,a.z).addScaledVector(r.u,-.85),r.p.addScaledVector(as.direction,-.001),r.x=r.p.x,r.y=r.p.y,r.z=r.p.z,rx(r,a,i);continue}HT(r,t.time,t.grid)}}function os(t,e,n,i,r){if(t.cool=Math.max(0,t.cool-e),t.bodyLock=Math.max(0,t.bodyLock-e),t.bankLock=Math.max(0,t.bankLock-e),t.releaseTilt&&(!t.air||(t.releaseTime+=e)>=.34)&&(t.releaseTilt=0),qg(t,e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.bank&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=NT,t.energy-=.32;let l=t.y>=(t.layout?.base??0)+7&&!t.deck.axis&&ii(t,t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?T("\u98DE\u964D","Dive"):T("\u8DC3\u5347","Jump"),"pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=ie(t.energy+e*(t.boost?-.34:.088),0,1);let s=n.steer||0;if(t.turn=Tr(t.turn,s,t.turn*s<0?15:10,e),t.brakeTime=t.braking?t.brakeTime+e:0,t.speed=Xs(t.speed,t.braking,t.boost,n.gas,e),t.bank&&Vg(t,e,n,i)){t.roll+=e*t.speed,t.distance+=e*t.speed,t.lean=Tr(t.lean,0,12,e),br(t);return}let a=ni(t.speed,t.air,t.brakeTime);t.yaw+=e*(t.turn*a+t.sway*1.16),t.lean=Tr(t.lean,t.turn*(t.air?.29:.81),9,e);let o=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*o,t.z-=Math.cos(t.yaw)*o,t.roll+=e*t.speed,t.distance+=e*t.speed,Og(t,i)){br(t);return}if(VT(t,e,i,r),!!t.alive&&(Kd(t,i,r),!!t.alive&&(br(t),!t.district&&!t.air&&tp(t.x,t.z,t.y)))){r(t,null,T("\u649E\u4E0A\u5761\u9053\u4FA7\u58C1","Hit the ramp"));return}}function XT(t,e,n){if(!e.air||e.h<2||e.bank)return;let i=e.x-n.x,r=e.z-n.z;for(let s of t.grid.get(Zi(e.x,e.z))||[]){if(s.rider.team===e.team||s.normal||s.to.normal||t.time-s.age>Math.min(1.6,Un))continue;let a=i*s.dz-r*s.dx;if(Math.abs(a)<1e-6)continue;let o=s.x-n.x,l=s.z-n.z,c=(o*s.dz-l*s.dx)/a,u=(o*r-l*i)/a;if(c<0||c>1||u<0||u>1)continue;let f=s.y+(s.to.y-s.y)*u,p=h=>Math.min(h.cap??Rt,Rt*$i(s.rider.distance-h.d));if(Math.abs(f-(e.y-e.h))<1.5&&e.y>f+p(s)*(1-u)+p(s.to)*u)return s.rider}}function ox(t,e){let n=t.bikes.map(o=>({x:o.x,z:o.z})),i=new Map,r=new Map;function s(o,l){if(t.classic||t.mode!==2&&o.i!==0)return;let c=n[o.i],u=o.alive&&XT(t,o,c);if(c.x=o.x,c.z=o.z,!o.alive){i.delete(o);return}if(u&&!i.has(o)){let p=t.bikes.filter(h=>h!==u&&h.alive&&h.team!==o.team&&o.p.distanceToSquared(h.p)<484);i.set(o,{at:l,kind:"vault",team:u.team,target:o.i,ids:[u.i,...p.map(h=>h.i)],score:(t.mode===1?73:44)+Math.min(30,p.length*15)})}let f=i.get(o);f&&!o.air&&l-f.at>=54&&(e(f),i.delete(o))}function a(o,l,c){if(t.mode!==2&&!(t.mode===1&&o.i===0)||!o.alive||t.classic)return;let u=r.get(o);u&&c.at-u.at<=1200&&e({kind:"chain",final:c.final,doubleAir:u.kind==="air"&&c.kind==="air",airAt:u.kind==="air"?u.at:c.kind==="air"?c.at:null,at:c.at,opening:u.at,team:o.team,target:o.i,ids:[u.target,l.i],score:132+(10-(c.at-u.at)/120)*3+(c.final?30:0)}),r.set(o,c)}return{observe:s,finish:a}}var{abs:Ge,sin:qn,cos:Nn,hypot:Rr,min:ls,max:yi,sign:Ji}=Math,lt=(t,e)=>(e.x-t.x)*qn(t.yaw)-(e.z-t.z)*Nn(t.yaw),ot=(t,e)=>(e.x-t.x)*Nn(t.yaw)+(e.z-t.z)*qn(t.yaw),Qe=(t,e)=>Rr(e.x-t.x,e.z-t.z)+Ge(t.y-e.y)*2,Cn=(t,e,n)=>[t.x+qn(t.yaw)*e+Nn(t.yaw)*n,t.z-Nn(t.yaw)*e+qn(t.yaw)*n],xt=t=>ie(t.speed,25,57),An=t=>!t.air&&!t.bank&&t.energy>=.32&&t.jumpLock<=0,cs=26,cx=15.8,ux=2*cx/cs;function vi(t,e,n=0){let i=t.turn*ni(xt(t),t.air,t.brakeTime)*ls(e*.5,.22),r=xt(t)*e;return Cn(t,Nn(i)*r,qn(i)*r+n)}function qT(t){let e=ux;for(let n=0;n<3;n++){let[i,r]=vi(t,e),s=ii(t,i,r,t.y+.1).height(i,r);e=(t.vy+Math.sqrt(yi(0,t.vy**2+2*cs*(t.y-s))))/cs}return ie(e,0,2.4)}function YT(t,e,n,i){let r=e.target,s=p=>ls(...n.map(h=>Qe(h,p))),a=s(r),l=i.filter(p=>p!==r).map(p=>{let h=s(p),g=n.some(x=>x.task&&x.target===p);return{o:p,distance:h,cost:h+(p.team===r.team?0:12)-(g?25:0)}}).sort((p,h)=>p.cost-h.cost).filter(p=>p.cost<155||i.length===2&&a>100),c=l[0],u=n.length;return c?a<60&&c.distance>105&&Qe(r,c.o)>110?[[r,u]]:u===2?[[r,1],[c.o,1]]:u===3?[[r,2],[c.o,1]]:l[1]?.cost<105?[[r,2],[c.o,1],[l[1].o,1]]:c.cost>85||!An(r)&&!r.air&&An(c.o)?[[r,3],[c.o,1]]:[[r,2],[c.o,2]]:[[r,u]]}function ZT(t,e,n,i,r){if(e===1)return["mark"];if(e===2)return i?["press","drop"]:t.air?["press","catch"]:n.every(a=>lt(t,a)<-8)?["left","right"]:["press","cross"];if(e===4&&r)return["press","seal","drop",t.air||An(t)?"catch":"reserve"];let s=["press","cross",t.air||An(t)?"catch":"seal"];return i&&(e===4||t.air||An(t))&&(s[2]="drop"),e===4&&s.push(i&&(An(t)||t.air)?"catch":s[2]==="seal"?"reserve":"seal"),s}function $T(t,{role:e,o:n,laneSign:i,preferred:r}){let s=lt(n,t),a=ot(n,t),o={mark:15,press:-3,cross:27,catch:55,seal:18,reserve:62,drop:35,left:10,right:10}[e],l=e==="left"?-6:e==="right"?6:0,c=Rr(s-o,a-l)+Ge(n.y-t.y)*2;if(i){let u=Nn(n.yaw-t.yaw),f=s+.5*(xt(t)*u-xt(n));c=Rr(f,a-i*4)+Ge(n.y-t.y)*3+24*(1-u)+(a*i<-1.5?46:0),r===t&&(c-=120)}else e==="press"&&(c+=18*(1-Nn(n.yaw-t.yaw))+Ge(a)*.45);return(e==="cross"||e==="catch")&&(c+=yi(0,6-s)*.72+Ge(Ge(a)-14)*.3,c+=yi(0,-lt(t,n)-o)*.2,e==="catch"&&!An(t)&&!t.air&&(c+=10),e==="cross"&&t.air&&(c+=35)),e==="drop"&&(c+=r===t?-170:t.y>n.y+7||t.air&&t.takeoff?.dive?-100:85),(t.bank||t.deck.axis)&&(c+=e==="press"||e==="cross"?24:0),t.target===n&&(c-=12,t.role===e&&(c-=t.task?.until>t.clock?75:i?5:15)),c}function JT(t,e){if(t.bank||t.deck.axis)return;let n=[];for(let s of e){if(s.bank||s.deck.axis||Ge(s.y-t.y)>5.5)continue;let a=lt(t,s),o=ot(t,s),l=s.target===t&&s.task?.laneSign;if(a<-47||a>(l?15:9)||Ge(o)>31||Nn(s.yaw-t.yaw)<(l?.5:.73))continue;let c=l&&s.air&&s.task.phase==="vault",u=c||Ge(o)<.8?l:Ji(o);if(!u)continue;let f=Rr(a,o)-(s.role==="press"&&s.target===t?9:0);n.push({b:s,lane:u,u:a,w:o,rank:f,switching:c})}n.sort((s,a)=>s.rank-a.rank);let i=n.find(s=>!s.switching&&s.u>-24&&Ge(s.w)<19);if(!i)return;let r=n.find(s=>s.lane!==i.lane);if(!r&&!t.air&&Ge(t.turn)<.16&&Ge(i.w)<8&&ht(t.x,t.z)>66&&(r=n.find(({b:s,u:a,w:o})=>s!==i.b&&An(s)&&s.energy>.62&&Ge(s.y-t.y)<1&&a<ls(i.u-8,-7)&&a>-21&&Ge(o)>4&&Ge(o)<10&&Ge(qn(s.yaw-t.yaw))<.22&&o*qn(s.yaw-t.yaw)<.35)),r)return{a:i,partner:r}}function jT(t,e,n){if(!n||n.bank)return;for(let c=n.trail.length-1;c>0;c--){let u=n.trail[c],f=n.trail[c-1];if(t.time-u.age>.72)break;let p=ot(e,u),h=ot(e,f);if(p*h>0||Ge(p-h)<.46*Rr(u.x-f.x,u.z-f.z)||p===h)continue;let g=p/(p-h),x=lt(e,u)*(1-g)+lt(e,f)*g,m=u.y*(1-g)+f.y*g;if(x>2&&x<35&&Ge(e.y-m)<2.6)return x/xt(e)}let i=n.yaw-e.yaw,r=qn(i)*xt(n);if(Ge(r)<xt(n)*.46)return;let s=-ot(e,n)/r;if(s<-.16||s>1.05)return;let o=(lt(e,n)+Nn(i)*xt(n)*s)/xt(e);if(o<.09||o>1.5||s>o-.065)return;let l=n.air?n.y+n.vy*s-.5*cs*s*s:n.y;if(!(l-e.y>2.6||l-e.y<-Rt))return o}function KT(t,e){if(t.bank||t.air||e.bank||e.deck.axis||e.y-t.y<1||Ge(t.turn)>.55)return;let[n,i]=Cn(e,4.85,0);if(!e.air&&ii(e,n,i,e.y+.1).height(n,i)>e.y-5)return;let r=e.air?e.vy:An(e)?3.4:0,s=(r+Math.sqrt(r*r+2*cs*(e.y-t.y)))/cs,a=ot(t,e);if(s<.09||s>1.85||Ge(a)<4)return;let o=1/0,l;for(let c of[.28,.43,.58]){let[u,f]=vi(t,s+c);if(ht(u,f)<18||Ge(ii(e,u,f,e.y+.1).height(u,f)-t.y)>1.5)continue;let p=u-e.x,h=f-e.z,g=Rr(p,h),x=(g+1.62)/s;if(x<27||x>57||Ge(a)<g*.55)continue;let m=(e.f.x*p+e.f.z*h)/g;if(m<Nn(ls(.45,s*.32)))continue;let d=Ge(x-xt(e))+(1-m)*80;d<o&&(o=d,l={goal:[u+p*12/g,f+h*12/g],v:x,jump:!e.air&&An(e)})}return l}function QT(t,e){if(t.bank||e.bank||t.air||e.air||e.deck.axis||Ge(e.y-t.y)>2)return;let n=lt(t,e),i=ot(t,e),r=e.yaw-t.yaw;if(n<-12||n>78||Ge(i)<9||Ge(i)>52||qn(r)*Ji(i)>-.16)return;let s=Math.acos(Nn(r));if(s<.65)return;let a=ni(xt(e),!1,e.brakeTime),o=xt(e)/a,l=o*(1-Nn(r))+xt(e)*.075*Ge(qn(r)),c=n+o*Ge(qn(r))-xt(t)*(s/a+.075);if(!(c<-15||c>12||Ge(Ge(i)-l-5)>8))return vi(t,(n+o*Ge(qn(r))+18)/xt(t),Ji(i)*5)}function e2(t,e,n,i,r){let s=lt(e,t),a=ot(e,t),o=s+.3*(xt(t)*Nn(e.yaw-t.yaw)-xt(e)),l=ie(12+Ge(a)*.38,13,22),c=r?12:ie(4.1+Ge(e.turn)*1.6+yi(0,-s-6)*.18,4.1,8);if(n.laneSign=i,a*i<-1.5&&!r){n.phase="vault",n.goal=Cn(e,s+26,i*6),n.jump=An(t),n.boost=t.air&&s<-8;return}n.phase=r?"peel":i<0?"pincerLeft":"pincerRight",n.goal=vi(e,ie((s+l)/xt(e),.12,.8),c*i);let u=(r?-8:n.role==="press"?-1.6:2.4)-o;n.boost=!r&&(u>3.5||e.boost&&u>-.5),n.coast=u<-.8,n.slow=u<-5&&t.speed>e.speed-3}function t2(t,e){let n=e.map(o=>t.map(l=>$T(l,o))),i=1/0,r,s=[];function a(o,l,c){if(o===e.length){c<i&&(i=c,r=s.slice());return}for(let u=0;u<t.length;u++)l&1<<u||(s[o]=t[u],a(o+1,l|1<<u,c+n[o][u]))}return a(0,0,0),r}function sp(t,e,n,i,r,s){let a=e.target===n&&e.role===i.role&&e.task;if(a?.until>t.time&&a.phase===s&&Nn(a.heading-n.yaw)>.8){Object.assign(i,{goal:a.goal,until:a.until,heading:a.heading,phase:s,meet:a.meet});return}let o=ot(n,e),[l,c]=vi(n,r),u=Rr(l-e.x,c-e.z),f=ie(14/yi(u,1),.2,2);i.goal=[l+(l-e.x)*f,c+(c-e.z)*f],i.phase=s,i.meet=t.time+r,i.boost=u>xt(e)*(r-.18),u<26&&Ge(o)>3&&r>.15&&(i.until=t.time+ie(u/xt(e)+.13,.24,.65),i.heading=n.yaw)}function lx(t,e,n,i){let r=qT(n);if(An(e)&&!e.deck.axis&&Ge(e.y-n.y)<6&&r>.48)for(let s=.36;s<ls(r,.96);s+=.05){let[a,o]=vi(n,s),l=a-e.x,c=o-e.z,u=Rr(l,c),f=u/xt(e);if(f<.16||f>s-.09||f>.78||ht(a,o)<24||(l*e.f.x+c*e.f.z)/u<.965||Ge(qn(e.yaw-n.yaw))<.43)continue;let h=n.y+n.vy*s-.5*cs*s*s,g=e.y+cx*f-.5*cs*f*f;if(!(h<e.y+Rt||g>h+.9||g+Rt<h+.35)){sp(t,e,n,i,s,"leap"),i.jump=!0,i.boost=!1;return}}if(e.air&&e.task?.phase==="leap"&&e.target===n&&e.task.meet>t.time){i.phase="leap",i.goal=e.task.goal,i.meet=e.task.meet;return}sp(t,e,n,i,yi(.18,r),"landing")}function rp(t,e,n){if(n.length>=2&&e.air){let h=n.find(g=>g.role==="catch");if(h){let g=x=>{let m={role:"catch"};return lx(t,x,e,m),!x.bank&&m.phase==="leap"&&Qe(x,e)<145&&ht(...m.goal)>12};if(!g(h.b)){let x=n.find(m=>(m.role==="press"||m.role==="seal")&&g(m.b));x&&([h.b,x.b]=[x.b,h.b])}}}let i=h=>n.find(g=>g.role===h)?.b,r=i("catch")||i("drop"),s=i("press"),o=(s&&s.role==="press"&&s.target===e&&Ge(ot(e,s))<1.6?s.task?.wing:Ji(s&&ot(e,s)))||1,l=i("cross")||i("drop"),c=n.length>=3&&!e.air?jT(t,e,l):void 0,u=n.length>=3&&n.some(({b:h})=>Qe(e,h)<20&&Nn(e.yaw-h.yaw)>.8),f=r&&Qe(r,e)<110&&lt(e,r)>10,p=.7;if(l){let h=lt(e,l),g=ot(e,l);p=ie(yi(h/xt(e),Ge(g)/xt(l)+.28),.25,1.65),l.target===e&&l.task?.phase==="cut"&&l.task.until>t.time&&(p=yi(.08,l.task.meet-t.time))}for(let{b:h,role:g,rescue:x,laneSign:m,preferred:d,lowCut:v}of n){let _=h.target===e&&h.role===g&&h.task,y=lt(e,h),M=ot(e,h),A=Qe(h,e),S={role:g,phase:"approach",wing:o,boost:!1,coast:!1,slow:!1},R=u&&(g==="press"||g==="seal")&&QT(e,h);if(g==="break")S.phase="escape",S.helper=x.helper.i,S.goal=x.exit,S.boost=!0;else if(g==="relief")S.phase=x.phase,S.protect=x.rider.i,S.goal=x.goal,S.boost=y<10&&x.distance>14;else if(v&&h===d)S.phase="dropCut",S.goal=v.goal,S.jump=v.jump,S.boost=v.v>47,S.coast=v.v<39,S.slow=h.speed>v.v+4;else if(m&&h===d)e2(h,e,S,m,c<.68);else if(R)S.phase="merge",S.goal=R;else if(g==="press")S.phase="shadow",S.goal=vi(e,ie((y+14)/xt(e),.2,.68),o*3.8),S.boost=y<-7||e.boost&&y<0,S.coast=y>-2||h.speed>e.speed+4&&y>-6,S.slow=y>1&&h.speed>e.speed-2;else if(g==="cross"||g==="mark"){let w=g==="cross"&&r&&!f&&An(e);S.since=_?.since??t.time;let E=w&&t.time-S.since<.55&&y<24,P=Ji(M)||-o;if(!E&&(_?.phase==="cut"&&_.until>t.time||y>5&&Ge(M)<65&&y>Ge(M)*.45&&A<95)){let D=g==="cross"?p:ie(yi(y/xt(e),Ge(M)/xt(h)+.23),.25,1.5);sp(t,h,e,S,D,"cut")}else S.phase=E?"wait":"overtake",S.goal=vi(e,ie((y+40)/xt(e),.6,2),P*(g==="mark"?5:10)),S.boost=y<12,S.coast=E&&y>14}else if(g==="catch")if(e.air)lx(t,h,e,S);else if(c&&n.length===4&&An(e)&&An(h)&&y>4&&Ge(M)>5){let w=c+.32;S.phase="cover",S.crossing=c,S.goal=vi(e,w,Ji(M)*ie((Ge(M)-xt(h)*yi(0,c-.32))*.45,3,14)),S.boost=y<xt(e)*w-16,S.coast=y>xt(e)*w}else{let w=p+ux-.4;S.phase="cover",S.goal=vi(e,w,(Ji(M)||-o)*ie(10+y-xt(e)*w,8,24)),S.boost=y<xt(e)*w-28,S.coast=y>xt(e)*w-10}else if(g==="seal"||g==="reserve"){let w=g==="reserve";S.phase=w?"backstop":"squeeze",S.goal=vi(e,w?1.55:.65,w?o*12:-o*6),S.boost=y<(w?32:4),S.coast=!w&&y>12}S.active=!!S.goal&&A<145&&!e.bank&&!h.bank&&!h.deck.axis&&(Ge(h.y-e.y)<7||S.phase==="dropCut")&&ht(...S.goal)>12,(h.target!==e||h.role!==g||h.task?.phase!==S.phase||h.task?.active!==S.active)&&(h.decision=0,h.counter=null,h.cut=null),h.target=e,h.role=g,h.task=S}}function n2(t,e,n,i){if(t.mode!==0)return;let r=o=>!o.bank&&!o.air&&!o.deck.axis&&!o.deck.road,s=1/0,a;for(let o of n){if(!r(o))continue;let l=o===t.me&&(!t.autopilot||t.mapPilot),c=[],u=[];for(let h of i){if(!r(h)||Ge(h.y-o.y)>2||Qe(o,h)>38)continue;let g=ot(o,h),x=lt(o,h);x<-4&&lt(h,o)>4&&Ge(ot(h,o))<14&&o.f.dot(h.f)>.7&&c.push(h),Ge(x)<15&&Ge(g)>3&&Ge(g)<26&&qn(h.yaw-o.yaw)*Ji(g)<-.15&&o.f.dot(h.f)>0&&u.push(h)}let f=u.some(h=>ot(o,h)*ot(o,u[0])<0),p=!An(o)||o.stress>.28;if(!(!f&&c.length<2&&!(c.length&&(l||p)&&Qe(o,c[0])<(l?38:25)))){for(let h of n)if(!(h===o||h===t.me&&!t.autopilot||!r(h)||Ge(h.y-o.y)>2||Qe(h,o)>75||h.escapeUntil>t.time))for(let g of f?u:c){let x=ot(o,g),m=Ji(ot(o,h))||Ji(x)||1;if(f&&m*x<0)continue;let d=ie(Qe(h,g)/xt(h),.38,.85),[v,_]=vi(g,d+.16),y=yi(4.5,m*ot(o,{x:v,z:_})-5),M=ls(lt(o,{x:v,z:_}),xt(o)*d-(f?0:7)),A=Cn(o,M,m*y),S=Cn(o,38,-m*(f?4:13));if(ht(...A)<14||ht(...S)<14)continue;let R=Rr(A[0]-h.x,A[1]-h.z),w=lt(h,{x:A[0],z:A[1]})/yi(R,1);if(R>68||w<-.45)continue;let E=R+(1-w)*18+Qe(o,g)*.5+(x*m<0?24:0)-(l?120:0)-(p?12:0)-(f||c.length>1?18:0)-(h.task?.protect===o.i&&h.target===g?20:0);E>=s||(s=E,a={rider:o,helper:h,o:g,goal:A,exit:S,distance:R,phase:f?"screen":"rescue"})}}}return a}function hx(t,e,n,i){if(!t.district||n.length<2)return!1;let r=n2(t,e,n,i);if(r){let{rider:u,helper:f,o:p}=r;if(rp(t,p,[{role:"break",b:u,rescue:r},{role:"relief",b:f,rescue:r}]),n=n.filter(h=>h!==u&&h!==f),!n.length)return!0;if(u===t.me&&(!t.autopilot||t.mapPilot)&&i.length>1&&(i=i.filter(h=>h!==p),e.target===p&&(e.target=i.reduce((h,g)=>{let x=m=>ls(...n.map(d=>Qe(d,m)));return x(h)<=x(g)?h:g}))),n.length===1)return rp(t,e.target,[{role:"mark",b:n[0]}]),!0}let s=ls(...n.map(u=>Qe(u,e.target)));if(!r&&s>(n.some(u=>u.task)?185:155)&&i.length>2)return!1;let a=YT(t,e,n,i),o=new Set(n),l=a.flatMap(([u,f])=>{let p=f>1&&n.find(m=>o.has(m)&&(m.y-u.y>7||m.air&&m.task?.phase==="dropCut"&&m.target===u)&&Qe(m,u)<115&&!m.bank),h;if(f===4){for(let m of n)if(!(m.y-u.y<7&&!(m.air&&m.task?.phase==="dropCut"&&m.target===u))&&!(Qe(u,m)>=145)&&(h=KT(u,m),h)){p=m;break}}let g=f>=3&&f===n.length&&JT(u,n),x=ZT(u,f,n,p,h);return f===3&&g?.partner&&!u.air&&!p&&x.includes("catch")&&!n.some(m=>lt(u,m)>10&&Qe(u,m)<85)&&(x[2]="seal"),x.includes("drop")&&o.delete(p),x.map(m=>h&&m==="drop"?{role:m,o:u,preferred:p,lowCut:h}:g&&x.includes("seal")&&m==="press"?{role:m,o:u,laneSign:g.a.lane,preferred:g.a.b}:g?.partner&&m==="seal"?{role:m,o:u,laneSign:-g.a.lane,preferred:g.partner.b}:{role:m,o:u})}),c=t2(n,l);l.forEach((u,f)=>u.b=c[f]);for(let[u]of a)rp(t,u,l.filter(f=>f.o===u));return!0}function yh({tape:t,tasks:e}){let n=t.map(()=>0),i=e.map(()=>0);return(r,s)=>{let a=r.i,o=e[a][i[a]];if(o?.[0]===s.stepN){i[a]++;let[,f,p,h,g,x]=o;r.target=s.bikes[f],r.role=p,r.task=h?{active:!0,phase:h,goal:g==null?null:[g,x]}:null}let l=t[a][n[a]];if(l?.[0]!==s.stepN)return r.intent;n[a]++;let[,c,u]=l;return{steer:c,gas:!!(u&1),brake:!!(u&2),boost:!!(u&4),jump:!!(u&8)}}}var io={cover:T("\u63A9\u62A4\u6211","Cover Me"),guide:T("\u6307\u6325\u6211","Guide Me"),ignore:T("\u5FFD\u7565\u6211","Ignore Me")};function us(t){let e=t.me,n=e.target;return t.squadMode!=="guide"||!e.alive||!n?.alive||t.over?null:e.squad.some(i=>i!==e&&i.alive&&i.target===n)?n:null}function ap(t,e){let n=u=>Math.hypot(u.x-t.x,u.z-t.z),i=e.y-t.y,r=e,s="";if(Math.abs(i)>8&&!e.air&&!t.air)if(s=i>0?T("\u4E0A\u5761","Ramp up"):T("\u4E0B\u5C42","Ramp down"),t.deck.road){let u=t.deck.road,f=(t.layout?.mouths??ss).find(p=>p.road===u&&p.up===i<0);r={x:f.x-f.fx*16,z:f.z-f.fz*16}}else{let u=1/0;for(let f of t.layout?.mouths??ss){if(f.up!==i>0||Math.abs(f.y-t.y)>1)continue;let p=n(f)+Math.hypot(f.x-e.x,f.z-e.z)*.6;p<u&&(r=f,u=p)}r===e?s=T("\u98DE\u964D","Dive"):n(r)<14&&(r={x:r.x+r.fx*30,z:r.z+r.fz*30})}let a=r.x-t.x,o=r.z-t.z,l=Math.atan2(a*Math.cos(t.yaw)+o*Math.sin(t.yaw),a*Math.sin(t.yaw)-o*Math.cos(t.yaw));return{direction:Math.abs(l)<.22?T("\u2191 \u76F4\u884C","\u2191 Straight"):Math.abs(l)>2.45?l<0?T("\u21B6 \u5DE6\u6389\u5934","\u21B6 U-turn left"):T("\u21B7 \u53F3\u6389\u5934","\u21B7 U-turn right"):l<0?T("\u2196 \u5DE6\u8F6C","\u2196 Turn left"):T("\u2197 \u53F3\u8F6C","\u2197 Turn right"),cue:s,metres:Math.round(n(e))}}var fx={regular:.18,elite:.06};function i2(t,e){let n=e.mistakeTrials=(e.mistakeTrials??0)+1;return Ws(Math.imul(t.seed,2654435761)^Math.imul(e.i+1,2246822507)^Math.imul(n,3266489909))}function r2(t,e,n){return e==="turn"?{...t,steer:n*.85+t.steer*.15}:{...t,gas:!1,boost:!1}}function dx(t,e,n,i,r,s){if(!e.district||e.replay||t.simulation||e.mistakes===!1||!t.i&&!e.autopilot)return n;let a=e.time,o=t.target,l=t.mistake?.until>a?t.mistake:null;if(!l&&(a<.8||a<t.nextTrial||a<t.squad.recoverUntil))return n;if(!o?.alive||t.air||t.bank||t.deck.axis||t.deck.road||t.speed<32||n.jump||n.brake||n.hook||n.bend||t.escapeUntil>a||t.regroupUntil>a||t.yieldUntil>a||i.at!==1/0||i.cost>4||ht(t.x,t.z)<38||(o.x-t.x)**2+(o.z-t.z)**2>50**2||Math.abs(t.y-o.y)>7||l&&o.i!==l.target)return l&&(t.mistake=null),n;let c=l?.kind??(Math.abs(n.steer-t.turn)>.43?"turn":"coast"),u=l?.turn??t.turn;if(c==="coast"&&(t.boost||!l&&!n.gas))return n;let f=r2(n,c,u),p=s(t,e,f,r);if(p.at!==1/0||p.cost>4)return l?t.mistake=null:t.nextTrial=a+.2,n;if(!l){let h=i2(e,t),g=t.elite?fx.elite:fx.regular;if(t.nextTrial=a+1.6,h()>=g)return n;let x=(c==="turn"?.26:.4)+.12*h();t.mistake={kind:c,turn:u,since:a,until:a+x*(t.elite?.72:1),target:o.i},t.nextTrial=a+6,t.squad.recoverUntil=a+1.2}return f}var ri=X,It=(t,e,n)=>Math.max(e,Math.min(t,n)),Ir=(t,e)=>(t%e+e)%e,Pr=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),mx=Math.PI*2,so=15,hs=156,lp=2,s2=new ri(0,1,0),a2=[[0,0,180],[0,0,73],[0,0,-80],[25,3,-170],[117,15,-237],[234,26,-234],[319,34,-164],[336,32,-60],[267,34,8],[143,38,12],[0,34,0],[-132,24,16],[-238,15,104],[-246,6,210],[-174,1,279],[-92,-3,255],[-83,-5,166],[-139,-5,63],[-205,3,-62],[-200,16,-172],[-287,31,-218],[-393,42,-153],[-410,49,-6],[-349,54,149],[-360,59,277],[-305,62,381],[-173,58,427],[-32,44,378],[2,21,293]],_h=new rl(a2.map(t=>new ri(...t)),!0);_h.arcLengthDivisions=6e3;_h.updateArcLengths();var yn=_h.getLength(),ro=Math.round(yn/2),op=yn/ro,Al=t=>_h.getPointAt(Ir(t,ro)/ro),px=Array.from({length:ro},(t,e)=>{let n=Al(e),i=Al(e+1).sub(Al(e-1)).normalize(),r=i.clone().cross(s2).normalize(),s=Al(e+5).add(Al(e-5)).addScaledVector(n,-2).dot(r)/(25*op*op),a=It(s*17,-.26,.26);return r.applyAxisAngle(i,a),{p:n,f:i,r,u:r.clone().cross(i).normalize(),k:s}});function Mh(t){let e=Ir(t,yn)/op,n=Math.floor(e)%ro,i=px[n],r=px[(n+1)%ro];return e%=1,{p:i.p.clone().lerp(r.p,e),f:i.f.clone().lerp(r.f,e).normalize(),r:i.r.clone().lerp(r.r,e).normalize(),u:i.u.clone().lerp(r.u,e).normalize(),k:i.k+(r.k-i.k)*e}}var gx=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i),o2=Array.from({length:15},(t,e)=>({s:64+yn*e/15,x:[0,7,-6,-8,5,8,0,-7,7,-5,0,6,-6,5,-4][e],jump:e==3||e==10}));function cp(t){return o2[Ir(Math.round((Ir(t,yn)-64)*15/yn),15)]}var Cl=[],up=3.25,l2=6,hp=13;function zi(t,e,n,i,r,s,a="",o=s){let l=n-e,c=r-i,u=(h,g)=>a==="x"?(h-e)/l:a==="z"?(g-i)/c:0;function f(h,g){let x=It(u(h,g),0,1);return s+(o-s)*x*x*(3-2*x)}let p={code:t,x0:e,x1:n,z0:i,z1:r,h:s,end:o,axis:a,height:f,sample:u,contains:(h,g)=>h>=e-1e-5&&h<=n+1e-5&&g>=i-1e-5&&g<=r+1e-5,up(h,g){let x=It(u(h,g),0,1),m=6*x*(1-x)*(s-o);return new ri(a==="x"?m/l:0,1,a==="z"?m/c:0).normalize()}};return Cl.push(p),p}var xx=zi("BASE",-hs,hs,-hs,hs,0);for(let t of[-43,43])zi("LINK",-90,90,t-16,t+16,13),zi("R1",-135,-90,t-16,t+16,0,"x",13),zi("R1",90,135,t-16,t+16,13,"x",0);zi("WEST",-90,-58,-27,27,13);zi("EAST",58,90,-27,27,13);zi("R2",-58,-20,-14,14,13,"x",26);zi("R2",20,58,-14,14,26,"x",13);zi("CROWN",-20,20,-76,76,26);zi("R3",-20,20,76,138,26,"z",0);zi("R3",-20,20,-138,-76,0,"z",26);function bl(t,e,n){let i=xx,r=0;for(let s=1;s<Cl.length;s++){let a=Cl[s];if(!a.contains(t,e))continue;let o=a.height(t,e);o>r&&o<=n&&(i=a,r=o)}return i}function fp(t,e,n){for(let i of Cl){if(!i.axis||!i.contains(t,e))continue;let r=i.height(t,e)-n;if(r>.6&&r<3.36)return i}return null}function vx(t,e=[0,150,0,0]){let[n,i,r,s=0]=e;Object.assign(t,{x:n,z:i,yaw:r,y:s,deck:xx,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,decision:0,top:0,plan:null,climbs:0}),Rl(t)}function Rl(t){let e=t.air?new ri(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.r.crossVectors(t.f,t.u).normalize()}function c2(t,e,n){let i=t.deck,r=t.y,s=bl(t.x,t.z,r+(t.air?.015:.56)),a=s.height(t.x,t.z);if(!t.air&&a<r-.58&&(t.air=!0,t.vy=It(t.vy,-7,8)),t.air){t.vy-=26*e,t.y+=e*t.vy;for(let o of Cl){if(!o.axis||!o.contains(t.x,t.z))continue;let l=o.height(t.x,t.z),c=o.height(t.p.x,t.p.z);l>=t.y&&l>=a&&r>=c-.001&&o.contains(t.p.x,t.p.z)?(s=o,a=l,t.vy=Math.min(t.vy,0)):r<=c-3.36&&l-t.y<3.36&&o.contains(t.p.x,t.p.z)&&(t.y=Math.max(a,l-3.36),t.vy=-Math.abs(t.vy)*.28,t.impact=.18)}t.y<=a+.001&&t.vy<=0&&(t.landing=It(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land"))}t.air||(t.y=a,t.vy=(a-r)/e,t.deck=s,i!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.y,t.top),t.h=t.air?t.y-a:0,t.vh=t.air?t.vy:0}var dp=(t,e)=>Math.floor(t/7)+64*Math.floor(e/7);function yx(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>hp||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function u2(t,e,n){let i=t.trail,r=t.p.clone();r.addScaledVector(t.f,-1.62),r.age=e,r.d=t.distance;let s=i.length<2||i[i.length-2].distanceToSquared(r)>1.21;if(s?i.push(r):i[i.length-1]=r,yx(t,e),i.length<2||!n)return;let a=i[i.length-2];if(s){a.rider=t;for(let o=Math.floor((a.x-5.8)/7);o<=Math.floor((a.x+5.8)/7);o++)for(let l=Math.floor((a.z-5.8)/7);l<=Math.floor((a.z+5.8)/7);l++){let c=o+64*l,u=n.get(c);u||(u=[],n.set(c,u)),u.push(a)}}a.to=r,a.dx=r.x-a.x,a.dz=r.z-a.z,a.inv=1/(a.dx*a.dx+a.dz*a.dz+1e-6)}var h2=t=>It(.43+t*.16,.43,1);function _x(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}function f2(t,e,n,i,r,s){if(!t.alive)return;let a=e?.trail,o=Math.sin(t.yaw),l=-Math.cos(t.yaw),c=null,u=0;for(let d=s?s.length:a.length-1;d>0;d--){let v=s?s[d-1]:a[d-1],_=s?v.to:a[d];if(s&&(e=v.rider,a=e.trail,!a.length||v.age<a[0].age)||e===t&&t.distance-v.d<5.4||Math.abs(t.x-v.x)>6||Math.abs(t.z-v.z)>6)continue;let y=_.x-v.x,M=_.z-v.z,A=y*y+M*M;if(A<1e-7)continue;let S=Math.sqrt(A);for(let R of[1.32,.66,0,-.66,-1.32]){let w=t.x+R*o-v.x,E=t.z+R*l-v.z,P=It((w*y+E*M)/A,0,1),D=w-P*y,U=E-P*M,O=v.y+(_.y-v.y)*P,H=t.y+R*t.f.y,N=a[a.length-1].d-v.d-(_.d-v.d)*P;if(H>O+up*h2(N)-.06||H+1.86<O+.08)continue;let L=Math.hypot(D,U);L<3.1&&e!==t&&(t.near=!0),L<4.5&&(!t.shine||L<t.shine.d)&&(t.shine={d:L,owner:e,at:new ri(v.x+y*P,O+1.35,v.z+M*P)});let F=.535-L;if(F<=u)continue;let Z=-M/S,se=y/S;Z*D+se*U<0&&(Z=-Z,se=-se),(P===0&&v===a[0]||P===1&&_===a[a.length-1])&&L>.001&&Math.abs(o*Z+l*se)>.535&&(Z=D/L,se=U/L);let me=-(o*Z+l*se);u=F,c={owner:e,y:O,age:v.age+(_.age-v.age)*P,nx:Z,nz:se,into:me,x:v.x+y*P,z:v.z+M*P}}}if(!c)return;e=c.owner;let{nx:f,nz:p,into:h,x:g,z:x}=c;if(e.flare={at:new ri(g,t.y+.68,x),remaining:.44},h>.535&&h*t.speed>7.5){t.strike={...c,owner:e.i},r(t,e);return}let m=Math.max(0,h)*1.09;m>0&&(t.yaw=Math.atan2(o+f*m,-l-p*m),t.turn*=.24,t.speed*=Math.max(.63,Math.sqrt(Math.max(0,1-h*h))*.996)),t.x+=f*(u+.032),t.z+=p*(u+.032),t.grind=.22,t.near=!0,t.spark=new ri(g,t.y+.68,x),t.cool<=0&&(t.cool=.18,i(t.i?"":T("\u4FA7\u64E6  \xB7  \u6ED1\u79BB","Glanced off"),"graze",t)),Rl(t)}function d2(t,e,n){let i=t.x-e.x,r=t.z-e.z;if(Math.abs(t.y-e.y)>1.78||Math.hypot(i,r)>4)return;let s=1.07,a,o;for(let c of[-1.17,0,1.17])for(let u of[-1.17,0,1.17]){let f=i+c*t.f.x-u*e.f.x,p=r+c*t.f.z-u*e.f.z,h=Math.hypot(f,p);h<s&&(s=h,a=h?f/h:1,o=h?p/h:0)}if(s>=1.07)return;let l=Math.max(0,((e.f.x*e.speed-t.f.x*t.speed)*a+(e.f.z*e.speed-t.f.z*t.speed)*o)*.56);for(let[c,u]of[[t,1],[e,-1]]){c.x+=u*a*(1.08-s)*.5,c.z+=u*o*(1.08-s)*.5;let f=c.f.x*c.speed+a*u*l,p=c.f.z*c.speed+o*u*l,h=Math.atan2(f*c.r.x+p*c.r.z,f*c.f.x+p*c.f.z);c.yaw+=It(h,-.21,.21),c.speed=Math.max(5,Math.min(c.speed+2,Math.hypot(f,p))),c.cool<=0&&l>2&&(n(c.i?"":T("\u8F66\u8EAB\u78B0\u649E","Collision"),"hit",c),c.cool=.37,c.impact=.22),Rl(c)}}function Mx(t,e,n,i){for(let r of t.bikes){if(!r.alive){yx(r,t.time);continue}r.near=!1,r.shine=null;for(let a of t.bikes)a.alive&&r.i<a.i&&d2(r,a,n);let s=t.grid.get(dp(r.x,r.z));s&&f2(r,null,e,n,i,s),r.alive&&(Rl(r),u2(r,t.time,t.grid))}}function Sh(t,e,n,i,r){if(t.cool=Math.max(0,t.cool-e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=l2,t.energy-=.32;let l=t.y>=7&&!t.deck.axis&&bl(t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?T("\u98DE\u964D","Dive"):T("\u8DC3\u5347","Jump"),"pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=It(t.energy+e*(t.boost?-.34:.088),0,1);let s=n.steer||0;t.turn=Pr(t.turn,s,t.turn*s<0?15:10,e);let a=n.brake?12:t.boost?42:n.gas?33:22;t.speed=Pr(t.speed,a,t.braking?5.8:t.boost?3.5:1.75,e),t.yaw+=e*t.turn*(t.air?.62:n.brake?3.1:t.boost?1.52:2.08),t.lean=Pr(t.lean,t.turn*(t.air?.29:.81),9,e);let o=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*o,t.z-=Math.cos(t.yaw)*o,t.roll+=e*t.speed,t.distance+=e*t.speed,c2(t,e,i),Rl(t),Math.max(Math.abs(t.x),Math.abs(t.z))>hs-.54){r(t);return}if(!t.air&&fp(t.x,t.z,t.y)){r(t,null,T("\u649E\u4E0A\u5761\u9053\u4FA7\u58C1","Hit the ramp"));return}}var Sx=()=>{};function pp(t){return{...t,p:t.p.clone(),f:t.f.clone(),u:t.u.clone(),r:t.r.clone(),bank:t.bank?{...t.bank}:null,parts:null,flare:null,simulation:t,shortcut:t.shortcut?{...t.shortcut}:null,climb:t.climb?{...t.climb}:null}}function wh(t,e,n){let i=pp(t),r=e.classic?Sh:os,s=[];function a(){let g=i.p.clone().set(i.x,i.y,i.z);n&&(g.right=i.r.clone(),g.up=i.u.clone()),s.push(g)}a();let o={...t.intent},l,c;n&&(i.squad=Object.assign([],t.squad),i.squad[i.squad.indexOf(t)]=i,l={...e,me:i,autopilot:!0,bikes:e.bikes.map(g=>g===t?i:g)},t.target?.alive&&(c=wh(t.target,e),i.target={...t.target,p:t.target.p.clone()},l.bikes[i.target.i]=i.target),i.plan=null,i.decision=0);let u=t.task?.active&&t.task.goal,f=u&&!t.task.drive&&["shadow","overtake","squeeze","cover","backstop","wait","pincerLeft","pincerRight"].includes(t.task.phase),p=()=>{i.alive=!1},h=1/60;for(let g=0;g<120&&i.alive;g++){if(i.clock=e.time+g*h,n&&g%12===0){if(l.time=i.clock,c){let x=c[Math.min(g/2,c.length-1)],m=l.bikes[t.target.i];m.p.copy(x),m.x=x.x,m.y=x.y,m.z=x.z,f&&(i.task={...t.task,goal:[u[0]+x.x-t.target.x,u[1]+x.z-t.target.z]})}o={...n(i,l)}}else if(g>0&&(o.jump=!1),g%12===10&&(o.brake=!1),!n&&g>=21&&!i.bank&&(o.steer=0,u)){let x=u[0]-i.x,m=u[1]-i.z,d=x*Math.sin(i.yaw)-m*Math.cos(i.yaw);d>4&&(o.steer=ie(1.94*Math.atan2(x*Math.cos(i.yaw)+m*Math.sin(i.yaw),d)-i.turn*.16,-1,1))}if(r(i,h,o,Sx,p),!e.classic&&i.alive){let x=e.grid.get(Zi(i.x,i.z));x&&El(i,null,h,Sx,p,x.filter(m=>i.clock-m.age<=Un))}i.alive&&g%2===1&&a()}return s}var p2=()=>{},wx=1/30,Ax=18,Th=27,Cx=(t,e)=>(t.x-e.x)**2+(t.z-e.z)**2<72**2;function bx(t,e,n,i){let r=pp(e),s={...n},a=[];for(let o=0;o<=i;o++){if(o>0){if(r.clock=t.time+o*wx,o>5&&(s.brake=!1),o>11&&!s.bend&&(s.steer=0),os(r,wx,s,p2,()=>{r.alive=!1}),!r.alive)break;s.jump=!1}a.push({x:r.x,y:r.y,z:r.z,fx:r.x+1.35*r.f.x,fz:r.z+1.35*r.f.z,tx:r.x-1.62*r.f.x,tz:r.z-1.62*r.f.z,ty:r.y-1.62*r.f.y})}return a}function Tx(t,e){return t.y-e.ty>=Rt||e.ty-t.y>=1.85?1/0:(t.fx-e.tx)**2+(t.fz-e.tz)**2}function Ex(t,e,n){let i=0,r=n?Th:Ax;for(let s=1;s<=r&&s<t.length&&s<e.length;s++){let a=t[s],o=e[s];if(Math.abs(a.y-o.y)<1.9){let l=(a.x-o.x)**2+(a.z-o.z)**2;if(l<2.65**2)return(n?150:80)-s;n&&s>=6&&l<5**2&&(i=28)}for(let l=0;l<s;l++){let c=Math.min(Tx(a,e[l]),Tx(o,t[l]));if(c<1.52**2)return(n?190:120)-s;n&&s>=6&&c<3**2&&(i=28)}}return i}function m2(t,e,n,i){let{bike:r,input:s}=e;if(e.manual||r.air||r.bank||s.jump||r.escapeUntil>t.time||r.deck.axis||r.deck.road)return[];let a=t.bikes.filter(u=>u.alive&&u.team!==r.team&&Cx(r,u)),o=[],l=(u,f)=>{let p=n(r,t,u,a);if(p.at!==1/0||p.cost>10)return;let h=bx(t,r,u,i);h.length<=i||o.push({input:u,path:h,cost:f+p.cost*.6+(r.task?.drive?4:0)})},c=i===Th?[-1,-.5,-.24,0,.24,.5,1]:[-1,0,1];for(let u of c){let f=6+Math.abs(u-(s.steer||0))*3;u!==s.steer&&l({gas:!0,steer:u,boost:s.boost,brake:s.brake},f),(!s.boost||i===Th)&&!s.brake&&r.speed>32&&!(r.releaseUntil>t.time)&&l({gas:!0,steer:u,brake:!0},f+3)}return r.jumpLock<=0&&r.energy>=.36&&!s.boost&&!s.brake&&l({gas:!0,steer:s.steer,jump:!0},21),o}function g2(t,e,n){let i=[],r=new Set,s=e.some(h=>h.manual)?Th:Ax,a=0,o=e.map(()=>[]);function l(h){var m;let{bike:g,input:x}=e[h];return(m=o[h])[0]??(m[0]={input:x,path:bx(t,g,x,s),cost:0})}for(let h=1;h<e.length;h++)for(let g=0;g<h;g++){let x=e[h].manual||e[g].manual;if(x?Qe(e[h].bike,e[g].bike)>112:!Cx(e[h].bike,e[g].bike))continue;let m=Ex(l(h).path,l(g).path,x);i.push({i:h,j:g,player:x}),m&&(r.add(h),r.add(g),a+=m)}if(!a)return;for(let h of r)o[h].push(...m2(t,e[h],n,s));let c=e.map(()=>[]);for(let{i:h,j:g,player:x}of i){let m=o[h].map(d=>o[g].map(v=>Ex(d.path,v.path,x)));c[h].push({j:g,table:m})}let u=[],f;function p(h,g){if(!(g>=a)){if(h===e.length){a=g,f=u.slice();return}for(let x=0;x<Math.max(1,o[h].length);x++){u[h]=x;let m=o[h][x]?.cost||0;for(let{j:d,table:v}of c[h])m+=v[x][u[d]];p(h+1,g+m)}}}p(0,0),f?.forEach((h,g)=>{if(!h)return;let x=e[g],m=x.bike;x.input=m.plan=o[g][h].input,x.yielding=!0,m.mistake=null,m.counter=null,m.decision=m.yieldUntil=t.time+.099,m.task&&(m.task.mate=null)})}function x2(t,e){let n=[];for(let s of e){let a=s.bike;if(!(e.length<3||s.manual||a.bank||a.shortcut||a.perchAt>t.time||a.climbAfter>t.time)&&!(a.task?.active&&!a.deck.axis)){if(a.deck.axis||a.air||a.y>24){a.levelOrder&&n.push({b:a,cost:-500-a.y,m:a.rampOrder});continue}for(let o of t.layout?.mouths??ss){if(!o.up||Math.abs(o.y-a.y)>1)continue;let l=o.x-a.x,c=o.z-a.z,u=Math.hypot(l,c),f=o.fx*a.f.x+o.fz*a.f.z,p=u+Math.hypot(o.x-a.target.x,o.z-a.target.z)*.36+(1-f)*46+Math.max(0,-l*o.fx-c*o.fz)*.8-a.y*6-(o===a.rampOrder?95:0)-(a.levelOrder===2?50:0);n.push({b:a,cost:p,m:o})}}}n.sort((s,a)=>s.cost-a.cost);let i=new Set;for(let{bike:s}of e)s.levelOrder=e.length>=3?0:null,s.rampOrder=null;let r=2;for(let{b:s,m:a}of n)if(!(s.levelOrder||a&&i.has(a))&&(s.levelOrder=Math.min(r--,t.layout?.top??2),s.rampOrder=a,a&&i.add(a),r<=4-e.length))break}function v2(t){if(t.length===1)return t[0].role==="duel"?T("\u6B8B\u5C40\u5BF9\u51B3","Duel"):t[0].role==="attack"?T("\u4E3B\u52A8\u622A\u51FB","Intercept"):T("\u5355\u8F66\u5E94\u6218","Solo");let e=t.find(i=>i.role==="relief");if(e)return e.bike.task.phase==="screen"?T("\u62C6\u89E3\u5939\u51FB","Break pincer"):T("\u63A9\u62A4\u7A81\u56F4","Cover escape");if(t.some(i=>i.role==="runner"))return T("\u7ED5\u8DEF\u622A\u51FB","Flank");let n=new Map;for(let{target:i}of t)n.set(i,(n.get(i)||0)+1);return n.size===1?["","",T("\u53CC\u8F66\u5939\u51FB","Pincer"),T("\u4E09\u8F66\u5C01\u9501","Triple block"),T("\u5168\u961F\u5408\u56F4","Encircle")][t.length]:[...n.values()].sort((i,r)=>r-i).join("\uFF0B")+T(" \u5206\u9632"," split")}var Eh=class{approach(e,n){if(e.length<2)return 0;let i=e.slice().sort((s,a)=>Qe(s,n)-Qe(a,n)).slice(0,2),r=0;for(let s of i){let a=n.x-s.x,o=n.z-s.z;r+=6*(1-(s.f.x*a+s.f.z*o)/Math.max(1,Math.hypot(a,o)))}return r-(n.jumpLock>1.5?8:0)}coordinate(e,n,i,r,s){s(e,n,i,r);let a=i.map(o=>({bike:o,target:o.target,role:o.role,manual:o===e.me&&!e.autopilot}));x2(e,a),this.plan={time:e.time,focus:n.target,orders:a,tactic:v2(a),pending:!0}}drive(e,n,i,r){if(!this.plan)return;let{orders:s,pending:a}=this.plan,o=a;for(let l of s){let c=l.bike;if(c.clock=e.time,l.manual&&!a){let u=this.lastInput;o=n.steer!==u.steer||n.brake!==u.brake||n.boost!==u.boost||n.jump!==u.jump||n.gas!==u.gas}l.manual&&o&&(this.lastInput={...n}),l.input=l.manual?n:i(c,e)}o&&s.length>1&&g2(e,s,r),this.plan.pending=!1;for(let l of s)l.bike.intent=l.input}};var{abs:un,sign:ao,min:gp,max:Rx,hypot:Lx,sin:Ix,cos:Px,atan2:y2}=Math,_2=(t,e)=>t.f.x*e.dz-t.f.z*e.dx,Lr=(t,e)=>Lx(t.x-e.x,t.z-e.z),Il=(t,e)=>t.f.x*(e.x-t.x)+t.f.z*(e.z-t.z);function Ah(t){if(t.bank||t.y<-.1||t.y>6||t.deck.road)return null;let e=ht(t.x,t.z);if(e<15||e>119)return null;let n=ki(t.x,t.z),i=Ot(n),r=_2(t,i);return un(r)<.77?null:{s:n,d:e,p:i,dir:ao(r)}}function Ch(t,e,n){let i=2*_t+Ja*(1-n/Dt),r=t.s-t.p.q*Tn,s=t.p.q*i+gp(2*_t,r)+Rx(0,r-2*_t)*(1-n/Dt),a=$a(s+e*t.dir,4*i),o=a%i,l=Math.floor(a/i)*Tn+gp(o,2*_t)+Rx(0,o-2*_t)/(1-n/Dt),c=Ot(l);return{x:c.x+c.dx*n,z:c.z+c.dz*n}}var xp=(t,e,n=0,i=0)=>t.point(e===1?n:Gs-n,i),kx=(t,e)=>e.dir===1?e.road.s(t.x,t.z):Gs-e.road.s(t.x,t.z);function Dx(t,e,n,i){let r=e.runner;if(r?.alive&&r.shortcut){let u=r.shortcut;if(kx(r,u)>=0||u.enemy.alive&&Ah(u.enemy))return;r.shortcut=null}if(e.runner=null,n.length<2||!i||!t.district)return;let s=Ah(i);if(!s||s.p.bend||s.d>95||!n.some(u=>u!==r&&Lr(u,i)<110&&u.f.dot(i.f)>.68))return;let o=1/0,l=null,c;for(let u of Tg)for(let f of[-1,1]){let p=xp(u,f),h=xp(u,-f),g=Il(i,p);if(g>175||g<-208||Lr(i,p)>231)continue;let x=f===1?u.sx:0,m=f===1?0:u.sz;if(x*i.f.x+m*i.f.z<.87)continue;let v=(2*(_t-Eg)+Math.PI*.5*(Dt-s.d)+g)/ie(i.speed,38,53);for(let _ of n){if(!_.i&&!t.autopilot||_.air||_.bank||_.deck.road||t.time<_.noCutUntil)continue;let y=ht(_.x,_.z),M=Il(_,p);if(y<52||y>104||M<36||M>200||_.f.dot(i.f)<.84)continue;let A=Lr(_,p);if(A>218||A-M>28)continue;let S=0;for(let E of t.bikes){if(!E.alive||E===_||Lr(_,E)>52)continue;let P=ht(E.x,E.z);P>y+1&&P<101&&Il(_,E)>-7&&S++}let R=v-(A+Gs+38)/ie(_.speed,41,52);if(R<.45||S>1)continue;let w=S*48+(100-y)*1.6+un(R-2.7)*6-(_.elite?5:0);w<o&&(o=w,l=_,c={road:u,dir:f,enemy:i,issued:t.time,gain:R,exit:h,offset:ie((y-84)*.45,-8,8)*f})}}l&&(e.runner=l,l.shortcut=c,l.plan=null,l.counter=null)}function qs(t,e,n=!1,i=!1){let r=e.x-t.x,s=e.z-t.z,a=y2(r*Px(t.yaw)+s*Ix(t.yaw),r*Ix(t.yaw)-s*Px(t.yaw));return{steer:ie(a*1.98-t.turn*.16,-1,1),gas:!i,boost:n&&un(a)<.45}}function mp(t,e){t.shortcut=null,t.noCutUntil=e.time+3,t.squad.runner===t&&(t.squad.runner=null)}function M2(t,e){let n=t.shortcut;if(!n)return null;let i=kx(t,n),r=n.road.w(t.x,t.z);if(t.bank||t.y<-.01||e.time-n.issued>21||!n.arrived&&i>20&&i<Gs-10&&un(r)>vn+5)return mp(t,e),null;if(!n.arrived&&i<Gs-1){let l=i<-46?-24:i<-19?4:i+41;return qs(t,xp(n.road,n.dir,l,n.offset),i>16&&i<Gs-95&&n.gain<2&&(t.boost||t.energy>.54))}n.arrived=!0;let s=1/0,a=null,o;for(let l of e.bikes){if(!l.alive||l.team===t.team||l.bank||l.deck.road||l.y>5||t.squad.commander&&l!==t.target)continue;let c=Ah(l);if(!c)continue;let u=n.dir===1?-l.f.z*n.road.sz:-l.f.x*n.road.sx,f=Lr(t,l);if(u<.43||f>350||Il(l,t)<-25)continue;let p=t.squad.some(g=>g.alive&&g!==t&&Lr(g,l)<58&&g.f.dot(l.f)>.6),h=f-(p?80:0)-(n.enemy===l?28:0)-(t.squad.target===l?22:0);h<s&&(s=h,a=l,o=c)}if(a){n.enemy=a;let l=Lr(t,a);if(l<49){let u=ao(ht(t.x,t.z)-o.d)||1,f=Ch(o,ie(l*.52+5,9,26),ie(o.d-u*13,23,95));return mp(t,e),t.intercept=a,t.interceptPoint=f,t.interceptUntil=e.time+gp(.77,l/45),qs(t,f,!0)}let c=ie(o.d+15,31,96);return qs(t,Ch(o,ie(l*.52+12,14,145),c))}return mp(t,e),null}function zx(t,e){if(!e.district)return null;if(t.shortcut){let x=M2(t,e);if(x)return x}if(t.bank||t.air)return null;if(t.deck.road){let x=t.deck.road,m=ao(t.f.x*x.dx+t.f.z*x.dz)||1,d=x.s(t.x,t.z);return qs(t,x.point(d+43*m,ie(x.w(t.x,t.z),-10,10)),t.boost||t.energy>.65)}if(t.role==="duel"||t.role==="attack")return null;let n=Ah(t);if(!n)return null;if(t.interceptUntil>e.time&&t.intercept?.alive&&(!t.squad.commander||t.intercept===t.target))return qs(t,t.interceptPoint,!0);let i=null,r=1/0,s=0,a=0,o=0,{d:l,dir:c,p:u}=n;for(let x of e.bikes){if(!x.alive||t===x||x.bank||un(x.y-t.y)>4)continue;let m=x.x-t.x,d=x.z-t.z;if(Lx(m,d)>155||x.f.dot(t.f)<.56||(o++,x.team===t.team||t.squad.commander&&x!==t.target))continue;let _=(m*u.dz-d*u.dx)*c,y=ht(x.x,x.z)-l,M=un(_-5)*.51+un(y)-(x===t.target?6:0);M<r&&(r=M,i=x,s=_,a=y)}if(!i&&!(o&&t.squad.runner?.alive))return t.paceStart=null,null;if(t.distance<t.attackThrough)return null;(t.paceStart==null||t.distance-t.lastAlong>130)&&(t.paceStart=t.distance),t.lastAlong=t.distance;let f=ie(195+o*173+80*t.style,210,1370);if(t.distance-t.paceStart>f&&!u.bend&&!t.squad.runner?.alive)return t.paceStart=null,t.attackThrough=t.distance+ie(760-52*o,320,680),null;let p=ie(l,29,84),h=!1,g=!1;if(i){let x=un(s)<24&&un(a)<26,m=t.squad.some(y=>y!==t&&y.alive&&un(y.y-t.y)<3&&Lr(y,i)<37&&y.f.dot(t.f)>.81&&(ht(y.x,y.z)-ht(i.x,i.z))*a>0),d=m?3.35:5.25,v=ao(a||t.style)*(un(a)-d);if(p=ie(l+ie(v,-3.3,3.3),29,84),h=s>13&&(un(a)>3||s>39),x&&un(a)<2.9&&(p=ie(l-ao(a||1)*4.5,26,86)),x&&i.boost&&s>0&&(h=!0),t.role==="evade"&&un(a)<7&&s>-12&&(h=!0),s<-6&&s>-19&&un(a)<11&&un(a)>2.7&&(m||t.elite||t.role==="cross")&&!u.bend&&!t.squad.some(M=>M!==t&&M.alive&&Lr(M,t)<28&&Il(t,M)<6&&(ht(M.x,M.z)-l)*a>0&&un(ht(M.x,M.z)-l)<un(a)+3)){let M=Ch(n,19,ie(l+a+ao(a)*5,22,88));return qs(t,M,!0)}s<-28&&i.speed<39&&l>36&&(g=!0)}return qs(t,Ch(n,u.bend?29:38,p),h,g)}var Ux=()=>{};function Nx(t){t.alive=!1}function Fx(t,e,n,i){let r={...t,p:t.p.clone(),u:new te,r:t.r.clone(),f:t.f.clone(),parts:null,flare:null,simulation:t},s=1/60;for(let a=0;a<i;a++){if(a===9&&n.brake&&(n={...n,brake:!1}),n.hook&&a===Math.ceil(n.hook*60)&&(n={steer:-n.steer,gas:!0,brake:!0}),os(r,s,n,Ux,Nx),!r.alive)return a;let o=e.grid.get(Zi(r.x,r.z));if(o&&El(r,null,s,Ux,Nx,o),!r.alive)return a}return 1/0}function Ox(t,e,n,i,r){if(t.bank||t.lookAgain>e.time&&!n.jump&&!n.hook)return n;t.lookAgain=e.time+.064;let s=n.jump?68:t.air?47:35,a=Fx(t,e,n,s);if(a===1/0||a>31&&!n.jump)return n;let o=a,l=n,c=!t.air&&t.jumpLock<=0&&t.energy>=.32;for(let u of[n.steer,0,-1,1,-.53,.53]){for(let f=0;f<4;f++){if(f===2&&!c||f===3&&!Cr(t)||f===1&&t.brakeTime>.15)continue;let p={steer:u,gas:!0,brake:f===1,jump:f===2,boost:f===3},h=r(t,e,p,i);if(h.at<.15&&a>14)continue;let g=Fx(t,e,p,p.jump?64:38),x=(g===1/0?54:g)-Math.min(11,h.cost*.18)-Math.abs(n.steer-u)*2-(p.jump?4:0)-(p.brake?1:0);if(x>o&&(o=x,l=p),x>53)break}if(o>53)break}return l!==n&&(t.counter=null,t.escapeUntil=e.time+.098,t.escapes=(t.escapes||0)+1),l}var{abs:bh,cos:yp,sin:_p,max:Bx,min:vp}=Math,$t=.05,Vx=21;function Pl(t,e=!1){let n=[],i=[t.turn,0,-1,1,-.65,.65].map((r,s)=>({steer:r,primary:s<2}));if(e){i.push({steer:-.4},{steer:.4}),t.air||i.push({steer:-1,delay:5},{steer:1,delay:5}),t.energy>.14&&i.push({steer:0,sprint:!0,primary:!0});let r=Bx(t.jumpLock,(.32-t.energy)/.088,0);!t.air&&r<.86&&i.push({steer:0,launch:r})}for(let{steer:r,sprint:s,launch:a,primary:o,delay:l}of i){let c=t.x,u=t.z,f=t.yaw,p=t.speed,h=t.turn,g=[];g.primary=o,g.jump=a!=null;let x=t.y,m=t.vy,d=t.air;for(let v=1;v<=Vx;v++){a!=null&&!d&&v*$t>a&&(m=15.8,d=!0);let _=!d&&bh(r)===.65&&v<=4;p=Xs(p,_,s?v*$t*.34<t.energy:a==null&&t.boost&&v<10,!0,$t);let y=v<=l?t.turn:r;h+=(y-h)*(h*y<0?.53:.39),f+=h*ni(p,d,_?v*$t:0)*$t;let M=_p(f),A=-yp(f);if(c+=M*$t*p,u+=A*$t*p,d){let S=ii(t,c,u,x+.02).height(c,u);x+=m*$t-13*$t*$t,m-=26*$t,x<=S&&m<0&&(x=S,d=!1)}g.push({x:c+M*1.25,z:u+A*1.25,dx:M,dz:A,height:x})}n.push(g)}return n}function Ll(t,e,n,i){let r=t.x,s=t.z,a=t.yaw,o=t.turn,l=t.speed,c=r-1.62*_p(a),u=s+1.62*yp(a),f=0,p=0;for(let h=0;h<15;h++){let g=e.hook?(h+1)*$t>=e.hook&&(h+1)*$t<e.hook+.13:e.brake&&h<4;l=Xs(l,g,e.boost,e.gas,$t);let x=e.hook?(h+1)*$t<e.hook?e.steer:(h+1)*$t<2*e.hook+.06?-e.steer:0:h<9?e.steer:0;o+=(x-o)*(o*x<0?.53:.39),a+=o*ni(l,!1,g?(h+1)*$t:0)*$t;let m=_p(a),d=-yp(a);r+=m*$t*l,s+=d*$t*l;let v=r-1.62*m,_=s-1.62*d;i&&i.line.push({x:r,z:s,ex:v,ez:_,fx:r+1.25*m,fz:s+1.25*d});let y=v-c,M=_-u,A=1/(y*y+M*M);for(let S=0;S<n.length;S++){if(p>>S&1)continue;let R=n[S];for(let w=h+1;w<Vx;w++){let E=R[w],P=E.x-c,D=E.z-u;if(bh(P)>4.4||bh(D)>4.4)continue;let U=Bx(0,vp(1,(P*y+D*M)*A));if((P-U*y)**2+(D-U*M)**2>1.82)continue;let O=bh(m*E.dz-d*E.dx);if(O<(i?.56:.48)||i&&(E.height>t.y+Rt*$i((w-h)*l*$t)-.1||E.height<t.y-1.6))continue;let H=(1.31-w*.04)*(S===0?1.7:1)*vp(1,O*1.28)*(w-h<6?1.3:1);f+=H,i&&(i.cover[S]=H*(w-h<=4?1.65:1),(S===0||S===1)&&(i.first=vp(i.first,(w+1)*$t))),p|=1<<S;break}}c=v,u=_}return f}var{abs:bn,cos:Ih,sin:Hx,atan2:S2,min:kl,max:oo,sign:Mp}=Math;function w2(t,[e,n]){let i=e-t.x,r=n-t.z;return S2(i*Ih(t.yaw)+r*Hx(t.yaw),i*Hx(t.yaw)-r*Ih(t.yaw))}function T2(t,e,n){let i=ot(n,t),r=ot(n,e),s=Mp(i)||-Mp(r)||(t.i<e.i?-1:1),a=i*r>0&&(bn(i)>bn(r)||bn(i)===bn(r)&&t.i>e.i);return s*(a?10:5.6)}function E2(t,e,n){let i=t.task,r=lt(n,t),s=ot(n,t),a=T2(t,e,n);if(r>15||bn(s)>50||Ih(n.yaw-t.yaw)<.42||t.air||t.deck.axis)return;let o=r+ie(15+bn(s)*.55,17,40),l=Cn(n,o,a+n.turn*ie(o*.27,0,9));ht(...l)<15||(i.goal=l,i.active=!0,i.boost=r<10&&(r<2||Ih(t.yaw-n.yaw)>.86),i.coast=i.slow=!1,i.phase=n.air&&t.role==="catch"?"stageLanding":a<0?"pincerLeft":"pincerRight",i.until=0)}function Gx(t,e){for(let n=0;n<t.length;n++){let i=t[n],r=e[n];if((i.x-r.x)**2+(i.z-r.z)**2<3.2**2)return!0;for(let s=0;s<n;s++)if((i.fx-e[s].ex)**2+(i.fz-e[s].ez)**2<2.1**2||(r.fx-t[s].ex)**2+(r.fz-t[s].ez)**2<2.1**2)return!0}return!1}function Wx(t,e,n,i,r,s){let a=!t.i&&!i.autopilot,o=t.task,l=w2(t,o.goal),c=a?{steer:t.turn,boost:t.boost,brake:t.braking,gas:!0}:{steer:ie(l*1.94-t.turn*.16,-1,1),gas:!o.coast,brake:!!o.slow,boost:o.boost&&bn(l)<.8&&Cr(t)},u=i.bikes.filter(h=>h.alive&&h!==t&&h!==e&&bn(h.x-t.x)<72&&bn(h.z-t.z)<72),f=[];function p(h,g=!1){let x={k:h,line:[],cover:Array(r.length).fill(0),first:1/0,defaultLine:g};Ll(t,h,r,x);let m=a?{cost:0,at:1/0}:s(t,i,h,u);m.at!==1/0||m.cost>10||(x.cost=m.cost*.38+bn(h.steer-c.steer)*.74+bn(h.steer-t.turn)*.2+(h.brake?.28:0),f.push(x))}if(p(c,!0),a)return f;for(let h of[-1,-.72,-.4,0,.4,.72,1])p({steer:h,gas:!0,boost:c.boost}),bn(h)>.5&&t.speed>33&&t.brakeTime<.14&&!(t.releaseUntil>i.time)&&p({steer:h,gas:!0,brake:!0});return f}function Rh(t,e,n,i){if(!t.i&&!e.autopilot)return;let r=t.task;r.phase=i,r.until=0,r.drive=n.k,r.expires=e.time+.105,r.goal=[n.line[8].x,n.line[8].z],t.decision=0,t.counter=null}function A2(t,e,n,i){let r=ht(i.x,i.z);if(r>46||i.deck.axis||Math.max(Qe(e,i),Qe(n,i))>185)return!1;let s=Ot(ki(i.x,i.z)),a=i.f.x*s.dz-i.f.z*s.dx;if(!i.bank&&bn(a)<.55)return!1;let o=x=>lt(i,x)-.5*ht(x.x,x.z)+(x.bank?120:0)-(x.innerUntil>t.time?65:0),l=o(e)<o(n)?e:n;if(l.air||l.bank||l.deck.axis||l.y>1||l.task.jump||!l.i&&!t.autopilot||ht(l.x,l.z)>110)return!1;let u=Mp(a),f=ie(28+Qe(l,i)*.38,34,81),p=Ot(ki(l.x,l.z)+u*f),h=ie(r+20,26,54),g=l.task;return l.innerUntil=t.time+.85,g.goal=[p.x+p.dx*h,p.z+p.dz*h],g.active=!0,g.phase="insideLine",g.coast=g.slow=!1,g.boost=lt(i,l)<5,!0}function C2(t,e,n,i,r){if(e.task.pair=n.task.pair=!0,A2(t,e,n,i)||i.bank||i.deck.axis||e.bank||n.bank||e.deck.axis||n.deck.axis||e.deck.road||n.deck.road||e.role==="drop"||n.role==="drop")return;let s=Qe(e,i),a=Qe(n,i);if(kl(s,a)>145||bn(e.y-n.y)>4||!i.air&&oo(bn(e.y-i.y),bn(n.y-i.y))>2)return;for(let[y,M]of[[e,n],[n,e]])y.task.phase!=="leap"&&Qe(y,i)<120&&E2(y,M,i);if(e.air||n.air||!e.task.active||!n.task.active||e.task.jump||n.task.jump||kl(s,a)>46||oo(s,a)>89)return;let o=Qe(e,n)<35;if(!o&&oo(lt(i,e),lt(i,n))<3)return;let l=Pl(i,!0),c=Wx(e,n,i,t,l,r),u=Wx(n,e,i,t,l,r),f=l.some(y=>y.jump);if(!c.length||!u.length)return;let p=o&&(!c[0].defaultLine||!u[0].defaultLine||Gx(c[0].line,u[0].line)),h=p?-1/0:1.75,g;for(let y of c)for(let M of u){let A=-y.cost-M.cost,S=1/0;for(let w=0;w<l.length;w++){let E=oo(y.cover[w],M.cover[w]);S=kl(S,E),A+=E*(l[w].primary?1.6:l[w].jump?2:.53)}S>0&&(A+=5+S*4);let R=kl(y.first,M.first);R<1/0&&(A+=f?oo(0,.59-R)*7:1),f&&oo(y.first,M.first)<1/0&&(A-=5),!(R===1/0&&!p)&&(A<=h||Gx(y.line,M.line)||(h=A,g=[y,M]))}if(!g)return;let[x,m]=g;if((e.i&&n.i||t.autopilot)&&(e.task.mate=n.i,n.task.mate=e.i),kl(x.first,m.first)===1/0){p&&(Rh(e,t,x,x.defaultLine?e.task.phase:"yield"),Rh(n,t,m,m.defaultLine?n.task.phase:"yield"));return}let d=x.first<=m.first,v=f?"guardJump":"guardTurn",_=i.air?"landing":"pairCut";Rh(e,t,x,d?_:v),Rh(n,t,m,d?v:_)}function Xx(t,e,n){e=e.filter(i=>i.task&&i.role!=="break"&&i.role!=="relief");for(let i of e){let r=e.filter(s=>s.target===i.target);r.length===2&&r[0]===i&&C2(t,i,r[1],i.target,n)}}var{abs:Ys,sin:kr,cos:fs,hypot:b2,min:R2,max:qx,sign:Sp,atan2:I2}=Math;function Ph(t,e,n,i,r){if(t.bank){let u=Ot(t.bank.s+(t.speed*e+r)*t.bank.dir),f=ie(12+i*t.bank.dir,10,26);return[u.x+f*u.dx,u.z+f*u.dz]}let s=R2(e,.83),a=n*s*.5,o=t.speed*s*(Ys(a)<.001?1:kr(a)/a),l=t.yaw+2*a,c=t.speed*(e-s)+r;return[t.x+o*kr(t.yaw+a)+c*kr(l)+i*fs(l),t.z-o*fs(t.yaw+a)-c*fs(l)+i*kr(l)]}function wp(t,e,n,i,r,s){let a=n.time,o=a-(t.attackSince??n.duelSince??0),l=Cr(t),c=fs(e.yaw-t.yaw),u=Ys(r),f=e.jumpLock>1.25,p=Sp(r)||(t.style>0?1:-1),h=Ys(t.y-e.y)<4;t.curve=.53*(t.curve||0)+.47*e.turn*ni(e.speed,e.air,e.brakeTime);let g=Ys(t.curve)>.32?t.curve*.84:0;if(t.push&&c>.55&&Ys(i)<44&&u<28&&!t.air){let w=-Sp(t.x*fs(t.yaw)+t.z*kr(t.yaw)),E=ht(t.x,t.z)<61;if(!t.gambit||t.gambit.recover<a){let P=E?w:i<0?p:-p;t.gambit={goal:Ph(e,0,g,P*54,i-12),slow:!0,until:a+.86,recover:a+1.9}}if(a<t.gambit.until)return t.gambit}if(t.slash?.until>a&&h)return t.slash;if(h&&c>.42&&i>4&&i<30&&u<19&&!t.air){let w=Ph(e,0,g,-p*18,i-4);return t.slash={goal:w,slow:i>7||u<9,until:a+.43},t.slash}if(h&&i>4.8&&i<29&&u<17&&c>-.35&&(c>.64||r*kr(t.yaw-e.yaw)<0)&&!t.air){let w=ie(u/32+.14,.22,.59),E=Ph(e,w,g,-p*13,6);return t.slash={goal:E,boost:l&&i<14,until:a+w*.88},t.slash}let x=i<3&&c>.42,m=x&&u<21,d=x?p*(f?4.8:7.3):0;x&&g&&u>8&&(d=Sp(g)*5.5),c<-.6&&u<18&&(d=p*(3.4+1.25*t.style));let v=m||s>45&&c>-.35||f&&s<67,_=l&&v,y=qx(32,(_?57:45)*.76+t.speed*.24),M=(f?5:9)+t.style*2,A,S=1/0;for(let w=1;w<=16;w++){let E=w*.125,P=Ph(e,E,g,d,M),D=P[0]-t.x,U=P[1]-t.z,O=Ys(I2(D*fs(t.yaw)+U*kr(t.yaw),D*kr(t.yaw)-U*fs(t.yaw))),H=b2(D,U)/y+.14*O*O,N=Ys(H-E)+.105*E+qx(0,9-ht(P[0],P[1]))*.053;N<S&&(S=N,A=P)}if(s>54){let w=nt-(o>9?44:27);if(A=A.map(E=>ie(E,-w,w)),o>8&&!m){let E=(Math.floor(o/4+t.style)%2?1:-1)*12;A[0]+=fs(e.yaw)*E,A[1]+=kr(e.yaw)*E}}let R=h&&i>3&&i<18&&u>7&&u<21&&c>.7&&t.speed>e.speed+6;return{goal:A,boost:_,slow:R}}var{abs:de,sin:Zs,cos:$s,hypot:Ni,min:Fn,max:Jt,sign:Ui,atan2:P2}=Math,L2=(t,e,n)=>P2((e-t.x)*$s(t.yaw)+(n-t.z)*Zs(t.yaw),(e-t.x)*Zs(t.yaw)-(n-t.z)*$s(t.yaw));function Tp(t){if(t.air)return null;for(let e of t.layout?.mouths??ss){if(!e.up||de(e.y-t.y)>1)continue;let n=e.x-t.x,i=e.z-t.z,r=n*e.fx+i*e.fz,s=de(n*e.fz-i*e.fx);if(r>-2&&r<70&&s<12&&t.f.x*e.fx+t.f.z*e.fz>.88)return e}return null}var Yx=[0,1,2,1,2,1,0,2,1,0,1,2];function Zx(t,e){let n=t.deck;if(n.road||n.h<(t.layout?.base??0)+1)return null;let i=1/0,r=null;for(let[s,a]of[[n.x0-16,e.z],[n.x1+16,e.z],[e.x,n.z0-16],[e.x,n.z1+16],...(t.layout??Dn.get(1)).drops]){if(ii(t,s,a,t.y+.1).height(s,a)>t.y-4)continue;let o=Ni(s-t.x,a-t.z)+Ni(s-e.x,a-e.z)*.7;o<i&&(i=o,r=[s,a])}return r}function Kx(t,e){t.climb=null,t.climbAfter=e.time+Un,t.perchAt=e.time+12}function k2(t,e,n){if(n.time<t.climbAfter)return null;let i=t.climb;if(i&&(de(i.m.y-t.y)>1||n.time-i.seen>1.6)&&(i=t.climb=null),!i){let p=1/0,h=null;for(let m of t.layout?.mouths??ss){if(!m.up||de(m.y-t.y)>1)continue;let d=Ni(m.x-t.x,m.z-t.z)+Ni(m.x-e.x,m.z-e.z)*.6;d<p&&(p=d,h=m)}if(t.rampOrder&&de(t.rampOrder.y-t.y)<1&&(h=t.rampOrder),!h)return null;let g=ie(t.f.x*h.fx+t.f.z*h.fz,0,1),x=45+55*(1-g);i=t.climb={m:h,x:ie(h.x-h.fx*x,-440,440),z:ie(h.z-h.fz*x,-440,440),best:1/0,lined:!1}}i.seen=n.time;let r=i.m,s=r.x-t.x,a=r.z-t.z,o=s*r.fx+a*r.fz,l=de(s*r.fz-a*r.fx),c=Ni(i.x-t.x,i.z-t.z),u=t.speed/ni(t.speed,!1,0);!i.lined&&o>15&&(c<Jt(22,u+5)||l<10&&t.f.x*r.fx+t.f.z*r.fz>.5)&&(i.lined=!0,i.best=1/0);let f=i.lined?Ni(s,a):c;return f<i.best-5&&(i.best=f,i.progressAt=n.time),n.time-i.progressAt>1.8||i.lined&&o<-4?(Kx(t,n),null):i.lined?[r.x+r.fx*60,r.z+r.fz*60]:[i.x,i.z]}function D2(t,e){if(!t.district||t.bank||t.air||t.deck.axis||!t.target?.alive)return!1;if(t.task?.active||Qe(t,t.target)<85)return t.regroupUntil=0,!1;if(e.time<t.regroupUntil)return!0;if(e.time<t.nextLoopCheck||t.trail.length<2)return!1;t.nextLoopCheck=e.time+.25;let n=t.trail.find(i=>e.time-i.age<=4.5);return!n||t.distance-n.d<145||de(n.y-t.y)>5||Ni(n.x-t.x,n.z-t.z)>(t.distance-n.d)*.24||e.bikes.some(i=>i.alive&&t.team!==i.team&&Qe(t,i)<55)?!1:(Kx(t,e),t.regroupUntil=e.time+2.8,t.counter=t.cut=null,!0)}function Qx(t){return t.district?!t.air&&(!!t.deck.axis&&t.f.y>0||!!Tp(t)):t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:de(t.x)>135&&de(de(t.z)-43)<15&&t.x*t.f.x<-85||de(t.z)>138&&de(t.x)<18&&t.z*t.f.z<-85}function z2(t,e,n,i,r,s){for(let a of no(t,e,n))if(!(a.solid===!1||Math.max(a.h,a.end)<=i+.57||Math.min(a.h,a.end)-1.15>=i+3)&&(kh(a,e,n,i)||kh(a,e+r*1.7,n+s*1.7,i)||kh(a,e-s*1.2,n+r*1.2,i)||kh(a,e+s*1.2,n-r*1.2,i)))return!0;return!1}function kh(t,e,n,i){if(!t.contains(e,n))return!1;let r=t.height(e,n);return r>i+.57&&r-1.15<i+3}var U2={cover:"guide",guide:"ignore",ignore:"cover"};function ev(t){let e=t.me,n=e.squad;if(!(t.broadcast||t.replay||t.mode!==0||!t.district||t.over||!e.alive||!n.some(i=>i!==e&&i.alive))){t.squadMode=U2[t.squadMode],n.target=n.runner=null;for(let i of n)i.decision=i.yieldUntil=0,i.mistake=i.counter=i.cut=i.shortcut=i.task=null,i.target=i.role=i.climb=null;return Ep(t,n),io[t.squadMode]}}function N2(t,e,n){let i=t.me,r,s;if(t.squadMode==="guide"){let a=1/0;for(let u of e){let f=u.target,p=Qe(i,f)+Qe(u,f)*.6-(f===i.target?45:0);p<a&&(a=p,r=f)}let o=e.filter(u=>u.target===r),l=o.some(u=>u.role==="left"),c=o.some(u=>u.role==="right");l&&c?s="cross":l||c?s=l?"right":"left":s=ot(r,o[0])>0?"left":"right"}else t.autopilot&&(r=n.reduce((a,o)=>Qe(i,a)<Qe(i,o)?a:o),s="hunt");(i.target!==r||i.role!==s)&&(i.decision=0,i.cut=i.counter=i.task=null),i.target=r,i.role=s,i.levelOrder=i.rampOrder=null}function Ep(t,e){let n=t.bikes.filter(i=>i.alive);for(let i of t.squads){if(e&&e!==i)continue;let r=i.filter(a=>a.alive),s=n.filter(a=>a.team!==i[0].team);if(!r.length||!s.length){i.commander&&(i.commander.plan=null);continue}if(t.district&&t.mode===0){i.commander??(i.commander=new Eh);let a=i===t.me.squad&&t.me.alive&&r.length>1&&t.squadMode!=="cover",o=a?r.filter(l=>l!==t.me):r;if(i.commander.coordinate(t,i,o,s,$x),a&&(N2(t,o,s),t.squadMode==="guide")){let l=t.me;i.commander.plan.orders.unshift({bike:l,target:l.target,role:l.role,manual:!t.autopilot})}}else $x(t,i,r,s)}}function tv(t,e,n){e.commander?.drive(t,n,Uh,hn);let i=t.me;e===i.squad&&i.alive&&t.squadMode==="ignore"&&e.some(r=>r!==i&&r.alive)&&(i.clock=t.time,i.intent=n??Uh(i,t))}var _i=t=>t.role==="attack"||t.role==="duel";function F2(t,e,n,i){let r=i.length===1;r&&(t.duelSince??(t.duelSince=t.time));let s=r?"duel":"attack",a,o=1/0;for(let l of i){let c=Qe(n,l),u=c+(lt(n,l)<-8?12:0)-(l.jumpLock>1.5&&c<60?8:0)-(n.role===s&&l===n.target?14:0);u<o&&(o=u,a=l)}(n.role!==s||n.target!==a)&&(n.plan=n.gambit=n.slash=n.counter=n.cut=n.climb=n.paceRival=null,n.decision=n.yieldUntil=n.regroupUntil=n.escapeUntil=n.curve=0,n.attackSince=t.time,n.push=!1),n.task=n.shortcut=n.levelOrder=n.rampOrder=e.runner=null,n.role=s,n.target=e.target=a}function $x(t,e,n,i){if(n.length===1&&!e.some(o=>o.alive&&o!==n[0])){F2(t,e,n[0],i);return}if(!e.target?.alive||t.time>=e.replan){let o=1/0;for(let l of i){let c=n.map(f=>Qe(f,l)).sort((f,p)=>f-p),u=c[0]+(c[1]||0)*.62+i.filter(f=>f!==l&&f.team===l.team&&Qe(f,l)<24).length*8;e.commander&&(u+=e.commander.approach(n,l)),l===e.target&&(u-=22),u<o&&(o=u,e.target=l)}e.replan=t.time+.85}let r=e.target;Dx(t,e,n,r);let s=n.filter(o=>!o.shortcut);if(hx(t,e,s,i)){Xx(t,s,hn),e.runner&&(e.runner.role="runner",e.runner.task=null,e.runner.target=r);return}for(let o of n)(o.task||o.target!==r)&&(o.decision=0,o.task=null,o.counter=null,o.cut=null),o.target=r,o.previous=o.role,o.role=o.shortcut?"runner":"hunt";function a(o,l){let c=1/0,u;for(let f of s){let p=l(f)-(f.previous===o?23:0);p<c&&(c=p,u=f)}return u&&(u.role=o,s.splice(s.indexOf(u),1)),u}if(n.length>1){let o=a("drop",l=>l.y>r.y+6||Qx(l)||l.air&&l.takeoff?.dive?Qe(l,r)-l.y*4:1/0);if(s.length>=2){let l,c=1/0,u=(f,p)=>de(lt(r,f)-8)*.88+de(ot(r,f)-p*10)+Jt(0,-p*ot(r,f))*.85+(f.previous===(p<0?"left":"right")?-24:0);for(let f of s)for(let p of s)if(f!==p){let h=u(f,-1)+u(p,1);h<c&&(c=h,l=[f,p])}l[0].role="left",l[1].role="right",s=s.filter(f=>!l.includes(f))}s.length&&a("cross",l=>de(lt(r,l)-38)+de(ot(r,l)))}for(let o of n){if(o.role==="hunt"&&n.length===1&&i.length>1){let l=i.reduce((c,u)=>Qe(c,o)<Qe(u,o)?c:u);i.some(c=>c.team===l.team&&c!==l&&c.alive)&&(o.role="evade"),o.target=l}o.role!==o.previous&&(o.decision=0)}}function zh(t,e,n,i,r){let s=t.grid.get(Zi(n,i));if(!s)return 1/0;let a=1/0;for(let o of s){if(t.time-o.age>Un||(o.rider===e||o.rider===e.simulation)&&e.distance-o.d<4)continue;let l=n-o.x,c=i-o.z,u=ie((l*o.dx+c*o.dz)*o.inv,0,1),f=r-o.y-(o.to.y-o.y)*u,p=o.normal||o.to.normal;if(p){let h=l-u*o.dx,g=c-u*o.dz,x=f+.95,m=ie(h*p.x+x*p.y+g*p.z,0,Rt);a=Fn(a,(h-p.x*m)**2+(g-p.z*m)**2+(x-p.y*m)**2);continue}f>Rt||f<-1.84||(a=Fn(a,(l-u*o.dx)**2+(c-u*o.dz)**2))}return a}function Dh(t,e,n){let i=Jt(24,e.speed),r=lt(e,t),s=ot(e,t),a=Ui(s)||1,o=ie((de(s)-2)/Jt(26,t.speed),.1,3);for(let c=0;c<4;c++){let u=ie(i*o+n-r,-70,70);o=ie(Ni(u,s)/Jt(29,t.speed),.12,3.8)}let l=i*o+n;return Cn(e,l,-a*ie(10-de(s)*.35,0,9))}function O2(t,e){let n=t.target||e.me,i=Qe(t,n),r=lt(n,t),s=ot(n,t),a=!1,o=!1,l=!1,c=!1,u,f=t.task?.active&&t.task.phase==="dropCut";if(f)u=t.task.goal,c=!!t.task.jump&&!t.air,a=t.task.boost,l=t.task.coast,o=t.task.slow;else if(t.elite&&t.role==="evade")u=Cn(t,38,0);else if(t.role==="evade"){let m=1/0,d=1/0,v=1/0;for(let _ of e.bikes)if(_.alive&&_.team!==t.team&&de(_.y-t.y)<4){let y=lt(t,_),M=ot(t,_);if(y+Jt(0,_.speed-t.speed)*.45<-4||y>25)continue;M<0?m=Fn(m,de(M)):d=Fn(d,M),y>0&&de(M)<4&&(v=Fn(v,y))}(m<12&&d<12||Fn(m,d)<5.2&&v<21)&&(t.runUntil=e.time+1.25),a=t.runUntil>e.time,v<8&&Fn(m,d)<3&&(a=!1),u=Cn(t,38,0),ht(...u)<wt+4&&(u=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>(t.layout?.base??0)+1.8){let m=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),d=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-m))))/26,v=de(s)/Math.max(.055,d),_=de(Zs(t.yaw-n.yaw)),y=v/Jt(.54,_);o=t.speed>y+2.4,l=y<36,a=y>46,u=Cn(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let m=t.deck;u=m.axis==="x"?[t.f.x>0?m.x1+8:m.x0-8,(m.z0+m.z1)/2]:[(m.x0+m.x1)/2,t.f.z>0?m.z1+8:m.z0-8]}else if(t.role==="drop"&&Qx(t)){let m=t.district&&Tp(t);u=t.district?m?[m.x+m.fx*90,m.z+m.fz*90]:Cn(t,40,0):de(t.x)>135?[Ui(t.x)*71,Ui(t.z)*43]:[0,Ui(t.z)*55]}else if(t.role==="drop"&&t.y>n.y+5){let m=(3.4+Math.sqrt(11.559999999999999+52*Jt(0,t.y-n.y-4.4)))/26,d=Dh(t,n,25+t.style*3),v=lt(n,t),_=v/Jt(23,n.speed),y=Zs(t.yaw-n.yaw),M=de(y)>.46,A=t.deck;if(!t.air&&_>m+1.48&&!M){if(u=Cn(t,34,0),A.road){let S=A.road,R=Ui(t.f.x*S.dx+t.f.z*S.dz)||1,w=S.point(S.s(t.x,t.z)+34*R,ie(S.w(t.x,t.z),-9,9));u=[w.x,w.z]}}else{u=d;let S=t.x+t.f.x*4.85,R=t.z+t.f.z*4.85;!t.air&&ii(t,S,R,t.y+.1).height(S,R)<t.y-5&&(c=de(s)>14&&de(s)<64,o=de(s)<24,a=de(s)>38)}}else if(t.task?.active){if(t.task.drive&&t.task.expires>e.time&&!t.air)return t.aim=t.task.goal,t.dropOK=!1,{...t.task.drive};u=t.task.goal,a=t.task.boost,l=t.task.coast,o=t.task.slow,c=!!t.task.jump&&!t.air&&t.jumpLock<=0&&t.energy>=.32}else if(_i(t)){let m=wp(t,n,e,r,s,i);u=m.goal,a=m.boost||i>35&&lt(t,n)>5&&!m.slow,o=m.slow}else if(t.role==="left"||t.role==="right"){let m=t.role==="left"?-1:1,d=ie(2.35+Jt(0,i-6)*.18,2.4,10.5),v=ie((de(s)-d)/30+.32,.28,1.8),_=Jt(23,n.speed)*v+5;r>_-2&&de(s)>9&&(_=r+Jt(3,18-de(s)*.3)),u=Cn(n,_,d*m),o=r>7&&de(s)<13&&t.speed>n.speed+3,l=r>5&&de(s)<14&&n.speed<40,a=r<-7&&i>15}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(u=Dh(t,n,15+3*t.style),de(s)<9&&r>4&&de(Zs(n.yaw-t.yaw))>.48&&(t.cut={goal:Cn(t,33,0),until:e.time+.56,target:n})):u=t.cut.goal,a=de(s)>48&&r<35):(u=Dh(t,n,5+3*t.style),a=i>44&&r<0);if(!t.district&&!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let m=Ui(t.x)||1,d=Ui(t.z)||1;de(t.x)>70?u=de(t.x)>129&&de(de(t.z)-43)<16?[m*71,d*43]:[m*146,d*43]:u=de(t.z)>129&&de(t.x)<18?[0,d*66]:[0,d*146]}if((t.elite||t.push&&t.role==="hunt")&&!t.task?.active&&!t.air&&!t.deck.axis&&!_i(t)&&t.role!=="evade"&&de(t.y-n.y)<3)if(i<50&&(r>3||t.role==="hunt"||t.role==="cross")){let m=wp(t,n,e,r,s,i);u=m.goal,a=m.boost,o=!!m.slow}else r<0&&i>25&&(a=!0);let p=e.mode===1&&t.team===1,h=(_i(t)||p||nv(e))&&!t.task?.active&&t.role!=="evade"&&!t.levelOrder;if(t.dropOK=!!f||h&&e.time<t.regroupUntil&&n.y<t.y-8,!f&&t.district&&!t.air&&!t.deck.axis&&!(e.time<t.regroupUntil)){let m=Math.round((t.y-(t.layout?.base??0))/16);t.perch=Fn(t.layout?.top??2,t.levelOrder??Yx[t.i%Yx.length]),t.tier!==void 0&&m<t.tier&&(t.perchAt=e.time+12),t.tier=m;let d=!h&&!t.task?.active&&m<t.perch&&e.time>(t.perchAt||0)&&i>45,v=n.y>t.y+8&&!(n.air&&n.vy<0)&&!(h&&(n.bank||n.air||n.deck.axis&&n.f.y<0));h&&!v&&(t.climb=null);let _=n.y<t.y-8&&Ni(n.x-t.x,n.z-t.z)<50+(t.y-n.y)*1.5;if(v||d&&n.y<t.y+8&&!_){let y=Tp(t);y?u=[y.x+y.fx*60,y.z+y.fz*60]:u=k2(t,n,e)||u}else if(n.y<t.y-8&&t.deck.h>(t.layout?.base??0)+1){let y=Ni(n.x-t.x,n.z-t.z),M=t.deck;M.cuts?(t.dropOK=!0,u=Zx(t,n)||u):y<(m===t.perch?30:50)+(t.y-n.y)*1.5?(t.dropOK=!0,t.role!=="drop"&&(u=Zx(t,n)||u)):h?(t.dropOK=!0,u=Dh(t,n,0)):ii(t,n.x,n.z,t.y+.1).height(n.x,n.z)>t.y-1?u=[n.x,n.z]:u=[ie(n.x,M.x0+14,M.x1-14),ie(n.z,M.z0+14,M.z1-14)]}}if(n.bank&&!t.air&&t.y>=0&&t.task?.phase!=="insideLine"){let m=ie(i/Jt(34,t.speed),.28,3.8)*n.speed+24,d=Ot(n.bank.s+m*n.bank.dir);u=[d.x+d.dx*5,d.z+d.dz*5],a=i>68,o=l=!1}t.aim=u;let g=L2(t,...u),x=ie(g*1.94-t.turn*.16,-1,1);return!t.air&&de(g)>1.24&&t.speed>38&&(o=!0),(t.brakeTime>=.165||e.time<t.releaseUntil||t.speed<30)&&(o=!1),a=a&&(t.air||de(g)<.8),t.brakeTime&&!o&&!t.air&&(l=!1),{steer:x,gas:!l,brake:!!o,boost:a&&!o,jump:c}}var B2=En.filter(t=>t.axis);function Jx(t,e,n){if(n>17||Jt(de(t),de(e))<108&&n<8)return!1;for(let i of B2){if(t<i.x0-1.6||t>i.x1+1.6||e<i.z0-1.6||e>i.z1+1.6)continue;let r=i.height(t,e)-n;if(r>.46&&r<4.6)return!0}return!1}function hn(t,e,n,i,r){let s=t.x,a=t.z,o=t.yaw,l=t.speed,c=t.turn,u=t.y,f=n.jump?t.task?.phase==="dropCut"&&t.dropOK?3.4:15.8:t.vy,p=t.air||n.jump,h=.04,g=t.brakeTime,x=t.f.y,m=n.jump?34:t.elite?30:26,d=0,v=!t.district||t.dropOK||t.y<8||t.air;for(let _=1;_<=m;_++){let y=_*h,M=n.hook?y<n.hook?n.steer:y<n.hook*2+.06?-n.steer:0:_<=(n.bend?21:11)?n.steer:0;c+=(M-c)*(M*c<0?.45:.33);let A=n.hook?y>=n.hook&&y<n.hook+.13:n.brake&&g<.18&&_<=5;g=A?g+h:0,l=Xs(l,A,n.boost,n.gas,h),o+=c*ni(l,p,g)*h;let S=Zs(o),R=-$s(o),w=s,E=a,P=u,D=l*h*(p?1:Math.sqrt(Jt(.52,1-x*x)));s+=S*D,a+=R*D;let U=ii(t,s,a,u+(p?.12:1.54)),O=U.height(s,a),H=O>u+.57&&!p&&U.axis&&!U.contains(w,E);p||O<u-1.82?(p=!0,f-=26*h,u+=f*h,f<0&&u<O&&(u=O,p=!1,f=0)):(u=O,x=(u-P)/(h*l),f=ie((u-P)/h,-7,8));let N=ht(s,a)-wt;!v&&u<t.y-4&&(v=!0,d+=10),t.elite&&(!t.district&&_>6&&Jx(s+S*4,a+R*4,u)&&(d+=9),N<28&&_>8&&(d+=(28-N)*.045));let L=Fn(zh(e,t,s+S*1.3,a+R*1.3,u),zh(e,t,(s+w)*.5+S,(a+E)*.5+R,(u+P)*.5));if(L<.89||N<2.4||H||(t.district?z2(t,s,a,u,S,R):!p&&(tp(s,a,u)||Jx(s,a,u))))return{cost:d+40+(m+1-_)*7,at:y,wall:L<.89};(N<7||L<4)&&(d+=.53),!t.elite&&t.role==="duel"&&N<21&&_>10&&(d+=(21-N)*.027);for(let F of i){if(r&&(_===8||_===18)&&F.team!==t.team){let Q=F.x+F.f.x*F.speed*y,me=F.z+F.f.z*F.speed*y,Ue=F.air?F.y+F.vy*y-13*y*y:F.y,ye=Ni(s-Q,a-me)+Fn(4,de(u-Ue)),le=_===8?0:1;r[le]=Fn(r[le],ye)}if(de(F.y-u)>3.1||y>.28&&y<=.75&&t.task?.mate===F.i&&t.task.expires>e.time&&F.task?.mate===t.i&&n.steer===t.task.drive.steer&&!!n.gas==!!t.task.drive.gas&&!!n.boost==!!t.task.drive.boost&&!!n.brake==!!t.task.drive.brake&&!n.jump||t.role==="evade"&&t.f.dot(F.f)>.73&&de(ot(t,F))>2.05)continue;let Z=(s-F.x)*F.f.x+(a-F.z)*F.f.z,se=de((s-F.x)*F.f.z-(a-F.z)*F.f.x);if(F.team===t.team&&y<.69&&se<2.1&&Z>F.speed*y+1.6&&Z<F.speed*(y+.43)&&de(S*F.f.z-R*F.f.x)>.46&&(d+=7),!(se>3.1||Z<-2.7)){if(se<(t.elite?1.7:1.04)&&Z<F.speed*y-1.2&&Z>0&&y<(t.elite?.76:.67))return{cost:d+42+(m+1-_)*5,at:y,wall:!0};de(Z-F.speed*y)<3.2&&y<.52&&(d+=se<1.22?11:1.25)}}}return{cost:d,at:1/0}}function V2(t,e,n,i,r){if(t.role!=="evade"&&t.role!=="attack"||!e.district||t.bank||t.deck.axis||t.deck.road||t.air||n.jump||n.brake||de(n.steer)>.6)return n;let s=1/0,a=1/0,o=0,l=!1;for(let x of i){if(x.team===t.team||de(x.y-t.y)>2.8||$s(x.yaw-t.yaw)<.68)continue;let m=lt(t,x),d=ot(t,x);if(m+Jt(0,x.speed-t.speed)*.45<-5||m>17||de(d)>11)continue;let v=d+Zs(x.yaw-t.yaw)*x.speed*.32,_=Fn(de(d),de(v))+Jt(0,de(m)-7)*.4;d<0?s=Fn(s,_):a=Fn(a,_),_<4.8&&(de(d)-de(v)>.55||de(d)<3.6)&&(l=!0),m>2&&m<15&&_<4.5&&(o=Ui(d))}let c=Jt(s,a)<7;if(!c&&!l)return n;let u=[n],f=s>a?-1:1,p={gas:!0,boost:r};u.push({...p,steer:n.steer}),(!c||Jt(s,a)>5.5)&&u.push({...p,steer:f*.33}),c&&o&&t.jumpLock<=0&&t.energy>=.32&&ht(t.x,t.z)>45&&u.push({gas:!0,boost:r&&t.energy>.56,steer:o*.72,jump:!0});let h=-1/0,g=n;for(let x of u){let m=[12,16],d=hn(t,e,x,i,m);if(d.at!==1/0)continue;let v=m[0]*.4+m[1]-d.cost*.35-de(x.steer-n.steer)*4+(x.boost?.85:0)-(x.jump?3:0);v>h&&(g=x,h=v)}return g}function H2(t,e){let n=!1,i=!1;for(let r of e.bikes){if(!r.alive||r.team===t.team||de(r.y-t.y)>3||r.f.dot(t.f)<.65||de(lt(t,r))>12)continue;let s=ot(t,r);de(s)>8||(s<0?n=!0:i=!0)}return n&&i}function Uh(t,e){t.role==="attack"&&!(e.time<t.escapeAfter)&&H2(t,e)&&(t.openLaneUntil=e.time+1.35,t.escapeAfter=e.time+4,t.counter=t.slash=t.gambit=t.plan=null);let n=t.role==="attack"&&e.time<t.openLaneUntil;n&&(t.role="evade");let i=W2(t,e);n&&(t.role="attack");let r=i.boost&&!i.brake&&Cr(t);return t.boost&&!r&&(t.boostAfter=e.time+(e.time<t.burstUntil?1.2:.6),t.boostRequest=null),!t.boost&&r&&(t.burstUntil=e.time+.3),i.boost&&!r?{...i,boost:!1}:i}var nv=t=>t.district&&t.mode===0&&t.left<=4;function G2(t,e){let n=t.target;return!_i(t)&&t.role!=="hunt"||t.task?.active||t.shortcut||!n?.alive||t.air||n.air||n.bank||t.deck.axis||n.deck.axis||t.deck.road||n.deck.road||de(t.y-n.y)>3||Qe(t,n)>42?(t.paceRival=null,!1):((t.paceRival!==n.i||e.time-t.paceSeen>.3)&&(t.paceRival=n.i,t.parallelSince=e.time,t.cutUntil=0),t.paceSeen=e.time,e.time<t.cutUntil?!0:(t.f.dot(n.f)<.75&&(t.parallelSince=e.time),e.time-t.parallelSince<(_i(t)?1.35+t.style*.3:3.5+t.style)?!1:(t.cutUntil=e.time+1.4,t.parallelSince=t.cutUntil,!0)))}function W2(t,e){if(t.bank){let g=t.bank,x=t.target,m=(x?.x??0)-t.x,d=(x?.z??0)-t.z,v=m*g.dx+d*g.dz,_=m*g.tx+d*g.tz,y=g.age>1.1&&v>14&&v<114&&_>0&&de(_-v)<39,M=Ot(g.s+g.dir*t.speed*.36),A=zh(e,t,M.x,M.z,t.y)<1.9;return y||A||g.age>(_i(t)?2.1:5.3)||g.age>1.7&&_<-40&&!g.bend?(t.plan=null,{gas:!0,steer:g.dir,jump:(A||y&&v>34)&&t.jumpLock<=0&&t.energy>=.32}):{gas:!0,steer:0,boost:t.elite&&(t.boost||t.energy>.68)}}if(t.task?.phase!=="insideLine"&&!t.air&&t.district&&t.speed>jd&&t.bankLock<=0&&Math.abs(t.y)<.05){let g=ht(t.x,t.z);if(g<34){let x=Ot(ki(t.x,t.z)),m=-t.f.x*x.dx-t.f.z*x.dz;if(m>.15&&m<.73&&(t.target?.bank||t.role==="evade"||g<23||t.elite)){let d=Ui(t.f.x*x.dz-t.f.z*x.dx),v=ie((m-.44)*d*2,-.48,.48);if(zh(e,t,t.x+t.f.x*9,t.z+t.f.z*9,t.y)>2)return t.plan=null,{gas:!0,steer:v}}}}if(t.plan&&e.time<t.decision)return t.plan;if(!t.squad.commander&&!t.task&&t.elite&&!_i(t)){let g=t.target,x=g?.alive?Qe(t,g)-10:1/0;for(let m of e.bikes)if(m.alive&&m.team!==t.team){let d=Qe(t,m)-(m.jumpLock>2?12:0);d<x&&d<49&&(g=m,x=d)}t.target=g}let n=(_i(t)||nv(e))&&G2(t,e);if(t.push=n||t.role==="duel"&&e.time-e.duelSince>(t.elite?3:4)||!!t.elite&&t.role==="hunt",t.counter&&e.time>=t.counter.at&&e.time<t.counter.end&&!t.air){let g={steer:t.counter.steer,brake:e.time<t.counter.at+.13,gas:!0};if(hn(t,e,g,[]).at>.28)return t.decision=e.time+.045,t.plan=g}let i=D2(t,e),r=t.task?.active||i||n?null:zx(t,e),s=e.bikes.filter(g=>g.alive&&g!==t&&de(g.x-t.x)<72&&de(g.z-t.z)<72),a=Cr(t),o=V2(t,e,r||O2(t,e),s,a);t.boost&&e.time<t.burstUntil&&o.gas&&!o.brake&&!o.jump&&!t.task?.active&&de(o.steer)<.6&&(o.boost=!0),(!a||o.brake)&&(o.boost=!1);let l=hn(t,e,o,s),c=o,u=l.cost,f=!t.air&&t.jumpLock<=0&&t.energy>.32;if(l.wall&&l.at>.49&&f&&t.role==="evade"&&(u=0),t.role==="evade"&&l.at===1/0&&u<10&&(u=0),l.wall&&l.at<=.49&&l.at>=(t.elite?.3:.21)&&f){let g={...o,jump:!0,brake:!1};hn(t,e,g,s).at>1.12&&(c=g,u=0)}if(u>4){for(let g of[-1,-.54,0,.54,1])for(let x of[!1,!0]){if(x&&(t.brakeTime>=.19||t.speed<29||e.time<t.releaseUntil&&l.at>.36))continue;let m={steer:g,brake:x,gas:!0},d=hn(t,e,m,s).cost+de(o.steer-g)*3+(x?3:0)+de(t.turn-g)*.75;d<u&&(c=m,u=d)}if(u>18&&f&&t.role!=="evade")for(let g of[o.steer,-1,1]){let x={steer:g,jump:!0,gas:!0},m=hn(t,e,x,s).cost+12+de(o.steer-g)*2;m<u&&(u=m,c=x)}}let p=t.target;if(!r&&(_i(t)||t.elite&&!t.task?.active)&&!t.air&&!p.air&&!t.deck.axis&&!p.deck.axis&&!c.jump&&de(t.y-p.y)<2&&Qe(t,p)<50&&u<25){let g=Pl(p),x=d=>Ll(t,d,g)*4.6-.42*de(d.steer-t.turn)-.5*de(d.steer-o.steer),m=Jt(.48,x(c));for(let d of t.elite?[-1,-.82,-.62,-.35,0,.35,.62,.82,1]:[-1,-.55,0,.55,1])for(let v=0;v<3;v++){if(v===1&&(!a||t.speed>55)||v===2&&(t.speed<33||t.brakeTime>=.165||e.time<t.releaseUntil))continue;let _={steer:d,gas:!0,boost:v===1,brake:v===2},y=x(_);if(y<=m+.05)continue;let M=hn(t,e,_,s);if(M.at!==1/0||M.cost>9)continue;let A=y-.36*M.cost;A>m+.05&&(c=_,m=A)}}if(!t.elite&&t.push&&!c.jump&&!t.air&&de(t.y-p.y)<3){let g=lt(p,t),x=ot(p,t);if(g>4&&g<32&&de(x)<22&&$s(p.yaw-t.yaw)>.2){let m={steer:-Ui(x||1),gas:!0,brake:t.speed>32&&t.brakeTime<.15,boost:!1};hn(t,e,m,s).at>.75&&(c=m)}}if(!r&&(_i(t)||t.elite&&!t.task?.active)&&!c.jump&&!t.air&&de(t.y-p.y)<2&&!t.deck.axis&&!p.air){let g=lt(p,t),x=ot(p,t);if(g>5&&g<34&&de(x)>2.25&&de(x)<17&&$s(p.yaw-t.yaw)>.86&&!(e.time<t.rearm)){let m=Pl(p),d=1.15;for(let v of[.27,.32,.37,.42,.47,.52]){let _={steer:-Ui(x),gas:!0,hook:v},y=Ll(t,_,m);y>d&&hn(t,e,_,s).at===1/0&&(c=_,d=y)}c.hook&&(t.counter={steer:-c.steer,at:e.time+c.hook,end:e.time+c.hook*2},t.rearm=t.counter.end+.35)}}if(_i(t)&&!c.jump&&!t.air&&de(t.y-p.y)<2&&$s(p.yaw-t.yaw)>.86&&lt(p,t)<8&&lt(p,t)>-38&&de(ot(p,t))<19&&a&&!c.brake&&de(c.steer)<.48){let g={...c,boost:!0,gas:!0};hn(t,e,g,s).at===1/0&&(c=g)}if(!r&&!t.task?.active&&t.elite&&!t.air&&!c.jump&&!c.hook&&!c.brake&&de(o.steer)<.48&&a&&Qe(t,p)<65){let g={...c,gas:!0,boost:!0};hn(t,e,g,s).at===1/0&&(c=g)}let h=e.mode===1&&t.task?.active;if(t.elite&&!h&&!c.hook&&!t.deck.axis){let g=hn(t,e,c,s);if(g.at<.94||c.jump||g.cost>6||t.air&&t.vy<0){let x=d=>{let v=hn(t,e,d,s),_=de(d.steer-t.turn)*.47+de(d.steer-o.steer)*1.8;return(v.at===1/0?Math.min(v.cost,22):85+145*Jt(0,1.42-v.at))+_+(d.jump?8:0)+(d.brake?2:0)},m=x(c);if(m>5)for(let d of[-1,-.82,-.6,-.33,0,.33,.6,.82,1])for(let v=0;v<4;v++){if(v===1&&(t.speed<30||t.brakeTime>.16)||v===2&&!f||v===3&&(t.air||Math.abs(d)<.8))continue;let _={steer:d,gas:!0,brake:v===1,jump:v===2,bend:v===3},y=x(_);y<m&&(m=y,c=_)}}}if(!t.boost&&c.boost&&!c.jump&&t.role!=="evade"){if(t.boostRequest??(t.boostRequest=e.time),e.time-t.boostRequest<.1){let g={...c,boost:!1};hn(t,e,g,s).at===1/0&&(c=g)}}else t.boostRequest=null;if(c=dx(t,e,c,l,s,hn),t.elite||t.task?.pair){let g=Ox(t,e,c,s,hn);g!==c&&(t.mistake=null),c=g}return t.braking&&!c.brake&&(t.releaseUntil=e.time+.39),t.decision=e.time+(l.wall||c.brake||_i(t)?.048:.084)+.009*t.style,t.elite&&(t.decision=e.time+(t.decision-e.time)*.7),t.escapeUntil>e.time&&(t.decision=t.escapeUntil),c.hook&&(t.decision=t.counter.at),t.mistake?.until>e.time&&(t.decision=Fn(t.decision,t.mistake.until)),t.plan=c}var X2={attack:[T("\u4E3B\u52A8\u622A\u51FB","Intercept"),16,0],duel:[T("\u6B8B\u5C40\u5BF9\u51B3","Duel"),16,0],break:[T("\u62C9\u5F00\u7A81\u56F4","Break free"),38,14],relief:[T("\u63A9\u62A4\u622A\u51FB","Cover"),30,0],press:[T("\u8D34\u8EAB\u538B\u8FEB","Pressure"),10,4],catch:[T("\u843D\u70B9\u622A\u51FB","Intercept"),55,0],seal:[T("\u4FA7\u8DEF\u5C01\u9501","Block side"),26,-6],mark:[T("\u5206\u5934\u76EF\u9632","Mark"),18,5],reserve:[T("\u7EB5\u6DF1\u8865\u9632","Backstop"),66,12],left:[T("\u5DE6\u7FFC\u5305\u5939","Left flank"),26,-13],right:[T("\u53F3\u7FFC\u5305\u5939","Right flank"),26,13],cross:[T("\u524D\u65B9\u6A2A\u5207","Cut across"),46,0],drop:[T("\u9AD8\u5904\u98DE\u964D","Dive"),18,0],runner:[T("\u7ED5\u8DEF\u622A\u51FB","Flank"),70,0],hunt:[T("\u6B63\u9762\u8FFD\u51FB","Pursue"),14,0],evade:[T("\u62C9\u5F00\u8DDD\u79BB","Evade"),-40,0]},jx={merge:T("\u8F6C\u5165\u8DDF\u9632","Shadow"),vault:T("\u8DC3\u5899\u6362\u4FA7","Vault"),peel:T("\u4E24\u7FFC\u8BA9\u7EBF","Peel off"),dropCut:T("\u98DE\u964D\u6A2A\u5207","Dive cut"),rescue:T("\u622A\u51FB\u89E3\u56F4","Rescue"),screen:T("\u4FA7\u7FFC\u63A9\u62A4","Screen"),insideLine:T("\u5185\u7EBF\u63A5\u5E94","Inside line"),leap:T("\u7A7A\u4E2D\u622A\u51FB","Air cut"),landing:T("\u5C01\u5835\u843D\u70B9","Trap landing"),wait:T("\u7B49\u5F85\u63A5\u5E94","Wait"),cover:T("\u9884\u5224\u8DF3\u8DC3","Cover jump"),pincerLeft:T("\u5DE6\u4FA7\u903C\u8FD1","Close left"),pincerRight:T("\u53F3\u4FA7\u903C\u8FD1","Close right"),pairCut:T("\u62A2\u5148\u6A2A\u5207","Cut ahead"),stageLanding:T("\u51C6\u5907\u622A\u843D","Cover drop"),guardJump:T("\u63A5\u5E94\u9632\u8DF3","Guard jump"),guardTurn:T("\u5C01\u5835\u8F6C\u5411","Block turn"),yield:T("\u9519\u5F00\u8BA9\u884C","Yield")};function iv(t,e=t.role){return e===t.role&&t.yieldUntil>t.clock?T("\u9519\u5F00\u8BA9\u884C","Yield"):e===t.role&&t.levelOrder&&!t.task?.active&&t.climb&&t.climb.seen>=t.clock-.12?t.layout?.base<0?T("\u8FD4\u56DE\u5730\u9762","To street"):t.levelOrder===2?T("\u9AD8\u4F4D\u8FC2\u56DE","High route"):T("\u4E2D\u5C42\u8FC2\u56DE","Mid route"):e===t.role&&t.task?.active&&jx[t.task.phase]?jx[t.task.phase]:X2[e]?.[0]}var q2=Math.sin,Y2=Math.cos;function Z2(t,e){let n=t*gi/6,i={i:t,alive:!0,x:q2(n)*64,z:Y2(n)*64,yaw:-n+(t?.69:.06),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new te,f:new te,r:new te,u:new te(0,1,0),kills:0};return Kg(i,e),i}function lo(t=!0,e=()=>{},n=0,i=0,r=1,s=!1){var f,p;if(!t)throw new RangeError("Racing has been removed");if(![0,1,2].includes(i))throw new RangeError("Unknown survival format");if(r&&!Dn.has(r))throw new RangeError("Unknown arena");let o=(r?Ug(i,n,s):bg(i,n)).map((h,g)=>Z2(g,h)),l=o[0],c={bikes:o,me:l,seed:n,mode:i,archived:s,layout:Dn.get(r),mistakes:i!==1,squadMode:i===0?"cover":null,district:r,grid:new Map,stepN:0,left:o.length,squads:[],time:0,arena:t,rank:6,over:!1,crashView:!1};for(let h of o)h.district=r,h.layout=c.layout,r&&(h.deck=ph(h.x,h.z,h.y+.01,c.layout.depths)),h.style=Math.sin(n*.609+h.i*4.43),h.team=Rg(i,h.i),h.dye=i!==2?Ag[h.team]:Ar[h.i],h.name=Cg[h.i],h.squad=(f=c.squads)[p=h.team]??(f[p]=[]),h.squad.push(h);c.teams=c.squads.length;{let h=Ws(n*136713+17^2781490191),g=m=>{m.elite=!0,m.name="\u2726 "+m.name},x=m=>{let d=m.filter(v=>v.i);d.length&&g(d[Math.floor(h()*d.length)])};if(i===0)for(let m of c.squads)x(m);else i===2?(x(o.slice(1,6)),x(o.slice(6))):s?x(o):c.squads[1].forEach(g);c.elites=o.filter(m=>m.elite)}c.focus=l;function u(h,g,x){h.alive&&(Qg(h),h.killer=g?.i??-1,h.cause=x||null,h.deadAt=c.time,h===l&&i===0&&!c.broadcast&&!c.replay&&(!c.autopilot||c.mapPilot)&&(c.crashView=!0),h.impact=1,!h.fall&&!h.strike&&(h.spark=h.p.clone().addScaledVector(h.u,.9)),g&&g.team!==h.team&&(g.kills++,g.i||e(T("\u5C01\u9501\u6210\u529F  +1","Elimination  +1"),"pass")),e(h.fall?h.i?h.name+T("\u3000\u5931\u8861\u6454\u8F66"," crashed"):T("\u91CD\u649E ","Hit ")+g.name+T(" \xB7 \u5931\u8861\u6454\u8F66"," \xB7 Lost balance"):h.i?h.name+T("  \u51FA\u5C40"," is out"):g?g===h?T("\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899","You hit your own wall"):(g.team===h.team?T("\u961F\u53CB ","Teammate "):"")+g.name+T("  \u5C01\u9501\u4E86\u4F60"," blocked you"):x||T("\u649E\u4E0A\u8FB9\u754C","Hit the boundary"),"crash",h))}return c.step=(h,g)=>{if(c.over)return;c.broadcast&&(g=null),c.time+=h;let x=c.autopilot!==(g==null);x&&(l.mistake=null),c.autopilot=g==null,c.autopilot&&(c.usedPilot=!0),c.stepN++;for(let m of o)vh(m,c.time);if(!c.replay&&(c.stepN%12===1||c.plannedCount!==c.left||x&&i===0)&&(Ep(c),c.plannedCount=c.left),c.stepN%120===0)for(let[m,d]of c.grid){let v=0;for(;v<d.length&&d[v].age<c.time-Un;)v++;v===d.length?c.grid.delete(m):v&&d.splice(0,v)}if(i===0&&r&&!c.replay)for(let m of c.squads)tv(c,m,g);else for(let m of o)m.alive&&(m.clock=c.time,m.intent=c.replay?c.replay(m,c):!m.i&&g!=null?g:Uh(m,c));for(let m of o)m.alive&&(c.archived||(m.wallStart??(m.wallStart=new te),m.wallStart.copy(m.p).addScaledVector(m.u,.85)),os(m,h,m.intent,e,u));ax(c,h,e,u),c.left=o.filter(m=>m.alive).length,c.teams=c.squads.filter(m=>m.some(d=>d.alive)).length,c.allies=l.squad.filter(m=>m.alive).length,c.rank=c.allies?1:c.teams+1,(!c.broadcast&&!c.allies||c.teams<=1)&&(c.over=!0),c.crashView&&(c.over||c.time-l.deadAt>=1.2)&&(c.crashView=!1),!c.focus.alive&&!c.crashView&&(c.focus=(c.broadcast?c.focus.squad:l.squad).find(m=>m.alive)||c.broadcast&&o.find(m=>m.alive)||c.focus)},c}var{abs:Xe,sin:ji,cos:Ks,hypot:sv,min:Js,max:Mi,sign:co,atan2:$2}=Math;function fo(t,e){return(e.x-t.x)*ji(t.yaw)-(e.z-t.z)*Ks(t.yaw)}function js(t,e){return(e.x-t.x)*Ks(t.yaw)+(e.z-t.z)*ji(t.yaw)}function uo(t,e){return sv(e.x-t.x,e.z-t.z)+Xe(t.y-e.y)*2}var J2=(t,e,n)=>$2((e-t.x)*Ks(t.yaw)+(n-t.z)*ji(t.yaw),(e-t.x)*ji(t.yaw)-(n-t.z)*Ks(t.yaw));function ho(t,e,n){return[t.x+ji(t.yaw)*e+Ks(t.yaw)*n,t.z-Ks(t.yaw)*e+ji(t.yaw)*n]}function av(t){return t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:Xe(t.x)>135&&Xe(Xe(t.z)-43)<15&&t.x*t.f.x<-85||Xe(t.z)>138&&Xe(t.x)<18&&t.z*t.f.z<-85}function ov(t){let e=t.bikes.filter(n=>n.alive);for(let n of t.squads){let o=function(l,c){let u=1/0,f;for(let p of a){let h=c(p)-(p.previous===l?23:0);h<u&&(u=h,f=p)}return f&&(f.role=l,a.splice(a.indexOf(f),1)),f},i=n.filter(l=>l.alive),r=e.filter(l=>l.team!==n[0].team);if(!i.length||!r.length)continue;if(!n.target?.alive||t.time>=n.replan){n.order=0;let l=1/0;for(let c of r){let u=i.map(p=>uo(p,c)).sort((p,h)=>p-h),f=u[0]+(u[1]||0)*.62+r.filter(p=>p!==c&&p.team===c.team&&uo(p,c)<24).length*8;c===n.target&&(f-=22),f<l&&(l=f,n.target=c)}n.replan=t.time+.85}let s=n.target,a=i.slice();for(let l of i)l.target=s,l.previous=l.role,l.role="hunt";if(i.length>1){let l=o("drop",c=>c.y>s.y+6||av(c)||c.air&&c.takeoff?.dive?uo(c,s)-c.y*4:1/0);if(a.length>=2){let c,u=1/0,f=(p,h)=>Xe(fo(s,p)-8)*.88+Xe(js(s,p)-h*10)+Mi(0,-h*js(s,p))*.85+(p.previous===(h<0?"left":"right")?-24:0);for(let p of a)for(let h of a)if(p!==h){let g=f(p,-1)+f(h,1);g<u&&(u=g,c=[p,h])}c[0].role="left",c[1].role="right",a=a.filter(p=>!c.includes(p))}a.length&&o("cross",c=>Xe(fo(s,c)-38)+Xe(js(s,c)))}for(let l of i){if(l.role==="hunt"&&i.length===1&&r.length>1){let c=r.reduce((u,f)=>uo(u,l)<uo(f,l)?u:f);r.some(u=>u.team===c.team&&u!==c&&u.alive)&&(l.role="evade"),l.target=c}l.role!==l.previous&&(l.decision=0)}}}function rv(t,e,n,i,r){let s=t.grid.get(dp(n,i));if(!s)return 1/0;let a=1/0;for(let o of s){if(t.time-o.age>13||o.rider===e&&e.distance-o.d<4)continue;let l=n-o.x,c=i-o.z,u=It((l*o.dx+c*o.dz)*o.inv,0,1),f=r-o.y-(o.to.y-o.y)*u;f>up||f<-1.84||(a=Js(a,(l-u*o.dx)**2+(c-u*o.dz)**2))}return a}function Ap(t,e,n){let i=Mi(24,e.speed),r=fo(e,t),s=js(e,t),a=co(s)||1,o=It((Xe(s)-2)/Mi(26,t.speed),.1,3);for(let c=0;c<4;c++){let u=It(i*o+n-r,-70,70);o=It(sv(u,s)/Mi(29,t.speed),.12,3.8)}let l=i*o+n;return ho(e,l,-a*It(10-Xe(s)*.35,0,9))}function j2(t,e){let n=t.target||e.me,i=uo(t,n),r=fo(n,t),s=js(n,t),a=!1,o=!1,l=!1,c=!1,u;if(t.role==="evade"){let h=1/0,g=1/0,x=1/0;for(let m of e.bikes)if(m.alive&&m.team!==t.team&&Xe(m.y-t.y)<4){let d=fo(t,m),v=js(t,m);if(d<-12||d>25)continue;v<0?h=Js(h,Xe(v)):g=Js(g,v),d>0&&Xe(v)<4&&(x=Js(x,d))}(h<12&&g<12||Js(h,g)<5.2&&x<21)&&(t.runUntil=e.time+1.25),a=t.runUntil>e.time&&t.energy>.38,l=!a&&Js(h,g)>14&&i>28,u=ho(t,38,0),Mi(Xe(u[0]),Xe(u[1]))>146&&(u=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>1.8){let h=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),g=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-h))))/26,x=Xe(s)/Math.max(.055,g),m=Xe(ji(t.yaw-n.yaw)),d=x/Mi(.54,m);o=t.speed>d+2.4,l=d<27,a=d>36,u=ho(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let h=t.deck;u=h.axis==="x"?[t.f.x>0?h.x1+8:h.x0-8,(h.z0+h.z1)/2]:[(h.x0+h.x1)/2,t.f.z>0?h.z1+8:h.z0-8]}else if(t.role==="drop"&&av(t))u=Xe(t.x)>135?[co(t.x)*71,co(t.z)*43]:[0,co(t.z)*55];else if(t.role==="drop"&&t.y>n.y+5){let h=(3.4+Math.sqrt(11.559999999999999+52*Mi(0,t.y-n.y-4.4)))/26,g=Ap(t,n,25+t.style*3),x=fo(n,t),m=x/Mi(23,n.speed),d=ji(t.yaw-n.yaw),v=Xe(d)>.46,_=t.deck;if(!t.air&&m>h+1.48&&!v)u=ho(t,34,0),_.code==="LINK"&&(u[1]=(_.z0+_.z1)/2),_.code==="CROWN"&&(u[0]=0);else{u=g;let y=t.x+t.f.x*4.85,M=t.z+t.f.z*4.85;!t.air&&bl(y,M,t.y+.1).height(y,M)<t.y-5&&(c=Xe(s)>14&&Xe(s)<64,o=Xe(s)<24,a=Xe(s)>38)}}else if(t.role==="left"||t.role==="right"){let h=t.role==="left"?-1:1,g=It(2.35+Mi(0,i-6)*.18,2.4,10.5),x=It((Xe(s)-g)/30+.32,.28,1.8),m=Mi(23,n.speed)*x+5;r>m-2&&Xe(s)>9&&(m=r+Mi(3,18-Xe(s)*.3)),u=ho(n,m,g*h),o=r>5&&Xe(s)<13&&n.speed<35,l=r>2&&Xe(s)<14,a=r<-13&&i>23}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(u=Ap(t,n,15+3*t.style),Xe(s)<9&&r>4&&Xe(ji(n.yaw-t.yaw))>.48&&(t.cut={goal:ho(t,33,0),until:e.time+.56,target:n})):u=t.cut.goal,a=Xe(s)>48&&r<35):(u=Ap(t,n,5+3*t.style),a=i>44&&r<0);if(!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let h=co(t.x)||1,g=co(t.z)||1;Xe(t.x)>70?u=Xe(t.x)>129&&Xe(Xe(t.z)-43)<16?[h*71,g*43]:[h*146,g*43]:u=Xe(t.z)>129&&Xe(t.x)<18?[0,g*66]:[0,g*146]}let f=J2(t,...u),p=It(f*1.94-t.turn*.16,-1,1);return Xe(f)>1.3&&!t.air&&(o=!0),{steer:p,gas:!l,brake:!!o,boost:a&&t.energy>.18&&!o,jump:c}}function Nh(t,e,n,i){let r=t.x,s=t.z,a=t.yaw,o=t.speed,l=t.turn,c=t.y,u=n.jump?15.8:t.vy,f=t.air||n.jump,p=.056,h=1/0,g=0;for(let x=1;x<=20;x++){let m=x*p;l+=((x<9?n.steer:0)-l)*.46;let d=n.brake&&x<10;o+=((d?12:n.boost?42:n.gas?33:22)-o)*(d?.28:n.boost?.18:.095),a+=l*(f?.62:d?3.1:n.boost?1.52:2.08)*p;let v=ji(a),_=-Ks(a),y=r,M=s,A=c;r+=v*o*p,s+=_*o*p;let S=bl(r,s,c+(f?.12:1.75)),R=S.height(r,s),w=R>c+.57&&!f&&S.axis&&!S.contains(y,M);f||R<c-1.82?(f=!0,u-=26*p,c+=u*p,u<0&&c<R&&(c=R,f=!1,u=0)):(c=R,u=It((c-A)/p,-7,7));let E=hs-Mi(Xe(r),Xe(s)),P=Js(rv(e,t,r+v*1.3,s+_*1.3,c),rv(e,t,(r+y)*.5+v,(s+M)*.5+_,(c+A)*.5));if(P<.89||E<1.6||w||!f&&fp(r,s,c))return{cost:g+40+(21-x)*7,at:m,wall:P<.89};(E<5||P<4)&&(g+=.46);for(let D of i){if(Xe(D.y-c)>3.1||t.role==="evade"&&t.f.dot(D.f)>.73&&Xe(js(t,D))>2.05)continue;let U=(r-D.x)*D.f.x+(s-D.z)*D.f.z,O=Xe((r-D.x)*D.f.z-(s-D.z)*D.f.x);if(!(O>3.1||U<-2.7)){if(O<1.04&&U<D.speed*m-1.2&&U>0&&m<.67)return{cost:g+42+(21-x)*5,at:m,wall:!0};Xe(U-D.speed*m)<3.2&&m<.52&&(g+=O<1.22?11:1.25)}}}return{cost:g,at:h}}function lv(t,e){if(t.plan&&e.time<t.decision)return t.plan;let n=j2(t,e),i=e.bikes.filter(l=>l.alive&&l!==t&&Xe(l.x-t.x)<52&&Xe(l.z-t.z)<52),r=Nh(t,e,n,i),s=n,a=r.cost,o=!t.air&&t.jumpLock<=0&&t.energy>.32;if(r.wall&&r.at>.49&&o&&t.role==="evade"&&(a=0),t.role==="evade"&&r.at===1/0&&a<10&&(a=0),r.wall&&r.at<=.49&&r.at>=.23&&o){let l={...n,jump:!0,brake:!1};Nh(t,e,l,i).at>.7&&(s=l,a=0)}if(a>4){for(let l of[-1,-.54,0,.54,1])for(let c of[!1,!0]){let u={steer:l,brake:c,gas:!0},f=Nh(t,e,u,i).cost+Xe(n.steer-l)*3+(c?3:0)+Xe(t.turn-l)*.75;f<a&&(s=u,a=f)}if(a>18&&o&&t.role!=="evade")for(let l of[n.steer,-1,1]){let c={steer:l,jump:!0,gas:!0},u=Nh(t,e,c,i).cost+12;u<a&&(a=u,s=c)}}return t.decision=e.time+(r.wall?.052:.091)+.011*t.style,t.plan=s}function K2(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var pP=[T("\u8F66\u961F\u6218","Team Battle"),T("\u5355\u8F66\u7A81\u56F4","Breakout"),T("\u81EA\u7531\u751F\u5B58","Free-for-All")],cv=["#ff521e","#19eaff","#f141a9"],Fh=[T("\u4F60","YOU"),"NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX"],uv=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df"];function hv(t,e){let n=K2(e*43367+45);if(t===1){let i=n()<.5?1:-1,r=(n()<.5?1:-1)*(74+n()*36),s=[[-146*i,r,i*Math.PI/2]],a=[];for(let o of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(o)<20&&Math.abs(l)>122||Math.hypot(o+146*i,l-r)<57||a.push([o,l]);for(;s.length<5;){let o=Math.floor(n()*a.length),[l,c]=a.splice(o,1)[0],u=Math.atan2(-78*i-l,c-r);Math.abs(l)>136&&Math.abs(c)===43&&(u=-Math.sign(l)*Math.PI/2),s.push([l,c,u])}return s}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var fv=(t,e)=>t===1?+(e>0):t===2?e:Math.floor(e/4);var Dl=Math.sin,dv=Math.cos,Qs=Math.abs;function pv(t,e){{let n=Mh(t.s);t.p=gx(n,t.x,t.h),t.u=n.u;let i=Math.asin(It(t.vx/Math.max(1,t.speed),-.45,.45));t.f=n.f.clone().multiplyScalar(dv(i)).addScaledVector(n.r,Dl(i)),t.r=t.f.clone().cross(n.u).normalize()}}function Q2(t,e,n){let i=t*mx/6,r={i:t,alive:!0,s:[0,7,10,16,19,25][t],x:e?Dl(i)*64:[0,6,-6,11,-11,2][t],z:dv(i)*64,yaw:-i+(e?t?.69:.06:.12),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new ri,f:new ri,r:new ri,u:new ri(0,1,0),kills:0};return e?vx(r,n):pv(r,e),r}function Oh(t=!1,e=()=>{},n=0,i=0){var f,p;let s=(t?hv(i,n):Array(6).fill(null)).map((h,g)=>Q2(g,t,h)),a=s[0],o={bikes:s,me:a,seed:n,mode:i,grid:new Map,stepN:0,left:s.length,squads:[],time:0,arena:t,rank:6,over:!1,lap:1,splits:[],last:0};for(let h of s)h.style=Math.sin(n*.609+h.i*4.43),h.team=t?fv(i,h.i):h.i,h.dye=t&&i!==2?cv[h.team]:uv[h.i],h.name=Fh[h.i],h.squad=(f=o.squads)[p=h.team]??(f[p]=[]),h.squad.push(h);o.teams=o.squads.length,o.focus=a;function l(h,g,x){h.alive&&(_x(h),h.killer=g?.i??-1,h.deadAt=o.time,g&&g.team!==h.team&&(g.kills++,g.i||e(T("\u5C01\u9501\u6210\u529F  +1","Elimination  +1"),"pass")),e(h.i?Fh[h.i]+T("  \u51FA\u5C40"," is out"):g?g===h?T("\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899","You hit your own wall"):(g.team===h.team?T("\u961F\u53CB ","Teammate "):"")+Fh[g.i]+T("  \u5C01\u9501\u4E86\u4F60"," blocked you"):x||T("\u649E\u4E0A\u8FB9\u754C","Hit the boundary"),"crash",h))}function c(h,g,x){let m=h.i!==0,d=x.steer,v=x.brake,_=x.gas,y=x.boost;if(h.cool=Math.max(0,h.cool-g),h.shield=Math.max(0,h.shield-g),h.pulse=Math.max(0,h.pulse-g),h.impact=Math.max(0,h.impact-2.6*g),m){let R=cp(h.s+48),w=Ir(R.s-h.s+yn/2,yn)-yn/2,E=w<100&&w>0&&(h.i+Math.floor(R.s))%3?R.x:9*Dl(.0067*h.s+h.i*1.36);for(let P of s)P!==h&&P.s>h.s&&P.s-h.s<38&&Qs(P.x-h.x)<3.8&&(E=It(P.x+(h.x>P.x?5:-5),-12,12));d=It((E-h.x)*.175-h.vx*.028+Mh(h.s+6).k*15,-1,1),v=!1,_=!0,y=Dl(h.s*.016+h.i*1.9)>.8&&h.energy>.08}h.braking=v,h.boost=!v&&y&&h.energy>(h.boost?0:.14),h.energy=It(h.energy+g*(h.boost?-.31:t?.11:.056),0,1),h.turn=Pr(h.turn,d,d*h.turn<0?15:10,g);let M=h.boost||h.pulse>0,A=(v?30:m?73.3-h.i*1.5+It((a.s-h.s)*.021,-3,3)+Dl(h.s*.015+h.i)*1.6:_?78:60)+(M&&!v?26:0);h.speed=Pr(h.speed,A,v?4.6:M?3.5:h.speed<A?1.32:1.75,g),h.roll+=g*h.speed;{let R=Mh(h.s),w=-R.k*h.speed*h.speed*.079,E=h.turn*Math.min(h.speed*.42,v?19:22)+w;h.vx=Pr(h.vx,E,v?12:h.h>0?3.2:7.7,g),h.x+=h.vx*g,Qs(h.x)>so-.66&&(h.x=Math.sign(h.x)*(so-.67),h.cool<=0&&(h.speed*=.68,h.cool=.65,h.impact=1,m||e(T("\u64E6\u78B0\u62A4\u680F","Grazed the rail"),"hit",h)),h.vx=-Math.sign(h.x)*7);let P=h.s;h.s+=g*Math.sqrt(Math.max(0,h.speed*h.speed-h.vx*h.vx))/It(1-R.k*h.x,.88,1.14),h.lean=Pr(h.lean,It(h.turn*.51+R.k*h.speed*.38,-.88,.88),9,g),h.vh-=25*g,h.h=Math.max(0,h.h+h.vh*g),h.h||(h.vh<-5&&!m&&e("","land"),h.vh=0);let D=cp(h.s);Ir(P,yn)<D.s&&Ir(h.s,yn)>=D.s&&Qs(h.x-D.x)<3.3&&(h.energy=Math.min(1,h.energy+.38),h.pulse=1.36,D.jump&&(h.vh=14),m||e(D.jump?T("\u817E\u8DC3","AIR"):T("\u52A0\u901F\u5E26","RUSH"),"pad")),!h.finish&&h.s>=lp*yn&&(h.finish=o.time)}pv(h,t);let S=h.trail;if(!S.length||h.p.distanceToSquared(S[S.length-1])>(t?1:1.69)){let R=h.p.clone();R.age=o.time,R.s=h.s,R.xLane=h.x,S.push(R)}for(;S.length&&(o.time-S[0].age>(t?8:1.1)||S.length>355);)S.shift()}function u(h,g){let x=!1;if(!h.h)for(let m of s){if(h===m)continue;let d=Ir(m.s-h.s+yn/2,yn)-yn/2;if(d<0||d>115||m.finish)continue;if(d<3.45&&Qs(m.x-h.x)<1.02&&m.h<1.6){let M=h.x>m.x?1:-1;Qs(h.x+M*.8)>so-.7&&(M*=-1),h.vx+=M*g*100,h.x=It(h.x+M*g*3,-so+.67,so-.67),!h.boost&&!h.pulse&&!h.cool&&(h.speed=Math.min(h.speed,m.speed*.95))}let v=m.trail;if(!v.length||m.s-v[0].s<d)continue;let _=v[v.length-1];for(let M=v.length-1;M>=0&&(_=v[M],!(m.s-_.s>=d));M--);let y=Qs(_.xLane-h.x);Qs(_.y-h.p.y)>2||(y<(d<3?1.18:.86)&&!h.cool&&!h.boost&&!h.pulse?(h.speed*=.77,h.impact=1,h.cool=.97,h.i||e(T("\u5149\u8F68\u5E72\u6270","Trail interference"),"hit",h)):y>=.9&&y<3.6&&(x=!0))}h.near=x}return o.step=(h,g)=>{if(!o.over){if(o.time+=h,t){if(o.stepN++,o.autopilot=g==null,!o.replay&&o.stepN%12===1&&ov(o),o.stepN%120===0)for(let[x,m]of o.grid){let d=0;for(;d<m.length&&m[d].age<o.time-13;)d++;d===m.length?o.grid.delete(x):d&&m.splice(0,d)}for(let x of s)x.alive&&(x.clock=o.time,x.intent=o.replay?o.replay(x,o):x.i||g==null?lv(x,o):g);for(let x of s)x.alive&&Sh(x,h,x.intent,e,l);Mx(o,h,e,l)}else{for(let x of s)x.alive&&c(x,h,g);for(let x of s)x.alive&&u(x,h)}if(t){let x=s.filter(m=>m.alive).length;o.left=x,o.teams=o.squads.filter(m=>m.some(d=>d.alive)).length,o.allies=a.squad.filter(m=>m.alive).length,o.rank=o.allies?1:o.teams+1,o.focus.alive||(o.focus=a.squad.find(m=>m.alive)||o.focus),(!o.allies||o.teams<=1)&&(o.over=!0)}else o.rank=1+s.filter(x=>x.s>a.s).length,a.s>=o.lap*yn&&(o.splits.push(o.time-o.last),o.last=o.time,o.lap===lp?o.over=!0:(o.lap++,e(T("\u6700\u540E\u4E00\u5708","Final lap"),"pass")))}},o}var Si=120,po={coop:"\u534F\u540C\u4F5C\u6218",pinch:"\u4E24\u7FFC\u5939\u903C",air:"\u7A7A\u4E2D\u62E6\u622A",hit:"\u8FD1\u8DDD\u5C01\u9501",vault:"\u8DC3\u5899\u7A81\u56F4",chain:"\u8FDE\u7EED\u5C01\u9501",counter:"\u7A81\u56F4\u53CD\u51FB",final:"\u51B3\u80DC\u5C01\u9501",crowd:"\u6DF7\u6218\u622A\u51FB"};function mv(t,e){let n=t.bikes.map(()=>[]),i=t.bikes.map(()=>new Uint8Array(Si)),r=new Map,s=[],a,o;function l(m){if(!e||t.autopilot||t.broadcast||t.replay||!t.me.alive)return;(m.kind==="chain"||m.kind==="vault"?m.target===t.me.i:m.ids.includes(t.me.i))&&(!a||a.score<m.score)&&(a=m)}function c(){let m=a;if(a=null,!!m){if(o){let d=p-o.tick;if(d<Si&&o.score>=m.score||o.kind===m.kind&&d<2*Si)return}o={tick:p,kind:m.kind,score:m.score},e(m.kind)}}function u(m){s.push(m),l(m)}let f=ox(t,u),p=0;function h(){if(!(t.stepN<=p)){p=t.stepN;for(let m of t.bikes)i[m.i][p%Si]=+(m.air&&m.h>.25);for(let m of t.bikes){if(!m.alive&&m.deadAt!==t.time)continue;f.observe(m,p);let d=m.intent;if(d){let v=n[m.i],_=v.at(-1),y=+!!d.gas+2*!!d.brake+4*!!d.boost+8*!!d.jump;(!_||_[1]!==d.steer||_[2]!==y)&&v.push([p,d.steer,y])}if(!m.alive){let v=t.bikes[m.killer];if(!v||v.team===m.team)continue;let _=m.strike,y=_?t.time-_.age:0;if(_?_.owner!==v.i||y<0||y>.85:!m.fall)continue;let M=_?i[v.i][Math.round(_.age*Si)%Si]:v.air&&v.h>.5,A=m.air&&m.h>1.25&&M,S=t.mode===2,R=t.mode===1&&v.i===0,w=!t.classic&&t.over&&v.alive;if(!A&&(!v.alive||y>(S||R||w?.8:.5)))continue;let E=S&&t.bikes.some(U=>U.alive&&U!==v&&m.p.distanceToSquared(U.p)<16**2),D={kind:A?"air":R?"counter":w?"final":E?"crowd":"hit",final:w,at:p,target:m.i,team:v.team,ids:[v.i],score:(A?110:R?82:w?67:E?54:14)+Math.round(10*(1-y))+(w?10:0)};u(D),f.finish(v,m,D)}}if(p%12||t.mode===2)return c();for(let m of t.bikes){if(!m.alive)continue;let d=t.bikes.filter(v=>v.alive&&v.team!==m.team&&(v.target===m||!v.i&&t.autopilot===!1)&&Math.abs(v.y-m.y)<=5.5&&v.p.distanceToSquared(m.p)<27**2);for(let v=0;v<d.length;v++)for(let _=v+1;_<d.length;_++){let y=d[v],M=d[_];if(y.team!==M.team||y.target!==m&&M.target!==m)continue;let A=ot(m,y),S=ot(m,M),R=lt(m,y),w=lt(m,M),E=Math.min(y.p.distanceTo(m.p),M.p.distanceTo(m.p));if(E>13)continue;let P=A*S<0&&Math.min(Math.abs(A),Math.abs(S))>1.5&&Math.max(Math.abs(R),Math.abs(w))<18;if(!P&&!(Math.max(R,w)>1&&Math.min(R,w)<0&&Math.abs(R-w)>7||Math.abs(A-S)>6&&y.role!==M.role&&Math.max(R,w)>-3))continue;let D=(m.i*32+y.i)*32+M.i,U=r.get(D);(!U||p-U.last>12)&&(U={start:p,streak:0},r.set(D,U)),U.last=p,U.streak=P?U.streak+1:0;let O=U.streak>=4?"pinch":"coop";if(p-U.start<48&&O==="coop")continue;let H=(O==="pinch"?60:32)+Math.min(14,(p-U.start)/24)+13-E;if((!U.event||p-U.event.at>Si*10)&&(U.event={target:m.i,team:y.team,ids:[y.i,M.i],score:0},s.push(U.event)),H>U.event.score){let N=U.event.kind!==O;Object.assign(U.event,{kind:O,at:p,score:H}),N&&l(U.event)}}}c()}}function g(){let m=[];for(let v of s.slice().sort((_,y)=>_.at-y.at)){let _=m.findLast(y=>y.target===v.target&&v.kind!=="chain"&&!y.kinds.includes("chain")&&y.team===v.team&&v.at-y.first<=Si*13&&v.ids.some(M=>y.ids.includes(M)));_||(_={first:v.opening??v.at,target:v.target,team:v.team,ids:[],marks:[]},m.push(_)),_.ids=[...new Set([..._.ids,...v.ids])],_.marks.push(v),_.start=Math.max(0,_.first-4*Si),_.end=Math.min(p,v.at+(["coop","pinch","vault"].includes(v.kind)?2*Si:Si)),_.kinds=[...new Set(_.marks.map(y=>y.kind))],_.score=Math.max(..._.marks.map(y=>y.score))+_.kinds.length*10+(_.kinds.includes("pinch")&&_.kinds.includes("air")?50:0),v.kind==="chain"&&(_.chain=!0),_.title=_.kinds.filter(y=>y!=="coop"||!_.kinds.includes("pinch")).filter(y=>y!=="hit"||_.kinds.length===1).slice(0,3).map(y=>po[y]).join(" \xB7 "),v.kind==="chain"&&(v.doubleAir?_.title="\u7A7A\u4E2D\u53CC\u622A":v.airAt?_.title="\u7A7A\u4E2D\u62E6\u622A \xB7 \u8FDE\u7EED\u5C01\u9501":v.final&&(_.title="\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC"))}let d=[];for(let v of m.sort((_,y)=>y.score-_.score))d.length>=6||d.length>=2&&v.kinds.length===1&&v.kinds[0]==="hit"||d.some(_=>_.chain&&_.ids.includes(v.target)&&v.ids.includes(_.target)&&v.first>=_.first&&v.first<=_.marks.at(-1).at)||d.some(_=>_.target===v.target&&Math.min(_.end,v.end)-Math.max(_.start,v.start)>Si)||d.push(v);return d}function x(m){let d=(t.classic?Oh:lo)(!0,m,t.seed,t.mode,t.district,t.archived);return d.broadcast=t.broadcast,d.classic=t.classic,d.me.name=t.me.name,d.replay=yh({tape:n,tasks:n.map(()=>[])}),d}return{sample:h,clips:g,restore:x,tape:n}}function gv(t,e){let n=[],i=t.marks.filter(r=>r.kind!=="coop");t.chain&&i.push({at:t.first}),i.length||i.push(t.marks.at(-1));for(let r=t.start;r<t.end;){let s=e&&i.some(a=>r>=a.at-132&&r<a.at+48);n.push({tick:r,half:s}),r+=s?1:2}for(let r=0;r<(t.end-t.marks.at(-1).at<48?40:1);r++)n.push({tick:t.end,half:!1});return n}function Bh(t,e){let n=e.bikes[t.target],i=t.ids.map(x=>e.bikes[x]),r=t.marks.find(x=>x.kind==="air")?.at??t.marks[0].airAt,s=new te,a=t.chain||t.kinds.includes("counter"),o=a?48:30,l=new te,c=new te,u=new te,f=0;function p(x){return ie((o+20-x.p.distanceTo(n.p))/20,0,1)*ie(1-(e.time-(x.deadAt??e.time))*2,0,1)}function h(x=!0){x&&(e.focus=n),u.copy(n.p);let m=1;for(let M of i){let A=p(M);u.addScaledVector(M.p,A),m+=A}u.divideScalar(m),u.y+=1.2,l.lerp(u,f?.17:1);let d=0;for(let M of[n,...i]){let A=M===n?1:p(M);d=Math.max(d,M.p.distanceTo(l)*A)}let v=r?ie((e.stepN-r+260)/160,0,1):0,_=v*v*(3-2*v);if(c.set(-10-9*_,23-11*_,16-21*_).normalize(),e.district){s.set(-Math.sign(l.x)*Math.max(0,Math.abs(l.x)-372),0,-Math.sign(l.z)*Math.max(0,Math.abs(l.z)-372));let M=ie(s.length()/65,0,1);s.normalize(),s.y=.82,c.lerp(s.normalize(),M*M*(3-2*M)).normalize()}let y=Math.max(26-6*_,Math.min(a?67:49,(d+3)*2.35));f+=(y-f)*(f?.08:1)}function g(x){x.up.set(0,1,0),x.position.copy(l).addScaledVector(c,f*Math.max(1,1/x.aspect)),x.lookAt(l),x.fov=60}return{update:h,direct:g}}function xv(t,e){let n=r=>e.bikes[r].name,i=t.ids.map(n).join(" + ");return t.chain?n(t.target)+" \u2192 "+i:t.kinds[0]==="vault"?n(t.target)+T(" \u8D8A\u8FC7 "," clears ")+n(t.marks[0].ids[0])+T(" \u7684\u5149\u5899","\u2019s wall"):i+" \u2192 "+n(t.target)}function Cp(t,e){let n=t.marks.at(-1);if(t.chain)return e<t.first-130?T("\u8FFD\u9010","Chase"):e<t.first?n.airAt===t.first?T("\u7A7A\u4E2D\u62E6\u622A","Air intercept"):T("\u62A2\u5360\u524D\u8DEF","Taking the lead"):e<n.at?n.doubleAir?T("\u7A7A\u4E2D\u62E6\u622A \xB7 \u9996\u6B21\u547D\u4E2D","Air intercept \xB7 First hit"):T("\u9996\u6B21\u5C01\u9501 \xB7 \u518D\u6B21\u51FA\u51FB","First hit \xB7 Back in pursuit"):n.doubleAir?T("\u7A7A\u4E2D\u53CC\u622A","Double air intercept"):n.final?T("\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC","Streak \xB7 Match point"):T("\u8FDE\u7EED\u5C01\u9501","Streak");let i=t.marks.find(r=>r.kind!=="coop"&&r.at>=e-36)??n;return e>=n.at&&["hit","air","counter","final","crowd"].includes(n.kind)?lr(po[n.kind])+T("\u6210\u529F"," \xB7 Success"):e>=i.at-155&&e<=i.at+72?lr(po[i.kind]):t.ids.length>1&&eE(t)?T("\u534F\u540C\u8FFD\u51FB","Team pursuit"):T("\u8FFD\u9010","Chase")}function eE(t){return t.kinds.some(e=>e==="pinch"||e==="coop")}function vv(t,e,n,i,r,s,a){let o=r.tick,l=n.marks.find(y=>y.at>=o-36&&y.kind!=="coop")??n.marks.at(-1),c=o>=l.at-155?l.ids:n.ids,u=y=>y.team?y.dye:a,f='Arial,"PingFang SC","Microsoft YaHei",sans-serif',p=(y,M,A,S,R,w="left",E=f)=>(t.font="bold "+S+"px "+E,t.fillStyle=R,t.textAlign=w,t.fillText(y,M,A),t.measureText(y).width);t.drawImage(e,0,0,1920,1080);let h=t.createLinearGradient(0,0,0,1080);h.addColorStop(0,"#020a18db"),h.addColorStop(.17,"#020a1800"),h.addColorStop(.73,"#020a1800"),h.addColorStop(1,"#020a18ef"),t.fillStyle=h,t.fillRect(0,0,1920,1080),p("RIFT",62,82,48,"#ff6638","left","Arial Black,Arial"),p((i.classic?T("\u7ECF\u5178\u56DE\u653E","Classic replay"):Yi[i.mode])+"   /   #"+i.seed,218,79,28,"#edf5ff"),p(s(o/120),1858,82,38,"#fff","right","Menlo,monospace");let g=l.kind==="vault",x=n.chain||g?[n.target]:c,m=n.chain?c:g?[l.ids[0]]:[n.target],d=u(i.bikes[x[0]]),v=x.map(y=>i.bikes[y].name).join("  +  "),_=92+p(v,92,938,30,d);_+=p(g?"   \u2191   ":"   \u2192   ",_,938,30,"#fff");for(let[y,M]of m.entries())y&&(_+=p("   +   ",_,938,30,"#fff")),_+=p(i.bikes[M].name,_,938,30,u(i.bikes[M]));t.fillStyle=d,t.fillRect(63,912,7,100),p(Cp(n,o),92,1009,53,"#fff"),r.half&&p(T("0.5\xD7   \u6162\u52A8\u4F5C","0.5\xD7   Slow motion"),1858,1005,32,"#83fff2","right"),t.fillStyle="#73f7e3",t.fillRect(0,1075,1920*(o-n.start)/(n.end-n.start),5)}var Fp=(t,e,n)=>{if(!e.has(t))throw TypeError("Cannot "+n)},B=(t,e,n)=>(Fp(t,e,"read from private field"),n?n.call(t):e.get(t)),ut=(t,e,n)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,n)},dn=(t,e,n,i)=>(Fp(t,e,"write to private field"),i?i.call(t,n):e.set(t,n),n),tE=(t,e,n,i)=>({set _(r){dn(t,e,r,n)},get _(){return B(t,e,i)}}),mt=(t,e,n)=>(Fp(t,e,"access private method"),n),vt=new Uint8Array(8),tr=new DataView(vt.buffer),sn=t=>[(t%256+256)%256],Tt=t=>(tr.setUint16(0,t,!1),[vt[0],vt[1]]),nE=t=>(tr.setInt16(0,t,!1),[vt[0],vt[1]]),_v=t=>(tr.setUint32(0,t,!1),[vt[1],vt[2],vt[3]]),be=t=>(tr.setUint32(0,t,!1),[vt[0],vt[1],vt[2],vt[3]]),iE=t=>(tr.setInt32(0,t,!1),[vt[0],vt[1],vt[2],vt[3]]),sa=t=>(tr.setUint32(0,Math.floor(t/2**32),!1),tr.setUint32(4,t,!1),[vt[0],vt[1],vt[2],vt[3],vt[4],vt[5],vt[6],vt[7]]),Op=t=>(tr.setInt16(0,2**8*t,!1),[vt[0],vt[1]]),Qi=t=>(tr.setInt32(0,2**16*t,!1),[vt[0],vt[1],vt[2],vt[3]]),bp=t=>(tr.setInt32(0,2**30*t,!1),[vt[0],vt[1],vt[2],vt[3]]),wi=(t,e=!1)=>{let n=Array(t.length).fill(null).map((i,r)=>t.charCodeAt(r));return e&&n.push(0),n},qh=t=>t&&t[t.length-1],Bp=t=>{let e;for(let n of t)(!e||n.presentationTimestamp>e.presentationTimestamp)&&(e=n);return e},er=(t,e,n=!0)=>{let i=t*e;return n?Math.round(i):i},Mv=t=>{let e=t*(Math.PI/180),n=Math.cos(e),i=Math.sin(e);return[n,i,0,-i,n,0,0,0,1]},Sv=Mv(0),wv=t=>[Qi(t[0]),Qi(t[1]),bp(t[2]),Qi(t[3]),Qi(t[4]),bp(t[5]),Qi(t[6]),Qi(t[7]),bp(t[8])],Nl=t=>!t||typeof t!="object"?t:Array.isArray(t)?t.map(Nl):Object.fromEntries(Object.entries(t).map(([e,n])=>[e,Nl(n)])),vo=t=>t>=0&&t<2**32,en=(t,e,n)=>({type:t,contents:e&&new Uint8Array(e.flat(10)),children:n}),Bt=(t,e,n,i,r)=>en(t,[sn(e),_v(n),i??[]],r),rE=t=>{let e=512;return t.fragmented?en("ftyp",[wi("iso5"),be(e),wi("iso5"),wi("iso6"),wi("mp41")]):en("ftyp",[wi("isom"),be(e),wi("isom"),t.holdsAvc?wi("avc1"):[],wi("mp41")])},Rp=t=>({type:"mdat",largeSize:t}),sE=t=>({type:"free",size:t}),Vh=(t,e,n=!1)=>en("moov",null,[aE(e,t),...t.map(i=>oE(i,e)),n?FE(t):null]),aE=(t,e)=>{let n=er(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=Bp(a.samples);return o.presentationTimestamp+o.duration})),Lp),i=Math.max(...e.map(a=>a.id))+1,r=!vo(t)||!vo(n),s=r?sa:be;return Bt("mvhd",+r,0,[s(t),s(t),be(Lp),s(n),Qi(1),Op(1),Array(10).fill(0),wv(Sv),Array(24).fill(0),be(i)])},oE=(t,e)=>en("trak",null,[lE(t,e),cE(t,e)]),lE=(t,e)=>{let n=Bp(t.samples),i=er(n?n.presentationTimestamp+n.duration:0,Lp),r=!vo(e)||!vo(i),s=r?sa:be,a;return t.info.type==="video"?a=typeof t.info.rotation=="number"?Mv(t.info.rotation):t.info.rotation:a=Sv,Bt("tkhd",+r,3,[s(e),s(e),be(t.id),be(0),s(i),Array(8).fill(0),Tt(0),Tt(0),Op(t.info.type==="audio"?1:0),Tt(0),wv(a),Qi(t.info.type==="video"?t.info.width:0),Qi(t.info.type==="video"?t.info.height:0)])},cE=(t,e)=>en("mdia",null,[uE(t,e),hE(t.info.type==="video"?"vide":"soun"),fE(t)]),uE=(t,e)=>{let n=Bp(t.samples),i=er(n?n.presentationTimestamp+n.duration:0,t.timescale),r=!vo(e)||!vo(i),s=r?sa:be;return Bt("mdhd",+r,0,[s(e),s(e),be(t.timescale),s(i),Tt(21956),Tt(0)])},hE=t=>Bt("hdlr",0,0,[wi("mhlr"),wi(t),be(0),be(0),be(0),wi("mp4-muxer-hdlr",!0)]),fE=t=>en("minf",null,[t.info.type==="video"?dE():pE(),mE(),vE(t)]),dE=()=>Bt("vmhd",0,1,[Tt(0),Tt(0),Tt(0),Tt(0)]),pE=()=>Bt("smhd",0,0,[Tt(0),Tt(0)]),mE=()=>en("dinf",null,[gE()]),gE=()=>Bt("dref",0,0,[be(1)],[xE()]),xE=()=>Bt("url ",0,1),vE=t=>{let e=t.compositionTimeOffsetTable.length>1||t.compositionTimeOffsetTable.some(n=>n.sampleCompositionTimeOffset!==0);return en("stbl",null,[yE(t),LE(t),kE(t),DE(t),zE(t),UE(t),e?NE(t):null])},yE=t=>Bt("stsd",0,0,[be(1)],[t.info.type==="video"?_E(ZE[t.info.codec],t):RE(JE[t.info.codec],t)]),_E=(t,e)=>en(t,[Array(6).fill(0),Tt(1),Tt(0),Tt(0),Array(12).fill(0),Tt(e.info.width),Tt(e.info.height),be(4718592),be(4718592),be(0),Tt(1),Array(32).fill(0),Tt(24),nE(65535)],[$E[e.info.codec](e),e.info.decoderConfig.colorSpace?TE(e):null]),ME={bt709:1,bt470bg:5,smpte170m:6},SE={bt709:1,smpte170m:6,"iec61966-2-1":13},wE={rgb:0,bt709:1,bt470bg:5,smpte170m:6},TE=t=>en("colr",[wi("nclx"),Tt(ME[t.info.decoderConfig.colorSpace.primaries]),Tt(SE[t.info.decoderConfig.colorSpace.transfer]),Tt(wE[t.info.decoderConfig.colorSpace.matrix]),sn((t.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),EE=t=>t.info.decoderConfig&&en("avcC",[...new Uint8Array(t.info.decoderConfig.description)]),AE=t=>t.info.decoderConfig&&en("hvcC",[...new Uint8Array(t.info.decoderConfig.description)]),CE=t=>{if(!t.info.decoderConfig)return null;let e=t.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let n=e.codec.split("."),i=Number(n[1]),r=Number(n[2]),o=(Number(n[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return Bt("vpcC",1,0,[sn(i),sn(r),sn(o),sn(2),sn(2),sn(2),Tt(0)])},bE=()=>{let n=(1<<7)+1;return en("av1C",[n,0,0,0])},RE=(t,e)=>en(t,[Array(6).fill(0),Tt(1),Tt(0),Tt(0),be(0),Tt(e.info.numberOfChannels),Tt(16),Tt(0),Tt(0),Qi(e.info.sampleRate)],[jE[e.info.codec](e)]),IE=t=>{let e=new Uint8Array(t.info.decoderConfig.description);return Bt("esds",0,0,[be(58753152),sn(32+e.byteLength),Tt(1),sn(0),be(75530368),sn(18+e.byteLength),sn(64),sn(21),_v(0),be(130071),be(130071),be(92307584),sn(e.byteLength),...e,be(109084800),sn(1),sn(2)])},PE=t=>{let e=3840,n=0,i=t.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let r=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=r.getUint16(10,!0),n=r.getInt16(14,!0)}return en("dOps",[sn(0),sn(t.info.numberOfChannels),Tt(e),be(t.info.sampleRate),Op(n),sn(0)])},LE=t=>Bt("stts",0,0,[be(t.timeToSampleTable.length),t.timeToSampleTable.map(e=>[be(e.sampleCount),be(e.sampleDelta)])]),kE=t=>{if(t.samples.every(n=>n.type==="key"))return null;let e=[...t.samples.entries()].filter(([,n])=>n.type==="key");return Bt("stss",0,0,[be(e.length),e.map(([n])=>be(n+1))])},DE=t=>Bt("stsc",0,0,[be(t.compactlyCodedChunkTable.length),t.compactlyCodedChunkTable.map(e=>[be(e.firstChunk),be(e.samplesPerChunk),be(1)])]),zE=t=>Bt("stsz",0,0,[be(0),be(t.samples.length),t.samples.map(e=>be(e.size))]),UE=t=>t.finalizedChunks.length>0&&qh(t.finalizedChunks).offset>=2**32?Bt("co64",0,0,[be(t.finalizedChunks.length),t.finalizedChunks.map(e=>sa(e.offset))]):Bt("stco",0,0,[be(t.finalizedChunks.length),t.finalizedChunks.map(e=>be(e.offset))]),NE=t=>Bt("ctts",0,0,[be(t.compositionTimeOffsetTable.length),t.compositionTimeOffsetTable.map(e=>[be(e.sampleCount),be(e.sampleCompositionTimeOffset)])]),FE=t=>en("mvex",null,t.map(OE)),OE=t=>Bt("trex",0,0,[be(t.id),be(1),be(0),be(0),be(0)]),yv=(t,e)=>en("moof",null,[BE(t),...e.map(VE)]),BE=t=>Bt("mfhd",0,0,[be(t)]),Tv=t=>{let e=0,n=0,i=0,r=0,s=t.type==="delta";return n|=+s,s?e|=1:e|=2,e<<24|n<<16|i<<8|r},VE=t=>en("traf",null,[HE(t),GE(t),WE(t)]),HE=t=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let n=t.currentChunk.samples[1]??t.currentChunk.samples[0],i={duration:n.timescaleUnitsToNextSample,size:n.size,flags:Tv(n)};return Bt("tfhd",0,e,[be(t.id),be(i.duration),be(i.size),be(i.flags)])},GE=t=>Bt("tfdt",1,0,[sa(er(t.currentChunk.startTimestamp,t.timescale))]),WE=t=>{let e=t.currentChunk.samples.map(x=>x.timescaleUnitsToNextSample),n=t.currentChunk.samples.map(x=>x.size),i=t.currentChunk.samples.map(Tv),r=t.currentChunk.samples.map(x=>er(x.presentationTimestamp-x.decodeTimestamp,t.timescale)),s=new Set(e),a=new Set(n),o=new Set(i),l=new Set(r),c=o.size===2&&i[0]!==i[1],u=s.size>1,f=a.size>1,p=!c&&o.size>1,h=l.size>1||[...l].some(x=>x!==0),g=0;return g|=1,g|=4*+c,g|=256*+u,g|=512*+f,g|=1024*+p,g|=2048*+h,Bt("trun",1,g,[be(t.currentChunk.samples.length),be(t.currentChunk.offset-t.currentChunk.moofOffset||0),c?be(i[0]):[],t.currentChunk.samples.map((x,m)=>[u?be(e[m]):[],f?be(n[m]):[],p?be(i[m]):[],h?iE(r[m]):[]])])},XE=t=>en("mfra",null,[...t.map(qE),YE()]),qE=(t,e)=>Bt("tfra",1,0,[be(t.id),be(63),be(t.finalizedChunks.length),t.finalizedChunks.map(i=>[sa(er(i.startTimestamp,t.timescale)),sa(i.moofOffset),be(e+1),be(1),be(1)])]),YE=()=>Bt("mfro",0,0,[be(0)]),ZE={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},$E={avc:EE,hevc:AE,vp9:CE,av1:bE},JE={aac:"mp4a",opus:"Opus"},jE={aac:IE,opus:PE},zP=Symbol("isTarget"),Kh=class{},Vp=class extends Kh{constructor(){super(...arguments),this.buffer=null}},Ev=class extends Kh{constructor(t){if(super(),this.options=t,typeof t!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(t.onData){if(typeof t.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(t.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(t.chunked!==void 0&&typeof t.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},KE=class extends Kh{constructor(t,e){if(super(),this.stream=t,this.options=e,!(t instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},ea,mo,Av=class{constructor(){this.pos=0,ut(this,ea,new Uint8Array(8)),ut(this,mo,new DataView(B(this,ea).buffer)),this.offsets=new WeakMap}seek(t){this.pos=t}writeU32(t){B(this,mo).setUint32(0,t,!1),this.write(B(this,ea).subarray(0,4))}writeU64(t){B(this,mo).setUint32(0,Math.floor(t/2**32),!1),B(this,mo).setUint32(4,t,!1),this.write(B(this,ea).subarray(0,8))}writeAscii(t){for(let e=0;e<t.length;e++)B(this,mo).setUint8(e%8,t.charCodeAt(e)),e%8===7&&this.write(B(this,ea));t.length%8!==0&&this.write(B(this,ea).subarray(0,t.length%8))}writeBox(t){if(this.offsets.set(t,this.pos),t.contents&&!t.children)this.writeBoxHeader(t,t.size??t.contents.byteLength+8),this.write(t.contents);else{let e=this.pos;if(this.writeBoxHeader(t,0),t.contents&&this.write(t.contents),t.children)for(let r of t.children)r&&this.writeBox(r);let n=this.pos,i=t.size??n-e;this.seek(e),this.writeBoxHeader(t,i),this.seek(n)}}writeBoxHeader(t,e){this.writeU32(t.largeSize?1:e),this.writeAscii(t.type),t.largeSize&&this.writeU64(e)}measureBoxHeader(t){return 8+(t.largeSize?8:0)}patchBox(t){let e=this.pos;this.seek(this.offsets.get(t)),this.writeBox(t),this.seek(e)}measureBox(t){if(t.contents&&!t.children)return this.measureBoxHeader(t)+t.contents.byteLength;{let e=this.measureBoxHeader(t);if(t.contents&&(e+=t.contents.byteLength),t.children)for(let n of t.children)n&&(e+=this.measureBox(n));return e}}};ea=new WeakMap;mo=new WeakMap;var Hh,ra,Hl,zl,Gh,Ip,QE=class extends Av{constructor(t){super(),ut(this,Gh),ut(this,Hh,void 0),ut(this,ra,new ArrayBuffer(2**16)),ut(this,Hl,new Uint8Array(B(this,ra))),ut(this,zl,0),dn(this,Hh,t)}write(t){mt(this,Gh,Ip).call(this,this.pos+t.byteLength),B(this,Hl).set(t,this.pos),this.pos+=t.byteLength,dn(this,zl,Math.max(B(this,zl),this.pos))}finalize(){mt(this,Gh,Ip).call(this,this.pos),B(this,Hh).buffer=B(this,ra).slice(0,Math.max(B(this,zl),this.pos))}};Hh=new WeakMap;ra=new WeakMap;Hl=new WeakMap;zl=new WeakMap;Gh=new WeakSet;Ip=function(t){let e=B(this,ra).byteLength;for(;e<t;)e*=2;if(e===B(this,ra).byteLength)return;let n=new ArrayBuffer(e),i=new Uint8Array(n);i.set(B(this,Hl),0),dn(this,ra,n),dn(this,Hl,i)};var eA=2**24,tA=2,Fl,ta,Ul,zr,ai,Yh,Pp,Hp,Cv,Gp,bv,Ol,Zh,Wp=class extends Av{constructor(t){super(),ut(this,Yh),ut(this,Hp),ut(this,Gp),ut(this,Ol),ut(this,Fl,void 0),ut(this,ta,[]),ut(this,Ul,void 0),ut(this,zr,void 0),ut(this,ai,[]),dn(this,Fl,t),dn(this,Ul,t.options?.chunked??!1),dn(this,zr,t.options?.chunkSize??eA)}write(t){B(this,ta).push({data:t.slice(),start:this.pos}),this.pos+=t.byteLength}flush(){if(B(this,ta).length===0)return;let t=[],e=[...B(this,ta)].sort((n,i)=>n.start-i.start);t.push({start:e[0].start,size:e[0].data.byteLength});for(let n=1;n<e.length;n++){let i=t[t.length-1],r=e[n];r.start<=i.start+i.size?i.size=Math.max(i.size,r.start+r.data.byteLength-i.start):t.push({start:r.start,size:r.data.byteLength})}for(let n of t){n.data=new Uint8Array(n.size);for(let i of B(this,ta))n.start<=i.start&&i.start<n.start+n.size&&n.data.set(i.data,i.start-n.start);B(this,Ul)?(mt(this,Yh,Pp).call(this,n.data,n.start),mt(this,Ol,Zh).call(this)):B(this,Fl).options.onData?.(n.data,n.start)}B(this,ta).length=0}finalize(){B(this,Ul)&&mt(this,Ol,Zh).call(this,!0)}};Fl=new WeakMap;ta=new WeakMap;Ul=new WeakMap;zr=new WeakMap;ai=new WeakMap;Yh=new WeakSet;Pp=function(t,e){let n=B(this,ai).findIndex(o=>o.start<=e&&e<o.start+B(this,zr));n===-1&&(n=mt(this,Gp,bv).call(this,e));let i=B(this,ai)[n],r=e-i.start,s=t.subarray(0,Math.min(B(this,zr)-r,t.byteLength));i.data.set(s,r);let a={start:r,end:r+s.byteLength};if(mt(this,Hp,Cv).call(this,i,a),i.written[0].start===0&&i.written[0].end===B(this,zr)&&(i.shouldFlush=!0),B(this,ai).length>tA){for(let o=0;o<B(this,ai).length-1;o++)B(this,ai)[o].shouldFlush=!0;mt(this,Ol,Zh).call(this)}s.byteLength<t.byteLength&&mt(this,Yh,Pp).call(this,t.subarray(s.byteLength),e+s.byteLength)};Hp=new WeakSet;Cv=function(t,e){let n=0,i=t.written.length-1,r=-1;for(;n<=i;){let s=Math.floor(n+(i-n+1)/2);t.written[s].start<=e.start?(n=s+1,r=s):i=s-1}for(t.written.splice(r+1,0,e),(r===-1||t.written[r].end<e.start)&&r++;r<t.written.length-1&&t.written[r].end>=t.written[r+1].start;)t.written[r].end=Math.max(t.written[r].end,t.written[r+1].end),t.written.splice(r+1,1)};Gp=new WeakSet;bv=function(t){let n={start:Math.floor(t/B(this,zr))*B(this,zr),data:new Uint8Array(B(this,zr)),written:[],shouldFlush:!1};return B(this,ai).push(n),B(this,ai).sort((i,r)=>i.start-r.start),B(this,ai).indexOf(n)};Ol=new WeakSet;Zh=function(t=!1){for(let e=0;e<B(this,ai).length;e++){let n=B(this,ai)[e];if(!(!n.shouldFlush&&!t)){for(let i of n.written)B(this,Fl).options.onData?.(n.data.subarray(i.start,i.end),n.start+i.start);B(this,ai).splice(e--,1)}}};var nA=class extends Wp{constructor(t){super(new Ev({onData:(e,n)=>t.stream.write({type:"write",data:e,position:n}),chunked:!0,chunkSize:t.options?.chunkSize}))}},Lp=1e3,iA=["avc","hevc","vp9","av1"],rA=["aac","opus"],sA=2082844800,aA=["strict","offset","cross-track-offset"],Oe,$e,$h,si,_n,fn,go,xo,Xp,na,ia,Bl,kp,Rv,Dp,Iv,qp,Pv,zp,Lv,Yp,kv,Wh,Up,Ki,Dr,Zp,Dv,Vl,Jh,jh,$p,yo,Gl,Xh,Np,zv=class{constructor(t){if(ut(this,kp),ut(this,Dp),ut(this,qp),ut(this,zp),ut(this,Yp),ut(this,Wh),ut(this,Ki),ut(this,Zp),ut(this,Vl),ut(this,jh),ut(this,yo),ut(this,Xh),ut(this,Oe,void 0),ut(this,$e,void 0),ut(this,$h,void 0),ut(this,si,void 0),ut(this,_n,null),ut(this,fn,null),ut(this,go,Math.floor(Date.now()/1e3)+sA),ut(this,xo,[]),ut(this,Xp,1),ut(this,na,[]),ut(this,ia,[]),ut(this,Bl,!1),mt(this,kp,Rv).call(this,t),t.video=Nl(t.video),t.audio=Nl(t.audio),t.fastStart=Nl(t.fastStart),this.target=t.target,dn(this,Oe,{firstTimestampBehavior:"strict",...t}),t.target instanceof Vp)dn(this,$e,new QE(t.target));else if(t.target instanceof Ev)dn(this,$e,new Wp(t.target));else if(t.target instanceof KE)dn(this,$e,new nA(t.target));else throw new Error(`Invalid target: ${t.target}`);mt(this,zp,Lv).call(this),mt(this,Dp,Iv).call(this)}addVideoChunk(t,e,n,i){if(!(t instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let r=new Uint8Array(t.byteLength);t.copyTo(r),this.addVideoChunkRaw(r,t.type,n??t.timestamp,t.duration,e,i)}addVideoChunkRaw(t,e,n,i,r,s){if(!(t instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(s!==void 0&&!Number.isFinite(s))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(mt(this,Xh,Np).call(this),!B(this,Oe).video)throw new Error("No video track declared.");if(typeof B(this,Oe).fastStart=="object"&&B(this,_n).samples.length===B(this,Oe).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${B(this,Oe).fastStart.expectedVideoChunks}).`);let a=mt(this,Wh,Up).call(this,B(this,_n),t,e,n,i,r,s);if(B(this,Oe).fastStart==="fragmented"&&B(this,fn)){for(;B(this,ia).length>0&&B(this,ia)[0].decodeTimestamp<=a.decodeTimestamp;){let o=B(this,ia).shift();mt(this,Ki,Dr).call(this,B(this,fn),o)}a.decodeTimestamp<=B(this,fn).lastDecodeTimestamp?mt(this,Ki,Dr).call(this,B(this,_n),a):B(this,na).push(a)}else mt(this,Ki,Dr).call(this,B(this,_n),a)}addAudioChunk(t,e,n){if(!(t instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(t.byteLength);t.copyTo(i),this.addAudioChunkRaw(i,t.type,n??t.timestamp,t.duration,e)}addAudioChunkRaw(t,e,n,i,r){if(!(t instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(mt(this,Xh,Np).call(this),!B(this,Oe).audio)throw new Error("No audio track declared.");if(typeof B(this,Oe).fastStart=="object"&&B(this,fn).samples.length===B(this,Oe).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${B(this,Oe).fastStart.expectedAudioChunks}).`);let s=mt(this,Wh,Up).call(this,B(this,fn),t,e,n,i,r);if(B(this,Oe).fastStart==="fragmented"&&B(this,_n)){for(;B(this,na).length>0&&B(this,na)[0].decodeTimestamp<=s.decodeTimestamp;){let a=B(this,na).shift();mt(this,Ki,Dr).call(this,B(this,_n),a)}s.decodeTimestamp<=B(this,_n).lastDecodeTimestamp?mt(this,Ki,Dr).call(this,B(this,fn),s):B(this,ia).push(s)}else mt(this,Ki,Dr).call(this,B(this,fn),s)}finalize(){if(B(this,Bl))throw new Error("Cannot finalize a muxer more than once.");if(B(this,Oe).fastStart==="fragmented"){for(let e of B(this,na))mt(this,Ki,Dr).call(this,B(this,_n),e);for(let e of B(this,ia))mt(this,Ki,Dr).call(this,B(this,fn),e);mt(this,jh,$p).call(this,!1)}else B(this,_n)&&mt(this,Vl,Jh).call(this,B(this,_n)),B(this,fn)&&mt(this,Vl,Jh).call(this,B(this,fn));let t=[B(this,_n),B(this,fn)].filter(Boolean);if(B(this,Oe).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let r=Vh(t,B(this,go)),s=B(this,$e).measureBox(r);e=B(this,$e).measureBox(B(this,si));let a=B(this,$e).pos+s+e;for(let o of B(this,xo)){o.offset=a;for(let{data:l}of o.samples)a+=l.byteLength,e+=l.byteLength}if(a<2**32)break;e>=2**32&&(B(this,si).largeSize=!0)}let n=Vh(t,B(this,go));B(this,$e).writeBox(n),B(this,si).size=e,B(this,$e).writeBox(B(this,si));for(let i of B(this,xo))for(let r of i.samples)B(this,$e).write(r.data),r.data=null}else if(B(this,Oe).fastStart==="fragmented"){let e=B(this,$e).pos,n=XE(t);B(this,$e).writeBox(n);let i=B(this,$e).pos-e;B(this,$e).seek(B(this,$e).pos-4),B(this,$e).writeU32(i)}else{let e=B(this,$e).offsets.get(B(this,si)),n=B(this,$e).pos-e;B(this,si).size=n,B(this,si).largeSize=n>=2**32,B(this,$e).patchBox(B(this,si));let i=Vh(t,B(this,go));if(typeof B(this,Oe).fastStart=="object"){B(this,$e).seek(B(this,$h)),B(this,$e).writeBox(i);let r=e-B(this,$e).pos;B(this,$e).writeBox(sE(r))}else B(this,$e).writeBox(i)}mt(this,yo,Gl).call(this),B(this,$e).finalize(),dn(this,Bl,!0)}};Oe=new WeakMap;$e=new WeakMap;$h=new WeakMap;si=new WeakMap;_n=new WeakMap;fn=new WeakMap;go=new WeakMap;xo=new WeakMap;Xp=new WeakMap;na=new WeakMap;ia=new WeakMap;Bl=new WeakMap;kp=new WeakSet;Rv=function(t){if(typeof t!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(t.target instanceof Kh))throw new TypeError("The target must be provided and an instance of Target.");if(t.video){if(!iA.includes(t.video.codec))throw new TypeError(`Unsupported video codec: ${t.video.codec}`);if(!Number.isInteger(t.video.width)||t.video.width<=0)throw new TypeError(`Invalid video width: ${t.video.width}. Must be a positive integer.`);if(!Number.isInteger(t.video.height)||t.video.height<=0)throw new TypeError(`Invalid video height: ${t.video.height}. Must be a positive integer.`);let e=t.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(n=>typeof n!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(t.video.frameRate!==void 0&&(!Number.isInteger(t.video.frameRate)||t.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${t.video.frameRate}. Must be a positive integer.`)}if(t.audio){if(!rA.includes(t.audio.codec))throw new TypeError(`Unsupported audio codec: ${t.audio.codec}`);if(!Number.isInteger(t.audio.numberOfChannels)||t.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${t.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(t.audio.sampleRate)||t.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${t.audio.sampleRate}. Must be a positive integer.`)}if(t.firstTimestampBehavior&&!aA.includes(t.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${t.firstTimestampBehavior}`);if(typeof t.fastStart=="object"){if(t.video){if(t.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(t.fastStart.expectedVideoChunks)||t.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(t.audio){if(t.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(t.fastStart.expectedAudioChunks)||t.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(t.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(t.minFragmentDuration!==void 0&&(!Number.isFinite(t.minFragmentDuration)||t.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};Dp=new WeakSet;Iv=function(){if(B(this,$e).writeBox(rE({holdsAvc:B(this,Oe).video?.codec==="avc",fragmented:B(this,Oe).fastStart==="fragmented"})),dn(this,$h,B(this,$e).pos),B(this,Oe).fastStart==="in-memory")dn(this,si,Rp(!1));else if(B(this,Oe).fastStart!=="fragmented"){if(typeof B(this,Oe).fastStart=="object"){let t=mt(this,qp,Pv).call(this);B(this,$e).seek(B(this,$e).pos+t)}dn(this,si,Rp(!0)),B(this,$e).writeBox(B(this,si))}mt(this,yo,Gl).call(this)};qp=new WeakSet;Pv=function(){if(typeof B(this,Oe).fastStart!="object")return;let t=0,e=[B(this,Oe).fastStart.expectedVideoChunks,B(this,Oe).fastStart.expectedAudioChunks];for(let n of e)n&&(t+=8*Math.ceil(2/3*n),t+=4*n,t+=12*Math.ceil(2/3*n),t+=4*n,t+=8*n);return t+=4096,t};zp=new WeakSet;Lv=function(){if(B(this,Oe).video&&dn(this,_n,{id:1,info:{type:"video",codec:B(this,Oe).video.codec,width:B(this,Oe).video.width,height:B(this,Oe).video.height,rotation:B(this,Oe).video.rotation??0,decoderConfig:null},timescale:B(this,Oe).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),B(this,Oe).audio&&(dn(this,fn,{id:B(this,Oe).video?2:1,info:{type:"audio",codec:B(this,Oe).audio.codec,numberOfChannels:B(this,Oe).audio.numberOfChannels,sampleRate:B(this,Oe).audio.sampleRate,decoderConfig:null},timescale:B(this,Oe).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),B(this,Oe).audio.codec==="aac")){let t=mt(this,Yp,kv).call(this,2,B(this,Oe).audio.sampleRate,B(this,Oe).audio.numberOfChannels);B(this,fn).info.decoderConfig={codec:B(this,Oe).audio.codec,description:t,numberOfChannels:B(this,Oe).audio.numberOfChannels,sampleRate:B(this,Oe).audio.sampleRate}}};Yp=new WeakSet;kv=function(t,e,n){let r=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),s=n,a="";a+=t.toString(2).padStart(5,"0"),a+=r.toString(2).padStart(4,"0"),r===15&&(a+=e.toString(2).padStart(24,"0")),a+=s.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let l=new Uint8Array(a.length/8);for(let c=0;c<a.length;c+=8)l[c/8]=parseInt(a.slice(c,c+8),2);return l};Wh=new WeakSet;Up=function(t,e,n,i,r,s,a){let o=i/1e6,l=(i-(a??0))/1e6,c=r/1e6,u=mt(this,Zp,Dv).call(this,o,l,t);return o=u.presentationTimestamp,l=u.decodeTimestamp,s?.decoderConfig&&(t.info.decoderConfig===null?t.info.decoderConfig=s.decoderConfig:Object.assign(t.info.decoderConfig,s.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:l,duration:c,data:e,size:e.byteLength,type:n,timescaleUnitsToNextSample:er(c,t.timescale)}};Ki=new WeakSet;Dr=function(t,e){B(this,Oe).fastStart!=="fragmented"&&t.samples.push(e);let n=er(e.presentationTimestamp-e.decodeTimestamp,t.timescale);if(t.lastTimescaleUnits!==null){let r=er(e.decodeTimestamp,t.timescale,!1),s=Math.round(r-t.lastTimescaleUnits);if(t.lastTimescaleUnits+=s,t.lastSample.timescaleUnitsToNextSample=s,B(this,Oe).fastStart!=="fragmented"){let a=qh(t.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=s,a.sampleCount++):a.sampleDelta===s?a.sampleCount++:(a.sampleCount--,t.timeToSampleTable.push({sampleCount:2,sampleDelta:s}));let o=qh(t.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===n?o.sampleCount++:t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n})}}else t.lastTimescaleUnits=0,B(this,Oe).fastStart!=="fragmented"&&(t.timeToSampleTable.push({sampleCount:1,sampleDelta:er(e.duration,t.timescale)}),t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n}));t.lastSample=e;let i=!1;if(!t.currentChunk)i=!0;else{let r=e.presentationTimestamp-t.currentChunk.startTimestamp;if(B(this,Oe).fastStart==="fragmented"){let s=B(this,_n)??B(this,fn),a=B(this,Oe).minFragmentDuration??1;t===s&&e.type==="key"&&r>=a&&(i=!0,mt(this,jh,$p).call(this))}else i=r>=.5}i&&(t.currentChunk&&mt(this,Vl,Jh).call(this,t),t.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),t.currentChunk.samples.push(e)};Zp=new WeakSet;Dv=function(t,e,n){let i=B(this,Oe).firstTimestampBehavior==="strict",r=n.lastDecodeTimestamp===-1;if(i&&r&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(B(this,Oe).firstTimestampBehavior==="offset"||B(this,Oe).firstTimestampBehavior==="cross-track-offset"){n.firstDecodeTimestamp===void 0&&(n.firstDecodeTimestamp=e);let a;B(this,Oe).firstTimestampBehavior==="offset"?a=n.firstDecodeTimestamp:a=Math.min(B(this,_n)?.firstDecodeTimestamp??1/0,B(this,fn)?.firstDecodeTimestamp??1/0),e-=a,t-=a}if(e<n.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${n.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return n.lastDecodeTimestamp=e,{presentationTimestamp:t,decodeTimestamp:e}};Vl=new WeakSet;Jh=function(t){if(B(this,Oe).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(t.currentChunk){if(t.finalizedChunks.push(t.currentChunk),B(this,xo).push(t.currentChunk),(t.compactlyCodedChunkTable.length===0||qh(t.compactlyCodedChunkTable).samplesPerChunk!==t.currentChunk.samples.length)&&t.compactlyCodedChunkTable.push({firstChunk:t.finalizedChunks.length,samplesPerChunk:t.currentChunk.samples.length}),B(this,Oe).fastStart==="in-memory"){t.currentChunk.offset=0;return}t.currentChunk.offset=B(this,$e).pos;for(let e of t.currentChunk.samples)B(this,$e).write(e.data),e.data=null;mt(this,yo,Gl).call(this)}};jh=new WeakSet;$p=function(t=!0){if(B(this,Oe).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[B(this,_n),B(this,fn)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let n=tE(this,Xp)._++;if(n===1){let o=Vh(e,B(this,go),!0);B(this,$e).writeBox(o)}let i=B(this,$e).pos,r=yv(n,e);B(this,$e).writeBox(r);{let o=Rp(!1),l=0;for(let u of e)for(let f of u.currentChunk.samples)l+=f.size;let c=B(this,$e).measureBox(o)+l;c>=2**32&&(o.largeSize=!0,c=B(this,$e).measureBox(o)+l),o.size=c,B(this,$e).writeBox(o)}for(let o of e){o.currentChunk.offset=B(this,$e).pos,o.currentChunk.moofOffset=i;for(let l of o.currentChunk.samples)B(this,$e).write(l.data),l.data=null}let s=B(this,$e).pos;B(this,$e).seek(B(this,$e).offsets.get(r));let a=yv(n,e);B(this,$e).writeBox(a),B(this,$e).seek(s);for(let o of e)o.finalizedChunks.push(o.currentChunk),B(this,xo).push(o.currentChunk),o.currentChunk=null;t&&mt(this,yo,Gl).call(this)};yo=new WeakSet;Gl=function(){B(this,$e)instanceof Wp&&B(this,$e).flush()};Xh=new WeakSet;Np=function(){if(B(this,Bl))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var tf={};s1(tf,{createMixer:()=>Qh,init:()=>Jp,mix:()=>Ur,mute:()=>ef,sound:()=>nr});function Qh(t){let e=0,n=()=>t?e:i.currentTime,i,r,s,a,o,l,c,u=0,f=0,p=!1;function h(){if(i){i.resume();return}try{i=t||new AudioContext,r=i.createGain();let v=i.createDynamicsCompressor();r.connect(v),v.connect(i.destination),r.gain.value=.52,s=i.createGain(),s.gain.value=0,s.connect(r),a=[1,1.008,2.01,3.98].map((M,A)=>{let S=i.createOscillator(),R=i.createGain();return R.gain.value=[.21,.1,.047,.02][A],S.type=A?"sine":"triangle",S.connect(R),R.connect(s),S.start(),S});let _=i.createBuffer(1,i.sampleRate*2,i.sampleRate),y=_.getChannelData(0);for(let M=0;M<y.length;M++)y[M]=Math.random()*2-1;l=i.createBufferSource(),l.buffer=_,l.loop=!0,c=i.createBiquadFilter(),o=i.createGain(),l.connect(c),c.connect(o),o.connect(r),o.gain.value=0,l.start()}catch{i=null}}function g(v,_,y,M,A="sine",S=n()){let R=A==="noise"?i.createBufferSource():i.createOscillator(),w=i.createGain();A==="noise"?R.buffer=l.buffer:(R.type=A,R.frequency.setValueAtTime(v,S),R.frequency.exponentialRampToValueAtTime(_,S+y)),w.gain.setValueAtTime(1e-4,S),w.gain.exponentialRampToValueAtTime(M,S+.009),w.gain.exponentialRampToValueAtTime(1e-4,S+y),R.connect(w),w.connect(r),R.start(S),R.stop(S+y+.01)}function x(v){if(i){if(v==="bump"||v==="ceiling"){g(196,37,.28,.46,"triangle"),g(0,0,.19,.28,"noise"),g(690,91,.125,.11,"sawtooth");return}if(v==="graze"){g(0,0,.17,.12,"noise"),g(1020,174,.22,.076,"triangle");return}if(v==="hit"||v==="crash"||v==="land")g(124,29,.46,.39,"triangle"),g(0,0,v==="crash"?.73:.24,.23,"noise");else if(v==="moment")g(660,740,.11,.095,"triangle"),g(988,1175,.22,.11,"sine",n()+.075);else if(v==="pad"||v==="pass")g(330,1320,.39,.17),g(660,1980,.52,.064);else if(v==="go"||v==="win")for(let _=0;_<3;_++)g([440,660,880][_],880,.52,.2,"sine",n()+.072*_);else g(v==="tick"?440:770,v==="tick"?440:500,.19,.16)}}function m(v){i&&r.gain.setTargetAtTime(v?0:.52,n(),.025)}function d(v,_=!1){if(!i)return;let y=n(),M=v?.focus||v?.me,A=M?M.speed/(v.arena?v.classic?42:57:100):0,S=M?.alive&&!_&&!v.broadcast;if(s.gain.setTargetAtTime(S?.29+.52*A:0,y,.07),o.gain.setTargetAtTime(S?.24*A*A:0,y,.09),c.frequency.setTargetAtTime(420+A*1260,y,.11),a.forEach((R,w)=>R.frequency.setTargetAtTime((57+A*147+(M?.boost?28:0)+Math.sin(y*6)*1.34)*[1,1.008,2.01,3.98][w],y,.04)),!M){p=!1;return}for(p||(u=0,f=y,p=!0),f<y&&(f=y);f<y+.12;){let R=u%16,w=[55,55,43.654,48.999][(u>>4)%4];if(R%4===0&&g(133,34,.34,.47,"sine",f),R%8===4&&g(0,0,.2,.11,"noise",f),R%2===0&&g(0,0,.052,.045,"noise",f),(R%4===2||R===7||R===13)&&g(w,w,.31,.29,"triangle",f),u>=32&&R%2===1){let E=w*[4,6,8,12,8,6,8,6][R>>1];g(E,E,.33,.045,"triangle",f)}f+=60/132/4,u++}}return{init:h,sound:x,mix:d,mute:m,at(v){e=v}}}var{init:Jp,sound:nr,mix:Ur,mute:ef}=Qh();var Uv=()=>new Promise(t=>setTimeout(t,0)),Wl=48e3,jp=1;async function oA(){if(!(!globalThis.AudioEncoder||!globalThis.OfflineAudioContext))for(let t of["mp4a.40.2","opus"]){let e={codec:t,sampleRate:Wl,numberOfChannels:jp,bitrate:128e3};if((await AudioEncoder.isConfigSupported(e).catch(()=>null))?.supported)return e}}async function lA(t,e,n,i){let r=(await t.startRendering()).getChannelData(0),s=e.codec==="opus"?960:1024,a,o=new AudioEncoder({output:(l,c)=>{try{n.addAudioChunk(l,c)}catch(u){a=u}},error:l=>a=l});try{o.configure(e);for(let l=0;l<r.length;l+=s){i.throwIfAborted();let c=r.subarray(l,l+s),u=new AudioData({format:"f32",numberOfFrames:c.length,numberOfChannels:jp,sampleRate:Wl,data:c,timestamp:Math.round(l*1e6/Wl)});try{o.encode(u)}finally{u.close()}for(;o.encodeQueueSize>=48;)await Uv(),i.throwIfAborted();if(a)throw a}if(await o.flush(),a)throw a}finally{o.state!=="closed"&&o.close()}}async function Nv(t,e,n,i,r,s){let a=t.width,o=t.height,l={codec:"avc1.64002a",width:a,height:o,bitrate:22e6,framerate:60,latencyMode:"realtime",avc:{format:"avc"}};if(!globalThis.VideoEncoder||!(await VideoEncoder.isConfigSupported(l)).supported)throw new Error(T("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u7F16\u7801 H.264\uFF0C\u8BF7\u7528\u652F\u6301\u786C\u4EF6\u52A0\u901F\u7684 Edge \u6216 Chrome \u6253\u5F00\u6E38\u620F\u3002","H.264 encoding unavailable. Try Edge or Chrome with hardware acceleration."));let c=s?null:await oA(),u=c&&new OfflineAudioContext(1,e*800,Wl),f=u&&Qh(u);f?.init();let p=new Vp,h=new zv({target:p,video:{codec:"avc",width:a,height:o,frameRate:60},audio:c?{codec:c.codec==="opus"?"opus":"aac",sampleRate:Wl,numberOfChannels:jp}:void 0,fastStart:"in-memory",firstTimestampBehavior:"offset"}),g,x=0,m=new VideoEncoder({output:(d,v)=>{try{h.addVideoChunk(d,v),x++}catch(_){g=_}},error:d=>g=d});try{m.configure(l);for(let d=0;d<e;d++){r.throwIfAborted(),f?.at(d/60),n(d,f);let v=new VideoFrame(t,{timestamp:Math.round(d*1e6/60),duration:Math.round(1e6/60)});try{m.encode(v,{keyFrame:d%60===0})}finally{v.close()}if((m.encodeQueueSize>=6||d%60===59)&&await m.flush(),d%8===0&&(i(Math.floor(d*98/e)),await Uv()),g)throw g}if(await m.flush(),g)throw g;if(x!==e)throw new Error(T("\u89C6\u9891\u7F16\u7801\u65F6\u4E22\u5E27\uFF0C\u8BF7\u5173\u95ED\u5176\u4ED6\u89C6\u9891\u5E94\u7528\u540E\u91CD\u8BD5\u3002","Dropped video frames. Close other video apps and retry."))}finally{m.state!=="closed"&&m.close()}return i(99),c&&await lA(u,c,h,r),r.throwIfAborted(),h.finalize(),{blob:new Blob([p.buffer],{type:"video/mp4"}),sound:!!c}}var pn=t=>document.getElementById(t),cA=()=>new Promise(t=>setTimeout(t,0));function Fv(t,e,n){let i=pn("cinema"),r=pn("footage"),s=pn("moments"),a=pn("saveMovie"),o=pn("playClip"),l=pn("clipSpeed"),c=pn("exportClip"),u=pn("clipInfo"),f=r.getContext("2d",{alpha:!1}),p,h,g,x,m=!0,d=!1,v=!1,_=!1,y=0;function M(){x&&URL.revokeObjectURL(x),x=null,a.hidden=!0,a.removeAttribute("href")}function A(){g?.abort(),cancelAnimationFrame(y),Ur(null),M()}function S(){if(_)return w();v=!v,o.textContent=v?T("\u7EE7\u7EED","Resume"):T("\u6682\u505C","Pause"),v&&Ur(null)}function R(D){pn("watchFull").disabled=d,o.disabled=D||d,l.disabled=pn("restartClip").disabled=d,c.textContent=d?T("\u53D6\u6D88\u5BFC\u51FA","Cancel export"):T("\u5BFC\u51FA MP4","Export MP4");for(let U of s.children)U.disabled=d}async function w(D=!1){A(),g=new AbortController;let{signal:U}=g,{reel:O,dye:H}=p;v=_=!1,d=D,R(!0),o.textContent=T("\u6682\u505C","Pause"),l.textContent=m?T("\u91CD\u70B9\u6162\u653E","Slow highlights"):T("\u5168\u7A0B\u539F\u901F","Real time"),u.textContent=T("\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u2026","Seeking\u2026");let N=h,L=gv(N,m),F=[...N.ids,N.target],Z=null,se=(J,V,re)=>{Q.stepN<N.start||!re||(["crash","bump","graze","hit","ceiling"].includes(V)&&t.explode(re,V==="crash"?140:V==="graze"?21:43),F.includes(re.i)&&Z?.sound(V))},Q=O.restore(se),me=Bh(N,Q),Ue="1080p  /  60 FPS\u3000\xB7\u3000"+(L.length/60).toFixed(1)+T(" \u79D2"," s"),ye=J=>{U.aborted||(Ur(null),d=!1,_=!0,o.textContent=T("\u91CD\u64AD","Replay"),u.textContent=J,R(!1))},le=J=>ye(T("\u672A\u5B8C\u6210\u3000","Failed \xB7 ")+J.message);try{let V=function(qe,k){let Je=L[qe];for(Z=k;Q.stepN<Je.tick;){if(Q.over)throw new Error(T("\u56DE\u653E\u4E0E\u539F\u5C40\u4E0D\u4E00\u81F4","Replay mismatch"));Q.step(1/120,null),me.update(),t.track(Q)}k?.mix(Q,!0),t.render(Q,Math.max(1,Q.stepN-J)/120,2,Q.time,me.direct),J=Q.stepN,vv(f,pn("world"),N,Q,Je,e,H)},Ie=function(qe){if(!U.aborted){if(!v&&!document.hidden){re+=ve===null?0:Math.min(100,qe-ve);let k=Math.min(L.length-1,Math.floor(re*.06));if(k!==xe){try{V(k,tf)}catch(Je){le(Je);return}xe=k}if(k===L.length-1){ye(Ue);return}}ve=qe,y=requestAnimationFrame(Ie)}};for(t.film(!0,D),t.reset(),f.fillStyle="#06101b",f.fillRect(0,0,r.width,r.height);Q.stepN<N.start;){let qe=performance.now()+15;for(;Q.stepN<N.start&&performance.now()<qe;){if(Q.over)throw new Error(T("\u56DE\u653E\u63D0\u524D\u7ED3\u675F","Replay ended early"));Q.step(1/120,null)}u.textContent=T("\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u3000","Seeking ")+Math.round(100*Q.stepN/N.start)+"%",await cA(),U.throwIfAborted()}me.update();let J=Q.stepN;if(D){let qe=Je=>u.textContent=T("\u6B63\u5728\u5BFC\u51FA MP4\u3000","Exporting MP4 ")+Je+"%",k=await Nv(r,L.length,V,qe,U,n());U.throwIfAborted(),a.href=x=URL.createObjectURL(k.blob),a.download="RIFT-"+Q.seed+"-"+lr(N.title).replaceAll(" \xB7 ","-")+"-"+Math.floor(N.start/120)+"s-"+(m?T("\u6162\u653E","slow"):T("\u539F\u901F","real-time"))+".mp4",a.hidden=!1,ye(T("\u5DF2\u751F\u6210 ","Saved ")+(k.blob.size/1048576).toFixed(1)+" MB"+(k.sound?"":T(" \xB7 \u65E0\u58F0"," \xB7 Silent"))),a.click();return}R(!1),u.textContent=Ue;let re=0,ve=null,xe=-1;y=requestAnimationFrame(Ie)}catch(J){le(J)}}function E(D,U,O,H,N){if(!(i.open||!O.length)){p={reel:U,dye:H,fullMatch:N},pn("filmTitle").textContent=N?Yi[D.mode]+T(" \xB7 \u7CBE\u5F69\u56DE\u653E"," \xB7 Highlights"):T("\u7CBE\u5F69\u56DE\u653E","Highlights"),pn("watchFull").hidden=!N,pn("exitCinema").textContent=N?T("\u8FD4\u56DE\u8F66\u5E93","Garage"):T("\u8FD4\u56DE\u7ED3\u7B97","Results"),s.replaceChildren(),pn("matchNo").textContent="#"+D.seed+"\u3000/\u3000"+lc(O.length);for(let L of O){let F=document.createElement("button"),Z=document.createElement("time"),se=document.createElement("strong"),Q=document.createElement("span");Z.textContent=e(L.start/120).slice(0,5)+" \u2013 "+e(Math.ceil(L.end/120)).slice(0,5),se.textContent=lr(L.title),Q.textContent=xv(L,D),F.append(Z,se,Q),F.onclick=()=>{for(let me of s.children)me.setAttribute("aria-pressed",String(me===F));h=L,w()},s.append(F)}i.showModal(),s.firstChild.click()}}o.onclick=S,c.onclick=()=>w(!d),l.onclick=()=>{m=!m,w()},pn("restartClip").onclick=()=>w();function P(){A(),i.close(),t.film(!1),t.reset(),s.replaceChildren(),p=h=null}return i.oncancel=D=>{D.preventDefault(),P()},pn("watchFull").onclick=()=>{let D=p.fullMatch;P(),D()},pn("exitCinema").onclick=P,{open:E,visible:()=>i.open}}var Xl=[[0,T("\u65B0\u661F","Rookie"),"#e1edff"],[10,T("\u9010\u5149\u8005","Chaser"),"#75ffdf"],[30,T("\u7834\u9635\u8005","Breaker"),"#75cdff"],[60,T("\u591C\u884C\u8005","Phantom"),"#ddb0ff"],[120,T("\u6781\u5149\u4E4B\u5DC5","Aurora"),"#ffcf68"]];function ql(t,e){let n=(t.deadAt??e)+t.kills*10,i=0;for(;i+1<Xl.length&&n+1e-6>=Xl[i+1][0];)i++;let[,r,s]=Xl[i],a=Xl[i+1]?.[0],o=Xl[i][0],l=a?Math.max(0,(n-o)/(a-o)):1;return{tier:i,name:r,color:s,progress:l}}function uA(t){return t.mode===1&&t.district&&t.bikes.length===5&&t.over&&!t.assisted&&!t.broadcast&&!t.replay&&!t.classic&&!t.archived&&!t.usedPilot&&t.stepN>0}var Ov=(t,e)=>e.ticks-t.ticks||e.kills-t.kills,hA=t=>Number.isSafeInteger(t?.ticks)&&t.ticks>0&&Number.isSafeInteger(t.seed)&&Number.isInteger(t.kills)&&t.kills>=0&&t.kills<=4;function Bv(t=()=>localStorage){let e=new Map,n=s=>s===2?"rift.breakout.v2.2":"rift.breakout.v1."+s;function i(s){if(e.has(s))return{rows:e.get(s),temporary:!0};let a;try{a=t().getItem(n(s))}catch{return{rows:[],temporary:!0}}let o=[];try{let l=JSON.parse(a);Array.isArray(l)&&(o=l.filter(hA).sort(Ov).slice(0,10))}catch{}return{rows:o,temporary:!1}}function r(s){if(!uA(s))return null;let a=s.district,o={ticks:s.stepN,kills:s.me.kills,seed:s.seed},{rows:l}=i(a),c=!l.length||o.ticks>l[0].ticks,u=[...l,o].sort(Ov).slice(0,10);try{t().setItem(n(a),JSON.stringify(u)),e.delete(a)}catch{e.set(a,u)}return{best:c,rank:u.indexOf(o)+1,record:u[0],temporary:e.has(a)}}return{read:i,submit:r}}var ir=t=>document.getElementById(t),Vv=Bv();function fA(t){let e=document.createElement("canvas");e.width=e.height=160,e.setAttribute("aria-hidden","true");let n=e.getContext("2d");if(n.translate(80,80),n.scale(76/nt,76/nt),n.beginPath(),n.roundRect(-nt,-nt,nt*2,nt*2,Dt),n.fillStyle="#09111f",n.fill(),n.lineWidth=11,n.strokeStyle="#66bddd",n.stroke(),!t.top){n.strokeStyle="#425b95";for(let i=80;i<nt;i+=80)n.beginPath(),n.arc(0,0,i,0,Math.PI*2),n.stroke()}for(let i of t.depths){if(i.cuts){for(let r of i.cuts)n.fillStyle=r.shaft?"#ff6684":"#ffad42",n.fillRect(r.x0,r.z0,r.x1-r.x0,r.z1-r.z0);continue}i.code!=="BASE"&&(n.fillStyle=i.road?"#c1ff63":i.code==="CROWN"?"#c5a1ff":"#59c8b3",n.fillRect(i.x0,i.z0,i.x1-i.x0,i.z1-i.z0))}return e}function Hv(t){let e=ir("challenges"),n=ir("challengeContent"),i=1;function r(a){i=a;let o=Dn.get(a).name;ir("arenaName").textContent=o,ir("track").textContent=T(["\u5355\u5C42","\u53CC\u5C42","\u4E09\u5C42"][Dn.get(a).top],["1 level","2 levels","3 levels"][Dn.get(a).top])+" / "+nt*2+" M"}function s(a){ir("challengeTitle").textContent=ir(a).textContent.trim(),n.replaceChildren();let o=(c,u,f="")=>{let p=document.createElement(c);return p.className=f,p.textContent=u,n.append(p),p},l=(c,u,f)=>{let p=o("button",c,"choice"),h=document.createElement("span");return h.textContent=u,p.append(h),p.onclick=()=>{e.close(),f()},p};if(a==="arenaChoice"){ir("challengeTitle").textContent=T("\u9009\u62E9\u5730\u56FE","Choose arena");for(let[c,u]of Dn){let f=l(u.name,u.description,()=>r(c));f.prepend(fA(u)),f.setAttribute("aria-pressed",c===i)}}else{let p=function(h){for(let v of c.children)v.setAttribute("aria-pressed",Number(v.value)===h);let{rows:g,temporary:x}=Vv.read(h);u.replaceChildren();let m=u.createTHead().insertRow();for(let v of T(["\u540D\u6B21","\u5B58\u6D3B","\u5C01\u9501","\u5BF9\u5C40"],["Rank","Time","KOs","Match"])){let _=document.createElement("th");_.textContent=v,m.append(_)}let d=u.createTBody();if(g.forEach(({ticks:v,kills:_,seed:y},M)=>{let A=d.insertRow();for(let S of[M+1,t(v/120),_,"#"+y])A.insertCell().textContent=S}),!g.length){let v=d.insertRow().insertCell();v.colSpan=4,v.textContent=T("\u6682\u65E0\u6210\u7EE9\uFF0C\u5B8C\u6210\u4E00\u5C40\u5355\u8F66\u7A81\u56F4\u5373\u53EF\u4E0A\u699C\u3002","No scores yet. Finish a Breakout run.")}f.textContent=(x?T("\u672C\u6B21\u6253\u5F00\u671F\u95F4\u6709\u6548\u3002","Session only. "):"")+T("\u4EC5\u8BB0\u5F55\u5168\u7A0B\u624B\u52A8\u7684 1 \u5BF9 4\u3002\u6309\u5B58\u6D3B\u65F6\u95F4\u6392\u540D\uFF0C\u540C\u5206\u65F6\u5C01\u9501\u66F4\u591A\u8005\u4F18\u5148\u3002","Manual 1 vs 4 runs only. Longest survival wins, then most KOs.")};ir("challengeTitle").textContent=T("\u5355\u8F66\u7A81\u56F4 \xB7 \u672C\u673A\u699C","Breakout \xB7 Local Top 10");let c=o("div","","rankTabs"),u=o("table",""),f=o("p","");for(let[h,g]of Dn){let x=document.createElement("button");x.value=h,x.textContent=g.name,x.onclick=()=>p(h),c.append(x)}p(i)}e.showModal(),e.scrollTop=0}for(let a of["arenaChoice","leaderboard"])ir(a).onclick=()=>s(a);return ir("closeChallenges").onclick=()=>e.close(),r(1),{select:r,show:s,panel:e,book:Vv,get district(){return i}}}var Gv=120,aa=1024,nf=64;function dA(t,e,n){var a;if(!n.length)return;let i=t[a=Math.floor(e/aa)]??(t[a]=new Int16Array(aa*4)),r=e%aa*4,s=n.at(-1);i[r]=Math.round(s.x*nf),i[r+1]=Math.round(s.z*nf),i[r+2]=n.length>1?e-Math.round(n.at(-2).age*Gv):0,i[r+3]=n.length}function Wv(t,e,n){let i=Math.floor(e*Gv+1e-6),r=t[Math.floor(i/aa)],s=i%aa*4,a=r?.[s+3]??0;if(a<2)return!1;for(let o=0;o<a;o++)n(r[s]/nf,r[s+1]/nf),i-=r[s+2],r=t[Math.floor(i/aa)],s=i%aa*4;return!0}function Xv(t,e){let n=mv(t,e),i=t.bikes.map(()=>[]),r=t.bikes.map(()=>[]),s=1/30,a=0,o=0;function l(){n.sample();for(let u of t.bikes)dA(r[u.i],t.stepN,u.trail);let c=t.time+1e-6>=a;if(!(!c&&!t.over&&o===t.left)){c&&(a=t.time+s),o=t.left;for(let u of t.bikes){let f=i[u.i];f.at(-1)?.out||!c&&!t.over&&u.alive||f.push({t:t.time,x:u.x,z:u.z,y:u.y,out:!u.alive})}if(i.some(u=>u.length>=12e3)){s*=2;for(let u=0;u<i.length;u++)i[u]=i[u].filter((f,p,h)=>!(p%2)||p===h.length-1)}}}return l(),{sample:l,tracks:i,walls:r,reel:n}}function rf(t,e){let n=0,i=t.length;for(;n<i;){let r=n+i>>1;t[r].t<=e+1e-6?n=r+1:i=r}return n}function Yl(t){return t.alive?iv(t)||T("\u5F85\u547D","Stand by"):T("\u5DF2\u51FA\u5C40","Out")}function qv(t){for(let e=1;e<=t.bikes.length;e++){let n=t.bikes[(t.focus.i+e)%t.bikes.length];if(n.alive){t.focus=n;return}}}function Yv(t,e,n){return t.bikes.filter(i=>i.team!==e.team&&i.killer===e.i&&i.deadAt<=n+1e-6).length}function Zv(t,e,n){let i=t.me,r=!!((t.overview||n)&&!e&&!t.broadcast&&!t.replay&&!t.over&&i.alive);r!==!!t.mapPilot&&(t.mapPilot=r,r&&(t.usedPilot=!0),!(!i.alive||t.over)&&(t.focus=i,i.mistake=i.plan=i.counter=i.boostRequest=null,i.decision=i.escapeUntil=0,t.plannedCount=null,!r&&i.squad.runner===i&&(i.shortcut=null,i.squad.runner=null)))}function Zl(t){if(!t.mapPilot||!t.me.alive)return"";let e=t.me;return(t.squadMode!=="ignore"&&e.squad.some(i=>i!==e&&i.alive)?T("\u961F\u53CB\u6307\u6325","Squad"):T("\u81EA\u52A8\u9A7E\u9A76","Autopilot"))+" \xB7 "+Yl(e)+(e.target?.alive?" \u2192 "+e.target.name:"")}function $v(t,e,n){return e||t.mapPilot?null:n}var ft=t=>document.getElementById(t),sf=t=>String(t.i+1).padStart(2,"0"),Kp=t=>t.name.replace("\u2726 ",""),Yn=(t,e)=>{t.textContent!==e&&(t.textContent=e)},Jv=(t,e)=>{let n=document.createElement("button");return n.textContent=t,n.onclick=()=>{e(),n.blur()},n};function jv(t,e,n){let i=ft("board"),r=ft("plot"),s=r.getContext("2d"),a,o,l,c,u,f,p,h,g,x,m,d,v,_,y=()=>!i.hidden;function M(H){d=d===H?-1:H,v=-1,l&&!a.mapPilot&&d>=0&&a.bikes[d].alive&&(a.directed=!1,a.focus=a.bikes[d]),U()}r.onclick=H=>{let N=r.getBoundingClientRect(),L=Math.min(N.width,N.height),F=(H.clientX-N.left-N.width/2)*1e3/L+500,Z=(H.clientY-N.top-N.height/2)*1e3/L+500,se,Q=Math.max(24,16e3/L);for(let me of m){let Ue=Math.hypot(me.x-F,me.z-Z);Ue<=Q&&(Q=Ue,se=me)}se&&M(se.i)};let A=()=>a.mapPilot&&a.squadMode==="guide";function S(H){c=H,Yn(ft("boardTitle"),l?T("\u5B9E\u65F6\u6218\u672F","Live tactics"):c?T("\u672C\u5C40\u8DEF\u7EBF\u56FE","Tracks"):T("\u5149\u5899\u56DE\u653E","Wall replay")),Yn(ft("entire"),c?T("\u7EC8\u5C40\u5149\u5899","Final walls"):T("\u5168\u7A0B\u8DEF\u7EBF","Full tracks"));let N=a.classic?hp:Un,L=(F,Z)=>"<span><b>"+F+"</b>"+Z+"</span>";ft("legend").innerHTML=l?L("\u2501",T("\u8FD1 3 \u79D2","Last 3 s"))+(A()?"":L("\u2504\u27A4",T("\u9884\u8BA1 2 \u79D2","Next 2 s")))+L("\u25CE",T("\u9009\u4E2D\u76EE\u6807","Target")):(c?L("\u25CB",T("\u8D77\u70B9","Start")):L("\u2501",N+T(" \u79D2\u5149\u5899"," s walls")))+L("\xD7",T("\u51FA\u5C40","Out"))+L("\u25CF",T("\u5F53\u524D\u4F4D\u7F6E","Position"))}function R(){u=!u,!l&&u&&(c&&S(!1),f>=a.time&&(f=0)),U()}ft("boardPause").onclick=R,ft("exitBoard").onclick=E,ft("boardOrder").onclick=()=>{!l||!u||!a.mapPilot||a.mode!==0||a.allies<2||(n(),S(!1),U())},ft("entire").onclick=()=>{u=!1,f=a.time,S(!c),U()},ft("timeline").oninput=H=>{f=+H.target.value,u=!1,c&&S(!1),U()};function w(H,N,L,F){a=H,o=N,l=L,_=document.activeElement,i.hidden=!1;let Z=Math.min(1600,Math.max(800,Math.round(Math.min(innerWidth,innerHeight)*2)));r.width!==Z&&(r.width=r.height=Z),ft("hud").inert=ft("layer").inert=!0,ft("exitBoard").focus(),u=l,d=v=-1,f=a.time,p=-1,x=Q=>Q.team===0?F:Q.dye,S(!1),Yn(ft("boardMode"),Yi[a.mode]+"\u3000/\u3000#"+a.seed),Yn(ft("jobTitle"),l?T("\u5F53\u524D\u5206\u5DE5","Role"):T("\u5B58\u6D3B\u65F6\u95F4","Survival")),Yn(ft("targetTitle"),l?T("\u9501\u5B9A\u76EE\u6807","Target"):T("\u5C01\u9501\u6570","KOs")),ft("scrub").hidden=l,ft("timeline").max=a.time,ft("timeline").step="any",ft("boardMeta").hidden=!l;let se=[[-1,T("\u5168\u573A","All")]];!l&&!a.broadcast&&se.push([-2,T("\u4E2A\u4EBA","Me")]),a.mode!==2&&a.squads.forEach((Q,me)=>se.push([me,a.mode===1?[T("\u72EC\u884C","Solo"),T("\u8FFD\u51FB\u961F","Hunters")][me]:[T("A \u961F","Team A"),T("B \u961F","Team B"),T("C \u961F","Team C"),T("D \u961F","Team D")][me]])),g=se.map(([Q,me])=>{let Ue=Jv(me,()=>{d=Q===-2?0:-1,v=Q<0?-1:Q,U()});if(Q>=0){let ye=document.createElement("i");ye.style.color=x(a.squads[Q][0]),Ue.prepend(ye)}return{id:Q,el:Ue}}),ft("teams").replaceChildren(...g.map(Q=>Q.el)),h=a.bikes.map(Q=>{let me=Jv("",()=>M(Q.i));me.className="rider",me.style.setProperty("--ink",x(Q)),me.innerHTML="<b></b><strong></strong><span></span><em></em>";let[Ue,ye,le,J]=me.children;return Ue.textContent=sf(Q),ye.textContent=Q.name,{el:me,role:le,target:J}}),ft("roster").replaceChildren(...h.map(Q=>Q.el)),ft("roster").scrollTop=0,U()}function E(){y()&&(i.hidden=!0,l&&e(),ft("hud").inert=ft("layer").inert=!1,_?.isConnected&&_.focus(),a=o=_=x=null)}function P(H){y()&&(l?f=a.time:u&&(f=Math.min(a.time,f+H*2),f>=a.time&&(u=!1)),(Math.abs(f-p)>=.08||f!==p&&(!u||a.over))&&U())}function D(H){if(!y())return!1;if(H.code==="Tab"){let N=[...i.querySelectorAll("button,input")].filter(F=>!F.disabled&&!F.closest("[hidden]")),L=N.indexOf(document.activeElement);N[(L+(H.shiftKey?-1:1)+N.length)%N.length].focus()}else{if(H.code==="Enter"&&document.activeElement?.tagName==="BUTTON")return!0;if(H.target===ft("timeline")&&(H.code.startsWith("Arrow")||["Home","End","PageUp","PageDown"].includes(H.code)))return!0;H.repeat||(["Escape","KeyZ","KeyL"].includes(H.code)&&E(),H.code==="KeyQ"&&ft("boardOrder").click(),["Space","KeyP"].includes(H.code)&&R())}return H.preventDefault(),!0}function U(){p=f,Yn(ft("boardTime"),t(f)),Yn(ft("boardPause"),l?u?T("\u6682\u505C","Pause"):T("\u7EE7\u7EED","Resume"):u?T("\u6682\u505C","Pause"):T("\u56DE\u653E \xD72","Play \xD72")),l||(ft("timeline").value=f),Yn(ft("boardMeta"),(u?T("\u5B9E\u65F6","LIVE"):T("\u6682\u505C\u4E2D","HOLD"))+"\u3000/\u3000"+a.left+T(" \u8F86\u5B58\u6D3B"," left"));let H=l&&a.mapPilot&&a.me.alive;ft("boardDrive").hidden=!H,Yn(ft("exitBoard"),H?T("\u63A5\u7BA1\u9A7E\u9A76","Take over"):T("\u5173\u95ED","Close")),H&&(Yn(ft("boardPilot"),Zl(a)),ft("boardOrder").hidden=a.mode!==0||a.allies<2||!a.district,ft("boardOrder").disabled=!u,Yn(ft("boardOrder"),io[a.squadMode]||""));for(let{id:ye,el:le}of g)le.setAttribute("aria-pressed",String(ye===-2?d===0:d<0&&v===ye));d>=0&&l&&!a.bikes[d].alive&&(d=-1);let N=a.bikes[d],L=l&&N?.alive&&N.target?.alive?N.target:H&&us(a),F=ye=>N&&L&&ye.alive&&ye.team===N.team&&ye.target===L&&!(a.squadMode==="ignore"&&(ye===a.me||N===a.me)&&ye!==N),Z=ye=>d>=0?ye===N||F(ye):v<0||ye.team===v;for(let ye of a.bikes){let{el:le,role:J,target:V}=h[ye.i],re=l&&ye.alive&&ye.target?.alive?ye.target:null;le.hidden=v>=0&&ye.team!==v,le.disabled=l&&!ye.alive,le.classList.toggle("linked",!!F(ye)),le.classList.toggle("out",!ye.alive&&(l||f>=ye.deadAt)),le.setAttribute("aria-pressed",String(ye===N)),Yn(J,l?Yl(ye):t(Math.min(f,ye.deadAt??f))),Yn(V,l?re?"\u2192 "+Kp(re):"\u2014":String(Yv(a,ye,f))),le.style.setProperty("--to",re?x(re):"#b2c4d5")}let se=N&&o.tracks[N.i],Q=N?.squad??(v>=0?a.squads[v]:(H?a.me:a.focus)?.squad),me=l&&!(N===a.me&&a.squadMode==="ignore")&&Q?.commander?.plan,Ue=me&&T("","Team ")+"ABCD"[Q[0].team]+T(" \u961F \xB7 "," \xB7 ")+me.tactic;Yn(ft("boardHint"),N?sf(N)+" "+N.name+"\u3000"+(l?N.alive?(me?me.tactic+" \xB7 ":"")+Yl(N)+(N.task?.protect!=null?T(" \xB7 \u63A5\u5E94 "," \xB7 Assist ")+Kp(a.bikes[N.task.protect]):"")+"\u3000"+Math.round(N.y)+" m"+(L?"\u3000\u2192 "+sf(L)+" "+Kp(L)+"\u3000\xB7\u3000"+a.bikes.filter(F).length+T(" \u4EBA\u534F\u540C"," on target"):""):T("\u5DF2\u51FA\u5C40","Out"):(N.deadAt<=f?T("\u5DF2\u51FA\u5C40","Out"):T("\u5B58\u6D3B","Alive"))+T("\u3000\xB7\u3000\u9AD8\u5EA6 "," \xB7 Height ")+se[rf(se,f)-1].y.toFixed(1)+T(" m\u3000\xB7\u3000\u518D\u6B21\u70B9\u51FB\u663E\u793A\u5168\u573A"," m \xB7 Select again to show all")):l?me?Ue+(H?T("\u3000\xB7\u3000\u63A5\u7BA1\u540E\u6062\u590D\u624B\u52A8"," \xB7 Take over to ride"):T("\u3000\xB7\u3000\u70B9\u9009\u8F66\u624B\u67E5\u770B\u914D\u5408"," \xB7 Select a rider for details")):H?T("\u70B9\u9009\u67E5\u770B\u914D\u5408\u4E0E\u76EE\u6807\uFF0C\u63A5\u7BA1\u540E\u56DE\u5230\u81EA\u5DF1\u7684\u8F66","Select a rider to see targets. Take over to ride."):T("\u70B9\u9009\u8F66\u624B\u8DDF\u968F\uFF0C\u7A81\u51FA\u663E\u793A\u5171\u540C\u56F4\u5835\u7684\u961F\u53CB\u4E0E\u76EE\u6807","Select a rider to follow their team and target."):c?T("\u70B9\u9009\u8F66\u624B\u67E5\u770B\u4E2A\u4EBA\u8DEF\u7EBF\uFF0C\u62D6\u52A8\u65F6\u95F4\u8F74\u56DE\u5230\u5149\u5899\u56DE\u653E","Select a rider for their track. Scrub to replay walls."):T("\u62D6\u52A8\u65F6\u95F4\u8F74\u67E5\u770B\u5F53\u65F6\u7684\u5149\u5899\uFF0C\u8F66\u624B\u51FA\u5C40\u540E\u5899\u6BB5\u4ECD\u4F1A\u9010\u6BB5\u6D88\u5931","Scrub to view walls. They fade even after a rider is out.")),O(Z,L)}function O(H,N){let L=s,F=444/(a.district?nt:156),Z=le=>500+le*F;L.setTransform(r.width/1e3,0,0,r.height/1e3,0,0),L.clearRect(0,0,1e3,1e3),L.lineJoin=L.lineCap="round",L.beginPath(),L.roundRect(56,56,888,888,a.district?Dt*F:0),L.fillStyle="#081727",L.fill(),L.strokeStyle="#6999b4",L.lineWidth=2,L.stroke(),L.save(),L.clip(),L.lineWidth=1,L.strokeStyle="#213449";for(let le=1;le<16;le++){let J=56+le*55.5;L.beginPath(),L.moveTo(J,56),L.lineTo(J,944),L.moveTo(56,J),L.lineTo(944,J),L.stroke()}for(let le of a.district?a.layout.depths:En){if(le.cuts){for(let re of le.cuts)L.fillStyle=re.shaft?"#ff648b99":"#ffb54d50",L.fillRect(Z(re.x0),Z(re.z0),(re.x1-re.x0)*F,(re.z1-re.z0)*F);continue}if(le.code==="BASE")continue;let J=le.axis||le.road?"#c5ed76":Math.max(le.h,le.end)>20?"#b497ff":"#55eaca";L.fillStyle=J+"12",L.strokeStyle=J+"42";let V=[Z(le.x0),Z(le.z0),(le.x1-le.x0)*F,(le.z1-le.z0)*F];L.fillRect(...V),L.strokeRect(...V)}L.restore();function se(le,J,V,re,ve,xe=[]){if(!(V-J<2)){L.setLineDash(xe),L.strokeStyle=re,L.lineWidth=ve,L.beginPath();for(let Ie=J;Ie<V;Ie++){let qe=le[Ie];L.lineTo(Z(qe.x),Z(qe.z))}L.stroke(),L.setLineDash([])}}function Q(le,J,V,re,ve){L.strokeStyle=re,L.lineWidth=ve,L.beginPath(),L.arc(le,J,V,0,Math.PI*2),L.stroke()}function me(le,J){L.lineTo(Z(le),Z(J))}let Ue=[];for(let le of a.bikes){let J=o.tracks[le.i],V=rf(J,f);if(!V)continue;let re=H(le),ve=x(le),xe=l?le:J[V-1];if(!re&&!l||l&&!le.alive)continue;let Ie=d===le.i||(!l||a.mapPilot)&&!a.broadcast&&d<0&&le.i===0;if(l||c)L.globalAlpha=re?Ie?1:l?.6:.72:.11,c&&Q(Z(J[0].x),Z(J[0].z),7,ve,3),se(J,l?rf(J,f-3):0,V,ve,Ie?5:3);else if(L.beginPath(),Wv(o.walls[le.i],f,me))L.strokeStyle=ve,L.globalAlpha=.2,L.lineWidth=Ie?10:7,L.stroke(),L.globalAlpha=Ie?1:.9,L.lineWidth=Ie?5:3.5,L.stroke();else if(xe.out&&d!==le.i&&f-xe.t>1)continue;if(l&&(re||le===N)&&!A()){let qe=wh(le,a);if(L.globalAlpha=re?1:.65,se(qe,0,qe.length,ve,Ie?5:3.7,[9,8]),qe.length>1){let k=qe.at(-1),Je=qe.at(-2);L.save(),L.translate(Z(k.x),Z(k.z)),L.rotate(Math.atan2(k.z-Je.z,k.x-Je.x)),L.fillStyle=ve,L.beginPath(),L.moveTo(4,0),L.lineTo(-11,-7),L.lineTo(-9,0),L.lineTo(-11,7),L.fill(),L.restore()}}L.globalAlpha=1,Ue.push({i:le.i,x:Z(xe.x),z:Z(xe.z),color:ve,active:re||le===N,out:!l&&xe.out})}if(N){let le=N===us(a);Q(Z(N.x),Z(N.z),le?22:17,le?"#52fff2":"#ffe990",le?5:3)}m=[...Ue];let ye=[];for(let le of Ue){let{x:J,z:V,color:re,i:ve}=le;if(L.globalAlpha=le.active?1:.27,L.fillStyle=re,L.strokeStyle="#08121c",L.lineWidth=2.5,L.beginPath(),le.out?(L.moveTo(J-7,V-7),L.lineTo(J+7,V+7),L.moveTo(J-7,V+7),L.lineTo(J+7,V-7),L.strokeStyle=re,L.lineWidth=4):(L.arc(J,V,7,0,Math.PI*2),L.fill()),L.stroke(),!le.active)continue;let xe,Ie;for(let qe=0;qe<48;qe++){let k=qe*2.4-.8,Je=32+Math.floor(qe/8)*28;if(xe=ie(J+Math.cos(k)*Je,24,976),Ie=ie(V+Math.sin(k)*Je,20,980),ye.every(Ve=>Math.abs(Ve.x-xe)>46||Math.abs(Ve.z-Ie)>33)&&Ue.every(Ve=>Math.abs(Ve.x-xe)>28||Math.abs(Ve.z-Ie)>22))break}ye.push({x:xe,z:Ie,i:ve}),L.strokeStyle=re,L.lineWidth=1.5,L.beginPath(),L.moveTo(J,V),L.lineTo(xe,Ie),L.stroke(),L.fillStyle=d===ve?re:"#051221",L.beginPath(),L.roundRect(xe-20,Ie-14,40,28,5),L.fill(),L.stroke(),L.fillStyle=d===ve?"#051221":re,L.font="bold 21px Menlo,monospace",L.textAlign="center",L.textBaseline="middle",L.fillText(sf(a.bikes[ve]),xe,Ie+1)}m.push(...ye),L.globalAlpha=1}return{open:w,close:E,visible:y,tick:P,key:D,paused:()=>y()&&l&&!u}}var Kv=globalThis.riftData["best-team"];var Qv=globalThis.riftData["best-hunt"];var ey=globalThis.riftData["best-solo"];var af=globalThis.riftData["team-3"];var Qp=[[0,0,2],[19,0,1],[31,1,2],[39,1,1],[43.6,6,1],[48,3,2],[54,3,1,T("ONYX \u7D27\u8FFD YUKI","ONYX closes on YUKI")],[55.6,0,1,T("APEX \u4ECE\u4FA7\u9762\u5207\u5165","APEX cuts in from the side")],[57.5,0,.5,T("\u4E24\u7FFC\u5939\u51FB\u3000\xB7\u3000APEX \u8D34\u9632\uFF0CONYX \u6A2A\u5207","Pincer \xB7 APEX shadows, ONYX cuts across")],[60.5,0,1],[66.4,0,1,T("ONYX \u62A2\u5230\u524D\u65B9","ONYX pulls ahead")],[68.85,0,.5,T("YUKI \u8D77\u8DF3\u7A81\u56F4","YUKI jumps clear")],[69.5,0,.25,T("ONYX \u8D77\u8DF3\u622A\u51FB","ONYX jumps to intercept")],[70.4,3,1],[72,3,4],[89,10,4],[108,10,1],[114,4,2],[121,4,1],[124.65,8,4],[151,1,2],[158,1,4],[180,10,4],[201,10,1],[207.5,8,4],[232,8,1,T("\u4E8C\u5BF9\u4E00\u3000\xB7\u3000ARC \u4E0E ECHO \u8FFD\u51FB RAI","Two on one \xB7 ARC and ECHO chase RAI")],[239.5,8,.5,T("ARC \u6A2A\u5207\u5C01\u8DEF","ARC cuts off the escape")]];function ty(t){let e=Qp.length-1;for(;e&&t<Qp[e][0];)e--;return Qp[e]}function ny(t,e){let n=t.time,i=n>=56.75&&n<61,r=n>=66.4&&n<70.4;if(!i&&!r)return;let[s,,,a,,o]=t.bikes,l=new te().copy(s.p).add(a.p).add(o.p).multiplyScalar(1/3);l.y+=1.15;let c=ie((n-67.7)/1.1,0,1),u=c*c*(3-2*c),f=i?new te(-10,23,16):new te(-27+u*10,18-u*7,-6);e.up.set(0,1,0),e.position.copy(l).add(f),e.lookAt(l);let p=e.quaternion.clone().invert(),h=Math.tan(Math.PI/6),g=0;for(let x of[s,a,o]){let m=x.p.clone().sub(e.position).applyQuaternion(p),d=Math.max((Math.abs(m.x)+2.5)/e.aspect,Math.abs(m.y)+2.5);g=Math.max(g,m.z+d/(.8*h))}e.position.addScaledVector(f.normalize(),g),e.fov=60}var _o=[Kv,Qv,ey],of=["team","hunt","solo"],em=af;function tm(t,e){let n=t===af||_o.includes(t),i=lo(!0,e,t.seed,t.mode??0,1,n);return i.broadcast=!0,i.me.name="APEX",i.replay=yh(t),i}function iy(t,e){if(e===af)return{jump:6480,at:()=>ty(t.time),lens:f=>ny(t,f),update:()=>{}};let n=e.clips,i=e.results.map(([f,p],h)=>({attacker:f,tick:p,victim:h})).filter(f=>f.tick>0).sort((f,p)=>f.tick-p.tick),r=e.results.findIndex(([,f])=>f===0),s,a,o=-1;function l(){return n.find(f=>t.stepN>=f.start&&t.stepN<=f.end)}function c(){let f=l();if(f){let v=f.marks.some(y=>y.at-t.stepN<=132&&y.at-t.stepN>=-48)||f.chain&&Math.abs(t.stepN-f.first)<125,_=[f.target,...f.ids].find(y=>t.bikes[y].alive)??t.focus.i;return[f.start/120,_,v?.5:1,Cp(f,t.stepN)]}let p=i.find(v=>v.tick>=t.stepN),h=p?p.tick-t.stepN:1/0,g=p&&h<600,x=t.mode===1?0:r,m=g?p.victim:x,d=h<100?.5:g?1:h<1440?2:4;return[t.time,t.bikes[m]?.alive?m:t.focus.i,d]}function u(){let f=l();(f!==s||t.stepN-o>1)&&(s=f,a=f?Bh(f,t):null),o=t.stepN,a?.update(!1)}return{cutaway:!0,jump:n[0].start,at:c,update:u,get lens(){return a?.direct}}}var ry=globalThis.riftData.road;var sy=globalThis.riftData.mid;var ay=globalThis.riftData.far;var oy=globalThis.riftData.distant;var ly=globalThis.riftData.strix;var Bn=t=>new it(t).convertLinearToSRGB(),nm={value:0},im={value:-2e3},rm={value:2e3},sm={value:0},pA={value:new te(.93,.158,-.52).normalize()},lf={value:new te},Fi={value:Bn(Ar[0])},cf={value:0},cy=`
varying vec3 wp,vn;varying vec2 st;
uniform vec3 sun,player,paint;
uniform float time,night,cutY,filmY;
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
vec3 mist(vec3 c){
 vec3 d=wp-cameraPosition;float l=length(d);float h=pow(max(0.,dot(normalize(d),sun)),5.);
 vec3 fog=mix(vec3(.33,.51,.64),vec3(1.,.61,.39),h);
 fog=mix(fog,vec3(.068,.147,.258),night);return mix(c,fog,1.-exp(-.00195*max(0.,l-26.)-.017*max(0.,-wp.y-6.))); }
`;function oi(t,e={},n={},i="",r=""){return new gn({uniforms:{time:sm,night:nm,cutY:im,filmY:rm,sun:pA,player:lf,paint:Fi,...n},vertexShader:cy+r+"void main(){wp=(modelMatrix*vec4(position,1)).xyz;vn=mat3(modelMatrix)*normal;st=uv;"+i+"gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:cy+r.replace(/attribute [^;]+;/g,"")+t.replace(/void main\(\)\s*\{/,"void main(){if(wp.y<cutY)discard;"),...e})}function Rn(t,e,n){let i=new Qt(e,n);return t.add(i),i}function fy(t){let e=Rn(t,new ul(1600,48,32),oi(`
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
 `,{side:xn,depthWrite:!1}));return e.renderOrder=-10,e}var uy=2,On=()=>(uy=Math.imul(uy,1664525)+1013904223>>>0)/4294967296,tn=class{constructor(){Lo(this,"p",[]);Lo(this,"c",[]);Lo(this,"uv",[]);Lo(this,"idx",[])}quad(e,n,i,r,s,a=1,o=1){let l=this.p.length/3,c=typeof s=="string"?Bn(s):s;for(let u of[e,n,i,r])this.p.push(u.x,u.y,u.z),this.c.push(c.r,c.g,c.b);this.uv.push(0,0,a,0,a,o,0,o),this.idx.push(l,l+1,l+2,l,l+2,l+3)}box(e,n,i,r,s,a){let o=n.clone().sub(e).normalize(),l=a?a.clone():o.clone().cross(Math.abs(o.y)>.999?new te(0,0,1):new te(0,1,0)).normalize(),c=l.clone().cross(o).normalize(),u=[e,n].flatMap(f=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([p,h])=>f.clone().addScaledVector(l,p*i*.5).addScaledVector(c,h*r*.5)));for(let f=0;f<4;f++){let p=(f+1)%4;this.quad(u[f],u[p],u[p+4],u[f+4],s)}this.quad(u[0],u[1],u[2],u[3],s),this.quad(u[7],u[6],u[5],u[4],s)}build(e,n="gl_FragColor=vec4(mist(vCol),1.);"){let i=new Vt;for(let[r,s,a]of[["position",this.p,3],["uv",this.uv,2],["aCol",this.c,3]])i.setAttribute(r,new bt(s,a));return i.setIndex(this.idx),i.computeVertexNormals(),Rn(e,i,oi("void main(){"+n+"}",{side:qt},{},"vCol=aCol;","attribute vec3 aCol;varying vec3 vCol;"))}},oa="#58e9ff",Mo="#ff5629",dy="#ddffff",la="#101928",am="#233347";function py(t){let e=new tn,n=new tn;function i(r,s,a,o,l,c){let u=l+120,f=Bn(["#091629","#172439","#1c3249","#0d1928","#121a2d"][c]),p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([h,g])=>new te(r+h*a*.5,l,s+g*o*.5));for(let h=0;h<4;h++){let g=p[h],x=p[(h+1)%4],m=d=>new te(d.x,-120,d.z);e.quad(m(g),m(x),x,g,f.clone().multiplyScalar(h%2?.76:1.13),h%2?o:a,u)}if(n.quad(...p,am),a>12&&l>5){let h=On()<.56?Mo:oa,g=(d,v)=>p[d].clone().add(new te(0,v,0));if(On()<.68)for(let d of[0,2])n.box(g(d,-u*.5),g(d,-3),.54,.48,h);n.box(g(2,-1),g(3,-1),.26,.5,dy);let x=new te(r,l,s),m=x.clone();m.y+=On()*35+6,n.box(x,m,.72,.72,la),n.box(m,m.clone().add(new te(0,1.6,0)),1,1,Mo)}}for(let r=0;r<1e3;r++){let s=On()*2160-1080,a=On()*2160-1080,o=On()*38+13,l=On()*35+13;if(Math.abs(s)<nt+46&&Math.abs(a)<nt+46)continue;let c=8+Math.pow(On(),3)*223;s>0&&a<0&&Math.abs(a/s+.55)<.235&&(c=Math.min(48,c*.22));let u=Math.floor(On()*5);i(s,a,o,l,c,u),c>60&&i(s+.09*o,a,o*.67,l*.82,c+On()*39,u)}for(let r=0;r<650;r++)i(1500*On()-750,1500*On()-750,17+On()*30,22+On()*24,-28-On()*64,0);e.build(t,`
  vec2 p=st*vec2(.57,.84);vec2 id=floor(p);float n=hash(id);vec2 f=fract(p);
  float col=hash(vec2(id.x,13.));float panel=hash(floor(p/vec2(3.,16.)));
  float win=step(.24,f.y)*step(.26,f.x)*step(.67,n)*step(.46,panel);
  vec3 c=vCol*(.65+.5*col+step(.84,f.y)*.25+panel*.4)+vec3(.018,.04,.055)*step(.94,f.x);
  c+=mix(vec3(.21,.66,.9),vec3(1.,.55,.29),step(.74,panel))*win*col;
  c+=vec3(.27,.53,.74)*step(.985,col)*step(.49,panel);
  c+=.34*vec3(1.,.41,.2)*pow(max(0.,dot(normalize(wp-cameraPosition),sun)),14.)*col;
  gl_FragColor=vec4(mist(c),1.);`);for(let r=0;r<5;r++){let s=727+r*51;for(let a=0;a<128;a++){let o=(l,c,u)=>new te((s+c)*Math.cos(gi*l/128),92+r*14+Math.sin(l*gi/128+r)*68+u,(s+c)*Math.sin(gi*l/128));n.box(o(a,0,0),o(a+1,0,0),11,3.8,la),n.box(o(a,-5.7,1),o(a+1,-5.7,1),.6,.9,r%2?oa:Mo),a%8||n.box(o(a,0,-200),o(a,0,-2),5,7,la)}}n.build(t)}var mA=`
float stripe(float x,float w){float f=max(fwidth(x)*.68,.0002);return 1.-smoothstep(w-f,w+f,abs(x));}
float grid(float x,float scale,float width){return stripe((fract(x/scale+.5)-.5)*scale,width);}
`;function gA(t,e){let n=e===0,i=n?54:nt*2,r=new Qn(i,i).rotateX(-Math.PI/2),s={value:null},a={value:new Ze},o=oi(mA+`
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
 `,{side:qt},{reflection:s,size:a});return{obj:Rn(t,r,o),rt:s,res:a}}var xA={Groove:["#04070b",.025],Ceramic:["#f5f2e9",.44],Livery:["#f42",.38],Carbon:["#161e2d",.29],Rubber:["#141622",.08],Titanium:["#53606c",.66],Alloy:["#bdc9cd",.65],Leather:["#333746",.13],Glass:["#0e2036",.81],Visor:["#fa4516",.97],Arc:["#ff5016",-1],Beam:["#cfffff",-1],Core:["#fff0ae",-1],Tail:["#ff2411",-1]},So={};function hy(t){if(So[t])return So[t];let e=[ay,sy,ry,ly,oy][t],n=new Vt,i=0,r=Object.entries(e).map(([l,c])=>{let[u,f]=l.split("_"),[p,h]=xA[u],g=Bn(p),x=c instanceof Int16Array?c:new Int16Array(Uint8Array.from(atob(c),m=>m.charCodeAt(0)).buffer);return i+=x.length/6,[x,[g.r,g.g,g.b,h,+(u==="Livery"||u==="Arc"||u==="Visor"),+(u==="Tail"),f==="front"?1:f==="rear"?-1:0]]}),s=new Float32Array(i*13),a=0;for(let[l,c]of r)for(let u=0;u<l.length;u+=6){for(let f=0;f<6;f++)s[a++]=l[u+f]/12e3;for(let f=0;f<7;f++)s[a++]=c[f]}let o=new Fa(s,13);for(let[l,c]of["position","normal","aCol","props","wheel"].entries())n.setAttribute(c,new Ps(o,l===4?1:3,l*3));return n.boundingSphere=new pi(new te(0,1,0),2.52),So[t]=n,n}function om(t,e){let n=new mn;t.add(n);let i=e?{value:Bn(Ar[e])}:Fi,r=oi(`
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
 `,{},{livery:i,spill:{value:new it(0)},source:{value:new te},brake:e?{value:0}:cf,distanceRolled:{value:0}},`
 vec3 pos=position,n=normal;
 loc=pos;vCol=aCol;fp=props;
 if(abs(wheel)>.5){
   vec2 axle=wheel>0.?vec2(.586,-1.24):vec2(.655,1.22);
   float a=-distanceRolled/axle.x;
   mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
   pos.yz=rot*(pos.yz-axle)+axle;n.yz=rot*n.yz;
 }
 wp=(modelMatrix*vec4(pos,1)).xyz;vn=mat3(modelMatrix)*n;
 `,"uniform float distanceRolled;attribute float wheel;attribute vec3 aCol;attribute vec3 props;varying vec3 vCol,fp,loc;"),s=Rn(n,hy(e?0:3),r);s.userData.lod=l=>{s.geometry=hy(l)};let a=Rn(n,new Qn(3.2,5.3).rotateX(-Math.PI/2),oi("void main(){float a=length((st-.5)*2.);gl_FragColor=vec4(.001,.003,.012,.94*(1.-smoothstep(.31,1.,a)));}",{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));a.position.y=.036;let o=[];if(!So.glow){let l=document.createElement("canvas");l.width=l.height=128;let c=l.getContext("2d"),u=c.createRadialGradient(64,64,0,64,64,64);for(let[f,p]of[[0,1],[.06,.68],[.18,.27],[.5,.064],[1,0]])u.addColorStop(f,"rgba(255,255,255,"+p+")");c.fillStyle=u,c.fillRect(0,0,128,128),So.glow=new _r(l)}for(let l of[-1,1]){let c=new es(new yr({map:So.glow,color:16721928,depthWrite:!1,transparent:!0,blending:ti}));c.position.set(l*.265,1.495,1.85),c.scale.set(1.52,.68,1),s.add(c),o.push(c)}return{group:n,body:s,shadow:a,lights:o}}function ds(t,e,n,i,r,s,a="#ff5524"){let o=document.createElement("canvas");o.width=1024,o.height=128;let l=o.getContext("2d");l.fillStyle="#080e1a",l.fillRect(0,0,1024,128),l.font="italic 1000 88px Arial",l.textAlign="center",l.fillStyle="#f9ffff",l.fillText(n,512,96,675);for(let p of[-1,1])for(let h=0;h<4;h++)l.fillStyle=h===3?"white":a,l.setTransform(1,0,-.35,1,51,0),l.fillRect(p<0?h*32:856+h*32,0,18,128);let c=new _r(o);c.colorSpace=on,c.anisotropy=4;let u=Rn(t,new Qn(i,r),new vr({map:c,side:Ri}));u.position.copy(ah(e,0,s)),u.quaternion.setFromRotationMatrix(new kt().makeBasis(e.r,e.u,e.f.clone().negate()));let f=u.clone();f.rotateY(Math.PI),t.add(f)}function my(t){let e=new tn,n=new tn,i=new tn;for(let r=0;r<4;r++){let s=r*gi/4,a=new te(Math.sin(s),0,-Math.cos(s)),o=new te(Math.cos(s),0,Math.sin(s)),l=new te(0,1,0),c={p:a.clone().multiplyScalar(156),f:a,r:o,u:l},u=(f,p,h=0)=>ah(c,f,p,h);for(let f=0;f<3;f++){let p=8+14*f,h=1+7*f;n.quad(u(-156-p,h,p),u(156+p,h,p),u(168+p,h+6,p+12),u(-168-p,h+6,p+12),"#20315a",130+f*24,9),e.box(u(-156-p,h,p),u(156+p,h,p),1,1.3,la),e.box(u(-156-p,h+.68,p),u(156+p,h+.68,p),.7,.32,f%2?"#8766ff":oa)}for(let f=-8;f<=8;f++){let p=f*15,h=33+10*Math.cos(f*.76),g=f%4?"#9b69f5":dy;e.box(u(p,16,45),u(p*.93,h,38),3.7,2.4,la),e.box(u(p,16,43),u(p*.93,h,36),1.2,.7,g),f%2===0&&e.box(u(p*.93,h,38),u(p*.156,h+2,29),3.4,.74,oa)}i.quad(u(-156,.08),u(156,.08),u(156,5.6),u(-156,5.6),oa,312,5.6)}n.build(t,`
  vec2 q=st*vec2(2.,2.);
  float n=hash(floor(q));
  float point=1.-smoothstep(.07,.38,length(fract(q)-.5));
  vec3 c=mix(vec3(.39,.75,.98),vec3(1.,.51,.34),step(.74,n));
  gl_FragColor=vec4(mist(vCol*.41+c*step(.38,n)*point*(.75+.3*sin(time*4.+n*20.))),1.);`),i.build(t,`
  float k=fract((st.x-st.y*.5)*.24+time*.4);
  vec3 c=mix(vec3(.07,.14,.27),vec3(.21,.5,.75),step(.94,k)*.62+exp(-st.y));
  gl_FragColor=vec4(mist(c),1.);`);for(let r=0;r<4;r++){let s=r*gi/4,a=new te(Math.sin(s),0,-Math.cos(s)),o=new te(Math.cos(s),0,Math.sin(s)),l=new te(0,1,0),c={p:a.clone().multiplyScalar(156),f:a,r:o,u:l},u=(f,p,h=0)=>ah(c,f,p,h);for(let f of[0,2.8,5.6])e.box(u(-156,f),u(156,f),.3,.14,f===0?Mo:oa);for(let f=-156;f<=156;f+=8)e.box(u(f,0,.7),u(f,6,.7),.74,1,la),e.box(u(f,.1),u(f,5.6),.23,.23,Mo),f%32===0&&e.box(u(f,0,2.1),u(f,18,4),2,3,am);ds(t,c,T("\u5206\u533A    /    0","ZONE    /    0")+(r+1),32,4,10)}e.build(t)}function gy(t){let e=gA(t,0),n=new tn;for(let i of[-1,1])n.box(new te(12,.25,i*16),new te(12,.25,-i*16),.32,.3,la),n.box(new te(11.9,.45,i*16),new te(11.9,.45,-i*16),.18,.06,oa);for(let i=-24;i<=24;i+=3)n.box(new te(12,0,i),new te(12,.62,i),.38,.21,am),n.box(new te(12,.58,i),new te(12,.69,i),.38,.21,Mo);return n.build(t),e}var vA=`
float band(float x,float r){
  float aa=clamp(fwidth(x)*.63,.002,.22);
  return 1.-smoothstep(r-aa,r+aa,abs(x));
}
float repeatBand(float x,float span,float r){
  return band((fract(x/span+.5)-.5)*span,r);
}
void main(){
  float s=st.x*(3520./${Gn.toFixed(5)}),h=st.y;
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
}`,yA=t=>{let e=t*3520/Gn,n=(.5+.5*Math.cos(2*Math.PI*(e-772.5)/880))**3;return"#"+new it("#4ff1ff").lerp(new it("#ac80ff"),n).getHexString()};function xy(t){let e=[],n=[],i=[],r=[];for(let v=0;v<4;v++){for(let _=0;_<118;_++)r.push(v*Tn+_*2*_t/118);for(let _=0;_<144;_++)r.push(v*Tn+2*_t+_*Ja/144)}r.push(Gn);let s=Array.from({length:17},(v,_)=>_*Vs/16);s.push(Vs+oh-wt);let a=s.length;for(let v=0;v<r.length;v++)for(let _=0;_<a;_++){let y=Sg(r[v],s[_]);e.push(y.x,y.y,y.z),n.push(r[v],s[_]);let M=v*a+_;v&&_&&i.push(M-a-1,M-a,M-1,M-1,M-a,M)}let o=new Vt;o.setAttribute("position",new bt(e,3)),o.setAttribute("uv",new bt(n,2)),o.setIndex(i),o.computeVertexNormals();let l=o.getAttribute("normal"),c=(r.length-1)*a;for(let v=0;v<a;v++){let _=new te().fromBufferAttribute(l,v).add(new te().fromBufferAttribute(l,c+v));_.normalize(),l.setXYZ(v,_.x,_.y,_.z),l.setXYZ(c+v,_.x,_.y,_.z)}Rn(t,o,oi(vA,{side:qt}));let u=new tn,f=new tn,p=new tn,h=(v,_,y=0)=>{let M=Ot(v);return new te(M.x-M.dx*y,_,M.z-M.dz*y)},g="#0b192c",x="#4ff1ff",m="#ff6630",d="#bffaff";for(let v=0;v<384;v++){let _=v*Gn/384,y=(v+1)*Gn/384,M=yA((_+y)/2);u.box(h(_,20.36,1),h(y,20.36,1),2.1,.79,g),f.box(h(_,20.13),h(y,20.13),.18,.19,M);for(let A=0;A<2;A++){let S=3+A*11,R=20.1+A*6;p.quad(h(_,R,S),h(y,R,S),h(y,R+5,S+10),h(_,R+5,S+10),M,7,5),u.quad(h(_,R+5,S+10),h(y,R+5,S+10),h(y,R+6,S+10),h(_,R+6,S+10),g),f.box(h(_,R+5.25,S+10),h(y,R+5.25,S+10),.3,.23,v%8===0?d:M)}if(v%4===0&&(u.box(h(_,20,2),h(_,32.4,24),1.2,.53,g),f.box(h(_,20.5,2),h(_,32.9,24),.2,.14,v%16?M:m)),v%16===0){u.box(h(_,29,25),h(_,39,14),1.9,1.3,g),u.box(h(_-11,39,14),h(_+11,39,14),2.6,.89,g);for(let A=-2;A<3;A++)f.box(h(_-1.7+A*4,38.52,13),h(_+1.7+A*4,38.52,13),.53,.39,d)}}for(let v=0;v<4;v++){let _=v*Tn+2*_t+Ja*.5,y=Ot(_);ds(t,{p:h(_,0,8),u:new te(0,1,0),r:new te(y.dz,0,-y.dx),f:new te(-y.dx,0,-y.dz)},T("\u5F2F\u9053   /   0","ARC   /   0")+(v+1),32,4,26.8,v%2?m:x)}u.build(t),f.build(t,"gl_FragColor=vec4(mist(vCol*1.4),1.);"),p.build(t,`
   vec2 tile=st*vec2(1.7,1.5);
   float n=hash(floor(tile)+floor(wp.xz*.08));
   float dots=step(.49,n)*(1.-smoothstep(.26,.42,length(fract(tile)-.5)));
   vec3 tint=mix(vCol,vec3(1.,.38,.14),step(.8,n));
   gl_FragColor=vec4(mist(vec3(.016,.04,.081)+tint*dots*(.5+.25*sin(time*2.+n*28.))),1.);
 `)}var ps=156;var _A="#1b3555",vy="#82faff";var MA="#ff9f3c";function yy(t){let e=new tn,n=new tn;for(let i=0;i<4;i++){let r=i*Math.PI/2,s=Math.cos(r),a=Math.sin(r),o=(l,c,u=0)=>new te(s*(ps+u)+a*l,c,a*(ps+u)-s*l);e.quad(o(-ps,0,-.1),o(ps,0,-.1),o(ps,13,-.1),o(-ps,13,-.1),_A,312,13);for(let l of[.1,1.15,8.5,12.85])n.box(o(-ps,l,-.14),o(ps,l,-.14),.12,.14,l===8.5?vy:MA);for(let l=-144;l<=144;l+=12)n.box(o(l,11.86,-.15),o(l+5.9,11.86,-.15),.13,.14,vy)}e.build(t,`
   vec2 f=abs(fract(st*vec2(.16667,.5))-.5);
   vec3 c=vec3(.017,.041,.087)+vCol*(.12+step(.48,max(f.x,f.y))*.55);
   float y=abs(st.y-5.);float stripes=step(.73,fract((st.x-y*.86)/6.0))*step(y,2.4);
   float energy=exp(-abs(fract(st.x*.024-time*.6)-.5)*7.);
   c+=vec3(.16,.88,.97)*stripes*(.28+energy*.68);
   c+=vec3(1.,.32,.04)*step(.84,fract(st.x*.62+st.y*.62))*step(9.2,st.y)*step(st.y,10.);
   c+=vec3(.16,.74,.92)*.26*exp(-abs(st.y-1.6));
   gl_FragColor=vec4(mist(c),1.);`),n.build(t,"gl_FragColor=vec4(mist(vCol*1.35),1.);")}function _y(t){let e=[],n=new te(0,0,1),i=0,r=new Qn(2,2);for(let s=0;s<14;s++){let a=new gn({transparent:!0,blending:ti,side:qt,depthWrite:!1,uniforms:{phase:{value:0},ink:{value:new it}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform vec3 ink;uniform float phase;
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
    }`}),o=new Qt(r,a);o.renderOrder=10,o.visible=!1,o.frustumCulled=!1,t.add(o),e.push(o)}return{fire(s,a,o){if(!s.spark)return;let l=e[i++%e.length],c=s.impactDir||s.r;l.position.copy(s.spark).addScaledVector(c,.075),l.quaternion.setFromUnitVectors(n,c),l.scale.setScalar(a>80?6.2:a>=30?3.7:1.55),l.duration=a>80?.57:a>=30?.37:.25,l.visible=!0,l.material.uniforms.phase.value=.001,l.material.uniforms.ink.value.copy(o)},update(s){for(let a of e)if(a.visible){let o=a.material.uniforms.phase;o.value+=s/a.duration,o.value>=1&&(a.visible=!1)}},reset(){for(let s of e)s.visible=!1}}}function My(t){let e=document.createElement("canvas");e.width=128,e.height=64;let n=e.getContext("2d");n.shadowColor="#ff9633",n.shadowBlur=6,n.fillStyle="#ffdc78";for(let a of[0,1])n.beginPath(),n.moveTo(29,9+16*a),n.lineTo(64,21+16*a),n.lineTo(99,9+16*a),n.lineTo(99,20+16*a),n.lineTo(64,34+16*a),n.lineTo(29,20+16*a),n.fill();let i=new _r(e);i.colorSpace=on;let r=Array.from({length:3},()=>{let a=new es(new yr({map:i,depthWrite:!1,transparent:!0}));return a.visible=!1,t.add(a),a.renderOrder=6,a}),s=["#ffffff","#c4ff63","#52fff2"].map(a=>{let o=document.createElement("canvas");o.width=o.height=96;let l=o.getContext("2d");l.lineWidth=7,l.lineJoin="round",l.strokeStyle="#071529",l.fillStyle=a,l.beginPath(),l.moveTo(11,14),l.lineTo(85,14),l.lineTo(48,77),l.closePath(),l.stroke(),l.fill();let c=new _r(o);c.colorSpace=on;let u=new es(new yr({map:c,transparent:!0,depthWrite:!1,depthTest:!1}));return u.renderOrder=18,t.add(u),u});return a=>{let o=us(a),l=s[2];if(l.visible=!!o,o){let u=a.overview?c(a.eyeHeight||86):Math.max(1.3,o.p.distanceTo(a.me.p)*.038);l.scale.setScalar(u),l.position.copy(o.p),a.overview?l.position.z-=u:l.position.y+=2.8+u*.65}for(let u=0;u<2;u++){let f=s[u],p=u?a.focus.squad?.runner:a.focus;if(f.visible=!!(a.overview&&p?.alive&&(!u||p!==a.focus&&p.shortcut)),!f.visible)continue;let h=c(a.eyeHeight||86);f.scale.setScalar(h),f.position.copy(p.p),f.position.y+=1,f.position.z-=h*.94}function c(u){return Math.max(2.4,Math.min(18,u*.036))}for(let u=0;u<r.length;u++){let f=r[u],p=a.elites?.[u];if(f.visible=!!(!a.overview&&p?.alive&&p!==a.focus&&p!==o),!f.visible)continue;let h=p.p.distanceTo(a.focus.p),g=Math.min(8,1.65+h*.065);f.position.copy(p.p).addScaledVector(p.u,2.78+g*.16),f.scale.set(g,.5*g,1),f.material.opacity=Math.max(.15,Math.min(1,1.8-h/132))}}}function Sy(t){let e=_y(t),n=920,i=new el(new cl(1),new vr({transparent:!0,blending:ti,depthWrite:!1}),n);i.frustumCulled=!1,i.count=0,i.renderOrder=8,t.add(i);let r=new kn,s=new it,a=new te(0,0,1),o=new te,l=[];function c(f,p){let h=p>80,g=f.team?Bn(f.dye):Fi.value;e.fire(f,p,g);for(let x=0;x<p*(h?2:1);x++){let m=Math.random()>.4,d=f.spark?f.spark.clone():f.p.clone().addScaledVector(f.u,.9);h&&!f.spark&&d.addScaledVector(f.f,(Math.random()-.5)*2.85).addScaledVector(f.u,Math.random()-.55);let v=new te(Math.random()-.5,Math.random()-(h?.38:.05),Math.random()-.5);v.multiplyScalar((h?38:14)*(.25+.75*Math.random())).addScaledVector(f.f,Math.min(4,f.speed*.13)),f.impactDir&&v.addScaledVector(f.impactDir,Math.random()*(h?20:8)),p<26&&v.addScaledVector(f.f,-f.speed*(.22+.48*Math.random()));let _=(.6+Math.random())*(h?1:.4),y=(h?.32:.12)+Math.random()*(h?.68:.22);l.push({p:d,v,life:y,time:y,paint:Math.random()>.68?new it(1,.72,.28):g.clone(),size:_,line:m,j:x})}}function u(f){e.update(f),l=l.filter(p=>p.life>0).slice(-n),i.count=l.length;for(let p=0;p<l.length;p++){let h=l[p],g=ie(h.life*3,0,1),x=h.time-h.life;h.p.addScaledVector(h.v,f),h.v.y-=f*18,h.v.multiplyScalar(Math.exp(-f*1.25)),h.life-=f,r.position.copy(h.p),h.line?(r.quaternion.setFromUnitVectors(a,o.copy(h.v).normalize()),r.scale.set(.023,.018,.025*h.v.length()+.045)):(r.rotation.set(h.j+x*9,.74*h.j+x*17,h.j),r.scale.set(.086,.048,.155)),r.scale.multiplyScalar(h.size*g),r.updateMatrix(),i.setMatrixAt(p,r.matrix),s.copy(h.paint).lerp(new it(1,.85,.58),Math.exp(-x*17)).multiplyScalar(g),i.setColorAt(p,s)}l.length&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}return{draw:u,burst:c,reset(){e.reset(),l=[],i.count=0}}}var SA=`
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
 }`;function wy(t,e){let n={neon:e?{value:Bn(Ar[e])}:Fi,headD:{value:0},impactPoint:{value:new te},ripple:{value:0},force:{value:1},tailD:{value:0},owner:{value:e?0:1}},i=new di,r=new pi,s=[];for(let a of[0,1,2]){let o=a===0?4:a===1?6:3,l=new Vt,c=new Kt(new Float32Array(o*880*3),3),u=new Kt(new Float32Array(o*880*2),2),f=[];for(let g=0;g<879;g++)for(let x=0;x<o-1;x++){if(a===1&&x===2)continue;let m=g*o+x,d=m+o;f.push(m,m+1,d,d,m+1,d+1)}l.setIndex(f),l.setAttribute("position",c),l.setAttribute("uv",u);let p=oi(SA,{side:qt,transparent:!0,depthWrite:!1,forceSinglePass:!0,blending:a?ti:mr},{...n,kind:{value:a}}),h=Rn(t,l,p);l.boundingSphere=r,c.setUsage(Qu),u.setUsage(Qu),h.renderOrder=a===0?4:5,s.push({g:l,pts:c,uv:u,o:h,stride:f.length/879,k:0})}return(a,o,l)=>{n.owner.value=+(o===a),e&&l&&n.neon.value.copy(l);let c=a.trail,u=c.length;for(let h of s)h.o.visible=u>1,h.k=0;if(u<2)return;let f=c[u-1],p=u;n.ripple.value=a.flare?a.flare.remaining:0,n.force.value=a.flare?.power||1,a.flare&&n.impactPoint.value.copy(a.flare.at),n.headD.value=f.d,n.tailD.value=c[0].d,i.makeEmpty();for(let h=0;h<p;h++){let E=function(P,D,U,O){let H=s[P],N=H.k++;A?H.pts.setXYZ(N,g.x+A.x*D+S.x*O,g.y+A.y*D+S.y*O,g.z+A.z*D+S.z*O):H.pts.setXYZ(N,g.x+y*O,g.y+D,g.z+M*O),H.uv.setXY(N,R,U)},g=h===p-1?f:c[h],x=c[Math.max(0,h-1)],m=h>=p-2?f:c[h+1];i.expandByPoint(g);let d=m.x-x.x,v=m.z-x.z,_=Math.hypot(d,v)||1,y=-v/_,M=d/_,A=g.normal,S=A?new te(d,m.y-x.y,v).cross(A).normalize():null,R=g.d,w=Math.min(g.cap??Rt,Rt*$i(n.headD.value-R));E(0,.034,0,-.037),E(0,w,1,-.037),E(0,w,1,.037),E(0,.034,0,.037);for(let P of[0,w])E(1,P-.56,-1,0),E(1,P,0,0),E(1,P+.56,1,0);for(let P of[-1,0,1])E(2,.061,P,P*2.7)}i.getBoundingSphere(r),r.radius+=Rt+1;for(let h of s)h.g.setDrawRange(0,(p-1)*h.stride),h.pts.clearUpdateRanges(),h.uv.clearUpdateRanges(),h.pts.addUpdateRange(0,h.k*3),h.uv.addUpdateRange(0,h.k*2),h.pts.needsUpdate=h.uv.needsUpdate=!0}}function Ty(t,e,n,i,r,s){function a({x0:h,x1:g,z0:x,z1:m}){return[[h,x],[g,x],[g,m],[h,m]].map(([d,v])=>new Ze(d,v))}let o=a(e),l=e.cuts.map(a),c=new Vt,u=ll.triangulateShape(o,l),f=[...o,...l.flat()];c.setAttribute("position",new bt(f.flatMap(h=>[h.x,0,h.y]),3)),c.setAttribute("uv",new bt(f.flatMap(h=>[h.x,h.y]),2)),c.setAttribute("surface",new bt(new Float32Array(f.length*3),3)),c.setIndex(u.flat()),c.computeVertexNormals();let p=Rn(t,c,n);for(let[h,g]of l.entries()){let x=e.cuts[h].shaft?"#ff647c":"#ffaf39";for(let m=0;m<4;m++){let d=g[m],v=g[(m+1)%4],_=(y,M)=>new te(y.x,M,y.y);if(i.quad(_(d,0),_(v,0),_(v,-1.15),_(d,-1.15),"#12233d"),r.box(_(d,-.88),_(v,-.88),.17,.16,"#55f9ff"),d.distanceTo(v)>35){r.box(_(d,.03),_(v,.03),.36,.06,x);let y=Math.floor(d.distanceTo(v)/5);for(let M=0;M<y;M++)r.box(_(d.clone().lerp(v,M/y),-.29),_(d.clone().lerp(v,(M+.62)/y),-.29),.25,.25,x)}}}for(let h=0;h<4;h++){let g=(m,d,v)=>{let[_,y]=Xn(h,m,d);return new te(_,v,y)},x={p:g(-42,-168,0),f:g(0,-1,0),r:g(1,0,0),u:new te(0,1,0)};ds(t,x,T("\u98DE\u964D  /  ","DIVE  /  ")+"0"+(h+1),24,3,11,"#ff5773");for(let m of[-1,1])for(let d=0;d<4;d++){let v=-42+m*(31+d*6);for(let _ of[-1,1]){let y=-168+_*21;r.box(g(v,y,.055),g(v+m*3,y+_*4,.055),.48,.06,"#ff688a")}}for(let m of[120,392]){let d=m===120?"#ff8b38":"#4ee6ff",v=(y,M,A=0)=>g(y,-m+A,M),_=Math.round(m/12);for(let y=0;y<_;y++){let M=-m+2*m*y/_,A=M+2*m/_;i.box(v(M,-1.2),v(A,-1.2),6.6,1.9,"#122440"),i.box(v(M,-2.36),v(A,-2.36),4.8,.52,"#28435e");for(let S of[-1,1])r.box(v(M,-1.78,S*3.34),v(A,-1.78,S*3.34),.22,.21,d),r.box(v(M+1,-2.68,S*1.8),v(A-1,-2.68,S*1.8),.34,.1,d);for(let S=0;S<3;S++)r.box(v(M+S*1.2,-2.68,-1),v(M+S*1.2+.65,-2.68,1),.45,.1,"#d7faff")}}}for(let h=0;h<320;h++){let g=(x,m)=>{let d=Ot(Gn*x/320);return new te(d.x+d.dx*wt,m,d.z+d.dz*wt)};i.quad(g(h,s),g(h+1,s),g(h+1,0),g(h,0),"#0a142f");for(let x of[s+1.6,-2])r.box(g(h,x),g(h+1,x),.24,.2,"#ff9348");r.box(g(h,s+3),g(h,-4),.25,.42,h%4?"#225789":"#64fff3")}return p}var Ey="#32eeff",uf="#e1ffff",Ay="#ff814b",wo="#080f21",hf="#2b4965",lm="if(wp.y>filmY)discard;",wA=`
 uniform sampler2D reflection;uniform vec2 size;
 uniform float floors; uniform float activeY; uniform vec3 rim; uniform float veil;
 float stroke(float x,float w){float f=max(fwidth(x)*.63,.0005);return 1.-smoothstep(w-f,w+f,abs(x));}
 float grid(float x,float span,float w){return stroke((fract(x/span+.5)-.5)*span,w);}
 // Distance along the outer wall, continuous round the whole loop and
 // scaled to 3520 so every rim pattern repeats a whole number of times.
 float loopS(vec2 p){
   float H=${_t.toFixed(1)},C=${Dt.toFixed(1)},S=${Tn.toFixed(4)},s;
   if(abs(p.x)>H&&abs(p.y)>H){
     float a=atan(p.x-sign(p.x)*H,sign(p.y)*H-p.y);
     if(a<0.)a+=6.2831853;
     float q=floor(a/1.5707963);
     s=q*S+2.*H+(a-q*1.5707963)*C;
   }else if(abs(p.x)>abs(p.y))s=p.x>0.?S+H+p.y:3.*S+H-p.y;
   else s=p.y>0.?2.*S+H-p.x:H+p.x;
   return mod(s,${Gn.toFixed(4)})*(3520./${Gn.toFixed(4)});
 }
 void main(){
   ${lm}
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
      if(floors<-.5){
        // Below street level, deep blue tunnel lights frame the amber lanes.
        float spine=min(ax,az);
        float lane=min(abs(box-250.),abs(lo-94.));
        vec3 amber=vec3(1.,.43,.095), cyan=vec3(.09,.91,1.);
        if(tier<-.5){
          col*=vec3(.59,.62,.97);
          float conduit=min(abs(box-120.),abs(box-392.));
          col+=mix(amber,cyan,step(240.,box))*(.16*exp(-conduit*.18)+.57*stroke(conduit-4.,.13)*step(.3,fract(lo/7.)));
          col+=cyan*(.13*exp(-abs(lane-17.)*.13)+.6*stroke(lane-17.,.12));
          col+=amber*(.62*stroke(lane-15.5,.1)+.52*stroke(lane,.18)*step(.38,fract((ax+az)/10.)));
          col+=vec3(.58,.42,1.)*.35*stroke(spine-28.,.15);
          col+=amber*.58*stroke(radius-56.,.33)*step(.3,fract(atan(p.y,p.x)*12.73));
        }else if(cameraPosition.y<0.){
          vec2 tile=abs(fract(p/24.+.5)-.5)*24.;
          float light=stroke(tile.x-6.,.38)*step(tile.y,7.);
          col=vec3(.017,.036,.089)+cyan*(light*.91+.19*exp(-abs(tile.x-6.)*.87));
          col+=amber*.47*stroke(tile.y-11.4,.15)*step(tile.x,4.);
          col+=vec3(.06,.13,.24)*max(grid(p.x,4.,.045),grid(p.y,6.,.05));
        }else{
          float route=min(abs(box-128.),abs(box-386.));
          col+=amber*(.51*stroke(route-9.,.12)+.13*exp(-route*.13));
          col+=cyan*.38*stroke(route,.23)*step(.48,fract((ax+az)/12.));
          col+=amber*.58*stroke(radius-62.,.52)*step(.33,fract(atan(p.y,p.x)*7.64));
        }
      }
      if(floors>1.5){
      float under=step(box,${Er.toFixed(1)});
      col*=1.-.32*under;
      col+=violet*(.55*stroke(box-${Er.toFixed(1)},.1)+.16*exp(-abs(box-${Er.toFixed(1)})*.5));
      }
      if(floors>.5){
      float deck=step(${qi.inner.toFixed(1)},box)*step(box,${qi.outer.toFixed(1)});
      col*=1.-.26*deck;
      col+=mint*(.42*stroke(box-${qi.outer.toFixed(1)},.1)+.42*stroke(box-${qi.inner.toFixed(1)},.1));
      // Landing zones under the drop shafts, so riders below see where
      // attackers can fall through.
      if(floors>1.5){
      float zone=0.;
      for(int k=0;k<4;k++){
        vec2 l=k==0?p:k==1?vec2(p.y,-p.x):k==2?-p:vec2(-p.y,p.x);
        vec2 c=vec2(${((cn.x0+cn.x1)/2).toFixed(1)},${(-(cn.near+cn.far)/2).toFixed(1)});
        vec2 hs=vec2(${((cn.x1-cn.x0)/2).toFixed(1)},${((cn.far-cn.near)/2).toFixed(1)});
        vec2 d=abs(l-c)-hs;
        zone=max(zone,1.-smoothstep(0.,1.,length(max(d,0.))+min(max(d.x,d.y),0.)+.5));
        col+=lime*(.6*stroke(max(d.x,d.y),.12)+.2*stroke(max(d.x,d.y)+3.,.06));
      }
      float core=box-${Hs.toFixed(1)};
      zone=max(zone,step(core,0.));
      col+=lime*(.6*stroke(core,.12)+.2*stroke(core+3.,.06));
      col+=lime*zone*(.05+.08*grid(box+lo-time*4.,8.,.6));
      }else{
        float laneMark=abs(box-243.);
        col+=vec3(.98,.48,.06)*(.33*stroke(laneMark-32.,.14)+.15*grid(laneMark,16.,.08));
      }
      // Diagonal guides through the corners under the ring, towards the court.
      float diag=abs(ax-az)*.70710678;
      col+=lime*deck*step(${qi.inner.toFixed(1)},lo)*(.45*grid((ax+az)*.70710678-time*6.,14.,.5)*step(diag,14.)+.35*stroke(diag-15.,.07));
      }else if(floors>-.5){
        // Polar Night has no overhead geometry. Use radial distance
        // markers and eight spokes in place of landing outlines.
        float spoke=min(min(ax,az),abs(ax-az)*.7071);
        col+=vec3(.42,.54,1.)*(.46*grid(radius,80.,.15)+.25*stroke(spoke-3.,.1));
        col+=vec3(.21,1.,.86)*.38*stroke(spoke-5.,.26)*step(.4,fract(radius/12.));
      }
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
 }`;function cm(t,e=0){let n=Dn.get(e),i={value:null},r={value:new Ze},s={value:0},a=oi(wA,{side:qt},{floors:{value:n?.base<0?-1:n?.top??0},reflection:i,size:r,activeY:s,rim:{value:new te(_t,Dt,e?wt:0)}},"local=surface;","attribute vec3 surface;varying vec3 local;"),o=a.clone();o.uniforms={...a.uniforms,veil:{value:1}},a.uniforms.veil={value:0},Object.assign(o,{transparent:!0,depthWrite:!1});let l=new tn,c=new tn,u=new mn;t.add(u);let f;for(let x of e?n.depths:En){let y=function(D,U,O=0){if(x.road)return x.point(D,U,O);let H=x.x0+(m?U:D+d),N=x.z0+(m?D+d:U);return new te(H,x.height(H,N)+O,N)};if(x.cuts){f=Ty(t,x,a,l,c,n.base);continue}let m=x.axis==="x"||!x.axis&&(x.code==="LINK"||x.code==="CROWN"),d=(m?x.z1-x.z0:x.x1-x.x0)/2,v=m?x.x1-x.x0:x.z1-x.z0;x.road&&(d=vn,v=x.b-x.a);let _=x.road?Math.ceil(v/(x.axis?2:6)):x.axis?Math.ceil(v):Math.ceil(v/6),M=x.road?3:x.code==="SUB"||x.code==="SINK"?4:Math.max(x.h,x.end)/(e?Wn:13),A=M===3?"#bdff62":M===4?"#ff8b38":M===2?"#c298ff":"#25f6d8",S=[],R=[],w=[],E=[];for(let D=0;D<=_;D++){let U=v*D/_;for(let F of[-1,1])S.push(...y(d*F,U).toArray()),R.push(d*F,U),w.push(M,d,Math.sign(x.end-x.h));if(!D)continue;let O=D*2;if(E.push(O-2,O-1,O,O,O-1,O+1),M<=0&&!x.solid)continue;let H=v*(D-1)/_,N=e&&!x.road&&M>0,L=F=>M>0&&M<=3&&x.height(y(0,F).x,y(0,F).z)<(n?.base??0)+3.47?-3.5:-.72;for(let F of[-1,1]){let Z=(se,Q,me=0)=>y((d+me)*F,se,Q);l.quad(Z(H,0),Z(U,0),Z(U,L(U)),Z(H,L(H)),wo),l.quad(Z(H,-.69),Z(U,-.69),Z(U,-1.03,-1),Z(H,-1.03,-1),hf),c.quad(Z(H,-.055,.02),Z(U,-.055,.02),Z(U,-.21,.02),Z(H,-.21,.02),A),c.quad(Z(H,-.56,.02),Z(U,-.56,.02),Z(U,-.62,.02),Z(H,-.62,.02),uf),D%2===0&&l.box(Z(H,-.34,.04),Z((H+U)*.5,-.34,.04),.19,.13,hf),x.axis&&L(U)<-2&&c.box(Z(H,-1,.056),Z(U,-1,.056),.18,.18,Ay)}if(!N){l.quad(y(-d,H,-.75),y(d,H,-.75),y(d,U,-.75),y(-d,U,-.75),wo);for(let F of[-.72,.72]){let Z=d*F;l.box(y(Z,H,-.81),y(Z,U,-.81),.84,.39,hf),c.box(y(Z,H,-1.025),y(Z,U,-1.025),.24,.048,A)}D%(x.axis?6:1)===0&&l.box(y(1-d,U,-1.04),y(d-1,U,-1.04),.43,.2,wo)}}if(!x.road&&!x.axis&&M>0)for(let D of[0,v]){let U=D?1:-1,O=(H,N,L=0)=>y(H,D+U*L,N);l.quad(O(-d,0),O(d,0),O(d,-.72),O(-d,-.72),wo),l.quad(O(-d,-.69),O(d,-.69),O(d,-1.03,-1),O(-d,-1.03,-1),hf),c.quad(O(-d,-.055,.02),O(d,-.055,.02),O(d,-.21,.02),O(-d,-.21,.02),A),c.quad(O(-d,-.56,.02),O(d,-.56,.02),O(d,-.62,.02),O(-d,-.62,.02),uf)}let P=new Vt;for(let[D,U,O]of[["position",S,3],["uv",R,2],["surface",w,3]])P.setAttribute(D,new bt(U,O));P.setIndex(E),P.computeVertexNormals(),Rn(u,P,e&&!x.road&&M>0?o:a)}if(e)for(let x of n.skyways){let m=x.heightAt(0)<x.heightAt(x.span)?1:-1;for(let d of[-1,1]){let v=d===1?0:x.span,_=x.heightAt(v),y=(S,R,w)=>x.point(v+d*S,R,_+w),M=new te(x.dx*d,0,x.dz*d),A=new te(-M.z,0,M.x);for(let S of[-1,1])c.box(y(-2,S*17.4,0),y(-2,S*17.4,6),.3,.3,"#baff43"),c.box(y(-2,S*17.4,6),y(-2,S*11,6),.26,.26,uf);if(d!==m){n.base<0&&ds(t,{p:y(-3,0,0),f:M,r:A,u:new te(0,1,0)},T("\u5730\u4E0B  /  ","DOWN  /  ")+String(x.id).padStart(2,"0"),26,3.15,9,"#ffb545");continue}ds(t,{p:y(-3,0,0),f:M,r:A,u:new te(0,1,0)},x.sign,26,3.15,10.8,"#bcff58");for(let S of[-1,1])for(let R=0;R<6;R++){let w=-6-R*5;c.box(y(w,S*16,.04),y(w-2,S*16,.04),.26,.04,"#baff43")}for(let S=0;S<5;S++){let R=-6-S*7;for(let w of[-1,1])c.box(y(R,0,.045),y(R-2,w*3,.045),.52,.045,"#c1ff63")}}}let p=new mn,h=new tn,g=new tn;t.add(p);for(let x=0;x<4;x++){let m=x*gi/4,d=(v,_,y)=>new te(v*Math.cos(m)-y*Math.sin(m),_,v*Math.sin(m)+y*Math.cos(m));for(let v of[-1,1]){let _=(y,M,A)=>d(y*v,M,A+(e?nt-156:0));for(let y=0;y<4;y++){let M=54+y*26,A=45+24*Math.sin(y*1.1);l.box(_(M,-4,184),_(M-15,A,167),4.8,6,wo),c.box(_(M,.1,180),_(M-15,A,163),.66,.44,x%2?Ey:"#b386ff");for(let S=0;S<3;S++)c.box(_(M-16,A-S*1.23,163),_(M-14,A-S*1.23,163),.3,.52,uf)}}for(let v=0;v<90;v++){let M=function(R,w,E){return new te(w*Math.cos(R),E,w*Math.sin(R))},_=v*gi/90,y=_+gi/90,A=86+x*12,S=76+7*x;h.box(M(_,A,S),M(y,A,S),3.7,1.3,wo),g.box(M(_,A,S-.73),M(y,A,S-.73),.41,.2,x%2?Ey:Ay)}}return h.build(p),g.build(p,"gl_FragColor=vec4(mist(vCol*1.23),1.);"),l.build(t,lm+"gl_FragColor=vec4(mist(vCol),1.);"),c.build(t,lm+"gl_FragColor=vec4(mist(vCol*1.23),1.);"),{rt:i,res:r,active:s,plates:u,roof:f,crown:p,cutY:im,arena:!0,height:0}}function Cy(){let t=new te,e=new te,n,i,r,s;function a(o){let l=o.focus||o.me,c=o.time-i,u=n!==l||c<0||c>.25;s=u?l.speed:Tr(s,l.speed,9,c);let f=ie(o.classic?(s-33)/9:(s-45)/12,0,1),p=f*f*(3-2*f);if(u)t.copy(l.f),e.copy(l.u),r=p;else if(c>0){let h=ie((l.speed-36)/21,0,1),g=ie((1-t.dot(l.f))*14,0,1);t.lerp(l.f,1-Math.exp(-c*(12+6*h+12*g))).normalize();let x=t.dot(l.f);x<Math.cos(.28)&&(t.addScaledVector(l.f,-x).setLength(Math.sin(.28)),t.addScaledVector(l.f,Math.cos(.28)).normalize()),e.lerp(l.u,1-Math.exp(-c*(7+4*h))).normalize(),r=Tr(r,p,6,c)}return n=l,i=o.time,r}return{forward:t,up:e,track:a,get speed(){return s}}}function by(t){let e=(d=!0)=>new fi(1,1,{depthBuffer:d}),n=new Is,i=new Ba(-1,1,1,-1,0,1),r=e(),s=e(!1),a=e(!1),o=e(),l=new Qt(new Qn(2,2));l.frustumCulled=!1,n.add(l);let c=d=>new gn({vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1,uniforms:{src:{value:r.texture},glow:{value:s.texture},delta:{value:new Ze},boost:{value:0},hit:{value:0},time:{value:0}},fragmentShader:"varying vec2 v;uniform sampler2D src,glow;uniform vec2 delta;uniform float boost,hit,time; void main(){"+d+"}"}),u=c(`
 vec3 c=vec3(0.);
 for(int i=0;i<4;i++){vec2 p=v+(vec2(float(i/2),float(i%2))-.5)*delta*1.6;
 vec3 k=texture2D(src,p).rgb;c+=k*smoothstep(.72,1.,max(max(k.x,k.y),k.z))*.25;}
 gl_FragColor=vec4(c,1.);`),f=c(`
 vec3 c=texture2D(src,v).rgb*.2;
 for(int i=1;i<=4;i++){float d=float(i)*1.6; c+=(texture2D(src,v+delta*d).rgb+texture2D(src,v-delta*d).rgb)*(.2-.04*float(i));}
 gl_FragColor=vec4(c,1.);`),p=c(`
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
 gl_FragColor=vec4(c,1.);`);function h(d,v,_,y,M){l.material=d,d.uniforms.src.value=_.texture,d.uniforms.delta.value.set(y,M),t.setRenderTarget(v),t.render(n,i)}function g(d,v,_=2){t.setSize(d,v,!1),r.samples!==_&&r.dispose(),r.samples=_,r.setSize(d,v),o.setSize(Math.ceil(d*.4),Math.ceil(v*.4)),s.setSize(Math.ceil(d/3),Math.ceil(v/3)),a.setSize(s.width,s.height)}let x=new ln;function m(d,v,_,y,M,A){if(_){x.copy(v),x.view&&(x.view.offsetY*=-1),x.updateProjectionMatrix(),x.position.y=(_.height||0)*2-x.position.y,x.up.set(-v.up.x,v.up.y,-v.up.z);let S=v.getWorldDirection(new X);S.y*=-1,x.lookAt(x.position.clone().add(S)),_.rt.value=null,_.arena?(_.cutY.value=_.height+.06,_.plates.visible=!1):_.obj.visible=!1,t.setRenderTarget(o),t.render(d,x),_.arena?(_.cutY.value=-2e3,_.plates.visible=!0):_.obj.visible=!0,_.rt.value=o.texture,_.res.value.set(r.width,r.height)}t.setRenderTarget(r),t.render(d,v),h(u,s,r,1/r.width,1/r.height),h(f,a,s,1/s.width,0),h(f,s,a,0,1/s.height);for(let[S,R]of Object.entries({time:y,boost:M,hit:A}))p.uniforms[S].value=R;h(p,null,r,0,0)}return{resize:g,draw:m}}function TA(t){let e=[-1,1].map(n=>{let i=new Vt,r=new Kt(new Float32Array(144),3),s=[],a=[];for(let c=0;c<24;c++){s.push(c/23,0,c/23,1);let u=c*2;c&&a.push(u-2,u-1,u,u,u-1,u+1)}i.setAttribute("position",r),i.setAttribute("uv",new bt(s,2)),i.setIndex(a);let o=oi(`
   uniform float intensity, streak; uniform vec3 accent;
   void main(){
    float x=abs(st.y-.5)*2.;
    float core=1.-smoothstep(.0,.16,x);
    float fall=(1.-smoothstep(.32,1.,st.x));
    vec3 col=paint*1.1+vec3(.69,.46,.24)*core;
    float pulse=pow(.5+.5*cos(st.x*(13.+streak*4.)-time*12.),5.);
    col=mix(col,accent*(1.15+.65*pulse),min(.82,streak*.24)*smoothstep(.0,.4,st.x));
    gl_FragColor=vec4(col,fall*(.92*core+.75*exp(-x*3.))*(.63+intensity*.36));}
  `,{side:qt,transparent:!0,depthWrite:!1,blending:ti,forceSinglePass:!0},{intensity:{value:0},streak:{value:0},accent:{value:Bn("#ffffff")}}),l=Rn(t,i,o);return l.frustumCulled=!1,(c,u,f)=>{if(l.visible=c.speed>6&&c.alive,!l.visible)return;o.uniforms.intensity.value=u,o.uniforms.streak.value=f?.tier??0,f&&o.uniforms.accent.value.set(f.color).convertLinearToSRGB();let p=Math.cos(c.lean),h=Math.sin(c.lean);for(let g=0;g<24;g++){let x=g/23,m=x*(3.25+u*2.35),d=n*.298*p+1.49*h,v=1.49*p-n*.298*h,_=c.p.clone().addScaledVector(c.r,d+n*m*.058-c.turn*m*m*.016).addScaledVector(c.u,v-.113*m).addScaledVector(c.f,-1.84-m),y=.158+u*.18+x*.16;for(let M=0;M<2;M++){let A=_.clone().addScaledVector(c.u,(M-.5)*y*2).addScaledVector(c.r,(M-.5)*y*n*.78);r.setXYZ(g*2+M,A.x,A.y,A.z)}}r.needsUpdate=!0}});return(n,i,r)=>e.forEach(s=>s(n,i,r))}function Ry(t){let e=new rh({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1}),n=new Is,i=new ln(54,1,.082,2300),r=by(e);function s(){let V=new mn;return n.add(V),V}let a=s(),o=s(),l=s(),c=fy(n),u=gy(a),f=om(a,0);py(n);let p=My(l),h=new mn,g=new mn;o.add(h,g),my(h),yy(h),xy(g);let x=cm(h),m=new Map;function d(V){if(!m.has(V)){let re=new mn;g.add(re),m.set(V,{group:re,levels:cm(re,V)})}for(let[re,ve]of m)ve.group.visible=re===V;return m.get(V).levels}let v=TA(l),_=Ar.map((V,re)=>({...om(l,re),trail:wy(l,re)})),y=Sy(l),M=y.burst,A=new te,S=0,R,w=Cy(),{forward:E,up:P,track:D}=w,U=new kt,O=new te,H=0,N=0,L=0,F=1,Z=0,se=matchMedia("(pointer: coarse)"),Q=!1,me=!1,Ue=0,ye=1;function le(){let V=se.matches,re=V&&Q&&!me&&Z!==2,ve=V?[76e4,43e4,25e5]:[15e5,87e4,25e5],xe=Q?re?1024:1920:Math.max(1,innerWidth),Ie=Q?re?576:1080:Math.max(1,innerHeight),qe=Q?1:Math.min(1.5,devicePixelRatio,Math.sqrt(ve[Z]/(xe*Ie)))*(Z===0?F:1);r.resize(Math.floor(xe*qe),Math.floor(Ie*qe),Q?re?0:2:Z===2?4:V||Z===1||F<.85?0:2),i.aspect=xe/Ie,i.updateProjectionMatrix()}le(),addEventListener("resize",le);function J(V,re,ve,xe,Ie){let qe=!V,k=!qe,Je=V?.district?d(V.district):x,Ve=Q||!!(Ie&&V?.program?.cutaway);if(rm.value=Ve&&V?V.focus.y+6.5:2e3,Je.roof&&(Je.roof.visible=!(V.overview&&V.focus.y<-2)),Je.crown.visible=!Ve&&!V?.overview,h.visible=!V?.district,g.visible=!!V?.district,a.visible=qe,o.visible=!qe&&k,l.visible=!qe,sm.value=xe,nm.value=k?1:0,qe){let Ce=L+Math.sin(xe*.23)*.091;f.group.rotation.y=Ce;let ee=i.aspect<=7/6;i.fov=ee?44:32;let gt=Math.max(.18,ye-Ue),Ae=ee?Math.max(6,5.24/i.aspect,3.2/gt):Math.max(5.85,11.27/i.aspect,4.55/gt);i.position.set(-.83*Ae,1.83+.146*Math.sin(xe*.36),.558*Ae),i.up.set(0,1,0),i.lookAt(0,1.07,0),i.setViewOffset(innerWidth,innerHeight,ee?innerWidth*.033:-innerWidth*.146,innerHeight*(.5-(Ue+ye)/2+(ee?0:.022)),innerWidth,innerHeight),lf.value.set(0,0,0),H=0,cf.value=0}else{i.clearViewOffset();let Ce=!V.overview&&ve===3,ee=V.focus||V.me;lf.value.copy(ee.p),cf.value=+ee.braking,H=D(V),v(ee,H,ee===V.me&&!V.archived&&!V.classic?ql(ee,V.time):null),p(V),ee.alive||(ee.impact=Math.max(0,ee.impact-re*1.6)),N=Math.max(N-re*3,ee.impact*.63,0),_.forEach(({group:Fe,body:I,shadow:C,trail:$,lights:ne},oe)=>{let q=V.bikes[oe];if(!q){Fe.visible=!1,$({trail:[]});return}let Le=q.team===0?Fi.value:q.rgb??(q.rgb=Bn(q.dye));oe&&I.material.uniforms.livery.value.copy(Le),q.fall&&(q.fall.elapsed=(q.fall.elapsed||0)+re);let ge=!!q.fall&&q.fall.elapsed<.68;if(Fe.visible=(q.alive||ge)&&!(Ce&&ee===q&&!V.intro)&&q.p.distanceToSquared(ee.p)<(V.district?805:380)**2,Fe.visible){Fe.position.copy(q.p);let ke=q.p.distanceToSquared(ee.p),Ne=Z===1||Z===0&&F<.85,he=ke<1?Z===2?3:Ne&&!Q?1:2:ke<484?1:ke>90**2&&!Q&&Z!==2?4:0;I.userData.lod(he),Fe.quaternion.setFromRotationMatrix(U.makeBasis(q.r,q.u,O.copy(q.f).negate())),I.material.uniforms.distanceRolled.value=q.roll;let{spill:we,source:We}=I.material.uniforms;if(q.shine?.owner){let Ee=q.shine.owner.i;We.value.copy(q.shine.at),we.value.copy(V.bikes[Ee].team===0?Fi.value:Bn(V.bikes[Ee].dye)).multiplyScalar(1.13-q.shine.d*.25)}else we.value.setRGB(0,0,0);if(I.position.y=.095*(1-Math.cos(q.lean))-(q.landing||0)*.05,I.rotation.z=-q.lean-(q.sway||0),I.rotation.y=0,oe&&(I.material.uniforms.brake.value=+!!q.braking),I.rotation.x=ie(q.vh*.016,-.19,.22),C.position.y=.045-q.h,C.visible=!q.air&&!q.bank,ge){let Ee=q.fall.elapsed,Me=ie(Ee/.28,0,1),rt=Me*1.52+.21*Math.sin(19*Ee)*Math.exp(-Ee*3);Fe.position.addScaledVector(q.f,Math.min(q.speed,37)*(1-Math.exp(-4.2*Ee))*.16),I.position.y=.48*Me+Math.abs(Math.sin(Ee*18))*.17,I.rotation.z=-q.fall.side*rt,I.rotation.y=q.fall.side*Ee*1.48,I.rotation.x=.1*Math.sin(Ee*13)}for(let Ee of ne)Ee.scale.set(q.braking?3:1.6,q.boost?1.35:.69,1)}$(q,ee,Le)}),y.draw(re);let gt=ie(w.speed/(V.classic?35:53),0,1),Ae=Ce?-.68:ve===2?11.2:ve?5.15:7.32+gt*.54,je=Ce?1.68:ve===2?9.5:ve?2.08:4.25,Ht=ee.f;if(i.position.copy(ee.p).addScaledVector(E,-Ae).addScaledVector(P,je),k){V.district||(i.position.x=ie(i.position.x,-155.7,155.7),i.position.z=ie(i.position.z,-155.7,155.7)),Je.height=ee.deck.height(ee.x,ee.z),Je.active.value=ee.deck.axis||ee.air||ee.bank||Z===1||Z===0&&F<.85?-100:Je.height;for(let Fe of V.district?V.layout.depths:En){if(!Fe.contains(i.position.x,i.position.z))continue;let I=Fe.height(i.position.x,i.position.z);I>ee.y+2.6&&I<i.position.y+1.6&&Fe!==ee.deck&&(i.position.y=Math.max(ee.y+1.5,I-1.6))}i.position.y-=.32*ee.landing;for(let Fe=1;Fe<=16;Fe++){let I=Fe/16,C=ee.x+(i.position.x-ee.x)*I,$=ee.z+(i.position.z-ee.z)*I,ne=!1;for(let oe of V.district?V.layout.depths:En){if(oe===ee.deck&&!ee.air||!oe.contains(C,$))continue;let q=oe.height(C,$);if(!(q<=ee.y+1.6)&&q<ee.y+1.4+(i.position.y-ee.y-1.4)*I+1.05){let Le=Math.max(.12,(Fe-1)/16);i.position.x=ee.x+Le*(i.position.x-ee.x),i.position.z=ee.z+Le*(i.position.z-ee.z),i.position.y=Math.max(ee.y+1.55,Math.min(i.position.y,q-1.24)),ne=!0;break}}if(ne)break}}if(ee.bank||ee.air&&ee.releaseTilt){let Fe=new te(ee.u.x,0,ee.u.z);i.position.addScaledVector(Fe,Ce?.25:ve===2?0:ve?-.1:-.55),i.position.y+=Fe.length()*(Ce?.18:ve?1.38:1.75)}if(i.position.y+=(Math.random()-.5)*.1*N,k&&V.district){let Fe=V.layout?.base??0;ee.y>=Fe&&(i.position.y=Math.max(Fe+.85,i.position.y)),wg(i.position,lh(i.position.y)+.65)}if(i.up.copy(P).lerp(new te(0,1,0),ee.bank?.54:.55).addScaledVector(ee.r,ee.lean*(Ce?.14:.073)+(ee.sway||0)*.24).normalize(),O.copy(ee.p).addScaledVector(E,2).addScaledVector(Ht,4).addScaledVector(P,.36),Ce&&O.copy(i.position).addScaledVector(Ht,25).addScaledVector(ee.r,ee.turn*2.7).addScaledVector(P,-1.34),ee.bank){let Fe=ee.bank,I=Ce?25:12,C=Ot(Fe.s+Fe.dir*I),$=(1-Fe.dx*C.dx-Fe.dz*C.dz)*Dt;O.addScaledVector(new te(Fe.dx,0,Fe.dz),$)}if(i.lookAt(O),k&&V.intro>0){let Fe=V.intro*V.intro*(3-2*V.intro);i.position.lerp(V.district?new te(330,300,420):new te(116,102,171),Fe),i.up.lerp(new te(0,1,0),Fe),O.lerp(new te(0,12,0),Fe),i.lookAt(O)}i.fov=(Ce?73:ve===2?63:ve?61:56)+gt*9+H*7+(i.aspect<1?9:0)}if(V?.overview){let Ce=V.focus,ee=Ce.x,gt=Ce.x,Ae=Ce.z,je=Ce.z;for(let C of V.bikes)!C.alive||C.p.distanceToSquared(Ce.p)>400*400||(ee=Math.min(ee,C.x),gt=Math.max(gt,C.x),Ae=Math.min(Ae,C.z),je=Math.max(je,C.z));let Ht=new te((ee+gt)/2,Math.max(0,Ce.y*.4),(Ae+je)/2),Fe=ie(Math.max((gt-ee+46)/i.aspect,je-Ae+44)*.98,59,Math.min(1540,620/Math.min(1,i.aspect))),I=S&&R===Ce?1-Math.exp(-re*4.8):1;R=Ce,A.lerp(Ht,I),S+=(Fe-S)*I,V.eyeHeight=S,i.position.copy(A),i.position.y+=S,i.position.z+=S*.41,i.up.set(0,1,0),i.lookAt(A),i.fov=65,Je.active.value=-100}else S=0;Ie&&Ie(i),i.updateProjectionMatrix(),c.position.copy(i.position),r.draw(n,i,qe?u:k&&Je.active.value>-90&&!(V.intro>.01)?Je:null,xe,H,V?.focus.impact||0)}return{render:J,frameGarage(V,re){Ue=V,ye=re},film(V,re=!1){Q=V,me=re,le()},track:D,explode:M,reset(){S=0,R=null,y.reset(),N=H=0},orbit(V){L+=V},grade(V){Z=V,F=1,le()},quality(V){Z||(F=V,le())}}}var ce=t=>document.getElementById(t),et=(t,e)=>{ce(t).textContent!==String(e)&&(ce(t).textContent=e)};ce("bootStatus")||Tm();var Ti;try{Ti=Ry(ce("world"))}catch(t){throw et("loading",T("\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F","Enable hardware acceleration in a WebGL 2 browser.")),t}var tt="home",z=null,gs=0,ms=!1,ca=0,Co=0,Hr=0,$l=0,ky="",pf="",ec="",tc=0,fa=[],EA=ce("map").getContext("2d"),vs=["#ff521e","#70ffbc","#ffca32","#efeaff"],AA=T("\u5149\u5899\u6301\u7EED 7 \u79D2\uFF0C\u53CB\u519B\u4E5F\u4F1A\u53D7\u4F24\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u4E09\u5C42\uFF0C\u5728\u8FB9\u6CBF\u6216\u6D1E\u53E3\u817E\u8DC3\u53EF\u98DE\u964D\u622A\u51FB\u3002\u6253\u5F00\u5730\u56FE\uFF08Z\uFF09\u6216\u4FEF\u89C6\uFF08X\uFF09\u81EA\u52A8\u9A7E\u9A76\uFF0C\u5173\u95ED\u5373\u63A5\u7BA1\u3002","Light walls last 7 seconds and can hit teammates. Use green ramps to change levels or jump near an edge to dive. Map (Z) and overhead view (X) engage autopilot until you close them."),Dy=matchMedia("(pointer: coarse) and (hover: none)"),zy=matchMedia("(any-pointer: fine)"),Jl=()=>document.documentElement.dataset.input==="touch";function mf(t){let e=document.documentElement,n=t?"touch":"keyboard";e.dataset.input!==n&&(e.dataset.input&&ic(),e.dataset.input=n)}function Uy(){mf(Dy.matches&&!zy.matches)}Uy();var CA=new ResizeObserver(()=>{if(ce("home").hidden)return;let{top:t,bottom:e}=ce("garage").getBoundingClientRect();Ti.frameGarage(t/innerHeight,e/innerHeight)});for(let t of["home","garage"])CA.observe(ce(t));!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen&&(ce("full").hidden=!0);function xs(t){let e=Math.floor(t*100+1e-7),n=i=>String(i).padStart(2,"0");return n(Math.floor(e/6e3))+":"+n(Math.floor(e/100)%60)+"."+n(e%100)}function Fr(){Jp(),ef(ms)}var Br=jv(xs,()=>Io(!1),pm),yf=Fv(Ti,xs,()=>ms),Nr=[];function Ny(){if(tt!=="home")return;Fr();let t=_o[At],e=n=>tm(t,n);yf.open(e(),{restore:e},t.clips,vs[Hr],()=>Vr(t,!0))}function Fy(){tt==="result"&&Nr.length&&(Fr(),yf.open(z,ys.reel,Nr,vs[Hr]))}var ys,Zn=!1;function fm(){ar||tt!=="ride"||z.crashView||Br.visible()||(!St&&z.me.alive&&(z.overview=!1),Io(!0),Br.open(z,ys,!0,vs[Hr]))}var nc=Em(document.querySelectorAll("[data-key]"),()=>["start","ride"].includes(tt)&&!St&&z.me.alive&&!z.mapPilot,()=>tt==="ride"&&!z.classic,ce("steer")),ic=nc.clear;function Io(t){ic(),Zv(z,St,t),ce("hud").classList.toggle("piloting",!!z.mapPilot),ce("pilot").hidden=!z.mapPilot,et("pilot",Zl(z)),et("scope",z.overview?z.mapPilot?T("\u63A5\u7BA1\u9A7E\u9A76","Take over"):T("\u8FD4\u56DE\u9A91\u884C","Ride view"):T("\u6218\u672F\u4FEF\u89C6","Overhead")),ce("scope").setAttribute("aria-pressed",String(!!z.overview))}function Oy(){tt==="result"&&Br.open(z,ys,!1,vs[Hr])}function By(){tt!=="ride"||z.crashView||!St&&z.me.alive||(z.directed=!1,qv(z))}var bo=1,ar=!1;function Vy(){return bo||z.program.at()[2]}function Hy(){if(tt!=="ride"||z.crashView||!St&&z.me.alive)return;let t=z.replay?[0,1,2,4,.5,.25]:[1,2,4,.5];bo=t[(t.indexOf(bo)+1)%t.length]}function gf(){if(!z.directed)return;let t=z.bikes[z.program.at()[1]];t.alive&&(z.focus=t),z.program.update()}function Gy(){!z?.replay||tt!=="ride"||(z.overview&&Mf(),z.directed=!z.directed,z.directed&&(gs=2),gf())}function Wy(){ar||!z?.replay||tt!=="ride"||(Ro(rr.seed,!0),_s("ride"),z.intro=0,ua=0,et("count",T("\u5B9A\u4F4D\u4E2D","Seeking")))}var At=0,jl=0,St=!1,rr=!1,ff=-1,rc=Hv(xs);function sr(t){At=t,Yy()}function Xy(){jl=(jl+1)%3,ha=1,df=0,To=Kl=0,Ti.grade(jl),ce("gradeValue").textContent=[T("\u81EA\u52A8","Auto"),T("\u6D41\u7545","Fast"),T("\u7CBE\u7EC6","High")][jl]}function Vr(t=!1,e=!1,n){Zn=e,t===!0&&sr(1),rr=t,St=!0,Ro(n)}function pm(){if(St||tt!=="ride")return;let t=ev(z);t&&(ec=t+" \xB7 "+{cover:T("\u9644\u8FD1\u961F\u53CB\u62E9\u673A\u63A9\u62A4","Nearby riders can assist"),guide:T("\u8DDF\u968F\u9752\u8272\u6807\u8BB0","Follow the cyan marker"),ignore:T("\u961F\u53CB\u72EC\u7ACB\u884C\u52A8","Squad riding independently")}[z.squadMode],tc=z.time+1.5,nr("pass"))}function qy(){Zn||!["ride","start","pause"].includes(tt)||!St||!z||!z.me.alive||(St=!1,bo=1,z.focus=z.me,z.overview=!1,Io(!1),ce("hud").classList.remove("observing"),ce("broadcastBar").hidden=!0,z.me.squad.runner===z.me&&(z.me.shortcut=null,z.me.squad.runner=null),rr=!1,z.assisted=!0,ce("watching").hidden=!0,ce("order").hidden=At!==0||z.allies<2||tt!=="ride")}function Yy(){et("watchMode",Yi[At]),et("reelTitle",lr(_o[At].clips[0].title)),et("reelSeed","#"+_o[At].seed);for(let[t,e]of[...ce("formats").children].entries())e.setAttribute("aria-pressed",String(t===At));et("info",[T("\u4E0E\u4F60\u7684\u961F\u53CB\u901A\u8FC7\u6218\u672F\u914D\u5408\u6218\u80DC\u6240\u6709\u654C\u4EBA","Use team tactics to defeat every rival"),T("\u5728\u6700\u9876\u5C16\u7684\u8F66\u961F\u56F4\u653B\u4E0B\u5B58\u6D3B","Survive the best squad\u2019s onslaught"),T("12 \u4EBA\u6DF7\u6218\u3000\xB7\u3000\u6D3B\u5230\u6700\u540E","12 riders  \xB7  Last rider standing")][At])}vs.forEach((t,e)=>{let n=document.createElement("button");n.className="swatch",n.style.setProperty("--ink",t),n.title=[T("\u7194\u6A59","Molten orange"),T("\u8584\u8377","Mint"),T("\u7425\u73C0","Amber"),T("\u51B0\u767D","Ice white")][e],n.setAttribute("aria-label",n.title),n.setAttribute("aria-pressed",String(e===Hr)),n.onclick=()=>{Hr=e,Fi.value.copy(Bn(t)),document.querySelectorAll(".swatch").forEach((i,r)=>i.setAttribute("aria-pressed",String(r===e))),nr("ui")},ce("paints").append(n)});function _s(t){Br.close(),ic(),tt=t,ce("layer").dataset.screen=t,ce("layer").firstElementChild.scrollTop=0,ce("copy").scrollTop=0,ce("home").hidden=!["home","guide"].includes(t),ce("home").inert=t==="guide",ce("tools").hidden=t!=="home",ce("hud").hidden=!["start","ride","end"].includes(t),ce("layer").hidden=!["guide","pause","result"].includes(t),t!=="ride"&&Ur(null)}function um(t,e,n){ar||(Zn&&(e==="crash"?t=n.name+T("\u3000\u51FA\u5C40"," is out"):n||(t="")),(!n||!n.i||e==="crash")&&nr(e),n&&["crash","bump","graze","hit","ceiling"].includes(e)&&Ti.explode(n,e==="crash"?140:e==="graze"?21:43),e==="crash"?n.i===0?(pf=t,fa.push({text:t,at:z.time})):fa.push({text:t,at:z.time}):t&&(ec=t,tc=z.time+.82))}function bA(t){if(St||z.mapPilot||tt!=="ride")return;let e=ce("moment");et("momentText",lr(po[t])),e.dataset.kind=t,e.hidden=!1,e.getAnimations().forEach(i=>i.cancel());let n=matchMedia("(prefers-reduced-motion: reduce)").matches;e.animate([{opacity:0,translate:n?"none":"0 9px"},{opacity:1,translate:"none",offset:.11},{opacity:1,offset:.77},{opacity:0}],{duration:1550,easing:"ease-out"}),nr("moment")}function Ro(t,e=!1){ar=e,Fr();let n=rr===!0,i=!!rr&&!n;bo=i?0:1,z=n?Oh(!0,um,598945,1):i?tm(rr,um):lo(!0,um,t??1+Math.floor(Math.random()*9999999),At,rc.district),z.classic=n,z.broadcast=Zn,i&&(z.program=iy(z,rr),z.directed=!0,gf(),et("jumpClip",rr===em?T("\u770B\u5939\u51FB","Jump to pincer"):T("\u8DF3\u5230\u7CBE\u5F69\u65F6\u523B","Skip to highlight"))),ce("autoCam").hidden=ce("jumpClip").hidden=!i,Zn&&(z.me.name="APEX"),Nr=[],ce("moment").hidden=!0,ys=Xv(z,bA),ce("hud").classList.toggle("observing",St),ce("watching").disabled=Zn,ce("broadcastBar").hidden=!0,ce("sign").hidden=!0,ce("sign").label=null,ce("scope").hidden=!z.district,Io(!1),z.assisted=St,ff=-1,ce("watching").hidden=!St,ce("order").hidden=At!==0||St,et("watching",Zn?T("\u7EAF\u89C2\u6218\u3000/\u3000","Spectating / ")+z.focus.name:(n?T("\u7ECF\u5178\u56DE\u653E 3.0\u3000#","Classic 3.0 #"):T("AI \u89C2\u6218\u3000#","AI match #"))+z.seed+T("\u3000/\u3000T \u63A5\u7BA1"," / T to ride")),et("total","/ "+z.left),rr&&(gs=2),Ti.reset(),z.intro=1,ce("jumpKey").hidden=ce("jumpTouch").hidden=!1,ce("tier").hidden=ce("ready").hidden=!1,_s("start"),ca=2.95,Co=performance.now(),$l=0,pf="",ec="",tc=0,fa.length=0,et("posLabel",T("\u5B58\u6D3B","Alive")),et("note",""),et("count","3"),ar||nr("tick"),jy()}function xf(t,e,n,i){et("tag",t),et("title",e),ce("copy").innerHTML=n,ce("resume").firstElementChild.textContent=i,ce("resultScores").hidden=!0,ce("again").hidden=tt!=="pause",ce("highlights").hidden=tt!=="result",ce("review").hidden=tt!=="result",ce("back").hidden=tt==="guide",ce("back").querySelector("small").textContent=tt==="pause"?"B":"ESC"}function Zy(){_s("guide"),xf(T("\u8F66\u624B\u624B\u518C\u3000/\u30005.0","RIDER MANUAL\u3000/\u30005.0"),T("\u9A7E\u9A76\u6307\u5357","Rider Guide"),Gr?`
 <article class="keyboardGuide"><b>\u952E\u76D8\u9A7E\u9A76</b>\u3000A / D \u8F6C\u5411\uFF0CW \u52A0\u901F\uFF0CS \u5239\u8F66\u3002\u6309 Shift \u51B2\u523A\uFF0C\u7A7A\u683C\u817E\u8DC3\uFF0CC \u5207\u6362\u89C6\u89D2\u3002\u677E\u5F00\u6CB9\u95E8\u540E\u81EA\u52A8\u5DE1\u822A\u3002</article>
 <article class="touchGuide"><b>\u624B\u673A\u9A7E\u9A76</b>\u3000\u7528\u4E00\u6839\u62C7\u6307\u5728\u5DE6\u4E0B\u65B9\u6ED1\u6746\u4E0A\u5DE6\u53F3\u6ED1\u52A8\u3002\u8F7B\u63A8\u5FAE\u8C03\uFF0C\u63A8\u5230\u4E24\u7AEF\u6025\u8F6C\uFF0C\u6ED1\u8FC7\u4E2D\u70B9\u5C31\u80FD\u6362\u5411\uFF0C\u677E\u5F00\u56DE\u6B63\u3002\u8D5B\u8F66\u4F1A\u81EA\u52A8\u5DE1\u822A\u3002\u53F3\u624B\u53EF\u540C\u65F6\u52A0\u901F\u3001\u5239\u8F66\u3001\u817E\u8DC3\u6216\u51B2\u523A\u3002\u70B9\u76F8\u673A\u5207\u6362\u89C6\u89D2\u3002</article>
 <article><b>\u8F66\u961F\u6218 \xB7 Q</b>\u3000\u6309 Q \u6216\u70B9\u5F53\u524D\u6A21\u5F0F\u5FAA\u73AF\u5207\u6362\uFF0C\u672C\u5C40\u6301\u7EED\u751F\u6548\u3002\u9ED8\u8BA4\u300C\u63A9\u62A4\u6211\u300D\uFF0C\u961F\u53CB\u9884\u5224\u4F60\u7684\u8DEF\u7EBF\u5E76\u8BA9\u884C\uFF0C\u53D7\u8FFD\u51FB\u65F6\u7531\u4E00\u540D\u5408\u9002\u7684\u961F\u53CB\u5C1D\u8BD5\u89E3\u56F4\u3002\u300C\u6307\u6325\u6211\u300D\u4F1A\u6807\u8BB0\u961F\u53CB\u6B63\u5728\u8FFD\u8E2A\u7684\u5BF9\u624B\uFF0C\u9752\u8272\u4E09\u89D2\u548C\u96F7\u8FBE\u5149\u5708\u6807\u51FA\u76EE\u6807\uFF0C\u6309\u7BAD\u5934\u548C\u6362\u5C42\u63D0\u793A\u63A5\u8FD1\uFF0C\u4E0D\u753B\u5BFC\u822A\u7EBF\u3002\u300C\u5FFD\u7565\u6211\u300D\u8BA9\u5176\u4F59\u4E09\u4EBA\u72EC\u7ACB\u7EC4\u961F\u3002\u5DF2\u7ECF\u7559\u4E0B\u7684\u53CB\u519B\u5149\u5899\u4ECD\u6709\u4F24\u5BB3\u3002</article>
 <article><b>\u6218\u672F\u6258\u7BA1</b>\u3000\u70B9\u5C0F\u5730\u56FE\uFF08Z\uFF09\u6216\u6218\u672F\u4FEF\u89C6\uFF08X\uFF09\u81EA\u52A8\u9A7E\u9A76\u3002\u5730\u56FE\u4E2D\u53EF\u70B9\u8F66\u624B\u67E5\u770B\u914D\u5408\uFF0C\u4E5F\u80FD\u5207\u6362\u8F66\u961F\u6A21\u5F0F\u3002\u65E0\u961F\u53CB\u6216\u9009\u62E9\u300C\u5FFD\u7565\u6211\u300D\u65F6\u72EC\u7ACB\u9A7E\u9A76\u3002\u70B9\u300C\u63A5\u7BA1\u9A7E\u9A76\u300D\u6216\u518D\u6309\u539F\u952E\u8FD4\u56DE\u3002\u5F00\u56FE\u671F\u95F4\u4ECD\u4F1A\u51FA\u5C40\u3002</article>
 <article><b>\u5149\u5899\u751F\u5B58</b>\u3000\u540C\u8272\u4E3A\u961F\u53CB\uFF0C\u53CB\u519B\u5149\u5899\u540C\u6837\u81F4\u547D\u3002\u6BCF\u6BB5\u5899\u4FDD\u7559 ${Un} \u79D2\uFF0C\u51FA\u5C40\u540E\u4ECD\u7136\u6709\u6548\u3002\u6D45\u89D2\u53EF\u6ED1\u5F00\uFF0C\u6B63\u649E\u5916\u5899\u6216\u9AD8\u901F\u649E\u5165\u5149\u5899\u4F1A\u51FA\u5C40\u3002\u6309\u7A7A\u683C\u8DC3\u5347\uFF0C\u9760\u8FD1\u9AD8\u53F0\u8FB9\u6CBF\u6309\u7A7A\u683C\u98DE\u964D\u3002\u6D88\u8017 32% \u80FD\u91CF\uFF0C\u51B7\u5374 6 \u79D2\u3002</article>
 <article><b>\u63A7\u901F</b>\u3000\u751F\u5B58\u6A21\u5F0F\u4E0B\uFF0C\u677E\u6CB9\u95E8\u4EE5 130 km/h \u5DE1\u822A\u3002\u6309\u4F4F W \u63D0\u5230 162\uFF0C\u51B2\u523A\u6700\u9AD8 205\u3002\u5165\u5F2F\u70B9\u5239 S \u6536\u7D27\u8F6C\u5F2F\uFF0C\u6309\u4F4F\u964D\u81F3 90\u3002\u5239\u8F66\u4F18\u5148\u4E8E\u51B2\u523A\u3002</article>
 <article><b>\u6DF1\u7A7A\u67A2\u7EBD</b>\u3000${2*nt} \xD7 ${2*nt} \u7C73\u7684\u4E09\u5C42\u7ACB\u4F53\u7ADE\u6280\u573A\uFF1A\u5730\u9762\u300116 \u7C73\u4E2D\u5C42\u300132 \u7C73\u9876\u5C42\u3002\u6240\u6709\u8F66\u961F\u548C\u8F66\u624B\u90FD\u4ECE\u5730\u9762\u51FA\u53D1\uFF0C\u5404\u81EA\u7AD9\u5728\u573A\u5730\u56DB\u5468\u4E0D\u540C\u7684\u4F4D\u7F6E\u3002\u4E2D\u5C42\u662F\u4E00\u5708\u5BBD 114 \u7C73\u7684\u73AF\u5F62\u5E73\u53F0\uFF0C\u9876\u5C42\u738B\u5EA7\u60AC\u5728\u4E2D\u592E\u5185\u5EAD\u4E0A\u7A7A\uFF0C\u4E24\u5C42\u90FD\u662F\u534A\u900F\u660E\u7684\u7F51\u683C\u73BB\u7483\uFF0C\u4E0A\u4E0B\u5C42\u7684\u8F66\u548C\u5149\u5899\u4E92\u76F8\u770B\u5F97\u89C1\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u5404\u5C42\uFF1A\u5916\u5708\u5730\u9762\u767B\u4E0A\u4E2D\u5C42\uFF0C\u4E2D\u5C42\u5F15\u6865\u767B\u4E0A\u738B\u5EA7\uFF0C\u5185\u5EAD\u5761\u5728\u4E2D\u5C42\u4E0E\u5185\u5EAD\u5730\u9762\u4E4B\u95F4\u5F80\u8FD4\u3002\u4E2D\u5C42\u6BCF\u8FB9\u548C\u738B\u5EA7\u4E2D\u592E\u5404\u6709\u4E00\u4E2A\u6D1E\u53E3\uFF0C\u5730\u9762\u4E0A\u7684\u9EC4\u7EFF\u8272\u65B9\u6846\u6807\u51FA\u843D\u70B9\uFF1B\u4EFB\u4F55\u8FB9\u6CBF\u548C\u6D1E\u53E3\u90FD\u80FD\u76F4\u63A5\u843D\u4E0B\uFF0C\u9760\u8FD1\u65F6\u6309\u7A7A\u683C\u98DE\u964D\uFF0C\u4ECE\u9AD8\u5904\u622A\u51FB\u4E0B\u65B9\u7684\u5BF9\u624B\u3002\u5916\u5708\u5F27\u5F62\u5899\u53EF\u4EE5\u8D34\u58C1\uFF1A\u65F6\u901F\u8FBE\u5230 144 km/h \u540E\u659C\u5207\u5916\u6CBF\uFF0C\u5411\u573A\u5185\u8F6C\u5411\u79BB\u5899\uFF0C\u6216\u6309\u7A7A\u683C\u8E6C\u79BB\u3002\u6309 X \u5207\u6362\u6218\u672F\u4FEF\u89C6\u3002</article>
 <article><b>\u751F\u5B58\u699C</b>\u3000\u5355\u8F66\u7A81\u56F4\u6309\u5730\u56FE\u8BB0\u5F55\u672C\u673A\u524D\u5341\uFF0C\u5168\u7A0B\u624B\u52A8\u624D\u4E0A\u699C\uFF0C\u6309 Z \u6216 X \u542F\u7528\u6258\u7BA1\u540E\u672C\u5C40\u4E0D\u8BA1\u6392\u540D\u3002</article>
 <article><b>\u5C40\u5185\u79F0\u53F7</b>\u3000\u6BCF\u5C01\u9501\u4E00\u540D\u5BF9\u624B\uFF0C\u79F0\u53F7\u8FDB\u5EA6\u989D\u5916\u589E\u52A0 10 \u79D2\u3002\u7D2F\u8BA1\u8FBE\u5230 10\u300130\u300160\u3001120 \u79D2\u65F6\u5347\u7EA7\u79F0\u53F7\u548C\u8F66\u5C3E\u5149\u6548\u3002\u6BCF\u5C40\u91CD\u65B0\u5F00\u59CB\uFF0C\u8D5B\u8F66\u6027\u80FD\u548C\u751F\u5B58\u6210\u7EE9\u4E0D\u53D8\u3002</article>
 <article><b>\u5730\u56FE</b>\u3000\u6C89\u57CE\u96A7\u9053\u7528 16 \u6761\u53CC\u5411\u5761\u9053\u8FDE\u63A5\u5730\u9762\u4E0E\u5730\u4E0B 16 \u7C73\u7684\u8DEF\u7F51\uFF0C\u7EA2\u8272\u7AD6\u4E95\u53EF\u76F4\u63A5\u98DE\u964D\u3002\u6781\u591C\u5E73\u539F\u6CA1\u6709\u5761\u9053\uFF0C\u5229\u7528\u5916\u5899\u8D34\u58C1\u6539\u53D8\u8FFD\u51FB\u8DEF\u7EBF\u3002\u4E09\u5F20\u5730\u56FE\u5747\u53EF\u7528\u4E8E\u4E09\u79CD\u8D5B\u5236\u3002</article>
 <article><b>\u5355\u8F66\u7A81\u56F4</b>\u3000\u4F60\u4ECE\u5185\u5EAD\u51FA\u53D1\uFF0C\u56DB\u540D\u7CBE\u82F1\u4ECE\u4E1C\u5357\u897F\u5317\u540C\u65F6\u903C\u8FD1\u3002\u8FFD\u5175\u6CA1\u6709\u968F\u673A\u5931\u8BEF\u3002\u8D81\u4E24\u7FFC\u8FD8\u6CA1\u5408\u62E2\uFF0C\u5148\u627E\u51FA\u4E00\u6761\u9000\u8DEF\u3002</article>
 <article><b>\u78B0\u649E</b>\u3000\u91D1\u6807\u4EE3\u8868\u7CBE\u82F1\u8F66\u624B\u3002\u4FA7\u649E\u4F1A\u6270\u52A8\u91CD\u5FC3\uFF0C\u677E\u5F00\u65B9\u5411\u952E\u8BA9\u8F66\u8EAB\u56DE\u7A33\u3002\u731B\u70C8\u6216\u8FDE\u7EED\u649E\u8F66\u80FD\u4F7F\u53CC\u65B9\u6454\u5012\u51FA\u5C40\u3002</article>
 <article>\u80FD\u91CF\u81EA\u7136\u6062\u590D\uFF0C\u4FA7\u64E6\u4E0D\u56DE\u80FD\u3002\u8F66\u961F\u4F1A\u5206\u5934\u76EF\u9632\u6216\u96C6\u4E2D\u56F4\u5835\u3002\u4E09\u4EBA\u56F4\u5835\u65F6\uFF0C\u4E00\u4EBA\u8D34\u8EAB\u3001\u4E00\u4EBA\u6A2A\u5207\u3001\u4E00\u4EBA\u9884\u5224\u8DF3\u8DC3\u548C\u843D\u70B9\u3002\u5BF9\u624B\u65E0\u6CD5\u8D77\u8DF3\u65F6\uFF0C\u7B2C\u4E09\u4EBA\u4F1A\u5C01\u4F4F\u4FA7\u8DEF\u3002O \u5F00\u5C40\u7EAF\u89C2\u6218\uFF0CV \u89C2\u6218\u53EF\u7528 T \u63A5\u7BA1\u3002\u89C2\u6218\u6309 Z \u6253\u5F00\u6218\u672F\u677F\uFF0CN \u5207\u6362\u8F66\u624B\uFF0C\u8D5B\u540E\u6309 L \u56DE\u770B\u5149\u5899\u6216\u67E5\u770B\u5168\u7A0B\u8DEF\u7EBF\uFF0C\u6309 H \u56DE\u770B\u7CBE\u5F69\u7247\u6BB5\u5E76\u5BFC\u51FA MP4\u3002C \u53EF\u5207\u81F3\u5934\u76D4\u89C6\u89D2\u3002\u9996\u9875\u9009\u597D\u8D5B\u5236\u540E\uFF0C\u6253\u5F00\u300C\u89C2\u6218\u4E0E\u56DE\u653E\u300D\uFF0C\u70B9\u300C\u7CBE\u5F69\u56DE\u653E\u300D\u770B\u672C\u6A21\u5F0F\u7CBE\u9009\uFF0C\u70B9\u300C\u89C2\u770B\u5168\u5C40\u300D\u8DDF\u968F\u5BFC\u64AD\uFF0C\u6309 J \u8DF3\u5230\u7CBE\u5F69\u65F6\u523B\u3002\u56DE\u770B\u6CBF\u7528\u5F55\u5236\u65F6\u89C4\u5219\u3002</article>
 <div class="row">\u8F66\u5E93\u5207\u6362\u8D5B\u5236\u3000\uFF0F\u3000\u5F00\u5C40<strong>\u2190 \u2192\u3000/\u3000Enter</strong></div>
 <div class="row">\u8F6C\u5411\u3000\uFF0F\u3000\u52A0\u901F\u3000\uFF0F\u3000\u5239\u8F66<strong>A D\u3000/\u3000W\u3000/\u3000S</strong></div>
 <div class="row">\u817E\u8DC3\u3000\uFF0F\u3000\u51B2\u523A\u3000\uFF0F\u3000\u5207\u6362\u89C6\u89D2<strong>\u7A7A\u683C\u3000/\u3000Shift\u3000/\u3000C</strong></div>
 <div class="row">\u63A9\u62A4\u6211 \uFF0F \u6307\u6325\u6211 \uFF0F \u5FFD\u7565\u6211<strong>Q</strong></div>
 <div class="row">\u6682\u505C\u3000\uFF0F\u3000\u91CD\u5F00\u3000\uFF0F\u3000\u58F0\u97F3<strong>Esc\u3000/\u3000R\u3000/\u3000M</strong></div>`:`
 <article class="keyboardGuide"><b>Keyboard controls</b> Steer with A / D, accelerate with W and brake with S. Use Shift to boost, Space to jump and C to switch views. Release W to cruise.</article>
 <article class="touchGuide"><b>Touch controls</b> Slide one thumb along the lower left steering pad. Move a little for a gentle turn, press either end for a tight turn, or slide across to reverse. Release to straighten. The bike cruises automatically. Use your other thumb for gas, brake, jump or boost. Tap the camera to change view.</article>
 <article><b>Team Battle \xB7 Q</b> Press Q or tap the current mode to cycle. You start in Cover Me. Teammates try to leave your line clear and one nearby rider can intercept a pursuer. In Guide Me, follow the cyan marker and radar ring to an opponent a teammate is tracking. Arrows and level cues replace a route line. In Ignore Me, the other three ride as a squad of their own. Your choice lasts until you switch or restart.</article>
 <article><b>Autopilot</b> Open the map (Z) or overhead view (X) to hand over control. Select riders to see assignments. Autopilot rides independently in Ignore Me or with no teammates left. Choose Take over or press the same key again to return. You can still be eliminated.</article>
 <article><b>Light walls</b> Matching colors are teammates. All walls are lethal, even your own. They last ${Un} seconds, even after a crash. Glancing hits can slide off. Press Space to jump or dive near an edge. Each jump costs 32% energy and takes 6 seconds to recharge.</article>
 <article><b>Speed</b> Cruise at 130 km/h. Hold W for 162 or boost up to 205. Tap S to tighten a turn or hold it to slow to 90. Braking overrides boost.</article>
 <article><b>Deep Space Nexus</b> The arena spans ${2*nt} \xD7 ${2*nt} m. Everyone starts at ground level. Green ramps connect the outer floor to the 114 m wide terrace at 16 m, the terrace to the central crown at 32 m, and the terrace to the inner court. Both decks are transparent. Green frames mark the shafts below. Drop through an opening or dive off an edge to intercept riders below. Approach the curved outer wall at an angle at 144 km/h or faster to ride it. Steer inward or jump to detach.</article>
 <article><b>Scores</b> The local top 10 tracks manual 1 vs 4 runs per arena. Using autopilot (Z or X) makes a run unranked.</article>
 <article><b>Titles</b> Each KO adds 10 seconds toward your title. Reach 10, 30, 60 and 120 seconds to upgrade your title and exhaust glow. These reset each match and never change performance or survival time.</article>
 <article><b>Arenas</b> Sunken City has 16 two-way ramps to a lower road network 16 m underground. Drop through the red shafts. Polar Night has no ramps. Ride the outer wall to change direction. All arenas support all three modes.</article>
 <article><b>Breakout</b> You start in the inner court. Four elite hunters close in from four sides with no random lapses. Find an exit before the flanks close.</article>
 <article><b>Collisions</b> Gold marks identify elite riders. Release steering to recover after a side hit. Heavy or repeated impacts can take both riders out. Energy regenerates over time. Grazing a wall gives no energy.</article>
 <article><b>Squads and replays</b> Riders can split up or surround a target. One shadows, another cuts across, and a third covers the landing or closes a side lane. Press O to spectate, or V to watch with the option to take over with T. Z opens tactics and N switches riders. After a match, L shows the walls and full tracks. H opens highlights and MP4 export. In the garage, choose a mode, then select Highlights under Watch &amp; Replays. Choose Full match for directed playback and J to skip ahead. Replays use the original rules.</article>
 <div class="row">Change mode / Start<strong>\u2190 \u2192 / Enter</strong></div>
 <div class="row">Steer / Gas / Brake<strong>A D / W / S</strong></div>
 <div class="row">Jump / Boost / Camera<strong>Space / Shift / C</strong></div>
 <div class="row">Cover Me / Guide Me / Ignore Me<strong>Q</strong></div>
 <div class="row">Pause / Restart / Sound<strong>Esc / R / M</strong></div>`,T("\u8FD4\u56DE\u8F66\u5E93","Garage"))}function _f(){["ride","start"].includes(tt)&&(ky=tt,_s("pause"),xf(T("\u6682\u505C\u83DC\u5355","SESSION PAUSED"),T("\u6BD4\u8D5B\u6682\u505C","Paused"),`<article>${(z.district?z.layout.name:T("\u7ECF\u5178\u56DE\u653E","Classic replay"))+T("\u3000 /\u3000\u5269\u4F59 "," / ")+z.left+T(" \u8F86"," left")}\u3000 \xB7\u3000${xs(z.time)}</article>
 <article>${St?(Zn?T("\u7EAF\u89C2\u6218\uFF0C\u5168\u573A\u7531 AI \u9A7E\u9A76\u3002","All riders are AI-controlled. "):T("AI \u89C2\u6218\uFF0C\u6309 T \u63A5\u7BA1\u539F\u8F66\u624B\u3002","Press T to take over your bike. "))+T("\u6309 Z \u663E\u793A\u5B9E\u65F6\u6218\u672F\uFF0CN \u5207\u6362\u8F66\u624B\uFF0CC \u5207\u6362\u89C6\u89D2\u3002","Z opens tactics, N switches riders and C changes the camera."):z.classic?T("\u7ECF\u5178 3.0 \u56DE\u653E\u4FDD\u7559\u539F\u59CB\u573A\u5730\u4E0E 13 \u79D2\u5149\u5899\u3002","Classic 3.0 retains the original arena and 13-second walls."):z.layout.top===2?AA:z.layout.description}</article>
 <div class="row">${T("\u58F0\u97F3","Sound")} <button id="sMute">${ms?T("\u5173\u95ED","Off"):T("\u5F00\u542F","On")}\u3000 [ M ]</button></div><div class="row">${T("\u89C6\u89D2","Camera")} <button id="sCam">${[T("\u8FFD\u8F66","Chase"),T("\u8FD1\u8DDD","Close"),T("\u9AD8\u4F4D","High"),T("\u5934\u76D4","Helmet")][gs]}\u3000 [ C ]</button></div>`,T("\u7EE7\u7EED\u6BD4\u8D5B","Resume")),ce("sMute").onclick=mm,ce("sCam").onclick=gm)}function mm(){ms=!ms,Fr(),ef(ms),ce("wave").setAttribute("d",ms?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14"),ce("sMute")&&et("sMute",(ms?T("\u5173\u95ED","Off"):T("\u5F00\u542F","On"))+"\u3000 [ M ]")}function gm(){z&&(z.directed=!1),z?.overview&&Mf(),gs=(gs+1)%4,ce("sCam")&&et("sCam",[T("\u8FFD\u8F66","Chase"),T("\u8FD1\u8DDD","Close"),T("\u9AD8\u4F4D","High"),T("\u5934\u76D4","Helmet")][gs]+"\u3000 [ C ]")}function RA(){_s("result"),Nr=ys.reel.clips(),ce("highlights").disabled=!Nr.length,ce("highlights").firstElementChild.textContent=Nr.length?T("\u7CBE\u5F69\u56DE\u653E\u3000\xB7\u3000","Highlights \xB7 ")+lc(Nr.length):T("\u672C\u5C40\u6682\u65E0\u7CBE\u5F69\u7247\u6BB5","No highlights this match"),ce("highlights").lastElementChild.hidden=!Nr.length;let t=!Zn&&z.rank===1&&z.allies>0;t&&nr("win");let e=(a,o)=>'<div class="row">'+a+"<strong>"+o+"</strong></div>",n=0,i=!1;try{let a="rift.1.wins."+At;n=+localStorage.getItem(a),!z.assisted&&t&&(n=n+1,localStorage.setItem(a,String(n)),i=!0)}catch{n=0}if(Zn){let a=z.bikes.find(l=>l.alive),o=a?At===0?[T("A \u961F","Team A"),T("B \u961F","Team B"),T("C \u961F","Team C"),T("D \u961F","Team D")][a.team]:At===1?a.team?T("\u8FFD\u51FB\u961F","Hunters"):T("\u72EC\u884C\u8F66\u624B","Solo rider"):a.name:"";xf(Yi[At]+T("   /   \u7EAF\u89C2\u6218"," / Spectator"),a?o+T("\u83B7\u80DC",At===1&&a.team?" win":" wins"):T("\u5168\u5458\u51FA\u5C40","No survivors"),e(T("\u6BD4\u8D5B\u65F6\u957F","Duration"),xs(z.time))+e(T("\u5B58\u6D3B\u8F66\u624B","Riders left"),z.left+" / "+z.bikes.length)+e(T("\u5BF9\u5C40\u7F16\u53F7","Match"),"#"+z.seed),z.replay?T("\u91CD\u770B\u672C\u5C40","Replay match"):T("\u518D\u770B\u4E00\u5C40","Watch another"));return}let r=rc.book.submit(z),s=e(T("\u4E2A\u4EBA\u5B58\u6D3B","Survival time"),xs(z.me.deadAt??z.time))+e(At===0?T("\u5168\u961F\u5C01\u9501","Team eliminations"):T("\u5C01\u9501\u5BF9\u624B","Eliminations"),z.me.squad.reduce((a,o)=>a+o.kills,0))+e(T("\u5BF9\u5C40\u7F16\u53F7","Match"),"#"+z.seed)+(!St&&!z.classic?e(T("\u672C\u5C40\u79F0\u53F7","Title"),ql(z.me,z.time).name):"")+(n?e(T("\u7D2F\u8BA1\u80DC\u573A","Total wins"),n):"");At===1&&!z.classic&&!St&&(s+=r?e(r.best?T("\u5237\u65B0\u7EAA\u5F55","New record"):T("\u672C\u673A\u6700\u4F73","Local best"),xs(r.record.ticks/120)):"<article>"+T("\u63A5\u7BA1\u6216\u6258\u7BA1\u7684\u5BF9\u5C40\u4E0D\u8BA1\u5165\u751F\u5B58\u699C\u3002","Takeovers and autopilot runs are unranked.")+"</article>"),xf((z.classic?T("\u7ECF\u5178 3.0","Classic 3.0"):Yi[At])+"   /   "+(St?T("AI \u89C2\u6218","AI match"):T("\u751F\u5B58\u8D5B","SURVIVAL")),t?At===0?T("\u8F66\u961F\u80DC\u5229","Team victory"):T("\u6700\u540E\u751F\u8FD8","Last rider"):z.left?At===1?T("\u7A81\u56F4\u5931\u8D25","Caught"):(At===0?T("\u8F66\u961F","Team "):"")+T("\u7B2C "+z.rank+" \u540D","Rank #"+z.rank):T("\u5168\u5458\u51FA\u5C40","No survivors"),(pf?"<article>"+pf+"</article>":"")+s,St?T("\u518D\u6B21\u89C2\u6218","Watch again"):T("\u518D\u6765\u4E00\u5C40","Play again")),At===1&&!z.classic&&!St&&(ce("resultScores").hidden=!1,et("resultScores",z.layout.name+T(" \xB7 \u751F\u5B58\u699C"," \xB7 Scores")+(r?.rank?"  #"+r.rank:"")+(r?.temporary?T(" \xB7 \u4E34\u65F6"," \xB7 Session"):"")+"  \u2197"))}function vf(){ar=!1,Zn=St=rr=!1,Nr=[],ys=null,ce("watching").hidden=!0,gs=0,_s("home"),z=null,Ti.reset()}function dm(){tt==="pause"?(_s(ky),Co=performance.now(),Fr()):tt==="guide"?vf():["home","result"].includes(tt)&&Ro()}function $y(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>ce("full").hidden=!0):document.documentElement.webkitRequestFullscreen?.()}var Or=ce("broadcast");Or.onclick=t=>{if(t.target!==Or)return;let{left:e,right:n,top:i,bottom:r}=Or.getBoundingClientRect();(t.clientX<e||t.clientX>n||t.clientY<i||t.clientY>r)&&Or.close()};for(let[t,e]of Object.entries({start:Ro,hold:_f,order:pm,spectate:()=>Or.showModal(),dismiss:()=>Or.close(),observe:()=>Vr(!1,!0),intel:fm,switchCam:By,rate:Hy,autoCam:Gy,jumpClip:Wy,highlights:Fy,review:Oy,scope:Mf,liveMap:fm,angle:gm,grade:Xy,watch:()=>Vr(),featured:()=>Vr(!0),spotlight:Ny,watching:qy,squad:()=>sr(0),hunt:()=>sr(1),solo:()=>sr(2),resultScores:()=>rc.show("leaderboard"),resume:dm,help:Zy,again:Ro,back:vf,audio:mm,full:$y}))ce(t).onclick=()=>{Or.open&&t!=="dismiss"&&Or.close(),e(),ce(t).blur()};var Ql=null;ce("garage").onpointerdown=t=>{Ql=t.clientX,t.currentTarget.setPointerCapture(t.pointerId)};ce("garage").onpointermove=t=>{Ql!==null&&(Ti.orbit((t.clientX-Ql)*.009),Ql=t.clientX)};ce("garage").onlostpointercapture=()=>Ql=null;ce("touch").oncontextmenu=t=>t.preventDefault();function Jy(){Jl()&&ic()}addEventListener("orientationchange",Jy);matchMedia("(orientation: portrait)").addEventListener("change",Jy);for(let t of[Dy,zy])t.addEventListener("change",Uy);addEventListener("pointerdown",t=>{t.pointerType==="touch"?mf(!0):t.pointerType==="mouse"&&mf(!1)},!0);addEventListener("keydown",t=>{let e=t.code;if(!(t.metaKey||t.altKey||t.ctrlKey)&&(/^(Key[WASDQ]|Arrow.*|Space|Enter|ShiftLeft|ShiftRight)$/.test(e)&&mf(!1),!rc.panel.open)){if(Or.open){!t.repeat&&(e==="KeyO"||e==="KeyV")&&ce(e==="KeyO"?"observe":"watch").click();return}if(!(yf.visible()||Br.key(t))){if(e==="KeyH"&&tt==="result"){Fy();return}(e==="Enter"||e==="Space"&&tt==="home")&&document.activeElement?.tagName==="BUTTON"&&document.activeElement.matches(":focus-visible")&&!document.activeElement.closest("[hidden]")||((e.startsWith("Arrow")||["Space","Enter","Escape"].includes(e))&&t.preventDefault(),!t.repeat&&(nc.down(e),e==="KeyZ"&&fm(),e==="KeyL"&&Oy(),e==="KeyN"&&By(),e==="KeyY"&&Hy(),e==="KeyD"&&Gy(),e==="KeyJ"&&Wy(),e==="KeyO"&&tt==="home"&&Vr(!1,!0),e==="KeyT"&&qy(),e==="KeyQ"&&pm(),e==="KeyX"&&Mf(),e==="KeyV"&&tt==="home"&&Vr(),e==="KeyG"&&Xy(),e==="KeyM"&&mm(),e==="KeyF"&&$y(),e==="KeyC"&&gm(),e==="Enter"&&dm(),e==="KeyR"&&["pause","ride","result","end","start"].includes(tt)&&Ro(),e==="KeyB"&&tt==="pause"&&vf(),(e==="Escape"||e==="KeyP")&&(tt==="pause"?dm():["guide","result"].includes(tt)?vf():_f()),tt==="home"&&(["KeyA","ArrowLeft"].includes(e)&&sr((At+2)%3),["KeyD","ArrowRight"].includes(e)&&sr((At+1)%3),e==="KeyH"&&Zy())))}}});addEventListener("keyup",t=>nc.up(t.code));addEventListener("blur",()=>{ic(),_f()});document.addEventListener("visibilitychange",()=>{document.hidden&&_f(),Co=performance.now()});function IA(){let t=EA,e=176/(z.district?nt:156);if(t.clearRect(0,0,430,430),t.lineJoin="round",t.lineCap="round",t.fillStyle="#06132291",t.beginPath(),t.roundRect(39,39,352,352,z.district?Dt*e:0),t.fill(),t.strokeStyle="#ffcb9c",t.lineWidth=3,t.stroke(),z.district){t.strokeStyle="#42ebff99";let i=wt*e;t.beginPath(),t.roundRect(39+i,39+i,352-2*i,352-2*i,Dt*e-i),t.lineWidth=2,t.stroke()}for(let i of z.district?z.layout.depths:En.slice(1)){if(i.cuts){for(let a of i.cuts)t.fillStyle=a.shaft?"#ff648bbb":"#ffb45c5e",t.fillRect(215+a.x0*e,215+a.z0*e,(a.x1-a.x0)*e,(a.z1-a.z0)*e);continue}if(i.code==="BASE"||i.road)continue;let r=Math.abs(i.height(z.focus.x,z.focus.z)-z.focus.y)<4;t.fillStyle=z.district?i.h>20?"#b18fff66":"#28e9c94a":i.axis?"#ffb9797a":Math.max(i.h,i.end)>15?"#b18fff51":"#28cfe942",t.strokeStyle=r?"#e7fcffcc":z.district?"#7dffe066":"#79e5ff55",t.lineWidth=1.5;let s=[215+i.x0*e,215+i.z0*e,(i.x1-i.x0)*e,(i.z1-i.z0)*e];t.fillRect(...s),t.strokeRect(...s)}if(z.district){t.lineWidth=1.6,t.strokeStyle="#7dbcde88",t.beginPath();let i=60*e;t.roundRect(39+i,39+i,352-2*i,352-2*i,(Dt-60)*e),t.stroke();for(let r of z.layout.skyways){t.beginPath();for(let[a,o]of[[0,-vn],[r.span,-vn],[r.span,vn],[0,vn]]){let l=r.point(a,o);t.lineTo(215+l.x*e,215+l.z*e)}t.closePath();let s=r===z.focus.deck.road||r===z.focus.squad.runner?.shortcut?.road;t.fillStyle=s?"#c3ff586e":"#c3ff5825",t.strokeStyle=s?"#d7ff71":"#cdff7788",t.fill(),t.stroke()}}let n=St||!z.me.alive?z.focus.target:us(z);for(let i=z.bikes.length-1;i>=0;i--){let r=z.bikes[i],s=r.team?r.dye:vs[Hr],a=215+r.x*e,o=215+r.z*e;{t.globalAlpha=Math.abs(r.y-z.focus.y)>5?.4:1,t.strokeStyle=s;for(let l of[!1,!0]){t.globalAlpha=l?.98:.19,t.lineWidth=l?4:2,t.beginPath();let c=!1;for(let u of r.trail)Math.abs(u.y-z.focus.y)<4===l?(t[c?"lineTo":"moveTo"](215+u.x*e,215+u.z*e),c=!0):c=!1;t.stroke()}t.globalAlpha=Math.abs(r.y-z.focus.y)>5?.52:1}if(!r.alive){t.globalAlpha=1;continue}r.elite&&(t.strokeStyle="#ffdc6b",t.lineWidth=3.6,t.beginPath(),t.moveTo(a,o-16),t.lineTo(a+15,o),t.lineTo(a,o+16),t.lineTo(a-15,o),t.closePath(),t.stroke()),t.save(),t.translate(a,o),t.rotate(Math.atan2(r.f.x,-r.f.z)),t.beginPath(),i!==z.focus.i?t.arc(0,0,8,0,Math.PI*2):(t.moveTo(0,-18),t.lineTo(13,14),t.lineTo(0,9),t.lineTo(-13,14),t.closePath()),t.lineWidth=i?3:4,t.fillStyle=s,t.strokeStyle=i?"#0c1327":"white",t.fill(),t.stroke(),t.restore(),t.globalAlpha=1}At===0&&n?.alive&&(t.beginPath(),t.arc(215+n.x*e,215+n.z*e,20+3*Math.sin(z.time*7),0,Math.PI*2),t.strokeStyle="#061222",t.lineWidth=9,t.stroke(),t.strokeStyle=St||!z.me.alive?"#fff4c6":"#52fff2",t.lineWidth=5,t.stroke())}function Mf(){!z?.district||z.crashView||!["start","ride","pause"].includes(tt)||(z.directed=!1,z.overview=!z.overview,Io(!1))}function PA(t){let e=ce("sign"),n="",i=us(z);if(i){let{direction:s,cue:a,metres:o}=ap(t,i);n=[i.name,o+T(" \u7C73"," m"),s,a].filter(Boolean).join(" \xB7 ")}else if(!t.bank&&t.alive){if(t.deck.road&&!t.air){let s=t.deck.road,a=s.s(t.x,t.z),o=t.f.x*s.dx+t.f.z*s.dz>0?s.span-a:a;n=s.label+T("\u3000 /\u3000 \u51FA\u53E3 "," / Exit ")+Math.max(0,Math.round(o))+" M"}else if(!t.air&&t.y>=z.layout.base-.01){let s=165;for(let a of z.layout.mouths){if(Math.abs(a.y-t.y)>1)continue;let o=a.x-t.x,l=a.z-t.z,c=o*t.f.x+l*t.f.z,u=o*t.r.x+l*t.r.z;c>24&&c<s&&Math.abs(u)<85&&c>Math.abs(u)*.65&&t.f.x*a.fx+t.f.z*a.fz>.38&&(s=c,n=(u<-9?T("\u2196\u3000\u5DE6\u5207","\u2196 Bear left"):u>9?T("\u53F3\u5207\u3000\u2197","Bear right \u2197"):T("\u2191\u3000\u76F4\u884C","\u2191 Straight"))+"\u3000 /\u3000 "+(a.road.kind==="tunnel"?a.up?T("\u4E0A\u884C ","Up "):T("\u4E0B\u884C ","Down "):"")+a.road.label+"\u3000 "+Math.round(Math.hypot(o,l))+" M")}if(!n&&t.y<-8){let a=1/0;for(let o of z.layout.mouths){if(!o.up||Math.abs(o.y-t.y)>1)continue;let l={x:o.x-o.fx*32,z:o.z-o.fz*32,y:o.y},{direction:c,metres:u}=ap(t,l);u>=a||(a=u,n=c+T(" \xB7 \u4E0A\u884C\u901A\u9053 "," \xB7 Exit ")+String(o.road.id).padStart(2,"0")+" \xB7 "+Math.round(Math.hypot(o.x-t.x,o.z-t.z))+" M")}}}}let r=t.squad.runner;if(!n&&r?.alive&&r.shortcut&&r!==t&&At!==2){let s=r.shortcut;n=r.name+(s.arrived?T("\u3000\u524D\u65B9\u62E6\u622A\u3000"," intercepting "):T("\u3000\u659C\u6865\u8FC2\u56DE\u3000"," flanking "))+s.enemy.name}if(e.hidden===!!n&&(e.hidden=!n),n){let s=i?"mark":"chord";e.dataset.kind!==s&&(e.dataset.kind=s,e.label=null,e.replaceChildren(document.createElement("b"))),e.firstChild.textContent!==n&&(e.firstChild.textContent=n)}}function jy(){z.crashView&&z.mapPilot&&(z.overview=!1,Br.close()),ce("destroyed").hidden=!z.crashView,ce("scope").disabled=!!z.crashView,z.mapPilot&&(!z.me.alive||z.over)&&Io(!1),z.mapPilot&&et("pilot",Zl(z)),ce("liveMap").disabled=tt!=="ride"||ar||!!z.crashView;let t=z.focus,e=z.elites?.filter(o=>o.alive).map(o=>o.name).join("\u3000");et("elite",e?T("\u7CBE\u82F1\u3000","Elite  ")+e:"");let n=t.alive&&(t.stress>.28||Math.abs(t.sway||0)>.19);ce("recovery").classList.toggle("onRail",!!t.bank&&!n),ce("recovery").hidden=!n&&!t.bank,(n||t.bank)&&et("recovery",n?T("\u5E73\u8861\u3000","Balance  ")+Math.round(Math.max(0,1-t.stress)*100)+"%":(t.bank.bend?T("\u8D34\u58C1\u8FC7\u5F2F","Banked turn"):T("\u8D34\u58C1\u884C\u9A76","Wall ride"))+(Jl()?T("\u3000/\u3000\u817E\u8DC3\u8E6C\u79BB"," / Jump off"):T("\u3000/\u3000\u7A7A\u683C \u8E6C\u79BB"," / Space to jump off")));let i=z.left===2&&z.teams===2&&t.alive&&!z.classic;if(i){let o=z.bikes.find(l=>l.alive&&l!==t);et("status",T("\u6700\u7EC8\u5BF9\u51B3\u3000/\u3000","Duel / ")+o.name+"\u3000"+Math.round(t.p.distanceTo(o.p))+" M")}else if(At===0){let o=z.squads.map((l,c)=>'<span style="color:'+(c?l[0].dye:vs[Hr])+'">'+(Zn?[T("A \u961F","Team A"),T("B \u961F","Team B"),T("C \u961F","Team C"),T("D \u961F","Team D")]:[T("\u6211\u65B9","Us"),T("\u9752\u961F","Cyan"),T("\u73AB\u961F","Rose"),T("\u7D2B\u961F","Violet")])[c]+" "+l.filter(u=>u.alive).length+"</span>").join("");(ce("status").standings!==o||!ce("status").firstElementChild)&&(ce("status").standings=o,ce("status").innerHTML=o)}else et("status",z.classic?T("\u7ECF\u5178 3.0\u3000/\u3000#598945","Classic 3.0 / #598945"):"");ce("broadcastBar").hidden=ar||z.crashView||!(tt==="ride"&&(St||!z.me.alive)),ce("broadcastBar").hidden||(et("rate",(bo?"":T("\u81EA\u52A8 ","Auto "))+Vy()+"\xD7"),z.replay&&et("autoCam",z.directed?T("\u5BFC\u64AD\u4E2D","Directed"):T("\u6062\u590D\u5BFC\u64AD","Auto cam"))),ce("hud").classList.toggle("observing",St||!z.me.alive),Zn?et("watching",(z.replay?T("\u7CBE\u9009\u56DE\u653E","Replay"):T("\u7EAF\u89C2\u6218","Spectator"))+"\u3000/\u3000"+t.name+"\u3000#"+z.seed):St&&z.me.alive&&!z.classic?et("watching",T("\u89C2\u6218\u3000/\u3000","Watching / ")+t.name+(Jl()?T("\u3000\xB7\u3000\u70B9\u51FB\u63A5\u7BA1"," \xB7 Tap to ride"):T("\u3000\xB7\u3000T \u63A5\u7BA1"," \xB7 T to ride"))):!z.me.alive&&t.alive&&(ce("watching").hidden=!1,et("watching",T("\u5DF2\u51FA\u5C40\u3000/\u3000\u8DDF\u968F ","Out / Following ")+t.name)),et("tier",(t.bank?T("\u8D34\u58C1","Wall"):t.air?T("\u817E\u7A7A","Air"):t.deck.road?t.deck.road.label:t.deck.axis?T("\u5761\u9053","Ramp"):z.layout?.base<0&&t.y<-6?T("\u5730\u4E0B","Underground"):[T("\u5730\u9762","Ground"),T("\u4E2D\u5C42","Terrace"),T("\u9876\u5C42","Crown")][jg(t.y)])+"  /  "+Math.round(t.y)+" M"),z.directed||z.overview?ce("sign").hidden=!0:z.district&&PA(t),et("rank",z.left),et("elapsed",xs(z.time)),et("speed",String(Math.round((t.alive?t.speed:0)*3.6)).padStart(3,"0")),At===0&&et("order",(io[z.squadMode]||"")+(Jl()?"  \u21BB":"  [Q]")),ce("order").hidden=At!==0||!z.me.alive||i||St||!z.district||z.allies<2||tt!=="ride";let r=!St&&!z.classic&&z.me.alive?ql(z.me,z.time):null,s=T("\u5C01\u9501 ","KOs ")+t.kills;et("lap",r?r.name+" \xB7 "+s:s),ce("lap").style.color=r?.color??"",ce("titleProgress").hidden=!r,ce("titleProgress").hidden||(ce("titleProgress").style.color=r.color,ce("titleProgress").style.setProperty("--earned",r.progress.toFixed(3))),r&&r.tier>(z.lastTier??0)&&(ec="\u2726 "+r.name,tc=z.time+1.5,z.lastTier=r.tier),ce("power").style.width=t.energy*100+"%",ce("power").style.background=t.team===0?vs[Hr]:t.dye,et("burn",t.braking?T("\u5236\u52A8","BRAKE"):t.boost?T("\u51B2\u523A\u4E2D","BOOSTING"):t.grind>0?T("\u4FA7\u64E6\u6ED1\u884C","Glancing hit"):t.energy<=.14?T("\u6062\u590D\u4E2D","Charging"):T("\u51B2\u523A","BOOST"));let a=t.braking?"brake":t.boost?"boost":"drive";if(ce("dash").dataset.gear!==a&&(ce("dash").dataset.gear=a),et("percent",Math.round(t.energy*100)+"%"),et("ready",t.alive?t.jumpLock>0?T("\u8DC3\u5347\u51B7\u5374 ","Jump in ")+t.jumpLock.toFixed(1)+"s":t.energy<.32?T("\u8DC3\u5347 \xB7 \u80FD\u91CF\u4E0D\u8DB3","Jump \xB7 Low energy"):Jl()?T("\u817E\u8DC3\u5C31\u7EEA","Jump ready"):T("\u7A7A\u683C   /   \u8DC3\u5347\u5C31\u7EEA","Space / Jump ready"):""),ce("ready").style.color=t.energy>=.32&&t.jumpLock<=0?"#99fffa":"#ffb581",tt==="ride"){let o=z.time<1.65&&!St?[T("\u540C\u8272\u961F\u53CB\u3000\xB7\u3000\u53CB\u4F24\u5F00\u542F","Same color \xB7 Friendly fire on"),T("\u51B2\u51FA\u5305\u56F4\uFF0C\u6D3B\u5230\u6700\u540E","Break through and survive"),T("\u5404\u81EA\u4E3A\u6218","Every rider for themselves")][At]:"",l=!St&&z.me.alive&&z.bikes[z.me.task?.helper],c=l?.alive&&l.task?.protect===z.me.i?l.name+(l.task.phase==="screen"?T("\u3000\u4FA7\u7FFC\u63A9\u62A4"," covering your flank"):T("\u3000\u6B63\u5728\u89E3\u56F4"," intercepting")):"";for(et("note",z.crashView?"":z.directed&&z.program.at()[3]||(z.time<tc?ec:c||o));fa.length&&fa[0].at+2<z.time;)fa.shift();ce("ticker").innerHTML=fa.map(u=>u.text).join("<br>")}else et("ticker","");(ff<0||z.time-ff>.045||z.over)&&(IA(),ff=z.time)}var ua=0,Iy=0,To=0,Kl=0,ha=1,df=0;function LA(t){if(jl||t<=0||!Number.isFinite(t)||(To+=Math.min(t,.1),df++,To<.45))return;let e=To/df;Kl=e<.0178?Kl+To:0;let n=ha;e>.0215?n=Math.max(.56,ha-(e>.034?.28:.16)):Kl>=4&&(n=Math.min(1,ha+.12)),ha!==n&&(ha=n,Kl=0,Ti.quality(ha)),df=To=0}function Eo(t){let e=(t-Co)/1e3,n=ie(e,0,.1);if(Co=t,document.hidden){requestAnimationFrame(Eo);return}if(yf.visible()){requestAnimationFrame(Eo);return}if(Br.paused()){Ur(null),requestAnimationFrame(Eo);return}if(tt==="ride"&&ar){let r=performance.now()+16;for(;z.stepN<z.program.jump&&!z.over&&performance.now()<r;)z.step(1/120,null),ys.sample();if(z.stepN<z.program.jump&&!z.over){requestAnimationFrame(Eo);return}ar=!1,gf(),n=0}let i=z?.time;if(Iy+=n,tt==="start"){let r=Math.ceil(ca);ca-=n,z.intro=ie((ca-.5)/2.45,0,1),ca<=0?(tt="ride",ua=0,nr("go"),et("count",T("\u51FA\u53D1","GO"))):Math.ceil(ca)!==r&&(et("count",Math.ceil(ca)),nr("tick"))}else if(tt==="ride"){ua=Math.min(.15,ua+n*Vy());let r=nc.read(),s=performance.now()+9;for(;ua>=1/120&&!z.over&&(z.step(1/120,$v(z,St,r)),gf(),Ti.track(z),ys.sample(),nc.advance(r,1/120,z.me.jumpLock),ua-=1/120,!(ua>=1/120&&performance.now()>=s)););(z.time>.67||z.crashView)&&et("count",""),jy(),Ur(z,St||z.mapPilot||!z.me.alive),z.over&&($l=.84,_s("end"),et("note",""),et("count",""),ce("watching").hidden=!0)}else tt==="end"&&($l-=n,$l<.55&&et("count",Zn?T("\u7ED3\u675F","FINISH"):z.allies?T("\u83B7\u80DC","WIN"):T("\u51FA\u5C40","OUT")),$l<0&&RA());if(Br.tick(n),!Br.visible()&&tt!=="pause"&&tt!=="result"){let r=z&&z.time>i?z.time-i:n;Ti.render(z,r,z?.crashView?0:gs,Iy,z?.directed&&!z.intro?z.program.lens:null),LA(e)}requestAnimationFrame(Eo)}Yy();Ti.render(null,0,0,0);ce("loading").hidden=!0;var Ao=new URLSearchParams(location.hash.slice(1)),Py=of.indexOf(Ao.get("watch")),Ly=of.indexOf(Ao.get("highlights")),hm=of.indexOf(Ao.get("replay"));if(Ao.get("replay")==="team-3")sr(0),Vr(em,!0),addEventListener("pointerdown",Fr,{once:!0});else if(Ly>=0)sr(Ly),Ny(),addEventListener("pointerdown",Fr,{once:!0});else if(hm>=0)sr(hm),Vr(_o[hm],!0),addEventListener("pointerdown",Fr,{once:!0});else if(Py>=0){sr(Py);let t=Number(Ao.get("arena"));Dn.has(t)&&rc.select(t);let e=Number(Ao.get("seed"));Vr(!1,!0,Number.isInteger(e)&&e>0&&e<=9999999?e:void 0),addEventListener("pointerdown",Fr,{once:!0})}Co=performance.now();requestAnimationFrame(Eo);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
