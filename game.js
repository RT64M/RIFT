(()=>{var km=Object.defineProperty;var v1=(t,e,n)=>e in t?km(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var y1=(t,e)=>{for(var n in e)km(t,n,{get:e[n],enumerable:!0})};var Uo=(t,e,n)=>v1(t,typeof e!="symbol"?e+"":e,n);function _1(t){return/^zh(?:$|[-_])/i.test(t)?"zh-CN":"en"}var Cf=typeof document>"u"?"zh-CN":_1(navigator.language||navigator.languages?.[0]||"en"),qr=Cf==="zh-CN",S=(t,e)=>qr?t:e;var fc={\u62D6\u52A8\u65CB\u8F6C\u8F66\u8EAB:"Drag to rotate the bike",\u5149\u5899\u751F\u5B58:"Light Wall Survival",\u89C2\u6218\u4E0E\u56DE\u653E:"Watch & Replays",\u5173\u95ED:"Close","\u5168\u573A\u7531 AI \u9A7E\u9A76":"All riders are AI-controlled",\u968F\u65F6\u63A5\u624B\u81EA\u5DF1\u7684\u8D5B\u8F66:"Take over while your rider is in play",\u5F00\u5C40\u89C2\u6218:"Spectate",\u65B0\u624B\u8BAD\u7EC3:"Training",\u751F\u5B58\u699C:"Scores",\u8F66\u961F\u6218:"Team Battle",\u5355\u8F66\u7A81\u56F4:"Breakout",\u81EA\u7531\u751F\u5B58:"Free-for-All",\u8FDB\u5165\u7ADE\u6280\u573A:"Enter Arena",\u56DE\u8F66:"ENTER",\u7CBE\u5F69\u56DE\u653E:"Highlights",\u7ECF\u5178\u56DE\u653E:"Classic replay",\u7A7A\u4E2D\u622A\u51FB:"Air intercept",\u53EF\u63A5\u7BA1\u89C2\u6218:"Watch & Take Over",\u9A7E\u9A76\u6307\u5357:"Rider Guide",\u5207\u6362\u8D5B\u5236:"Change mode",\u8F66\u8EAB\u6D82\u88C5:"Paint",\u62D6\u52A8\u65CB\u8F6C:"DRAG TO ROTATE","\u753B\u8D28 G":"Quality G",\u753B\u8D28:"Quality",\u81EA\u52A8:"Auto",\u58F0\u97F3:"Sound","\u58F0\u97F3 M":"Sound M",\u5168\u5C4F:"Fullscreen","\u5168\u5C4F F":"Fullscreen F",\u6218\u672F\u663E\u793A:"Tactics",\u5207\u6362\u8F66\u624B:"Next rider","\u5207\u6362\u64AD\u653E\u901F\u5EA6 [Y]":"Playback speed [Y]",\u770B\u5939\u51FB:"Jump to pincer","\u6682\u505C Esc":"Pause Esc",\u5207\u6362\u89C6\u89D2:"Switch camera","\u5207\u6362\u89C6\u89D2 C":"Switch camera C","\u6218\u672F\u5730\u56FE Z":"Tactical map Z",\u6218\u672F\u5730\u56FE:"Map","\u6218\u672F\u4FEF\u89C6 X":"Overhead view X",\u6218\u672F\u4FEF\u89C6:"Overhead",\u51B2\u523A:"Boost",\u8F6C\u5411:"Steer",\u52A0\u901F:"Gas",\u5239\u8F66:"Brake",\u7A7A\u683C:"Space",\u817E\u8DC3:"Jump",\u89C6\u89D2:"Camera",\u5B8C\u5168\u51FB\u6BC1:"Destroyed","\u5DE6\u53F3\u6ED1\u52A8\u8F6C\u5411\uFF0C\u677E\u5F00\u56DE\u6B63":"Slide left or right to steer. Release to center.",\u672C\u5C40\u5149\u5899\u56DE\u653E:"Wall replay","\u56DE\u8F66 \u21B5":"ENTER \u21B5",\u91CD\u65B0\u5F00\u59CB:"Restart",\u8FD4\u56DE\u8F66\u5E93:"Garage","\u6218\u672F\u3001\u5149\u5899\u56DE\u653E\u4E0E\u8DEF\u7EBF\u56FE":"Tactics, wall replay and tracks","\u5173\u95ED\u3000ESC":"Close ESC",\u5168\u573A\u8F66\u624B\u4E0E\u8F68\u8FF9:"Riders and tracks","\u5207\u6362\u8F66\u961F\u6A21\u5F0F Q":"Cycle squad mode Q",\u8F66\u624B:"Rider",\u67E5\u770B\u65F6\u95F4:"Replay time",\u5168\u7A0B\u8DEF\u7EBF:"Full tracks",\u89C2\u770B\u5168\u5C40:"Full match","\u8FD4\u56DE\u7ED3\u7B97\u3000ESC":"Results ESC",\u7CBE\u5F69\u7247\u6BB5:"Highlight clip",\u6682\u505C:"Pause",\u4ECE\u5934\u770B:"Restart",\u91CD\u70B9\u6162\u653E:"Slow highlights",\u518D\u6B21\u4FDD\u5B58:"Save again","\u5BFC\u51FA MP4":"Export MP4","RIFT\u3000 //\u3000 \u6B63\u5728\u88C5\u914D\u8D5B\u8F66":"RIFT  //  Assembling bikes",\u590D\u5236\u94FE\u63A5:"Copy link",\u6B63\u5728\u52A0\u8F7D\u7ADE\u6280\u573A:"Loading arena",\u91CD\u65B0\u52A0\u8F7D:"Retry","\u8BF7\u5F00\u542F JavaScript \u540E\u5237\u65B0\u9875\u9762\u3002":"Enable JavaScript and reload."};function Lm(){if(document.documentElement.lang=Cf,qr)return;document.title=document.title.replace("\u5149\u5899\u751F\u5B58","Light Wall Survival");for(let n of document.querySelectorAll('meta[name=description],meta[property="og:description"]'))n.content="Ride across three levels, jump light walls and coordinate with your squad. Play, spectate or watch highlights.";let t=document.querySelector('meta[property="og:title"]');t&&(t.content=document.title);let e=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(;e.nextNode();){let n=e.currentNode;if(n.parentElement.tagName==="SCRIPT")continue;let i=n.data.trim();Object.hasOwn(fc,i)&&(n.data=n.data.replace(i,fc[i]))}for(let n of document.querySelectorAll("[title],[aria-label]"))for(let i of["title","aria-label"]){let r=n.getAttribute(i);Object.hasOwn(fc,r)&&n.setAttribute(i,fc[r])}}var M1={\u534F\u540C\u4F5C\u6218:"Team play",\u4E24\u7FFC\u5939\u903C:"Pincer",\u7A7A\u4E2D\u62E6\u622A:"Air intercept",\u8FD1\u8DDD\u5C01\u9501:"Close block",\u8DC3\u5899\u7A81\u56F4:"Wall vault",\u8FDE\u7EED\u5C01\u9501:"Streak",\u7A81\u56F4\u53CD\u51FB:"Counter",\u51B3\u80DC\u5C01\u9501:"Winning block",\u6DF7\u6218\u622A\u51FB:"Melee intercept",\u7A7A\u4E2D\u53CC\u622A:"Double air intercept",\u51B3\u80DC:"Match point"};function cr(t){return qr?t:t.split(" \xB7 ").map(e=>M1[e]??e).join(" \xB7 ")}function dc(t){return t+(qr?" \u6BB5":t===1?" clip":" clips")}function Dm(t,e,n,i){let r=new Set,s=new Map,a=0,o=0,l=null,c=0;function u(v){if(l?.id!==v.pointerId)return;let _=(v.clientX-l.center)/l.travel,y=Math.min(1,Math.max(0,(Math.abs(_)-.14)/.86)),M=y?Math.sign(_)*y*(.65+.35*y):0;c!==M&&(c=M,i.style.setProperty("--turn",c),i.setAttribute("aria-valuenow",Math.round(c*100)))}function f(){l&&(l=null,c=0,i.classList.remove("down"),i.style.removeProperty("--turn"),i.setAttribute("aria-valuenow","0"))}i&&(i.onpointerdown=v=>{if(v.preventDefault(),l||!e()||v.button!==0)return;let{left:_,width:y}=i.getBoundingClientRect();i.setPointerCapture(v.pointerId),l={id:v.pointerId,center:_+y/2,travel:y*.33},i.classList.add("down"),u(v)},i.onpointermove=u,i.onpointerup=i.onpointercancel=i.onlostpointercapture=v=>{l?.id===v.pointerId&&f()});function p(v){(v==="KeyS"||v==="ArrowDown")&&n()&&(o=.067),(v==="Space"||v==="KeyE")&&(a=.17)}function h(v){e()&&(r.add(v),p(v))}function m(v,_){if(r.has(v)||r.has(_))return!0;for(let{dataset:y}of s.values())if(y.key===v||y.key===_)return!0;return!1}for(let v of t){v.onpointerdown=y=>{y.preventDefault(),e()&&(v.setPointerCapture(y.pointerId),s.set(y.pointerId,v),p(v.dataset.key),v.classList.add("down"))};let _=y=>{s.get(y.pointerId)===v&&(s.delete(y.pointerId),[...s.values()].includes(v)||v.classList.remove("down"))};v.onpointerup=v.onpointercancel=v.onlostpointercapture=_}function x(){f(),o=a=0,r.clear();for(let v of s.values())v.classList.remove("down");s.clear()}function g(){return{steer:c||+m("ArrowRight","KeyD")-m("ArrowLeft","KeyA"),gas:m("ArrowUp","KeyW"),brake:m("ArrowDown","KeyS")||o>0,jump:a>0,boost:m("ShiftLeft","ShiftRight")}}function d(v,_,y){o>0&&(o=Math.max(0,o-_),o||(v.brake=m("KeyS","ArrowDown"))),v.jump&&(a=y>5.96?0:Math.max(0,a-_),v.jump=a>0)}return{down:h,up:v=>r.delete(v),clear:x,read:g,advance:d}}var s0=0,cd=1,a0=2;var ud=1,o0=2,Xi=3,Ri=0,xn=1,qt=2,Sr=0,gr=1,ti=2,hd=3,fd=4,l0=5,ts=100,c0=101,u0=102,h0=103,f0=104,d0=200,p0=201,m0=202,g0=203,Bc=204,Vc=205,x0=206,v0=207,y0=208,_0=209,M0=210,S0=211,w0=212,T0=213,E0=214,du=0,pu=1,mu=2,Is=3,gu=4,xu=5,vu=6,yu=7,dd=0,A0=1,C0=2,wr=0,b0=1,R0=2,I0=3,P0=4,k0=5,L0=6,D0=7;var pd=300,Us=301,Ns=302,_u=303,Mu=304,gl=306,Hc=1e3,Qr=1001,Gc=1002,Hn=1003,z0=1004;var xl=1005;var Ii=1006,Su=1007;var as=1008;var qi=1009,md=1010,gd=1011,Xa=1012,wu=1013,os=1014,Pi=1015,qa=1016,Tu=1017,Eu=1018,Ya=1020,xd=35902,vd=35899,yd=1021,_d=1022,mi=1023,Ua=1026,Za=1027,Au=1028,Cu=1029,Md=1030,bu=1031;var Ru=1033,vl=33776,yl=33777,_l=33778,Ml=33779,Iu=35840,Pu=35841,ku=35842,Lu=35843,Du=36196,zu=37492,Uu=37496,Nu=37808,Fu=37809,Ou=37810,Bu=37811,Vu=37812,Hu=37813,Gu=37814,Wu=37815,Xu=37816,qu=37817,Yu=37818,Zu=37819,Ju=37820,$u=37821,ju=36492,Ku=36494,Qu=36495,eh=36283,th=36284,nh=36285,ih=36286;var Yo=2300,Wc=2301,Oc=2302,td=2400,nd=2401,id=2402;var U0=3200,N0=3201;var F0=0,O0=1,Tr="",on="srgb",Ps="srgb-linear",Zo="linear",bt="srgb";var Rs=7680;var rd=519,B0=512,V0=513,H0=514,Sd=515,G0=516,W0=517,X0=518,q0=519,Xc=35044,rh=35048;var wd="300 es",bi=2e3,Jo=2001;var xr=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bf=Math.PI/180,qc=180/Math.PI;function es(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[t&255]+Mn[t>>8&255]+Mn[t>>16&255]+Mn[t>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[n&63|128]+Mn[n>>8&255]+"-"+Mn[n>>16&255]+Mn[n>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function dt(t,e,n){return Math.max(e,Math.min(n,t))}function S1(t,e){return(t%e+e)%e}function Rf(t,e,n){return(1-n)*t+n*e}function Gi(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function kt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var $e=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vr=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],p=s[a+0],h=s[a+1],m=s[a+2],x=s[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f;return}if(o===1){e[n+0]=p,e[n+1]=h,e[n+2]=m,e[n+3]=x;return}if(f!==x||l!==p||c!==h||u!==m){let g=1-o,d=l*p+c*h+u*m+f*x,v=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let M=Math.sqrt(_),A=Math.atan2(M,d*v);g=Math.sin(g*A)/M,o=Math.sin(o*A)/M}let y=o*v;if(l=l*g+p*y,c=c*g+h*y,u=u*g+m*y,f=f*g+x*y,g===1-o){let M=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=M,c*=M,u*=M,f*=M}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[a],p=s[a+1],h=s[a+2],m=s[a+3];return e[n]=o*m+u*f+l*h-c*p,e[n+1]=l*m+u*p+c*f-o*h,e[n+2]=c*m+u*h+o*p-l*f,e[n+3]=u*m-o*f-l*p-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),f=o(s/2),p=l(i/2),h=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=p*u*f+c*h*m,this._y=c*h*f-p*u*m,this._z=c*u*m+p*h*f,this._w=c*u*f-p*h*m;break;case"YXZ":this._x=p*u*f+c*h*m,this._y=c*h*f-p*u*m,this._z=c*u*m-p*h*f,this._w=c*u*f+p*h*m;break;case"ZXY":this._x=p*u*f-c*h*m,this._y=c*h*f+p*u*m,this._z=c*u*m+p*h*f,this._w=c*u*f-p*h*m;break;case"ZYX":this._x=p*u*f-c*h*m,this._y=c*h*f+p*u*m,this._z=c*u*m-p*h*f,this._w=c*u*f+p*h*m;break;case"YZX":this._x=p*u*f+c*h*m,this._y=c*h*f+p*u*m,this._z=c*u*m-p*h*f,this._w=c*u*f-p*h*m;break;case"XZY":this._x=p*u*f-c*h*m,this._y=c*h*f-p*u*m,this._z=c*u*m+p*h*f,this._w=c*u*f+p*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],u=n[6],f=n[10],p=i+o+f;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(a-r)*h}else if(i>o&&i>f){let h=2*Math.sqrt(1+i-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+c)/h}else if(o>f){let h=2*Math.sqrt(1+o-i-f);this._w=(s-c)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-i-o);this._w=(a-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-n;return this._w=h*a+n*this._w,this._x=h*i+n*this._x,this._y=h*r+n*this._y,this._z=h*s+n*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-n)*u)/c,p=Math.sin(n*u)/c;return this._w=a*f+this._w*p,this._x=i*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(zm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(zm.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*n-s*r),f=2*(s*i-a*n);return this.x=n+l*c+a*f-o*u,this.y=i+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this.z=dt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this.z=dt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return If.copy(this).projectOnVector(e),this.sub(If)}reflect(e){return this.sub(If.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},If=new X,zm=new vr,at=class t{constructor(e,n,i,r,s,a,o,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],p=i[2],h=i[5],m=i[8],x=r[0],g=r[3],d=r[6],v=r[1],_=r[4],y=r[7],M=r[2],A=r[5],w=r[8];return s[0]=a*x+o*v+l*M,s[3]=a*g+o*_+l*A,s[6]=a*d+o*y+l*w,s[1]=c*x+u*v+f*M,s[4]=c*g+u*_+f*A,s[7]=c*d+u*y+f*w,s[2]=p*x+h*v+m*M,s[5]=p*g+h*_+m*A,s[8]=p*d+h*y+m*w,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return n*a*u-n*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,p=o*l-u*s,h=c*s-a*l,m=n*f+i*p+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(r*c-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=p*x,e[4]=(u*n-r*l)*x,e[5]=(r*s-o*n)*x,e[6]=h*x,e[7]=(i*l-c*n)*x,e[8]=(a*n-i*s)*x,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Pf.makeScale(e,n)),this}rotate(e){return this.premultiply(Pf.makeRotation(-e)),this}translate(e,n){return this.premultiply(Pf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pf=new at;function Td(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function $o(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Y0(){let t=$o("canvas");return t.style.display="block",t}var Um={};function Na(t){t in Um||(Um[t]=!0,console.warn(t))}function Z0(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var Nm=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fm=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function w1(){let t={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===bt&&(r.r=mr(r.r),r.g=mr(r.g),r.b=mr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(r.r=za(r.r),r.g=za(r.g),r.b=za(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Tr?Zo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Na("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Na("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ps]:{primaries:e,whitePoint:i,transfer:Zo,toXYZ:Nm,fromXYZ:Fm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:Nm,fromXYZ:Fm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),t}var yt=w1();function mr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function za(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var va,Yc=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{va===void 0&&(va=$o("canvas")),va.width=e.width,va.height=e.height;let r=va.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=va}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=$o("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=mr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(mr(n[i]/255)*255):n[i]=mr(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},T1=0,Fa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(kf(r[a].image)):s.push(kf(r[a]))}else s=kf(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function kf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Yc.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var E1=0,Lf=new X,Ln=class t extends xr{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Qr,r=Qr,s=Ii,a=as,o=mi,l=qi,c=t.DEFAULT_ANISOTROPY,u=Tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=es(),this.name="",this.source=new Fa(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lf).x}get height(){return this.source.getSize(Lf).y}get depth(){return this.source.getSize(Lf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hc:e.x=e.x-Math.floor(e.x);break;case Qr:e.x=e.x<0?0:1;break;case Gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hc:e.y=e.y-Math.floor(e.y);break;case Qr:e.y=e.y<0?0:1;break;case Gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=pd;Ln.DEFAULT_ANISOTROPY=1;var Zt=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],p=l[1],h=l[5],m=l[9],x=l[2],g=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+h+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(c+1)/2,y=(h+1)/2,M=(d+1)/2,A=(u+p)/4,w=(f+x)/4,R=(m+g)/4;return _>y&&_>M?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=A/i,s=w/i):y>M?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=A/r,s=R/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=w/s,r=R/s),this.set(i,r,s,n),this}let v=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(p-u)*(p-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-x)/v,this.z=(p-u)/v,this.w=Math.acos((c+h+d-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this.z=dt(this.z,e.z,n.z),this.w=dt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this.z=dt(this.z,e,n),this.w=dt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zc=class extends xr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Zt(0,0,e,n),this.scissorTest=!1,this.viewport=new Zt(0,0,e,n);let r={width:e,height:n,depth:i.depth},s=new Ln(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let n={minFilter:Ii,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new Fa(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends Zc{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},jo=class extends Ln{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jc=class extends Ln{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class{constructor(e=new X(1/0,1/0,1/0),n=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Ei.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Ei.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Ei.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ei):Ei.fromBufferAttribute(s,a),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pc.copy(i.boundingBox)),pc.applyMatrix4(e.matrixWorld),this.union(pc)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(No),mc.subVectors(this.max,No),ya.subVectors(e.a,No),_a.subVectors(e.b,No),Ma.subVectors(e.c,No),Yr.subVectors(_a,ya),Zr.subVectors(Ma,_a),Es.subVectors(ya,Ma);let n=[0,-Yr.z,Yr.y,0,-Zr.z,Zr.y,0,-Es.z,Es.y,Yr.z,0,-Yr.x,Zr.z,0,-Zr.x,Es.z,0,-Es.x,-Yr.y,Yr.x,0,-Zr.y,Zr.x,0,-Es.y,Es.x,0];return!Df(n,ya,_a,Ma,mc)||(n=[1,0,0,0,1,0,0,0,1],!Df(n,ya,_a,Ma,mc))?!1:(gc.crossVectors(Yr,Zr),n=[gc.x,gc.y,gc.z],Df(n,ya,_a,Ma,mc))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ur=[new X,new X,new X,new X,new X,new X,new X,new X],Ei=new X,pc=new di,ya=new X,_a=new X,Ma=new X,Yr=new X,Zr=new X,Es=new X,No=new X,mc=new X,gc=new X,As=new X;function Df(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){As.fromArray(t,s);let o=r.x*Math.abs(As.x)+r.y*Math.abs(As.y)+r.z*Math.abs(As.z),l=e.dot(As),c=n.dot(As),u=i.dot(As);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var A1=new di,Fo=new X,zf=new X,pi=class{constructor(e=new X,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):A1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fo.subVectors(e,this.center);let n=Fo.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Fo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fo.copy(e.center).add(zf)),this.expandByPoint(Fo.copy(e.center).sub(zf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hr=new X,Uf=new X,xc=new X,Jr=new X,Nf=new X,vc=new X,Ff=new X,Oa=class{constructor(e=new X,n=new X(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=hr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(hr.copy(this.origin).addScaledVector(this.direction,n),hr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Uf.copy(e).add(n).multiplyScalar(.5),xc.copy(n).sub(e).normalize(),Jr.copy(this.origin).sub(Uf);let s=e.distanceTo(n)*.5,a=-this.direction.dot(xc),o=Jr.dot(this.direction),l=-Jr.dot(xc),c=Jr.lengthSq(),u=Math.abs(1-a*a),f,p,h,m;if(u>0)if(f=a*l-o,p=a*o-l,m=s*u,f>=0)if(p>=-m)if(p<=m){let x=1/u;f*=x,p*=x,h=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=s,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*l)+c;else p=-s,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*l)+c;else p<=-m?(f=Math.max(0,-(-a*s+o)),p=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+p*(p+2*l)+c):p<=m?(f=0,p=Math.min(Math.max(-s,-l),s),h=p*(p+2*l)+c):(f=Math.max(0,-(a*s+o)),p=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+p*(p+2*l)+c);else p=a>0?-s:s,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Uf).addScaledVector(xc,p),h}intersectSphere(e,n){hr.subVectors(e.center,this.origin);let i=hr.dot(this.direction),r=hr.dot(hr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(s=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,hr)!==null}intersectTriangle(e,n,i,r,s){Nf.subVectors(n,e),vc.subVectors(i,e),Ff.crossVectors(Nf,vc);let a=this.direction.dot(Ff),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Jr.subVectors(this.origin,e);let l=o*this.direction.dot(vc.crossVectors(Jr,vc));if(l<0)return null;let c=o*this.direction.dot(Nf.cross(Jr));if(c<0||l+c>a)return null;let u=-o*Jr.dot(Ff);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class t{constructor(e,n,i,r,s,a,o,l,c,u,f,p,h,m,x,g){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,u,f,p,h,m,x,g)}set(e,n,i,r,s,a,o,l,c,u,f,p,h,m,x,g){let d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=p,d[3]=h,d[7]=m,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/Sa.setFromMatrixColumn(e,0).length(),s=1/Sa.setFromMatrixColumn(e,1).length(),a=1/Sa.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let p=a*u,h=a*f,m=o*u,x=o*f;n[0]=l*u,n[4]=-l*f,n[8]=c,n[1]=h+m*c,n[5]=p-x*c,n[9]=-o*l,n[2]=x-p*c,n[6]=m+h*c,n[10]=a*l}else if(e.order==="YXZ"){let p=l*u,h=l*f,m=c*u,x=c*f;n[0]=p+x*o,n[4]=m*o-h,n[8]=a*c,n[1]=a*f,n[5]=a*u,n[9]=-o,n[2]=h*o-m,n[6]=x+p*o,n[10]=a*l}else if(e.order==="ZXY"){let p=l*u,h=l*f,m=c*u,x=c*f;n[0]=p-x*o,n[4]=-a*f,n[8]=m+h*o,n[1]=h+m*o,n[5]=a*u,n[9]=x-p*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let p=a*u,h=a*f,m=o*u,x=o*f;n[0]=l*u,n[4]=m*c-h,n[8]=p*c+x,n[1]=l*f,n[5]=x*c+p,n[9]=h*c-m,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let p=a*l,h=a*c,m=o*l,x=o*c;n[0]=l*u,n[4]=x-p*f,n[8]=m*f+h,n[1]=f,n[5]=a*u,n[9]=-o*u,n[2]=-c*u,n[6]=h*f+m,n[10]=p-x*f}else if(e.order==="XZY"){let p=a*l,h=a*c,m=o*l,x=o*c;n[0]=l*u,n[4]=-f,n[8]=c*u,n[1]=p*f+x,n[5]=a*u,n[9]=h*f-m,n[2]=m*f-h,n[6]=o*u,n[10]=x*f+p}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C1,e,b1)}lookAt(e,n,i){let r=this.elements;return jn.subVectors(e,n),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),$r.crossVectors(i,jn),$r.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),$r.crossVectors(i,jn)),$r.normalize(),yc.crossVectors(jn,$r),r[0]=$r.x,r[4]=yc.x,r[8]=jn.x,r[1]=$r.y,r[5]=yc.y,r[9]=jn.y,r[2]=$r.z,r[6]=yc.z,r[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],p=i[9],h=i[13],m=i[2],x=i[6],g=i[10],d=i[14],v=i[3],_=i[7],y=i[11],M=i[15],A=r[0],w=r[4],R=r[8],T=r[12],E=r[1],k=r[5],z=r[9],U=r[13],O=r[2],V=r[6],H=r[10],L=r[14],N=r[3],Z=r[7],ae=r[11],te=r[15];return s[0]=a*A+o*E+l*O+c*N,s[4]=a*w+o*k+l*V+c*Z,s[8]=a*R+o*z+l*H+c*ae,s[12]=a*T+o*U+l*L+c*te,s[1]=u*A+f*E+p*O+h*N,s[5]=u*w+f*k+p*V+h*Z,s[9]=u*R+f*z+p*H+h*ae,s[13]=u*T+f*U+p*L+h*te,s[2]=m*A+x*E+g*O+d*N,s[6]=m*w+x*k+g*V+d*Z,s[10]=m*R+x*z+g*H+d*ae,s[14]=m*T+x*U+g*L+d*te,s[3]=v*A+_*E+y*O+M*N,s[7]=v*w+_*k+y*V+M*Z,s[11]=v*R+_*z+y*H+M*ae,s[15]=v*T+_*U+y*L+M*te,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],p=e[10],h=e[14],m=e[3],x=e[7],g=e[11],d=e[15];return m*(+s*l*f-r*c*f-s*o*p+i*c*p+r*o*h-i*l*h)+x*(+n*l*h-n*c*p+s*a*p-r*a*h+r*c*u-s*l*u)+g*(+n*c*f-n*o*h-s*a*f+i*a*h+s*o*u-i*c*u)+d*(-r*o*u-n*l*f+n*o*p+r*a*f-i*a*p+i*l*u)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],p=e[10],h=e[11],m=e[12],x=e[13],g=e[14],d=e[15],v=f*g*c-x*p*c+x*l*h-o*g*h-f*l*d+o*p*d,_=m*p*c-u*g*c-m*l*h+a*g*h+u*l*d-a*p*d,y=u*x*c-m*f*c+m*o*h-a*x*h-u*o*d+a*f*d,M=m*f*l-u*x*l-m*o*p+a*x*p+u*o*g-a*f*g,A=n*v+i*_+r*y+s*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/A;return e[0]=v*w,e[1]=(x*p*s-f*g*s-x*r*h+i*g*h+f*r*d-i*p*d)*w,e[2]=(o*g*s-x*l*s+x*r*c-i*g*c-o*r*d+i*l*d)*w,e[3]=(f*l*s-o*p*s-f*r*c+i*p*c+o*r*h-i*l*h)*w,e[4]=_*w,e[5]=(u*g*s-m*p*s+m*r*h-n*g*h-u*r*d+n*p*d)*w,e[6]=(m*l*s-a*g*s-m*r*c+n*g*c+a*r*d-n*l*d)*w,e[7]=(a*p*s-u*l*s+u*r*c-n*p*c-a*r*h+n*l*h)*w,e[8]=y*w,e[9]=(m*f*s-u*x*s-m*i*h+n*x*h+u*i*d-n*f*d)*w,e[10]=(a*x*s-m*o*s+m*i*c-n*x*c-a*i*d+n*o*d)*w,e[11]=(u*o*s-a*f*s-u*i*c+n*f*c+a*i*h-n*o*h)*w,e[12]=M*w,e[13]=(u*x*r-m*f*r+m*i*p-n*x*p-u*i*g+n*f*g)*w,e[14]=(m*o*r-a*x*r-m*i*l+n*x*l+a*i*g-n*o*g)*w,e[15]=(a*f*r-u*o*r+u*i*l-n*f*l-a*i*p+n*o*p)*w,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,u=a+a,f=o+o,p=s*c,h=s*u,m=s*f,x=a*u,g=a*f,d=o*f,v=l*c,_=l*u,y=l*f,M=i.x,A=i.y,w=i.z;return r[0]=(1-(x+d))*M,r[1]=(h+y)*M,r[2]=(m-_)*M,r[3]=0,r[4]=(h-y)*A,r[5]=(1-(p+d))*A,r[6]=(g+v)*A,r[7]=0,r[8]=(m+_)*w,r[9]=(g-v)*w,r[10]=(1-(p+x))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,s=Sa.set(r[0],r[1],r[2]).length(),a=Sa.set(r[4],r[5],r[6]).length(),o=Sa.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ai.copy(this);let c=1/s,u=1/a,f=1/o;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=u,Ai.elements[5]*=u,Ai.elements[6]*=u,Ai.elements[8]*=f,Ai.elements[9]*=f,Ai.elements[10]*=f,n.setFromRotationMatrix(Ai),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=bi,l=!1){let c=this.elements,u=2*s/(n-e),f=2*s/(i-r),p=(n+e)/(n-e),h=(i+r)/(i-r),m,x;if(l)m=s/(a-s),x=a*s/(a-s);else if(o===bi)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Jo)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=bi,l=!1){let c=this.elements,u=2/(n-e),f=2/(i-r),p=-(n+e)/(n-e),h=-(i+r)/(i-r),m,x;if(l)m=1/(a-s),x=a/(a-s);else if(o===bi)m=-2/(a-s),x=-(a+s)/(a-s);else if(o===Jo)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Sa=new X,Ai=new Lt,C1=new X(0,0,0),b1=new X(1,1,1),$r=new X,yc=new X,jn=new X,Om=new Lt,Bm=new vr,Wi=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],p=r[6],h=r[10];switch(n){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Om.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Om,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Bm.setFromEuler(this),this.setFromQuaternion(Bm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var Ko=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},R1=0,Vm=new X,wa=new vr,fr=new Lt,_c=new X,Oo=new X,I1=new X,P1=new vr,Hm=new X(1,0,0),Gm=new X(0,1,0),Wm=new X(0,0,1),Xm={type:"added"},k1={type:"removed"},Ta={type:"childadded",child:null},Of={type:"childremoved",child:null},Dn=class t extends xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new X,n=new Wi,i=new vr,r=new X(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Lt},normalMatrix:{value:new at}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return wa.setFromAxisAngle(e,n),this.quaternion.multiply(wa),this}rotateOnWorldAxis(e,n){return wa.setFromAxisAngle(e,n),this.quaternion.premultiply(wa),this}rotateX(e){return this.rotateOnAxis(Hm,e)}rotateY(e){return this.rotateOnAxis(Gm,e)}rotateZ(e){return this.rotateOnAxis(Wm,e)}translateOnAxis(e,n){return Vm.copy(e).applyQuaternion(this.quaternion),this.position.add(Vm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Hm,e)}translateY(e){return this.translateOnAxis(Gm,e)}translateZ(e){return this.translateOnAxis(Wm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?_c.copy(e):_c.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fr.lookAt(Oo,_c,this.up):fr.lookAt(_c,Oo,this.up),this.quaternion.setFromRotationMatrix(fr),r&&(fr.extractRotation(r.matrixWorld),wa.setFromRotationMatrix(fr),this.quaternion.premultiply(wa.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xm),Ta.child=e,this.dispatchEvent(Ta),Ta.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(k1),Of.child=e,this.dispatchEvent(Of),Of.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fr.multiply(e.parent.matrixWorld)),e.applyMatrix4(fr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xm),Ta.child=e,this.dispatchEvent(Ta),Ta.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,e,I1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,P1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),p=a(e.skeletons),h=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Dn.DEFAULT_UP=new X(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new X,dr=new X,Bf=new X,pr=new X,Ea=new X,Aa=new X,qm=new X,Vf=new X,Hf=new X,Gf=new X,Wf=new Zt,Xf=new Zt,qf=new Zt,hi=class t{constructor(e=new X,n=new X,i=new X){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Ci.subVectors(e,n),r.cross(Ci);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Ci.subVectors(r,n),dr.subVectors(i,n),Bf.subVectors(e,n);let a=Ci.dot(Ci),o=Ci.dot(dr),l=Ci.dot(Bf),c=dr.dot(dr),u=dr.dot(Bf),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let p=1/f,h=(c*l-o*u)*p,m=(a*u-o*l)*p;return s.set(1-h-m,m,h)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,pr)===null?!1:pr.x>=0&&pr.y>=0&&pr.x+pr.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,pr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pr.x),l.addScaledVector(a,pr.y),l.addScaledVector(o,pr.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return Wf.setScalar(0),Xf.setScalar(0),qf.setScalar(0),Wf.fromBufferAttribute(e,n),Xf.fromBufferAttribute(e,i),qf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Wf,s.x),a.addScaledVector(Xf,s.y),a.addScaledVector(qf,s.z),a}static isFrontFacing(e,n,i,r){return Ci.subVectors(i,n),dr.subVectors(e,n),Ci.cross(dr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),Ci.cross(dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,a,o;Ea.subVectors(r,i),Aa.subVectors(s,i),Vf.subVectors(e,i);let l=Ea.dot(Vf),c=Aa.dot(Vf);if(l<=0&&c<=0)return n.copy(i);Hf.subVectors(e,r);let u=Ea.dot(Hf),f=Aa.dot(Hf);if(u>=0&&f<=u)return n.copy(r);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0)return a=l/(l-u),n.copy(i).addScaledVector(Ea,a);Gf.subVectors(e,s);let h=Ea.dot(Gf),m=Aa.dot(Gf);if(m>=0&&h<=m)return n.copy(s);let x=h*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(Aa,o);let g=u*m-h*f;if(g<=0&&f-u>=0&&h-m>=0)return qm.subVectors(s,r),o=(f-u)/(f-u+(h-m)),n.copy(r).addScaledVector(qm,o);let d=1/(g+x+p);return a=x*d,o=p*d,n.copy(i).addScaledVector(Ea,a).addScaledVector(Aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},J0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jr={h:0,s:0,l:0},Mc={h:0,s:0,l:0};function Yf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var it=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=yt.workingColorSpace){return this.r=e,this.g=n,this.b=i,yt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=yt.workingColorSpace){if(e=S1(e,1),n=dt(n,0,1),i=dt(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Yf(a,s,e+1/3),this.g=Yf(a,s,e),this.b=Yf(a,s,e-1/3)}return yt.colorSpaceToWorking(this,r),this}setStyle(e,n=on){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=on){let i=J0[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=za(e.r),this.g=za(e.g),this.b=za(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return yt.workingToColorSpace(Sn.copy(this),e),Math.round(dt(Sn.r*255,0,255))*65536+Math.round(dt(Sn.g*255,0,255))*256+Math.round(dt(Sn.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=yt.workingColorSpace){yt.workingToColorSpace(Sn.copy(this),n);let i=Sn.r,r=Sn.g,s=Sn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=yt.workingColorSpace){return yt.workingToColorSpace(Sn.copy(this),n),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=on){yt.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,i=Sn.g,r=Sn.b;return e!==on?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(jr),this.setHSL(jr.h+e,jr.s+n,jr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(jr),e.getHSL(Mc);let i=Rf(jr.h,Mc.h,n),r=Rf(jr.s,Mc.s,n),s=Rf(jr.l,Mc.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new it;it.NAMES=J0;var L1=0,ns=class extends xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=es(),this.name="",this.type="Material",this.blending=gr,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=Vc,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bc&&(i.blendSrc=this.blendSrc),this.blendDst!==Vc&&(i.blendDst=this.blendDst),this.blendEquation!==ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yr=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jt=new X,Sc=new $e,D1=0,Kt=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Xc,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Sc.fromBufferAttribute(this,n),Sc.applyMatrix3(e),this.setXY(n,Sc.x,Sc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)jt.fromBufferAttribute(this,n),jt.applyMatrix3(e),this.setXYZ(n,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)jt.fromBufferAttribute(this,n),jt.applyMatrix4(e),this.setXYZ(n,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)jt.fromBufferAttribute(this,n),jt.applyNormalMatrix(e),this.setXYZ(n,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)jt.fromBufferAttribute(this,n),jt.transformDirection(e),this.setXYZ(n,jt.x,jt.y,jt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=kt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Gi(n,this.array)),n}setX(e,n){return this.normalized&&(n=kt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Gi(n,this.array)),n}setY(e,n){return this.normalized&&(n=kt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Gi(n,this.array)),n}setZ(e,n){return this.normalized&&(n=kt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Gi(n,this.array)),n}setW(e,n){return this.normalized&&(n=kt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=kt(n,this.array),i=kt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=kt(n,this.array),i=kt(i,this.array),r=kt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=kt(n,this.array),i=kt(i,this.array),r=kt(r,this.array),s=kt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xc&&(e.usage=this.usage),e}};var Qo=class extends Kt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var el=class extends Kt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Rt=class extends Kt{constructor(e,n,i){super(new Float32Array(e),n,i)}},z1=0,ui=new Lt,Zf=new Dn,Ca=new X,Kn=new di,Bo=new di,an=new X,Vt=class t extends xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Td(e)?el:Qo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new at().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,n,i){return ui.makeTranslation(e,n,i),this.applyMatrix4(ui),this}scale(e,n,i){return ui.makeScale(e,n,i),this.applyMatrix4(ui),this}lookAt(e){return Zf.lookAt(e),Zf.updateMatrix(),this.applyMatrix4(Zf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ca).negate(),this.translate(Ca.x,Ca.y,Ca.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rt(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];Kn.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){let o=n[s];Bo.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Kn.min,Bo.min),Kn.expandByPoint(an),an.addVectors(Kn.max,Bo.max),Kn.expandByPoint(an)):(Kn.expandByPoint(Bo.min),Kn.expandByPoint(Bo.max))}Kn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)an.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(an));if(n)for(let s=0,a=n.length;s<a;s++){let o=n[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)an.fromBufferAttribute(o,c),l&&(Ca.fromBufferAttribute(e,c),an.add(Ca)),r=Math.max(r,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new X,l[R]=new X;let c=new X,u=new X,f=new X,p=new $e,h=new $e,m=new $e,x=new X,g=new X;function d(R,T,E){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,E),p.fromBufferAttribute(s,R),h.fromBufferAttribute(s,T),m.fromBufferAttribute(s,E),u.sub(c),f.sub(c),h.sub(p),m.sub(p);let k=1/(h.x*m.y-m.x*h.y);isFinite(k)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(f,-h.y).multiplyScalar(k),g.copy(f).multiplyScalar(h.x).addScaledVector(u,-m.x).multiplyScalar(k),o[R].add(x),o[T].add(x),o[E].add(x),l[R].add(g),l[T].add(g),l[E].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,T=v.length;R<T;++R){let E=v[R],k=E.start,z=E.count;for(let U=k,O=k+z;U<O;U+=3)d(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new X,y=new X,M=new X,A=new X;function w(R){M.fromBufferAttribute(r,R),A.copy(M);let T=o[R];_.copy(T),_.sub(M.multiplyScalar(M.dot(T))).normalize(),y.crossVectors(A,T);let k=y.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,k)}for(let R=0,T=v.length;R<T;++R){let E=v[R],k=E.start,z=E.count;for(let U=k,O=k+z;U<O;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let p=0,h=i.count;p<h;p++)i.setXYZ(p,0,0,0);let r=new X,s=new X,a=new X,o=new X,l=new X,c=new X,u=new X,f=new X;if(e)for(let p=0,h=e.count;p<h;p+=3){let m=e.getX(p+0),x=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,h=n.count;p<h;p+=3)r.fromBufferAttribute(n,p+0),s.fromBufferAttribute(n,p+1),a.fromBufferAttribute(n,p+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)an.fromBufferAttribute(e,n),an.normalize(),e.setXYZ(n,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,p=new c.constructor(l.length*u),h=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*u;for(let d=0;d<u;d++)p[m++]=c[h++]}return new Kt(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);n.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){let p=c[u],h=e(p,i);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(n))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let p=0,h=f.length;p<h;p++)u.push(f[p].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ym=new Lt,Cs=new Oa,wc=new pi,Zm=new X,Tc=new X,Ec=new X,Ac=new X,Jf=new X,Cc=new X,Jm=new X,bc=new X,Qt=class extends Dn{constructor(e=new Vt,n=new yr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Cc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],f=s[l];u!==0&&(Jf.fromBufferAttribute(f,e),a?Cc.addScaledVector(Jf,u):Cc.addScaledVector(Jf.sub(n),u))}n.add(Cc)}return n}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wc.copy(i.boundingSphere),wc.applyMatrix4(s),Cs.copy(e.ray).recast(e.near),!(wc.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(wc,Zm)===null||Cs.origin.distanceToSquared(Zm)>(e.far-e.near)**2))&&(Ym.copy(s).invert(),Cs.copy(e.ray).applyMatrix4(Ym),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Cs)))}_computeIntersections(e,n,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,p=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=p.length;m<x;m++){let g=p[m],d=a[g.materialIndex],v=Math.max(g.start,h.start),_=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let y=v,M=_;y<M;y+=3){let A=o.getX(y),w=o.getX(y+1),R=o.getX(y+2);r=Rc(this,d,e,i,c,u,f,A,w,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let m=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let g=m,d=x;g<d;g+=3){let v=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);r=Rc(this,a,e,i,c,u,f,v,_,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=p.length;m<x;m++){let g=p[m],d=a[g.materialIndex],v=Math.max(g.start,h.start),_=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let y=v,M=_;y<M;y+=3){let A=y,w=y+1,R=y+2;r=Rc(this,d,e,i,c,u,f,A,w,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let m=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let g=m,d=x;g<d;g+=3){let v=g,_=g+1,y=g+2;r=Rc(this,a,e,i,c,u,f,v,_,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function U1(t,e,n,i,r,s,a,o){let l;if(e.side===xn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ri,o),l===null)return null;bc.copy(o),bc.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(bc);return c<n.near||c>n.far?null:{distance:c,point:bc.clone(),object:t}}function Rc(t,e,n,i,r,s,a,o,l,c){t.getVertexPosition(o,Tc),t.getVertexPosition(l,Ec),t.getVertexPosition(c,Ac);let u=U1(t,e,n,i,Tc,Ec,Ac,Jm);if(u){let f=new X;hi.getBarycoord(Jm,Tc,Ec,Ac,f),r&&(u.uv=hi.getInterpolatedAttribute(r,o,l,c,f,new $e)),s&&(u.uv1=hi.getInterpolatedAttribute(s,o,l,c,f,new $e)),a&&(u.normal=hi.getInterpolatedAttribute(a,o,l,c,f,new X),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new X,materialIndex:0};hi.getNormal(Tc,Ec,Ac,p.normal),u.face=p,u.barycoord=f}return u}var Ba=class t extends Vt{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],f=[],p=0,h=0;m("z","y","x",-1,-1,i,n,e,a,s,0),m("z","y","x",1,-1,i,n,-e,a,s,1),m("x","z","y",1,1,e,i,n,r,a,2),m("x","z","y",1,-1,e,i,-n,r,a,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(f,2));function m(x,g,d,v,_,y,M,A,w,R,T){let E=y/w,k=M/R,z=y/2,U=M/2,O=A/2,V=w+1,H=R+1,L=0,N=0,Z=new X;for(let ae=0;ae<H;ae++){let te=ae*k-U;for(let xe=0;xe<V;xe++){let Ie=xe*E-z;Z[x]=Ie*v,Z[g]=te*_,Z[d]=O,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[g]=0,Z[d]=A>0?1:-1,u.push(Z.x,Z.y,Z.z),f.push(xe/w),f.push(1-ae/R),L+=1}}for(let ae=0;ae<R;ae++)for(let te=0;te<w;te++){let xe=p+te+V*ae,Ie=p+te+V*(ae+1),Oe=p+(te+1)+V*(ae+1),Q=p+(te+1)+V*ae;l.push(xe,Ie,Q),l.push(Ie,Oe,Q),N+=6}o.addGroup(h,N,T),h+=N,p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fs(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function wn(t){let e={};for(let n=0;n<t.length;n++){let i=Fs(t[n]);for(let r in i)e[r]=i[r]}return e}function N1(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Ed(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var $0={clone:Fs,merge:wn},F1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F1,this.fragmentShader=O1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=N1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},tl=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Kr=new X,$m=new $e,jm=new $e,ln=class extends tl{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=qc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qc*2*Math.atan(Math.tan(bf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kr.x,Kr.y).multiplyScalar(-e/Kr.z),Kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Kr.x,Kr.y).multiplyScalar(-e/Kr.z)}getViewSize(e,n){return this.getViewBounds(e,$m,jm),n.subVectors(jm,$m)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(bf*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},ba=-90,Ra=1,$c=class extends Dn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ln(ba,Ra,e,n);r.layers=this.layers,this.add(r);let s=new ln(ba,Ra,e,n);s.layers=this.layers,this.add(s);let a=new ln(ba,Ra,e,n);a.layers=this.layers,this.add(a);let o=new ln(ba,Ra,e,n);o.layers=this.layers,this.add(o);let l=new ln(ba,Ra,e,n);l.layers=this.layers,this.add(l);let c=new ln(ba,Ra,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(let c of n)this.remove(c);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(n,u),e.setRenderTarget(f,p,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},nl=class extends Ln{constructor(e=[],n=Us,i,r,s,a,o,l,c,u){super(e,n,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jc=class extends fi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new nl(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ba(5,5,5),s=new gn({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Sr});s.uniforms.tEquirect.value=n;let a=new Qt(r,s),o=n.minFilter;return n.minFilter===as&&(n.minFilter=Ii),new $c(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}},mn=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},B1={type:"move"},Va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=n.getJointPose(x,i),d=this._getHandJoint(c,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),h=.02,m=.005;c.inputState.pinching&&p>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(B1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}};var ks=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},Ha=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Xc,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},kn=new X,Ls=class t{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)kn.fromBufferAttribute(this,n),kn.applyMatrix4(e),this.setXYZ(n,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)kn.fromBufferAttribute(this,n),kn.applyNormalMatrix(e),this.setXYZ(n,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)kn.fromBufferAttribute(this,n),kn.transformDirection(e),this.setXYZ(n,kn.x,kn.y,kn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=kt(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=kt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=kt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=kt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=kt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=Gi(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=Gi(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=Gi(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=Gi(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=kt(n,this.array),i=kt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=kt(n,this.array),i=kt(i,this.array),r=kt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=kt(n,this.array),i=kt(i,this.array),r=kt(r,this.array),s=kt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new Kt(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_r=class extends ns{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ia,Vo=new X,Pa=new X,ka=new X,La=new $e,Ho=new $e,j0=new Lt,Ic=new X,Go=new X,Pc=new X,Km=new $e,$f=new $e,Qm=new $e,is=class extends Dn{constructor(e=new _r){if(super(),this.isSprite=!0,this.type="Sprite",Ia===void 0){Ia=new Vt;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ha(n,5);Ia.setIndex([0,1,2,0,2,3]),Ia.setAttribute("position",new Ls(i,3,0,!1)),Ia.setAttribute("uv",new Ls(i,2,3,!1))}this.geometry=Ia,this.material=e,this.center=new $e(.5,.5),this.count=1}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pa.setFromMatrixScale(this.matrixWorld),j0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ka.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pa.multiplyScalar(-ka.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;kc(Ic.set(-.5,-.5,0),ka,a,Pa,r,s),kc(Go.set(.5,-.5,0),ka,a,Pa,r,s),kc(Pc.set(.5,.5,0),ka,a,Pa,r,s),Km.set(0,0),$f.set(1,0),Qm.set(1,1);let o=e.ray.intersectTriangle(Ic,Go,Pc,!1,Vo);if(o===null&&(kc(Go.set(-.5,.5,0),ka,a,Pa,r,s),$f.set(0,1),o=e.ray.intersectTriangle(Ic,Pc,Go,!1,Vo),o===null))return;let l=e.ray.origin.distanceTo(Vo);l<e.near||l>e.far||n.push({distance:l,point:Vo.clone(),uv:hi.getInterpolation(Vo,Ic,Go,Pc,Km,$f,Qm,new $e),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function kc(t,e,n,i,r,s){La.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(Ho.x=s*La.x-r*La.y,Ho.y=r*La.x+s*La.y):Ho.copy(La),t.copy(e),t.x+=Ho.x,t.y+=Ho.y,t.applyMatrix4(j0)}var Kc=class extends Ln{constructor(e=null,n=1,i=1,r,s,a,o,l,c=Hn,u=Hn,f,p){super(null,a,o,l,c,u,r,s,f,p),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var il=class extends Kt{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Da=new Lt,e0=new Lt,Lc=[],t0=new di,V1=new Lt,Wo=new Qt,Xo=new pi,rl=class extends Qt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new il(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,V1)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Da),t0.copy(e.boundingBox).applyMatrix4(Da),this.boundingBox.union(t0)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Da),Xo.copy(e.boundingSphere).applyMatrix4(Da),this.boundingSphere.union(Xo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){let i=this.matrixWorld,r=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(i),e.ray.intersectsSphere(Xo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Da),e0.multiplyMatrices(i,Da),Wo.matrixWorld=e0,Wo.raycast(e,Lc);for(let a=0,o=Lc.length;a<o;a++){let l=Lc[a];l.instanceId=s,l.object=this,n.push(l)}Lc.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kc(new Float32Array(r*this.count),r,this.count,Au,Pi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jf=new X,H1=new X,G1=new at,Hi=class{constructor(e=new X(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=jf.subVectors(i,n).cross(H1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(jf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||G1.getNormalMatrix(e),r=this.coplanarPoint(jf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bs=new pi,W1=new $e(.5,.5),Dc=new X,sl=class{constructor(e=new Hi,n=new Hi,i=new Hi,r=new Hi,s=new Hi,a=new Hi){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=bi,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],p=s[6],h=s[7],m=s[8],x=s[9],g=s[10],d=s[11],v=s[12],_=s[13],y=s[14],M=s[15];if(r[0].setComponents(c-a,h-u,d-m,M-v).normalize(),r[1].setComponents(c+a,h+u,d+m,M+v).normalize(),r[2].setComponents(c+o,h+f,d+x,M+_).normalize(),r[3].setComponents(c-o,h-f,d-x,M-_).normalize(),i)r[4].setComponents(l,p,g,y).normalize(),r[5].setComponents(c-l,h-p,d-g,M-y).normalize();else if(r[4].setComponents(c-l,h-p,d-g,M-y).normalize(),n===bi)r[5].setComponents(c+l,h+p,d+g,M+y).normalize();else if(n===Jo)r[5].setComponents(l,p,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),bs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let n=W1.distanceTo(e.center);return bs.radius=.7071067811865476+n,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Dc.x=r.normal.x>0?e.max.x:e.min.x,Dc.y=r.normal.y>0?e.max.y:e.min.y,Dc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Dc)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Mr=class extends Ln{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},al=class extends Ln{constructor(e,n,i=os,r,s,a,o=Hn,l=Hn,c,u=Ua,f=1){if(u!==Ua&&u!==Za)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:n,depth:f};super(p,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},ol=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Qc=class t extends Vt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};let s=[],a=[];o(r),c(i),u(),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(s.slice(),3)),this.setAttribute("uv",new Rt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new X,y=new X,M=new X;for(let A=0;A<n.length;A+=3)h(n[A+0],_),h(n[A+1],y),h(n[A+2],M),l(_,y,M,v)}function l(v,_,y,M){let A=M+1,w=[];for(let R=0;R<=A;R++){w[R]=[];let T=v.clone().lerp(y,R/A),E=_.clone().lerp(y,R/A),k=A-R;for(let z=0;z<=k;z++)z===0&&R===A?w[R][z]=T:w[R][z]=T.clone().lerp(E,z/k)}for(let R=0;R<A;R++)for(let T=0;T<2*(A-R)-1;T++){let E=Math.floor(T/2);T%2===0?(p(w[R][E+1]),p(w[R+1][E]),p(w[R][E])):(p(w[R][E+1]),p(w[R+1][E+1]),p(w[R+1][E]))}}function c(v){let _=new X;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(v),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function u(){let v=new X;for(let _=0;_<s.length;_+=3){v.x=s[_+0],v.y=s[_+1],v.z=s[_+2];let y=g(v)/2/Math.PI+.5,M=d(v)/Math.PI+.5;a.push(y,1-M)}m(),f()}function f(){for(let v=0;v<a.length;v+=6){let _=a[v+0],y=a[v+2],M=a[v+4],A=Math.max(_,y,M),w=Math.min(_,y,M);A>.9&&w<.1&&(_<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),M<.2&&(a[v+4]+=1))}}function p(v){s.push(v.x,v.y,v.z)}function h(v,_){let y=v*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function m(){let v=new X,_=new X,y=new X,M=new X,A=new $e,w=new $e,R=new $e;for(let T=0,E=0;T<s.length;T+=9,E+=6){v.set(s[T+0],s[T+1],s[T+2]),_.set(s[T+3],s[T+4],s[T+5]),y.set(s[T+6],s[T+7],s[T+8]),A.set(a[E+0],a[E+1]),w.set(a[E+2],a[E+3]),R.set(a[E+4],a[E+5]),M.copy(v).add(_).add(y).divideScalar(3);let k=g(M);x(A,E+0,v,k),x(w,E+2,_,k),x(R,E+4,y,k)}}function x(v,_,y,M){M<0&&v.x===1&&(a[_]=v.x-1),y.x===0&&y.z===0&&(a[_]=M/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var eu=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),r=0,s=i.length,a;n?a=n:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let u=i[r],p=i[r+1]-u,h=(a-u)/p;return(r+h)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new $e:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new X,r=[],s=[],a=[],o=new X,l=new Lt;for(let h=0;h<=e;h++){let m=h/e;r[h]=this.getTangentAt(m,new X)}s[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(dt(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(o,m))}a[h].crossVectors(r[h],s[h])}if(n===!0){let h=Math.acos(dt(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],h*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Ad(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,f){let p=(a-s)/c-(o-s)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+f)+(l-o)/f;p*=u,h*=u,r(a,o,p,h)},calc:function(s){let a=s*s,o=a*s;return t+e*s+n*a+i*o}}}var zc=new X,Kf=new Ad,Qf=new Ad,ed=new Ad,ll=class extends eu{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new X){let i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(zc.subVectors(r[0],r[1]).add(r[0]),c=zc);let f=r[o%s],p=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(zc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=zc),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),h),x=Math.pow(f.distanceToSquared(p),h),g=Math.pow(p.distanceToSquared(u),h);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Kf.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,m,x,g),Qf.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,m,x,g),ed.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(Kf.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),Qf.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),ed.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return i.set(Kf.calc(l),Qf.calc(l),ed.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new X().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function X1(t,e,n=2){let i=e&&e.length,r=i?e[0]*n:t.length,s=K0(t,0,r,n,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=$1(t,e,s,n)),t.length>80*n){o=1/0,l=1/0;let u=-1/0,f=-1/0;for(let p=n;p<r;p+=n){let h=t[p],m=t[p+1];h<o&&(o=h),m<l&&(l=m),h>u&&(u=h),m>f&&(f=m)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return cl(s,a,n,o,l,c,0),a}function K0(t,e,n,i,r){let s;if(r===o_(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=n0(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=n0(a/i|0,t[a],t[a+1],s);return s&&Ga(s,s.next)&&(hl(s),s=s.next),s}function Ds(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Ga(n,n.next)||Xt(n.prev,n,n.next)===0)){if(hl(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function cl(t,e,n,i,r,s,a){if(!t)return;!a&&s&&t_(t,i,r,s);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(s?Y1(t,i,r,s):q1(t)){e.push(l.i,t.i,c.i),hl(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=Z1(Ds(t),e),cl(t,e,n,i,r,s,2)):a===2&&J1(t,e,n,i,r,s):cl(Ds(t),e,n,i,r,s,1);break}}}function q1(t){let e=t.prev,n=t,i=t.next;if(Xt(e,n,i)>=0)return!1;let r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,u=Math.min(r,s,a),f=Math.min(o,l,c),p=Math.max(r,s,a),h=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=p&&m.y>=f&&m.y<=h&&qo(r,o,s,l,a,c,m.x,m.y)&&Xt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Y1(t,e,n,i){let r=t.prev,s=t,a=t.next;if(Xt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,f=s.y,p=a.y,h=Math.min(o,l,c),m=Math.min(u,f,p),x=Math.max(o,l,c),g=Math.max(u,f,p),d=sd(h,m,e,n,i),v=sd(x,g,e,n,i),_=t.prevZ,y=t.nextZ;for(;_&&_.z>=d&&y&&y.z<=v;){if(_.x>=h&&_.x<=x&&_.y>=m&&_.y<=g&&_!==r&&_!==a&&qo(o,u,l,f,c,p,_.x,_.y)&&Xt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=h&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&qo(o,u,l,f,c,p,y.x,y.y)&&Xt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=d;){if(_.x>=h&&_.x<=x&&_.y>=m&&_.y<=g&&_!==r&&_!==a&&qo(o,u,l,f,c,p,_.x,_.y)&&Xt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=h&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&qo(o,u,l,f,c,p,y.x,y.y)&&Xt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Z1(t,e){let n=t;do{let i=n.prev,r=n.next.next;!Ga(i,r)&&eg(i,n,n.next,r)&&ul(i,r)&&ul(r,i)&&(e.push(i.i,n.i,r.i),hl(n),hl(n.next),n=t=r),n=n.next}while(n!==t);return Ds(n)}function J1(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&r_(a,o)){let l=tg(a,o);a=Ds(a,a.next),l=Ds(l,l.next),cl(a,e,n,i,r,s,0),cl(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function $1(t,e,n,i){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=K0(t,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(i_(c))}r.sort(j1);for(let s=0;s<r.length;s++)n=K1(r[s],n);return n}function j1(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function K1(t,e){let n=Q1(t,e);if(!n)return e;let i=tg(n,t);return Ds(i,i.next),Ds(n,n.next)}function Q1(t,e){let n=e,i=t.x,r=t.y,s=-1/0,a;if(Ga(t,n))return n;do{if(Ga(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let f=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>s&&(s=f,a=n.x<n.next.x?n:n.next,f===i))return a}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Q0(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){let f=Math.abs(r-n.y)/(i-n.x);ul(n,t)&&(f<u||f===u&&(n.x>a.x||n.x===a.x&&e_(a,n)))&&(a=n,u=f)}n=n.next}while(n!==o);return a}function e_(t,e){return Xt(t.prev,t,e.prev)<0&&Xt(e.next,t,t.next)<0}function t_(t,e,n,i){let r=t;do r.z===0&&(r.z=sd(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,n_(r)}function n_(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function sd(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function i_(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Q0(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function qo(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&Q0(t,e,n,i,r,s,a,o)}function r_(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!s_(t,e)&&(ul(t,e)&&ul(e,t)&&a_(t,e)&&(Xt(t.prev,t,e.prev)||Xt(t,e.prev,e))||Ga(t,e)&&Xt(t.prev,t,t.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Ga(t,e){return t.x===e.x&&t.y===e.y}function eg(t,e,n,i){let r=Nc(Xt(t,e,n)),s=Nc(Xt(t,e,i)),a=Nc(Xt(n,i,t)),o=Nc(Xt(n,i,e));return!!(r!==s&&a!==o||r===0&&Uc(t,n,e)||s===0&&Uc(t,i,e)||a===0&&Uc(n,t,i)||o===0&&Uc(n,e,i))}function Uc(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Nc(t){return t>0?1:t<0?-1:0}function s_(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&eg(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function ul(t,e){return Xt(t.prev,t,t.next)<0?Xt(t,e,t.next)>=0&&Xt(t,t.prev,e)>=0:Xt(t,e,t.prev)<0||Xt(t,t.next,e)<0}function a_(t,e){let n=t,i=!1,r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function tg(t,e){let n=ad(t.i,t.x,t.y),i=ad(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function n0(t,e,n,i){let r=ad(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function hl(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function ad(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function o_(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}var od=class{static triangulate(e,n,i=2){return X1(e,n,i)}},fl=class t{static area(e){let n=e.length,i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],r=[],s=[];i0(e),r0(i,e);let a=e.length;n.forEach(i0);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,r0(i,n[l]);let o=od.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function i0(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function r0(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var dl=class t extends Qc{constructor(e=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Qn=class t extends Vt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,f=e/o,p=n/l,h=[],m=[],x=[],g=[];for(let d=0;d<u;d++){let v=d*p-a;for(let _=0;_<c;_++){let y=_*f-s;m.push(y,-v,0),x.push(0,0,1),g.push(_/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let _=v+c*d,y=v+c*(d+1),M=v+1+c*(d+1),A=v+1+c*d;h.push(_,y,A),h.push(y,M,A)}this.setIndex(h),this.setAttribute("position",new Rt(m,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var pl=class t extends Vt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new X,p=new X,h=[],m=[],x=[],g=[];for(let d=0;d<=i;d++){let v=[],_=d/i,y=0;d===0&&a===0?y=.5/n:d===i&&l===Math.PI&&(y=-.5/n);for(let M=0;M<=n;M++){let A=M/n;f.x=-e*Math.cos(r+A*s)*Math.sin(a+_*o),f.y=e*Math.cos(a+_*o),f.z=e*Math.sin(r+A*s)*Math.sin(a+_*o),m.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),g.push(A+y,1-_),v.push(c++)}u.push(v)}for(let d=0;d<i;d++)for(let v=0;v<n;v++){let _=u[d][v+1],y=u[d][v],M=u[d+1][v],A=u[d+1][v+1];(d!==0||a>0)&&h.push(_,y,A),(d!==i-1||l<Math.PI)&&h.push(y,M,A)}this.setIndex(h),this.setAttribute("position",new Rt(m,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var tu=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nu=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fc(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function l_(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var zs=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],e<r)break e}a=n.length;break t}if(!(e>=s)){let o=n[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},iu=class extends zs{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:td,endingEnd:td}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case nd:s=e,o=2*n-i;break;case id:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case nd:a=e,l=2*i-n;break;case id:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,h=this._weightNext,m=(i-n)/(r-n),x=m*m,g=x*m,d=-p*g+2*p*x-p*m,v=(1+p)*g+(-1.5-2*p)*x+(-.5+p)*m+1,_=(-1-h)*g+(1.5+h)*x+.5*m,y=h*g-h*x;for(let M=0;M!==o;++M)s[M]=d*a[u+M]+v*a[c+M]+_*a[l+M]+y*a[f+M];return s}},ru=class extends zs{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-n)/(r-n),f=1-u;for(let p=0;p!==o;++p)s[p]=a[c+p]*f+a[l+p]*u;return s}},su=class extends zs{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ei=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fc(n,this.TimeBufferType),this.values=Fc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Fc(e.times,Array),values:Fc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new iu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Yo:n=this.InterpolantFactoryMethodDiscrete;break;case Wc:n=this.InterpolantFactoryMethodLinear;break;case Oc:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return Wc;case this.InterpolantFactoryMethodSmooth:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&l_(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Oc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*i,p=f-i,h=f+i;for(let m=0;m!==i;++m){let x=n[f+m];if(x!==n[p+m]||x!==n[h+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,p=a*i;for(let h=0;h!==i;++h)n[p+h]=n[f+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,r}};ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Wc;var rs=class extends ei{constructor(e,n,i){super(e,n,i)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Yo;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var au=class extends ei{constructor(e,n,i,r){super(e,n,i,r)}};au.prototype.ValueTypeName="color";var ou=class extends ei{constructor(e,n,i,r){super(e,n,i,r)}};ou.prototype.ValueTypeName="number";var lu=class extends zs{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),c=e*o;for(let u=c+o;c!==u;c+=4)vr.slerpFlat(s,0,a,c-o,a,c,l);return s}},ml=class extends ei{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new lu(this.times,this.values,this.getValueSize(),e)}};ml.prototype.ValueTypeName="quaternion";ml.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends ei{constructor(e,n,i){super(e,n,i)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Yo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var cu=class extends ei{constructor(e,n,i,r){super(e,n,i,r)}};cu.prototype.ValueTypeName="vector";var uu=class{constructor(e,n,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let h=c[f],m=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ng=new uu,hu=class{constructor(e){this.manager=e!==void 0?e:ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};hu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wa=class extends tl{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var fu=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Cd="\\[\\]\\.:\\/",c_=new RegExp("["+Cd+"]","g"),bd="[^"+Cd+"]",u_="[^"+Cd.replace("\\.","")+"]",h_=/((?:WC+[\/:])*)/.source.replace("WC",bd),f_=/(WCOD+)?/.source.replace("WCOD",u_),d_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bd),p_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bd),m_=new RegExp("^"+h_+f_+d_+p_+"$"),g_=["material","materials","bones","map"],ld=class{constructor(e,n,i){let r=i||Ft.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Ft=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(c_,"")}static parseTrackName(e){let n=m_.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);g_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=ld;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eC=new Float32Array(1);function Rd(t,e,n,i){let r=x_(i);switch(n){case yd:return t*e;case Au:return t*e/r.components*r.byteLength;case Cu:return t*e/r.components*r.byteLength;case Md:return t*e*2/r.components*r.byteLength;case bu:return t*e*2/r.components*r.byteLength;case _d:return t*e*3/r.components*r.byteLength;case mi:return t*e*4/r.components*r.byteLength;case Ru:return t*e*4/r.components*r.byteLength;case vl:case yl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case _l:case Ml:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Pu:case Lu:return Math.max(t,16)*Math.max(e,8)/4;case Iu:case ku:return Math.max(t,8)*Math.max(e,8)/2;case Du:case zu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Uu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Nu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Fu:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Ou:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Bu:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Vu:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Gu:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Wu:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Xu:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case qu:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Yu:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Zu:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Ju:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case $u:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case ju:case Ku:case Qu:return Math.ceil(t/4)*Math.ceil(e/4)*16;case eh:case th:return Math.ceil(t/4)*Math.ceil(e/4)*8;case nh:case ih:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function x_(t){switch(t){case qi:case md:return{byteLength:1,components:1};case Xa:case gd:case qa:return{byteLength:2,components:1};case Tu:case Eu:return{byteLength:2,components:4};case os:case wu:case Pi:return{byteLength:4,components:1};case xd:case vd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ag(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function y_(t){let e=new WeakMap;function n(o,l){let c=o.array,u=o.usage,f=c.byteLength,p=t.createBuffer();t.bindBuffer(l,p),t.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=t.SHORT;else if(c instanceof Uint32Array)h=t.UNSIGNED_INT;else if(c instanceof Int32Array)h=t.INT;else if(c instanceof Int8Array)h=t.BYTE;else if(c instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let u=l.array,f=l.updateRanges;if(t.bindBuffer(c,o),f.length===0)t.bufferSubData(c,0,u);else{f.sort((h,m)=>h.start-m.start);let p=0;for(let h=1;h<f.length;h++){let m=f[p],x=f[h];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++p,f[p]=x)}f.length=p+1;for(let h=0,m=f.length;h<m;h++){let x=f[h];t.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var __=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M_=`#ifdef USE_ALPHAHASH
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
#endif`,S_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A_=`#ifdef USE_AOMAP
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
#endif`,C_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b_=`#ifdef USE_BATCHING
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
#endif`,R_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,L_=`#ifdef USE_IRIDESCENCE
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
#endif`,D_=`#ifdef USE_BUMPMAP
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
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,G_=`#define PI 3.141592653589793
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
} // validated`,W_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,X_=`vec3 transformedNormal = objectNormal;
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
#endif`,q_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$_="gl_FragColor = linearToOutputTexel( gl_FragColor );",j_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,eM=`#ifdef USE_ENVMAP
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
#endif`,tM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nM=`#ifdef USE_ENVMAP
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
#endif`,iM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,oM=`#ifdef USE_GRADIENTMAP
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
}`,lM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hM=`uniform bool receiveShadow;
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
#endif`,fM=`#ifdef USE_ENVMAP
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
#endif`,dM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xM=`PhysicalMaterial material;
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
#endif`,vM=`struct PhysicalMaterial {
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
}`,yM=`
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
#endif`,_M=`#if defined( RE_IndirectDiffuse )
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
#endif`,MM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,SM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,AM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,CM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,RM=`#if defined( USE_POINTS_UV )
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
#endif`,IM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,PM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,LM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,DM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zM=`#ifdef USE_MORPHTARGETS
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
#endif`,UM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,FM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,OM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,HM=`#ifdef USE_NORMALMAP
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
#endif`,GM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,WM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,XM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,YM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ZM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,JM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$M=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,KM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,QM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rS=`float getShadowMask() {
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
}`,sS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aS=`#ifdef USE_SKINNING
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
#endif`,oS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lS=`#ifdef USE_SKINNING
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
#endif`,cS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dS=`#ifdef USE_TRANSMISSION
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
#endif`,pS=`#ifdef USE_TRANSMISSION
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
#endif`,mS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_S=`uniform sampler2D t2D;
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
}`,MS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ES=`#include <common>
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
}`,AS=`#if DEPTH_PACKING == 3200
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
}`,CS=`#define DISTANCE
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
}`,bS=`#define DISTANCE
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
}`,RS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,IS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PS=`uniform float scale;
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
}`,kS=`uniform vec3 diffuse;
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
}`,LS=`#include <common>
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
}`,DS=`uniform vec3 diffuse;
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
}`,zS=`#define LAMBERT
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
}`,US=`#define LAMBERT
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
}`,NS=`#define MATCAP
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
}`,FS=`#define MATCAP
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
}`,OS=`#define NORMAL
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
}`,BS=`#define NORMAL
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
}`,VS=`#define PHONG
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
}`,HS=`#define PHONG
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
}`,GS=`#define STANDARD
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
}`,WS=`#define STANDARD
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
}`,XS=`#define TOON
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
}`,qS=`#define TOON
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
}`,YS=`uniform float size;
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
}`,ZS=`uniform vec3 diffuse;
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
}`,JS=`#include <common>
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
}`,$S=`uniform vec3 color;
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
}`,jS=`uniform float rotation;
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
}`,KS=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:__,alphahash_pars_fragment:M_,alphamap_fragment:S_,alphamap_pars_fragment:w_,alphatest_fragment:T_,alphatest_pars_fragment:E_,aomap_fragment:A_,aomap_pars_fragment:C_,batching_pars_vertex:b_,batching_vertex:R_,begin_vertex:I_,beginnormal_vertex:P_,bsdfs:k_,iridescence_fragment:L_,bumpmap_pars_fragment:D_,clipping_planes_fragment:z_,clipping_planes_pars_fragment:U_,clipping_planes_pars_vertex:N_,clipping_planes_vertex:F_,color_fragment:O_,color_pars_fragment:B_,color_pars_vertex:V_,color_vertex:H_,common:G_,cube_uv_reflection_fragment:W_,defaultnormal_vertex:X_,displacementmap_pars_vertex:q_,displacementmap_vertex:Y_,emissivemap_fragment:Z_,emissivemap_pars_fragment:J_,colorspace_fragment:$_,colorspace_pars_fragment:j_,envmap_fragment:K_,envmap_common_pars_fragment:Q_,envmap_pars_fragment:eM,envmap_pars_vertex:tM,envmap_physical_pars_fragment:fM,envmap_vertex:nM,fog_vertex:iM,fog_pars_vertex:rM,fog_fragment:sM,fog_pars_fragment:aM,gradientmap_pars_fragment:oM,lightmap_pars_fragment:lM,lights_lambert_fragment:cM,lights_lambert_pars_fragment:uM,lights_pars_begin:hM,lights_toon_fragment:dM,lights_toon_pars_fragment:pM,lights_phong_fragment:mM,lights_phong_pars_fragment:gM,lights_physical_fragment:xM,lights_physical_pars_fragment:vM,lights_fragment_begin:yM,lights_fragment_maps:_M,lights_fragment_end:MM,logdepthbuf_fragment:SM,logdepthbuf_pars_fragment:wM,logdepthbuf_pars_vertex:TM,logdepthbuf_vertex:EM,map_fragment:AM,map_pars_fragment:CM,map_particle_fragment:bM,map_particle_pars_fragment:RM,metalnessmap_fragment:IM,metalnessmap_pars_fragment:PM,morphinstance_vertex:kM,morphcolor_vertex:LM,morphnormal_vertex:DM,morphtarget_pars_vertex:zM,morphtarget_vertex:UM,normal_fragment_begin:NM,normal_fragment_maps:FM,normal_pars_fragment:OM,normal_pars_vertex:BM,normal_vertex:VM,normalmap_pars_fragment:HM,clearcoat_normal_fragment_begin:GM,clearcoat_normal_fragment_maps:WM,clearcoat_pars_fragment:XM,iridescence_pars_fragment:qM,opaque_fragment:YM,packing:ZM,premultiplied_alpha_fragment:JM,project_vertex:$M,dithering_fragment:jM,dithering_pars_fragment:KM,roughnessmap_fragment:QM,roughnessmap_pars_fragment:eS,shadowmap_pars_fragment:tS,shadowmap_pars_vertex:nS,shadowmap_vertex:iS,shadowmask_pars_fragment:rS,skinbase_vertex:sS,skinning_pars_vertex:aS,skinning_vertex:oS,skinnormal_vertex:lS,specularmap_fragment:cS,specularmap_pars_fragment:uS,tonemapping_fragment:hS,tonemapping_pars_fragment:fS,transmission_fragment:dS,transmission_pars_fragment:pS,uv_pars_fragment:mS,uv_pars_vertex:gS,uv_vertex:xS,worldpos_vertex:vS,background_vert:yS,background_frag:_S,backgroundCube_vert:MS,backgroundCube_frag:SS,cube_vert:wS,cube_frag:TS,depth_vert:ES,depth_frag:AS,distanceRGBA_vert:CS,distanceRGBA_frag:bS,equirect_vert:RS,equirect_frag:IS,linedashed_vert:PS,linedashed_frag:kS,meshbasic_vert:LS,meshbasic_frag:DS,meshlambert_vert:zS,meshlambert_frag:US,meshmatcap_vert:NS,meshmatcap_frag:FS,meshnormal_vert:OS,meshnormal_frag:BS,meshphong_vert:VS,meshphong_frag:HS,meshphysical_vert:GS,meshphysical_frag:WS,meshtoon_vert:XS,meshtoon_frag:qS,points_vert:YS,points_frag:ZS,shadow_vert:JS,shadow_frag:$S,sprite_vert:jS,sprite_frag:KS},Me={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Yi={basic:{uniforms:wn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:wn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new it(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:wn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:wn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:wn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new it(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:wn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:wn([Me.points,Me.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:wn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:wn([Me.common,Me.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:wn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:wn([Me.sprite,Me.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:wn([Me.common,Me.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:wn([Me.lights,Me.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Yi.physical={uniforms:wn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var sh={r:0,b:0,g:0},Os=new Wi,QS=new Lt;function ew(t,e,n,i,r,s,a){let o=new it(0),l=s===!0?0:1,c,u,f=null,p=0,h=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?n:e).get(y)),y}function x(_){let y=!1,M=m(_);M===null?d(o,l):M&&M.isColor&&(d(M,1),y=!0);let A=t.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(_,y){let M=m(y);M&&(M.isCubeTexture||M.mapping===gl)?(u===void 0&&(u=new Qt(new Ba(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Fs(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Os.copy(y.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(QS.makeRotationFromEuler(Os)),u.material.toneMapped=yt.getTransfer(M.colorSpace)!==bt,(f!==M||p!==M.version||h!==t.toneMapping)&&(u.material.needsUpdate=!0,f=M,p=M.version,h=t.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Qt(new Qn(2,2),new gn({name:"BackgroundMaterial",uniforms:Fs(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=yt.getTransfer(M.colorSpace)!==bt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||p!==M.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,f=M,p=M.version,h=t.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,y){_.getRGB(sh,Ed(t)),i.buffers.color.setClear(sh.r,sh.g,sh.b,y,a)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(o,l)},render:x,addToRenderList:g,dispose:v}}function tw(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=p(null),s=r,a=!1;function o(E,k,z,U,O){let V=!1,H=f(U,z,k);s!==H&&(s=H,c(s.object)),V=h(E,U,z,O),V&&m(E,U,z,O),O!==null&&e.update(O,t.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(E,k,z,U),O!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return t.createVertexArray()}function c(E){return t.bindVertexArray(E)}function u(E){return t.deleteVertexArray(E)}function f(E,k,z){let U=z.wireframe===!0,O=i[E.id];O===void 0&&(O={},i[E.id]=O);let V=O[k.id];V===void 0&&(V={},O[k.id]=V);let H=V[U];return H===void 0&&(H=p(l()),V[U]=H),H}function p(E){let k=[],z=[],U=[];for(let O=0;O<n;O++)k[O]=0,z[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:z,attributeDivisors:U,object:E,attributes:{},index:null}}function h(E,k,z,U){let O=s.attributes,V=k.attributes,H=0,L=z.getAttributes();for(let N in L)if(L[N].location>=0){let ae=O[N],te=V[N];if(te===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(te=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(te=E.instanceColor)),ae===void 0||ae.attribute!==te||te&&ae.data!==te.data)return!0;H++}return s.attributesNum!==H||s.index!==U}function m(E,k,z,U){let O={},V=k.attributes,H=0,L=z.getAttributes();for(let N in L)if(L[N].location>=0){let ae=V[N];ae===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(ae=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(ae=E.instanceColor));let te={};te.attribute=ae,ae&&ae.data&&(te.data=ae.data),O[N]=te,H++}s.attributes=O,s.attributesNum=H,s.index=U}function x(){let E=s.newAttributes;for(let k=0,z=E.length;k<z;k++)E[k]=0}function g(E){d(E,0)}function d(E,k){let z=s.newAttributes,U=s.enabledAttributes,O=s.attributeDivisors;z[E]=1,U[E]===0&&(t.enableVertexAttribArray(E),U[E]=1),O[E]!==k&&(t.vertexAttribDivisor(E,k),O[E]=k)}function v(){let E=s.newAttributes,k=s.enabledAttributes;for(let z=0,U=k.length;z<U;z++)k[z]!==E[z]&&(t.disableVertexAttribArray(z),k[z]=0)}function _(E,k,z,U,O,V,H){H===!0?t.vertexAttribIPointer(E,k,z,O,V):t.vertexAttribPointer(E,k,z,U,O,V)}function y(E,k,z,U){x();let O=U.attributes,V=z.getAttributes(),H=k.defaultAttributeValues;for(let L in V){let N=V[L];if(N.location>=0){let Z=O[L];if(Z===void 0&&(L==="instanceMatrix"&&E.instanceMatrix&&(Z=E.instanceMatrix),L==="instanceColor"&&E.instanceColor&&(Z=E.instanceColor)),Z!==void 0){let ae=Z.normalized,te=Z.itemSize,xe=e.get(Z);if(xe===void 0)continue;let Ie=xe.buffer,Oe=xe.type,Q=xe.bytesPerElement,J=Oe===t.INT||Oe===t.UNSIGNED_INT||Z.gpuType===wu;if(Z.isInterleavedBufferAttribute){let F=Z.data,se=F.stride,me=Z.offset;if(F.isInstancedInterleavedBuffer){for(let ve=0;ve<N.locationSize;ve++)d(N.location+ve,F.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ve=0;ve<N.locationSize;ve++)g(N.location+ve);t.bindBuffer(t.ARRAY_BUFFER,Ie);for(let ve=0;ve<N.locationSize;ve++)_(N.location+ve,te/N.locationSize,Oe,ae,se*Q,(me+te/N.locationSize*ve)*Q,J)}else{if(Z.isInstancedBufferAttribute){for(let F=0;F<N.locationSize;F++)d(N.location+F,Z.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let F=0;F<N.locationSize;F++)g(N.location+F);t.bindBuffer(t.ARRAY_BUFFER,Ie);for(let F=0;F<N.locationSize;F++)_(N.location+F,te/N.locationSize,Oe,ae,te*Q,te/N.locationSize*F*Q,J)}}else if(H!==void 0){let ae=H[L];if(ae!==void 0)switch(ae.length){case 2:t.vertexAttrib2fv(N.location,ae);break;case 3:t.vertexAttrib3fv(N.location,ae);break;case 4:t.vertexAttrib4fv(N.location,ae);break;default:t.vertexAttrib1fv(N.location,ae)}}}}v()}function M(){R();for(let E in i){let k=i[E];for(let z in k){let U=k[z];for(let O in U)u(U[O].object),delete U[O];delete k[z]}delete i[E]}}function A(E){if(i[E.id]===void 0)return;let k=i[E.id];for(let z in k){let U=k[z];for(let O in U)u(U[O].object),delete U[O];delete k[z]}delete i[E.id]}function w(E){for(let k in i){let z=i[k];if(z[E.id]===void 0)continue;let U=z[E.id];for(let O in U)u(U[O].object),delete U[O];delete z[E.id]}}function R(){T(),a=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function nw(t,e,n){let i;function r(c){i=c}function s(c,u){t.drawArrays(i,c,u),n.update(u,i,1)}function a(c,u,f){f!==0&&(t.drawArraysInstanced(i,c,u,f),n.update(u,i,f))}function o(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let h=0;for(let m=0;m<f;m++)h+=u[m];n.update(h,i,1)}function l(c,u,f,p){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<c.length;m++)a(c[m],u[m],p[m]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x]*p[x];n.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function iw(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(w){return!(w!==mi&&i.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let R=w===qa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==qi&&i.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Pi&&!R)}function l(w){if(w==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=n.logarithmicDepthBuffer===!0,p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,A=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:A}}function rw(t){let e=this,n=null,i=0,r=!1,s=!1,a=new Hi,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let h=f.length!==0||p||i!==0||r;return r=p,i=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){n=u(f,p,0)},this.setState=function(f,p,h){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,d=t.get(f);if(!r||m===null||m.length===0||s&&!g)s?u(null):c();else{let v=s?0:i,_=v*4,y=d.clippingState||null;l.value=y,y=u(m,p,_,h);for(let M=0;M!==_;++M)y[M]=n[M];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,p,h,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let d=h+x*4,v=p.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let _=0,y=h;_!==x;++_,y+=4)a.copy(f[_]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function sw(t){let e=new WeakMap;function n(a,o){return o===_u?a.mapping=Us:o===Mu&&(a.mapping=Ns),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===_u||o===Mu)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new jc(l.height);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",r),n(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var $a=4,ig=[.125,.215,.35,.446,.526,.582],Hs=20,Id=new Wa,rg=new it,Pd=null,kd=0,Ld=0,Dd=!1,Vs=(1+Math.sqrt(5))/2,Ja=1/Vs,sg=[new X(-Vs,Ja,0),new X(Vs,Ja,0),new X(-Ja,0,Vs),new X(Ja,0,Vs),new X(0,Vs,-Ja),new X(0,Vs,Ja),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],aw=new X,lh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100,s={}){let{size:a=256,position:o=aw}=s;Pd=this._renderer.getRenderTarget(),kd=this._renderer.getActiveCubeFace(),Ld=this._renderer.getActiveMipmapLevel(),Dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=og(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pd,kd,Ld),this._renderer.xr.enabled=Dd,e.scissorTest=!1,ah(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Us||e.mapping===Ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pd=this._renderer.getRenderTarget(),kd=this._renderer.getActiveCubeFace(),Ld=this._renderer.getActiveMipmapLevel(),Dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:qa,format:mi,colorSpace:Ps,depthBuffer:!1},r=ag(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ag(e,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ow(s)),this._blurMaterial=lw(s,e,n)}return r}_compileMaterial(e){let n=new Qt(this._lodPlanes[0],e);this._renderer.compile(n,Id)}_sceneToCubeUV(e,n,i,r,s){let l=new ln(90,1,n,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,h=f.toneMapping;f.getClearColor(rg),f.toneMapping=wr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new yr({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),g=new Qt(new Ba,x),d=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,d=!0):(x.color.copy(rg),d=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[_],s.y,s.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[_]));let M=this._cubeSize;ah(r,y*M,_>2?M:0,M,M),f.setRenderTarget(r),d&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=p,e.background=v}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===Us||e.mapping===Ns;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=lg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=og());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Qt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;ah(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Id)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=sg[(r-s-1)%sg.length];this._blur(e,s-1,s,a,o)}n.autoClear=i}_blur(e,n,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Qt(this._lodPlanes[r],c),p=c.uniforms,h=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Hs-1),x=s/m,g=isFinite(s)?1+Math.floor(u*x):Hs;g>Hs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hs}`);let d=[],v=0;for(let w=0;w<Hs;++w){let R=w/x,T=Math.exp(-R*R/2);d.push(T),w===0?v+=T:w<g&&(v+=2*T)}for(let w=0;w<d.length;w++)d[w]=d[w]/v;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:_}=this;p.dTheta.value=m,p.mipInt.value=_-i;let y=this._sizeLods[r],M=3*y*(r>_-$a?r-_+$a:0),A=4*(this._cubeSize-y);ah(n,M,A,3*y,2*y),l.setRenderTarget(n),l.render(f,Id)}};function ow(t){let e=[],n=[],i=[],r=t,s=t-$a+1+ig.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);n.push(o);let l=1/o;a>t-$a?l=ig[a-t+$a-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,m=6,x=3,g=2,d=1,v=new Float32Array(x*m*h),_=new Float32Array(g*m*h),y=new Float32Array(d*m*h);for(let A=0;A<h;A++){let w=A%3*2/3-1,R=A>2?0:-1,T=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];v.set(T,x*m*A),_.set(p,g*m*A);let E=[A,A,A,A,A,A];y.set(E,d*m*A)}let M=new Vt;M.setAttribute("position",new Kt(v,x)),M.setAttribute("uv",new Kt(_,g)),M.setAttribute("faceIndex",new Kt(y,d)),e.push(M),r>$a&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function ag(t,e,n){let i=new fi(t,e,n);return i.texture.mapping=gl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ah(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function lw(t,e,n){let i=new Float32Array(Hs),r=new X(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Wd(),fragmentShader:`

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
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function og(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wd(),fragmentShader:`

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
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function lg(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function Wd(){return`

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
	`}function cw(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===_u||l===Mu,u=l===Us||l===Ns;if(c||u){let f=e.get(o),p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return n===null&&(n=new lh(t)),f=c?n.fromEquirectangular(o,f):n.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let h=o.image;return c&&h&&h.height>0||u&&h&&r(h)?(n===null&&(n=new lh(t)),f=c?n.fromEquirectangular(o):n.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function uw(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Na("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function hw(t,e,n,i){let r={},s=new WeakMap;function a(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id];let h=s.get(p);h&&(e.remove(h),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function o(f,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,n.memory.geometries++),p}function l(f){let p=f.attributes;for(let h in p)e.update(p[h],t.ARRAY_BUFFER)}function c(f){let p=[],h=f.index,m=f.attributes.position,x=0;if(h!==null){let v=h.array;x=h.version;for(let _=0,y=v.length;_<y;_+=3){let M=v[_+0],A=v[_+1],w=v[_+2];p.push(M,A,A,w,w,M)}}else if(m!==void 0){let v=m.array;x=m.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let M=_+0,A=_+1,w=_+2;p.push(M,A,A,w,w,M)}}else return;let g=new(Td(p)?el:Qo)(p,1);g.version=x;let d=s.get(f);d&&e.remove(d),s.set(f,g)}function u(f){let p=s.get(f);if(p){let h=f.index;h!==null&&p.version<h.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function fw(t,e,n){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,h){t.drawElements(i,h,s,p*a),n.update(h,i,1)}function c(p,h,m){m!==0&&(t.drawElementsInstanced(i,h,s,p*a,m),n.update(h,i,m))}function u(p,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,m);let g=0;for(let d=0;d<m;d++)g+=h[d];n.update(g,i,1)}function f(p,h,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<p.length;d++)c(p[d]/a,h[d],x[d]);else{g.multiDrawElementsInstancedWEBGL(i,h,0,s,p,0,x,0,m);let d=0;for(let v=0;v<m;v++)d+=h[v]*x[v];n.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function dw(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function pw(t,e,n){let i=new WeakMap,r=new Zt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,p=i.get(o);if(p===void 0||p.count!==f){let T=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();let h=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;h===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*M*4*f),w=new jo(A,y,M,f);w.type=Pi,w.needsUpdate=!0;let R=_*4;for(let E=0;E<f;E++){let k=g[E],z=d[E],U=v[E],O=y*M*4*E;for(let V=0;V<k.count;V++){let H=V*R;h===!0&&(r.fromBufferAttribute(k,V),A[O+H+0]=r.x,A[O+H+1]=r.y,A[O+H+2]=r.z,A[O+H+3]=0),m===!0&&(r.fromBufferAttribute(z,V),A[O+H+4]=r.x,A[O+H+5]=r.y,A[O+H+6]=r.z,A[O+H+7]=0),x===!0&&(r.fromBufferAttribute(U,V),A[O+H+8]=r.x,A[O+H+9]=r.y,A[O+H+10]=r.z,A[O+H+11]=U.itemSize===4?r.w:1)}}p={count:f,texture:w,size:new $e(y,M)},i.set(o,p),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let m=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",m),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",p.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:s}}function mw(t,e,n,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return f}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:a}}var Cg=new Ln,cg=new al(1,1),bg=new jo,Rg=new Jc,Ig=new nl,ug=[],hg=[],fg=new Float32Array(16),dg=new Float32Array(9),pg=new Float32Array(4);function Ka(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=ug[r];if(s===void 0&&(s=new Float32Array(r),ug[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function nn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function rn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function uh(t,e){let n=hg[e];n===void 0&&(n=new Int32Array(e),hg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function gw(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function xw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2fv(this.addr,e),rn(n,e)}}function vw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(nn(n,e))return;t.uniform3fv(this.addr,e),rn(n,e)}}function yw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4fv(this.addr,e),rn(n,e)}}function _w(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;pg.set(i),t.uniformMatrix2fv(this.addr,!1,pg),rn(n,i)}}function Mw(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;dg.set(i),t.uniformMatrix3fv(this.addr,!1,dg),rn(n,i)}}function Sw(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;fg.set(i),t.uniformMatrix4fv(this.addr,!1,fg),rn(n,i)}}function ww(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Tw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2iv(this.addr,e),rn(n,e)}}function Ew(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;t.uniform3iv(this.addr,e),rn(n,e)}}function Aw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4iv(this.addr,e),rn(n,e)}}function Cw(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function bw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2uiv(this.addr,e),rn(n,e)}}function Rw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;t.uniform3uiv(this.addr,e),rn(n,e)}}function Iw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4uiv(this.addr,e),rn(n,e)}}function Pw(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(cg.compareFunction=Sd,s=cg):s=Cg,n.setTexture2D(e||s,r)}function kw(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Rg,r)}function Lw(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||Ig,r)}function Dw(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||bg,r)}function zw(t){switch(t){case 5126:return gw;case 35664:return xw;case 35665:return vw;case 35666:return yw;case 35674:return _w;case 35675:return Mw;case 35676:return Sw;case 5124:case 35670:return ww;case 35667:case 35671:return Tw;case 35668:case 35672:return Ew;case 35669:case 35673:return Aw;case 5125:return Cw;case 36294:return bw;case 36295:return Rw;case 36296:return Iw;case 35678:case 36198:case 36298:case 36306:case 35682:return Pw;case 35679:case 36299:case 36307:return kw;case 35680:case 36300:case 36308:case 36293:return Lw;case 36289:case 36303:case 36311:case 36292:return Dw}}function Uw(t,e){t.uniform1fv(this.addr,e)}function Nw(t,e){let n=Ka(e,this.size,2);t.uniform2fv(this.addr,n)}function Fw(t,e){let n=Ka(e,this.size,3);t.uniform3fv(this.addr,n)}function Ow(t,e){let n=Ka(e,this.size,4);t.uniform4fv(this.addr,n)}function Bw(t,e){let n=Ka(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Vw(t,e){let n=Ka(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Hw(t,e){let n=Ka(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Gw(t,e){t.uniform1iv(this.addr,e)}function Ww(t,e){t.uniform2iv(this.addr,e)}function Xw(t,e){t.uniform3iv(this.addr,e)}function qw(t,e){t.uniform4iv(this.addr,e)}function Yw(t,e){t.uniform1uiv(this.addr,e)}function Zw(t,e){t.uniform2uiv(this.addr,e)}function Jw(t,e){t.uniform3uiv(this.addr,e)}function $w(t,e){t.uniform4uiv(this.addr,e)}function jw(t,e,n){let i=this.cache,r=e.length,s=uh(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||Cg,s[a])}function Kw(t,e,n){let i=this.cache,r=e.length,s=uh(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||Rg,s[a])}function Qw(t,e,n){let i=this.cache,r=e.length,s=uh(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||Ig,s[a])}function eT(t,e,n){let i=this.cache,r=e.length,s=uh(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||bg,s[a])}function tT(t){switch(t){case 5126:return Uw;case 35664:return Nw;case 35665:return Fw;case 35666:return Ow;case 35674:return Bw;case 35675:return Vw;case 35676:return Hw;case 5124:case 35670:return Gw;case 35667:case 35671:return Ww;case 35668:case 35672:return Xw;case 35669:case 35673:return qw;case 5125:return Yw;case 36294:return Zw;case 36295:return Jw;case 36296:return $w;case 35678:case 36198:case 36298:case 36306:case 35682:return jw;case 35679:case 36299:case 36307:return Kw;case 35680:case 36300:case 36308:case 36293:return Qw;case 36289:case 36303:case 36311:case 36292:return eT}}var Ud=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=zw(n.type)}},Nd=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=tT(n.type)}},Fd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,n[o.id],i)}}},zd=/(\w+)(\])?(\[|\.)?/g;function mg(t,e){t.seq.push(e),t.map[e.id]=e}function nT(t,e,n){let i=t.name,r=i.length;for(zd.lastIndex=0;;){let s=zd.exec(i),a=zd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){mg(n,c===void 0?new Ud(o,t,e):new Nd(o,t,e));break}else{let f=n.map[o];f===void 0&&(f=new Fd(o),mg(n,f)),n=f}}}var ja=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(n,r),a=e.getUniformLocation(n,s.name);nT(s,a,this)}}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){let o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in n&&i.push(a)}return i}};function gg(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var iT=37297,rT=0;function sT(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var xg=new at;function aT(t){yt._getMatrix(xg,yt.workingColorSpace,t);let e=`mat3( ${xg.elements.map(n=>n.toFixed(4))} )`;switch(yt.getTransfer(t)){case Zo:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function vg(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+sT(t.getShaderSource(e),o)}else return s}function oT(t,e){let n=aT(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function lT(t,e){let n;switch(e){case b0:n="Linear";break;case R0:n="Reinhard";break;case I0:n="Cineon";break;case P0:n="ACESFilmic";break;case L0:n="AgX";break;case D0:n="Neutral";break;case k0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var oh=new X;function cT(){yt.getLuminanceCoefficients(oh);let t=oh.x.toFixed(4),e=oh.y.toFixed(4),n=oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uT(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sl).join(`
`)}function hT(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function fT(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),a=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Sl(t){return t!==""}function yg(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _g(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Od(t){return t.replace(dT,mT)}var pT=new Map;function mT(t,e){let n=ct[e];if(n===void 0){let i=pT.get(e);if(i!==void 0)n=ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Od(n)}var gT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mg(t){return t.replace(gT,xT)}function xT(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Sg(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function vT(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===ud?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===o0?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Xi&&(e="SHADOWMAP_TYPE_VSM"),e}function yT(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Us:case Ns:e="ENVMAP_TYPE_CUBE";break;case gl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _T(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Ns:e="ENVMAP_MODE_REFRACTION";break}return e}function MT(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case dd:e="ENVMAP_BLENDING_MULTIPLY";break;case A0:e="ENVMAP_BLENDING_MIX";break;case C0:e="ENVMAP_BLENDING_ADD";break}return e}function ST(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function wT(t,e,n,i){let r=t.getContext(),s=n.defines,a=n.vertexShader,o=n.fragmentShader,l=vT(n),c=yT(n),u=_T(n),f=MT(n),p=ST(n),h=uT(n),m=hT(s),x=r.createProgram(),g,d,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Sl).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Sl).join(`
`),d.length>0&&(d+=`
`)):(g=[Sg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sl).join(`
`),d=[Sg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==wr?"#define TONE_MAPPING":"",n.toneMapping!==wr?ct.tonemapping_pars_fragment:"",n.toneMapping!==wr?lT("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,oT("linearToOutputTexel",n.outputColorSpace),cT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Sl).join(`
`)),a=Od(a),a=yg(a,n),a=_g(a,n),o=Od(o),o=yg(o,n),o=_g(o,n),a=Mg(a),o=Mg(o),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",n.glslVersion===wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=v+g+a,y=v+d+o,M=gg(r,r.VERTEX_SHADER,_),A=gg(r,r.FRAGMENT_SHADER,y);r.attachShader(x,M),r.attachShader(x,A),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(k){if(t.debug.checkShaderErrors){let z=r.getProgramInfoLog(x)||"",U=r.getShaderInfoLog(M)||"",O=r.getShaderInfoLog(A)||"",V=z.trim(),H=U.trim(),L=O.trim(),N=!0,Z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(N=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,x,M,A);else{let ae=vg(r,M,"vertex"),te=vg(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+V+`
`+ae+`
`+te)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(H===""||L==="")&&(Z=!1);Z&&(k.diagnostics={runnable:N,programLog:V,vertexShader:{log:H,prefix:g},fragmentShader:{log:L,prefix:d}})}r.deleteShader(M),r.deleteShader(A),R=new ja(r,x),T=fT(r,x)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(x,iT)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rT++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=A,this}var TT=0,Bd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Vd(e),n.set(e,i)),i}},Vd=class{constructor(e){this.id=TT++,this.code=e,this.usedTimes=0}};function ET(t,e,n,i,r,s,a){let o=new Ko,l=new Bd,c=new Set,u=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures,h=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,E,k,z,U){let O=z.fog,V=U.geometry,H=T.isMeshStandardMaterial?z.environment:null,L=(T.isMeshStandardMaterial?n:e).get(T.envMap||H),N=L&&L.mapping===gl?L.image.height:null,Z=m[T.type];T.precision!==null&&(h=r.getMaxPrecision(T.precision),h!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",h,"instead."));let ae=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,te=ae!==void 0?ae.length:0,xe=0;V.morphAttributes.position!==void 0&&(xe=1),V.morphAttributes.normal!==void 0&&(xe=2),V.morphAttributes.color!==void 0&&(xe=3);let Ie,Oe,Q,J;if(Z){let At=Yi[Z];Ie=At.vertexShader,Oe=At.fragmentShader}else Ie=T.vertexShader,Oe=T.fragmentShader,l.update(T),Q=l.getVertexShaderID(T),J=l.getFragmentShaderID(T);let F=t.getRenderTarget(),se=t.state.buffers.depth.getReversed(),me=U.isInstancedMesh===!0,ve=U.isBatchedMesh===!0,be=!!T.map,Ze=!!T.matcap,D=!!L,Ke=!!T.aoMap,Ve=!!T.lightMap,Ae=!!T.bumpMap,ee=!!T.normalMap,gt=!!T.displacementMap,Ee=!!T.emissiveMap,Qe=!!T.metalnessMap,Ht=!!T.roughnessMap,Ue=T.anisotropy>0,I=T.clearcoat>0,C=T.dispersion>0,$=T.iridescence>0,re=T.sheen>0,le=T.transmission>0,q=Ue&&!!T.anisotropyMap,ke=I&&!!T.clearcoatMap,ge=I&&!!T.clearcoatNormalMap,Le=I&&!!T.clearcoatRoughnessMap,Ne=$&&!!T.iridescenceMap,he=$&&!!T.iridescenceThicknessMap,Se=re&&!!T.sheenColorMap,qe=re&&!!T.sheenRoughnessMap,Te=!!T.specularMap,_e=!!T.specularColorMap,rt=!!T.specularIntensityMap,G=le&&!!T.transmissionMap,pe=le&&!!T.thicknessMap,ye=!!T.gradientMap,Pe=!!T.alphaMap,ue=T.alphaTest>0,oe=!!T.alphaHash,ze=!!T.extensions,st=wr;T.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(st=t.toneMapping);let Ut={shaderID:Z,shaderType:T.type,shaderName:T.name,vertexShader:Ie,fragmentShader:Oe,defines:T.defines,customVertexShaderID:Q,customFragmentShaderID:J,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:h,batching:ve,batchingColor:ve&&U._colorsTexture!==null,instancing:me,instancingColor:me&&U.instanceColor!==null,instancingMorph:me&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:F===null?t.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ps,alphaToCoverage:!!T.alphaToCoverage,map:be,matcap:Ze,envMap:D,envMapMode:D&&L.mapping,envMapCubeUVHeight:N,aoMap:Ke,lightMap:Ve,bumpMap:Ae,normalMap:ee,displacementMap:p&&gt,emissiveMap:Ee,normalMapObjectSpace:ee&&T.normalMapType===O0,normalMapTangentSpace:ee&&T.normalMapType===F0,metalnessMap:Qe,roughnessMap:Ht,anisotropy:Ue,anisotropyMap:q,clearcoat:I,clearcoatMap:ke,clearcoatNormalMap:ge,clearcoatRoughnessMap:Le,dispersion:C,iridescence:$,iridescenceMap:Ne,iridescenceThicknessMap:he,sheen:re,sheenColorMap:Se,sheenRoughnessMap:qe,specularMap:Te,specularColorMap:_e,specularIntensityMap:rt,transmission:le,transmissionMap:G,thicknessMap:pe,gradientMap:ye,opaque:T.transparent===!1&&T.blending===gr&&T.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ue,alphaHash:oe,combine:T.combine,mapUv:be&&x(T.map.channel),aoMapUv:Ke&&x(T.aoMap.channel),lightMapUv:Ve&&x(T.lightMap.channel),bumpMapUv:Ae&&x(T.bumpMap.channel),normalMapUv:ee&&x(T.normalMap.channel),displacementMapUv:gt&&x(T.displacementMap.channel),emissiveMapUv:Ee&&x(T.emissiveMap.channel),metalnessMapUv:Qe&&x(T.metalnessMap.channel),roughnessMapUv:Ht&&x(T.roughnessMap.channel),anisotropyMapUv:q&&x(T.anisotropyMap.channel),clearcoatMapUv:ke&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:ge&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:he&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:qe&&x(T.sheenRoughnessMap.channel),specularMapUv:Te&&x(T.specularMap.channel),specularColorMapUv:_e&&x(T.specularColorMap.channel),specularIntensityMapUv:rt&&x(T.specularIntensityMap.channel),transmissionMapUv:G&&x(T.transmissionMap.channel),thicknessMapUv:pe&&x(T.thicknessMap.channel),alphaMapUv:Pe&&x(T.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ee||Ue),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(be||Pe),fog:!!O,useFog:T.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:xe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&k.length>0,shadowMapType:t.shadowMap.type,toneMapping:st,decodeVideoTexture:be&&T.map.isVideoTexture===!0&&yt.getTransfer(T.map.colorSpace)===bt,decodeVideoTextureEmissive:Ee&&T.emissiveMap.isVideoTexture===!0&&yt.getTransfer(T.emissiveMap.colorSpace)===bt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===qt,flipSided:T.side===xn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ze&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&T.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function d(T){let E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(let k in T.defines)E.push(k),E.push(T.defines[k]);return T.isRawShaderMaterial===!1&&(v(E,T),_(E,T),E.push(t.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function v(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function _(T,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){let E=m[T.type],k;if(E){let z=Yi[E];k=$0.clone(z.uniforms)}else k=T.uniforms;return k}function M(T,E){let k;for(let z=0,U=u.length;z<U;z++){let O=u[z];if(O.cacheKey===E){k=O,++k.usedTimes;break}}return k===void 0&&(k=new wT(t,E,T,s),u.push(k)),k}function A(T){if(--T.usedTimes===0){let E=u.indexOf(T);u[E]=u[u.length-1],u.pop(),T.destroy()}}function w(T){l.remove(T)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:y,acquireProgram:M,releaseProgram:A,releaseShaderCache:w,programs:u,dispose:R}}function AT(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function CT(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function wg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Tg(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(f,p,h,m,x,g){let d=t[e];return d===void 0?(d={id:f.id,object:f,geometry:p,material:h,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},t[e]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=h,d.groupOrder=m,d.renderOrder=f.renderOrder,d.z=x,d.group=g),e++,d}function o(f,p,h,m,x,g){let d=a(f,p,h,m,x,g);h.transmission>0?i.push(d):h.transparent===!0?r.push(d):n.push(d)}function l(f,p,h,m,x,g){let d=a(f,p,h,m,x,g);h.transmission>0?i.unshift(d):h.transparent===!0?r.unshift(d):n.unshift(d)}function c(f,p){n.length>1&&n.sort(f||CT),i.length>1&&i.sort(p||wg),r.length>1&&r.sort(p||wg)}function u(){for(let f=e,p=t.length;f<p;f++){let h=t[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function bT(){let t=new WeakMap;function e(i,r){let s=t.get(i),a;return s===void 0?(a=new Tg,t.set(i,[a])):r>=s.length?(a=new Tg,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function RT(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new X,color:new it};break;case"SpotLight":n={position:new X,direction:new X,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new X,color:new it,distance:0,decay:0};break;case"HemisphereLight":n={direction:new X,skyColor:new it,groundColor:new it};break;case"RectAreaLight":n={color:new it,position:new X,halfWidth:new X,halfHeight:new X};break}return t[e.id]=n,n}}}function IT(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var PT=0;function kT(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function LT(t){let e=new RT,n=IT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);let r=new X,s=new Lt,a=new Lt;function o(c){let u=0,f=0,p=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let h=0,m=0,x=0,g=0,d=0,v=0,_=0,y=0,M=0,A=0,w=0;c.sort(kT);for(let T=0,E=c.length;T<E;T++){let k=c[T],z=k.color,U=k.intensity,O=k.distance,V=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=z.r*U,f+=z.g*U,p+=z.b*U;else if(k.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(k.sh.coefficients[H],U);w++}else if(k.isDirectionalLight){let H=e.get(k);if(H.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let L=k.shadow,N=n.get(k);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,i.directionalShadow[h]=N,i.directionalShadowMap[h]=V,i.directionalShadowMatrix[h]=k.shadow.matrix,v++}i.directional[h]=H,h++}else if(k.isSpotLight){let H=e.get(k);H.position.setFromMatrixPosition(k.matrixWorld),H.color.copy(z).multiplyScalar(U),H.distance=O,H.coneCos=Math.cos(k.angle),H.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),H.decay=k.decay,i.spot[x]=H;let L=k.shadow;if(k.map&&(i.spotLightMap[M]=k.map,M++,L.updateMatrices(k),k.castShadow&&A++),i.spotLightMatrix[x]=L.matrix,k.castShadow){let N=n.get(k);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,i.spotShadow[x]=N,i.spotShadowMap[x]=V,y++}x++}else if(k.isRectAreaLight){let H=e.get(k);H.color.copy(z).multiplyScalar(U),H.halfWidth.set(k.width*.5,0,0),H.halfHeight.set(0,k.height*.5,0),i.rectArea[g]=H,g++}else if(k.isPointLight){let H=e.get(k);if(H.color.copy(k.color).multiplyScalar(k.intensity),H.distance=k.distance,H.decay=k.decay,k.castShadow){let L=k.shadow,N=n.get(k);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,N.shadowCameraNear=L.camera.near,N.shadowCameraFar=L.camera.far,i.pointShadow[m]=N,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=k.shadow.matrix,_++}i.point[m]=H,m++}else if(k.isHemisphereLight){let H=e.get(k);H.skyColor.copy(k.color).multiplyScalar(U),H.groundColor.copy(k.groundColor).multiplyScalar(U),i.hemi[d]=H,d++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=p;let R=i.hash;(R.directionalLength!==h||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==d||R.numDirectionalShadows!==v||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==M||R.numLightProbes!==w)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+M-A,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=w,R.directionalLength=h,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=d,R.numDirectionalShadows=v,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=M,R.numLightProbes=w,i.version=PT++)}function l(c,u){let f=0,p=0,h=0,m=0,x=0,g=u.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let _=c[d];if(_.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),f++}else if(_.isSpotLight){let y=i.spot[h];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),h++}else if(_.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let y=i.point[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function Eg(t){let e=new LT(t),n=[],i=[];function r(u){c.camera=u,n.length=0,i.length=0}function s(u){n.push(u)}function a(u){i.push(u)}function o(){e.setup(n)}function l(u){e.setupView(n,u)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function DT(t){let e=new WeakMap;function n(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Eg(t),e.set(r,[o])):s>=a.length?(o=new Eg(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var zT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UT=`uniform sampler2D shadow_pass;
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
}`;function NT(t,e,n){let i=new sl,r=new $e,s=new $e,a=new Zt,o=new tu({depthPacking:N0}),l=new nu,c={},u=n.maxTextureSize,f={[Ri]:xn,[xn]:Ri,[qt]:qt},p=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:zT,fragmentShader:UT}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let m=new Vt;m.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ud;let d=this.type;this.render=function(A,w,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let T=t.getRenderTarget(),E=t.getActiveCubeFace(),k=t.getActiveMipmapLevel(),z=t.state;z.setBlending(Sr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let U=d!==Xi&&this.type===Xi,O=d===Xi&&this.type!==Xi;for(let V=0,H=A.length;V<H;V++){let L=A[V],N=L.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let Z=N.getFrameExtents();if(r.multiply(Z),s.copy(N.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Z.x),r.x=s.x*Z.x,N.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Z.y),r.y=s.y*Z.y,N.mapSize.y=s.y)),N.map===null||U===!0||O===!0){let te=this.type!==Xi?{minFilter:Hn,magFilter:Hn}:{};N.map!==null&&N.map.dispose(),N.map=new fi(r.x,r.y,te),N.map.texture.name=L.name+".shadowMap",N.camera.updateProjectionMatrix()}t.setRenderTarget(N.map),t.clear();let ae=N.getViewportCount();for(let te=0;te<ae;te++){let xe=N.getViewport(te);a.set(s.x*xe.x,s.y*xe.y,s.x*xe.z,s.y*xe.w),z.viewport(a),N.updateMatrices(L,te),i=N.getFrustum(),y(w,R,N.camera,L,this.type)}N.isPointLightShadow!==!0&&this.type===Xi&&v(N,R),N.needsUpdate=!1}d=this.type,g.needsUpdate=!1,t.setRenderTarget(T,E,k)};function v(A,w){let R=e.update(x);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new fi(r.x,r.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(w,null,R,p,x,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(w,null,R,h,x,null)}function _(A,w,R,T){let E=null,k=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(k!==void 0)E=k;else if(E=R.isPointLight===!0?l:o,t.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let z=E.uuid,U=w.uuid,O=c[z];O===void 0&&(O={},c[z]=O);let V=O[U];V===void 0&&(V=E.clone(),O[U]=V,w.addEventListener("dispose",M)),E=V}if(E.visible=w.visible,E.wireframe=w.wireframe,T===Xi?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:f[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let z=t.properties.get(E);z.light=R}return E}function y(A,w,R,T,E){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===Xi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let U=e.update(A),O=A.material;if(Array.isArray(O)){let V=U.groups;for(let H=0,L=V.length;H<L;H++){let N=V[H],Z=O[N.materialIndex];if(Z&&Z.visible){let ae=_(A,Z,T,E);A.onBeforeShadow(t,A,w,R,U,ae,N),t.renderBufferDirect(R,null,U,ae,A,N),A.onAfterShadow(t,A,w,R,U,ae,N)}}}else if(O.visible){let V=_(A,O,T,E);A.onBeforeShadow(t,A,w,R,U,V,null),t.renderBufferDirect(R,null,U,V,A,null),A.onAfterShadow(t,A,w,R,U,V,null)}}let z=A.children;for(let U=0,O=z.length;U<O;U++)y(z[U],w,R,T,E)}function M(A){A.target.removeEventListener("dispose",M);for(let R in c){let T=c[R],E=A.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}var FT={[du]:pu,[mu]:vu,[gu]:yu,[Is]:xu,[pu]:du,[vu]:mu,[yu]:gu,[xu]:Is};function OT(t,e){function n(){let G=!1,pe=new Zt,ye=null,Pe=new Zt(0,0,0,0);return{setMask:function(ue){ye!==ue&&!G&&(t.colorMask(ue,ue,ue,ue),ye=ue)},setLocked:function(ue){G=ue},setClear:function(ue,oe,ze,st,Ut){Ut===!0&&(ue*=st,oe*=st,ze*=st),pe.set(ue,oe,ze,st),Pe.equals(pe)===!1&&(t.clearColor(ue,oe,ze,st),Pe.copy(pe))},reset:function(){G=!1,ye=null,Pe.set(-1,0,0,0)}}}function i(){let G=!1,pe=!1,ye=null,Pe=null,ue=null;return{setReversed:function(oe){if(pe!==oe){let ze=e.get("EXT_clip_control");oe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),pe=oe;let st=ue;ue=null,this.setClear(st)}},getReversed:function(){return pe},setTest:function(oe){oe?F(t.DEPTH_TEST):se(t.DEPTH_TEST)},setMask:function(oe){ye!==oe&&!G&&(t.depthMask(oe),ye=oe)},setFunc:function(oe){if(pe&&(oe=FT[oe]),Pe!==oe){switch(oe){case du:t.depthFunc(t.NEVER);break;case pu:t.depthFunc(t.ALWAYS);break;case mu:t.depthFunc(t.LESS);break;case Is:t.depthFunc(t.LEQUAL);break;case gu:t.depthFunc(t.EQUAL);break;case xu:t.depthFunc(t.GEQUAL);break;case vu:t.depthFunc(t.GREATER);break;case yu:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Pe=oe}},setLocked:function(oe){G=oe},setClear:function(oe){ue!==oe&&(pe&&(oe=1-oe),t.clearDepth(oe),ue=oe)},reset:function(){G=!1,ye=null,Pe=null,ue=null,pe=!1}}}function r(){let G=!1,pe=null,ye=null,Pe=null,ue=null,oe=null,ze=null,st=null,Ut=null;return{setTest:function(At){G||(At?F(t.STENCIL_TEST):se(t.STENCIL_TEST))},setMask:function(At){pe!==At&&!G&&(t.stencilMask(At),pe=At)},setFunc:function(At,lr,Vi){(ye!==At||Pe!==lr||ue!==Vi)&&(t.stencilFunc(At,lr,Vi),ye=At,Pe=lr,ue=Vi)},setOp:function(At,lr,Vi){(oe!==At||ze!==lr||st!==Vi)&&(t.stencilOp(At,lr,Vi),oe=At,ze=lr,st=Vi)},setLocked:function(At){G=At},setClear:function(At){Ut!==At&&(t.clearStencil(At),Ut=At)},reset:function(){G=!1,pe=null,ye=null,Pe=null,ue=null,oe=null,ze=null,st=null,Ut=null}}}let s=new n,a=new i,o=new r,l=new WeakMap,c=new WeakMap,u={},f={},p=new WeakMap,h=[],m=null,x=!1,g=null,d=null,v=null,_=null,y=null,M=null,A=null,w=new it(0,0,0),R=0,T=!1,E=null,k=null,z=null,U=null,O=null,V=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,L=0,N=t.getParameter(t.VERSION);N.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(N)[1]),H=L>=1):N.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),H=L>=2);let Z=null,ae={},te=t.getParameter(t.SCISSOR_BOX),xe=t.getParameter(t.VIEWPORT),Ie=new Zt().fromArray(te),Oe=new Zt().fromArray(xe);function Q(G,pe,ye,Pe){let ue=new Uint8Array(4),oe=t.createTexture();t.bindTexture(G,oe),t.texParameteri(G,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(G,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ze=0;ze<ye;ze++)G===t.TEXTURE_3D||G===t.TEXTURE_2D_ARRAY?t.texImage3D(pe,0,t.RGBA,1,1,Pe,0,t.RGBA,t.UNSIGNED_BYTE,ue):t.texImage2D(pe+ze,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ue);return oe}let J={};J[t.TEXTURE_2D]=Q(t.TEXTURE_2D,t.TEXTURE_2D,1),J[t.TEXTURE_CUBE_MAP]=Q(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[t.TEXTURE_2D_ARRAY]=Q(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),J[t.TEXTURE_3D]=Q(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),F(t.DEPTH_TEST),a.setFunc(Is),Ae(!1),ee(cd),F(t.CULL_FACE),Ke(Sr);function F(G){u[G]!==!0&&(t.enable(G),u[G]=!0)}function se(G){u[G]!==!1&&(t.disable(G),u[G]=!1)}function me(G,pe){return f[G]!==pe?(t.bindFramebuffer(G,pe),f[G]=pe,G===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=pe),G===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=pe),!0):!1}function ve(G,pe){let ye=h,Pe=!1;if(G){ye=p.get(pe),ye===void 0&&(ye=[],p.set(pe,ye));let ue=G.textures;if(ye.length!==ue.length||ye[0]!==t.COLOR_ATTACHMENT0){for(let oe=0,ze=ue.length;oe<ze;oe++)ye[oe]=t.COLOR_ATTACHMENT0+oe;ye.length=ue.length,Pe=!0}}else ye[0]!==t.BACK&&(ye[0]=t.BACK,Pe=!0);Pe&&t.drawBuffers(ye)}function be(G){return m!==G?(t.useProgram(G),m=G,!0):!1}let Ze={[ts]:t.FUNC_ADD,[c0]:t.FUNC_SUBTRACT,[u0]:t.FUNC_REVERSE_SUBTRACT};Ze[h0]=t.MIN,Ze[f0]=t.MAX;let D={[d0]:t.ZERO,[p0]:t.ONE,[m0]:t.SRC_COLOR,[Bc]:t.SRC_ALPHA,[M0]:t.SRC_ALPHA_SATURATE,[y0]:t.DST_COLOR,[x0]:t.DST_ALPHA,[g0]:t.ONE_MINUS_SRC_COLOR,[Vc]:t.ONE_MINUS_SRC_ALPHA,[_0]:t.ONE_MINUS_DST_COLOR,[v0]:t.ONE_MINUS_DST_ALPHA,[S0]:t.CONSTANT_COLOR,[w0]:t.ONE_MINUS_CONSTANT_COLOR,[T0]:t.CONSTANT_ALPHA,[E0]:t.ONE_MINUS_CONSTANT_ALPHA};function Ke(G,pe,ye,Pe,ue,oe,ze,st,Ut,At){if(G===Sr){x===!0&&(se(t.BLEND),x=!1);return}if(x===!1&&(F(t.BLEND),x=!0),G!==l0){if(G!==g||At!==T){if((d!==ts||y!==ts)&&(t.blendEquation(t.FUNC_ADD),d=ts,y=ts),At)switch(G){case gr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ti:t.blendFunc(t.ONE,t.ONE);break;case hd:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case fd:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case gr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ti:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case hd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,_=null,M=null,A=null,w.set(0,0,0),R=0,g=G,T=At}return}ue=ue||pe,oe=oe||ye,ze=ze||Pe,(pe!==d||ue!==y)&&(t.blendEquationSeparate(Ze[pe],Ze[ue]),d=pe,y=ue),(ye!==v||Pe!==_||oe!==M||ze!==A)&&(t.blendFuncSeparate(D[ye],D[Pe],D[oe],D[ze]),v=ye,_=Pe,M=oe,A=ze),(st.equals(w)===!1||Ut!==R)&&(t.blendColor(st.r,st.g,st.b,Ut),w.copy(st),R=Ut),g=G,T=!1}function Ve(G,pe){G.side===qt?se(t.CULL_FACE):F(t.CULL_FACE);let ye=G.side===xn;pe&&(ye=!ye),Ae(ye),G.blending===gr&&G.transparent===!1?Ke(Sr):Ke(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);let Pe=G.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ee(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?F(t.SAMPLE_ALPHA_TO_COVERAGE):se(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(G){E!==G&&(G?t.frontFace(t.CW):t.frontFace(t.CCW),E=G)}function ee(G){G!==s0?(F(t.CULL_FACE),G!==k&&(G===cd?t.cullFace(t.BACK):G===a0?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):se(t.CULL_FACE),k=G}function gt(G){G!==z&&(H&&t.lineWidth(G),z=G)}function Ee(G,pe,ye){G?(F(t.POLYGON_OFFSET_FILL),(U!==pe||O!==ye)&&(t.polygonOffset(pe,ye),U=pe,O=ye)):se(t.POLYGON_OFFSET_FILL)}function Qe(G){G?F(t.SCISSOR_TEST):se(t.SCISSOR_TEST)}function Ht(G){G===void 0&&(G=t.TEXTURE0+V-1),Z!==G&&(t.activeTexture(G),Z=G)}function Ue(G,pe,ye){ye===void 0&&(Z===null?ye=t.TEXTURE0+V-1:ye=Z);let Pe=ae[ye];Pe===void 0&&(Pe={type:void 0,texture:void 0},ae[ye]=Pe),(Pe.type!==G||Pe.texture!==pe)&&(Z!==ye&&(t.activeTexture(ye),Z=ye),t.bindTexture(G,pe||J[G]),Pe.type=G,Pe.texture=pe)}function I(){let G=ae[Z];G!==void 0&&G.type!==void 0&&(t.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function C(){try{t.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(){try{t.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function re(){try{t.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(){try{t.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function q(){try{t.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ke(){try{t.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{t.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Le(){try{t.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ne(){try{t.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function he(){try{t.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Se(G){Ie.equals(G)===!1&&(t.scissor(G.x,G.y,G.z,G.w),Ie.copy(G))}function qe(G){Oe.equals(G)===!1&&(t.viewport(G.x,G.y,G.z,G.w),Oe.copy(G))}function Te(G,pe){let ye=c.get(pe);ye===void 0&&(ye=new WeakMap,c.set(pe,ye));let Pe=ye.get(G);Pe===void 0&&(Pe=t.getUniformBlockIndex(pe,G.name),ye.set(G,Pe))}function _e(G,pe){let Pe=c.get(pe).get(G);l.get(pe)!==Pe&&(t.uniformBlockBinding(pe,Pe,G.__bindingPointIndex),l.set(pe,Pe))}function rt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},Z=null,ae={},f={},p=new WeakMap,h=[],m=null,x=!1,g=null,d=null,v=null,_=null,y=null,M=null,A=null,w=new it(0,0,0),R=0,T=!1,E=null,k=null,z=null,U=null,O=null,Ie.set(0,0,t.canvas.width,t.canvas.height),Oe.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:F,disable:se,bindFramebuffer:me,drawBuffers:ve,useProgram:be,setBlending:Ke,setMaterial:Ve,setFlipSided:Ae,setCullFace:ee,setLineWidth:gt,setPolygonOffset:Ee,setScissorTest:Qe,activeTexture:Ht,bindTexture:Ue,unbindTexture:I,compressedTexImage2D:C,compressedTexImage3D:$,texImage2D:Ne,texImage3D:he,updateUBOMapping:Te,uniformBlockBinding:_e,texStorage2D:ge,texStorage3D:Le,texSubImage2D:re,texSubImage3D:le,compressedTexSubImage2D:q,compressedTexSubImage3D:ke,scissor:Se,viewport:qe,reset:rt}}function BT(t,e,n,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,u=new WeakMap,f,p=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,C){return h?new OffscreenCanvas(I,C):$o("canvas")}function x(I,C,$){let re=1,le=Ue(I);if((le.width>$||le.height>$)&&(re=$/Math.max(le.width,le.height)),re<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let q=Math.floor(re*le.width),ke=Math.floor(re*le.height);f===void 0&&(f=m(q,ke));let ge=C?m(q,ke):f;return ge.width=q,ge.height=ke,ge.getContext("2d").drawImage(I,0,0,q,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+q+"x"+ke+")."),ge}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),I;return I}function g(I){return I.generateMipmaps}function d(I){t.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?t.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(I,C,$,re,le=!1){if(I!==null){if(t[I]!==void 0)return t[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let q=C;if(C===t.RED&&($===t.FLOAT&&(q=t.R32F),$===t.HALF_FLOAT&&(q=t.R16F),$===t.UNSIGNED_BYTE&&(q=t.R8)),C===t.RED_INTEGER&&($===t.UNSIGNED_BYTE&&(q=t.R8UI),$===t.UNSIGNED_SHORT&&(q=t.R16UI),$===t.UNSIGNED_INT&&(q=t.R32UI),$===t.BYTE&&(q=t.R8I),$===t.SHORT&&(q=t.R16I),$===t.INT&&(q=t.R32I)),C===t.RG&&($===t.FLOAT&&(q=t.RG32F),$===t.HALF_FLOAT&&(q=t.RG16F),$===t.UNSIGNED_BYTE&&(q=t.RG8)),C===t.RG_INTEGER&&($===t.UNSIGNED_BYTE&&(q=t.RG8UI),$===t.UNSIGNED_SHORT&&(q=t.RG16UI),$===t.UNSIGNED_INT&&(q=t.RG32UI),$===t.BYTE&&(q=t.RG8I),$===t.SHORT&&(q=t.RG16I),$===t.INT&&(q=t.RG32I)),C===t.RGB_INTEGER&&($===t.UNSIGNED_BYTE&&(q=t.RGB8UI),$===t.UNSIGNED_SHORT&&(q=t.RGB16UI),$===t.UNSIGNED_INT&&(q=t.RGB32UI),$===t.BYTE&&(q=t.RGB8I),$===t.SHORT&&(q=t.RGB16I),$===t.INT&&(q=t.RGB32I)),C===t.RGBA_INTEGER&&($===t.UNSIGNED_BYTE&&(q=t.RGBA8UI),$===t.UNSIGNED_SHORT&&(q=t.RGBA16UI),$===t.UNSIGNED_INT&&(q=t.RGBA32UI),$===t.BYTE&&(q=t.RGBA8I),$===t.SHORT&&(q=t.RGBA16I),$===t.INT&&(q=t.RGBA32I)),C===t.RGB&&($===t.UNSIGNED_INT_5_9_9_9_REV&&(q=t.RGB9_E5),$===t.UNSIGNED_INT_10F_11F_11F_REV&&(q=t.R11F_G11F_B10F)),C===t.RGBA){let ke=le?Zo:yt.getTransfer(re);$===t.FLOAT&&(q=t.RGBA32F),$===t.HALF_FLOAT&&(q=t.RGBA16F),$===t.UNSIGNED_BYTE&&(q=ke===bt?t.SRGB8_ALPHA8:t.RGBA8),$===t.UNSIGNED_SHORT_4_4_4_4&&(q=t.RGBA4),$===t.UNSIGNED_SHORT_5_5_5_1&&(q=t.RGB5_A1)}return(q===t.R16F||q===t.R32F||q===t.RG16F||q===t.RG32F||q===t.RGBA16F||q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function y(I,C){let $;return I?C===null||C===os||C===Ya?$=t.DEPTH24_STENCIL8:C===Pi?$=t.DEPTH32F_STENCIL8:C===Xa&&($=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===os||C===Ya?$=t.DEPTH_COMPONENT24:C===Pi?$=t.DEPTH_COMPONENT32F:C===Xa&&($=t.DEPTH_COMPONENT16),$}function M(I,C){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Hn&&I.minFilter!==Ii?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function A(I){let C=I.target;C.removeEventListener("dispose",A),R(C),C.isVideoTexture&&u.delete(C)}function w(I){let C=I.target;C.removeEventListener("dispose",w),E(C)}function R(I){let C=i.get(I);if(C.__webglInit===void 0)return;let $=I.source,re=p.get($);if(re){let le=re[C.__cacheKey];le.usedTimes--,le.usedTimes===0&&T(I),Object.keys(re).length===0&&p.delete($)}i.remove(I)}function T(I){let C=i.get(I);t.deleteTexture(C.__webglTexture);let $=I.source,re=p.get($);delete re[C.__cacheKey],a.memory.textures--}function E(I){let C=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(C.__webglFramebuffer[re]))for(let le=0;le<C.__webglFramebuffer[re].length;le++)t.deleteFramebuffer(C.__webglFramebuffer[re][le]);else t.deleteFramebuffer(C.__webglFramebuffer[re]);C.__webglDepthbuffer&&t.deleteRenderbuffer(C.__webglDepthbuffer[re])}else{if(Array.isArray(C.__webglFramebuffer))for(let re=0;re<C.__webglFramebuffer.length;re++)t.deleteFramebuffer(C.__webglFramebuffer[re]);else t.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&t.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&t.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let re=0;re<C.__webglColorRenderbuffer.length;re++)C.__webglColorRenderbuffer[re]&&t.deleteRenderbuffer(C.__webglColorRenderbuffer[re]);C.__webglDepthRenderbuffer&&t.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let $=I.textures;for(let re=0,le=$.length;re<le;re++){let q=i.get($[re]);q.__webglTexture&&(t.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove($[re])}i.remove(I)}let k=0;function z(){k=0}function U(){let I=k;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),k+=1,I}function O(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function V(I,C){let $=i.get(I);if(I.isVideoTexture&&Qe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&$.__version!==I.version){let re=I.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J($,I,C);return}}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,$.__webglTexture,t.TEXTURE0+C)}function H(I,C){let $=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){J($,I,C);return}n.bindTexture(t.TEXTURE_2D_ARRAY,$.__webglTexture,t.TEXTURE0+C)}function L(I,C){let $=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){J($,I,C);return}n.bindTexture(t.TEXTURE_3D,$.__webglTexture,t.TEXTURE0+C)}function N(I,C){let $=i.get(I);if(I.version>0&&$.__version!==I.version){F($,I,C);return}n.bindTexture(t.TEXTURE_CUBE_MAP,$.__webglTexture,t.TEXTURE0+C)}let Z={[Hc]:t.REPEAT,[Qr]:t.CLAMP_TO_EDGE,[Gc]:t.MIRRORED_REPEAT},ae={[Hn]:t.NEAREST,[z0]:t.NEAREST_MIPMAP_NEAREST,[xl]:t.NEAREST_MIPMAP_LINEAR,[Ii]:t.LINEAR,[Su]:t.LINEAR_MIPMAP_NEAREST,[as]:t.LINEAR_MIPMAP_LINEAR},te={[B0]:t.NEVER,[q0]:t.ALWAYS,[V0]:t.LESS,[Sd]:t.LEQUAL,[H0]:t.EQUAL,[X0]:t.GEQUAL,[G0]:t.GREATER,[W0]:t.NOTEQUAL};function xe(I,C){if(C.type===Pi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Ii||C.magFilter===Su||C.magFilter===xl||C.magFilter===as||C.minFilter===Ii||C.minFilter===Su||C.minFilter===xl||C.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(I,t.TEXTURE_WRAP_S,Z[C.wrapS]),t.texParameteri(I,t.TEXTURE_WRAP_T,Z[C.wrapT]),(I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)&&t.texParameteri(I,t.TEXTURE_WRAP_R,Z[C.wrapR]),t.texParameteri(I,t.TEXTURE_MAG_FILTER,ae[C.magFilter]),t.texParameteri(I,t.TEXTURE_MIN_FILTER,ae[C.minFilter]),C.compareFunction&&(t.texParameteri(I,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(I,t.TEXTURE_COMPARE_FUNC,te[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Hn||C.minFilter!==xl&&C.minFilter!==as||C.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");t.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Ie(I,C){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",A));let re=C.source,le=p.get(re);le===void 0&&(le={},p.set(re,le));let q=O(C);if(q!==I.__cacheKey){le[q]===void 0&&(le[q]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,$=!0),le[q].usedTimes++;let ke=le[I.__cacheKey];ke!==void 0&&(le[I.__cacheKey].usedTimes--,ke.usedTimes===0&&T(C)),I.__cacheKey=q,I.__webglTexture=le[q].texture}return $}function Oe(I,C,$){return Math.floor(Math.floor(I/$)/C)}function Q(I,C,$,re){let q=I.updateRanges;if(q.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,C.width,C.height,$,re,C.data);else{q.sort((he,Se)=>he.start-Se.start);let ke=0;for(let he=1;he<q.length;he++){let Se=q[ke],qe=q[he],Te=Se.start+Se.count,_e=Oe(qe.start,C.width,4),rt=Oe(Se.start,C.width,4);qe.start<=Te+1&&_e===rt&&Oe(qe.start+qe.count-1,C.width,4)===_e?Se.count=Math.max(Se.count,qe.start+qe.count-Se.start):(++ke,q[ke]=qe)}q.length=ke+1;let ge=t.getParameter(t.UNPACK_ROW_LENGTH),Le=t.getParameter(t.UNPACK_SKIP_PIXELS),Ne=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,C.width);for(let he=0,Se=q.length;he<Se;he++){let qe=q[he],Te=Math.floor(qe.start/4),_e=Math.ceil(qe.count/4),rt=Te%C.width,G=Math.floor(Te/C.width),pe=_e,ye=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,rt),t.pixelStorei(t.UNPACK_SKIP_ROWS,G),n.texSubImage2D(t.TEXTURE_2D,0,rt,G,pe,ye,$,re,C.data)}I.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,ge),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(t.UNPACK_SKIP_ROWS,Ne)}}function J(I,C,$){let re=t.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(re=t.TEXTURE_2D_ARRAY),C.isData3DTexture&&(re=t.TEXTURE_3D);let le=Ie(I,C),q=C.source;n.bindTexture(re,I.__webglTexture,t.TEXTURE0+$);let ke=i.get(q);if(q.version!==ke.__version||le===!0){n.activeTexture(t.TEXTURE0+$);let ge=yt.getPrimaries(yt.workingColorSpace),Le=C.colorSpace===Tr?null:yt.getPrimaries(C.colorSpace),Ne=C.colorSpace===Tr||ge===Le?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let he=x(C.image,!1,r.maxTextureSize);he=Ht(C,he);let Se=s.convert(C.format,C.colorSpace),qe=s.convert(C.type),Te=_(C.internalFormat,Se,qe,C.colorSpace,C.isVideoTexture);xe(re,C);let _e,rt=C.mipmaps,G=C.isVideoTexture!==!0,pe=ke.__version===void 0||le===!0,ye=q.dataReady,Pe=M(C,he);if(C.isDepthTexture)Te=y(C.format===Za,C.type),pe&&(G?n.texStorage2D(t.TEXTURE_2D,1,Te,he.width,he.height):n.texImage2D(t.TEXTURE_2D,0,Te,he.width,he.height,0,Se,qe,null));else if(C.isDataTexture)if(rt.length>0){G&&pe&&n.texStorage2D(t.TEXTURE_2D,Pe,Te,rt[0].width,rt[0].height);for(let ue=0,oe=rt.length;ue<oe;ue++)_e=rt[ue],G?ye&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,_e.width,_e.height,Se,qe,_e.data):n.texImage2D(t.TEXTURE_2D,ue,Te,_e.width,_e.height,0,Se,qe,_e.data);C.generateMipmaps=!1}else G?(pe&&n.texStorage2D(t.TEXTURE_2D,Pe,Te,he.width,he.height),ye&&Q(C,he,Se,qe)):n.texImage2D(t.TEXTURE_2D,0,Te,he.width,he.height,0,Se,qe,he.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){G&&pe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Pe,Te,rt[0].width,rt[0].height,he.depth);for(let ue=0,oe=rt.length;ue<oe;ue++)if(_e=rt[ue],C.format!==mi)if(Se!==null)if(G){if(ye)if(C.layerUpdates.size>0){let ze=Rd(_e.width,_e.height,C.format,C.type);for(let st of C.layerUpdates){let Ut=_e.data.subarray(st*ze/_e.data.BYTES_PER_ELEMENT,(st+1)*ze/_e.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,st,_e.width,_e.height,1,Se,Ut)}C.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,_e.width,_e.height,he.depth,Se,_e.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ue,Te,_e.width,_e.height,he.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?ye&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,_e.width,_e.height,he.depth,Se,qe,_e.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ue,Te,_e.width,_e.height,he.depth,0,Se,qe,_e.data)}else{G&&pe&&n.texStorage2D(t.TEXTURE_2D,Pe,Te,rt[0].width,rt[0].height);for(let ue=0,oe=rt.length;ue<oe;ue++)_e=rt[ue],C.format!==mi?Se!==null?G?ye&&n.compressedTexSubImage2D(t.TEXTURE_2D,ue,0,0,_e.width,_e.height,Se,_e.data):n.compressedTexImage2D(t.TEXTURE_2D,ue,Te,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?ye&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,_e.width,_e.height,Se,qe,_e.data):n.texImage2D(t.TEXTURE_2D,ue,Te,_e.width,_e.height,0,Se,qe,_e.data)}else if(C.isDataArrayTexture)if(G){if(pe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Pe,Te,he.width,he.height,he.depth),ye)if(C.layerUpdates.size>0){let ue=Rd(he.width,he.height,C.format,C.type);for(let oe of C.layerUpdates){let ze=he.data.subarray(oe*ue/he.data.BYTES_PER_ELEMENT,(oe+1)*ue/he.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,oe,he.width,he.height,1,Se,qe,ze)}C.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Se,qe,he.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Te,he.width,he.height,he.depth,0,Se,qe,he.data);else if(C.isData3DTexture)G?(pe&&n.texStorage3D(t.TEXTURE_3D,Pe,Te,he.width,he.height,he.depth),ye&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Se,qe,he.data)):n.texImage3D(t.TEXTURE_3D,0,Te,he.width,he.height,he.depth,0,Se,qe,he.data);else if(C.isFramebufferTexture){if(pe)if(G)n.texStorage2D(t.TEXTURE_2D,Pe,Te,he.width,he.height);else{let ue=he.width,oe=he.height;for(let ze=0;ze<Pe;ze++)n.texImage2D(t.TEXTURE_2D,ze,Te,ue,oe,0,Se,qe,null),ue>>=1,oe>>=1}}else if(rt.length>0){if(G&&pe){let ue=Ue(rt[0]);n.texStorage2D(t.TEXTURE_2D,Pe,Te,ue.width,ue.height)}for(let ue=0,oe=rt.length;ue<oe;ue++)_e=rt[ue],G?ye&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,Se,qe,_e):n.texImage2D(t.TEXTURE_2D,ue,Te,Se,qe,_e);C.generateMipmaps=!1}else if(G){if(pe){let ue=Ue(he);n.texStorage2D(t.TEXTURE_2D,Pe,Te,ue.width,ue.height)}ye&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Se,qe,he)}else n.texImage2D(t.TEXTURE_2D,0,Te,Se,qe,he);g(C)&&d(re),ke.__version=q.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function F(I,C,$){if(C.image.length!==6)return;let re=Ie(I,C),le=C.source;n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+$);let q=i.get(le);if(le.version!==q.__version||re===!0){n.activeTexture(t.TEXTURE0+$);let ke=yt.getPrimaries(yt.workingColorSpace),ge=C.colorSpace===Tr?null:yt.getPrimaries(C.colorSpace),Le=C.colorSpace===Tr||ke===ge?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Ne=C.isCompressedTexture||C.image[0].isCompressedTexture,he=C.image[0]&&C.image[0].isDataTexture,Se=[];for(let oe=0;oe<6;oe++)!Ne&&!he?Se[oe]=x(C.image[oe],!0,r.maxCubemapSize):Se[oe]=he?C.image[oe].image:C.image[oe],Se[oe]=Ht(C,Se[oe]);let qe=Se[0],Te=s.convert(C.format,C.colorSpace),_e=s.convert(C.type),rt=_(C.internalFormat,Te,_e,C.colorSpace),G=C.isVideoTexture!==!0,pe=q.__version===void 0||re===!0,ye=le.dataReady,Pe=M(C,qe);xe(t.TEXTURE_CUBE_MAP,C);let ue;if(Ne){G&&pe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Pe,rt,qe.width,qe.height);for(let oe=0;oe<6;oe++){ue=Se[oe].mipmaps;for(let ze=0;ze<ue.length;ze++){let st=ue[ze];C.format!==mi?Te!==null?G?ye&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ze,0,0,st.width,st.height,Te,st.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ze,rt,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ze,0,0,st.width,st.height,Te,_e,st.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ze,rt,st.width,st.height,0,Te,_e,st.data)}}}else{if(ue=C.mipmaps,G&&pe){ue.length>0&&Pe++;let oe=Ue(Se[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Pe,rt,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(he){G?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Se[oe].width,Se[oe].height,Te,_e,Se[oe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,rt,Se[oe].width,Se[oe].height,0,Te,_e,Se[oe].data);for(let ze=0;ze<ue.length;ze++){let Ut=ue[ze].image[oe].image;G?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ze+1,0,0,Ut.width,Ut.height,Te,_e,Ut.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ze+1,rt,Ut.width,Ut.height,0,Te,_e,Ut.data)}}else{G?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Te,_e,Se[oe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,rt,Te,_e,Se[oe]);for(let ze=0;ze<ue.length;ze++){let st=ue[ze];G?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ze+1,0,0,Te,_e,st.image[oe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ze+1,rt,Te,_e,st.image[oe])}}}g(C)&&d(t.TEXTURE_CUBE_MAP),q.__version=le.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function se(I,C,$,re,le,q){let ke=s.convert($.format,$.colorSpace),ge=s.convert($.type),Le=_($.internalFormat,ke,ge,$.colorSpace),Ne=i.get(C),he=i.get($);if(he.__renderTarget=C,!Ne.__hasExternalTextures){let Se=Math.max(1,C.width>>q),qe=Math.max(1,C.height>>q);le===t.TEXTURE_3D||le===t.TEXTURE_2D_ARRAY?n.texImage3D(le,q,Le,Se,qe,C.depth,0,ke,ge,null):n.texImage2D(le,q,Le,Se,qe,0,ke,ge,null)}n.bindFramebuffer(t.FRAMEBUFFER,I),Ee(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,le,he.__webglTexture,0,gt(C)):(le===t.TEXTURE_2D||le>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,re,le,he.__webglTexture,q),n.bindFramebuffer(t.FRAMEBUFFER,null)}function me(I,C,$){if(t.bindRenderbuffer(t.RENDERBUFFER,I),C.depthBuffer){let re=C.depthTexture,le=re&&re.isDepthTexture?re.type:null,q=y(C.stencilBuffer,le),ke=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=gt(C);Ee(C)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ge,q,C.width,C.height):$?t.renderbufferStorageMultisample(t.RENDERBUFFER,ge,q,C.width,C.height):t.renderbufferStorage(t.RENDERBUFFER,q,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ke,t.RENDERBUFFER,I)}else{let re=C.textures;for(let le=0;le<re.length;le++){let q=re[le],ke=s.convert(q.format,q.colorSpace),ge=s.convert(q.type),Le=_(q.internalFormat,ke,ge,q.colorSpace),Ne=gt(C);$&&Ee(C)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ne,Le,C.width,C.height):Ee(C)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ne,Le,C.width,C.height):t.renderbufferStorage(t.RENDERBUFFER,Le,C.width,C.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ve(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=i.get(C.depthTexture);re.__renderTarget=C,(!re.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),V(C.depthTexture,0);let le=re.__webglTexture,q=gt(C);if(C.depthTexture.format===Ua)Ee(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,le,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,le,0);else if(C.depthTexture.format===Za)Ee(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,le,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function be(I){let C=i.get(I),$=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){let re=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),re){let le=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,re.removeEventListener("dispose",le)};re.addEventListener("dispose",le),C.__depthDisposeCallback=le}C.__boundDepthTexture=re}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let re=I.texture.mipmaps;re&&re.length>0?ve(C.__webglFramebuffer[0],I):ve(C.__webglFramebuffer,I)}else if($){C.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer[re]),C.__webglDepthbuffer[re]===void 0)C.__webglDepthbuffer[re]=t.createRenderbuffer(),me(C.__webglDepthbuffer[re],I,!1);else{let le=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=C.__webglDepthbuffer[re];t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,q)}}else{let re=I.texture.mipmaps;if(re&&re.length>0?n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=t.createRenderbuffer(),me(C.__webglDepthbuffer,I,!1);else{let le=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=C.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,q)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ze(I,C,$){let re=i.get(I);C!==void 0&&se(re.__webglFramebuffer,I,I.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),$!==void 0&&be(I)}function D(I){let C=I.texture,$=i.get(I),re=i.get(C);I.addEventListener("dispose",w);let le=I.textures,q=I.isWebGLCubeRenderTarget===!0,ke=le.length>1;if(ke||(re.__webglTexture===void 0&&(re.__webglTexture=t.createTexture()),re.__version=C.version,a.memory.textures++),q){$.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer[ge]=[];for(let Le=0;Le<C.mipmaps.length;Le++)$.__webglFramebuffer[ge][Le]=t.createFramebuffer()}else $.__webglFramebuffer[ge]=t.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer=[];for(let ge=0;ge<C.mipmaps.length;ge++)$.__webglFramebuffer[ge]=t.createFramebuffer()}else $.__webglFramebuffer=t.createFramebuffer();if(ke)for(let ge=0,Le=le.length;ge<Le;ge++){let Ne=i.get(le[ge]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=t.createTexture(),a.memory.textures++)}if(I.samples>0&&Ee(I)===!1){$.__webglMultisampledFramebuffer=t.createFramebuffer(),$.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ge=0;ge<le.length;ge++){let Le=le[ge];$.__webglColorRenderbuffer[ge]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,$.__webglColorRenderbuffer[ge]);let Ne=s.convert(Le.format,Le.colorSpace),he=s.convert(Le.type),Se=_(Le.internalFormat,Ne,he,Le.colorSpace,I.isXRRenderTarget===!0),qe=gt(I);t.renderbufferStorageMultisample(t.RENDERBUFFER,qe,Se,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,$.__webglColorRenderbuffer[ge])}t.bindRenderbuffer(t.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=t.createRenderbuffer(),me($.__webglDepthRenderbuffer,I,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(q){n.bindTexture(t.TEXTURE_CUBE_MAP,re.__webglTexture),xe(t.TEXTURE_CUBE_MAP,C);for(let ge=0;ge<6;ge++)if(C.mipmaps&&C.mipmaps.length>0)for(let Le=0;Le<C.mipmaps.length;Le++)se($.__webglFramebuffer[ge][Le],I,C,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Le);else se($.__webglFramebuffer[ge],I,C,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);g(C)&&d(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ke){for(let ge=0,Le=le.length;ge<Le;ge++){let Ne=le[ge],he=i.get(Ne),Se=t.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Se=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Se,he.__webglTexture),xe(Se,Ne),se($.__webglFramebuffer,I,Ne,t.COLOR_ATTACHMENT0+ge,Se,0),g(Ne)&&d(Se)}n.unbindTexture()}else{let ge=t.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ge=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ge,re.__webglTexture),xe(ge,C),C.mipmaps&&C.mipmaps.length>0)for(let Le=0;Le<C.mipmaps.length;Le++)se($.__webglFramebuffer[Le],I,C,t.COLOR_ATTACHMENT0,ge,Le);else se($.__webglFramebuffer,I,C,t.COLOR_ATTACHMENT0,ge,0);g(C)&&d(ge),n.unbindTexture()}I.depthBuffer&&be(I)}function Ke(I){let C=I.textures;for(let $=0,re=C.length;$<re;$++){let le=C[$];if(g(le)){let q=v(I),ke=i.get(le).__webglTexture;n.bindTexture(q,ke),d(q),n.unbindTexture()}}}let Ve=[],Ae=[];function ee(I){if(I.samples>0){if(Ee(I)===!1){let C=I.textures,$=I.width,re=I.height,le=t.COLOR_BUFFER_BIT,q=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ke=i.get(I),ge=C.length>1;if(ge)for(let Ne=0;Ne<C.length;Ne++)n.bindFramebuffer(t.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ne,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ke.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ne,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);let Le=I.texture.mipmaps;Le&&Le.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Ne=0;Ne<C.length;Ne++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(le|=t.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(le|=t.STENCIL_BUFFER_BIT)),ge){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ke.__webglColorRenderbuffer[Ne]);let he=i.get(C[Ne]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,he,0)}t.blitFramebuffer(0,0,$,re,0,0,$,re,le,t.NEAREST),l===!0&&(Ve.length=0,Ae.length=0,Ve.push(t.COLOR_ATTACHMENT0+Ne),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ve.push(q),Ae.push(q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ae)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ve))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ge)for(let Ne=0;Ne<C.length;Ne++){n.bindFramebuffer(t.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ne,t.RENDERBUFFER,ke.__webglColorRenderbuffer[Ne]);let he=i.get(C[Ne]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ke.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ne,t.TEXTURE_2D,he,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let C=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[C])}}}function gt(I){return Math.min(r.maxSamples,I.samples)}function Ee(I){let C=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Qe(I){let C=a.render.frame;u.get(I)!==C&&(u.set(I,C),I.update())}function Ht(I,C){let $=I.colorSpace,re=I.format,le=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==Ps&&$!==Tr&&(yt.getTransfer($)===bt?(re!==mi||le!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),C}function Ue(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=z,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=L,this.setTextureCube=N,this.rebindTextures=Ze,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Ee}function VT(t,e){function n(i,r=Tr){let s,a=yt.getTransfer(r);if(i===qi)return t.UNSIGNED_BYTE;if(i===Tu)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Eu)return t.UNSIGNED_SHORT_5_5_5_1;if(i===xd)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===vd)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===md)return t.BYTE;if(i===gd)return t.SHORT;if(i===Xa)return t.UNSIGNED_SHORT;if(i===wu)return t.INT;if(i===os)return t.UNSIGNED_INT;if(i===Pi)return t.FLOAT;if(i===qa)return t.HALF_FLOAT;if(i===yd)return t.ALPHA;if(i===_d)return t.RGB;if(i===mi)return t.RGBA;if(i===Ua)return t.DEPTH_COMPONENT;if(i===Za)return t.DEPTH_STENCIL;if(i===Au)return t.RED;if(i===Cu)return t.RED_INTEGER;if(i===Md)return t.RG;if(i===bu)return t.RG_INTEGER;if(i===Ru)return t.RGBA_INTEGER;if(i===vl||i===yl||i===_l||i===Ml)if(a===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===vl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_l)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===vl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_l)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ml)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Iu||i===Pu||i===ku||i===Lu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Iu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ku)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Du||i===zu||i===Uu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Du||i===zu)return a===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Uu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nu||i===Fu||i===Ou||i===Bu||i===Vu||i===Hu||i===Gu||i===Wu||i===Xu||i===qu||i===Yu||i===Zu||i===Ju||i===$u)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Nu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ou)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ju)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$u)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ju||i===Ku||i===Qu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ju)return a===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ku)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===eh||i===th||i===nh||i===ih)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===eh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===th)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ih)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ya?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var HT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GT=`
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

}`,Hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new ol(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new gn({vertexShader:HT,fragmentShader:GT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Qt(new Qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gd=class extends xr{constructor(e,n){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,p=null,h=null,m=null,x=typeof XRWebGLBinding<"u",g=new Hd,d={},v=n.getContextAttributes(),_=null,y=null,M=[],A=[],w=new $e,R=null,T=new ln;T.viewport=new Zt;let E=new ln;E.viewport=new Zt;let k=[T,E],z=new fu,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let F=M[J];return F===void 0&&(F=new Va,M[J]=F),F.getTargetRaySpace()},this.getControllerGrip=function(J){let F=M[J];return F===void 0&&(F=new Va,M[J]=F),F.getGripSpace()},this.getHand=function(J){let F=M[J];return F===void 0&&(F=new Va,M[J]=F),F.getHandSpace()};function V(J){let F=A.indexOf(J.inputSource);if(F===-1)return;let se=M[F];se!==void 0&&(se.update(J.inputSource,J.frame,c||a),se.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",L);for(let J=0;J<M.length;J++){let F=A[J];F!==null&&(A[J]=null,M[J].disconnect(F))}U=null,O=null,g.reset();for(let J in d)delete d[J];e.setRenderTarget(_),h=null,p=null,f=null,r=null,y=null,Q.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",H),r.addEventListener("inputsourceschange",L),v.xrCompatible!==!0&&await n.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,me=null,ve=null;v.depth&&(ve=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,se=v.stencil?Za:Ua,me=v.stencil?Ya:os);let be={colorFormat:n.RGBA8,depthFormat:ve,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(be),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new fi(p.textureWidth,p.textureHeight,{format:mi,type:qi,depthTexture:new al(p.textureWidth,p.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,n,se),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new fi(h.framebufferWidth,h.framebufferHeight,{format:mi,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Q.setContext(r),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function L(J){for(let F=0;F<J.removed.length;F++){let se=J.removed[F],me=A.indexOf(se);me>=0&&(A[me]=null,M[me].disconnect(se))}for(let F=0;F<J.added.length;F++){let se=J.added[F],me=A.indexOf(se);if(me===-1){for(let be=0;be<M.length;be++)if(be>=A.length){A.push(se),me=be;break}else if(A[be]===null){A[be]=se,me=be;break}if(me===-1)break}let ve=M[me];ve&&ve.connect(se)}}let N=new X,Z=new X;function ae(J,F,se){N.setFromMatrixPosition(F.matrixWorld),Z.setFromMatrixPosition(se.matrixWorld);let me=N.distanceTo(Z),ve=F.projectionMatrix.elements,be=se.projectionMatrix.elements,Ze=ve[14]/(ve[10]-1),D=ve[14]/(ve[10]+1),Ke=(ve[9]+1)/ve[5],Ve=(ve[9]-1)/ve[5],Ae=(ve[8]-1)/ve[0],ee=(be[8]+1)/be[0],gt=Ze*Ae,Ee=Ze*ee,Qe=me/(-Ae+ee),Ht=Qe*-Ae;if(F.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ht),J.translateZ(Qe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ve[10]===-1)J.projectionMatrix.copy(F.projectionMatrix),J.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let Ue=Ze+Qe,I=D+Qe,C=gt-Ht,$=Ee+(me-Ht),re=Ke*D/I*Ue,le=Ve*D/I*Ue;J.projectionMatrix.makePerspective(C,$,re,le,Ue,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function te(J,F){F===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(F.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let F=J.near,se=J.far;g.texture!==null&&(g.depthNear>0&&(F=g.depthNear),g.depthFar>0&&(se=g.depthFar)),z.near=E.near=T.near=F,z.far=E.far=T.far=se,(U!==z.near||O!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),U=z.near,O=z.far),z.layers.mask=J.layers.mask|6,T.layers.mask=z.layers.mask&3,E.layers.mask=z.layers.mask&5;let me=J.parent,ve=z.cameras;te(z,me);for(let be=0;be<ve.length;be++)te(ve[be],me);ve.length===2?ae(z,T,E):z.projectionMatrix.copy(T.projectionMatrix),xe(J,z,me)};function xe(J,F,se){se===null?J.matrix.copy(F.matrixWorld):(J.matrix.copy(se.matrixWorld),J.matrix.invert(),J.matrix.multiply(F.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(F.projectionMatrix),J.projectionMatrixInverse.copy(F.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=qc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(p===null&&h===null))return l},this.setFoveation=function(J){l=J,p!==null&&(p.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(J){return d[J]};let Ie=null;function Oe(J,F){if(u=F.getViewerPose(c||a),m=F,u!==null){let se=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let me=!1;se.length!==z.cameras.length&&(z.cameras.length=0,me=!0);for(let D=0;D<se.length;D++){let Ke=se[D],Ve=null;if(h!==null)Ve=h.getViewport(Ke);else{let ee=f.getViewSubImage(p,Ke);Ve=ee.viewport,D===0&&(e.setRenderTargetTextures(y,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(y))}let Ae=k[D];Ae===void 0&&(Ae=new ln,Ae.layers.enable(D),Ae.viewport=new Zt,k[D]=Ae),Ae.matrix.fromArray(Ke.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Ke.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),D===0&&(z.matrix.copy(Ae.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),me===!0&&z.cameras.push(Ae)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let D=f.getDepthInformation(se[0]);D&&D.isValid&&D.texture&&g.init(D,r.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let D=0;D<se.length;D++){let Ke=se[D].camera;if(Ke){let Ve=d[Ke];Ve||(Ve=new ol,d[Ke]=Ve);let Ae=f.getCameraImage(Ke);Ve.sourceTexture=Ae}}}}for(let se=0;se<M.length;se++){let me=A[se],ve=M[se];me!==null&&ve!==void 0&&ve.update(me,F,c||a)}Ie&&Ie(J,F),F.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:F}),m=null}let Q=new Ag;Q.setAnimationLoop(Oe),this.setAnimationLoop=function(J){Ie=J},this.dispose=function(){}}},Bs=new Wi,WT=new Lt;function XT(t,e){function n(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Ed(t)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,v,_,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(g,d):d.isMeshToonMaterial?(s(g,d),f(g,d)):d.isMeshPhongMaterial?(s(g,d),u(g,d)):d.isMeshStandardMaterial?(s(g,d),p(g,d),d.isMeshPhysicalMaterial&&h(g,d,y)):d.isMeshMatcapMaterial?(s(g,d),m(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),x(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,v,_):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,n(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,n(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===xn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,n(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===xn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,n(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,n(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let v=e.get(d),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,Bs.copy(y),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),g.envMapRotation.value.setFromMatrix4(WT.makeRotationFromEuler(Bs)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,n(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,v,_){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=_*.5,d.map&&(g.map.value=d.map,n(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,n(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function p(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function h(g,d,v){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===xn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){let v=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function qT(t,e,n,i){let r={},s={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function c(v,_){let y=r[v.id];y===void 0&&(m(v),y=u(v),r[v.id]=y,v.addEventListener("dispose",g));let M=_.program;i.updateUBOMapping(v,M);let A=e.render.frame;s[v.id]!==A&&(p(v),s[v.id]=A)}function u(v){let _=f();v.__bindingPointIndex=_;let y=t.createBuffer(),M=v.__size,A=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,M,A),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,y),y}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let _=r[v.id],y=v.uniforms,M=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let A=0,w=y.length;A<w;A++){let R=Array.isArray(y[A])?y[A]:[y[A]];for(let T=0,E=R.length;T<E;T++){let k=R[T];if(h(k,A,T,M)===!0){let z=k.__offset,U=Array.isArray(k.value)?k.value:[k.value],O=0;for(let V=0;V<U.length;V++){let H=U[V],L=x(H);typeof H=="number"||typeof H=="boolean"?(k.__data[0]=H,t.bufferSubData(t.UNIFORM_BUFFER,z+O,k.__data)):H.isMatrix3?(k.__data[0]=H.elements[0],k.__data[1]=H.elements[1],k.__data[2]=H.elements[2],k.__data[3]=0,k.__data[4]=H.elements[3],k.__data[5]=H.elements[4],k.__data[6]=H.elements[5],k.__data[7]=0,k.__data[8]=H.elements[6],k.__data[9]=H.elements[7],k.__data[10]=H.elements[8],k.__data[11]=0):(H.toArray(k.__data,O),O+=L.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,z,k.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(v,_,y,M){let A=v.value,w=_+"_"+y;if(M[w]===void 0)return typeof A=="number"||typeof A=="boolean"?M[w]=A:M[w]=A.clone(),!0;{let R=M[w];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return M[w]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function m(v){let _=v.uniforms,y=0,M=16;for(let w=0,R=_.length;w<R;w++){let T=Array.isArray(_[w])?_[w]:[_[w]];for(let E=0,k=T.length;E<k;E++){let z=T[E],U=Array.isArray(z.value)?z.value:[z.value];for(let O=0,V=U.length;O<V;O++){let H=U[O],L=x(H),N=y%M,Z=N%L.boundary,ae=N+Z;y+=Z,ae!==0&&M-ae<L.storage&&(y+=M-ae),z.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=L.storage}}}let A=y%M;return A>0&&(y+=M-A),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),t.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function d(){for(let v in r)t.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:l,update:c,dispose:d}}var ch=class{constructor(e={}){let{canvas:n=Y0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,d=null,v=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=on;let A=0,w=0,R=null,T=-1,E=null,k=new Zt,z=new Zt,U=null,O=new it(0),V=0,H=n.width,L=n.height,N=1,Z=null,ae=null,te=new Zt(0,0,H,L),xe=new Zt(0,0,H,L),Ie=!1,Oe=new sl,Q=!1,J=!1,F=new Lt,se=new X,me=new Zt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Ze(){return R===null?N:1}let D=i;function Ke(b,W){return n.getContext(b,W)}try{let b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",ye,!1),n.addEventListener("webglcontextrestored",Pe,!1),n.addEventListener("webglcontextcreationerror",ue,!1),D===null){let W="webgl2";if(D=Ke(W,b),D===null)throw Ke(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ve,Ae,ee,gt,Ee,Qe,Ht,Ue,I,C,$,re,le,q,ke,ge,Le,Ne,he,Se,qe,Te,_e,rt;function G(){Ve=new uw(D),Ve.init(),Te=new VT(D,Ve),Ae=new iw(D,Ve,e,Te),ee=new OT(D,Ve),Ae.reversedDepthBuffer&&p&&ee.buffers.depth.setReversed(!0),gt=new dw(D),Ee=new AT,Qe=new BT(D,Ve,ee,Ee,Ae,Te,gt),Ht=new sw(y),Ue=new cw(y),I=new y_(D),_e=new tw(D,I),C=new hw(D,I,gt,_e),$=new mw(D,C,I,gt),he=new pw(D,Ae,Qe),ge=new rw(Ee),re=new ET(y,Ht,Ue,Ve,Ae,_e,ge),le=new XT(y,Ee),q=new bT,ke=new DT(Ve),Ne=new ew(y,Ht,Ue,ee,$,h,l),Le=new NT(y,$,Ae),rt=new qT(D,gt,Ae,ee),Se=new nw(D,Ve,gt),qe=new fw(D,Ve,gt),gt.programs=re.programs,y.capabilities=Ae,y.extensions=Ve,y.properties=Ee,y.renderLists=q,y.shadowMap=Le,y.state=ee,y.info=gt}G();let pe=new Gd(y,D);this.xr=pe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=Ve.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ve.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(b){b!==void 0&&(N=b,this.setSize(H,L,!1))},this.getSize=function(b){return b.set(H,L)},this.setSize=function(b,W,j=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=b,L=W,n.width=Math.floor(b*N),n.height=Math.floor(W*N),j===!0&&(n.style.width=b+"px",n.style.height=W+"px"),this.setViewport(0,0,b,W)},this.getDrawingBufferSize=function(b){return b.set(H*N,L*N).floor()},this.setDrawingBufferSize=function(b,W,j){H=b,L=W,N=j,n.width=Math.floor(b*j),n.height=Math.floor(W*j),this.setViewport(0,0,b,W)},this.getCurrentViewport=function(b){return b.copy(k)},this.getViewport=function(b){return b.copy(te)},this.setViewport=function(b,W,j,K){b.isVector4?te.set(b.x,b.y,b.z,b.w):te.set(b,W,j,K),ee.viewport(k.copy(te).multiplyScalar(N).round())},this.getScissor=function(b){return b.copy(xe)},this.setScissor=function(b,W,j,K){b.isVector4?xe.set(b.x,b.y,b.z,b.w):xe.set(b,W,j,K),ee.scissor(z.copy(xe).multiplyScalar(N).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(b){ee.setScissorTest(Ie=b)},this.setOpaqueSort=function(b){Z=b},this.setTransparentSort=function(b){ae=b},this.getClearColor=function(b){return b.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(b=!0,W=!0,j=!0){let K=0;if(b){let Y=!1;if(R!==null){let fe=R.texture.format;Y=fe===Ru||fe===bu||fe===Cu}if(Y){let fe=R.texture.type,we=fe===qi||fe===os||fe===Xa||fe===Ya||fe===Tu||fe===Eu,De=Ne.getClearColor(),Re=Ne.getClearAlpha(),Je=De.r,et=De.g,Be=De.b;we?(m[0]=Je,m[1]=et,m[2]=Be,m[3]=Re,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=Je,x[1]=et,x[2]=Be,x[3]=Re,D.clearBufferiv(D.COLOR,0,x))}else K|=D.COLOR_BUFFER_BIT}W&&(K|=D.DEPTH_BUFFER_BIT),j&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ye,!1),n.removeEventListener("webglcontextrestored",Pe,!1),n.removeEventListener("webglcontextcreationerror",ue,!1),Ne.dispose(),q.dispose(),ke.dispose(),Ee.dispose(),Ht.dispose(),Ue.dispose(),$.dispose(),_e.dispose(),rt.dispose(),re.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Vi),pe.removeEventListener("sessionend",Am),ws.stop()};function ye(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let b=gt.autoReset,W=Le.enabled,j=Le.autoUpdate,K=Le.needsUpdate,Y=Le.type;G(),gt.autoReset=b,Le.enabled=W,Le.autoUpdate=j,Le.needsUpdate=K,Le.type=Y}function ue(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function oe(b){let W=b.target;W.removeEventListener("dispose",oe),ze(W)}function ze(b){st(b),Ee.remove(b)}function st(b){let W=Ee.get(b).programs;W!==void 0&&(W.forEach(function(j){re.releaseProgram(j)}),b.isShaderMaterial&&re.releaseShaderCache(b))}this.renderBufferDirect=function(b,W,j,K,Y,fe){W===null&&(W=ve);let we=Y.isMesh&&Y.matrixWorld.determinant()<0,De=f1(b,W,j,K,Y);ee.setMaterial(K,we);let Re=j.index,Je=1;if(K.wireframe===!0){if(Re=C.getWireframeAttribute(j),Re===void 0)return;Je=2}let et=j.drawRange,Be=j.attributes.position,pt=et.start*Je,Pt=(et.start+et.count)*Je;fe!==null&&(pt=Math.max(pt,fe.start*Je),Pt=Math.min(Pt,(fe.start+fe.count)*Je)),Re!==null?(pt=Math.max(pt,0),Pt=Math.min(Pt,Re.count)):Be!=null&&(pt=Math.max(pt,0),Pt=Math.min(Pt,Be.count));let Yt=Pt-pt;if(Yt<0||Yt===1/0)return;_e.setup(Y,K,De,j,Re);let Nt,zt=Se;if(Re!==null&&(Nt=I.get(Re),zt=qe,zt.setIndex(Nt)),Y.isMesh)K.wireframe===!0?(ee.setLineWidth(K.wireframeLinewidth*Ze()),zt.setMode(D.LINES)):zt.setMode(D.TRIANGLES);else if(Y.isLine){let He=K.linewidth;He===void 0&&(He=1),ee.setLineWidth(He*Ze()),Y.isLineSegments?zt.setMode(D.LINES):Y.isLineLoop?zt.setMode(D.LINE_LOOP):zt.setMode(D.LINE_STRIP)}else Y.isPoints?zt.setMode(D.POINTS):Y.isSprite&&zt.setMode(D.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Na("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),zt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))zt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let He=Y._multiDrawStarts,Gt=Y._multiDrawCounts,Mt=Y._multiDrawCount,Jn=Re?I.get(Re).bytesPerElement:1,xa=Ee.get(K).currentProgram.getUniforms();for(let $n=0;$n<Mt;$n++)xa.setValue(D,"_gl_DrawID",$n),zt.render(He[$n]/Jn,Gt[$n])}else if(Y.isInstancedMesh)zt.renderInstances(pt,Yt,Y.count);else if(j.isInstancedBufferGeometry){let He=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Gt=Math.min(j.instanceCount,He);zt.renderInstances(pt,Yt,Gt)}else zt.render(pt,Yt)};function Ut(b,W,j){b.transparent===!0&&b.side===qt&&b.forceSinglePass===!1?(b.side=xn,b.needsUpdate=!0,hc(b,W,j),b.side=Ri,b.needsUpdate=!0,hc(b,W,j),b.side=qt):hc(b,W,j)}this.compile=function(b,W,j=null){j===null&&(j=b),d=ke.get(j),d.init(W),_.push(d),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),b!==j&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),d.setupLights();let K=new Set;return b.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let fe=Y.material;if(fe)if(Array.isArray(fe))for(let we=0;we<fe.length;we++){let De=fe[we];Ut(De,j,Y),K.add(De)}else Ut(fe,j,Y),K.add(fe)}),d=_.pop(),K},this.compileAsync=function(b,W,j=null){let K=this.compile(b,W,j);return new Promise(Y=>{function fe(){if(K.forEach(function(we){Ee.get(we).currentProgram.isReady()&&K.delete(we)}),K.size===0){Y(b);return}setTimeout(fe,10)}Ve.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let At=null;function lr(b){At&&At(b)}function Vi(){ws.stop()}function Am(){ws.start()}let ws=new Ag;ws.setAnimationLoop(lr),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(b){At=b,pe.setAnimationLoop(b),b===null?ws.stop():ws.start()},pe.addEventListener("sessionstart",Vi),pe.addEventListener("sessionend",Am),this.render=function(b,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(W),W=pe.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,W,R),d=ke.get(b,_.length),d.init(W),_.push(d),F.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Oe.setFromProjectionMatrix(F,bi,W.reversedDepth),J=this.localClippingEnabled,Q=ge.init(this.clippingPlanes,J),g=q.get(b,v.length),g.init(),v.push(g),pe.enabled===!0&&pe.isPresenting===!0){let fe=y.xr.getDepthSensingMesh();fe!==null&&Ef(fe,W,-1/0,y.sortObjects)}Ef(b,W,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Z,ae),be=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,be&&Ne.addToRenderList(g,b),this.info.render.frame++,Q===!0&&ge.beginShadows();let j=d.state.shadowsArray;Le.render(j,b,W),Q===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=g.opaque,Y=g.transmissive;if(d.setupLights(),W.isArrayCamera){let fe=W.cameras;if(Y.length>0)for(let we=0,De=fe.length;we<De;we++){let Re=fe[we];bm(K,Y,b,Re)}be&&Ne.render(b);for(let we=0,De=fe.length;we<De;we++){let Re=fe[we];Cm(g,b,Re,Re.viewport)}}else Y.length>0&&bm(K,Y,b,W),be&&Ne.render(b),Cm(g,b,W);R!==null&&w===0&&(Qe.updateMultisampleRenderTarget(R),Qe.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(y,b,W),_e.resetDefaultState(),T=-1,E=null,_.pop(),_.length>0?(d=_[_.length-1],Q===!0&&ge.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Ef(b,W,j,K){if(b.visible===!1)return;if(b.layers.test(W.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(W);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Oe.intersectsSprite(b)){K&&me.setFromMatrixPosition(b.matrixWorld).applyMatrix4(F);let we=$.update(b),De=b.material;De.visible&&g.push(b,we,De,j,me.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Oe.intersectsObject(b))){let we=$.update(b),De=b.material;if(K&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),me.copy(b.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),me.copy(we.boundingSphere.center)),me.applyMatrix4(b.matrixWorld).applyMatrix4(F)),Array.isArray(De)){let Re=we.groups;for(let Je=0,et=Re.length;Je<et;Je++){let Be=Re[Je],pt=De[Be.materialIndex];pt&&pt.visible&&g.push(b,we,pt,j,me.z,Be)}}else De.visible&&g.push(b,we,De,j,me.z,null)}}let fe=b.children;for(let we=0,De=fe.length;we<De;we++)Ef(fe[we],W,j,K)}function Cm(b,W,j,K){let Y=b.opaque,fe=b.transmissive,we=b.transparent;d.setupLightsView(j),Q===!0&&ge.setGlobalState(y.clippingPlanes,j),K&&ee.viewport(k.copy(K)),Y.length>0&&uc(Y,W,j),fe.length>0&&uc(fe,W,j),we.length>0&&uc(we,W,j),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function bm(b,W,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[K.id]===void 0&&(d.state.transmissionRenderTarget[K.id]=new fi(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?qa:qi,minFilter:as,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let fe=d.state.transmissionRenderTarget[K.id],we=K.viewport||k;fe.setSize(we.z*y.transmissionResolutionScale,we.w*y.transmissionResolutionScale);let De=y.getRenderTarget(),Re=y.getActiveCubeFace(),Je=y.getActiveMipmapLevel();y.setRenderTarget(fe),y.getClearColor(O),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),be&&Ne.render(j);let et=y.toneMapping;y.toneMapping=wr;let Be=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),d.setupLightsView(K),Q===!0&&ge.setGlobalState(y.clippingPlanes,K),uc(b,j,K),Qe.updateMultisampleRenderTarget(fe),Qe.updateRenderTargetMipmap(fe),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Pt=0,Yt=W.length;Pt<Yt;Pt++){let Nt=W[Pt],zt=Nt.object,He=Nt.geometry,Gt=Nt.material,Mt=Nt.group;if(Gt.side===qt&&zt.layers.test(K.layers)){let Jn=Gt.side;Gt.side=xn,Gt.needsUpdate=!0,Rm(zt,j,K,He,Gt,Mt),Gt.side=Jn,Gt.needsUpdate=!0,pt=!0}}pt===!0&&(Qe.updateMultisampleRenderTarget(fe),Qe.updateRenderTargetMipmap(fe))}y.setRenderTarget(De,Re,Je),y.setClearColor(O,V),Be!==void 0&&(K.viewport=Be),y.toneMapping=et}function uc(b,W,j){let K=W.isScene===!0?W.overrideMaterial:null;for(let Y=0,fe=b.length;Y<fe;Y++){let we=b[Y],De=we.object,Re=we.geometry,Je=we.group,et=we.material;et.allowOverride===!0&&K!==null&&(et=K),De.layers.test(j.layers)&&Rm(De,W,j,Re,et,Je)}}function Rm(b,W,j,K,Y,fe){b.onBeforeRender(y,W,j,K,Y,fe),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(y,W,j,K,b,fe),Y.transparent===!0&&Y.side===qt&&Y.forceSinglePass===!1?(Y.side=xn,Y.needsUpdate=!0,y.renderBufferDirect(j,W,K,Y,b,fe),Y.side=Ri,Y.needsUpdate=!0,y.renderBufferDirect(j,W,K,Y,b,fe),Y.side=qt):y.renderBufferDirect(j,W,K,Y,b,fe),b.onAfterRender(y,W,j,K,Y,fe)}function hc(b,W,j){W.isScene!==!0&&(W=ve);let K=Ee.get(b),Y=d.state.lights,fe=d.state.shadowsArray,we=Y.state.version,De=re.getParameters(b,Y.state,fe,W,j),Re=re.getProgramCacheKey(De),Je=K.programs;K.environment=b.isMeshStandardMaterial?W.environment:null,K.fog=W.fog,K.envMap=(b.isMeshStandardMaterial?Ue:Ht).get(b.envMap||K.environment),K.envMapRotation=K.environment!==null&&b.envMap===null?W.environmentRotation:b.envMapRotation,Je===void 0&&(b.addEventListener("dispose",oe),Je=new Map,K.programs=Je);let et=Je.get(Re);if(et!==void 0){if(K.currentProgram===et&&K.lightsStateVersion===we)return Pm(b,De),et}else De.uniforms=re.getUniforms(b),b.onBeforeCompile(De,y),et=re.acquireProgram(De,Re),Je.set(Re,et),K.uniforms=De.uniforms;let Be=K.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Be.clippingPlanes=ge.uniform),Pm(b,De),K.needsLights=p1(b),K.lightsStateVersion=we,K.needsLights&&(Be.ambientLightColor.value=Y.state.ambient,Be.lightProbe.value=Y.state.probe,Be.directionalLights.value=Y.state.directional,Be.directionalLightShadows.value=Y.state.directionalShadow,Be.spotLights.value=Y.state.spot,Be.spotLightShadows.value=Y.state.spotShadow,Be.rectAreaLights.value=Y.state.rectArea,Be.ltc_1.value=Y.state.rectAreaLTC1,Be.ltc_2.value=Y.state.rectAreaLTC2,Be.pointLights.value=Y.state.point,Be.pointLightShadows.value=Y.state.pointShadow,Be.hemisphereLights.value=Y.state.hemi,Be.directionalShadowMap.value=Y.state.directionalShadowMap,Be.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Be.spotShadowMap.value=Y.state.spotShadowMap,Be.spotLightMatrix.value=Y.state.spotLightMatrix,Be.spotLightMap.value=Y.state.spotLightMap,Be.pointShadowMap.value=Y.state.pointShadowMap,Be.pointShadowMatrix.value=Y.state.pointShadowMatrix),K.currentProgram=et,K.uniformsList=null,et}function Im(b){if(b.uniformsList===null){let W=b.currentProgram.getUniforms();b.uniformsList=ja.seqWithValue(W.seq,b.uniforms)}return b.uniformsList}function Pm(b,W){let j=Ee.get(b);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function f1(b,W,j,K,Y){W.isScene!==!0&&(W=ve),Qe.resetTextureUnits();let fe=W.fog,we=K.isMeshStandardMaterial?W.environment:null,De=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ps,Re=(K.isMeshStandardMaterial?Ue:Ht).get(K.envMap||we),Je=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,et=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Be=!!j.morphAttributes.position,pt=!!j.morphAttributes.normal,Pt=!!j.morphAttributes.color,Yt=wr;K.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Yt=y.toneMapping);let Nt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,zt=Nt!==void 0?Nt.length:0,He=Ee.get(K),Gt=d.state.lights;if(Q===!0&&(J===!0||b!==E)){let Pn=b===E&&K.id===T;ge.setState(K,b,Pn)}let Mt=!1;K.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Gt.state.version||He.outputColorSpace!==De||Y.isBatchedMesh&&He.batching===!1||!Y.isBatchedMesh&&He.batching===!0||Y.isBatchedMesh&&He.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&He.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&He.instancing===!1||!Y.isInstancedMesh&&He.instancing===!0||Y.isSkinnedMesh&&He.skinning===!1||!Y.isSkinnedMesh&&He.skinning===!0||Y.isInstancedMesh&&He.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&He.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&He.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&He.instancingMorph===!1&&Y.morphTexture!==null||He.envMap!==Re||K.fog===!0&&He.fog!==fe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ge.numPlanes||He.numIntersection!==ge.numIntersection)||He.vertexAlphas!==Je||He.vertexTangents!==et||He.morphTargets!==Be||He.morphNormals!==pt||He.morphColors!==Pt||He.toneMapping!==Yt||He.morphTargetsCount!==zt)&&(Mt=!0):(Mt=!0,He.__version=K.version);let Jn=He.currentProgram;Mt===!0&&(Jn=hc(K,W,Y));let xa=!1,$n=!1,zo=!1,Wt=Jn.getUniforms(),li=He.uniforms;if(ee.useProgram(Jn.program)&&(xa=!0,$n=!0,zo=!0),K.id!==T&&(T=K.id,$n=!0),xa||E!==b){ee.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Wt.setValue(D,"projectionMatrix",b.projectionMatrix),Wt.setValue(D,"viewMatrix",b.matrixWorldInverse);let Vn=Wt.map.cameraPosition;Vn!==void 0&&Vn.setValue(D,se.setFromMatrixPosition(b.matrixWorld)),Ae.logarithmicDepthBuffer&&Wt.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Wt.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,$n=!0,zo=!0)}if(Y.isSkinnedMesh){Wt.setOptional(D,Y,"bindMatrix"),Wt.setOptional(D,Y,"bindMatrixInverse");let Pn=Y.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Wt.setValue(D,"boneTexture",Pn.boneTexture,Qe))}Y.isBatchedMesh&&(Wt.setOptional(D,Y,"batchingTexture"),Wt.setValue(D,"batchingTexture",Y._matricesTexture,Qe),Wt.setOptional(D,Y,"batchingIdTexture"),Wt.setValue(D,"batchingIdTexture",Y._indirectTexture,Qe),Wt.setOptional(D,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Wt.setValue(D,"batchingColorTexture",Y._colorsTexture,Qe));let ci=j.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&he.update(Y,j,Jn),($n||He.receiveShadow!==Y.receiveShadow)&&(He.receiveShadow=Y.receiveShadow,Wt.setValue(D,"receiveShadow",Y.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(li.envMap.value=Re,li.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&W.environment!==null&&(li.envMapIntensity.value=W.environmentIntensity),$n&&(Wt.setValue(D,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&d1(li,zo),fe&&K.fog===!0&&le.refreshFogUniforms(li,fe),le.refreshMaterialUniforms(li,K,N,L,d.state.transmissionRenderTarget[b.id]),ja.upload(D,Im(He),li,Qe)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ja.upload(D,Im(He),li,Qe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Wt.setValue(D,"center",Y.center),Wt.setValue(D,"modelViewMatrix",Y.modelViewMatrix),Wt.setValue(D,"normalMatrix",Y.normalMatrix),Wt.setValue(D,"modelMatrix",Y.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Pn=K.uniformsGroups;for(let Vn=0,Af=Pn.length;Vn<Af;Vn++){let Ts=Pn[Vn];rt.update(Ts,Jn),rt.bind(Ts,Jn)}}return Jn}function d1(b,W){b.ambientLightColor.needsUpdate=W,b.lightProbe.needsUpdate=W,b.directionalLights.needsUpdate=W,b.directionalLightShadows.needsUpdate=W,b.pointLights.needsUpdate=W,b.pointLightShadows.needsUpdate=W,b.spotLights.needsUpdate=W,b.spotLightShadows.needsUpdate=W,b.rectAreaLights.needsUpdate=W,b.hemisphereLights.needsUpdate=W}function p1(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,W,j){let K=Ee.get(b);K.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ee.get(b.texture).__webglTexture=W,Ee.get(b.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:j,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,W){let j=Ee.get(b);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0};let m1=D.createFramebuffer();this.setRenderTarget=function(b,W=0,j=0){R=b,A=W,w=j;let K=!0,Y=null,fe=!1,we=!1;if(b){let Re=Ee.get(b);if(Re.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(D.FRAMEBUFFER,null),K=!1;else if(Re.__webglFramebuffer===void 0)Qe.setupRenderTarget(b);else if(Re.__hasExternalTextures)Qe.rebindTextures(b,Ee.get(b.texture).__webglTexture,Ee.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Be=b.depthTexture;if(Re.__boundDepthTexture!==Be){if(Be!==null&&Ee.has(Be)&&(b.width!==Be.image.width||b.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(b)}}let Je=b.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(we=!0);let et=Ee.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(et[W])?Y=et[W][j]:Y=et[W],fe=!0):b.samples>0&&Qe.useMultisampledRTT(b)===!1?Y=Ee.get(b).__webglMultisampledFramebuffer:Array.isArray(et)?Y=et[j]:Y=et,k.copy(b.viewport),z.copy(b.scissor),U=b.scissorTest}else k.copy(te).multiplyScalar(N).floor(),z.copy(xe).multiplyScalar(N).floor(),U=Ie;if(j!==0&&(Y=m1),ee.bindFramebuffer(D.FRAMEBUFFER,Y)&&K&&ee.drawBuffers(b,Y),ee.viewport(k),ee.scissor(z),ee.setScissorTest(U),fe){let Re=Ee.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,Re.__webglTexture,j)}else if(we){let Re=W;for(let Je=0;Je<b.textures.length;Je++){let et=Ee.get(b.textures[Je]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Je,et.__webglTexture,j,Re)}}else if(b!==null&&j!==0){let Re=Ee.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Re.__webglTexture,j)}T=-1},this.readRenderTargetPixels=function(b,W,j,K,Y,fe,we,De=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ee.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(Re=Re[we]),Re){ee.bindFramebuffer(D.FRAMEBUFFER,Re);try{let Je=b.textures[De],et=Je.format,Be=Je.type;if(!Ae.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=b.width-K&&j>=0&&j<=b.height-Y&&(b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+De),D.readPixels(W,j,K,Y,Te.convert(et),Te.convert(Be),fe))}finally{let Je=R!==null?Ee.get(R).__webglFramebuffer:null;ee.bindFramebuffer(D.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(b,W,j,K,Y,fe,we,De=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ee.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(Re=Re[we]),Re)if(W>=0&&W<=b.width-K&&j>=0&&j<=b.height-Y){ee.bindFramebuffer(D.FRAMEBUFFER,Re);let Je=b.textures[De],et=Je.format,Be=Je.type;if(!Ae.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,pt),D.bufferData(D.PIXEL_PACK_BUFFER,fe.byteLength,D.STREAM_READ),b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+De),D.readPixels(W,j,K,Y,Te.convert(et),Te.convert(Be),0);let Pt=R!==null?Ee.get(R).__webglFramebuffer:null;ee.bindFramebuffer(D.FRAMEBUFFER,Pt);let Yt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Z0(D,Yt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,pt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,fe),D.deleteBuffer(pt),D.deleteSync(Yt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,W=null,j=0){let K=Math.pow(2,-j),Y=Math.floor(b.image.width*K),fe=Math.floor(b.image.height*K),we=W!==null?W.x:0,De=W!==null?W.y:0;Qe.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,we,De,Y,fe),ee.unbindTexture()};let g1=D.createFramebuffer(),x1=D.createFramebuffer();this.copyTextureToTexture=function(b,W,j=null,K=null,Y=0,fe=null){fe===null&&(Y!==0?(Na("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=Y,Y=0):fe=0);let we,De,Re,Je,et,Be,pt,Pt,Yt,Nt=b.isCompressedTexture?b.mipmaps[fe]:b.image;if(j!==null)we=j.max.x-j.min.x,De=j.max.y-j.min.y,Re=j.isBox3?j.max.z-j.min.z:1,Je=j.min.x,et=j.min.y,Be=j.isBox3?j.min.z:0;else{let ci=Math.pow(2,-Y);we=Math.floor(Nt.width*ci),De=Math.floor(Nt.height*ci),b.isDataArrayTexture?Re=Nt.depth:b.isData3DTexture?Re=Math.floor(Nt.depth*ci):Re=1,Je=0,et=0,Be=0}K!==null?(pt=K.x,Pt=K.y,Yt=K.z):(pt=0,Pt=0,Yt=0);let zt=Te.convert(W.format),He=Te.convert(W.type),Gt;W.isData3DTexture?(Qe.setTexture3D(W,0),Gt=D.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Qe.setTexture2DArray(W,0),Gt=D.TEXTURE_2D_ARRAY):(Qe.setTexture2D(W,0),Gt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);let Mt=D.getParameter(D.UNPACK_ROW_LENGTH),Jn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),xa=D.getParameter(D.UNPACK_SKIP_PIXELS),$n=D.getParameter(D.UNPACK_SKIP_ROWS),zo=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Nt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Nt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Je),D.pixelStorei(D.UNPACK_SKIP_ROWS,et),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Be);let Wt=b.isDataArrayTexture||b.isData3DTexture,li=W.isDataArrayTexture||W.isData3DTexture;if(b.isDepthTexture){let ci=Ee.get(b),Pn=Ee.get(W),Vn=Ee.get(ci.__renderTarget),Af=Ee.get(Pn.__renderTarget);ee.bindFramebuffer(D.READ_FRAMEBUFFER,Vn.__webglFramebuffer),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,Af.__webglFramebuffer);for(let Ts=0;Ts<Re;Ts++)Wt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(b).__webglTexture,Y,Be+Ts),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(W).__webglTexture,fe,Yt+Ts)),D.blitFramebuffer(Je,et,we,De,pt,Pt,we,De,D.DEPTH_BUFFER_BIT,D.NEAREST);ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Y!==0||b.isRenderTargetTexture||Ee.has(b)){let ci=Ee.get(b),Pn=Ee.get(W);ee.bindFramebuffer(D.READ_FRAMEBUFFER,g1),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,x1);for(let Vn=0;Vn<Re;Vn++)Wt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ci.__webglTexture,Y,Be+Vn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ci.__webglTexture,Y),li?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pn.__webglTexture,fe,Yt+Vn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pn.__webglTexture,fe),Y!==0?D.blitFramebuffer(Je,et,we,De,pt,Pt,we,De,D.COLOR_BUFFER_BIT,D.NEAREST):li?D.copyTexSubImage3D(Gt,fe,pt,Pt,Yt+Vn,Je,et,we,De):D.copyTexSubImage2D(Gt,fe,pt,Pt,Je,et,we,De);ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else li?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Gt,fe,pt,Pt,Yt,we,De,Re,zt,He,Nt.data):W.isCompressedArrayTexture?D.compressedTexSubImage3D(Gt,fe,pt,Pt,Yt,we,De,Re,zt,Nt.data):D.texSubImage3D(Gt,fe,pt,Pt,Yt,we,De,Re,zt,He,Nt):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,fe,pt,Pt,we,De,zt,He,Nt.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,fe,pt,Pt,Nt.width,Nt.height,zt,Nt.data):D.texSubImage2D(D.TEXTURE_2D,fe,pt,Pt,we,De,zt,He,Nt);D.pixelStorei(D.UNPACK_ROW_LENGTH,Mt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Jn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,xa),D.pixelStorei(D.UNPACK_SKIP_ROWS,$n),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zo),fe===0&&W.generateMipmaps&&D.generateMipmap(Gt),ee.unbindTexture()},this.initRenderTarget=function(b){Ee.get(b).__webglFramebuffer===void 0&&Qe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Qe.setTextureCube(b,0):b.isData3DTexture?Qe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Qe.setTexture2DArray(b,0):Qe.setTexture2D(b,0),ee.unbindTexture()},this.resetState=function(){A=0,w=0,R=null,ee.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),n.unpackColorSpace=yt._getUnpackColorSpace()}};var ne=X,ie=(t,e,n)=>Math.max(e,Math.min(t,n)),Qa=(t,e)=>(t%e+e)%e,Er=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),gi=Math.PI*2,nt=480,hh=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i);var Dt=140,_t=nt-Dt,wt=8,fh=20,eo=Math.PI*Dt/2,Tn=2*_t+eo,Gn=4*Tn,Gs=Math.PI*wt/2;function ht(t,e){let n=Math.abs(t)-_t,i=Math.abs(e)-_t;return Dt-(n<=0||i<=0?Math.max(n,i):Math.sqrt(n*n+i*i))}function Li(t,e){if(Math.abs(t)>_t&&Math.abs(e)>_t){let n=Math.atan2(t-Math.sign(t)*_t,Math.sign(e)*_t-e),i=n<0?n+Math.PI*2:n,r=Math.floor(i*2/Math.PI)%4;return r*Tn+2*_t+(i-r*Math.PI/2)*Dt}return Math.abs(t)>Math.abs(e)?t>0?Tn+_t+e:3*Tn+_t-e:e>0?2*Tn+_t-t:_t+t}function Ot(t){let e=Qa(t,Gn),n=Math.floor(e/Tn),i=e-n*Tn,r=i>=2*_t,s=Math.PI/2*n,a=Math.sin(s),o=Math.cos(s),l=s+(r?(i-2*_t)/Dt:0),c=-Math.sin(l),u=Math.cos(l),f=r?_t:i-_t;return{x:f*o+_t*a-c*Dt,z:f*a-_t*o-u*Dt,dx:c,dz:u,bend:r,q:n}}function Xd(t){let e=ie(t/wt,0,Math.PI/2),n=Math.sin(e),i=Math.cos(e);return{inset:wt*(1-n),y:wt*(1-i)+Math.max(t-Gs,0),s:n,c:i}}function Pg(t,e,n=0){let i=Ot(t),r=Xd(e);return new ne(i.x+(r.inset+n*r.s)*i.dx,r.y+n*r.c,i.z+(r.inset+n*r.s)*i.dz)}function dh(t){let e=ie(wt-t,0,wt);return wt-Math.sqrt(Math.max(0,wt*wt-e*e))}function kg(t,e){let n=ht(t.x,t.z);if(n>=e)return;let i=Ot(Li(t.x,t.z));t.x+=i.dx*(e-n),t.z+=i.dz*(e-n)}var wR=[nt-wt-15,70-_t,.34];var vn=17,Wn=16,Tl=74,CR=[0,Wn,2*Wn],Zi={inner:186,outer:300},Ar=Zi.inner-Tl,cn={x0:-84,x1:-30,near:212,far:274},Ws=24,Lg=[],Xs=0,Dg=0;var wl=[],qd=[],Xn=(t,e,n)=>{for(let i=0;i<t;i++)[e,n]=[-n,e];return[e,n]};function Yd(t,e,n,i,r,s,a,o){let l=-r,c=i,u=Tl,f={id:t,dx:i,dz:r,nx:l,nz:c,span:u,low:Math.min(s,a),high:Math.max(s,a),...o,s:(d,v)=>(d-e)*i+(v-n)*r,w:(d,v)=>(d-e)*l+(v-n)*c,point:(d,v=0,_=0)=>new ne(e+i*d+l*v,_,n+r*d+c*v),heightAt:d=>{let v=ie(d/u,0,1);return s+(a-s)*v*v*(3-2*v)}},p=f.point(0),h=f.point(u),m=Math.abs(l)*vn,x=Math.abs(c)*vn,g={road:f,code:"RAMP",h:s,end:a,axis:"d",a:0,b:u,solid:!0,x0:Math.min(p.x,h.x)-m,x1:Math.max(p.x,h.x)+m,z0:Math.min(p.z,h.z)-x,z1:Math.max(p.z,h.z)+x,contains(d,v){if(d<this.x0-1e-4||d>this.x1+1e-4||v<this.z0-1e-4||v>this.z1+1e-4)return!1;let _=f.s(d,v);return _>=-1e-5&&_<=u+1e-5&&Math.abs(f.w(d,v))<=vn+1e-5},height:(d,v)=>f.heightAt(f.s(d,v)),up(d,v){let _=ie(f.s(d,v)/u,0,1),y=(s-a)*6*_*(1-_)/u;return new ne(i*y,1,r*y).normalize()},separation(d,v,_){let y=f.w(d,v),M=Math.sign(y);return Math.abs(y)>vn?[l*M,c*M,vn-M*f.w(_.x,_.z)]:[0,0,0]},point(d,v,_=0){let y=f.point(v,d);return y.y=f.heightAt(v)+_,y}};return f.parts=[g],f}var to=S(["\u5317","\u4E1C","\u5357","\u897F"],["N","E","S","W"]);for(let t=0;t<4;t++){let e=(r,s,a,o,l)=>{let[c,u]=Xn(t,r,s),[f,p]=Xn(t,0,1),h=Yd(wl.length+1,c,u,f,p,a,o,{side:t,...l});qd.push(...h.parts),wl.push(h)},{inner:n,outer:i}=Zi;for(let r of[-110,110])e(r,-i-Tl,0,Wn,{kind:"climb",label:S("\u767B\u53F0\u5761 ","Lift ")+to[t],sign:S("\u767B\u53F0\u5761   /   ","LIFT   /   ")+to[t]+(r<0?"1":"2")});e(0,-n,Wn,2*Wn,{kind:"bridge",label:S("\u738B\u5EA7\u5F15\u6865 ","Crown ")+to[t],sign:S("\u738B\u5EA7   /   ","CROWN   /   ")+to[t]}),e(60,-n,Wn,0,{kind:"drop",label:S("\u5185\u5EAD\u5761 ","Court ")+to[t],sign:S("\u5185\u5EAD   /   ","COURT   /   ")+to[t]})}function Zd(t){return t.flatMap(e=>[1,-1].map(n=>{let i=n===1?0:e.span,r=e.point(i),s=e.heightAt(i);return{road:e,dir:n,x:r.x,z:r.z,y:s,fx:n*e.dx,fz:n*e.dz,up:s===e.low}}))}var ls=Zd(wl);function qs(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var Ji=[S("\u8F66\u961F\u6218","Team Battle"),S("\u5355\u8F66\u7A81\u56F4","Breakout"),S("\u81EA\u7531\u751F\u5B58","Free-for-All")],zg=["#ff521e","#19eaff","#f141a9","#a77bff"],Ug=[S("\u4F60","YOU"),"NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX","SOL","IVY","RUNE","ZEN"],Cr=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df","#ffe07a","#7dffb0","#b88cff","#ff9b5c"];function Ng(t,e){let n=qs(e*43367+45);if(t===1){let i=n()<.5?1:-1,r=(n()<.5?1:-1)*(74+n()*36),s=[[-146*i,r,i*Math.PI/2]],a=[];for(let o of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(o)<20&&Math.abs(l)>122||Math.hypot(o+146*i,l-r)<57||a.push([o,l]);for(;s.length<5;){let o=Math.floor(n()*a.length),[l,c]=a.splice(o,1)[0],u=Math.atan2(-78*i-l,c-r);Math.abs(l)>136&&Math.abs(c)===43&&(u=-Math.sign(l)*Math.PI/2),s.push([l,c,u])}return s}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var Fg=(t,e)=>t===1?+(e>0):t>=2?e:Math.floor(e/4);var no=[];function gh(t,e,n,i,r,s,a=!0,o=no){let l={code:t,x0:e,x1:n,z0:i,z1:r,h:s,end:s,axis:"",solid:a,contains(c,u){return c>=e-1e-5&&c<=n+1e-5&&u>=i-1e-5&&u<=r+1e-5},height:()=>s,up:()=>new ne(0,1,0)};return o.push(l),l}var Hg=gh("BASE",-nt,nt,-nt,nt,0,!1);function ph(t,e,n,i,r,s,a){let o=Xn(e,n,r),l=Xn(e,i,s),c=gh(t,Math.min(o[0],l[0]),Math.max(o[0],l[0]),Math.min(o[1],l[1]),Math.max(o[1],l[1]),a);return c.side=e,c}function Gg(t,e,[n,i,r,s],[a,o,l,c],u){return[ph(t,e,n,a,r,s,u),ph(t,e,o,i,r,s,u),ph(t,e,a,o,r,l,u),ph(t,e,a,o,c,s,u)]}var YT=[];for(let t=0;t<4;t++){let{inner:e,outer:n}=Zi,i=t%2===0?n:e;YT.push(...Gg("TERRACE",t,[-i,i,-n,-e],[cn.x0,cn.x1,-cn.far,-cn.near],Wn))}var zR=Gg("CROWN",0,[-Ar,Ar,-Ar,Ar],[-Ws,Ws,-Ws,Ws],2*Wn);no.push(...qd);var xh=[],vh=[],$d=[],jd=[];gh("BASE",-nt,nt,-nt,nt,-Wn,!1,xh);var Kd=gh("STREET",-nt,nt,-nt,nt,0,!0,xh);Kd.cuts=vh;Kd.contains=(t,e)=>Math.abs(t)<=nt&&Math.abs(e)<=nt&&!vh.some(n=>t>n.x0&&t<n.x1&&e>n.z0&&e<n.z1);Kd.separation=(t,e,n)=>{let i=vh.find(r=>t>r.x0&&t<r.x1&&e>r.z0&&e<r.z1);return i?n.x<=i.x0?[1,0,i.x0-n.x]:n.x>=i.x1?[-1,0,n.x-i.x1]:n.z<=i.z0?[0,1,i.z0-n.z]:n.z>=i.z1?[0,-1,n.z-i.z1]:[0,0,0]:[0,0,0]};for(let t=0;t<4;t++){let e=(n,i,r,s,a=!1)=>{let[o,l]=Xn(t,n,i),[c,u]=t%2?[s,r]:[r,s];vh.push({x0:o-c,x1:o+c,z0:l-u,z1:l+u,shaft:a}),jd.push([o,l])};e(-42,-168,26,28,!0);for(let[n,i,r]of[[94,-257,0],[-240,-250,1]]){e(n,i,r?115:vn,r?vn:115);for(let a of[-1,1]){let[o,l]=Xn(t,n,i),[c,u]=Xn(t,r?a:0,r?0:a),f=$d.length+1,p=String(f).padStart(2,"0"),h=Yd(f,o+c*115,l+u*115,-c,-u,0,-Wn,{side:t,kind:"tunnel",label:S("\u901A\u9053 ","Link ")+p,sign:S("\u5730\u9762  /  ","OUT  /  ")+p});$d.push(h),xh.push(...h.parts);let m=h.point(Tl+10);jd.push([m.x,m.z])}}}var ZT=[[0,0],...[0,1,2,3].map(t=>Xn(t,(cn.x0+cn.x1)/2,-(cn.near+cn.far)/2))];function JT(t){let n=Math.ceil(2*nt/32),i=s=>Math.floor((s+nt)/32),r=Array.from({length:n*n},()=>[]);for(let s of t){let a=Math.max(0,i(s.x0-2.001)),o=Math.min(n-1,i(s.x1+2.001)),l=Math.max(0,i(s.z0-2.001)),c=Math.min(n-1,i(s.z1+2.001));for(let u=a;u<=o;u++)for(let f=l;f<=c;f++)r[u+n*f].push(s)}return(s,a)=>{let o=i(s),l=i(a);return o>=0&&o<n&&l>=0&&l<n?r[o+n*l]:t}}function Jd(t,e,n,i,r=[],s=wl.filter(a=>i.includes(a.parts[0]))){let a=i[0].h;return[t,{id:t,name:e,description:n,depths:i,nearby:JT(i),skyways:s,mouths:Zd(s),cuts:i.find(o=>o.cuts)?.cuts??[],base:a,drops:r,top:(Math.max(...i.map(o=>Math.max(o.h,o.end)))-a)/Wn}]}var En=new Map([Jd(1,S("\u6DF1\u7A7A\u67A2\u7EBD","Deep Space Nexus"),S("\u4E09\u5C42 \xB7 16 \u6761\u5761\u9053\uFF0C\u7A7F\u8FC7\u5929\u4E95\u98DE\u964D\u622A\u51FB","3 levels \xB7 16 ramps and five drop shafts"),no,ZT),Jd(2,S("\u6C89\u57CE\u96A7\u9053","Sunken City"),S("\u5730\u9762\u4E0E\u5730\u4E0B \xB7 16 \u6761\u53CC\u5411\u5761\u9053\uFF0C4 \u5904\u7AD6\u4E95\u53EF\u98DE\u964D\u622A\u51FB","Street and below \xB7 16 two-way ramps and four drop shafts"),xh,jd,$d),Jd(3,S("\u6781\u591C\u5E73\u539F","Polar Night"),S("\u5355\u5C42 \xB7 \u6CA1\u6709\u5761\u9053\uFF0C\u9760\u5149\u5899\u548C\u5916\u5708\u8D34\u58C1\u7A81\u56F4","Flat arena \xB7 Dodge trails and ride the rim"),[Hg])]);function yh(t,e,n,i=no){let r=null,s=-1/0;for(let a of i){if(t<a.x0-1e-4||t>a.x1+1e-4||e<a.z0-1e-4||e>a.z1+1e-4||!a.contains(t,e))continue;let o=a.height(t,e);o<=n+1e-5&&o>s&&(r=a,s=o)}return r||i[0]||Hg}var Wg=Math.PI/2,mh=(t,e,n)=>{let[i,r]=Xn(t,e,n);return[i,r,Wg+t*Math.PI/2,0]},Og=[0,1,2,3].flatMap(t=>[mh(t,-220,-418),mh(t,170,-418),mh(t,-100,-60)]);function Bg(t){return[0,1,2,3].map(e=>{let[n,i]=Xn(t,-e*3,-418+(e-1.5)*12);return[n,i,Wg+t*Math.PI/2,0]})}function Vg(t,e){for(let n=t.length-1;n>0;n--){let i=Math.floor(e()*(n+1));[t[n],t[i]]=[t[i],t[n]]}return t}function Xg(t,e,n=!1){let i=qs(e*43367+45),r=Vg([0,1,2,3],i);if(t===0)return r.flatMap(Bg);if(t===1&&!n){let a=mh(Math.floor(i()*4),-100,-60),o=r.map(l=>{let[c,u]=Xn(l,-70+Math.floor(i()*101),-230-Math.floor(i()*66));return[c,u,Math.atan2(a[0]-c,u-a[1]),0]});return[a,...o]}let s=Vg(Og.map(a=>[...a]),i);if(t===1){let a=r[0],o=Og.filter((l,c)=>Math.floor(c/3)!==a);return[[...o[Math.floor(i()*o.length)]],...Bg(a)]}return s}var{sign:$T,sin:_h,cos:Mh,atan2:Qd,max:Sh,sqrt:qg}=Math,ep=40;function Yg(t){let e=t.bank,n=Ot(e.s),i=Xd(e.l);e.dx=n.dx,e.dz=n.dz,e.tx=n.dz*e.dir,e.tz=-n.dx*e.dir,e.bend=n.bend,e.roll=i.s,e.up=i.c,e.inset=i.inset;let r=qg(Sh(0,t.speed*t.speed-e.climb*e.climb));e.vx=r*e.tx-n.dx*i.c*e.climb,e.vz=r*e.tz-n.dz*i.c*e.climb,t.x=n.x+n.dx*i.inset,t.z=n.z+n.dz*i.inset,t.y=i.y,t.yaw=Qd(e.vx,-e.vz),t.vy=i.s*e.climb,t.vh=0,t.h=t.y,t.top=Sh(t.top,t.y)}function Zg(t,e){if(t.air||t.y>.5||t.y<-.01||t.bankLock>0||t.deck.axis||t.speed<ep)return!1;let n=ht(t.x,t.z);if(n>wt||n<-.01)return!1;let i=Li(t.x,t.z),r=Ot(i),s=_h(t.yaw),a=-Mh(t.yaw),o=-(r.dx*s+r.dz*a);if(o<.012||o>.82)return!1;let l=$T(s*r.dz-a*r.dx)||1;return t.bank={s:i,l:wt*Math.asin(ie((wt-n)/wt,0,1)),dir:l,age:0,climb:ie(t.speed*o,5.5,26),travel:0},t.turn=0,t.lean*=.5,Yg(t),t.i||e(S("\u8D34\u58C1\u75BE\u884C","Wall ride"),"pass"),!0}function Jg(t){let e=t.bank;return new ne(e.dx*e.roll,e.up,e.dz*e.roll)}function tp(t,e,n){if(t.bank)return;let i=ht(t.x,t.z);if(i>wt)return;let r=dh(t.y)+.24;if(i>r)return;let s=Ot(Li(t.x,t.z)),a=_h(t.yaw),o=-Mh(t.yaw),l=-(s.dx*a+s.dz*o);if(i<-.01||l>.82){n(t,null,S("\u6B63\u649E\u5916\u5899","Hit the outer wall"));return}let c=r-i+.05;t.x+=s.dx*c,t.z+=s.dz*c,l>0&&(t.yaw=Qd(a+s.dx*(l+.17),-o-s.dz*(l+.17)),t.turn*=.16,t.cool<=0&&(t.impact=.22,t.cool=.2,t.spark=new ne(t.x,t.y+.24,t.z),t.impactDir=new ne(s.dx,0,s.dz),e(t.i?"":S("\u6CBF\u5899\u6ED1\u5F00","Glanced off the wall"),"graze",t)))}function $g(t,e,n,i){let r=t.bank,s=-(n.steer||0)*r.dir,a=n.jump&&t.energy>=.32&&t.jumpLock<=0,o=r.age>.19&&s<-.55;if(a||o||t.speed<34){a&&(t.energy-=.32,t.jumpLock=6,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:!0});let p=a?.7:o?.59:.41;return t.yaw=Qd(r.tx*Mh(p)+r.dx*_h(p),-r.tz*Mh(p)-r.dz*_h(p)),t.x+=r.dx*.34,t.z+=r.dz*.34,t.vy=a?10:ie(t.vy,-7,4),t.releaseTilt=r.dir*Math.asin(r.roll),t.releaseTime=0,t.air=!0,t.bank=null,t.bankLock=.6,t.turn=0,t.i||i(a?S("\u8E6C\u58C1\u8DC3\u51FA","Wall jump"):S("\u8131\u79BB\u5899\u9762","Off the wall"),a?"pad":"land"),!1}r.age+=e;let l=ie((t.speed-36)/9,0,1),c=Gs+1.6+7.6*Sh(0,s)+ie((t.speed-45)*.13,0,1.55),u=ie((c-r.l)*2.5,-11,15.3);r.climb=Er(r.climb,l*u-(1-l)*8,5,e),r.l=ie(r.l+r.climb*e,0,Gs+fh-wt-2.3);let f=e*qg(Sh(0,t.speed*t.speed-r.climb*r.climb));return r.s=Qa(r.s+f*r.dir*(r.bend?Dt/(Dt-r.inset):1),Gn),r.travel+=f,Yg(t),r.l<=0&&r.climb<0&&(t.bank=null,t.bankLock=.36,t.turn=0,t.vy=0),!0}var{abs:io,min:ex,max:ro,sin:jg,cos:Kg,sqrt:El}=Math,Qg=[[1.24,.586,.56,.214,.58],[-1.22,.655,.635,.248,.647],[.89,1.08,.56,.391,.32],[-1.31,1.34,.57,.34,.19],[-.55,.76,.58,.5,.5],[.23,.86,.54,.52,.57],[-.36,1.44,.55,.36,.33],[.4,1.76,.36,.285,.299]];function so(t){let e=t.parts??(t.parts=Qg.map(()=>({}))),n=ie(t.vh*.016,-.19,.22),i=t.lean+(t.sway||0),r=Kg(i),s=jg(i),a=Kg(n),o=jg(n);for(let l=0;l<e.length;l++){let c=Qg[l],u=e[l],f=c[1]*r,p=c[0]*a-f*o,h=a*f+c[0]*o+.095*(1-r)-(t.landing||0)*.05,m=c[1]*s;if(u.x=t.x+p*t.f.x+h*t.u.x+m*t.r.x,u.y=t.y+p*t.f.y+h*t.u.y+m*t.r.y,u.z=t.z+p*t.f.z+h*t.u.z+m*t.r.z,u.f=c[2],u.r=c[3],u.h=c[4],t.bank||t.air&&t.releaseTilt){let x=1-t.u.y**2;u.h=El(c[4]**2*(1-x)+c[3]**2*x),u.r=El(c[3]**2*(1-x)+c[4]**2*x)}}return e}function Al(t,e,n,i,r,s){let a=ro(r-t.y,t.y-s,0),o=e.air?.065:.012;if(a>=t.h-o)return 0;let l=io(e.f.x*n+e.f.z*i),c=El(ro(0,t.r*t.r+(t.f*t.f-t.r*t.r)*l*l));return ro(0,(c+.03)*El(1-(a/t.h)**2)-o)}function np(t,e,n){t.rollRate=ie((t.rollRate||0)+e*n*10,-13,13),t.stress=ie((t.stress||0)+n,0,1.5),t.impact=ro(t.impact,ex(1,n*.94))}function tx(t,e){t.stress=ro(0,(t.stress||0)-e*.63),t.sway=t.sway||0,t.rollRate=((t.rollRate||0)-e*t.sway*132)*Math.exp(-e*5.9),t.sway=ie(t.sway+e*t.rollRate,-.85,.85)}function nx(t,e,n,i,r,s){if(io(t.y-e.y)>2.38||io(t.x-e.x)>4.4||io(t.z-e.z)>4.4)return;let a=so(t),o=so(e),l=0,c=0,u=0,f=0,p=0,h=0;for(let d of a)for(let v of o){let _=d.x-v.x,y=d.z-v.z,M=io(d.y-v.y),A=d.h+v.h-.06;if(M>=A||_*_+y*y>1.75)continue;let w=Math.hypot(_,y),R=w?_/w:1,T=w?y/w:0,E=(Al(d,t,R,T,d.y,d.y)+Al(v,e,R,T,v.y,v.y))*El(1-(M/A)**2)-w;E>l&&(l=E,c=R,u=T,f=(d.x+v.x)*.5,p=(d.y+v.y)*.5,h=(d.z+v.z)*.5)}if(!l)return;let m=ro(0,(e.f.x*e.speed-t.f.x*t.speed)*c+(e.f.z*e.speed-t.f.z*t.speed)*u),x=new ne(f,p,h),g=m*.58;for(let[d,v,_]of[[t,1,e],[e,-1,t]]){let y=c*d.r.x+u*d.r.z;d.bank||(d.x+=v*c*(l+.018)*.5,d.z+=v*u*(l+.018)*.5);let M=d.f.x*d.speed+c*v*g,A=d.f.z*d.speed+u*v*g,w=Math.atan2(M*d.r.x+A*d.r.z,M*d.f.x+A*d.f.z);if(d.bank||(d.yaw+=ie(w,-.38,.38)),d.speed=ie(Math.hypot(M,A),r,ex(s,d.speed+3)),m<2.5||d.bodyLock>0)continue;d.bodyLock=.2;let R=m*(.0125+.012*io(y))*(d.air?1.12:1);np(d,Math.sign(v*y)||v,R),d.spark=x.clone(),d.impactDir=new ne(c*v,0,u*v),d.stress>=1?(d.fall={side:Math.sign(y*v)||v,point:x.clone()},i(d,_,S("\u8F66\u8EAB\u91CD\u649E \xB7 \u5931\u8861\u6454\u8F66","Heavy hit \xB7 Lost balance"))):n(d.i?"":R>.53?S("\u5931\u8861\u3000\xB7\u3000\u7A33\u4F4F\u65B9\u5411","Unsteady \xB7 Ease off steering"):S("\u8F66\u8EAB\u78B0\u649E","Collision"),"bump",d)}}function br(t){let e=Math.max(.14,.34-t.jumpLock*.088);return t.boost?t.energy>e:!(t.clock<t.boostAfter)&&t.energy>=e+.17}function Ys(t,e,n,i,r){let s=e?25:n?57:i?45:36,a=e?11.5:n?4.7:i?3.2:2.4;return Math.max(25,s+(Math.max(25,t)-s)*Math.exp(-a*r))}function ni(t,e,n){if(e)return .69;let i=n>0?.43*Math.max(0,1-n/.32):0;return Math.max(1.72,2.42+(45-t)*.048)+i}var An=[],Tt=3.25,rp=6,Un=7;function Di(t,e,n,i,r,s,a="",o=s){let l=n-e,c=r-i,u=(h,m)=>a==="x"?(h-e)/l:a==="z"?(m-i)/c:0;function f(h,m){let x=ie(u(h,m),0,1);return s+(o-s)*x*x*(3-2*x)}let p={code:t,x0:e,x1:n,z0:i,z1:r,h:s,end:o,axis:a,height:f,sample:u,contains:(h,m)=>h>=e-1e-5&&h<=n+1e-5&&m>=i-1e-5&&m<=r+1e-5,up(h,m){let x=ie(u(h,m),0,1),g=6*x*(1-x)*(s-o);return new ne(a==="x"?g/l:0,1,a==="z"?g/c:0).normalize()}};return An.push(p),p}var bl=Di("BASE",-156,156,-156,156,0);for(let t of[-43,43])Di("LINK",-90,90,t-16,t+16,13),Di("R1",-135,-90,t-16,t+16,0,"x",13),Di("R1",90,135,t-16,t+16,13,"x",0);Di("WEST",-90,-58,-27,27,13);Di("EAST",58,90,-27,27,13);Di("R2",-58,-20,-14,14,13,"x",26);Di("R2",20,58,-14,14,26,"x",13);Di("CROWN",-20,20,-76,76,26);Di("R3",-20,20,76,138,26,"z",0);Di("R3",-20,20,-138,-76,0,"z",26);function jT(t,e,n){let i=bl,r=0;for(let s=1;s<An.length;s++){let a=An[s];if(!a.contains(t,e))continue;let o=a.height(t,e);o>r&&o<=n&&(i=a,r=o)}return i}var ax=t=>t<6.5?0:t<19.5?1:2;function sp(t,e,n){for(let i of An){if(!i.axis||!i.contains(t,e))continue;let r=i.height(t,e)-n;if(r>.6&&r<3.36)return i}return null}function ox(t,e=[0,150,0,0]){let[n,i,r,s=0]=e;Object.assign(t,{x:n,z:i,yaw:r,y:s,deck:bl,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,brakeTime:0,stress:0,sway:0,rollRate:0,bank:null,bankLock:0,releaseTilt:0,releaseTime:0,bodyLock:0,decision:0,top:0,plan:null,climbs:0}),Rr(t)}function Rr(t){let e=t.bank?Jg(t):t.air?new ne(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);if(t.bank?t.f.set(t.bank.vx,t.vy,t.bank.vz).normalize():t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.air&&t.releaseTilt){let r=ie(t.releaseTime/.34,0,1);t.u.applyAxisAngle(t.f,t.releaseTilt*(1-r*r*(3-2*r)))}t.r.crossVectors(t.f,t.u).normalize()}function ii(t,e,n,i){return t.district?yh(e,n,i,ao(t,e,n)):jT(e,n,i)}function KT(t){return t.district?t.layout?.depths??no:An}function ao(t,e,n){return t.district&&t.layout?.nearby?t.layout.nearby(e,n):KT(t)}function QT(t,e,n,i){let r=1/0;for(let s of ao(t,e,n)){if(s.solid===!1||s===bl||Math.max(s.end,s.h)<=i+.57||!s.contains(e,n))continue;let a=s.height(e,n);a>i+.57&&(r=Math.min(r,a-1.15))}return r}function e2(t,e,n,i){let r=t.deck,s=t.y,a=ii(t,t.x,t.z,s+(t.air?.015:.56)),o=a.height(t.x,t.z);!t.air&&o<s-.58&&(t.air=!0,t.vy=ie(t.vy,-7,8)),t.air&&(t.vy-=26*e,t.y+=t.vy*e);for(let l of ao(t,t.x,t.z)){if(l===bl||!l.contains(t.x,t.z))continue;let c=l.height(t.x,t.z),u=l.contains(t.p.x,t.p.z),f=u?l.height(t.p.x,t.p.z):c;if((u&&s>=f-.005||!u&&t.vy<=0&&s>=c-.18)&&c>=t.y&&c>=o&&t.air&&(a=l,o=c,t.vy=Math.min(t.vy,0)),l.solid===!1||l===a&&!t.air)continue;let p=c-3.36;if(s<=f-3.36+.005&&t.y>p&&c>o+.57&&t.air)t.y=Math.max(o,p),t.vy=-Math.abs(t.vy)*.21,t.impact=.34,t.spark=new ne(t.x,c-1.15,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":S("\u89E6\u78B0\u6865\u5E95","Hit the underside"),"ceiling",t));else if(c>t.y+(t.air?.015:.56)&&t.y>p+.002&&c>o+.56){if(u&&t.air&&s>=f-.005)continue;if(t.air&&t.vy<=0&&!u){t.x=t.p.x,t.z=t.p.z,t.speed*=.97,t.impact=.34,t.spark=new ne(t.x,t.y,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":S("\u64E6\u8FC7\u5E73\u53F0\u8FB9\u6CBF","Grazed the deck"),"ceiling",t));continue}if(i){i(t,null,S("\u649E\u4E0A\u6865\u6881\u4FA7\u58C1","Hit the bridge"));return}}}t.air&&t.y<=o+.001&&t.vy<=0&&(t.landing=ie(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land")),t.air||(t.y=o,t.vy=(o-s)/e,t.deck=a,r!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.top,t.y),t.h=t.air?Math.max(0,t.y-o):0,t.vh=t.air?t.vy:0}var $i=(t,e)=>Math.floor(t/7)+256*Math.floor(e/7);function wh(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>Un||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function t2(t,e,n){let i=t.trail,r=t.p.clone();r.addScaledVector(t.f,-1.62),r.cap=ie(QT(t,r.x,r.z,r.y)-r.y-.04,0,Tt),(t.bank||t.air&&t.releaseTilt)&&(r.normal=t.u.clone()),r.age=e,r.d=t.distance;let s=i.length<2||i[i.length-2].distanceToSquared(r)>1.21;if(s?i.push(r):i[i.length-1]=r,wh(t,e),i.length<2||!n)return;let a=i[i.length-2];if(s){a.rider=t;let o=a.normal||r.normal?8:5.8;for(let l=Math.floor((a.x-o)/7);l<=Math.floor((a.x+o)/7);l++)for(let c=Math.floor((a.z-o)/7);c<=Math.floor((a.z+o)/7);c++){let u=l+256*c,f=n.get(u);f||(f=[],n.set(u,f)),f.push(a)}}a.to=r,a.dx=r.x-a.x,a.dz=r.z-a.z,a.inv=1/(a.dx*a.dx+a.dz*a.dz+1e-6)}var ji=t=>ie(.43+t*.16,.43,1);function lx(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}var ix=new ne(0,1,0),cx=new ne,ap=new ne,op=new ne,ux=new ne,xi=new ne,zn=new ne,ip=new hi(cx,op,ap),hx=new hi(ap,op,ux);function fx(t,e,n,i){let r=t.normal||ix,s=e.normal||ix;cx.copy(t).addScaledVector(r,.034),ap.copy(e).addScaledVector(s,.034),op.copy(t).addScaledVector(r,n),ux.copy(e).addScaledVector(s,i)}function n2(t,e,n,i,r,s,a,o){if(Math.abs(t.y-n.y)>6)return null;fx(n,i,r,s);let l=null;for(let c of a)for(let u of[ip,hx]){u.closestPointToPoint(c,xi);let f=zn.subVectors(c,xi).length();if(f<3.1&&e!==t&&(t.near=!0),f<4.5&&(!t.shine||f<t.shine.d)&&(t.shine={d:f,owner:e,at:xi.clone()}),f>.8)continue;f>1e-5?zn.multiplyScalar(1/f):(u.getNormal(zn),zn.dot(t.f)>0&&zn.negate());let{x:p,y:h,z:m}=zn,x=Math.hypot(p,m),g=x>1e-5?Al(c,t,p/x,m/x,c.y,c.y):0,d=Math.hypot(g*x,h*(c.h-(t.air?.065:.012)))-f;if(d<=o)continue;let v=-zn.dot(t.f)-(t.air?h*t.vy/Math.max(1,t.speed):0);o=d,l={owner:e,y:n.y,impactY:xi.y,age:n.age,nx:p,ny:h,nz:m,into:v,x:xi.x,z:xi.z,depth:o}}return l}function Rl(t,e,n,i,r,s){if(!t.alive)return;let a=so(t),o=Math.sin(t.yaw),l=-Math.cos(t.yaw),c=e?.trail,u=null,f=0;for(let y=s?s.length:c.length-1;y>0;y--){let M=s?s[y-1]:c[y-1],A=s?M.to:c[y];if(s&&(e=M.rider,c=e.trail,!c.length||M.age<c[0].age)||(e===t||e===t.simulation)&&t.distance-M.d<5.4||Math.abs(t.x-M.x)>(M.normal||A.normal?7.9:5.6)||Math.abs(t.z-M.z)>(M.normal||A.normal?7.9:5.6))continue;let w=A.x-M.x,R=A.z-M.z,T=w*w+R*R;if(T<1e-7)continue;let E=Math.sqrt(T),k=c[c.length-1].d,z=Math.min(M.cap??Tt,Tt*ji(k-M.d)),U=Math.min(A.cap??Tt,Tt*ji(k-A.d));if(M.normal||A.normal){let O=n2(t,e,M,A,z,U,a,f);O&&(f=O.depth,u=O);continue}for(let O of a){let V=O.x-M.x,H=O.z-M.z,L=ie((V*w+H*R)/T,0,1),N=V-L*w,Z=H-L*R,ae=M.y+(A.y-M.y)*L+.034,te=M.y+(A.y-M.y)*L+z+(U-z)*L;if(O.y-O.h>=te||O.y+O.h<=ae||te<ae+.04)continue;let xe=Math.sqrt(N*N+Z*Z);if(xe<3.1&&e!==t&&(t.near=!0),xe<4.5&&(!t.shine||xe<t.shine.d)&&(t.shine={d:xe,owner:e,at:new ne(M.x+w*L,(te+ae)*.5,M.z+R*L)}),xe>.8)continue;let Ie=-R/E,Oe=w/E;Ie*N+Oe*Z<0&&(Ie=-Ie,Oe=-Oe),(L===0&&M===c[0]||L===1&&A===c[c.length-1])&&xe>.001&&Math.abs(o*Ie+l*Oe)>.535&&(Ie=N/xe,Oe=Z/xe);let J=Al(O,t,Ie,Oe,ae,te)-xe;if(J<=f)continue;let F=-(o*Ie+l*Oe);f=J,u={owner:e,y:ae-.034,impactY:ie(O.y,ae,te),age:M.age+(A.age-M.age)*L,nx:Ie,nz:Oe,into:F,x:M.x+w*L,z:M.z+R*L}}}if(!u)return;e=u.owner;let{nx:p,nz:h,into:m,x,z:g,impactY:d}=u;if(m>.535&&m*t.speed>7.5)return dx(t,u,r);t.spark=new ne(x,d,g),t.impactDir=new ne(p,u.ny||0,h),t.simulation||(e.flare={at:t.spark.clone(),remaining:.44,power:.9});let _=Math.max(0,m)*1.09;_>0&&(t.bank||(t.yaw=Math.atan2(o+p*_,-l-h*_)),t.turn*=.24,t.speed=Math.max(25,t.speed*Math.sqrt(Math.max(0,1-m*m))*.996)),t.bank||(t.x+=p*(f+.032),t.z+=h*(f+.032)),t.grind=.22,t.near=!0,t.cool<=0&&(t.cool=.093,m>.09&&np(t,Math.sign(p*t.r.x+h*t.r.z)||1,Math.min(.18,m*.36)),i(t.i?"":S("\u4FA7\u64E6  \xB7  \u6ED1\u79BB","Glanced off"),"graze",t)),Rr(t)}function dx(t,e,n){let{owner:i,x:r,impactY:s,z:a,nx:o,ny:l,nz:c}=e;t.spark=new ne(r,s,a),t.impactDir=new ne(o,l||0,c),t.simulation||(i.flare={at:t.spark.clone(),remaining:.44,power:2.45}),t.strike={...e,owner:i.i},t.impact=1,n(t,i)}var cs=new Oa,rx=new ne;function i2(t,e){let n=t.wallStart;if(!n||!e)return null;rx.copy(t.p).addScaledVector(t.u,.85),cs.origin.copy(n),cs.direction.subVectors(rx,n);let i=cs.direction.length();if(!i)return null;cs.direction.multiplyScalar(1/i);let r=i,s=null;for(let a of e){let o=a.rider,l=o.trail,c=a.to;if(!l.length||a.age<l[0].age||o===t&&t.distance-a.d<5.4)continue;let u=i+(a.normal||c.normal?Tt:0);if(Math.abs(a.x-n.x)>u+Math.abs(a.dx)||Math.abs(a.z-n.z)>u+Math.abs(a.dz)||Math.abs(a.y-n.y)>i+Tt+Math.abs(c.y-a.y))continue;let f=l.at(-1).d,p=Math.min(a.cap??Tt,Tt*ji(f-a.d)),h=Math.min(c.cap??Tt,Tt*ji(f-c.d));if(!(Math.max(p,h)<.074)){fx(a,c,p,h);for(let m of[ip,hx]){if(!cs.intersectTriangle(m.a,m.b,m.c,!1,xi))continue;let x=n.distanceTo(xi);if(x>r)continue;let g=m.getBarycoord(xi,zn);if(!g)continue;let d=m===ip?g.z:1-g.y;p+(h-p)*d<.074||(m.getNormal(zn),zn.dot(cs.direction)>0&&zn.negate(),r=x,s={owner:o,x:xi.x,z:xi.z,impactY:xi.y,y:a.y+(c.y-a.y)*d,age:a.age+(c.age-a.age)*d,nx:zn.x,ny:zn.y,nz:zn.z,into:-zn.dot(cs.direction)})}}}return s}function px(t,e,n=0){if(t.bank)return;let i,r=!1;for(let s of ao(t,t.x,t.z))if(!(s===bl||s.solid===!1||!t.air&&(t.deck===s||s.road&&t.deck.road===s.road))&&!(Math.max(s.end,s.h)<t.y+.57||Math.min(s.end,s.h)>t.y+3.89)&&!(t.x<s.x0-2||t.x>s.x1+2||t.z<s.z0-2||t.z>s.z1+2)){i??(i=so(t));for(let a of i){if(!s.contains(a.x,a.z))continue;let o=s.height(a.x,a.z),l=a.y+a.h-(o-1.15);if(o<=t.y+.57||l<.001)continue;let c=0,u=0,f=0;if(s.separation?[c,u,f]=s.separation(t.x,t.z,a):t.x<s.x0?(c=-1,f=a.x-s.x0):t.x>s.x1?(c=1,f=s.x1-a.x):t.z<s.z0?(u=-1,f=a.z-s.z0):t.z>s.z1&&(u=1,f=s.z1-a.z),!c&&!u)if(t.air&&l<t.h&&l<.58)t.y-=l+.008,t.vy=Math.min(t.vy,-.4),t.h=Math.max(0,t.h-l-.008);else{let h=s.up(a.x,a.z),m=Math.hypot(h.x,h.z);if(m<.01)continue;c=-h.x/m,u=-h.z/m,f=Math.min(.55,l*h.y/m)}t.cool<=0&&(t.cool=.16,t.spark=new ne(a.x,o-1.15,a.z),t.impactDir=new ne(c,c||u?0:-1,u),t.impact=.22,e(t.i?"":S("\u6865\u6CBF\u64E6\u78B0","Grazed the bridge"),"ceiling",t));let p=t.f.x*c+t.f.z*u;if(p<0){let h=Math.atan2(t.f.x-p*c*1.04,-t.f.z+p*u*1.04);t.yaw+=ie(Math.atan2(Math.sin(h-t.yaw),Math.cos(h-t.yaw)),-.34,.34),t.turn*=.45}t.x+=c*(f+.074),t.z+=u*(f+.074),Rr(t),so(t),r=!0}}r&&n<3&&px(t,e,n+1)}function mx(t,e,n,i){for(let r of t.bikes){if(!r.alive){wh(r,t.time);continue}r.near=!1,r.shine=null;for(let o of t.bikes)r.alive&&o.alive&&r.i<o.i&&nx(r,o,n,i,25,57);if(!r.alive)continue;Rr(r);let s=t.grid.get($i(r.x,r.z));if(s&&Rl(r,null,e,n,i,s),!r.alive)continue;if(Rr(r),px(r,n),r.district&&!r.bank&&ht(r.x,r.z)<=wt){if(tp(r,n,i),!r.alive)continue;Rr(r)}let a=i2(r,t.grid.get($i(r.x,r.z)));if(a){r.p.set(a.x,a.impactY,a.z).addScaledVector(r.u,-.85),r.p.addScaledVector(cs.direction,-.001),r.x=r.p.x,r.y=r.p.y,r.z=r.p.z,dx(r,a,i);continue}t2(r,t.time,t.grid)}}function us(t,e,n,i,r){if(t.cool=Math.max(0,t.cool-e),t.bodyLock=Math.max(0,t.bodyLock-e),t.bankLock=Math.max(0,t.bankLock-e),t.releaseTilt&&(!t.air||(t.releaseTime+=e)>=.34)&&(t.releaseTilt=0),tx(t,e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.bank&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=rp,t.energy-=.32;let l=t.y>=(t.layout?.base??0)+7&&!t.deck.axis&&ii(t,t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?S("\u98DE\u964D","Dive"):S("\u8DC3\u5347","Jump"),"pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=ie(t.energy+e*(t.boost?-.34:.088),0,1);let s=n.steer||0;if(t.turn=Er(t.turn,s,t.turn*s<0?15:10,e),t.brakeTime=t.braking?t.brakeTime+e:0,t.speed=Ys(t.speed,t.braking,t.boost,n.gas,e),t.bank&&$g(t,e,n,i)){t.roll+=e*t.speed,t.distance+=e*t.speed,t.lean=Er(t.lean,0,12,e),Rr(t);return}let a=ni(t.speed,t.air,t.brakeTime);t.yaw+=e*(t.turn*a+t.sway*1.16),t.lean=Er(t.lean,t.turn*(t.air?.29:.81),9,e);let o=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*o,t.z-=Math.cos(t.yaw)*o,t.roll+=e*t.speed,t.distance+=e*t.speed,Zg(t,i)){Rr(t);return}if(e2(t,e,i,r),!!t.alive&&(tp(t,i,r),!!t.alive&&(Rr(t),!t.district&&!t.air&&sp(t.x,t.z,t.y)))){r(t,null,S("\u649E\u4E0A\u5761\u9053\u4FA7\u58C1","Hit the ramp"));return}}function r2(t,e,n){if(!e.air||e.h<2||e.bank)return;let i=e.x-n.x,r=e.z-n.z;for(let s of t.grid.get($i(e.x,e.z))||[]){if(s.rider.team===e.team||s.normal||s.to.normal||t.time-s.age>Math.min(1.6,Un))continue;let a=i*s.dz-r*s.dx;if(Math.abs(a)<1e-6)continue;let o=s.x-n.x,l=s.z-n.z,c=(o*s.dz-l*s.dx)/a,u=(o*r-l*i)/a;if(c<0||c>1||u<0||u>1)continue;let f=s.y+(s.to.y-s.y)*u,p=h=>Math.min(h.cap??Tt,Tt*ji(s.rider.distance-h.d));if(Math.abs(f-(e.y-e.h))<1.5&&e.y>f+p(s)*(1-u)+p(s.to)*u)return s.rider}}function gx(t,e){let n=t.bikes.map(o=>({x:o.x,z:o.z})),i=new Map,r=new Map;function s(o,l){if(t.classic||t.mode!==2&&o.i!==0)return;let c=n[o.i],u=o.alive&&r2(t,o,c);if(c.x=o.x,c.z=o.z,!o.alive){i.delete(o);return}if(u&&!i.has(o)){let p=t.bikes.filter(h=>h!==u&&h.alive&&h.team!==o.team&&o.p.distanceToSquared(h.p)<484);i.set(o,{at:l,kind:"vault",team:u.team,target:o.i,ids:[u.i,...p.map(h=>h.i)],score:(t.mode===1?73:44)+Math.min(30,p.length*15)})}let f=i.get(o);f&&!o.air&&l-f.at>=54&&(e(f),i.delete(o))}function a(o,l,c){if(t.mode!==2&&!(t.mode===1&&o.i===0)||!o.alive||t.classic)return;let u=r.get(o);u&&c.at-u.at<=1200&&e({kind:"chain",final:c.final,doubleAir:u.kind==="air"&&c.kind==="air",airAt:u.kind==="air"?u.at:c.kind==="air"?c.at:null,at:c.at,opening:u.at,team:o.team,target:o.i,ids:[u.target,l.i],score:132+(10-(c.at-u.at)/120)*3+(c.final?30:0)}),r.set(o,c)}return{observe:s,finish:a}}var{abs:Ge,sin:qn,cos:Nn,hypot:Ir,min:hs,max:yi,sign:Ki}=Math,lt=(t,e)=>(e.x-t.x)*qn(t.yaw)-(e.z-t.z)*Nn(t.yaw),ot=(t,e)=>(e.x-t.x)*Nn(t.yaw)+(e.z-t.z)*qn(t.yaw),tt=(t,e)=>Ir(e.x-t.x,e.z-t.z)+Ge(t.y-e.y)*2,bn=(t,e,n)=>[t.x+qn(t.yaw)*e+Nn(t.yaw)*n,t.z-Nn(t.yaw)*e+qn(t.yaw)*n],xt=t=>ie(t.speed,25,57),Cn=t=>!t.air&&!t.bank&&t.energy>=.32&&t.jumpLock<=0,fs=26,vx=15.8,yx=2*vx/fs;function vi(t,e,n=0){let i=t.turn*ni(xt(t),t.air,t.brakeTime)*hs(e*.5,.22),r=xt(t)*e;return bn(t,Nn(i)*r,qn(i)*r+n)}function s2(t){let e=yx;for(let n=0;n<3;n++){let[i,r]=vi(t,e),s=ii(t,i,r,t.y+.1).height(i,r);e=(t.vy+Math.sqrt(yi(0,t.vy**2+2*fs*(t.y-s))))/fs}return ie(e,0,2.4)}function a2(t,e,n,i){let r=e.target,s=p=>hs(...n.map(h=>tt(h,p))),a=s(r),l=i.filter(p=>p!==r).map(p=>{let h=s(p),m=n.some(x=>x.task&&x.target===p);return{o:p,distance:h,cost:h+(p.team===r.team?0:12)-(m?25:0)}}).sort((p,h)=>p.cost-h.cost).filter(p=>p.cost<155||i.length===2&&a>100),c=l[0],u=n.length;return c?a<60&&c.distance>105&&tt(r,c.o)>110?[[r,u]]:u===2?[[r,1],[c.o,1]]:u===3?[[r,2],[c.o,1]]:l[1]?.cost<105?[[r,2],[c.o,1],[l[1].o,1]]:c.cost>85||!Cn(r)&&!r.air&&Cn(c.o)?[[r,3],[c.o,1]]:[[r,2],[c.o,2]]:[[r,u]]}function o2(t,e,n,i,r){if(e===1)return["mark"];if(e===2)return i?["press","drop"]:t.air?["press","catch"]:n.every(a=>lt(t,a)<-8)?["left","right"]:["press","cross"];if(e===4&&r)return["press","seal","drop",t.air||Cn(t)?"catch":"reserve"];let s=["press","cross",t.air||Cn(t)?"catch":"seal"];return i&&(e===4||t.air||Cn(t))&&(s[2]="drop"),e===4&&s.push(i&&(Cn(t)||t.air)?"catch":s[2]==="seal"?"reserve":"seal"),s}function l2(t,{role:e,o:n,laneSign:i,preferred:r}){let s=lt(n,t),a=ot(n,t),o={mark:15,press:-3,cross:27,catch:55,seal:18,reserve:62,drop:35,left:10,right:10}[e],l=e==="left"?-6:e==="right"?6:0,c=Ir(s-o,a-l)+Ge(n.y-t.y)*2;if(i){let u=Nn(n.yaw-t.yaw),f=s+.5*(xt(t)*u-xt(n));c=Ir(f,a-i*4)+Ge(n.y-t.y)*3+24*(1-u)+(a*i<-1.5?46:0),r===t&&(c-=120)}else e==="press"&&(c+=18*(1-Nn(n.yaw-t.yaw))+Ge(a)*.45);return(e==="cross"||e==="catch")&&(c+=yi(0,6-s)*.72+Ge(Ge(a)-14)*.3,c+=yi(0,-lt(t,n)-o)*.2,e==="catch"&&!Cn(t)&&!t.air&&(c+=10),e==="cross"&&t.air&&(c+=35)),e==="drop"&&(c+=r===t?-170:t.y>n.y+7||t.air&&t.takeoff?.dive?-100:85),(t.bank||t.deck.axis)&&(c+=e==="press"||e==="cross"?24:0),t.target===n&&(c-=12,t.role===e&&(c-=t.task?.until>t.clock?75:i?5:15)),c}function c2(t,e){if(t.bank||t.deck.axis)return;let n=[];for(let s of e){if(s.bank||s.deck.axis||Ge(s.y-t.y)>5.5)continue;let a=lt(t,s),o=ot(t,s),l=s.target===t&&s.task?.laneSign;if(a<-47||a>(l?15:9)||Ge(o)>31||Nn(s.yaw-t.yaw)<(l?.5:.73))continue;let c=l&&s.air&&s.task.phase==="vault",u=c||Ge(o)<.8?l:Ki(o);if(!u)continue;let f=Ir(a,o)-(s.role==="press"&&s.target===t?9:0);n.push({b:s,lane:u,u:a,w:o,rank:f,switching:c})}n.sort((s,a)=>s.rank-a.rank);let i=n.find(s=>!s.switching&&s.u>-24&&Ge(s.w)<19);if(!i)return;let r=n.find(s=>s.lane!==i.lane);if(!r&&!t.air&&Ge(t.turn)<.16&&Ge(i.w)<8&&ht(t.x,t.z)>66&&(r=n.find(({b:s,u:a,w:o})=>s!==i.b&&Cn(s)&&s.energy>.62&&Ge(s.y-t.y)<1&&a<hs(i.u-8,-7)&&a>-21&&Ge(o)>4&&Ge(o)<10&&Ge(qn(s.yaw-t.yaw))<.22&&o*qn(s.yaw-t.yaw)<.35)),r)return{a:i,partner:r}}function u2(t,e,n){if(!n||n.bank)return;for(let c=n.trail.length-1;c>0;c--){let u=n.trail[c],f=n.trail[c-1];if(t.time-u.age>.72)break;let p=ot(e,u),h=ot(e,f);if(p*h>0||Ge(p-h)<.46*Ir(u.x-f.x,u.z-f.z)||p===h)continue;let m=p/(p-h),x=lt(e,u)*(1-m)+lt(e,f)*m,g=u.y*(1-m)+f.y*m;if(x>2&&x<35&&Ge(e.y-g)<2.6)return x/xt(e)}let i=n.yaw-e.yaw,r=qn(i)*xt(n);if(Ge(r)<xt(n)*.46)return;let s=-ot(e,n)/r;if(s<-.16||s>1.05)return;let o=(lt(e,n)+Nn(i)*xt(n)*s)/xt(e);if(o<.09||o>1.5||s>o-.065)return;let l=n.air?n.y+n.vy*s-.5*fs*s*s:n.y;if(!(l-e.y>2.6||l-e.y<-Tt))return o}function h2(t,e){if(t.bank||t.air||e.bank||e.deck.axis||e.y-t.y<1||Ge(t.turn)>.55)return;let[n,i]=bn(e,4.85,0);if(!e.air&&ii(e,n,i,e.y+.1).height(n,i)>e.y-5)return;let r=e.air?e.vy:Cn(e)?3.4:0,s=(r+Math.sqrt(r*r+2*fs*(e.y-t.y)))/fs,a=ot(t,e);if(s<.09||s>1.85||Ge(a)<4)return;let o=1/0,l;for(let c of[.28,.43,.58]){let[u,f]=vi(t,s+c);if(ht(u,f)<18||Ge(ii(e,u,f,e.y+.1).height(u,f)-t.y)>1.5)continue;let p=u-e.x,h=f-e.z,m=Ir(p,h),x=(m+1.62)/s;if(x<27||x>57||Ge(a)<m*.55)continue;let g=(e.f.x*p+e.f.z*h)/m;if(g<Nn(hs(.45,s*.32)))continue;let d=Ge(x-xt(e))+(1-g)*80;d<o&&(o=d,l={goal:[u+p*12/m,f+h*12/m],v:x,jump:!e.air&&Cn(e)})}return l}function f2(t,e){if(t.bank||e.bank||t.air||e.air||e.deck.axis||Ge(e.y-t.y)>2)return;let n=lt(t,e),i=ot(t,e),r=e.yaw-t.yaw;if(n<-12||n>78||Ge(i)<9||Ge(i)>52||qn(r)*Ki(i)>-.16)return;let s=Math.acos(Nn(r));if(s<.65)return;let a=ni(xt(e),!1,e.brakeTime),o=xt(e)/a,l=o*(1-Nn(r))+xt(e)*.075*Ge(qn(r)),c=n+o*Ge(qn(r))-xt(t)*(s/a+.075);if(!(c<-15||c>12||Ge(Ge(i)-l-5)>8))return vi(t,(n+o*Ge(qn(r))+18)/xt(t),Ki(i)*5)}function d2(t,e,n,i,r){let s=lt(e,t),a=ot(e,t),o=s+.3*(xt(t)*Nn(e.yaw-t.yaw)-xt(e)),l=ie(12+Ge(a)*.38,13,22),c=r?12:ie(4.1+Ge(e.turn)*1.6+yi(0,-s-6)*.18,4.1,8);if(n.laneSign=i,a*i<-1.5&&!r){n.phase="vault",n.goal=bn(e,s+26,i*6),n.jump=Cn(t),n.boost=t.air&&s<-8;return}n.phase=r?"peel":i<0?"pincerLeft":"pincerRight",n.goal=vi(e,ie((s+l)/xt(e),.12,.8),c*i);let u=(r?-8:n.role==="press"?-1.6:2.4)-o;n.boost=!r&&(u>3.5||e.boost&&u>-.5),n.coast=u<-.8,n.slow=u<-5&&t.speed>e.speed-3}function p2(t,e){let n=e.map(o=>t.map(l=>l2(l,o))),i=1/0,r,s=[];function a(o,l,c){if(o===e.length){c<i&&(i=c,r=s.slice());return}for(let u=0;u<t.length;u++)l&1<<u||(s[o]=t[u],a(o+1,l|1<<u,c+n[o][u]))}return a(0,0,0),r}function cp(t,e,n,i,r,s){let a=e.target===n&&e.role===i.role&&e.task;if(a?.until>t.time&&a.phase===s&&Nn(a.heading-n.yaw)>.8){Object.assign(i,{goal:a.goal,until:a.until,heading:a.heading,phase:s,meet:a.meet});return}let o=ot(n,e),[l,c]=vi(n,r),u=Ir(l-e.x,c-e.z),f=ie(14/yi(u,1),.2,2);i.goal=[l+(l-e.x)*f,c+(c-e.z)*f],i.phase=s,i.meet=t.time+r,i.boost=u>xt(e)*(r-.18),u<26&&Ge(o)>3&&r>.15&&(i.until=t.time+ie(u/xt(e)+.13,.24,.65),i.heading=n.yaw)}function xx(t,e,n,i){let r=s2(n);if(Cn(e)&&!e.deck.axis&&Ge(e.y-n.y)<6&&r>.48)for(let s=.36;s<hs(r,.96);s+=.05){let[a,o]=vi(n,s),l=a-e.x,c=o-e.z,u=Ir(l,c),f=u/xt(e);if(f<.16||f>s-.09||f>.78||ht(a,o)<24||(l*e.f.x+c*e.f.z)/u<.965||Ge(qn(e.yaw-n.yaw))<.43)continue;let h=n.y+n.vy*s-.5*fs*s*s,m=e.y+vx*f-.5*fs*f*f;if(!(h<e.y+Tt||m>h+.9||m+Tt<h+.35)){cp(t,e,n,i,s,"leap"),i.jump=!0,i.boost=!1;return}}if(e.air&&e.task?.phase==="leap"&&e.target===n&&e.task.meet>t.time){i.phase="leap",i.goal=e.task.goal,i.meet=e.task.meet;return}cp(t,e,n,i,yi(.18,r),"landing")}function lp(t,e,n){if(n.length>=2&&e.air){let h=n.find(m=>m.role==="catch");if(h){let m=x=>{let g={role:"catch"};return xx(t,x,e,g),!x.bank&&g.phase==="leap"&&tt(x,e)<145&&ht(...g.goal)>12};if(!m(h.b)){let x=n.find(g=>(g.role==="press"||g.role==="seal")&&m(g.b));x&&([h.b,x.b]=[x.b,h.b])}}}let i=h=>n.find(m=>m.role===h)?.b,r=i("catch")||i("drop"),s=i("press"),o=(s&&s.role==="press"&&s.target===e&&Ge(ot(e,s))<1.6?s.task?.wing:Ki(s&&ot(e,s)))||1,l=i("cross")||i("drop"),c=n.length>=3&&!e.air?u2(t,e,l):void 0,u=n.length>=3&&n.some(({b:h})=>tt(e,h)<20&&Nn(e.yaw-h.yaw)>.8),f=r&&tt(r,e)<110&&lt(e,r)>10,p=.7;if(l){let h=lt(e,l),m=ot(e,l);p=ie(yi(h/xt(e),Ge(m)/xt(l)+.28),.25,1.65),l.target===e&&l.task?.phase==="cut"&&l.task.until>t.time&&(p=yi(.08,l.task.meet-t.time))}for(let{b:h,role:m,rescue:x,laneSign:g,preferred:d,lowCut:v}of n){let _=h.target===e&&h.role===m&&h.task,y=lt(e,h),M=ot(e,h),A=tt(h,e),w={role:m,phase:"approach",wing:o,boost:!1,coast:!1,slow:!1},R=u&&(m==="press"||m==="seal")&&f2(e,h);if(m==="break")w.phase="escape",w.helper=x.helper.i,w.goal=x.exit,w.boost=!0;else if(m==="relief")w.phase=x.phase,w.protect=x.rider.i,w.goal=x.goal,w.boost=y<10&&x.distance>14;else if(v&&h===d)w.phase="dropCut",w.goal=v.goal,w.jump=v.jump,w.boost=v.v>47,w.coast=v.v<39,w.slow=h.speed>v.v+4;else if(g&&h===d)d2(h,e,w,g,c<.68);else if(R)w.phase="merge",w.goal=R;else if(m==="press")w.phase="shadow",w.goal=vi(e,ie((y+14)/xt(e),.2,.68),o*3.8),w.boost=y<-7||e.boost&&y<0,w.coast=y>-2||h.speed>e.speed+4&&y>-6,w.slow=y>1&&h.speed>e.speed-2;else if(m==="cross"||m==="mark"){let T=m==="cross"&&r&&!f&&Cn(e);w.since=_?.since??t.time;let E=T&&t.time-w.since<.55&&y<24,k=Ki(M)||-o;if(!E&&(_?.phase==="cut"&&_.until>t.time||y>5&&Ge(M)<65&&y>Ge(M)*.45&&A<95)){let z=m==="cross"?p:ie(yi(y/xt(e),Ge(M)/xt(h)+.23),.25,1.5);cp(t,h,e,w,z,"cut")}else w.phase=E?"wait":"overtake",w.goal=vi(e,ie((y+40)/xt(e),.6,2),k*(m==="mark"?5:10)),w.boost=y<12,w.coast=E&&y>14}else if(m==="catch")if(e.air)xx(t,h,e,w);else if(c&&n.length===4&&Cn(e)&&Cn(h)&&y>4&&Ge(M)>5){let T=c+.32;w.phase="cover",w.crossing=c,w.goal=vi(e,T,Ki(M)*ie((Ge(M)-xt(h)*yi(0,c-.32))*.45,3,14)),w.boost=y<xt(e)*T-16,w.coast=y>xt(e)*T}else{let T=p+yx-.4;w.phase="cover",w.goal=vi(e,T,(Ki(M)||-o)*ie(10+y-xt(e)*T,8,24)),w.boost=y<xt(e)*T-28,w.coast=y>xt(e)*T-10}else if(m==="seal"||m==="reserve"){let T=m==="reserve";w.phase=T?"backstop":"squeeze",w.goal=vi(e,T?1.55:.65,T?o*12:-o*6),w.boost=y<(T?32:4),w.coast=!T&&y>12}w.active=!!w.goal&&A<145&&!e.bank&&!h.bank&&!h.deck.axis&&(Ge(h.y-e.y)<7||w.phase==="dropCut")&&ht(...w.goal)>12,(h.target!==e||h.role!==m||h.task?.phase!==w.phase||h.task?.active!==w.active)&&(h.decision=0,h.counter=null,h.cut=null),h.target=e,h.role=m,h.task=w}}function m2(t,e,n,i){if(t.mode!==0)return;let r=o=>!o.bank&&!o.air&&!o.deck.axis&&!o.deck.road,s=1/0,a;for(let o of n){if(!r(o))continue;let l=o===t.me&&(!t.autopilot||t.mapPilot),c=[],u=[];for(let h of i){if(!r(h)||Ge(h.y-o.y)>2||tt(o,h)>38)continue;let m=ot(o,h),x=lt(o,h);x<-4&&lt(h,o)>4&&Ge(ot(h,o))<14&&o.f.dot(h.f)>.7&&c.push(h),Ge(x)<15&&Ge(m)>3&&Ge(m)<26&&qn(h.yaw-o.yaw)*Ki(m)<-.15&&o.f.dot(h.f)>0&&u.push(h)}let f=u.some(h=>ot(o,h)*ot(o,u[0])<0),p=!Cn(o)||o.stress>.28;if(!(!f&&c.length<2&&!(c.length&&(l||p)&&tt(o,c[0])<(l?38:25)))){for(let h of n)if(!(h===o||h===t.me&&!t.autopilot||!r(h)||Ge(h.y-o.y)>2||tt(h,o)>75||h.escapeUntil>t.time))for(let m of f?u:c){let x=ot(o,m),g=Ki(ot(o,h))||Ki(x)||1;if(f&&g*x<0)continue;let d=ie(tt(h,m)/xt(h),.38,.85),[v,_]=vi(m,d+.16),y=yi(4.5,g*ot(o,{x:v,z:_})-5),M=hs(lt(o,{x:v,z:_}),xt(o)*d-(f?0:7)),A=bn(o,M,g*y),w=bn(o,38,-g*(f?4:13));if(ht(...A)<14||ht(...w)<14)continue;let R=Ir(A[0]-h.x,A[1]-h.z),T=lt(h,{x:A[0],z:A[1]})/yi(R,1);if(R>68||T<-.45)continue;let E=R+(1-T)*18+tt(o,m)*.5+(x*g<0?24:0)-(l?120:0)-(p?12:0)-(f||c.length>1?18:0)-(h.task?.protect===o.i&&h.target===m?20:0);E>=s||(s=E,a={rider:o,helper:h,o:m,goal:A,exit:w,distance:R,phase:f?"screen":"rescue"})}}}return a}function _x(t,e,n,i){if(!t.district||n.length<2)return!1;let r=m2(t,e,n,i);if(r){let{rider:u,helper:f,o:p}=r;if(lp(t,p,[{role:"break",b:u,rescue:r},{role:"relief",b:f,rescue:r}]),n=n.filter(h=>h!==u&&h!==f),!n.length)return!0;if(u===t.me&&(!t.autopilot||t.mapPilot)&&i.length>1&&(i=i.filter(h=>h!==p),e.target===p&&(e.target=i.reduce((h,m)=>{let x=g=>hs(...n.map(d=>tt(d,g)));return x(h)<=x(m)?h:m}))),n.length===1)return lp(t,e.target,[{role:"mark",b:n[0]}]),!0}let s=hs(...n.map(u=>tt(u,e.target)));if(!r&&s>(n.some(u=>u.task)?185:155)&&i.length>2)return!1;let a=a2(t,e,n,i),o=new Set(n),l=a.flatMap(([u,f])=>{let p=f>1&&n.find(g=>o.has(g)&&(g.y-u.y>7||g.air&&g.task?.phase==="dropCut"&&g.target===u)&&tt(g,u)<115&&!g.bank),h;if(f===4){for(let g of n)if(!(g.y-u.y<7&&!(g.air&&g.task?.phase==="dropCut"&&g.target===u))&&!(tt(u,g)>=145)&&(h=h2(u,g),h)){p=g;break}}let m=f>=3&&f===n.length&&c2(u,n),x=o2(u,f,n,p,h);return f===3&&m?.partner&&!u.air&&!p&&x.includes("catch")&&!n.some(g=>lt(u,g)>10&&tt(u,g)<85)&&(x[2]="seal"),x.includes("drop")&&o.delete(p),x.map(g=>h&&g==="drop"?{role:g,o:u,preferred:p,lowCut:h}:m&&x.includes("seal")&&g==="press"?{role:g,o:u,laneSign:m.a.lane,preferred:m.a.b}:m?.partner&&g==="seal"?{role:g,o:u,laneSign:-m.a.lane,preferred:m.partner.b}:{role:g,o:u})}),c=p2(n,l);l.forEach((u,f)=>u.b=c[f]);for(let[u]of a)lp(t,u,l.filter(f=>f.o===u));return!0}function Th({tape:t,tasks:e}){let n=t.map(()=>0),i=e.map(()=>0);return(r,s)=>{let a=r.i,o=e[a][i[a]];if(o?.[0]===s.stepN){i[a]++;let[,f,p,h,m,x]=o;r.target=s.bikes[f],r.role=p,r.task=h?{active:!0,phase:h,goal:m==null?null:[m,x]}:null}let l=t[a][n[a]];if(l?.[0]!==s.stepN)return r.intent;n[a]++;let[,c,u]=l;return{steer:c,gas:!!(u&1),brake:!!(u&2),boost:!!(u&4),jump:!!(u&8)}}}var Il=[[0,S("\u65B0\u661F","Rookie"),"#e1edff"],[10,S("\u9010\u5149\u8005","Chaser"),"#75ffdf"],[30,S("\u7834\u9635\u8005","Breaker"),"#75cdff"],[60,S("\u591C\u884C\u8005","Phantom"),"#ddb0ff"],[120,S("\u6781\u5149\u4E4B\u5DC5","Aurora"),"#ffcf68"]];function Pl(t,e){let n=(t.deadAt??e)+t.kills*10,i=0;for(;i+1<Il.length&&n+1e-6>=Il[i+1][0];)i++;let[,r,s]=Il[i],a=Il[i+1]?.[0],o=Il[i][0],l=a?Math.max(0,(n-o)/(a-o)):1;return{tier:i,name:r,color:s,progress:l}}var Sx=7;function kl(t){return!!t.training&&t.me.alive&&!!t.lesson?.passed}function g2(t){return t.mode===1&&t.district&&t.bikes.length===5&&t.over&&!t.training&&!t.assisted&&!t.broadcast&&!t.replay&&!t.classic&&!t.archived&&!t.usedPilot&&t.stepN>0}var Mx=(t,e)=>e.ticks-t.ticks||e.kills-t.kills,x2=t=>Number.isSafeInteger(t?.ticks)&&t.ticks>0&&Number.isSafeInteger(t.seed)&&Number.isInteger(t.kills)&&t.kills>=0&&t.kills<=4;function wx(t=()=>localStorage){let e=new Map,n=s=>s===2?"rift.breakout.v2.2":"rift.breakout.v1."+s;function i(s){if(e.has(s))return{rows:e.get(s),temporary:!0};let a;try{a=t().getItem(n(s))}catch{return{rows:[],temporary:!0}}let o=[];try{let l=JSON.parse(a);Array.isArray(l)&&(o=l.filter(x2).sort(Mx).slice(0,10))}catch{}return{rows:o,temporary:!1}}function r(s){if(!g2(s))return null;let a=s.district,o={ticks:s.stepN,kills:s.me.kills,seed:s.seed},{rows:l}=i(a),c=!l.length||o.ticks>l[0].ticks,u=[...l,o].sort(Mx).slice(0,10);try{t().setItem(n(a),JSON.stringify(u)),e.delete(a)}catch{e.set(a,u)}return{best:c,rank:u.indexOf(o)+1,record:u[0],temporary:e.has(a)}}return{read:i,submit:r}}var Pr={cover:S("\u63A9\u62A4\u6211","Cover Me"),guide:S("\u6307\u6325\u6211","Guide Me"),ignore:S("\u5FFD\u7565\u6211","Ignore Me")};function ds(t){let e=t.me,n=e.target;return t.squadMode!=="guide"||!e.alive||!n?.alive||t.over?null:e.squad.some(i=>i!==e&&i.alive&&i.target===n)?n:null}function up(t,e){let n=u=>Math.hypot(u.x-t.x,u.z-t.z),i=e.y-t.y,r=e,s="";if(Math.abs(i)>8&&!e.air&&!t.air)if(s=i>0?S("\u4E0A\u5761","Ramp up"):S("\u4E0B\u5C42","Ramp down"),t.deck.road){let u=t.deck.road,f=(t.layout?.mouths??ls).find(p=>p.road===u&&p.up===i<0);r={x:f.x-f.fx*16,z:f.z-f.fz*16}}else{let u=1/0;for(let f of t.layout?.mouths??ls){if(f.up!==i>0||Math.abs(f.y-t.y)>1)continue;let p=n(f)+Math.hypot(f.x-e.x,f.z-e.z)*.6;p<u&&(r=f,u=p)}r===e?s=S("\u98DE\u964D","Dive"):n(r)<14&&(r={x:r.x+r.fx*30,z:r.z+r.fz*30})}let a=r.x-t.x,o=r.z-t.z,l=Math.atan2(a*Math.cos(t.yaw)+o*Math.sin(t.yaw),a*Math.sin(t.yaw)-o*Math.cos(t.yaw));return{direction:Math.abs(l)<.22?S("\u2191 \u76F4\u884C","\u2191 Straight"):Math.abs(l)>2.45?l<0?S("\u21B6 \u5DE6\u6389\u5934","\u21B6 U-turn left"):S("\u21B7 \u53F3\u6389\u5934","\u21B7 U-turn right"):l<0?S("\u2196 \u5DE6\u8F6C","\u2196 Turn left"):S("\u2197 \u53F3\u8F6C","\u2197 Turn right"),cue:s,metres:Math.round(n(e))}}var hp=-Math.PI/2,fp=[null,[[0,76,0],[10,74,0]],[[0,86,0],[-4,99,0],[55,-22,hp]],[[0,90,0],[70,-5,hp],[86,-26,hp],[16,-1,0]],[[-8,82,0],[38,34,0],[0,70,0]]];function Tx(t){t.lesson={passed:!1,callTick:null};for(let e of t.bikes)e.speed=36;if(t.training===3){t.me.jumpLock=rp,t.me.energy=0;let e=t.bikes[3];e.alive=!1,e.standby=!0,e.speed=45,t.left--}t.allies=t.me.squad.filter(e=>e.alive).length}function Ex(t){if(!(t.training<3||t.lesson.callTick!=null||t.over||t.replay||t.broadcast||!t.me.alive))return t.lesson.callTick=t.stepN+1,Pr[t.training===3?"cover":"guide"]}function Ax(t){if(t.lesson.callTick===t.stepN)if(t.training===3){t.squadMode="cover";let e=t.bikes[3];e.standby=!1,e.alive=!0}else t.squadMode="guide",t.me.target=t.bikes[1].target=t.bikes[2]}function Cx(t,e){if(t.training===2&&e.i===1)return{steer:0,gas:!0,jump:e.z<5};if(t.training===4&&t.lesson.sealed){if(e.i===1)return{steer:e.yaw>-1.32?-1:0};if(e.i===2)return{steer:t.lesson.deflected?e.yaw<.26?.65:0:e.yaw>-.235?-.5:0}}return{steer:0,gas:t.training===3&&e.i===3}}function bx(t){let{me:e,lesson:n,bikes:[,i,r,s]}=t;if(!e.alive||t.usedPilot&&!t.replay){t.over=!0;return}switch((e.intent.gas||e.boost)&&e.speed>=41&&(n.fast=!0),t.training){case 1:n.fast&&e.turn>.6&&e.yaw>=.7&&!e.air&&(n.cut=!0),n.passed=!!n.cut&&i.strike?.owner===e.i,(e.z<-98||i.z<-100)&&(t.over=!0);break;case 2:{let a=r.trail;n.fast&&e.air&&e.takeoff?.z>r.z&&e.z<=r.z&&e.wallStart.z>r.z&&e.y>Tt&&a.length&&e.x>=a.at(-1).x&&e.x<=a[0].x&&(n.cleared=!0),n.passed=!!n.cleared&&!e.air&&e.z<r.z-6&&Math.abs(e.x)>4&&Math.abs(e.yaw)>.2&&(!i.alive||e.p.distanceTo(i.p)>12),(e.z<-110||!n.cleared&&e.z<r.z-5)&&(t.over=!0);break}case 3:n.passed=t.squadMode==="cover"&&i.strike?.owner===s.i&&r.strike?.owner===s.i,(e.z<-40||s.deadAt!=null)&&(t.over=!0);break;case 4:if(t.squadMode==="guide"&&!n.sealed){let a=r.x-e.x,o=!e.air&&a>2&&a<12&&Math.abs(e.yaw)<.3&&Math.abs(r.z-e.z)<10;n.ticks=o?(n.ticks??0)+1:0,n.ticks>=24&&r.z-e.z>=2&&n.fast&&(n.sealed=!0)}n.sealed&&r.grind&&r.x<0&&(n.deflected=!0),n.passed=!!n.deflected&&r.strike?.owner===i.i,(!i.alive||r.z<-145)&&(t.over=!0);break}n.passed&&(t.over=!0)}var Rx={regular:.18,elite:.06};function y2(t,e){let n=e.mistakeTrials=(e.mistakeTrials??0)+1;return qs(Math.imul(t.seed,2654435761)^Math.imul(e.i+1,2246822507)^Math.imul(n,3266489909))}function _2(t,e,n){return e==="turn"?{...t,steer:n*.85+t.steer*.15}:{...t,gas:!1,boost:!1}}function Ix(t,e,n,i,r,s){if(!e.district||e.replay||t.simulation||e.mistakes===!1||!t.i&&!e.autopilot)return n;let a=e.time,o=t.target,l=t.mistake?.until>a?t.mistake:null;if(!l&&(a<.8||a<t.nextTrial||a<t.squad.recoverUntil))return n;if(!o?.alive||t.air||t.bank||t.deck.axis||t.deck.road||t.speed<32||n.jump||n.brake||n.hook||n.bend||t.escapeUntil>a||t.regroupUntil>a||t.yieldUntil>a||i.at!==1/0||i.cost>4||ht(t.x,t.z)<38||(o.x-t.x)**2+(o.z-t.z)**2>50**2||Math.abs(t.y-o.y)>7||l&&o.i!==l.target)return l&&(t.mistake=null),n;let c=l?.kind??(Math.abs(n.steer-t.turn)>.43?"turn":"coast"),u=l?.turn??t.turn;if(c==="coast"&&(t.boost||!l&&!n.gas))return n;let f=_2(n,c,u),p=s(t,e,f,r);if(p.at!==1/0||p.cost>4)return l?t.mistake=null:t.nextTrial=a+.2,n;if(!l){let h=y2(e,t),m=t.elite?Rx.elite:Rx.regular;if(t.nextTrial=a+1.6,h()>=m)return n;let x=(c==="turn"?.26:.4)+.12*h();t.mistake={kind:c,turn:u,since:a,until:a+x*(t.elite?.72:1),target:o.i},t.nextTrial=a+6,t.squad.recoverUntil=a+1.2}return f}var ri=X,It=(t,e,n)=>Math.max(e,Math.min(t,n)),kr=(t,e)=>(t%e+e)%e,Lr=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),kx=Math.PI*2,co=15,ps=156,pp=2,M2=new ri(0,1,0),S2=[[0,0,180],[0,0,73],[0,0,-80],[25,3,-170],[117,15,-237],[234,26,-234],[319,34,-164],[336,32,-60],[267,34,8],[143,38,12],[0,34,0],[-132,24,16],[-238,15,104],[-246,6,210],[-174,1,279],[-92,-3,255],[-83,-5,166],[-139,-5,63],[-205,3,-62],[-200,16,-172],[-287,31,-218],[-393,42,-153],[-410,49,-6],[-349,54,149],[-360,59,277],[-305,62,381],[-173,58,427],[-32,44,378],[2,21,293]],Eh=new ll(S2.map(t=>new ri(...t)),!0);Eh.arcLengthDivisions=6e3;Eh.updateArcLengths();var yn=Eh.getLength(),lo=Math.round(yn/2),dp=yn/lo,Ll=t=>Eh.getPointAt(kr(t,lo)/lo),Px=Array.from({length:lo},(t,e)=>{let n=Ll(e),i=Ll(e+1).sub(Ll(e-1)).normalize(),r=i.clone().cross(M2).normalize(),s=Ll(e+5).add(Ll(e-5)).addScaledVector(n,-2).dot(r)/(25*dp*dp),a=It(s*17,-.26,.26);return r.applyAxisAngle(i,a),{p:n,f:i,r,u:r.clone().cross(i).normalize(),k:s}});function Ah(t){let e=kr(t,yn)/dp,n=Math.floor(e)%lo,i=Px[n],r=Px[(n+1)%lo];return e%=1,{p:i.p.clone().lerp(r.p,e),f:i.f.clone().lerp(r.f,e).normalize(),r:i.r.clone().lerp(r.r,e).normalize(),u:i.u.clone().lerp(r.u,e).normalize(),k:i.k+(r.k-i.k)*e}}var Lx=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i),w2=Array.from({length:15},(t,e)=>({s:64+yn*e/15,x:[0,7,-6,-8,5,8,0,-7,7,-5,0,6,-6,5,-4][e],jump:e==3||e==10}));function mp(t){return w2[kr(Math.round((kr(t,yn)-64)*15/yn),15)]}var Dl=[],gp=3.25,T2=6,xp=13;function zi(t,e,n,i,r,s,a="",o=s){let l=n-e,c=r-i,u=(h,m)=>a==="x"?(h-e)/l:a==="z"?(m-i)/c:0;function f(h,m){let x=It(u(h,m),0,1);return s+(o-s)*x*x*(3-2*x)}let p={code:t,x0:e,x1:n,z0:i,z1:r,h:s,end:o,axis:a,height:f,sample:u,contains:(h,m)=>h>=e-1e-5&&h<=n+1e-5&&m>=i-1e-5&&m<=r+1e-5,up(h,m){let x=It(u(h,m),0,1),g=6*x*(1-x)*(s-o);return new ri(a==="x"?g/l:0,1,a==="z"?g/c:0).normalize()}};return Dl.push(p),p}var Dx=zi("BASE",-ps,ps,-ps,ps,0);for(let t of[-43,43])zi("LINK",-90,90,t-16,t+16,13),zi("R1",-135,-90,t-16,t+16,0,"x",13),zi("R1",90,135,t-16,t+16,13,"x",0);zi("WEST",-90,-58,-27,27,13);zi("EAST",58,90,-27,27,13);zi("R2",-58,-20,-14,14,13,"x",26);zi("R2",20,58,-14,14,26,"x",13);zi("CROWN",-20,20,-76,76,26);zi("R3",-20,20,76,138,26,"z",0);zi("R3",-20,20,-138,-76,0,"z",26);function zl(t,e,n){let i=Dx,r=0;for(let s=1;s<Dl.length;s++){let a=Dl[s];if(!a.contains(t,e))continue;let o=a.height(t,e);o>r&&o<=n&&(i=a,r=o)}return i}function vp(t,e,n){for(let i of Dl){if(!i.axis||!i.contains(t,e))continue;let r=i.height(t,e)-n;if(r>.6&&r<3.36)return i}return null}function zx(t,e=[0,150,0,0]){let[n,i,r,s=0]=e;Object.assign(t,{x:n,z:i,yaw:r,y:s,deck:Dx,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,decision:0,top:0,plan:null,climbs:0}),Ul(t)}function Ul(t){let e=t.air?new ri(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.r.crossVectors(t.f,t.u).normalize()}function E2(t,e,n){let i=t.deck,r=t.y,s=zl(t.x,t.z,r+(t.air?.015:.56)),a=s.height(t.x,t.z);if(!t.air&&a<r-.58&&(t.air=!0,t.vy=It(t.vy,-7,8)),t.air){t.vy-=26*e,t.y+=e*t.vy;for(let o of Dl){if(!o.axis||!o.contains(t.x,t.z))continue;let l=o.height(t.x,t.z),c=o.height(t.p.x,t.p.z);l>=t.y&&l>=a&&r>=c-.001&&o.contains(t.p.x,t.p.z)?(s=o,a=l,t.vy=Math.min(t.vy,0)):r<=c-3.36&&l-t.y<3.36&&o.contains(t.p.x,t.p.z)&&(t.y=Math.max(a,l-3.36),t.vy=-Math.abs(t.vy)*.28,t.impact=.18)}t.y<=a+.001&&t.vy<=0&&(t.landing=It(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land"))}t.air||(t.y=a,t.vy=(a-r)/e,t.deck=s,i!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.y,t.top),t.h=t.air?t.y-a:0,t.vh=t.air?t.vy:0}var yp=(t,e)=>Math.floor(t/7)+64*Math.floor(e/7);function Ux(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>xp||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function A2(t,e,n){let i=t.trail,r=t.p.clone();r.addScaledVector(t.f,-1.62),r.age=e,r.d=t.distance;let s=i.length<2||i[i.length-2].distanceToSquared(r)>1.21;if(s?i.push(r):i[i.length-1]=r,Ux(t,e),i.length<2||!n)return;let a=i[i.length-2];if(s){a.rider=t;for(let o=Math.floor((a.x-5.8)/7);o<=Math.floor((a.x+5.8)/7);o++)for(let l=Math.floor((a.z-5.8)/7);l<=Math.floor((a.z+5.8)/7);l++){let c=o+64*l,u=n.get(c);u||(u=[],n.set(c,u)),u.push(a)}}a.to=r,a.dx=r.x-a.x,a.dz=r.z-a.z,a.inv=1/(a.dx*a.dx+a.dz*a.dz+1e-6)}var C2=t=>It(.43+t*.16,.43,1);function Nx(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}function b2(t,e,n,i,r,s){if(!t.alive)return;let a=e?.trail,o=Math.sin(t.yaw),l=-Math.cos(t.yaw),c=null,u=0;for(let d=s?s.length:a.length-1;d>0;d--){let v=s?s[d-1]:a[d-1],_=s?v.to:a[d];if(s&&(e=v.rider,a=e.trail,!a.length||v.age<a[0].age)||e===t&&t.distance-v.d<5.4||Math.abs(t.x-v.x)>6||Math.abs(t.z-v.z)>6)continue;let y=_.x-v.x,M=_.z-v.z,A=y*y+M*M;if(A<1e-7)continue;let w=Math.sqrt(A);for(let R of[1.32,.66,0,-.66,-1.32]){let T=t.x+R*o-v.x,E=t.z+R*l-v.z,k=It((T*y+E*M)/A,0,1),z=T-k*y,U=E-k*M,O=v.y+(_.y-v.y)*k,V=t.y+R*t.f.y,H=a[a.length-1].d-v.d-(_.d-v.d)*k;if(V>O+gp*C2(H)-.06||V+1.86<O+.08)continue;let L=Math.hypot(z,U);L<3.1&&e!==t&&(t.near=!0),L<4.5&&(!t.shine||L<t.shine.d)&&(t.shine={d:L,owner:e,at:new ri(v.x+y*k,O+1.35,v.z+M*k)});let N=.535-L;if(N<=u)continue;let Z=-M/w,ae=y/w;Z*z+ae*U<0&&(Z=-Z,ae=-ae),(k===0&&v===a[0]||k===1&&_===a[a.length-1])&&L>.001&&Math.abs(o*Z+l*ae)>.535&&(Z=z/L,ae=U/L);let xe=-(o*Z+l*ae);u=N,c={owner:e,y:O,age:v.age+(_.age-v.age)*k,nx:Z,nz:ae,into:xe,x:v.x+y*k,z:v.z+M*k}}}if(!c)return;e=c.owner;let{nx:f,nz:p,into:h,x:m,z:x}=c;if(e.flare={at:new ri(m,t.y+.68,x),remaining:.44},h>.535&&h*t.speed>7.5){t.strike={...c,owner:e.i},r(t,e);return}let g=Math.max(0,h)*1.09;g>0&&(t.yaw=Math.atan2(o+f*g,-l-p*g),t.turn*=.24,t.speed*=Math.max(.63,Math.sqrt(Math.max(0,1-h*h))*.996)),t.x+=f*(u+.032),t.z+=p*(u+.032),t.grind=.22,t.near=!0,t.spark=new ri(m,t.y+.68,x),t.cool<=0&&(t.cool=.18,i(t.i?"":S("\u4FA7\u64E6  \xB7  \u6ED1\u79BB","Glanced off"),"graze",t)),Ul(t)}function R2(t,e,n){let i=t.x-e.x,r=t.z-e.z;if(Math.abs(t.y-e.y)>1.78||Math.hypot(i,r)>4)return;let s=1.07,a,o;for(let c of[-1.17,0,1.17])for(let u of[-1.17,0,1.17]){let f=i+c*t.f.x-u*e.f.x,p=r+c*t.f.z-u*e.f.z,h=Math.hypot(f,p);h<s&&(s=h,a=h?f/h:1,o=h?p/h:0)}if(s>=1.07)return;let l=Math.max(0,((e.f.x*e.speed-t.f.x*t.speed)*a+(e.f.z*e.speed-t.f.z*t.speed)*o)*.56);for(let[c,u]of[[t,1],[e,-1]]){c.x+=u*a*(1.08-s)*.5,c.z+=u*o*(1.08-s)*.5;let f=c.f.x*c.speed+a*u*l,p=c.f.z*c.speed+o*u*l,h=Math.atan2(f*c.r.x+p*c.r.z,f*c.f.x+p*c.f.z);c.yaw+=It(h,-.21,.21),c.speed=Math.max(5,Math.min(c.speed+2,Math.hypot(f,p))),c.cool<=0&&l>2&&(n(c.i?"":S("\u8F66\u8EAB\u78B0\u649E","Collision"),"hit",c),c.cool=.37,c.impact=.22),Ul(c)}}function Fx(t,e,n,i){for(let r of t.bikes){if(!r.alive){Ux(r,t.time);continue}r.near=!1,r.shine=null;for(let a of t.bikes)a.alive&&r.i<a.i&&R2(r,a,n);let s=t.grid.get(yp(r.x,r.z));s&&b2(r,null,e,n,i,s),r.alive&&(Ul(r),A2(r,t.time,t.grid))}}function Ch(t,e,n,i,r){if(t.cool=Math.max(0,t.cool-e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=T2,t.energy-=.32;let l=t.y>=7&&!t.deck.axis&&zl(t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?S("\u98DE\u964D","Dive"):S("\u8DC3\u5347","Jump"),"pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=It(t.energy+e*(t.boost?-.34:.088),0,1);let s=n.steer||0;t.turn=Lr(t.turn,s,t.turn*s<0?15:10,e);let a=n.brake?12:t.boost?42:n.gas?33:22;t.speed=Lr(t.speed,a,t.braking?5.8:t.boost?3.5:1.75,e),t.yaw+=e*t.turn*(t.air?.62:n.brake?3.1:t.boost?1.52:2.08),t.lean=Lr(t.lean,t.turn*(t.air?.29:.81),9,e);let o=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*o,t.z-=Math.cos(t.yaw)*o,t.roll+=e*t.speed,t.distance+=e*t.speed,E2(t,e,i),Ul(t),Math.max(Math.abs(t.x),Math.abs(t.z))>ps-.54){r(t);return}if(!t.air&&vp(t.x,t.z,t.y)){r(t,null,S("\u649E\u4E0A\u5761\u9053\u4FA7\u58C1","Hit the ramp"));return}}var Ox=()=>{};function _p(t){return{...t,p:t.p.clone(),f:t.f.clone(),u:t.u.clone(),r:t.r.clone(),bank:t.bank?{...t.bank}:null,parts:null,flare:null,simulation:t,shortcut:t.shortcut?{...t.shortcut}:null,climb:t.climb?{...t.climb}:null}}function bh(t,e,n){let i=_p(t),r=e.classic?Ch:us,s=[];function a(){let m=i.p.clone().set(i.x,i.y,i.z);n&&(m.right=i.r.clone(),m.up=i.u.clone()),s.push(m)}a();let o={...t.intent},l,c;n&&(i.squad=Object.assign([],t.squad),i.squad[i.squad.indexOf(t)]=i,l={...e,me:i,autopilot:!0,bikes:e.bikes.map(m=>m===t?i:m)},t.target?.alive&&(c=bh(t.target,e),i.target={...t.target,p:t.target.p.clone()},l.bikes[i.target.i]=i.target),i.plan=null,i.decision=0);let u=t.task?.active&&t.task.goal,f=u&&!t.task.drive&&["shadow","overtake","squeeze","cover","backstop","wait","pincerLeft","pincerRight"].includes(t.task.phase),p=()=>{i.alive=!1},h=1/60;for(let m=0;m<120&&i.alive;m++){if(i.clock=e.time+m*h,n&&m%12===0){if(l.time=i.clock,c){let x=c[Math.min(m/2,c.length-1)],g=l.bikes[t.target.i];g.p.copy(x),g.x=x.x,g.y=x.y,g.z=x.z,f&&(i.task={...t.task,goal:[u[0]+x.x-t.target.x,u[1]+x.z-t.target.z]})}o={...n(i,l)}}else if(m>0&&(o.jump=!1),m%12===10&&(o.brake=!1),!n&&m>=21&&!i.bank&&(o.steer=0,u)){let x=u[0]-i.x,g=u[1]-i.z,d=x*Math.sin(i.yaw)-g*Math.cos(i.yaw);d>4&&(o.steer=ie(1.94*Math.atan2(x*Math.cos(i.yaw)+g*Math.sin(i.yaw),d)-i.turn*.16,-1,1))}if(r(i,h,o,Ox,p),!e.classic&&i.alive){let x=e.grid.get($i(i.x,i.z));x&&Rl(i,null,h,Ox,p,x.filter(g=>i.clock-g.age<=Un))}i.alive&&m%2===1&&a()}return s}var I2=()=>{},Bx=1/30,Gx=18,Rh=27,Wx=(t,e)=>(t.x-e.x)**2+(t.z-e.z)**2<72**2;function Xx(t,e,n,i){let r=_p(e),s={...n},a=[];for(let o=0;o<=i;o++){if(o>0){if(r.clock=t.time+o*Bx,o>5&&(s.brake=!1),o>11&&!s.bend&&(s.steer=0),us(r,Bx,s,I2,()=>{r.alive=!1}),!r.alive)break;s.jump=!1}a.push({x:r.x,y:r.y,z:r.z,fx:r.x+1.35*r.f.x,fz:r.z+1.35*r.f.z,tx:r.x-1.62*r.f.x,tz:r.z-1.62*r.f.z,ty:r.y-1.62*r.f.y})}return a}function Vx(t,e){return t.y-e.ty>=Tt||e.ty-t.y>=1.85?1/0:(t.fx-e.tx)**2+(t.fz-e.tz)**2}function Hx(t,e,n){let i=0,r=n?Rh:Gx;for(let s=1;s<=r&&s<t.length&&s<e.length;s++){let a=t[s],o=e[s];if(Math.abs(a.y-o.y)<1.9){let l=(a.x-o.x)**2+(a.z-o.z)**2;if(l<2.65**2)return(n?150:80)-s;n&&s>=6&&l<5**2&&(i=28)}for(let l=0;l<s;l++){let c=Math.min(Vx(a,e[l]),Vx(o,t[l]));if(c<1.52**2)return(n?190:120)-s;n&&s>=6&&c<3**2&&(i=28)}}return i}function P2(t,e,n,i){let{bike:r,input:s}=e;if(e.manual||r.air||r.bank||s.jump||r.escapeUntil>t.time||r.deck.axis||r.deck.road)return[];let a=t.bikes.filter(u=>u.alive&&u.team!==r.team&&Wx(r,u)),o=[],l=(u,f)=>{let p=n(r,t,u,a);if(p.at!==1/0||p.cost>10)return;let h=Xx(t,r,u,i);h.length<=i||o.push({input:u,path:h,cost:f+p.cost*.6+(r.task?.drive?4:0)})},c=i===Rh?[-1,-.5,-.24,0,.24,.5,1]:[-1,0,1];for(let u of c){let f=6+Math.abs(u-(s.steer||0))*3;u!==s.steer&&l({gas:!0,steer:u,boost:s.boost,brake:s.brake},f),(!s.boost||i===Rh)&&!s.brake&&r.speed>32&&!(r.releaseUntil>t.time)&&l({gas:!0,steer:u,brake:!0},f+3)}return r.jumpLock<=0&&r.energy>=.36&&!s.boost&&!s.brake&&l({gas:!0,steer:s.steer,jump:!0},21),o}function k2(t,e,n){let i=[],r=new Set,s=e.some(h=>h.manual)?Rh:Gx,a=0,o=e.map(()=>[]);function l(h){var g;let{bike:m,input:x}=e[h];return(g=o[h])[0]??(g[0]={input:x,path:Xx(t,m,x,s),cost:0})}for(let h=1;h<e.length;h++)for(let m=0;m<h;m++){let x=e[h].manual||e[m].manual;if(x?tt(e[h].bike,e[m].bike)>112:!Wx(e[h].bike,e[m].bike))continue;let g=Hx(l(h).path,l(m).path,x);i.push({i:h,j:m,player:x}),g&&(r.add(h),r.add(m),a+=g)}if(!a)return;for(let h of r)o[h].push(...P2(t,e[h],n,s));let c=e.map(()=>[]);for(let{i:h,j:m,player:x}of i){let g=o[h].map(d=>o[m].map(v=>Hx(d.path,v.path,x)));c[h].push({j:m,table:g})}let u=[],f;function p(h,m){if(!(m>=a)){if(h===e.length){a=m,f=u.slice();return}for(let x=0;x<Math.max(1,o[h].length);x++){u[h]=x;let g=o[h][x]?.cost||0;for(let{j:d,table:v}of c[h])g+=v[x][u[d]];p(h+1,m+g)}}}p(0,0),f?.forEach((h,m)=>{if(!h)return;let x=e[m],g=x.bike;x.input=g.plan=o[m][h].input,x.yielding=!0,g.mistake=null,g.counter=null,g.decision=g.yieldUntil=t.time+.099,g.task&&(g.task.mate=null)})}function L2(t,e){let n=[];for(let s of e){let a=s.bike;if(!(e.length<3||s.manual||a.bank||a.shortcut||a.perchAt>t.time||a.climbAfter>t.time)&&!(a.task?.active&&!a.deck.axis)){if(a.deck.axis||a.air||a.y>24){a.levelOrder&&n.push({b:a,cost:-500-a.y,m:a.rampOrder});continue}for(let o of t.layout?.mouths??ls){if(!o.up||Math.abs(o.y-a.y)>1)continue;let l=o.x-a.x,c=o.z-a.z,u=Math.hypot(l,c),f=o.fx*a.f.x+o.fz*a.f.z,p=u+Math.hypot(o.x-a.target.x,o.z-a.target.z)*.36+(1-f)*46+Math.max(0,-l*o.fx-c*o.fz)*.8-a.y*6-(o===a.rampOrder?95:0)-(a.levelOrder===2?50:0);n.push({b:a,cost:p,m:o})}}}n.sort((s,a)=>s.cost-a.cost);let i=new Set;for(let{bike:s}of e)s.levelOrder=e.length>=3?0:null,s.rampOrder=null;let r=2;for(let{b:s,m:a}of n)if(!(s.levelOrder||a&&i.has(a))&&(s.levelOrder=Math.min(r--,t.layout?.top??2),s.rampOrder=a,a&&i.add(a),r<=4-e.length))break}function D2(t){if(t.length===1)return t[0].role==="duel"?S("\u6B8B\u5C40\u5BF9\u51B3","Duel"):t[0].role==="attack"?S("\u4E3B\u52A8\u622A\u51FB","Intercept"):S("\u5355\u8F66\u5E94\u6218","Solo");let e=t.find(i=>i.role==="relief");if(e)return e.bike.task.phase==="screen"?S("\u62C6\u89E3\u5939\u51FB","Break pincer"):S("\u63A9\u62A4\u7A81\u56F4","Cover escape");if(t.some(i=>i.role==="runner"))return S("\u7ED5\u8DEF\u622A\u51FB","Flank");let n=new Map;for(let{target:i}of t)n.set(i,(n.get(i)||0)+1);return n.size===1?["","",S("\u53CC\u8F66\u5939\u51FB","Pincer"),S("\u4E09\u8F66\u5C01\u9501","Triple block"),S("\u5168\u961F\u5408\u56F4","Encircle")][t.length]:[...n.values()].sort((i,r)=>r-i).join("\uFF0B")+S(" \u5206\u9632"," split")}var Ih=class{approach(e,n){if(e.length<2)return 0;let i=e.slice().sort((s,a)=>tt(s,n)-tt(a,n)).slice(0,2),r=0;for(let s of i){let a=n.x-s.x,o=n.z-s.z;r+=6*(1-(s.f.x*a+s.f.z*o)/Math.max(1,Math.hypot(a,o)))}return r-(n.jumpLock>1.5?8:0)}coordinate(e,n,i,r,s){s(e,n,i,r);let a=i.map(o=>({bike:o,target:o.target,role:o.role,manual:o===e.me&&!e.autopilot}));L2(e,a),this.plan={time:e.time,focus:n.target,orders:a,tactic:D2(a),pending:!0}}drive(e,n,i,r){if(!this.plan)return;let{orders:s,pending:a}=this.plan,o=a;for(let l of s){let c=l.bike;if(c.clock=e.time,l.manual&&!a){let u=this.lastInput;o=n.steer!==u.steer||n.brake!==u.brake||n.boost!==u.boost||n.jump!==u.jump||n.gas!==u.gas}l.manual&&o&&(this.lastInput={...n}),l.input=l.manual?n:i(c,e)}o&&s.length>1&&k2(e,s,r),this.plan.pending=!1;for(let l of s)l.bike.intent=l.input}};var{abs:un,sign:uo,min:Sp,max:qx,hypot:Jx,sin:Yx,cos:Zx,atan2:z2}=Math,U2=(t,e)=>t.f.x*e.dz-t.f.z*e.dx,Dr=(t,e)=>Jx(t.x-e.x,t.z-e.z),Nl=(t,e)=>t.f.x*(e.x-t.x)+t.f.z*(e.z-t.z);function Ph(t){if(t.bank||t.y<-.1||t.y>6||t.deck.road)return null;let e=ht(t.x,t.z);if(e<15||e>119)return null;let n=Li(t.x,t.z),i=Ot(n),r=U2(t,i);return un(r)<.77?null:{s:n,d:e,p:i,dir:uo(r)}}function kh(t,e,n){let i=2*_t+eo*(1-n/Dt),r=t.s-t.p.q*Tn,s=t.p.q*i+Sp(2*_t,r)+qx(0,r-2*_t)*(1-n/Dt),a=Qa(s+e*t.dir,4*i),o=a%i,l=Math.floor(a/i)*Tn+Sp(o,2*_t)+qx(0,o-2*_t)/(1-n/Dt),c=Ot(l);return{x:c.x+c.dx*n,z:c.z+c.dz*n}}var wp=(t,e,n=0,i=0)=>t.point(e===1?n:Xs-n,i),$x=(t,e)=>e.dir===1?e.road.s(t.x,t.z):Xs-e.road.s(t.x,t.z);function jx(t,e,n,i){let r=e.runner;if(r?.alive&&r.shortcut){let u=r.shortcut;if($x(r,u)>=0||u.enemy.alive&&Ph(u.enemy))return;r.shortcut=null}if(e.runner=null,n.length<2||!i||!t.district)return;let s=Ph(i);if(!s||s.p.bend||s.d>95||!n.some(u=>u!==r&&Dr(u,i)<110&&u.f.dot(i.f)>.68))return;let o=1/0,l=null,c;for(let u of Lg)for(let f of[-1,1]){let p=wp(u,f),h=wp(u,-f),m=Nl(i,p);if(m>175||m<-208||Dr(i,p)>231)continue;let x=f===1?u.sx:0,g=f===1?0:u.sz;if(x*i.f.x+g*i.f.z<.87)continue;let v=(2*(_t-Dg)+Math.PI*.5*(Dt-s.d)+m)/ie(i.speed,38,53);for(let _ of n){if(!_.i&&!t.autopilot||_.air||_.bank||_.deck.road||t.time<_.noCutUntil)continue;let y=ht(_.x,_.z),M=Nl(_,p);if(y<52||y>104||M<36||M>200||_.f.dot(i.f)<.84)continue;let A=Dr(_,p);if(A>218||A-M>28)continue;let w=0;for(let E of t.bikes){if(!E.alive||E===_||Dr(_,E)>52)continue;let k=ht(E.x,E.z);k>y+1&&k<101&&Nl(_,E)>-7&&w++}let R=v-(A+Xs+38)/ie(_.speed,41,52);if(R<.45||w>1)continue;let T=w*48+(100-y)*1.6+un(R-2.7)*6-(_.elite?5:0);T<o&&(o=T,l=_,c={road:u,dir:f,enemy:i,issued:t.time,gain:R,exit:h,offset:ie((y-84)*.45,-8,8)*f})}}l&&(e.runner=l,l.shortcut=c,l.plan=null,l.counter=null)}function Zs(t,e,n=!1,i=!1){let r=e.x-t.x,s=e.z-t.z,a=z2(r*Zx(t.yaw)+s*Yx(t.yaw),r*Yx(t.yaw)-s*Zx(t.yaw));return{steer:ie(a*1.98-t.turn*.16,-1,1),gas:!i,boost:n&&un(a)<.45}}function Mp(t,e){t.shortcut=null,t.noCutUntil=e.time+3,t.squad.runner===t&&(t.squad.runner=null)}function N2(t,e){let n=t.shortcut;if(!n)return null;let i=$x(t,n),r=n.road.w(t.x,t.z);if(t.bank||t.y<-.01||e.time-n.issued>21||!n.arrived&&i>20&&i<Xs-10&&un(r)>vn+5)return Mp(t,e),null;if(!n.arrived&&i<Xs-1){let l=i<-46?-24:i<-19?4:i+41;return Zs(t,wp(n.road,n.dir,l,n.offset),i>16&&i<Xs-95&&n.gain<2&&(t.boost||t.energy>.54))}n.arrived=!0;let s=1/0,a=null,o;for(let l of e.bikes){if(!l.alive||l.team===t.team||l.bank||l.deck.road||l.y>5||t.squad.commander&&l!==t.target)continue;let c=Ph(l);if(!c)continue;let u=n.dir===1?-l.f.z*n.road.sz:-l.f.x*n.road.sx,f=Dr(t,l);if(u<.43||f>350||Nl(l,t)<-25)continue;let p=t.squad.some(m=>m.alive&&m!==t&&Dr(m,l)<58&&m.f.dot(l.f)>.6),h=f-(p?80:0)-(n.enemy===l?28:0)-(t.squad.target===l?22:0);h<s&&(s=h,a=l,o=c)}if(a){n.enemy=a;let l=Dr(t,a);if(l<49){let u=uo(ht(t.x,t.z)-o.d)||1,f=kh(o,ie(l*.52+5,9,26),ie(o.d-u*13,23,95));return Mp(t,e),t.intercept=a,t.interceptPoint=f,t.interceptUntil=e.time+Sp(.77,l/45),Zs(t,f,!0)}let c=ie(o.d+15,31,96);return Zs(t,kh(o,ie(l*.52+12,14,145),c))}return Mp(t,e),null}function Kx(t,e){if(!e.district)return null;if(t.shortcut){let x=N2(t,e);if(x)return x}if(t.bank||t.air)return null;if(t.deck.road){let x=t.deck.road,g=uo(t.f.x*x.dx+t.f.z*x.dz)||1,d=x.s(t.x,t.z);return Zs(t,x.point(d+43*g,ie(x.w(t.x,t.z),-10,10)),t.boost||t.energy>.65)}if(t.role==="duel"||t.role==="attack")return null;let n=Ph(t);if(!n)return null;if(t.interceptUntil>e.time&&t.intercept?.alive&&(!t.squad.commander||t.intercept===t.target))return Zs(t,t.interceptPoint,!0);let i=null,r=1/0,s=0,a=0,o=0,{d:l,dir:c,p:u}=n;for(let x of e.bikes){if(!x.alive||t===x||x.bank||un(x.y-t.y)>4)continue;let g=x.x-t.x,d=x.z-t.z;if(Jx(g,d)>155||x.f.dot(t.f)<.56||(o++,x.team===t.team||t.squad.commander&&x!==t.target))continue;let _=(g*u.dz-d*u.dx)*c,y=ht(x.x,x.z)-l,M=un(_-5)*.51+un(y)-(x===t.target?6:0);M<r&&(r=M,i=x,s=_,a=y)}if(!i&&!(o&&t.squad.runner?.alive))return t.paceStart=null,null;if(t.distance<t.attackThrough)return null;(t.paceStart==null||t.distance-t.lastAlong>130)&&(t.paceStart=t.distance),t.lastAlong=t.distance;let f=ie(195+o*173+80*t.style,210,1370);if(t.distance-t.paceStart>f&&!u.bend&&!t.squad.runner?.alive)return t.paceStart=null,t.attackThrough=t.distance+ie(760-52*o,320,680),null;let p=ie(l,29,84),h=!1,m=!1;if(i){let x=un(s)<24&&un(a)<26,g=t.squad.some(y=>y!==t&&y.alive&&un(y.y-t.y)<3&&Dr(y,i)<37&&y.f.dot(t.f)>.81&&(ht(y.x,y.z)-ht(i.x,i.z))*a>0),d=g?3.35:5.25,v=uo(a||t.style)*(un(a)-d);if(p=ie(l+ie(v,-3.3,3.3),29,84),h=s>13&&(un(a)>3||s>39),x&&un(a)<2.9&&(p=ie(l-uo(a||1)*4.5,26,86)),x&&i.boost&&s>0&&(h=!0),t.role==="evade"&&un(a)<7&&s>-12&&(h=!0),s<-6&&s>-19&&un(a)<11&&un(a)>2.7&&(g||t.elite||t.role==="cross")&&!u.bend&&!t.squad.some(M=>M!==t&&M.alive&&Dr(M,t)<28&&Nl(t,M)<6&&(ht(M.x,M.z)-l)*a>0&&un(ht(M.x,M.z)-l)<un(a)+3)){let M=kh(n,19,ie(l+a+uo(a)*5,22,88));return Zs(t,M,!0)}s<-28&&i.speed<39&&l>36&&(m=!0)}return Zs(t,kh(n,u.bend?29:38,p),h,m)}var Qx=()=>{};function ev(t){t.alive=!1}function tv(t,e,n,i){let r={...t,p:t.p.clone(),u:new ne,r:t.r.clone(),f:t.f.clone(),parts:null,flare:null,simulation:t},s=1/60;for(let a=0;a<i;a++){if(a===9&&n.brake&&(n={...n,brake:!1}),n.hook&&a===Math.ceil(n.hook*60)&&(n={steer:-n.steer,gas:!0,brake:!0}),us(r,s,n,Qx,ev),!r.alive)return a;let o=e.grid.get($i(r.x,r.z));if(o&&Rl(r,null,s,Qx,ev,o),!r.alive)return a}return 1/0}function nv(t,e,n,i,r){if(t.bank||t.lookAgain>e.time&&!n.jump&&!n.hook)return n;t.lookAgain=e.time+.064;let s=n.jump?68:t.air?47:35,a=tv(t,e,n,s);if(a===1/0||a>31&&!n.jump)return n;let o=a,l=n,c=!t.air&&t.jumpLock<=0&&t.energy>=.32;for(let u of[n.steer,0,-1,1,-.53,.53]){for(let f=0;f<4;f++){if(f===2&&!c||f===3&&!br(t)||f===1&&t.brakeTime>.15)continue;let p={steer:u,gas:!0,brake:f===1,jump:f===2,boost:f===3},h=r(t,e,p,i);if(h.at<.15&&a>14)continue;let m=tv(t,e,p,p.jump?64:38),x=(m===1/0?54:m)-Math.min(11,h.cost*.18)-Math.abs(n.steer-u)*2-(p.jump?4:0)-(p.brake?1:0);if(x>o&&(o=x,l=p),x>53)break}if(o>53)break}return l!==n&&(t.counter=null,t.escapeUntil=e.time+.098,t.escapes=(t.escapes||0)+1),l}var{abs:Lh,cos:Ep,sin:Ap,max:iv,min:Tp}=Math,Jt=.05,rv=21;function Fl(t,e=!1){let n=[],i=[t.turn,0,-1,1,-.65,.65].map((r,s)=>({steer:r,primary:s<2}));if(e){i.push({steer:-.4},{steer:.4}),t.air||i.push({steer:-1,delay:5},{steer:1,delay:5}),t.energy>.14&&i.push({steer:0,sprint:!0,primary:!0});let r=iv(t.jumpLock,(.32-t.energy)/.088,0);!t.air&&r<.86&&i.push({steer:0,launch:r})}for(let{steer:r,sprint:s,launch:a,primary:o,delay:l}of i){let c=t.x,u=t.z,f=t.yaw,p=t.speed,h=t.turn,m=[];m.primary=o,m.jump=a!=null;let x=t.y,g=t.vy,d=t.air;for(let v=1;v<=rv;v++){a!=null&&!d&&v*Jt>a&&(g=15.8,d=!0);let _=!d&&Lh(r)===.65&&v<=4;p=Ys(p,_,s?v*Jt*.34<t.energy:a==null&&t.boost&&v<10,!0,Jt);let y=v<=l?t.turn:r;h+=(y-h)*(h*y<0?.53:.39),f+=h*ni(p,d,_?v*Jt:0)*Jt;let M=Ap(f),A=-Ep(f);if(c+=M*Jt*p,u+=A*Jt*p,d){let w=ii(t,c,u,x+.02).height(c,u);x+=g*Jt-13*Jt*Jt,g-=26*Jt,x<=w&&g<0&&(x=w,d=!1)}m.push({x:c+M*1.25,z:u+A*1.25,dx:M,dz:A,height:x})}n.push(m)}return n}function Ol(t,e,n,i){let r=t.x,s=t.z,a=t.yaw,o=t.turn,l=t.speed,c=r-1.62*Ap(a),u=s+1.62*Ep(a),f=0,p=0;for(let h=0;h<15;h++){let m=e.hook?(h+1)*Jt>=e.hook&&(h+1)*Jt<e.hook+.13:e.brake&&h<4;l=Ys(l,m,e.boost,e.gas,Jt);let x=e.hook?(h+1)*Jt<e.hook?e.steer:(h+1)*Jt<2*e.hook+.06?-e.steer:0:h<9?e.steer:0;o+=(x-o)*(o*x<0?.53:.39),a+=o*ni(l,!1,m?(h+1)*Jt:0)*Jt;let g=Ap(a),d=-Ep(a);r+=g*Jt*l,s+=d*Jt*l;let v=r-1.62*g,_=s-1.62*d;i&&i.line.push({x:r,z:s,ex:v,ez:_,fx:r+1.25*g,fz:s+1.25*d});let y=v-c,M=_-u,A=1/(y*y+M*M);for(let w=0;w<n.length;w++){if(p>>w&1)continue;let R=n[w];for(let T=h+1;T<rv;T++){let E=R[T],k=E.x-c,z=E.z-u;if(Lh(k)>4.4||Lh(z)>4.4)continue;let U=iv(0,Tp(1,(k*y+z*M)*A));if((k-U*y)**2+(z-U*M)**2>1.82)continue;let O=Lh(g*E.dz-d*E.dx);if(O<(i?.56:.48)||i&&(E.height>t.y+Tt*ji((T-h)*l*Jt)-.1||E.height<t.y-1.6))continue;let V=(1.31-T*.04)*(w===0?1.7:1)*Tp(1,O*1.28)*(T-h<6?1.3:1);f+=V,i&&(i.cover[w]=V*(T-h<=4?1.65:1),(w===0||w===1)&&(i.first=Tp(i.first,(T+1)*Jt))),p|=1<<w;break}}c=v,u=_}return f}var{abs:Rn,cos:zh,sin:sv,atan2:F2,min:Bl,max:ho,sign:Cp}=Math;function O2(t,[e,n]){let i=e-t.x,r=n-t.z;return F2(i*zh(t.yaw)+r*sv(t.yaw),i*sv(t.yaw)-r*zh(t.yaw))}function B2(t,e,n){let i=ot(n,t),r=ot(n,e),s=Cp(i)||-Cp(r)||(t.i<e.i?-1:1),a=i*r>0&&(Rn(i)>Rn(r)||Rn(i)===Rn(r)&&t.i>e.i);return s*(a?10:5.6)}function V2(t,e,n){let i=t.task,r=lt(n,t),s=ot(n,t),a=B2(t,e,n);if(r>15||Rn(s)>50||zh(n.yaw-t.yaw)<.42||t.air||t.deck.axis)return;let o=r+ie(15+Rn(s)*.55,17,40),l=bn(n,o,a+n.turn*ie(o*.27,0,9));ht(...l)<15||(i.goal=l,i.active=!0,i.boost=r<10&&(r<2||zh(t.yaw-n.yaw)>.86),i.coast=i.slow=!1,i.phase=n.air&&t.role==="catch"?"stageLanding":a<0?"pincerLeft":"pincerRight",i.until=0)}function av(t,e){for(let n=0;n<t.length;n++){let i=t[n],r=e[n];if((i.x-r.x)**2+(i.z-r.z)**2<3.2**2)return!0;for(let s=0;s<n;s++)if((i.fx-e[s].ex)**2+(i.fz-e[s].ez)**2<2.1**2||(r.fx-t[s].ex)**2+(r.fz-t[s].ez)**2<2.1**2)return!0}return!1}function ov(t,e,n,i,r,s){let a=!t.i&&!i.autopilot,o=t.task,l=O2(t,o.goal),c=a?{steer:t.turn,boost:t.boost,brake:t.braking,gas:!0}:{steer:ie(l*1.94-t.turn*.16,-1,1),gas:!o.coast,brake:!!o.slow,boost:o.boost&&Rn(l)<.8&&br(t)},u=i.bikes.filter(h=>h.alive&&h!==t&&h!==e&&Rn(h.x-t.x)<72&&Rn(h.z-t.z)<72),f=[];function p(h,m=!1){let x={k:h,line:[],cover:Array(r.length).fill(0),first:1/0,defaultLine:m};Ol(t,h,r,x);let g=a?{cost:0,at:1/0}:s(t,i,h,u);g.at!==1/0||g.cost>10||(x.cost=g.cost*.38+Rn(h.steer-c.steer)*.74+Rn(h.steer-t.turn)*.2+(h.brake?.28:0),f.push(x))}if(p(c,!0),a)return f;for(let h of[-1,-.72,-.4,0,.4,.72,1])p({steer:h,gas:!0,boost:c.boost}),Rn(h)>.5&&t.speed>33&&t.brakeTime<.14&&!(t.releaseUntil>i.time)&&p({steer:h,gas:!0,brake:!0});return f}function Dh(t,e,n,i){if(!t.i&&!e.autopilot)return;let r=t.task;r.phase=i,r.until=0,r.drive=n.k,r.expires=e.time+.105,r.goal=[n.line[8].x,n.line[8].z],t.decision=0,t.counter=null}function H2(t,e,n,i){let r=ht(i.x,i.z);if(r>46||i.deck.axis||Math.max(tt(e,i),tt(n,i))>185)return!1;let s=Ot(Li(i.x,i.z)),a=i.f.x*s.dz-i.f.z*s.dx;if(!i.bank&&Rn(a)<.55)return!1;let o=x=>lt(i,x)-.5*ht(x.x,x.z)+(x.bank?120:0)-(x.innerUntil>t.time?65:0),l=o(e)<o(n)?e:n;if(l.air||l.bank||l.deck.axis||l.y>1||l.task.jump||!l.i&&!t.autopilot||ht(l.x,l.z)>110)return!1;let u=Cp(a),f=ie(28+tt(l,i)*.38,34,81),p=Ot(Li(l.x,l.z)+u*f),h=ie(r+20,26,54),m=l.task;return l.innerUntil=t.time+.85,m.goal=[p.x+p.dx*h,p.z+p.dz*h],m.active=!0,m.phase="insideLine",m.coast=m.slow=!1,m.boost=lt(i,l)<5,!0}function G2(t,e,n,i,r){if(e.task.pair=n.task.pair=!0,H2(t,e,n,i)||i.bank||i.deck.axis||e.bank||n.bank||e.deck.axis||n.deck.axis||e.deck.road||n.deck.road||e.role==="drop"||n.role==="drop")return;let s=tt(e,i),a=tt(n,i);if(Bl(s,a)>145||Rn(e.y-n.y)>4||!i.air&&ho(Rn(e.y-i.y),Rn(n.y-i.y))>2)return;for(let[y,M]of[[e,n],[n,e]])y.task.phase!=="leap"&&tt(y,i)<120&&V2(y,M,i);if(e.air||n.air||!e.task.active||!n.task.active||e.task.jump||n.task.jump||Bl(s,a)>46||ho(s,a)>89)return;let o=tt(e,n)<35;if(!o&&ho(lt(i,e),lt(i,n))<3)return;let l=Fl(i,!0),c=ov(e,n,i,t,l,r),u=ov(n,e,i,t,l,r),f=l.some(y=>y.jump);if(!c.length||!u.length)return;let p=o&&(!c[0].defaultLine||!u[0].defaultLine||av(c[0].line,u[0].line)),h=p?-1/0:1.75,m;for(let y of c)for(let M of u){let A=-y.cost-M.cost,w=1/0;for(let T=0;T<l.length;T++){let E=ho(y.cover[T],M.cover[T]);w=Bl(w,E),A+=E*(l[T].primary?1.6:l[T].jump?2:.53)}w>0&&(A+=5+w*4);let R=Bl(y.first,M.first);R<1/0&&(A+=f?ho(0,.59-R)*7:1),f&&ho(y.first,M.first)<1/0&&(A-=5),!(R===1/0&&!p)&&(A<=h||av(y.line,M.line)||(h=A,m=[y,M]))}if(!m)return;let[x,g]=m;if((e.i&&n.i||t.autopilot)&&(e.task.mate=n.i,n.task.mate=e.i),Bl(x.first,g.first)===1/0){p&&(Dh(e,t,x,x.defaultLine?e.task.phase:"yield"),Dh(n,t,g,g.defaultLine?n.task.phase:"yield"));return}let d=x.first<=g.first,v=f?"guardJump":"guardTurn",_=i.air?"landing":"pairCut";Dh(e,t,x,d?_:v),Dh(n,t,g,d?v:_)}function lv(t,e,n){e=e.filter(i=>i.task&&i.role!=="break"&&i.role!=="relief");for(let i of e){let r=e.filter(s=>s.target===i.target);r.length===2&&r[0]===i&&G2(t,i,r[1],i.target,n)}}var{abs:Js,sin:zr,cos:ms,hypot:W2,min:X2,max:cv,sign:bp,atan2:q2}=Math;function Uh(t,e,n,i,r){if(t.bank){let u=Ot(t.bank.s+(t.speed*e+r)*t.bank.dir),f=ie(12+i*t.bank.dir,10,26);return[u.x+f*u.dx,u.z+f*u.dz]}let s=X2(e,.83),a=n*s*.5,o=t.speed*s*(Js(a)<.001?1:zr(a)/a),l=t.yaw+2*a,c=t.speed*(e-s)+r;return[t.x+o*zr(t.yaw+a)+c*zr(l)+i*ms(l),t.z-o*ms(t.yaw+a)-c*ms(l)+i*zr(l)]}function Rp(t,e,n,i,r,s){let a=n.time,o=a-(t.attackSince??n.duelSince??0),l=br(t),c=ms(e.yaw-t.yaw),u=Js(r),f=e.jumpLock>1.25,p=bp(r)||(t.style>0?1:-1),h=Js(t.y-e.y)<4;t.curve=.53*(t.curve||0)+.47*e.turn*ni(e.speed,e.air,e.brakeTime);let m=Js(t.curve)>.32?t.curve*.84:0;if(t.push&&c>.55&&Js(i)<44&&u<28&&!t.air){let T=-bp(t.x*ms(t.yaw)+t.z*zr(t.yaw)),E=ht(t.x,t.z)<61;if(!t.gambit||t.gambit.recover<a){let k=E?T:i<0?p:-p;t.gambit={goal:Uh(e,0,m,k*54,i-12),slow:!0,until:a+.86,recover:a+1.9}}if(a<t.gambit.until)return t.gambit}if(t.slash?.until>a&&h)return t.slash;if(h&&c>.42&&i>4&&i<30&&u<19&&!t.air){let T=Uh(e,0,m,-p*18,i-4);return t.slash={goal:T,slow:i>7||u<9,until:a+.43},t.slash}if(h&&i>4.8&&i<29&&u<17&&c>-.35&&(c>.64||r*zr(t.yaw-e.yaw)<0)&&!t.air){let T=ie(u/32+.14,.22,.59),E=Uh(e,T,m,-p*13,6);return t.slash={goal:E,boost:l&&i<14,until:a+T*.88},t.slash}let x=i<3&&c>.42,g=x&&u<21,d=x?p*(f?4.8:7.3):0;x&&m&&u>8&&(d=bp(m)*5.5),c<-.6&&u<18&&(d=p*(3.4+1.25*t.style));let v=g||s>45&&c>-.35||f&&s<67,_=l&&v,y=cv(32,(_?57:45)*.76+t.speed*.24),M=(f?5:9)+t.style*2,A,w=1/0;for(let T=1;T<=16;T++){let E=T*.125,k=Uh(e,E,m,d,M),z=k[0]-t.x,U=k[1]-t.z,O=Js(q2(z*ms(t.yaw)+U*zr(t.yaw),z*zr(t.yaw)-U*ms(t.yaw))),V=W2(z,U)/y+.14*O*O,H=Js(V-E)+.105*E+cv(0,9-ht(k[0],k[1]))*.053;H<w&&(w=H,A=k)}if(s>54){let T=nt-(o>9?44:27);if(A=A.map(E=>ie(E,-T,T)),o>8&&!g){let E=(Math.floor(o/4+t.style)%2?1:-1)*12;A[0]+=ms(e.yaw)*E,A[1]+=zr(e.yaw)*E}}let R=h&&i>3&&i<18&&u>7&&u<21&&c>.7&&t.speed>e.speed+6;return{goal:A,boost:_,slow:R}}var{abs:de,sin:$s,cos:js,hypot:Ni,min:Fn,max:$t,sign:Ui,atan2:Y2}=Math,Z2=(t,e,n)=>Y2((e-t.x)*js(t.yaw)+(n-t.z)*$s(t.yaw),(e-t.x)*$s(t.yaw)-(n-t.z)*js(t.yaw));function Ip(t){if(t.air)return null;for(let e of t.layout?.mouths??ls){if(!e.up||de(e.y-t.y)>1)continue;let n=e.x-t.x,i=e.z-t.z,r=n*e.fx+i*e.fz,s=de(n*e.fz-i*e.fx);if(r>-2&&r<70&&s<12&&t.f.x*e.fx+t.f.z*e.fz>.88)return e}return null}var uv=[0,1,2,1,2,1,0,2,1,0,1,2];function hv(t,e){let n=t.deck;if(n.road||n.h<(t.layout?.base??0)+1)return null;let i=1/0,r=null;for(let[s,a]of[[n.x0-16,e.z],[n.x1+16,e.z],[e.x,n.z0-16],[e.x,n.z1+16],...(t.layout??En.get(1)).drops]){if(ii(t,s,a,t.y+.1).height(s,a)>t.y-4)continue;let o=Ni(s-t.x,a-t.z)+Ni(s-e.x,a-e.z)*.7;o<i&&(i=o,r=[s,a])}return r}function mv(t,e){t.climb=null,t.climbAfter=e.time+Un,t.perchAt=e.time+12}function J2(t,e,n){if(n.time<t.climbAfter)return null;let i=t.climb;if(i&&(de(i.m.y-t.y)>1||n.time-i.seen>1.6)&&(i=t.climb=null),!i){let p=1/0,h=null;for(let g of t.layout?.mouths??ls){if(!g.up||de(g.y-t.y)>1)continue;let d=Ni(g.x-t.x,g.z-t.z)+Ni(g.x-e.x,g.z-e.z)*.6;d<p&&(p=d,h=g)}if(t.rampOrder&&de(t.rampOrder.y-t.y)<1&&(h=t.rampOrder),!h)return null;let m=ie(t.f.x*h.fx+t.f.z*h.fz,0,1),x=45+55*(1-m);i=t.climb={m:h,x:ie(h.x-h.fx*x,-440,440),z:ie(h.z-h.fz*x,-440,440),best:1/0,lined:!1}}i.seen=n.time;let r=i.m,s=r.x-t.x,a=r.z-t.z,o=s*r.fx+a*r.fz,l=de(s*r.fz-a*r.fx),c=Ni(i.x-t.x,i.z-t.z),u=t.speed/ni(t.speed,!1,0);!i.lined&&o>15&&(c<$t(22,u+5)||l<10&&t.f.x*r.fx+t.f.z*r.fz>.5)&&(i.lined=!0,i.best=1/0);let f=i.lined?Ni(s,a):c;return f<i.best-5&&(i.best=f,i.progressAt=n.time),n.time-i.progressAt>1.8||i.lined&&o<-4?(mv(t,n),null):i.lined?[r.x+r.fx*60,r.z+r.fz*60]:[i.x,i.z]}function $2(t,e){if(!t.district||t.bank||t.air||t.deck.axis||!t.target?.alive)return!1;if(t.task?.active||tt(t,t.target)<85)return t.regroupUntil=0,!1;if(e.time<t.regroupUntil)return!0;if(e.time<t.nextLoopCheck||t.trail.length<2)return!1;t.nextLoopCheck=e.time+.25;let n=t.trail.find(i=>e.time-i.age<=4.5);return!n||t.distance-n.d<145||de(n.y-t.y)>5||Ni(n.x-t.x,n.z-t.z)>(t.distance-n.d)*.24||e.bikes.some(i=>i.alive&&t.team!==i.team&&tt(t,i)<55)?!1:(mv(t,e),t.regroupUntil=e.time+2.8,t.counter=t.cut=null,!0)}function gv(t){return t.district?!t.air&&(!!t.deck.axis&&t.f.y>0||!!Ip(t)):t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:de(t.x)>135&&de(de(t.z)-43)<15&&t.x*t.f.x<-85||de(t.z)>138&&de(t.x)<18&&t.z*t.f.z<-85}function j2(t,e,n,i,r,s){for(let a of ao(t,e,n))if(!(a.solid===!1||Math.max(a.h,a.end)<=i+.57||Math.min(a.h,a.end)-1.15>=i+3)&&(Nh(a,e,n,i)||Nh(a,e+r*1.7,n+s*1.7,i)||Nh(a,e-s*1.2,n+r*1.2,i)||Nh(a,e+s*1.2,n-r*1.2,i)))return!0;return!1}function Nh(t,e,n,i){if(!t.contains(e,n))return!1;let r=t.height(e,n);return r>i+.57&&r-1.15<i+3}var K2={cover:"guide",guide:"ignore",ignore:"cover"};function xv(t){if(t.training)return Ex(t);let e=t.me,n=e.squad;if(!(t.broadcast||t.replay||t.mode!==0||!t.district||t.over||!e.alive||!n.some(i=>i!==e&&i.alive))){t.squadMode=K2[t.squadMode],n.target=n.runner=null;for(let i of n)i.decision=i.yieldUntil=0,i.mistake=i.counter=i.cut=i.shortcut=i.task=null,i.target=i.role=i.climb=null;return Pp(t,n),Pr[t.squadMode]}}function Q2(t,e,n){let i=t.me,r,s;if(t.squadMode==="guide"){let a=1/0;for(let u of e){let f=u.target,p=tt(i,f)+tt(u,f)*.6-(f===i.target?45:0);p<a&&(a=p,r=f)}let o=e.filter(u=>u.target===r),l=o.some(u=>u.role==="left"),c=o.some(u=>u.role==="right");l&&c?s="cross":l||c?s=l?"right":"left":s=ot(r,o[0])>0?"left":"right"}else t.autopilot&&(r=n.reduce((a,o)=>tt(i,a)<tt(i,o)?a:o),s="hunt");(i.target!==r||i.role!==s)&&(i.decision=0,i.cut=i.counter=i.task=null),i.target=r,i.role=s,i.levelOrder=i.rampOrder=null}function Pp(t,e){let n=t.bikes.filter(i=>i.alive);for(let i of t.squads){if(e&&e!==i)continue;let r=i.filter(a=>a.alive),s=n.filter(a=>a.team!==i[0].team);if(!r.length||!s.length){i.commander&&(i.commander.plan=null);continue}if(t.district&&t.mode===0){i.commander??(i.commander=new Ih);let a=i===t.me.squad&&t.me.alive&&r.length>1&&t.squadMode!=="cover",o=a?r.filter(l=>l!==t.me):r;if(i.commander.coordinate(t,i,o,s,fv),a&&(Q2(t,o,s),t.squadMode==="guide")){let l=t.me;i.commander.plan.orders.unshift({bike:l,target:l.target,role:l.role,manual:!t.autopilot})}}else fv(t,i,r,s)}}function vv(t,e,n){e.commander?.drive(t,n,Bh,hn);let i=t.me;e===i.squad&&i.alive&&t.squadMode==="ignore"&&e.some(r=>r!==i&&r.alive)&&(i.clock=t.time,i.intent=n??Bh(i,t))}var _i=t=>t.role==="attack"||t.role==="duel";function eE(t,e,n,i){let r=i.length===1;r&&(t.duelSince??(t.duelSince=t.time));let s=r?"duel":"attack",a,o=1/0;for(let l of i){let c=tt(n,l),u=c+(lt(n,l)<-8?12:0)-(l.jumpLock>1.5&&c<60?8:0)-(n.role===s&&l===n.target?14:0);u<o&&(o=u,a=l)}(n.role!==s||n.target!==a)&&(n.plan=n.gambit=n.slash=n.counter=n.cut=n.climb=n.paceRival=null,n.decision=n.yieldUntil=n.regroupUntil=n.escapeUntil=n.curve=0,n.attackSince=t.time,n.push=!1),n.task=n.shortcut=n.levelOrder=n.rampOrder=e.runner=null,n.role=s,n.target=e.target=a}function fv(t,e,n,i){if(n.length===1&&!e.some(o=>o.alive&&o!==n[0])){eE(t,e,n[0],i);return}if(!e.target?.alive||t.time>=e.replan){let o=1/0;for(let l of i){let c=n.map(f=>tt(f,l)).sort((f,p)=>f-p),u=c[0]+(c[1]||0)*.62+i.filter(f=>f!==l&&f.team===l.team&&tt(f,l)<24).length*8;e.commander&&(u+=e.commander.approach(n,l)),l===e.target&&(u-=22),u<o&&(o=u,e.target=l)}e.replan=t.time+.85}let r=e.target;jx(t,e,n,r);let s=n.filter(o=>!o.shortcut);if(_x(t,e,s,i)){lv(t,s,hn),e.runner&&(e.runner.role="runner",e.runner.task=null,e.runner.target=r);return}for(let o of n)(o.task||o.target!==r)&&(o.decision=0,o.task=null,o.counter=null,o.cut=null),o.target=r,o.previous=o.role,o.role=o.shortcut?"runner":"hunt";function a(o,l){let c=1/0,u;for(let f of s){let p=l(f)-(f.previous===o?23:0);p<c&&(c=p,u=f)}return u&&(u.role=o,s.splice(s.indexOf(u),1)),u}if(n.length>1){let o=a("drop",l=>l.y>r.y+6||gv(l)||l.air&&l.takeoff?.dive?tt(l,r)-l.y*4:1/0);if(s.length>=2){let l,c=1/0,u=(f,p)=>de(lt(r,f)-8)*.88+de(ot(r,f)-p*10)+$t(0,-p*ot(r,f))*.85+(f.previous===(p<0?"left":"right")?-24:0);for(let f of s)for(let p of s)if(f!==p){let h=u(f,-1)+u(p,1);h<c&&(c=h,l=[f,p])}l[0].role="left",l[1].role="right",s=s.filter(f=>!l.includes(f))}s.length&&a("cross",l=>de(lt(r,l)-38)+de(ot(r,l)))}for(let o of n){if(o.role==="hunt"&&n.length===1&&i.length>1){let l=i.reduce((c,u)=>tt(c,o)<tt(u,o)?c:u);i.some(c=>c.team===l.team&&c!==l&&c.alive)&&(o.role="evade"),o.target=l}o.role!==o.previous&&(o.decision=0)}}function Oh(t,e,n,i,r){let s=t.grid.get($i(n,i));if(!s)return 1/0;let a=1/0;for(let o of s){if(t.time-o.age>Un||(o.rider===e||o.rider===e.simulation)&&e.distance-o.d<4)continue;let l=n-o.x,c=i-o.z,u=ie((l*o.dx+c*o.dz)*o.inv,0,1),f=r-o.y-(o.to.y-o.y)*u,p=o.normal||o.to.normal;if(p){let h=l-u*o.dx,m=c-u*o.dz,x=f+.95,g=ie(h*p.x+x*p.y+m*p.z,0,Tt);a=Fn(a,(h-p.x*g)**2+(m-p.z*g)**2+(x-p.y*g)**2);continue}f>Tt||f<-1.84||(a=Fn(a,(l-u*o.dx)**2+(c-u*o.dz)**2))}return a}function Fh(t,e,n){let i=$t(24,e.speed),r=lt(e,t),s=ot(e,t),a=Ui(s)||1,o=ie((de(s)-2)/$t(26,t.speed),.1,3);for(let c=0;c<4;c++){let u=ie(i*o+n-r,-70,70);o=ie(Ni(u,s)/$t(29,t.speed),.12,3.8)}let l=i*o+n;return bn(e,l,-a*ie(10-de(s)*.35,0,9))}function tE(t,e){let n=t.target||e.me,i=tt(t,n),r=lt(n,t),s=ot(n,t),a=!1,o=!1,l=!1,c=!1,u,f=t.task?.active&&t.task.phase==="dropCut";if(f)u=t.task.goal,c=!!t.task.jump&&!t.air,a=t.task.boost,l=t.task.coast,o=t.task.slow;else if(t.elite&&t.role==="evade")u=bn(t,38,0);else if(t.role==="evade"){let g=1/0,d=1/0,v=1/0;for(let _ of e.bikes)if(_.alive&&_.team!==t.team&&de(_.y-t.y)<4){let y=lt(t,_),M=ot(t,_);if(y+$t(0,_.speed-t.speed)*.45<-4||y>25)continue;M<0?g=Fn(g,de(M)):d=Fn(d,M),y>0&&de(M)<4&&(v=Fn(v,y))}(g<12&&d<12||Fn(g,d)<5.2&&v<21)&&(t.runUntil=e.time+1.25),a=t.runUntil>e.time,v<8&&Fn(g,d)<3&&(a=!1),u=bn(t,38,0),ht(...u)<wt+4&&(u=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>(t.layout?.base??0)+1.8){let g=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),d=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-g))))/26,v=de(s)/Math.max(.055,d),_=de($s(t.yaw-n.yaw)),y=v/$t(.54,_);o=t.speed>y+2.4,l=y<36,a=y>46,u=bn(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let g=t.deck;u=g.axis==="x"?[t.f.x>0?g.x1+8:g.x0-8,(g.z0+g.z1)/2]:[(g.x0+g.x1)/2,t.f.z>0?g.z1+8:g.z0-8]}else if(t.role==="drop"&&gv(t)){let g=t.district&&Ip(t);u=t.district?g?[g.x+g.fx*90,g.z+g.fz*90]:bn(t,40,0):de(t.x)>135?[Ui(t.x)*71,Ui(t.z)*43]:[0,Ui(t.z)*55]}else if(t.role==="drop"&&t.y>n.y+5){let g=(3.4+Math.sqrt(11.559999999999999+52*$t(0,t.y-n.y-4.4)))/26,d=Fh(t,n,25+t.style*3),v=lt(n,t),_=v/$t(23,n.speed),y=$s(t.yaw-n.yaw),M=de(y)>.46,A=t.deck;if(!t.air&&_>g+1.48&&!M){if(u=bn(t,34,0),A.road){let w=A.road,R=Ui(t.f.x*w.dx+t.f.z*w.dz)||1,T=w.point(w.s(t.x,t.z)+34*R,ie(w.w(t.x,t.z),-9,9));u=[T.x,T.z]}}else{u=d;let w=t.x+t.f.x*4.85,R=t.z+t.f.z*4.85;!t.air&&ii(t,w,R,t.y+.1).height(w,R)<t.y-5&&(c=de(s)>14&&de(s)<64,o=de(s)<24,a=de(s)>38)}}else if(t.task?.active){if(t.task.drive&&t.task.expires>e.time&&!t.air)return t.aim=t.task.goal,t.dropOK=!1,{...t.task.drive};u=t.task.goal,a=t.task.boost,l=t.task.coast,o=t.task.slow,c=!!t.task.jump&&!t.air&&t.jumpLock<=0&&t.energy>=.32}else if(_i(t)){let g=Rp(t,n,e,r,s,i);u=g.goal,a=g.boost||i>35&&lt(t,n)>5&&!g.slow,o=g.slow}else if(t.role==="left"||t.role==="right"){let g=t.role==="left"?-1:1,d=ie(2.35+$t(0,i-6)*.18,2.4,10.5),v=ie((de(s)-d)/30+.32,.28,1.8),_=$t(23,n.speed)*v+5;r>_-2&&de(s)>9&&(_=r+$t(3,18-de(s)*.3)),u=bn(n,_,d*g),o=r>7&&de(s)<13&&t.speed>n.speed+3,l=r>5&&de(s)<14&&n.speed<40,a=r<-7&&i>15}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(u=Fh(t,n,15+3*t.style),de(s)<9&&r>4&&de($s(n.yaw-t.yaw))>.48&&(t.cut={goal:bn(t,33,0),until:e.time+.56,target:n})):u=t.cut.goal,a=de(s)>48&&r<35):(u=Fh(t,n,5+3*t.style),a=i>44&&r<0);if(!t.district&&!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let g=Ui(t.x)||1,d=Ui(t.z)||1;de(t.x)>70?u=de(t.x)>129&&de(de(t.z)-43)<16?[g*71,d*43]:[g*146,d*43]:u=de(t.z)>129&&de(t.x)<18?[0,d*66]:[0,d*146]}if((t.elite||t.push&&t.role==="hunt")&&!t.task?.active&&!t.air&&!t.deck.axis&&!_i(t)&&t.role!=="evade"&&de(t.y-n.y)<3)if(i<50&&(r>3||t.role==="hunt"||t.role==="cross")){let g=Rp(t,n,e,r,s,i);u=g.goal,a=g.boost,o=!!g.slow}else r<0&&i>25&&(a=!0);let p=e.mode===1&&t.team===1,h=(_i(t)||p||yv(e))&&!t.task?.active&&t.role!=="evade"&&!t.levelOrder;if(t.dropOK=!!f||h&&e.time<t.regroupUntil&&n.y<t.y-8,!f&&t.district&&!t.air&&!t.deck.axis&&!(e.time<t.regroupUntil)){let g=Math.round((t.y-(t.layout?.base??0))/16);t.perch=Fn(t.layout?.top??2,t.levelOrder??uv[t.i%uv.length]),t.tier!==void 0&&g<t.tier&&(t.perchAt=e.time+12),t.tier=g;let d=!h&&!t.task?.active&&g<t.perch&&e.time>(t.perchAt||0)&&i>45,v=n.y>t.y+8&&!(n.air&&n.vy<0)&&!(h&&(n.bank||n.air||n.deck.axis&&n.f.y<0));h&&!v&&(t.climb=null);let _=n.y<t.y-8&&Ni(n.x-t.x,n.z-t.z)<50+(t.y-n.y)*1.5;if(v||d&&n.y<t.y+8&&!_){let y=Ip(t);y?u=[y.x+y.fx*60,y.z+y.fz*60]:u=J2(t,n,e)||u}else if(n.y<t.y-8&&t.deck.h>(t.layout?.base??0)+1){let y=Ni(n.x-t.x,n.z-t.z),M=t.deck;M.cuts?(t.dropOK=!0,u=hv(t,n)||u):y<(g===t.perch?30:50)+(t.y-n.y)*1.5?(t.dropOK=!0,t.role!=="drop"&&(u=hv(t,n)||u)):h?(t.dropOK=!0,u=Fh(t,n,0)):ii(t,n.x,n.z,t.y+.1).height(n.x,n.z)>t.y-1?u=[n.x,n.z]:u=[ie(n.x,M.x0+14,M.x1-14),ie(n.z,M.z0+14,M.z1-14)]}}if(n.bank&&!t.air&&t.y>=0&&t.task?.phase!=="insideLine"){let g=ie(i/$t(34,t.speed),.28,3.8)*n.speed+24,d=Ot(n.bank.s+g*n.bank.dir);u=[d.x+d.dx*5,d.z+d.dz*5],a=i>68,o=l=!1}t.aim=u;let m=Z2(t,...u),x=ie(m*1.94-t.turn*.16,-1,1);return!t.air&&de(m)>1.24&&t.speed>38&&(o=!0),(t.brakeTime>=.165||e.time<t.releaseUntil||t.speed<30)&&(o=!1),a=a&&(t.air||de(m)<.8),t.brakeTime&&!o&&!t.air&&(l=!1),{steer:x,gas:!l,brake:!!o,boost:a&&!o,jump:c}}var nE=An.filter(t=>t.axis);function dv(t,e,n){if(n>17||$t(de(t),de(e))<108&&n<8)return!1;for(let i of nE){if(t<i.x0-1.6||t>i.x1+1.6||e<i.z0-1.6||e>i.z1+1.6)continue;let r=i.height(t,e)-n;if(r>.46&&r<4.6)return!0}return!1}function hn(t,e,n,i,r){let s=t.x,a=t.z,o=t.yaw,l=t.speed,c=t.turn,u=t.y,f=n.jump?t.task?.phase==="dropCut"&&t.dropOK?3.4:15.8:t.vy,p=t.air||n.jump,h=.04,m=t.brakeTime,x=t.f.y,g=n.jump?34:t.elite?30:26,d=0,v=!t.district||t.dropOK||t.y<8||t.air;for(let _=1;_<=g;_++){let y=_*h,M=n.hook?y<n.hook?n.steer:y<n.hook*2+.06?-n.steer:0:_<=(n.bend?21:11)?n.steer:0;c+=(M-c)*(M*c<0?.45:.33);let A=n.hook?y>=n.hook&&y<n.hook+.13:n.brake&&m<.18&&_<=5;m=A?m+h:0,l=Ys(l,A,n.boost,n.gas,h),o+=c*ni(l,p,m)*h;let w=$s(o),R=-js(o),T=s,E=a,k=u,z=l*h*(p?1:Math.sqrt($t(.52,1-x*x)));s+=w*z,a+=R*z;let U=ii(t,s,a,u+(p?.12:1.54)),O=U.height(s,a),V=O>u+.57&&!p&&U.axis&&!U.contains(T,E);p||O<u-1.82?(p=!0,f-=26*h,u+=f*h,f<0&&u<O&&(u=O,p=!1,f=0)):(u=O,x=(u-k)/(h*l),f=ie((u-k)/h,-7,8));let H=ht(s,a)-wt;!v&&u<t.y-4&&(v=!0,d+=10),t.elite&&(!t.district&&_>6&&dv(s+w*4,a+R*4,u)&&(d+=9),H<28&&_>8&&(d+=(28-H)*.045));let L=Fn(Oh(e,t,s+w*1.3,a+R*1.3,u),Oh(e,t,(s+T)*.5+w,(a+E)*.5+R,(u+k)*.5));if(L<.89||H<2.4||V||(t.district?j2(t,s,a,u,w,R):!p&&(sp(s,a,u)||dv(s,a,u))))return{cost:d+40+(g+1-_)*7,at:y,wall:L<.89};(H<7||L<4)&&(d+=.53),!t.elite&&t.role==="duel"&&H<21&&_>10&&(d+=(21-H)*.027);for(let N of i){if(r&&(_===8||_===18)&&N.team!==t.team){let te=N.x+N.f.x*N.speed*y,xe=N.z+N.f.z*N.speed*y,Ie=N.air?N.y+N.vy*y-13*y*y:N.y,Oe=Ni(s-te,a-xe)+Fn(4,de(u-Ie)),Q=_===8?0:1;r[Q]=Fn(r[Q],Oe)}if(de(N.y-u)>3.1||y>.28&&y<=.75&&t.task?.mate===N.i&&t.task.expires>e.time&&N.task?.mate===t.i&&n.steer===t.task.drive.steer&&!!n.gas==!!t.task.drive.gas&&!!n.boost==!!t.task.drive.boost&&!!n.brake==!!t.task.drive.brake&&!n.jump||t.role==="evade"&&t.f.dot(N.f)>.73&&de(ot(t,N))>2.05)continue;let Z=(s-N.x)*N.f.x+(a-N.z)*N.f.z,ae=de((s-N.x)*N.f.z-(a-N.z)*N.f.x);if(N.team===t.team&&y<.69&&ae<2.1&&Z>N.speed*y+1.6&&Z<N.speed*(y+.43)&&de(w*N.f.z-R*N.f.x)>.46&&(d+=7),!(ae>3.1||Z<-2.7)){if(ae<(t.elite?1.7:1.04)&&Z<N.speed*y-1.2&&Z>0&&y<(t.elite?.76:.67))return{cost:d+42+(g+1-_)*5,at:y,wall:!0};de(Z-N.speed*y)<3.2&&y<.52&&(d+=ae<1.22?11:1.25)}}}return{cost:d,at:1/0}}function iE(t,e,n,i,r){if(t.role!=="evade"&&t.role!=="attack"||!e.district||t.bank||t.deck.axis||t.deck.road||t.air||n.jump||n.brake||de(n.steer)>.6)return n;let s=1/0,a=1/0,o=0,l=!1;for(let x of i){if(x.team===t.team||de(x.y-t.y)>2.8||js(x.yaw-t.yaw)<.68)continue;let g=lt(t,x),d=ot(t,x);if(g+$t(0,x.speed-t.speed)*.45<-5||g>17||de(d)>11)continue;let v=d+$s(x.yaw-t.yaw)*x.speed*.32,_=Fn(de(d),de(v))+$t(0,de(g)-7)*.4;d<0?s=Fn(s,_):a=Fn(a,_),_<4.8&&(de(d)-de(v)>.55||de(d)<3.6)&&(l=!0),g>2&&g<15&&_<4.5&&(o=Ui(d))}let c=$t(s,a)<7;if(!c&&!l)return n;let u=[n],f=s>a?-1:1,p={gas:!0,boost:r};u.push({...p,steer:n.steer}),(!c||$t(s,a)>5.5)&&u.push({...p,steer:f*.33}),c&&o&&t.jumpLock<=0&&t.energy>=.32&&ht(t.x,t.z)>45&&u.push({gas:!0,boost:r&&t.energy>.56,steer:o*.72,jump:!0});let h=-1/0,m=n;for(let x of u){let g=[12,16],d=hn(t,e,x,i,g);if(d.at!==1/0)continue;let v=g[0]*.4+g[1]-d.cost*.35-de(x.steer-n.steer)*4+(x.boost?.85:0)-(x.jump?3:0);v>h&&(m=x,h=v)}return m}function rE(t,e){let n=!1,i=!1;for(let r of e.bikes){if(!r.alive||r.team===t.team||de(r.y-t.y)>3||r.f.dot(t.f)<.65||de(lt(t,r))>12)continue;let s=ot(t,r);de(s)>8||(s<0?n=!0:i=!0)}return n&&i}function Bh(t,e){t.role==="attack"&&!(e.time<t.escapeAfter)&&rE(t,e)&&(t.openLaneUntil=e.time+1.35,t.escapeAfter=e.time+4,t.counter=t.slash=t.gambit=t.plan=null);let n=t.role==="attack"&&e.time<t.openLaneUntil;n&&(t.role="evade");let i=aE(t,e);n&&(t.role="attack");let r=i.boost&&!i.brake&&br(t);return t.boost&&!r&&(t.boostAfter=e.time+(e.time<t.burstUntil?1.2:.6),t.boostRequest=null),!t.boost&&r&&(t.burstUntil=e.time+.3),i.boost&&!r?{...i,boost:!1}:i}var yv=t=>t.district&&t.mode===0&&t.left<=4;function sE(t,e){let n=t.target;return!_i(t)&&t.role!=="hunt"||t.task?.active||t.shortcut||!n?.alive||t.air||n.air||n.bank||t.deck.axis||n.deck.axis||t.deck.road||n.deck.road||de(t.y-n.y)>3||tt(t,n)>42?(t.paceRival=null,!1):((t.paceRival!==n.i||e.time-t.paceSeen>.3)&&(t.paceRival=n.i,t.parallelSince=e.time,t.cutUntil=0),t.paceSeen=e.time,e.time<t.cutUntil?!0:(t.f.dot(n.f)<.75&&(t.parallelSince=e.time),e.time-t.parallelSince<(_i(t)?1.35+t.style*.3:3.5+t.style)?!1:(t.cutUntil=e.time+1.4,t.parallelSince=t.cutUntil,!0)))}function aE(t,e){if(t.bank){let m=t.bank,x=t.target,g=(x?.x??0)-t.x,d=(x?.z??0)-t.z,v=g*m.dx+d*m.dz,_=g*m.tx+d*m.tz,y=m.age>1.1&&v>14&&v<114&&_>0&&de(_-v)<39,M=Ot(m.s+m.dir*t.speed*.36),A=Oh(e,t,M.x,M.z,t.y)<1.9;return y||A||m.age>(_i(t)?2.1:5.3)||m.age>1.7&&_<-40&&!m.bend?(t.plan=null,{gas:!0,steer:m.dir,jump:(A||y&&v>34)&&t.jumpLock<=0&&t.energy>=.32}):{gas:!0,steer:0,boost:t.elite&&(t.boost||t.energy>.68)}}if(t.task?.phase!=="insideLine"&&!t.air&&t.district&&t.speed>ep&&t.bankLock<=0&&Math.abs(t.y)<.05){let m=ht(t.x,t.z);if(m<34){let x=Ot(Li(t.x,t.z)),g=-t.f.x*x.dx-t.f.z*x.dz;if(g>.15&&g<.73&&(t.target?.bank||t.role==="evade"||m<23||t.elite)){let d=Ui(t.f.x*x.dz-t.f.z*x.dx),v=ie((g-.44)*d*2,-.48,.48);if(Oh(e,t,t.x+t.f.x*9,t.z+t.f.z*9,t.y)>2)return t.plan=null,{gas:!0,steer:v}}}}if(t.plan&&e.time<t.decision)return t.plan;if(!t.squad.commander&&!t.task&&t.elite&&!_i(t)){let m=t.target,x=m?.alive?tt(t,m)-10:1/0;for(let g of e.bikes)if(g.alive&&g.team!==t.team){let d=tt(t,g)-(g.jumpLock>2?12:0);d<x&&d<49&&(m=g,x=d)}t.target=m}let n=(_i(t)||yv(e))&&sE(t,e);if(t.push=n||t.role==="duel"&&e.time-e.duelSince>(t.elite?3:4)||!!t.elite&&t.role==="hunt",t.counter&&e.time>=t.counter.at&&e.time<t.counter.end&&!t.air){let m={steer:t.counter.steer,brake:e.time<t.counter.at+.13,gas:!0};if(hn(t,e,m,[]).at>.28)return t.decision=e.time+.045,t.plan=m}let i=$2(t,e),r=t.task?.active||i||n?null:Kx(t,e),s=e.bikes.filter(m=>m.alive&&m!==t&&de(m.x-t.x)<72&&de(m.z-t.z)<72),a=br(t),o=iE(t,e,r||tE(t,e),s,a);t.boost&&e.time<t.burstUntil&&o.gas&&!o.brake&&!o.jump&&!t.task?.active&&de(o.steer)<.6&&(o.boost=!0),(!a||o.brake)&&(o.boost=!1);let l=hn(t,e,o,s),c=o,u=l.cost,f=!t.air&&t.jumpLock<=0&&t.energy>.32;if(l.wall&&l.at>.49&&f&&t.role==="evade"&&(u=0),t.role==="evade"&&l.at===1/0&&u<10&&(u=0),l.wall&&l.at<=.49&&l.at>=(t.elite?.3:.21)&&f){let m={...o,jump:!0,brake:!1};hn(t,e,m,s).at>1.12&&(c=m,u=0)}if(u>4){for(let m of[-1,-.54,0,.54,1])for(let x of[!1,!0]){if(x&&(t.brakeTime>=.19||t.speed<29||e.time<t.releaseUntil&&l.at>.36))continue;let g={steer:m,brake:x,gas:!0},d=hn(t,e,g,s).cost+de(o.steer-m)*3+(x?3:0)+de(t.turn-m)*.75;d<u&&(c=g,u=d)}if(u>18&&f&&t.role!=="evade")for(let m of[o.steer,-1,1]){let x={steer:m,jump:!0,gas:!0},g=hn(t,e,x,s).cost+12+de(o.steer-m)*2;g<u&&(u=g,c=x)}}let p=t.target;if(!r&&(_i(t)||t.elite&&!t.task?.active)&&!t.air&&!p.air&&!t.deck.axis&&!p.deck.axis&&!c.jump&&de(t.y-p.y)<2&&tt(t,p)<50&&u<25){let m=Fl(p),x=d=>Ol(t,d,m)*4.6-.42*de(d.steer-t.turn)-.5*de(d.steer-o.steer),g=$t(.48,x(c));for(let d of t.elite?[-1,-.82,-.62,-.35,0,.35,.62,.82,1]:[-1,-.55,0,.55,1])for(let v=0;v<3;v++){if(v===1&&(!a||t.speed>55)||v===2&&(t.speed<33||t.brakeTime>=.165||e.time<t.releaseUntil))continue;let _={steer:d,gas:!0,boost:v===1,brake:v===2},y=x(_);if(y<=g+.05)continue;let M=hn(t,e,_,s);if(M.at!==1/0||M.cost>9)continue;let A=y-.36*M.cost;A>g+.05&&(c=_,g=A)}}if(!t.elite&&t.push&&!c.jump&&!t.air&&de(t.y-p.y)<3){let m=lt(p,t),x=ot(p,t);if(m>4&&m<32&&de(x)<22&&js(p.yaw-t.yaw)>.2){let g={steer:-Ui(x||1),gas:!0,brake:t.speed>32&&t.brakeTime<.15,boost:!1};hn(t,e,g,s).at>.75&&(c=g)}}if(!r&&(_i(t)||t.elite&&!t.task?.active)&&!c.jump&&!t.air&&de(t.y-p.y)<2&&!t.deck.axis&&!p.air){let m=lt(p,t),x=ot(p,t);if(m>5&&m<34&&de(x)>2.25&&de(x)<17&&js(p.yaw-t.yaw)>.86&&!(e.time<t.rearm)){let g=Fl(p),d=1.15;for(let v of[.27,.32,.37,.42,.47,.52]){let _={steer:-Ui(x),gas:!0,hook:v},y=Ol(t,_,g);y>d&&hn(t,e,_,s).at===1/0&&(c=_,d=y)}c.hook&&(t.counter={steer:-c.steer,at:e.time+c.hook,end:e.time+c.hook*2},t.rearm=t.counter.end+.35)}}if(_i(t)&&!c.jump&&!t.air&&de(t.y-p.y)<2&&js(p.yaw-t.yaw)>.86&&lt(p,t)<8&&lt(p,t)>-38&&de(ot(p,t))<19&&a&&!c.brake&&de(c.steer)<.48){let m={...c,boost:!0,gas:!0};hn(t,e,m,s).at===1/0&&(c=m)}if(!r&&!t.task?.active&&t.elite&&!t.air&&!c.jump&&!c.hook&&!c.brake&&de(o.steer)<.48&&a&&tt(t,p)<65){let m={...c,gas:!0,boost:!0};hn(t,e,m,s).at===1/0&&(c=m)}let h=e.mode===1&&t.task?.active;if(t.elite&&!h&&!c.hook&&!t.deck.axis){let m=hn(t,e,c,s);if(m.at<.94||c.jump||m.cost>6||t.air&&t.vy<0){let x=d=>{let v=hn(t,e,d,s),_=de(d.steer-t.turn)*.47+de(d.steer-o.steer)*1.8;return(v.at===1/0?Math.min(v.cost,22):85+145*$t(0,1.42-v.at))+_+(d.jump?8:0)+(d.brake?2:0)},g=x(c);if(g>5)for(let d of[-1,-.82,-.6,-.33,0,.33,.6,.82,1])for(let v=0;v<4;v++){if(v===1&&(t.speed<30||t.brakeTime>.16)||v===2&&!f||v===3&&(t.air||Math.abs(d)<.8))continue;let _={steer:d,gas:!0,brake:v===1,jump:v===2,bend:v===3},y=x(_);y<g&&(g=y,c=_)}}}if(!t.boost&&c.boost&&!c.jump&&t.role!=="evade"){if(t.boostRequest??(t.boostRequest=e.time),e.time-t.boostRequest<.1){let m={...c,boost:!1};hn(t,e,m,s).at===1/0&&(c=m)}}else t.boostRequest=null;if(c=Ix(t,e,c,l,s,hn),t.elite||t.task?.pair){let m=nv(t,e,c,s,hn);m!==c&&(t.mistake=null),c=m}return t.braking&&!c.brake&&(t.releaseUntil=e.time+.39),t.decision=e.time+(l.wall||c.brake||_i(t)?.048:.084)+.009*t.style,t.elite&&(t.decision=e.time+(t.decision-e.time)*.7),t.escapeUntil>e.time&&(t.decision=t.escapeUntil),c.hook&&(t.decision=t.counter.at),t.mistake?.until>e.time&&(t.decision=Fn(t.decision,t.mistake.until)),t.plan=c}var oE={attack:[S("\u4E3B\u52A8\u622A\u51FB","Intercept"),16,0],duel:[S("\u6B8B\u5C40\u5BF9\u51B3","Duel"),16,0],break:[S("\u62C9\u5F00\u7A81\u56F4","Break free"),38,14],relief:[S("\u63A9\u62A4\u622A\u51FB","Cover"),30,0],press:[S("\u8D34\u8EAB\u538B\u8FEB","Pressure"),10,4],catch:[S("\u843D\u70B9\u622A\u51FB","Intercept"),55,0],seal:[S("\u4FA7\u8DEF\u5C01\u9501","Block side"),26,-6],mark:[S("\u5206\u5934\u76EF\u9632","Mark"),18,5],reserve:[S("\u7EB5\u6DF1\u8865\u9632","Backstop"),66,12],left:[S("\u5DE6\u7FFC\u5305\u5939","Left flank"),26,-13],right:[S("\u53F3\u7FFC\u5305\u5939","Right flank"),26,13],cross:[S("\u524D\u65B9\u6A2A\u5207","Cut across"),46,0],drop:[S("\u9AD8\u5904\u98DE\u964D","Dive"),18,0],runner:[S("\u7ED5\u8DEF\u622A\u51FB","Flank"),70,0],hunt:[S("\u6B63\u9762\u8FFD\u51FB","Pursue"),14,0],evade:[S("\u62C9\u5F00\u8DDD\u79BB","Evade"),-40,0]},pv={merge:S("\u8F6C\u5165\u8DDF\u9632","Shadow"),vault:S("\u8DC3\u5899\u6362\u4FA7","Vault"),peel:S("\u4E24\u7FFC\u8BA9\u7EBF","Peel off"),dropCut:S("\u98DE\u964D\u6A2A\u5207","Dive cut"),rescue:S("\u622A\u51FB\u89E3\u56F4","Rescue"),screen:S("\u4FA7\u7FFC\u63A9\u62A4","Screen"),insideLine:S("\u5185\u7EBF\u63A5\u5E94","Inside line"),leap:S("\u7A7A\u4E2D\u622A\u51FB","Air cut"),landing:S("\u5C01\u5835\u843D\u70B9","Trap landing"),wait:S("\u7B49\u5F85\u63A5\u5E94","Wait"),cover:S("\u9884\u5224\u8DF3\u8DC3","Cover jump"),pincerLeft:S("\u5DE6\u4FA7\u903C\u8FD1","Close left"),pincerRight:S("\u53F3\u4FA7\u903C\u8FD1","Close right"),pairCut:S("\u62A2\u5148\u6A2A\u5207","Cut ahead"),stageLanding:S("\u51C6\u5907\u622A\u843D","Cover drop"),guardJump:S("\u63A5\u5E94\u9632\u8DF3","Guard jump"),guardTurn:S("\u5C01\u5835\u8F6C\u5411","Block turn"),yield:S("\u9519\u5F00\u8BA9\u884C","Yield")};function _v(t,e=t.role){return e===t.role&&t.yieldUntil>t.clock?S("\u9519\u5F00\u8BA9\u884C","Yield"):e===t.role&&t.levelOrder&&!t.task?.active&&t.climb&&t.climb.seen>=t.clock-.12?t.layout?.base<0?S("\u8FD4\u56DE\u5730\u9762","To street"):t.levelOrder===2?S("\u9AD8\u4F4D\u8FC2\u56DE","High route"):S("\u4E2D\u5C42\u8FC2\u56DE","Mid route"):e===t.role&&t.task?.active&&pv[t.task.phase]?pv[t.task.phase]:oE[e]?.[0]}var lE=Math.sin,cE=Math.cos;function uE(t,e){let n=t*gi/6,i={i:t,alive:!0,x:lE(n)*64,z:cE(n)*64,yaw:-n+(t?.69:.06),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new ne,f:new ne,r:new ne,u:new ne(0,1,0),kills:0};return ox(i,e),i}function fo(t=!0,e=()=>{},n=0,i=0,r=1,s=!1,a=0){var p,h;if(!t)throw new RangeError("Racing has been removed");if(![0,1,2].includes(i))throw new RangeError("Unknown survival format");if(r&&!En.has(r))throw new RangeError("Unknown arena");if(a&&(i!==1||!r||s||!Number.isInteger(a)||!fp[a]))throw new RangeError("Invalid lesson");let l=(a?fp[a]:r?Xg(i,n,s):Ng(i,n)).map((m,x)=>uE(x,m)),c=l[0],u={bikes:l,me:c,seed:n,mode:i,archived:s,training:a,layout:En.get(r),mistakes:i!==1,squadMode:i===0?"cover":null,district:r,grid:new Map,stepN:0,left:l.length,squads:[],time:0,arena:t,rank:6,over:!1,crashView:!1};for(let m of l)m.district=r,m.layout=u.layout,r&&(m.deck=yh(m.x,m.z,m.y+.01,u.layout.depths)),m.style=Math.sin(n*.609+m.i*4.43),m.team=a===3&&m.i===3||a===4&&m.i===1?0:Fg(i,m.i),m.dye=i!==2?zg[m.team]:Cr[m.i],m.name=Ug[m.i],m.squad=(p=u.squads)[h=m.team]??(p[h]=[]),m.squad.push(m);u.teams=u.squads.length;{let m=qs(n*136713+17^2781490191),x=d=>{d.elite=!0,d.name="\u2726 "+d.name},g=d=>{let v=d.filter(_=>_.i);v.length&&x(v[Math.floor(m()*v.length)])};if(i===0)for(let d of u.squads)g(d);else i===2?(g(l.slice(1,6)),g(l.slice(6))):s?g(l):a||u.squads[1].forEach(x);u.elites=l.filter(d=>d.elite)}a&&Tx(u),u.focus=c;function f(m,x,g){m.alive&&(lx(m),m.killer=x?.i??-1,m.cause=g||null,m.deadAt=u.time,m===c&&i===0&&!u.broadcast&&!u.replay&&(!u.autopilot||u.mapPilot)&&(u.crashView=!0),m.impact=1,!m.fall&&!m.strike&&(m.spark=m.p.clone().addScaledVector(m.u,.9)),x&&x.team!==m.team&&(x.kills++,x.i||e(S("\u5C01\u9501\u6210\u529F  +1","Elimination  +1"),"pass")),e(m.fall?m.i?m.name+S("\u3000\u5931\u8861\u6454\u8F66"," crashed"):S("\u91CD\u649E ","Hit ")+x.name+S(" \xB7 \u5931\u8861\u6454\u8F66"," \xB7 Lost balance"):m.i?m.name+S("  \u51FA\u5C40"," is out"):x?x===m?S("\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899","You hit your own wall"):(x.team===m.team?S("\u961F\u53CB ","Teammate "):"")+x.name+S("  \u5C01\u9501\u4E86\u4F60"," blocked you"):g||S("\u649E\u4E0A\u8FB9\u754C","Hit the boundary"),"crash",m))}return u.step=(m,x)=>{if(u.over)return;u.broadcast&&(x=null),u.time+=m;let g=u.autopilot!==(x==null);g&&(c.mistake=null),u.autopilot=x==null,u.autopilot&&(u.usedPilot=!0),u.stepN++,a&&Ax(u);for(let d of l)wh(d,u.time);if(!u.replay&&!a&&(u.stepN%12===1||u.plannedCount!==u.left||g&&i===0)&&(Pp(u),u.plannedCount=u.left),u.stepN%120===0)for(let[d,v]of u.grid){let _=0;for(;_<v.length&&v[_].age<u.time-Un;)_++;_===v.length?u.grid.delete(d):_&&v.splice(0,_)}if(i===0&&r&&!u.replay)for(let d of u.squads)vv(u,d,x);else for(let d of l)d.alive&&(d.clock=u.time,d.intent=u.replay?u.replay(d,u):!d.i&&x!=null?x:a?Cx(u,d):Bh(d,u));for(let d of l)d.alive&&(u.archived||(d.wallStart??(d.wallStart=new ne),d.wallStart.copy(d.p).addScaledVector(d.u,.85)),us(d,m,d.intent,e,f));mx(u,m,e,f),u.left=l.filter(d=>d.alive).length,u.teams=u.squads.filter(d=>d.some(v=>v.alive)).length,u.allies=c.squad.filter(d=>d.alive).length,u.rank=u.allies?1:u.teams+1,a&&bx(u),a&&u.stepN>=Sx*120&&(u.over=!0),(!u.broadcast&&!u.allies||u.teams<=1)&&(u.over=!0),u.crashView&&(u.over||u.time-c.deadAt>=1.2)&&(u.crashView=!1),!u.focus.alive&&!u.crashView&&(u.focus=(u.broadcast?u.focus.squad:c.squad).find(d=>d.alive)||u.broadcast&&l.find(d=>d.alive)||u.focus)},u}var{abs:Ye,sin:Qi,cos:ea,hypot:Sv,min:Ks,max:Mi,sign:po,atan2:hE}=Math;function xo(t,e){return(e.x-t.x)*Qi(t.yaw)-(e.z-t.z)*ea(t.yaw)}function Qs(t,e){return(e.x-t.x)*ea(t.yaw)+(e.z-t.z)*Qi(t.yaw)}function mo(t,e){return Sv(e.x-t.x,e.z-t.z)+Ye(t.y-e.y)*2}var fE=(t,e,n)=>hE((e-t.x)*ea(t.yaw)+(n-t.z)*Qi(t.yaw),(e-t.x)*Qi(t.yaw)-(n-t.z)*ea(t.yaw));function go(t,e,n){return[t.x+Qi(t.yaw)*e+ea(t.yaw)*n,t.z-ea(t.yaw)*e+Qi(t.yaw)*n]}function wv(t){return t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:Ye(t.x)>135&&Ye(Ye(t.z)-43)<15&&t.x*t.f.x<-85||Ye(t.z)>138&&Ye(t.x)<18&&t.z*t.f.z<-85}function Tv(t){let e=t.bikes.filter(n=>n.alive);for(let n of t.squads){let o=function(l,c){let u=1/0,f;for(let p of a){let h=c(p)-(p.previous===l?23:0);h<u&&(u=h,f=p)}return f&&(f.role=l,a.splice(a.indexOf(f),1)),f},i=n.filter(l=>l.alive),r=e.filter(l=>l.team!==n[0].team);if(!i.length||!r.length)continue;if(!n.target?.alive||t.time>=n.replan){n.order=0;let l=1/0;for(let c of r){let u=i.map(p=>mo(p,c)).sort((p,h)=>p-h),f=u[0]+(u[1]||0)*.62+r.filter(p=>p!==c&&p.team===c.team&&mo(p,c)<24).length*8;c===n.target&&(f-=22),f<l&&(l=f,n.target=c)}n.replan=t.time+.85}let s=n.target,a=i.slice();for(let l of i)l.target=s,l.previous=l.role,l.role="hunt";if(i.length>1){let l=o("drop",c=>c.y>s.y+6||wv(c)||c.air&&c.takeoff?.dive?mo(c,s)-c.y*4:1/0);if(a.length>=2){let c,u=1/0,f=(p,h)=>Ye(xo(s,p)-8)*.88+Ye(Qs(s,p)-h*10)+Mi(0,-h*Qs(s,p))*.85+(p.previous===(h<0?"left":"right")?-24:0);for(let p of a)for(let h of a)if(p!==h){let m=f(p,-1)+f(h,1);m<u&&(u=m,c=[p,h])}c[0].role="left",c[1].role="right",a=a.filter(p=>!c.includes(p))}a.length&&o("cross",c=>Ye(xo(s,c)-38)+Ye(Qs(s,c)))}for(let l of i){if(l.role==="hunt"&&i.length===1&&r.length>1){let c=r.reduce((u,f)=>mo(u,l)<mo(f,l)?u:f);r.some(u=>u.team===c.team&&u!==c&&u.alive)&&(l.role="evade"),l.target=c}l.role!==l.previous&&(l.decision=0)}}}function Mv(t,e,n,i,r){let s=t.grid.get(yp(n,i));if(!s)return 1/0;let a=1/0;for(let o of s){if(t.time-o.age>13||o.rider===e&&e.distance-o.d<4)continue;let l=n-o.x,c=i-o.z,u=It((l*o.dx+c*o.dz)*o.inv,0,1),f=r-o.y-(o.to.y-o.y)*u;f>gp||f<-1.84||(a=Ks(a,(l-u*o.dx)**2+(c-u*o.dz)**2))}return a}function kp(t,e,n){let i=Mi(24,e.speed),r=xo(e,t),s=Qs(e,t),a=po(s)||1,o=It((Ye(s)-2)/Mi(26,t.speed),.1,3);for(let c=0;c<4;c++){let u=It(i*o+n-r,-70,70);o=It(Sv(u,s)/Mi(29,t.speed),.12,3.8)}let l=i*o+n;return go(e,l,-a*It(10-Ye(s)*.35,0,9))}function dE(t,e){let n=t.target||e.me,i=mo(t,n),r=xo(n,t),s=Qs(n,t),a=!1,o=!1,l=!1,c=!1,u;if(t.role==="evade"){let h=1/0,m=1/0,x=1/0;for(let g of e.bikes)if(g.alive&&g.team!==t.team&&Ye(g.y-t.y)<4){let d=xo(t,g),v=Qs(t,g);if(d<-12||d>25)continue;v<0?h=Ks(h,Ye(v)):m=Ks(m,v),d>0&&Ye(v)<4&&(x=Ks(x,d))}(h<12&&m<12||Ks(h,m)<5.2&&x<21)&&(t.runUntil=e.time+1.25),a=t.runUntil>e.time&&t.energy>.38,l=!a&&Ks(h,m)>14&&i>28,u=go(t,38,0),Mi(Ye(u[0]),Ye(u[1]))>146&&(u=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>1.8){let h=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),m=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-h))))/26,x=Ye(s)/Math.max(.055,m),g=Ye(Qi(t.yaw-n.yaw)),d=x/Mi(.54,g);o=t.speed>d+2.4,l=d<27,a=d>36,u=go(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let h=t.deck;u=h.axis==="x"?[t.f.x>0?h.x1+8:h.x0-8,(h.z0+h.z1)/2]:[(h.x0+h.x1)/2,t.f.z>0?h.z1+8:h.z0-8]}else if(t.role==="drop"&&wv(t))u=Ye(t.x)>135?[po(t.x)*71,po(t.z)*43]:[0,po(t.z)*55];else if(t.role==="drop"&&t.y>n.y+5){let h=(3.4+Math.sqrt(11.559999999999999+52*Mi(0,t.y-n.y-4.4)))/26,m=kp(t,n,25+t.style*3),x=xo(n,t),g=x/Mi(23,n.speed),d=Qi(t.yaw-n.yaw),v=Ye(d)>.46,_=t.deck;if(!t.air&&g>h+1.48&&!v)u=go(t,34,0),_.code==="LINK"&&(u[1]=(_.z0+_.z1)/2),_.code==="CROWN"&&(u[0]=0);else{u=m;let y=t.x+t.f.x*4.85,M=t.z+t.f.z*4.85;!t.air&&zl(y,M,t.y+.1).height(y,M)<t.y-5&&(c=Ye(s)>14&&Ye(s)<64,o=Ye(s)<24,a=Ye(s)>38)}}else if(t.role==="left"||t.role==="right"){let h=t.role==="left"?-1:1,m=It(2.35+Mi(0,i-6)*.18,2.4,10.5),x=It((Ye(s)-m)/30+.32,.28,1.8),g=Mi(23,n.speed)*x+5;r>g-2&&Ye(s)>9&&(g=r+Mi(3,18-Ye(s)*.3)),u=go(n,g,m*h),o=r>5&&Ye(s)<13&&n.speed<35,l=r>2&&Ye(s)<14,a=r<-13&&i>23}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(u=kp(t,n,15+3*t.style),Ye(s)<9&&r>4&&Ye(Qi(n.yaw-t.yaw))>.48&&(t.cut={goal:go(t,33,0),until:e.time+.56,target:n})):u=t.cut.goal,a=Ye(s)>48&&r<35):(u=kp(t,n,5+3*t.style),a=i>44&&r<0);if(!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let h=po(t.x)||1,m=po(t.z)||1;Ye(t.x)>70?u=Ye(t.x)>129&&Ye(Ye(t.z)-43)<16?[h*71,m*43]:[h*146,m*43]:u=Ye(t.z)>129&&Ye(t.x)<18?[0,m*66]:[0,m*146]}let f=fE(t,...u),p=It(f*1.94-t.turn*.16,-1,1);return Ye(f)>1.3&&!t.air&&(o=!0),{steer:p,gas:!l,brake:!!o,boost:a&&t.energy>.18&&!o,jump:c}}function Vh(t,e,n,i){let r=t.x,s=t.z,a=t.yaw,o=t.speed,l=t.turn,c=t.y,u=n.jump?15.8:t.vy,f=t.air||n.jump,p=.056,h=1/0,m=0;for(let x=1;x<=20;x++){let g=x*p;l+=((x<9?n.steer:0)-l)*.46;let d=n.brake&&x<10;o+=((d?12:n.boost?42:n.gas?33:22)-o)*(d?.28:n.boost?.18:.095),a+=l*(f?.62:d?3.1:n.boost?1.52:2.08)*p;let v=Qi(a),_=-ea(a),y=r,M=s,A=c;r+=v*o*p,s+=_*o*p;let w=zl(r,s,c+(f?.12:1.75)),R=w.height(r,s),T=R>c+.57&&!f&&w.axis&&!w.contains(y,M);f||R<c-1.82?(f=!0,u-=26*p,c+=u*p,u<0&&c<R&&(c=R,f=!1,u=0)):(c=R,u=It((c-A)/p,-7,7));let E=ps-Mi(Ye(r),Ye(s)),k=Ks(Mv(e,t,r+v*1.3,s+_*1.3,c),Mv(e,t,(r+y)*.5+v,(s+M)*.5+_,(c+A)*.5));if(k<.89||E<1.6||T||!f&&vp(r,s,c))return{cost:m+40+(21-x)*7,at:g,wall:k<.89};(E<5||k<4)&&(m+=.46);for(let z of i){if(Ye(z.y-c)>3.1||t.role==="evade"&&t.f.dot(z.f)>.73&&Ye(Qs(t,z))>2.05)continue;let U=(r-z.x)*z.f.x+(s-z.z)*z.f.z,O=Ye((r-z.x)*z.f.z-(s-z.z)*z.f.x);if(!(O>3.1||U<-2.7)){if(O<1.04&&U<z.speed*g-1.2&&U>0&&g<.67)return{cost:m+42+(21-x)*5,at:g,wall:!0};Ye(U-z.speed*g)<3.2&&g<.52&&(m+=O<1.22?11:1.25)}}}return{cost:m,at:h}}function Ev(t,e){if(t.plan&&e.time<t.decision)return t.plan;let n=dE(t,e),i=e.bikes.filter(l=>l.alive&&l!==t&&Ye(l.x-t.x)<52&&Ye(l.z-t.z)<52),r=Vh(t,e,n,i),s=n,a=r.cost,o=!t.air&&t.jumpLock<=0&&t.energy>.32;if(r.wall&&r.at>.49&&o&&t.role==="evade"&&(a=0),t.role==="evade"&&r.at===1/0&&a<10&&(a=0),r.wall&&r.at<=.49&&r.at>=.23&&o){let l={...n,jump:!0,brake:!1};Vh(t,e,l,i).at>.7&&(s=l,a=0)}if(a>4){for(let l of[-1,-.54,0,.54,1])for(let c of[!1,!0]){let u={steer:l,brake:c,gas:!0},f=Vh(t,e,u,i).cost+Ye(n.steer-l)*3+(c?3:0)+Ye(t.turn-l)*.75;f<a&&(s=u,a=f)}if(a>18&&o&&t.role!=="evade")for(let l of[n.steer,-1,1]){let c={steer:l,jump:!0,gas:!0},u=Vh(t,e,c,i).cost+12;u<a&&(a=u,s=c)}}return t.decision=e.time+(r.wall?.052:.091)+.011*t.style,t.plan=s}function pE(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var NP=[S("\u8F66\u961F\u6218","Team Battle"),S("\u5355\u8F66\u7A81\u56F4","Breakout"),S("\u81EA\u7531\u751F\u5B58","Free-for-All")],Av=["#ff521e","#19eaff","#f141a9"],Hh=[S("\u4F60","YOU"),"NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX"],Cv=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df"];function bv(t,e){let n=pE(e*43367+45);if(t===1){let i=n()<.5?1:-1,r=(n()<.5?1:-1)*(74+n()*36),s=[[-146*i,r,i*Math.PI/2]],a=[];for(let o of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(o)<20&&Math.abs(l)>122||Math.hypot(o+146*i,l-r)<57||a.push([o,l]);for(;s.length<5;){let o=Math.floor(n()*a.length),[l,c]=a.splice(o,1)[0],u=Math.atan2(-78*i-l,c-r);Math.abs(l)>136&&Math.abs(c)===43&&(u=-Math.sign(l)*Math.PI/2),s.push([l,c,u])}return s}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var Rv=(t,e)=>t===1?+(e>0):t===2?e:Math.floor(e/4);var Vl=Math.sin,Iv=Math.cos,ta=Math.abs;function Pv(t,e){{let n=Ah(t.s);t.p=Lx(n,t.x,t.h),t.u=n.u;let i=Math.asin(It(t.vx/Math.max(1,t.speed),-.45,.45));t.f=n.f.clone().multiplyScalar(Iv(i)).addScaledVector(n.r,Vl(i)),t.r=t.f.clone().cross(n.u).normalize()}}function mE(t,e,n){let i=t*kx/6,r={i:t,alive:!0,s:[0,7,10,16,19,25][t],x:e?Vl(i)*64:[0,6,-6,11,-11,2][t],z:Iv(i)*64,yaw:-i+(e?t?.69:.06:.12),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new ri,f:new ri,r:new ri,u:new ri(0,1,0),kills:0};return e?zx(r,n):Pv(r,e),r}function Gh(t=!1,e=()=>{},n=0,i=0){var f,p;let s=(t?bv(i,n):Array(6).fill(null)).map((h,m)=>mE(m,t,h)),a=s[0],o={bikes:s,me:a,seed:n,mode:i,grid:new Map,stepN:0,left:s.length,squads:[],time:0,arena:t,rank:6,over:!1,lap:1,splits:[],last:0};for(let h of s)h.style=Math.sin(n*.609+h.i*4.43),h.team=t?Rv(i,h.i):h.i,h.dye=t&&i!==2?Av[h.team]:Cv[h.i],h.name=Hh[h.i],h.squad=(f=o.squads)[p=h.team]??(f[p]=[]),h.squad.push(h);o.teams=o.squads.length,o.focus=a;function l(h,m,x){h.alive&&(Nx(h),h.killer=m?.i??-1,h.deadAt=o.time,m&&m.team!==h.team&&(m.kills++,m.i||e(S("\u5C01\u9501\u6210\u529F  +1","Elimination  +1"),"pass")),e(h.i?Hh[h.i]+S("  \u51FA\u5C40"," is out"):m?m===h?S("\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899","You hit your own wall"):(m.team===h.team?S("\u961F\u53CB ","Teammate "):"")+Hh[m.i]+S("  \u5C01\u9501\u4E86\u4F60"," blocked you"):x||S("\u649E\u4E0A\u8FB9\u754C","Hit the boundary"),"crash",h))}function c(h,m,x){let g=h.i!==0,d=x.steer,v=x.brake,_=x.gas,y=x.boost;if(h.cool=Math.max(0,h.cool-m),h.shield=Math.max(0,h.shield-m),h.pulse=Math.max(0,h.pulse-m),h.impact=Math.max(0,h.impact-2.6*m),g){let R=mp(h.s+48),T=kr(R.s-h.s+yn/2,yn)-yn/2,E=T<100&&T>0&&(h.i+Math.floor(R.s))%3?R.x:9*Vl(.0067*h.s+h.i*1.36);for(let k of s)k!==h&&k.s>h.s&&k.s-h.s<38&&ta(k.x-h.x)<3.8&&(E=It(k.x+(h.x>k.x?5:-5),-12,12));d=It((E-h.x)*.175-h.vx*.028+Ah(h.s+6).k*15,-1,1),v=!1,_=!0,y=Vl(h.s*.016+h.i*1.9)>.8&&h.energy>.08}h.braking=v,h.boost=!v&&y&&h.energy>(h.boost?0:.14),h.energy=It(h.energy+m*(h.boost?-.31:t?.11:.056),0,1),h.turn=Lr(h.turn,d,d*h.turn<0?15:10,m);let M=h.boost||h.pulse>0,A=(v?30:g?73.3-h.i*1.5+It((a.s-h.s)*.021,-3,3)+Vl(h.s*.015+h.i)*1.6:_?78:60)+(M&&!v?26:0);h.speed=Lr(h.speed,A,v?4.6:M?3.5:h.speed<A?1.32:1.75,m),h.roll+=m*h.speed;{let R=Ah(h.s),T=-R.k*h.speed*h.speed*.079,E=h.turn*Math.min(h.speed*.42,v?19:22)+T;h.vx=Lr(h.vx,E,v?12:h.h>0?3.2:7.7,m),h.x+=h.vx*m,ta(h.x)>co-.66&&(h.x=Math.sign(h.x)*(co-.67),h.cool<=0&&(h.speed*=.68,h.cool=.65,h.impact=1,g||e(S("\u64E6\u78B0\u62A4\u680F","Grazed the rail"),"hit",h)),h.vx=-Math.sign(h.x)*7);let k=h.s;h.s+=m*Math.sqrt(Math.max(0,h.speed*h.speed-h.vx*h.vx))/It(1-R.k*h.x,.88,1.14),h.lean=Lr(h.lean,It(h.turn*.51+R.k*h.speed*.38,-.88,.88),9,m),h.vh-=25*m,h.h=Math.max(0,h.h+h.vh*m),h.h||(h.vh<-5&&!g&&e("","land"),h.vh=0);let z=mp(h.s);kr(k,yn)<z.s&&kr(h.s,yn)>=z.s&&ta(h.x-z.x)<3.3&&(h.energy=Math.min(1,h.energy+.38),h.pulse=1.36,z.jump&&(h.vh=14),g||e(z.jump?S("\u817E\u8DC3","AIR"):S("\u52A0\u901F\u5E26","RUSH"),"pad")),!h.finish&&h.s>=pp*yn&&(h.finish=o.time)}Pv(h,t);let w=h.trail;if(!w.length||h.p.distanceToSquared(w[w.length-1])>(t?1:1.69)){let R=h.p.clone();R.age=o.time,R.s=h.s,R.xLane=h.x,w.push(R)}for(;w.length&&(o.time-w[0].age>(t?8:1.1)||w.length>355);)w.shift()}function u(h,m){let x=!1;if(!h.h)for(let g of s){if(h===g)continue;let d=kr(g.s-h.s+yn/2,yn)-yn/2;if(d<0||d>115||g.finish)continue;if(d<3.45&&ta(g.x-h.x)<1.02&&g.h<1.6){let M=h.x>g.x?1:-1;ta(h.x+M*.8)>co-.7&&(M*=-1),h.vx+=M*m*100,h.x=It(h.x+M*m*3,-co+.67,co-.67),!h.boost&&!h.pulse&&!h.cool&&(h.speed=Math.min(h.speed,g.speed*.95))}let v=g.trail;if(!v.length||g.s-v[0].s<d)continue;let _=v[v.length-1];for(let M=v.length-1;M>=0&&(_=v[M],!(g.s-_.s>=d));M--);let y=ta(_.xLane-h.x);ta(_.y-h.p.y)>2||(y<(d<3?1.18:.86)&&!h.cool&&!h.boost&&!h.pulse?(h.speed*=.77,h.impact=1,h.cool=.97,h.i||e(S("\u5149\u8F68\u5E72\u6270","Trail interference"),"hit",h)):y>=.9&&y<3.6&&(x=!0))}h.near=x}return o.step=(h,m)=>{if(!o.over){if(o.time+=h,t){if(o.stepN++,o.autopilot=m==null,!o.replay&&o.stepN%12===1&&Tv(o),o.stepN%120===0)for(let[x,g]of o.grid){let d=0;for(;d<g.length&&g[d].age<o.time-13;)d++;d===g.length?o.grid.delete(x):d&&g.splice(0,d)}for(let x of s)x.alive&&(x.clock=o.time,x.intent=o.replay?o.replay(x,o):x.i||m==null?Ev(x,o):m);for(let x of s)x.alive&&Ch(x,h,x.intent,e,l);Fx(o,h,e,l)}else{for(let x of s)x.alive&&c(x,h,m);for(let x of s)x.alive&&u(x,h)}if(t){let x=s.filter(g=>g.alive).length;o.left=x,o.teams=o.squads.filter(g=>g.some(d=>d.alive)).length,o.allies=a.squad.filter(g=>g.alive).length,o.rank=o.allies?1:o.teams+1,o.focus.alive||(o.focus=a.squad.find(g=>g.alive)||o.focus),(!o.allies||o.teams<=1)&&(o.over=!0)}else o.rank=1+s.filter(x=>x.s>a.s).length,a.s>=o.lap*yn&&(o.splits.push(o.time-o.last),o.last=o.time,o.lap===pp?o.over=!0:(o.lap++,e(S("\u6700\u540E\u4E00\u5708","Final lap"),"pass")))}},o}var Si=120,vo={coop:"\u534F\u540C\u4F5C\u6218",pinch:"\u4E24\u7FFC\u5939\u903C",air:"\u7A7A\u4E2D\u62E6\u622A",hit:"\u8FD1\u8DDD\u5C01\u9501",vault:"\u8DC3\u5899\u7A81\u56F4",chain:"\u8FDE\u7EED\u5C01\u9501",counter:"\u7A81\u56F4\u53CD\u51FB",final:"\u51B3\u80DC\u5C01\u9501",crowd:"\u6DF7\u6218\u622A\u51FB"};function kv(t,e){let n=t.bikes.map(()=>[]),i=t.bikes.map(()=>new Uint8Array(Si)),r=new Map,s=[],a,o;function l(g){if(!e||t.autopilot||t.broadcast||t.replay||!t.me.alive)return;(g.kind==="chain"||g.kind==="vault"?g.target===t.me.i:g.ids.includes(t.me.i))&&(!a||a.score<g.score)&&(a=g)}function c(){let g=a;if(a=null,!!g){if(o){let d=p-o.tick;if(d<Si&&o.score>=g.score||o.kind===g.kind&&d<2*Si)return}o={tick:p,kind:g.kind,score:g.score},e(g.kind)}}function u(g){s.push(g),l(g)}let f=gx(t,u),p=0;function h(){if(!(t.stepN<=p)){p=t.stepN;for(let g of t.bikes)i[g.i][p%Si]=+(g.air&&g.h>.25);for(let g of t.bikes){if(!g.alive&&g.deadAt!==t.time)continue;f.observe(g,p);let d=g.intent;if(d){let v=n[g.i],_=v.at(-1),y=+!!d.gas+2*!!d.brake+4*!!d.boost+8*!!d.jump;(!_||_[1]!==d.steer||_[2]!==y)&&v.push([p,d.steer,y])}if(!g.alive){let v=t.bikes[g.killer];if(!v||v.team===g.team)continue;let _=g.strike,y=_?t.time-_.age:0;if(_?_.owner!==v.i||y<0||y>.85:!g.fall)continue;let M=_?i[v.i][Math.round(_.age*Si)%Si]:v.air&&v.h>.5,A=g.air&&g.h>1.25&&M,w=t.mode===2,R=t.mode===1&&!t.training&&v.i===0,T=!t.classic&&t.over&&v.alive;if(!A&&(!v.alive||y>(w||R||T?.8:.5)))continue;let E=w&&t.bikes.some(U=>U.alive&&U!==v&&g.p.distanceToSquared(U.p)<16**2),z={kind:A?"air":R?"counter":T?"final":E?"crowd":"hit",final:T,at:p,target:g.i,team:v.team,ids:[v.i],score:(A?110:R?82:T?67:E?54:14)+Math.round(10*(1-y))+(T?10:0)};u(z),f.finish(v,g,z)}}if(p%12||t.mode===2)return c();for(let g of t.bikes){if(!g.alive)continue;let d=t.bikes.filter(v=>v.alive&&v.team!==g.team&&(v.target===g||!v.i&&t.autopilot===!1)&&Math.abs(v.y-g.y)<=5.5&&v.p.distanceToSquared(g.p)<27**2);for(let v=0;v<d.length;v++)for(let _=v+1;_<d.length;_++){let y=d[v],M=d[_];if(y.team!==M.team||y.target!==g&&M.target!==g)continue;let A=ot(g,y),w=ot(g,M),R=lt(g,y),T=lt(g,M),E=Math.min(y.p.distanceTo(g.p),M.p.distanceTo(g.p));if(E>13)continue;let k=A*w<0&&Math.min(Math.abs(A),Math.abs(w))>1.5&&Math.max(Math.abs(R),Math.abs(T))<18;if(!k&&!(Math.max(R,T)>1&&Math.min(R,T)<0&&Math.abs(R-T)>7||Math.abs(A-w)>6&&y.role!==M.role&&Math.max(R,T)>-3))continue;let z=(g.i*32+y.i)*32+M.i,U=r.get(z);(!U||p-U.last>12)&&(U={start:p,streak:0},r.set(z,U)),U.last=p,U.streak=k?U.streak+1:0;let O=U.streak>=4?"pinch":"coop";if(p-U.start<48&&O==="coop")continue;let V=(O==="pinch"?60:32)+Math.min(14,(p-U.start)/24)+13-E;if((!U.event||p-U.event.at>Si*10)&&(U.event={target:g.i,team:y.team,ids:[y.i,M.i],score:0},s.push(U.event)),V>U.event.score){let H=U.event.kind!==O;Object.assign(U.event,{kind:O,at:p,score:V}),H&&l(U.event)}}}c()}}function m(){let g=[];for(let v of s.slice().sort((_,y)=>_.at-y.at)){let _=g.findLast(y=>y.target===v.target&&v.kind!=="chain"&&!y.kinds.includes("chain")&&y.team===v.team&&v.at-y.first<=Si*13&&v.ids.some(M=>y.ids.includes(M)));_||(_={first:v.opening??v.at,target:v.target,team:v.team,ids:[],marks:[]},g.push(_)),_.ids=[...new Set([..._.ids,...v.ids])],_.marks.push(v),_.start=Math.max(0,_.first-4*Si),_.end=Math.min(p,v.at+(["coop","pinch","vault"].includes(v.kind)?2*Si:Si)),_.kinds=[...new Set(_.marks.map(y=>y.kind))],_.score=Math.max(..._.marks.map(y=>y.score))+_.kinds.length*10+(_.kinds.includes("pinch")&&_.kinds.includes("air")?50:0),v.kind==="chain"&&(_.chain=!0),_.title=_.kinds.filter(y=>y!=="coop"||!_.kinds.includes("pinch")).filter(y=>y!=="hit"||_.kinds.length===1).slice(0,3).map(y=>vo[y]).join(" \xB7 "),v.kind==="chain"&&(v.doubleAir?_.title="\u7A7A\u4E2D\u53CC\u622A":v.airAt?_.title="\u7A7A\u4E2D\u62E6\u622A \xB7 \u8FDE\u7EED\u5C01\u9501":v.final&&(_.title="\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC"))}let d=[];for(let v of g.sort((_,y)=>y.score-_.score))d.length>=6||d.length>=2&&v.kinds.length===1&&v.kinds[0]==="hit"||d.some(_=>_.chain&&_.ids.includes(v.target)&&v.ids.includes(_.target)&&v.first>=_.first&&v.first<=_.marks.at(-1).at)||d.some(_=>_.target===v.target&&Math.min(_.end,v.end)-Math.max(_.start,v.start)>Si)||d.push(v);return d}function x(g){let d=(t.classic?Gh:fo)(!0,g,t.seed,t.mode,t.district,t.archived,t.training);return t.training&&(d.lesson.callTick=t.lesson.callTick),d.broadcast=t.broadcast,d.classic=t.classic,d.me.name=t.me.name,d.replay=Th({tape:n,tasks:n.map(()=>[])}),d}return{sample:h,clips:m,restore:x,tape:n}}function Lv(t,e){let n=[],i=t.marks.filter(r=>r.kind!=="coop");t.chain&&i.push({at:t.first}),i.length||i.push(t.marks.at(-1));for(let r=t.start;r<t.end;){let s=e&&i.some(a=>r>=a.at-132&&r<a.at+48);n.push({tick:r,half:s}),r+=s?1:2}for(let r=0;r<(t.end-t.marks.at(-1).at<48?40:1);r++)n.push({tick:t.end,half:!1});return n}function Wh(t,e){let n=e.bikes[t.target],i=t.ids.map(x=>e.bikes[x]),r=t.marks.find(x=>x.kind==="air")?.at??t.marks[0].airAt,s=new ne,a=t.chain||t.kinds.includes("counter"),o=a?48:30,l=new ne,c=new ne,u=new ne,f=0;function p(x){return ie((o+20-x.p.distanceTo(n.p))/20,0,1)*ie(1-(e.time-(x.deadAt??e.time))*2,0,1)}function h(x=!0){x&&(e.focus=n),u.copy(n.p);let g=1;for(let M of i){let A=p(M);u.addScaledVector(M.p,A),g+=A}u.divideScalar(g),u.y+=1.2,l.lerp(u,f?.17:1);let d=0;for(let M of[n,...i]){let A=M===n?1:p(M);d=Math.max(d,M.p.distanceTo(l)*A)}let v=r?ie((e.stepN-r+260)/160,0,1):0,_=v*v*(3-2*v);if(c.set(-10-9*_,23-11*_,16-21*_).normalize(),e.district){s.set(-Math.sign(l.x)*Math.max(0,Math.abs(l.x)-372),0,-Math.sign(l.z)*Math.max(0,Math.abs(l.z)-372));let M=ie(s.length()/65,0,1);s.normalize(),s.y=.82,c.lerp(s.normalize(),M*M*(3-2*M)).normalize()}let y=Math.max(26-6*_,Math.min(a?67:49,(d+3)*2.35));f+=(y-f)*(f?.08:1)}function m(x){x.up.set(0,1,0),x.position.copy(l).addScaledVector(c,f*Math.max(1,1/x.aspect)),x.lookAt(l),x.fov=60}return{update:h,direct:m}}function Dv(t,e){let n=r=>e.bikes[r].name,i=t.ids.map(n).join(" + ");return t.chain?n(t.target)+" \u2192 "+i:t.kinds[0]==="vault"?n(t.target)+S(" \u8D8A\u8FC7 "," clears ")+n(t.marks[0].ids[0])+S(" \u7684\u5149\u5899","\u2019s wall"):i+" \u2192 "+n(t.target)}function Lp(t,e){let n=t.marks.at(-1);if(t.chain)return e<t.first-130?S("\u8FFD\u9010","Chase"):e<t.first?n.airAt===t.first?S("\u7A7A\u4E2D\u62E6\u622A","Air intercept"):S("\u62A2\u5360\u524D\u8DEF","Taking the lead"):e<n.at?n.doubleAir?S("\u7A7A\u4E2D\u62E6\u622A \xB7 \u9996\u6B21\u547D\u4E2D","Air intercept \xB7 First hit"):S("\u9996\u6B21\u5C01\u9501 \xB7 \u518D\u6B21\u51FA\u51FB","First hit \xB7 Back in pursuit"):n.doubleAir?S("\u7A7A\u4E2D\u53CC\u622A","Double air intercept"):n.final?S("\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC","Streak \xB7 Match point"):S("\u8FDE\u7EED\u5C01\u9501","Streak");let i=t.marks.find(r=>r.kind!=="coop"&&r.at>=e-36)??n;return e>=n.at&&["hit","air","counter","final","crowd"].includes(n.kind)?cr(vo[n.kind])+S("\u6210\u529F"," \xB7 Success"):e>=i.at-155&&e<=i.at+72?cr(vo[i.kind]):t.ids.length>1&&gE(t)?S("\u534F\u540C\u8FFD\u51FB","Team pursuit"):S("\u8FFD\u9010","Chase")}function gE(t){return t.kinds.some(e=>e==="pinch"||e==="coop")}function zv(t,e,n,i,r,s,a){let o=r.tick,l=n.marks.find(y=>y.at>=o-36&&y.kind!=="coop")??n.marks.at(-1),c=o>=l.at-155?l.ids:n.ids,u=y=>y.team?y.dye:a,f='Arial,"PingFang SC","Microsoft YaHei",sans-serif',p=(y,M,A,w,R,T="left",E=f)=>(t.font="bold "+w+"px "+E,t.fillStyle=R,t.textAlign=T,t.fillText(y,M,A),t.measureText(y).width);t.drawImage(e,0,0,1920,1080);let h=t.createLinearGradient(0,0,0,1080);h.addColorStop(0,"#020a18db"),h.addColorStop(.17,"#020a1800"),h.addColorStop(.73,"#020a1800"),h.addColorStop(1,"#020a18ef"),t.fillStyle=h,t.fillRect(0,0,1920,1080),p("RIFT",62,82,48,"#ff6638","left","Arial Black,Arial"),p((i.classic?S("\u7ECF\u5178\u56DE\u653E","Classic replay"):Ji[i.mode])+"   /   #"+i.seed,218,79,28,"#edf5ff"),p(s(o/120),1858,82,38,"#fff","right","Menlo,monospace");let m=l.kind==="vault",x=n.chain||m?[n.target]:c,g=n.chain?c:m?[l.ids[0]]:[n.target],d=u(i.bikes[x[0]]),v=x.map(y=>i.bikes[y].name).join("  +  "),_=92+p(v,92,938,30,d);_+=p(m?"   \u2191   ":"   \u2192   ",_,938,30,"#fff");for(let[y,M]of g.entries())y&&(_+=p("   +   ",_,938,30,"#fff")),_+=p(i.bikes[M].name,_,938,30,u(i.bikes[M]));t.fillStyle=d,t.fillRect(63,912,7,100),p(Lp(n,o),92,1009,53,"#fff"),r.half&&p(S("0.5\xD7   \u6162\u52A8\u4F5C","0.5\xD7   Slow motion"),1858,1005,32,"#83fff2","right"),t.fillStyle="#73f7e3",t.fillRect(0,1075,1920*(o-n.start)/(n.end-n.start),5)}var Wp=(t,e,n)=>{if(!e.has(t))throw TypeError("Cannot "+n)},B=(t,e,n)=>(Wp(t,e,"read from private field"),n?n.call(t):e.get(t)),ut=(t,e,n)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,n)},dn=(t,e,n,i)=>(Wp(t,e,"write to private field"),i?i.call(t,n):e.set(t,n),n),xE=(t,e,n,i)=>({set _(r){dn(t,e,r,n)},get _(){return B(t,e,i)}}),mt=(t,e,n)=>(Wp(t,e,"access private method"),n),vt=new Uint8Array(8),ir=new DataView(vt.buffer),sn=t=>[(t%256+256)%256],Et=t=>(ir.setUint16(0,t,!1),[vt[0],vt[1]]),vE=t=>(ir.setInt16(0,t,!1),[vt[0],vt[1]]),Nv=t=>(ir.setUint32(0,t,!1),[vt[1],vt[2],vt[3]]),Ce=t=>(ir.setUint32(0,t,!1),[vt[0],vt[1],vt[2],vt[3]]),yE=t=>(ir.setInt32(0,t,!1),[vt[0],vt[1],vt[2],vt[3]]),oa=t=>(ir.setUint32(0,Math.floor(t/2**32),!1),ir.setUint32(4,t,!1),[vt[0],vt[1],vt[2],vt[3],vt[4],vt[5],vt[6],vt[7]]),Xp=t=>(ir.setInt16(0,2**8*t,!1),[vt[0],vt[1]]),tr=t=>(ir.setInt32(0,2**16*t,!1),[vt[0],vt[1],vt[2],vt[3]]),Dp=t=>(ir.setInt32(0,2**30*t,!1),[vt[0],vt[1],vt[2],vt[3]]),wi=(t,e=!1)=>{let n=Array(t.length).fill(null).map((i,r)=>t.charCodeAt(r));return e&&n.push(0),n},$h=t=>t&&t[t.length-1],qp=t=>{let e;for(let n of t)(!e||n.presentationTimestamp>e.presentationTimestamp)&&(e=n);return e},nr=(t,e,n=!0)=>{let i=t*e;return n?Math.round(i):i},Fv=t=>{let e=t*(Math.PI/180),n=Math.cos(e),i=Math.sin(e);return[n,i,0,-i,n,0,0,0,1]},Ov=Fv(0),Bv=t=>[tr(t[0]),tr(t[1]),Dp(t[2]),tr(t[3]),tr(t[4]),Dp(t[5]),tr(t[6]),tr(t[7]),Dp(t[8])],Wl=t=>!t||typeof t!="object"?t:Array.isArray(t)?t.map(Wl):Object.fromEntries(Object.entries(t).map(([e,n])=>[e,Wl(n)])),So=t=>t>=0&&t<2**32,en=(t,e,n)=>({type:t,contents:e&&new Uint8Array(e.flat(10)),children:n}),Bt=(t,e,n,i,r)=>en(t,[sn(e),Nv(n),i??[]],r),_E=t=>{let e=512;return t.fragmented?en("ftyp",[wi("iso5"),Ce(e),wi("iso5"),wi("iso6"),wi("mp41")]):en("ftyp",[wi("isom"),Ce(e),wi("isom"),t.holdsAvc?wi("avc1"):[],wi("mp41")])},zp=t=>({type:"mdat",largeSize:t}),ME=t=>({type:"free",size:t}),Xh=(t,e,n=!1)=>en("moov",null,[SE(e,t),...t.map(i=>wE(i,e)),n?eA(t):null]),SE=(t,e)=>{let n=nr(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=qp(a.samples);return o.presentationTimestamp+o.duration})),Fp),i=Math.max(...e.map(a=>a.id))+1,r=!So(t)||!So(n),s=r?oa:Ce;return Bt("mvhd",+r,0,[s(t),s(t),Ce(Fp),s(n),tr(1),Xp(1),Array(10).fill(0),Bv(Ov),Array(24).fill(0),Ce(i)])},wE=(t,e)=>en("trak",null,[TE(t,e),EE(t,e)]),TE=(t,e)=>{let n=qp(t.samples),i=nr(n?n.presentationTimestamp+n.duration:0,Fp),r=!So(e)||!So(i),s=r?oa:Ce,a;return t.info.type==="video"?a=typeof t.info.rotation=="number"?Fv(t.info.rotation):t.info.rotation:a=Ov,Bt("tkhd",+r,3,[s(e),s(e),Ce(t.id),Ce(0),s(i),Array(8).fill(0),Et(0),Et(0),Xp(t.info.type==="audio"?1:0),Et(0),Bv(a),tr(t.info.type==="video"?t.info.width:0),tr(t.info.type==="video"?t.info.height:0)])},EE=(t,e)=>en("mdia",null,[AE(t,e),CE(t.info.type==="video"?"vide":"soun"),bE(t)]),AE=(t,e)=>{let n=qp(t.samples),i=nr(n?n.presentationTimestamp+n.duration:0,t.timescale),r=!So(e)||!So(i),s=r?oa:Ce;return Bt("mdhd",+r,0,[s(e),s(e),Ce(t.timescale),s(i),Et(21956),Et(0)])},CE=t=>Bt("hdlr",0,0,[wi("mhlr"),wi(t),Ce(0),Ce(0),Ce(0),wi("mp4-muxer-hdlr",!0)]),bE=t=>en("minf",null,[t.info.type==="video"?RE():IE(),PE(),DE(t)]),RE=()=>Bt("vmhd",0,1,[Et(0),Et(0),Et(0),Et(0)]),IE=()=>Bt("smhd",0,0,[Et(0),Et(0)]),PE=()=>en("dinf",null,[kE()]),kE=()=>Bt("dref",0,0,[Ce(1)],[LE()]),LE=()=>Bt("url ",0,1),DE=t=>{let e=t.compositionTimeOffsetTable.length>1||t.compositionTimeOffsetTable.some(n=>n.sampleCompositionTimeOffset!==0);return en("stbl",null,[zE(t),ZE(t),JE(t),$E(t),jE(t),KE(t),e?QE(t):null])},zE=t=>Bt("stsd",0,0,[Ce(1)],[t.info.type==="video"?UE(uA[t.info.codec],t):XE(fA[t.info.codec],t)]),UE=(t,e)=>en(t,[Array(6).fill(0),Et(1),Et(0),Et(0),Array(12).fill(0),Et(e.info.width),Et(e.info.height),Ce(4718592),Ce(4718592),Ce(0),Et(1),Array(32).fill(0),Et(24),vE(65535)],[hA[e.info.codec](e),e.info.decoderConfig.colorSpace?BE(e):null]),NE={bt709:1,bt470bg:5,smpte170m:6},FE={bt709:1,smpte170m:6,"iec61966-2-1":13},OE={rgb:0,bt709:1,bt470bg:5,smpte170m:6},BE=t=>en("colr",[wi("nclx"),Et(NE[t.info.decoderConfig.colorSpace.primaries]),Et(FE[t.info.decoderConfig.colorSpace.transfer]),Et(OE[t.info.decoderConfig.colorSpace.matrix]),sn((t.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),VE=t=>t.info.decoderConfig&&en("avcC",[...new Uint8Array(t.info.decoderConfig.description)]),HE=t=>t.info.decoderConfig&&en("hvcC",[...new Uint8Array(t.info.decoderConfig.description)]),GE=t=>{if(!t.info.decoderConfig)return null;let e=t.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let n=e.codec.split("."),i=Number(n[1]),r=Number(n[2]),o=(Number(n[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return Bt("vpcC",1,0,[sn(i),sn(r),sn(o),sn(2),sn(2),sn(2),Et(0)])},WE=()=>{let n=(1<<7)+1;return en("av1C",[n,0,0,0])},XE=(t,e)=>en(t,[Array(6).fill(0),Et(1),Et(0),Et(0),Ce(0),Et(e.info.numberOfChannels),Et(16),Et(0),Et(0),tr(e.info.sampleRate)],[dA[e.info.codec](e)]),qE=t=>{let e=new Uint8Array(t.info.decoderConfig.description);return Bt("esds",0,0,[Ce(58753152),sn(32+e.byteLength),Et(1),sn(0),Ce(75530368),sn(18+e.byteLength),sn(64),sn(21),Nv(0),Ce(130071),Ce(130071),Ce(92307584),sn(e.byteLength),...e,Ce(109084800),sn(1),sn(2)])},YE=t=>{let e=3840,n=0,i=t.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let r=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=r.getUint16(10,!0),n=r.getInt16(14,!0)}return en("dOps",[sn(0),sn(t.info.numberOfChannels),Et(e),Ce(t.info.sampleRate),Xp(n),sn(0)])},ZE=t=>Bt("stts",0,0,[Ce(t.timeToSampleTable.length),t.timeToSampleTable.map(e=>[Ce(e.sampleCount),Ce(e.sampleDelta)])]),JE=t=>{if(t.samples.every(n=>n.type==="key"))return null;let e=[...t.samples.entries()].filter(([,n])=>n.type==="key");return Bt("stss",0,0,[Ce(e.length),e.map(([n])=>Ce(n+1))])},$E=t=>Bt("stsc",0,0,[Ce(t.compactlyCodedChunkTable.length),t.compactlyCodedChunkTable.map(e=>[Ce(e.firstChunk),Ce(e.samplesPerChunk),Ce(1)])]),jE=t=>Bt("stsz",0,0,[Ce(0),Ce(t.samples.length),t.samples.map(e=>Ce(e.size))]),KE=t=>t.finalizedChunks.length>0&&$h(t.finalizedChunks).offset>=2**32?Bt("co64",0,0,[Ce(t.finalizedChunks.length),t.finalizedChunks.map(e=>oa(e.offset))]):Bt("stco",0,0,[Ce(t.finalizedChunks.length),t.finalizedChunks.map(e=>Ce(e.offset))]),QE=t=>Bt("ctts",0,0,[Ce(t.compositionTimeOffsetTable.length),t.compositionTimeOffsetTable.map(e=>[Ce(e.sampleCount),Ce(e.sampleCompositionTimeOffset)])]),eA=t=>en("mvex",null,t.map(tA)),tA=t=>Bt("trex",0,0,[Ce(t.id),Ce(1),Ce(0),Ce(0),Ce(0)]),Uv=(t,e)=>en("moof",null,[nA(t),...e.map(iA)]),nA=t=>Bt("mfhd",0,0,[Ce(t)]),Vv=t=>{let e=0,n=0,i=0,r=0,s=t.type==="delta";return n|=+s,s?e|=1:e|=2,e<<24|n<<16|i<<8|r},iA=t=>en("traf",null,[rA(t),sA(t),aA(t)]),rA=t=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let n=t.currentChunk.samples[1]??t.currentChunk.samples[0],i={duration:n.timescaleUnitsToNextSample,size:n.size,flags:Vv(n)};return Bt("tfhd",0,e,[Ce(t.id),Ce(i.duration),Ce(i.size),Ce(i.flags)])},sA=t=>Bt("tfdt",1,0,[oa(nr(t.currentChunk.startTimestamp,t.timescale))]),aA=t=>{let e=t.currentChunk.samples.map(x=>x.timescaleUnitsToNextSample),n=t.currentChunk.samples.map(x=>x.size),i=t.currentChunk.samples.map(Vv),r=t.currentChunk.samples.map(x=>nr(x.presentationTimestamp-x.decodeTimestamp,t.timescale)),s=new Set(e),a=new Set(n),o=new Set(i),l=new Set(r),c=o.size===2&&i[0]!==i[1],u=s.size>1,f=a.size>1,p=!c&&o.size>1,h=l.size>1||[...l].some(x=>x!==0),m=0;return m|=1,m|=4*+c,m|=256*+u,m|=512*+f,m|=1024*+p,m|=2048*+h,Bt("trun",1,m,[Ce(t.currentChunk.samples.length),Ce(t.currentChunk.offset-t.currentChunk.moofOffset||0),c?Ce(i[0]):[],t.currentChunk.samples.map((x,g)=>[u?Ce(e[g]):[],f?Ce(n[g]):[],p?Ce(i[g]):[],h?yE(r[g]):[]])])},oA=t=>en("mfra",null,[...t.map(lA),cA()]),lA=(t,e)=>Bt("tfra",1,0,[Ce(t.id),Ce(63),Ce(t.finalizedChunks.length),t.finalizedChunks.map(i=>[oa(nr(i.startTimestamp,t.timescale)),oa(i.moofOffset),Ce(e+1),Ce(1),Ce(1)])]),cA=()=>Bt("mfro",0,0,[Ce(0)]),uA={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},hA={avc:VE,hevc:HE,vp9:GE,av1:WE},fA={aac:"mp4a",opus:"Opus"},dA={aac:qE,opus:YE},rk=Symbol("isTarget"),nf=class{},Yp=class extends nf{constructor(){super(...arguments),this.buffer=null}},Hv=class extends nf{constructor(t){if(super(),this.options=t,typeof t!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(t.onData){if(typeof t.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(t.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(t.chunked!==void 0&&typeof t.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},pA=class extends nf{constructor(t,e){if(super(),this.stream=t,this.options=e,!(t instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},na,yo,Gv=class{constructor(){this.pos=0,ut(this,na,new Uint8Array(8)),ut(this,yo,new DataView(B(this,na).buffer)),this.offsets=new WeakMap}seek(t){this.pos=t}writeU32(t){B(this,yo).setUint32(0,t,!1),this.write(B(this,na).subarray(0,4))}writeU64(t){B(this,yo).setUint32(0,Math.floor(t/2**32),!1),B(this,yo).setUint32(4,t,!1),this.write(B(this,na).subarray(0,8))}writeAscii(t){for(let e=0;e<t.length;e++)B(this,yo).setUint8(e%8,t.charCodeAt(e)),e%8===7&&this.write(B(this,na));t.length%8!==0&&this.write(B(this,na).subarray(0,t.length%8))}writeBox(t){if(this.offsets.set(t,this.pos),t.contents&&!t.children)this.writeBoxHeader(t,t.size??t.contents.byteLength+8),this.write(t.contents);else{let e=this.pos;if(this.writeBoxHeader(t,0),t.contents&&this.write(t.contents),t.children)for(let r of t.children)r&&this.writeBox(r);let n=this.pos,i=t.size??n-e;this.seek(e),this.writeBoxHeader(t,i),this.seek(n)}}writeBoxHeader(t,e){this.writeU32(t.largeSize?1:e),this.writeAscii(t.type),t.largeSize&&this.writeU64(e)}measureBoxHeader(t){return 8+(t.largeSize?8:0)}patchBox(t){let e=this.pos;this.seek(this.offsets.get(t)),this.writeBox(t),this.seek(e)}measureBox(t){if(t.contents&&!t.children)return this.measureBoxHeader(t)+t.contents.byteLength;{let e=this.measureBoxHeader(t);if(t.contents&&(e+=t.contents.byteLength),t.children)for(let n of t.children)n&&(e+=this.measureBox(n));return e}}};na=new WeakMap;yo=new WeakMap;var qh,aa,Jl,Hl,Yh,Up,mA=class extends Gv{constructor(t){super(),ut(this,Yh),ut(this,qh,void 0),ut(this,aa,new ArrayBuffer(2**16)),ut(this,Jl,new Uint8Array(B(this,aa))),ut(this,Hl,0),dn(this,qh,t)}write(t){mt(this,Yh,Up).call(this,this.pos+t.byteLength),B(this,Jl).set(t,this.pos),this.pos+=t.byteLength,dn(this,Hl,Math.max(B(this,Hl),this.pos))}finalize(){mt(this,Yh,Up).call(this,this.pos),B(this,qh).buffer=B(this,aa).slice(0,Math.max(B(this,Hl),this.pos))}};qh=new WeakMap;aa=new WeakMap;Jl=new WeakMap;Hl=new WeakMap;Yh=new WeakSet;Up=function(t){let e=B(this,aa).byteLength;for(;e<t;)e*=2;if(e===B(this,aa).byteLength)return;let n=new ArrayBuffer(e),i=new Uint8Array(n);i.set(B(this,Jl),0),dn(this,aa,n),dn(this,Jl,i)};var gA=2**24,xA=2,Xl,ia,Gl,Nr,ai,jh,Np,Zp,Wv,Jp,Xv,ql,Kh,$p=class extends Gv{constructor(t){super(),ut(this,jh),ut(this,Zp),ut(this,Jp),ut(this,ql),ut(this,Xl,void 0),ut(this,ia,[]),ut(this,Gl,void 0),ut(this,Nr,void 0),ut(this,ai,[]),dn(this,Xl,t),dn(this,Gl,t.options?.chunked??!1),dn(this,Nr,t.options?.chunkSize??gA)}write(t){B(this,ia).push({data:t.slice(),start:this.pos}),this.pos+=t.byteLength}flush(){if(B(this,ia).length===0)return;let t=[],e=[...B(this,ia)].sort((n,i)=>n.start-i.start);t.push({start:e[0].start,size:e[0].data.byteLength});for(let n=1;n<e.length;n++){let i=t[t.length-1],r=e[n];r.start<=i.start+i.size?i.size=Math.max(i.size,r.start+r.data.byteLength-i.start):t.push({start:r.start,size:r.data.byteLength})}for(let n of t){n.data=new Uint8Array(n.size);for(let i of B(this,ia))n.start<=i.start&&i.start<n.start+n.size&&n.data.set(i.data,i.start-n.start);B(this,Gl)?(mt(this,jh,Np).call(this,n.data,n.start),mt(this,ql,Kh).call(this)):B(this,Xl).options.onData?.(n.data,n.start)}B(this,ia).length=0}finalize(){B(this,Gl)&&mt(this,ql,Kh).call(this,!0)}};Xl=new WeakMap;ia=new WeakMap;Gl=new WeakMap;Nr=new WeakMap;ai=new WeakMap;jh=new WeakSet;Np=function(t,e){let n=B(this,ai).findIndex(o=>o.start<=e&&e<o.start+B(this,Nr));n===-1&&(n=mt(this,Jp,Xv).call(this,e));let i=B(this,ai)[n],r=e-i.start,s=t.subarray(0,Math.min(B(this,Nr)-r,t.byteLength));i.data.set(s,r);let a={start:r,end:r+s.byteLength};if(mt(this,Zp,Wv).call(this,i,a),i.written[0].start===0&&i.written[0].end===B(this,Nr)&&(i.shouldFlush=!0),B(this,ai).length>xA){for(let o=0;o<B(this,ai).length-1;o++)B(this,ai)[o].shouldFlush=!0;mt(this,ql,Kh).call(this)}s.byteLength<t.byteLength&&mt(this,jh,Np).call(this,t.subarray(s.byteLength),e+s.byteLength)};Zp=new WeakSet;Wv=function(t,e){let n=0,i=t.written.length-1,r=-1;for(;n<=i;){let s=Math.floor(n+(i-n+1)/2);t.written[s].start<=e.start?(n=s+1,r=s):i=s-1}for(t.written.splice(r+1,0,e),(r===-1||t.written[r].end<e.start)&&r++;r<t.written.length-1&&t.written[r].end>=t.written[r+1].start;)t.written[r].end=Math.max(t.written[r].end,t.written[r+1].end),t.written.splice(r+1,1)};Jp=new WeakSet;Xv=function(t){let n={start:Math.floor(t/B(this,Nr))*B(this,Nr),data:new Uint8Array(B(this,Nr)),written:[],shouldFlush:!1};return B(this,ai).push(n),B(this,ai).sort((i,r)=>i.start-r.start),B(this,ai).indexOf(n)};ql=new WeakSet;Kh=function(t=!1){for(let e=0;e<B(this,ai).length;e++){let n=B(this,ai)[e];if(!(!n.shouldFlush&&!t)){for(let i of n.written)B(this,Xl).options.onData?.(n.data.subarray(i.start,i.end),n.start+i.start);B(this,ai).splice(e--,1)}}};var vA=class extends $p{constructor(t){super(new Hv({onData:(e,n)=>t.stream.write({type:"write",data:e,position:n}),chunked:!0,chunkSize:t.options?.chunkSize}))}},Fp=1e3,yA=["avc","hevc","vp9","av1"],_A=["aac","opus"],MA=2082844800,SA=["strict","offset","cross-track-offset"],Fe,je,Qh,si,_n,fn,_o,Mo,jp,ra,sa,Yl,Op,qv,Bp,Yv,Kp,Zv,Vp,Jv,Qp,$v,Zh,Hp,er,Ur,em,jv,Zl,ef,tf,tm,wo,$l,Jh,Gp,Kv=class{constructor(t){if(ut(this,Op),ut(this,Bp),ut(this,Kp),ut(this,Vp),ut(this,Qp),ut(this,Zh),ut(this,er),ut(this,em),ut(this,Zl),ut(this,tf),ut(this,wo),ut(this,Jh),ut(this,Fe,void 0),ut(this,je,void 0),ut(this,Qh,void 0),ut(this,si,void 0),ut(this,_n,null),ut(this,fn,null),ut(this,_o,Math.floor(Date.now()/1e3)+MA),ut(this,Mo,[]),ut(this,jp,1),ut(this,ra,[]),ut(this,sa,[]),ut(this,Yl,!1),mt(this,Op,qv).call(this,t),t.video=Wl(t.video),t.audio=Wl(t.audio),t.fastStart=Wl(t.fastStart),this.target=t.target,dn(this,Fe,{firstTimestampBehavior:"strict",...t}),t.target instanceof Yp)dn(this,je,new mA(t.target));else if(t.target instanceof Hv)dn(this,je,new $p(t.target));else if(t.target instanceof pA)dn(this,je,new vA(t.target));else throw new Error(`Invalid target: ${t.target}`);mt(this,Vp,Jv).call(this),mt(this,Bp,Yv).call(this)}addVideoChunk(t,e,n,i){if(!(t instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let r=new Uint8Array(t.byteLength);t.copyTo(r),this.addVideoChunkRaw(r,t.type,n??t.timestamp,t.duration,e,i)}addVideoChunkRaw(t,e,n,i,r,s){if(!(t instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(s!==void 0&&!Number.isFinite(s))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(mt(this,Jh,Gp).call(this),!B(this,Fe).video)throw new Error("No video track declared.");if(typeof B(this,Fe).fastStart=="object"&&B(this,_n).samples.length===B(this,Fe).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${B(this,Fe).fastStart.expectedVideoChunks}).`);let a=mt(this,Zh,Hp).call(this,B(this,_n),t,e,n,i,r,s);if(B(this,Fe).fastStart==="fragmented"&&B(this,fn)){for(;B(this,sa).length>0&&B(this,sa)[0].decodeTimestamp<=a.decodeTimestamp;){let o=B(this,sa).shift();mt(this,er,Ur).call(this,B(this,fn),o)}a.decodeTimestamp<=B(this,fn).lastDecodeTimestamp?mt(this,er,Ur).call(this,B(this,_n),a):B(this,ra).push(a)}else mt(this,er,Ur).call(this,B(this,_n),a)}addAudioChunk(t,e,n){if(!(t instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(t.byteLength);t.copyTo(i),this.addAudioChunkRaw(i,t.type,n??t.timestamp,t.duration,e)}addAudioChunkRaw(t,e,n,i,r){if(!(t instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(mt(this,Jh,Gp).call(this),!B(this,Fe).audio)throw new Error("No audio track declared.");if(typeof B(this,Fe).fastStart=="object"&&B(this,fn).samples.length===B(this,Fe).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${B(this,Fe).fastStart.expectedAudioChunks}).`);let s=mt(this,Zh,Hp).call(this,B(this,fn),t,e,n,i,r);if(B(this,Fe).fastStart==="fragmented"&&B(this,_n)){for(;B(this,ra).length>0&&B(this,ra)[0].decodeTimestamp<=s.decodeTimestamp;){let a=B(this,ra).shift();mt(this,er,Ur).call(this,B(this,_n),a)}s.decodeTimestamp<=B(this,_n).lastDecodeTimestamp?mt(this,er,Ur).call(this,B(this,fn),s):B(this,sa).push(s)}else mt(this,er,Ur).call(this,B(this,fn),s)}finalize(){if(B(this,Yl))throw new Error("Cannot finalize a muxer more than once.");if(B(this,Fe).fastStart==="fragmented"){for(let e of B(this,ra))mt(this,er,Ur).call(this,B(this,_n),e);for(let e of B(this,sa))mt(this,er,Ur).call(this,B(this,fn),e);mt(this,tf,tm).call(this,!1)}else B(this,_n)&&mt(this,Zl,ef).call(this,B(this,_n)),B(this,fn)&&mt(this,Zl,ef).call(this,B(this,fn));let t=[B(this,_n),B(this,fn)].filter(Boolean);if(B(this,Fe).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let r=Xh(t,B(this,_o)),s=B(this,je).measureBox(r);e=B(this,je).measureBox(B(this,si));let a=B(this,je).pos+s+e;for(let o of B(this,Mo)){o.offset=a;for(let{data:l}of o.samples)a+=l.byteLength,e+=l.byteLength}if(a<2**32)break;e>=2**32&&(B(this,si).largeSize=!0)}let n=Xh(t,B(this,_o));B(this,je).writeBox(n),B(this,si).size=e,B(this,je).writeBox(B(this,si));for(let i of B(this,Mo))for(let r of i.samples)B(this,je).write(r.data),r.data=null}else if(B(this,Fe).fastStart==="fragmented"){let e=B(this,je).pos,n=oA(t);B(this,je).writeBox(n);let i=B(this,je).pos-e;B(this,je).seek(B(this,je).pos-4),B(this,je).writeU32(i)}else{let e=B(this,je).offsets.get(B(this,si)),n=B(this,je).pos-e;B(this,si).size=n,B(this,si).largeSize=n>=2**32,B(this,je).patchBox(B(this,si));let i=Xh(t,B(this,_o));if(typeof B(this,Fe).fastStart=="object"){B(this,je).seek(B(this,Qh)),B(this,je).writeBox(i);let r=e-B(this,je).pos;B(this,je).writeBox(ME(r))}else B(this,je).writeBox(i)}mt(this,wo,$l).call(this),B(this,je).finalize(),dn(this,Yl,!0)}};Fe=new WeakMap;je=new WeakMap;Qh=new WeakMap;si=new WeakMap;_n=new WeakMap;fn=new WeakMap;_o=new WeakMap;Mo=new WeakMap;jp=new WeakMap;ra=new WeakMap;sa=new WeakMap;Yl=new WeakMap;Op=new WeakSet;qv=function(t){if(typeof t!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(t.target instanceof nf))throw new TypeError("The target must be provided and an instance of Target.");if(t.video){if(!yA.includes(t.video.codec))throw new TypeError(`Unsupported video codec: ${t.video.codec}`);if(!Number.isInteger(t.video.width)||t.video.width<=0)throw new TypeError(`Invalid video width: ${t.video.width}. Must be a positive integer.`);if(!Number.isInteger(t.video.height)||t.video.height<=0)throw new TypeError(`Invalid video height: ${t.video.height}. Must be a positive integer.`);let e=t.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(n=>typeof n!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(t.video.frameRate!==void 0&&(!Number.isInteger(t.video.frameRate)||t.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${t.video.frameRate}. Must be a positive integer.`)}if(t.audio){if(!_A.includes(t.audio.codec))throw new TypeError(`Unsupported audio codec: ${t.audio.codec}`);if(!Number.isInteger(t.audio.numberOfChannels)||t.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${t.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(t.audio.sampleRate)||t.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${t.audio.sampleRate}. Must be a positive integer.`)}if(t.firstTimestampBehavior&&!SA.includes(t.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${t.firstTimestampBehavior}`);if(typeof t.fastStart=="object"){if(t.video){if(t.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(t.fastStart.expectedVideoChunks)||t.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(t.audio){if(t.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(t.fastStart.expectedAudioChunks)||t.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(t.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(t.minFragmentDuration!==void 0&&(!Number.isFinite(t.minFragmentDuration)||t.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};Bp=new WeakSet;Yv=function(){if(B(this,je).writeBox(_E({holdsAvc:B(this,Fe).video?.codec==="avc",fragmented:B(this,Fe).fastStart==="fragmented"})),dn(this,Qh,B(this,je).pos),B(this,Fe).fastStart==="in-memory")dn(this,si,zp(!1));else if(B(this,Fe).fastStart!=="fragmented"){if(typeof B(this,Fe).fastStart=="object"){let t=mt(this,Kp,Zv).call(this);B(this,je).seek(B(this,je).pos+t)}dn(this,si,zp(!0)),B(this,je).writeBox(B(this,si))}mt(this,wo,$l).call(this)};Kp=new WeakSet;Zv=function(){if(typeof B(this,Fe).fastStart!="object")return;let t=0,e=[B(this,Fe).fastStart.expectedVideoChunks,B(this,Fe).fastStart.expectedAudioChunks];for(let n of e)n&&(t+=8*Math.ceil(2/3*n),t+=4*n,t+=12*Math.ceil(2/3*n),t+=4*n,t+=8*n);return t+=4096,t};Vp=new WeakSet;Jv=function(){if(B(this,Fe).video&&dn(this,_n,{id:1,info:{type:"video",codec:B(this,Fe).video.codec,width:B(this,Fe).video.width,height:B(this,Fe).video.height,rotation:B(this,Fe).video.rotation??0,decoderConfig:null},timescale:B(this,Fe).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),B(this,Fe).audio&&(dn(this,fn,{id:B(this,Fe).video?2:1,info:{type:"audio",codec:B(this,Fe).audio.codec,numberOfChannels:B(this,Fe).audio.numberOfChannels,sampleRate:B(this,Fe).audio.sampleRate,decoderConfig:null},timescale:B(this,Fe).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),B(this,Fe).audio.codec==="aac")){let t=mt(this,Qp,$v).call(this,2,B(this,Fe).audio.sampleRate,B(this,Fe).audio.numberOfChannels);B(this,fn).info.decoderConfig={codec:B(this,Fe).audio.codec,description:t,numberOfChannels:B(this,Fe).audio.numberOfChannels,sampleRate:B(this,Fe).audio.sampleRate}}};Qp=new WeakSet;$v=function(t,e,n){let r=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),s=n,a="";a+=t.toString(2).padStart(5,"0"),a+=r.toString(2).padStart(4,"0"),r===15&&(a+=e.toString(2).padStart(24,"0")),a+=s.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let l=new Uint8Array(a.length/8);for(let c=0;c<a.length;c+=8)l[c/8]=parseInt(a.slice(c,c+8),2);return l};Zh=new WeakSet;Hp=function(t,e,n,i,r,s,a){let o=i/1e6,l=(i-(a??0))/1e6,c=r/1e6,u=mt(this,em,jv).call(this,o,l,t);return o=u.presentationTimestamp,l=u.decodeTimestamp,s?.decoderConfig&&(t.info.decoderConfig===null?t.info.decoderConfig=s.decoderConfig:Object.assign(t.info.decoderConfig,s.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:l,duration:c,data:e,size:e.byteLength,type:n,timescaleUnitsToNextSample:nr(c,t.timescale)}};er=new WeakSet;Ur=function(t,e){B(this,Fe).fastStart!=="fragmented"&&t.samples.push(e);let n=nr(e.presentationTimestamp-e.decodeTimestamp,t.timescale);if(t.lastTimescaleUnits!==null){let r=nr(e.decodeTimestamp,t.timescale,!1),s=Math.round(r-t.lastTimescaleUnits);if(t.lastTimescaleUnits+=s,t.lastSample.timescaleUnitsToNextSample=s,B(this,Fe).fastStart!=="fragmented"){let a=$h(t.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=s,a.sampleCount++):a.sampleDelta===s?a.sampleCount++:(a.sampleCount--,t.timeToSampleTable.push({sampleCount:2,sampleDelta:s}));let o=$h(t.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===n?o.sampleCount++:t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n})}}else t.lastTimescaleUnits=0,B(this,Fe).fastStart!=="fragmented"&&(t.timeToSampleTable.push({sampleCount:1,sampleDelta:nr(e.duration,t.timescale)}),t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n}));t.lastSample=e;let i=!1;if(!t.currentChunk)i=!0;else{let r=e.presentationTimestamp-t.currentChunk.startTimestamp;if(B(this,Fe).fastStart==="fragmented"){let s=B(this,_n)??B(this,fn),a=B(this,Fe).minFragmentDuration??1;t===s&&e.type==="key"&&r>=a&&(i=!0,mt(this,tf,tm).call(this))}else i=r>=.5}i&&(t.currentChunk&&mt(this,Zl,ef).call(this,t),t.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),t.currentChunk.samples.push(e)};em=new WeakSet;jv=function(t,e,n){let i=B(this,Fe).firstTimestampBehavior==="strict",r=n.lastDecodeTimestamp===-1;if(i&&r&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(B(this,Fe).firstTimestampBehavior==="offset"||B(this,Fe).firstTimestampBehavior==="cross-track-offset"){n.firstDecodeTimestamp===void 0&&(n.firstDecodeTimestamp=e);let a;B(this,Fe).firstTimestampBehavior==="offset"?a=n.firstDecodeTimestamp:a=Math.min(B(this,_n)?.firstDecodeTimestamp??1/0,B(this,fn)?.firstDecodeTimestamp??1/0),e-=a,t-=a}if(e<n.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${n.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return n.lastDecodeTimestamp=e,{presentationTimestamp:t,decodeTimestamp:e}};Zl=new WeakSet;ef=function(t){if(B(this,Fe).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(t.currentChunk){if(t.finalizedChunks.push(t.currentChunk),B(this,Mo).push(t.currentChunk),(t.compactlyCodedChunkTable.length===0||$h(t.compactlyCodedChunkTable).samplesPerChunk!==t.currentChunk.samples.length)&&t.compactlyCodedChunkTable.push({firstChunk:t.finalizedChunks.length,samplesPerChunk:t.currentChunk.samples.length}),B(this,Fe).fastStart==="in-memory"){t.currentChunk.offset=0;return}t.currentChunk.offset=B(this,je).pos;for(let e of t.currentChunk.samples)B(this,je).write(e.data),e.data=null;mt(this,wo,$l).call(this)}};tf=new WeakSet;tm=function(t=!0){if(B(this,Fe).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[B(this,_n),B(this,fn)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let n=xE(this,jp)._++;if(n===1){let o=Xh(e,B(this,_o),!0);B(this,je).writeBox(o)}let i=B(this,je).pos,r=Uv(n,e);B(this,je).writeBox(r);{let o=zp(!1),l=0;for(let u of e)for(let f of u.currentChunk.samples)l+=f.size;let c=B(this,je).measureBox(o)+l;c>=2**32&&(o.largeSize=!0,c=B(this,je).measureBox(o)+l),o.size=c,B(this,je).writeBox(o)}for(let o of e){o.currentChunk.offset=B(this,je).pos,o.currentChunk.moofOffset=i;for(let l of o.currentChunk.samples)B(this,je).write(l.data),l.data=null}let s=B(this,je).pos;B(this,je).seek(B(this,je).offsets.get(r));let a=Uv(n,e);B(this,je).writeBox(a),B(this,je).seek(s);for(let o of e)o.finalizedChunks.push(o.currentChunk),B(this,Mo).push(o.currentChunk),o.currentChunk=null;t&&mt(this,wo,$l).call(this)};wo=new WeakSet;$l=function(){B(this,je)instanceof $p&&B(this,je).flush()};Jh=new WeakSet;Gp=function(){if(B(this,Yl))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var af={};y1(af,{createMixer:()=>rf,init:()=>nm,mix:()=>Fr,mute:()=>sf,sound:()=>Fi});function rf(t){let e=0,n=()=>t?e:i.currentTime,i,r,s,a,o,l,c,u=0,f=0,p=!1;function h(){if(i){i.resume();return}try{i=t||new AudioContext,r=i.createGain();let v=i.createDynamicsCompressor();r.connect(v),v.connect(i.destination),r.gain.value=.52,s=i.createGain(),s.gain.value=0,s.connect(r),a=[1,1.008,2.01,3.98].map((M,A)=>{let w=i.createOscillator(),R=i.createGain();return R.gain.value=[.21,.1,.047,.02][A],w.type=A?"sine":"triangle",w.connect(R),R.connect(s),w.start(),w});let _=i.createBuffer(1,i.sampleRate*2,i.sampleRate),y=_.getChannelData(0);for(let M=0;M<y.length;M++)y[M]=Math.random()*2-1;l=i.createBufferSource(),l.buffer=_,l.loop=!0,c=i.createBiquadFilter(),o=i.createGain(),l.connect(c),c.connect(o),o.connect(r),o.gain.value=0,l.start()}catch{i=null}}function m(v,_,y,M,A="sine",w=n()){let R=A==="noise"?i.createBufferSource():i.createOscillator(),T=i.createGain();A==="noise"?R.buffer=l.buffer:(R.type=A,R.frequency.setValueAtTime(v,w),R.frequency.exponentialRampToValueAtTime(_,w+y)),T.gain.setValueAtTime(1e-4,w),T.gain.exponentialRampToValueAtTime(M,w+.009),T.gain.exponentialRampToValueAtTime(1e-4,w+y),R.connect(T),T.connect(r),R.start(w),R.stop(w+y+.01)}function x(v){if(i){if(v==="bump"||v==="ceiling"){m(196,37,.28,.46,"triangle"),m(0,0,.19,.28,"noise"),m(690,91,.125,.11,"sawtooth");return}if(v==="graze"){m(0,0,.17,.12,"noise"),m(1020,174,.22,.076,"triangle");return}if(v==="hit"||v==="crash"||v==="land")m(124,29,.46,.39,"triangle"),m(0,0,v==="crash"?.73:.24,.23,"noise");else if(v==="moment")m(660,740,.11,.095,"triangle"),m(988,1175,.22,.11,"sine",n()+.075);else if(v==="pad"||v==="pass")m(330,1320,.39,.17),m(660,1980,.52,.064);else if(v==="go"||v==="win")for(let _=0;_<3;_++)m([440,660,880][_],880,.52,.2,"sine",n()+.072*_);else m(v==="tick"?440:770,v==="tick"?440:500,.19,.16)}}function g(v){i&&r.gain.setTargetAtTime(v?0:.52,n(),.025)}function d(v,_=!1){if(!i)return;let y=n(),M=v?.focus||v?.me,A=M?M.speed/(v.arena?v.classic?42:57:100):0,w=M?.alive&&!_&&!v.broadcast;if(s.gain.setTargetAtTime(w?.29+.52*A:0,y,.07),o.gain.setTargetAtTime(w?.24*A*A:0,y,.09),c.frequency.setTargetAtTime(420+A*1260,y,.11),a.forEach((R,T)=>R.frequency.setTargetAtTime((57+A*147+(M?.boost?28:0)+Math.sin(y*6)*1.34)*[1,1.008,2.01,3.98][T],y,.04)),!M){p=!1;return}for(p||(u=0,f=y,p=!0),f<y&&(f=y);f<y+.12;){let R=u%16,T=[55,55,43.654,48.999][(u>>4)%4];if(R%4===0&&m(133,34,.34,.47,"sine",f),R%8===4&&m(0,0,.2,.11,"noise",f),R%2===0&&m(0,0,.052,.045,"noise",f),(R%4===2||R===7||R===13)&&m(T,T,.31,.29,"triangle",f),u>=32&&R%2===1){let E=T*[4,6,8,12,8,6,8,6][R>>1];m(E,E,.33,.045,"triangle",f)}f+=60/132/4,u++}}return{init:h,sound:x,mix:d,mute:g,at(v){e=v}}}var{init:nm,sound:Fi,mix:Fr,mute:sf}=rf();var Qv=()=>new Promise(t=>setTimeout(t,0)),jl=48e3,im=1;async function wA(){if(!(!globalThis.AudioEncoder||!globalThis.OfflineAudioContext))for(let t of["mp4a.40.2","opus"]){let e={codec:t,sampleRate:jl,numberOfChannels:im,bitrate:128e3};if((await AudioEncoder.isConfigSupported(e).catch(()=>null))?.supported)return e}}async function TA(t,e,n,i){let r=(await t.startRendering()).getChannelData(0),s=e.codec==="opus"?960:1024,a,o=new AudioEncoder({output:(l,c)=>{try{n.addAudioChunk(l,c)}catch(u){a=u}},error:l=>a=l});try{o.configure(e);for(let l=0;l<r.length;l+=s){i.throwIfAborted();let c=r.subarray(l,l+s),u=new AudioData({format:"f32",numberOfFrames:c.length,numberOfChannels:im,sampleRate:jl,data:c,timestamp:Math.round(l*1e6/jl)});try{o.encode(u)}finally{u.close()}for(;o.encodeQueueSize>=48;)await Qv(),i.throwIfAborted();if(a)throw a}if(await o.flush(),a)throw a}finally{o.state!=="closed"&&o.close()}}async function ey(t,e,n,i,r,s){let a=t.width,o=t.height,l={codec:"avc1.64002a",width:a,height:o,bitrate:22e6,framerate:60,latencyMode:"realtime",avc:{format:"avc"}};if(!globalThis.VideoEncoder||!(await VideoEncoder.isConfigSupported(l)).supported)throw new Error(S("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u7F16\u7801 H.264\uFF0C\u8BF7\u7528\u652F\u6301\u786C\u4EF6\u52A0\u901F\u7684 Edge \u6216 Chrome \u6253\u5F00\u6E38\u620F\u3002","H.264 encoding unavailable. Try Edge or Chrome with hardware acceleration."));let c=s?null:await wA(),u=c&&new OfflineAudioContext(1,e*800,jl),f=u&&rf(u);f?.init();let p=new Yp,h=new Kv({target:p,video:{codec:"avc",width:a,height:o,frameRate:60},audio:c?{codec:c.codec==="opus"?"opus":"aac",sampleRate:jl,numberOfChannels:im}:void 0,fastStart:"in-memory",firstTimestampBehavior:"offset"}),m,x=0,g=new VideoEncoder({output:(d,v)=>{try{h.addVideoChunk(d,v),x++}catch(_){m=_}},error:d=>m=d});try{g.configure(l);for(let d=0;d<e;d++){r.throwIfAborted(),f?.at(d/60),n(d,f);let v=new VideoFrame(t,{timestamp:Math.round(d*1e6/60),duration:Math.round(1e6/60)});try{g.encode(v,{keyFrame:d%60===0})}finally{v.close()}if((g.encodeQueueSize>=6||d%60===59)&&await g.flush(),d%8===0&&(i(Math.floor(d*98/e)),await Qv()),m)throw m}if(await g.flush(),m)throw m;if(x!==e)throw new Error(S("\u89C6\u9891\u7F16\u7801\u65F6\u4E22\u5E27\uFF0C\u8BF7\u5173\u95ED\u5176\u4ED6\u89C6\u9891\u5E94\u7528\u540E\u91CD\u8BD5\u3002","Dropped video frames. Close other video apps and retry."))}finally{g.state!=="closed"&&g.close()}return i(99),c&&await TA(u,c,h,r),r.throwIfAborted(),h.finalize(),{blob:new Blob([p.buffer],{type:"video/mp4"}),sound:!!c}}var pn=t=>document.getElementById(t),EA=()=>new Promise(t=>setTimeout(t,0));function ty(t,e,n){let i=pn("cinema"),r=pn("footage"),s=pn("moments"),a=pn("saveMovie"),o=pn("playClip"),l=pn("clipSpeed"),c=pn("exportClip"),u=pn("clipInfo"),f=r.getContext("2d",{alpha:!1}),p,h,m,x,g=!0,d=!1,v=!1,_=!1,y=0;function M(){x&&URL.revokeObjectURL(x),x=null,a.hidden=!0,a.removeAttribute("href")}function A(){m?.abort(),cancelAnimationFrame(y),Fr(null),M()}function w(){if(_)return T();v=!v,o.textContent=v?S("\u7EE7\u7EED","Resume"):S("\u6682\u505C","Pause"),v&&Fr(null)}function R(z){pn("watchFull").disabled=d,o.disabled=z||d,l.disabled=pn("restartClip").disabled=d,c.textContent=d?S("\u53D6\u6D88\u5BFC\u51FA","Cancel export"):S("\u5BFC\u51FA MP4","Export MP4");for(let U of s.children)U.disabled=d}async function T(z=!1){A(),m=new AbortController;let{signal:U}=m,{reel:O,dye:V}=p;v=_=!1,d=z,R(!0),o.textContent=S("\u6682\u505C","Pause"),l.textContent=g?S("\u91CD\u70B9\u6162\u653E","Slow highlights"):S("\u5168\u7A0B\u539F\u901F","Real time"),u.textContent=S("\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u2026","Seeking\u2026");let H=h,L=Lv(H,g),N=[...H.ids,H.target],Z=null,ae=(J,F,se)=>{te.stepN<H.start||!se||(["crash","bump","graze","hit","ceiling"].includes(F)&&t.explode(se,F==="crash"?140:F==="graze"?21:43),N.includes(se.i)&&Z?.sound(F))},te=O.restore(ae),xe=Wh(H,te),Ie="1080p  /  60 FPS\u3000\xB7\u3000"+(L.length/60).toFixed(1)+S(" \u79D2"," s"),Oe=J=>{U.aborted||(Fr(null),d=!1,_=!0,o.textContent=S("\u91CD\u64AD","Replay"),u.textContent=J,R(!1))},Q=J=>Oe(S("\u672A\u5B8C\u6210\u3000","Failed \xB7 ")+J.message);try{let F=function(Ze,D){let Ke=L[Ze];for(Z=D;te.stepN<Ke.tick;){if(te.over)throw new Error(S("\u56DE\u653E\u4E0E\u539F\u5C40\u4E0D\u4E00\u81F4","Replay mismatch"));te.step(1/120,null),xe.update(),t.track(te)}D?.mix(te,!0),t.render(te,Math.max(1,te.stepN-J)/120,2,te.time,xe.direct),J=te.stepN,zv(f,pn("world"),H,te,Ke,e,V)},be=function(Ze){if(!U.aborted){if(!v&&!document.hidden){se+=me===null?0:Math.min(100,Ze-me);let D=Math.min(L.length-1,Math.floor(se*.06));if(D!==ve){try{F(D,af)}catch(Ke){Q(Ke);return}ve=D}if(D===L.length-1){Oe(Ie);return}}me=Ze,y=requestAnimationFrame(be)}};for(t.film(!0,z),t.reset(),f.fillStyle="#06101b",f.fillRect(0,0,r.width,r.height);te.stepN<H.start;){let Ze=performance.now()+15;for(;te.stepN<H.start&&performance.now()<Ze;){if(te.over)throw new Error(S("\u56DE\u653E\u63D0\u524D\u7ED3\u675F","Replay ended early"));te.step(1/120,null)}u.textContent=S("\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u3000","Seeking ")+Math.round(100*te.stepN/H.start)+"%",await EA(),U.throwIfAborted()}xe.update();let J=te.stepN;if(z){let Ze=Ke=>u.textContent=S("\u6B63\u5728\u5BFC\u51FA MP4\u3000","Exporting MP4 ")+Ke+"%",D=await ey(r,L.length,F,Ze,U,n());U.throwIfAborted(),a.href=x=URL.createObjectURL(D.blob),a.download="RIFT-"+te.seed+"-"+cr(H.title).replaceAll(" \xB7 ","-")+"-"+Math.floor(H.start/120)+"s-"+(g?S("\u6162\u653E","slow"):S("\u539F\u901F","real-time"))+".mp4",a.hidden=!1,Oe(S("\u5DF2\u751F\u6210 ","Saved ")+(D.blob.size/1048576).toFixed(1)+" MB"+(D.sound?"":S(" \xB7 \u65E0\u58F0"," \xB7 Silent"))),a.click();return}R(!1),u.textContent=Ie;let se=0,me=null,ve=-1;y=requestAnimationFrame(be)}catch(J){Q(J)}}function E(z,U,O,V,H){if(!(i.open||!O.length)){p={reel:U,dye:V,fullMatch:H},pn("filmTitle").textContent=H?Ji[z.mode]+S(" \xB7 \u7CBE\u5F69\u56DE\u653E"," \xB7 Highlights"):S("\u7CBE\u5F69\u56DE\u653E","Highlights"),pn("watchFull").hidden=!H,pn("exitCinema").textContent=H?S("\u8FD4\u56DE\u8F66\u5E93","Garage"):S("\u8FD4\u56DE\u7ED3\u7B97","Results"),s.replaceChildren(),pn("matchNo").textContent="#"+z.seed+"\u3000/\u3000"+dc(O.length);for(let L of O){let N=document.createElement("button"),Z=document.createElement("time"),ae=document.createElement("strong"),te=document.createElement("span");Z.textContent=e(L.start/120).slice(0,5)+" \u2013 "+e(Math.ceil(L.end/120)).slice(0,5),ae.textContent=cr(L.title),te.textContent=Dv(L,z),N.append(Z,ae,te),N.onclick=()=>{for(let xe of s.children)xe.setAttribute("aria-pressed",String(xe===N));h=L,T()},s.append(N)}i.showModal(),s.firstChild.click()}}o.onclick=w,c.onclick=()=>T(!d),l.onclick=()=>{g=!g,T()},pn("restartClip").onclick=()=>T();function k(){A(),i.close(),t.film(!1),t.reset(),s.replaceChildren(),p=h=null}return i.oncancel=z=>{z.preventDefault(),k()},pn("watchFull").onclick=()=>{let z=p.fullMatch;k(),z()},pn("exitCinema").onclick=k,{open:E,visible:()=>i.open}}var rr=t=>document.getElementById(t),ny=wx(),la=[null,{name:S("1 \u5BF9 1 \xB7 \u6025\u8F6C\u5C01\u9501","1 vs 1 \xB7 Cut off a rival"),goal:S("\u6309\u4F4F W \u52A0\u901F\uFF0C\u9886\u5148\u540E\u5411\u53F3\u6025\u8F6C\uFF0C\u7528\u5149\u5899\u622A\u4F4F\u8FFD\u5175\u3002","Hold W to pull ahead, then turn hard right to block the hunter with your wall."),win:S("\u4F60\u62A2\u5148\u5207\u5165\u4E86\u8FFD\u5175\u7684\u8DEF\u7EBF\uFF0C\u5149\u5899\u5C01\u9501\u6210\u529F\u3002","You cut across the hunter\u2019s line and scored a wall KO.")},{name:S("1 \u5BF9 2 \xB7 \u817E\u8DC3\u8131\u56F0","1 vs 2 \xB7 Jump clear"),goal:S("\u6309\u4F4F W \u52A0\u901F\uFF0C\u770B\u63D0\u793A\u6309\u7A7A\u683C\u8D8A\u5899\uFF0C\u518D\u5411\u53F3\u53D8\u5411\u7529\u5F00\u8FFD\u5175\u3002","Hold W, press Space on cue to clear the wall, then turn right to shake the chase."),win:S("\u4F60\u8D8A\u8FC7\u4E86\u6A2A\u5411\u5C01\u9501\uFF0C\u843D\u5730\u540E\u62C9\u5F00\u4E86\u8DDD\u79BB\u3002","You cleared the wall and opened a gap after landing.")},{name:S("1 \u5BF9 2 \xB7 \u547C\u53EB\u63A9\u62A4","1 vs 2 \xB7 Call for cover"),goal:S("\u817E\u8DC3\u8FD8\u5728\u51B7\u5374\u3002\u7ACB\u5373\u6309 Q \u547C\u53EB\u63A9\u62A4\uFF0C\u4FDD\u6301\u76F4\u884C\uFF0C\u8BA9\u961F\u53CB\u62E6\u4E0B\u4E24\u540D\u5BF9\u624B\u3002","Jump is cooling down. Press Q immediately and ride straight while your teammate intercepts both rivals."),win:S("\u547C\u53EB\u53CA\u65F6\uFF0C\u961F\u53CB\u622A\u4F4F\u4E86\u4E24\u540D\u5BF9\u624B\u3002","You called in time. Your teammate intercepted both riders.")},{name:S("2 \u5BF9 1 \xB7 \u914D\u5408\u7EDD\u6740","2 vs 1 \xB7 Set up the finish"),goal:S("\u6309 Q \u8BF7\u6C42\u6307\u6325\uFF0C\u6CBF\u5DE6\u4FA7\u76F4\u7EBF\u52A0\u901F\uFF0C\u7528\u5149\u5899\u5835\u4F4F\u9000\u8DEF\uFF0C\u8BA9\u961F\u53CB\u4ECE\u53F3\u4FA7\u7EDD\u6740\u3002","Press Q for orders. Accelerate straight up the left lane to block the escape and set up your teammate\u2019s cut from the right."),win:S("\u4F60\u7684\u5149\u5899\u5C01\u4F4F\u4E86\u5DE6\u4FA7\u9000\u8DEF\uFF0C\u961F\u53CB\u4ECE\u53F3\u4FA7\u5B8C\u6210\u7EDD\u6740\u3002","Your wall closed the left lane. Your teammate finished from the right.")}];function AA(t){let e=document.createElement("canvas");e.width=e.height=160,e.setAttribute("aria-hidden","true");let n=e.getContext("2d");if(n.translate(80,80),n.scale(76/nt,76/nt),n.beginPath(),n.roundRect(-nt,-nt,nt*2,nt*2,Dt),n.fillStyle="#09111f",n.fill(),n.lineWidth=11,n.strokeStyle="#66bddd",n.stroke(),!t.top){n.strokeStyle="#425b95";for(let i=80;i<nt;i+=80)n.beginPath(),n.arc(0,0,i,0,Math.PI*2),n.stroke()}for(let i of t.depths){if(i.cuts){for(let r of i.cuts)n.fillStyle=r.shaft?"#ff6684":"#ffad42",n.fillRect(r.x0,r.z0,r.x1-r.x0,r.z1-r.z0);continue}i.code!=="BASE"&&(n.fillStyle=i.road?"#c1ff63":i.code==="CROWN"?"#c5a1ff":"#59c8b3",n.fillRect(i.x0,i.z0,i.x1-i.x0,i.z1-i.z0))}return e}function iy(t,e,n){let i=rr("challenges"),r=rr("challengeContent"),s=1;function a(l){s=l;let c=En.get(l).name;rr("arenaName").textContent=c,rr("track").textContent=S(["\u5355\u5C42","\u53CC\u5C42","\u4E09\u5C42"][En.get(l).top],["1 level","2 levels","3 levels"][En.get(l).top])+" / "+nt*2+" M"}function o(l){rr("challengeTitle").textContent=rr(l).textContent.trim(),r.replaceChildren();let c=(f,p,h="")=>{let m=document.createElement(f);return m.className=h,m.textContent=p,r.append(m),m},u=(f,p,h)=>{let m=c("button",f,"choice"),x=document.createElement("span");return x.textContent=p,m.append(x),m.onclick=()=>{i.close(),h()},m};if(l==="arenaChoice"){rr("challengeTitle").textContent=S("\u9009\u62E9\u5730\u56FE","Choose arena");for(let[f,p]of En){let h=u(p.name,p.description,()=>a(f));h.prepend(AA(p)),h.setAttribute("aria-pressed",f===s)}}else if(l==="training")c("p",En.get(s).name+"  /  "+S("\u6162\u901F\u5B9E\u6218 \xB7 \u5B8C\u6210\u6307\u5B9A\u52A8\u4F5C\u8FC7\u5173\uFF0C\u4E0D\u8BA1\u6392\u540D\u548C\u80DC\u573A\u3002","Slow-motion practice \xB7 Complete the objective to pass. Unranked.")),la.forEach((f,p)=>{if(!f)return;let h=n()?rm(p):f.goal;u("0"+p+"   /   "+f.name,h,()=>e(p))});else{let m=function(x){for(let y of f.children)y.setAttribute("aria-pressed",Number(y.value)===x);let{rows:g,temporary:d}=ny.read(x);p.replaceChildren();let v=p.createTHead().insertRow();for(let y of S(["\u540D\u6B21","\u5B58\u6D3B","\u5C01\u9501","\u5BF9\u5C40"],["Rank","Time","KOs","Match"])){let M=document.createElement("th");M.textContent=y,v.append(M)}let _=p.createTBody();if(g.forEach(({ticks:y,kills:M,seed:A},w)=>{let R=_.insertRow();for(let T of[w+1,t(y/120),M,"#"+A])R.insertCell().textContent=T}),!g.length){let y=_.insertRow().insertCell();y.colSpan=4,y.textContent=S("\u6682\u65E0\u6210\u7EE9\uFF0C\u5B8C\u6210\u4E00\u5C40\u5355\u8F66\u7A81\u56F4\u5373\u53EF\u4E0A\u699C\u3002","No scores yet. Finish a Breakout run.")}h.textContent=(d?S("\u672C\u6B21\u6253\u5F00\u671F\u95F4\u6709\u6548\u3002","Session only. "):"")+S("\u4EC5\u8BB0\u5F55\u5168\u7A0B\u624B\u52A8\u7684 1 \u5BF9 4\u3002\u6309\u5B58\u6D3B\u65F6\u95F4\u6392\u540D\uFF0C\u540C\u5206\u65F6\u5C01\u9501\u66F4\u591A\u8005\u4F18\u5148\u3002","Manual 1 vs 4 runs only. Longest survival wins, then most KOs.")};rr("challengeTitle").textContent=S("\u5355\u8F66\u7A81\u56F4 \xB7 \u672C\u673A\u699C","Breakout \xB7 Local Top 10");let f=c("div","","rankTabs"),p=c("table",""),h=c("p","");for(let[x,g]of En){let d=document.createElement("button");d.value=x,d.textContent=g.name,d.onclick=()=>m(x),f.append(d)}m(s)}i.showModal(),i.scrollTop=0}for(let l of["arenaChoice","training","leaderboard"])rr(l).onclick=()=>o(l);return rr("closeChallenges").onclick=()=>i.close(),a(1),{select:a,show:o,panel:i,book:ny,get district(){return s}}}function rm(t){return["",S("\u6309\u4F4F\u52A0\u901F\uFF0C\u9886\u5148\u540E\u628A\u6ED1\u6746\u63A8\u5230\u6700\u53F3\uFF0C\u7528\u5149\u5899\u5C01\u9501\u8FFD\u5175\u3002","Hold Gas to take the lead, then slide hard right to block the hunter."),S("\u6309\u4F4F\u52A0\u901F\uFF0C\u770B\u63D0\u793A\u70B9\u817E\u8DC3\uFF0C\u8D8A\u5899\u540E\u5411\u53F3\u6ED1\u52A8\u8131\u56F0\u3002","Hold Gas, tap Jump on cue, then slide right to break free."),S("\u817E\u8DC3\u8FD8\u5728\u51B7\u5374\u3002\u7ACB\u5373\u70B9\u300C\u63A9\u62A4\u6211\u300D\uFF0C\u4FDD\u6301\u76F4\u884C\uFF0C\u8BA9\u961F\u53CB\u62E6\u622A\u3002","Jump is cooling down. Tap Cover Me immediately and ride straight."),S("\u70B9\u300C\u6307\u6325\u6211\u300D\uFF0C\u6CBF\u5DE6\u4FA7\u76F4\u7EBF\u52A0\u901F\uFF0C\u5C01\u4F4F\u9000\u8DEF\u8BA9\u961F\u53CB\u7EDD\u6740\u3002","Tap Guide Me and accelerate straight up the left to set up your teammate.")][t]}function sm(t,e){if(!t.training||!t.me.alive)return"";let{me:n,lesson:i}=t,r=e?S("\u6309\u4F4F\u52A0\u901F","Hold Gas"):S("\u6309\u4F4F W \u52A0\u901F","Hold W to accelerate");switch(t.training){case 1:return i.cut?S("\u677E\u5F00\u8F6C\u5411 \xB7 \u8BA9\u5149\u5899\u622A\u4F4F\u8FFD\u5175","Release steering \xB7 Let your wall block"):i.fast&&(n.turn>.2||t.bikes[1].z-n.z>=9)?e?S("\u73B0\u5728\u5411\u53F3\u6ED1\u5230\u5E95\uFF01","Slide hard right now!"):S("\u73B0\u5728\u6309\u4F4F D \u5411\u53F3\u6025\u8F6C\uFF01","Hold D now \xB7 Hard right!"):r+S(" \xB7 \u8D85\u8FC7\u53F3\u4FA7\u5BF9\u624B"," \xB7 Pass on the left");case 2:return i.cleared?e?S("\u5411\u53F3\u6ED1\u52A8 \xB7 \u62C9\u5F00\u8DDD\u79BB","Slide right to escape"):S("\u6309 D \u5411\u53F3\u53D8\u5411\u8131\u56F0","Hold D to break right"):n.air?S("\u4FDD\u6301\u65B9\u5411 \xB7 \u8D8A\u8FC7\u5149\u5899","Hold your line over the wall"):n.z-t.bikes[2].z<n.speed*.76?e?S("\u73B0\u5728\u70B9\u817E\u8DC3\uFF01","Tap Jump now!"):S("\u73B0\u5728\u6309\u7A7A\u683C\u8D8A\u5899\uFF01","Space now \xB7 Jump!"):r+S(" \xB7 \u51C6\u5907\u8D8A\u5899"," \xB7 Get ready to jump");case 3:return i.callTick!=null?S("\u961F\u53CB\u6B63\u5728\u63A9\u62A4 \xB7 \u4FDD\u6301\u76F4\u884C","Cover inbound \xB7 Ride straight"):e?S("\u817E\u8DC3\u51B7\u5374\u4E2D \xB7 \u70B9\u300C\u63A9\u62A4\u6211\u300D","Jump cooling \xB7 Tap Cover Me"):S("\u817E\u8DC3\u51B7\u5374\u4E2D \xB7 \u6309 Q \u547C\u53EB\u63A9\u62A4","Jump cooling \xB7 Q for cover");case 4:return i.callTick==null?e?S("\u70B9\u300C\u6307\u6325\u6211\u300D\u8BF7\u6C42\u6307\u6325","Tap Guide Me for orders"):S("\u6309 Q \u8BF7\u6C42\u961F\u53CB\u6307\u6325","Press Q for orders"):i.sealed?S("\u5B88\u4F4F\u5DE6\u4FA7 \xB7 \u6211\u4ECE\u53F3\u8FB9\u5207\u5165","Hold the left \xB7 I\u2019ll cut from the right"):S("\u5C01\u4F4F\u5DE6\u4FA7 \xB7 ","Hold the left \xB7 ")+r}}var ry=120,ca=1024,of=64;function CA(t,e,n){var a;if(!n.length)return;let i=t[a=Math.floor(e/ca)]??(t[a]=new Int16Array(ca*4)),r=e%ca*4,s=n.at(-1);i[r]=Math.round(s.x*of),i[r+1]=Math.round(s.z*of),i[r+2]=n.length>1?e-Math.round(n.at(-2).age*ry):0,i[r+3]=n.length}function sy(t,e,n){let i=Math.floor(e*ry+1e-6),r=t[Math.floor(i/ca)],s=i%ca*4,a=r?.[s+3]??0;if(a<2)return!1;for(let o=0;o<a;o++)n(r[s]/of,r[s+1]/of),i-=r[s+2],r=t[Math.floor(i/ca)],s=i%ca*4;return!0}function ay(t,e){let n=kv(t,e),i=t.bikes.map(()=>[]),r=t.bikes.map(()=>[]),s=1/30,a=0,o=0;function l(){n.sample();for(let u of t.bikes)CA(r[u.i],t.stepN,u.trail);let c=t.time+1e-6>=a;if(!(!c&&!t.over&&o===t.left)){c&&(a=t.time+s),o=t.left;for(let u of t.bikes){if(u.standby)continue;let f=i[u.i];f.at(-1)?.out||!c&&!t.over&&u.alive||f.push({t:t.time,x:u.x,z:u.z,y:u.y,out:!u.alive})}if(i.some(u=>u.length>=12e3)){s*=2;for(let u=0;u<i.length;u++)i[u]=i[u].filter((f,p,h)=>!(p%2)||p===h.length-1)}}}return l(),{sample:l,tracks:i,walls:r,reel:n}}function lf(t,e){let n=0,i=t.length;for(;n<i;){let r=n+i>>1;t[r].t<=e+1e-6?n=r+1:i=r}return n}function Kl(t){return t.standby?S("\u5F85\u547D","Stand by"):t.alive?_v(t)||S("\u5F85\u547D","Stand by"):S("\u5DF2\u51FA\u5C40","Out")}function oy(t){for(let e=1;e<=t.bikes.length;e++){let n=t.bikes[(t.focus.i+e)%t.bikes.length];if(n.alive){t.focus=n;return}}}function ly(t,e,n){return t.bikes.filter(i=>i.team!==e.team&&i.killer===e.i&&i.deadAt<=n+1e-6).length}function cy(t,e,n){let i=t.me,r=!!((t.overview||n)&&!e&&!t.training&&!t.broadcast&&!t.replay&&!t.over&&i.alive);r!==!!t.mapPilot&&(t.mapPilot=r,r&&(t.usedPilot=!0),!(!i.alive||t.over)&&(t.focus=i,i.mistake=i.plan=i.counter=i.boostRequest=null,i.decision=i.escapeUntil=0,t.plannedCount=null,!r&&i.squad.runner===i&&(i.shortcut=null,i.squad.runner=null)))}function Ql(t){if(!t.mapPilot||!t.me.alive)return"";let e=t.me;return(t.squadMode!=="ignore"&&e.squad.some(i=>i!==e&&i.alive)?S("\u961F\u53CB\u6307\u6325","Squad"):S("\u81EA\u52A8\u9A7E\u9A76","Autopilot"))+" \xB7 "+Kl(e)+(e.target?.alive?" \u2192 "+e.target.name:"")}function uy(t,e,n){return e||t.mapPilot?null:n}var ft=t=>document.getElementById(t),cf=t=>String(t.i+1).padStart(2,"0"),am=t=>t.name.replace("\u2726 ",""),Yn=(t,e)=>{t.textContent!==e&&(t.textContent=e)},hy=(t,e)=>{let n=document.createElement("button");return n.textContent=t,n.onclick=()=>{e(),n.blur()},n};function fy(t,e,n){let i=ft("board"),r=ft("plot"),s=r.getContext("2d"),a,o,l,c,u,f,p,h,m,x,g,d,v,_,y=()=>!i.hidden;function M(V){d=d===V?-1:V,v=-1,l&&!a.training&&!a.mapPilot&&d>=0&&a.bikes[d].alive&&(a.directed=!1,a.focus=a.bikes[d]),U()}r.onclick=V=>{let H=r.getBoundingClientRect(),L=Math.min(H.width,H.height),N=(V.clientX-H.left-H.width/2)*1e3/L+500,Z=(V.clientY-H.top-H.height/2)*1e3/L+500,ae,te=Math.max(24,16e3/L);for(let xe of g){let Ie=Math.hypot(xe.x-N,xe.z-Z);Ie<=te&&(te=Ie,ae=xe)}ae&&M(ae.i)};let A=()=>a.mapPilot&&a.squadMode==="guide";function w(V){c=V,Yn(ft("boardTitle"),l?S("\u5B9E\u65F6\u6218\u672F","Live tactics"):c?S("\u672C\u5C40\u8DEF\u7EBF\u56FE","Tracks"):S("\u5149\u5899\u56DE\u653E","Wall replay")),Yn(ft("entire"),c?S("\u7EC8\u5C40\u5149\u5899","Final walls"):S("\u5168\u7A0B\u8DEF\u7EBF","Full tracks"));let H=a.classic?xp:Un,L=(N,Z)=>"<span><b>"+N+"</b>"+Z+"</span>";ft("legend").innerHTML=l?L("\u2501",S("\u8FD1 3 \u79D2","Last 3 s"))+(A()?"":L("\u2504\u27A4",S("\u9884\u8BA1 2 \u79D2","Next 2 s")))+L("\u25CE",S("\u9009\u4E2D\u76EE\u6807","Target")):(c?L("\u25CB",S("\u8D77\u70B9","Start")):L("\u2501",H+S(" \u79D2\u5149\u5899"," s walls")))+L("\xD7",S("\u51FA\u5C40","Out"))+L("\u25CF",S("\u5F53\u524D\u4F4D\u7F6E","Position"))}function R(){u=!u,!l&&u&&(c&&w(!1),f>=a.time&&(f=0)),U()}ft("boardPause").onclick=R,ft("exitBoard").onclick=E,ft("boardOrder").onclick=()=>{!l||!u||!a.mapPilot||a.mode!==0||a.allies<2||(n(),w(!1),U())},ft("entire").onclick=()=>{u=!1,f=a.time,w(!c),U()},ft("timeline").oninput=V=>{f=+V.target.value,u=!1,c&&w(!1),U()};function T(V,H,L,N){a=V,o=H,l=L,_=document.activeElement,i.hidden=!1;let Z=Math.min(1600,Math.max(800,Math.round(Math.min(innerWidth,innerHeight)*2)));r.width!==Z&&(r.width=r.height=Z),ft("hud").inert=ft("layer").inert=!0,ft("exitBoard").focus(),u=l&&!a.training,d=v=-1,f=a.time,p=-1,x=te=>te.team===0?N:te.dye,w(!1),Yn(ft("boardMode"),(a.training?S("\u65B0\u624B\u8BAD\u7EC3","Training"):Ji[a.mode])+"\u3000/\u3000#"+a.seed),Yn(ft("jobTitle"),l?S("\u5F53\u524D\u5206\u5DE5","Role"):S("\u5B58\u6D3B\u65F6\u95F4","Survival")),Yn(ft("targetTitle"),l?S("\u9501\u5B9A\u76EE\u6807","Target"):S("\u5C01\u9501\u6570","KOs")),ft("scrub").hidden=l,ft("timeline").max=a.time,ft("timeline").step="any",ft("boardMeta").hidden=!l;let ae=[[-1,S("\u5168\u573A","All")]];!l&&!a.broadcast&&ae.push([-2,S("\u4E2A\u4EBA","Me")]),a.mode!==2&&a.squads.forEach((te,xe)=>ae.push([xe,a.mode===1&&!(a.training>=3)?[S("\u72EC\u884C","Solo"),S("\u8FFD\u51FB\u961F","Hunters")][xe]:[S("A \u961F","Team A"),S("B \u961F","Team B"),S("C \u961F","Team C"),S("D \u961F","Team D")][xe]])),m=ae.map(([te,xe])=>{let Ie=hy(xe,()=>{d=te===-2?0:-1,v=te<0?-1:te,U()});if(te>=0){let Oe=document.createElement("i");Oe.style.color=x(a.squads[te][0]),Ie.prepend(Oe)}return{id:te,el:Ie}}),ft("teams").replaceChildren(...m.map(te=>te.el)),h=a.bikes.map(te=>{let xe=hy("",()=>M(te.i));xe.className="rider",xe.style.setProperty("--ink",x(te)),xe.innerHTML="<b></b><strong></strong><span></span><em></em>";let[Ie,Oe,Q,J]=xe.children;return Ie.textContent=cf(te),Oe.textContent=te.name,{el:xe,role:Q,target:J}}),ft("roster").replaceChildren(...h.map(te=>te.el)),ft("roster").scrollTop=0,U()}function E(){y()&&(i.hidden=!0,l&&e(),ft("hud").inert=ft("layer").inert=!1,_?.isConnected&&_.focus(),a=o=_=x=null)}function k(V){y()&&(l?f=a.time:u&&(f=Math.min(a.time,f+V*2),f>=a.time&&(u=!1)),(Math.abs(f-p)>=.08||f!==p&&(!u||a.over))&&U())}function z(V){if(!y())return!1;if(V.code==="Tab"){let H=[...i.querySelectorAll("button,input")].filter(N=>!N.disabled&&!N.closest("[hidden]")),L=H.indexOf(document.activeElement);H[(L+(V.shiftKey?-1:1)+H.length)%H.length].focus()}else{if(V.code==="Enter"&&document.activeElement?.tagName==="BUTTON")return!0;if(V.target===ft("timeline")&&(V.code.startsWith("Arrow")||["Home","End","PageUp","PageDown"].includes(V.code)))return!0;V.repeat||(["Escape","KeyZ","KeyL"].includes(V.code)&&E(),V.code==="KeyQ"&&ft("boardOrder").click(),["Space","KeyP"].includes(V.code)&&R())}return V.preventDefault(),!0}function U(){p=f,Yn(ft("boardTime"),t(f)),Yn(ft("boardPause"),l?u?S("\u6682\u505C","Pause"):S("\u7EE7\u7EED","Resume"):u?S("\u6682\u505C","Pause"):S("\u56DE\u653E \xD72","Play \xD72")),l||(ft("timeline").value=f),Yn(ft("boardMeta"),(u?S("\u5B9E\u65F6","LIVE"):S("\u6682\u505C\u4E2D","HOLD"))+"\u3000/\u3000"+a.left+S(" \u8F86\u5B58\u6D3B"," left"));let V=l&&a.mapPilot&&a.me.alive;ft("boardDrive").hidden=!V,Yn(ft("exitBoard"),V?S("\u63A5\u7BA1\u9A7E\u9A76","Take over"):S("\u5173\u95ED","Close")),V&&(Yn(ft("boardPilot"),Ql(a)),ft("boardOrder").hidden=a.mode!==0||a.allies<2||!a.district,ft("boardOrder").disabled=!u,Yn(ft("boardOrder"),Pr[a.squadMode]||""));for(let{id:Q,el:J}of m)J.setAttribute("aria-pressed",String(Q===-2?d===0:d<0&&v===Q));let H=Q=>a.training===3&&Q.i===3&&(l?Q.standby:!(o.tracks[Q.i][0]?.t<=f));d>=0&&(l&&!a.bikes[d].alive||H(a.bikes[d]))&&(d=-1);let L=a.bikes[d],N=l&&L?.alive&&L.target?.alive?L.target:V&&ds(a),Z=Q=>L&&N&&Q.alive&&Q.team===L.team&&Q.target===N&&!(a.squadMode==="ignore"&&(Q===a.me||L===a.me)&&Q!==L),ae=Q=>d>=0?Q===L||Z(Q):v<0||Q.team===v;for(let Q of a.bikes){let{el:J,role:F,target:se}=h[Q.i],me=l&&Q.alive&&Q.target?.alive?Q.target:null;J.hidden=v>=0&&Q.team!==v,J.disabled=l&&!Q.alive||H(Q),J.classList.toggle("linked",!!Z(Q)),J.classList.toggle("out",!H(Q)&&!Q.alive&&(l||f>=Q.deadAt)),J.setAttribute("aria-pressed",String(Q===L)),Yn(F,H(Q)?S("\u5F85\u547D","Stand by"):l?Kl(Q):t(Math.min(f,Q.deadAt??f))),Yn(se,l?me?"\u2192 "+am(me):"\u2014":String(ly(a,Q,f))),J.style.setProperty("--to",me?x(me):"#b2c4d5")}let te=L&&o.tracks[L.i],xe=L?.squad??(v>=0?a.squads[v]:(V?a.me:a.focus)?.squad),Ie=l&&!(L===a.me&&a.squadMode==="ignore")&&xe?.commander?.plan,Oe=Ie&&S("","Team ")+"ABCD"[xe[0].team]+S(" \u961F \xB7 "," \xB7 ")+Ie.tactic;Yn(ft("boardHint"),L?cf(L)+" "+L.name+"\u3000"+(l?L.alive?(Ie?Ie.tactic+" \xB7 ":"")+Kl(L)+(L.task?.protect!=null?S(" \xB7 \u63A5\u5E94 "," \xB7 Assist ")+am(a.bikes[L.task.protect]):"")+"\u3000"+Math.round(L.y)+" m"+(N?"\u3000\u2192 "+cf(N)+" "+am(N)+"\u3000\xB7\u3000"+a.bikes.filter(Z).length+S(" \u4EBA\u534F\u540C"," on target"):""):S("\u5DF2\u51FA\u5C40","Out"):(L.deadAt<=f?S("\u5DF2\u51FA\u5C40","Out"):S("\u5B58\u6D3B","Alive"))+S("\u3000\xB7\u3000\u9AD8\u5EA6 "," \xB7 Height ")+te[lf(te,f)-1].y.toFixed(1)+S(" m\u3000\xB7\u3000\u518D\u6B21\u70B9\u51FB\u663E\u793A\u5168\u573A"," m \xB7 Select again to show all")):l?Ie?Oe+(V?S("\u3000\xB7\u3000\u63A5\u7BA1\u540E\u6062\u590D\u624B\u52A8"," \xB7 Take over to ride"):S("\u3000\xB7\u3000\u70B9\u9009\u8F66\u624B\u67E5\u770B\u914D\u5408"," \xB7 Select a rider for details")):V?S("\u70B9\u9009\u67E5\u770B\u914D\u5408\u4E0E\u76EE\u6807\uFF0C\u63A5\u7BA1\u540E\u56DE\u5230\u81EA\u5DF1\u7684\u8F66","Select a rider to see targets. Take over to ride."):S("\u70B9\u9009\u8F66\u624B\u8DDF\u968F\uFF0C\u7A81\u51FA\u663E\u793A\u5171\u540C\u56F4\u5835\u7684\u961F\u53CB\u4E0E\u76EE\u6807","Select a rider to follow their team and target."):c?S("\u70B9\u9009\u8F66\u624B\u67E5\u770B\u4E2A\u4EBA\u8DEF\u7EBF\uFF0C\u62D6\u52A8\u65F6\u95F4\u8F74\u56DE\u5230\u5149\u5899\u56DE\u653E","Select a rider for their track. Scrub to replay walls."):S("\u62D6\u52A8\u65F6\u95F4\u8F74\u67E5\u770B\u5F53\u65F6\u7684\u5149\u5899\uFF0C\u8F66\u624B\u51FA\u5C40\u540E\u5899\u6BB5\u4ECD\u4F1A\u9010\u6BB5\u6D88\u5931","Scrub to view walls. They fade even after a rider is out.")),O(ae,N)}function O(V,H){let L=s,N=444/(a.district?nt:156),Z=Q=>500+Q*N;L.setTransform(r.width/1e3,0,0,r.height/1e3,0,0),L.clearRect(0,0,1e3,1e3),L.lineJoin=L.lineCap="round",L.beginPath(),L.roundRect(56,56,888,888,a.district?Dt*N:0),L.fillStyle="#081727",L.fill(),L.strokeStyle="#6999b4",L.lineWidth=2,L.stroke(),L.save(),L.clip(),L.lineWidth=1,L.strokeStyle="#213449";for(let Q=1;Q<16;Q++){let J=56+Q*55.5;L.beginPath(),L.moveTo(J,56),L.lineTo(J,944),L.moveTo(56,J),L.lineTo(944,J),L.stroke()}for(let Q of a.district?a.layout.depths:An){if(Q.cuts){for(let se of Q.cuts)L.fillStyle=se.shaft?"#ff648b99":"#ffb54d50",L.fillRect(Z(se.x0),Z(se.z0),(se.x1-se.x0)*N,(se.z1-se.z0)*N);continue}if(Q.code==="BASE")continue;let J=Q.axis||Q.road?"#c5ed76":Math.max(Q.h,Q.end)>20?"#b497ff":"#55eaca";L.fillStyle=J+"12",L.strokeStyle=J+"42";let F=[Z(Q.x0),Z(Q.z0),(Q.x1-Q.x0)*N,(Q.z1-Q.z0)*N];L.fillRect(...F),L.strokeRect(...F)}L.restore();function ae(Q,J,F,se,me,ve=[]){if(!(F-J<2)){L.setLineDash(ve),L.strokeStyle=se,L.lineWidth=me,L.beginPath();for(let be=J;be<F;be++){let Ze=Q[be];L.lineTo(Z(Ze.x),Z(Ze.z))}L.stroke(),L.setLineDash([])}}function te(Q,J,F,se,me){L.strokeStyle=se,L.lineWidth=me,L.beginPath(),L.arc(Q,J,F,0,Math.PI*2),L.stroke()}function xe(Q,J){L.lineTo(Z(Q),Z(J))}let Ie=[];for(let Q of a.bikes){let J=o.tracks[Q.i],F=lf(J,f);if(!F)continue;let se=V(Q),me=x(Q),ve=l?Q:J[F-1];if(!se&&!l||l&&!Q.alive)continue;let be=d===Q.i||(!l||a.mapPilot)&&!a.broadcast&&d<0&&Q.i===0;if(l||c)L.globalAlpha=se?be?1:l?.6:.72:.11,c&&te(Z(J[0].x),Z(J[0].z),7,me,3),ae(J,l?lf(J,f-3):0,F,me,be?5:3);else if(L.beginPath(),sy(o.walls[Q.i],f,xe))L.strokeStyle=me,L.globalAlpha=.2,L.lineWidth=be?10:7,L.stroke(),L.globalAlpha=be?1:.9,L.lineWidth=be?5:3.5,L.stroke();else if(ve.out&&d!==Q.i&&f-ve.t>1)continue;if(l&&(se||Q===H)&&!A()){let Ze=bh(Q,a);if(L.globalAlpha=se?1:.65,ae(Ze,0,Ze.length,me,be?5:3.7,[9,8]),Ze.length>1){let D=Ze.at(-1),Ke=Ze.at(-2);L.save(),L.translate(Z(D.x),Z(D.z)),L.rotate(Math.atan2(D.z-Ke.z,D.x-Ke.x)),L.fillStyle=me,L.beginPath(),L.moveTo(4,0),L.lineTo(-11,-7),L.lineTo(-9,0),L.lineTo(-11,7),L.fill(),L.restore()}}L.globalAlpha=1,Ie.push({i:Q.i,x:Z(ve.x),z:Z(ve.z),color:me,active:se||Q===H,out:!l&&ve.out})}if(H){let Q=H===ds(a);te(Z(H.x),Z(H.z),Q?22:17,Q?"#52fff2":"#ffe990",Q?5:3)}g=[...Ie];let Oe=[];for(let Q of Ie){let{x:J,z:F,color:se,i:me}=Q;if(L.globalAlpha=Q.active?1:.27,L.fillStyle=se,L.strokeStyle="#08121c",L.lineWidth=2.5,L.beginPath(),Q.out?(L.moveTo(J-7,F-7),L.lineTo(J+7,F+7),L.moveTo(J-7,F+7),L.lineTo(J+7,F-7),L.strokeStyle=se,L.lineWidth=4):(L.arc(J,F,7,0,Math.PI*2),L.fill()),L.stroke(),!Q.active)continue;let ve,be;for(let Ze=0;Ze<48;Ze++){let D=Ze*2.4-.8,Ke=32+Math.floor(Ze/8)*28;if(ve=ie(J+Math.cos(D)*Ke,24,976),be=ie(F+Math.sin(D)*Ke,20,980),Oe.every(Ve=>Math.abs(Ve.x-ve)>46||Math.abs(Ve.z-be)>33)&&Ie.every(Ve=>Math.abs(Ve.x-ve)>28||Math.abs(Ve.z-be)>22))break}Oe.push({x:ve,z:be,i:me}),L.strokeStyle=se,L.lineWidth=1.5,L.beginPath(),L.moveTo(J,F),L.lineTo(ve,be),L.stroke(),L.fillStyle=d===me?se:"#051221",L.beginPath(),L.roundRect(ve-20,be-14,40,28,5),L.fill(),L.stroke(),L.fillStyle=d===me?"#051221":se,L.font="bold 21px Menlo,monospace",L.textAlign="center",L.textBaseline="middle",L.fillText(cf(a.bikes[me]),ve,be+1)}g.push(...Oe),L.globalAlpha=1}return{open:T,close:E,visible:y,tick:k,key:z,paused:()=>y()&&l&&!u}}var dy=globalThis.riftData["best-team"];var py=globalThis.riftData["best-hunt"];var my=globalThis.riftData["best-solo"];var uf=globalThis.riftData["team-3"];var om=[[0,0,2],[19,0,1],[31,1,2],[39,1,1],[43.6,6,1],[48,3,2],[54,3,1,S("ONYX \u7D27\u8FFD YUKI","ONYX closes on YUKI")],[55.6,0,1,S("APEX \u4ECE\u4FA7\u9762\u5207\u5165","APEX cuts in from the side")],[57.5,0,.5,S("\u4E24\u7FFC\u5939\u51FB\u3000\xB7\u3000APEX \u8D34\u9632\uFF0CONYX \u6A2A\u5207","Pincer \xB7 APEX shadows, ONYX cuts across")],[60.5,0,1],[66.4,0,1,S("ONYX \u62A2\u5230\u524D\u65B9","ONYX pulls ahead")],[68.85,0,.5,S("YUKI \u8D77\u8DF3\u7A81\u56F4","YUKI jumps clear")],[69.5,0,.25,S("ONYX \u8D77\u8DF3\u622A\u51FB","ONYX jumps to intercept")],[70.4,3,1],[72,3,4],[89,10,4],[108,10,1],[114,4,2],[121,4,1],[124.65,8,4],[151,1,2],[158,1,4],[180,10,4],[201,10,1],[207.5,8,4],[232,8,1,S("\u4E8C\u5BF9\u4E00\u3000\xB7\u3000ARC \u4E0E ECHO \u8FFD\u51FB RAI","Two on one \xB7 ARC and ECHO chase RAI")],[239.5,8,.5,S("ARC \u6A2A\u5207\u5C01\u8DEF","ARC cuts off the escape")]];function gy(t){let e=om.length-1;for(;e&&t<om[e][0];)e--;return om[e]}function xy(t,e){let n=t.time,i=n>=56.75&&n<61,r=n>=66.4&&n<70.4;if(!i&&!r)return;let[s,,,a,,o]=t.bikes,l=new ne().copy(s.p).add(a.p).add(o.p).multiplyScalar(1/3);l.y+=1.15;let c=ie((n-67.7)/1.1,0,1),u=c*c*(3-2*c),f=i?new ne(-10,23,16):new ne(-27+u*10,18-u*7,-6);e.up.set(0,1,0),e.position.copy(l).add(f),e.lookAt(l);let p=e.quaternion.clone().invert(),h=Math.tan(Math.PI/6),m=0;for(let x of[s,a,o]){let g=x.p.clone().sub(e.position).applyQuaternion(p),d=Math.max((Math.abs(g.x)+2.5)/e.aspect,Math.abs(g.y)+2.5);m=Math.max(m,g.z+d/(.8*h))}e.position.addScaledVector(f.normalize(),m),e.fov=60}var To=[dy,py,my],hf=["team","hunt","solo"],lm=uf;function cm(t,e){let n=t===uf||To.includes(t),i=fo(!0,e,t.seed,t.mode??0,1,n);return i.broadcast=!0,i.me.name="APEX",i.replay=Th(t),i}function vy(t,e){if(e===uf)return{jump:6480,at:()=>gy(t.time),lens:f=>xy(t,f),update:()=>{}};let n=e.clips,i=e.results.map(([f,p],h)=>({attacker:f,tick:p,victim:h})).filter(f=>f.tick>0).sort((f,p)=>f.tick-p.tick),r=e.results.findIndex(([,f])=>f===0),s,a,o=-1;function l(){return n.find(f=>t.stepN>=f.start&&t.stepN<=f.end)}function c(){let f=l();if(f){let v=f.marks.some(y=>y.at-t.stepN<=132&&y.at-t.stepN>=-48)||f.chain&&Math.abs(t.stepN-f.first)<125,_=[f.target,...f.ids].find(y=>t.bikes[y].alive)??t.focus.i;return[f.start/120,_,v?.5:1,Lp(f,t.stepN)]}let p=i.find(v=>v.tick>=t.stepN),h=p?p.tick-t.stepN:1/0,m=p&&h<600,x=t.mode===1?0:r,g=m?p.victim:x,d=h<100?.5:m?1:h<1440?2:4;return[t.time,t.bikes[g]?.alive?g:t.focus.i,d]}function u(){let f=l();(f!==s||t.stepN-o>1)&&(s=f,a=f?Wh(f,t):null),o=t.stepN,a?.update(!1)}return{cutaway:!0,jump:n[0].start,at:c,update:u,get lens(){return a?.direct}}}var yy=globalThis.riftData.road;var _y=globalThis.riftData.mid;var My=globalThis.riftData.far;var Sy=globalThis.riftData.distant;var wy=globalThis.riftData.strix;var Bn=t=>new it(t).convertLinearToSRGB(),um={value:0},hm={value:-2e3},fm={value:2e3},dm={value:0},bA={value:new ne(.93,.158,-.52).normalize()},ff={value:new ne},Oi={value:Bn(Cr[0])},df={value:0},Ty=`
varying vec3 wp,vn;varying vec2 st;
uniform vec3 sun,player,paint;
uniform float time,night,cutY,filmY;
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
vec3 mist(vec3 c){
 vec3 d=wp-cameraPosition;float l=length(d);float h=pow(max(0.,dot(normalize(d),sun)),5.);
 vec3 fog=mix(vec3(.33,.51,.64),vec3(1.,.61,.39),h);
 fog=mix(fog,vec3(.068,.147,.258),night);return mix(c,fog,1.-exp(-.00195*max(0.,l-26.)-.017*max(0.,-wp.y-6.))); }
`;function oi(t,e={},n={},i="",r=""){return new gn({uniforms:{time:dm,night:um,cutY:hm,filmY:fm,sun:bA,player:ff,paint:Oi,...n},vertexShader:Ty+r+"void main(){wp=(modelMatrix*vec4(position,1)).xyz;vn=mat3(modelMatrix)*normal;st=uv;"+i+"gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:Ty+r.replace(/attribute [^;]+;/g,"")+t.replace(/void main\(\)\s*\{/,"void main(){if(wp.y<cutY)discard;"),...e})}function In(t,e,n){let i=new Qt(e,n);return t.add(i),i}function Cy(t){let e=In(t,new pl(1600,48,32),oi(`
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
 `,{side:xn,depthWrite:!1}));return e.renderOrder=-10,e}var Ey=2,On=()=>(Ey=Math.imul(Ey,1664525)+1013904223>>>0)/4294967296,tn=class{constructor(){Uo(this,"p",[]);Uo(this,"c",[]);Uo(this,"uv",[]);Uo(this,"idx",[])}quad(e,n,i,r,s,a=1,o=1){let l=this.p.length/3,c=typeof s=="string"?Bn(s):s;for(let u of[e,n,i,r])this.p.push(u.x,u.y,u.z),this.c.push(c.r,c.g,c.b);this.uv.push(0,0,a,0,a,o,0,o),this.idx.push(l,l+1,l+2,l,l+2,l+3)}box(e,n,i,r,s,a){let o=n.clone().sub(e).normalize(),l=a?a.clone():o.clone().cross(Math.abs(o.y)>.999?new ne(0,0,1):new ne(0,1,0)).normalize(),c=l.clone().cross(o).normalize(),u=[e,n].flatMap(f=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([p,h])=>f.clone().addScaledVector(l,p*i*.5).addScaledVector(c,h*r*.5)));for(let f=0;f<4;f++){let p=(f+1)%4;this.quad(u[f],u[p],u[p+4],u[f+4],s)}this.quad(u[0],u[1],u[2],u[3],s),this.quad(u[7],u[6],u[5],u[4],s)}build(e,n="gl_FragColor=vec4(mist(vCol),1.);"){let i=new Vt;for(let[r,s,a]of[["position",this.p,3],["uv",this.uv,2],["aCol",this.c,3]])i.setAttribute(r,new Rt(s,a));return i.setIndex(this.idx),i.computeVertexNormals(),In(e,i,oi("void main(){"+n+"}",{side:qt},{},"vCol=aCol;","attribute vec3 aCol;varying vec3 vCol;"))}},ua="#58e9ff",Eo="#ff5629",by="#ddffff",ha="#101928",pm="#233347";function Ry(t){let e=new tn,n=new tn;function i(r,s,a,o,l,c){let u=l+120,f=Bn(["#091629","#172439","#1c3249","#0d1928","#121a2d"][c]),p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([h,m])=>new ne(r+h*a*.5,l,s+m*o*.5));for(let h=0;h<4;h++){let m=p[h],x=p[(h+1)%4],g=d=>new ne(d.x,-120,d.z);e.quad(g(m),g(x),x,m,f.clone().multiplyScalar(h%2?.76:1.13),h%2?o:a,u)}if(n.quad(...p,pm),a>12&&l>5){let h=On()<.56?Eo:ua,m=(d,v)=>p[d].clone().add(new ne(0,v,0));if(On()<.68)for(let d of[0,2])n.box(m(d,-u*.5),m(d,-3),.54,.48,h);n.box(m(2,-1),m(3,-1),.26,.5,by);let x=new ne(r,l,s),g=x.clone();g.y+=On()*35+6,n.box(x,g,.72,.72,ha),n.box(g,g.clone().add(new ne(0,1.6,0)),1,1,Eo)}}for(let r=0;r<1e3;r++){let s=On()*2160-1080,a=On()*2160-1080,o=On()*38+13,l=On()*35+13;if(Math.abs(s)<nt+46&&Math.abs(a)<nt+46)continue;let c=8+Math.pow(On(),3)*223;s>0&&a<0&&Math.abs(a/s+.55)<.235&&(c=Math.min(48,c*.22));let u=Math.floor(On()*5);i(s,a,o,l,c,u),c>60&&i(s+.09*o,a,o*.67,l*.82,c+On()*39,u)}for(let r=0;r<650;r++)i(1500*On()-750,1500*On()-750,17+On()*30,22+On()*24,-28-On()*64,0);e.build(t,`
  vec2 p=st*vec2(.57,.84);vec2 id=floor(p);float n=hash(id);vec2 f=fract(p);
  float col=hash(vec2(id.x,13.));float panel=hash(floor(p/vec2(3.,16.)));
  float win=step(.24,f.y)*step(.26,f.x)*step(.67,n)*step(.46,panel);
  vec3 c=vCol*(.65+.5*col+step(.84,f.y)*.25+panel*.4)+vec3(.018,.04,.055)*step(.94,f.x);
  c+=mix(vec3(.21,.66,.9),vec3(1.,.55,.29),step(.74,panel))*win*col;
  c+=vec3(.27,.53,.74)*step(.985,col)*step(.49,panel);
  c+=.34*vec3(1.,.41,.2)*pow(max(0.,dot(normalize(wp-cameraPosition),sun)),14.)*col;
  gl_FragColor=vec4(mist(c),1.);`);for(let r=0;r<5;r++){let s=727+r*51;for(let a=0;a<128;a++){let o=(l,c,u)=>new ne((s+c)*Math.cos(gi*l/128),92+r*14+Math.sin(l*gi/128+r)*68+u,(s+c)*Math.sin(gi*l/128));n.box(o(a,0,0),o(a+1,0,0),11,3.8,ha),n.box(o(a,-5.7,1),o(a+1,-5.7,1),.6,.9,r%2?ua:Eo),a%8||n.box(o(a,0,-200),o(a,0,-2),5,7,ha)}}n.build(t)}var RA=`
float stripe(float x,float w){float f=max(fwidth(x)*.68,.0002);return 1.-smoothstep(w-f,w+f,abs(x));}
float grid(float x,float scale,float width){return stripe((fract(x/scale+.5)-.5)*scale,width);}
`;function IA(t,e){let n=e===0,i=n?54:nt*2,r=new Qn(i,i).rotateX(-Math.PI/2),s={value:null},a={value:new $e},o=oi(RA+`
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
 `,{side:qt},{reflection:s,size:a});return{obj:In(t,r,o),rt:s,res:a}}var PA={Groove:["#04070b",.025],Ceramic:["#f5f2e9",.44],Livery:["#f42",.38],Carbon:["#161e2d",.29],Rubber:["#141622",.08],Titanium:["#53606c",.66],Alloy:["#bdc9cd",.65],Leather:["#333746",.13],Glass:["#0e2036",.81],Visor:["#fa4516",.97],Arc:["#ff5016",-1],Beam:["#cfffff",-1],Core:["#fff0ae",-1],Tail:["#ff2411",-1]},Ao={};function Ay(t){if(Ao[t])return Ao[t];let e=[My,_y,yy,wy,Sy][t],n=new Vt,i=0,r=Object.entries(e).map(([l,c])=>{let[u,f]=l.split("_"),[p,h]=PA[u],m=Bn(p),x=c instanceof Int16Array?c:new Int16Array(Uint8Array.from(atob(c),g=>g.charCodeAt(0)).buffer);return i+=x.length/6,[x,[m.r,m.g,m.b,h,+(u==="Livery"||u==="Arc"||u==="Visor"),+(u==="Tail"),f==="front"?1:f==="rear"?-1:0]]}),s=new Float32Array(i*13),a=0;for(let[l,c]of r)for(let u=0;u<l.length;u+=6){for(let f=0;f<6;f++)s[a++]=l[u+f]/12e3;for(let f=0;f<7;f++)s[a++]=c[f]}let o=new Ha(s,13);for(let[l,c]of["position","normal","aCol","props","wheel"].entries())n.setAttribute(c,new Ls(o,l===4?1:3,l*3));return n.boundingSphere=new pi(new ne(0,1,0),2.52),Ao[t]=n,n}function mm(t,e){let n=new mn;t.add(n);let i=e?{value:Bn(Cr[e])}:Oi,r=oi(`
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
 `,{},{livery:i,spill:{value:new it(0)},source:{value:new ne},brake:e?{value:0}:df,distanceRolled:{value:0}},`
 vec3 pos=position,n=normal;
 loc=pos;vCol=aCol;fp=props;
 if(abs(wheel)>.5){
   vec2 axle=wheel>0.?vec2(.586,-1.24):vec2(.655,1.22);
   float a=-distanceRolled/axle.x;
   mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
   pos.yz=rot*(pos.yz-axle)+axle;n.yz=rot*n.yz;
 }
 wp=(modelMatrix*vec4(pos,1)).xyz;vn=mat3(modelMatrix)*n;
 `,"uniform float distanceRolled;attribute float wheel;attribute vec3 aCol;attribute vec3 props;varying vec3 vCol,fp,loc;"),s=In(n,Ay(e?0:3),r);s.userData.lod=l=>{s.geometry=Ay(l)};let a=In(n,new Qn(3.2,5.3).rotateX(-Math.PI/2),oi("void main(){float a=length((st-.5)*2.);gl_FragColor=vec4(.001,.003,.012,.94*(1.-smoothstep(.31,1.,a)));}",{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));a.position.y=.036;let o=[];if(!Ao.glow){let l=document.createElement("canvas");l.width=l.height=128;let c=l.getContext("2d"),u=c.createRadialGradient(64,64,0,64,64,64);for(let[f,p]of[[0,1],[.06,.68],[.18,.27],[.5,.064],[1,0]])u.addColorStop(f,"rgba(255,255,255,"+p+")");c.fillStyle=u,c.fillRect(0,0,128,128),Ao.glow=new Mr(l)}for(let l of[-1,1]){let c=new is(new _r({map:Ao.glow,color:16721928,depthWrite:!1,transparent:!0,blending:ti}));c.position.set(l*.265,1.495,1.85),c.scale.set(1.52,.68,1),s.add(c),o.push(c)}return{group:n,body:s,shadow:a,lights:o}}function gs(t,e,n,i,r,s,a="#ff5524"){let o=document.createElement("canvas");o.width=1024,o.height=128;let l=o.getContext("2d");l.fillStyle="#080e1a",l.fillRect(0,0,1024,128),l.font="italic 1000 88px Arial",l.textAlign="center",l.fillStyle="#f9ffff",l.fillText(n,512,96,675);for(let p of[-1,1])for(let h=0;h<4;h++)l.fillStyle=h===3?"white":a,l.setTransform(1,0,-.35,1,51,0),l.fillRect(p<0?h*32:856+h*32,0,18,128);let c=new Mr(o);c.colorSpace=on,c.anisotropy=4;let u=In(t,new Qn(i,r),new yr({map:c,side:Ri}));u.position.copy(hh(e,0,s)),u.quaternion.setFromRotationMatrix(new Lt().makeBasis(e.r,e.u,e.f.clone().negate()));let f=u.clone();f.rotateY(Math.PI),t.add(f)}function Iy(t){let e=new tn,n=new tn,i=new tn;for(let r=0;r<4;r++){let s=r*gi/4,a=new ne(Math.sin(s),0,-Math.cos(s)),o=new ne(Math.cos(s),0,Math.sin(s)),l=new ne(0,1,0),c={p:a.clone().multiplyScalar(156),f:a,r:o,u:l},u=(f,p,h=0)=>hh(c,f,p,h);for(let f=0;f<3;f++){let p=8+14*f,h=1+7*f;n.quad(u(-156-p,h,p),u(156+p,h,p),u(168+p,h+6,p+12),u(-168-p,h+6,p+12),"#20315a",130+f*24,9),e.box(u(-156-p,h,p),u(156+p,h,p),1,1.3,ha),e.box(u(-156-p,h+.68,p),u(156+p,h+.68,p),.7,.32,f%2?"#8766ff":ua)}for(let f=-8;f<=8;f++){let p=f*15,h=33+10*Math.cos(f*.76),m=f%4?"#9b69f5":by;e.box(u(p,16,45),u(p*.93,h,38),3.7,2.4,ha),e.box(u(p,16,43),u(p*.93,h,36),1.2,.7,m),f%2===0&&e.box(u(p*.93,h,38),u(p*.156,h+2,29),3.4,.74,ua)}i.quad(u(-156,.08),u(156,.08),u(156,5.6),u(-156,5.6),ua,312,5.6)}n.build(t,`
  vec2 q=st*vec2(2.,2.);
  float n=hash(floor(q));
  float point=1.-smoothstep(.07,.38,length(fract(q)-.5));
  vec3 c=mix(vec3(.39,.75,.98),vec3(1.,.51,.34),step(.74,n));
  gl_FragColor=vec4(mist(vCol*.41+c*step(.38,n)*point*(.75+.3*sin(time*4.+n*20.))),1.);`),i.build(t,`
  float k=fract((st.x-st.y*.5)*.24+time*.4);
  vec3 c=mix(vec3(.07,.14,.27),vec3(.21,.5,.75),step(.94,k)*.62+exp(-st.y));
  gl_FragColor=vec4(mist(c),1.);`);for(let r=0;r<4;r++){let s=r*gi/4,a=new ne(Math.sin(s),0,-Math.cos(s)),o=new ne(Math.cos(s),0,Math.sin(s)),l=new ne(0,1,0),c={p:a.clone().multiplyScalar(156),f:a,r:o,u:l},u=(f,p,h=0)=>hh(c,f,p,h);for(let f of[0,2.8,5.6])e.box(u(-156,f),u(156,f),.3,.14,f===0?Eo:ua);for(let f=-156;f<=156;f+=8)e.box(u(f,0,.7),u(f,6,.7),.74,1,ha),e.box(u(f,.1),u(f,5.6),.23,.23,Eo),f%32===0&&e.box(u(f,0,2.1),u(f,18,4),2,3,pm);gs(t,c,S("\u5206\u533A    /    0","ZONE    /    0")+(r+1),32,4,10)}e.build(t)}function Py(t){let e=IA(t,0),n=new tn;for(let i of[-1,1])n.box(new ne(12,.25,i*16),new ne(12,.25,-i*16),.32,.3,ha),n.box(new ne(11.9,.45,i*16),new ne(11.9,.45,-i*16),.18,.06,ua);for(let i=-24;i<=24;i+=3)n.box(new ne(12,0,i),new ne(12,.62,i),.38,.21,pm),n.box(new ne(12,.58,i),new ne(12,.69,i),.38,.21,Eo);return n.build(t),e}var kA=`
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
}`,LA=t=>{let e=t*3520/Gn,n=(.5+.5*Math.cos(2*Math.PI*(e-772.5)/880))**3;return"#"+new it("#4ff1ff").lerp(new it("#ac80ff"),n).getHexString()};function ky(t){let e=[],n=[],i=[],r=[];for(let v=0;v<4;v++){for(let _=0;_<118;_++)r.push(v*Tn+_*2*_t/118);for(let _=0;_<144;_++)r.push(v*Tn+2*_t+_*eo/144)}r.push(Gn);let s=Array.from({length:17},(v,_)=>_*Gs/16);s.push(Gs+fh-wt);let a=s.length;for(let v=0;v<r.length;v++)for(let _=0;_<a;_++){let y=Pg(r[v],s[_]);e.push(y.x,y.y,y.z),n.push(r[v],s[_]);let M=v*a+_;v&&_&&i.push(M-a-1,M-a,M-1,M-1,M-a,M)}let o=new Vt;o.setAttribute("position",new Rt(e,3)),o.setAttribute("uv",new Rt(n,2)),o.setIndex(i),o.computeVertexNormals();let l=o.getAttribute("normal"),c=(r.length-1)*a;for(let v=0;v<a;v++){let _=new ne().fromBufferAttribute(l,v).add(new ne().fromBufferAttribute(l,c+v));_.normalize(),l.setXYZ(v,_.x,_.y,_.z),l.setXYZ(c+v,_.x,_.y,_.z)}In(t,o,oi(kA,{side:qt}));let u=new tn,f=new tn,p=new tn,h=(v,_,y=0)=>{let M=Ot(v);return new ne(M.x-M.dx*y,_,M.z-M.dz*y)},m="#0b192c",x="#4ff1ff",g="#ff6630",d="#bffaff";for(let v=0;v<384;v++){let _=v*Gn/384,y=(v+1)*Gn/384,M=LA((_+y)/2);u.box(h(_,20.36,1),h(y,20.36,1),2.1,.79,m),f.box(h(_,20.13),h(y,20.13),.18,.19,M);for(let A=0;A<2;A++){let w=3+A*11,R=20.1+A*6;p.quad(h(_,R,w),h(y,R,w),h(y,R+5,w+10),h(_,R+5,w+10),M,7,5),u.quad(h(_,R+5,w+10),h(y,R+5,w+10),h(y,R+6,w+10),h(_,R+6,w+10),m),f.box(h(_,R+5.25,w+10),h(y,R+5.25,w+10),.3,.23,v%8===0?d:M)}if(v%4===0&&(u.box(h(_,20,2),h(_,32.4,24),1.2,.53,m),f.box(h(_,20.5,2),h(_,32.9,24),.2,.14,v%16?M:g)),v%16===0){u.box(h(_,29,25),h(_,39,14),1.9,1.3,m),u.box(h(_-11,39,14),h(_+11,39,14),2.6,.89,m);for(let A=-2;A<3;A++)f.box(h(_-1.7+A*4,38.52,13),h(_+1.7+A*4,38.52,13),.53,.39,d)}}for(let v=0;v<4;v++){let _=v*Tn+2*_t+eo*.5,y=Ot(_);gs(t,{p:h(_,0,8),u:new ne(0,1,0),r:new ne(y.dz,0,-y.dx),f:new ne(-y.dx,0,-y.dz)},S("\u5F2F\u9053   /   0","ARC   /   0")+(v+1),32,4,26.8,v%2?g:x)}u.build(t),f.build(t,"gl_FragColor=vec4(mist(vCol*1.4),1.);"),p.build(t,`
   vec2 tile=st*vec2(1.7,1.5);
   float n=hash(floor(tile)+floor(wp.xz*.08));
   float dots=step(.49,n)*(1.-smoothstep(.26,.42,length(fract(tile)-.5)));
   vec3 tint=mix(vCol,vec3(1.,.38,.14),step(.8,n));
   gl_FragColor=vec4(mist(vec3(.016,.04,.081)+tint*dots*(.5+.25*sin(time*2.+n*28.))),1.);
 `)}var xs=156;var DA="#1b3555",Ly="#82faff";var zA="#ff9f3c";function Dy(t){let e=new tn,n=new tn;for(let i=0;i<4;i++){let r=i*Math.PI/2,s=Math.cos(r),a=Math.sin(r),o=(l,c,u=0)=>new ne(s*(xs+u)+a*l,c,a*(xs+u)-s*l);e.quad(o(-xs,0,-.1),o(xs,0,-.1),o(xs,13,-.1),o(-xs,13,-.1),DA,312,13);for(let l of[.1,1.15,8.5,12.85])n.box(o(-xs,l,-.14),o(xs,l,-.14),.12,.14,l===8.5?Ly:zA);for(let l=-144;l<=144;l+=12)n.box(o(l,11.86,-.15),o(l+5.9,11.86,-.15),.13,.14,Ly)}e.build(t,`
   vec2 f=abs(fract(st*vec2(.16667,.5))-.5);
   vec3 c=vec3(.017,.041,.087)+vCol*(.12+step(.48,max(f.x,f.y))*.55);
   float y=abs(st.y-5.);float stripes=step(.73,fract((st.x-y*.86)/6.0))*step(y,2.4);
   float energy=exp(-abs(fract(st.x*.024-time*.6)-.5)*7.);
   c+=vec3(.16,.88,.97)*stripes*(.28+energy*.68);
   c+=vec3(1.,.32,.04)*step(.84,fract(st.x*.62+st.y*.62))*step(9.2,st.y)*step(st.y,10.);
   c+=vec3(.16,.74,.92)*.26*exp(-abs(st.y-1.6));
   gl_FragColor=vec4(mist(c),1.);`),n.build(t,"gl_FragColor=vec4(mist(vCol*1.35),1.);")}function zy(t){let e=[],n=new ne(0,0,1),i=0,r=new Qn(2,2);for(let s=0;s<14;s++){let a=new gn({transparent:!0,blending:ti,side:qt,depthWrite:!1,uniforms:{phase:{value:0},ink:{value:new it}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform vec3 ink;uniform float phase;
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
    }`}),o=new Qt(r,a);o.renderOrder=10,o.visible=!1,o.frustumCulled=!1,t.add(o),e.push(o)}return{fire(s,a,o){if(!s.spark)return;let l=e[i++%e.length],c=s.impactDir||s.r;l.position.copy(s.spark).addScaledVector(c,.075),l.quaternion.setFromUnitVectors(n,c),l.scale.setScalar(a>80?6.2:a>=30?3.7:1.55),l.duration=a>80?.57:a>=30?.37:.25,l.visible=!0,l.material.uniforms.phase.value=.001,l.material.uniforms.ink.value.copy(o)},update(s){for(let a of e)if(a.visible){let o=a.material.uniforms.phase;o.value+=s/a.duration,o.value>=1&&(a.visible=!1)}},reset(){for(let s of e)s.visible=!1}}}function Uy(t){let e=document.createElement("canvas");e.width=128,e.height=64;let n=e.getContext("2d");n.shadowColor="#ff9633",n.shadowBlur=6,n.fillStyle="#ffdc78";for(let a of[0,1])n.beginPath(),n.moveTo(29,9+16*a),n.lineTo(64,21+16*a),n.lineTo(99,9+16*a),n.lineTo(99,20+16*a),n.lineTo(64,34+16*a),n.lineTo(29,20+16*a),n.fill();let i=new Mr(e);i.colorSpace=on;let r=Array.from({length:3},()=>{let a=new is(new _r({map:i,depthWrite:!1,transparent:!0}));return a.visible=!1,t.add(a),a.renderOrder=6,a}),s=["#ffffff","#c4ff63","#52fff2"].map(a=>{let o=document.createElement("canvas");o.width=o.height=96;let l=o.getContext("2d");l.lineWidth=7,l.lineJoin="round",l.strokeStyle="#071529",l.fillStyle=a,l.beginPath(),l.moveTo(11,14),l.lineTo(85,14),l.lineTo(48,77),l.closePath(),l.stroke(),l.fill();let c=new Mr(o);c.colorSpace=on;let u=new is(new _r({map:c,transparent:!0,depthWrite:!1,depthTest:!1}));return u.renderOrder=18,t.add(u),u});return a=>{let o=ds(a),l=s[2];if(l.visible=!!o,o){let u=a.overview?c(a.eyeHeight||86):Math.max(1.3,o.p.distanceTo(a.me.p)*.038);l.scale.setScalar(u),l.position.copy(o.p),a.overview?l.position.z-=u:l.position.y+=2.8+u*.65}for(let u=0;u<2;u++){let f=s[u],p=u?a.focus.squad?.runner:a.focus;if(f.visible=!!(a.overview&&p?.alive&&(!u||p!==a.focus&&p.shortcut)),!f.visible)continue;let h=c(a.eyeHeight||86);f.scale.setScalar(h),f.position.copy(p.p),f.position.y+=1,f.position.z-=h*.94}function c(u){return Math.max(2.4,Math.min(18,u*.036))}for(let u=0;u<r.length;u++){let f=r[u],p=a.elites?.[u];if(f.visible=!!(!a.overview&&p?.alive&&p!==a.focus&&p!==o),!f.visible)continue;let h=p.p.distanceTo(a.focus.p),m=Math.min(8,1.65+h*.065);f.position.copy(p.p).addScaledVector(p.u,2.78+m*.16),f.scale.set(m,.5*m,1),f.material.opacity=Math.max(.15,Math.min(1,1.8-h/132))}}}function Ny(t){let e=zy(t),n=920,i=new rl(new dl(1),new yr({transparent:!0,blending:ti,depthWrite:!1}),n);i.frustumCulled=!1,i.count=0,i.renderOrder=8,t.add(i);let r=new Dn,s=new it,a=new ne(0,0,1),o=new ne,l=[];function c(f,p){let h=p>80,m=f.team?Bn(f.dye):Oi.value;e.fire(f,p,m);for(let x=0;x<p*(h?2:1);x++){let g=Math.random()>.4,d=f.spark?f.spark.clone():f.p.clone().addScaledVector(f.u,.9);h&&!f.spark&&d.addScaledVector(f.f,(Math.random()-.5)*2.85).addScaledVector(f.u,Math.random()-.55);let v=new ne(Math.random()-.5,Math.random()-(h?.38:.05),Math.random()-.5);v.multiplyScalar((h?38:14)*(.25+.75*Math.random())).addScaledVector(f.f,Math.min(4,f.speed*.13)),f.impactDir&&v.addScaledVector(f.impactDir,Math.random()*(h?20:8)),p<26&&v.addScaledVector(f.f,-f.speed*(.22+.48*Math.random()));let _=(.6+Math.random())*(h?1:.4),y=(h?.32:.12)+Math.random()*(h?.68:.22);l.push({p:d,v,life:y,time:y,paint:Math.random()>.68?new it(1,.72,.28):m.clone(),size:_,line:g,j:x})}}function u(f){e.update(f),l=l.filter(p=>p.life>0).slice(-n),i.count=l.length;for(let p=0;p<l.length;p++){let h=l[p],m=ie(h.life*3,0,1),x=h.time-h.life;h.p.addScaledVector(h.v,f),h.v.y-=f*18,h.v.multiplyScalar(Math.exp(-f*1.25)),h.life-=f,r.position.copy(h.p),h.line?(r.quaternion.setFromUnitVectors(a,o.copy(h.v).normalize()),r.scale.set(.023,.018,.025*h.v.length()+.045)):(r.rotation.set(h.j+x*9,.74*h.j+x*17,h.j),r.scale.set(.086,.048,.155)),r.scale.multiplyScalar(h.size*m),r.updateMatrix(),i.setMatrixAt(p,r.matrix),s.copy(h.paint).lerp(new it(1,.85,.58),Math.exp(-x*17)).multiplyScalar(m),i.setColorAt(p,s)}l.length&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}return{draw:u,burst:c,reset(){e.reset(),l=[],i.count=0}}}var UA=`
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
 }`;function Fy(t,e){let n={neon:e?{value:Bn(Cr[e])}:Oi,headD:{value:0},impactPoint:{value:new ne},ripple:{value:0},force:{value:1},tailD:{value:0},owner:{value:e?0:1}},i=new di,r=new pi,s=[];for(let a of[0,1,2]){let o=a===0?4:a===1?6:3,l=new Vt,c=new Kt(new Float32Array(o*880*3),3),u=new Kt(new Float32Array(o*880*2),2),f=[];for(let m=0;m<879;m++)for(let x=0;x<o-1;x++){if(a===1&&x===2)continue;let g=m*o+x,d=g+o;f.push(g,g+1,d,d,g+1,d+1)}l.setIndex(f),l.setAttribute("position",c),l.setAttribute("uv",u);let p=oi(UA,{side:qt,transparent:!0,depthWrite:!1,forceSinglePass:!0,blending:a?ti:gr},{...n,kind:{value:a}}),h=In(t,l,p);l.boundingSphere=r,c.setUsage(rh),u.setUsage(rh),h.renderOrder=a===0?4:5,s.push({g:l,pts:c,uv:u,o:h,stride:f.length/879,k:0})}return(a,o,l)=>{n.owner.value=+(o===a),e&&l&&n.neon.value.copy(l);let c=a.trail,u=c.length;for(let h of s)h.o.visible=u>1,h.k=0;if(u<2)return;let f=c[u-1],p=u;n.ripple.value=a.flare?a.flare.remaining:0,n.force.value=a.flare?.power||1,a.flare&&n.impactPoint.value.copy(a.flare.at),n.headD.value=f.d,n.tailD.value=c[0].d,i.makeEmpty();for(let h=0;h<p;h++){let E=function(k,z,U,O){let V=s[k],H=V.k++;A?V.pts.setXYZ(H,m.x+A.x*z+w.x*O,m.y+A.y*z+w.y*O,m.z+A.z*z+w.z*O):V.pts.setXYZ(H,m.x+y*O,m.y+z,m.z+M*O),V.uv.setXY(H,R,U)},m=h===p-1?f:c[h],x=c[Math.max(0,h-1)],g=h>=p-2?f:c[h+1];i.expandByPoint(m);let d=g.x-x.x,v=g.z-x.z,_=Math.hypot(d,v)||1,y=-v/_,M=d/_,A=m.normal,w=A?new ne(d,g.y-x.y,v).cross(A).normalize():null,R=m.d,T=Math.min(m.cap??Tt,Tt*ji(n.headD.value-R));E(0,.034,0,-.037),E(0,T,1,-.037),E(0,T,1,.037),E(0,.034,0,.037);for(let k of[0,T])E(1,k-.56,-1,0),E(1,k,0,0),E(1,k+.56,1,0);for(let k of[-1,0,1])E(2,.061,k,k*2.7)}i.getBoundingSphere(r),r.radius+=Tt+1;for(let h of s)h.g.setDrawRange(0,(p-1)*h.stride),h.pts.clearUpdateRanges(),h.uv.clearUpdateRanges(),h.pts.addUpdateRange(0,h.k*3),h.uv.addUpdateRange(0,h.k*2),h.pts.needsUpdate=h.uv.needsUpdate=!0}}function Oy(t,e,n,i,r,s){function a({x0:h,x1:m,z0:x,z1:g}){return[[h,x],[m,x],[m,g],[h,g]].map(([d,v])=>new $e(d,v))}let o=a(e),l=e.cuts.map(a),c=new Vt,u=fl.triangulateShape(o,l),f=[...o,...l.flat()];c.setAttribute("position",new Rt(f.flatMap(h=>[h.x,0,h.y]),3)),c.setAttribute("uv",new Rt(f.flatMap(h=>[h.x,h.y]),2)),c.setAttribute("surface",new Rt(new Float32Array(f.length*3),3)),c.setIndex(u.flat()),c.computeVertexNormals();let p=In(t,c,n);for(let[h,m]of l.entries()){let x=e.cuts[h].shaft?"#ff647c":"#ffaf39";for(let g=0;g<4;g++){let d=m[g],v=m[(g+1)%4],_=(y,M)=>new ne(y.x,M,y.y);if(i.quad(_(d,0),_(v,0),_(v,-1.15),_(d,-1.15),"#12233d"),r.box(_(d,-.88),_(v,-.88),.17,.16,"#55f9ff"),d.distanceTo(v)>35){r.box(_(d,.03),_(v,.03),.36,.06,x);let y=Math.floor(d.distanceTo(v)/5);for(let M=0;M<y;M++)r.box(_(d.clone().lerp(v,M/y),-.29),_(d.clone().lerp(v,(M+.62)/y),-.29),.25,.25,x)}}}for(let h=0;h<4;h++){let m=(g,d,v)=>{let[_,y]=Xn(h,g,d);return new ne(_,v,y)},x={p:m(-42,-168,0),f:m(0,-1,0),r:m(1,0,0),u:new ne(0,1,0)};gs(t,x,S("\u98DE\u964D  /  ","DIVE  /  ")+"0"+(h+1),24,3,11,"#ff5773");for(let g of[-1,1])for(let d=0;d<4;d++){let v=-42+g*(31+d*6);for(let _ of[-1,1]){let y=-168+_*21;r.box(m(v,y,.055),m(v+g*3,y+_*4,.055),.48,.06,"#ff688a")}}for(let g of[120,392]){let d=g===120?"#ff8b38":"#4ee6ff",v=(y,M,A=0)=>m(y,-g+A,M),_=Math.round(g/12);for(let y=0;y<_;y++){let M=-g+2*g*y/_,A=M+2*g/_;i.box(v(M,-1.2),v(A,-1.2),6.6,1.9,"#122440"),i.box(v(M,-2.36),v(A,-2.36),4.8,.52,"#28435e");for(let w of[-1,1])r.box(v(M,-1.78,w*3.34),v(A,-1.78,w*3.34),.22,.21,d),r.box(v(M+1,-2.68,w*1.8),v(A-1,-2.68,w*1.8),.34,.1,d);for(let w=0;w<3;w++)r.box(v(M+w*1.2,-2.68,-1),v(M+w*1.2+.65,-2.68,1),.45,.1,"#d7faff")}}}for(let h=0;h<320;h++){let m=(x,g)=>{let d=Ot(Gn*x/320);return new ne(d.x+d.dx*wt,g,d.z+d.dz*wt)};i.quad(m(h,s),m(h+1,s),m(h+1,0),m(h,0),"#0a142f");for(let x of[s+1.6,-2])r.box(m(h,x),m(h+1,x),.24,.2,"#ff9348");r.box(m(h,s+3),m(h,-4),.25,.42,h%4?"#225789":"#64fff3")}return p}var By="#32eeff",pf="#e1ffff",Vy="#ff814b",Co="#080f21",mf="#2b4965",gm="if(wp.y>filmY)discard;",NA=`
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
   ${gm}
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
      float under=step(box,${Ar.toFixed(1)});
      col*=1.-.32*under;
      col+=violet*(.55*stroke(box-${Ar.toFixed(1)},.1)+.16*exp(-abs(box-${Ar.toFixed(1)})*.5));
      }
      if(floors>.5){
      float deck=step(${Zi.inner.toFixed(1)},box)*step(box,${Zi.outer.toFixed(1)});
      col*=1.-.26*deck;
      col+=mint*(.42*stroke(box-${Zi.outer.toFixed(1)},.1)+.42*stroke(box-${Zi.inner.toFixed(1)},.1));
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
      float core=box-${Ws.toFixed(1)};
      zone=max(zone,step(core,0.));
      col+=lime*(.6*stroke(core,.12)+.2*stroke(core+3.,.06));
      col+=lime*zone*(.05+.08*grid(box+lo-time*4.,8.,.6));
      }else{
        float laneMark=abs(box-243.);
        col+=vec3(.98,.48,.06)*(.33*stroke(laneMark-32.,.14)+.15*grid(laneMark,16.,.08));
      }
      // Diagonal guides through the corners under the ring, towards the court.
      float diag=abs(ax-az)*.70710678;
      col+=lime*deck*step(${Zi.inner.toFixed(1)},lo)*(.45*grid((ax+az)*.70710678-time*6.,14.,.5)*step(diag,14.)+.35*stroke(diag-15.,.07));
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
 }`;function xm(t,e=0){let n=En.get(e),i={value:null},r={value:new $e},s={value:0},a=oi(NA,{side:qt},{floors:{value:n?.base<0?-1:n?.top??0},reflection:i,size:r,activeY:s,rim:{value:new ne(_t,Dt,e?wt:0)}},"local=surface;","attribute vec3 surface;varying vec3 local;"),o=a.clone();o.uniforms={...a.uniforms,veil:{value:1}},a.uniforms.veil={value:0},Object.assign(o,{transparent:!0,depthWrite:!1});let l=new tn,c=new tn,u=new mn;t.add(u);let f;for(let x of e?n.depths:An){let y=function(z,U,O=0){if(x.road)return x.point(z,U,O);let V=x.x0+(g?U:z+d),H=x.z0+(g?z+d:U);return new ne(V,x.height(V,H)+O,H)};if(x.cuts){f=Oy(t,x,a,l,c,n.base);continue}let g=x.axis==="x"||!x.axis&&(x.code==="LINK"||x.code==="CROWN"),d=(g?x.z1-x.z0:x.x1-x.x0)/2,v=g?x.x1-x.x0:x.z1-x.z0;x.road&&(d=vn,v=x.b-x.a);let _=x.road?Math.ceil(v/(x.axis?2:6)):x.axis?Math.ceil(v):Math.ceil(v/6),M=x.road?3:x.code==="SUB"||x.code==="SINK"?4:Math.max(x.h,x.end)/(e?Wn:13),A=M===3?"#bdff62":M===4?"#ff8b38":M===2?"#c298ff":"#25f6d8",w=[],R=[],T=[],E=[];for(let z=0;z<=_;z++){let U=v*z/_;for(let N of[-1,1])w.push(...y(d*N,U).toArray()),R.push(d*N,U),T.push(M,d,Math.sign(x.end-x.h));if(!z)continue;let O=z*2;if(E.push(O-2,O-1,O,O,O-1,O+1),M<=0&&!x.solid)continue;let V=v*(z-1)/_,H=e&&!x.road&&M>0,L=N=>M>0&&M<=3&&x.height(y(0,N).x,y(0,N).z)<(n?.base??0)+3.47?-3.5:-.72;for(let N of[-1,1]){let Z=(ae,te,xe=0)=>y((d+xe)*N,ae,te);l.quad(Z(V,0),Z(U,0),Z(U,L(U)),Z(V,L(V)),Co),l.quad(Z(V,-.69),Z(U,-.69),Z(U,-1.03,-1),Z(V,-1.03,-1),mf),c.quad(Z(V,-.055,.02),Z(U,-.055,.02),Z(U,-.21,.02),Z(V,-.21,.02),A),c.quad(Z(V,-.56,.02),Z(U,-.56,.02),Z(U,-.62,.02),Z(V,-.62,.02),pf),z%2===0&&l.box(Z(V,-.34,.04),Z((V+U)*.5,-.34,.04),.19,.13,mf),x.axis&&L(U)<-2&&c.box(Z(V,-1,.056),Z(U,-1,.056),.18,.18,Vy)}if(!H){l.quad(y(-d,V,-.75),y(d,V,-.75),y(d,U,-.75),y(-d,U,-.75),Co);for(let N of[-.72,.72]){let Z=d*N;l.box(y(Z,V,-.81),y(Z,U,-.81),.84,.39,mf),c.box(y(Z,V,-1.025),y(Z,U,-1.025),.24,.048,A)}z%(x.axis?6:1)===0&&l.box(y(1-d,U,-1.04),y(d-1,U,-1.04),.43,.2,Co)}}if(!x.road&&!x.axis&&M>0)for(let z of[0,v]){let U=z?1:-1,O=(V,H,L=0)=>y(V,z+U*L,H);l.quad(O(-d,0),O(d,0),O(d,-.72),O(-d,-.72),Co),l.quad(O(-d,-.69),O(d,-.69),O(d,-1.03,-1),O(-d,-1.03,-1),mf),c.quad(O(-d,-.055,.02),O(d,-.055,.02),O(d,-.21,.02),O(-d,-.21,.02),A),c.quad(O(-d,-.56,.02),O(d,-.56,.02),O(d,-.62,.02),O(-d,-.62,.02),pf)}let k=new Vt;for(let[z,U,O]of[["position",w,3],["uv",R,2],["surface",T,3]])k.setAttribute(z,new Rt(U,O));k.setIndex(E),k.computeVertexNormals(),In(u,k,e&&!x.road&&M>0?o:a)}if(e)for(let x of n.skyways){let g=x.heightAt(0)<x.heightAt(x.span)?1:-1;for(let d of[-1,1]){let v=d===1?0:x.span,_=x.heightAt(v),y=(w,R,T)=>x.point(v+d*w,R,_+T),M=new ne(x.dx*d,0,x.dz*d),A=new ne(-M.z,0,M.x);for(let w of[-1,1])c.box(y(-2,w*17.4,0),y(-2,w*17.4,6),.3,.3,"#baff43"),c.box(y(-2,w*17.4,6),y(-2,w*11,6),.26,.26,pf);if(d!==g){n.base<0&&gs(t,{p:y(-3,0,0),f:M,r:A,u:new ne(0,1,0)},S("\u5730\u4E0B  /  ","DOWN  /  ")+String(x.id).padStart(2,"0"),26,3.15,9,"#ffb545");continue}gs(t,{p:y(-3,0,0),f:M,r:A,u:new ne(0,1,0)},x.sign,26,3.15,10.8,"#bcff58");for(let w of[-1,1])for(let R=0;R<6;R++){let T=-6-R*5;c.box(y(T,w*16,.04),y(T-2,w*16,.04),.26,.04,"#baff43")}for(let w=0;w<5;w++){let R=-6-w*7;for(let T of[-1,1])c.box(y(R,0,.045),y(R-2,T*3,.045),.52,.045,"#c1ff63")}}}let p=new mn,h=new tn,m=new tn;t.add(p);for(let x=0;x<4;x++){let g=x*gi/4,d=(v,_,y)=>new ne(v*Math.cos(g)-y*Math.sin(g),_,v*Math.sin(g)+y*Math.cos(g));for(let v of[-1,1]){let _=(y,M,A)=>d(y*v,M,A+(e?nt-156:0));for(let y=0;y<4;y++){let M=54+y*26,A=45+24*Math.sin(y*1.1);l.box(_(M,-4,184),_(M-15,A,167),4.8,6,Co),c.box(_(M,.1,180),_(M-15,A,163),.66,.44,x%2?By:"#b386ff");for(let w=0;w<3;w++)c.box(_(M-16,A-w*1.23,163),_(M-14,A-w*1.23,163),.3,.52,pf)}}for(let v=0;v<90;v++){let M=function(R,T,E){return new ne(T*Math.cos(R),E,T*Math.sin(R))},_=v*gi/90,y=_+gi/90,A=86+x*12,w=76+7*x;h.box(M(_,A,w),M(y,A,w),3.7,1.3,Co),m.box(M(_,A,w-.73),M(y,A,w-.73),.41,.2,x%2?By:Vy)}}return h.build(p),m.build(p,"gl_FragColor=vec4(mist(vCol*1.23),1.);"),l.build(t,gm+"gl_FragColor=vec4(mist(vCol),1.);"),c.build(t,gm+"gl_FragColor=vec4(mist(vCol*1.23),1.);"),{rt:i,res:r,active:s,plates:u,roof:f,crown:p,cutY:hm,arena:!0,height:0}}function Hy(){let t=new ne,e=new ne,n,i,r,s;function a(o){let l=o.focus||o.me,c=o.time-i,u=n!==l||c<0||c>.25;s=u?l.speed:Er(s,l.speed,9,c);let f=ie(o.classic?(s-33)/9:(s-45)/12,0,1),p=f*f*(3-2*f);if(u)t.copy(l.f),e.copy(l.u),r=p;else if(c>0){let h=ie((l.speed-36)/21,0,1),m=ie((1-t.dot(l.f))*14,0,1);t.lerp(l.f,1-Math.exp(-c*(12+6*h+12*m))).normalize();let x=t.dot(l.f);x<Math.cos(.28)&&(t.addScaledVector(l.f,-x).setLength(Math.sin(.28)),t.addScaledVector(l.f,Math.cos(.28)).normalize()),e.lerp(l.u,1-Math.exp(-c*(7+4*h))).normalize(),r=Er(r,p,6,c)}return n=l,i=o.time,r}return{forward:t,up:e,track:a,get speed(){return s}}}function Gy(t){let e=(d=!0)=>new fi(1,1,{depthBuffer:d}),n=new ks,i=new Wa(-1,1,1,-1,0,1),r=e(),s=e(!1),a=e(!1),o=e(),l=new Qt(new Qn(2,2));l.frustumCulled=!1,n.add(l);let c=d=>new gn({vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1,uniforms:{src:{value:r.texture},glow:{value:s.texture},delta:{value:new $e},boost:{value:0},hit:{value:0},time:{value:0}},fragmentShader:"varying vec2 v;uniform sampler2D src,glow;uniform vec2 delta;uniform float boost,hit,time; void main(){"+d+"}"}),u=c(`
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
 gl_FragColor=vec4(c,1.);`);function h(d,v,_,y,M){l.material=d,d.uniforms.src.value=_.texture,d.uniforms.delta.value.set(y,M),t.setRenderTarget(v),t.render(n,i)}function m(d,v,_=2){t.setSize(d,v,!1),r.samples!==_&&r.dispose(),r.samples=_,r.setSize(d,v),o.setSize(Math.ceil(d*.4),Math.ceil(v*.4)),s.setSize(Math.ceil(d/3),Math.ceil(v/3)),a.setSize(s.width,s.height)}let x=new ln;function g(d,v,_,y,M,A){if(_){x.copy(v),x.view&&(x.view.offsetY*=-1),x.updateProjectionMatrix(),x.position.y=(_.height||0)*2-x.position.y,x.up.set(-v.up.x,v.up.y,-v.up.z);let w=v.getWorldDirection(new X);w.y*=-1,x.lookAt(x.position.clone().add(w)),_.rt.value=null,_.arena?(_.cutY.value=_.height+.06,_.plates.visible=!1):_.obj.visible=!1,t.setRenderTarget(o),t.render(d,x),_.arena?(_.cutY.value=-2e3,_.plates.visible=!0):_.obj.visible=!0,_.rt.value=o.texture,_.res.value.set(r.width,r.height)}t.setRenderTarget(r),t.render(d,v),h(u,s,r,1/r.width,1/r.height),h(f,a,s,1/s.width,0),h(f,s,a,0,1/s.height);for(let[w,R]of Object.entries({time:y,boost:M,hit:A}))p.uniforms[w].value=R;h(p,null,r,0,0)}return{resize:m,draw:g}}function FA(t){let e=[-1,1].map(n=>{let i=new Vt,r=new Kt(new Float32Array(144),3),s=[],a=[];for(let c=0;c<24;c++){s.push(c/23,0,c/23,1);let u=c*2;c&&a.push(u-2,u-1,u,u,u-1,u+1)}i.setAttribute("position",r),i.setAttribute("uv",new Rt(s,2)),i.setIndex(a);let o=oi(`
   uniform float intensity, streak; uniform vec3 accent;
   void main(){
    float x=abs(st.y-.5)*2.;
    float core=1.-smoothstep(.0,.16,x);
    float fall=(1.-smoothstep(.32,1.,st.x));
    vec3 col=paint*1.1+vec3(.69,.46,.24)*core;
    float pulse=pow(.5+.5*cos(st.x*(13.+streak*4.)-time*12.),5.);
    col=mix(col,accent*(1.15+.65*pulse),min(.82,streak*.24)*smoothstep(.0,.4,st.x));
    gl_FragColor=vec4(col,fall*(.92*core+.75*exp(-x*3.))*(.63+intensity*.36));}
  `,{side:qt,transparent:!0,depthWrite:!1,blending:ti,forceSinglePass:!0},{intensity:{value:0},streak:{value:0},accent:{value:Bn("#ffffff")}}),l=In(t,i,o);return l.frustumCulled=!1,(c,u,f)=>{if(l.visible=c.speed>6&&c.alive,!l.visible)return;o.uniforms.intensity.value=u,o.uniforms.streak.value=f?.tier??0,f&&o.uniforms.accent.value.set(f.color).convertLinearToSRGB();let p=Math.cos(c.lean),h=Math.sin(c.lean);for(let m=0;m<24;m++){let x=m/23,g=x*(3.25+u*2.35),d=n*.298*p+1.49*h,v=1.49*p-n*.298*h,_=c.p.clone().addScaledVector(c.r,d+n*g*.058-c.turn*g*g*.016).addScaledVector(c.u,v-.113*g).addScaledVector(c.f,-1.84-g),y=.158+u*.18+x*.16;for(let M=0;M<2;M++){let A=_.clone().addScaledVector(c.u,(M-.5)*y*2).addScaledVector(c.r,(M-.5)*y*n*.78);r.setXYZ(m*2+M,A.x,A.y,A.z)}}r.needsUpdate=!0}});return(n,i,r)=>e.forEach(s=>s(n,i,r))}function Wy(t){let e=new ch({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1}),n=new ks,i=new ln(54,1,.082,2300),r=Gy(e);function s(){let F=new mn;return n.add(F),F}let a=s(),o=s(),l=s(),c=Cy(n),u=Py(a),f=mm(a,0);Ry(n);let p=Uy(l),h=new mn,m=new mn;o.add(h,m),Iy(h),Dy(h),ky(m);let x=xm(h),g=new Map;function d(F){if(!g.has(F)){let se=new mn;m.add(se),g.set(F,{group:se,levels:xm(se,F)})}for(let[se,me]of g)me.group.visible=se===F;return g.get(F).levels}let v=FA(l),_=Cr.map((F,se)=>({...mm(l,se),trail:Fy(l,se)})),y=Ny(l),M=y.burst,A=new ne,w=0,R,T=Hy(),{forward:E,up:k,track:z}=T,U=new Lt,O=new ne,V=0,H=0,L=0,N=1,Z=0,ae=matchMedia("(pointer: coarse)"),te=!1,xe=!1,Ie=0,Oe=1;function Q(){let F=ae.matches,se=F&&te&&!xe&&Z!==2,me=F?[76e4,43e4,25e5]:[15e5,87e4,25e5],ve=te?se?1024:1920:Math.max(1,innerWidth),be=te?se?576:1080:Math.max(1,innerHeight),Ze=te?1:Math.min(1.5,devicePixelRatio,Math.sqrt(me[Z]/(ve*be)))*(Z===0?N:1);r.resize(Math.floor(ve*Ze),Math.floor(be*Ze),te?se?0:2:Z===2?4:F||Z===1||N<.85?0:2),i.aspect=ve/be,i.updateProjectionMatrix()}Q(),addEventListener("resize",Q);function J(F,se,me,ve,be){let Ze=!F,D=!Ze,Ke=F?.district?d(F.district):x,Ve=te||!!(be&&F?.program?.cutaway);if(fm.value=Ve&&F?F.focus.y+6.5:2e3,Ke.roof&&(Ke.roof.visible=!(F.overview&&F.focus.y<-2)),Ke.crown.visible=!Ve&&!F?.overview,h.visible=!F?.district,m.visible=!!F?.district,a.visible=Ze,o.visible=!Ze&&D,l.visible=!Ze,dm.value=ve,um.value=D?1:0,Ze){let Ae=L+Math.sin(ve*.23)*.091;f.group.rotation.y=Ae;let ee=i.aspect<=7/6;i.fov=ee?44:32;let gt=Math.max(.18,Oe-Ie),Ee=ee?Math.max(6,5.24/i.aspect,3.2/gt):Math.max(5.85,11.27/i.aspect,4.55/gt);i.position.set(-.83*Ee,1.83+.146*Math.sin(ve*.36),.558*Ee),i.up.set(0,1,0),i.lookAt(0,1.07,0),i.setViewOffset(innerWidth,innerHeight,ee?innerWidth*.033:-innerWidth*.146,innerHeight*(.5-(Ie+Oe)/2+(ee?0:.022)),innerWidth,innerHeight),ff.value.set(0,0,0),V=0,df.value=0}else{i.clearViewOffset();let Ae=!F.overview&&me===3,ee=F.focus||F.me;ff.value.copy(ee.p),df.value=+ee.braking,V=z(F),v(ee,V,ee===F.me&&!F.archived&&!F.classic?Pl(ee,F.time):null),p(F),ee.alive||(ee.impact=Math.max(0,ee.impact-se*1.6)),H=Math.max(H-se*3,ee.impact*.63,0),_.forEach(({group:Ue,body:I,shadow:C,trail:$,lights:re},le)=>{let q=F.bikes[le];if(!q){Ue.visible=!1,$({trail:[]});return}let ke=q.team===0?Oi.value:q.rgb??(q.rgb=Bn(q.dye));le&&I.material.uniforms.livery.value.copy(ke),q.fall&&(q.fall.elapsed=(q.fall.elapsed||0)+se);let ge=!!q.fall&&q.fall.elapsed<.68;if(Ue.visible=(q.alive||ge)&&!(Ae&&ee===q&&!F.intro)&&q.p.distanceToSquared(ee.p)<(F.district?805:380)**2,Ue.visible){Ue.position.copy(q.p);let Le=q.p.distanceToSquared(ee.p),Ne=Z===1||Z===0&&N<.85,he=Le<1?Z===2?3:Ne&&!te?1:2:Le<484?1:Le>90**2&&!te&&Z!==2?4:0;I.userData.lod(he),Ue.quaternion.setFromRotationMatrix(U.makeBasis(q.r,q.u,O.copy(q.f).negate())),I.material.uniforms.distanceRolled.value=q.roll;let{spill:Se,source:qe}=I.material.uniforms;if(q.shine?.owner){let Te=q.shine.owner.i;qe.value.copy(q.shine.at),Se.value.copy(F.bikes[Te].team===0?Oi.value:Bn(F.bikes[Te].dye)).multiplyScalar(1.13-q.shine.d*.25)}else Se.value.setRGB(0,0,0);if(I.position.y=.095*(1-Math.cos(q.lean))-(q.landing||0)*.05,I.rotation.z=-q.lean-(q.sway||0),I.rotation.y=0,le&&(I.material.uniforms.brake.value=+!!q.braking),I.rotation.x=ie(q.vh*.016,-.19,.22),C.position.y=.045-q.h,C.visible=!q.air&&!q.bank,ge){let Te=q.fall.elapsed,_e=ie(Te/.28,0,1),rt=_e*1.52+.21*Math.sin(19*Te)*Math.exp(-Te*3);Ue.position.addScaledVector(q.f,Math.min(q.speed,37)*(1-Math.exp(-4.2*Te))*.16),I.position.y=.48*_e+Math.abs(Math.sin(Te*18))*.17,I.rotation.z=-q.fall.side*rt,I.rotation.y=q.fall.side*Te*1.48,I.rotation.x=.1*Math.sin(Te*13)}for(let Te of re)Te.scale.set(q.braking?3:1.6,q.boost?1.35:.69,1)}$(q,ee,ke)}),y.draw(se);let gt=ie(T.speed/(F.classic?35:53),0,1),Ee=Ae?-.68:me===2?11.2:me?5.15:7.32+gt*.54,Qe=Ae?1.68:me===2?9.5:me?2.08:4.25,Ht=ee.f;if(i.position.copy(ee.p).addScaledVector(E,-Ee).addScaledVector(k,Qe),D){F.district||(i.position.x=ie(i.position.x,-155.7,155.7),i.position.z=ie(i.position.z,-155.7,155.7)),Ke.height=ee.deck.height(ee.x,ee.z),Ke.active.value=ee.deck.axis||ee.air||ee.bank||Z===1||Z===0&&N<.85?-100:Ke.height;for(let Ue of F.district?F.layout.depths:An){if(!Ue.contains(i.position.x,i.position.z))continue;let I=Ue.height(i.position.x,i.position.z);I>ee.y+2.6&&I<i.position.y+1.6&&Ue!==ee.deck&&(i.position.y=Math.max(ee.y+1.5,I-1.6))}i.position.y-=.32*ee.landing;for(let Ue=1;Ue<=16;Ue++){let I=Ue/16,C=ee.x+(i.position.x-ee.x)*I,$=ee.z+(i.position.z-ee.z)*I,re=!1;for(let le of F.district?F.layout.depths:An){if(le===ee.deck&&!ee.air||!le.contains(C,$))continue;let q=le.height(C,$);if(!(q<=ee.y+1.6)&&q<ee.y+1.4+(i.position.y-ee.y-1.4)*I+1.05){let ke=Math.max(.12,(Ue-1)/16);i.position.x=ee.x+ke*(i.position.x-ee.x),i.position.z=ee.z+ke*(i.position.z-ee.z),i.position.y=Math.max(ee.y+1.55,Math.min(i.position.y,q-1.24)),re=!0;break}}if(re)break}}if(ee.bank||ee.air&&ee.releaseTilt){let Ue=new ne(ee.u.x,0,ee.u.z);i.position.addScaledVector(Ue,Ae?.25:me===2?0:me?-.1:-.55),i.position.y+=Ue.length()*(Ae?.18:me?1.38:1.75)}if(i.position.y+=(Math.random()-.5)*.1*H,D&&F.district){let Ue=F.layout?.base??0;ee.y>=Ue&&(i.position.y=Math.max(Ue+.85,i.position.y)),kg(i.position,dh(i.position.y)+.65)}if(i.up.copy(k).lerp(new ne(0,1,0),ee.bank?.54:.55).addScaledVector(ee.r,ee.lean*(Ae?.14:.073)+(ee.sway||0)*.24).normalize(),O.copy(ee.p).addScaledVector(E,2).addScaledVector(Ht,4).addScaledVector(k,.36),Ae&&O.copy(i.position).addScaledVector(Ht,25).addScaledVector(ee.r,ee.turn*2.7).addScaledVector(k,-1.34),ee.bank){let Ue=ee.bank,I=Ae?25:12,C=Ot(Ue.s+Ue.dir*I),$=(1-Ue.dx*C.dx-Ue.dz*C.dz)*Dt;O.addScaledVector(new ne(Ue.dx,0,Ue.dz),$)}if((F.training===1||F.training===4)&&me===0&&!F.overview&&!be){let Ue=F.bikes[F.training===1?1:2],I=ee.x+ie((Ue.x-ee.x)/2,-10,10),C=ee.z+ie((Ue.z-ee.z)/2,-7,10);i.up.set(0,1,0),i.position.set(I,13.5,C+(i.aspect<.8?24:19)),O.set(I,.8,C)}if(i.lookAt(O),D&&F.intro>0){let Ue=F.intro*F.intro*(3-2*F.intro);i.position.lerp(F.district?new ne(330,300,420):new ne(116,102,171),Ue),i.up.lerp(new ne(0,1,0),Ue),O.lerp(new ne(0,12,0),Ue),i.lookAt(O)}i.fov=(Ae?73:me===2?63:me?61:56)+gt*9+V*7+(i.aspect<1?9:0)}if(F?.overview){let Ae=F.focus,ee=Ae.x,gt=Ae.x,Ee=Ae.z,Qe=Ae.z;for(let C of F.bikes)!C.alive||C.p.distanceToSquared(Ae.p)>400*400||(ee=Math.min(ee,C.x),gt=Math.max(gt,C.x),Ee=Math.min(Ee,C.z),Qe=Math.max(Qe,C.z));let Ht=new ne((ee+gt)/2,Math.max(0,Ae.y*.4),(Ee+Qe)/2),Ue=ie(Math.max((gt-ee+46)/i.aspect,Qe-Ee+44)*.98,59,Math.min(1540,620/Math.min(1,i.aspect))),I=w&&R===Ae?1-Math.exp(-se*4.8):1;R=Ae,A.lerp(Ht,I),w+=(Ue-w)*I,F.eyeHeight=w,i.position.copy(A),i.position.y+=w,i.position.z+=w*.41,i.up.set(0,1,0),i.lookAt(A),i.fov=65,Ke.active.value=-100}else w=0;be&&be(i),i.updateProjectionMatrix(),c.position.copy(i.position),r.draw(n,i,Ze?u:D&&Ke.active.value>-90&&!(F.intro>.01)?Ke:null,ve,V,F?.focus.impact||0)}return{render:J,frameGarage(F,se){Ie=F,Oe=se},film(F,se=!1){te=F,xe=se,Q()},track:z,explode:M,reset(){w=0,R=null,y.reset(),H=V=0},orbit(F){L+=F},grade(F){Z=F,N=1,Q()},quality(F){Z||(N=F,Q())}}}var ce=t=>document.getElementById(t),We=(t,e)=>{ce(t).textContent!==String(e)&&(ce(t).textContent=e)};ce("bootStatus")||Lm();var Ti;try{Ti=Wy(ce("world"))}catch(t){throw We("loading",S("\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F","Enable hardware acceleration in a WebGL 2 browser.")),t}var Xe="home",P=null,ys=0,vs=!1,fa=0,ko=0,Xr=0,ec=0,Zy="",Io="",sc="",ac=0,ma=[],OA=ce("map").getContext("2d"),_s=["#ff521e","#70ffbc","#ffca32","#efeaff"],BA=S("\u5149\u5899\u6301\u7EED 7 \u79D2\uFF0C\u53CB\u519B\u4E5F\u4F1A\u53D7\u4F24\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u4E09\u5C42\uFF0C\u5728\u8FB9\u6CBF\u6216\u6D1E\u53E3\u817E\u8DC3\u53EF\u98DE\u964D\u622A\u51FB\u3002\u6253\u5F00\u5730\u56FE\uFF08Z\uFF09\u6216\u4FEF\u89C6\uFF08X\uFF09\u81EA\u52A8\u9A7E\u9A76\uFF0C\u5173\u95ED\u5373\u63A5\u7BA1\u3002","Light walls last 7 seconds and can hit teammates. Use green ramps to change levels or jump near an edge to dive. Map (Z) and overhead view (X) engage autopilot until you close them."),Jy=matchMedia("(pointer: coarse) and (hover: none)"),$y=matchMedia("(any-pointer: fine)"),sr=()=>document.documentElement.dataset.input==="touch";function vf(t){let e=document.documentElement,n=t?"touch":"keyboard";e.dataset.input!==n&&(e.dataset.input&&lc(),e.dataset.input=n)}function jy(){vf(Jy.matches&&!$y.matches)}jy();var VA=new ResizeObserver(()=>{if(ce("home").hidden)return;let{top:t,bottom:e}=ce("garage").getBoundingClientRect();Ti.frameGarage(t/innerHeight,e/innerHeight)});for(let t of["home","garage"])VA.observe(ce(t));!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen&&(ce("full").hidden=!0);function Br(t){let e=Math.floor(t*100+1e-7),n=i=>String(i).padStart(2,"0");return n(Math.floor(e/6e3))+":"+n(Math.floor(e/100)%60)+"."+n(e%100)}function Vr(){nm(),sf(vs)}var Gr=fy(Br,()=>Do(!1),Sm),Mf=ty(Ti,Br,()=>vs),Or=[];function Ky(){if(Xe!=="home")return;Vr();let t=To[Ct],e=n=>cm(t,n);Mf.open(e(),{restore:e},t.clips,_s[Xr],()=>Wr(t,!0))}function Qy(){Xe==="result"&&Or.length&&(Vr(),Mf.open(P,Ms.reel,Or,_s[Xr]))}var Ms,Zn=!1;function _m(){or||Xe!=="ride"||P.crashView||Gr.visible()||(!St&&P.me.alive&&(P.overview=!1),Do(!0),Gr.open(P,Ms,!0,_s[Xr]))}var oc=Dm(document.querySelectorAll("[data-key]"),()=>["start","ride"].includes(Xe)&&!St&&P.me.alive&&!P.mapPilot,()=>Xe==="ride"&&!P.classic,ce("steer")),lc=oc.clear;function Do(t){lc(),cy(P,St,t),ce("hud").classList.toggle("piloting",!!P.mapPilot),ce("pilot").hidden=!P.mapPilot,We("pilot",Ql(P)),We("scope",P.overview?P.mapPilot?S("\u63A5\u7BA1\u9A7E\u9A76","Take over"):S("\u8FD4\u56DE\u9A91\u884C","Ride view"):S("\u6218\u672F\u4FEF\u89C6","Overhead")),ce("scope").setAttribute("aria-pressed",String(!!P.overview))}function e1(){Xe==="result"&&Gr.open(P,Ms,!1,_s[Xr])}function t1(){Xe!=="ride"||P.crashView||!St&&P.me.alive||(P.directed=!1,oy(P))}var Lo=1,or=!1;function n1(){return Lo||P.program.at()[2]}function i1(){if(Xe!=="ride"||P.crashView||!St&&P.me.alive)return;let t=P.replay?[0,1,2,4,.5,.25]:[1,2,4,.5];Lo=t[(t.indexOf(Lo)+1)%t.length]}function yf(){if(!P.directed)return;let t=P.bikes[P.program.at()[1]];t.alive&&(P.focus=t),P.program.update()}function r1(){!P?.replay||Xe!=="ride"||(P.overview&&Tf(),P.directed=!P.directed,P.directed&&(ys=2),yf())}function s1(){or||!P?.replay||Xe!=="ride"||(ga(ar.seed,!0),Ss("ride"),P.intro=0,da=0,We("count",S("\u5B9A\u4F4D\u4E2D","Seeking")))}var Ct=0,tc=0,St=!1,ar=!1,gf=-1,Sf=0,cc=iy(Br,t=>{Bi(1),Sf=t,ga()},sr);function Bi(t){Ct=t,l1()}function a1(){tc=(tc+1)%3,pa=1,xf=0,bo=nc=0,Ti.grade(tc),ce("gradeValue").textContent=[S("\u81EA\u52A8","Auto"),S("\u6D41\u7545","Fast"),S("\u7CBE\u7EC6","High")][tc]}function Wr(t=!1,e=!1,n){Zn=e,t===!0&&Bi(1),ar=t,St=!0,ga(n)}function Sm(){if(St||Xe!=="ride"&&!(Xe==="start"&&P.training>=3))return;let t=xv(P);if(t){if(P.training){Fi("pass"),Em();return}sc=t+" \xB7 "+{cover:S("\u9644\u8FD1\u961F\u53CB\u62E9\u673A\u63A9\u62A4","Nearby riders can assist"),guide:S("\u8DDF\u968F\u9752\u8272\u6807\u8BB0","Follow the cyan marker"),ignore:S("\u961F\u53CB\u72EC\u7ACB\u884C\u52A8","Squad riding independently")}[P.squadMode],ac=P.time+1.5,Fi("pass")}}function o1(){Zn||!["ride","start","pause"].includes(Xe)||!St||!P||!P.me.alive||(St=!1,Lo=1,P.focus=P.me,P.overview=!1,Do(!1),ce("hud").classList.remove("observing"),ce("broadcastBar").hidden=!0,P.me.squad.runner===P.me&&(P.me.shortcut=null,P.me.squad.runner=null),ar=!1,P.assisted=!0,ce("watching").hidden=!0,ce("order").hidden=Ct!==0||P.allies<2||Xe!=="ride")}function l1(){We("watchMode",Ji[Ct]),We("reelTitle",cr(To[Ct].clips[0].title)),We("reelSeed","#"+To[Ct].seed);for(let[t,e]of[...ce("formats").children].entries())e.setAttribute("aria-pressed",String(t===Ct));We("info",[S("\u4E0E\u4F60\u7684\u961F\u53CB\u901A\u8FC7\u6218\u672F\u914D\u5408\u6218\u80DC\u6240\u6709\u654C\u4EBA","Use team tactics to defeat every rival"),S("\u5728\u6700\u9876\u5C16\u7684\u8F66\u961F\u56F4\u653B\u4E0B\u5B58\u6D3B","Survive the best squad\u2019s onslaught"),S("12 \u4EBA\u6DF7\u6218\u3000\xB7\u3000\u6D3B\u5230\u6700\u540E","12 riders  \xB7  Last rider standing")][Ct])}_s.forEach((t,e)=>{let n=document.createElement("button");n.className="swatch",n.style.setProperty("--ink",t),n.title=[S("\u7194\u6A59","Molten orange"),S("\u8584\u8377","Mint"),S("\u7425\u73C0","Amber"),S("\u51B0\u767D","Ice white")][e],n.setAttribute("aria-label",n.title),n.setAttribute("aria-pressed",String(e===Xr)),n.onclick=()=>{Xr=e,Oi.value.copy(Bn(t)),document.querySelectorAll(".swatch").forEach((i,r)=>i.setAttribute("aria-pressed",String(r===e))),Fi("ui")},ce("paints").append(n)});function Ss(t){Gr.close(),lc(),Xe=t,ce("layer").dataset.screen=t,ce("layer").firstElementChild.scrollTop=0,ce("copy").scrollTop=0,ce("home").hidden=!["home","guide"].includes(t),ce("home").inert=t==="guide",ce("tools").hidden=t!=="home",ce("hud").hidden=!["start","ride","end"].includes(t),ce("layer").hidden=!["guide","pause","result"].includes(t),t!=="ride"&&Fr(null)}function vm(t,e,n){or||(Zn&&(e==="crash"?t=n.name+S("\u3000\u51FA\u5C40"," is out"):n||(t="")),(!n||!n.i||e==="crash")&&Fi(e),n&&["crash","bump","graze","hit","ceiling"].includes(e)&&Ti.explode(n,e==="crash"?140:e==="graze"?21:43),e==="crash"?n.i===0?(Io=t,ma.push({text:t,at:P.time})):ma.push({text:t,at:P.time}):t&&(sc=t,ac=P.time+.82))}function HA(t){if(St||P.mapPilot||Xe!=="ride")return;let e=ce("moment");We("momentText",cr(vo[t])),e.dataset.kind=t,e.hidden=!1,e.getAnimations().forEach(i=>i.cancel());let n=matchMedia("(prefers-reduced-motion: reduce)").matches;e.animate([{opacity:0,translate:n?"none":"0 9px"},{opacity:1,translate:"none",offset:.11},{opacity:1,offset:.77},{opacity:0}],{duration:1550,easing:"ease-out"}),Fi("moment")}function ga(t,e=!1){or=e,Vr();let n=ar===!0,i=!!ar&&!n;Lo=i?0:1,P=n?Gh(!0,vm,598945,1):i?cm(ar,vm):fo(!0,vm,t??1+Math.floor(Math.random()*9999999),Ct,cc.district,!1,Sf),P.classic=n,P.broadcast=Zn,i&&(P.program=vy(P,ar),P.directed=!0,yf(),We("jumpClip",ar===lm?S("\u770B\u5939\u51FB","Jump to pincer"):S("\u8DF3\u5230\u7CBE\u5F69\u65F6\u523B","Skip to highlight"))),ce("autoCam").hidden=ce("jumpClip").hidden=!i,Zn&&(P.me.name="APEX"),Or=[],ce("moment").hidden=!0,Ms=ay(P,HA),ce("hud").classList.toggle("observing",St),ce("watching").disabled=Zn,ce("broadcastBar").hidden=!0,ce("sign").hidden=!0,ce("sign").label=null,ce("scope").hidden=!P.district,Do(!1),P.assisted=St,gf=-1,ce("watching").hidden=!St,ce("order").hidden=Ct!==0||St,We("watching",Zn?S("\u7EAF\u89C2\u6218\u3000/\u3000","Spectating / ")+P.focus.name:(n?S("\u7ECF\u5178\u56DE\u653E 3.0\u3000#","Classic 3.0 #"):S("AI \u89C2\u6218\u3000#","AI match #"))+P.seed+S("\u3000/\u3000T \u63A5\u7BA1"," / T to ride")),ce("hud").classList.toggle("training",!!P.training),We("total","/ "+P.left),ar&&(ys=2),Ti.reset(),P.intro=1,ce("jumpKey").hidden=ce("jumpTouch").hidden=!1,ce("tier").hidden=ce("ready").hidden=!1,Ss("start"),fa=2.95,ko=performance.now(),ec=0,Io="",sc="",ac=0,ma.length=0,We("posLabel",S("\u5B58\u6D3B","Alive")),We("note",""),We("count","3"),or||Fi("tick"),Em()}function ic(t,e,n,i){We("tag",t),We("title",e),ce("copy").innerHTML=n,ce("resume").firstElementChild.textContent=i,ce("resultScores").hidden=!0,ce("again").hidden=Xe!=="pause",ce("highlights").hidden=Xe!=="result",ce("review").hidden=Xe!=="result",ce("back").hidden=Xe==="guide",ce("back").querySelector("small").textContent=Xe==="pause"?"B":"ESC"}function c1(){Ss("guide"),ic(S("\u8F66\u624B\u624B\u518C\u3000/\u30005.0","RIDER MANUAL\u3000/\u30005.0"),S("\u9A7E\u9A76\u6307\u5357","Rider Guide"),qr?`
 <article class="keyboardGuide"><b>\u952E\u76D8\u9A7E\u9A76</b>\u3000A / D \u8F6C\u5411\uFF0CW \u52A0\u901F\uFF0CS \u5239\u8F66\u3002\u6309 Shift \u51B2\u523A\uFF0C\u7A7A\u683C\u817E\u8DC3\uFF0CC \u5207\u6362\u89C6\u89D2\u3002\u677E\u5F00\u6CB9\u95E8\u540E\u81EA\u52A8\u5DE1\u822A\u3002</article>
 <article class="touchGuide"><b>\u624B\u673A\u9A7E\u9A76</b>\u3000\u7528\u4E00\u6839\u62C7\u6307\u5728\u5DE6\u4E0B\u65B9\u6ED1\u6746\u4E0A\u5DE6\u53F3\u6ED1\u52A8\u3002\u8F7B\u63A8\u5FAE\u8C03\uFF0C\u63A8\u5230\u4E24\u7AEF\u6025\u8F6C\uFF0C\u6ED1\u8FC7\u4E2D\u70B9\u5C31\u80FD\u6362\u5411\uFF0C\u677E\u5F00\u56DE\u6B63\u3002\u8D5B\u8F66\u4F1A\u81EA\u52A8\u5DE1\u822A\u3002\u53F3\u624B\u53EF\u540C\u65F6\u52A0\u901F\u3001\u5239\u8F66\u3001\u817E\u8DC3\u6216\u51B2\u523A\u3002\u70B9\u76F8\u673A\u5207\u6362\u89C6\u89D2\u3002</article>
 <article><b>\u8F66\u961F\u6218 \xB7 Q</b>\u3000\u6309 Q \u6216\u70B9\u5F53\u524D\u6A21\u5F0F\u5FAA\u73AF\u5207\u6362\uFF0C\u672C\u5C40\u6301\u7EED\u751F\u6548\u3002\u9ED8\u8BA4\u300C\u63A9\u62A4\u6211\u300D\uFF0C\u961F\u53CB\u9884\u5224\u4F60\u7684\u8DEF\u7EBF\u5E76\u8BA9\u884C\uFF0C\u53D7\u8FFD\u51FB\u65F6\u7531\u4E00\u540D\u5408\u9002\u7684\u961F\u53CB\u5C1D\u8BD5\u89E3\u56F4\u3002\u300C\u6307\u6325\u6211\u300D\u4F1A\u6807\u8BB0\u961F\u53CB\u6B63\u5728\u8FFD\u8E2A\u7684\u5BF9\u624B\uFF0C\u9752\u8272\u4E09\u89D2\u548C\u96F7\u8FBE\u5149\u5708\u6807\u51FA\u76EE\u6807\uFF0C\u6309\u7BAD\u5934\u548C\u6362\u5C42\u63D0\u793A\u63A5\u8FD1\uFF0C\u4E0D\u753B\u5BFC\u822A\u7EBF\u3002\u300C\u5FFD\u7565\u6211\u300D\u8BA9\u5176\u4F59\u4E09\u4EBA\u72EC\u7ACB\u7EC4\u961F\u3002\u5DF2\u7ECF\u7559\u4E0B\u7684\u53CB\u519B\u5149\u5899\u4ECD\u6709\u4F24\u5BB3\u3002</article>
 <article><b>\u6218\u672F\u6258\u7BA1</b>\u3000\u70B9\u5C0F\u5730\u56FE\uFF08Z\uFF09\u6216\u6218\u672F\u4FEF\u89C6\uFF08X\uFF09\u81EA\u52A8\u9A7E\u9A76\u3002\u5730\u56FE\u4E2D\u53EF\u70B9\u8F66\u624B\u67E5\u770B\u914D\u5408\uFF0C\u4E5F\u80FD\u5207\u6362\u8F66\u961F\u6A21\u5F0F\u3002\u65E0\u961F\u53CB\u6216\u9009\u62E9\u300C\u5FFD\u7565\u6211\u300D\u65F6\u72EC\u7ACB\u9A7E\u9A76\u3002\u70B9\u300C\u63A5\u7BA1\u9A7E\u9A76\u300D\u6216\u518D\u6309\u539F\u952E\u8FD4\u56DE\u3002\u5F00\u56FE\u671F\u95F4\u4ECD\u4F1A\u51FA\u5C40\u3002</article>
 <article><b>\u5149\u5899\u751F\u5B58</b>\u3000\u540C\u8272\u4E3A\u961F\u53CB\uFF0C\u53CB\u519B\u5149\u5899\u540C\u6837\u81F4\u547D\u3002\u6BCF\u6BB5\u5899\u4FDD\u7559 ${Un} \u79D2\uFF0C\u51FA\u5C40\u540E\u4ECD\u7136\u6709\u6548\u3002\u6D45\u89D2\u53EF\u6ED1\u5F00\uFF0C\u6B63\u649E\u5916\u5899\u6216\u9AD8\u901F\u649E\u5165\u5149\u5899\u4F1A\u51FA\u5C40\u3002\u6309\u7A7A\u683C\u8DC3\u5347\uFF0C\u9760\u8FD1\u9AD8\u53F0\u8FB9\u6CBF\u6309\u7A7A\u683C\u98DE\u964D\u3002\u6D88\u8017 32% \u80FD\u91CF\uFF0C\u51B7\u5374 6 \u79D2\u3002</article>
 <article><b>\u63A7\u901F</b>\u3000\u751F\u5B58\u6A21\u5F0F\u4E0B\uFF0C\u677E\u6CB9\u95E8\u4EE5 130 km/h \u5DE1\u822A\u3002\u6309\u4F4F W \u63D0\u5230 162\uFF0C\u51B2\u523A\u6700\u9AD8 205\u3002\u5165\u5F2F\u70B9\u5239 S \u6536\u7D27\u8F6C\u5F2F\uFF0C\u6309\u4F4F\u964D\u81F3 90\u3002\u5239\u8F66\u4F18\u5148\u4E8E\u51B2\u523A\u3002</article>
 <article><b>\u6DF1\u7A7A\u67A2\u7EBD</b>\u3000${2*nt} \xD7 ${2*nt} \u7C73\u7684\u4E09\u5C42\u7ACB\u4F53\u7ADE\u6280\u573A\uFF1A\u5730\u9762\u300116 \u7C73\u4E2D\u5C42\u300132 \u7C73\u9876\u5C42\u3002\u6240\u6709\u8F66\u961F\u548C\u8F66\u624B\u90FD\u4ECE\u5730\u9762\u51FA\u53D1\uFF0C\u5404\u81EA\u7AD9\u5728\u573A\u5730\u56DB\u5468\u4E0D\u540C\u7684\u4F4D\u7F6E\u3002\u4E2D\u5C42\u662F\u4E00\u5708\u5BBD 114 \u7C73\u7684\u73AF\u5F62\u5E73\u53F0\uFF0C\u9876\u5C42\u738B\u5EA7\u60AC\u5728\u4E2D\u592E\u5185\u5EAD\u4E0A\u7A7A\uFF0C\u4E24\u5C42\u90FD\u662F\u534A\u900F\u660E\u7684\u7F51\u683C\u73BB\u7483\uFF0C\u4E0A\u4E0B\u5C42\u7684\u8F66\u548C\u5149\u5899\u4E92\u76F8\u770B\u5F97\u89C1\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u5404\u5C42\uFF1A\u5916\u5708\u5730\u9762\u767B\u4E0A\u4E2D\u5C42\uFF0C\u4E2D\u5C42\u5F15\u6865\u767B\u4E0A\u738B\u5EA7\uFF0C\u5185\u5EAD\u5761\u5728\u4E2D\u5C42\u4E0E\u5185\u5EAD\u5730\u9762\u4E4B\u95F4\u5F80\u8FD4\u3002\u4E2D\u5C42\u6BCF\u8FB9\u548C\u738B\u5EA7\u4E2D\u592E\u5404\u6709\u4E00\u4E2A\u6D1E\u53E3\uFF0C\u5730\u9762\u4E0A\u7684\u9EC4\u7EFF\u8272\u65B9\u6846\u6807\u51FA\u843D\u70B9\uFF1B\u4EFB\u4F55\u8FB9\u6CBF\u548C\u6D1E\u53E3\u90FD\u80FD\u76F4\u63A5\u843D\u4E0B\uFF0C\u9760\u8FD1\u65F6\u6309\u7A7A\u683C\u98DE\u964D\uFF0C\u4ECE\u9AD8\u5904\u622A\u51FB\u4E0B\u65B9\u7684\u5BF9\u624B\u3002\u5916\u5708\u5F27\u5F62\u5899\u53EF\u4EE5\u8D34\u58C1\uFF1A\u65F6\u901F\u8FBE\u5230 144 km/h \u540E\u659C\u5207\u5916\u6CBF\uFF0C\u5411\u573A\u5185\u8F6C\u5411\u79BB\u5899\uFF0C\u6216\u6309\u7A7A\u683C\u8E6C\u79BB\u3002\u6309 X \u5207\u6362\u6218\u672F\u4FEF\u89C6\u3002</article>
 <article><b>\u65B0\u624B\u8BAD\u7EC3</b>\u3000\u5148\u7EC3\u52A0\u901F\u6025\u8F6C\u5C01\u9501\uFF0C\u518D\u7EC3\u817E\u8DC3\u53D8\u5411\u8131\u56F0\u3002\u540E\u4E24\u5173\u6309 Q \u547C\u53EB\u63A9\u62A4\u6216\u8BF7\u6C42\u6307\u6325\uFF0C\u914D\u5408\u961F\u53CB\u7EDD\u6740\u3002\u8BAD\u7EC3\u4EE5\u6162\u901F\u8FDB\u884C\uFF0C\u5B8C\u6210\u6307\u5B9A\u52A8\u4F5C\u624D\u8FC7\u5173\u3002\u6B63\u5F0F\u5355\u8F66\u7A81\u56F4\u6309\u5730\u56FE\u8BB0\u5F55\u672C\u673A\u524D\u5341\uFF0C\u5168\u7A0B\u624B\u52A8\u624D\u4E0A\u699C\uFF0C\u6309 Z \u6216 X \u542F\u7528\u6258\u7BA1\u540E\u672C\u5C40\u4E0D\u8BA1\u6392\u540D\u3002</article>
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
 <article><b>Training</b> Practice a sharp cutoff and a jump escape, then use Q to call for cover and set up a teammate\u2019s finish. Complete the objective in slow motion to pass. The local top 10 tracks manual 1 vs 4 runs per arena. Using autopilot (Z or X) makes a run unranked.</article>
 <article><b>Titles</b> Each KO adds 10 seconds toward your title. Reach 10, 30, 60 and 120 seconds to upgrade your title and exhaust glow. These reset each match and never change performance or survival time.</article>
 <article><b>Arenas</b> Sunken City has 16 two-way ramps to a lower road network 16 m underground. Drop through the red shafts. Polar Night has no ramps. Ride the outer wall to change direction. All arenas support all three modes.</article>
 <article><b>Breakout</b> You start in the inner court. Four elite hunters close in from four sides with no random lapses. Find an exit before the flanks close.</article>
 <article><b>Collisions</b> Gold marks identify elite riders. Release steering to recover after a side hit. Heavy or repeated impacts can take both riders out. Energy regenerates over time. Grazing a wall gives no energy.</article>
 <article><b>Squads and replays</b> Riders can split up or surround a target. One shadows, another cuts across, and a third covers the landing or closes a side lane. Press O to spectate, or V to watch with the option to take over with T. Z opens tactics and N switches riders. After a match, L shows the walls and full tracks. H opens highlights and MP4 export. In the garage, choose a mode, then select Highlights under Watch &amp; Replays. Choose Full match for directed playback and J to skip ahead. Replays use the original rules.</article>
 <div class="row">Change mode / Start<strong>\u2190 \u2192 / Enter</strong></div>
 <div class="row">Steer / Gas / Brake<strong>A D / W / S</strong></div>
 <div class="row">Jump / Boost / Camera<strong>Space / Shift / C</strong></div>
 <div class="row">Cover Me / Guide Me / Ignore Me<strong>Q</strong></div>
 <div class="row">Pause / Restart / Sound<strong>Esc / R / M</strong></div>`,S("\u8FD4\u56DE\u8F66\u5E93","Garage"))}function wf(){["ride","start"].includes(Xe)&&(Zy=Xe,Ss("pause"),ic(S("\u6682\u505C\u83DC\u5355","SESSION PAUSED"),S("\u6BD4\u8D5B\u6682\u505C","Paused"),`<article>${(P.district?P.layout.name:S("\u7ECF\u5178\u56DE\u653E","Classic replay"))+S("\u3000 /\u3000\u5269\u4F59 "," / ")+P.left+S(" \u8F86"," left")}\u3000 \xB7\u3000${Br(P.time)}</article>
 <article>${St?(Zn?S("\u7EAF\u89C2\u6218\uFF0C\u5168\u573A\u7531 AI \u9A7E\u9A76\u3002","All riders are AI-controlled. "):S("AI \u89C2\u6218\uFF0C\u6309 T \u63A5\u7BA1\u539F\u8F66\u624B\u3002","Press T to take over your bike. "))+S("\u6309 Z \u663E\u793A\u5B9E\u65F6\u6218\u672F\uFF0CN \u5207\u6362\u8F66\u624B\uFF0CC \u5207\u6362\u89C6\u89D2\u3002","Z opens tactics, N switches riders and C changes the camera."):P.classic?S("\u7ECF\u5178 3.0 \u56DE\u653E\u4FDD\u7559\u539F\u59CB\u573A\u5730\u4E0E 13 \u79D2\u5149\u5899\u3002","Classic 3.0 retains the original arena and 13-second walls."):P.training?sm(P,sr()):P.layout.top===2?BA:P.layout.description}</article>
 <div class="row">${S("\u58F0\u97F3","Sound")} <button id="sMute">${vs?S("\u5173\u95ED","Off"):S("\u5F00\u542F","On")}\u3000 [ M ]</button></div><div class="row">${S("\u89C6\u89D2","Camera")} <button id="sCam">${[S("\u8FFD\u8F66","Chase"),S("\u8FD1\u8DDD","Close"),S("\u9AD8\u4F4D","High"),S("\u5934\u76D4","Helmet")][ys]}\u3000 [ C ]</button></div>`,S("\u7EE7\u7EED\u6BD4\u8D5B","Resume")),ce("sMute").onclick=wm,ce("sCam").onclick=Tm)}function wm(){vs=!vs,Vr(),sf(vs),ce("wave").setAttribute("d",vs?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14"),ce("sMute")&&We("sMute",(vs?S("\u5173\u95ED","Off"):S("\u5F00\u542F","On"))+"\u3000 [ M ]")}function Tm(){P&&(P.directed=!1),P?.overview&&Tf(),ys=(ys+1)%4,ce("sCam")&&We("sCam",[S("\u8FFD\u8F66","Chase"),S("\u8FD1\u8DDD","Close"),S("\u9AD8\u4F4D","High"),S("\u5934\u76D4","Helmet")][ys]+"\u3000 [ C ]")}function GA(){Ss("result"),Or=Ms.reel.clips(),ce("highlights").disabled=!Or.length,ce("highlights").firstElementChild.textContent=Or.length?S("\u7CBE\u5F69\u56DE\u653E\u3000\xB7\u3000","Highlights \xB7 ")+dc(Or.length):S("\u672C\u5C40\u6682\u65E0\u7CBE\u5F69\u7247\u6BB5","No highlights this match"),ce("highlights").lastElementChild.hidden=!Or.length;let t=P.training?kl(P):!Zn&&P.rank===1&&P.allies>0;t&&Fi("win");let e=(a,o)=>'<div class="row">'+a+"<strong>"+o+"</strong></div>",n=0,i=!1;try{let a="rift.1.wins."+Ct;n=+localStorage.getItem(a),!P.assisted&&!P.training&&t&&(n=n+1,localStorage.setItem(a,String(n)),i=!0)}catch{n=0}if(Zn){let a=P.bikes.find(l=>l.alive),o=a?Ct===0?[S("A \u961F","Team A"),S("B \u961F","Team B"),S("C \u961F","Team C"),S("D \u961F","Team D")][a.team]:Ct===1?a.team?S("\u8FFD\u51FB\u961F","Hunters"):S("\u72EC\u884C\u8F66\u624B","Solo rider"):a.name:"";ic(Ji[Ct]+S("   /   \u7EAF\u89C2\u6218"," / Spectator"),a?o+S("\u83B7\u80DC",Ct===1&&a.team?" win":" wins"):S("\u5168\u5458\u51FA\u5C40","No survivors"),e(S("\u6BD4\u8D5B\u65F6\u957F","Duration"),Br(P.time))+e(S("\u5B58\u6D3B\u8F66\u624B","Riders left"),P.left+" / "+P.bikes.length)+e(S("\u5BF9\u5C40\u7F16\u53F7","Match"),"#"+P.seed),P.replay?S("\u91CD\u770B\u672C\u5C40","Replay match"):S("\u518D\u770B\u4E00\u5C40","Watch another"));return}if(P.training){let a=kl(P),o=la[P.training],l=la[P.training+1],c=sr()?rm(P.training):o.goal;ic(S("\u65B0\u624B\u8BAD\u7EC3","Training")+"  /  0"+P.training+"  \xB7  "+P.layout.name,a?S("\u8BAD\u7EC3\u901A\u8FC7","Passed"):S("\u518D\u8BD5\u4E00\u6B21","Try again"),e(o.name,Br(P.time))+"<article>"+(a?o.win:(Io?Io+" \xB7 ":"")+c)+"</article>",a?l?S("\u4E0B\u4E00\u5173 \xB7 ","Next \xB7 ")+l.name:S("\u6B63\u5F0F\u7A81\u56F4 \xB7 1 \u5BF9 4","Breakout \xB7 1 vs 4"):S("\u91CD\u8BD5\u672C\u5173","Retry lesson"));return}let r=cc.book.submit(P),s=e(S("\u4E2A\u4EBA\u5B58\u6D3B","Survival time"),Br(P.me.deadAt??P.time))+e(Ct===0?S("\u5168\u961F\u5C01\u9501","Team eliminations"):S("\u5C01\u9501\u5BF9\u624B","Eliminations"),P.me.squad.reduce((a,o)=>a+o.kills,0))+e(S("\u5BF9\u5C40\u7F16\u53F7","Match"),"#"+P.seed)+(!St&&!P.classic?e(S("\u672C\u5C40\u79F0\u53F7","Title"),Pl(P.me,P.time).name):"")+(n?e(S("\u7D2F\u8BA1\u80DC\u573A","Total wins"),n):"");Ct===1&&!P.classic&&!St&&(s+=r?e(r.best?S("\u5237\u65B0\u7EAA\u5F55","New record"):S("\u672C\u673A\u6700\u4F73","Local best"),Br(r.record.ticks/120)):"<article>"+S("\u63A5\u7BA1\u6216\u6258\u7BA1\u7684\u5BF9\u5C40\u4E0D\u8BA1\u5165\u751F\u5B58\u699C\u3002","Takeovers and autopilot runs are unranked.")+"</article>"),ic((P.classic?S("\u7ECF\u5178 3.0","Classic 3.0"):Ji[Ct])+"   /   "+(St?S("AI \u89C2\u6218","AI match"):S("\u751F\u5B58\u8D5B","SURVIVAL")),t?Ct===0?S("\u8F66\u961F\u80DC\u5229","Team victory"):S("\u6700\u540E\u751F\u8FD8","Last rider"):P.left?Ct===1?S("\u7A81\u56F4\u5931\u8D25","Caught"):(Ct===0?S("\u8F66\u961F","Team "):"")+S("\u7B2C "+P.rank+" \u540D","Rank #"+P.rank):S("\u5168\u5458\u51FA\u5C40","No survivors"),(Io?"<article>"+Io+"</article>":"")+s,St?S("\u518D\u6B21\u89C2\u6218","Watch again"):S("\u518D\u6765\u4E00\u5C40","Play again")),Ct===1&&!P.classic&&!St&&(ce("resultScores").hidden=!1,We("resultScores",P.layout.name+S(" \xB7 \u751F\u5B58\u699C"," \xB7 Scores")+(r?.rank?"  #"+r.rank:"")+(r?.temporary?S(" \xB7 \u4E34\u65F6"," \xB7 Session"):"")+"  \u2197"))}function _f(){Sf=0,or=!1,Zn=St=ar=!1,Or=[],Ms=null,ce("watching").hidden=!0,ys=0,Ss("home"),P=null,Ti.reset()}function Mm(){Xe==="pause"?(Ss(Zy),ko=performance.now(),Vr()):Xe==="guide"?_f():["home","result"].includes(Xe)&&(Xe==="result"&&kl(P)&&(Sf=la[P.training+1]?P.training+1:0),ga())}function u1(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>ce("full").hidden=!0):document.documentElement.webkitRequestFullscreen?.()}var Hr=ce("broadcast");Hr.onclick=t=>{if(t.target!==Hr)return;let{left:e,right:n,top:i,bottom:r}=Hr.getBoundingClientRect();(t.clientX<e||t.clientX>n||t.clientY<i||t.clientY>r)&&Hr.close()};for(let[t,e]of Object.entries({start:ga,hold:wf,order:Sm,spectate:()=>Hr.showModal(),dismiss:()=>Hr.close(),observe:()=>Wr(!1,!0),intel:_m,switchCam:t1,rate:i1,autoCam:r1,jumpClip:s1,highlights:Qy,review:e1,scope:Tf,liveMap:_m,angle:Tm,grade:a1,watch:()=>Wr(),featured:()=>Wr(!0),spotlight:Ky,watching:o1,squad:()=>Bi(0),hunt:()=>Bi(1),solo:()=>Bi(2),resultScores:()=>cc.show("leaderboard"),resume:Mm,help:c1,again:ga,back:_f,audio:wm,full:u1}))ce(t).onclick=()=>{Hr.open&&t!=="dismiss"&&Hr.close(),e(),ce(t).blur()};var rc=null;ce("garage").onpointerdown=t=>{rc=t.clientX,t.currentTarget.setPointerCapture(t.pointerId)};ce("garage").onpointermove=t=>{rc!==null&&(Ti.orbit((t.clientX-rc)*.009),rc=t.clientX)};ce("garage").onlostpointercapture=()=>rc=null;ce("touch").oncontextmenu=t=>t.preventDefault();function h1(){sr()&&lc()}addEventListener("orientationchange",h1);matchMedia("(orientation: portrait)").addEventListener("change",h1);for(let t of[Jy,$y])t.addEventListener("change",jy);addEventListener("pointerdown",t=>{t.pointerType==="touch"?vf(!0):t.pointerType==="mouse"&&vf(!1)},!0);addEventListener("keydown",t=>{let e=t.code;if(!(t.metaKey||t.altKey||t.ctrlKey)&&(/^(Key[WASDQ]|Arrow.*|Space|Enter|ShiftLeft|ShiftRight)$/.test(e)&&vf(!1),!cc.panel.open)){if(Hr.open){!t.repeat&&(e==="KeyO"||e==="KeyV")&&ce(e==="KeyO"?"observe":"watch").click();return}if(!(Mf.visible()||Gr.key(t))){if(e==="KeyH"&&Xe==="result"){Qy();return}(e==="Enter"||e==="Space"&&Xe==="home")&&document.activeElement?.tagName==="BUTTON"&&document.activeElement.matches(":focus-visible")&&!document.activeElement.closest("[hidden]")||((e.startsWith("Arrow")||["Space","Enter","Escape"].includes(e))&&t.preventDefault(),!t.repeat&&(oc.down(e),e==="KeyZ"&&_m(),e==="KeyL"&&e1(),e==="KeyN"&&t1(),e==="KeyY"&&i1(),e==="KeyD"&&r1(),e==="KeyJ"&&s1(),e==="KeyO"&&Xe==="home"&&Wr(!1,!0),e==="KeyT"&&o1(),e==="KeyQ"&&Sm(),e==="KeyX"&&Tf(),e==="KeyV"&&Xe==="home"&&Wr(),e==="KeyG"&&a1(),e==="KeyM"&&wm(),e==="KeyF"&&u1(),e==="KeyC"&&Tm(),e==="Enter"&&Mm(),e==="KeyR"&&["pause","ride","result","end","start"].includes(Xe)&&ga(),e==="KeyB"&&Xe==="pause"&&_f(),(e==="Escape"||e==="KeyP")&&(Xe==="pause"?Mm():["guide","result"].includes(Xe)?_f():wf()),Xe==="home"&&(["KeyA","ArrowLeft"].includes(e)&&Bi((Ct+2)%3),["KeyD","ArrowRight"].includes(e)&&Bi((Ct+1)%3),e==="KeyH"&&c1())))}}});addEventListener("keyup",t=>oc.up(t.code));addEventListener("blur",()=>{lc(),wf()});document.addEventListener("visibilitychange",()=>{document.hidden&&wf(),ko=performance.now()});function WA(){let t=OA,e=P.training?[0,5,3.8,2.7,5][P.training]:176/(P.district?nt:156);if(t.clearRect(0,0,430,430),t.lineJoin="round",t.lineCap="round",P.training){let i=P.training===3?28:P.me.x+8,r=P.training===3?32:P.me.z-(P.training===2?19:6);t.save(),t.beginPath(),t.roundRect(16,16,398,398,30),t.fillStyle="#061322ce",t.fill(),t.lineWidth=3,t.strokeStyle="#86d6df",t.stroke(),t.clip(),t.translate(-i*e,-r*e),t.lineWidth=1.5,t.strokeStyle="#80b6c030",t.beginPath();for(let s=-20;s<=20;s++){let a=215+10*s*e;t.moveTo(a,-1e3),t.lineTo(a,1400),t.moveTo(-1e3,a),t.lineTo(1400,a)}t.stroke()}else{if(t.fillStyle="#06132291",t.beginPath(),t.roundRect(39,39,352,352,P.district?Dt*e:0),t.fill(),t.strokeStyle="#ffcb9c",t.lineWidth=3,t.stroke(),P.district){t.strokeStyle="#42ebff99";let i=wt*e;t.beginPath(),t.roundRect(39+i,39+i,352-2*i,352-2*i,Dt*e-i),t.lineWidth=2,t.stroke()}for(let i of P.district?P.layout.depths:An.slice(1)){if(i.cuts){for(let a of i.cuts)t.fillStyle=a.shaft?"#ff648bbb":"#ffb45c5e",t.fillRect(215+a.x0*e,215+a.z0*e,(a.x1-a.x0)*e,(a.z1-a.z0)*e);continue}if(i.code==="BASE"||i.road)continue;let r=Math.abs(i.height(P.focus.x,P.focus.z)-P.focus.y)<4;t.fillStyle=P.district?i.h>20?"#b18fff66":"#28e9c94a":i.axis?"#ffb9797a":Math.max(i.h,i.end)>15?"#b18fff51":"#28cfe942",t.strokeStyle=r?"#e7fcffcc":P.district?"#7dffe066":"#79e5ff55",t.lineWidth=1.5;let s=[215+i.x0*e,215+i.z0*e,(i.x1-i.x0)*e,(i.z1-i.z0)*e];t.fillRect(...s),t.strokeRect(...s)}if(P.district){t.lineWidth=1.6,t.strokeStyle="#7dbcde88",t.beginPath();let i=60*e;t.roundRect(39+i,39+i,352-2*i,352-2*i,(Dt-60)*e),t.stroke();for(let r of P.layout.skyways){t.beginPath();for(let[a,o]of[[0,-vn],[r.span,-vn],[r.span,vn],[0,vn]]){let l=r.point(a,o);t.lineTo(215+l.x*e,215+l.z*e)}t.closePath();let s=r===P.focus.deck.road||r===P.focus.squad.runner?.shortcut?.road;t.fillStyle=s?"#c3ff586e":"#c3ff5825",t.strokeStyle=s?"#d7ff71":"#cdff7788",t.fill(),t.stroke()}}}let n=St||!P.me.alive?P.focus.target:ds(P);for(let i=P.bikes.length-1;i>=0;i--){let r=P.bikes[i],s=r.team?r.dye:_s[Xr],a=215+r.x*e,o=215+r.z*e;{t.globalAlpha=Math.abs(r.y-P.focus.y)>5?.4:1,t.strokeStyle=s;for(let l of[!1,!0]){t.globalAlpha=l?.98:.19,t.lineWidth=l?4:2,t.beginPath();let c=!1;for(let u of r.trail)Math.abs(u.y-P.focus.y)<4===l?(t[c?"lineTo":"moveTo"](215+u.x*e,215+u.z*e),c=!0):c=!1;t.stroke()}t.globalAlpha=Math.abs(r.y-P.focus.y)>5?.52:1}if(!r.alive){t.globalAlpha=1;continue}r.elite&&(t.strokeStyle="#ffdc6b",t.lineWidth=3.6,t.beginPath(),t.moveTo(a,o-16),t.lineTo(a+15,o),t.lineTo(a,o+16),t.lineTo(a-15,o),t.closePath(),t.stroke()),t.save(),t.translate(a,o),t.rotate(Math.atan2(r.f.x,-r.f.z)),t.beginPath(),i!==P.focus.i?t.arc(0,0,8,0,Math.PI*2):(t.moveTo(0,-18),t.lineTo(13,14),t.lineTo(0,9),t.lineTo(-13,14),t.closePath()),t.lineWidth=i?3:4,t.fillStyle=s,t.strokeStyle=i?"#0c1327":"white",t.fill(),t.stroke(),t.restore(),t.globalAlpha=1}(Ct===0||P.training===4)&&n?.alive&&(t.beginPath(),t.arc(215+n.x*e,215+n.z*e,20+3*Math.sin(P.time*7),0,Math.PI*2),t.strokeStyle="#061222",t.lineWidth=9,t.stroke(),t.strokeStyle=St||!P.me.alive?"#fff4c6":"#52fff2",t.lineWidth=5,t.stroke()),P.training&&t.restore()}function Tf(){!P?.district||P.crashView||!["start","ride","pause"].includes(Xe)||(P.directed=!1,P.overview=!P.overview,Do(!1))}function XA(t){let e=ce("sign"),n="",i=ds(P);if(i){let{direction:s,cue:a,metres:o}=up(t,i);n=[i.name,o+S(" \u7C73"," m"),s,a].filter(Boolean).join(" \xB7 ")}else if(!t.bank&&t.alive){if(t.deck.road&&!t.air){let s=t.deck.road,a=s.s(t.x,t.z),o=t.f.x*s.dx+t.f.z*s.dz>0?s.span-a:a;n=s.label+S("\u3000 /\u3000 \u51FA\u53E3 "," / Exit ")+Math.max(0,Math.round(o))+" M"}else if(!t.air&&t.y>=P.layout.base-.01){let s=165;for(let a of P.layout.mouths){if(Math.abs(a.y-t.y)>1)continue;let o=a.x-t.x,l=a.z-t.z,c=o*t.f.x+l*t.f.z,u=o*t.r.x+l*t.r.z;c>24&&c<s&&Math.abs(u)<85&&c>Math.abs(u)*.65&&t.f.x*a.fx+t.f.z*a.fz>.38&&(s=c,n=(u<-9?S("\u2196\u3000\u5DE6\u5207","\u2196 Bear left"):u>9?S("\u53F3\u5207\u3000\u2197","Bear right \u2197"):S("\u2191\u3000\u76F4\u884C","\u2191 Straight"))+"\u3000 /\u3000 "+(a.road.kind==="tunnel"?a.up?S("\u4E0A\u884C ","Up "):S("\u4E0B\u884C ","Down "):"")+a.road.label+"\u3000 "+Math.round(Math.hypot(o,l))+" M")}if(!n&&t.y<-8){let a=1/0;for(let o of P.layout.mouths){if(!o.up||Math.abs(o.y-t.y)>1)continue;let l={x:o.x-o.fx*32,z:o.z-o.fz*32,y:o.y},{direction:c,metres:u}=up(t,l);u>=a||(a=u,n=c+S(" \xB7 \u4E0A\u884C\u901A\u9053 "," \xB7 Exit ")+String(o.road.id).padStart(2,"0")+" \xB7 "+Math.round(Math.hypot(o.x-t.x,o.z-t.z))+" M")}}}}let r=t.squad.runner;if(!n&&r?.alive&&r.shortcut&&r!==t&&Ct!==2){let s=r.shortcut;n=r.name+(s.arrived?S("\u3000\u524D\u65B9\u62E6\u622A\u3000"," intercepting "):S("\u3000\u659C\u6865\u8FC2\u56DE\u3000"," flanking "))+s.enemy.name}if(e.hidden===!!n&&(e.hidden=!n),n){let s=i?"mark":"chord";e.dataset.kind!==s&&(e.dataset.kind=s,e.label=null,e.replaceChildren(document.createElement("b"))),e.firstChild.textContent!==n&&(e.firstChild.textContent=n)}}function Em(){P.crashView&&P.mapPilot&&(P.overview=!1,Gr.close()),ce("destroyed").hidden=!P.crashView,ce("scope").disabled=!!P.crashView,P.mapPilot&&(!P.me.alive||P.over)&&Do(!1),P.mapPilot&&We("pilot",Ql(P)),ce("liveMap").disabled=Xe!=="ride"||or||!!P.crashView;let t=P.focus,e=P.elites?.filter(o=>o.alive).map(o=>o.name).join("\u3000");We("elite",e?S("\u7CBE\u82F1\u3000","Elite  ")+e:"");let n=t.alive&&(t.stress>.28||Math.abs(t.sway||0)>.19);ce("recovery").classList.toggle("onRail",!!t.bank&&!n),ce("recovery").hidden=!n&&!t.bank,(n||t.bank)&&We("recovery",n?S("\u5E73\u8861\u3000","Balance  ")+Math.round(Math.max(0,1-t.stress)*100)+"%":(t.bank.bend?S("\u8D34\u58C1\u8FC7\u5F2F","Banked turn"):S("\u8D34\u58C1\u884C\u9A76","Wall ride"))+(sr()?S("\u3000/\u3000\u817E\u8DC3\u8E6C\u79BB"," / Jump off"):S("\u3000/\u3000\u7A7A\u683C \u8E6C\u79BB"," / Space to jump off")));let i=P.left===2&&P.teams===2&&t.alive&&!P.classic;if(P.training)We("status",la[P.training].name);else if(i){let o=P.bikes.find(l=>l.alive&&l!==t);We("status",S("\u6700\u7EC8\u5BF9\u51B3\u3000/\u3000","Duel / ")+o.name+"\u3000"+Math.round(t.p.distanceTo(o.p))+" M")}else if(Ct===0){let o=P.squads.map((l,c)=>'<span style="color:'+(c?l[0].dye:_s[Xr])+'">'+(Zn?[S("A \u961F","Team A"),S("B \u961F","Team B"),S("C \u961F","Team C"),S("D \u961F","Team D")]:[S("\u6211\u65B9","Us"),S("\u9752\u961F","Cyan"),S("\u73AB\u961F","Rose"),S("\u7D2B\u961F","Violet")])[c]+" "+l.filter(u=>u.alive).length+"</span>").join("");(ce("status").standings!==o||!ce("status").firstElementChild)&&(ce("status").standings=o,ce("status").innerHTML=o)}else We("status",P.classic?S("\u7ECF\u5178 3.0\u3000/\u3000#598945","Classic 3.0 / #598945"):"");ce("broadcastBar").hidden=or||P.crashView||!(Xe==="ride"&&(St||!P.me.alive)),ce("broadcastBar").hidden||(We("rate",(Lo?"":S("\u81EA\u52A8 ","Auto "))+n1()+"\xD7"),P.replay&&We("autoCam",P.directed?S("\u5BFC\u64AD\u4E2D","Directed"):S("\u6062\u590D\u5BFC\u64AD","Auto cam"))),ce("hud").classList.toggle("observing",St||!P.me.alive),Zn?We("watching",(P.replay?S("\u7CBE\u9009\u56DE\u653E","Replay"):S("\u7EAF\u89C2\u6218","Spectator"))+"\u3000/\u3000"+t.name+"\u3000#"+P.seed):St&&P.me.alive&&!P.classic?We("watching",S("\u89C2\u6218\u3000/\u3000","Watching / ")+t.name+(sr()?S("\u3000\xB7\u3000\u70B9\u51FB\u63A5\u7BA1"," \xB7 Tap to ride"):S("\u3000\xB7\u3000T \u63A5\u7BA1"," \xB7 T to ride"))):!P.me.alive&&t.alive&&(ce("watching").hidden=!1,We("watching",S("\u5DF2\u51FA\u5C40\u3000/\u3000\u8DDF\u968F ","Out / Following ")+t.name)),We("tier",(t.bank?S("\u8D34\u58C1","Wall"):t.air?S("\u817E\u7A7A","Air"):t.deck.road?t.deck.road.label:t.deck.axis?S("\u5761\u9053","Ramp"):P.layout?.base<0&&t.y<-6?S("\u5730\u4E0B","Underground"):[S("\u5730\u9762","Ground"),S("\u4E2D\u5C42","Terrace"),S("\u9876\u5C42","Crown")][ax(t.y)])+"  /  "+Math.round(t.y)+" M"),P.training||P.directed||P.overview?ce("sign").hidden=!0:P.district&&XA(t),We("rank",P.left),P.training===3&&We("total","/ "+(P.bikes[3].standby?3:4)),We("elapsed",Br(P.time)),We("speed",String(Math.round((t.alive?t.speed:0)*3.6)).padStart(3,"0")),P.training>=3?(We("order",Pr[P.training===3?"cover":"guide"]+(sr()?"":"  [Q]")),ce("order").hidden=P.lesson.callTick!=null||!["start","ride"].includes(Xe)):(Ct===0&&We("order",(Pr[P.squadMode]||"")+(sr()?"  \u21BB":"  [Q]")),ce("order").hidden=Ct!==0||!P.me.alive||i||St||!P.district||P.allies<2||Xe!=="ride");let r=!St&&!P.classic&&P.me.alive?Pl(P.me,P.time):null,s=P.training?S("\u8BAD\u7EC3 ","Drill ")+P.training+" / "+(la.length-1):S("\u5C01\u9501 ","KOs ")+t.kills;We("lap",r&&!P.training?r.name+" \xB7 "+s:s),ce("lap").style.color=r?.color??"",ce("titleProgress").hidden=!r||!!P.training,ce("titleProgress").hidden||(ce("titleProgress").style.color=r.color,ce("titleProgress").style.setProperty("--earned",r.progress.toFixed(3))),r&&!P.training&&r.tier>(P.lastTier??0)&&(sc="\u2726 "+r.name,ac=P.time+1.5,P.lastTier=r.tier),ce("power").style.width=t.energy*100+"%",ce("power").style.background=t.team===0?_s[Xr]:t.dye,We("burn",t.braking?S("\u5236\u52A8","BRAKE"):t.boost?S("\u51B2\u523A\u4E2D","BOOSTING"):t.grind>0?S("\u4FA7\u64E6\u6ED1\u884C","Glancing hit"):t.energy<=.14?S("\u6062\u590D\u4E2D","Charging"):S("\u51B2\u523A","BOOST"));let a=t.braking?"brake":t.boost?"boost":"drive";if(ce("dash").dataset.gear!==a&&(ce("dash").dataset.gear=a),We("percent",Math.round(t.energy*100)+"%"),We("ready",t.alive?t.jumpLock>0?S("\u8DC3\u5347\u51B7\u5374 ","Jump in ")+t.jumpLock.toFixed(1)+"s":t.energy<.32?S("\u8DC3\u5347 \xB7 \u80FD\u91CF\u4E0D\u8DB3","Jump \xB7 Low energy"):sr()?S("\u817E\u8DC3\u5C31\u7EEA","Jump ready"):S("\u7A7A\u683C   /   \u8DC3\u5347\u5C31\u7EEA","Space / Jump ready"):""),ce("ready").style.color=t.energy>=.32&&t.jumpLock<=0?"#99fffa":"#ffb581",P.training&&(Xe==="start"||Xe==="ride"))We("note",sm(P,sr()));else if(Xe==="ride"){let o=P.time<1.65&&!St?[S("\u540C\u8272\u961F\u53CB\u3000\xB7\u3000\u53CB\u4F24\u5F00\u542F","Same color \xB7 Friendly fire on"),S("\u51B2\u51FA\u5305\u56F4\uFF0C\u6D3B\u5230\u6700\u540E","Break through and survive"),S("\u5404\u81EA\u4E3A\u6218","Every rider for themselves")][Ct]:"",l=!St&&P.me.alive&&P.bikes[P.me.task?.helper],c=l?.alive&&l.task?.protect===P.me.i?l.name+(l.task.phase==="screen"?S("\u3000\u4FA7\u7FFC\u63A9\u62A4"," covering your flank"):S("\u3000\u6B63\u5728\u89E3\u56F4"," intercepting")):"";for(We("note",P.crashView?"":P.directed&&P.program.at()[3]||(P.time<ac?sc:c||o));ma.length&&ma[0].at+2<P.time;)ma.shift();ce("ticker").innerHTML=ma.map(u=>u.text).join("<br>")}else We("ticker","");(gf<0||P.time-gf>.045||P.over)&&(WA(),gf=P.time)}var da=0,Xy=0,bo=0,nc=0,pa=1,xf=0;function qA(t){if(tc||t<=0||!Number.isFinite(t)||(bo+=Math.min(t,.1),xf++,bo<.45))return;let e=bo/xf;nc=e<.0178?nc+bo:0;let n=pa;e>.0215?n=Math.max(.56,pa-(e>.034?.28:.16)):nc>=4&&(n=Math.min(1,pa+.12)),pa!==n&&(pa=n,nc=0,Ti.quality(pa)),xf=bo=0}function Ro(t){let e=(t-ko)/1e3,n=ie(e,0,.1);if(ko=t,document.hidden){requestAnimationFrame(Ro);return}if(Mf.visible()){requestAnimationFrame(Ro);return}if(Gr.paused()){Fr(null),requestAnimationFrame(Ro);return}if(Xe==="ride"&&or){let r=performance.now()+16;for(;P.stepN<P.program.jump&&!P.over&&performance.now()<r;)P.step(1/120,null),Ms.sample();if(P.stepN<P.program.jump&&!P.over){requestAnimationFrame(Ro);return}or=!1,yf(),n=0}let i=P?.time;if(Xy+=n,Xe==="start"){let r=Math.ceil(fa);fa-=n,P.intro=ie((fa-.5)/2.45,0,1),fa<=0?(Xe="ride",da=0,Fi("go"),We("count",S("\u51FA\u53D1","GO"))):Math.ceil(fa)!==r&&(We("count",Math.ceil(fa)),Fi("tick"))}else if(Xe==="ride"){da=Math.min(.15,da+n*(P.training?.4:n1()));let r=oc.read(),s=performance.now()+9;for(;da>=1/120&&!P.over&&(P.step(1/120,uy(P,St,r)),yf(),Ti.track(P),Ms.sample(),oc.advance(r,1/120,P.me.jumpLock),da-=1/120,!(da>=1/120&&performance.now()>=s)););(P.time>.67||P.crashView)&&We("count",""),Em(),Fr(P,St||P.mapPilot||!P.me.alive),P.over&&(ec=.84,Ss("end"),We("note",""),We("count",""),ce("watching").hidden=!0)}else Xe==="end"&&(ec-=n,ec<.55&&We("count",P.training?kl(P)?S("\u901A\u8FC7","PASS"):S("\u91CD\u8BD5","RETRY"):Zn?S("\u7ED3\u675F","FINISH"):P.allies?S("\u83B7\u80DC","WIN"):S("\u51FA\u5C40","OUT")),ec<0&&GA());if(Gr.tick(n),!Gr.visible()&&Xe!=="pause"&&Xe!=="result"){let r=P&&P.time>i?P.time-i:n;Ti.render(P,r,P?.crashView?0:ys,Xy,P?.directed&&!P.intro?P.program.lens:null),qA(e)}requestAnimationFrame(Ro)}l1();Ti.render(null,0,0,0);ce("loading").hidden=!0;var Po=new URLSearchParams(location.hash.slice(1)),qy=hf.indexOf(Po.get("watch")),Yy=hf.indexOf(Po.get("highlights")),ym=hf.indexOf(Po.get("replay"));if(Po.get("replay")==="team-3")Bi(0),Wr(lm,!0),addEventListener("pointerdown",Vr,{once:!0});else if(Yy>=0)Bi(Yy),Ky(),addEventListener("pointerdown",Vr,{once:!0});else if(ym>=0)Bi(ym),Wr(To[ym],!0),addEventListener("pointerdown",Vr,{once:!0});else if(qy>=0){Bi(qy);let t=Number(Po.get("arena"));En.has(t)&&cc.select(t);let e=Number(Po.get("seed"));Wr(!1,!0,Number.isInteger(e)&&e>0&&e<=9999999?e:void 0),addEventListener("pointerdown",Vr,{once:!0})}ko=performance.now();requestAnimationFrame(Ro);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
